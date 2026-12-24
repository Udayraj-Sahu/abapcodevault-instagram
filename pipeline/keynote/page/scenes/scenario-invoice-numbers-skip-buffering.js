// Real project scenario: "Client says: invoice numbers skip" = number range buffering (cinematic engine + isometric map, 25 Dec 2026)
// CREATIVE DIRECTION: "The bus depot ticket booklets". One asphalt isometric board with yellow painted lanes (REEL_ENGINE_RULES
// 7.13); the camera glides station to station along the lanes, earlier stations softly blurred. Analogy start to end: every
// conductor takes a booklet of ten tickets from the depot safe so nobody queues at the safe; a bus that breaks down throws its
// unused tickets away = each application server takes a block of numbers into memory; a restart loses the unused rest.
// Stations: auditor's office (ledger 1043 -> 1051) -> junior's desk (nothing deleted) -> depot safe (booklets of ten) ->
// bus lane (bus breaks down, tickets in the bin) -> SNRO control cabin (set buffering lever) -> one-window queue (insider).
// Motion: headline = each line slides out of a ticket-machine slot like a printed ticket; wrong = the junior's "someone
// deleted them" ticket is clipped by a conductor's punch and torn along the perforation; entrance = booklets and buses drive
// in along the painted lanes; emphasis = a yellow road-marking arrow paints itself towards the key item; labels = black
// destination blinds with amber letters; numbers = split-flap digits flipping to the value. NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#0F3438', BG2 = '#1C4A4D', ASPH = '#555B61', ASPH2 = '#4A4F55', LANE = '#F2C230', CREAM = '#FBF3E0', INK = '#1B1F24', RED = '#D6453A', GRN = '#2E9A62', AMBER = '#FFB547', STEEL = '#8B949C', BUS = '#C8402F', BUS2 = '#2F7FA8';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'depot';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { office: [0, 0], junior: [950, 0], safe: [950, 950], bus: [1900, 950], snro: [1900, 1900], queue: [950, 1900] };
const ORDER = ['office', 'junior', 'safe', 'bus', 'snro', 'queue'];
const camOn = (k, dolly = 0, rot = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 230, y + 230); return { x: c.x, y: c.y + dy, dolly, rot }; };
const P2 = (x, y, z = 0) => isoPt(x, y, z);

// ───────── board ─────────
function board(g) {
  isoTile(g, -420, -420, 2900, 2900, ASPH, { edge: 'rgba(0,0,0,0.3)' });
  g.fillStyle = 'rgba(255,255,255,0.035)'; for (let i = 0; i < 160; i++) { const [px, py] = P2(-420 + ((i * 397) % 2900), -420 + ((i * 251) % 2900)); g.fillRect(px, py, 6, 4); }   // asphalt grit
  // yellow lane lines along the route
  g.save(); g.strokeStyle = LANE; g.lineWidth = 8; g.setLineDash([60, 40]); g.beginPath();
  ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 260, y + 260); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 5; [[700, 300], [1500, 1250], [700, 1450]].forEach(([x, y]) => { for (let i = 0; i < 4; i++) { const [a, b] = P2(x + i * 50, y), [c, d] = P2(x + i * 50, y + 160); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } });   // zebra crossings
}
function base(g, k, col = ASPH2) { const [x, y] = ST[k]; isoTile(g, x, y, 520, 520, col, { z: 16, edge: 'rgba(242,194,48,0.35)' }); }
function blind(g, x, y, z, s, a = 1, fg = AMBER) {   // black destination blind with amber letters, on two poles
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.font = '800 26px JBMono'; const w = g.measureText(s).width + 40, roll = eo(clamp(a * 1.4));
  g.fillStyle = STEEL; g.fillRect(px - w / 2 - 4, py - 50, 6, 90); g.fillRect(px + w / 2 - 2, py - 50, 6, 90);
  g.fillStyle = '#111316'; rr(g, px - w / 2, py - 50, w, 52 * roll, 4); g.fill(); if (roll > 0.8) txt(g, s, px, py - 24, 26, { color: fg, align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function booklet(g, x, y, z, label, col = CREAM) { isoBox(g, x, y, z, 90, 60, 26, col, { edge: 'rgba(0,0,0,0.35)', lw: 1.5 }); const [px, py] = P2(x + 45, y + 30, z + 26); txt(g, label, px, py, 16, { color: INK, align: 'center', wt: 800, fam: 'JBMono' }); }
// station 1: auditor's office with the ledger
function office(g, t) {
  base(g, 'office'); const [x, y] = ST.office;
  isoBox(g, x + 220, y + 120, 16, 220, 280, 90, '#6B4B33'); isoBox(g, x + 240, y + 160, 106, 170, 200, 16, CREAM);
  const [lx, ly] = P2(x + 325, y + 260, 124); ['1041', '1042', '1043', '1051'].forEach((n, i) => txt(g, n, lx - 40 + i * 6, ly - 34 + i * 18, 18, { color: i === 3 ? RED : INK, wt: 800, fam: 'JBMono' }));
  blind(g, x + 120, y + 470, 140, 'AUDIT', 1);
}
// station 2: junior's desk, nothing deleted
function junior(g, t) {
  base(g, 'junior'); const [x, y] = ST.junior;
  isoBox(g, x + 200, y + 140, 16, 240, 160, 90, '#3D4A57'); isoBox(g, x + 300, y + 170, 106, 30, 120, 90, '#16191D');
  isoBox(g, x + 120, y + 360, 16, 80, 80, 70, STEEL); isoBox(g, x + 130, y + 370, 86, 60, 60, 2, '#2A2E33');   // empty bin
  blind(g, x + 360, y + 470, 120, '0 deleted', at(C.nothingW)(t), '#8CE0A8');
}
// station 3: depot safe hands out booklets of ten
const BOOK = [['1041-50', BUS], ['1051-60', BUS2], ['1061-70', GRN]];
function safe(g, t) {
  base(g, 'safe'); const [x, y] = ST.safe; isoBox(g, x + 80, y + 80, 16, 180, 180, 200, '#69737B'); isoBox(g, x + 260, y + 120, 16, 8, 100, 140, '#3A4046');
  const [hx, hy] = P2(x + 264, y + 170, 90); g.fillStyle = LANE; g.beginPath(); g.arc(hx, hy, 14, 0, TAU); g.fill();
  BOOK.forEach(([lab, col], i) => { const k = eio(at(C.bookW + i * 0.35, 1.0)(t)); booklet(g, lerp(x + 140, x + 300, k), lerp(y + 140, y + 320 + i * 0, k) + i * 70 * k, 216 * (1 - k) + 16 + (k > 0 ? 0 : 0), lab, CREAM);
    if (k > 0.9) blind(g, x + 470, y + 300 + i * 70, 60, ['server 1', 'server 2', 'server 3'][i], 1, col === BUS ? '#FF9A8A' : col === BUS2 ? '#9CD3F0' : '#8CE0A8'); });
}
// station 4: bus lane: bus 1 breaks down, its unused tickets go in the bin
function bus(g, t) {
  base(g, 'bus'); const [x, y] = ST.bus, brk = at(C.breakW, 0.6)(t), bin = at(C.binW, 1.2)(t);
  [[x + 60, y + 60, BUS], [x + 60, y + 300, BUS2]].forEach(([bx, by, col], i) => { const drive = i ? (t * 30) % 40 : 0, tilt = i === 0 ? brk * 14 : 0;
    isoBox(g, bx + drive, by, 16, 360, 130, 120 - tilt, col, { edge: 'rgba(0,0,0,0.3)' }); for (let w = 0; w < 5; w++) isoBox(g, bx + drive + 30 + w * 64, by + 130, 76, 44, 2, 30, '#BFE3F2', { edge: null });
    if (i === 0 && brk > 0) { for (let s = 0; s < 4; s++) { const [sx, sy] = P2(bx + 380, by + 60, 120 + s * 40 + (t * 40) % 40); g.fillStyle = `rgba(200,200,200,${0.35 * brk})`; g.beginPath(); g.arc(sx, sy, 24 + s * 8, 0, TAU); g.fill(); } } });
  isoBox(g, x + 420, y + 220, 16, 80, 80, 70, '#2D6B3F');   // the bin
  if (bin > 0) for (let i = 0; i < 7; i++) { const k = clamp(bin * 1.6 - i * 0.1), [ax, ay] = P2(lerp(x + 200, x + 460, k), lerp(y + 130, y + 260, k), 100 + Math.sin(k * Math.PI) * 120 - k * 20);
    if (k <= 0) continue; g.save(); g.translate(ax, ay); g.rotate(k * 6 + i); g.fillStyle = CREAM; g.fillRect(-14, -8, 28, 16); txt(g, String(1044 + i), 0, 0, 10, { color: RED, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
  blind(g, x + 260, y + 500, 130, '1044-1050 lost', at(C.lostW)(t), '#FF9A8A');
}
// station 5: SNRO control cabin with the buffering lever
function snro(g, t) {
  base(g, 'snro'); const [x, y] = ST.snro; isoBox(g, x + 80, y + 80, 16, 260, 200, 180, '#E6DCC6'); isoBox(g, x + 70, y + 70, 196, 280, 220, 18, BUS2);
  const [px, py] = P2(x + 210, y + 280, 120); txt(g, 'SNRO', px, py - 10, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  const pos = t > C.parW ? 1 : t > C.noW ? 2 : 0, opts = ['Main memory', 'Parallel', 'No buffering'];
  isoBox(g, x + 380, y + 140, 16, 60, 220, 30, '#3A4046'); const [lx, ly] = P2(x + 410, y + 180 + pos * 70, 46); g.strokeStyle = '#1B1F24'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + 10, ly - 90); g.stroke(); g.fillStyle = RED; g.beginPath(); g.arc(lx + 10, ly - 90, 16, 0, TAU); g.fill();
  opts.forEach((o, i) => blind(g, x + 470, y + 120 + i * 120, 80, o, t > C.fixW ? 1 : 0, i === pos && t > C.noW ? '#8CE0A8' : '#777'));
}
// station 6: one NRIV window and a queue that grows
function queue(g, t) {
  base(g, 'queue'); const [x, y] = ST.queue; isoBox(g, x + 300, y + 80, 16, 160, 140, 160, '#E6DCC6'); isoBox(g, x + 300, y + 120, 96, 4, 60, 50, '#16191D', { edge: null });
  blind(g, x + 380, y + 60, 230, 'NRIV', 1, AMBER); const n = Math.floor(clamp((t - (C.lineW ?? 99)) * 2.5, 0, 8));
  for (let i = 0; i < n; i++) { const [qx, qy] = P2(x + 260 - i * 0, y + 160 + i * 42, 16); g.fillStyle = ['#C8402F', '#2F7FA8', '#2E9A62', '#E0A030'][i % 4]; rr(g, qx - 12, qy - 56, 24, 50, 8); g.fill(); g.fillStyle = '#E3B894'; g.beginPath(); g.arc(qx, qy - 66, 12, 0, TAU); g.fill(); }
}
const DRAW = { office, junior, safe, bus, snro, queue };

// ───────── screen kit: ticket headlines, ledger card, split-flap ─────────
function ticketHead(g, lines, y0, size, t, t0, hot = []) {   // each line slides out of a ticket-machine slot like a printed ticket
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.3, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 110), x0 = CX - bw / 2;
  g.fillStyle = '#23272C'; rr(g, x0 - 20, y0 - 20, bw + 40, 26, 8); g.fill();   // the machine slot
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.22, t0 + i * 0.22 + 0.55)); if (k <= 0) return; const yy = y0 + i * (lh + 8), hgt = lh * k;
    g.save(); lift(g, 8, 0.35); g.fillStyle = CREAM; g.fillRect(x0, yy, bw, hgt); flat(g);
    g.fillStyle = BG; for (let p = 0; p < 2; p++) { g.beginPath(); g.arc(p ? x0 + bw : x0, yy + hgt / 2, 12, 0, TAU); g.fill(); }   // ticket notches
    g.strokeStyle = 'rgba(27,31,36,0.25)'; g.setLineDash([8, 8]); g.lineWidth = 2; g.beginPath(); g.moveTo(x0 + 70, yy + 6); g.lineTo(x0 + 70, yy + hgt - 6); g.stroke(); g.setLineDash([]);
    g.beginPath(); g.rect(x0, yy, bw, hgt); g.clip(); let x = CX + 30 - g.measureText(l).width / 2;
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy + lh / 2 - (1 - k) * lh, size, { color: on ? RED : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore(); });
  g.restore();
}
function arrow(g, x, y, k) { if (k <= 0) return; g.save(); g.globalAlpha = 0.95; g.fillStyle = LANE; const L = 90 * eo(clamp(k * 1.5)); g.fillRect(x - L - 30, y - 9, L, 18); if (k > 0.5) { g.beginPath(); g.moveTo(x - 30, y - 26); g.lineTo(x, y); g.lineTo(x - 30, y + 26); g.fill(); } g.restore(); }
function flap(g, x, y, s, k, col = INK, px = 40) {   // split-flap digits flipping to the value
  g.save(); g.font = `800 ${px}px JBMono`; const cw = px * 0.68; [...s].forEach((ch, i) => { const kk = clamp(k * 1.8 - i * 0.12), cx = x + i * (cw + 8);
    g.fillStyle = '#16191D'; rr(g, cx, y - px * 0.7, cw, px * 1.4, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(cx, y - 1, cw, 2);
    const shown = kk >= 1 ? ch : (ch >= '0' && ch <= '9' ? String((+ch + Math.floor(kk * 17)) % 10) : ch); g.save(); g.translate(cx + cw / 2, y); g.scale(1, kk >= 1 ? 1 : Math.abs(Math.cos(kk * Math.PI * 3))); txt(g, shown, 0, 2, px, { color: col === INK ? '#FBF3E0' : col, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); });
  g.restore();
}
function ledger(g, y, t, a) {   // the invoice ledger: 1041, 1042, 1043, then 1051
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const w = 860, x0 = CX - w / 2; lift(g, 16, 0.4); g.fillStyle = CREAM; rr(g, x0, y, w, 400, 10); g.fill(); flat(g);
  g.fillStyle = INK; rr(g, x0, y, w, 56, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'BILLING DOCUMENTS  ·  VF03', x0 + 26, y + 29, 24, { color: CREAM, wt: 900, ls: 2 });
  ['1041', '1042', '1043', '1051'].forEach((n, i) => { const yy = y + 104 + i * 70 + (i === 3 ? 50 : 0); flap(g, x0 + 40, yy, '0090' + n, clamp(a * 1.2 - i * 0.15), INK, 34);
    txt(g, ['₹ 12,400', '₹ 8,950', '₹ 31,200', '₹ 6,780'][i], x0 + w - 40, yy, 30, { color: INK, align: 'right', wt: 800, fam: 'JBMono' }); });
  const gp = at(C.gapW ?? 0.6)(t); if (gp > 0) { g.globalAlpha = clamp(gp * 2); g.strokeStyle = RED; g.lineWidth = 4; g.setLineDash([10, 8]); rr(g, x0 + 30, y + 296, w - 60, 44, 8); g.stroke(); g.setLineDash([]); txt(g, '1044 - 1050 ?  missing', CX, y + 318, 30, { color: RED, align: 'center', wt: 900 }); }
  g.restore();
}
function claim(g, y, t) {   // the junior's wrong answer as a ticket, then clipped and torn
  const a = at(C.saysW, 0.4)(t), tear = at(C.tearW, 0.9)(t); if (a <= 0 || tear >= 1) return; g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(tear, 0.6, 1)); const w = 820, x0 = CX - w / 2, h = 150;
  [[-1, 0], [1, 1]].forEach(([sd, half]) => { g.save(); const dx = sd * eio(tear) * 90, dy = eio(tear) * 220 * (half ? 1.2 : 0.8), rot = sd * eio(tear) * 0.3; g.translate(CX + dx, y + h / 2 + dy); g.rotate(rot); g.translate(-CX, -(y + h / 2));
    g.beginPath(); half ? g.rect(CX, y - 10, w, h + 20) : g.rect(x0 - 10, y - 10, w / 2 + 10, h + 20); g.clip(); lift(g, 10, 0.35); g.fillStyle = '#FFE8A3'; g.fillRect(x0, y, w, h); flat(g);
    txt(g, '"Someone deleted them"', CX, y + h / 2, 46, { color: INK, align: 'center', wt: 900 }); g.restore(); });
  const p = at(C.tearW - 0.35, 0.3)(t); if (p > 0 && tear <= 0.05) { g.fillStyle = BG; g.beginPath(); g.arc(CX, y + 40, 16 * eo(p), 0, TAU); g.fill(); }   // conductor's punch hole
  g.restore();
}
function memory(g, y, t) {   // app server memory: 1041..1050, restart loses the unused rest
  const a = at(C.termW - 0.2)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const w = 940, x0 = CX - w / 2; lift(g, 14, 0.4); g.fillStyle = CREAM; rr(g, x0, y, w, 300, 10); g.fill(); flat(g);
  txt(g, 'APP SERVER 1  ·  memory', x0 + 30, y + 40, 28, { color: INK, wt: 900 }); const used = 3, lost = at(C.restartW, 0.8)(t);
  for (let i = 0; i < 10; i++) { const cx = x0 + 34 + i * 88, cy = y + 90, on = at(C.termW + 0.4 + i * 0.08, 0.3)(t); if (on <= 0) continue; g.globalAlpha = clamp(a * 2) * on;
    g.fillStyle = i < used ? GRN : i >= used && lost > 0 ? '#F4C9C3' : '#DCE7EE'; rr(g, cx, cy, 78, 78, 8); g.fill(); txt(g, String(41 + i), cx + 39, cy + 40, 30, { color: INK, align: 'center', wt: 800, fam: 'JBMono' });
    if (i >= used && lost > 0) { g.strokeStyle = RED; g.lineWidth = 5; const k = clamp(lost * 2 - (i - used) * 0.1); g.beginPath(); g.moveTo(cx + 8, cy + 8); g.lineTo(cx + 8 + 62 * k, cy + 8 + 62 * k); g.stroke(); } }
  g.globalAlpha = clamp(a * 2); txt(g, '1041-1050 taken in one go', x0 + 30, y + 214, 26, { color: '#56606A', wt: 700 });
  if (lost > 0) txt(g, 'restart: 1044-1050 gone', x0 + w - 30, y + 214, 30, { color: RED, align: 'right', wt: 900 });
  const fl = at(C.failW)(t); if (fl > 0) { g.globalAlpha = clamp(fl * 2); txt(g, '+ a failed save loses its number too', CX, y + 262, 28, { color: INK, align: 'center', wt: 800 }); }
  g.restore();
}
function dialog(g, y, t) {   // SNRO > Edit > Set Buffering
  const a = at(C.fixW - 0.2)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const w = 920, x0 = CX - w / 2; lift(g, 14, 0.4); g.fillStyle = '#F4F7FA'; rr(g, x0, y, w, 370, 10); g.fill(); flat(g);
  g.fillStyle = '#354A5F'; rr(g, x0, y, w, 58, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'SNRO  ·  RV_BELEG  ·  Edit > Set Buffering', x0 + 24, y + 30, 25, { color: '#fff', wt: 800 });
  const sel = t > C.parW ? 1 : t > C.noW ? 2 : 0; [['Main memory', 'fast, gaps on restart'], ['Parallel', 'leftovers kept in NRIV_RESTE'], ['No buffering', 'gap-free, every save waits']].forEach(([o, d], i) => { const yy = y + 110 + i * 86;
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x0 + 50, yy, 16, 0, TAU); g.stroke(); if (i === sel) { g.fillStyle = i === 0 ? RED : GRN; g.beginPath(); g.arc(x0 + 50, yy, 9, 0, TAU); g.fill(); }
    txt(g, o, x0 + 86, yy - 2, 32, { color: INK, wt: 900 }); txt(g, d, x0 + w - 30, yy, 26, { color: i === 0 ? RED : GRN, align: 'right', wt: 800 }); if (i === sel && i) arrow(g, x0 + 30, yy, at(i === 2 ? C.noW : C.parW)(t)); });
  g.restore();
}
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 10); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('office', -0.07, 0.01)], [C.s3 - 0.1, camOn('office', 0.02, 0, 50), 'o'],
    [C.s3 + 0.95, camOn('junior', -0.06, -0.01), 'io'], [C.s4 - 0.1, camOn('junior', 0.02, -0.004), 'lin'],
    [C.s4 + 0.95, camOn('safe', -0.12, 0.012), 'io'], [C.s5 - 0.1, camOn('safe', -0.05, 0.004), 'lin'],
    [C.s5 + 0.95, camOn('bus', -0.1, -0.01), 'io'], [C.s6 - 0.1, camOn('bus', -0.02, 0), 'lin'],
    [C.s6 + 0.95, camOn('snro', -0.08, 0.01), 'io'], [C.s7 - 0.1, camOn('snro', 0.02, 0.004), 'lin'],
    [C.s7 + 0.95, camOn('queue', -0.12, -0.012), 'io'], [C.s8 - 0.1, camOn('queue', -0.05, 0), 'lin'],
    [C.s8 + 2.2, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 240, dolly: -1.35, rot: 0 }, 'io'], [C.end, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 230, dolly: -1.42 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 260, y + 260); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2, t));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.8) { const [ax, ay] = P2(ST.office[0] + 130, ST.office[1] + 220, 16), s = 0.85;   // the asker: the client's auditor
      actor(g2, ax, ay - 160 * s, s, t, 'auditor', SEED(), { pose: t < C.s2 ? 'point' : 'cross', mood: t < C.s2 ? 'angry' : 'think', look: 1, talk: t < C.s2 + 2.5 }); }
    if (t > C.s3 - 0.6 && t < C.s4 + 0.8) { const [jx, jy] = P2(ST.junior[0] + 120, ST.junior[1] + 200, 16), s = 0.82;   // the junior
      actor(g2, jx, jy - 160 * s, s, t, 'dev', SEED() + 'jr', { pose: t > (C.tearW ?? 99) ? 'facepalm' : t > (C.saysW ?? 99) ? 'shrug' : 'type', mood: t > (C.tearW ?? 99) ? 'sweat' : 'smug', look: 1, alpha: seg(t, C.s3 - 0.6, C.s3) }); }
    if (t > C.s4 - 0.6 && t < C.s6 + 0.8) { const k = t < C.s5 ? 'safe' : 'bus', [sx, sy] = P2(ST[k][0] + 160, ST[k][1] + 440, 16), s = 0.82;   // the senior who knows the depot
      actor(g2, sx, sy - 160 * s, s, t, 'boss', SEED() + 'sr', { pose: 'point', mood: 'happy', look: 1, alpha: seg(t, C.s4 - 0.6, C.s4) }); }
  });
  // ───── screen layer (y 150-1440; captions sit below) ─────
  if (t < C.s2) { ticketHead(g, ['Client says: invoice', 'numbers skip'], 170, 76, t, -1, ['skip']); ledger(g, 920, t, 1); }
  else if (t < C.s3) { ticketHead(g, ['Where did 7', 'invoices go?'], 170, 84, t, C.s2, ['7']); ledger(g, 920, t, 1); chip(g, 1380, 'GST: a consecutive serial number', at(C.gstW)(t), LANE, INK, 32); }
  else if (t < C.s4) { ticketHead(g, ['The junior checks', 'for deleted ones'], 170, 78, t, C.s3, ['deleted']); chip(g, 960, '0 deleted  ·  0 cancelled', at(C.nothingW)(t), '#DDF3E5', INK, 34); claim(g, 1110, t); }
  else if (t < C.s5) { ticketHead(g, ['A booklet of ten', 'tickets per bus'], 170, 80, t, C.s4, ['ten']);
    [['1041-1050', BUS], ['1051-1060', BUS2]].forEach(([s, col], i) => { const a = at(C.bookW + i * 0.35)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.fillStyle = col; rr(g, CX - 380 + i * 400, 1060, 360, 130, 10); g.fill(); g.restore(); flap(g, CX - 350 + i * 400, 1125, s, a, CREAM, 34); });
    chip(g, 1300, 'Bus breaks down: unused tickets in the bin', at(C.breakSayW)(t), CREAM, INK, 30); }
  else if (t < C.s6) { ticketHead(g, ["That's called number", 'range buffering'], 170, 74, t, C.s5, ['buffering']); memory(g, 1030, t); }
  else if (t < C.s7) { ticketHead(g, ['The fix: SNRO,', 'set buffering'], 170, 82, t, C.s6, ['snro']); dialog(g, 1000, t); }
  else if (t < C.s8) { ticketHead(g, ['Insider: no buffer', 'means one queue'], 170, 78, t, C.s7, ['one', 'queue']);
    chip(g, 1120, 'Every save waits for one NRIV row', at(C.lineW)(t), CREAM, INK, 32); chip(g, 1240, 'Only where the law needs it', at(C.lawW)(t), LANE, INK, 32);
    chip(g, 1360, 'Buffered: number order is not time order', at(C.orderW)(t), '#DDF3E5', INK, 30); }
  else { ticketHead(g, ['Gaps from buffering,', 'fixed in SNRO'], 170, 74, t, C.s8, ['buffering', 'snro']);
    chip(g, 1200, 'Which table holds the current number? Comment it', at(C.cmW - 0.1)(t), LANE, INK, 29);
    chip(g, 1310, 'Send this to the dev who owns billing', at(C.sendW - 0.1)(t), CREAM, INK, 30); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.gapW = s.t0 + 0.9; return [['land', s.t0 + 0.05], ['error', C.gapW]]; }),
  ask: S(2, s => { C.gstW = Math.max(s.t0 + 1.0, K(s, 'gst', 0.7)); return [['tick', C.gstW]]; }),
  junior: S(3, s => { C.nothingW = Math.max(s.t0 + 0.6, K(s, 'nothing', 0.35)); C.saysW = Math.max(C.nothingW + 0.8, K(s, 'says', 0.6, C.nothingW)); C.tearW = Math.min(s.t1 - 0.6, Math.max(C.saysW + 1.6, K(s, 'database', 0.92, C.saysW) + 0.4));
    return [['tick', C.nothingW], ['pop', C.saysW], ['snap', C.tearW]]; }),
  cause: S(4, s => { C.bookW = Math.max(s.t0 + 0.5, K(s, 'booklet', 0.25)); C.breakSayW = Math.max(C.bookW + 1.2, K(s, 'breaks', 0.7, C.bookW)); C.breakW = C.breakSayW; C.binW = Math.max(C.breakW + 0.6, K(s, 'bin', 0.9, C.breakW)); C.lostW = C.binW + 0.8;
    return [['tick', C.bookW], ['error', C.breakW], ['snap', C.binW]]; }),
  term: S(5, s => { C.termW = Math.max(s.t0 + 0.8, K(s, 'buffering', 0.25)); C.restartW = Math.max(C.termW + 1.6, K(s, 'restart', 0.6, C.termW)); C.failW = Math.max(C.restartW + 1.0, K(s, 'fails', 0.85, C.restartW));
    return [['land', C.termW], ['error', C.restartW], ['tick', C.failW]]; }),
  fix: S(6, s => { C.fixW = Math.max(s.t0 + 0.5, K(s, 'snro', 0.15)); C.noW = Math.max(C.fixW + 1.5, K(s, 'no', 0.55, C.fixW + 1.0)); C.parW = Math.max(C.noW + 1.0, K(s, 'parallel', 0.8, C.noW));
    return [['tick', C.fixW], ['land', C.noW], ['tick', C.parW]]; }),
  insider: S(7, s => { C.lineW = Math.max(s.t0 + 0.5, K(s, 'line', 0.3)); C.lawW = Math.max(C.lineW + 0.8, K(s, 'law', 0.6, C.lineW)); C.orderW = Math.max(C.lawW + 0.8, K(s, 'order', 0.82, C.lawW));
    return [['tick', C.lineW], ['tick', C.lawW], ['pop', C.orderW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.5); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
