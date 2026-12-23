// Real project scenario: two users edit the same Z-record, one change vanishes (cinematic engine + isometric map camera, 24 Dec 2026)
// CREATIVE DIRECTION: "The open-plan office floor plan". One cream concrete isometric board on cocoa brown (REEL_ENGINE_RULES
// 7.13), a teal carpet path leads from room to room and the camera glides along it, earlier rooms softly blurred. Analogy
// start to end: a shared meeting room with no name board on the door; two people walk in and the last one out decides how it
// looks. A lock object = putting your name on the door before you go in.
// Stations: two desks + the record card ZMAT_PRICE (Priya 120, Arjun discount) -> change-log printer (junior: both saves OK)
// -> meeting room (cause: the last save wins, price flips back to 100) -> door with a name board (term: lock object EZ...,
// ENQUEUE / DEQUEUE) -> SM12 wall screen (fix) -> door with an open side passage (insider: locks are logical, lock then read).
// Motion: headline = a sliding office door panel slides open and reveals each line; wrong = the junior's sticky note is
// peeled off and falls curling; entrance = props rise out of the floor on a lift platform; emphasis = marching-ants dashed
// selection box; labels = brushed door name plates with two screws; numbers = odometer rollers roll to the value. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#3B2A25', BG2 = '#4A362F', FLOOR = '#EFE6D8', FLOOR2 = '#E2D6C3', TEAL = '#2BB3A3', AMBER = '#F2A541', RED = '#D9483B', GRN = '#3E9B5F', INK = '#2A211D', PLATE = '#D9DDE0', WALL = '#CFC3B0', WOOD = '#A87B55';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'office';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { desks: [0, 0], log: [1150, 0], room: [1150, 1150], door: [2300, 1150], sm12: [2300, 2300], gap: [3450, 2300] };
const ORDER = ['desks', 'log', 'room', 'door', 'sm12', 'gap'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 260, y + 260); return { x: c.x, y: c.y + dy, dolly, rot }; };
const rise = (k) => lerp(-120, 0, eo(clamp(k)));   // lift-platform entrance: props rise out of the floor

function board(g, t) {
  isoTile(g, -450, -450, 4500, 3300, FLOOR, { edge: 'rgba(42,33,29,0.2)' });
  g.strokeStyle = 'rgba(42,33,29,0.07)'; g.lineWidth = 2;   // concrete slab joints
  for (let x = -450; x <= 4050; x += 300) { const [a, b] = P2(x, -450), [c, d] = P2(x, 2850); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  for (let y = -450; y <= 2850; y += 300) { const [a, b] = P2(-450, y), [c, d] = P2(4050, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  // teal carpet path between rooms
  const path = [[260, 260], [1410, 260], [1410, 1410], [2560, 1410], [2560, 2560], [3710, 2560]];
  for (let i = 0; i < path.length - 1; i++) { const [x0, y0] = path[i], [x1, y1] = path[i + 1], hor = y0 === y1;
    isoTile(g, Math.min(x0, x1) - (hor ? 0 : 70), Math.min(y0, y1) - (hor ? 70 : 0), hor ? Math.abs(x1 - x0) : 140, hor ? 140 : Math.abs(y1 - y0), '#7FC9BE', { z: 4, edge: 'rgba(0,0,0,0.12)' }); }
}
function base(g, k, col = FLOOR2) { const [x, y] = ST[k]; isoTile(g, x, y, 540, 540, col, { z: 18, edge: 'rgba(42,33,29,0.25)' }); }
function plate(g, x, y, z, s, a = 1, col = PLATE, fg = INK, px = 28) {   // brushed door name plate with two screws
  if (a <= 0) return; const [px0, py0] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.translate(px0, py0 + lerp(20, 0, eo(clamp(a))));
  g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 56; lift(g, 6, 0.3); g.fillStyle = col; rr(g, -w / 2, -26, w, 52, 6); g.fill(); flat(g);
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2; g.stroke(); g.fillStyle = 'rgba(0,0,0,0.35)'; [-w / 2 + 12, w / 2 - 12].forEach(sx => { g.beginPath(); g.arc(sx, 0, 4, 0, TAU); g.fill(); });
  txt(g, s, 0, 1, px, { color: fg, align: 'center', wt: 900 }); g.restore();
}
function roller(g, x, y, val, k, px = 34) {   // odometer rollers roll to the value (screen or world space)
  const s = String(val); g.save(); g.font = `900 ${px}px JBMono`; const cw = px * 0.72;
  s.split('').forEach((ch, i) => { const cx = x + (i - s.length / 2) * (cw + 6); g.fillStyle = INK; rr(g, cx, y - px * 0.7, cw, px * 1.4, 4); g.fill();
    g.save(); g.beginPath(); g.rect(cx, y - px * 0.7, cw, px * 1.4); g.clip(); const off = (1 - eo(clamp(k * 1.2 - i * 0.08))) * px * 3;
    txt(g, ch, cx + cw / 2, y + off, px, { color: '#FFF', align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }); g.restore();
}
function record(g, x, y, z, price, disc, hl = 0) {   // the Z-table record card standing on the cabinet
  const [px, py] = P2(x, y, z); g.save(); g.translate(px, py); lift(g, 8, 0.3); g.fillStyle = '#FFFFFF'; rr(g, -150, -150, 300, 150, 10); g.fill(); flat(g);
  g.strokeStyle = hl > 0 ? RED : 'rgba(0,0,0,0.25)'; g.lineWidth = hl > 0 ? 6 : 2; g.stroke();
  g.fillStyle = TEAL; rr(g, -150, -150, 300, 40, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'ZMAT_PRICE · M-4711', 0, -130, 20, { color: '#fff', align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, 'price', -120, -82, 24, { color: INK, wt: 800 }); txt(g, '₹' + price, 120, -82, 30, { color: hl > 0 ? RED : INK, wt: 900, align: 'right', fam: 'JBMono' });
  txt(g, 'discount', -120, -34, 24, { color: INK, wt: 800 }); txt(g, disc + '%', 120, -34, 30, { color: INK, wt: 900, align: 'right', fam: 'JBMono' }); g.restore();
}
function deskSet(g, x, y, name) { isoBox(g, x, y, 18, 200, 130, 80, WOOD); isoBox(g, x + 50, y + 20, 98, 90, 14, 70, '#2E3440'); const [nx, ny] = P2(x + 100, y + 160, 18); txt(g, name, nx, ny + 26, 26, { color: INK, align: 'center', wt: 900 }); }
// station A: two desks and the shared record
function desks(g, t) {
  base(g, 'desks'); const [x, y] = ST.desks; deskSet(g, x + 40, y + 330, 'Arjun'); deskSet(g, x + 330, y + 40, 'Priya');
  isoBox(g, x + 330, y + 330, 18, 150, 150, 120, '#8E9AA6');   // cabinet = the Z table
  const p = t > C.arjunW ? 100 : t > C.priyaW ? 120 : 100, d = t > C.arjunW ? 8 : 5; record(g, x + 400, y + 400, 140, p, d, t > C.arjunW ? 1 : 0);
}
// station B: change log printer, both saves look fine
function log(g, t) {
  base(g, 'log'); const [x, y] = ST.log, k = at(C.logW, 1.2)(t); isoBox(g, x + 180, y + 180, 18 + rise(k) * 0, 200, 160, 90, '#5C6670');
  const [px, py] = P2(x + 280, y + 340, 108); g.save(); g.translate(px, py); const len = 260 * eo(k); g.fillStyle = '#FFFFFF'; lift(g, 6, 0.3); g.fillRect(-130, 0, 260, len); flat(g);
  g.beginPath(); g.rect(-130, 0, 260, len); g.clip();
  [['10:01', 'Priya', 'price 120'], ['10:02', 'Arjun', 'discount 8']].forEach(([tm, who, what], i) => { txt(g, tm + '  ' + who, -112, 44 + i * 110, 24, { color: INK, wt: 900, fam: 'JBMono' }); txt(g, what + '  ✓ saved', -112, 80 + i * 110, 22, { color: GRN, wt: 800 }); });
  g.restore();
}
// station C: meeting room, the last one out decides
function room(g, t) {
  base(g, 'room', '#E6DCCB'); const [x, y] = ST.room; isoBox(g, x, y, 18, 540, 24, 150, WALL); isoBox(g, x, y, 18, 24, 540, 150, WALL);
  isoBox(g, x + 170, y + 170, 18, 220, 160, 60, WOOD);   // table
  const k = at(C.lastW, 1.4)(t); [[x + 130, y + 150], [x + 420, y + 150], [x + 130, y + 370], [x + 420, y + 370]].forEach(([cx, cy], i) => { const sh = i % 2 ? lerp(0, -60, eio(k)) : lerp(-60, 0, eio(k)); isoBox(g, cx + sh, cy, 18, 50, 50, 40, i % 2 ? AMBER : TEAL); });
  record(g, x + 290, y + 260, 150, t > C.lastW + 0.8 ? 100 : 120, 8, t > C.lastW + 0.8 ? 1 : 0);
}
// station D: door with the name board = lock object
function door(g, t) {
  base(g, 'door'); const [x, y] = ST.door, a = at(C.termW, 0.8)(t); isoBox(g, x + 60, y + 60, 18, 420, 40, 230, WALL); isoBox(g, x + 220, y + 98, 18, 120, 6, 190, a > 0.5 ? '#6E7F8C' : WOOD);
  plate(g, x + 280, y + 104, 200, 'EZ_ZMATPRICE', a, TEAL, '#fff', 26);
  const nm = at(C.enqW, 0.6)(t), rel = at(C.deqW, 0.6)(t); if (nm > 0 && rel < 1) plate(g, x + 280, y + 104, 138, 'Priya inside', nm * (1 - rel), AMBER, INK, 26);
  plate(g, x + 160, y + 380, 60, 'ENQUEUE_EZ_ZMATPRICE', nm, '#FFFFFF', INK, 22); plate(g, x + 400, y + 380, 60, 'DEQUEUE_EZ_ZMATPRICE', rel, '#FFFFFF', INK, 22);
}
// station E: SM12 wall screen
function sm12(g, t) {
  base(g, 'sm12'); const [x, y] = ST.sm12, k = at(C.smW, 0.6)(t); isoBox(g, x + 60, y + 60, 18, 420, 30, 260, '#2E3440');
  const [sx, sy] = P2(x + 270, y + 92, 200); g.save(); g.translate(sx, sy); g.transform(1, -0.577 * 0, 0, 1, 0, 0);
  g.fillStyle = '#10161C'; rr(g, -190, -110, 380, 200, 8); g.fill(); txt(g, 'SM12  ·  lock entries', -170, -84, 22, { color: TEAL, wt: 900, fam: 'JBMono' });
  if (k > 0) { g.globalAlpha = clamp(k * 2); txt(g, 'PRIYA   EZ_ZMATPRICE', -170, -30, 22, { color: '#FFF', wt: 800, fam: 'JBMono' }); txt(g, 'M-4711        E', -170, 10, 22, { color: AMBER, wt: 800, fam: 'JBMono' }); }
  g.restore(); const busy = at(C.busyW, 0.6)(t); if (busy > 0) { const [ax, ay] = P2(x + 400, y + 400, 18); actor(g, ax, ay - 136, 0.85, t, 'accountant', SEED() + 'priya', { pose: 'shrug', mood: 'think', label: 'Arjun', alpha: busy }); }
}
// station F: a side passage around the door = locks are only logical
function gap(g, t) {
  base(g, 'gap'); const [x, y] = ST.gap; isoBox(g, x + 60, y + 60, 18, 260, 40, 230, WALL); isoBox(g, x + 380, y + 60, 18, 100, 40, 230, WALL);
  plate(g, x + 200, y + 104, 200, 'Priya inside', 1, AMBER, INK, 26);
  const k = at(C.walkW, 2.2)(t); if (k > 0) { const [ax, ay] = P2(lerp(x + 350, x + 350, k), lerp(y + 420, y - 60, eio(k)), 18); actor(g, ax, ay - 136, 0.85, t, 'staff', SEED() + 'rogue', { pose: 'stand', mood: 'smug', label: 'no ENQUEUE' }); }
  if (t > C.readW) { const r = at(C.readW, 0.6)(t); plate(g, x + 270, y + 400, 60, '1 lock  2 read again  3 save', r, '#FFFFFF', INK, 24); }
}
const DRAW = { desks, log, room, door, sm12, gap };

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // a sliding office door panel slides open and reveals each line
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.28, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 36, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, x0, y0, bw, bh, 8); g.fill(); flat(g);
  lines.forEach((l, i) => { const yy = y0 + 18 + lh * (i + 0.5); let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(w => { const ww = g.measureText(w + ' ').width, on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? TEAL : INK, wt: 900 }); x += ww; });
    const k = eo(seg(t, t0 + i * 0.15, t0 + i * 0.15 + 0.55)); if (k < 1) { const pw = (bw - 16) * (1 - k); g.fillStyle = '#B9C4CA'; g.fillRect(x0 + 8, yy - lh / 2, pw, lh); g.fillStyle = '#8D99A0'; g.fillRect(x0 + 8 + pw - 10, yy - lh / 2, 10, lh); g.fillStyle = '#6B767D'; rr(g, x0 + 8 + pw - 46, yy - 8, 26, 16, 6); g.fill(); } });
  g.restore();
}
function ants(g, x, y, w, h, k, t) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.strokeStyle = TEAL; g.lineWidth = 4; g.setLineDash([12, 8]); g.lineDashOffset = -t * 40; g.strokeRect(x - 6, y - h / 2 - 4, w + 12, h + 8); g.restore(); }
const KW = /^(CALL|FUNCTION|EXPORTING|EXCEPTIONS|IF|ENDIF|MESSAGE|OTHERS|=)$/;
function card(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 28, h = 92 + lines.length * 48; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(50, 0, eo(clamp(a))));
  lift(g, 16, 0.45); g.fillStyle = '#FBF8F2'; rr(g, -w / 2, 0, w, h, 8); g.fill(); flat(g); g.fillStyle = TEAL; rr(g, -w / 2, 0, 14, h, { upperLeft: 8, lowerLeft: 8 }); g.fill();
  txt(g, title, -w / 2 + 36, 32, 24, { color: TEAL, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 84 + i * 48; let xx = -w / 2 + 36; l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
    ants(g, xx, yy, tw, px * 1.2, hot, globalThis.__t || 0); txt(g, tk, xx, yy, px, { color: KW.test(tk) ? '#2878A0' : tk.startsWith("'") ? GRN : tk.startsWith('"') ? '#8A7F74' : INK, fam: 'JBMono', wt: 700 }); xx += tw; }); });
  g.restore();
}
function note(g, x, y, s, a, peel = 0) {   // the junior's sticky note; wrong answer = peeled off and falls curling
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(peel, 0.7, 1)); const fall = eio(peel); g.translate(x + fall * 120, y + fall * 900); g.rotate(-0.04 + fall * 1.6);
  lift(g, 10, 0.4); g.fillStyle = '#FFE873'; g.beginPath(); g.moveTo(-230, -70); g.lineTo(230, -70); g.lineTo(230, 50 - peel * 40); g.quadraticCurveTo(180, 80, 130 - peel * 60, 70); g.lineTo(-230, 70); g.closePath(); g.fill(); flat(g);
  txt(g, s, 0, 0, 36, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 130, 50); g.lineTo(w / 2 - 100, 124); g.lineTo(w / 2 - 200, 54); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 36); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 248 * k; g.fillStyle = '#FBF8F2'; rr(g, x - 236, y - 72, 472, 144, 8); g.fill(); g.fillStyle = col; g.fillRect(x - 236, y - 72, 472, 12);
    s.forEach((l, i) => txt(g, l, x, y - 18 + i * 48, i ? 27 : 34, { color: i ? INK : col, align: 'center', wt: 900 })); }); g.restore(); }

function draw(g, t) {
  globalThis.__t = t; g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('desks', -0.04, 0.01)], [C.s3 - 0.2, camOn('desks', 0.04, 0), 'o'],
    [C.s3 + 1.0, camOn('log', -0.06, -0.01), 'io'], [C.s4 - 0.2, camOn('log', 0.02, -0.01), 'lin'],
    [C.s4 + 1.0, camOn('room', -0.1, 0.012), 'io'], [C.s5 - 0.2, camOn('room', -0.02, 0.006), 'lin'],
    [C.s5 + 1.0, camOn('door', -0.04, -0.01), 'io'], [C.s6 - 0.2, camOn('door', 0.04, -0.01), 'lin'],
    [C.s6 + 1.0, camOn('sm12', -0.08, 0.01), 'io'], [C.s7 - 0.2, camOn('sm12', -0.02, 0), 'lin'],
    [C.s7 + 1.0, camOn('gap', -0.06, -0.012), 'io'], [C.s8 - 0.2, camOn('gap', 0.0, 0), 'lin'],
    [C.s8 + 2.2, { ...isoCam(1900, 1400), y: isoCam(1900, 1400).y + 250, dolly: -1.75, rot: 0 }, 'io'], [C.end, { ...isoCam(1900, 1400), y: isoCam(1900, 1400).y + 240, dolly: -1.8 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 270, y + 270); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -1.0; };
  layer(g, cam, 1, g2 => board(g2, t));
  layer(g, { ...cam, focus: 1.6 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 10 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.6) { const [px, py] = P2(ST.desks[0] + 60, ST.desks[1] + 250, 18), [ax, ay] = P2(ST.desks[0] + 250, ST.desks[1] + 20, 18), s = 0.85;
      actor(g2, px, py - 136, s, t, 'accountant', SEED() + 'priya', { pose: t > C.arjunW ? 'shrug' : t > C.priyaW ? 'type' : 'stand', mood: t > C.arjunW ? 'think' : 'neutral', label: '' });   // Arjun (left desk)
      actor(g2, ax, ay - 136, s, t, 'sales', SEED() + 'arjun', { pose: t > C.arjunW ? 'panic' : 'type', mood: t > C.arjunW ? 'shock' : 'neutral' }); }   // Priya (right desk)
    if (t > C.s2 - 0.2 && t < C.s3 + 0.6) { const [cx, cy] = P2(ST.desks[0] + 500, ST.desks[1] + 220, 18); actor(g2, cx, cy - 136, 0.9, t, 'customer', SEED() + 'client', { pose: 'point', mood: 'angry', look: -1, talk: t > C.askW && t < C.askW + 1.6, alpha: seg(t, C.s2 - 0.2, C.s2 + 0.4) }); }
    if (t > C.s3 && t < C.s4 + 0.8) { const [jx, jy] = P2(ST.log[0] + 60, ST.log[1] + 400, 18); actor(g2, jx, jy - 136, 0.85, t, 'intern', SEED() + 'junior', { pose: t > C.blameW ? 'point' : 'type', mood: t > C.blameW ? 'smug' : 'think' }); }
    if (t > C.s6 && t < C.s7 + 0.8) { const [sx, sy] = P2(ST.sm12[0] + 60, ST.sm12[1] + 420, 18); actor(g2, sx, sy - 136, 0.85, t, 'boss', SEED() + 'senior', { pose: 'point', mood: 'happy', look: 1 }); }
  });
  // ───── screen layer ─────
  if (t < C.s2) { headline(g, ['Two users saved.', 'One change vanished.'], 150, 76, t, -1, ['vanished']); }
  else if (t < C.s3) { headline(g, ['Price 120.', 'Back to 100?'], 150, 84, t, C.s2, ['120', '100']); bubble(g, CX + 40, 470, 'Who deleted my change?', at(C.askW - 0.2)(t), 720); }
  else if (t < C.s4) { headline(g, ['The log says:', 'both saved fine'], 150, 80, t, C.s3, ['both']); note(g, CX, 1250, 'Priya forgot to save', at(C.blameW)(t), 0); }
  else if (t < C.s5) { headline(g, ['The last save', 'wins'], 150, 88, t, C.s4, ['last']); note(g, CX, 1250, 'Priya forgot to save', 1, at(C.s4 + 0.1, 1.1)(t)); vs(g, 1250, at(C.lastW + 0.8)(t), ['Arjun\'s screen', 'still had ₹100'], ['his save', 'wrote it back']); }
  else if (t < C.s6) { headline(g, ['A name on the door', 'before you go in'], 150, 74, t, C.s5, ['name']); vs(g, 1260, at(C.deqW + 0.3)(t), ['no lock', 'last save wins'], ['lock object', 'one editor at a time']); }
  else if (t < C.s7) { headline(g, ['Lock first,', 'then edit'], 150, 86, t, C.s6, ['lock']);
    card(g, CX, 1000, 'BEFORE THE EDIT SCREEN', ["CALL FUNCTION 'ENQUEUE_EZ_ZMATPRICE'", '  EXPORTING matnr = lv_matnr', '  EXCEPTIONS foreign_lock = 1 OTHERS = 2.', 'IF sy-subrc <> 0.', "  MESSAGE |Locked by { sy-msgv1 }| TYPE 'E'.", 'ENDIF.'], { a: at(C.s6 + 0.3)(t), px: 27, hot: (i, tk) => (i === 3 && tk === 'sy-subrc' ? at(C.subrcW)(t) : i === 4 && tk === 'sy-msgv1' ? at(C.busyW)(t) : 0) }); }
  else if (t < C.s8) { headline(g, ['Insider: the lock', 'is only a name'], 150, 78, t, C.s7, ['name']); }
  else { headline(g, ['Lock, read, change,', 'save, release'], 150, 76, t, C.s8, ['lock', 'release']);
    roller(g, CX, 1190, 'SM??', at(C.cmW - 0.2, 1)(t), 40);
    chip(g, 1290, 'Which T-code shows the locks? Comment it', at(C.cmW - 0.1)(t), TEAL, '#fff', 30); }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.priyaW = K(s, 'priya', 0.1); C.arjunW = Math.max(C.priyaW + 1.5, K(s, 'arjun', 0.45, C.priyaW)); C.askW = Math.max(C.arjunW + 1.0, K(s, 'who', 0.8, C.arjunW)); return [['tick', C.priyaW], ['error', C.arjunW + 1.2], ['pop', C.askW]]; }),
  junior: S(3, s => { C.logW = s.t0 + 0.8; C.blameW = Math.max(C.logW + 1.6, K(s, 'says', 0.6)); return [['tick', C.logW], ['pop', C.blameW]]; }),
  cause: S(4, s => { C.lastW = Math.max(s.t0 + 1.0, K(s, 'last', 0.45)); return [['snap', C.lastW], ['error', C.lastW + 0.8]]; }),
  term: S(5, s => { C.termW = Math.max(s.t0 + 0.8, K(s, 'lock', 0.35)); C.enqW = Math.max(C.termW + 1.2, K(s, 'enqueue', 0.7, C.termW)); C.deqW = Math.max(C.enqW + 0.8, K(s, 'dequeue', 0.85, C.enqW)); return [['land', C.termW], ['tick', C.enqW], ['tick', C.deqW]]; }),
  fix: S(6, s => { C.subrcW = Math.max(s.t0 + 1.2, K(s, 'subrc', 0.3)); C.busyW = Math.max(C.subrcW + 0.6, K(s, 'locked', 0.45, C.subrcW)); C.smW = Math.max(C.busyW + 1.0, K(s, 'watch', 0.8, C.busyW)); return [['tick', C.subrcW], ['error', C.busyW], ['land', C.smW]]; }),
  insider: S(7, s => { C.walkW = Math.max(s.t0 + 1.0, K(s, 'never', 0.35)); C.readW = Math.max(C.walkW + 1.6, K(s, 'read', 0.75, C.walkW)); return [['pop', C.walkW], ['tick', C.readW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.55); return [['pop', C.s8 + 0.2], ['pop', C.cmW]]; }),
};
