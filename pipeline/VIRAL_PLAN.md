# Viral plan (user decision 1 Dec 2026): the rulebook for every reel from 2 Dec

**5 Dec 2026 (user): NO TWO REELS ALIKE until one reaches 20,000 views. Every reel differs from the previous reel in every aspect (colour, background, captions, motion, sound effects, voice, pace, scene designs and animations), no background music. Rules in section 10; they override any older fixed-style rule (lime accent, am_michael voice, kinetic captions).**

**3 Dec 2026 update (user, final): ALL THREE daily reels (13:00, 18:30, 21:15) are SAP STORY episodes: "how SAP runs a business" (an order comes in → what happens inside SAP). Rules in section 9; it overrides the pillar tables, hook rotation and quiz/cheat-sheet/interview/career rules below (keep the first-second, voice, caption and visual rules).**

Why: after 72 lesson reels the account had 9 followers, median ~80 views, ~90% of viewers skipping in the first
3 seconds and ~0 sends. Instagram's top signals are watch time, likes and SENDS (DM shares), and sends matter most
for reaching non-followers (Mosseri, Jan 2025). Lessons that need earlier parts don't get sent. Full research:
reports "Instagram virality playbook for SAP reels" (1 Dec). This file overrides older README / NIGHTLY rules where they
conflict (course reels, 4 slots, "next" end cards, 9 AM / 5 PM / 7:30 PM slots, comment_word promises).

## 1. Schedule: 3 reels a day, all automatic (IST)

| Slot | Pillar priority | Length |
|---|---|---|
| 13:00 | cheat_sheet / interview | 30-50 s / 35-60 s |
| 18:30 | sap_story (from 3 Dec, section 9) | 45-75 s |
| 21:15 | quiz ("What does this code print?", user replaced memes 2 Dec) | 15-25 s |

Weekly rotation (21 reels: quiz 6, mistake_fix 5, cheat_sheet 4, interview 4, career 2). MEMES ARE DROPPED (user, 2 Dec): never make a meme reel; the 'meme' pillar and the pov / expect_reality hooks are retired.

| Day | 13:00 | 18:30 | 21:15 |
|---|---|---|---|
| Mon | cheat_sheet (trial reel) | sap_story | quiz |
| Tue | interview | sap_story | quiz |
| Wed | mistake_fix | sap_story | quiz |
| Thu | interview | sap_story | quiz |
| Fri | cheat_sheet | sap_story | quiz |
| Sat | career | sap_story | quiz |
| Sun | mistake_fix | sap_story | interview |

From day 14 the insights loop (section 7) may move one weekly slot from the worst pillar to the best (floor 2/week).
No course lessons on Instagram. Course material (pipeline/syllabus.json, state.json course) is raw input: cut it into
standalone single-idea reels for mistake_fix / cheat_sheet / interview. Never "Part N/16", never "last time we learned".

## 2. Every reel stands alone and is built to be SENT
- A stranger who has never seen the account must get the whole point. No recap, no series dependency.
- One idea per reel. Every reel answers: "who would forward this, to whom, and why?" Write that person into the CTA.
- End on the payoff (loop back to frame 1 for memes), never on a generic follow card. The generator adds no end
  card in "mode": "viral".

## 3. The first second (the account's #1 problem: ~90% skip rate)
- Frame 1 already shows the tension or payoff: big hook text (<= 8 words) + one bold visual (red code line, ST22 dump,
  error message, number, the two characters reacting). No logo, no black lead-in, no title card, no part number,
  no slow camera move. Every element of slide 1 is visible at t = 0 (scenes start at t0 - 0.3).
- The voice starts at 0.0-0.2 s with the hook sentence (<= 8 words); the on-screen hook repeats its key phrase.
- Banned openings: "Hey guys", "Welcome back", "In today's lesson", "Did you know", "This changed everything",
  "You need to see this", any definition as the first line.

Hook formulas (set "hook_formula" to the id; rotate them, use each at least twice in the first 10 days):

| id | On screen (frame 1) | Voice (never says ABAP) | Pillars |
|---|---|---|---|
| stop_do | STOP: SELECT inside LOOP | "Stop putting a SELECT inside a loop. Do this instead." | mistake_fix |
| result_first | Report: 42 min → 9 sec | "This report went from forty-two minutes to nine seconds. One change." | mistake_fix |
| dumps_in_prod | This line dumps in PRD | "This one line passes every test, then dumps in production." | mistake_fix |
| numbered | 5 T-codes most devs ignore | "Five tee codes most SAP developers never use. Number three saves hours." | cheat_sheet |
| nobody_tells | Nobody tells you this before your 1st SAP project | (same) | interview, career |
| interviewer | Interviewer: BAPI vs BADI? | "Interviewer asks: bappy or baddy, what's the difference? Most freshers mix it up." | interview |
| pov | POV: "It's just a small change" | none or one line | meme |
| expect_reality | DEV ✅ QA ✅ PRD 💀 | "Development: works. Quality: works. Production..." | meme |
| what_prints | What does this print? (code on screen at t = 0) | "What does this print? Three, three point five, or four? Comment before the reveal." | quiz |
| question | Still building reports with WRITE? | "Still building reports with WRITE? Here's what interviewers expect." | mistake_fix, interview |
| deadline | ECC support ends 2027. Your job? | "SAP's old E C C loses mainstream support in 2027. Here's what that means for developers." | career |
| what_happens | 2,000 buckets ordered. What happens in SAP? | "Two thousand buckets ordered. Here's what happens inside SAP." | sap_story |
| ai_anxiety | Will AI replace SAP developers? | "Will SAP's AI assistant replace SAP developers? Here's what it really does." | career |

## 4. Script templates per pillar (times in seconds)

MEME (7-15 s, "secs" per slide, usually NO voiceover; text + music + sound effects carry it on mute)
- 1-2 slides of the built-in "meme" scene (pipeline/keynote/page/memes.js): "top" setup line + 2-4 beats
  (screen, chat, person with mood, stamp, vs, counter). Punchline beat (stamp / dead character / ST22) at 60-80% of
  the reel. Last frame should echo frame 1 so it loops. Topics: DEV vs PROD, "small change", transport stuck,
  ST22 at 6:55 PM Friday, functional spec changes after UAT, "works in debugger", SELECT * on BSEG, sy-subrc not
  checked, go-live weekend, code review comments, "who wrote this? (it was me)". Real dump names / T-codes only.
QUIZ (15-25 s, example scenes/quiz-integer-division.js): 0 "What does this print?" + 3-5 lines of real code + 3 options, all visible on frame 1 · ask to comment before the reveal · 3-2-1 countdown · reveal the right option lit, the others dimmed · one-line WHY in big text · the right way / the variant (e.g. DIV) · caption: answer + why + "send this to a dev friend and see if they get it". Pick traps that surprise working developers (rounding, initial values, sy-subrc, string offsets, CONDENSE, READ TABLE BINARY SEARCH on unsorted tables, FOR ALL ENTRIES with an empty driver table, field-symbols, LOOP ... WHERE, COLLECT, DELETE ADJACENT DUPLICATES without SORT). Run the logic mentally twice; never post a wrong answer.
MISTAKE_FIX (25-40 s): 0 hook: bad code on screen in red + hook text · 2.5 why it hurts (one sentence, a real
  consequence) · 8 BEFORE code (<= 6 lines, culprit highlighted) · 15 AFTER code, the fix lit · 24 payoff in big text
  (rule of thumb) · end: the send line ("Send this to the dev who still does this").
CHEAT_SHEET (30-50 s, 3-7 items): 0 "N things..." with the count visible · item 1 = strongest · each item <= 6 s
  (label + T-code/syntax + one-line use) · last slide: ALL items on one screen (screenshot = save) · save CTA.
INTERVIEW (35-60 s): 0 "Interviewer:" + the question · 3 "Most freshers say..." wrong answer struck through ·
  10 correct answer in 2-3 crisp points with a tiny code or diagram · 40 the follow-up question interviewers ask
  next · send CTA ("Send this to someone with an SAP interview this week").
CAREER (40-60 s): 0 tension hook (deadline / AI / demand) · 3 one cited fact on screen with its source name (check it
  with WebSearch the same night; never invent numbers) · 15 what it means for a developer (3 beats) · 40 honest,
  optimistic turn · end: a question for comments ("Which module are you in?").

## 5. Visual rules (keynote engine, "mode": "viral")
- "mode": "viral" turns on big kinetic captions (bold capitals, spoken word in lime) and no automatic end card.
- Story scenes act the idea out (README "Story scenes"): built-in moments (collision, sign, grid, bump, pileup), the
  "meme" scene, the two characters (pipeline/keynote/page/characters.js: person(g, x, y, scale, 'dev'|'con', t,
  {mood: neutral|happy|shock|dead|cry|sad|smug|angry|sweat})) and CUSTOM scenes per reel in scenes/<slug>.js.
  Every graphic must explain the concept itself (user, 1 Dec: decoration that does not help understanding is
  wrong); show real SAP objects (code, the real dump name, the real T-code screen, real table names).
- Big and few: hook text >= 64 px, code panels 3-6 lines at >= 34 px, <= 2 labels per screen besides captions.
  Something changes every 2-3 s. Content between screen y 300 and 1440; nothing in the right 15% below y 1100.
- Vary the look: never two reels in a row with the same opening scene type; rotate the accent scene types.

## 6. Voice, captions, hashtags, metadata
- Voice am_michael. NEVER say "ABAP" (say "SAP", "SAP code", "SAP developers"). Spell for the voice: BAPI → "bappy",
  BADI → "baddy", ALV → "A L V", SE38 → "S E thirty-eight", ST22 → "S T twenty-two", S/4HANA → "S four HANA",
  T-code → "tee code", CDS → "C D S", OData → "oh data", ECC → "E C C"; numbers as words in "voiceover", digits allowed
  in "spoken" (subtitles).
- Caption line 1 = the spoken hook as a searchable headline ("SAP ABAP performance: SELECT inside LOOP fix").
  Then 2-4 short lines adding ONE fact not in the video, then ONE call to action. CTA mix per week: ~45% send prompt
  tied to a situation ("Send this to the dev who...", "Send to someone with an interview this week"), ~30% save
  prompt ("Save this for your next ABAP interview"), ~25% question for comments. Every caption contains a send or
  share prompt (the generator checks it). No links in captions; "Free notes: link in bio" is allowed. No "tag 10
  friends", no "comment an emoji", no "like if". At most one emoji.
- Hashtags 3-5: #sapabap + 1-2 topical (#s4hana, #saptcodes, #sapinterview, #abapdeveloper, #sapperformance) +
  #sapdeveloper or #saptraining. No #viral, no #coding.
- Day-file fields per reel: "mode": "viral", "pillar" (meme | mistake_fix | cheat_sheet | interview | career),
  "hook_formula" (id above), "time", "slug", "tag" (short topic, no part numbers), "voice": "am_michael",
  "voice_lang": "en", "slides", "caption", "hashtags", optional "collaborators" (only usernames listed in
  pipeline/partners.json with consent), "trial": true on Monday 13:00 (publish falls back to a normal reel if
  Instagram refuses trial reels; trial reels need ~1,000 followers).

## 7. The insights loop (every night, before choosing topics)
insights/REPORT.md (updated ~8:41 PM) has per-reel views, reach, skip rate, average watch time, sends and saves, plus
medians "By pillar" and "By hook formula". Decisions use medians over >= 5 reels, never one reel:
- Hook formula with median skip rate > 85% over >= 5 reels: retire it (note it in state.json viral.retired_hooks).
  Under 70%: use it more. Target: skip rate <= 60%, stretch <= 40%.
- Breakout = a reel with >= 3x the median views of the last 20 reels: within 2 days make 3 follow-ups in the same
  format and pillar with a different topic (fresh render, never a re-upload).
- After day 14 (from 16 Dec): move one weekly slot from the pillar with the lowest median sends per 1k reach to the
  best one (floor 2/week); write the new rotation into state.json viral.rotation.
- Median average watch time under 40% of the length for a pillar: cut its target length by 25% or move the payoff
  earlier.
- Week-on-week median views down > 25% with unchanged skip rate: tell the user and propose testing 2 reels/day.
- Day 30 (31 Dec) review: median views >= 3x the old baseline (~80 → 240+), >= 3 reels over 1,000 views, best hooks at
  <= 40-60% skip, 100+ followers. Write the month-2 rules here.
Record each night's reading and decision in state.json viral.log (one line per night).

## 8. Things the user does once (not automated)
Profile name field "SAP ABAP Tips | Code Vault", bio with the free-notes line, public search on, pin the 3 reels
with the most sends per reach; ask 2-3 SAP creators for collabs and list those who agree in pipeline/partners.json.

## 9. SAP Story series (user decision 3 Dec 2026): "how SAP runs a business", all 3 daily slots (13:00, 18:30, 21:15)
Why: the user wants reels that show what happens inside SAP when the business does something (an order comes in, goods
leave, an invoice goes out, money arrives). Business people, freshers and consultants all get it, and the developer's
"I built that" beat quietly proves real project work. Style reference: an animated explainer (dark grid, real-looking SAP
screen that fills in field by field, a "SAP checks..." list ticking, a twist, the developer's speech bubble).

[REPLACED 5 Dec 2026 by section 10.3: every reel now has its OWN story, setting and cast. The block below is only the old default world, usable as one option.]
Old story world: YOUR COMPANY makes paint; the customer is the
store chain BuildMart Stores (sold-to BUILDMART, ship-to BM-INDORE); materials PAINT-WHITE-20L (2,000 BKT) and
PRIMER-10L (500 BKT), plant 1000, sales org 1000, channel 10, division 00, PO-7781, payment terms NT30, sales order
12345. Characters: the Consultant drawn as "Sales team" / the business side (label it per episode: Sales team,
Warehouse, Finance, Purchasing) and the Developer ("I built that"). Reuse gui(), HEAD, ITEMS from
pipeline/keynote/page/scenes/o2c-sales-order.js (import them) and draw every new T-code screen in the same style.

Seasons (state.json viral.story holds the season and next episode; make them in order, THREE per night: next_episode, +1, +2 for 13:00, 18:30, 21:15; a season's recap may be followed by episode 1 of the next season the same day):
- Season 1 Order to Cash: 1 sales order VA01 · 2 EDI / IDoc ORDERS05 · 3 delivery VL01N + picking (1-3 done 3 Dec) ·
  4 post goods issue (stock drops, accounting doc Dr cost of goods sold / Cr inventory created automatically) ·
  5 billing VF01 (invoice, Dr customer / Cr revenue, GST) · 6 the invoice PDF (output type, Adobe Form; dev beat) ·
  7 payment F-28 (incoming payment clears the open item) · 8 recap: the whole Order to Cash flow in one reel.
- Season 2 Procure to Pay (the depot runs low on pigment): purchase requisition ME51N · PO ME21N (release strategy)
  · goods receipt MIGO 101 · vendor invoice MIRO (3-way match) · vendor payment F110 · recap.
- Season 3 Record to Report: journal entry FB50 · month-end close · GST report · balance sheet (dev beat: a custom
  report / ALV). Season 4 Hire to Retire: hiring PA40 · time · payroll run · payslip (dev beat: the payslip form).
- After the seasons, standalone "what happens in SAP when..." episodes: customer returns, credit block VKM1, stock
  transfer between plants, rush order, cancelled invoice, price change mid-order.

Every episode needs fresh custom scenes (scenes/<slug>.js; examples o2c-sales-order.js, o2c-edi-idoc.js, o2c-delivery.js).
Vary the opening visual between the 3 reels of a day. Season 2 Procure to Pay covers BOTH material and service flows
(service: PR/PO item category D, service entry sheet create/accept/revoke, no stock, Dr expense / Cr GR/IR) and uses
the characters Riya (Purchasing), Arjun (Warehouse), Meera (Finance) + the Developer.

Script template (45-75 s, ~2.6 words/s, max 200 words):
0 hook (<= 8 spoken words): the business event + "what happens inside SAP" on screen with the two characters and a
real-looking notification/document · the T-code screen fills field by field AS EACH FIELD IS SPOKEN, a short chip
says what the field means ("who buys") · 1-2 yellow callout tags ("HEADER = the whole order") · the "SAP checks..."
or "SAP does..." moment (3-4 ticks: what SAP does automatically behind the click: stock, accounting entry, status,
document number) · the twist: something automatic a developer built (IDoc, user exit/BAdI, output form, custom check,
report) with the Developer's bubble "I built that." · end with a send line ("Send this to someone who thinks SAP is
just data entry") or a comment question. Episode 2+ open with a 1-line "so far" only inside the hook (e.g. "The order
is saved. Now the paint has to leave the warehouse."), never "last episode". Every episode must make sense alone.
Accuracy: real T-codes, real field names, real document flow; check anything unsure with WebSearch the same night.
Day-file: "pillar": "sap_story", "hook_formula": "what_happens" (or another fitting id), "series": "o2c" | "p2p" |
"r2r" | "h2r" | "standalone", "episode": N, "tag": "SAP ORDER TO CASH" (season name, no part numbers on screen).
Caption: line 1 = spoken hook + "(VA01 ... explained)"; 2-3 lines with one extra fact; "Next in the series: <next
step>." is allowed here (caption only); then the send / comment CTA; hashtags #sapabap + #sapsd / #sapmm / #sapfico +
#s4hana / #sapdeveloper.

## 10. No two reels alike until one hits 20,000 views (user rule, 5 Dec 2026)
Why: we don't know yet which look and sound makes a reel go viral, so every reel tests a new one. The SAP Story content
format stays (section 9); everything about how it looks and sounds changes from reel to reel.

1. STYLE PACK (engine-enforced): for every reel run `python3 pipeline/pick_style.py --take <slug>` and put the printed
   object in the reel's day-file entry as "style"; also set the reel's "voice" = style.voice and "pace" = style.pace.
   The picker guarantees each reel differs from the previous one in every dimension and the combination is new:
   accent colour (10) · background theme (midnight, navy, plum, forest, ember, graphite, teal, wine) · grid on/off ·
   captions (kinetic, word = one big word at a time, boxed = word chips, lower = lower third, toast) · motion between
   scenes (vertical scroll, horizontal swipe, zoom = jump cut + punch-in + flash, cut = hard cut + shake, tilt, drift)
   · sound effects (standard, punchy, soft, minimal) · voice (17 English voices, male/female, US/UK) · pace · 4 cut
   transitions (style.cuts, none from the previous reel) · cast_seed (new characters).
2. NO BACKGROUND MUSIC: voice + sound effects only (keynote_reel.py MUSIC_GAIN = 0; generate.py plays music only if a
   post sets "music": true). Never turn music back on unless the user asks.
3. NEW STORY + NEW CAST + NEW SCENES EVERY REEL (user, 5 Dec 2026: "every reel has its own different scenes, characters,
   story that connect to the user, cuts, motion, edits"). The SAP topic still follows the season order (section 9), but:
   - STORY: each reel is its own little story with a conflict the viewer feels, told so they see themselves in it.
     Rotate story frames, never the previous reel's: POV ("POV: your first week as an SAP consultant..."), boss
     pressure ("6 PM, your boss calls..."), angry customer, truck waiting at the gate, month-end panic, new intern,
     interview question, before/after, "what if SAP didn't exist", race against the clock, detective (find the missing
     invoice), day-in-the-life, small Indian business (kirana distributor, pharma stockist, textile mill, dairy,
     auto-parts dealer, cement trader...), big company. A new company / product / city per reel, not always paint.
   - CAST: draw people with pipeline/keynote/page/cast.js: actor(g, x, y, scale, t, role, STYLE.cast_seed, {pose,
     mood, label, talk}) - roles boss, ceo, intern, dev, customer, sales, warehouse, driver, accountant, buyer, auditor,
     vendor, shopkeeper, staff; poses stand, wave, point, panic, cross, cheer, type, shrug, facepalm; moods neutral,
     happy, shock, sad, cry, smug, angry, sweat, wink, think, dead. The cast_seed from pick_style gives new faces,
     skin tones, hair and outfits every reel. Give them names in the story (Indian names, different every reel).
     Characters ACT: they react on cue words (mood/pose changes), talk (talk: true while their line plays), move.
   - SCENES: the hook layout, the visual metaphor and how elements enter must differ from the previous reel's
     (slide in, scale pop, typewriter, draw-on line, flip, stamp, stack, split screen, zoom-through, phone/WhatsApp
     chat, whiteboard sketch, receipt print, map/route, timeline, countdown clock, chat bubbles, notification storm).
   - EDITS: style.cuts gives 4 cut types (wipe, iris, glitch, whip, flash, slice, spin, zoomthrough, stamp) used in turn
     at every scene change (or set "transition" on a slide); add camera punch-ins inside scenes on key words (scene
     cam(s, t) returning {zoom, dx, dy}); vary scene lengths (some 3 s fast cuts, some 8 s builds).
   Example of the cast + cuts: pipeline/keynote/page/scenes/_example-cast.js.
   Old point 3 kept for reference: SCENE DESIGN IS ALSO NEW EVERY REEL (the writer's job, not the picker's): the hook frame's layout, the visual
   metaphor, how elements enter (slide in, scale pop, typewriter, draw-on line, flip, stamp, stack, split screen,
   zoom-through, phone mock-up, chat bubbles, whiteboard sketch, receipt print, map/route, timeline...), the "SAP
   checks" moment and the developer reveal must each look different from the previous reel's. Before writing scenes,
   look at the previous reel's scene file and pick different devices. Write which devices you used in the day-file
   entry as "devices": [...] and never reuse the previous reel's list.
4. LOG + LEARN: style_log in state.json keeps every reel's pack. Each night, next to the insights, write one line in
   viral.log: which style packs / devices got the best watch time, skip rate and views so far.
5. [OFF - user, 10 Dec 2026: "Dont lock the style". Never lock; every reel keeps a new style pack, even after 20K views.] 20,000-VIEW LOCK (disabled): when insights show any reel with >= 20,000 views, set state.json viral.locked_style to that
   reel's style pack (from style_log) and viral.locked_format to {"slug", "devices", "duration", "hook"}; from then on
   pick_style.py returns the locked pack and every reel copies that format (only the story content changes; small
   improvements allowed, no big style changes). Tell the user in the nightly message: "<slug> crossed 20K views; all
   reels now use its style".
6. Keep improving every night (NIGHTLY_RUN step 12) - improvements now also add NEW options to the picker (a new
   caption style, motion, theme or sound pack) so the variety keeps growing.

## 11. First breakout: the "Interviewer asks" format (6 Dec 2026)
o2c-recap-interview (5 Dec 18:30): 582 views, reach 438, 15 likes, 5 shares, 18 saves, 58% skip, 12.5 s average watch,
about 6x every other reel. The step-by-step SAP Story episodes got 10-110 views and almost no saves or shares.
What worked: the hook is an interview question ("Interviewer asks: explain X"), a named fresher freezes, "most
freshers say <short wrong answer>", then the full answer as N numbered steps, one real SAP screen as "the line that
gets you hired", where the developer fits, and "Send this to someone with an SAP interview this week". People save
it to study and send it to friends with interviews.
Rule from 7 Dec: at least TWO of the three daily reels use this format (pillar "interview", hook_formula
"interviewer"), built with pipeline/keynote/page/scenes/_interview.js (makeInterview(config): question, wrong answer,
steps [[tcode, name, what]], step cue words, proof screen rows, developer pins). See interview-procure-to-pay.js,
interview-three-way-match.js and interview-idoc-inbound.js. The style pack still changes every reel (section 10); the
structure stays. Topics: SAP process flows and classic interview questions a fresher gets asked (O2C, P2P, R2R,
three-way match, IDoc, BAPI vs BAdI, user exit vs BAdI, SELECT in a loop, ALV, smartform vs Adobe form, RFC, LUW,
lock objects, update task, CDS). The third slot may continue the SAP Story season. Re-check after a week of numbers.

### 11.1 All three reels are interview reels (user decision 7 Dec 2026)
7 Dec results (11 h): interview-procure-to-pay 1,911 views / 63 saves / 17 shares; interview-idoc-inbound 597 views
(2.5 h old); interview-three-way-match 375 views. Every interview reel beat every story episode. So from 8 Dec ALL
THREE daily reels use this format; the SAP Story series is paused. Re-check after a week (14 Dec).
Topic order, big process questions first (skip any already published): explain Record to Report (R2R); explain Hire to
Retire (H2R); what happens when you save a sales order (VA01: pricing, availability check, credit check, document
flow); explain Plan to Produce / production order flow; explain the month-end close; explain Asset life cycle (acquire,
depreciate AFAB, retire); then technical classics: BAPI vs BAdI, user exit vs BAdI vs enhancement point, how an ALV
report is built, what is an LUW / update task, lock objects, RFC types, SmartForm vs Adobe Form, how a CDS view works.
Comment question (zero comments so far on every reel): the last voice line before the send prompt asks one easy
question answered with a T-code or a number, e.g. "Which step do freshers forget? Comment the T-code." Put the same
question as the caption's last line, before the send prompt.

### 11.2 Build change (8 Dec 2026)
The makeInterview() template is retired: every interview reel is now built with the cinematic 2.5D engine
(pipeline/REEL_ENGINE_RULES.md, beginner-first script, own creative direction per reel, repetition check). The
"Interviewer asks" hook, the wrong-answer beat, the hire line and the comment question stay.


## 12. CDS & RAP Mastery series at 10:00 IST (user decision 9 Dec 2026)
From 10 Dec a fourth daily reel at 10:00: the next day of the CDS & RAP Mastery series. Rules, hook formulas (free, not "Interviewer asks") and the 40-day episode plan are in pipeline/CDS_RAP_SERIES.md. The 13:00, 18:30 and 21:15 interview reels are unchanged.

## 13. Four topics a day (user decision 10 Dec 2026, from 11 Dec)
10:00 CDS & RAP deep dive, 13:00 real project scenario, 18:30 debugging & performance, 21:15 interview question. Rules and topic lists: pipeline/TOPIC_PILLARS.md. Compare the four pillars after 14 days (24 Dec).

## 14. Follow growth (user decision 27 Dec 2026)
Numbered series endings with a follow reason, a Part 2 after every 10K+ reel, and the 13:00 slot as interview-style project questions. Details: NIGHTLY_RUN.md FOLLOW GROWTH.
