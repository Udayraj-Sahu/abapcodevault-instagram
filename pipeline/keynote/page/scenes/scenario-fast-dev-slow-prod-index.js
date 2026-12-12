// Real project scenario: fast in test, 20 minutes in production, same code (cinematic engine, 12 Dec 2026)
// CREATIVE DIRECTION: "The library with no catalogue". A table is a library; a row is a book. The TEST system is a tiny
// branch library with one shelf, the PRODUCTION system a huge hall with 40 million books. A SELECT on a non-key field
// sends the librarian (with a lantern) down every aisle: a full table scan, her footprints are the ST05 trace. A secondary
// index is a catalogue cabinet; its drawer order (field order) decides whether it helps.
// Art: ember-brown night hall, honey wood shelves with coloured spines, brass lamps, cream catalogue cards, mint for the fix.
// Motion: headlines TYPE ON letter by letter with a blinking cursor; the junior's guess is ERASED by an eraser sweep that
// leaves crumbs; books SLIDE OUT spine first; emphasis = a HIGHLIGHTER sweep; labels = CATALOGUE CARDS with a red top rule;
// numbers = a STOPWATCH whose hand sweeps.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const EMB = '#1C0F0A', EMB2 = '#2B1810', WOOD = '#8A5A33', WOOD2 = '#6A4226', CREAM = '#F5EBDA', MINT = '#2EE6A6', RED = '#FF5A4E', AMB = '#FFB547', INK = '#1A0F0A', MUTE = '#A88D7A';
const C = {}, TAU = Math.PI * 2;
const FL = 420, DEV = -1500, HALL0 = -560, CAB = -380, AISLE = 340, NA = 8;
const SPINES = ['#C8553D', '#E9B44C', '#4F9D8C', '#7A6BB0', '#D97B54', '#5B8BC9', '#B5495B', '#9BB65A'];

// ───────── world ─────────
function night(g, cam) { g.fillStyle = EMB; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.5, g2 => { g2.fillStyle = EMB2; for (let i = -9; i < 12; i++) { g2.beginPath(); g2.moveTo(i * 380, FL); g2.lineTo(i * 380, -900); g2.arc(i * 380 + 150, -900, 150, Math.PI, 0); g2.lineTo(i * 380 + 300, FL); g2.fill(); }
    g2.fillStyle = 'rgba(255,181,71,0.18)'; for (let i = -9; i < 12; i++) { g2.beginPath(); g2.arc(i * 380 + 150, -600, 46, 0, TAU); g2.fill(); } }, { dof: 0.4 }); }
function floor(g) { g.fillStyle = '#140A06'; g.fillRect(-3600, FL, 7600, 1600); g.fillStyle = 'rgba(255,181,71,0.07)'; for (let x = -3600; x < 4000; x += 120) g.fillRect(x, FL, 60, 1600); }
function shelf(g, x, h = 760, seed = 1, pull = -1, pk = 0) { lift(g, 16, 0.45); g.fillStyle = WOOD2; g.fillRect(x - 130, FL - h, 260, h); flat(g); g.fillStyle = WOOD; g.fillRect(x - 120, FL - h + 10, 240, h - 20);
  const rows = Math.floor((h - 40) / 120); for (let r = 0; r < rows; r++) { const y = FL - h + 30 + r * 120; g.fillStyle = WOOD2; g.fillRect(x - 120, y + 96, 240, 12);
    for (let b = 0; b < 9; b++) { const id = (seed * 7 + r * 5 + b * 3) % 8, bw = 20 + ((seed + b * 13 + r) % 3) * 4, bx = x - 108 + b * 26, bh = 70 + ((b * 17 + r * 7 + seed) % 22);
      const out = (pull === r * 9 + b) ? pk * 46 : 0; g.fillStyle = SPINES[id]; g.fillRect(bx, y + 96 - bh + (out ? -out * 0.2 : 0), bw, bh); if (out) { g.fillStyle = 'rgba(46,230,166,0.6)'; g.fillRect(bx - 4, y + 96 - bh - 10, bw + 8, 6); } } } }
function sign(g, x, y, s, col, w) { lift(g, 10); g.fillStyle = col; rr(g, x - w / 2, y - 40, w, 80, 14); g.fill(); flat(g); txt(g, s, x, y + 2, 34, { color: INK, align: 'center', wt: 900, ls: 2 }); }
function devBranch(g) { lift(g, 20); g.fillStyle = '#3A2216'; rr(g, DEV - 330, FL - 980, 660, 980, 30); g.fill(); flat(g); shelf(g, DEV, 600, 3); sign(g, DEV, FL - 900, 'TEST · 2,000 BOOKS', AMB, 520); }
function hall(g, t) { lift(g, 26); g.fillStyle = '#2E1A11'; g.fillRect(HALL0, FL - 1120, AISLE * NA + 300, 1120); flat(g);
  const sa = clamp((-(C.camD ?? -1) - 0.45) * 3); if (sa > 0) { g.save(); g.globalAlpha = sa; sign(g, HALL0 + 760, FL - 1040, 'PRODUCTION · 40 MILLION BOOKS', RED, 760); g.restore(); }
  for (let i = 0; i < NA; i++) shelf(g, HALL0 + 360 + i * AISLE, 860, i + 5, C.pullA === i ? C.pullB : -1, C.pullK || 0); }
function cabinet(g, x, on, labels, open = -1, ok = 0) { if (on <= 0) return; g.save(); g.globalAlpha = clamp(on * 2); const y0 = FL - 520 + (1 - eo(on)) * 200;
  lift(g, 18); g.fillStyle = '#5B3A22'; rr(g, x - 140, y0, 280, 520, 14); g.fill(); flat(g);
  labels.forEach((l, i) => { const yy = y0 + 20 + i * 122, dx = i === open ? eo(ok) * 60 : 0; g.fillStyle = i === open ? '#E7C38A' : '#C9A06A'; rr(g, x - 120 + dx, yy, 240, 104, 8); g.fill();
    g.fillStyle = CREAM; rr(g, x - 70 + dx, yy + 20, 140, 44, 4); g.fill(); txt(g, l, x + dx, yy + 43, 22, { color: INK, align: 'center', fam: 'JBMono', wt: 900 }); g.fillStyle = '#3A2414'; rr(g, x - 20 + dx, yy + 74, 40, 14, 7); g.fill(); });
  g.restore(); }
function librarian(g, x, t, walking, lamp = 1) { const bob = walking ? Math.abs(Math.sin(t * 9)) * 9 : 0, y = FL - bob;
  g.fillStyle = '#3B2A3F'; g.fillRect(x - 22, y - 120, 16, 120); g.fillRect(x + 6, y - 120, 16, 120); g.fillStyle = '#4F9D8C'; rr(g, x - 44, y - 270, 88, 160, 26); g.fill();
  g.fillStyle = '#8D5B3C'; g.beginPath(); g.arc(x, y - 306, 34, 0, TAU); g.fill(); g.fillStyle = '#16100C'; g.beginPath(); g.arc(x, y - 316, 34, Math.PI, TAU); g.fill(); g.beginPath(); g.arc(x - 28, y - 300, 14, 0, TAU); g.fill();
  if (lamp) { g.save(); const gr = g.createRadialGradient(x + 60, y - 200, 0, x + 60, y - 200, 220); gr.addColorStop(0, 'rgba(255,181,71,0.45)'); gr.addColorStop(1, 'rgba(255,181,71,0)'); g.fillStyle = gr; g.fillRect(x - 200, y - 420, 520, 440); g.restore();
    g.fillStyle = AMB; rr(g, x + 46, y - 230, 30, 40, 6); g.fill(); } }
function footprints(g, x0, x1, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,90,78,0.7)'; for (let x = x0, i = 0; x < x1; x += 46, i++) { g.beginPath(); g.ellipse(x, FL + 30 + (i % 2) * 26, 14, 8, 0, 0, TAU); g.fill(); } g.restore(); }

// ───────── overlays ─────────
function typed(g, lines, y0, px, k0, t, hot = [], cps = 26) {   // typewriter with a blinking cursor
  g.save(); let used = 0; const total = lines.join('').length;
  lines.forEach((l, i) => { const n = Math.max(0, Math.min(l.length, Math.floor((t - k0) * cps) - used)); used += l.length; if (n <= 0 && k0 > -1) return; const y = y0 + i * px * 1.2;
    const vis = k0 <= -1 ? l : l.slice(0, n); g.font = `900 ${px}px InterTight`; const full = g.measureText(l).width; let x = CX - full / 2;
    vis.split(/(\s+)/).forEach(w => { if (!w) return; const on = hot.includes(w.toLowerCase().replace(/[^\w.]/g, '')); txt(g, w, x, y, px, { color: on ? MINT : CREAM, wt: 900 }); x += g.measureText(w).width; });
    const typing = k0 > -1 && n < l.length && n > 0, last = i === lines.length - 1 && (k0 <= -1 || n === l.length);
    if ((typing || last) && Math.floor(t * 2.4) % 2 === 0) { g.fillStyle = MINT; g.fillRect(x + 8, y - px * 0.42, 8, px * 0.84); } });
  g.restore(); }
function card(g, x, y, w, h, title, a, o = {}) {   // catalogue card: cream, red top rule, punched hole
  if (a <= 0) return false; g.save(); g.globalAlpha *= clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 2))) * 50); lift(g, 16, 0.45); g.fillStyle = CREAM; rr(g, x, y, w, h, 12); g.fill(); flat(g);
  g.fillStyle = o.col || RED; g.fillRect(x, y + 70, w, 4); g.fillStyle = 'rgba(26,15,10,0.12)'; for (let yy = y + 120; yy < y + h - 20; yy += 46) g.fillRect(x + 24, yy, w - 48, 2);
  g.fillStyle = EMB; g.beginPath(); g.arc(x + w / 2, y + h - 26, 12, 0, TAU); g.fill(); txt(g, title, x + 30, y + 40, 30, { color: o.col || RED, wt: 900, ls: 2 }); return true; }
function cardEnd(g) { g.restore(); }
function eraser(g, x, y, w, h, k) { if (k <= 0) return; const ex = x + w * eio(k); g.save(); g.fillStyle = EMB; g.fillRect(x - 10, y - 10, ex - x + 10, h + 20);
  g.fillStyle = 'rgba(245,235,218,0.6)'; for (let i = 0; i < 26; i++) { const px = x + ((i * 67) % Math.max(1, ex - x)), py = y + h + 10 + ((i * 29) % 50) * (k); g.fillRect(px, py, 8, 5); }
  if (k < 1) { g.translate(ex, y + h / 2); g.rotate(-0.25); lift(g, 10); g.fillStyle = '#F28AA0'; rr(g, -60, -60, 120, 120, 14); g.fill(); g.fillStyle = '#5B8BC9'; g.fillRect(-60, -60, 120, 44); flat(g); } g.restore(); }
function hilite(g, x, y, w, h, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(46,230,166,0.55)'; g.fillRect(x, y, w * eo(k), h); g.restore(); }
function stopwatch(g, x, y, r, label, secs, maxS, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 14); g.fillStyle = CREAM; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); flat(g);
  g.fillStyle = CREAM; rr(g, x - 18, y - r - 34, 36, 30, 6); g.fill(); g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.arc(x, y, r - 14, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(secs / maxS)); g.stroke();
  const ang = -Math.PI / 2 + TAU * ((secs / maxS) % 1); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang) * (r - 34), y + Math.sin(ang) * (r - 34)); g.stroke();
  txt(g, label, x, y + r + 50, 36, { color: col, align: 'center', wt: 900, ls: 2 }); g.restore(); }
function pill(g, s, x, y, col, a, px = 34) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 2, px, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function bubble(g, x, y, s, a, w) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -64, w, 128, 30); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 60, 56); g.lineTo(-w / 2 + 20, 116); g.lineTo(-w / 2 + 120, 60); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const A = i => HALL0 + 360 + i * AISLE;
  const keys = [[0, { x: 300, y: -40, dolly: -0.62 }], [C.s2 - 0.1, { x: 320, y: -50, dolly: -0.56 }, 'lin'],
    [C.s2 + 1.4, { x: -780, y: -60, dolly: -0.95, rot: 0.01 }, 'io'], [C.s3 - 0.3, { x: -700, y: -60, dolly: -0.9, rot: -0.008 }, 'lin'],
    [C.s3 + 1.0, { x: A(1), y: 0, dolly: -0.2 }, 'io'], [C.s4 - 0.2, { x: A(2), y: 0, dolly: -0.16 }, 'lin'],
    [C.s4 + 4.0, { x: A(6), y: -20, dolly: -0.36, rot: -0.012 }, 'lin'], [C.s5 - 0.2, { x: A(7), y: -20, dolly: -0.4, rot: 0.012 }, 'lin'],
    [C.s5 + 1.2, { x: 500, y: -200, dolly: -1.15 }, 'o'], [C.s6 - 0.3, { x: 520, y: -210, dolly: -1.1 }],
    [C.s6 + 1.2, { x: CAB + 140, y: 40, dolly: 0.02, rot: 0.01 }, 'io'], [C.s7 - 0.3, { x: A(3) - 80, y: 30, dolly: -0.12 }, 'io'],
    [C.s7 + 1.0, { x: CAB + 160, y: 30, dolly: 0.12, rot: -0.014 }, 'io'], [C.s8 - 0.3, { x: CAB + 120, y: 20, dolly: 0.16, rot: 0.01 }, 'lin'],
    [C.s8 + 1.6, { x: 0, y: -180, dolly: -1.2, rot: 0 }, 'o'], [C.end, { x: -20, y: -190, dolly: -1.26 }]];
  const cam = camAt(keys, t); C.camD = cam.dolly;
  night(g, cam); keyLight(g, { x: 200, y: 160, r: 1500, warm: 'rgba(255,181,71,0.14)' });
  // librarian path: walks every aisle in the scan shot; straight to one shelf after the index
  let lx = A(0) - 150, walking = false; C.pullA = -1;
  if (t >= C.s4 && t < C.s5 + 0.5) { lx = lerp(A(0) - 150, A(7) + 120, seg(t, C.s4 + 0.3, C.s5 - 0.2)); walking = t < C.s5 - 0.2; }
  else if (t >= C.s5 + 0.5 && t < C.s7) { lx = t < C.fixW ? A(7) + 120 : lerp(CAB + 200, A(3) - 160, eio(seg(t, C.fixW + 1.0, C.fixW + 2.2))); walking = t > C.fixW + 1.0 && t < C.fixW + 2.2;
    if (t > C.fixW + 2.2) { C.pullA = 3; C.pullB = 13; C.pullK = seg(t, C.fixW + 2.2, C.fixW + 2.7); } }
  else if (t >= C.s7) { lx = CAB + 220; }
  const cabOn = seg(t, C.idxW - 0.3, C.idxW + 0.5);
  const trapLab = t >= C.s7 && t < C.flipW ? ['ERDAT 2019', 'ERDAT 2021', 'ERDAT 2023', 'ERDAT 2025'] : ['KUNNR A-F', 'KUNNR G-M', 'KUNNR N-S', 'KUNNR T-Z'];
  layer(g, cam, 1, g2 => { floor(g2); devBranch(g2); hall(g2, t); footprints(g2, A(0) - 150, lx, seg(t, C.s4 + 0.3, C.s4 + 0.8) * (1 - seg(t, C.s6, C.s6 + 0.6)));
    cabinet(g2, CAB, cabOn, trapLab, t >= C.s6 && t < C.s7 ? 2 : (t >= C.flipW ? 0 : -1), t >= C.s6 && t < C.s7 ? seg(t, C.fixW + 0.3, C.fixW + 0.9) : seg(t, C.flipW + 0.3, C.flipW + 0.9));
    librarian(g2, lx, t, walking); });
  // ───────── overlays ─────────
  if (t < C.s2) { pill(g, 'CLIENT SAYS', CX, 200, AMB, 1, 30); typed(g, ['2 seconds in test.', '20 minutes live.'], 320, 76, -1, t, ['20']);
      stopwatch(g, 300, 1060, 130, 'TEST  2 s', 2 + t * 0.2, 60, MINT, 1); stopwatch(g, 780, 1060, 130, 'LIVE  20 min', 1200 * clamp(0.55 + t * 0.2), 1200, RED, 1); }
  else if (t < C.s3) { const fa = seg(t, C.s2, C.s2 + 0.4); g.save(); g.globalAlpha = fa; actor(g, 230, 1160, 1.2, t, 'customer', (globalThis.STYLE || {}).cast_seed || 'sc', { pose: 'point', mood: 'angry' }); g.restore();
      bubble(g, 640, 980, 'Same code. What changed?', seg(t, C.s2 + 0.2, C.s2 + 0.6), 640);
      typed(g, ['The data did.'], 300, 84, C.dataW, t, ['data']);
      pill(g, 'TEST 2,000 rows', 300, 520, AMB, seg(t, C.twoW, C.twoW + 0.3)); pill(g, 'LIVE 40 million', 780, 520, RED, seg(t, C.fortyW, C.fortyW + 0.3)); }
  else if (t < C.s4) { typed(g, ['Junior checks', 'the code'], 280, 76, C.s3 + 0.1, t, []);
      if (card(g, 140, 960, 800, 330, 'JUNIOR CHECKLIST', seg(t, C.s3 + 0.5, C.s3 + 1.0))) { ['Syntax: fine', 'Same transport: yes', 'Code changed: no'].forEach((s, i) => txt(g, '✓  ' + s, 180, 1110 + i * 50, 34, { color: INK, wt: 800 })); cardEnd(g); }
      eraser(g, 140, 960, 800, 330, seg(t, C.fineW + 0.4, C.fineW + 1.3)); if (t > C.fineW + 1.2) txt(g, 'The code is fine on a small table.', CX, 1130, 40, { color: CREAM, align: 'center', wt: 800 }); }
  else if (t < C.s5) { typed(g, ['Every aisle.', 'Every book.'], 280, 80, C.s4 + 0.1, t, ['every']);
      if (card(g, 110, 1000, 860, 270, 'WHAT THE DATABASE DOES', seg(t, C.scanW - 0.2, C.scanW + 0.3))) { txt(g, 'Reads all 40 million rows', 150, 1140, 42, { color: INK, wt: 900 }); txt(g, 'FULL TABLE SCAN', 150, 1204, 32, { color: RED, fam: 'JBMono', wt: 900 }); cardEnd(g); }
      hilite(g, 140, 1180, 400, 46, seg(t, C.scanW + 0.3, C.scanW + 0.9)); }
  else if (t < C.s6) { typed(g, ['Proof: ST05', 'SQL trace'], 270, 80, C.s5 + 0.1, t, ['st05']);
      if (card(g, 80, 900, 920, 420, 'ST05 · TRACE LIST', seg(t, C.s5 + 0.5, C.s5 + 1.0), { col: '#3B6EA8' })) {
        [['19:42 min', 'ZSALES_LOG', 'SELECT WHERE KUNNR'], ['0.4 ms', 'T001', 'SELECT SINGLE'], ['0.2 ms', 'TVAK', 'SELECT SINGLE']].forEach((r, i) => { const y = 1030 + i * 60; txt(g, r[0], 120, y, 32, { color: i ? MUTE : RED, fam: 'JBMono', wt: 900 }); txt(g, r[1], 360, y, 30, { color: INK, fam: 'JBMono', wt: 800 }); txt(g, r[2], 620, y, 26, { color: MUTE, fam: 'JBMono', wt: 700 }); });
        const e = seg(t, C.explW, C.explW + 0.4); if (e > 0) { g.globalAlpha *= e; g.fillStyle = INK; rr(g, 120, 1210, 840, 76, 12); g.fill(); txt(g, 'Explain:  FULL TABLE SCAN', 540, 1249, 36, { color: AMB, align: 'center', fam: 'JBMono', wt: 900 }); } cardEnd(g); }
      hilite(g, 110, 1006, 860, 50, seg(t, C.topW, C.topW + 0.6)); }
  else if (t < C.s7) { typed(g, ['Give it a', 'catalogue'], 270, 80, C.s6 + 0.1, t, ['catalogue']);
      if (card(g, 110, 980, 860, 300, 'SE11 · INDEXES · Z01', seg(t, C.idxW, C.idxW + 0.4), { col: '#1E8C66' })) { txt(g, 'A shortcut list, sorted by a field', 150, 1110, 38, { color: INK, wt: 900 }); txt(g, 'SECONDARY INDEX', 150, 1172, 32, { color: '#1E8C66', fam: 'JBMono', wt: 900 }); txt(g, 'MANDT · KUNNR', 150, 1226, 32, { color: INK, fam: 'JBMono', wt: 800 }); cardEnd(g); }
      pill(g, '20 min  →  3 s', CX, 860, MINT, seg(t, C.secW, C.secW + 0.4), 40); }
  else if (t < C.s8) { typed(g, ['The trap:', 'field order'], 270, 80, C.s7 + 0.1, t, ['order']);
      const flip = t >= C.flipW; if (card(g, 110, 980, 860, 300, flip ? 'RIGHT ORDER' : 'WRONG ORDER', seg(t, C.s7 + 0.5, C.s7 + 1.0), { col: flip ? '#1E8C66' : RED })) {
        txt(g, flip ? 'MANDT · KUNNR · ERDAT' : 'MANDT · ERDAT · KUNNR', 150, 1110, 38, { color: INK, fam: 'JBMono', wt: 900 }); txt(g, flip ? 'Filter field first: it helps' : 'You search by customer: barely helps', 150, 1180, 32, { color: flip ? '#1E8C66' : RED, wt: 800 }); cardEnd(g); } }
  else { typed(g, ['Same code,', 'more data'], 270, 80, C.s8 + 0.05, t, ['data']);
      [['1  Trace it', 'ST05 IN PRODUCTION'], ['2  Read the plan', 'EXPLAIN'], ['3  Index the WHERE fields', 'SE11 · FILTER FIELD FIRST']].forEach(([a, b], i) => { if (card(g, 120, 520 + i * 200, 840, 170, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.4), { col: [RED, '#3B6EA8', '#1E8C66'][i] })) { txt(g, a, 150, 520 + i * 200 + 122, 42, { color: INK, wt: 900 }); cardEnd(g); } });
      pill(g, 'Biggest table in your system? Comment it.', CX, 1260, MINT, seg(t, C.ask - 0.1, C.ask + 0.4), 32); }
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['tick', s.t0 + 0.1], ['error', K(s, 'twenty', 0.6)]]),
  ask: S(2, s => { C.dataW = K(s, 'data', 0.45); C.twoW = Math.max(C.dataW + 0.4, K(s, 'thousand', 0.65, C.dataW)); C.fortyW = Math.max(C.twoW + 0.5, K(s, 'forty', 0.8, C.twoW)); return [['pop', s.t0 + 0.3], ['snap', C.dataW], ['tick', C.twoW], ['error', C.fortyW]]; }),
  junior: S(3, s => { C.fineW = K(s, 'nothing', 0.5); return [['tick', s.t0 + 0.8], ['tick', s.t0 + 1.2], ['tick', s.t0 + 1.6], ['land', C.fineW + 0.5]]; }),
  scan: S(4, s => { C.scanW = K(s, 'scan', 0.55); return [['error', C.scanW]]; }),
  trace: S(5, s => { C.topW = K(s, 'slowest', 0.5); C.explW = Math.max(C.topW + 0.6, K(s, 'explain', 0.75, C.topW)); return [['pop', s.t0 + 0.6], ['snap', C.topW], ['error', C.explW]]; }),
  fix: S(6, s => { C.idxW = K(s, 'index', 0.4); C.fixW = C.idxW; C.secW = Math.max(C.idxW + 1.5, K(s, 'seconds', 0.85, C.idxW)); return [['land', C.idxW], ['notify', C.secW]]; }),
  trap: S(7, s => { C.flipW = Math.max(s.t0 + 3.5, K(s, 'put', 0.72, s.t0 + 2)); return [['error', s.t0 + 1.0], ['snap', C.flipW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['trace', 'plan', 'index'], 0.08, 0.4); C.ask = K(s, 'biggest', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
