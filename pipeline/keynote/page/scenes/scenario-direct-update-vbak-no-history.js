// SAP Interview Questions #33 (13:00 scenario): an UPDATE on VBAK left no change history (cinematic engine, 31 Dec 2026)
// CREATIVE DIRECTION: "The sub-registrar's office". A direct UPDATE is whitener on the original land record: the page
// looks right, but the registrar's register book (CDHDR / CDPOS) has no stamp and the copy in the next file (VBKD) is
// still old. BAPI_SALESORDER_CHANGE is the counter window: token, clerk, rubber stamp, every copy updated.
// One warm office, left to right: DESK (interviewer) -> PAGE (VBAK record) -> BOOK (register) -> COPY (VBKD file) -> COUNTER.
// Motion: headline = RUBBER-STAMPED lines; wrong = the answer slip is painted over with WHITENER; entrance = files SLIDE out
// of the almirah and flap open; emphasis = a mint HIGHLIGHTER sweep; labels = brown FILE TAGS on red string;
// numbers = a red LED TOKEN display.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const WALL = '#5C2A12', WALL2 = '#2A1208', WOOD = '#7A4420', WOOD2 = '#4E2A12', PAPER = '#F2E6CC', INKB = '#2B1A10', MINT = '#2EE6A6', RED = '#FF5A4F', AMB = '#FFB547', GREENF = '#2F6B4A', STR = '#C23B2E', WHITE = '#FFFDF6';
const C = {}, TAU = Math.PI * 2;
const TOP = 260, DESK = -1400, PAGE = 0, BOOK = 470, COPY = 940, COUNTER = 1900;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'reg';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function office(g, t) {
  g.fillStyle = WALL; g.fillRect(-3200, -1800, 7600, TOP + 1800);
  for (let x = -3200; x < 4400; x += 220) { g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(x, -1800, 8, TOP + 1800); }   // old plaster lines
  g.fillStyle = WOOD; g.fillRect(-3200, TOP, 7600, 60); g.fillStyle = WOOD2; g.fillRect(-3200, TOP + 60, 7600, 1500);   // the long counter
  for (let x = -3200; x < 4400; x += 340) { g.fillStyle = 'rgba(255,200,140,0.06)'; g.fillRect(x, TOP + 70, 4, 1400); }
  // steel almirah behind the page
  g.save(); lift(g, 10, 0.35); g.fillStyle = '#6F7A80'; rr(g, -380, -820, 340, 1060, 8); g.fill(); flat(g); g.strokeStyle = '#4C555A'; g.lineWidth = 4; g.beginPath(); g.moveTo(-210, -800); g.lineTo(-210, 230); g.stroke(); g.restore();
  // tube light + window grill near the counter
  g.fillStyle = 'rgba(255,250,230,0.9)'; g.fillRect(COUNTER - 300, -900, 600, 18); g.fillStyle = 'rgba(255,250,230,0.08)'; g.beginPath(); g.moveTo(COUNTER - 300, -882); g.lineTo(COUNTER - 700, 200); g.lineTo(COUNTER + 700, 200); g.lineTo(COUNTER + 300, -882); g.fill();
  g.fillStyle = '#3B1C0B'; rr(g, COUNTER - 330, -760, 660, 820, 12); g.fill();   // the counter window
  g.strokeStyle = '#9A8F7E'; g.lineWidth = 6; for (let x = COUNTER - 300; x <= COUNTER + 300; x += 60) { g.beginPath(); g.moveTo(x, -740); g.lineTo(x, -180); g.stroke(); }
  txt(g, 'COUNTER 3  ·  CHANGES', COUNTER, -810, 34, { color: PAPER, align: 'center', wt: 900, fam: '"DejaVu Serif"' });
  // desk of the interviewer
  g.fillStyle = '#3E2210'; g.fillRect(DESK - 400, TOP - 10, 800, 30);
  txt(g, 'INTERVIEW', DESK, -700, 40, { color: 'rgba(242,230,204,0.5)', align: 'center', wt: 900, ls: 8, fam: '"DejaVu Serif"' });
}
function fan(g, x, y, t) { g.save(); g.translate(x, y); g.fillStyle = '#2A1A10'; g.fillRect(-6, -300, 12, 300); g.rotate(t * 9);
  for (let i = 0; i < 3; i++) { g.rotate(TAU / 3); g.fillStyle = 'rgba(60,40,26,0.85)'; rr(g, 10, -18, 300, 36, 16); g.fill(); } g.fillStyle = '#5A3A22'; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill(); g.restore(); }
function page(g, x, y, wk, a) {   // the land record = the VBAK row; whitener stroke over the PO number
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); g.rotate(-0.03);
  lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -220, -520, 440, 560, 6); g.fill(); flat(g);
  txt(g, 'VBAK', 0, -470, 40, { color: INKB, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'sales order header', 0, -425, 24, { color: '#7A5A3A', align: 'center', wt: 700 });
  [['order', '4711'], ['customer', 'MEHTA TEXTILES'], ['PO no.', '']].forEach(([k, v], i) => { const yy = -350 + i * 90; txt(g, k, -190, yy, 26, { color: '#7A5A3A', wt: 700 }); txt(g, v, -40, yy, 28, { color: INKB, wt: 800, fam: 'JBMono' }); g.fillStyle = 'rgba(43,26,16,0.2)'; g.fillRect(-190, yy + 30, 380, 2); });
  // PO row: old value, whitener stripe grows, new value written on it
  const yy = -170; if (wk < 0.6) txt(g, 'PO-7781', -40, yy, 28, { color: INKB, wt: 800, fam: 'JBMono' });
  if (wk > 0) { g.fillStyle = WHITE; rr(g, -50, yy - 24, 200 * clamp(wk * 1.6), 48, 20); g.fill(); g.fillStyle = 'rgba(0,0,0,0.06)'; rr(g, -50, yy + 14, 200 * clamp(wk * 1.6), 8, 4); g.fill(); }
  if (wk > 0.7) txt(g, 'PO-7718', -40, yy, 28, { color: '#1A3AA0', wt: 800, fam: 'JBMono' });
  if (wk > 0 && wk < 0.7) { const px = -50 + 200 * clamp(wk * 1.6); g.save(); g.translate(px, yy - 40); g.rotate(0.5); g.fillStyle = '#E8EEF2'; rr(g, -14, -110, 28, 120, 8); g.fill(); g.fillStyle = '#2E6FD0'; g.fillRect(-14, -110, 28, 30); g.restore(); }
  txt(g, 'UPDATE vbak SET bstnk = ...', 0, -40, 22, { color: '#9A3A20', align: 'center', wt: 800, fam: 'JBMono' });
  g.restore();
}
function book(g, x, y, stamp, a, t) {   // the register book = change documents
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y);
  lift(g, 12, 0.45); g.fillStyle = '#1F4A35'; rr(g, -230, -420, 460, 450, 8); g.fill(); flat(g); g.fillStyle = PAPER; rr(g, -212, -404, 424, 418, 4); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(-2, -404, 4, 418);
  txt(g, 'REGISTER', 0, -370, 28, { color: INKB, align: 'center', wt: 900, fam: '"DejaVu Serif"', ls: 3 }); txt(g, 'CDHDR · CDPOS', 0, -334, 22, { color: '#7A5A3A', align: 'center', wt: 800, fam: 'JBMono' });
  for (let i = 0; i < 4; i++) { const yy = -280 + i * 70; g.fillStyle = 'rgba(43,26,16,0.25)'; g.fillRect(-190, yy + 26, 380, 2); }
  if (stamp > 0) { txt(g, '31.12  RKUMAR  BSTNK', -190, -270, 22, { color: INKB, wt: 800, fam: 'JBMono' }); txt(g, '7781 -> 7718', -190, -236, 22, { color: INKB, wt: 800, fam: 'JBMono' });
    g.save(); g.globalAlpha *= clamp(stamp * 2); g.translate(110, -130); g.rotate(-0.22); const s = lerp(1.5, 1, eo(clamp(stamp * 2))); g.scale(s, s); g.strokeStyle = 'rgba(46,160,110,0.85)'; g.lineWidth = 6; rr(g, -100, -40, 200, 80, 10); g.stroke(); txt(g, 'RECORDED', 0, 0, 32, { color: 'rgba(46,160,110,0.9)', align: 'center', wt: 900, fam: '"DejaVu Serif"' }); g.restore(); }
  else txt(g, '( empty )', 0, -170, 34, { color: RED, align: 'center', wt: 900 });
  g.restore();
}
function copyFile(g, x, y, fresh, a) {   // green government file = VBKD copy
  if (a <= 0) return; const k = eo(clamp(a * 1.4)); g.save(); g.globalAlpha = clamp(a * 3); g.translate(x - (1 - k) * 300, y);
  lift(g, 12, 0.45); g.fillStyle = GREENF; rr(g, -200, -400, 400, 420, 8); g.fill(); flat(g);
  g.strokeStyle = STR; g.lineWidth = 6; g.beginPath(); g.moveTo(-200, -190); g.lineTo(200, -190); g.stroke();
  g.fillStyle = PAPER; rr(g, -150, -360, 300, 140, 6); g.fill(); txt(g, 'VBKD', 0, -320, 34, { color: INKB, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'business data copy', 0, -270, 22, { color: '#7A5A3A', align: 'center', wt: 700 });
  g.fillStyle = PAPER; rr(g, -150, -150, 300, 130, 6); g.fill(); txt(g, 'BSTKD', 0, -122, 22, { color: '#7A5A3A', align: 'center', wt: 800, fam: 'JBMono' });
  txt(g, fresh ? 'PO-7718' : 'PO-7781', 0, -72, 36, { color: fresh ? '#1F8A5B' : RED, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
// ───── screen-space pieces ─────
function stamped(g, lines, y0, size, t, t0, hot = []) {   // headline: each line comes down like a rubber stamp
  const lh = size * 1.25;
  lines.forEach((l, i) => { const s = t - (t0 + i * 0.32); if (s < 0) return; const k = clamp(s / 0.22), sc = lerp(1.35, 1, eo(k)), y = y0 + i * lh, r = (i % 2 ? 0.012 : -0.015);
    g.save(); g.translate(CX, y); g.rotate(r); g.scale(sc, sc); g.globalAlpha = clamp(k * 1.5); g.font = `900 ${size}px "DejaVu Serif"`; const w = g.measureText(l).width + 60;
    g.fillStyle = 'rgba(42,18,8,0.84)'; rr(g, -w / 2, -lh / 2, w, lh - 6, 8); g.fill();
    let x = -(w - 60) / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, 0, size, { color: on ? MINT : PAPER, wt: 900, fam: '"DejaVu Serif"' }); x += g.measureText(wd + ' ').width; });
    if (k < 1) { g.globalAlpha = 0.35 * (1 - k); g.fillStyle = MINT; rr(g, -w / 2 - 10, -lh / 2 - 10, w + 20, lh + 14, 10); g.fill(); }
    g.restore(); });
}
function bigLine(g, s, t) {   // FIRST SECOND
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(42,18,8,0.88)'; rr(g, 60, 790, 960, 310, 20); g.fill(); g.strokeStyle = RED; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 885 + i * 125, 110, { color: i ? RED : PAPER, align: 'center', wt: 900, fam: '"DejaVu Serif"' })); g.restore();
}
function tag(g, x, y, plain, term, a, t) {   // brown file tag swinging on red string
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const sw = Math.sin(t * 5) * 0.03 * (1 - clamp(a)) + Math.sin(seg(a, 0, 1) * 9) * 0.06 * (1 - seg(a, 0, 1));
  g.translate(x, y - 140); g.rotate(sw); g.strokeStyle = STR; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 80); g.stroke();
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 90; g.translate(0, 140);
  lift(g, 10, 0.4); g.fillStyle = '#C89B63'; g.beginPath(); g.moveTo(-w / 2 + 30, -60); g.lineTo(w / 2, -60); g.lineTo(w / 2, 60); g.lineTo(-w / 2 + 30, 60); g.lineTo(-w / 2, 0); g.closePath(); g.fill(); flat(g);
  g.fillStyle = '#7A5530'; g.beginPath(); g.arc(-w / 2 + 34, 0, 9, 0, TAU); g.fill();
  txt(g, plain, 14, -16, 36, { color: INKB, align: 'center', wt: 900 }); txt(g, term, 14, 28, 22, { color: '#5A2A10', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function token(g, x, y, s, label, col, a) {   // red LED token display
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#140804'; rr(g, x - 250, y - 66, 500, 132, 12); g.fill(); g.strokeStyle = '#5A2A12'; g.lineWidth = 5; g.stroke();
  g.save(); g.shadowColor = col; g.shadowBlur = 18; txt(g, s, x - 130, y + 2, 76, { color: col, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); txt(g, label, x - 30, y, 30, { color: PAPER, wt: 800 }); g.restore();
}
function marker(g, x, y, w, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(46,230,166,0.55)'; g.fillRect(x, y - 22, w * eo(clamp(k * 1.5)), 44); g.restore(); }
function slip(g, a, wk) {   // wrong answer slip, whitened out
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3) * (1 - seg(wk, 0.85, 1)); g.translate(CX, 1080); g.rotate(0.03);
  lift(g, 10, 0.4); g.fillStyle = '#FFF1A8'; rr(g, -380, -100, 760, 200, 6); g.fill(); flat(g);
  txt(g, 'MOST FRESHERS SAY', 0, -50, 26, { color: '#8A6A10', align: 'center', wt: 900, ls: 3 }); txt(g, '"The UPDATE didn\'t commit."', 0, 20, 46, { color: INKB, align: 'center', wt: 900 });
  if (wk > 0) { g.fillStyle = WHITE; for (let i = 0; i < 3; i++) { const p = clamp(wk * 1.8 - i * 0.25); rr(g, -360, -80 + i * 60, 720 * p, 56, 26); g.fill(); } }
  g.restore();
}
function checklist(g, y, a, good) {   // without (red) vs with (green)
  if (a <= 0) return; const rows = ['page changed', 'history written', 'order locked', 'checks run', 'VBKD copy updated']; g.save(); g.globalAlpha = clamp(a * 2);
  g.fillStyle = 'rgba(42,18,8,0.9)'; rr(g, 140, y, 800, 70 + rows.length * 56, 16); g.fill(); g.strokeStyle = good ? MINT : RED; g.lineWidth = 4; g.stroke();
  txt(g, good ? 'BAPI_SALESORDER_CHANGE' : 'UPDATE vbak (direct)', CX, y + 38, 30, { color: good ? MINT : RED, align: 'center', wt: 900, fam: 'JBMono' });
  rows.forEach((r, i) => { const ok = good || i === 0, yy = y + 96 + i * 56; txt(g, ok ? '✓' : '✗', 210, yy, 38, { color: ok ? MINT : RED, align: 'center', wt: 900 }); txt(g, r, 260, yy, 32, { color: PAPER, wt: 800 }); });
  g.restore();
}
function code(g, a, t) {   // carbon-copy form at the counter
  if (a <= 0) return; const L = ["CALL FUNCTION 'BAPI_SALESORDER_CHANGE'", '  EXPORTING', '    salesdocument    = lv_vbeln', '    order_header_in  = ls_head', '    order_header_inx = ls_headx', '  TABLES return     = lt_return.', "CALL FUNCTION 'BAPI_TRANSACTION_COMMIT'", '  EXPORTING wait = abap_true.'];
  g.save(); g.globalAlpha = clamp(a * 2); lift(g, 16, 0.45); g.fillStyle = '#EDE3CE'; rr(g, 40, 540, 1000, 560, 10); g.fill(); flat(g);
  g.fillStyle = 'rgba(30,60,140,0.08)'; for (let y = 600; y < 1090; y += 52) g.fillRect(40, y, 1000, 2);
  txt(g, 'FORM NO. 2  ·  CHANGE THROUGH THE COUNTER', 70, 580, 22, { color: '#9A3A20', wt: 900, ls: 2 });
  L.forEach((l, i) => { const la = at((C.callW ?? 99) - 0.3 + i * 0.3, 0.35)(t); if (la <= 0) return; g.save(); g.globalAlpha *= clamp(la * 2);
    txt(g, l, 70, 640 + i * 54, 27, { color: l.includes("'") ? '#1A3AA0' : /EXPORTING|TABLES|CALL/.test(l) ? '#8A2A10' : INKB, wt: 700, fam: 'JBMono' }); g.restore(); });
  marker(g, 66, 640, 610, at(C.callW, 0.7)(t)); marker(g, 66, 640 + 6 * 54, 640, at(C.commitW, 0.7)(t));
  g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = RED; rr(g, 50, 540, 980, 720, 22); g.fill(); flat(g); g.fillStyle = '#2A1208'; rr(g, 64, 554, 952, 692, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 610, 32, { color: AMB, align: 'center', wt: 900, ls: 4 }); txt(g, 'Fill the X structure too', CX, 680, 48, { color: PAPER, align: 'center', wt: 900, fam: '"DejaVu Serif"' });
  const a1 = at(C.flagW, 0.5)(t), a2 = at(C.noxW, 0.5)(t);
  if (a1 > 0) { g.save(); g.globalAlpha = clamp(a1 * 2); g.fillStyle = '#EDE3CE'; rr(g, 120, 740, 840, 220, 12); g.fill();
    txt(g, 'ORDER_HEADER_INX', 160, 790, 30, { color: '#8A2A10', wt: 900, fam: 'JBMono' });
    txt(g, "ls_headx-updateflag = 'U'.", 160, 850, 30, { color: INKB, wt: 700, fam: 'JBMono' }); txt(g, "ls_headx-purch_no_c = 'X'.", 160, 905, 30, { color: INKB, wt: 700, fam: 'JBMono' }); g.restore(); }
  if (a2 > 0) { g.save(); g.globalAlpha = clamp(a2 * 2); g.fillStyle = 'rgba(255,90,79,0.15)'; rr(g, 120, 1000, 840, 180, 14); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
    txt(g, 'no X on the field', CX, 1055, 36, { color: RED, align: 'center', wt: 900 }); txt(g, '= the BAPI changes nothing', CX, 1115, 34, { color: PAPER, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: PAGE + 60, y: -260, dolly: -0.6, rot: 0.006 }], [C.s2, { x: PAGE + 120, y: -240, dolly: -0.15 }, 'o'], [C.s3 - 0.1, { x: BOOK - 80, y: -230, dolly: -0.15 }, 'lin'],
    [C.s3 + 1.2, { x: DESK, y: -260, dolly: -0.45, rot: -0.005 }, 'io'], [C.s4 - 0.2, { x: DESK + 60, y: -260, dolly: -0.4 }, 'lin'],
    [C.s4 + 1.0, { x: PAGE, y: -240, dolly: -0.3 }, 'io'], [(C.bookW ?? C.s4 + 3), { x: BOOK, y: -220, dolly: -0.3 }, 'io'], [(C.copyW ?? C.s4 + 6), { x: COPY - 100, y: -220, dolly: -0.35 }, 'io'], [C.s5 - 0.1, { x: COPY - 80, y: -220, dolly: -0.33 }, 'lin'],
    [C.s5 + 1.0, { x: BOOK - 80, y: -240, dolly: -0.05, rot: 0.008 }, 'i'], [C.s6 - 0.1, { x: BOOK - 60, y: -240, dolly: -0.02 }, 'lin'],
    [C.s6 + 1.4, { x: COUNTER, y: -280, dolly: -0.2, rot: 0 }, 'io'], [C.s7 - 0.1, { x: COUNTER, y: -280, dolly: -0.15 }, 'lin'],
    [C.s7 + 0.6, { x: COUNTER + 50, y: -280, dolly: -0.08 }, 'o'], [C.s8 - 0.1, { x: COUNTER + 50, y: -280, dolly: -0.08 }, 'lin'], [C.end, { x: 300, y: -200, dolly: -1.2 }, 'io']];
  const cam = camAt(keys, t); cam.y += 330;
  g.fillStyle = WALL2; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 260, r: 1500, warm: 'rgba(255,190,120,0.16)' });
  layer(g, cam, 1.8, g2 => { for (let x = -4200; x < 5200; x += 520) { g2.fillStyle = '#4A220E'; g2.fillRect(x, -2000, 300, 2600); g2.fillStyle = 'rgba(255,220,160,0.08)'; g2.fillRect(x + 40, -1600, 220, 500); } }, { dof: 0.4 });   // far windows
  layer(g, cam, 1, g2 => { office(g2, t);
    const stamped2 = at(C.stampW, 0.6)(t);
    page(g2, PAGE, TOP - 40, t < C.s4 ? seg(t, 0.15, 1.6) : 1, 1);
    book(g2, BOOK, TOP - 60, stamped2, 1, t);
    copyFile(g2, COPY, TOP - 60, t > (C.stampW ?? 99), at(C.s4 - 0.4, 0.8)(t) || (t < C.s4 ? 0 : 1));
    // interviewer at the desk, a stern auditor beside
    actor(g2, DESK - 160, TOP - 170, 1.25, t, 'boss', SEED() + 'iv', { pose: t > C.s3 && t < C.s3 + 3 ? 'point' : 'cross', mood: 'smug', look: 1, talk: t > C.s3 + 0.3 && t < C.s3 + 3 });
    actor(g2, DESK + 200, TOP - 170, 1.2, t, 'auditor', SEED() + 'au', { pose: t > (C.audW ?? 99) ? 'point' : 'stand', mood: t > (C.audW ?? 99) ? 'angry' : 'neutral', look: -1, talk: t > (C.audW ?? 99) && t < (C.audW ?? 99) + 1.6 });
    actor(g2, COUNTER, TOP - 330, 1.15, t, 'accountant', SEED() + 'clerk', { pose: t > (C.callW ?? 99) ? 'type' : 'stand', mood: t > (C.stampW ?? 99) ? 'happy' : 'neutral', look: 0 });
  });
  layer(g, cam, 0.6, g2 => { fan(g2, -600, -1300, t); fan(g2, 1500, -1300, t + 0.4); }, { dof: 0.9 });
  // ───── screen layer ─────
  bigLine(g, 'Changed. | No trace.', t);
  if (t < 2.0) {}
  else if (t < C.s3) stamped(g, ['Bonus at the end:', 'what everyone forgets'], 370, 62, t, Math.max(2.0, C.s2), ['forgets']);
  else if (t < C.s4) { stamped(g, ['"Who changed', 'this order?"'], 370, 74, t, C.s3, ['who']); tag(g, CX, 1235, 'One UPDATE on VBAK', 'customer PO number fixed', at(C.s3 + 1.6)(t), t); }
  else if (t < C.s5) { stamped(g, ['Page looks right.', 'History is empty.'], 370, 66, t, C.s4, ['empty']);
    tag(g, CX, 1235, 'Whitener on the page', 'direct UPDATE on the table', at(C.s4 + 0.6)(t) * (1 - at(C.copyW - 0.3, 0.3)(t)), t);
    tag(g, CX, 1235, 'The copy is still old', 'VBKD-BSTKD = PO-7781', at(C.copyW)(t), t); }
  else if (t < C.s6) { stamped(g, ['The app writes', 'the history'], 370, 72, t, C.s5, ['app']);
    slip(g, 1 - at(C.cdW - 0.4, 0.3)(t), seg(t, C.didW, C.didW + 0.9));
    tag(g, CX, 1240, 'The history book', 'change documents · CDHDR / CDPOS', at(C.cdW)(t) * (1 - at(C.skipW - 0.2, 0.3)(t)), t); checklist(g, 880, at(C.skipW)(t), false); }
  else if (t < C.s7) { code(g, at(C.s6 + 0.3)(t), t); token(g, CX, 1225, t > C.stampW ? '✓' : '1', t > C.stampW ? 'history recorded' : 'BAPI at the counter', t > C.stampW ? MINT : AMB, at(C.callW)(t)); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.72 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = WALL2; g.fillRect(0, 560, W, 760); g.restore(); stamped(g, ['History comes from', 'the app, not the table'], 370, 62, t, C.s8, ['app']);
    tag(g, CX, 980, 'Comment INTERVIEW', '25 free S/4HANA questions in your DMs', at(C.cmW - 0.1)(t), t);
    followChip(g, 1220, 'Question 33 of 100 · follow for #34', at(C.flW - 0.1)(t), { bg: PAPER, fg: INKB, icon: MINT, px: 30, fam: '"DejaVu Serif"' }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #33', { bg: 'rgba(42,18,8,0.85)', fg: PAPER, dot: MINT, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: MINT, fg: '#10241A', lock: '#10241A' });
  vignette(g, 0.5); grain(g, t, 0.06); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.audW = Math.max(s.t0 + 4, K(s, 'auditor', 0.6)); return [['pop', s.t0 + 0.2], ['tick', C.audW]]; }),
  break: S(4, s => { C.bookW = Math.max(s.t0 + 2.0, K(s, 'register', 0.35)); C.copyW = Math.max(C.bookW + 2.0, K(s, 'copy', 0.7, C.bookW)); return [['tick', s.t0 + 0.6], ['error', C.bookW + 0.5], ['land', C.copyW]]; }),
  term: S(5, s => { C.didW = Math.max(s.t0 + 1.2, K(s, 'did', 0.15)); C.cdW = Math.max(C.didW + 1.6, K(s, 'change', 0.55, C.didW + 1)); C.skipW = Math.max(C.cdW + 1.5, K(s, 'skips', 0.85, C.cdW)); return [['error', C.didW], ['land', C.cdW], ['error', C.skipW]]; }),
  fix: S(6, s => { C.callW = Math.max(s.t0 + 1.8, K(s, 'call', 0.35)); C.commitW = Math.max(C.callW + 1.5, K(s, 'then', 0.55, C.callW)); C.stampW = Math.max(C.commitW + 1.2, K(s, 'writes', 0.9, C.commitW)); return [['tick', C.callW], ['tick', C.commitW], ['snap', C.stampW]]; }),
  bonus: S(7, s => { C.flagW = Math.min(s.t0 + 1.6, Math.max(s.t0 + 1.0, K(s, 'update', 0.4))); C.noxW = Math.max(C.flagW + 1.5, K(s, 'without', 0.8, C.flagW)); return [['land', s.t0 + 0.1], ['tick', C.flagW], ['error', C.noxW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
