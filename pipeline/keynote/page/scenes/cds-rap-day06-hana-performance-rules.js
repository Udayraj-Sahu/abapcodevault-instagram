// CDS & RAP Mastery Day 6: HANA performance rules (cinematic engine, 17 Dec 2026)
// CREATIVE DIRECTION: "The supermarket where every column is its own aisle". HANA is a column store: each column of a
// table lives on its own shelf (aisle). Your program sits at the billing counter and sends a PICKER with a trolley.
// Asker: a curious fresher at the counter ("My SELECT works. Why is it slow?"). Break first, then the term: the 4x4
// row table on the counter slides apart into vertical aisles (row store -> column store morph). Then five rules on one
// continuous aisle walk: SELECT * walks every aisle; no WHERE takes the whole shelf; SELECT in a LOOP = a trip per
// order; FOR ALL ENTRIES with an EMPTY list brings the whole store; HANA hands rows back in no fixed order -> ORDER BY.
// Experienced layer: the empty FAE table drops the whole WHERE clause; HANA has no implicit key order; ST05 to prove it.
// Art: night-lit supermarket, graphite floor, lavender accent, shelf-strip yellow labels, product boxes in flat colours.
// Motion: headline = a SHELF-EDGE LABEL STRIP that flips up from under the shelf edge (scaleY 0 -> 1 with a hinge
// shadow); wrong = the bad SELECT is SCANNED at the till, the scanner beam goes red and the card drops into a RETURNS
// bin; entrance = products drop onto shelves with a bounce; emphasis = a spinning PRICE-DROP STARBURST; labels =
// yellow shelf price labels; numbers = a till RECEIPT that prints TRIPS / ROWS lines.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BG = '#24262E', FLOOR = '#30333D', SHELF = '#5A5F6E', EDGE = '#F5D547', LAV = '#A78BFA', RED = '#F0544F', GRN = '#4CC38A', INK = '#16181E', PAPER = '#FBF8F0', MUTE = '#9AA0AE';
const C = {}, TAU = Math.PI * 2;
const FL = 380, TILL = -1000, A0 = -420, AW = 300;     // floor y, till x, first aisle x, aisle spacing
const COLS = ['VBELN', 'KUNNR', 'NETWR', 'WAERK', 'ERDAT', 'AUART'];
const PROD = ['#E76F51', '#2A9D8F', '#E9C46A', '#8AB4F8', '#F4A261', '#B392F0'];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'd6';
const ax = i => A0 + i * AW;

// ───────── world ─────────
function store(g) { g.fillStyle = BG; g.fillRect(0, 0, W, H); }
function ceiling(g, t) { for (let x = -2400; x < 2600; x += 420) { g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(x, -900, 260, 18); g.fillStyle = 'rgba(255,250,230,0.05)'; g.beginPath(); g.moveTo(x, -880); g.lineTo(x + 260, -880); g.lineTo(x + 380, -200); g.lineTo(x - 120, -200); g.fill(); } }
function floor(g) { g.fillStyle = FLOOR; g.fillRect(-3000, FL, 6000, 1500); g.fillStyle = 'rgba(255,255,255,0.04)'; for (let x = -3000; x < 3000; x += 140) g.fillRect(x, FL, 3, 1500); for (let y = FL; y < FL + 1500; y += 90) g.fillRect(-3000, y, 6000, 3); }
function aisle(g, i, fill, hot) {   // one tall shelf unit = one column of the table
  const x = ax(i); lift(g, 16, 0.4); g.fillStyle = SHELF; rr(g, x - 110, -520, 220, FL + 520, 8); g.fill(); flat(g);
  g.fillStyle = hot ? LAV : '#3B3F4B'; rr(g, x - 110, -600, 220, 70, 10); g.fill(); txt(g, COLS[i], x, -565, 34, { color: hot ? INK : '#E8E6F0', align: 'center', wt: 900, fam: 'JBMono' });
  for (let s = 0; s < 4; s++) { const y = -420 + s * 190; g.fillStyle = '#474C5A'; g.fillRect(x - 104, y + 120, 208, 14); g.fillStyle = EDGE; g.fillRect(x - 104, y + 134, 208, 8);
    for (let b = 0; b < 4; b++) { const k = clamp(fill * 16 - (s * 4 + b)), dy = (1 - Math.min(1, back(k, 2))) * -140; if (k <= 0) continue; g.fillStyle = PROD[(i + b + s) % 6]; rr(g, x - 92 + b * 48, y + 50 + dy, 40, 70, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x - 88 + b * 48, y + 58 + dy, 8, 50); } } }
function till(g, t) { const x = TILL; lift(g, 14); g.fillStyle = '#4B4F5C'; rr(g, x - 200, 150, 400, FL - 150, 10); g.fill(); flat(g);
  g.fillStyle = '#2B2E37'; rr(g, x - 210, 130, 420, 34, 8); g.fill(); g.fillStyle = '#1C1E25'; rr(g, x + 60, 20, 120, 110, 10); g.fill(); g.fillStyle = 'rgba(167,139,250,0.85)'; g.fillRect(x + 72, 32, 96, 60);
  txt(g, 'YOUR PROGRAM', x, 260, 28, { color: '#E8E6F0', align: 'center', wt: 900, ls: 3 }); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(x - 180, 290, 360, 10); }
function trolley(g, x, y, load, tip = 0) { g.save(); g.translate(x, y); g.rotate(tip); g.strokeStyle = '#C9CED8'; g.lineWidth = 7; g.beginPath(); g.moveTo(-90, -120); g.lineTo(-70, -10); g.lineTo(80, -10); g.lineTo(100, -120); g.closePath(); g.stroke();
  g.beginPath(); g.moveTo(-90, -120); g.lineTo(-130, -160); g.stroke(); g.fillStyle = '#C9CED8'; [-55, 65].forEach(wx => { g.beginPath(); g.arc(wx, 10, 13, 0, TAU); g.fill(); });
  for (let i = 0; i < load; i++) { g.fillStyle = PROD[i % 6]; rr(g, -66 + (i % 4) * 40, -50 - Math.floor(i / 4) * 44, 36, 40, 4); g.fill(); } g.restore(); }
// ───────── screen kit ─────────
function strip(g, lines, y0, px, k, hot = []) {   // shelf-edge label strip flips up on a hinge
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), bw = Math.min(1000, Math.max(...ws) + 90), hh = px * 1.3, bh = lines.length * hh + 40;
  const f = back(clamp(k * 1.6), 1.6); g.translate(CX, y0 + bh); g.scale(1, Math.max(0.02, f)); g.translate(-CX, -(y0 + bh));
  lift(g, 16, 0.5); g.fillStyle = EDGE; rr(g, CX - bw / 2, y0, bw, bh, 12); g.fill(); flat(g); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(CX - bw / 2, y0 + bh - 10, bw, 10);
  lines.forEach((l, i) => { const y = y0 + 22 + i * hh + hh / 2; let xx = CX - ws[i] / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w*]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? '#5B3FD0' : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; }); });
  g.restore(); }
function label(g, x, y, plain, term, a, band = LAV) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const dy = (1 - eo(clamp(a * 1.5))) * 40; g.translate(x, y + dy);
  g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 80; lift(g, 12, 0.4); g.fillStyle = '#FFF7C9'; rr(g, -w / 2, 0, w, 116, 10); g.fill(); flat(g);
  g.fillStyle = band; g.fillRect(-w / 2, 0, 16, 116); txt(g, plain, -w / 2 + 40, 42, 38, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 40, 86, 26, { color: '#5B3FD0', wt: 800, fam: 'JBMono' }); g.restore(); }
function star(g, x, y, s, a, t) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); g.rotate(t * 0.8); const k = back(clamp(a * 1.5), 2); g.scale(k, k); g.fillStyle = RED; g.beginPath();
  for (let i = 0; i < 24; i++) { const r = i % 2 ? 70 : 92, q = i / 24 * TAU; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.fill(); g.rotate(-t * 0.8); txt(g, s, 0, 2, 30, { color: '#fff', align: 'center', wt: 900 }); g.restore(); }
function code(g, y, title, lines, a, o = {}) { if (a <= 0) return 0; const x = 70, w = 940, lh = 46, h = 84 + lines.length * lh; const drop = o.drop || 0;
  g.save(); g.globalAlpha = clamp(a * 3) * (1 - drop * 0.7); g.translate(0, drop * drop * 520); g.translate(CX, y + h / 2); g.rotate(drop * 0.25); g.translate(-CX, -(y + h / 2));
  lift(g, 18, 0.45); g.fillStyle = '#14161C'; rr(g, x, y, w, h, 18); g.fill(); flat(g); g.fillStyle = o.band || LAV; rr(g, x, y, w, 52, { upperLeft: 18, upperRight: 18 }); g.fill();
  txt(g, title, x + 28, y + 27, 26, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; const yy = y + 96 + i * lh; g.save(); g.globalAlpha *= r; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(167,139,250,0.25)'; g.fillRect(x + 12, yy - 22, w - 24, 44); }
    let xx = x + 28; g.font = '700 30px JBMono'; l.split(/(\s+)/).forEach(tk => { const kw = /^(SELECT|SINGLE|FROM|FIELDS|WHERE|INTO|TABLE|LOOP|AT|ENDLOOP|FOR|ALL|ENTRIES|IN|IF|IS|NOT|INITIAL|ENDIF|ORDER|BY|DATA|INNER|JOIN|ON)$/.test(tk.replace(/[(),.@:]/g, ''));
      txt(g, tk, xx, yy, 30, { color: tk === '*' ? RED : kw ? '#C4B5FD' : '#ECEAF2', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  if (o.scan > 0 && o.scan < 1) { const sy = y + 60 + o.scan * (h - 60); g.fillStyle = 'rgba(240,84,79,0.85)'; g.fillRect(x, sy, w, 5); g.fillStyle = 'rgba(240,84,79,0.15)'; g.fillRect(x, y, w, h); }
  g.restore(); return h; }
function receipt(g, x, y, rows, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const h = 60 + rows.length * 46 * clamp(a * 1.3); lift(g, 12, 0.4); g.fillStyle = PAPER;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x + 330, y); g.lineTo(x + 330, y + h); for (let i = 0; i <= 11; i++) g.lineTo(x + 330 - i * 30, y + h + (i % 2 ? 10 : 0)); g.closePath(); g.fill(); flat(g);
  txt(g, 'RECEIPT', x + 165, y + 30, 22, { color: MUTE, align: 'center', wt: 900, ls: 4 }); rows.forEach(([k, v, c], i) => { if (60 + i * 46 > h - 20) return; txt(g, k, x + 24, y + 76 + i * 46, 28, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, v, x + 306, y + 76 + i * 46, 30, { color: c || INK, align: 'right', wt: 900, fam: 'JBMono' }); }); g.restore(); }
function bubble(g, x, y, s, a, w = 700) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -64, w, 128, 28); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 70, 56); g.lineTo(-w / 2 + 20, 118); g.lineTo(-w / 2 + 140, 60); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function rules(g, t, n) { if (t < C.s4 - 0.2) return; const y = 1430; g.save(); g.globalAlpha = seg(t, C.s4 - 0.2, C.s4 + 0.3);
  ['NO *', 'WHERE', 'NO LOOP', 'FAE CHECK', 'ORDER BY'].forEach((s, i) => { const x = 140 + i * 200, on = i < n, cur = i === n; g.fillStyle = on ? GRN : cur ? LAV : 'rgba(255,255,255,0.12)'; rr(g, x - 92, y - 30, 184, 60, 30); g.fill();
    txt(g, s, x, y + 2, 24, { color: on || cur ? INK : '#C9CCD6', align: 'center', wt: 900 }); }); g.restore(); }

// the 4x4 table on the counter that slides apart into column aisles (row store -> column store)
function morphTable(g, k) { const x0 = -420, y0 = -260; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const rx = x0 + c * 120, ry = y0 + r * 70, cx = x0 + c * 260, cy = y0 - 40 + r * 90; const x = lerp(rx, cx, eio(k)), y = lerp(ry, cy, eio(k));
  g.fillStyle = k < 0.5 ? PROD[r % 6] : PROD[c % 6]; rr(g, x, y, 110, 60, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(x + 8, y + 8, 40, 8); } }

const BAD1 = ['SELECT * FROM vbak', '  INTO TABLE @DATA(lt_all).'];
const GOOD1 = ['SELECT FROM vbak', '  FIELDS vbeln, kunnr, netwr', '  WHERE erdat >= @lv_from', '  INTO TABLE @DATA(lt_vbak).'];
const BAD3 = ['LOOP AT lt_vbak INTO DATA(ls_vbak).', '  SELECT SINGLE name1 FROM kna1 ...', 'ENDLOOP.'];
const FAE = ['IF lt_vbak IS NOT INITIAL.', '  SELECT FROM vbap FIELDS vbeln, posnr', '    FOR ALL ENTRIES IN @lt_vbak', '    WHERE vbeln = @lt_vbak-vbeln', '    INTO TABLE @DATA(lt_vbap).', 'ENDIF.'];
const ORD = ['SELECT FROM vbak FIELDS vbeln, netwr', '  WHERE kunnr = @lv_kunnr', '  ORDER BY vbeln', '  INTO TABLE @DATA(lt_sorted).'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: -300, y: 140, dolly: -0.62 }], [C.s2 - 0.2, { x: -260, y: 140, dolly: -0.58 }, 'lin'],
    [C.s2 + 0.9, { x: TILL + 80, y: 180, dolly: 0.05 }, 'io'], [C.s3 - 0.2, { x: TILL + 100, y: 180, dolly: 0.08 }, 'lin'],
    [C.s3 + 1.1, { x: 120, y: 60, dolly: -0.5, rot: -0.012 }, 'io'], [C.s4 - 0.2, { x: 200, y: 60, dolly: -0.5, rot: 0.006 }, 'lin'],
    [C.s4 + 1.0, { x: ax(1), y: 180, dolly: -0.35 }, 'o'], [C.s5 - 0.2, { x: ax(3), y: 180, dolly: -0.38 }, 'lin'],
    [C.s5 + 1.0, { x: (TILL + ax(1)) / 2, y: 200, dolly: -0.7 }, 'io'], [C.s6 - 0.2, { x: (TILL + ax(1)) / 2 + 40, y: 200, dolly: -0.72 }, 'lin'],
    [C.s6 + 1.0, { x: ax(4), y: 120, dolly: -0.55, rot: 0.014 }, 'i'], [C.s7 - 0.2, { x: ax(5), y: 120, dolly: -0.6, rot: 0.0 }, 'lin'],
    [C.s7 + 1.0, { x: TILL + 300, y: 220, dolly: -0.25 }, 'io'], [C.s8 - 0.2, { x: TILL + 340, y: 220, dolly: -0.22 }, 'lin'],
    [C.s8 + 1.6, { x: 0, y: 160, dolly: -0.85 }, 'o'], [C.end, { x: 20, y: 160, dolly: -0.9 }]];
  const cam = camAt(keys, t);
  store(g); keyLight(g, { x: 300, y: 200, r: 1500, warm: 'rgba(200,180,255,0.14)' });
  layer(g, cam, 2.2, g2 => ceiling(g2, t), { dof: 0.4 });
  const fill = t > C.s3 ? seg(t, C.colW - 0.2, C.colW + 1.4) : 0, mt = seg(t, C.colW - 0.4, C.colW + 0.8);
  layer(g, cam, 1, g2 => { floor(g2); till(g2, t);
    for (let i = 0; i < 6; i++) aisle(g2, i, t < C.s3 ? 1 : fill, (t > C.s4 && t < C.s5 && (i === 0 || i === 2) && t > C.goodW) || (t > C.s7 && t < C.s8 && i === 0));
    if (t > C.s3 - 0.1 && t < C.s4) { g2.save(); g2.globalAlpha = 1 - seg(t, C.colW + 0.8, C.colW + 1.3); morphTable(g2, mt); g2.restore(); }
    // picker routes
    if (t > C.s4 && t < C.s5) { const bad = t < C.goodW, k = bad ? seg(t, C.starW, C.goodW - 0.4) : seg(t, C.goodW, C.goodW + 2.2), stops = bad ? [0, 1, 2, 3, 4, 5] : [0, 2];
      const pos = k * (stops.length - 1), i0 = Math.min(stops.length - 2, Math.floor(pos)), x = lerp(ax(stops[i0]), ax(stops[i0 + 1]), eio(pos - i0));
      actor(g2, x - 60, FL, 1.0, t, 'warehouse', SEED() + 'p', { pose: 'stand', mood: bad ? 'sweat' : 'happy' }); trolley(g2, x + 80, FL - 10, bad ? Math.floor(k * 12) : Math.floor(k * 4) + 1); }
    if (t > C.s5 && t < C.s6) { const n = Math.floor(seg(t, C.loopW, C.loopW + 3.2) * 12), ph = (t * 1.6) % 1, x = lerp(ax(1), TILL + 260, Math.abs(Math.sin(ph * Math.PI)));
      if (t < C.oneW) { actor(g2, x - 60, FL, 1.0, t, 'warehouse', SEED() + 'p', { pose: 'point', mood: 'sweat' }); trolley(g2, x + 80, FL - 10, 1); }
      else { const k = eio(seg(t, C.oneW, C.oneW + 1.8)), x2 = lerp(ax(1), TILL + 260, k); actor(g2, x2 - 60, FL, 1.0, t, 'warehouse', SEED() + 'p', { pose: 'stand', mood: 'happy' }); trolley(g2, x2 + 80, FL - 10, 8); } }
    if (t > C.s6 && t < C.s7) { const k = seg(t, C.emptyW, C.emptyW + 2.4), x = lerp(ax(5) + 200, ax(2), eio(k)); actor(g2, x - 60, FL, 1.0, t, 'warehouse', SEED() + 'p', { pose: 'panic', mood: 'shock' }); trolley(g2, x + 100, FL - 10, 16, Math.sin(t * 6) * 0.04 * k); }
    actor(g2, TILL - 300, FL, 1.25, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s8 ? 'cheer' : 'type', mood: t < C.s3 ? 'think' : t < C.s4 ? 'neutral' : 'happy', look: 1 });
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(90,95,110,0.9)'; g2.fillRect(-2200, -300, 120, 1400); g2.fillRect(1900, -300, 120, 1400); }, { dof: 0.6 });
  // screen layer
  if (t < C.s2) { strip(g, ['5 habits that', 'slow down HANA'], 300, 78, 1, ['5', 'hana']); receipt(g, 640, 1030, [['TRIPS', '1,000', RED], ['ROWS', 'ALL', RED]], 1); }
  else if (t < C.s3) { strip(g, ['"My SELECT works.', 'Why so slow?"'], 300, 70, seg(t, C.s2, C.s2 + 0.6), ['slow']); bubble(g, 600, 1000, 'Why is my report slow?', seg(t, C.askW - 0.2, C.askW + 0.3)); }
  else if (t < C.s4) { strip(g, ['Column', 'store'], 300, 84, seg(t, C.s3, C.s3 + 0.6), ['column']);
    label(g, CX, 1010, 'Row by row', 'old databases', seg(t, C.rowW - 0.1, C.rowW + 0.5), MUTE); label(g, CX, 1170, 'Each column on its own shelf', 'column store = HANA', seg(t, C.colW - 0.1, C.colW + 0.5), LAV);
    star(g, 900, 1060, 'AISLE', seg(t, C.aisW - 0.1, C.aisW + 0.4), t); }
  else if (t < C.s5) { strip(g, ['Rule 1: no *', 'Rule 2: WHERE'], 300, 74, seg(t, C.s4, C.s4 + 0.6), ['*', 'where']); rules(g, t, t < C.whW ? 0 : 1);
    code(g, 1080, 'EVERY AISLE', BAD1, seg(t, C.starW - 0.2, C.starW + 0.2), { band: RED, scan: seg(t, C.starW + 0.4, C.starW + 1.4), drop: eio(seg(t, C.goodW - 0.5, C.goodW + 0.1)) });
    if (t > C.goodW - 0.1) code(g, 1060, 'ONLY WHAT YOU NEED', GOOD1, seg(t, C.goodW - 0.1, C.goodW + 0.3), { band: GRN, hl: i => (i === 1 && t < C.whW) || (i === 2 && t > C.whW) }); }
  else if (t < C.s6) { strip(g, ['Rule 3: no SELECT', 'in a LOOP'], 300, 72, seg(t, C.s5, C.s5 + 0.6), ['loop']); rules(g, t, 2);
    receipt(g, 680, 640, [['TRIPS', t < C.oneW ? String(Math.max(1, Math.floor(seg(t, C.loopW, C.loopW + 3) * 1000))) : '1', t < C.oneW ? RED : GRN]], seg(t, C.loopW - 0.2, C.loopW + 0.3));
    code(g, 1080, 'A TRIP PER ORDER', BAD3, seg(t, C.loopW - 0.2, C.loopW + 0.2), { band: RED, scan: seg(t, C.loopW + 0.6, C.loopW + 1.6), drop: eio(seg(t, C.oneW - 0.4, C.oneW + 0.2)) });
    if (t > C.oneW) label(g, CX, 1110, 'All orders in ONE SELECT', 'JOIN or FOR ALL ENTRIES', seg(t, C.oneW, C.oneW + 0.5), GRN); }
  else if (t < C.s7) { strip(g, ['Rule 4: empty list', '= whole store'], 300, 70, seg(t, C.s6, C.s6 + 0.6), ['empty', 'whole']); rules(g, t, 3);
    star(g, 870, 700, 'ALL ROWS', seg(t, C.emptyW + 0.6, C.emptyW + 1.0), t);
    code(g, 960, 'CHECK THE LIST FIRST', FAE, seg(t, C.chkW - 0.2, C.chkW + 0.2), { band: GRN, hl: i => (i === 0 || i === 5) && t > C.chkW }); }
  else if (t < C.s8) { strip(g, ['Rule 5: HANA has', 'no fixed order'], 300, 70, seg(t, C.s7, C.s7 + 0.6), ['order']); rules(g, t, 4);
    code(g, 1000, 'SAY THE ORDER', ORD, seg(t, C.ordW - 0.2, C.ordW + 0.2), { band: GRN, hl: i => i === 2 && t > C.ordW });
    label(g, CX, 640, 'Find the slow statement', 'SQL trace: ST05', seg(t, C.stW - 0.1, C.stW + 0.5), LAV); }
  else { strip(g, ['Fast HANA', 'in 5 rules'], 300, 80, seg(t, C.s8, C.s8 + 0.6), ['5']); rules(g, t, 5);
    [['Name the fields, add a WHERE', 'no SELECT *'], ['One SELECT, not one per order', 'no SELECT in LOOP'], ['Check the list, then sort', 'FAE check · ORDER BY']].forEach(([a, b], i) => label(g, CX, 620 + i * 160, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [LAV, GRN, EDGE][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = LAV; g.font = '800 34px InterTight'; const s = 'Which rule do you break? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1110, w, 74, 37); g.fill(); txt(g, s, CX, 1148, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); }
    const nx = seg(t, C.nextW - 0.1, C.nextW + 0.5); if (nx > 0) { g.save(); g.globalAlpha = nx; g.fillStyle = EDGE; rr(g, 90, 1220, 900, 64, 32); g.fill(); txt(g, 'DAY 7 · TOMORROW 10 AM · WHAT IS A CDS VIEW', CX, 1253, 27, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = K(s, 'fresher', 0.3); return [['pop', C.askW]]; }),
  name: S(3, s => { C.rowW = K(s, 'row', 0.2); C.colW = Math.max(C.rowW + 1.0, K(s, 'column', 0.5, C.rowW)); C.aisW = Math.max(C.colW + 0.8, K(s, 'aisle', 0.85, C.colW)); return [['snap', C.rowW], ['land', C.colW], ['pop', C.aisW]]; }),
  r12: S(4, s => { C.starW = K(s, 'star', 0.15); C.goodW = Math.max(C.starW + 2.0, K(s, 'name', 0.45, C.starW)); C.whW = Math.max(C.goodW + 1.0, K(s, 'where', 0.75, C.goodW)); return [['error', C.starW + 1.0], ['land', C.goodW], ['tick', C.whW]]; }),
  r3: S(5, s => { C.loopW = K(s, 'thousand', 0.25); C.oneW = Math.max(C.loopW + 2.0, K(s, 'all', 0.6, C.loopW)); return [['tick', C.loopW], ['error', C.loopW + 1.2], ['land', C.oneW]]; }),
  r4: S(6, s => { C.emptyW = K(s, 'empty', 0.2); C.chkW = Math.max(C.emptyW + 2.0, K(s, 'check', 0.75, C.emptyW)); return [['error', C.emptyW + 0.8], ['tick', C.chkW]]; }),
  r5: S(7, s => { C.ordW = K(s, 'write', 0.45); C.stW = Math.max(C.ordW + 1.0, K(s, 'trace', 0.8, C.ordW)); return [['tick', C.ordW], ['pop', C.stW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['star', 'loop', 'check'], 0.05, 0.35); C.ask = K(s, 'rule', 0.55, C.rc[2]); C.nextW = K(s, 'tomorrow', 0.8, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.nextW]]; }),
};
