# Continuous design & motion improvements

Every daily run ships ONE small, tested improvement to the REELS: animation, motion, cuts/transitions,
kinetic typography, timing, **voiceover** (pronunciation, pacing, pauses, emphasis, audio clarity) or
**script** (clear natural English wording, subtitle accuracy, glossary in `pipeline/VOICEOVER.md`).
The goal: every reel looks and sounds a little more polished and natural than the last.

## Pacing standard (approved by the user, 12 Nov 2026 — must hold in every reel)
Based on research (short-form retention guides + learning studies, see Log 2026-11-12):
- **The screen must visibly change at least every 3 seconds**: a new element appearing, a highlight/outline/arrow,
  a word emphasis, a code line typing, a punch-in zoom, or a cut. A static hold longer than 3 s is a bug.
  Code panels and SAP screen slides may hold the layout 3-4 s, but something inside them must still move
  (typing, outline, highlighter) so the viewer can read without the frame feeling frozen.
- Long pauses (> 0.25 s) at most ~5-8% of the reel; speaking rate ~155-170 wpm overall (default pace "snappy":
  voice +3%, tightened pauses, "beat" punch-in every ~2.6 s on longer scenes).
- Every improvement must keep or improve this; animation/cuts/typography work should add MORE meaningful
  motion every 2-3 s (word-synced emphasis, step reveals, outlines), never motion that makes text hard to read.

## Rules (must follow)
1. **Every run ships TWO improvements (user decision, 12 Nov):** one VISUAL + one AUDIO/WORDS.
   - Visual rotates: animation → cuts → typography → animation … (`state.json` → `improve_next.visual`)
   - Audio/words rotates: voice → script → sound/timing → voice … (`state.json` → `improve_next.audio`)
   For each: do 1-2 web searches for a current technique, pick ONE idea that fits the clean notebook look and can be
   built with PIL + ffmpeg + Kokoro (or the top unchecked backlog item in that area), implement, test, keep or revert
   it ON ITS OWN. After the run advance both pointers, even if a change was skipped. A failed improvement never
   blocks the other one or tomorrow's reels.
2. Each change is small and focused (usually 10-80 lines). Script changes go in `pipeline/VOICEOVER.md`, the
   generator's checks, and upcoming UNPUBLISHED day files (never published reels).
3. Never change the fixed brand: palette (cream paper, ink, SAP blue, yellow highlighter), fonts, sizes,
   the notebook grid (text baselines on ruled lines), the JSON schema (old day files must still render),
   voice model (am_michael), 12-18 s length, the follow end card, captions or hashtag rules. No whoosh/swoosh on cuts.
   Motion must stay readable: no text moving while the viewer needs to read it, nothing faster than ~0.25 s for text.
4. Test EACH change before keeping it: render `pipeline/days/2026-11-12.json` (2 reels) and `pipeline/days/2026-11-21.json`
   (interview_chat) into a temp folder. Look at 8 frames per reel plus a strip of frames 0.1 s apart around one cut;
   confirm video + audio and 12-18 s; no OVERLAP/other WARNING. Voice changes: compare voiceover_script.txt and
   durations before/after and confirm no clipping (ffmpeg volumedetect max_volume < -0.5 dB).
   If broken, overlapping, harder to read/hear, or simply not better: revert just that change (git checkout / git stash it).
5. Commit each kept change separately as `Improve (<area>): <short description>` and add one Log row per change
   (date, area, technique + source URL, what changed, why it is better). Keep backlog boxes ticked.

## Backlog (reels; research-first — carousel/post sections are legacy)

### Reel
- [x] Rotating reel transitions: rise, slide (page push), zoom (2026-11-11)
- [x] Highlighter "draw-on": yellow marker sweeps left→right behind words on reels instead of appearing at once (2026-11-16)
- [x] Code typing per character (typewriter) with a blinking cursor (2026-11-11)
- [x] Spotlight the code line being explained (2026-11-11)
- [ ] Hook punch-in: first 0.6 s of the reel zooms from 1.12 → 1.0 for a stronger first frame — tried 19 Nov (1.08 → 1.0 in 0.45 s): invisible because the cover is still empty then; reverted. Retry only together with a first frame that already shows the title
- [x] Handwritten circle + arrow + note on the bug line (2026-11-11)
- [x] Caption pill: bounce on each new chunk (29 Nov: scale 0.86 -> overshoot -> 1.0 in 0.26 s; tilt not done)
- [ ] End card: "Follow" button pulses twice; progress bar fills with a soft glow
- [x] Transitions + pace chosen per format (2026-11-11)
- [x] Karaoke active word in the caption toast (2026-11-25)
- [x] Ducker lookahead + hold + release, no pumping (2026-11-25)
- [ ] Beat-synced cuts: snap scene changes to the nearest sentence pause in the voiceover
- [ ] Cut landing: ease-out + small overshoot (back 0.6, ~19 px) on the camera track + old slide dims on exit — tried 28 Nov, reverted: the fast exit only moves the empty between-slides frame earlier (0.1 s strip around the 28 Nov key-points cut at 21.4 s), not clearly better. Retry only with a carried element across the cut so the middle frame is never empty
- [ ] Interview chat: typing-dots bubble ("...") before each message appears
- [ ] Quiz: options shake slightly during the countdown; wrong options fade when the answer is revealed
- [ ] Story: subtle film-grain/vignette and a ticking-clock SFX on the time kicker
- [ ] Number format: big number flips like a page counter between scenes
- [ ] Table: rows slide in with a pen-underline under the best option
- [ ] Flow: arrows draw step by step synced to the voice
- [ ] Sound polish: a tiny soft "tick" when each code line appears (no whoosh on cuts — user disliked it)

### Reel — ideas from research (2026-11-12)
- [x] Automatic "static hold" check in generate.py: samples frames every 0.5 s, warns "STATIC: ..." if the picture
      barely changes for more than 3 s (12 Nov)
- [x] Keyword beats: punch-in exactly when a *highlighted* title/heading word is spoken, plus fill beats every ~2.6 s;
      no beats on code/screen/compare/table/bug scenes (reading time 3-4 s, motion comes from typing/outlines) (12 Nov)
- [x] Mid-reel re-hook: reels > 20 s get a stamp ("Remember this" for course, "Watch this" otherwise, or
      post "rehook": {"stamp": "Common mistake", "slide": 2}) + stamp sound near 45% of the reel (12 Nov)
- [ ] Re-hook stamp text from the content: write a matching voice line on that slide ("Common mistake: ...")
- [ ] SE11 screen: move the outline to each field exactly when the voice names it (word-timed focus)
- [x] Snappy pace as default: tighter pauses, voice +3%, beat punch-ins every ~2.6 s (user approved 12 Nov)
- [ ] Hook pattern interrupt: frame 1 starts already readable (title fully on screen at t=0) then a 1.08→1.0 punch-in in 0.4 s
- [ ] Anticipation + overshoot: pops dip 3% before growing and settle with a small overshoot (ease_back tuned per element)
- [x] Follow-through: rising text overshoots ~4.6 px once and settles (ease_back on position) (12 Nov)
- [x] Follow-through: after a block lands, its highlighter/underline settles 80 ms later (secondary motion) — done 27 Nov (keynote: accent underline under highlighted heading words, ~0.15 s after the word)
- [ ] Match cut: the highlighted key word of scene N flies/morphs into the heading position of scene N+1
- [ ] Cut on action: start the next scene's transition while the last element is still moving (overlap 0.12 s) — tried 15 Nov as a 1.2 % pre-cut shrink: invisible at 0.1 s steps, reverted; retry only with a clearly visible lead-in (e.g. 3 % + the chip/heading moving first)
- [x] Word-level emphasis synced to voice: the key word pulses exactly when it is spoken — done 29 Nov (keynote heading words, 1.07x swell + settle in 0.4 s)
- [ ] Parallax: ruled paper drifts 6-10 px slower than content during slide/zoom transitions (depth)
- [ ] Motion blur / smear on fast transitions (blend 2-3 sub-frames) for smoother 30 fps movement
- [ ] Ease library: replace linear moves with easeOutExpo / easeInOutCubic consistently; test curves frame by frame

### Voice (research-first)
- [x] Hook beat: a held ~0.5 s pause after the hook sentence before the recap line — done 27 Nov (`HOOK_BEAT`)
- [x] Pause map: 0.25 s after commas, 0.45 s after full stops, 0.6 s between scenes (instead of one fixed gap) — 29 Nov: sentence-end pauses keep 0.36 s, commas 0.2 s (scene gaps unchanged)
- [ ] Word-timeline drift: the proportional word timeline (`word_timeline`) runs about 0.5-1.0 s EARLY in the middle of long slides (measured 29 Nov with silencedetect on the GUI_UPLOAD reel, before and after the pause map). Fix: anchor sentence starts to the real pauses in the TTS clip
- [ ] Key-word emphasis: slow the sentence containing the *highlighted* word by 5% and add a 0.15 s pause before it
- [ ] Pronunciation audit: render every SAY entry once, list any that sound wrong, fix spellings (e.g. sy-subrc, SM30, BSEG)
- [ ] Per-sentence speed: hook sentence 1.05x, explanation 0.97x, CTA 1.0x
- [x] De-esser after the compressor in VOICE_POLISH (deesser i=0.5): 5-9 kHz band ~5 dB lower vs. overall, no clipping (12 Nov)
- [ ] Warmer EQ (low-shelf +1.5 dB at 180 Hz) in VOICE_POLISH; keep loudness -14 LUFS — tried 19 Nov (+1.5 and +3 dB): low band moved only 0.3-0.6 dB after the compressor (am_michael is already low-heavy); not clearly better, reverted
- [x] Smooth ducking: 60 ms lookahead + 60 ms attack ramp + 160 ms hold, per-sample gain (2026-11-16)
- [ ] Room tone: very quiet noise bed under the voice so gaps don't feel dead (no music, no whoosh)
- [ ] Automatic pronunciation check: if a small offline ASR (pip-installable, no Hugging Face) is available, transcribe the reel and flag words that differ from the script

### Script (research-first; was "Translation" while voiceovers were Hinglish)
- [x] generate.py check: warn if a `voiceover` sentence is longer than 16 words (15 Nov; passive voice not checked)
- [x] generate.py check: warn if `spoken` and `voiceover` differ in word count by > 25% (captions out of sync) (15 Nov)
- [x] generate.py check: warn on code symbols (@ = -> #( ) in a voiceover, bare digits, and the word ABAP (15 Nov)
- [ ] Grow VOICEOVER.md glossary with 10 more ABAP terms as developers say them (BAdI, user exit, IDoc, LUW, COMMIT WORK ...)
- [x] generate.py check: hook (first spoken sentence) over 8 words, and course parts 2+ without the recap line 'Last time we learned X. Now, Y.' (20 Nov)
- [x] generate.py check: CUE warnings when a sync word is never spoken or sits in the last 3 words of its slide (element lands too late) (28 Nov)
- [ ] Hook library in VOICEOVER.md: 15 proven English opening lines by format (bug_hunt, quiz, story ...)
- [ ] Caption chunking: break captions at natural phrase boundaries, never between a number and its unit

### Carousel
- [ ] Carousel progress dots on every slide; "swipe" arrow nudges on the cover
- [ ] Cover slide: big handwritten number badge for list posts ("10")
- [ ] Cover: bigger hook — handwritten kicker with a hand-drawn underline + a small arrow to the title
- [ ] "Swipe →" handwritten note on the cover, bottom-right
- [ ] Slide numbers like notebook page numbers ("2/7") in the margin, handwritten
- [ ] Recap slide before CTA: 3 ticked one-liners summarising the carousel
- [ ] Code slides: line numbers in the margin + one key line highlighted with marker
- [ ] Consistent spacing rhythm: same top offset and gaps on every inner slide
- [ ] CTA slide: "Save this for your next interview" with a hand-drawn bookmark icon

### Single post
- [ ] Sticky-note style for highlight boxes (slight rotation + paper shadow) on static slides
- [ ] Subtle paper grain texture and soft shadow under code boxes
- [ ] New post kind: "mistake card" (red X on wrong code, green tick on right code side by side)
- [ ] Cheat-sheet posts: two-column layout with section labels in SAP blue small caps
- [ ] Handwritten margin note pointing at the single most important row
- [ ] Footer strip: "@abapcodevault · save for later" with a small bookmark doodle
- [ ] Code-only posts: soft card shadow + tab label ("ABAP 7.40") on the code box
- [ ] Title block: heavier weight + marker on 1-2 words + thin rule under it
- [ ] Tables: zebra rows on paper tint, header row in SAP blue, check/cross icons drawn by hand

## Log
| Date | Area | Change | Why |
| --- | --- | --- | --- |
| 2026-11-11 | Reel cuts | Transitions rotate between rise, slide (header stays fixed) and zoom | Same fade every cut felt repetitive; variety keeps attention |
| 2026-11-11 | Variety engine | 8 reel formats, 8 carousel formats, 8 post formats; 13 new slide kinds; stamp/typewriter/draw-on/slide anims; circle/arrow/strike/tick/spotlight overlays; whip/flip/wipe transitions; fast/calm pacing; stamp/tick/scratch SFX | Every post feels different while the brand stays fixed |
| 2026-11-11 | Static slides | Light notebook theme, highlighter on key words, handwritten notes, auto-fit lists | Final brand design; lists never overflow |
| 2026-11-12 | All (static + reels) | Notebook grid: every text baseline on a ruled line, fixed line pitches (64/128), header/footer on rules, code & highlight boxes between rules, centring in whole lines, list rows with aligned description column, equal-height choice cards, matched code size in compare slides, footer/caption overflow check | User: text alignment and line height looked uneven against the ruled paper |
| 2026-11-12 | pace (all) | Research: 140-160+ wpm for short-form, visual change every 2-3 s (3-4 s for educational), cut pauses (FlowShorts, Noiz, Kwebby, Lilach Bullock, SocialGrow; Tes/UCLA: comprehension intact up to 1.5x). Measured our reels: 14-18% silence, 6-7 s static scenes. New default pace "snappy": pauses tightened (silence 14% -> 5%), voice +3%, punch-in beat every 2.6 s. Announcement test 24.9 s -> 22.5 s | User compared and approved |
| 2026-11-12 | animation/cuts | Keyword-synced punch-ins + fill beats (change every 2-3 s), reading scenes exempt; mid-reel re-hook stamp for reels > 20 s; automatic STATIC check (> 3 s without visible change) | User request from research findings |
| 2026-11-12 | animation | Follow-through/settle: "up" blocks overshoot ~4.6 px and settle once (restrained bounce, 2-8 px, one rebound) — https://cursa.app/en/page/polish-pass-overlap-secondary-motion-and-subtle-texture | Motion feels considered, not mechanical; still readable |
| 2026-11-12 | voice | De-esser after compression (deesser i=0.5 m=0.5 f=0.45); sibilance band vs. overall -13.3 dB -> -18.2 dB, peak -1.4 dB — https://www.finchley.co.uk/finchley-learning/visual-podcast/audio-engineering-in-a-professional-podcast-post-production-concepts-and-practices-mixing-domains-and-objectives | Softer harsh s/t sounds on phone speakers and earbuds |
| 2026-11-12 | motion graphics | screen: SE11 rows appear fast, pointer glides in, clicks (double ripple), field gets SAP focus, key value types in with caret, then red box; flow: side rail with a looping packet that lights each step; stamp landing shake. Approved by user, live from the 13 Nov reels (re-rendered on user request). Background code symbols were tried and rejected. | Reels feel more alive / interactive |
| 2026-11-12 | transitions/motion | Reference-reel set A-E: soft cut + early chip, grow-in cards with outline flash synced to spoken words, word-by-word headings, versus cards with strike + badges, comment box typing a keyword on the end card. Approved by user, live from 13 Nov. Not yet: word carried across the cut, runtime meter (backlog). | Closer to the reference reel; every scene builds as it is said |
| 2026-11-12 | script/visual/audio | Story rules: problem-first hooks, problem-mistake-fix-payoff with open-loop endings, sap_error + output kinds, signature cut + Remember sounds, end-of-reel quiz, seamless loop fade. Approved by user, live from 13 Nov. Presenter (4a) waits for the user's character. | Hooks + story + rewatches |
| 2026-11-14 | length | User removed the 30 s reel limit: reels are as long as their one idea needs (generator cap = 900 s, the Instagram API maximum; no voice speed-up). Parts are split by idea, not seconds. | User request |
| 2026-11-14 | length | User: explain each idea well, no 30 s squeeze, but watchable to the end. Target 30-60 s, warn above 90 s, voice never sped up; longer ideas become the next part. | User request |
| 2026-11-15 | script | Script check `script_lint()` in generate.py: every reel's voiceover is checked before TTS for code symbols, bare digits, the spoken word ABAP, sentences over 16 words and spoken/voiceover word-count drift > 25 %; each hit prints as "SCRIPT: ..." in the OVERLAP WARNING block so the run must fix it. Caught an 18-word sentence in the 19 Nov draft (split it). Technique: one idea per short sentence and subtitle chunks a viewer reads in one glance — https://www.opus.pro/blog/instagram-reels-caption-subtitle-best-practices , https://subclip.app/blogs/animated-captions-2026-best-practices-reels-shorts-x-exporting-srt | The VOICEOVER.md rules were only checked by hand; now a broken line can't slip into a rendered reel |
| 2026-11-15 | cuts (skipped) | Tried "cut on action": outgoing scene eased into a 1.2 % shrink 0.12 s before each soft cut, continuing into the transition — https://www.schoolofmotion.com/blog/six-essential-motion-design-transitions-tutorial . Regress render of 13 Nov: no warnings, diff only in the 4 frames before each cut, but the strip showed no visible difference, so not clearly better. Reverted. | Rule 4: keep only if clearly better |
| 2026-11-16 | typography | Highlighter draw-on: the yellow marker behind *highlighted* words in cover titles and slide headings now sweeps left -> right in 0.35 s, 0.25 s after the line lands (`sweep_frames()`, `line_img(sweep=)`, MARKER_SWEEP); end state identical — https://www.tella.com/motion/animated-text-highlight | Draws the eye to the key words right after they appear and adds a visible change in the first seconds; no layout/colour change |
| 2026-11-16 | sound/timing | Music-bed ducking reworked in `duck_under()`: 60 ms lookahead (music dips before the first syllable, not on it), 60 ms attack ramp instead of an instant drop, 160 ms hold to bridge gaps between words (no pumping), gain interpolated per sample instead of 20 ms steps (no zipper noise); release and depth unchanged. Peaks -1.4/-1.5 dB, loudness unchanged — https://www.soundonsound.com/techniques/duck-tales | Cleaner word onsets and a steadier bed under speech; room tone skipped because the music bed already fills gaps |
| 2026-11-19 | animation (skipped) | Tried hook punch-in: first scene starts 8 % closer and settles to 1.0 in 0.45 s (`HOOK_PUNCH`) — https://www.capcut.com/create/zoom-effects-for-tutorial-videos-guide-attention . 0.1 s strip of 2026-11-13 reel 1 vs base: the zoom happens while the cover is still empty, so it is invisible. Reverted. | Not clearly better |
| 2026-11-19 | voice (skipped) | Tried a warm low-shelf in VOICE_POLISH (+1.5 dB and +3 dB at 160-180 Hz) — https://www.musicguymixing.com/eq-for-voice-over/ . Isolated Kokoro test: low band vs total moved only 0.3-0.6 dB after the compressor, full reel +0.2 dB; no clipping (max -1.5 dB) but no audible gain, risk of mud on phone speakers. Reverted. | Not clearly better |
| 2026-11-20 | script | `script_lint()` now also checks the reel structure: the hook (first spoken sentence) must be 8 words or fewer (`SCRIPT_HOOK_MAX`), and every course part from 2 on must have the recap line "Last time we learned X. Now, Y." after it. Lint-only, render unchanged; run on 13/19/20 Nov: 20 Nov clean, flags the two 13 Nov hooks of 9 and 13 words written before the rule. Technique: hook in the first 3 seconds, one short line, then the bridge — https://captions.ai/blog/how-to-write-short-form-video-scripts , https://www.hooked.so/blog/script-for-youtube-video | The hook-length and recap rules were only checked by hand; now a long hook or missing recap prints as a SCRIPT warning before rendering |
| 2026-11-20 | cuts (skipped) | Tried cut continuity on the soft cut: the incoming page rises 36 px into place while it fades in (`SOFT_RISE`), continuing the outgoing shrink — https://www.schoolofmotion.com/blog/six-essential-motion-design-transitions-tutorial , https://open-design.ai/blog/motion-graphics-transitions/ . Regress render of 13 Nov: no new warnings, same durations, but the 0.1 s strip differs in only one frame per cut (heading ~5 px lower while still faint) because the rise happens while the new page is nearly empty. Not clearly better, reverted. Retry only with the rise on the first content block (grow-in), not on the page fade. | Rule 4: keep only if clearly better |
| 2026-11-25 | typography | Caption toast (keynote engine): the word being spoken lights in the accent colour, karaoke-style; caption_chunks() now passes per-word times ("w"), E.toast() takes o.hl. One accent colour, same size/position. Tested with stills of the 26 Nov 1 PM reel (0.4 s apart): readable, highlight follows the voice — https://openclip.app/use-cases/karaoke-captions , https://www.opus.pro/blog/best-caption-presets-styles-boost-retention | Eyes follow the voice; the subtitle moves with every word instead of sitting still |
| 2026-11-25 | sound/timing | Keynote mix ducker: 10 ms control frames, 60 ms lookahead, 220 ms hold, 300 ms release ramp (was a symmetric 120 ms average). Offline test on the 26 Nov 1 PM reel (same voice + events): music-bed pump-ups during speech 41 -> 5, first dip 80 ms -> 20 ms after start, peak -1.0 dB — https://www.finchley.co.uk/finchley-learning/visual-podcast/audio-engineering-in-a-professional-podcast-post-production-tools-duckers , https://www.soundonsound.com/techniques/duck-tales | Bed no longer swells in every gap between words; steadier, calmer under the voice |
| 2026-11-27 | animation | Follow-through on headings (keynote reel.js `rich()`): every *highlighted* heading word gets a thin accent underline that draws left to right ~0.15 s after the word lands (secondary motion; same accent colour, no new elements) — https://www.toptal.com/designers/ui/motion-design-principles , https://mintlify.com/raphaelsalaja/userinterface-wiki/animation/12-principles-of-animation . Regress render of 13 Nov vs base: 0.25 s strip around the first cut shows the underline settling after the words; no new warnings, nothing overlapping. | The key words now land twice (word, then underline), so the eye goes to them first |
| 2026-11-27 | voice | Hook beat: slide 1 is synthesized as hook sentence + rest, joined by a held 0.5 s pause (`HOOK_BEAT`, `split_hook()`), applied after the snappy tighten so it isn't collapsed — https://syllaby.io/blog/voiceover-pacing-silence-trimming-retention-editing/ , https://www.gofaceless.ai/blog/optimize-video-engagement-pattern-breaks . Regress 13 Nov: pause after the hook 0.22-0.26 s -> 0.58-0.61 s, reels +0.3-0.4 s, max_volume -1.2 to -1.5 dB, video+audio OK, no new warnings. | The hook gets a beat to land before the recap starts, instead of running straight into it |
| 2026-11-28 | script | Cue check `cue_lint()` in generate.py: every sync word (versus say, grid tiles, items, row_say, focus_say, scene say_*) must be spoken in its slide (voiceover or spoken text) and not in its last 3 words; prints "CUE: ..." (advisory, check stills). VOICEOVER.md rule added. Found in today's run: reel 1 ZZPRIORITY card + "ZZ prefix" tile and reel 4 "activation fails" never showed because their words ended the slide; the check flags exactly those, and 1-2 per day in 25-27 Nov files. Mayer's temporal contiguity principle (words and the matching visual at the same time) — https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf | Every element the voice names now gets a warning if it would land after the voice has moved on |
| 2026-11-28 | cuts | SKIPPED (reverted): camera track with easeOutBack landing (CUT_BACK 0.6) + exit dim to 45 %, per "fast out, slow in" exit/entrance easing — https://learn.microsoft.com/windows/uwp/design/motion/timing-and-easing , https://web.dev/articles/the-basics-of-easing . Strip 21.0-21.7 s (0.1 s) of the 28 Nov key-points reel vs base: old slide gone 0.1 s earlier, but the mid-travel frame is just as empty and the overshoot is invisible at 30 fps. | Not clearly better; reels stay on the approved track |
| 2026-11-28 | typography | Word emphasis synced to voice (keynote reel.js `header()` + `rich(pulse=)`): each *highlighted* heading word swells to 1.07x and settles over 0.4 s at the moment the voice says it (cue from word timings; words not spoken don't pulse). Underline and layout unchanged — https://www.tella.com/motion/kinetic-typography , https://www.capcut.com/features/how-to-make-kinetic-typography-capcut-workflow . Test: 29 Nov FAQ reel vs base, 0.1 s strip at 44.75 s: "isn't" swells on "classic code isn't going away", stays readable, no overlap, no new warnings. | The heading's key word lands a second time exactly when it is heard, linking ear and eye |
| 2026-11-28 | sound/timing | SFX duck under speech (keynote_reel.py `build_mix`): foley now follows the voice ducker at 0.55 depth (about -3.5 dB under speech, was about -1.7 dB); SFX in gaps unchanged — https://www.soundonsound.com/techniques/duck-tales . Test: 29 Nov FAQ reel vs base: 26 of 31 events land during speech; those windows 0.3-0.8 dB lower overall, loudness -14.1 LUFS both, max_volume -1.3 dB, video+audio OK, same duration. | Pops and thumps no longer sit on top of consonants; the voice stays the clearest thing in the mix |
| 2026-11-29 | animation | Caption bounce (keynote reel.js `drawCaption`): every new subtitle chunk lands like a sticker, scale 0.86 -> slight overshoot (easeOutBack 2.4) -> 1.0 in 0.26 s around its own centre; toast, karaoke word and position unchanged — overshoot/settle per the 12 principles, https://mintlify.com/raphaelsalaja/userinterface-wiki/animation/12-principles-of-animation , https://www.toptal.com/designers/ui/motion-design-principles . Test: 0.05 s still strip at the 7.5 s caption change of the 30 Nov GUI_UPLOAD reel vs base (first try at 0.93 was invisible, raised to 0.86); full re-render of the 4 reels for 30 Nov, contact sheets checked. Base 13 Nov render skipped (time). | Each new line of subtitles now pops in, so the eye notices the change and reads it |
| 2026-11-29 | voice | Pause map (generate.py `tighten_audio`, `SENT_GAP` 0.36 / `SENT_LONG` 0.38): raw TTS pauses longer than 0.38 s (sentence ends) keep 0.36 s, comma pauses stay at the 0.2 s snappy cap; `word_timeline` gives sentence-final words extra weight for the pause — https://www.narakeet.com/blog/text-to-speech-videos.html , https://typecast.ai/learn/?p=15202 . Test: one sentence group 10.51 s -> 10.94 s, gaps after full stops 0.2 -> 0.36 s, commas unchanged; 30 Nov reels +2.3 to +3.2 s (all under 80 s), max_volume -1.4 dB, video+audio OK, cue drift vs real speech the same as before (-0.4 to -1.0 s; pre-existing, added to the backlog). | Full stops now sound like full stops; the snappy cap had made every pause the same length |
| 2026-12-01 | script | Caption-hook check in `script_lint()` (generate.py): prints "SCRIPT: caption line 1 of <slug> is not the spoken hook" when the caption's first line doesn't repeat the reel's first spoken sentence (normalized; a caption line covering the first two sentences also passes). Caught 2 old mismatches in 2026-11-13.json; today's reels pass — https://www.opus.pro/blog/instagram-reels-caption-subtitle-best-practices | The README requires caption line 1 = the reel's hook (the same hook on screen, in the voiceover and in the caption). Until now this was checked only by hand, and today the hook was rewritten twice for the 8-word rule. (backup run) |
| 2026-12-01 | cuts | Cut marker on the progress bar (keynote reel.js `chrome()`): on every cut, the finished segment flashes white and a lime dot pops at the start of the next segment (fades over 0.4 s, in sync with the pluck on the cut). Checked with a 0.1 s strip around the 9.7 s cut of the 13 Nov ddic-basics reel — https://www.adorama.com/alc/editing-cuts-in-video/ | A visible beat on each cut, so the viewer sees "next step" and how far along the reel is. It stays in the chrome and never covers the content. (backup run) |
| 2026-12-01 | first second (skipped) | Tried a bigger meme setup line in memes.js (62 -> 78 px, VIRAL_PLAN hook rule >= 64 px) — https://www.opus.pro/blog/instagram-reels-caption-subtitle-best-practices , https://blitzcutai.com/blog/visual-hooks-instagram-reels . Stills of the 2 Dec meme at 0.0 / 8.0 s: the line wraps to 2 lines, pushes the stacked beats ~40 px down and collides with beats placed by "y" (counter overlaps the ST22 panel). Reverted. Retry with a fit-to-one-line size (fitPx 62-84) so the stack doesn't move. | Not clearly better: breaks beats with fixed y |
| 2026-12-07 | characters (step 2: face) | cast.js: slightly oval head (44x49), ears with inner shading, eyebrows on every mood (mood-shaped), small nose, eyelash option (women), moustache option (men, with every beard), salt-and-pepper hair + grey brows for senior roles (boss/ceo/auditor); earrings moved to the ear lobes. Tested on a 12-role grid, seeds a and x7, before/after. | Faces read as people instead of emoji: brows carry the emotion, ears/nose give a real head, moustache and grey hair add Indian-office authenticity |
| 2026-12-08 | characters (step 3: look) | cast.js: trousers in their own colour (navy, khaki, black, denim, charcoal; kurta keeps light pyjamas) with a crease, shoes with a heel, rounded toe, sole and toe shine (black or brown), thin dark outline on torso, arms, legs, shoes and head, soft top-left light on torso and face, ribbed neckline on tee/hoodie/sweater, white shirt cuffs on blazer/shirt, a ground shadow that stays on the floor while the body bobs. Tested on stills of the 8 Dec R2R reel (hook 2.0 s, dev 66 s) before/after. | Characters read as drawn people standing on a floor instead of flat stickers; clothes have separate parts |
