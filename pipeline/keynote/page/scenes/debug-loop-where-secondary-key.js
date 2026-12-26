// Debugging & performance: LOOP AT ... WHERE inside a LOOP = n x m, fix with a secondary key (cinematic engine + isometric map, 27 Dec 2026)
// CREATIVE DIRECTION: "The wedding hall usher". One white-marble wedding hall floor isometric board with marigold garland
// borders on deep navy (REEL_ENGINE_RULES 7.13). Stations: the entrance (on-call teammate at 2 AM), the banquet hall of round
// tables (the usher walks past every chair for every family = full scan), the seating index board (sorted by family =
// secondary sorted key), the usher jumping straight to the family's table (USING KEY), the trap corner, the SAT stage.
// Analogy start to end: the usher who checks every chair for every family vs the usher with a seating index.
// One diagram grows on screen: the items column, a red scan arrow vs a green jump to one block.
// Motion: headline = each word falls in from above, turning, and lands in place; wrong = the 'buy a bigger server' note is
// crumpled into a ball and tossed into a bin; entrance = round tables are drawn as outlines, then fill; emphasis = a
// marigold highlighter sweep; labels = folded tent place cards; numbers = a rolling odometer counter. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#14213D', BG2 = '#1F3158', MARB = '#E9E4DA', MARB2 = '#D8D1C3', GOLD = '#F4A11A', ROSE = '#C2185B', TEAL = '#2A9D8F', INK = '#1B1B2F', RED = '#D63A2F', CREAM = '#FFF8EC';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'wedding';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { gate: [0, 0], hall: [800, 0], index: [800, 800], jump: [1600, 800], trap: [1600, 0], sat: [0, 800] };
const ORDER = ['gate', 'hall', 'trap', 'sat', 'index', 'jump'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 300) => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };

function board(g) {
  isoTile(g, -400, -400, 2900, 2100, MARB, { edge: 'rgba(0,0,0,0.25)' });
  g.strokeStyle = MARB2; g.lineWidth = 3; for (let x = -400; x <= 2500; x += 200) { const [a, b] = P2(x, -400), [c, d] = P2(x, 1700); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  for (let y = -400; y <= 1700; y += 200) { const [a, b] = P2(-400, y), [c, d] = P2(2500, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  g.strokeStyle = 'rgba(150,140,130,0.35)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = -300 + (i * 397) % 2700, y = -300 + (i * 613) % 1900, [a, b] = P2(x, y), [c, d] = P2(x + 120, y + 40); g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 30, b + 14, c, d); g.stroke(); }   // marble veins
  [[-380, -380, 2860, 30], [-380, 1650, 2860, 30]].forEach(([x, y, w, d]) => { for (let i = 0; i < w; i += 60) { const [px, py] = P2(x + i, y + d / 2, 6); g.fillStyle = i % 120 ? GOLD : '#E06C0B'; g.beginPath(); g.arc(px, py, 18, 0, TAU); g.fill(); } });   // marigold garlands
}
function pad(g, k) { const [x, y] = ST[k]; isoTile(g, x + 20, y + 20, 460, 460, '#F5F1E8', { z: 8, edge: 'rgba(120,100,80,0.3)' }); }
function tent(g, x, y, z, s, a = 1, bg = CREAM, fg = INK) {   // folded tent place card
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2.5); g.translate(px, py); g.scale(1, lerp(0.2, 1, eo(a)));
  g.font = '900 26px JBMono'; const w = g.measureText(s).width + 40; lift(g, 8, 0.3); g.fillStyle = '#CFC6B4'; g.beginPath(); g.moveTo(-w / 2 + 10, -50); g.lineTo(w / 2 + 10, -50); g.lineTo(w / 2 + 18, 6); g.lineTo(-w / 2 + 18, 6); g.fill();
  g.fillStyle = bg; g.beginPath(); g.moveTo(-w / 2, -52); g.lineTo(w / 2, -52); g.lineTo(w / 2 - 6, 4); g.lineTo(-w / 2 - 6, 4); g.fill(); flat(g); g.strokeStyle = GOLD; g.lineWidth = 3; g.strokeRect(-w / 2 + 6, -46, w - 18, 44);
  txt(g, s, -3, -24, 26, { color: fg, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function roundTable(g, x, y, k, col = ROSE) {   // drawn as an outline first, then fills
  if (k <= 0) return; const [px, py] = P2(x, y, 8); g.save(); g.translate(px, py);
  const ol = clamp(k * 2), fill = clamp(k * 2 - 1); g.strokeStyle = INK; g.lineWidth = 3;
  if (fill > 0) { g.globalAlpha = fill; g.fillStyle = 'rgba(20,20,40,0.18)'; g.beginPath(); g.ellipse(10, 14, 70, 36, 0, 0, TAU); g.fill(); g.fillStyle = col; g.fillRect(-64, -40, 128, 36); g.beginPath(); g.ellipse(0, -4, 64, 32, 0, 0, Math.PI); g.fill(); g.fillStyle = CREAM; g.beginPath(); g.ellipse(0, -40, 64, 32, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }
  g.beginPath(); g.ellipse(0, -40, 64, 32, 0, 0, TAU * ol); g.stroke();
  for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; if (i / 6 > ol) break; g.fillStyle = GOLD; g.beginPath(); g.arc(Math.cos(an) * 86, -30 + Math.sin(an) * 44, 9, 0, TAU); g.fill(); }
  g.restore(); }
const usherPath = (t) => { const k = at(C.scanW, 3.2)(t), [x, y] = ST.hall; const pts = [[120, 120], [380, 120], [380, 380], [120, 380]]; const f = (k * 3) % 1, i = Math.floor(k * 3 * 4) % 4, j = (i + 1) % 4, ff = (k * 12) % 1;
  return [x + lerp(pts[i][0], pts[j][0], ff), y + lerp(pts[i][1], pts[j][1], ff)]; };
const DRAW = {
  gate(g, t) { pad(g, 'gate'); const [x, y] = ST.gate; isoBox(g, x + 120, y + 100, 8, 30, 30, 240, GOLD); isoBox(g, x + 340, y + 100, 8, 30, 30, 240, GOLD); isoBox(g, x + 110, y + 90, 248, 270, 50, 30, ROSE);
    isoBox(g, x + 300, y + 300, 8, 120, 80, 70, '#3A3F55'); isoBox(g, x + 310, y + 290, 78, 90, 10, 60, '#9BC4E2'); tent(g, x + 250, y + 450, 120, '02:00  AM', at(C.s2 + 0.4)(t), INK, CREAM); },
  hall(g, t) { pad(g, 'hall'); const [x, y] = ST.hall; [[130, 130], [370, 130], [130, 370], [370, 370]].forEach(([a, b], i) => roundTable(g, x + a, y + b, at(C.s3 - 0.4 + i * 0.2, 0.7)(t)));
    tent(g, x + 250, y + 470, 110, 'STANDARD TABLE', at(C.scanW)(t), CREAM); },
  index(g, t) { pad(g, 'index'); const [x, y] = ST.index, k = at(C.s4 - 0.4, 0.8)(t); if (k <= 0) return;
    isoBox(g, x + 120, y + 200, 8, 260, 30, 260 * eo(k), '#4A3B2A'); const rows = 'ABCDEFG'; for (let i = 0; i < 7; i++) { if (k < 0.7) break; const [px, py] = P2(x + 150 + i * 32, y + 200, 230 - i * 6); g.fillStyle = i === 3 ? GOLD : CREAM; g.fillRect(px - 6, py - 26, 40, 22); txt(g, rows[i], px + 14, py - 15, 16, { color: INK, align: 'center', wt: 900 }); }
    tent(g, x + 250, y + 460, 110, 'SORTED KEY', at(C.keyW)(t), GOLD); },
  jump(g, t) { pad(g, 'jump'); const [x, y] = ST.jump; roundTable(g, x + 160, y + 160, at(C.s5 - 0.5, 0.7)(t), TEAL); roundTable(g, x + 360, y + 330, at(C.s5 - 0.3, 0.7)(t), ROSE);
    tent(g, x + 250, y + 470, 110, 'USING KEY', at(C.usingW)(t), TEAL, CREAM); },
  trap(g, t) { pad(g, 'trap'); const [x, y] = ST.trap, k = at(C.s6 - 0.4, 0.7)(t); if (k <= 0) return; [0, 1].forEach(i => { isoBox(g, x + 160 + i * 160, y + 220, 8, 14, 14, 170 * eo(k), '#555'); const [px, py] = P2(x + 167 + i * 160, y + 227, 8 + 170 * eo(k));
      g.fillStyle = RED; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 80, py + 22); g.lineTo(px, py + 44); g.fill(); txt(g, String(i + 1), px + 26, py + 22, 22, { color: CREAM, wt: 900 }); }); tent(g, x + 250, y + 460, 110, 'TRAPS', at(C.trap1W)(t), RED, CREAM); },
  sat(g, t) { pad(g, 'sat'); const [x, y] = ST.sat, k = at(C.s7 - 0.4, 0.7)(t); if (k <= 0) return; isoBox(g, x + 140, y + 160, 8, 220, 160, 50 * eo(k), '#3A3F55'); const [px, py] = P2(x + 250, y + 240, 70);
    g.save(); g.translate(px, py - 60 * eo(k)); g.fillStyle = CREAM; g.beginPath(); g.arc(0, 0, 60, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillRect(-10, -82, 20, 20);
    const an = -Math.PI / 2 + at(C.satW, 1.5)(t) * TAU * 0.2; g.strokeStyle = RED; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * 46, Math.sin(an) * 46); g.stroke(); g.restore(); tent(g, x + 250, y + 460, 110, 'SAT', at(C.satW)(t), CREAM); },
};

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each word falls in from above, turning, and lands
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.18;
  { const bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 40, pa = clamp((t - t0 + 0.3) * 4);
    if (pa > 0) { g.save(); g.globalAlpha = pa; lift(g, 12, 0.4); g.fillStyle = 'rgba(20,33,61,0.94)'; rr(g, CX - bw / 2, y0 - 20, bw, bh, 22); g.fill(); flat(g); g.strokeStyle = GOLD; g.lineWidth = 4; g.setLineDash([14, 10]); rr(g, CX - bw / 2 + 8, y0 - 12, bw - 16, bh - 16, 16); g.stroke(); g.setLineDash([]); g.restore(); } }
  let n = 0; lines.forEach((l, i) => { const lw = g.measureText(l).width; let x = CX - lw / 2; const yy = y0 + lh * (i + 0.5);
    l.split(' ').forEach(w => { const k = seg(t, t0 + n * 0.09, t0 + n * 0.09 + 0.45); n++; const ww = g.measureText(w).width; if (k <= 0) { x += g.measureText(w + ' ').width; return; }
      const e = back(k, 1.2), on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); g.save(); g.translate(x + ww / 2, yy - (1 - e) * 260); g.rotate((1 - eo(k)) * (n % 2 ? 0.5 : -0.5)); g.globalAlpha = clamp(k * 3);
      g.lineWidth = 12; g.strokeStyle = BG; g.lineJoin = 'round'; g.font = `900 ${size}px InterTight`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(w, 0, 0); txt(g, w, 0, 0, size, { color: on ? GOLD : CREAM, align: 'center', wt: 900 }); g.restore();
      x += g.measureText(w + ' ').width; }); });
  g.restore();
}
function sweep(g, x, y, w, k) { if (k <= 0) return; g.save(); g.fillStyle = 'rgba(244,161,26,0.55)'; g.fillRect(x - 6, y - 22, (w + 12) * eo(clamp(k * 1.4)), 44); g.restore(); }
function card(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 30, lh = 50, h = 90 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(50, 0, eo(clamp(a))));
  lift(g, 14, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, h, 14); g.fill(); flat(g);
  g.fillStyle = o.head || INK; rr(g, -w / 2, 0, w, 54, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, -w / 2 + 26, 28, 24, { color: CREAM, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 86 + i * lh, on = o.lit ? o.lit(i) : 1; let xx = -w / 2 + 30; g.globalAlpha = clamp(a * 2) * (0.22 + 0.78 * clamp(on * 2));
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0; if (hot > 0) sweep(g, xx, yy, tw, hot);
      txt(g, tk, xx, yy, px, { color: /^(LOOP|AT|INTO|DATA|USING|KEY|WHERE|TYPE|STANDARD|TABLE|OF|WITH|EMPTY|NON-UNIQUE|SORTED|COMPONENTS|ENDLOOP\.?)$/.test(tk) ? '#2B4C9A' : /^(by_order|vbeln\.?)$/.test(tk) ? ROSE : INK, fam: 'JBMono', wt: 700 }); xx += tw; }); });
  g.restore();
}
function odometer(g, x, y, val, k, label, col = RED) {   // rolling counter
  if (k <= 0) return; const v = Math.round(val * eio(clamp(k))), s = v.toLocaleString('en-US'); g.save(); g.globalAlpha = clamp(k * 3); g.font = '900 64px JBMono'; const cw = 46, w = s.length * cw + 40;
  lift(g, 12, 0.4); g.fillStyle = INK; rr(g, x - w / 2, y - 56, w, 112, 14); g.fill(); flat(g);
  [...s].forEach((ch, i) => { const cx = x - w / 2 + 20 + i * cw + cw / 2; if (ch !== ',') { g.fillStyle = '#2A2A44'; rr(g, cx - 20, y - 42, 40, 84, 6); g.fill(); }
    const roll = (1 - clamp(k * 1.2 - i * 0.04)) * 40; g.save(); g.beginPath(); g.rect(cx - 22, y - 42, 44, 84); g.clip(); txt(g, ch, cx, y + 2 - roll, 60, { color: col === RED ? '#FFB4A8' : '#B9F0E6', align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); });
  txt(g, label, x, y + 92, 28, { color: CREAM, align: 'center', wt: 800 }); g.restore();
}
function crumple(g, t, w0) {   // the wrong note: crumpled into a ball, tossed into a bin
  if (t < C.bigW) return; const k = at(w0, 1.3)(t); if (k >= 1 && t > w0) { return; } const c = clamp(k * 2.2), toss = clamp((k - 0.45) / 0.55);
  g.save(); const bx = 880, by = 1250; if (k > 0) { g.fillStyle = '#5C6178'; rr(g, bx - 60, by - 40, 120, 130, 12); g.fill(); g.fillStyle = '#3E4256'; g.fillRect(bx - 70, by - 52, 140, 18); }
  const x = lerp(CX, bx, eio(toss)), y = lerp(940, by - 60, eio(toss)) - Math.sin(toss * Math.PI) * 260; g.translate(x, y); g.rotate(c * 2 + toss * 4);
  if (c < 1) { g.scale(lerp(1, 0.18, eio(c)), lerp(1, 0.4, eio(c))); lift(g, 10, 0.35); g.fillStyle = '#FFF3A8'; rr(g, -320, -70, 640, 140, 6); g.fill(); flat(g); txt(g, '"Just buy a bigger server"', 0, 2, 38, { color: INK, align: 'center', wt: 900 }); }
  else { g.fillStyle = '#F4E691'; g.beginPath(); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU, r = 42 + (i % 3) * 9; i ? g.lineTo(Math.cos(an) * r, Math.sin(an) * r) : g.moveTo(Math.cos(an) * r, Math.sin(an) * r); } g.closePath(); g.fill(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.stroke(); }
  g.restore();
}
// the items column: red scan arrow (every row) vs green jump to one block
function column(g, t, x0 = CX, y0 = 1060) {
  const k = at(C.colW, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2);
  const ids = ['4701', '4701', '4702', '4702', '4703', '4703', '4703', '4704']; const sorted = at(C.keyW, 0.8)(t);
  const order = [4, 0, 7, 2, 5, 1, 3, 6];
  ids.forEach((_, i) => { const yi = lerp(order[i], i, eio(sorted)), yy = y0 + yi * 44, id = ids[i], on = id === '4703' && at(C.usingW)(t) > 0;
    g.fillStyle = on ? TEAL : 'rgba(255,248,236,0.92)'; rr(g, x0 - 120, yy, 240, 38, 6); g.fill(); txt(g, id + '  item', x0, yy + 20, 24, { color: on ? CREAM : INK, align: 'center', wt: 800, fam: 'JBMono' }); });
  const sc = at(C.scanW, 3.0)(t); if (sc > 0 && at(C.keyW)(t) <= 0) { const yy = y0 + ((sc * 24) % 8) * 44 + 19; g.fillStyle = RED; g.beginPath(); g.moveTo(x0 - 140, yy); g.lineTo(x0 - 175, yy - 16); g.lineTo(x0 - 175, yy + 16); g.fill(); }
  const j = at(C.usingW, 0.6)(t); if (j > 0) { g.strokeStyle = TEAL; g.lineWidth = 7; g.beginPath(); g.moveTo(x0 - 260, y0 - 10); g.quadraticCurveTo(x0 - 300, y0 + 120, lerp(x0 - 260, x0 - 140, eo(j)), y0 + 4 * 44 + 19); g.stroke(); }
  g.restore();
}
function bubble(g, x, y, s, a, w = 900) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 30); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 90, 120); g.lineTo(-w / 2 + 190, 52); g.fill(); flat(g); txt(g, s, 0, 2, 33, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(0, lerp(-20, 0, eo(clamp(a)))); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 36); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const all = isoCam(1050, 650);
  const keys = [[0, camOn('gate', -0.25, 0.01, 0, 260)], [C.s2 - 0.1, camOn('gate', -0.1, 0.003), 'o'], [C.s3 - 0.1, camOn('gate', -0.04, 0, 30), 'lin'],
    [C.s3 + 1.0, camOn('hall', -0.12, -0.01), 'io'], [C.s4 - 0.1, camOn('hall', -0.02, -0.004), 'lin'],
    [C.s4 + 1.1, camOn('index', -0.1, 0.012), 'io'], [C.s5 - 0.1, camOn('index', -0.03, 0.005), 'lin'],
    [C.s5 + 1.0, camOn('jump', -0.14, 0), 'io'], [C.s6 - 0.1, camOn('jump', -0.06, 0), 'lin'],
    [C.s6 + 1.1, camOn('trap', -0.1, -0.008), 'io'], [C.s7 - 0.1, camOn('trap', -0.02, -0.003), 'lin'],
    [C.s7 + 1.3, camOn('sat', -0.12, 0.006), 'io'], [C.s8 - 0.1, camOn('sat', -0.05, 0.002), 'lin'],
    [C.s8 + 2.2, { x: all.x, y: all.y + 300, dolly: -1.25 }, 'io'], [C.end, { x: all.x, y: all.y + 290, dolly: -1.32 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return Math.hypot((c.x - cam.x) * sc, (c.y - (cam.y - 300)) * sc) < 620 || cam.dolly < -0.6; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.6) { const [x, y] = ST.gate, [fx, fy] = P2(x + 380, y + 230, 8); actor(g2, fx, fy - 160 * 0.85, 0.85, t, 'dev', SEED(), { pose: t < C.s2 ? 'panic' : 'point', mood: t < C.s3 ? 'sweat' : 'think', look: -1, talk: t > C.s2 && t < C.s2 + 2.2 });
      const [sx, sy] = P2(x + 120, y + 380, 8); actor(g2, sx, sy - 160 * 0.8, 0.8, t, 'staff', SEED() + 'u', { pose: t > C.s2 + 2 ? 'cross' : 'stand', mood: 'think', look: 1 }); }
    if (t > C.s3 - 0.2 && t < C.s4 + 0.4) { const [ux, uy] = usherPath(t), [px, py] = P2(ux, uy, 8); actor(g2, px, py - 160 * 0.7, 0.7, t, 'staff', SEED() + 'u', { pose: 'point', mood: t > C.billW ? 'dead' : 'sweat', look: 1 }); }
    if (t > C.s5 - 0.2 && t < C.s6 + 0.3) { const [x, y] = ST.jump, j = at(C.usingW, 0.8)(t), [px, py] = P2(x + lerp(40, 160, eo(j)), y + lerp(420, 260, eo(j)), 8); actor(g2, px, py - 160 * 0.7, 0.7, t, 'staff', SEED() + 'u', { pose: j >= 1 ? 'cheer' : 'point', mood: 'happy', look: -1 }); }
  });
  // ───── screen layer (y 150-1440; captions below) ─────
  if (t < C.s2) { headline(g, ['Stop your loop', 'checking a', 'billion rows.'], 170, 92, t, -1.2, ['stop', 'billion']);
    card(g, CX, 760, 'Z_BILLING_REPORT', ['LOOP AT lt_head INTO DATA(h).', '  LOOP AT lt_items INTO DATA(i)', '    WHERE vbeln = h-vbeln.'], { w: 900, hot: (i, tk) => (i === 2 && tk === 'WHERE' ? 1 : 0), px: 28 }); }
  else if (t < C.s3) { headline(g, ['Every chair,', 'for every family'], 170, 86, t, C.s2, ['every']); bubble(g, CX, 720, "It's 2 AM. The report is still running!", seg(t, C.s2 + 0.1, C.s2 + 0.5));
    chip(g, 1060, '5,000 guests at a wedding', at(C.hallW)(t), CREAM, INK); chip(g, 1160, 'The usher checks every chair', at(C.chairW)(t), GOLD, INK); }
  else if (t < C.s4) { headline(g, ['A standard table', 'reads every row'], 170, 84, t, C.s3, ['every']); column(g, t);
    odometer(g, CX, 720, 1000000000, at(C.billW, 1.2)(t), '10,000 orders x 100,000 items = row checks'); crumple(g, t, C.wrongW); }
  else if (t < C.s5) { headline(g, ['A seating index:', 'secondary key'], 170, 84, t, C.s4, ['secondary']); column(g, t);
    card(g, CX, 520, 'TABLE TYPE', ['DATA lt_items TYPE STANDARD TABLE', '  OF vbap WITH EMPTY KEY', '  WITH NON-UNIQUE SORTED KEY', '  by_order COMPONENTS vbeln.'], { w: 980, px: 27, a: at(C.keyW - 0.4)(t), hot: (i, tk) => (i === 2 && tk === 'SORTED' ? at(C.keyW + 0.6)(t) : 0) }); }
  else if (t < C.s6) { headline(g, ['Then tell the', 'loop to use it'], 170, 86, t, C.s5, ['use']); column(g, t);
    card(g, CX, 560, 'INNER LOOP', ['LOOP AT lt_items INTO DATA(i)', '  USING KEY by_order', '  WHERE vbeln = h-vbeln.'], { w: 920, px: 28, hot: (i, tk) => (i === 1 && (tk === 'USING' || tk === 'KEY') ? at(C.usingW)(t) : 0) }); }
  else if (t < C.s7) { headline(g, ['Two traps,', 'no error'], 170, 92, t, C.s6, ['traps']);
    chip(g, 680, '1. No USING KEY = still a full scan', at(C.trap1W)(t), RED, CREAM, 30); chip(g, 790, '2. WHERE: key fields with =', at(C.trap2W)(t), CREAM, INK, 30); }
  else if (t < C.s8) { headline(g, ['Insider: the index', 'is built lazily'], 170, 80, t, C.s7, ['lazily']);
    chip(g, 660, 'Non-unique key: built on first use', at(C.lazyW)(t), GOLD, INK, 30); chip(g, 770, 'Measure before and after in SAT', at(C.satW)(t), CREAM, INK, 30); }
  else { headline(g, ['Sorted key, then', 'USING KEY'], 170, 86, t, C.s8, ['using', 'key']);
    chip(g, 680, 'Which T-code proves the speed-up?', at(C.cmW - 0.1)(t), GOLD, INK, 32); chip(g, 790, 'Send this to whoever is on call tonight', at(C.sendW - 0.1)(t), CREAM, INK, 28); }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.hallW = Math.max(s.t0 + 2.0, K(s, 'wedding', 0.5)); C.chairW = Math.max(C.hallW + 0.9, K(s, 'chair', 0.85, C.hallW)); return [['pop', s.t0 + 0.2], ['tick', C.hallW], ['tick', C.chairW]]; }),
  scan: S(3, s => { C.colW = s.t0 + 0.4; C.scanW = Math.max(s.t0 + 1.0, K(s, 'standard', 0.4)); C.billW = Math.max(C.scanW + 0.8, K(s, 'billion', 0.7, C.scanW)); C.bigW = Math.max(C.billW + 0.6, K(s, 'bigger', 0.85, C.billW)); C.wrongW = Math.max(C.bigW + 0.6, Math.min(s.t1 - 1.3, C.bigW + 1.0));
    return [['tick', C.scanW], ['error', C.billW], ['snap', C.wrongW]]; }),
  key: S(4, s => { C.keyW = Math.max(s.t0 + 1.2, K(s, 'secondary', 0.4)); return [['land', C.keyW], ['tick', C.keyW + 0.8]]; }),
  using: S(5, s => { C.usingW = Math.max(s.t0 + 0.8, K(s, 'using', 0.3)); C.jumpW = Math.max(C.usingW + 0.8, K(s, 'straight', 0.6, C.usingW)); return [['tick', C.usingW], ['land', C.jumpW]]; }),
  traps: S(6, s => { C.trap1W = Math.max(s.t0 + 0.4, K(s, 'forget', 0.2)); C.trap2W = Math.max(C.trap1W + 1.2, K(s, 'where', 0.65, C.trap1W + 0.5)); return [['error', C.trap1W], ['error', C.trap2W]]; }),
  lazy: S(7, s => { C.lazyW = Math.max(s.t0 + 0.6, K(s, 'lazily', 0.35)); C.satW = Math.max(C.lazyW + 1.0, K(s, 'measure', 0.7, C.lazyW)); return [['tick', C.lazyW], ['land', C.satW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.4); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
