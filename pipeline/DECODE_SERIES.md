# SAP Name Decoder: the German-roots series (user decision 18 Dec 2026)

Slot: **18:30 IST, alternating day by day with Debugging & performance** (state.json `viral.slot1830` says which one is
next: "decode" or "debug"; flip it after queueing). Starts 19 Dec 2026 with decode.
Pillar `"decode"`, series tag `SAP NAME DECODER · EP N` (N = state.json `viral.decode.next`, add 1 after queueing).

Inspired by reels that decode SAP names through German (user-supplied references from another creator). OUR OWN version:
never their series name ("Ratta-free SAP"), handle, layout or Hinglish lines. English script, our cinematic engine, a new
look every episode (repetition check as always).

## Format
- Hook: one famous name on screen, big, letters still dark: "VA01 is not random. It's German." / "Stop memorising VBAK."
- Teaching rhythm (REEL_ENGINE_RULES 7.12): a fresher asks ("Why VA01 and not SO01?"), the wrong way first (rote learning
  a list, forgetting it in the interview), then decode letter by letter: each letter lights up with its German word and
  the English meaning, then the pattern lets the viewer decode NEW names alone (the payoff: "now you can read VA02, VA03,
  VA11, VA21 without learning them").
- A progress meter "decoded 3/10" when the episode has a list. Finish with a quick quiz: one name the viewer decodes
  themselves ("What is VA22? Comment it.").
- Fresher layer: the meanings. Experienced layer: one pattern or exception seniors use (e.g. N at the end = new Enjoy
  transaction, partner functions stored in German, AG = SP).
- Facts: only use etymologies you are sure of; check with WebSearch when unsure; if a letter's origin is disputed, say
  "SAP never documented this one" or skip that letter. Never invent a German word.

## Comment-for-cheat-sheet (user decision 18 Dec 2026)
- Every decode reel ends with: "Want the full cheat sheet? Comment DECODE." (on screen as a chip, spoken once, and in the
  caption: "Comment DECODE and I'll send you the free cheat sheet"). Since 29 Dec the Comment to DM workflow sends the Gumroad SD decoder link automatically (keyword DECODE in comment_dm.json),
  so "I'll DM you the full cheat sheet" is fine.
- With every decode reel, make its one-page PDF: write pipeline/cheatsheets/decode_epNN.json (format: see the header of
  pipeline/keynote/core/render/cheatsheet.mjs; **letters** in bold for the decoded letters; only facts from the reel and
  this plan), then from pipeline/keynote run: node core/render/cheatsheet.mjs ../cheatsheets/decode_epNN.json
  ../../out/<DATE>/SAP_Name_Decoder_EPNN_<topic>.pdf . Check it is ONE page (pdftoppm, look at it). Commit the .json,
  not the PDF. SEND THE PDF TO THE USER together with the reels (SendUserFile) and say: "Cheat sheet for the 6:30 PM
  decode reel, keyword DECODE: upload it where you DM it from."
- FULL SHEETS (user decision 18 Dec 2026): the reel says "Comment DECODE for the FULL cheat sheet", so the user sends a
  full decoder, not a one-episode page. SD episodes send pipeline/cheatsheets/decode_sd_full.json (3 pages: letters,
  number rules, VA/VL/VF/VK/VD codes, config codes, partner functions, 10-code quiz with answers). When an episode covers
  a new area, keep growing the matching full sheet instead (decode_mm_full.json for purchasing/MM, decode_fi_full.json for
  FI, decode_fields_full.json for field names): add that episode's content, re-render the PDF, send the updated PDF to the
  user and say which keyword reel it belongs to. Only facts you are sure of; check unsure codes with WebSearch.

## Episode plan (in order)
| Ep | Topic | Core decode |
|---|---|---|
| 1 | VA01 anatomy | V = Vertrieb (sales), A = Auftrag (order), digit 1 = 0 order / 1 inquiry / 2 quotation, digit 2 = 1 create / 2 change / 3 display -> VA02, VA03, VA11, VA21, VA23 |
| 2 | SD tables | VB = Vertriebsbeleg (sales document) + K = Kopf (header), P = Position (item), E = Einteilung (schedule line), FA = Fluss (doc flow), PA = Partner, KD = kaufmännische Daten (business data); LIKP/LIPS = Lieferung Kopf/Position |
| 3 | 10 field names | MATNR Materialnummer, KUNNR Kundennummer, LIFNR Lieferantennummer, BELNR Belegnummer, BUKRS Buchungskreis, MANDT Mandant, BUDAT Buchungsdatum, BLDAT Belegdatum, ERDAT Erstelldatum, AEDAT Änderungsdatum |
| 4 | Partner functions | AG Auftraggeber = SP sold-to, WE Warenempfänger = SH ship-to, RE Rechnungsempfänger = BP bill-to, RG Regulierer = PY payer (stored in German in VBPA-PARVW) |
| 5 | Order types | TA Terminauftrag = OR standard order (conversion exit AUART), and why BAPIs want TA |
| 6 | Purchasing tables | EKKO / EKPO = Einkauf Kopf / Position, EBAN = Banf (Bestellanforderung, purchase requisition), EKBE = Bestellentwicklung (PO history), EKET = Einteilung (schedule lines) |
| 7 | FI tables | BKPF = Buchhaltungsbeleg Kopf, BSEG = Beleg Segment, BSID/BSAD = Debitor offen/ausgeglichen, BSIK/BSAK = Kreditor offen/ausgeglichen |
| 8 | Field endings | ...NR number, ...DAT date, ...ART type (Art), ...KZ indicator (Kennzeichen), ...TXT text, WAERS Währungsschlüssel, MEINS Mengeneinheit |
| 9 | Address fields | LAND1 Land, SPRAS Sprache, ORT01 Ort, STRAS Straße, PSTLZ Postleitzahl, TELF1 Telefon |
| 10 | Billing and delivery T-codes | VF01 = Vertrieb Faktura (billing), VL01N = Vertrieb Lieferung + N (the newer Enjoy transaction) |
| 11 | System fields | SY-DATUM Datum, SY-UZEIT Uhrzeit, SY-LANGU, SY-UNAME, SY-SUBRC return code, SY-TABIX table index |
| 12 | Material master views | MARA Material allgemein (general), MARC plant data, MARD storage location data, MAKT Material Kurztext (short text) |
| 13 | Goods movements | MKPF / MSEG = Materialbeleg Kopf / Segment; and MATDOC in S/4HANA |
| 14 | Condition tables and types | KONV / PRCD_ELEMENTS (S/4), KONH / KONP = Kondition Kopf / Position, MWST = Mehrwertsteuer (VAT) |
| 15 | Quiz finale | 10 names, viewers decode them alone |
