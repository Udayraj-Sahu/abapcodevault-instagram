// Interview: "types of views in SE11" (cinematic engine + isometric map camera, 25 Dec 2026)
// CREATIVE DIRECTION: "Four windows into one godown". One pale terrazzo isometric board on graphite (REEL_ENGINE_RULES
// 7.13); the camera walks around a godown from window to window, earlier stations softly blurred. Analogy start to end: a
// view stores no data, it is a window into the goods (tables): a big shop window that joins two rooms (database view), a
// keyhole that shows a few fields of one room (projection view), a staff hatch where clerks edit (maintenance view / SM30),
// an enquiry desk for F4 (help view).
// Motion: headline = a roller shutter rolls up and reveals each line; wrong = the fresher's answer card cracks like glass
// and the shards fall; entrance = window shutters swing open on hinges; emphasis = orange corner brackets snap around the
// key token; labels = brass door plates with two screws; numbers = four window tiles 1-4 that flip open. NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#1E2124', BG2 = '#2B2F33', TERR = '#E4DDD2', TERR2 = '#D6CDBF', ORANGE = '#FF8A3D', INK = '#1C1F22', CREAM = '#FAF6EE', RED = '#D24B3E', GRN = '#2E9A62', BRASS = '#C9A24A', WALL = '#B8644A', CRATE = '#A8794B', STEEL = '#7E878F';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'godown';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { table: [0, 0], store: [950, 0], dbv: [950, 950], proj: [1900, 950], maint: [1900, 1900], help: [950, 1900] };
const ORDER = ['table', 'store', 'dbv', 'proj', 'maint', 'help'];
const camOn = (k, dolly = 0, rot = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 230, y + 230); return { x: c.x, y: c.y + dy, dolly, rot }; };
const P2 = (x, y, z = 0) => isoPt(x, y, z);

function board(g) {
  isoTile(g, -420, -420, 2900, 2900, TERR, { edge: 'rgba(0,0,0,0.25)' });
  const cols = ['#B9AE9E', '#8E8577', '#C98E6A', '#7D9A8A']; for (let i = 0; i < 520; i++) { const [px, py] = P2(-420 + ((i * 613) % 2900), -420 + ((i * 389) % 2900)); g.fillStyle = cols[i % 4]; g.fillRect(px, py, 5 + (i % 3) * 2, 4 + (i % 2) * 2); }   // terrazzo chips
  g.strokeStyle = 'rgba(120,110,95,0.25)'; g.lineWidth = 2; for (let x = -420; x <= 2480; x += 290) { const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); const [e, f] = P2(-420, x), [h, i] = P2(2480, x); g.beginPath(); g.moveTo(e, f); g.lineTo(h, i); g.stroke(); }
  g.save(); g.strokeStyle = 'rgba(255,138,61,0.6)'; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([2, 22]); g.beginPath();   // footprint dots
  ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 260, y + 260); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); g.restore();
}
function base(g, k, col = TERR2) { const [x, y] = ST[k]; isoTile(g, x, y, 520, 520, col, { z: 16, edge: 'rgba(0,0,0,0.18)' }); }
function plate(g, x, y, z, s, a = 1, col = BRASS) {   // brass door plate with two screws
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.translate(px, py - lerp(30, 0, eo(clamp(a)))); g.font = '900 26px InterTight'; const w = g.measureText(s).width + 56;
  lift(g, 6, 0.3); g.fillStyle = col; rr(g, -w / 2, -26, w, 50, 6); g.fill(); flat(g); g.fillStyle = 'rgba(0,0,0,0.35)'; [-w / 2 + 14, w / 2 - 14].forEach(sx => { g.beginPath(); g.arc(sx, -1, 4, 0, TAU); g.fill(); });
  txt(g, s, 0, 0, 26, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function crate(g, x, y, z, lab, s = 1, col = CRATE) { const w = 120 * s; isoBox(g, x, y, z, w, w, 90 * s, col, { edge: 'rgba(0,0,0,0.35)' }); const [px, py] = P2(x + w / 2, y + w / 2, z + 90 * s); txt(g, lab, px, py, 24 * s, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); }
function shutter(g, x, y, z, w, h, k, col = '#5C646B') {   // window on the front-left face; shutters swing open with k
  const A = P2(x, y, z), B = P2(x + w, y, z), Cc = P2(x + w, y, z + h), D = P2(x, y, z + h);
  g.fillStyle = '#2A2E32'; g.beginPath(); [A, B, Cc, D].forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fill();
  const o = eo(clamp(k)); [[x, x + w / 2, -1], [x + w / 2, x + w, 1]].forEach(([a0, a1, sd]) => { const shrink = 1 - o * 0.85, ax = sd < 0 ? a0 : a1, bx = ax + (sd < 0 ? 1 : -1) * (w / 2) * shrink;
    const p = [P2(ax, y, z), P2(bx, y - o * 40, z), P2(bx, y - o * 40, z + h), P2(ax, y, z + h)]; g.fillStyle = col; g.beginPath(); p.forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 2; g.stroke(); });
}
// station 1: interview table
function table(g, t) { base(g, 'table'); const [x, y] = ST.table; isoBox(g, x + 180, y + 180, 16, 200, 160, 80, '#5E6A73'); isoBox(g, x + 170, y + 170, 96, 220, 180, 12, CREAM); plate(g, x + 280, y + 480, 120, 'SE11', 1, ORANGE); }
// station 2: the godown: goods (tables) inside, a window looks in
function store(g, t) {
  base(g, 'store'); const [x, y] = ST.store; isoBox(g, x + 80, y + 60, 16, 360, 300, 240, WALL); isoBox(g, x + 70, y + 50, 256, 380, 320, 20, '#7A3E2E');
  shutter(g, x + 140, y + 360, 80, 200, 130, at(C.windowW, 0.8)(t)); const k = at(C.windowW + 0.3)(t); if (k > 0) { crate(g, x + 160, y + 380, 16, 'VBAK', 0.6); crate(g, x + 260, y + 380, 16, 'VBAP', 0.6); }
  plate(g, x + 300, y + 500, 140, 'no data of its own', at(C.noDataW)(t), CREAM);
}
// station 3: database view: two rooms joined by a bridge
function dbv(g, t) {
  base(g, 'dbv'); const [x, y] = ST.dbv, j = at(C.joinW, 0.8)(t); crate(g, x + 60, y + 120, 16, 'VBAK'); crate(g, x + 330, y + 120, 16, 'VBAP');
  if (j > 0) isoBox(g, x + 180, y + 150, 70, 150 * eo(j), 60, 14, ORANGE, { edge: 'rgba(0,0,0,0.3)' });
  plate(g, x + 260, y + 360, 120, 'inner join', j, ORANGE);
  const ro = at(C.roW)(t); if (ro > 0) { const [lx, ly] = P2(x + 260, y + 440, 60); g.save(); g.globalAlpha = clamp(ro * 2); g.fillStyle = INK; rr(g, lx - 22, ly - 20, 44, 36, 6); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(lx, ly - 22, 14, Math.PI, 0); g.stroke(); g.restore(); plate(g, x + 420, y + 470, 90, 'read only', ro, CREAM); }
}
// station 4: projection view: a keyhole door on one tall crate, three fields poke out
function proj(g, t) {
  base(g, 'proj'); const [x, y] = ST.proj; isoBox(g, x + 120, y + 100, 16, 240, 240, 260, CRATE, { edge: 'rgba(0,0,0,0.35)' }); const [tx, ty] = P2(x + 240, y + 220, 276); txt(g, 'MARA', tx, ty, 34, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' });
  const [kx, ky] = P2(x + 240, y + 340, 140); g.fillStyle = INK; g.beginPath(); g.arc(kx, ky - 20, 16, 0, TAU); g.fill(); g.beginPath(); g.moveTo(kx - 10, ky - 10); g.lineTo(kx + 10, ky - 10); g.lineTo(kx + 16, ky + 30); g.lineTo(kx - 16, ky + 30); g.fill();
  ['MATNR', 'MTART', 'MATKL'].forEach((f, i) => plate(g, x + 160 + i * 110, y + 470, 60 + i * 10, f, at(C.fieldsW + i * 0.25)(t), CREAM));
}
// station 5: maintenance view: staff hatch, two linked crates, SM30
function maint(g, t) {
  base(g, 'maint'); const [x, y] = ST.maint; crate(g, x + 60, y + 80, 16, 'T001', 0.8); crate(g, x + 60, y + 260, 16, 'T001W', 0.8);
  const fk = at(C.fkW, 0.6)(t); if (fk > 0) { g.save(); g.strokeStyle = STEEL; g.lineWidth = 6; g.setLineDash([12, 8]); const [a, b] = P2(x + 108, y + 176, 90), [c, d] = P2(x + 108, y + 270, 90); g.beginPath(); g.moveTo(a, b); g.lineTo(lerp(a, c, fk), lerp(b, d, fk)); g.stroke(); g.restore(); }
  isoBox(g, x + 260, y + 120, 16, 200, 260, 170, '#E6DCC6'); shutter(g, x + 300, y + 380, 80, 140, 80, at(C.sm30W, 0.7)(t), '#3E7B5C');
  plate(g, x + 360, y + 500, 140, 'SM30', at(C.sm30W)(t), ORANGE);
}
// station 6: help view: an enquiry desk with an F4 sign
function help(g, t) {
  base(g, 'help'); const [x, y] = ST.help; isoBox(g, x + 140, y + 200, 16, 280, 120, 90, '#4E5A63'); isoBox(g, x + 130, y + 190, 106, 300, 140, 12, CREAM);
  isoBox(g, x + 250, y + 90, 16, 20, 20, 220, STEEL); plate(g, x + 260, y + 100, 270, 'F4', at(C.s7 - 0.2)(t), ORANGE);
  plate(g, x + 280, y + 470, 100, 'search help', at(C.methodW)(t), CREAM); const ns = at(C.noSelW)(t); if (ns > 0) plate(g, x + 280, y + 470, 30, 'no SELECT on it', ns, '#F3C2B8');
}
const DRAW = { table, store, dbv, proj, maint, help };

// ───────── screen kit ─────────
function shutterHead(g, lines, y0, size, t, t0, hot = []) {   // a roller shutter rolls up and reveals each line
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 40, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, x0, y0, bw, bh, 4); g.fill(); flat(g);
  lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const yy = y0 + 20 + lh * (i + 0.5); l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? ORANGE : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); });
  const k = eio(seg(t, t0, t0 + 0.7)), sh = bh * (1 - k); if (sh > 1) { g.save(); g.beginPath(); g.rect(x0, y0, bw, sh); g.clip(); g.fillStyle = '#6B737A'; g.fillRect(x0, y0, bw, sh); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; for (let s = y0 + sh - 18; s > y0; s -= 18) { g.beginPath(); g.moveTo(x0, s); g.lineTo(x0 + bw, s); g.stroke(); } g.restore(); }
  g.fillStyle = '#3B4147'; rr(g, x0 - 12, y0 - 20, bw + 24, 24, 6); g.fill();   // shutter box
  g.restore();
}
function brackets(g, x, y, w, k) { if (k <= 0) return; const e = back(clamp(k * 1.6), 1.6), pad = lerp(30, 8, clamp(e)); g.save(); g.strokeStyle = ORANGE; g.lineWidth = 5; const L = 16, x0 = x - pad, x1 = x + w + pad, y0 = y - 22 - pad * 0.4, y1 = y + 22 + pad * 0.4;
  [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(([px, py, sx, sy]) => { g.beginPath(); g.moveTo(px + sx * L, py); g.lineTo(px, py); g.lineTo(px, py + sy * L); g.stroke(); }); g.restore(); }
function codeCard(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 28, lh = 50, h = 88 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(40, 0, eo(clamp(a))));
  lift(g, 14, 0.42); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, h, 6); g.fill(); flat(g); g.fillStyle = INK; rr(g, -w / 2, 0, w, 52, { upperLeft: 6, upperRight: 6 }); g.fill(); txt(g, title, -w / 2 + 24, 27, 23, { color: ORANGE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 82 + i * lh; let xx = -w / 2 + 28; l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
    txt(g, tk, xx, yy, px, { color: /^(SELECT|FROM|INTO|TABLE|WHERE)$/.test(tk) ? '#B4502A' : /^@/.test(tk) ? GRN : INK, fam: 'JBMono', wt: 700 }); if (hot > 0) brackets(g, xx, yy, tw, hot); xx += tw; }); });
  g.restore();
}
function tiles(g, t, y = 470) {   // finish line: four window tiles 1-4 that flip open
  const ws = [C.s4 + 0.2, C.s5 + 0.2, C.s6 + 0.2, C.s7 + 0.2], names = ['Database', 'Projection', 'Maintenance', 'Help'];
  for (let i = 0; i < 4; i++) { const x = CX - 345 + i * 230, k = at(ws[i], 0.6)(t), f = Math.abs(Math.cos(clamp(k) * Math.PI)); g.save(); g.translate(x, y); g.scale(1, k > 0.5 || k === 0 ? 1 : f);
    g.fillStyle = k > 0.5 ? ORANGE : 'rgba(250,246,238,0.16)'; rr(g, -105, -40, 210, 80, 8); g.fill(); txt(g, k > 0.5 ? names[i] : String(i + 1), 0, 2, k > 0.5 ? 28 : 36, { color: k > 0.5 ? INK : 'rgba(250,246,238,0.7)', align: 'center', wt: 900 }); g.restore(); }
}
function answer(g, y, t) {   // the fresher's answer card, then it cracks like glass and the shards fall
  const a = at(C.s2 + 0.2, 0.4)(t), cr = at(C.crackW, 1.2)(t); if (a <= 0 || cr >= 1) return; const w = 860, h = 200, x0 = CX - w / 2; g.save(); g.globalAlpha = clamp(a * 2);
  const pieces = [[[0, 0], [0.4, 0], [0.3, 0.55], [0, 0.4]], [[0.4, 0], [0.75, 0], [0.55, 0.5], [0.3, 0.55]], [[0.75, 0], [1, 0], [1, 0.6], [0.55, 0.5]], [[0, 0.4], [0.3, 0.55], [0.45, 1], [0, 1]], [[0.3, 0.55], [0.55, 0.5], [0.7, 1], [0.45, 1]], [[0.55, 0.5], [1, 0.6], [1, 1], [0.7, 1]]];
  pieces.forEach((pc, i) => { const fall = cr > 0.25 ? (cr - 0.25) / 0.75 : 0, dx = (i % 3 - 1) * 80 * fall, dy = fall * fall * (700 + i * 60), rot = (i % 2 ? 1 : -1) * fall * 0.6;
    g.save(); g.translate(CX + dx, y + h / 2 + dy); g.rotate(rot); g.translate(-CX, -(y + h / 2)); g.beginPath(); pc.forEach(([u, v], j) => { const px = x0 + u * w, py = y + v * h; j ? g.lineTo(px, py) : g.moveTo(px, py); }); g.closePath(); g.clip();
    g.fillStyle = '#FFE1D6'; g.fillRect(x0, y, w, h); txt(g, 'Most freshers say:', CX, y + 56, 32, { color: '#7A5A50', align: 'center', wt: 800 }); txt(g, '"A view is a copy of a table"', CX, y + 128, 44, { color: INK, align: 'center', wt: 900 }); g.restore(); });
  if (cr > 0 && cr < 0.3) { g.strokeStyle = 'rgba(28,31,34,0.7)'; g.lineWidth = 3; pieces.forEach(pc => { g.beginPath(); pc.forEach(([u, v], j) => { const px = x0 + u * w, py = y + v * h; j ? g.lineTo(px, py) : g.moveTo(px, py); }); g.closePath(); g.stroke(); }); }
  g.restore();
}
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 248 * k; g.fillStyle = CREAM; rr(g, x - 236, y - 80, 472, 160, 8); g.fill(); g.strokeStyle = col; g.lineWidth = 6; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 32 + i * 46, i ? 26 : 33, { color: i ? INK : col, align: 'center', wt: 900 })); }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 6); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('table', -0.08, 0.01)], [C.s3 - 0.1, camOn('table', 0.02, 0, 50), 'o'],
    [C.s3 + 0.95, camOn('store', -0.12, -0.01), 'io'], [C.s4 - 0.1, camOn('store', -0.04, -0.004), 'lin'],
    [C.s4 + 0.95, camOn('dbv', -0.08, 0.012), 'io'], [C.s5 - 0.1, camOn('dbv', 0.0, 0.004), 'lin'],
    [C.s5 + 0.95, camOn('proj', -0.12, -0.01), 'io'], [C.s6 - 0.1, camOn('proj', -0.04, 0), 'lin'],
    [C.s6 + 0.95, camOn('maint', -0.06, 0.01), 'io'], [C.s7 - 0.1, camOn('maint', 0.02, 0.004), 'lin'],
    [C.s7 + 0.95, camOn('help', -0.1, -0.012), 'io'], [C.s8 - 0.1, camOn('help', -0.03, 0), 'lin'],
    [C.s8 + 2.2, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 240, dolly: -1.35, rot: 0 }, 'io'], [C.end, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 230, dolly: -1.42 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 260, y + 260); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2, t));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.8) { const [ix, iy] = P2(ST.table[0] + 150, ST.table[1] + 380, 16), [fx, fy] = P2(ST.table[0] + 420, ST.table[1] + 160, 16), s = 0.85;   // interviewer + fresher
      actor(g2, ix, iy - 160 * s, s, t, 'boss', SEED(), { pose: t < C.s2 ? 'point' : 'cross', mood: t < C.s2 ? 'neutral' : 'smug', look: 1, talk: t < C.s2 });
      actor(g2, fx, fy - 160 * s, s, t, 'intern', SEED() + 'fr', { pose: t < C.s2 ? 'stand' : t < (C.crackW ?? 99) ? 'shrug' : 'facepalm', mood: t < C.s2 ? 'think' : t < (C.crackW ?? 99) ? 'smug' : 'shock', look: -1 }); }
    if (t > C.s6 - 0.6 && t < C.s7 + 0.8) { const [cx, cy] = P2(ST.maint[0] + 330, ST.maint[1] + 440, 16), s = 0.8;   // clerk at the SM30 hatch
      actor(g2, cx, cy - 160 * s, s, t, 'accountant', SEED() + 'clerk', { pose: 'type', mood: 'happy', look: -1, alpha: seg(t, C.s6 - 0.6, C.s6) }); }
  });
  // ───── screen layer ─────
  if (t < C.s2) { shutterHead(g, ['Interviewer asks:', 'types of views?'], 170, 84, t, -0.6, ['views']); tiles(g, t); chip(g, 1220, 'SE11  ·  Go.', 1, ORANGE, INK, 40); }
  else if (t < C.s3) { shutterHead(g, ['Most freshers', 'name just one'], 170, 84, t, C.s2, ['one']); answer(g, 1050, t); }
  else if (t < C.s4) { shutterHead(g, ['A view is a window,', 'not a copy'], 170, 76, t, C.s3, ['window']); tiles(g, t);
    vs(g, 1200, at(C.noDataW)(t), ['TABLE', 'stores the rows'], ['VIEW', 'stores no data, only a way to look']); }
  else if (t < C.s5) { shutterHead(g, ['1  Database view', 'joins in the DB'], 170, 80, t, C.s4, ['database']); tiles(g, t);
    codeCard(g, CX, 1040, 'USE IT LIKE A TABLE', ['SELECT vbeln, posnr, matnr', '  FROM zv_order_items', '  INTO TABLE @DATA(lt_items).'], { a: at(C.selW - 0.2)(t), hot: (i, tk) => (i === 1 && tk === 'zv_order_items' ? at(C.selW + 0.3)(t) : 0) });
    chip(g, 1340, '2+ tables = read only', at(C.roW)(t), CREAM, INK, 32); }
  else if (t < C.s6) { shutterHead(g, ['2  Projection view', 'one table, few fields'], 170, 74, t, C.s5, ['projection']); tiles(g, t);
    vs(g, 1150, at(C.keyW)(t), ['NOT ALLOWED', 'joins, conditions'], ['YOU PICK', 'the fields of 1 table']); chip(g, 1330, 'MARA: just MATNR, MTART, MATKL', at(C.fieldsW)(t), CREAM, INK, 32); }
  else if (t < C.s7) { shutterHead(g, ['3  Maintenance view', 'edit them in SM30'], 170, 74, t, C.s6, ['maintenance', 'sm30']); tiles(g, t);
    chip(g, 1130, 'Tables linked by foreign keys', at(C.fkW)(t), CREAM, INK, 32); chip(g, 1250, 'Table Maintenance Generator  >  SM30', at(C.sm30W)(t), ORANGE, INK, 32); }
  else if (t < C.s8) { shutterHead(g, ['4  Help view', 'for F4 search help'], 170, 80, t, C.s7, ['help', 'f4']); tiles(g, t);
    chip(g, 1130, 'The selection method of a search help', at(C.methodW)(t), CREAM, INK, 32); chip(g, 1250, 'No SELECT on it in code', at(C.noSelW)(t), '#F3C2B8', INK, 32); }
  else { shutterHead(g, ['A window,', 'not a copy'], 170, 90, t, C.s8, ['window']); tiles(g, t);
    chip(g, 1100, 'S/4HANA: new reads use CDS views', at(C.cdsW)(t), CREAM, INK, 30);
    chip(g, 1210, 'Which view feeds SM30? Comment it', at(C.cmW - 0.1)(t), ORANGE, INK, 31);
    chip(g, 1320, 'Send this to someone with an SAP interview', at(C.sendW - 0.1)(t), CREAM, INK, 29); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.crackW = Math.min(s.t1 - 1.0, Math.max(s.t0 + 2.2, K(s, 'costs', 0.75))); return [['pop', s.t0 + 0.3], ['error', C.crackW]]; }),
  term: S(3, s => { C.noDataW = Math.max(s.t0 + 0.6, K(s, 'stores', 0.2)); C.windowW = Math.max(C.noDataW + 0.6, K(s, 'window', 0.5, C.noDataW)); return [['tick', C.noDataW], ['land', C.windowW]]; }),
  dbv: S(4, s => { C.joinW = Math.max(s.t0 + 0.8, K(s, 'joins', 0.25)); C.selW = Math.max(C.joinW + 0.8, K(s, 'select', 0.55, C.joinW)); C.roW = Math.max(C.selW + 1.0, K(s, 'read', 0.85, C.selW)); return [['tick', C.joinW], ['tick', C.selW], ['error', C.roW]]; }),
  proj: S(5, s => { C.keyW = Math.max(s.t0 + 0.8, K(s, 'keyhole', 0.4)); C.fieldsW = Math.max(C.keyW + 1.0, K(s, 'material', 0.8, C.keyW)); return [['tick', C.keyW], ['land', C.fieldsW]]; }),
  maint: S(6, s => { C.fkW = Math.max(s.t0 + 0.8, K(s, 'foreign', 0.3)); C.sm30W = Math.max(C.fkW + 1.2, K(s, 'generate', 0.65, C.fkW)); return [['tick', C.fkW], ['land', C.sm30W]]; }),
  help: S(7, s => { C.methodW = Math.max(s.t0 + 1.0, K(s, 'selection', 0.45)); C.noSelW = Math.max(C.methodW + 0.8, K(s, 'can', 0.8, C.methodW)); return [['tick', C.methodW], ['error', C.noSelW]]; }),
  hired: S(8, s => { C.cdsW = Math.max(s.t0 + 1.5, K(s, 'new', 0.3)); C.cmW = Math.max(C.cdsW + 0.8, K(s, 'comment', 0.6, C.cdsW)); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.8, C.cmW)); return [['tick', C.cdsW], ['pop', C.cmW], ['pop', C.sendW]]; }),
};
