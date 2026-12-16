"""Upload each reel to YouTube Shorts right after it is live on Instagram (user request, 5 Dec 2026).

Secrets (GitHub repo secrets): YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (OAuth with the
https://www.googleapis.com/auth/youtube.upload scope, for the channel that should own the Shorts).

For every key in published.json (posted on Instagram) that is not yet in youtube.json and was published in the
last 3 days, it uploads queue/<folder>/reel.mp4 with the caption's first line as the title and the caption +
hashtags as the description, then records the video id and the privacy status YouTube reports.

Note: videos uploaded from an UNVERIFIED Google API project are locked to private by YouTube. If the first
upload comes back private, stop and get the project audited (or use the YouTube app) before uploading more.
Never prints secrets.
"""
import datetime as dt
import json
import re, subprocess
import os
import sys
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOG = os.path.join(ROOT, "youtube.json")
MAX_AGE_DAYS = 3
# Backfill (user, 6 Dec): upload ALL reels published on Instagram that are not on YouTube yet, oldest first,
# at most BACKFILL_PER_RUN per run so the channel isn't flooded (runs after every Instagram post).
BACKFILL = False   # user 17 Dec 2026: no old reels on YouTube, they used up the channel's daily upload limit
BACKFILL_PER_RUN = 4
# YouTube API quota: 10,000 units a day and one upload costs 1,600, so at most 6 uploads a day.
# The workflow runs after each of the 3 daily Instagram posts: 2 uploads per run (newest first) = 6 a day.
MAX_PER_RUN = 2


def http(method, url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            return r.status, dict(r.headers), r.read()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read()


def access_token():
    body = urllib.parse.urlencode({
        "client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"}).encode()
    code, _, out = http("POST", "https://oauth2.googleapis.com/token", body, {"Content-Type": "application/x-www-form-urlencoded"})
    if code != 200:
        sys.exit(f"YouTube token refresh failed ({code}): {out[:300]!r}")
    return json.loads(out)["access_token"]


def yt_title(first, post):
    """Short, searchable YouTube title (YouTube only, user 11 Dec 2026): keyword first, about 50 characters."""
    if post.get("yt_title"):
        return post["yt_title"].strip()[:70]
    t = first.strip()
    m = re.match(r"(?i)interviewer asks:\s*(.+?)(?:[.?]\s+most freshers.*|$)", t)
    if m:
        q = m.group(1).strip()
        t = "SAP Interview: " + q.rstrip(".?") + ("?" if q.endswith("?") or re.match(r"(?i)(how|what|why|when|which|who|can|is|are|do|does)\b", q) or "?" in t[:len(q) + 25] else "")
    else:
        m = re.match(r"(?i)client says:\s*(.+?)(?:\.\s.*|$)", t)
        if m:
            t = "SAP Project: " + m.group(1).strip().rstrip(".")
        else:
            t = re.split(r"\s\(|:\s", t)[0]
    suffix = "" if re.search(r"(?i)\b(sap|abap)\b", t) else " | SAP ABAP"
    lim = 55 - len(suffix)
    if len(t) > lim:
        t = t[:lim].rsplit(" ", 1)[0].rstrip(",.:;") + ("?" if t.endswith("?") else "")
    return t.rstrip(".") + suffix


def metadata(folder):
    cap = open(os.path.join(folder, "caption.txt"), encoding="utf-8").read().strip()
    cap = cap.replace("<", "\u2039").replace(">", "\u2192")   # YouTube rejects < and > in titles and descriptions
    try:
        post = json.load(open(os.path.join(folder, "post.json"), encoding="utf-8"))
    except Exception:
        post = {}
    lines = [l for l in cap.splitlines() if l.strip()]
    title = yt_title(lines[0] if lines else "SAP ABAP tip", post)
    # 3-5 topic hashtags only (user 11 Dec 2026): 4 from the caption + #shorts
    tags_in = [w for w in cap.split() if w.startswith("#")]
    topic = []
    for w in tags_in:
        w = w.strip(".,")
        if w.lower() not in [x.lower() for x in topic] and w.lower() != "#shorts":
            topic.append(w)
    topic = topic[:4]
    body = "\n".join(l for l in cap.splitlines() if not (l.strip() and all(x.startswith("#") for x in l.split())))
    body = re.sub(r"(\s#\w+)+\s*$", "", body).strip()
    desc = body + "\n\nMore SAP ABAP tips: Instagram @abapcodevault\n\n" + " ".join(topic + ["#shorts"])
    tags = [w.strip("#") for w in topic] + ["SAP ABAP"]
    return {"snippet": {"title": title[:100], "description": desc[:4900], "tags": tags, "categoryId": "27",
                        "defaultLanguage": "en", "defaultAudioLanguage": "en"},
            "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": False, "containsSyntheticMedia": False}}


def upload(token, folder):
    meta = json.dumps(metadata(folder)).encode()
    url = "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status"
    size = os.path.getsize(os.path.join(folder, "reel.mp4"))
    code, h, out = http("POST", url, meta, {"Authorization": f"Bearer {token}", "Content-Type": "application/json; charset=UTF-8",
                                            "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)})
    loc = h.get("Location") or h.get("location")
    if code != 200 or not loc:
        raise RuntimeError(f"start upload failed ({code}): {out[:300]!r}")
    data = open(os.path.join(folder, "reel.mp4"), "rb").read()
    code, _, out = http("PUT", loc, data, {"Authorization": f"Bearer {token}", "Content-Type": "video/mp4"})
    if code not in (200, 201):
        raise RuntimeError(f"upload failed ({code}): {out[:300]!r}")
    v = json.loads(out)
    return v["id"], v.get("status", {}).get("privacyStatus"), v.get("status", {}).get("uploadStatus")


def video(folder):
    """Return the path of reel.mp4, restoring it from git history when prune_media.py already deleted it
    after the Instagram post (the workflow checks out full history, blobs fetched on demand)."""
    path = os.path.join(folder, "reel.mp4")
    if os.path.exists(path):
        return path
    rel = os.path.relpath(path, ROOT)
    try:
        c = subprocess.run(["git", "log", "-1", "--format=%H", "--diff-filter=D", "--", rel], cwd=ROOT,
                           capture_output=True, text=True, check=True).stdout.strip()
        if not c:
            return None
        blob = subprocess.run(["git", "show", f"{c}^:{rel}"], cwd=ROOT, capture_output=True, check=True).stdout
    except subprocess.CalledProcessError:
        return None
    open(path, "wb").write(blob)
    return path


def main():
    for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"):
        if not os.environ.get(k):
            print(f"{k} not set: YouTube upload skipped")
            return
    published = json.load(open(os.path.join(ROOT, "published.json"), encoding="utf-8"))
    log = json.load(open(LOG, encoding="utf-8")) if os.path.exists(LOG) else {}
    now = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30)))
    todo = []
    for key, v in published.items():
        if key in log or "_reel_" not in key:
            continue
        try:
            when = dt.datetime.fromisoformat(v.get("published_at", ""))
        except ValueError:
            continue
        folder = os.path.join(ROOT, "queue", key)
        # only reels Instagram posted TODAY (IST), so YouTube goes out at the same time (user 17 Dec 2026)
        if BACKFILL or when.astimezone(now.tzinfo).date() == now.date():
            todo.append((when, key, folder))
    if not todo:
        print("nothing new for YouTube")
        return
    token = access_token()
    failed = 0
    todo = sorted(todo)
    recent = [x for x in todo if x[0].astimezone(now.tzinfo).date() == now.date()]
    old = [x for x in todo if x not in recent][:BACKFILL_PER_RUN] if BACKFILL else []
    done = 0
    for _, key, folder in sorted(recent, reverse=True) + old:   # newest reels first, then the oldest ones
        if done >= MAX_PER_RUN:
            break
        if not video(folder):
            print(f"{key}: no reel.mp4 in the repo history, skipped")
            continue
        done += 1
        try:
            vid, privacy, status = upload(token, folder)
            log[key] = {"video_id": vid, "privacy": privacy, "upload_status": status, "uploaded_at": now.isoformat(timespec="seconds")}
            print(f"{key}: https://youtube.com/shorts/{vid} ({privacy}, {status})")
            if privacy != "public":
                print(f"WARNING: YouTube set {key} to {privacy}. An unverified Google API project locks uploads to private; get the project audited.")
        except Exception as e:
            failed += 1
            print(f"{key}: FAILED {e}")
            if "uploadLimitExceeded" in str(e) or "exceeded the number of videos" in str(e):
                failed -= 1
                print("YouTube channel upload limit reached for now (verify the channel at youtube.com/verify to raise it); the next run continues.")
                break
            if "quotaExceeded" in str(e):
                print("YouTube daily quota used up; the next run continues.")
                break
        json.dump(log, open(LOG, "w", encoding="utf-8"), indent=1)
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
