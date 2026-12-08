#!/usr/bin/env python3
"""Engine 3 - Repetition Checker (REEL_ENGINE_RULES.md, 8 Dec 2026).

Every reel in a day file carries a "creative" block (its fingerprint):
  concept, metaphor, art, palette [hex...], hook_type, first_frame, camera [...], transitions [...], typography, scenes [...],
  camera_paths [{shot, move, from, to, easing, speed}]   (Engine 2C: one entry per shot, e.g. move "push-in",
                from "dolly -0.3 rot 3deg", to "dolly 0.12", easing "ease-out", speed "slow")
  animations {headline_reveal, wrong_answer, object_entrance, emphasis, labels, numbers}   (how things appear and move)
And a "quality" block per reel (Engine 4I learning check + 5G report), every answer true:
  beginner_can_follow, terms_explained, logical_order, example_accurate, visuals_teach, facts_correct, learns_something
  check  pipeline/days/DATE.json   compare each reel with the saved history (and with the other reels of the same day);
                                    exit 1 if a reel is missing its block or is too similar to a saved reel
  save   pipeline/days/DATE.json   append the day's fingerprints to pipeline/creative_history.json (after queueing)
History holds only reels that were really made with a fingerprint; nothing is invented. With no history yet, the
check says so ("unverified") instead of claiming the reel is unique.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HIST = os.path.join(ROOT, "pipeline", "creative_history.json")
FIELDS = ["concept", "metaphor", "art", "hook_type", "first_frame", "typography"]
LISTS = ["camera", "transitions", "scenes"]
QUALITY = ["beginner_can_follow", "terms_explained", "logical_order", "example_accurate", "visuals_teach", "facts_correct", "learns_something"]
PATH_KEYS = ["shot", "move", "from", "to", "easing", "speed"]
ANIM_KEYS = ["headline_reveal", "wrong_answer", "object_entrance", "emphasis", "labels", "numbers"]
ANIM_LIMIT = 0.6   # animation set alone: above this the reel reuses the same motion language


def anim_score(x, y):
    a, b = x.get("animations") or {}, y.get("animations") or {}
    return sum(jac(words(a.get(k, "")), words(b.get(k, ""))) for k in ANIM_KEYS) / len(ANIM_KEYS)


def path_sig(c):   # camera path signature: move + easing + speed per shot, in order
    return [f"{str(p.get('move','')).lower()}|{str(p.get('easing','')).lower()}|{str(p.get('speed','')).lower()}" for p in c.get("camera_paths") or []]
LIMIT = 0.55          # overall similarity above this = too close
WINDOW = 45           # compare with the last 45 saved reels (about two weeks)


def words(s):
    return {w for w in re.findall(r"[a-z0-9]+", str(s).lower()) if len(w) > 2}


def jac(a, b):
    return len(a & b) / len(a | b) if a and b else 0.0


def seq(a, b):   # same camera / transition sequence in the same order counts most
    a, b = [str(x).lower() for x in a or []], [str(x).lower() for x in b or []]
    if not a or not b:
        return 0.0
    same = sum(1 for x, y in zip(a, b) if x == y)
    return max(same / max(len(a), len(b)), jac(set(a), set(b)) * 0.8)


def palette(a, b):
    a, b = {str(x).lower() for x in a or []}, {str(x).lower() for x in b or []}
    return jac(a, b)


def score(x, y):
    parts = {f: jac(words(x.get(f, "")), words(y.get(f, ""))) for f in FIELDS}
    parts.update({f: seq(x.get(f), y.get(f)) for f in LISTS})
    parts["palette"] = palette(x.get("palette"), y.get("palette"))
    parts["camera_paths"] = seq(path_sig(x), path_sig(y))
    parts["animations"] = anim_score(x, y)
    w = {"concept": 2, "metaphor": 2, "first_frame": 1.5, "camera": 1.5, "transitions": 1, "scenes": 1.5, "hook_type": 0.5,
         "art": 1, "typography": 0.5, "palette": 1, "camera_paths": 1.5, "animations": 1.5}
    total = sum(parts[k] * w[k] for k in w) / sum(w.values())
    worst = sorted(((v, k) for k, v in parts.items()), reverse=True)[:3]
    return total, worst


def load(path):
    return json.load(open(path, encoding="utf-8"))


def history():
    return load(HIST) if os.path.exists(HIST) else []


def check(day):
    d, hist, bad = load(day), history()[-WINDOW:], 0
    posts = [p for p in d.get("posts", []) if p.get("type", "reel") == "reel"]
    if not hist:
        print("history: empty - uniqueness against past reels is UNVERIFIED (first reels of the new engine)")
    for i, p in enumerate(posts):
        c = p.get("creative")
        if not c:
            print(f"FAIL {p.get('slug')}: no 'creative' block (Engine 1 must define the reel's visual identity)"); bad += 1; continue
        miss = [f"camera_paths[{i}].{k}" for i, cp in enumerate(c.get("camera_paths") or []) for k in PATH_KEYS if not cp.get(k)]
        if not c.get("camera_paths"):
            print(f"FAIL {p.get('slug')}: no camera_paths (Engine 2C: start, end, easing, speed for every shot)"); bad += 1; continue
        if miss:
            print(f"FAIL {p.get('slug')}: camera path details missing: {', '.join(miss[:6])}"); bad += 1; continue
        am = [k for k in ANIM_KEYS if not (c.get("animations") or {}).get(k)]
        if am:
            print(f"FAIL {p.get('slug')}: animations not defined: {', '.join(am)} (how headlines, the wrong answer, objects, emphasis, labels and numbers appear)"); bad += 1; continue
        q = p.get("quality") or {}
        no = [k for k in QUALITY if q.get(k) is not True]
        if no:
            print(f"FAIL {p.get('slug')}: learning quality check not passed: {', '.join(no)} (Engine 4I: revise the script, then set it true)"); bad += 1; continue
        others = [(h.get("slug"), h["creative"]) for h in hist if h.get("slug") != p.get("slug")] + [(q.get("slug"), q.get("creative") or {}) for q in posts[:i]]
        best = max(((score(c, o)[0], s, score(c, o)[1]) for s, o in others), default=(0, None, []), key=lambda r: r[0])
        recent = [o for _, o in others][-3:]   # the 3 most recent reels: headline reveal and wrong-answer removal must be new
        same = [k for k in ("headline_reveal", "wrong_answer") for o in recent if jac(words((c.get("animations") or {}).get(k, "")), words((o.get("animations") or {}).get(k, ""))) > 0.6]
        if same:
            print(f"FAIL {p.get('slug')}: {', '.join(sorted(set(same)))} same as one of the last 3 reels - pick another style"); bad += 1; continue
        worst_anim = max(((anim_score(c, o), s2) for s2, o in others), default=(0, None))
        if worst_anim[1] and worst_anim[0] > ANIM_LIMIT:
            print(f"FAIL {p.get('slug')}: animations {worst_anim[0]:.2f} like {worst_anim[1]} - change how headlines / the wrong answer / objects / emphasis appear"); bad += 1; continue
        if best[1] and best[0] > LIMIT:
            print(f"FAIL {p.get('slug')}: {best[0]:.2f} similar to {best[1]} (closest: {', '.join(k for _, k in best[2])}) - revise concept / camera / scenes"); bad += 1
        else:
            print(f"ok   {p.get('slug')}: closest {best[1] or '-'} at {best[0]:.2f}")
    return 1 if bad else 0


def save(day):
    d, hist = load(day), history()
    have = {h.get("slug") for h in hist}
    for p in d.get("posts", []):
        if p.get("creative") and p.get("slug") not in have:
            hist.append({"date": d.get("date"), "slug": p.get("slug"), "topic": p.get("caption", "").split("\n")[0][:120], "creative": p["creative"], "quality": p.get("quality")})
    json.dump(hist, open(HIST, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"saved: {len(hist)} reels in creative history")


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("check", "save"):
        sys.exit(__doc__)
    sys.exit(check(sys.argv[2]) if sys.argv[1] == "check" else save(sys.argv[2]) or 0)
