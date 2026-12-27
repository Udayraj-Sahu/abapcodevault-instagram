// SAP Name Decoder EP 5: sales document types are German (cinematic engine, 28 Dec 2026)
// CREATIVE DIRECTION: "The railway station". The departures board shows the English name (New Delhi), the ticket prints
// the station code (NDLS). The order screen shows OR, the database stores TA. One long platform: the LED board on the left,
// the ticket counter in the middle (every German code is printed as a ticket and split letter by letter), the quiz
// window on the right. A "decoded n/5" platform meter counts up.
// Motion: headline = LED DOT-MATRIX scan, dots light column by column; wrong = the memorised list is PUNCHED full of holes
// and falls apart; entrance = tickets PRINT and slide out of the counter slot; emphasis = a conductor's PUNCH ring around a
// letter; labels = LUGGAGE TAGS on a string; numbers = a round platform-clock METER.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const WINE = '#2A0E1A', WINE2 = '#3D1426', BRICK = '#5B2232', LED = '#FFB02E', LEDOFF = '#3A2418', TICKET = '#F3E6C4', INK = '#1B1414', LAV = '#A78BFA', GRN = '#4ED69A', RED = '#FF5A5F', IRON = '#2B2B33', CREAM = '#FFF4DD';
const C = {}, TAU = Math.PI * 2;
const FL = 460, BOARD = -1300, DESK = 300, QUIZ = 2000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'rail';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const CODES = [   // [german code, letters split, German words, English meaning, screen code]
  ['TA', [['T', 'Termin', 'scheduled date'], ['A', 'Auftrag', 'order']], 'Terminauftrag', 'standard order', 'OR'],
  ['AG', [['AG', 'Angebot', 'quotation']], 'Angebot', 'quotation', 'QT'],
  ['AF', [['AF', 'Anfrage', 'inquiry']], 'Anfrage', 'inquiry', 'IN'],
  ['G2', [['G', 'Gutschrift', 'credit memo']], 'Gutschriftsanforderung', 'credit memo request', 'CR'],
  ['L2', [['L', 'Lastschrift', 'debit memo']], 'Lastschriftsanforderung', 'debit memo request', 'DR'],
];

function world(g) {
  g.fillStyle = WINE2; g.fillRect(-3400, -2600, 8600, FL + 2600);
  for (let y = -2600; y < FL; y += 60) for (let x = -3400 + ((y / 60) % 2) * 60; x < 5200; x += 120) { g.fillStyle = 'rgba(91,34,50,0.35)'; g.fillRect(x, y, 114, 54); }   // brick wall
  g.fillStyle = '#E8C547'; g.fillRect(-3400, FL, 8600, 22); g.fillStyle = '#1A0A12'; g.fillRect(-3400, FL + 22, 8600, 1400);   // yellow platform edge
  g.fillStyle = IRON; for (let x = -3200; x < 5200; x += 900) { g.fillRect(x, -1400, 26, FL + 1400); g.beginPath(); g.moveTo(x - 200, -1400); g.quadraticCurveTo(x + 13, -1250, x + 226, -1400); g.lineWidth = 16; g.strokeStyle = IRON; g.stroke(); }   // iron pillars
}
const DOTS = new Map();
function dots(g, s, x, y, px, k, col = LED) {   // LED dot-matrix text: render text, then sample it into dots
  g.save(); g.font = `900 ${px}px JBMono`; const w = g.measureText(s).width; const step = Math.max(3.2, px / 13);
  const key = s + '|' + px; let m = DOTS.get(key); if (!m) { const c = document.createElement('canvas'); c.width = Math.ceil(w) + 4; c.height = Math.ceil(px * 1.2); const o = c.getContext('2d'); o.font = `900 ${px}px JBMono`; o.fillStyle = '#fff'; o.textBaseline = 'middle'; o.fillText(s, 2, c.height / 2);
    m = { width: c.width, height: c.height, data: o.getImageData(0, 0, c.width, c.height).data }; DOTS.set(key, m); }
  const c = m, d = m.data, lim = x + w * clamp(k);
  for (let yy = 0; yy < c.height; yy += step) for (let xx = 0; xx < c.width; xx += step) { const on = d[(Math.floor(yy) * c.width + Math.floor(xx)) * 4 + 3] > 120;
    g.fillStyle = on && x + xx < lim ? col : 'rgba(255,176,46,0.05)'; g.beginPath(); g.arc(x + xx, y - c.height / 2 + yy, step * 0.46, 0, TAU); g.fill(); }
  g.restore(); return w;
}
function ledHead(g, lines, y0, px, t, t0) {   // headline on an LED dot-matrix panel, scanned column by column
  const h = lines.length * px * 1.35 + 50; g.save(); g.fillStyle = '#120A0C'; rr(g, 50, y0, 980, h, 16); g.fill(); g.strokeStyle = '#4A3A40'; g.lineWidth = 6; g.stroke(); g.restore();
  lines.forEach((l, i) => { g.save(); g.font = `900 ${px}px JBMono`; const w = g.measureText(l).width; g.restore(); dots(g, l, CX - w / 2, y0 + 25 + px * 1.35 * (i + 0.5), px, seg(t, t0 + i * 0.25, t0 + i * 0.25 + 0.6)); });
}
function departures(g, t) {   // the station board in the world: English names (screen) vs station codes
  const x = BOARD, y = -520; g.fillStyle = '#120A0C'; rr(g, x - 560, y - 380, 1120, 760, 20); g.fill(); g.strokeStyle = IRON; g.lineWidth = 14; g.stroke();
  txt(g, 'BOARD SHOWS', x - 260, y - 320, 26, { color: CREAM, align: 'center', wt: 900, ls: 3 }); txt(g, 'TICKET PRINTS', x + 300, y - 320, 26, { color: CREAM, align: 'center', wt: 900, ls: 3 });
  const rows = [['New Delhi', 'NDLS'], ['Howrah', 'HWH'], ['ORDER (screen)', 'TA (database)']];
  rows.forEach(([a, b], i) => { const yy = y - 200 + i * 190, k = i < 2 ? at(C.s3 + 0.6 + i * 0.5, 0.8)(t) : at(C.screenW, 0.8)(t);
    dots(g, a, x - 520, yy, i < 2 ? 50 : 40, k, i < 2 ? LED : LAV); dots(g, b, x + 140, yy, i < 2 ? 50 : 40, k, i < 2 ? LED : GRN); });
}
function memoList(g, t) {   // the rote list, punched full of holes and falling apart
  const x = BOARD + 50, y = 330, k = at(C.punchW, 1.4)(t); if (t < C.s4 || k >= 1) return;
  g.save(); g.translate(x, y + eio(clamp((k - 0.6) * 2.5)) * 700); g.rotate(-0.04 + k * 0.3 * (k > 0.6 ? 1 : 0)); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -300, -220, 600, 440, 8); g.fill(); flat(g);
  txt(g, 'MEMORISE:', -260, -170, 30, { color: INK, wt: 900 }); ['OR = TA', 'QT = AG', 'IN = AF', 'CR = G2', 'DR = L2'].forEach((s, i) => txt(g, s, -260, -110 + i * 62, 32, { color: '#555', wt: 700, fam: 'JBMono' }));
  for (let i = 0; i < Math.floor(k * 22); i++) { g.fillStyle = WINE2; g.beginPath(); g.arc(-260 + ((i * 137) % 520), -180 + ((i * 89) % 380), 18, 0, TAU); g.fill(); }
  g.restore();
}
function ticket(g, x, y, code, parts, k, ks, screen, kscreen) {   // a printed ticket with the German code, split letter by letter
  if (k <= 0) return; g.save(); g.beginPath(); g.rect(x - 360, y - 400, 720, 380 + 600 * eo(k)); g.clip();   // prints out of the slot at y-20
  const yy = lerp(y - 360, y, eo(k)); lift(g, 12, 0.4); g.fillStyle = TICKET; rr(g, x - 300, yy, 600, 330, 10); g.fill(); flat(g);
  g.fillStyle = INK; for (let i = 0; i < 20; i++) g.fillRect(x - 290 + i * 30, yy + 4, 14, 4);
  txt(g, 'DATABASE · VBAK-AUART', x - 270, yy + 40, 22, { color: '#7A5A3A', wt: 800, ls: 2 });
  g.font = '900 120px JBMono'; const cw = g.measureText(code).width; txt(g, code, x - cw / 2, yy + 135, 120, { color: INK, wt: 900, fam: 'JBMono' });
  parts.forEach(([l, de, en], i) => { const a = clamp(ks * parts.length - i); if (a <= 0) return; const px = x - (parts.length - 1) * 140 + i * 280;
    g.save(); g.globalAlpha = a; g.strokeStyle = LAV; g.lineWidth = 6; g.setLineDash([10, 8]); g.beginPath(); g.arc(parts.length > 1 ? x - cw / 2 + (i + 0.5) * cw / 2 : x, yy + 135, 78, 0, TAU * eo(a)); g.stroke(); g.restore();   // punch ring
    g.save(); g.globalAlpha = a; txt(g, de, px, yy + 240, 38, { color: '#6A2AB8', align: 'center', wt: 900 }); txt(g, en, px, yy + 286, 26, { color: INK, align: 'center', wt: 800 }); g.restore(); });
  g.restore();
  if (kscreen > 0) { g.save(); g.globalAlpha = clamp(kscreen * 2); const tx = x + 420, ty = y + 160; g.strokeStyle = CREAM; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 300, ty); g.lineTo(tx - 110, ty); g.stroke();   // luggage tag
    lift(g, 8, 0.35); g.fillStyle = LAV; g.beginPath(); g.moveTo(tx - 110, ty - 60); g.lineTo(tx + 110, ty - 60); g.lineTo(tx + 110, ty + 60); g.lineTo(tx - 110, ty + 60); g.lineTo(tx - 140, ty); g.closePath(); g.fill(); flat(g);
    txt(g, 'SCREEN', tx, ty - 26, 22, { color: INK, align: 'center', wt: 900, ls: 2 }); txt(g, screen, tx, ty + 18, 56, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
}
function counter(g, x, y) { g.fillStyle = '#4A1C2C'; rr(g, x - 380, y - 40, 760, 600, 20); g.fill(); g.fillStyle = '#120A0C'; rr(g, x - 320, y - 60, 640, 40, 10); g.fill();   // printer slot
  txt(g, 'TICKET COUNTER', x, y + 520, 28, { color: CREAM, align: 'center', wt: 900, ls: 4 }); }
function meter(g, x, y, n, k) {   // round platform-clock meter "decoded n/5"
  g.save(); lift(g, 10, 0.4); g.fillStyle = CREAM; g.beginPath(); g.arc(x, y, 92, 0, TAU); g.fill(); flat(g); g.strokeStyle = IRON; g.lineWidth = 10; g.stroke();
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5; g.fillStyle = i < n ? LAV : '#CFC4B0'; g.beginPath(); g.arc(x + Math.cos(a) * 66, y + Math.sin(a) * 66, 11, 0, TAU); g.fill(); }
  const a = -Math.PI / 2 + lerp(Math.max(0, n - 1), n, eo(k)) * TAU / 5; g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 52, y + Math.sin(a) * 52); g.stroke();
  txt(g, n + '/5', x, y + 30, 28, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'DECODED', x, y + 125, 22, { color: CREAM, align: 'center', wt: 900, ls: 3 }); g.restore();
}
function bubble(g, x, y, s, a, w = 800) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -58, w, 116, 58); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 130, 50); g.lineTo(-w / 2 + 80, 130); g.lineTo(-w / 2 + 210, 54); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chipC(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 800); g.scale(s, s); g.translate(-CX, -800);
  lift(g, 20, 0.5); g.fillStyle = LAV; rr(g, 50, 440, 980, 700, 26); g.fill(); flat(g); g.fillStyle = '#120A0C'; rr(g, 66, 456, 948, 668, 20); g.fill();
  txt(g, 'SENIOR BONUS  ·  same letters, two meanings', CX, 510, 30, { color: LAV, align: 'center', wt: 900 });
  [['VBAK-AUART', 'AG', 'Angebot', 'quotation'], ['VBPA-PARVW', 'AG', 'Auftraggeber', 'sold-to party']].forEach(([f, c, de, en], i) => { const a = at(C.s7 + 0.5 + i * (C.partW - C.s7 - 0.5), 0.6)(t), y = 640 + i * 200;
    g.save(); g.globalAlpha = a; txt(g, f, 130, y - 30, 28, { color: CREAM, wt: 800, fam: 'JBMono' }); txt(g, c, 470, y, 90, { color: LED, wt: 900, fam: 'JBMono' }); txt(g, de, 640, y - 24, 38, { color: LAV, wt: 900 }); txt(g, en, 640, y + 24, 30, { color: CREAM, wt: 800 }); g.restore(); });
  const a3 = at(C.bapiW)(t); g.save(); g.globalAlpha = a3; txt(g, 'BAPI or SELECT on VBAK: use the German code', CX, 1010, 30, { color: GRN, align: 'center', wt: 900 });
  txt(g, "WHERE auart = 'TA'   (not 'OR')", CX, 1066, 30, { color: CREAM, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: DESK, y: -260, dolly: -0.1, rot: 0.012 }], [C.s2, { x: DESK, y: -260, dolly: -0.2 }, 'o'], [C.s3 - 0.2, { x: DESK, y: -260, dolly: -0.24 }, 'lin'],
    [C.s3 + 1.1, { x: BOARD, y: -420, dolly: -0.28, rot: -0.01 }, 'io'], [C.s4 - 0.2, { x: BOARD, y: -400, dolly: -0.2 }, 'lin'],
    [C.s4 + 0.6, { x: BOARD + 60, y: 120, dolly: -0.3, rot: 0.012 }, 'io'], [C.s5 - 0.2, { x: BOARD + 60, y: 140, dolly: -0.24 }, 'lin'],
    [C.s5 + 1.0, { x: DESK + 60, y: -60, dolly: -0.06, rot: 0 }, 'io'], [C.s6 - 0.2, { x: DESK + 60, y: -40, dolly: 0.02 }, 'lin'],
    [C.s6 + 0.6, { x: DESK + 60, y: -60, dolly: -0.1, rot: -0.008 }, 'io'], [C.s7 - 0.2, { x: DESK + 80, y: -60, dolly: -0.04, rot: 0.008 }, 'lin'],
    [C.s8 + 0.9, { x: QUIZ, y: -360, dolly: -0.06, rot: 0 }, 'io'], [C.end - 1.6, { x: QUIZ, y: -360, dolly: -0.1 }, 'lin'], [C.end, { x: QUIZ - 400, y: -340, dolly: -0.6 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = WINE; g.fillRect(0, 0, W, H); keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,190,120,0.12)' });
  layer(g, cam, 2.0, g2 => { g2.fillStyle = '#1C0912'; g2.fillRect(-5000, -3400, 12000, 4200); g2.fillStyle = 'rgba(255,176,46,0.10)'; for (let x = -5000; x < 7000; x += 700) { g2.beginPath(); g2.arc(x, -1300, 60, 0, TAU); g2.fill(); } }, { dof: 0.4 });   // far station lamps
  layer(g, cam, 1, g2 => { world(g2); departures(g2, t); memoList(g2, t); counter(g2, DESK, -40);
    // which ticket is on the counter now
    let cur = 0; if (t >= C.s6) { cur = 1; C.codeW.forEach((w, i) => { if (t >= w) cur = i + 1; }); cur = Math.min(4, Math.max(1, cur)); }
    const [code, parts, , , scr] = CODES[cur], t0 = cur === 0 ? C.s5 : C.codeW[cur - 1];
    if (t < C.s2) ticket(g2, DESK, -20, 'TA', [], 1, 0, 'OR', 1);
    if (t >= C.s5) ticket(g2, DESK, -20, code, parts, at(t0, 0.8)(t), at(t0 + (cur === 0 ? 1.0 : 0.6), cur === 0 ? 2.0 : 0.8)(t), scr, at(cur === 0 ? C.orW : t0 + 1.5, 0.5)(t));
    const n = t < C.orW ? 0 : 1 + C.codeW.filter(w => t > w + 1.2).length; meter(g2, DESK + 400, -560, Math.min(5, n), 1);
    // quiz window: Sofortauftrag
    g2.fillStyle = '#4A1C2C'; rr(g2, QUIZ - 400, -760, 800, 760, 24); g2.fill(); txt(g2, 'YOUR TURN', QUIZ, -700, 30, { color: LED, align: 'center', wt: 900, ls: 4 });
    g2.fillStyle = TICKET; rr(g2, QUIZ - 300, -620, 600, 300, 10); g2.fill(); txt(g2, 'SO', QUIZ, -520, 120, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    txt(g2, 'Sofortauftrag', QUIZ, -400, 40, { color: '#6A2AB8', align: 'center', wt: 900 }); txt(g2, 'sofort = immediately', QUIZ, -350, 28, { color: INK, align: 'center', wt: 800 });
    txt(g2, 'screen code: ??', QUIZ, -200, 44, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' });
    // fresher + station master
    if (t < C.s5 + 0.5) { actor(g2, BOARD - 760, FL - 160, 1.25, t, 'intern', SEED(), { pose: t < C.s4 ? 'shrug' : 'facepalm', mood: t < C.s4 ? 'think' : 'sweat', look: 1, talk: t > C.s3 && t < C.s3 + 2 });
      actor(g2, BOARD + 760, FL - 160, 1.2, t, 'driver', SEED() + 'master', { pose: t > C.s3 + 2 ? 'point' : 'stand', mood: 'smug', look: -1 }); }
    actor(g2, QUIZ + 560, FL - 160, 1.2, t, 'customer', SEED() + 'q', { pose: t > C.s8 ? 'point' : 'stand', mood: 'happy', look: -1 });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(43,43,51,0.85)'; for (let x = -3400; x < 5200; x += 1300) g2.fillRect(x, 700, 40, 900); }, { dof: 0.9 });   // foreground pillars, blurred
  // ───── screen layer ─────
  if (t < C.s2) { ledHead(g, ['Order type OR?', 'Database says TA.'], 320, 66, t, -1.2); }
  else if (t < C.s3) ledHead(g, ['One code at the end', 'means two things'], 320, 60, t, C.s2);
  else if (t < C.s4) { ledHead(g, ['Board: New Delhi', 'Ticket: NDLS'], 320, 66, t, C.s3); bubble(g, CX, 1230, 'Why TA and not OR?', seg(t, C.s3 + 0.1, C.s3 + 0.5), 620); }
  else if (t < C.s5) ledHead(g, ['Don\u2019t memorise.', 'Decode.'], 320, 76, t, C.s4);
  else if (t < C.s6) ledHead(g, ['TA = Termin', '+ Auftrag'], 320, 74, t, C.s5);
  else if (t < C.s7) { const cur = Math.max(1, Math.min(4, C.codeW.filter(w => t >= w).length)); const [c, , de, en, scr] = CODES[cur]; ledHead(g, [c + ' = ' + scr, en], 320, 70, t, C.codeW[cur - 1]); }
  else if (t < C.s8) bonusCard(g, t);
  else { ledHead(g, ['SO = Sofortauftrag.', 'Screen code?'], 320, 62, t, C.s8);
    chipC(g, 1340, 'Comment DECODE for the full cheat sheet', at(C.decW - 0.1)(t), LAV, INK, 30);
    followChip(g, 1460, 'Episode 5 · follow for episode 6', at(C.flW - 0.1)(t), { bg: LED, fg: INK, icon: INK, px: 30 }); }
  seriesTag(g, 'SAP NAME DECODER · EP 5', { bg: 'rgba(18,10,12,0.88)', fg: LED, dot: LAV, fam: 'JBMono' });
  bonusPill(g, t, C.s2, C.s7, 'SENIOR BONUS', { bg: LAV, fg: INK, lock: INK });
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => { C.screenW = Math.max(s.t0 + 2.2, K(s, 'screen', 0.7)); return [['pop', s.t0 + 0.2], ['tick', C.screenW]]; }),
  break: S(4, s => { C.punchW = Math.max(s.t0 + 0.6, K(s, 'forget', 0.45)); return [['error', C.punchW]]; }),
  ta: S(5, s => { C.orW = Math.max(s.t0 + 3.0, K(s, 'screen', 0.85)); return [['land', s.t0 + 0.2], ['tick', s.t0 + 1.2], ['tick', s.t0 + 2.0], ['snap', C.orW]]; }),
  list: S(6, s => { C.codeW = [K(s, 'angebot', 0.1), 0, 0, 0]; C.codeW[1] = Math.max(C.codeW[0] + 2.0, K(s, 'anfrage', 0.35, C.codeW[0])); C.codeW[2] = Math.max(C.codeW[1] + 2.0, K(s, 'gutschrift', 0.6, C.codeW[1])); C.codeW[3] = Math.max(C.codeW[2] + 2.0, K(s, 'lastschrift', 0.82, C.codeW[2]));
    C.codeW[0] = Math.max(s.t0 + 0.2, C.codeW[0] - 0.4); return C.codeW.map(w => ['tick', w]); }),
  bonus: S(7, s => { C.partW = Math.max(s.t0 + 1.4, K(s, 'sold', 0.35)); C.bapiW = Math.max(C.partW + 1.4, K(s, 'bapi', 0.75, C.partW)); return [['land', s.t0 + 0.1], ['tick', C.partW], ['tick', C.bapiW]]; }),
  recap: S(8, s => { C.decW = Math.max(s.t0 + 2.2, K(s, 'cheat', 0.6)); C.flW = Math.max(C.decW + 1.0, K(s, 'episode', 0.82, C.decW)); return [['pop', s.t0 + 0.2], ['pop', C.decW], ['pop', C.flW]]; }),
};
