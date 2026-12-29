#!/usr/bin/env python3
"""Comment-to-DM: when someone comments a keyword on a recent post or reel, send them the
matching link by DM (Instagram "private reply") and reply publicly to their comment.

Rules come from comment_dm.json in the repo root:
  {"keywords": [{"match": ["SD", "SD PDF"], "dm": "text with the link"}, ...],
   "public_replies": ["Sent to your DMs!", ...]}

A comment counts as handled once our account has replied to it publicly, so the script
needs no state file: it never DMs the same comment twice, and is safe to run in a loop.
Instagram allows ONE private reply per comment, within 7 days of the comment.

Env:
  IG_ACCESS_TOKEN  same token as publish.py, with comment + message permissions added
  IG_USER_ID       Instagram account ID (system-user token); optional for Instagram-login tokens
  FB_PAGE_ID       optional: the Facebook Page linked to the Instagram account, used as a
                   fallback endpoint for private replies with a Page token
  DRY_RUN=1        only print what would be sent
  LOOP_MINUTES=N   keep polling for N minutes (default 0 = run once)
  POLL_SECONDS=N   pause between polls in a loop (default 90)
"""
import datetime as dt
import json
import os
import random
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG = os.path.join(ROOT, "comment_dm.json")
IG_USER_ID = os.environ.get("IG_USER_ID", "").strip()
PAGE_ID = os.environ.get("FB_PAGE_ID", "").strip()
DRY = os.environ.get("DRY_RUN") == "1"
API = "https://graph.facebook.com/v26.0"
WINDOW = dt.timedelta(days=7)


def call(method, path, params=None, json_body=None):
    params = dict(params or {})
    params["access_token"] = os.environ["IG_ACCESS_TOKEN"]
    url = f"{API}/{path}"
    if method == "GET":
        req = urllib.request.Request(url + "?" + urllib.parse.urlencode(params))
    elif json_body is not None:
        req = urllib.request.Request(url + "?" + urllib.parse.urlencode(params),
                                     data=json.dumps(json_body).encode(), method="POST",
                                     headers={"Content-Type": "application/json"})
    else:
        req = urllib.request.Request(url, data=urllib.parse.urlencode(params).encode(), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{method} {path} -> {e.code} {e.read().decode(errors='replace')}") from None


def detect_api():
    """Pick the API host that accepts the token; return (username, ig_id)."""
    global API
    errors = []
    if IG_USER_ID:
        API = "https://graph.facebook.com/v26.0"
        try:
            return call("GET", IG_USER_ID, {"fields": "username"})["username"], IG_USER_ID
        except RuntimeError as e:
            errors.append(str(e))
    API = "https://graph.instagram.com/v26.0"
    try:
        me = call("GET", "me", {"fields": "user_id,username"})
        return me["username"], (me.get("user_id") or me.get("id"))
    except RuntimeError as e:
        errors.append(str(e))
    sys.exit("Token not accepted:\n" + "\n".join(errors))


def paged(path, params, limit=500):
    out, data = [], call("GET", path, params)
    while True:
        out += data.get("data", [])
        nxt = data.get("paging", {}).get("next")
        if not nxt or len(out) >= limit:
            return out
        with urllib.request.urlopen(nxt, timeout=60) as r:
            data = json.loads(r.read().decode())


def parse_ts(s):
    return dt.datetime.strptime(s, "%Y-%m-%dT%H:%M:%S%z")


def load_rules():
    cfg = json.load(open(CONFIG, encoding="utf-8"))
    rules = []
    for k in cfg["keywords"]:
        pats = [re.compile(r"(?<![A-Za-z0-9])" + re.escape(m) + r"(?![A-Za-z0-9])", re.I) for m in k["match"]]
        rules.append((pats, k["dm"]))
    global FALLBACK_DM
    FALLBACK_DM = cfg.get("fallback_dm") or None
    return rules, cfg.get("public_replies") or ["Sent it to your DMs!"]


FALLBACK_DM = None


def match(text, rules):
    for pats, dm in rules:
        if any(p.search(text or "") for p in pats):
            return dm
    # any other comment (emojis, "nice", questions...) gets the general DM, if configured
    if FALLBACK_DM and (text or "").strip():
        return FALLBACK_DM
    return None


def private_reply(ig_id, comment_id, text):
    """Send the one allowed DM for this comment. Tries the endpoints each login type uses."""
    body = {"recipient": {"comment_id": comment_id}, "message": {"text": text}}
    targets = [f"{ig_id}/messages", "me/messages"] + ([f"{PAGE_ID}/messages"] if PAGE_ID else [])
    errors = []
    for t in targets:
        try:
            return call("POST", t, json_body=body)
        except RuntimeError as e:
            errors.append(str(e))
    raise RuntimeError(" | ".join(errors))


RETRY = {}  # media id -> True when a DM failed there and must be tried again
SEEN = {}  # media id -> comments_count at the last check, so unchanged posts cost no API call


def run_once(username, ig_id, rules, replies):
    now = dt.datetime.now(dt.timezone.utc)
    # one call lists the latest posts with their comment counts
    media = paged(f"{ig_id}/media", {"fields": "id,timestamp,permalink,comments_count", "limit": 50}, limit=50)
    sent = skipped = 0
    for m in media:
        if now - parse_ts(m["timestamp"]) > dt.timedelta(days=60):
            continue  # old posts rarely get keyword comments; keeps API calls low
        count = m.get("comments_count", 0)
        if count == 0 or (SEEN.get(m["id"]) == count and not RETRY.get(m["id"])):
            continue  # nothing new on this post since the last check
        try:
            comments = paged(f"{m['id']}/comments",
                             {"fields": "id,text,timestamp,username,replies{username}", "limit": 50})
        except RuntimeError as e:
            print(f"! cannot read comments of {m['id']}: {e}")
            continue
        SEEN[m["id"]] = count
        RETRY[m["id"]] = False
        for c in comments:
            if c.get("username", "").lower() == username.lower():
                continue
            if now - parse_ts(c["timestamp"]) > WINDOW:
                continue
            handled = any(r.get("username", "").lower() == username.lower()
                          for r in c.get("replies", {}).get("data", []))
            if handled:
                continue
            dm = match(c.get("text"), rules)
            if not dm:
                continue
            reply = random.choice(replies).replace("{username}", c.get("username", ""))
            print(f"-> @{c.get('username')}: '{(c.get('text') or '')[:60]}' on {m.get('permalink')}")
            if DRY:
                print(f"   DRY RUN, would DM: {dm[:80]}... and reply: {reply}")
                continue
            try:
                private_reply(ig_id, c["id"], dm)
            except RuntimeError as e:
                print(f"   ! DM failed, comment left unanswered so it is retried: {e}")
                skipped += 1
                RETRY[m["id"]] = True
                continue
            try:
                call("POST", f"{c['id']}/replies", {"message": reply})
            except RuntimeError as e:
                print(f"   ! DM sent but public reply failed (it may be DMed again next run): {e}")
            sent += 1
            time.sleep(random.uniform(4, 9))  # spread sends out, never burst
    print(f"{dt.datetime.now(dt.timezone.utc):%H:%M:%S} UTC: {sent} sent, {skipped} failed, "
          f"{len(media)} posts checked")
    return skipped


def main():
    username, ig_id = detect_api()
    rules, replies = load_rules()
    print(f"Account @{username} ({ig_id}), API {API}, {len(rules)} keyword rules"
          + (" [DRY RUN]" if DRY else ""))
    loop = float(os.environ.get("LOOP_MINUTES", "0") or 0)
    pause = float(os.environ.get("POLL_SECONDS", "90") or 90)
    end = time.time() + loop * 60
    fails = 0
    while True:
        try:
            fails = run_once(username, ig_id, rules, replies)
        except Exception as e:  # keep the loop alive through network blips
            print(f"! run failed: {e}")
            fails += 1
        if time.time() + pause >= end:
            break
        time.sleep(pause)
    sys.exit(1 if (fails and not loop) else 0)


if __name__ == "__main__":
    main()
