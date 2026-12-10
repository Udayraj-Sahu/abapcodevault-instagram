# Four topics a day (user decision 10 Dec 2026, from DATE 2026-12-11)

One reel per topic per day. Every reel uses the CINEMATIC ENGINE (REEL_ENGINE_RULES.md, section 7 wins),
a creative + quality block, the repetition check, under 90 s, no music, no whoosh, beginner-first teaching
(term first, idea first then the term, one analogy), and ends with a comment question + "Send this to...".

| Slot | Topic | pillar | hook_formula | Topic list |
|---|---|---|---|---|
| 10:00 | CDS & RAP deep dive | cds_rap | series formulas | CDS_RAP_SERIES.md (next day in state.json viral.cds_rap.next_day) |
| 13:00 | Real project scenario | scenario | client_says | list A below (viral.scenario.next) |
| 18:30 | Debugging & performance | debug_perf | situation | list B below (viral.debug.next) |
| 21:15 | Interview question | interview | interviewer | VIRAL_PLAN.md 11.1 order (best slot: the 52K IDoc reel went live at 21:15) |

Keep the pillars apart: Debugging & performance = real tools and fixes in a running system (debugger, ST22, ST05,
SAT, SM37, SQLM). CDS & RAP stays the step-by-step series. Never teach the same idea twice in one week across pillars.
After each queued reel add 1 to its counter. Insights record the pillar, so after 14 days (24 Dec) compare the four
pillars on skip rate, average watch time, saves and shares per reach and tell the user which one wins.

## A. Real project scenario (13:00)
Hook: the situation in a client's or lead's words, e.g. "Client says: this report takes 20 minutes. What do you do?"
Then: what a junior does (wrong or slow), what a senior does (steps), the T-code / object that solves it, the result.
1. Report takes 20 minutes in production: find the slow SELECT (ST05), fix it, 20 min to 40 s
2. Client wants a new field on the sales order screen: find the right enhancement (BAdI / user exit), not a modification
3. IDoc stuck in status 51 on Monday morning: read the error (WE02), fix the data, reprocess (BD87)
4. Upload 50,000 vendors from Excel: BAPI / Migration Cockpit instead of BDC, validate first, log errors
5. Invoice form needs a new logo and QR code: Adobe Form change, where the logic lives, testing a print
6. Background job failed at 2 AM: SM37 job log, the dump in ST22, rerun safely
7. User sees other plants' data: AUTHORITY-CHECK / CDS access control, test with SU53
8. Transport went to production with a missing object: what broke, how to check transport dependencies
9. Pricing is wrong for one customer: debug the pricing user exit / condition record, not the code first
10. Mass change of 10,000 materials: BAPI_MATERIAL_SAVEDATA with commit and an error log
11. Client wants an editable ALV with a Save button: CL_SALV vs CL_GUI_ALV_GRID, data checks, lock
12. Program posted the same FI document twice: lock objects, COMMIT WORK, idempotent design
13. A third-party system needs order data: OData / RAP service vs RFC, which one and why
14. S/4HANA move: the custom code check (ATC) flags 300 findings, what to fix first
15. Functional consultant says "it worked in QA": differences between QA and production data / config

## B. Debugging & performance (18:30)
Hook: a real situation, e.g. "Your program dumps in production. First 3 things to check."
Then: the tool, exactly where to click / what to type, what to look for, one mistake to avoid.
1. A dump in production: ST22, read "What happened", "Error analysis", "Source code extract"
2. Breakpoint vs watchpoint: stop when a variable changes, not on every line
3. SELECT inside LOOP: why it is slow and the fix (JOIN / FOR ALL ENTRIES)
4. ST05 SQL trace in 60 seconds: switch on, run, read the slowest statement
5. SAT runtime analysis: where the time really goes (DB vs ABAP)
6. FOR ALL ENTRIES with an empty table reads the WHOLE table: the IS NOT INITIAL check
7. READ TABLE on a big table: sorted / hashed tables and BINARY SEARCH
8. Debug a background job: JDBG, or SM50 / SM66 for a running one
9. Debug an update task or a popup: update debugging, system debugging, the /h trick
10. TIME_OUT dump: what it means and how to fix the code, not just raise the limit
11. Conditional and dynamic breakpoints: stop only for customer 1000
12. Find slow code in production without a trace: SQLM and SWLT
13. Debug an inbound IDoc: WE19 test tool with breakpoints in the function module
14. Memory dumps (TSV_TNEW_PAGE_ALLOC_FAILED): FREE, smaller packages, PACKAGE SIZE
15. Which BAdI is called here? Breakpoint in CL_EXITHANDLER / GET BADI to find it
16. Table buffering: when it helps, when it hurts
17. Secondary index: when to create one and when not
18. Parallel processing: STARTING NEW TASK for a 2-hour job
