// SAP Name Decoder EP 2: SD table names are German (cinematic engine, 21 Dec 2026)
// CREATIVE DIRECTION: "The dot-matrix order printout". Night office desk, forest-green leather blotter with stitching. An
// old dot-matrix printer feeds one long tractor-feed printout: sales order 4711 for Sharma Traders, Pune. The printout IS
// the analogy (a shop bill): its top part is the head (Kopf), each line is a position, under a line its schedule lines
// (Einteilung), then partners, business data and the document flow strip. The camera travels DOWN the paper zone by zone
// while the table name above lights letter by letter (VB = Vertriebsbeleg, the last letter = which part of the bill). A
// second printout (delivery note 8001) on the right decodes itself: LIKP / LIPS. Wrong way first: a pinboard of 8
// memorised flashcards, two of them mixed up (VBAP = schedule line?), is BLOWN AWAY by a gust of wind. Experienced layer:
// in S/4HANA the status tables VBUK / VBUP are gone, the status fields sit in VBAK / VBAP.
// Motion: headline = a DOT-MATRIX PRINT HEAD sweeps across each line and leaves the dotted words behind; wrong answer =
// flashcards BLOWN off the board by a gust; entrance = paper FEEDS out of the printer / slides in on the tractor feed;
// emphasis = a mint HIGHLIGHTER sweep; labels = INDEX TABS on the paper edge (plain words big, German term small);
// numbers = a "decoded n/8" meter of SPROCKET HOLES filling mint.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const DESK = '#10291C', DESK2 = '#173826', STITCH = 'rgba(214,236,220,0.18)', PAPER = '#F6F1E3', PAPER2 = '#E9E2CF', INK = '#1A1F1C', MINT = '#2EE6A6', MINTD = '#0E8F62', RED = '#E5484D', GREY = '#5E6A63', DARK = '#0B1A12';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'dp2';
const PW = 860, DX = 1450, BOARD = -1550;
// zone centres (world y) on the order printout
const Z = { vb: -640, k: -330, p: 120, e: 560, more: 1150, flow: 1390 };

// ───────── world ─────────
function blotter(g) { g.fillStyle = DESK; g.fillRect(-3600, -2400, 8400, 6000); g.fillStyle = DESK2; rr(g, -2500, -1300, 5400, 3300, 40); g.fill();
  g.strokeStyle = STITCH; g.lineWidth = 4; g.setLineDash([18, 14]); rr(g, -2470, -1270, 5340, 3240, 32); g.stroke(); g.setLineDash([]); }
function printer(g, x, y, t, feeding) {   // dot-matrix printer at the top of the printout
  lift(g, 22, 0.5); g.fillStyle = '#2B302C'; rr(g, x - 560, y - 210, 1120, 240, 30); g.fill(); flat(g); g.fillStyle = '#3B423D'; rr(g, x - 520, y - 180, 1040, 70, 18); g.fill();
  g.fillStyle = '#141814'; g.fillRect(x - 470, y - 10, 940, 26); txt(g, 'DOT-MATRIX 9-PIN', x - 480, y - 145, 26, { color: '#9AA79F', wt: 800, fam: 'JBMono', ls: 3 });
  g.fillStyle = feeding && Math.floor(t * 5) % 2 ? MINT : '#245B44'; g.beginPath(); g.arc(x + 470, y - 145, 12, 0, TAU); g.fill(); }
function paper(g, x, y0, y1, title, sub) {   // tractor-feed paper with sprocket holes and faint green bars
  lift(g, 12, 0.35); g.fillStyle = PAPER; g.fillRect(x - PW / 2, y0, PW, y1 - y0); flat(g);
  g.fillStyle = 'rgba(46,230,166,0.07)'; for (let y = y0 + 120; y < y1; y += 160) g.fillRect(x - PW / 2 + 60, y, PW - 120, 80);
  g.fillStyle = '#C9C2AE'; for (let y = y0 + 20; y < y1 - 10; y += 50) { g.beginPath(); g.arc(x - PW / 2 + 26, y, 9, 0, TAU); g.arc(x + PW / 2 - 26, y, 9, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2; g.setLineDash([6, 8]); [x - PW / 2 + 52, x + PW / 2 - 52].forEach(xx => { g.beginPath(); g.moveTo(xx, y0); g.lineTo(xx, y1); g.stroke(); }); g.setLineDash([]);
  txt(g, title, x - PW / 2 + 80, y0 + 70, 34, { color: INK, wt: 900, fam: 'JBMono', ls: 2 }); txt(g, sub, x - PW / 2 + 80, y0 + 118, 24, { color: GREY, wt: 700, fam: 'JBMono' }); }
function zoneBox(g, x, y, h, name, hot, dim) {   // a part of the bill, with its table name in the margin
  g.save(); g.globalAlpha = dim ? 0.45 : 1; g.strokeStyle = hot > 0 ? MINTD : 'rgba(26,31,28,0.25)'; g.lineWidth = hot > 0 ? 6 : 3; g.setLineDash(hot > 0 ? [] : [10, 8]); rr(g, x - PW / 2 + 70, y - h / 2, PW - 140, h, 10); g.stroke(); g.setLineDash([]);
  if (hot > 0) { g.fillStyle = `rgba(46,230,166,${0.16 * hot})`; g.fillRect(x - PW / 2 + 70, y - h / 2, (PW - 140) * eio(clamp(hot * 1.4)), h); }
  txt(g, name, x + PW / 2 - 84, y - h / 2 + 30, 26, { color: hot > 0 ? MINTD : GREY, wt: 900, fam: 'JBMono', align: 'right' }); g.restore(); }
function rows(g, x, y, lines, px = 30) { lines.forEach((l, i) => txt(g, l, x - PW / 2 + 100, y + i * (px + 20), px, { color: INK, wt: 700, fam: 'JBMono' })); }
function tab(g, x, y, plain, term, a, side = 1) {   // index tab sticking out of the paper edge
  if (a <= 0) return; const k = eo(clamp(a * 1.6)); g.save(); g.translate(x + side * (PW / 2 + 24 - 60 * (1 - k)), y + 96); g.globalAlpha = clamp(a * 3);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 60; lift(g, 8, 0.4); g.fillStyle = MINT; rr(g, side > 0 ? -w : 0, -50, w, 100, 18); g.fill(); flat(g);
  const cx = side > 0 ? -w / 2 : w / 2; txt(g, plain, cx, -12, 34, { color: DARK, align: 'center', wt: 900 }); txt(g, term, cx, 26, 22, { color: '#0B4A33', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function flowStrip(g, x, y, k) { const L = ['Order', 'Delivery', 'Invoice']; L.forEach((s, i) => { const a = seg(k, i * 0.3, i * 0.3 + 0.4); const xx = x - 250 + i * 250;
  g.save(); g.globalAlpha = 0.35 + 0.65 * a; g.fillStyle = a > 0 ? '#DDF7EC' : PAPER2; rr(g, xx - 100, y - 34, 200, 68, 34); g.fill(); g.strokeStyle = MINTD; g.lineWidth = 3; g.stroke(); txt(g, s, xx, y, 28, { color: INK, align: 'center', wt: 900 });
  if (i < 2) { g.strokeStyle = MINTD; g.lineWidth = 5; g.beginPath(); g.moveTo(xx + 108, y); g.lineTo(xx + 142, y); g.stroke(); g.beginPath(); g.moveTo(xx + 142, y - 10); g.lineTo(xx + 152, y); g.lineTo(xx + 142, y + 10); g.fill(); } g.restore(); }); }
function flashcard(g, x, y, front, back2, rot, wrong) { g.save(); g.translate(x, y); g.rotate(rot); lift(g, 10, 0.4); g.fillStyle = '#FFFDF6'; rr(g, -150, -95, 300, 190, 10); g.fill(); flat(g);
  g.fillStyle = 'rgba(229,72,77,0.5)'; g.fillRect(-150, -60, 300, 3); txt(g, front, 0, -20, 46, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, back2, 0, 44, 26, { color: wrong ? RED : GREY, align: 'center', wt: 800 });
  g.fillStyle = '#C8402E'; g.beginPath(); g.arc(0, -82, 10, 0, TAU); g.fill(); g.restore(); }
const CARDS = [['VBAK', 'header'], ['VBAP', 'schedule line?', 1], ['VBEP', 'item?', 1], ['VBPA', 'partner'], ['VBFA', 'flow'], ['VBKD', '???'], ['LIKP', 'delivery'], ['LIPS', '???']];
function pinboard(g, x, y, t) { lift(g, 16, 0.45); g.fillStyle = '#8A6A44'; rr(g, x - 380, y - 520, 760, 1000, 16); g.fill(); flat(g); g.fillStyle = '#A9875C'; rr(g, x - 350, y - 490, 700, 940, 10); g.fill();
  const gust = C.gustW ? seg(t, C.gustW, C.gustW + 1.3) : 0;
  CARDS.forEach(([f, b, wr], i) => { const cx = x - 165 + (i % 2) * 330, cy = y - 360 + Math.floor(i / 2) * 230; const d = clamp(gust * 1.6 - i * 0.08);
    if (d >= 1) return; const fx = cx + ei2(d) * (1600 + i * 120), fy = cy - Math.sin(d * Math.PI) * (160 + i * 30) + d * 120, r = (i % 2 ? 0.06 : -0.05) + d * (3 + i * 0.4);
    flashcard(g, fx, fy, f, b, r, wr && t > C.mixW); }); }
const ei2 = x => x * x;

// ───────── screen kit ─────────
function printHead(g, lines, y0, px, k, hot = []) {   // dot-matrix print head sweeps across each line and leaves the words
  g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), w = Math.min(1000, Math.max(...ws) + 120), lh = px * 1.28, h = lines.length * lh + 60, x0 = CX - w / 2;
  lift(g, 16, 0.45); g.fillStyle = PAPER; g.fillRect(x0, y0, w, h); flat(g); g.fillStyle = '#C9C2AE'; for (let y = y0 + 18; y < y0 + h - 8; y += 40) { g.beginPath(); g.arc(x0 + 22, y, 7, 0, TAU); g.arc(x0 + w - 22, y, 7, 0, TAU); g.fill(); }
  const n = lines.length; lines.forEach((l, i) => { const kk = seg(k, i / n, (i + 1) / n), lx = CX - ws[i] / 2, hx = lerp(lx - 30, lx + ws[i] + 30, kk), y = y0 + 30 + lh * (i + 0.5);
    g.save(); g.beginPath(); g.rect(x0, y - lh / 2, hx - x0, lh); g.clip(); let xx = lx; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? MINTD : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; });
    g.fillStyle = 'rgba(246,241,227,0.55)'; for (let yy = y - lh / 2; yy < y + lh / 2; yy += 7) g.fillRect(x0, yy, w, 2); g.restore();   // dotted print rows
    if (kk > 0 && kk < 1) { g.fillStyle = '#2B302C'; rr(g, hx - 22, y - lh / 2 - 6, 44, lh + 12, 8); g.fill(); g.fillStyle = MINT; g.fillRect(hx - 4, y - lh / 2 + 6, 8, lh - 12); } });
  g.restore(); }
function tiles(g, code, lit, y, o = {}) {   // the table name as letter tiles; lit[i] 0..1; o.dim = indices shown as "not documented"
  const n = code.length, tw = 150, gap = 18, w = n * tw + (n - 1) * gap, x0 = CX - w / 2; g.save();
  [...code].forEach((ch, i) => { const k = lit[i] || 0, x = x0 + i * (tw + gap), dim = o.dim && o.dim.includes(i);
    lift(g, 12, 0.45); g.fillStyle = k > 0 ? MINT : dim ? '#263A2F' : '#12251A'; rr(g, x, y, tw, 170, 18); g.fill(); flat(g);
    if (k > 0 && k < 1) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x, y, tw * eio(k), 170); }   // highlighter sweep
    g.strokeStyle = k > 0 ? '#BFF8E3' : '#2E5A44'; g.lineWidth = 4; rr(g, x, y, tw, 170, 18); g.stroke();
    txt(g, ch, x + tw / 2, y + 90, 104, { color: k > 0 ? DARK : dim ? '#557365' : '#6F9A85', align: 'center', wt: 900, fam: 'JBMono' }); });
  if (o.under) o.under.forEach(([i0, i1, s, a]) => { if (a <= 0) return; const xa = x0 + i0 * (tw + gap), xb = x0 + i1 * (tw + gap) + tw; g.globalAlpha = clamp(a * 3); g.fillStyle = 'rgba(11,26,18,0.92)'; rr(g, xa - 10, y + 180, Math.max(xb - xa + 20, 200), 74, 12); g.fill(); g.fillStyle = MINT; g.fillRect(xa, y + 186, xb - xa, 8); txt(g, s, (xa + xb) / 2, y + 226, 30, { color: '#DDF7EC', align: 'center', wt: 900 }); g.globalAlpha = 1; });
  g.restore(); }
function card(g, y, big, small, a, col = MINT) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(CX, y); g.scale(k, k);
  g.font = '900 46px InterTight'; const w = Math.min(1000, Math.max(g.measureText(big).width, small.length * 17) + 90); lift(g, 14, 0.45); g.fillStyle = DARK; rr(g, -w / 2, -64, w, 128, 20); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
  txt(g, big, 0, -16, 46, { color: '#FFFFFF', align: 'center', wt: 900 }); txt(g, small, 0, 34, 28, { color: col, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function meter(g, n, t) {   // decoded n/8 as sprocket holes
  const x1 = 1020, y = 256; g.fillStyle = 'rgba(11,26,18,0.9)'; rr(g, x1 - 8 * 30 - 210, y - 26, 8 * 30 + 230, 52, 26); g.fill(); txt(g, `decoded ${Math.floor(n)}/8`, x1 - 8 * 30 - 20, y, 26, { color: '#BFD8CB', align: 'right', wt: 800, fam: 'JBMono' });
  for (let i = 0; i < 8; i++) { const x = x1 - (7 - i) * 30 - 10; g.fillStyle = i < n ? MINT : 'rgba(191,216,203,0.25)'; g.beginPath(); g.arc(x, y, 10, 0, TAU); g.fill(); } }
function bubble(g, x, y, s, a, w = 820) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -64, w, 128, 26); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 90, 58); g.lineTo(-w / 2 + 40, 130); g.lineTo(-w / 2 + 170, 60); g.fill(); flat(g);
  txt(g, s, 0, 2, 42, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg, px = 38) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 80; const k = back(clamp(a * 1.5), 1.6); g.translate(CX, y); g.scale(k, k);
  g.fillStyle = bg; rr(g, -w / 2, -42, w, 84, 42); g.fill(); txt(g, s, 0, 2, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function gustLines(g, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = Math.sin(k * Math.PI) * 0.7; g.strokeStyle = '#DDF7EC'; g.lineWidth = 6; g.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const y = 820 + i * 80, x = lerp(-300, 1300, k) - (i % 3) * 140; g.beginPath(); g.moveTo(x - 260, y); g.bezierCurveTo(x - 120, y - 30, x, y + 30, x + 120, y - 10); g.stroke(); } g.restore(); }
function status(g, k, t) {   // ECC: VBUK / VBUP status tables -> S/4HANA: status fields inside VBAK / VBAP
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3);
  txt(g, 'ECC', 270, 900, 34, { color: '#BFD8CB', align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'S/4HANA', 810, 900, 34, { color: MINT, align: 'center', wt: 900, fam: 'JBMono' });
  const fly = seg(t, C.goneW, C.goneW + 1.0);
  [['VBAK', 'VBUK', 1010], ['VBAP', 'VBUP', 1250]].forEach(([main, st, y], i) => {
    g.fillStyle = PAPER; rr(g, 640, y - 80, 340, 160, 14); g.fill(); txt(g, main, 810, y - 30, 46, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    if (fly >= 1) { g.fillStyle = '#DDF7EC'; rr(g, 670, y + 8, 280, 50, 25); g.fill(); txt(g, '+ status fields', 810, y + 34, 26, { color: MINTD, align: 'center', wt: 900 }); }
    const d = clamp(fly * 1.2 - i * 0.15); if (d < 1) { const x = lerp(270, 810, eio(d)), s = 1 - 0.8 * eio(d); g.save(); g.translate(x, y + d * 20); g.scale(s, s); g.fillStyle = '#26392F'; rr(g, -170, -80, 340, 160, 14); g.fill(); g.strokeStyle = '#6F9A85'; g.lineWidth = 3; g.stroke();
      txt(g, st, 0, -26, 46, { color: '#DDF7EC', align: 'center', wt: 900, fam: 'JBMono' }); txt(g, i ? 'item status' : 'header status', 0, 30, 26, { color: '#BFD8CB', align: 'center', wt: 800 }); g.restore(); } });
  g.strokeStyle = MINT; g.lineWidth = 6; g.beginPath(); g.moveTo(470, 1380); g.lineTo(600, 1380); g.stroke(); g.beginPath(); g.moveTo(590, 1366); g.lineTo(610, 1380); g.lineTo(590, 1394); g.fillStyle = MINT; g.fill();
  if (fly >= 1) chip(g, 1480, 'VBUK + VBUP are gone in S/4HANA', seg(t, C.goneW + 1.0, C.goneW + 1.4), MINT, DARK, 32);
  g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const cy = (wy, d) => wy - 220 * (1 - d);
  const keys = [[0, { x: 0, y: cy(Z.vb, 0.08), dolly: 0.08, rot: 0.006 }], [C.s2 - 0.2, { x: 0, y: cy(Z.vb, -0.04), dolly: -0.04, rot: 0 }, 'lin'],
    [C.s2 + 0.9, { x: BOARD, y: -160, dolly: 0.0 }, 'io'], [C.s3 - 0.2, { x: BOARD + 40, y: -160, dolly: 0.04 }, 'lin'],
    [C.gustW || C.s3 + 2, { x: BOARD + 60, y: -160, dolly: 0.08, rot: -0.01 }, 'lin'], [C.s4 - 0.1, { x: BOARD + 200, y: -160, dolly: 0.0, rot: 0 }, 'io'],
    [C.s4 + 0.7, { x: 0, y: cy(Z.vb, -0.02), dolly: -0.02 }, 'o'], [C.s5 - 0.1, { x: 20, y: cy(Z.vb, 0.0), dolly: 0.0 }, 'lin'],
    [C.s5 + 0.9, { x: 0, y: cy(Z.k, 0.0), dolly: 0.0 }, 'io'], [C.s6 - 0.1, { x: -20, y: cy(Z.k, 0.02), dolly: 0.02 }, 'lin'],
    [C.s6 + 0.9, { x: 0, y: cy(Z.p, 0.0), dolly: 0.0 }, 'io'], [C.s7 - 0.1, { x: 20, y: cy(Z.p, 0.02), dolly: 0.02 }, 'lin'],
    [C.s7 + 0.9, { x: 0, y: cy(Z.e, 0.1), dolly: 0.1, rot: 0.01 }, 'io'], [C.s8 - 0.1, { x: 0, y: cy(Z.e, 0.12), dolly: 0.12, rot: 0.01 }, 'lin'],
    [C.s8 + 1.1, { x: 0, y: cy(Z.more + 30, -0.2), dolly: -0.2, rot: 0 }, 'io'], [C.s9 - 0.1, { x: 0, y: cy(Z.more + 30, -0.24), dolly: -0.24 }, 'lin'],
    [C.s9 + 1.1, { x: DX, y: cy(-320, 0.0), dolly: 0.0, rot: -0.008 }, 'io'], [C.payP || C.s9 + 3, { x: DX, y: cy(-320, 0.02), dolly: 0.02, rot: -0.008 }, 'lin'],
    [(C.payP || C.s9 + 3) + 0.8, { x: DX, y: cy(120, 0.0), dolly: 0.0, rot: 0 }, 'io'], [C.s10 - 0.1, { x: DX, y: cy(120, 0.02), dolly: 0.02 }, 'lin'],
    [C.s10 + 1.2, { x: 700, y: 0, dolly: -0.7 }, 'io'], [C.s11 - 0.1, { x: 700, y: 20, dolly: -0.75 }, 'lin'],
    [C.s11 + 1.4, { x: 650, y: 200, dolly: -1.0 }, 'io'], [C.end, { x: 650, y: 220, dolly: -1.05 }, 'lin']];
  const cam = camAt(keys, t);
  g.fillStyle = DESK; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 240, r: 1500, warm: 'rgba(255,236,190,0.14)' });
  layer(g, cam, 1.7, g2 => { g2.fillStyle = '#0C2117'; g2.fillRect(-5000, -3000, 12000, 8000); g2.fillStyle = 'rgba(46,230,166,0.05)'; for (let x = -5000; x < 7000; x += 420) g2.fillRect(x, -3000, 4, 8000); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { blotter(g2);
    const feed = (1 - eo(seg(t, -0.5, 1.6))) * 260;   // the printout is still feeding at the start
    g2.save(); g2.translate(0, -feed);
    paper(g2, 0, -760, 1520, 'VERTRIEBSBELEG 4711', 'sales document · Sharma Traders');
    const hot = (a, b) => (t > a && t < b ? seg(t, a, a + 0.6) : 0);
    zoneBox(g2, 0, Z.k, 300, 'VBAK', hot(C.kW || 1e9, C.s7 || 1e9), false); rows(g2, 0, Z.k - 90, ['Customer: Sharma Traders, Pune', 'Order date: 21.12.2026', 'Order no.: 4711']);
    zoneBox(g2, 0, Z.p, 300, 'VBAP', hot(C.pW || 1e9, C.s8 || 1e9), false); rows(g2, 0, Z.p - 70, ['Item 10  Laptop   5 PC', 'Item 20  Mouse   20 PC']);
    zoneBox(g2, 0, Z.e, 280, 'VBEP', hot(C.eW || 1e9, C.s9 || 1e9), false); rows(g2, 0, Z.e - 70, ['Item 10 on 26.12: 3 PC', 'Item 10 on 02.01: 2 PC'], 28);
    zoneBox(g2, 0, 900, 150, 'VBPA', hot(C.m[0] || 1e9, C.s9 || 1e9), false); rows(g2, 0, 900, ['Sold-to + ship-to'], 28);
    zoneBox(g2, 0, 1080, 150, 'VBKD', hot(C.m[2] || 1e9, C.s9 || 1e9), false); rows(g2, 0, 1080, ['Payment terms: 30 days'], 28);
    zoneBox(g2, 0, 1330, 220, 'VBFA', hot(C.m[1] || 1e9, C.s9 || 1e9), false); flowStrip(g2, 0, 1345, t > C.m[1] ? seg(t, C.m[1], C.m[1] + 1.2) : 0);
    // index tabs on the right edge
    tab(g2, 0, Z.vb + 10, 'Sales document', 'VB = Vertriebsbeleg', t > C.vbW ? seg(t, C.vbW, C.vbW + 0.5) : 0);
    tab(g2, 0, Z.k, 'Head', 'K = Kopf', t > C.kW ? seg(t, C.kW, C.kW + 0.5) : 0);
    tab(g2, 0, Z.p, 'Line', 'P = Position', t > C.pW ? seg(t, C.pW, C.pW + 0.5) : 0);
    tab(g2, 0, Z.e, 'Schedule', 'E = Einteilung', t > C.eW ? seg(t, C.eW, C.eW + 0.5) : 0);
    g2.restore();
    printer(g2, 0, -800 - feed * 0 - 10, t, t < 1.6);
    // delivery note on the right, slides in on its tractor feed
    const dIn = t > C.s9 ? eo(seg(t, C.s9 - 0.4, C.s9 + 0.8)) : 0;
    if (dIn > 0) { g2.save(); g2.translate((1 - dIn) * 1200, 0);
      paper(g2, DX, -760, 520, 'LIEFERUNG 8001', 'delivery · Sharma Traders');
      zoneBox(g2, DX, -320, 300, 'LIKP', t > C.likW ? seg(t, C.likW, C.likW + 0.6) : 0, false); rows(g2, DX, -400, ['Ship-to: Nashik warehouse', 'Goods issue: 26.12.2026']);
      zoneBox(g2, DX, 140, 300, 'LIPS', t > C.lipW ? seg(t, C.lipW, C.lipW + 0.6) : 0, false); rows(g2, DX, 70, ['Item 10  Laptop  3 PC']);
      tab(g2, DX, -320, 'Delivery head', 'LI = Lieferung · K = Kopf', t > C.likW ? seg(t, C.likW, C.likW + 0.5) : 0, -1);
      g2.restore(); }
    // pinboard of memorised flashcards + the fresher
    pinboard(g2, BOARD, -260, t);
    const pose = t < C.s3 ? 'point' : t < C.s4 ? (t > C.mixW ? 'facepalm' : 'shrug') : t > C.s11 ? 'cheer' : 'stand', mood = t < C.s3 ? 'think' : t < C.s4 ? 'shock' : t > C.s11 ? 'happy' : 'neutral';
    actor(g2, BOARD + 330, 560, 1.2, t, 'intern', SEED(), { pose, mood, look: -1 });
  });
  // ───── screen layer ─────
  const n = [C.vbW, C.kW, C.pW, C.eW, ...(C.m || []), C.likW].filter(c => c && t > c).length;
  if (t >= C.s4) meter(g, n, t);
  const P = (a, d = 0.9) => seg(t, a, a + d);
  if (t < C.s2) { printHead(g, ['Stop memorising VBAK.', "It's German."], 300, 66, 1, ['vbak', 'german']); tiles(g, 'VBAK', [0, 0, 0, 0], 540); }
  else if (t < C.s3) { printHead(g, ['Why is it', 'called VBAK?'], 300, 66, P(C.s2), ['vbak']); bubble(g, 560, 1600 - 260, 'Why is it called VBAK?', seg(t, C.s2 + 0.3, C.s2 + 0.7)); }
  else if (t < C.s4) { if (t < C.readW - 0.2) printHead(g, ['8 names by heart?'], 300, 66, P(C.s3), ['8']); else printHead(g, ["Don't memorise.", 'Read it like a bill.'], 300, 62, P(C.readW - 0.2, 0.8), ['bill']);
    gustLines(g, C.gustW ? seg(t, C.gustW, C.gustW + 1.0) : 0); }
  else if (t < C.s5) { printHead(g, ['VB = Vertriebsbeleg'], 300, 66, P(C.s4, 0.8), ['vertriebsbeleg']); tiles(g, 'VBAK', [P(C.vbW, 0.5), P(C.vbW + 0.15, 0.5), 0, 0], 470, { under: [[0, 1, 'sales document', P(C.saleW, 0.4)]] }); }
  else if (t < C.s6) { printHead(g, ['K = Kopf = head'], 300, 66, P(C.s5, 0.8), ['kopf', 'head']); tiles(g, 'VBAK', [1, 1, 0, P(C.kW, 0.5)], 470, { dim: [2], under: [[0, 1, 'sales doc', 1], [3, 3, 'head', P(C.kW + 0.3, 0.4)]] }); card(g, 1500, 'Skip the A', 'SAP never documented it', P(C.skipW - 0.1, 0.4), '#BFD8CB'); }
  else if (t < C.s7) { printHead(g, ['P = Position = line'], 300, 66, P(C.s6, 0.8), ['position', 'line']); tiles(g, 'VBAP', [1, 1, 0, P(C.pW, 0.5)], 470, { dim: [2], under: [[0, 1, 'sales doc', 1], [3, 3, 'item', P(C.pW + 0.3, 0.4)]] }); }
  else if (t < C.s8) { printHead(g, ['E = Einteilung', '= schedule line'], 300, 60, P(C.s7, 0.9), ['einteilung', 'schedule']); tiles(g, 'VBEP', [1, 1, P(C.eW, 0.5), 0], 520, { dim: [3], under: [[0, 1, 'sales doc', 1], [2, 2, 'schedule', P(C.eW + 0.3, 0.4)]] }); }
  else if (t < C.s9) { printHead(g, ['Same trick', 'for the rest'], 300, 64, P(C.s8, 0.8), ['same']);
    [['VBPA', 'PA = Partner', 'partners'], ['VBFA', 'FA = Fluss', 'document flow'], ['VBKD', 'KD = kaufmännische Daten', 'business data']].forEach(([c, d, e], i) => { const a = P(C.m[i] - 0.1, 0.4); if (a <= 0) return;
      g.save(); g.globalAlpha = clamp(a * 3); const y = 560 + i * 150; g.fillStyle = DARK; rr(g, 70, y, 940, 126, 18); g.fill(); g.strokeStyle = MINT; g.lineWidth = 4; g.stroke();
      txt(g, c, 110, y + 63, 54, { color: MINT, wt: 900, fam: 'JBMono' }); txt(g, d, 400, y + 44, 30, { color: '#FFFFFF', wt: 900 }); txt(g, e, 400, y + 88, 28, { color: '#BFD8CB', wt: 800 }); g.restore(); }); }
  else if (t < C.s10) { printHead(g, ['Read one you', 'never learned'], 300, 64, P(C.s9, 0.8), ['never']);
    if (t < C.lipW) tiles(g, 'LIKP', [P(C.liW, 0.4), P(C.liW + 0.1, 0.4), 0, P(C.likW, 0.4)], 520, { dim: [2], under: [[0, 1, 'delivery', P(C.liW + 0.3, 0.4)], [3, 3, 'head', P(C.likW + 0.3, 0.4)]] });
    else tiles(g, 'LIPS', [1, 1, P(C.lipW, 0.4), 0], 520, { dim: [3], under: [[0, 1, 'delivery', 1], [2, 2, 'items', P(C.lipW + 0.3, 0.4)]] }); }
  else if (t < C.s11) { g.save(); g.fillStyle = 'rgba(8,20,14,0.72)'; g.fillRect(0, 0, W, H); g.restore(); printHead(g, ['Senior tip:', 'S/4HANA'], 300, 64, P(C.s10, 0.8), ['s4hana']); status(g, seg(t, C.s10 + 0.3, C.s10 + 0.8), t); }
  else { g.save(); g.fillStyle = 'rgba(8,20,14,0.6)'; g.fillRect(0, 0, W, H); g.restore(); printHead(g, ['VB + the last letter', '= the part of the bill'], 300, 56, P(C.s11, 0.9), ['last', 'part']);
    chip(g, 1060, 'Delivery date: VBAP or VBEP?', P(C.quizW - 0.1, 0.4), MINT, DARK, 40); chip(g, 1200, 'Comment it', P(C.quizW + 0.6, 0.4), '#FFFFFF', DARK, 36);
    chip(g, 1360, 'Comment DECODE for the full cheat sheet', P(C.ctaW - 0.1, 0.4), RED, '#FFFFFF', 34); }
  vignette(g, 0.45); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
C.m = [];
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['tick', s.t0 + 0.6]]),
  ask: S(2, s => [['pop', s.t0 + 0.3]]),
  rote: S(3, s => { C.mixW = K(s, 'mix', 0.45); C.readW = Math.max(C.mixW + 1.2, K(s, 'read', 0.8, C.mixW)); C.gustW = C.readW - 0.3; return [['error', C.mixW + 0.2], ['soft', C.gustW], ['land', C.readW + 0.4]]; }),
  vb: S(4, s => { C.vbW = s.t0 + 0.3; C.saleW = Math.max(C.vbW + 0.6, K(s, 'sales', 0.45)); return [['snap', C.vbW], ['land', C.saleW]]; }),
  k: S(5, s => { C.skipW = K(s, 'skip', 0.1); C.kW = Math.max(C.skipW + 1.2, K(s, 'kopf', 0.4, C.skipW)); return [['tick', C.skipW], ['snap', C.kW], ['land', C.kW + 0.6]]; }),
  p: S(6, s => { C.pW = K(s, 'position', 0.1); return [['snap', C.pW], ['land', C.pW + 0.6]]; }),
  e: S(7, s => { C.eW = K(s, 'einteilung', 0.1); return [['snap', C.eW], ['land', C.eW + 0.6]]; }),
  more: S(8, s => { C.m = seqCues(s, ['partner', 'fluss', 'kauf'], 0.15, 0.7); return C.m.map(c => ['tick', c]); }),
  pay: S(9, s => { C.liW = K(s, 'lieferung', 0.3); C.likW = Math.max(C.liW + 0.8, K(s, 'head', 0.5, C.liW)); C.lipW = Math.max(C.likW + 1.2, K(s, 'lips', 0.8, C.likW)); C.payP = C.lipW - 0.6; return [['snap', C.liW], ['snap', C.likW], ['land', C.lipW]]; }),
  senior: S(10, s => { C.goneW = Math.max(s.t0 + 1.2, K(s, 'gone', 0.45)); return [['pop', s.t0 + 0.3], ['soft', C.goneW], ['land', C.goneW + 1.0]]; }),
  cta: S(11, s => { C.quizW = K(s, 'which', 0.1); C.ctaW = Math.max(C.quizW + 1.5, K(s, 'decode', 0.75, C.quizW)); return [['pop', C.quizW], ['pop', C.ctaW]]; }),
};
