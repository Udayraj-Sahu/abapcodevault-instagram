// CDS & RAP Mastery Day 12: CASE and CAST in CDS (cinematic engine + isometric map camera, 24 Dec 2026)
// CREATIVE DIRECTION: "The mango mandi sorting yard". One plywood isometric board (REEL_ENGINE_RULES 7.13); a conveyor belt
// runs station to station and the camera glides along it, earlier stations softly blurred. Analogy start to end: a mango
// sorter reads the stamp on each crate and sends it down the right lane = CASE turns a status code into words;
// repacking mangoes into a different box = CAST changes a value's type.
// Stations: dispatch desk (codes A/B/C, copied IF blocks) -> simple CASE sorting gate (lanes Open / In process / Completed /
// Unknown) -> weighing scale (searched CASE: conditions, first match wins) -> repacking press (CAST netwr as fltp)
// -> one-way chute (insider: FLTP never casts back, not for posted money).
// Motion: headline = each line hauled up on a rope pulley and settling with a swing; wrong = the copied IF sheets are fed
// into a mango press and come out as pulp; entrance = crates ride in on the belt and tip into a lane; emphasis = a
// yellow sticker slapped on at an angle; labels = stencilled crate slats; numbers = a scale needle swinging to the value.
// NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#183A33', BG2 = '#21483F', PLY = '#E3C48F', PLY2 = '#D2AE72', CRATE = '#B9824A', MANGO = '#FFB000', LEAF = '#4C9A52', INK = '#2B1D0E', CREAM = '#FFF6E2', RED = '#D9442B', GRN = '#2E9E5B', STEEL = '#8E9AA0';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'mandi';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
// stations on the board (iso world units)
const ST = { desk: [0, 0], gate: [950, 0], scale: [950, 950], press: [1900, 950], chute: [1900, 1900] };
const camOn = (k, dolly = 0, rot = 0, dy = 70) => { const [x, y] = ST[k], c = isoCam(x + 200, y + 200); return { x: c.x, y: c.y + dy, dolly, rot }; };
const P2 = (x, y, z = 0) => isoPt(x, y, z);

// ───────── board ─────────
function board(g, t) {
  isoTile(g, -420, -420, 2900, 2900, PLY, { edge: 'rgba(43,29,14,0.25)' });
  g.strokeStyle = 'rgba(120,80,30,0.16)'; g.lineWidth = 2;   // plywood planks
  for (let x = -420; x <= 2480; x += 160) { const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  // conveyor belt: desk -> gate -> scale -> press -> chute
  const path = [[260, 260], [1210, 260], [1210, 1210], [2160, 1210], [2160, 2160]];
  for (let i = 0; i < path.length - 1; i++) { const [x0, y0] = path[i], [x1, y1] = path[i + 1], hor = y0 === y1;
    const bx = Math.min(x0, x1) - (hor ? 0 : 60), by = Math.min(y0, y1) - (hor ? 60 : 0), w = hor ? Math.abs(x1 - x0) : 120, d = hor ? 120 : Math.abs(y1 - y0);
    isoBox(g, bx, by, 0, w, d, 18, '#3E3A36', { edge: 'rgba(0,0,0,0.25)' });
    g.strokeStyle = 'rgba(255,246,226,0.28)'; g.lineWidth = 3; const n = Math.floor((hor ? w : d) / 60), off = (t * 70) % 60;   // moving belt slats
    for (let k = 0; k < n; k++) { const s = k * 60 + off; const [a, b] = hor ? P2(bx + s, by + 8, 18) : P2(bx + 8, by + s, 18), [c, dd] = hor ? P2(bx + s, by + 112, 18) : P2(bx + 112, by + s, 18); g.beginPath(); g.moveTo(a, b); g.lineTo(c, dd); g.stroke(); } }
}
function base(g, k, col = PLY2) { const [x, y] = ST[k]; isoTile(g, x, y, 520, 520, col, { z: 20, edge: 'rgba(43,29,14,0.3)' }); }
function crate(g, x, y, z, letter, { s = 1, lid = CRATE, txtCol = CREAM, mangoes = true } = {}) {   // wooden crate with a stencilled letter
  const w = 110 * s, h = 70 * s; isoBox(g, x, y, z, w, w, h, lid, { edge: 'rgba(43,29,14,0.45)' });
  if (mangoes) for (let i = 0; i < 4; i++) { const [mx, my] = P2(x + w * (0.3 + (i % 2) * 0.4), y + w * (0.3 + Math.floor(i / 2) * 0.4), z + h + 6); g.fillStyle = MANGO; g.beginPath(); g.ellipse(mx, my, 20 * s, 14 * s, 0.3, 0, TAU); g.fill(); g.fillStyle = LEAF; g.beginPath(); g.ellipse(mx + 10 * s, my - 10 * s, 8 * s, 4 * s, -0.6, 0, TAU); g.fill(); }
  if (letter) { const [lx, ly] = P2(x + w / 2, y + w, z + h / 2); g.save(); g.translate(lx - 24 * s, ly - 4 * s); g.transform(1, -0.5, 0, 1, 0, 0); txt(g, letter, 0, 0, 44 * s, { color: txtCol, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
}
function slat(g, x, y, z, plain, a = 1, col = '#7A4E25') {   // stencilled crate slat standing on the board
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.translate(px, py - lerp(30, 0, eo(clamp(a))));
  g.font = '900 30px InterTight'; const w = g.measureText(plain).width + 44; g.fillStyle = col; rr(g, -w / 2, -26, w, 52, 6); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2; g.stroke();
  txt(g, plain, 0, 1, 30, { color: CREAM, align: 'center', wt: 900 }); g.restore();
}
// station A: dispatch desk with the status codes and the copied IF sheets
function desk(g, t) {
  base(g, 'desk'); const [x, y] = ST.desk;
  isoBox(g, x + 60, y + 300, 20, 260, 160, 90, '#8A5A2E');   // desk
  ['A', 'B', 'C'].forEach((l, i) => crate(g, x + 330 + (i % 2) * 20, y + 40 + i * 120, 20, l, { s: 0.9 }));
  // copied IF sheets on the desk, later crushed by the press
  const crush = at(C.crushW, 1.2)(t), n = t > C.copyW ? Math.min(10, 1 + Math.floor((t - C.copyW) * 3)) : 0;
  for (let i = 0; i < n; i++) { if (crush > 0 && i >= Math.ceil(10 * (1 - crush))) continue; isoBox(g, x + 90 + (i % 3) * 8, y + 330 - (i % 3) * 8, 110 + i * 7, 170, 110, 5, i === 9 ? '#FFD0C4' : CREAM, { edge: 'rgba(43,29,14,0.35)', lw: 1.5 }); }
  if (crush > 0) { const [px, py] = P2(x + 170, y + 380, 260); g.save(); g.globalAlpha = clamp(crush * 3) * (1 - seg(t, C.s4 + 0.6, C.s4 + 1.4));
    isoBox(g, x + 120, y + 330, 220, 120, 120, 40, STEEL); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? MANGO : '#E8A000'; g.beginPath(); g.arc(px - 60 + i * 15, py + 70 + Math.sin(i * 2) * 10 + crush * 60, 9, 0, TAU); g.fill(); } g.restore(); }
}
// station B: simple CASE sorting gate with four lanes
const LANES = [['Open', 'A'], ['In process', 'B'], ['Completed', 'C'], ['Unknown', 'else']];
function gate(g, t) {
  base(g, 'gate'); const [x, y] = ST.gate;
  isoBox(g, x + 40, y + 60, 20, 60, 400, 210, '#5E6E66'); isoBox(g, x + 40, y + 60, 230, 60, 400, 26, MANGO);   // gate frame with the reader bar
  const [rx, ry] = P2(x + 70, y + 260, 250); txt(g, 'CASE gbstk', rx, ry - 34, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  LANES.forEach(([lab, code], i) => { const ly = y + 70 + i * 105, on = i < 3 ? at(C.termW + 0.4 + i * 0.35)(t) : at(C.elseW)(t); if (on <= 0) return;
    isoBox(g, x + 160, ly, 20, 330, 80, 10, i === 3 ? '#C9B79A' : '#C79A5A', { edge: 'rgba(43,29,14,0.35)' });
    slat(g, x + 470, ly + 40, 60, lab, on, i === 3 ? '#8C7B66' : i === 2 ? GRN : '#7A4E25'); });
  // crates ride through the gate and slide down their lane
  [['C', 2, C.termW + 1.1], ['A', 0, C.termW + 1.8], ['B', 1, C.termW + 2.5], ['Z', 3, C.elseW + 0.4]].forEach(([l, lane, w0]) => { const k = at(w0, 1.6)(t); if (k <= 0) return;
    const kk = eio(k), cx = lerp(x - 80, x + 300, kk), cy = lerp(y + 210, y + 70 + lane * 105 - 15, kk); crate(g, cx, cy, 30, l, { s: 0.75, lid: l === 'Z' ? '#9A8F80' : CRATE }); });
}
// station C: weighing scale = searched CASE (conditions)
function scale(g, t) {
  base(g, 'scale'); const [x, y] = ST.scale;
  isoBox(g, x + 140, y + 140, 20, 240, 240, 60, '#6C7A80'); isoBox(g, x + 160, y + 160, 80, 200, 200, 12, '#C9D2D6');
  const k = at(C.lakhW, 1.4)(t), v = Math.round(lerp(0, 140000, eo(k)));
  if (k > 0) crate(g, x + 205, y + 205, 92, '', { s: 1 });
  // dial with a needle swinging to the value (numbers device)
  const [dx, dy] = P2(x + 140, y + 380, 230); g.save(); lift(g, 10, 0.35); g.fillStyle = CREAM; g.beginPath(); g.arc(dx, dy, 110, 0, TAU); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.8 + i * 0.14); g.beginPath(); g.moveTo(dx + Math.cos(a) * 88, dy + Math.sin(a) * 88); g.lineTo(dx + Math.cos(a) * 104, dy + Math.sin(a) * 104); g.stroke(); }
  const na = Math.PI * (0.8 + 1.4 * clamp(v / 200000)) + Math.sin(t * 9) * 0.04 * (1 - k); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(dx, dy); g.lineTo(dx + Math.cos(na) * 92, dy + Math.sin(na) * 92); g.stroke();
  txt(g, '₹' + v.toLocaleString('en-IN'), dx, dy + 44, 28, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
  const big = at(C.bigW)(t); slat(g, x + 470, y + 160, 80, 'Big order', big, GRN); slat(g, x + 470, y + 300, 80, 'Medium', at(C.bigW + 0.3)(t) * 0.8); slat(g, x + 470, y + 440, 80, 'Small', at(C.bigW + 0.6)(t) * 0.8);
}
// station D: repacking press = CAST changes the type (the box shape)
function press(g, t) {
  base(g, 'press'); const [x, y] = ST.press, k = at(C.castW, 2.0)(t);
  isoBox(g, x + 190, y + 150, 20, 160, 220, 230, '#4F5D57'); isoBox(g, x + 175, y + 135, 250, 190, 250, 24, MANGO);
  const [lx, ly] = P2(x + 270, y + 370, 160); txt(g, 'CAST', lx, ly, 34, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' });
  // in: a square CURR crate; out: a long flat FLTP tray
  const ink = eio(seg(k, 0, 0.5)), outk = eio(seg(k, 0.5, 1));
  if (k < 0.5) crate(g, lerp(x - 20, x + 200, ink), y + 200, 30, '', { s: 0.9 });
  const [cx, cy] = P2(x + 40, y + 250, 140); txt(g, 'netwr  CURR(15,2)', cx, cy - 40, 24, { color: INK, align: 'center', wt: 800, fam: 'JBMono' });
  if (k > 0.5) { isoBox(g, lerp(x + 360, x + 420, outk), y + 170, 30, 170, 70, 26, '#7FB7A4', { edge: 'rgba(0,0,0,0.3)' });
    const [ox, oy] = P2(x + 520, y + 210, 120); txt(g, 'abap.fltp', ox, oy - 40, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); }
}
// station E: one-way chute (FLTP never comes back)
function chute(g, t) {
  base(g, 'chute'); const [x, y] = ST.chute, a = at(C.backW)(t), b = at(C.moneyW)(t);
  isoBox(g, x + 100, y + 200, 20, 320, 120, 40, '#7FB7A4'); const [ax, ay] = P2(x + 260, y + 260, 70);
  g.save(); g.strokeStyle = GRN; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax - 90, ay - 50); g.lineTo(ax + 60, ay + 36); g.stroke(); g.beginPath(); g.moveTo(ax + 60, ay + 36); g.lineTo(ax + 20, ay + 40); g.moveTo(ax + 60, ay + 36); g.lineTo(ax + 50, ay - 2); g.stroke(); g.restore();
  if (a > 0) { g.save(); g.globalAlpha = clamp(a * 2); const [bx, by] = P2(x + 240, y + 80, 60); g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; const r = 46 * eo(a);
    g.beginPath(); g.moveTo(bx - r, by - r); g.lineTo(bx + r, by + r); g.moveTo(bx + r, by - r); g.lineTo(bx - r, by + r); g.stroke(); txt(g, 'CAST back', bx, by - 80, 28, { color: RED, align: 'center', wt: 900 }); g.restore(); }
  if (b > 0) { crate(g, x + 360, y + 360, 20, '₹', { s: 0.9, mangoes: false, lid: '#6A8C7E' }); slat(g, x + 430, y + 480, 120, 'Estimates only', b, RED); }
}
const DRAW = { desk, gate, scale, press, chute };

// ───────── screen kit (pulley headlines, stencil cards) ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each line hauled up on a rope pulley, swings, settles
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.28, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 36, x0 = CX - bw / 2;
  g.strokeStyle = '#C9A46A'; g.lineWidth = 4; [x0 + 60, x0 + bw - 60].forEach(rx => { g.beginPath(); g.moveTo(rx, 0); g.lineTo(rx, y0); g.stroke(); g.fillStyle = STEEL; g.beginPath(); g.arc(rx, y0 - 4, 10, 0, TAU); g.fill(); });
  lift(g, 10, 0.35); g.fillStyle = 'rgba(255,246,226,0.97)'; rr(g, x0, y0, bw, bh, 12); g.fill(); flat(g); g.strokeStyle = '#7A4E25'; g.lineWidth = 4; g.stroke();
  lines.forEach((l, i) => { const k = seg(t, t0 + i * 0.18, t0 + i * 0.18 + 0.6); if (k <= 0) return; const up = lerp(70, 0, eo(k)), sw = Math.sin(k * 9) * (1 - k) * 0.06;
    g.save(); g.beginPath(); g.rect(x0, y0, bw, bh); g.clip(); g.translate(CX, y0 + 18 + lh * (i + 0.5) + up); g.rotate(sw);
    let x = -g.measureText(l).width / 2; l.split(' ').forEach(w => { const ww = g.measureText(w + ' ').width, on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, 0, size, { color: on ? RED : INK, wt: 900 }); x += ww; }); g.restore(); });
  g.restore();
}
function sticker(g, x, y, w, k) { if (k <= 0) return; g.save(); g.translate(x + w / 2, y); g.rotate(-0.06); g.scale(lerp(1.4, 1, eo(clamp(k * 2))), lerp(1.4, 1, eo(clamp(k * 2)))); g.globalAlpha = 0.55 * clamp(k * 3); g.fillStyle = MANGO; rr(g, -w / 2 - 6, -24, w + 12, 48, 6); g.fill(); g.restore(); }
const KW = /^(case|when|then|else|end|as|cast|select|from|define|view|entity)$/i;
function card(g, x, y, title, lines, o = {}) {   // stencilled plywood code card in screen space
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 940, px = o.px || 30, h = 96 + lines.length * 52; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(40, 0, eo(clamp(a))));
  lift(g, 16, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, h, 10); g.fill(); flat(g); g.strokeStyle = '#7A4E25'; g.lineWidth = 4; g.stroke();
  g.fillStyle = '#7A4E25'; rr(g, -w / 2, 0, w, 56, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, title, -w / 2 + 24, 29, 25, { color: CREAM, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 88 + i * 52; let xx = -w / 2 + 30; g.font = `700 ${px}px JBMono`;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      if (hot > 0) sticker(g, xx, yy, tw, hot); txt(g, tk, xx, yy, px, { color: tk.startsWith("'") || /'$/.test(tk) ? '#2E7D4F' : KW.test(tk) ? RED : INK, fam: 'JBMono', wt: 700 }); xx += tw; }); });
  g.restore();
}
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -58, w, 116, 26); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 90, 126); g.lineTo(-w / 2 + 190, 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 8); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 248 * k; g.fillStyle = CREAM; rr(g, x - 236, y - 72, 472, 144, 10); g.fill(); g.strokeStyle = col; g.lineWidth = 6; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 24 + i * 50, i ? 27 : 34, { color: i ? INK : col, align: 'center', wt: 900 })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('desk', -0.06, -0.01)], [C.s3 - 0.2, camOn('desk', 0.02, 0, 60), 'o'],
    [C.s4 + 0.9, camOn('gate', -0.1, 0.01), 'io'], [C.s5 - 0.2, camOn('gate', -0.02, 0.01), 'lin'],
    [C.s5 + 1.0, camOn('scale', -0.08, -0.01), 'io'], [C.s6 - 0.2, camOn('scale', 0.0, -0.01), 'lin'],
    [C.s6 + 1.0, camOn('press', -0.12, 0.012), 'io'], [C.s7 - 0.2, camOn('press', -0.04, 0.0), 'lin'],
    [C.s7 + 1.0, camOn('chute', -0.06, -0.008), 'io'], [C.s8 - 0.2, camOn('chute', 0.02, 0), 'lin'],
    [C.s8 + 2.2, { ...isoCam(1150, 1150), y: isoCam(1150, 1150).y + 260, dolly: -1.35, rot: 0 }, 'io'], [C.end, { ...isoCam(1150, 1150), y: isoCam(1150, 1150).y + 250, dolly: -1.4 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  g.fillStyle = BG; g.fillRect(0, 0, W, H); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // which stations are near the camera (sharp) and which are far (soft blur)
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 260, y + 260); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 620 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2, t));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => Object.keys(ST).forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { Object.keys(ST).forEach(k => { if (near(k)) DRAW[k](g2, t); });
    // the asker: a curious fresher at the desk; a smiling sorter
    if (t < C.s5 + 0.5) { const [fx, fy] = P2(ST.desk[0] + 140, ST.desk[1] + 120, 20), s = 0.85;
      actor(g2, fx, fy - 160 * s, s, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t < C.s4 ? 'facepalm' : 'cheer', mood: t < C.s3 ? 'think' : t < C.s4 ? 'sweat' : 'happy', look: 1, talk: t > C.s2 && t < C.s2 + 2.0 }); }
    if (t > C.s2 && t < C.s6 + 1) { const [sx, sy] = P2(ST.gate[0] - 40, ST.gate[1] + 470, 20), s = 0.85;
      actor(g2, sx, sy - 160 * s, s, t, 'warehouse', SEED() + 'sorter', { pose: t > C.mangoW ? 'point' : 'wave', mood: 'happy', look: -1, alpha: seg(t, C.s2, C.s2 + 0.6) }); }
  });
  // ───── screen layer (y 150-1440; captions sit below) ─────
  if (t < C.s2) { headline(g, ['Stop writing', 'IF A, IF B, IF C'], 150, 84, t, -1, ['stop']);
    card(g, CX, 1080, 'STATUS TEXT  ·  IN EVERY REPORT', ["IF ls-gbstk = 'A'.  text = 'Open'.", "ELSEIF ls-gbstk = 'B'. ...", "ELSEIF ls-gbstk = 'C'. ..."], { a: 1, w: 900, px: 30 }); }
  else if (t < C.s3) { headline(g, ['What does', 'C even mean?'], 150, 84, t, C.s2, ['c']); bubble(g, CX - 40, 470, 'What does C mean?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 640); }
  else if (t < C.s4) { headline(g, ['The same IF block', 'in every report'], 150, 76, t, C.s3, ['every']);
    card(g, CX, 1060, 'REPORT 10 OF 10  ·  COPIED', ["IF ls-gbstk = 'A'.  text = 'Open'.", "ELSEIF ls-gbstk = 'B'. ...", '" C forgotten'], { a: at(C.copyW)(t), w: 900, px: 30, hot: (i) => (i === 2 ? at(C.forgetW)(t) : 0) }); }
  else if (t < C.s5) { headline(g, ['The view translates', 'the code once'], 150, 76, t, C.s4, ['once']);
    card(g, CX, 1000, 'CASE  ·  SIMPLE', ['case gbstk', "  when 'A' then 'Open'", "  when 'B' then 'In process'", "  when 'C' then 'Completed'", "  else 'Unknown'", 'end as StatusText'], { a: at(C.termW - 0.2)(t), px: 30, hot: (i, tk) => (i === 4 && tk === 'else' ? at(C.elseW)(t) : i === 0 && tk === 'case' ? at(C.termW)(t) : 0) }); }
  else if (t < C.s6) { headline(g, ['Simple vs searched', 'first match wins'], 150, 76, t, C.s5, ['searched', 'first']);
    vs(g, 470, at(C.s5 + 0.4)(t), ['SIMPLE', 'one field = values'], ['SEARCHED', 'a condition per WHEN']);
    card(g, CX, 1050, 'CASE  ·  SEARCHED', ['case', "  when netwr > 100000 then 'Big'", "  when netwr > 10000  then 'Medium'", "  else 'Small'", 'end as OrderSize'], { a: at(C.searchW)(t), px: 30, hot: (i, tk) => (i === 1 && tk === '>' ? at(C.lakhW)(t) : i === 1 && tk === "'Big'" ? at(C.bigW)(t) : 0) }); }
  else if (t < C.s7) { headline(g, ['CAST changes', 'the type'], 150, 84, t, C.s6, ['type']);
    card(g, CX, 1080, 'CAST', ['cast( netwr as abap.fltp ) * 0.03', '  as EstCashback'], { a: at(C.castW)(t), px: 31, hot: (i, tk) => (i === 0 && tk === 'abap.fltp' ? at(C.fltpW)(t) : 0) }); }
  else if (t < C.s8) { headline(g, ['Insider: a float', 'never casts back'], 150, 78, t, C.s7, ['never']);
    vs(g, 1240, at(C.moneyW)(t), ['FLTP', 'rounds: posted money'], ['FLTP', 'estimates only']); }
  else { headline(g, ['CASE: codes to words', 'CAST: a new type'], 150, 72, t, C.s8, ['case', 'cast']);
    chip(g, 1200, 'Which CASE checks greater than? Comment it', at(C.cmW - 0.1)(t), MANGO, INK, 31);
    chip(g, 1300, 'Day 13 tomorrow 10 AM: annotations you must know', at(C.nextW - 0.1)(t), CREAM, INK, 27); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.mangoW = K(s, 'mango', 0.5); return [['pop', s.t0 + 0.2], ['tick', C.mangoW]]; }),
  break: S(3, s => { C.copyW = K(s, 'copies', 0.15); C.forgetW = Math.max(C.copyW + 2.0, K(s, 'forgets', 0.85, C.copyW)); C.crushW = Math.min(s.t1 - 1.3, C.forgetW + 0.7); return [['tick', C.copyW], ['error', C.forgetW], ['snap', C.crushW]]; }),
  term: S(4, s => { C.termW = Math.max(s.t0 + 0.8, K(s, 'case', 0.3)); C.elseW = Math.max(C.termW + 3.0, K(s, 'else', 0.7, C.termW)); return [['land', C.termW], ['tick', C.termW + 1.1], ['tick', C.elseW]]; }),
  searched: S(5, s => { C.searchW = Math.max(s.t0 + 0.8, K(s, 'searched', 0.35)); C.lakhW = Math.max(C.searchW + 0.8, K(s, 'lakh', 0.65, C.searchW)); C.bigW = Math.max(C.lakhW + 1.0, K(s, 'big', 0.78, C.lakhW)); return [['tick', C.searchW], ['tick', C.lakhW], ['land', C.bigW]]; }),
  cast: S(6, s => { C.castW = Math.max(s.t0 + 0.4, K(s, 'repacking', 0.35)); C.fltpW = Math.max(C.castW + 1.0, K(s, 'fltp', 0.6, C.castW + 0.5)); return [['tick', C.castW], ['land', C.fltpW]]; }),
  insider: S(7, s => { C.backW = Math.max(s.t0 + 0.6, K(s, 'back', 0.3)); C.moneyW = Math.max(C.backW + 1.2, K(s, 'money', 0.65, C.backW)); return [['error', C.backW], ['tick', C.moneyW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.5); C.nextW = Math.max(C.cmW + 0.8, K(s, '13', 0.65, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
