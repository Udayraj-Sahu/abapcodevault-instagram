# Four topics a day (user decision 10 Dec 2026, from DATE 2026-12-11)

One reel per topic per day. Every reel uses the CINEMATIC ENGINE (REEL_ENGINE_RULES.md, section 7 wins),
a creative + quality block, the repetition check, under 90 s, no music, no whoosh, beginner-first teaching
(term first, idea first then the term, one analogy), and ends with a comment question + "Send this to...".

| Slot | Topic | pillar | hook_formula | Topic list |
|---|---|---|---|---|
| 10:00 | CDS & RAP deep dive | cds_rap | series formulas | CDS_RAP_SERIES.md (next day in state.json viral.cds_rap.next_day) |
| 13:00 | Real project scenario, asked as an INTERVIEW question since 28 Dec ("Interviewer asks: <situation>?") | scenario | interviewer | list A below (viral.scenario.next) |
| 18:30 | Debugging & performance, ALTERNATING day by day with SAP Name Decoder (user 18 Dec 2026) | debug_perf / decode | situation / decode | list B below (viral.debug.next) or DECODE_SERIES.md (viral.decode.next); state.json viral.slot1830 says which is next, flip after queueing |
| 21:15 | Interview question | interview | interviewer | VIRAL_PLAN.md 11.1 order (best slot: the 52K IDoc reel went live at 21:15) |

Keep the pillars apart: Debugging & performance = real tools and fixes in a running system (debugger, ST22, ST05,
SAT, SM37, SQLM). CDS & RAP stays the step-by-step series. Never teach the same idea twice in one week across pillars.
After each queued reel add 1 to its counter. Insights record the pillar, so after 14 days (24 Dec) compare the four
pillars on skip rate, average watch time, saves and shares per reach and tell the user which one wins.

## Uniqueness rule (user, 10 Dec 2026)
Not the topics every SAP channel already posts. Each reel is a specific, real "this actually happened on a project" problem
with a cause most freshers would never guess, and a fix they can use. Check before writing: if the top search results for the
topic are 10 generic tutorials, find the unusual angle (the hidden cause, the insider tool, the trap) or pick the next topic.
Facts, T-codes, statements and dump names must be correct; check anything unsure with WebSearch.

## Two layers in every reel: fresher AND experienced (user, 10 Dec 2026)
Every scenario / debugging reel must work for both audiences:
- Fresher layer: the situation and the idea in simple words (what it is, why it happens), so a beginner follows.
- Experienced layer: one insider detail a 3-5 year developer may not know, the kind you only learn on a project.
  Model example from the user: on screen you type order type OR, but the database stores TA (conversion exit AUART,
  language-dependent), so a BAPI needs the internal value TA, and partner functions SP / SH are stored as AG / WE.
Write it into the quality block note as "fresher: ... / experienced: ...". If a topic has no experienced layer, add one or swap it.

## A. Real project scenario (13:00)
Hook: the situation in a client's or lead's words, e.g. "Client says: it works for everyone except one user."
Then: what a junior checks first (and why it misses), the real cause, how a senior finds it, the fix.
1. BAPI says "sales document type OR is not defined", but OR exists. Cause: the screen shows OR, the database stores TA (conversion exit AUART); BAPIs want the internal value. Same family: partner SP/SH = AG/WE (PARVW), unit PC = ST (CUNIT), ISO unit PCE in BAPIs
1b. Fast in DEV, 20x slower in production. Same code. Cause: data volume and a missing index; find it with ST05 / SQLM in production
2. Custom field on the sales order fills for VA01 orders, stays empty for EDI orders. Cause: the user exit checks SY-TCODE = 'VA01'
3. Works for every user except one. Cause: that user's own settings (SU3 decimal notation / date format) break a text-to-number conversion
4. Job works when run manually, fails in background. Cause: GUI_DOWNLOAD / popups need a SAP GUI; use OPEN DATASET on the app server
5. "Your report total doesn't match FBL3N." Cause: reversed documents / wrong ledger; how to reconcile line by line
6. A Z-table entry disappears every night. Who deletes it? Table logging and SCU3, then the where-used list
7. BAPI returns "success" but nothing is in the table. Cause: no BAPI_TRANSACTION_COMMIT (and why the BAPI won't commit for you)
8. Material 0012 from Excel doesn't match material 12. Cause: leading zeros; conversion exits (ALPHA, MATN1)
9. Date is one day earlier for US users. Cause: UTC timestamps; CONVERT TIME STAMP with the user's time zone
10. Two users edit the same Z-record and one change vanishes. Cause: no lock object; ENQUEUE / DEQUEUE from SE11
11. A lock stays in SM12 after the program dumps. Cause: lock scope; release locks in error handling
12. Auditor asks why invoice numbers skip numbers. Cause: number range buffering (SNRO) and when it must be off
13. Transport imported, change still not in production. Cause: SO10 texts / client-dependent customizing travel separately
14. Form prints in the wrong language for one customer. Cause: language comes from the partner / output, not SY-LANGU
15. Appended a field to VBAK, but the Fiori app doesn't show it. Cause: S/4 apps read CDS views; extend the view, not just the table
16. (added 29 Dec 2026, list was used up) Yen amounts show 100x too small in a Z report. Cause: CURR fields always store 2 decimals, TCURX holds the real decimals (JPY 0, KWD 3); print with WRITE ... CURRENCY / ALV currency field; BAPIs via CURRENCY_AMOUNT_SAP_TO_BAPI
17. (added 30 Dec 2026, list was used up) The daily job shows the same old date every morning; the code says DEFAULT sy-datum. Cause: the job's variant saved a fixed date, and a saved value beats DEFAULT. Fix: variant attributes, selection variable D (dynamic date calculation), Current date. Experienced: type T reads one row of TVARVC (STVARV) for values many jobs share
18. (added 31 Dec 2026, list was used up) A colleague fixed a customer PO number with UPDATE VBAK; VA03 shows it, but the change history is empty. Cause: change documents (CDHDR / CDPOS, object VERKBELEG) are written by the application at save, not by the database; a direct UPDATE also skips locks, checks and the other copies (VBKD-BSTKD). Fix: BAPI_SALESORDER_CHANGE + ORDER_HEADER_INX (UPDATEFLAG 'U', PURCH_NO_C 'X') + BAPI_TRANSACTION_COMMIT
19. (added 1 Jan 2027, list was used up) The sales report shows double the revenue. Cause: the report joins VBAK with VBAP and sums the header net value VBAK-NETWR, which repeats once per item (join fan-out). Fix: SUM( vbap~netwr ) GROUP BY vbak~vbeln, check one order by hand in VA03. Experienced: rejected items stay in VBAP with VBAP-ABGRU (reason for rejection) filled, so filter ABGRU = space
20. (added 2 Jan 2027, list was used up) Some material descriptions are blank in a plant's report. Cause: the report reads MAKT with SY-LANGU; materials created by another country's plant only have a text in that language (e.g. D). Fix: read SY-LANGU, if sy-subrc <> 0 read a fallback language; get the text maintained in MM02. Experienced: SPRAS is stored as 1 letter (E, D), EN / DE on screen comes from the conversion exit ISOLA, so literals in code use the 1-letter key
Next free items (add more real project cases here before using them): 11 still needs a verified cause.

## B. Debugging & performance (18:30)
Hook: a real situation, e.g. "You can't start this program, but you must debug it."
Then: the lesser-known tool or trick, exactly where to click / what to type, what to look for, one trap.
1. Debug code you can't start: it is called by RFC from another system. External breakpoint for the RFC user
2. Catch a background job: the endless-loop trick (DO ... a flag ... ENDDO), attach from SM50, flip the flag in the debugger
3. Find who changes a field: watchpoint on the structure component, not 500 breakpoints
4. Read a standard dump the smart way: "Active Calls/Events" from the bottom to find YOUR Z code
5. Stop only in your code: layer-aware debugging, skip the standard layers
6. Debugger scripting: let a script check 10,000 loop passes for you
7. Parallel cursor (user request 19 Dec 2026): nested LOOP over headers (VBAK) and items (VBAP) with LOOP ... WHERE on a standard table scans ALL items for every header (n x m). Fix: SORT both by the key, READ TABLE items WITH KEY ... BINARY SEARCH to get the start index, LOOP AT items FROM that index and EXIT when the key changes. Show the runtime difference (SAT). Experienced layer: the trap is forgetting to SORT (wrong results, no error); today a SORTED table or a secondary key (LOOP ... USING KEY) gives the same speed with less code, parallel cursor still helps on standard tables you can't change
7b. Compare two internal tables in the debugger: the Diff tool
8. Breakpoint at exception: stop exactly where a CX_ class is raised, not where it is caught
9. ST05 shows the same SELECT 10,000 times: "structure-identical statements" and a hashed-table cache
10. LOOP AT ... WHERE inside a LOOP on a standard table is O(n squared): internal table secondary keys
11. ST12: one trace for ABAP and SQL together
12. Which internal table eats the memory? Memory Inspector (S_MEMORY_INSPECTOR) and memory snapshots
13. Debug an update function module: switch on update debugging before saving
14. IDoc fails only in production: copy it into QA with WE19 and debug the inbound function module there
15. Changed a value in the debugger in production? It is logged (SM21) and needs special authorization; when it is allowed
16. Slow SELECT on BSEG in ECC vs ACDOCA in S/4: read the right table for the question
17. ATC / Code Inspector performance checks that catch slow code before the transport
18. SQLM in production: find the 3 slowest statements of the whole system without tracing anyone


## Follow growth rules (27 Dec 2026)
See NIGHTLY_RUN.md FOLLOW GROWTH: a numbered reason to follow at the end of every reel, a fast Part 2 at 21:15 after any reel with 10K+ views in the last 3 days, and 13:00 asked as an interview question.


## Sunday product reel (1 Jan 2027)
Every Sunday the 13:00 slot is the weekly product reel (NIGHTLY_RUN.md RESOURCE PROMOTION): SE11 -> CDS -> CDS & RAP guide, rotating by viral.promo_next. The scenario list pauses that day.
