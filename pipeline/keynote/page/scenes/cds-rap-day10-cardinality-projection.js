// CDS & RAP Mastery Day 10: cardinality and $projection (cinematic engine, 21 Dec 2026)
// CREATIVE DIRECTION: "The wallet". A wine-red leather pinboard wall with cyan stitching, one long wall the camera
// travels along. The analogy runs start to end: your wallet holds exactly ONE Aadhaar card [1..1], ZERO OR ONE passport
// [0..1] and ZERO TO MANY bank cards [0..*]; cardinality = how many rows can sit on the other side of a link.
// Places: wallet (left, analogy) -> material ledger (hook / break: M-100 printed three times because the path goes to
// three plants) -> stitched tag rail (three cardinalities) -> code card (trap: no brackets = treated as "to one", a ghost
// [0..1] glows red) -> back to the ledger (fix: the duplicate rows are CUT along a dashed line and drop away) -> ID card
// station (birth name MATNR vs name on the card "Material" = $projection.Material).
// Motion: headline = each line is PULLED UP out of a leather card slot; wrong = the duplicate rows are CUT along a dashed
// scissor line and the strip falls; entrance = cards SLIDE DOWN into wallet slots; emphasis = a cyan STITCH line sews
// itself around the key token; labels = stitched LEATHER TAGS; numbers = a FLIP counter.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const WINE = '#2A0F18', WINE2 = '#3B1522', LEA = '#5A2230', LEA2 = '#6E2B3B', CY_ = '#4FD8FF', CRM = '#F4ECDF', INK = '#1A1418', GRN = '#3FD58A', RED = '#FF5A5F', GOLD = '#E8C27A', PAPER = '#F7F1E6';
const C = {}, TAU = Math.PI * 2;
const FL = 330, WAL = -1650, LED = 0, TAGS = 1500, CODE = 2950, NAME = 4400;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'wl';

// ───────── world ─────────
function wall(g) { g.fillStyle = WINE2; g.fillRect(-3400, -2400, 10400, FL + 2400);
  g.strokeStyle = 'rgba(79,216,255,0.07)'; g.lineWidth = 3; g.setLineDash([18, 14]); for (let y = -2300; y < FL; y += 260) { g.beginPath(); g.moveTo(-3400, y); g.lineTo(7000, y); g.stroke(); } g.setLineDash([]);
  g.fillStyle = '#1A0910'; g.fillRect(-3400, FL, 10400, 1400); g.fillStyle = 'rgba(232,194,122,0.14)'; g.fillRect(-3400, FL, 10400, 8); }
function stitchRect(g, x, y, w, h, r, k = 1, col = CY_, lw = 4) {   // dashed stitch line that sews itself around (k = progress)
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = lw; g.setLineDash([14, 10]); const per = 2 * (w + h);
  g.lineDashOffset = 0; g.beginPath(); g.roundRect(x, y, w, h, r); g.save(); g.clip(); g.restore();
  // draw only a fraction of the perimeter: approximate with a clipped arc of length per*k
  const L = per * clamp(k); let left = L; const pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; g.beginPath(); g.moveTo(x, y);
  for (let i = 0; i < 4 && left > 0; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], d = Math.hypot(bx - ax, by - ay), u = Math.min(1, left / d); g.lineTo(ax + (bx - ax) * u, ay + (by - ay) * u); left -= d; }
  g.stroke(); g.restore(); }
function leather(g, x, y, w, h, col = LEA, r = 26) { lift(g, 16, 0.45); g.fillStyle = col; rr(g, x, y, w, h, r); g.fill(); flat(g);
  g.fillStyle = 'rgba(255,255,255,0.04)'; rr(g, x + 8, y + 8, w - 16, h * 0.45, r); g.fill(); stitchRect(g, x + 14, y + 14, w - 28, h - 28, r - 8, 1, 'rgba(79,216,255,0.55)', 3); }
function tag(g, x, y, plain, term, a, rot = 0, col = LEA2) {   // stitched leather tag: plain words big, term small
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 2.5); g.font = '900 34px InterTight';
  const w = Math.max(g.measureText(plain).width, term.length * 15) + 90; lift(g, 8, 0.4); g.fillStyle = col; rr(g, -w / 2, -48, w, 96, 14); g.fill(); flat(g);
  g.fillStyle = GOLD; g.beginPath(); g.arc(-w / 2 + 24, 0, 9, 0, TAU); g.fill(); g.fillStyle = WINE; g.beginPath(); g.arc(-w / 2 + 24, 0, 4, 0, TAU); g.fill();
  stitchRect(g, -w / 2 + 8, -40, w - 16, 80, 10, 1, 'rgba(79,216,255,0.7)', 2.5);
  txt(g, plain, 12, -12, 34, { color: CRM, align: 'center', wt: 900 }); txt(g, term, 12, 26, 22, { color: CY_, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function card(g, x, y, w, h, col, label, sub, a = 1) {   // a card sliding down into a wallet slot
  if (a <= 0) return; const dy = lerp(-260, 0, eo(clamp(a))); g.save(); g.globalAlpha = clamp(a * 3); lift(g, 10, 0.4); g.fillStyle = col; rr(g, x - w / 2, y - h / 2 + dy, w, h, 14); g.fill(); flat(g);
  g.fillStyle = 'rgba(255,255,255,0.25)'; rr(g, x - w / 2 + 18, y - h / 2 + dy + 18, 60, 44, 8); g.fill();
  txt(g, label, x - w / 2 + 96, y - 14 + dy, 28, { color: INK, wt: 900 }); if (sub) txt(g, sub, x - w / 2 + 96, y + 22 + dy, 20, { color: 'rgba(26,20,24,0.7)', wt: 800, fam: 'JBMono' }); g.restore(); }
function pocket(g, x, y, w, h) { g.fillStyle = 'rgba(0,0,0,0.28)'; rr(g, x - w / 2, y - h / 2, w, h, 16); g.fill(); g.fillStyle = LEA2; rr(g, x - w / 2, y + h * 0.1, w, h * 0.4, { lowerLeft: 16, lowerRight: 16 }); g.fill();
  g.save(); g.strokeStyle = 'rgba(79,216,255,0.5)'; g.lineWidth = 3; g.setLineDash([12, 9]); g.beginPath(); g.moveTo(x - w / 2 + 12, y + h * 0.1 + 10); g.lineTo(x + w / 2 - 12, y + h * 0.1 + 10); g.stroke(); g.restore(); }
function badge(g, x, y, s, col, a = 1, sc = 1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y); const k = back(clamp(a * 1.4), 1.6) * sc; g.scale(k, k);
  g.font = '900 40px JBMono'; const w = g.measureText(s).width + 40; g.fillStyle = INK; rr(g, -w / 2, -34, w, 68, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 4; g.stroke(); txt(g, s, 0, 2, 40, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function flip(g, x, y, label, val, prev, k, col) {   // flip counter: the number card flips over when the value changes
  const sh = Math.abs(Math.cos(clamp(k) * Math.PI)), v = k < 0.5 ? prev : val; lift(g, 10, 0.4); g.fillStyle = INK; rr(g, x - 250, y - 60, 500, 120, 16); g.fill(); flat(g);
  txt(g, label, x - 220, y, 34, { color: CRM, wt: 900 }); g.save(); g.translate(x + 160, y); g.scale(1, Math.max(0.05, sh)); g.fillStyle = col; rr(g, -56, -48, 112, 96, 10); g.fill(); txt(g, String(v), 0, 4, 66, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
const ROWS = [['M-100', '1000', 'Pune'], ['M-100', '1100', 'Chennai'], ['M-100', '1200', 'Delhi']];
function ledger(g, x, t, s) {   // the material list: s = {rows (0..3 visible), dup (0..1 red), cut (0..1), title}
  const w = 820, y0 = -600; lift(g, 18, 0.45); g.fillStyle = PAPER; rr(g, x - w / 2, y0, w, 820, 12); g.fill(); flat(g);
  g.fillStyle = WINE; rr(g, x - w / 2, y0, w, 86, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, 'Material list  ·  ZC_MaterialList', x - w / 2 + 30, y0 + 44, 28, { color: CRM, wt: 900 });
  txt(g, 'Material', x - w / 2 + 40, y0 + 130, 26, { color: '#7A5A62', wt: 900 }); txt(g, 'Plant', x - 60, y0 + 130, 26, { color: '#7A5A62', wt: 900 }); txt(g, 'City', x + 140, y0 + 130, 26, { color: '#7A5A62', wt: 900 });
  g.fillStyle = 'rgba(26,20,24,0.15)'; g.fillRect(x - w / 2 + 24, y0 + 156, w - 48, 3);
  ROWS.forEach((r, i) => { const a = clamp(s.rows - i); if (a <= 0) return; const yy = y0 + 210 + i * 96; let dy = 0, rot = 0, al = a;
    if (i > 0 && s.cut > 0) { const f = seg(s.cut, 0.35, 1); dy = f * f * 1400; rot = f * 0.5 * (i === 1 ? 1 : -0.6); al = a * (1 - seg(s.cut, 0.8, 1)); }
    g.save(); g.globalAlpha = al; g.translate(x, yy + dy); g.rotate(rot);
    if (i > 0 && s.dup > 0) { g.fillStyle = `rgba(255,90,95,${0.18 * s.dup})`; g.fillRect(-w / 2 + 24, -40, w - 48, 80); }
    const ty = lerp(-30, 0, eo(clamp(a * 1.5)));
    txt(g, r[0], -w / 2 + 40, ty, 40, { color: i > 0 && s.dup > 0 ? '#C2343A' : INK, wt: 900, fam: 'JBMono' }); txt(g, r[1], -60, ty, 40, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, r[2], 140, ty, 36, { color: INK, wt: 800 }); g.restore(); });
  if (s.cut > 0 && s.cut < 0.6) { const k = seg(s.cut, 0, 0.35), yy = y0 + 210 + 48; g.save(); g.strokeStyle = '#2A1A20'; g.lineWidth = 4; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(x - w / 2 + 10, yy); g.lineTo(x - w / 2 + 10 + k * (w - 20), yy); g.stroke(); g.setLineDash([]);
    scissors(g, x - w / 2 + 10 + k * (w - 20), yy, t); g.restore(); }
  flip(g, x, y0 + 690, 'Materials counted', s.count, s.prevCount, s.flipK, s.count > 1 ? RED : GRN); }
function scissors(g, x, y, t) { const o = Math.abs(Math.sin(t * 22)) * 0.35; g.save(); g.translate(x, y); g.strokeStyle = '#D8DDE2'; g.lineWidth = 9; g.lineCap = 'round';
  [o, -o].forEach((a, i) => { g.save(); g.rotate(a); g.beginPath(); g.moveTo(-10, 0); g.lineTo(60, 0); g.stroke(); g.fillStyle = 'transparent'; g.beginPath(); g.arc(-34, i ? 16 : -16, 18, 0, TAU); g.stroke(); g.restore(); }); g.restore(); }
const KW = /^(define|view|entity|as|select|from|key|association|to|on|and)$/;
function codeCard(g, x, y, title, lines, o = {}) {   // cream code card on a leather backing
  const w = o.w || 900, h = 112 + lines.length * 58; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  leather(g, -w / 2 - 26, -h / 2 - 26, w + 52, h + 52, LEA, 22); g.fillStyle = PAPER; rr(g, -w / 2, -h / 2, w, h, 12); g.fill();
  g.fillStyle = WINE; rr(g, -w / 2, -h / 2, w, 62, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, title, -w / 2 + 26, -h / 2 + 32, 26, { color: GOLD, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 104 + i * 58; let xx = -w / 2 + 30; const px = o.px || 29; g.font = `700 ${px}px JBMono`;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; const hot = o.hot && o.hot(i, tk); const ghost = tk.startsWith('§');
      const s2 = ghost ? tk.slice(1) : tk; const tw = (g.font = `700 ${px}px JBMono`, g.measureText(s2).width);
      if (hot) { g.save(); g.fillStyle = `rgba(79,216,255,${0.18 * hot})`; rr(g, xx - 8, yy - 26, tw + 16, 52, 8); g.fill(); g.restore(); stitchRect(g, xx - 12, yy - 30, tw + 24, 60, 10, hot, '#1F8FB8', 3.5); }
      const col = ghost ? (o.ghostCol || RED) : /\[|\]/.test(tk) ? '#0E7FA8' : tk.includes('$projection') ? '#0E7FA8' : tk.includes('_Plant') || tk.includes('_Text') || tk.includes('_Type') ? '#A2264B' : KW.test(tk) ? '#2C5BB8' : INK;
      if (ghost) { const ga = o.ghostA ?? 1; if (ga > 0) { g.save(); g.globalAlpha *= ga; txt(g, s2, xx, yy, px, { color: col, fam: 'JBMono', wt: 900 }); g.strokeStyle = col; g.lineWidth = 2; g.setLineDash([6, 5]); g.strokeRect(xx - 4, yy - 22, tw + 8, 44); g.restore(); } }
      else txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); xx += tw; }); });
  g.restore(); }
function idCard(g, x, y, k, t) {   // birth name vs the name on the card
  lift(g, 16, 0.45); g.fillStyle = '#EAF7FB'; rr(g, x - 400, y - 150, 800, 300, 22); g.fill(); flat(g); g.fillStyle = WINE; rr(g, x - 400, y - 150, 800, 64, { upperLeft: 22, upperRight: 22 }); g.fill();
  txt(g, 'FIELD ID CARD', x - 370, y - 118, 26, { color: GOLD, wt: 900, ls: 3 }); g.fillStyle = '#B9D5DE'; rr(g, x - 370, y - 66, 160, 190, 14); g.fill();
  g.fillStyle = '#7FA6B3'; g.beginPath(); g.arc(x - 290, y - 10, 38, 0, TAU); g.fill(); rr(g, x - 350, y + 40, 120, 70, 30); g.fill();
  txt(g, 'Birth name', x - 180, y - 50, 24, { color: '#5A6A72', wt: 800 }); txt(g, 'matnr', x - 180, y - 10, 38, { color: '#5A6A72', wt: 800, fam: 'JBMono' });
  if (k > 0) { g.strokeStyle = '#5A6A72'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 186, y - 10); g.lineTo(x - 186 + 130 * clamp(k * 2), y - 10); g.stroke(); }
  txt(g, 'Name on the card', x - 180, y + 44, 24, { color: '#0E7FA8', wt: 900 }); g.save(); g.globalAlpha = clamp(k * 2); txt(g, 'Material', x - 180, y + 88, 46, { color: INK, wt: 900, fam: 'JBMono' }); g.restore();
  stitchRect(g, x - 196, y + 50, 300, 76, 10, seg(k, 0.4, 1)); }

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each line is pulled up out of a leather card slot
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.22, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 50, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(42,15,24,0.93)'; rr(g, x0, y0, bw, bh, 18); g.fill(); stitchRect(g, x0 + 10, y0 + 10, bw - 20, bh - 20, 12, 1, 'rgba(79,216,255,0.6)', 3);
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.16, t0 + i * 0.16 + 0.38)), base = y0 + 25 + lh * (i + 1);
    g.fillStyle = 'rgba(0,0,0,0.55)'; rr(g, CX - bw / 2 + 40, base - 6, bw - 80, 10, 5); g.fill();   // the slot
    g.save(); g.beginPath(); g.rect(x0, base - lh - 4, bw, lh); g.clip(); let x = CX - g.measureText(l).width / 2; const yy = base - lh / 2 + lerp(lh, 0, k);
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w$.\[\]*]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? CY_ : CRM, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore(); });
  g.restore(); }
function bubble(g, x, y, s, a, w = 780, tail = 1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(42,15,24,0.94)'; rr(g, x - 238, y - 74, 476, 148, 16); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 26 + i * 50, i ? 26 : 34, { color: i ? CRM : col, align: 'center', wt: 900, fam: i ? 'InterTight' : 'JBMono' })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: LED, y: -180, dolly: -0.04, rot: 0.008 }], [C.s2 - 0.25, { x: LED, y: -190, dolly: 0.06, rot: 0 }, 'i'],
    [C.s2 + 0.9, { x: WAL + 150, y: -200, dolly: -0.08 }, 'o'], [C.s3 - 0.25, { x: WAL + 110, y: -210, dolly: -0.03 }, 'lin'],
    [C.s3 + 1.0, { x: LED, y: -190, dolly: -0.06, rot: -0.008 }, 'io'], [C.s4 - 0.2, { x: LED, y: -190, dolly: -0.02, rot: -0.008 }, 'lin'],
    [C.s4 + 0.8, { x: LED + 30, y: -210, dolly: 0.0, rot: 0.01 }, 'o'], [C.s5 - 0.2, { x: LED + 30, y: -215, dolly: 0.03, rot: 0.01 }, 'lin'],
    [C.s5 + 1.1, { x: TAGS, y: -200, dolly: -0.1, rot: 0 }, 'io'], [C.s6 - 0.2, { x: TAGS, y: -210, dolly: -0.06 }, 'lin'],
    [C.s6 + 1.0, { x: CODE, y: -260, dolly: -0.02, rot: -0.01 }, 'io'], [C.s7 - 0.2, { x: CODE, y: -260, dolly: 0.05, rot: -0.01 }, 'lin'],
    [C.s7 + 1.4, { x: LED, y: -190, dolly: -0.14, rot: 0 }, 'io'], [C.s8 - 0.2, { x: LED, y: -190, dolly: -0.1 }, 'lin'],
    [C.s8 + 1.5, { x: NAME, y: -230, dolly: -0.08, rot: 0.008 }, 'io'], [C.s9 - 0.2, { x: NAME, y: -230, dolly: 0.02, rot: 0.008 }, 'lin'],
    [C.s9 + 1.8, { x: 750, y: -330, dolly: -0.85, rot: 0 }, 'io'], [C.end, { x: 750, y: -340, dolly: -0.9 }]];
  const cam = camAt(keys, t);
  g.fillStyle = WINE; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 240, r: 1500, warm: 'rgba(255,214,190,0.12)' });
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#200A12'; g2.fillRect(-4200, -2800, 13000, 3400); g2.fillStyle = 'rgba(79,216,255,0.05)'; for (let x = -4200; x < 9000; x += 420) g2.fillRect(x, -2800, 6, 3400); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { wall(g2);
    // ── wallet (analogy)
    leather(g2, WAL - 400, -640, 800, 900, LEA, 34); txt(g2, 'MY WALLET', WAL, -590, 28, { color: GOLD, align: 'center', wt: 900, ls: 4 });
    [[-430, 'Aadhaar card', 'exactly one', '#F2D27A', '[1..1]', C.aadW], [-170, 'Passport', 'zero or one', '#8FD0E6', '[0..1]', C.passW], [90, 'Bank cards', 'zero to many', '#FFB4B8', '[0..*]', C.bankW]].forEach(([yy, nm, sub, col, b, w], i) => {
      pocket(g2, WAL, yy + 40, 700, 200); const a = t > (w ?? 99) ? seg(t, w, w + 0.5) : 0;
      if (i === 2) { [0, 1, 2].forEach(j => card(g2, WAL - 60 + j * 40, yy + 10 - j * 14, 520, 150, j === 2 ? col : ['#FFD6A0', '#C4B5FD'][j], j === 2 ? nm : '', j === 2 ? sub : '', clamp(a * 1.6 - j * 0.3))); }
      else if (i === 1) { g2.save(); g2.strokeStyle = 'rgba(143,208,230,0.6)'; g2.lineWidth = 3; g2.setLineDash([10, 8]); g2.strokeRect(WAL - 260, yy - 65, 520, 150); g2.restore(); card(g2, WAL, yy + 10, 520, 150, col, nm, sub, a); }
      else card(g2, WAL, yy + 10, 520, 150, col, nm, sub, a);
      badge(g2, WAL + 300, yy - 60, b, CY_, a > 0 ? seg(t, w + 0.3, w + 0.7) : 0, 0.8); });
    // ── ledger (hook, break, term, fix)
    const fix = t > C.cutW ? seg(t, C.cutW, C.cutW + 1.6) : 0, inBreak = t > C.s3 && t < C.s4;
    const rows = t < C.s3 ? 3 : inBreak ? 1 + 2 * seg(t, C.threeW - 0.3, C.threeW + 0.5) : 3;
    const count = fix > 0 ? 1 : (t < C.s3 || t >= C.threeW + 0.3) ? 3 : 1, prev = fix > 0 ? 3 : 1;
    const flipK = fix > 0 ? seg(fix, 0.7, 0.9) : inBreak ? seg(t, C.threeW + 0.3, C.threeW + 0.6) : 1;
    ledger(g2, LED, t, { rows, dup: fix > 0.6 ? 0 : 1, cut: fix, count, prevCount: prev, flipK });
    // path token above the ledger + the threads to three plants
    const pa = t > C.s3 ? seg(t, C.pathW, C.pathW + 0.5) : 1; tag(g2, LED + 250, -720, 'Path to plants', '_Plant.werks', pa * (fix > 0.8 ? 0.35 : 1), 0.02);
    const bk = t > C.cardW ? seg(t, C.cardW, C.cardW + 0.5) : 0; badge(g2, LED - 250, -730, '[min..max]', CY_, bk * (t < C.s8 ? 1 : 0.4), 1);
    if (fix > 0.6) tag(g2, LED, 340 - 120, 'One row per material', 'expose _Plant, no path', seg(fix, 0.6, 0.9), -0.01, '#245A44');
    // ── tag rail: three cardinalities
    g2.fillStyle = GOLD; g2.fillRect(TAGS - 470, -660, 940, 12);
    [[-470, '[0..1]', '_Text', 'Text in my language', 'at most one row', C.langW, 1], [-170, '[0..*]', '_Plant', 'Plants', 'zero to many rows', C.plantW, 3], [130, '[1..1]', '_Type', 'Material type', 'exactly one row', C.typeW, 1]].forEach(([yy, b, nm, plain, sub, w, n]) => {
      const a = t > (w ?? 99) ? seg(t, w, w + 0.5) : 0; if (a <= 0) return; g2.save(); g2.globalAlpha = clamp(a * 2); const sw = Math.sin(t * 2 + yy) * 0.01 * (1 - a) ;
      g2.translate(TAGS, yy + lerp(-80, 0, eo(a))); g2.rotate(sw); g2.strokeStyle = GOLD; g2.lineWidth = 4; g2.beginPath(); g2.moveTo(0, -150 - (yy + 470)); g2.lineTo(0, -110); g2.stroke();
      leather(g2, -430, -110, 860, 220, LEA2, 22); badge(g2, -260, -30, b, CY_, 1, 1.05); txt(g2, plain, -100, -44, 38, { color: CRM, wt: 900 }); txt(g2, nm + '  ·  ' + sub, -100, 6, 24, { color: CY_, wt: 800, fam: 'JBMono' });
      for (let j = 0; j < n; j++) { g2.fillStyle = n > 1 ? '#FFB4B8' : '#F2D27A'; rr(g2, -100 + j * 70, 44, 56, 36, 6); g2.fill(); }
      if (n === 1 && b === '[0..1]') { g2.strokeStyle = 'rgba(244,236,223,0.5)'; g2.lineWidth = 3; g2.setLineDash([6, 5]); g2.strokeRect(-30, 44, 56, 36); g2.setLineDash([]); }
      g2.restore(); });
    // ── code card (trap)
    const fixedCode = t > C.cutW;
    codeCard(g2, CODE, -330, 'BASE VIEW  ·  NO BRACKETS', ['define view entity ZI_Material', '  as select from mara', fixedCode ? '  association [0..*] to marc as _Plant' : '  association §[0..1] to marc as _Plant', '    on $projection.Material = _Plant.matnr'],
      { w: 940, px: 28, ghostA: t > C.trapW ? 0.55 + 0.45 * Math.sin(t * 7) : 0, hot: (i, tk) => (fixedCode && i === 2 && tk === '[0..*]') ? 1 : 0 });
    const tr = t > C.trapW ? seg(t, C.trapW + 0.3, C.trapW + 0.8) : 0; tag(g2, CODE - 230, 110, 'Treated as to one', 'default [0..1]', tr, -0.02, '#6A1F2A'); tag(g2, CODE + 250, 110, 'Data: 3 plants', 'no error, no warning at runtime', t > C.errW ? seg(t, C.errW, C.errW + 0.4) : 0, 0.02, '#6A1F2A');
    // ── ID card station ($projection)
    const pk = t > C.renW ? seg(t, C.renW, C.renW + 0.9) : 0;
    codeCard(g2, NAME, -470, 'ZI_Material', ['association [0..*] to marc as _Plant', '  on $projection.Material = _Plant.matnr', '{ key matnr as Material,', '      _Plant }'],
      { w: 940, px: 28, hot: (i, tk) => (i === 1 && tk === '$projection.Material' && t > C.projW ? seg(t, C.projW, C.projW + 0.8) : 0) || (i === 2 && tk === 'Material,' && pk > 0 ? pk : 0) });
    idCard(g2, NAME, 110, pk, t);
    // ── fresher (asker) beside the wallet
    const pose = t < C.s3 ? (t < C.aadW ? 'shrug' : 'point') : 'cheer', mood = t < C.aadW ? 'think' : 'neutral';
    if (t < C.s3 + 1.2) actor(g2, WAL + 560, FL - 170, 1.25, t, 'intern', SEED(), { pose, mood, look: -1, talk: t > C.s2 && t < C.s2 + 2.2 });
  });
  layer(g, cam, 0.62, g2 => { g2.strokeStyle = 'rgba(79,216,255,0.35)'; g2.lineWidth = 10; g2.setLineDash([40, 30]); [[-1800, 900], [900, 1000], [3600, 950]].forEach(([x, y]) => { g2.beginPath(); g2.moveTo(x - 900, y + 300); g2.bezierCurveTo(x - 300, y - 150, x + 300, y - 150, x + 900, y + 300); g2.stroke(); }); g2.setLineDash([]); }, { dof: 0.7 });   // foreground stitch threads, blurred
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['One material.', 'Three rows.'], 150, 84, t, -1, ['three']);
  else if (t < C.s3) { headline(g, ['Why does my list', 'show doubles?'], 150, 76, t, C.s2, ['doubles']); bubble(g, CX - 40, 470, 'Why does my list show doubles?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 760, 1); }
  else if (t < C.s4) headline(g, ['3 plants =', '3 rows'], 150, 84, t, C.s3, ['3']);
  else if (t < C.s5) { headline(g, ['How many rows on', 'the other side?'], 150, 74, t, C.s4, ['rows']); tag(g, CX, 1430, 'Rows on the other side of a link', 'cardinality [min..max]', seg(t, C.cardW - 0.1, C.cardW + 0.4), -0.01); }
  else if (t < C.s6) headline(g, ['Three kinds', 'of links'], 150, 80, t, C.s5, ['three']);
  else if (t < C.s7) { headline(g, ['The trap:', 'no brackets'], 150, 80, t, C.s6, ['trap']); vs(g, 560, seg(t, C.errW - 0.2, C.errW + 0.4), ['no brackets', 'to one assumed, data has 3'], ['[0..*]', 'says what the data is']); }
  else if (t < C.s8) headline(g, ['Say [0..*].', 'Keep paths out.'], 150, 78, t, C.s7, ['[0..*].']);
  else if (t < C.s9) { headline(g, ['$projection', '= the new name'], 150, 80, t, C.s8, ['$projection']); }
  else { headline(g, ['Cardinality: how many', '$projection: new name'], 150, 68, t, C.s9, ['cardinality:', '$projection:']);
    chip(g, 1180, 'Default cardinality? Comment it', seg(t, C.cmW - 0.1, C.cmW + 0.4), CY_, INK, 32);
    chip(g, 1290, 'Day 11 tomorrow 10 AM: CDS parameters', seg(t, C.nextW - 0.1, C.nextW + 0.4), CRM, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.aadW = K(s, 'aadhaar', 0.45); C.passW = Math.max(C.aadW + 0.9, K(s, 'passport', 0.6, C.aadW)); C.bankW = Math.max(C.passW + 0.9, K(s, 'bank', 0.75, C.passW)); return [['pop', s.t0 + 0.2], ['tick', C.aadW], ['tick', C.passW], ['tick', C.bankW]]; }),
  break: S(3, s => { C.pathW = K(s, 'path', 0.25); C.threeW = Math.max(C.pathW + 1.0, K(s, 'three', 0.6, C.pathW)); return [['tick', C.pathW], ['error', C.threeW + 0.3]]; }),
  term: S(4, s => { C.cardW = Math.max(s.t0 + 1.2, K(s, 'cardinality', 0.5)); return [['land', C.cardW]]; }),
  compare: S(5, s => { C.langW = K(s, 'language', 0.15); C.plantW = Math.max(C.langW + 0.9, K(s, 'plants', 0.4, C.langW)); C.typeW = Math.max(C.plantW + 0.9, K(s, 'type', 0.65, C.plantW)); return [['tick', C.langW], ['tick', C.plantW], ['tick', C.typeW]]; }),
  trap: S(6, s => { C.trapW = K(s, 'brackets', 0.2); C.errW = Math.max(C.trapW + 1.4, K(s, 'error', 0.7, C.trapW)); return [['error', C.trapW + 0.3], ['tick', C.errW]]; }),
  fix: S(7, s => { C.cutW = Math.max(s.t0 + 1.5, K(s, 'row', 0.35)); return [['snap', C.cutW + 0.3], ['land', C.cutW + 1.2]]; }),
  projection: S(8, s => { C.renW = K(s, 'renamed', 0.3); C.projW = Math.max(C.renW + 1.2, K(s, 'condition', 0.55, C.renW)); return [['tick', C.renW], ['land', C.projW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.5); C.nextW = Math.max(C.cmW + 0.8, K(s, 'eleven', 0.65, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
