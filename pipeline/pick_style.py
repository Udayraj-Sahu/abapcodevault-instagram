"""Pick a style pack for the next reel (user rule, 5 Dec 2026).

Every reel must differ from the previous reel in EVERY aspect (colour, background, captions, motion, sound effects,
voice, pace) and its combination must never have been used before, until one reel reaches 20,000 views. After that
state.json viral.locked_style holds the winning style and this script returns it unchanged.

Usage:  python3 pipeline/pick_style.py            -> prints one style JSON (does not save)
        python3 pipeline/pick_style.py --take SLUG -> picks, records it in state.json viral.style_log, prints it
Put the printed object into the reel's day-file entry as "style", and its "voice" / "pace" as the reel's "voice" / "pace".
"""
import json, os, random, sys

HERE = os.path.dirname(os.path.abspath(__file__))
STATE = os.path.join(HERE, "state.json")

DIMS = {
    "accent": ["#B7F34A", "#FF8A3D", "#4FD8FF", "#FF5FA2", "#FFD23F", "#A78BFA", "#2EE6A6", "#FF4D4D", "#7CB8FF"],
    "bg": ["midnight", "navy", "plum", "forest", "ember", "graphite", "teal", "wine"],
    "captions": ["kinetic", "word", "boxed", "lower", "toast"],
    "motion": ["vertical", "horizontal", "zoom", "cut", "tilt", "drift"],
    "sfx": ["standard", "punchy", "soft", "minimal"],
    "voice": ["am_michael", "am_adam", "am_echo", "am_eric", "am_liam", "am_onyx", "am_puck", "am_fenrir",
              "af_heart", "af_bella", "af_nicole", "af_sarah", "bm_george", "bm_lewis", "bm_daniel", "bf_emma", "bf_isabella"],
    "pace": ["snappy", "calm", "fast"],
    "grid": [True, False],
}
CUTS = ["wipe", "iris", "glitch", "whip", "flash", "slice", "spin", "zoomthrough", "stamp"]   # per-cut transitions
# pace only has 3 values and grid 2, so "different from the previous reel" is enforced for them too (they cycle)
KEYS = list(DIMS)


def load():
    with open(STATE) as f: return json.load(f)


def pick(st, rng=random):
    v = st.setdefault("viral", {})
    if v.get("locked_style"): return dict(v["locked_style"])
    log = v.get("style_log", [])
    prev = log[-1]["style"] if log else {}
    used = {json.dumps({k: e["style"].get(k) for k in KEYS}, sort_keys=True) for e in log}
    recent = log[-4:]   # also avoid the last 4 reels' accent + background so the feed never looks repetitive
    for _ in range(500):
        s = {}
        for k in KEYS:
            opts = [o for o in DIMS[k] if o != prev.get(k)]
            if k in ("accent", "bg"):
                o2 = [o for o in opts if o not in {e["style"].get(k) for e in recent}]
                opts = o2 or opts
            s[k] = rng.choice(opts)
        prev_cuts = set(prev.get("cuts") or [])
        s["cuts"] = rng.sample([c for c in CUTS if c not in prev_cuts] or CUTS, 4)   # 4 cut types, none from the previous reel
        s["cast_seed"] = "%08x" % rng.getrandbits(32)   # new faces / outfits for every reel (cast.js actor(..., seed))
        if json.dumps({k: s[k] for k in KEYS}, sort_keys=True) not in used: return s
    return s


if __name__ == "__main__":
    st = load(); s = pick(st)
    if len(sys.argv) > 2 and sys.argv[1] == "--take":
        st["viral"].setdefault("style_log", []).append({"slug": sys.argv[2], "style": s})
        with open(STATE, "w") as f: json.dump(st, f, indent=1, ensure_ascii=False)
    print(json.dumps(s))
