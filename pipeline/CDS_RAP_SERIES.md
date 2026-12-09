# CDS & RAP Mastery: the 10:00 AM series (user decision 9 Dec 2026)

From 10 Dec 2026, a FOURTH reel every day at **10:00 IST**: the next day of the **CDS & RAP Mastery** series.
Source: Udayraj's own guide "CDS & RAP Mastery Guide" (ABAP Code Vault). The PDF itself is a paid product and is
NOT in this public repo; the episode plan below holds everything a reel needs.

## How these reels differ from the interview reels
- **Hook is free (user: "Here we can change hook").** Do NOT use "Interviewer asks". Rotate these formulas and never use
  the same one two days running:
  1. Stop doing X: "Stop writing LOOP + COLLECT."
  2. Old vs new: "Old ABAP vs ABAP on HANA."
  3. Hidden cost: "This one SELECT is slowing your report."
  4. One keyword: "One word makes this view secure."
  5. Myth: "AMDP is always faster? No."
  6. Result first: show the finished Fiori app, then "built with 0 lines of UI code."
  7. Number: "3 lines replace 40."
  On-screen hook <= 8 words, spoken hook <= 8 words, visible at t = 0.
- **Series tag** top left: `CDS & RAP MASTERY · DAY N` (replaces the interview series tag). Caption line 1 starts
  with the search phrase (e.g. "CDS association vs join in SAP ABAP"), then "Day N of CDS & RAP Mastery".
- **Each day stands alone** (a stranger must get it without Day N-1), but it is a series: end with the comment
  question, then one line "Day N+1 tomorrow at 10: <next title>. Follow so you don't miss it." No guide plug unless
  the user asks.
- Everything else as the interview reels: CINEMATIC ENGINE (REEL_ENGINE_RULES.md, section 7 wins), beginner-first
  (term explained first, idea first then the term, one analogy), real code 7.40+ syntax, 3-6 lines per panel, under
  90 s, no music, no whoosh, no progress bar, creative + quality blocks, repetition check. "pillar": "cds_rap",
  "hook_formula": one of the names above, "series_day": N.
- state.json `viral.cds_rap.next_day` = the day to make next (starts at 1). After queueing, add 1.

## Episode plan (one per day, in order)
| Day | Title | What the reel teaches (the one idea) |
|---|---|---|
| 1 | Code-to-Data | HANA is an in-memory column engine. Move the calculation to the data, bring back only the result. Analogy: ask the warehouse for the total, don't ship every box to your desk. |
| 2 | New Open SQL syntax | Commas, `~` aliases, `@` on every ABAP variable, `@( )` host expressions, `INTO TABLE @DATA(lt)` last. VBAK join VBAP example. |
| 3 | Expressions inside SELECT | CASE for value bands, CAST, COALESCE after LEFT OUTER JOIN, concat_with_space: logic runs in the database. |
| 4 | Stop LOOP + COLLECT | SUM / COUNT with GROUP BY and HAVING (customers above 5 lakh). Old way vs new way. |
| 5 | Common table expressions | `WITH +totals AS ( ... )` then join it like a table; top 10 customers with names. |
| 6 | HANA performance rules | No SELECT * (column store), always WHERE, no SELECT in LOOP, FOR ALL ENTRIES empty check, ORDER BY because HANA has no key order. Tools: ST05, SAT, SQLM. |
| 7 | What is a CDS view? | One data model reused by reports, Fiori, APIs. View entity vs old DDIC view (`define view entity`, no SE11 SQL view, obsolete sqlViewName). |
| 8 | Anatomy of a CDS view | ZI_SalesOrder on VBAK: key, renamed fields, @Semantics.amount.currencyCode, associations exposed at the end. |
| 9 | Association vs JOIN | Join runs every time; association is a lazy join that runs only when a path is used. Path expression `_Customer.CustomerName` and `\_Customer-CustomerName` in ABAP SQL. |
| 10 | Cardinality and $projection | [0..*] vs [0..1] vs [1..1]; `$projection` = the field after renaming. |
| 11 | CDS parameters | `with parameters p_from, p_to`, `$parameters.p_from`, calling `SELECT FROM view( p_from = ... )`. |
| 12 | CASE and CAST in CDS | Simple CASE vs searched CASE (interview tip); status text from GBSTK. |
| 13 | Annotations you must know | authorizationCheck, EndUserText.label, Semantics amount/quantity, ObjectModel.text, Metadata.allowExtensions, UI.lineItem / selectionField. |
| 14 | Debug a CDS view | F8 Data Preview, follow association, SQL Console, Show SQL CREATE statement, Dependency Analyzer. |
| 15 | The VDM layers | I_ interface, R_ restricted / RAP root, C_ consumption, A_ API. Released views first (API State tab). Tables only in basic I_ views. |
| 16 | ID + description in Fiori | Text view on MAKT (@ObjectModel.dataCategory #TEXT, language + text semantics) + text association on MARA; filtered path for logon language. |
| 17 | G/L balance from ACDOCA | Universal Journal; sum(hsl) group by; `rldnr = '0L'` so nothing counts twice. |
| 18 | Composite views | Build on views, not tables: ZI_SalesOrderOverview through associations. Fix one view instead of fifty. |
| 19 | DCL: security without AUTHORITY-CHECK | #CHECK + define role, `aspect pfcg_auth( V_VBAK_AAT, AUART, ACTVT = '03' )`; filter added to every read automatically. |
| 20 | Metadata extensions | Move @UI annotations out: headerInfo, lineItem, selectionField, facet, criticality 1/2/3; layers, CUSTOMER wins. |
| 21 | AMDP: when and when not | CDS first. AMDP for multi-step logic and HANA-only features (RANK). Myth hook: AMDP is not always the answer. |
| 22 | AMDP top customers with RANK | if_amdp_marker_hdb, BY DATABASE PROCEDURE FOR HDB, USING vbak, `:` for params, client NOT automatic. |
| 23 | CDS table functions | An AMDP you can SELECT from; SESSION_CONTEXT('CLIENT'). |
| 24 | What is RAP? | The 6 layers: table, root view ZR_, behavior definition, behavior pool ZBP_, projection ZC_ + metadata, service definition + binding. Managed = RAP saves, locks, buffers. |
| 25 | RAP table + root view | UUID key (sysuuid_x16, managed numbering), the two timestamps = ETag stops overwrites; `define root view entity`. |
| 26 | Behavior definition line by line | managed, strict(2), lock master, authorization master(global), etag master, numbering managed, readonly / mandatory, mapping. |
| 27 | Validations | validateDates on save: READ ENTITIES IN LOCAL MODE, failed + reported, %element highlights the field. |
| 28 | Actions | acceptTravel result [1] $self: MODIFY ENTITIES then READ, button via #FOR_ACTION. |
| 29 | Projection + service binding | provider contract transactional_query, projection BDEF `use`, service definition, OData V4 UI binding, Preview = Fiori app with zero UI code. Troubleshooting: missing button, empty table. |
| 30 | Determinations | setStatusOnCreate on modify { create; }; on modify vs on save; determination vs validation (interview classic). |
| 31 | Feature control | `features : instance` + get_instance_features: disable Accept when status is A. Static readonly / mandatory. |
| 32 | Draft | Work in progress in a draft table; Edit, Activate, Discard, Resume, Prepare; total etag; state areas for messages. |
| 33 | Child entities | composition [0..*] of ZR_Booking, association to parent, lock / authorization dependent, create by association only. |
| 34 | EML basics | MODIFY / READ / COMMIT ENTITIES from a console class (F9): create with %cid, read, update FIELDS, execute action, delete. |
| 35 | MAPPED, FAILED, REPORTED | What each response table holds; EML raises no exceptions, always check FAILED; %cid_ref creates parent + child in one call. |
| 36 | Never COMMIT WORK in RAP | The framework owns the transaction; IN LOCAL MODE only inside your own BO. Top interview question. |
| 37 | Managed vs unmanaged | Unmanaged = you write read, lock, save; for existing BAPIs and standard documents. |
| 38 | Unmanaged with BAPI_SALESORDER_CHANGE | Transactional buffer, update fills it, lock with ENQUEUE_EVVBAKE, saver: check_before_save simulates, save calls the BAPI, cleanup clears. |
| 39 | The save sequence | finalize -> check_before_save -> adjust_numbers -> save -> cleanup; every check before save. |
| 40 | Finale: 10 interview questions in 60 s | Rapid fire from the guide's 42 Q&A; ask which day helped most. |

After Day 40 the series ends: tell the user in the morning message and ask what the 10:00 slot should do next.
