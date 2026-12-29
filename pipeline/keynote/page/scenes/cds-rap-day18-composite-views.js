// CDS & RAP Mastery Day 18: composite views (cinematic engine, 30 Dec 2026)
// CREATIVE DIRECTION: "The street pole and the distribution board". Every report that joins VBAK + KNA1 itself is a house
// that pulls its own wire to the street pole (the Indian wire tangle). Basic views = meter boxes that read one table once;
// the composite view = the distribution board built only on meters; reports, Fiori and APIs are the rooms behind it.
// Places on one dusk street: POLE (tangle, 50 wires) -> METER (two meter boxes) -> BOARD (composite) -> ROOMS (lit windows).
// Motion: headline = NEON tubes flicker on line by line; wrong = the tangle is SNIPPED by pliers and the wires fall slack;
// entrance = meter boxes are SCREWED onto the wall (slide in, screw turns); emphasis = an electric SPARK zigzag around the
// key token; labels = white heat-shrink CABLE SLEEVES clip onto a wire; numbers = a rolling METER COUNTER.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const DUSK = '#1B1433', DUSK2 = '#2C1F4D', SKY = '#4A2E6B', SOD = '#FF8A3D', COP = '#C77B3B', WIRE = '#0D0B14', CREAM = '#FFF4E2', CON = '#8E8AA0', CON2 = '#6A6680', RED = '#FF4F5E', GRN = '#3EE08F', LIME = '#B7F34A', INK = '#16121F', NEON = '#FF8A3D';
const C = {}, TAU = Math.PI * 2;
const GR = 380, POLE = 0, METER = 1500, BOARD = 2750, ROOMS = 3950;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'pole';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const HOUSES = [-1500, -1180, -860, -560];

function street(g) {
  g.fillStyle = '#231A3C'; g.fillRect(-3000, GR, 9000, 1600);   // road
  g.fillStyle = '#34295A'; g.fillRect(-3000, GR, 9000, 26);
  for (let x = -3000; x < 6000; x += 260) { g.fillStyle = 'rgba(255,244,226,0.08)'; g.fillRect(x, GR + 200, 120, 10); }
  g.fillStyle = '#2A2147'; rr(g, METER - 520, -720, 1040, GR + 720, 8); g.fill();   // the meter wall
  g.fillStyle = '#2E2450'; rr(g, BOARD - 560, -760, 1120, GR + 760, 8); g.fill();   // the board room wall
}
function house(g, x, i, lit, t) {   // a report house: roof + lit window + name plate
  g.save(); lift(g, 10, 0.4); g.fillStyle = '#3A2D63'; g.fillRect(x - 130, -80, 260, GR + 80); flat(g);
  g.fillStyle = '#2A2049'; g.beginPath(); g.moveTo(x - 150, -80); g.lineTo(x, -190); g.lineTo(x + 150, -80); g.fill();
  const fl = lit ? 1 : 0.25 + 0.2 * Math.sin(t * 9 + i);
  g.fillStyle = `rgba(255,190,110,${fl})`; rr(g, x - 70, 0, 140, 110, 6); g.fill();
  txt(g, 'Z_REPORT_' + String(i * 13 + 7).padStart(2, '0'), x, 200, 22, { color: CREAM, align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function can(g, x, y, name, sub, glow) {   // transformer can on the pole = a table
  g.save(); lift(g, 10, 0.45); g.fillStyle = CON; rr(g, x - 80, y - 90, 160, 180, 22); g.fill(); flat(g);
  g.fillStyle = CON2; g.fillRect(x - 80, y - 20, 160, 10); if (glow) { g.shadowColor = SOD; g.shadowBlur = 30; }
  g.fillStyle = INK; rr(g, x - 66, y + 10, 132, 60, 8); g.fill(); flat(g);
  txt(g, name, x, y + 40, 34, { color: SOD, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, sub, x, y - 52, 20, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function wires(g, t, slack, cutA) {   // the tangle: every house pulls its own two wires to the pole
  g.save(); g.lineCap = 'round';
  HOUSES.forEach((hx, i) => { for (let k = 0; k < 7; k++) { const sag = 60 + k * 18 + slack * (260 + k * 30), ty = k % 2 ? -330 : -500, sx = POLE - 70 + (k % 3) * 10;
    g.strokeStyle = (i === 2 && k === 3 && slack === 0 && t > (C.missW ?? 99)) ? RED : WIRE; g.lineWidth = i === 2 && k === 3 ? 6 : 4; g.globalAlpha = 1 - cutA * 0.85;
    g.beginPath(); g.moveTo(hx + 40 - k * 12, -60); g.quadraticCurveTo((hx + sx) / 2, ty + sag + 120, sx, ty + (k % 3) * 14); g.stroke(); } });
  g.restore();
}
function spark(g, x, y, r, k, t) {   // emphasis: electric spark zigzag around a point
  if (k <= 0) return; g.save(); g.strokeStyle = `rgba(255,236,150,${clamp(k * 2) * (0.6 + 0.4 * Math.sin(t * 50))})`; g.lineWidth = 4; g.shadowColor = SOD; g.shadowBlur = 20;
  for (let j = 0; j < 6; j++) { const a0 = j * TAU / 6 + t * 3; g.beginPath(); for (let s = 0; s <= 5; s++) { const a = a0 + s * 0.18, rr2 = r + (s % 2 ? 18 : -6) * eo(k); g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * 0.6); } g.stroke(); }
  g.restore();
}
function meterBox(g, x, y, name, table, a, t) {   // screwed on: slides in from the right, a screw turns
  if (a <= 0) return; const k = eo(clamp(a * 1.5)); g.save(); g.translate(x + (1 - k) * 600, y); g.globalAlpha = clamp(a * 3);
  lift(g, 14, 0.45); g.fillStyle = '#D9D4C7'; rr(g, -200, -170, 400, 340, 18); g.fill(); flat(g);
  g.fillStyle = INK; rr(g, -160, -120, 320, 90, 10); g.fill();
  const n = Math.floor(lerp(1200, 1201, seg(t, 0, 99)) + t * 3) % 100000; txt(g, String(n).padStart(5, '0'), 0, -75, 44, { color: GRN, align: 'center', wt: 800, fam: 'JBMono' });
  txt(g, 'BASIC VIEW', 0, 0, 24, { color: '#6A5A3A', align: 'center', wt: 900, ls: 3 }); txt(g, name, 0, 48, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, 'reads ' + table + ' once', 0, 100, 26, { color: '#4A3F2E', align: 'center', wt: 800 });
  [[-170, -140], [170, -140], [-170, 140], [170, 140]].forEach(([sx, sy]) => { g.save(); g.translate(sx, sy); g.rotate(seg(a, 0.5, 1) * 6); g.fillStyle = '#8D8676'; g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-7, 0); g.lineTo(7, 0); g.stroke(); g.restore(); });
  g.restore();
}
function board(g, x, y, a, t) {   // the distribution board = composite view
  if (a <= 0) return; const k = eo(clamp(a * 1.4)); g.save(); g.translate(x, y); g.scale(1, k); g.globalAlpha = clamp(a * 3);
  lift(g, 16, 0.5); g.fillStyle = '#3B4A5C'; rr(g, -330, -300, 660, 560, 16); g.fill(); flat(g); g.fillStyle = '#26313F'; rr(g, -300, -270, 600, 500, 10); g.fill();
  txt(g, 'COMPOSITE VIEW', 0, -232, 26, { color: SOD, align: 'center', wt: 900, ls: 3 }); txt(g, 'ZI_SalesOrderOverview', 0, -186, 32, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' });
  ['orders only', 'customer name', 'net amount', 'currency'].forEach((s, i) => { const yy = -110 + i * 80, on = t > (C.ruleW ?? 99) || i > 0; g.fillStyle = '#11161E'; rr(g, -260, yy - 30, 520, 60, 8); g.fill();
    g.fillStyle = on ? GRN : '#555'; rr(g, -240, yy - 20, 60, 40, 6); g.fill(); g.fillStyle = CREAM; rr(g, on ? -208 : -238, yy - 16, 26, 32, 4); g.fill();
    txt(g, s, -160, yy, 28, { color: CREAM, wt: 800 }); }); g.restore();
}
function sleeve(g, x, y, plain, term, a) {   // white heat-shrink cable sleeve, clips on with a squeeze
  if (a <= 0) return; g.save(); const k = back(clamp(a * 1.6), 2); g.translate(x, y); g.scale(1, k); g.globalAlpha = clamp(a * 3);
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 90;
  g.strokeStyle = WIRE; g.lineWidth = 8; g.beginPath(); g.moveTo(-w / 2 - 120, 0); g.lineTo(w / 2 + 120, 0); g.stroke();
  lift(g, 8, 0.35); g.fillStyle = CREAM; rr(g, -w / 2, -62, w, 124, 30); g.fill(); flat(g);
  for (let i = -w / 2 + 16; i < w / 2; i += 30) { g.fillStyle = 'rgba(0,0,0,0.05)'; g.fillRect(i, -62, 3, 124); }
  txt(g, plain, 0, -16, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 30, 22, { color: '#8A3A10', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function neon(g, lines, y0, size, t, t0, hot = []) {   // headline: neon tubes flicker on line by line
  g.save(); const lh = size * 1.22;
  lines.forEach((l, i) => { const s = t - (t0 + i * 0.35); if (s < 0) return; const fl = s < 0.45 ? (Math.sin(s * 90) > 0.2 ? 1 : 0.15) : 1;
    const y = y0 + i * lh; g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width;
    g.fillStyle = 'rgba(16,10,28,0.78)'; rr(g, CX - w / 2 - 34, y - lh / 2, w + 68, lh - 4, 16); g.fill();
    let x = CX - w / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()), col = on ? NEON : CREAM;
      g.save(); g.globalAlpha = fl; g.shadowColor = on ? NEON : 'rgba(255,200,160,0.9)'; g.shadowBlur = on ? 28 : 14; txt(g, wd, x, y, size, { color: col, wt: 900 }); g.restore(); x += g.measureText(wd + ' ').width; }); });
  g.restore();
}
function bigLine(g, s, t) {   // FIRST SECOND: one big centred line, 0-2 s
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(16,10,28,0.82)'; rr(g, 50, 800, 980, 290, 26); g.fill();
  const w = s.split(' | '); w.forEach((l, i) => { g.save(); g.shadowColor = i ? NEON : 'rgba(255,200,160,0.8)'; g.shadowBlur = 22; txt(g, l, CX, 885 + i * 120, 100, { color: i ? NEON : CREAM, align: 'center', wt: 900 }); g.restore(); }); g.restore();
}
function counter(g, x, y, n, label, col, a) {   // rolling meter counter
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = 'rgba(16,10,28,0.9)'; rr(g, x - 210, y - 60, 420, 120, 14); g.fill(); g.strokeStyle = col; g.lineWidth = 4; g.stroke();
  const v = Math.round(n); txt(g, String(v), x - 90, y, 64, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, label, x + 40, y, 28, { color: CREAM, wt: 800 }); g.restore();
}
const KW = /^(define|view|entity|as|select|from|key|where|\{|\})$/;
function code(g, a, t) {   // the composite view, written on a blueprint wiring sheet
  if (a <= 0) return; const L = ['@VDM.viewType: #COMPOSITE', 'define view entity ZI_SalesOrderOverview', '  as select from ZI_SalesOrder', '{', '  key SalesOrder,', '      SoldToParty,', '      _Customer.CustomerName,', "      @Semantics.amount.currencyCode: 'Currency'", '      NetAmount,', '      Currency', '}', "where SDDocumentCategory = 'C'  // orders only"];
  g.save(); g.globalAlpha = clamp(a * 2); const y0 = 540, lh = 54; lift(g, 18, 0.5); g.fillStyle = '#123A5C'; rr(g, 40, y0, 1000, 120 + L.length * lh, 14); g.fill(); flat(g);
  g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 1; for (let x = 40; x < 1040; x += 40) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + 120 + L.length * lh); g.stroke(); }
  txt(g, 'WIRING SHEET  ·  CDS VIEW ON VIEWS', 70, y0 + 40, 24, { color: SOD, wt: 900, ls: 3 });
  L.forEach((l, i) => { const la = i < 3 ? 1 : at((C.s6 ?? 0) + 0.4 + i * 0.25, 0.4)(t); if (la <= 0) return; let x = 70; const y = y0 + 100 + i * lh;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = '700 26px JBMono'; const tw = g.measureText(tk).width;
      const col = tk.startsWith('@') ? '#FFC9A8' : tk.startsWith("'") || tk.startsWith('//') ? LIME : KW.test(tk) ? '#9FD0FF' : /^(ZI_SalesOrder\b|_Customer)/.test(tk) ? SOD : CREAM;
      g.save(); g.globalAlpha *= clamp(la * 2); txt(g, tk, x, y, 26, { color: col, fam: 'JBMono', wt: 700 }); g.restore();
      if ((i === 2 && tk === 'ZI_SalesOrder') || (i === 6 && tk.startsWith('_Customer'))) spark(g, x + tw / 2, y, tw / 2 + 16, at(i === 2 ? C.fromW : C.pathW, 0.6)(t) * (1 - at((i === 2 ? C.fromW : C.pathW) + 1.6)(t)), t);
      x += tw; }); });
  g.restore();
}
function pliers(g, x, y, k) { if (k <= 0 || k >= 1) return; const o = Math.sin(k * Math.PI * 3) * 0.3; g.save(); g.translate(x, y); g.rotate(-0.5); lift(g, 10, 0.4);
  g.fillStyle = '#C7302F'; rr(g, -14, 20, 26, 150, 10); g.fill(); g.save(); g.rotate(o); rr(g, 8, 20, 26, 150, 10); g.fill(); g.restore(); flat(g);
  g.fillStyle = '#9AA0AA'; g.beginPath(); g.moveTo(-14, 24); g.lineTo(-6, -50); g.lineTo(10, -50); g.lineTo(30, 24); g.fill(); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 880); g.scale(s, s); g.translate(-CX, -880);
  lift(g, 20, 0.5); g.fillStyle = SOD; rr(g, 50, 540, 980, 700, 22); g.fill(); flat(g); g.fillStyle = '#1F1736'; rr(g, 64, 554, 952, 672, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 610, 32, { color: SOD, align: 'center', wt: 900, ls: 4 }); txt(g, 'A to-many path multiplies rows', CX, 682, 44, { color: CREAM, align: 'center', wt: 900 });
  const a1 = at(C.manyW, 0.5)(t), a2 = at(C.keepW, 0.5)(t);
  if (a1 > 0) { g.save(); g.globalAlpha = clamp(a1 * 2); txt(g, '_Item.Material  [0..*]', CX, 770, 34, { color: RED, align: 'center', wt: 800, fam: 'JBMono' });
    ['4711 | TATA STEEL | 12,000', '4711 | TATA STEEL | 12,000', '4711 | TATA STEEL | 12,000'].forEach((r, i) => { g.fillStyle = 'rgba(255,79,94,0.15)'; rr(g, 150, 815 + i * 62, 780, 52, 8); g.fill(); txt(g, r + (i ? '  copy!' : ''), 180, 841 + i * 62, 28, { color: CREAM, wt: 700, fam: 'JBMono' }); }); g.restore(); }
  if (a2 > 0) { g.save(); g.globalAlpha = clamp(a2 * 2); g.fillStyle = 'rgba(62,224,143,0.16)'; rr(g, 120, 1030, 840, 150, 14); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    txt(g, 'keep it an association:', CX, 1075, 30, { color: GRN, align: 'center', wt: 900 }); txt(g, '_Item  (read only when asked)', CX, 1130, 30, { color: CREAM, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: POLE - 420, y: -60, dolly: -0.42, rot: 0.012 }], [C.s2, { x: POLE - 330, y: -70, dolly: -0.3, rot: 0.004 }, 'o'], [C.s3 - 0.2, { x: POLE - 300, y: -70, dolly: -0.27 }, 'lin'],
    [C.s3 + 1.0, { x: POLE + 150, y: -40, dolly: -0.12, rot: -0.008 }, 'io'], [C.s4 - 0.2, { x: POLE + 120, y: -40, dolly: -0.1 }, 'lin'],
    [C.s4 + 1.0, { x: POLE - 650, y: -80, dolly: -0.5, rot: 0.006 }, 'io'], [C.s5 - 0.2, { x: POLE - 600, y: -80, dolly: -0.46 }, 'lin'],
    [C.s5 + 0.9, { x: POLE - 150, y: -80, dolly: -0.36, rot: 0.004 }, 'o'], [(C.basicW ?? C.s5 + 1.2) + 0.5, { x: METER, y: -60, dolly: -0.2, rot: 0 }, 'i'], [C.compW ?? (C.s5 + 3), { x: METER + 80, y: -60, dolly: -0.16 }, 'lin'], [(C.compW ?? (C.s5 + 3)) + 1.2, { x: BOARD, y: -40, dolly: -0.14, rot: -0.006 }, 'io'],
    [C.s6 - 0.2, { x: BOARD + 40, y: -40, dolly: -0.1 }, 'lin'], [C.s7 - 0.3, { x: BOARD + 120, y: -40, dolly: -0.06 }, 'lin'],
    [C.s8 + 0.3, { x: ROOMS - 400, y: -60, dolly: -0.4 }, 'io'], [C.end, { x: 1800, y: -80, dolly: -1.1, rot: 0 }, 'io']];
  const cam = camAt(keys, t);
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, DUSK); sky.addColorStop(0.55, SKY); sky.addColorStop(1, DUSK2); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 900, y: 300, r: 1300, warm: 'rgba(255,138,61,0.14)' });
  layer(g, cam, 2.2, g2 => { for (let x = -4000; x < 9000; x += 300) { const h = 500 + ((x * 7919) % 700 + 700) % 700; g2.fillStyle = '#1E1638'; g2.fillRect(x, GR - h, 240, h + 400);
    for (let wy = GR - h + 60; wy < GR; wy += 110) for (let wx = x + 30; wx < x + 220; wx += 70) { g2.fillStyle = ((wx * 31 + wy * 17) % 5 === 0) ? 'rgba(255,190,110,0.5)' : 'rgba(255,190,110,0.08)'; g2.fillRect(wx, wy, 34, 44); } } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { street(g2);
    HOUSES.forEach((hx, i) => house(g2, hx, i, t > (C.s5 ?? 99) + 1 || i !== 2, t));
    g2.fillStyle = CON2; g2.fillRect(POLE - 22, -640, 44, GR + 640); g2.fillStyle = CON; g2.fillRect(POLE - 200, -600, 400, 24);
    can(g2, POLE - 110, -470, 'VBAK', 'TABLE', t < C.s3); can(g2, POLE + 110, -470, 'KNA1', 'TABLE', t < C.s3);
    const cut = at(C.snipW, 0.8)(t); wires(g2, t, cut, at(C.snipW + 0.6, 0.6)(t)); pliers(g2, POLE - 200, -360, seg(t, C.snipW - 0.3, C.snipW + 0.8));
    if (t < (C.snipW ?? 99)) spark(g2, POLE - 380, -300, 50, at(C.missW, 0.4)(t), t);
    // METER: one cable from each can, basic views screwed on
    g2.strokeStyle = WIRE; g2.lineWidth = 8; const mA = at(C.basicW, 0.9)(t);
    if (mA > 0) { g2.globalAlpha = clamp(mA * 3); [[POLE - 110, METER - 230], [POLE + 110, METER + 230]].forEach(([a, b]) => { g2.beginPath(); g2.moveTo(a, -430); g2.quadraticCurveTo((a + b) / 2, -150, b, -330); g2.stroke(); }); g2.globalAlpha = 1; }
    meterBox(g2, METER - 230, -150, 'ZI_SalesOrder', 'VBAK', mA, t); meterBox(g2, METER + 230, -150, 'ZI_Customer', 'KNA1', at(C.basicW + 0.4, 0.9)(t), t);
    const bA = at(C.compW, 0.9)(t); if (bA > 0) { g2.strokeStyle = SOD; g2.lineWidth = 10; g2.globalAlpha = clamp(bA * 3); [METER - 230, METER + 230].forEach(a => { g2.beginPath(); g2.moveTo(a, 20); g2.quadraticCurveTo((a + BOARD) / 2, 260, BOARD - 330, -60); g2.stroke(); }); g2.globalAlpha = 1; }
    board(g2, BOARD, -150, bA, t);
    // ROOMS: everyone reads the board
    g2.fillStyle = '#33285A'; g2.fillRect(ROOMS - 520, -700, 1040, GR + 700);
    [['Z reports x 50', -300], ['Fiori app', 0], ['API', 300]].forEach(([s, dy], i) => { const on = t > (C.s6 ?? 99) + 0.5 + i * 0.3; g2.fillStyle = on ? 'rgba(255,190,110,0.95)' : 'rgba(255,190,110,0.12)'; rr(g2, ROOMS - 380, -480 + i * 260, 760, 190, 12); g2.fill(); txt(g2, s, ROOMS, -385 + i * 260, 46, { color: on ? INK : CREAM, align: 'center', wt: 900 }); });
    if (t < C.s5 + 0.4) { actor(g2, POLE + 330, GR - 160, 1.25, t, 'intern', SEED(), { pose: t < C.s4 ? 'shrug' : 'facepalm', mood: t < C.s4 ? 'think' : 'sweat', look: -1, talk: t > C.s3 && t < C.s3 + 2.6 });
      actor(g2, POLE + 620, GR - 160, 1.2, t, 'warehouse', SEED() + 'line', { pose: t > C.s3 + 2.8 ? 'point' : 'cross', mood: 'smug', look: -1, alpha: seg(t, C.s3 + 0.3, C.s3 + 0.9) }); }
  });
  layer(g, cam, 0.6, g2 => { g2.strokeStyle = 'rgba(13,11,20,0.85)'; g2.lineWidth = 14; for (let x = -3000; x < 7000; x += 1500) { g2.beginPath(); g2.moveTo(x, -900); g2.quadraticCurveTo(x + 750, -700, x + 1500, -900); g2.stroke(); } }, { dof: 0.9 });   // near overhead cables, blurred
  // ───── screen layer ─────
  bigLine(g, 'Stop joining VBAK | 50 times.', t);
  if (t < 2.0) {}
  else if (t < C.s3) neon(g, ['Bonus at the end:', 'the path that', 'multiplies rows'], 350, 62, t, Math.max(2.0, C.s2), ['multiplies']);
  else if (t < C.s4) { neon(g, ['Why fix it', '50 times?'], 350, 76, t, C.s3, ['50']); sleeve(g, CX, 1230, 'Every house, its own wire', 'every report joins the tables itself', at(C.poleW)(t)); }
  else if (t < C.s5) { neon(g, ['Every report', 'wires the tables'], 350, 70, t, C.s4, ['tables']); counter(g, CX, 1230, lerp(0, 49, seg(t, C.fixW, C.fixW + 1.4)), 'of 50 fixed', t > C.missW ? RED : CREAM, at(C.fixW)(t)); }
  else if (t < C.s6) { neon(g, ['Views built', 'on views'], 350, 76, t, C.s5, ['views']);
    sleeve(g, CX, 1170, 'Reads one table, once', 'basic view  ·  ZI_SalesOrder', at(C.basicW + 0.2)(t) * (1 - at(C.compW - 0.3, 0.3)(t)));
    sleeve(g, CX, 1170, 'A view made of views', 'composite view  ·  never a table', at(C.compW + 0.3)(t)); }
  else if (t < C.s7) { code(g, at(C.s6 - 0.2)(t), t); counter(g, CX, 1265, t > C.oneW ? 1 : 50, t > C.oneW ? 'place to fix' : 'places to fix', t > C.oneW ? GRN : RED, at(C.oneW - 1.5)(t)); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.7 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = DUSK; g.fillRect(0, 560, W, 760); g.restore(); neon(g, ['Fix once,', 'not fifty times'], 350, 74, t, C.s8, ['once']);
    sleeve(g, CX, 980, 'Comment CDS', 'free CDS preview in your DMs', at(C.cmW - 0.1)(t));
    followChip(g, 1220, 'Day 18 of CDS & RAP Mastery · Day 19 tomorrow 10 AM', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: SOD, px: 27 }); }
  seriesTag(g, 'CDS & RAP MASTERY · DAY 18', { bg: 'rgba(16,10,28,0.85)', fg: CREAM, dot: SOD, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: SOD, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.poleW = Math.max(s.t0 + 2.0, K(s, 'pole', 0.6)); return [['pop', s.t0 + 0.2], ['tick', C.poleW]]; }),
  break: S(4, s => { C.fixW = Math.max(s.t0 + 1.5, K(s, 'fix', 0.6)); C.missW = Math.max(C.fixW + 1.2, K(s, 'still', 0.85, C.fixW)); return [['tick', C.fixW], ['error', C.missW]]; }),
  term: S(5, s => { C.snipW = s.t0 + 0.4; C.basicW = Math.max(s.t0 + 1.2, K(s, 'basic', 0.3)); C.compW = Math.max(C.basicW + 1.8, K(s, 'composite', 0.6, C.basicW)); return [['snap', C.snipW], ['land', C.basicW], ['land', C.compW]]; }),
  fix: S(6, s => { C.fromW = Math.max(s.t0 + 0.8, K(s, 'basic', 0.25)); C.pathW = Math.max(C.fromW + 1.0, K(s, 'customer', 0.4, C.fromW)); C.ruleW = Math.max(C.pathW + 1.0, K(s, 'change', 0.75, C.pathW)); C.oneW = C.ruleW + 0.3; return [['tick', C.fromW], ['tick', C.pathW], ['snap', C.oneW]]; }),
  bonus: S(7, s => { C.manyW = Math.max(s.t0 + 0.8, K(s, 'many', 0.3)); C.keepW = Math.max(C.manyW + 1.5, K(s, 'keep', 0.8, C.manyW)); return [['land', s.t0 + 0.1], ['error', C.manyW], ['tick', C.keepW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'day', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
