// Debugging & performance: ST05 shows the same SELECT 10,000 times (cinematic engine + isometric map camera, 25 Dec 2026)
// CREATIVE DIRECTION: "The night-shift directory enquiry desk". One dark-green self-healing cutting mat board with a white
// grid (REEL_ENGINE_RULES 7.13); the camera glides from station to station, earlier ones softly blurred. Analogy start to
// end: calling directory enquiry 10,000 times for the same 40 phone numbers instead of writing them in a pocket diary =
// SELECT SINGLE in a loop vs a hashed-table cache.
// Stations: on-call desk (job 20 min) -> ST05 trace printer (endless paper of the same SELECT) -> grouping press
// (structure-identical statements: one row, 10,000 executions, 99% identical) -> phone booth vs pocket diary (analogy) ->
// code desk (cache: READ TABLE first, SELECT once, INSERT) -> trap shelf (hashed unique key vs standard table scan).
// Motion: headline = a pen-plotter head draws each line left to right; wrong = the "add more memory" note is fed into a
// shredder and falls out as strips; entrance = trace paper rolls out of the printer; emphasis = a lime highlighter stroke
// behind the key token; labels = white index cards with a red top rule; numbers = a tally clicker counting up. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#0B1F17', BG2 = '#143326', MAT = '#2F6B4F', MAT2 = '#285D45', LIME = '#B7F34A', PAPER = '#F7F5EE', INK = '#18201B', RED = '#D94A3D', GRN = '#2E9A62', STEEL = '#87929A', WOOD = '#8A6440';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'night';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { desk: [0, 0], trace: [950, 0], press: [950, 950], phone: [1900, 950], code: [1900, 1900], trap: [950, 1900] };
const ORDER = ['desk', 'trace', 'press', 'phone', 'code', 'trap'];
const camOn = (k, dolly = 0, rot = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 230, y + 230); return { x: c.x, y: c.y + dy, dolly, rot }; };
const P2 = (x, y, z = 0) => isoPt(x, y, z);

function board(g) {
  isoTile(g, -420, -420, 2900, 2900, MAT, { edge: 'rgba(0,0,0,0.3)' });
  g.lineWidth = 2; for (let x = -420; x <= 2480; x += 100) { g.strokeStyle = x % 500 === 80 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)'; const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); const [e, f] = P2(-420, x), [h, i] = P2(2480, x); g.beginPath(); g.moveTo(e, f); g.lineTo(h, i); g.stroke(); }
  g.save(); g.strokeStyle = 'rgba(183,243,74,0.55)'; g.lineWidth = 6; g.setLineDash([4, 16]); g.lineCap = 'round'; g.beginPath();   // dotted lime path
  ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 260, y + 260); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); g.restore();
}
function base(g, k, col = MAT2) { const [x, y] = ST[k]; isoTile(g, x, y, 520, 520, col, { z: 16, edge: 'rgba(255,255,255,0.14)' }); }
function card(g, x, y, z, s, a = 1, fg = INK) {   // white index card with a red top rule, standing on the board
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.translate(px, py - lerp(36, 0, eo(clamp(a)))); g.font = '800 26px InterTight'; const w = g.measureText(s).width + 40;
  lift(g, 8, 0.35); g.fillStyle = PAPER; g.fillRect(-w / 2, -30, w, 54); flat(g); g.fillStyle = RED; g.fillRect(-w / 2, -30, w, 6); txt(g, s, 0, 0, 26, { color: fg, align: 'center', wt: 800 }); g.restore();
}
// station 1: on-call desk with the SM37 job board
function desk(g, t) {
  base(g, 'desk'); const [x, y] = ST.desk; isoBox(g, x + 220, y + 140, 16, 240, 170, 90, WOOD); isoBox(g, x + 330, y + 170, 106, 26, 120, 90, '#14181B');
  const [mx, my] = P2(x + 330, y + 230, 150); g.save(); g.translate(mx, my); g.transform(1, -0.58, 0, 1, 0, 0); g.fillStyle = '#0F2A1F'; g.fillRect(-56, -40, 112, 74); txt(g, '20:14', 0, -8, 28, { color: RED, align: 'center', wt: 800, fam: 'JBMono' }); txt(g, 'min', 0, 18, 16, { color: '#9FB3A8', align: 'center', wt: 700 }); g.restore();
  card(g, x + 120, y + 470, 120, 'SM37  billing job', 1);
}
// station 2: ST05 trace printer, endless paper of the same SELECT
function trace(g, t) {
  base(g, 'trace'); const [x, y] = ST.trace; isoBox(g, x + 140, y + 120, 16, 220, 200, 110, '#3A4148'); isoBox(g, x + 160, y + 140, 126, 180, 160, 10, '#596169');
  const k = at(C.traceW, 4)(t), len = 40 + 360 * k; isoBox(g, x + 180, y + 320, 18, 140, len, 3, PAPER, { edge: 'rgba(0,0,0,0.2)', lw: 1 });
  for (let i = 0; i < Math.floor(len / 40); i++) { const [a, b] = P2(x + 190, y + 330 + i * 40, 22), [c, d] = P2(x + 300, y + 330 + i * 40, 22); g.strokeStyle = 'rgba(24,32,27,0.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  card(g, x + 120, y + 60, 160, 'ST05', 1);
}
// station 3: grouping press: thousands of lines become one row
function press(g, t) {
  base(g, 'press'); const [x, y] = ST.press, k = at(C.groupW, 1.2)(t);
  isoBox(g, x + 120, y + 120, 16, 280, 280, 30, '#3A4148'); const stackH = lerp(200, 14, eio(k)); isoBox(g, x + 170, y + 170, 46, 180, 180, stackH, PAPER, { edge: 'rgba(0,0,0,0.25)' });
  isoBox(g, x + 150, y + 150, 46 + stackH + lerp(60, 0, eio(k)), 220, 220, 24, LIME, { edge: 'rgba(0,0,0,0.3)' });
  card(g, x + 300, y + 470, 110, '1 row  ·  10,000 runs', at(C.groupW + 1.0)(t));
}
// station 4: phone booth (10,000 calls) vs pocket diary (40 numbers)
function phone(g, t) {
  base(g, 'phone'); const [x, y] = ST.phone, d = at(C.diaryW, 0.8)(t);
  isoBox(g, x + 80, y + 80, 16, 140, 140, 260, RED); isoBox(g, x + 70, y + 70, 276, 160, 160, 18, '#A8362B'); isoBox(g, x + 220, y + 100, 120, 4, 80, 120, '#BFE3F2', { edge: null });
  const calls = Math.floor(lerp(0, 10000, eo(at(C.callW, 2.4)(t)))); card(g, x + 150, y + 330, 290, calls.toLocaleString('en-IN') + ' calls', at(C.callW)(t), RED);
  if (d > 0) { isoBox(g, x + 330, y + 280, 16, 120, 90, 24 * eo(d), '#1F3F8A'); const [px, py] = P2(x + 390, y + 325, 40); txt(g, 'diary', px, py, 20, { color: PAPER, align: 'center', wt: 800 }); card(g, x + 390, y + 470, 90, '40 numbers', d, GRN); }
}
// station 5: code desk with the cache
function code(g, t) {
  base(g, 'code'); const [x, y] = ST.code; isoBox(g, x + 160, y + 140, 16, 260, 200, 90, WOOD); isoBox(g, x + 250, y + 170, 106, 26, 140, 100, '#14181B');
  card(g, x + 300, y + 470, 110, 'SELECTs: ' + (t > C.fortyW ? '40' : '10,000'), at(C.cacheW)(t), t > C.fortyW ? GRN : RED);
}
// station 6: trap shelf: hashed key jump vs standard scan
function trap(g, t) {
  base(g, 'trap'); const [x, y] = ST.trap; const sc = at(C.scanW, 1.6)(t);
  for (let i = 0; i < 8; i++) isoBox(g, x + 80 + i * 44, y + 140, 16, 36, 90, 70, i <= Math.floor(sc * 8) - 1 && sc > 0 ? '#E8A39A' : PAPER, { edge: 'rgba(0,0,0,0.3)', lw: 1.5 });
  for (let i = 0; i < 8; i++) isoBox(g, x + 80 + i * 44, y + 330, 16, 36, 90, 70, i === 5 && t > C.hashW ? LIME : PAPER, { edge: 'rgba(0,0,0,0.3)', lw: 1.5 });
  card(g, x + 470, y + 180, 90, 'standard: scans', at(C.scanW)(t), RED); card(g, x + 470, y + 380, 90, 'hashed: one jump', at(C.hashW)(t), GRN);
}
const DRAW = { desk, trace, press, phone, code, trap };

// ───────── screen kit ─────────
function plotHead(g, lines, y0, size, t, t0, hot = []) {   // a pen-plotter head draws each line left to right
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.22, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 40, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = PAPER; g.fillRect(x0, y0, bw, bh); flat(g); g.fillStyle = 'rgba(24,32,27,0.08)'; for (let gx = x0 + 30; gx < x0 + bw; gx += 30) g.fillRect(gx, y0, 1, bh);
  g.fillStyle = '#56615A'; g.fillRect(x0 - 10, y0 - 14, bw + 20, 12);   // plotter rail
  lines.forEach((l, i) => { const k = seg(t, t0 + i * 0.4, t0 + i * 0.4 + 0.5); if (k <= 0) return; const lw = g.measureText(l).width, lx = CX - lw / 2, yy = y0 + 20 + lh * (i + 0.5), edge = lx + lw * eio(k);
    g.save(); g.beginPath(); g.rect(lx - 10, yy - lh / 2, edge - lx + 10, lh); g.clip(); let x = lx;
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? GRN : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore();
    if (k < 1) { g.fillStyle = '#56615A'; g.fillRect(edge - 6, y0 - 14, 12, yy - y0 + 10); g.fillStyle = RED; g.beginPath(); g.arc(edge, yy + 8, 7, 0, TAU); g.fill(); } });
  g.restore();
}
function hl(g, x, y, w, k) { if (k <= 0) return; g.save(); g.globalAlpha = 0.6; g.fillStyle = LIME; g.fillRect(x - 4, y - 18, (w + 8) * eo(clamp(k * 1.6)), 36); g.restore(); }
function codeCard(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 27, lh = 47, h = 86 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(40, 0, eo(clamp(a))));
  lift(g, 16, 0.45); g.fillStyle = '#16211B'; rr(g, -w / 2, 0, w, h, 12); g.fill(); flat(g); g.fillStyle = '#22322A'; rr(g, -w / 2, 0, w, 52, { upperLeft: 12, upperRight: 12 }); g.fill();
  txt(g, title, -w / 2 + 24, 27, 23, { color: LIME, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 80 + i * lh; let xx = -w / 2 + 28; const on = o.lit ? o.lit(i) : 1; g.globalAlpha = clamp(a * 2) * (0.3 + 0.7 * clamp(on * 2));
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0; if (hot > 0) hl(g, xx, yy, tw, hot);
      txt(g, tk, xx, yy, px, { color: hot > 0 ? INK : /^(READ|TABLE|INTO|WITH|KEY|IF|SELECT|SINGLE|FROM|WHERE|INSERT|ENDIF\.|DATA|TYPE|HASHED|OF|UNIQUE|LOOP|AT|ENDLOOP\.)$/.test(tk) ? '#7FD3FF' : /^@/.test(tk) ? LIME : '#E7EDE9', fam: 'JBMono', wt: 700 }); xx += tw; }); });
  g.restore();
}
function traceList(g, y, t) {   // the endless ST05 list, then grouped
  const a = at(C.traceW - 0.2)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const w = 960, x0 = CX - w / 2; lift(g, 14, 0.4); g.fillStyle = PAPER; g.fillRect(x0, y, w, 400); flat(g);
  g.fillStyle = INK; g.fillRect(x0, y, w, 52); txt(g, 'ST05  ·  SQL trace list', x0 + 24, y + 27, 24, { color: PAPER, wt: 900, ls: 2 });
  g.beginPath(); g.rect(x0, y + 56, w, 340); g.clip(); const sc = (t - C.traceW) * 120;
  for (let i = 0; i < 12; i++) { const yy = y + 86 + i * 44 - (sc % 44); txt(g, 'SELECT SINGLE kunnr, name1 FROM kna1 ...', x0 + 26, yy, 25, { color: INK, wt: 700, fam: 'JBMono' }); txt(g, '1 rec', x0 + w - 26, yy, 22, { color: '#6A766F', align: 'right', wt: 700, fam: 'JBMono' }); }
  g.restore();
}
function grouped(g, y, t) {   // structure-identical statements: one row
  const a = at(C.groupW)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const w = 960, x0 = CX - w / 2; lift(g, 14, 0.4); g.fillStyle = PAPER; g.fillRect(x0, y, w, 300); flat(g);
  g.fillStyle = INK; g.fillRect(x0, y, w, 52); txt(g, 'Structure-Identical Statements', x0 + 24, y + 27, 24, { color: LIME, wt: 900 });
  ['Executions', 'Identical', 'Table'].forEach((h, i) => txt(g, h, x0 + 40 + i * 320, y + 96, 26, { color: '#56615A', wt: 800 }));
  const n = Math.floor(lerp(0, 10000, eo(at(C.groupW + 0.4, 1.6)(t)))); txt(g, n.toLocaleString('en-IN'), x0 + 40, y + 160, 46, { color: INK, wt: 900, fam: 'JBMono' });
  const id = at(C.identW, 0.8)(t); if (id > 0) { hl(g, x0 + 360, y + 160, 150, id); txt(g, Math.round(99 * eo(id)) + '%', x0 + 360, y + 160, 46, { color: INK, wt: 900, fam: 'JBMono' }); }
  txt(g, 'KNA1', x0 + 680, y + 160, 40, { color: INK, wt: 900, fam: 'JBMono' });
  const m = at(C.sameQW)(t); if (m > 0) { g.globalAlpha = clamp(m * 2); txt(g, '99% = the exact same question again', CX, y + 240, 30, { color: RED, align: 'center', wt: 900 }); }
  g.restore();
}
function shredNote(g, y, t) {   // "Add more memory?" fed into a shredder
  const a = at(C.s3 + 0.2, 0.4)(t), sh = at(C.wrongW, 1.2)(t); if (a <= 0 || sh >= 1) return; g.save(); g.globalAlpha = clamp(a * 2); const w = 640, h = 170, x0 = CX - w / 2;
  g.fillStyle = '#3A4148'; rr(g, x0 - 40, y + h - 10, w + 80, 50, 8); g.fill(); g.fillStyle = '#111'; g.fillRect(x0 - 10, y + h + 6, w + 20, 8);   // the shredder mouth
  const feed = eio(sh) * (h + 60), strips = 12;
  for (let i = 0; i < strips; i++) { const sx = x0 + (w / strips) * i; g.save(); g.beginPath(); g.rect(sx, y - 20, w / strips - (sh > 0 ? 3 : 0), h + 20 + feed + 400); g.clip();
    g.translate(0, feed); g.save(); g.beginPath(); g.rect(sx, y - 40, w, h + 40 - feed + 10); g.clip(); g.fillStyle = '#FFE36B'; g.fillRect(x0, y, w, h); txt(g, 'Add more memory?', CX, y + h / 2, 50, { color: INK, align: 'center', wt: 900 }); g.restore();
    if (sh > 0.1) { const fall = (sh - 0.1) * 300 + i * 7; g.fillStyle = '#FFE36B'; g.globalAlpha = clamp((1 - sh) * 3); g.fillRect(sx, y + h + 14 - feed + fall * 0.2, w / strips - 3, Math.min(feed, 140)); } g.restore(); }
  g.restore();
}
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 248 * k; g.fillStyle = PAPER; rr(g, x - 236, y - 76, 472, 152, 10); g.fill(); g.fillStyle = col; g.fillRect(x - 236, y - 76, 472, 10);
    s.forEach((l, i) => txt(g, l, x, y - 22 + i * 50, i ? 27 : 33, { color: i ? INK : col, align: 'center', wt: 900 })); }); g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -56, w, 112, 10); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 100, 120); g.lineTo(-w / 2 + 180, 54); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 6); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('desk', -0.08, -0.01)], [C.s3 - 0.1, camOn('desk', 0.02, 0, 50), 'o'],
    [C.s3 + 0.95, camOn('trace', -0.08, 0.01), 'io'], [C.s4 - 0.1, camOn('trace', 0.0, 0.004), 'lin'],
    [C.s4 + 0.95, camOn('press', -0.12, -0.012), 'io'], [C.s5 - 0.1, camOn('press', -0.04, -0.004), 'lin'],
    [C.s5 + 0.95, camOn('phone', -0.1, 0.012), 'io'], [C.s6 - 0.1, camOn('phone', -0.02, 0), 'lin'],
    [C.s6 + 0.95, camOn('code', -0.06, -0.008), 'io'], [C.s7 - 0.1, camOn('code', 0.02, 0), 'lin'],
    [C.s7 + 0.95, camOn('trap', -0.1, 0.01), 'io'], [C.s8 - 0.1, camOn('trap', -0.03, 0), 'lin'],
    [C.s8 + 2.2, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 240, dolly: -1.35, rot: 0 }, 'io'], [C.end, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 230, dolly: -1.42 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 260, y + 260); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2, t));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.8) { const [ax, ay] = P2(ST.desk[0] + 130, ST.desk[1] + 210, 16), s = 0.85;   // the asker: teammate on call at 2 AM
      actor(g2, ax, ay - 160 * s, s, t, 'dev', SEED(), { pose: t < C.s2 + 1 ? 'panic' : 'shrug', mood: t < C.s3 ? 'sweat' : 'think', look: 1, talk: t > C.s2 && t < C.s3 }); }
    if (t > C.s5 - 0.6 && t < C.s6 + 0.8) { const [px, py] = P2(ST.phone[0] + 300, ST.phone[1] + 150, 16), s = 0.8;   // caller at the phone booth
      actor(g2, px, py - 160 * s, s, t, 'intern', SEED() + 'call', { pose: t > (C.diaryW ?? 99) ? 'cheer' : 'facepalm', mood: t > (C.diaryW ?? 99) ? 'happy' : 'sweat', look: -1, alpha: seg(t, C.s5 - 0.6, C.s5) }); }
  });
  // ───── screen layer ─────
  if (t < C.s2) { plotHead(g, ['Same SELECT,', '10,000 times'], 160, 90, t, -1, ['10000']); traceList(g, 1000, Math.max(t, (C.traceW ?? 0) + 0.6)); }
  else if (t < C.s3) { plotHead(g, ['2 AM: the job', 'takes 20 minutes'], 160, 80, t, C.s2, ['20']); bubble(g, CX + 30, 1150, 'It only reads customer names!', seg(t, C.s2 + 0.3, C.s2 + 0.8), 820); }
  else if (t < C.s4) { plotHead(g, ['Not memory.', 'Trace it once'], 160, 86, t, C.s3, ['trace']); shredNote(g, 1000, t); if (t > C.traceW) traceList(g, 980, t); }
  else if (t < C.s5) { plotHead(g, ["Don't scroll:", 'group the SELECTs'], 160, 82, t, C.s4, ['group']); grouped(g, 1020, t); }
  else if (t < C.s6) { plotHead(g, ['Same 40 numbers,', '10,000 calls'], 160, 80, t, C.s5, ['40']);
    if (t < C.callW + 1.2) grouped(g, 1020, Math.max(t, C.identW + 0.9)); else vs(g, 1150, at(C.diaryW)(t), ['EVERY TIME', 'call enquiry'], ['ONCE', 'write it in a diary']); }
  else if (t < C.s7) { plotHead(g, ['A hashed-table', 'cache'], 160, 86, t, C.s6, ['cache']);
    codeCard(g, CX, 990, 'CACHE  ·  INSIDE THE LOOP', ['READ TABLE gt_name INTO ls_name', '  WITH TABLE KEY kunnr = lv_kunnr.', 'IF sy-subrc <> 0.', '  SELECT SINGLE kunnr, name1 FROM kna1', '    WHERE kunnr = @lv_kunnr INTO @ls_name.', '  INSERT ls_name INTO TABLE gt_name.', 'ENDIF.'],
      { a: at(C.cacheW - 0.2)(t), lit: i => (i < 2 ? 1 : i < 5 ? at(C.notW)(t) : at(C.insW)(t)), hot: (i, tk) => (i === 1 && tk === 'TABLE' ? at(C.readW)(t) : i === 5 && tk === 'INSERT' ? at(C.insW)(t) : 0) }); }
  else if (t < C.s8) { plotHead(g, ['The trap:', 'a standard table'], 160, 86, t, C.s7, ['standard']);
    codeCard(g, CX, 960, 'DECLARE THE CACHE', ['DATA gt_name TYPE HASHED TABLE OF ty_name', '  WITH UNIQUE KEY kunnr.'], { a: at(C.hashW - 0.3)(t), px: 26, hot: (i, tk) => (i === 0 && tk === 'HASHED' ? at(C.hashW)(t) : 0) });
    vs(g, 1290, at(C.scanW)(t), ['STANDARD', 'READ scans every row'], ['HASHED', 'one jump by key']); }
  else { plotHead(g, ['Trace, group,', 'cache'], 160, 90, t, C.s8, ['cache']);
    chip(g, 1180, 'Which column shows repeated reads? Comment it', at(C.cmW - 0.1)(t), LIME, INK, 30);
    chip(g, 1290, "Send this to whoever's on call tonight", at(C.sendW - 0.1)(t), PAPER, INK, 30); }
  vignette(g, 0.44); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.twentyW = K(s, 'twenty', 0.4); return [['pop', s.t0 + 0.3], ['tick', C.twentyW]]; }),
  break: S(3, s => { C.wrongW = Math.max(s.t0 + 1.0, K(s, 'wrong', 0.25)); C.traceW = Math.max(C.wrongW + 1.3, K(s, 'switch', 0.45, C.wrongW)); return [['snap', C.wrongW], ['tick', C.traceW]]; }),
  term: S(4, s => { C.groupW = Math.max(s.t0 + 0.6, K(s, 'structure', 0.25)); C.identW = Math.max(C.groupW + 2.0, K(s, 'identical', 0.85, C.groupW + 1.2)); return [['land', C.groupW], ['tick', C.identW]]; }),
  analogy: S(5, s => { C.sameQW = s.t0 + 0.2; C.callW = Math.max(s.t0 + 0.8, K(s, 'calling', 0.35)); C.diaryW = Math.max(C.callW + 1.5, K(s, 'diary', 0.85, C.callW)); return [['tick', C.callW], ['land', C.diaryW]]; }),
  fix: S(6, s => { C.cacheW = Math.max(s.t0 + 0.4, K(s, 'cache', 0.15)); C.readW = Math.max(C.cacheW + 0.6, K(s, 'read', 0.3, C.cacheW)); C.notW = Math.max(C.readW + 0.8, K(s, 'not', 0.5, C.readW)); C.insW = Math.max(C.notW + 0.8, K(s, 'insert', 0.7, C.notW)); C.fortyW = Math.max(C.insW + 0.6, K(s, 'forty', 0.85, C.insW));
    return [['tick', C.readW], ['tick', C.notW], ['tick', C.insW], ['land', C.fortyW]]; }),
  trap: S(7, s => { C.hashW = Math.max(s.t0 + 0.6, K(s, 'hashed', 0.25)); C.scanW = Math.max(C.hashW + 1.2, K(s, 'scans', 0.65, C.hashW)); return [['error', s.t0 + 0.3], ['tick', C.hashW], ['error', C.scanW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.5); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
