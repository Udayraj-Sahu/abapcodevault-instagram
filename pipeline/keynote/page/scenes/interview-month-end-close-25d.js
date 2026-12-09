// "Interviewer asks: what happens at month-end close?" (cinematic engine, 9 Dec 2026)
// CREATIVE DIRECTION: "The month on the wall". Analogy: closing your own home accounts at the end of the month - note
// unpaid bills, spread a big purchase over time, match your notebook with the bank, lock the month, write the report.
// One continuous world: a big December wall calendar. Each task is a sticky note on the last days (27-31); the camera
// travels diagonally from day to day. Morph: the whole month page folds down into a locked folder, which opens into the
// report card (P&L + balance sheet).
// Art: deep burgundy wall, cream paper calendar, mustard, coral and sage sticky notes, soft window light from the right.
// Motion: headlines STAMPED word by word (drop, scale down, slight tilt, ink); wrong answer CRUMPLED into a ball and
// thrown away; objects PEEL ON like sticky notes; emphasis SPOTLIGHT; numbers FLIP like a split-flap counter.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WALL = '#2B1218', WALL2 = '#381A22', PAPER = '#F5EEDF', INK = '#2A2026', MUS = '#E3B341', CORAL = '#F07A5E', SAGE = '#8DBF9A', SKY = '#8FB7E0', MUTE = '#9A8B86';
const C = {}, TAU = Math.PI * 2;

// ───────── kit ─────────
function wall(g, cam) { g.fillStyle = WALL; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.globalAlpha = 0.35; g2.fillStyle = WALL2; for (let x = -2000; x < 4000; x += 240) g2.fillRect(x, -2000, 120, 6000); }, { dof: 0.4 }); }
function stamped(g, words, x, y, px, k, { color = PAPER, hl = [] } = {}) {   // word-by-word stamp: drop in large, land, ink
  g.save(); g.font = `900 ${px}px InterTight`; const tot = words.reduce((s, w) => s + g.measureText(w + ' ').width, 0); let xx = x - tot / 2;
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = 'rgba(30,12,18,0.86)'; rr(g, x - tot / 2 - 26, y - px * 0.72, tot + 40, px * 1.44, 16); g.fill(); g.restore(); }
  words.forEach((w, i) => { const a = clamp(k * words.length * 1.2 - i); const ww = g.measureText(w + ' ').width; if (a > 0) { const s = 1 + 0.9 * (1 - eo(a)); g.save(); g.translate(xx + ww / 2, y); g.scale(s, s); g.rotate((i % 2 ? 1 : -1) * 0.04 * (1 - eo(a)) + (i % 3 - 1) * 0.012);
    g.globalAlpha = clamp(a * 2); txt(g, w, -ww / 2 + 6, 0, px, { color: hl.includes(w.replace(/[^\w]/g, '').toLowerCase()) ? MUS : color, wt: 900 }); g.restore(); } xx += ww; }); g.restore(); }
function calendar(g, k, t) {   // December grid, days 1..31, starts on Monday
  lift(g, 30); g.fillStyle = PAPER; rr(g, -560, -620, 1120, 1240, 16); g.fill(); flat(g);
  g.fillStyle = CORAL; rr(g, -560, -620, 1120, 150, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, 'DECEMBER', -500, -545, 70, { color: PAPER, wt: 900, ls: 6 });
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => txt(g, d, -470 + i * 157, -425, 28, { color: MUTE, wt: 800, align: 'center' }));
  for (let d = 1; d <= 31; d++) { const c = d % 7, r = Math.floor(d / 7),   // Dec 2026 starts on a Tuesday
    x = -548 + c * 157, y = -390 + r * 200; g.strokeStyle = 'rgba(42,32,38,0.12)'; g.lineWidth = 2; g.strokeRect(x, y, 157, 200);
    txt(g, String(d), x + 16, y + 34, 32, { color: d >= 27 ? INK : MUTE, wt: 800 });
    if (d < 27 && k > 0) { const a = clamp(k * 30 - d); g.strokeStyle = `rgba(42,32,38,${0.25 * a})`; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 20, y + 180); g.lineTo(x + 20 + 117 * a, y + 30); g.stroke(); } } }
const dayXY = d => { const c = d % 7, r = Math.floor(d / 7); return [-548 + c * 157 + 78, -390 + r * 200 + 110]; };
function sticky(g, col, a, draw) { if (a <= 0) return; const p = eo(a); g.save(); g.rotate(-0.06 + 0.12 * (1 - p)); g.scale(lerp(1.4, 1, p), lerp(1.4, 1, p)); g.globalAlpha = clamp(a * 2.5); lift(g, lerp(40, 14, p));
  g.fillStyle = col; g.beginPath(); g.moveTo(-170, -170); g.lineTo(170, -170); g.lineTo(170, 130); g.quadraticCurveTo(160, 165, 120, 170); g.lineTo(-170, 170); g.closePath(); g.fill(); flat(g);
  g.fillStyle = 'rgba(0,0,0,0.08)'; g.beginPath(); g.moveTo(170, 130); g.quadraticCurveTo(140, 140, 120, 170); g.lineTo(170, 130); g.fill(); draw(g); g.restore(); }
function flipNum(g, s, x, y, px, k, col = INK) {   // split-flap: each character flips in
  g.save(); g.font = `900 ${px}px JBMono`; const cw = g.measureText('0').width + 6; const x0 = x - (s.length * cw) / 2;
  [...s].forEach((ch, i) => { const a = clamp(k * s.length * 1.3 - i), sy = Math.abs(Math.cos((1 - a) * Math.PI / 2)); g.save(); g.translate(x0 + i * cw + cw / 2, y); g.scale(1, Math.max(0.05, sy));
    g.fillStyle = 'rgba(42,32,38,0.08)'; rr(g, -cw / 2 + 2, -px * 0.62, cw - 4, px * 1.24, 6); g.fill(); txt(g, a > 0.5 ? ch : '·', 0, 2, px, { color: col, align: 'center', fam: 'JBMono', wt: 900 }); g.restore(); }); g.restore(); }
function padlock(g, close) { lift(g, 20); g.strokeStyle = '#C9C2B4'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.arc(0, -80 - 50 * (1 - close), 70, Math.PI, 0); g.lineTo(70, -40 * close - 80 * (1 - close)); g.stroke();
  g.fillStyle = MUS; rr(g, -110, -70, 220, 180, 24); g.fill(); flat(g); g.fillStyle = WALL; g.beginPath(); g.arc(0, 0, 18, 0, TAU); g.fill(); g.fillRect(-6, 0, 12, 50); }
function spotlight(g, x, y, r, a) { if (a <= 0) return; g.save(); g.fillStyle = `rgba(10,4,6,${0.62 * a})`; g.beginPath(); g.rect(0, 0, W, H); g.arc(x, y, r, 0, TAU, true); g.fill('evenodd'); g.restore(); }
function chip(g, s, x, y, col = CORAL, tc = '#fff', px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: tc, align: 'center', wt: 800, ls: 2 }); }
function label2(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(30,12,18,0.86)'; rr(g, 40, 250, 1000, 150, 22); g.fill(); g.restore(); g.save(); g.globalAlpha = a; const s = 1 + 0.5 * (1 - eo(a)); g.translate(80, 330); g.scale(s, s); txt(g, n, 0, 0, 110, { color: MUS, wt: 900 }); g.restore();
  g.save(); g.globalAlpha = seg(a, 0.3, 1); txt(g, plain, 250, 316, 50, { color: PAPER, wt: 900 }); txt(g, term, 250, 368, 28, { color: '#F3B6A6', fam: 'JBMono', wt: 800 }); g.restore(); }

// sticky-note contents
const NOTES = [
  [27, MUS, g => { txt(g, 'BILL', -140, -120, 30, { color: INK, wt: 900, ls: 3 }); txt(g, 'Electricity', -140, -60, 34, { color: INK, wt: 800 }); txt(g, '₹42,000', -140, 0, 44, { color: INK, wt: 900, fam: 'JBMono' }); txt(g, 'not paid yet', -140, 60, 28, { color: '#6B5A55', wt: 700 }); }],
  [28, SAGE, g => { txt(g, 'MACHINE', -140, -120, 30, { color: INK, wt: 900, ls: 3 }); txt(g, '₹6,00,000', -140, -62, 40, { color: INK, wt: 900, fam: 'JBMono' }); txt(g, '÷ 60 months', -140, -6, 32, { color: INK, wt: 800 });
    g.fillStyle = INK; for (let i = 0; i < 12; i++) g.fillRect(-140 + i * 24, 40, 16, 50); }],
  [29, SKY, g => { txt(g, 'BANK', -140, -120, 30, { color: INK, wt: 900, ls: 3 }); [['Rent', '−50,000'], ['Sale', '+1,20,000'], ['Fee', '−500']].forEach(([a, b], i) => { txt(g, a, -140, -60 + i * 52, 30, { color: INK, wt: 700 }); txt(g, b, 150, -60 + i * 52, 30, { color: INK, wt: 800, align: 'right', fam: 'JBMono' }); }); }],
  [30, CORAL, g => { txt(g, 'LOCK', -140, -120, 30, { color: '#fff', wt: 900, ls: 3 }); txt(g, 'December', -140, -60, 38, { color: '#fff', wt: 900 }); txt(g, 'no new postings', -140, -4, 30, { color: '#fff', wt: 700 }); }],
  [31, PAPER, g => { txt(g, 'REPORT', -140, -120, 30, { color: INK, wt: 900, ls: 3 }); txt(g, 'Profit & loss', -140, -60, 32, { color: INK, wt: 800 }); txt(g, 'Balance sheet', -140, -10, 32, { color: INK, wt: 800 }); }]];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const at = d => { const [x, y] = dayXY(d); return { x: x, y: y + 300 }; };
  const keys = [[0, { x: at(31).x, y: at(31).y, dolly: 0.55 }], [C.s2 - 0.3, { x: at(31).x - 30, y: at(31).y, dolly: 0.62 }, 'lin'], [C.s2 + 1.4, { x: 0, y: 300, dolly: -0.25 }, 'o'], [C.s3 - 0.6, { x: 0, y: 320, dolly: -0.22 }]];
  [[C.s3, 27], [C.s4, 28], [C.s5, 29], [C.s6, 30]].forEach(([tt, d], i) => { const p = at(d); keys.push([tt + 0.5, { x: p.x, y: p.y - 40, dolly: 0.32, rot: (i % 2 ? 0.02 : -0.02) }, 'io']); keys.push([[C.s4, C.s5, C.s6, C.s7][i] - 0.5, { x: p.x + 20, y: p.y - 20, dolly: 0.38 }]); });
  keys.push([C.s7 + 0.4, { x: 0, y: 300, dolly: -0.05 }, 'io'], [C.s8 - 0.4, { x: 0, y: 260, dolly: 0.0 }], [C.s8 + 0.6, { x: 0, y: 300, dolly: 0.18 }], [C.s9 - 0.2, { x: 0, y: 320, dolly: 0.24 }], [C.s9 + 1.4, { x: 0, y: 300, dolly: -0.3 }, 'o'], [C.end, { x: 0, y: 300, dolly: -0.34 }]);
  const cam = camAt(keys, t);
  wall(g, cam); keyLight(g, { x: 980, y: 300, r: 1600, warm: 'rgba(255,222,180,0.14)' });
  const fold = eio(seg(t, C.s7 + 0.1, C.s7 + 1.2)), reportK = seg(t, C.reportW - 0.1, C.reportW + 0.8);
  layer(g, cam, 1, g2 => { g2.save(); g2.translate(0, 300);
    if (fold < 1) { g2.save(); g2.scale(1, lerp(1, 0.25, fold)); g2.translate(0, lerp(0, 1800, fold * fold)); g2.globalAlpha = 1 - seg(fold, 0.8, 1); calendar(g2, seg(t, C.s2 + 0.6, C.s2 + 2.2), t);
      NOTES.forEach(([d, col, fn], i) => { const [x, y] = dayXY(d), st = [C.s3, C.s4, C.s5, C.s6, C.s7][i]; g2.save(); g2.translate(x + (i % 2 ? 20 : -20), y + 10); g2.scale(0.46, 0.46); sticky(g2, col, seg(t, st + 0.3, st + 0.9), fn); g2.restore(); }); g2.restore(); }
    // morph: the month folds down into a locked folder, which opens into the report card
    if (fold > 0) { g2.save(); g2.translate(0, lerp(300, 120, fold)); g2.globalAlpha = seg(fold, 0.5, 1);
      lift(g2, 24); g2.fillStyle = '#C7B898'; rr(g2, -380, -260, 760, 520, 20); g2.fill(); g2.fillStyle = '#B8A784'; rr(g2, -380, -300, 300, 60, { upperLeft: 16, upperRight: 16 }); g2.fill(); flat(g2);
      txt(g2, 'DECEMBER · CLOSED', -330, -180, 40, { color: INK, wt: 900 }); g2.save(); g2.translate(0, 60); padlock(g2, t > C.s8 ? 1 - 0.4 * seg(t, C.reopenW, C.reopenW + 0.6) * (1 - seg(t, C.reopenW + 1.4, C.reopenW + 2.0)) : seg(t, C.lockW - 0.2, C.lockW + 0.3)); g2.restore(); g2.restore(); }
    if (t > C.s7 + 1.0 && t < C.s8) { g2.save(); g2.translate(0, 120); [['Profit & loss', 'Income − costs = ₹8.4 L'], ['Balance sheet', 'What we own + owe']].forEach(([a, b], i) => { const k = clamp(reportK * 2 - i); if (k <= 0) return;
      g2.save(); g2.translate((i ? 1 : -1) * 260 * eo(k), 520 - 60 * eo(k)); g2.rotate((i ? 1 : -1) * 0.05); lift(g2, 18); g2.fillStyle = PAPER; rr(g2, -220, -150, 440, 300, 16); g2.fill(); flat(g2);
      txt(g2, a, -190, -90, 38, { color: INK, wt: 900 }); txt(g2, b, -190, -30, 28, { color: '#6B5A55', wt: 700 }); g2.fillStyle = i ? SKY : SAGE; for (let j = 0; j < 4; j++) g2.fillRect(-190 + j * 90, 110 - (40 + j * 20 + i * 15), 60, 40 + j * 20 + i * 15); g2.restore(); }); g2.restore(); }
    g2.restore(); });
  // numbers: depreciation per month flips in
  if (t > C.s4 && t < C.s5) { const k = seg(t, C.monthW - 0.1, C.monthW + 0.8); if (k > 0) { g.save(); g.globalAlpha = clamp(k * 2); lift(g, 16); g.fillStyle = PAPER; rr(g, CX - 330, 1330, 660, 130, 20); g.fill(); flat(g);
    txt(g, 'per month', CX - 300, 1395, 34, { color: INK, wt: 800 }); flipNum(g, '₹10,000', CX + 130, 1395, 54, k); g.restore(); } }
  // bank matching lines
  if (t > C.s5 && t < C.s6) { const k = seg(t, C.matchW - 0.1, C.matchW + 1.0); if (k > 0) { g.save(); g.globalAlpha = clamp(k * 2); [['Notebook', 140], ['Bank', 640]].forEach(([n, x]) => { lift(g, 12); g.fillStyle = PAPER; rr(g, x, 1250, 300, 230, 16); g.fill(); flat(g); txt(g, n, x + 24, 1290, 30, { color: INK, wt: 900 });
    ['Rent', 'Sale', 'Fee'].forEach((r, i) => txt(g, r, x + 24, 1345 + i * 44, 28, { color: INK, wt: 700 })); });
    g.strokeStyle = SAGE; g.lineWidth = 6; ['Rent', 'Sale', 'Fee'].forEach((_, i) => { const p = clamp(k * 3 - i); if (p <= 0) return; g.beginPath(); g.moveTo(400, 1340 + i * 44); g.lineTo(400 + 250 * p, 1340 + i * 44); g.stroke(); }); g.restore(); } }
  // tip spotlight on the padlock
  if (t > C.s8 && t < C.s9) spotlight(g, CX, 960 + 60 - 180, 300, seg(t, C.s8 + 0.2, C.s8 + 0.8) * (1 - seg(t, C.s9 - 0.4, C.s9)));
  // 2D text
  if (t < C.s2) { chip(g, 'INTERVIEW QUESTION', CX, 300);
    if (t < C.most - 0.2) { stamped(g, ['What', 'happens', 'at'], CX, 420, 60, seg(t, 0.05, 0.8)); stamped(g, ['month-end', 'close?'], CX, 500, 78, seg(t, 0.6, 1.4), { hl: ['monthend', 'close'] }); }
    else { txt(g, 'Most freshers say', CX, 330, 42, { color: '#D8C6BE', align: 'center', wt: 700 }); const cr = seg(t, C.skipW - 0.1, C.skipW + 0.5), fly = seg(t, C.skipW + 0.4, C.skipW + 1.1);
      g.save(); g.translate(CX + fly * 700, 430 - Math.sin(fly * Math.PI) * 300 + fly * fly * 200); g.rotate(fly * 6); const s = lerp(1, 0.12, eo(cr)); g.scale(s, lerp(1, 0.9, cr)); g.globalAlpha = 1 - seg(fly, 0.8, 1);
      if (cr > 0.3) { g.fillStyle = PAPER; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = 380 * (0.85 + 0.15 * Math.sin(i * 2.7)); g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.9); } g.closePath(); g.globalAlpha *= seg(cr, 0.3, 0.6); g.fill(); }
      else { g.fillStyle = PAPER; rr(g, -440, -60, 880, 120, 12); g.fill(); txt(g, '“You just run the reports.”', 0, 2, 50, { color: INK, align: 'center', wt: 900 }); } g.restore();
      if (cr > 0.5) stamped(g, ['That', 'skips', 'the', 'real', 'work.'], CX, 450, 60, seg(t, C.skipW + 0.5, C.skipW + 1.3), { hl: ['real', 'work'] }); } }
  else if (t < C.s3) { chip(g, 'FIRST, THE SIMPLE IDEA', CX, 300, SAGE, INK);
    if (t < C.homeW - 0.2) { stamped(g, ['Finish', 'the', "month's", 'accounts:'], CX, 420, 54, seg(t, C.s2 + 0.2, C.s2 + 1.1)); stamped(g, ['complete', 'and', 'correct'], CX, 495, 58, seg(t, C.s2 + 1.0, C.s2 + 1.8), { hl: ['complete', 'correct'] }); }
    else { stamped(g, ['Like', 'closing', 'your'], CX, 420, 56, seg(t, C.homeW - 0.2, C.homeW + 0.5)); stamped(g, ['home', 'accounts'], CX, 495, 60, seg(t, C.homeW + 0.4, C.homeW + 1.0), { hl: ['home'] }); } }
  else if (t < C.s8) { const L = [['01', 'Bills not paid yet', 'ACCRUAL'], ['02', 'Spread big purchases', 'DEPRECIATION · AFAB'], ['03', 'Notebook = bank?', 'BANK RECONCILIATION'], ['04', 'Lock the month', 'POSTING PERIOD CLOSE · OB52'], ['05', "The month's report card", 'FINANCIAL STATEMENTS']];
    const st = [C.s3, C.s4, C.s5, C.s6, C.s7]; let i = 0; while (i < 4 && t >= st[i + 1]) i++; label2(g, L[i][0], L[i][1], L[i][2], seg(t, st[i], st[i] + 0.5)); }
  else if (t < C.s9) { chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 300, MUS, INK); stamped(g, ['Closing', 'deletes', 'nothing.'], CX, 415, 58, seg(t, C.s8 + 0.3, C.s8 + 1.2), { hl: ['nothing'] });
    stamped(g, ['It', 'only', 'stops', 'new', 'postings.'], CX, 490, 50, seg(t, C.stopsW - 0.2, C.stopsW + 0.8), { hl: ['stops'] }); }
  else { stamped(g, ['Month-end', 'close'], CX, 410, 66, seg(t, C.s9 + 0.1, C.s9 + 0.7), { hl: ['close'] }); stamped(g, ['in', '5', 'steps'], CX, 485, 54, seg(t, C.s9 + 0.6, C.s9 + 1.1));
    const P = ['Accrue', 'Depreciate', 'Bank', 'Lock', 'Report']; P.forEach((p, i) => { const a = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.3); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const x = 130 + i * 205, y = 1180;
      g.translate(x, y); g.rotate((i % 2 ? 1 : -1) * 0.05); g.scale(lerp(1.4, 1, eo(a)), lerp(1.4, 1, eo(a))); lift(g, 12); g.fillStyle = [MUS, SAGE, SKY, CORAL, PAPER][i]; rr(g, -92, -80, 184, 160, 10); g.fill(); flat(g);
      txt(g, String(i + 1), 0, -30, 40, { color: INK, align: 'center', wt: 900 }); txt(g, p, 0, 30, 28, { color: INK, align: 'center', wt: 900 }); g.restore(); });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'T-code to open/close periods?', CX, 1430, CORAL, '#fff', 34); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.06); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.45); C.skipW = Math.max(C.most + 1.4, K(s, 'skips', 0.9, C.most)); return [['pop', s.t0 + 0.2], ['pop', s.t0 + 0.8], ['error', C.skipW + 0.1]]; }),
  idea: S(2, s => { C.homeW = K(s, 'home', 0.7); return [['tick', s.t0 + 0.9], ['pop', C.homeW]]; }),
  s1: S(3, s => [['land', s.t0 + 0.6]]),
  s2: S(4, s => { C.monthW = K(s, 'month', 0.5); return [['land', s.t0 + 0.6], ['tick', C.monthW + 0.2], ['tick', C.monthW + 0.5]]; }),
  s3: S(5, s => { C.matchW = K(s, 'every', 0.55); return [['land', s.t0 + 0.6], ['tick', C.matchW + 0.3], ['tick', C.matchW + 0.6], ['tick', C.matchW + 0.9]]; }),
  s4: S(6, s => [['land', s.t0 + 0.6]]),
  s5: S(7, s => { C.lockW = s.t0 + 0.9; C.reportW = Math.max(s.t0 + 1.6, K(s, 'profit', 0.5)); return [['land', C.lockW + 0.2], ['pop', C.reportW], ['pop', C.reportW + 0.5]]; }),
  tip: S(8, s => { C.stopsW = K(s, 'stops', 0.55); C.reopenW = Math.max(C.stopsW + 0.8, K(s, 'reopened', 0.85, C.stopsW)); return [['pop', s.t0 + 0.4], ['tick', C.reopenW + 0.2]]; }),
  recap: S(9, s => { C.rc = seqCues(s, ['accruals', 'depreciation', 'bank', 'lock', 'report'], 0.05, 0.5); C.ask = K(s, 'code', 0.7, C.rc[4]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
