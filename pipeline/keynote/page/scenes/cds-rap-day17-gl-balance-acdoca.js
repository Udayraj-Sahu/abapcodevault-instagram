// CDS & RAP Mastery Day 17: G/L balance from ACDOCA (cinematic engine, 29 Dec 2026)
// CREATIVE DIRECTION: "The munim's two khata books". An old trading house writes every sale in two books: one for the
// main rule book, one for another. ACDOCA is the one universal journal; each ledger (0L, 2L) repeats the posting, so a
// SUM without a ledger filter adds both books = double. Places on one long desk: TAPE (adding machine) -> GADDI (fresher +
// munim) -> SHELF (the two books 0L / 2L) -> SLATE (the CDS view with where rldnr = '0L').
// Motion: headline = a fountain-pen NIB writes each line left to right; wrong = the doubled total is RUBBED OUT by an
// eraser with crumbs; entrance = ledger books DROP flat and flip open; emphasis = a red-pencil CIRCLE is drawn;
// labels = brown PAPER TAGS on a string; numbers = an ADDING-MACHINE tape prints digit by digit.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const NIGHT = '#0E1530', IND = '#24356E', IND2 = '#1A2756', CREAM = '#F4ECD8', PAPER = '#EADFC6', BRICK = '#C2452D', BRASS = '#D9A441', INK = '#1B1A22', LIME = '#B7F34A', RED = '#FF5A4F', GRN = '#43D18A', WOOD = '#6B4226', WOOD2 = '#4A2D19';
const C = {}, TAU = Math.PI * 2;
const FL = 430, TAPE = 0, GADDI = -1250, SHELF = 1650, SLATE = 3250;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'khata';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g) {
  g.fillStyle = IND2; g.fillRect(-3200, -2600, 9800, FL + 2600);
  for (let x = -3200; x < 6600; x += 120) { g.fillStyle = 'rgba(244,236,216,0.035)'; g.fillRect(x, -2600, 3, FL + 2600); }   // indigo-dyed cloth weave
  for (let y = -2400; y < FL; y += 120) { g.fillStyle = 'rgba(244,236,216,0.025)'; g.fillRect(-3200, y, 9800, 3); }
  g.fillStyle = WOOD; g.fillRect(-3200, FL, 9800, 46); g.fillStyle = WOOD2; g.fillRect(-3200, FL + 46, 9800, 1500);   // the long desk
  for (let x = -3200; x < 6600; x += 400) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x, FL + 46, 4, 1500); }
}
function tag(g, x, y, plain, term, a, sw = 0) {   // brown paper tag on a string, punched hole
  if (a <= 0) return; g.save(); const k = eo(clamp(a)); g.translate(x, y - (1 - k) * 120); g.rotate(Math.sin(sw + a * 6) * 0.03 * (1 - k) + 0.02); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 130;
  g.strokeStyle = '#E8D6A8'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 + 34, 0); g.lineTo(-w / 2 + 10, -90); g.stroke();
  lift(g, 8, 0.4); g.fillStyle = '#B98B56'; g.beginPath(); g.moveTo(-w / 2, -24); g.lineTo(-w / 2 + 26, -52); g.lineTo(w / 2, -52); g.lineTo(w / 2, 52); g.lineTo(-w / 2 + 26, 52); g.lineTo(-w / 2, 24); g.closePath(); g.fill(); flat(g);
  g.fillStyle = IND2; g.beginPath(); g.arc(-w / 2 + 34, 0, 9, 0, TAU); g.fill();
  txt(g, plain, 30, -13, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 30, 26, 22, { color: '#5A1A0E', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function tape(g, x, y, lines, t) {   // adding machine + paper tape; lines: [text, colour, tPrint]
  g.save(); lift(g, 18, 0.5); g.fillStyle = '#2E3440'; rr(g, x - 260, y, 520, 300, 30); g.fill(); flat(g);
  g.fillStyle = '#434C5E'; rr(g, x - 230, y + 30, 460, 70, 12); g.fill();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { g.fillStyle = c === 5 ? BRICK : '#D8DEE9'; rr(g, x - 210 + c * 72, y + 125 + r * 52, 56, 40, 8); g.fill(); }
  const shown = lines.filter(l => t > l[2]); const n = shown.length, ph = 100 + n * 74;
  g.fillStyle = CREAM; g.fillRect(x - 170, y - ph, 340, ph + 10);
  for (let yy = y - ph; yy < y; yy += 18) { g.fillStyle = 'rgba(0,0,0,0.04)'; g.fillRect(x - 170, yy, 340, 1); }
  shown.forEach(([s, col, tp], i) => { const k = seg(t, tp, tp + 0.5), m = Math.ceil(s.length * k); txt(g, s.slice(0, m), x + 150, y - 50 - (n - 1 - i) * 74, 40, { color: col, align: 'right', wt: 800, fam: 'JBMono' }); });
  g.restore(); return y - ph;
}
function book(g, x, y, title, sub, rows, a, hot = 0) {   // ledger book drops flat, then flips open
  if (a <= 0) return; const k = eo(clamp(a * 1.6)), op = eo(seg(a, 0.55, 1));
  g.save(); g.translate(x, y - (1 - k) * 380); g.globalAlpha = clamp(a * 3);
  lift(g, 14 * (1 - op * 0.4), 0.5); g.fillStyle = IND; rr(g, -280, -200, 560, 400, 14); g.fill(); flat(g);
  g.save(); g.scale(lerp(1, 0.02, op < 0.5 ? op * 2 : 2 - op * 2), 1); g.fillStyle = op < 0.5 ? IND : PAPER; rr(g, -270, -190, 540, 380, 10); g.fill(); g.restore();
  if (op > 0.5) { g.fillStyle = PAPER; rr(g, -270, -190, 540, 380, 10); g.fill(); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(-2, -190, 4, 380);
    g.strokeStyle = 'rgba(194,69,45,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-250, -100); g.lineTo(250, -100); g.stroke();
    rows.forEach(([l, v], i) => { txt(g, l, -240, -50 + i * 64, 28, { color: INK, wt: 800 }); txt(g, v, 245, -50 + i * 64, 28, { color: INK, align: 'right', wt: 800, fam: 'JBMono' }); }); }
  g.fillStyle = hot ? LIME : BRASS; rr(g, -170, -270, 340, 74, 12); g.fill(); txt(g, title, 0, -244, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, sub, 0, -212, 20, { color: INK, align: 'center', wt: 800 }); g.restore();
}
const KW = /^(define|view|entity|as|select|from|key|where|group|by|sum\(|\{|\})$/;
function code(g, x, y, title, lines, o = {}) {   // code chalked on a slate
  const w = o.w || 1000, px = o.px || 26, lh = o.lh || 52, h = 100 + lines.length * lh; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  lift(g, 16, 0.45); g.fillStyle = WOOD; rr(g, -w / 2 - 16, -h / 2 - 16, w + 32, h + 32, 12); g.fill(); flat(g); g.fillStyle = '#20262A'; rr(g, -w / 2, -h / 2, w, h, 6); g.fill();
  txt(g, title, -w / 2 + 26, -h / 2 + 36, 24, { color: BRASS, wt: 900, ls: 3 });
  lines.forEach((l, i) => { const yy = -h / 2 + 92 + i * lh; let xx = -w / 2 + 26; const la = o.lineA ? o.lineA(i) : 1; if (la <= 0) return; g.save(); g.globalAlpha *= clamp(la * 2);
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width;
      const col = tk.startsWith('@') ? '#FFB1A1' : tk.startsWith("'") ? LIME : KW.test(tk) ? '#9DB8FF' : /^(acdoca|hsl|rldnr)/.test(tk) ? BRASS : CREAM;
      txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); const hk = o.hot ? o.hot(i, tk) : 0;
      if (hk > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.ellipse(xx + tw / 2, yy, tw / 2 + 20, 30, -0.05, -1.2, -1.2 + TAU * 1.08 * eo(clamp(hk))); g.stroke(); g.restore(); }   // red-pencil circle
      xx += tw; }); g.restore(); });
  g.restore();
}
function nib(g, lines, y0, size, t, t0, hot = []) {   // headline written by a fountain-pen nib, line by line
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 50, x0 = CX - bw / 2;
  lift(g, 10, 0.35); g.fillStyle = CREAM; rr(g, x0, y0, bw, bh, 8); g.fill(); flat(g); g.fillStyle = BRICK; g.fillRect(x0 + 34, y0, 4, bh);
  lines.forEach((l, i) => { const w = g.measureText(l).width, lx = CX - w / 2, base = y0 + 25 + lh * (i + 0.5) + 4, k = eio(seg(t, t0 + i * 0.5, t0 + i * 0.5 + 0.55));
    if (k <= 0) return; g.save(); g.beginPath(); g.rect(lx - 10, base - lh / 2, (w + 20) * k, lh); g.clip(); let x = lx;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w/]/g, '').toLowerCase()); txt(g, wd, x, base, size, { color: on ? BRICK : INK, wt: 900 }); x += g.measureText(wd + ' ').width; }); g.restore();
    if (k < 1) { const nx = lx + w * k; g.save(); g.translate(nx, base + 10); g.rotate(-0.6); g.fillStyle = '#2B2B33'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-14, -60); g.lineTo(14, -60); g.closePath(); g.fill(); g.fillStyle = BRASS; g.fillRect(-14, -120, 28, 60); g.restore(); } });
  g.restore();
}
function bubble(g, x, y, s, a, w = 860) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -58, w, 116, 22); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 52); g.lineTo(-w / 2 + 80, 128); g.lineTo(-w / 2 + 190, 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, L, R) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[L, RED, -1], [R, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(14,21,48,0.95)'; rr(g, x - 238, y - 80, 476, 160, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 30 + i * 52, i ? 28 : 34, { color: i ? CREAM : col, align: 'center', wt: 900 })); }); g.restore(); }
function eraser(g, x, y, w, k) {   // rub out: a block eraser moves back and forth, crumbs fall, the text fades under it
  if (k <= 0 || k >= 1) return; const ex = x - w / 2 + w * (0.5 + 0.5 * Math.sin(k * 18)), ey = y + Math.sin(k * 36) * 6;
  g.save(); g.fillStyle = 'rgba(244,236,216,' + (0.85 * eo(k)) + ')'; g.fillRect(x - w / 2 - 20, y - 40, w + 40, 80);
  for (let i = 0; i < 14; i++) { const cx = x - w / 2 + ((i * 97) % w), cy = y + 40 + ((k * 300 + i * 37) % 120); g.fillStyle = '#E79A8B'; g.beginPath(); g.arc(cx, cy, 5, 0, TAU); g.fill(); }
  g.translate(ex, ey); g.rotate(-0.3); lift(g, 8, 0.4); g.fillStyle = '#F28C8C'; rr(g, -70, -36, 140, 72, 10); g.fill(); flat(g); g.fillStyle = '#3B6FB6'; rr(g, -70, -36, 60, 72, 10); g.fill(); g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4);
  g.translate(CX, 800); g.scale(s, s); g.translate(-CX, -800);
  lift(g, 20, 0.5); g.fillStyle = BRASS; rr(g, 50, 470, 980, 680, 20); g.fill(); flat(g); g.fillStyle = CREAM; rr(g, 66, 486, 948, 648, 14); g.fill();
  txt(g, 'SENIOR BONUS', CX, 545, 34, { color: BRICK, align: 'center', wt: 900, ls: 4 });
  txt(g, 'Never sum TSL', CX, 625, 58, { color: INK, align: 'center', wt: 900 });
  const r = at(C.mixW, 0.6)(t);
  [['TSL', 'each document\u2019s own currency', 'Rs 500 + $ 500 = 1000 ?', RED, 740], ['HSL', 'company code currency, always', 'Rs 500 + the $ 500 in Rs', GRN, 920]].forEach(([f, d, ex, col, yy], i) => {
    const a = i ? at(C.hslW, 0.5)(t) : r; if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2);
    g.fillStyle = col; rr(g, 110, yy - 60, 170, 120, 14); g.fill(); txt(g, f, 195, yy, 44, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    txt(g, d, 310, yy - 26, 32, { color: INK, wt: 900 }); txt(g, ex, 310, yy + 26, 30, { color: col === RED ? '#B32418' : '#167A47', wt: 800, fam: 'JBMono' }); g.restore(); });
  txt(g, 'sum( hsl ) = one currency per company code', CX, 1070, 28, { color: '#5A1A0E', align: 'center', wt: 800, fam: 'JBMono' });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: TAPE, y: 10, dolly: 0.02, rot: -0.008 }], [C.s2, { x: TAPE, y: 20, dolly: 0.1 }, 'o'], [C.s3 - 0.2, { x: TAPE - 30, y: 20, dolly: 0.12 }, 'lin'],
    [C.s3 + 1.0, { x: GADDI, y: 60, dolly: -0.3, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: GADDI + 40, y: 60, dolly: -0.26 }, 'lin'],
    [C.s4 + 0.9, { x: TAPE, y: 0, dolly: -0.16, rot: 0 }, 'io'], [C.s5 - 0.2, { x: TAPE + 30, y: -10, dolly: -0.1 }, 'lin'],
    [C.s5 + 1.2, { x: SHELF, y: 60, dolly: -0.24, rot: -0.012 }, 'io'], [C.s6 - 0.2, { x: SHELF + 40, y: 60, dolly: -0.18 }, 'lin'],
    [C.s6 + 1.1, { x: SLATE, y: -60, dolly: -0.06, rot: 0.006 }, 'i'], [C.s7 - 0.2, { x: SLATE, y: -60, dolly: -0.02 }, 'lin'],
    [C.s8 + 0.2, { x: SLATE - 200, y: 0, dolly: -0.3 }, 'io'], [C.end, { x: 1200, y: -100, dolly: -0.95, rot: 0 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = NIGHT; g.fillRect(0, 0, W, H); keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,214,150,0.12)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#0B1128'; g2.fillRect(-5000, -3400, 12600, 4200); g2.fillStyle = 'rgba(217,164,65,0.07)'; for (let x = -5000; x < 7600; x += 600) { g2.beginPath(); g2.arc(x, -1500, 120, Math.PI, 0); g2.fill(); g2.fillRect(x - 120, -1500, 240, 500); } }, { dof: 0.4 });   // far arched windows
  layer(g, cam, 1, g2 => { world(g2);
    // TAPE: the adding machine prints the doubled total
    const L = [['10,00,000 +', INK, C.p1W ?? 99], ['10,00,000 +', INK, C.p2W ?? 99], ['20,00,000', RED, C.p3W ?? 99], ['10,00,000', '#167A47', C.okW ?? 99]];
    const top = tape(g2, TAPE, FL - 300, t < (C.okW ?? 99) ? L.slice(0, 3) : L, t);
    if (t < C.s4) { txt(g2, 'BALANCE', TAPE, top - 50, 30, { color: BRASS, align: 'center', wt: 900, ls: 4 }); txt(g2, '20,00,000 ?', TAPE, top + 50, 50, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); }
    // GADDI: fresher + munim
    g2.fillStyle = '#7A2E22'; rr(g2, GADDI - 700, FL - 40, 1200, 70, 30); g2.fill();   // floor cushion
    if (t < C.s5 + 0.5) { actor(g2, GADDI - 420, FL - 150, 1.25, t, 'intern', SEED(), { pose: t < C.s4 ? 'shrug' : 'facepalm', mood: t < C.s4 ? 'think' : 'sweat', look: 1, talk: t > C.s3 && t < C.s3 + 2.2 });
      actor(g2, GADDI + 120, FL - 150, 1.2, t, 'accountant', SEED() + 'munim', { pose: t > C.s3 + 2.4 ? 'point' : 'stand', mood: 'smug', look: -1, alpha: seg(t, C.s3 + 0.2, C.s3 + 0.8) }); }
    // SHELF: the same posting in two books
    g2.fillStyle = WOOD; g2.fillRect(SHELF - 700, FL - 24, 1400, 24);
    const row = [['Bank', '10,00,000'], ['Sales', '-10,00,000']];
    book(g2, SHELF - 300, FL - 480, '0L', 'leading ledger', row, at(C.b1W, 0.9)(t), t > C.zeroW);
    book(g2, SHELF + 300, FL - 480, '2L', 'parallel ledger', row, at(C.b2W, 0.9)(t));
    // SLATE: the CDS view
    code(g2, SLATE, -170, 'ZI_GLBalance  ·  CDS VIEW ON ACDOCA', ['define view entity ZI_GLBalance', '  as select from acdoca {', '  key rbukrs as CompanyCode,', '  key gjahr  as FiscalYear,', '  key racct  as GLAccount,', "  @Semantics.amount.currencyCode: 'Currency'", '  sum( hsl ) as Balance,', '  rhcur as Currency', "} where rldnr = '0L'", '  group by rbukrs, gjahr, racct, rhcur'],
      { a: at(C.s6 - 0.3)(t), w: 1010, px: 26, lh: 56, lineA: i => (i < 8 ? 1 : at(C.whW + (i - 8) * 0.5)(t)), hot: (i, tk) => (i === 8 && tk === "'0L'" ? at(C.whW + 0.3, 0.7)(t) : 0) || (i === 6 && tk === 'hsl' ? at(C.sumW, 0.7)(t) : 0) });
  });
  layer(g, cam, 0.62, g2 => { g2.fillStyle = 'rgba(74,45,25,0.9)'; for (let x = -3200; x < 6600; x += 700) { rr(g2, x, 1060, 160, 600, 20); g2.fill(); } g2.fillStyle = 'rgba(217,164,65,0.35)'; for (let x = -3000; x < 6600; x += 1400) { g2.beginPath(); g2.arc(x, 1020, 70, 0, TAU); g2.fill(); } }, { dof: 0.8 });   // brass lamp + desk legs, blurred
  // ───── screen layer ─────
  if (t < C.s2) nib(g, ['This SUM doubles', 'your G/L balance'], 320, 72, t, -1.0, ['doubles']);
  else if (t < C.s3) nib(g, ['Bonus at the end:', 'the column that', 'mixes Rs and $'], 320, 64, t, C.s2, ['mixes']);
  else if (t < C.s4) { nib(g, ['Exactly double?'], 320, 78, t, C.s3, ['double']); bubble(g, CX + 40, 1230, 'Why is my balance exactly double?', seg(t, C.s3 + 0.1, C.s3 + 0.5)); }
  else if (t < C.s5) { nib(g, ['One table for', 'every posting'], 320, 74, t, C.s4, ['every']); tag(g, CX, 1290, 'Universal journal', 'ACDOCA · sum( hsl ) per account', at(C.ujW - 0.1)(t)); }
  else if (t < C.s6) { nib(g, ['Same posting,', 'one row per ledger'], 320, 72, t, C.s5, ['ledger']); tag(g, CX, 1180, 'Which book?', 'RLDNR = ledger', at(C.termW - 0.1)(t));
    vs(g, 1390, at(C.vsW, 0.6)(t), ['no filter', '20 lakh: both books'], ["rldnr = '0L'", '10 lakh: correct']); }
  else if (t < C.s7) { nib(g, ['Filter the', 'leading ledger'], 290, 70, t, C.s6, ['leading']);
    if (t > C.okW - 1.2) { const k = seg(t, C.okW - 1.2, C.okW); g.save(); g.globalAlpha = 1 - seg(t, C.okW + 0.2, C.okW + 0.6); g.fillStyle = CREAM; rr(g, 290, 1300, 500, 96, 10); g.fill(); txt(g, '20,00,000', CX, 1348, 56, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); eraser(g, CX, 1348, 420, k); g.restore(); }
    if (t > C.okW) { const a = at(C.okW, 0.5)(t); g.save(); g.globalAlpha = a; g.fillStyle = CREAM; rr(g, 290, 1300, 500, 96, 10); g.fill(); txt(g, '10,00,000 \u2713', CX, 1348, 56, { color: '#167A47', align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); } }
  else if (t < C.s8) bonusCard(g, t);
  else { nib(g, ['One journal,', "many ledgers: '0L'"], 320, 70, t, C.s8, ['0l']);
    tag(g, CX, 1050, 'Which field holds the ledger?', 'comment it', at(C.cmW - 0.1)(t));
    followChip(g, 1240, 'Day 17 of CDS & RAP Mastery · Day 18 tomorrow 10 AM', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: BRICK, px: 27 }); }
  seriesTag(g, 'CDS & RAP MASTERY · DAY ' + (globalThis.FILMDAY || 17), { bg: 'rgba(14,21,48,0.85)', fg: CREAM, dot: LIME });
  bonusPill(g, t, C.s2, C.s7, 'SENIOR BONUS', { bg: BRASS, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => [['pop', s.t0 + 0.2], ['tick', K(s, 'shopkeeper', 0.5)]]),
  break: S(4, s => { C.ujW = Math.max(s.t0 + 0.8, K(s, 'universal', 0.35)); C.p1W = Math.max(C.ujW + 0.6, K(s, 'sums', 0.6, C.ujW)); C.p2W = C.p1W + 0.9; C.p3W = Math.max(C.p2W + 0.8, K(s, 'twenty', 0.85, C.p1W)); return [['tick', C.ujW], ['tick', C.p1W], ['tick', C.p2W], ['error', C.p3W]]; }),
  term: S(5, s => { C.b1W = Math.max(s.t0 + 0.9, K(s, 'leading', 0.3)); C.b2W = Math.max(C.b1W + 0.8, K(s, 'second', 0.5, C.b1W)); C.zeroW = C.b1W + 0.6; C.termW = Math.max(C.b2W + 0.8, K(s, 'called', 0.8, C.b2W)); C.vsW = Math.min(s.t1 - 1.2, C.termW + 1.2); return [['land', C.b1W], ['land', C.b2W], ['tick', C.termW], ['snap', C.vsW]]; }),
  fix: S(6, s => { C.whW = Math.max(s.t0 + 0.8, K(s, 'where', 0.25)); C.sumW = Math.max(C.whW + 1.0, K(s, 'sum', 0.5, C.whW)); C.okW = Math.max(C.sumW + 1.4, K(s, 'correct', 0.92, C.sumW)); return [['tick', C.whW], ['tick', C.sumW], ['snap', C.okW]]; }),
  bonus: S(7, s => { C.mixW = Math.max(s.t0 + 0.9, K(s, 'rupees', 0.45)); C.hslW = Math.max(C.mixW + 0.8, K(s, 'hsl', 0.75, C.mixW)); if (C.hslW < C.mixW + 0.8) C.hslW = C.mixW + 0.8; return [['land', s.t0 + 0.1], ['error', C.mixW], ['tick', C.hslW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'day', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
