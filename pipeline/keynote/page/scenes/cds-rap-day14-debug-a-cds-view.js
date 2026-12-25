// CDS & RAP Mastery Day 14: debug a CDS view (cinematic engine + isometric map camera, 26 Dec 2026)
// CREATIVE DIRECTION: "The water treatment plant with five sample taps". One galvanised riveted steel-plate isometric board
// (REEL_ENGINE_RULES 7.13). A thick blue pipeline runs from a source tank past five brass sample taps; ONE water droplet runs
// along the pipe and the camera glides after it, earlier stations softly blurred. Analogy start to end: a CDS view runs
// inside the database like water in a sealed pipe: a report breakpoint can't stop it, but sample taps show what flows.
// Stations: tank (report breakpoint, 200 rows) -> tap 1 F8 Data Preview -> tap 2 Follow Association (2 items per order)
// -> tap 3 SQL Console (edit, 100 rows) -> tap 4 Show SQL CREATE Statement (LEFT OUTER JOIN) -> tap 5 Dependency Analyzer.
// Motion: headline = each line rises from the bottom like water filling a gauge tube; wrong = the red breakpoint flag is hit
// by a water jet and tumbles away; entrance = taps bolted up out of the floor plate with a wrench turn; emphasis = a brass
// pipe clamp closes around the key token; labels = round brass valve tags on a chain; numbers = a flow-meter needle swings.
// NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#24343A', BG2 = '#33474E', STEEL = '#9FAEB3', STEEL2 = '#84959B', PIPE = '#2F7FC1', PIPE2 = '#1F5E96', BRASS = '#D9A441', RED = '#E0503A', INK = '#16202A', CREAM = '#F6F2E8', CONC = '#C9C4B8', GRN = '#3E9B5F';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'plant';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { tank: [0, 0], tap1: [900, 0], tap2: [900, 900], tap3: [1800, 900], tap4: [1800, 1800], tap5: [900, 1800] };
const ORDER = ['tank', 'tap1', 'tap2', 'tap3', 'tap4', 'tap5'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 230, y + 230); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };
const OPEN = () => [C.s4, C.s5, C.s6, C.s7, C.s8];   // tap i opens when its scene starts
const HOPS = () => [[C.s4, 'tank', 'tap1'], [C.s5, 'tap1', 'tap2'], [C.s6, 'tap2', 'tap3'], [C.s7, 'tap3', 'tap4'], [C.s8, 'tap4', 'tap5']];
function dropPos(t) {
  let pos = [ST.tank[0] + 250, ST.tank[1] + 250];
  for (const [w, a, b] of HOPS()) { if (t < w) break; const k = eio(seg(t, w, w + 1.0)); pos = [lerp(ST[a][0], ST[b][0], k) + 250, lerp(ST[a][1], ST[b][1], k) + 250]; }
  return pos;
}

// ───────── board ─────────
function board(g) {
  isoTile(g, -420, -420, 2900, 2900, STEEL, { edge: 'rgba(20,30,35,0.35)' });
  g.strokeStyle = 'rgba(30,45,50,0.25)'; g.lineWidth = 3;   // plate seams + rivets
  for (let x = -420; x <= 2480; x += 580) { const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  for (let y = -420; y <= 2480; y += 580) { const [a, b] = P2(-420, y), [c, d] = P2(2480, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  g.fillStyle = 'rgba(40,55,60,0.35)'; for (let x = -400; x <= 2480; x += 580) for (let y = -400; y <= 2480; y += 116) { const [a, b] = P2(x + 14, y); g.beginPath(); g.ellipse(a, b, 6, 3.5, 0, 0, TAU); g.fill(); }
  // the pipeline (thick, shaded), raised on small saddles
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const path = () => { g.beginPath(); ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 250, y + 250, 70); i ? g.lineTo(px, py) : g.moveTo(px, py); }); };
  g.strokeStyle = 'rgba(10,20,25,0.25)'; g.lineWidth = 64; g.save(); g.translate(14, 40); path(); g.stroke(); g.restore();
  g.strokeStyle = PIPE2; g.lineWidth = 56; path(); g.stroke(); g.strokeStyle = PIPE; g.lineWidth = 38; g.save(); g.translate(0, -8); path(); g.stroke(); g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 6; g.save(); g.translate(0, -20); path(); g.stroke(); g.restore(); g.restore();
}
function pad(g, k, col = CONC) { const [x, y] = ST[k]; isoTile(g, x + 20, y + 20, 480, 480, col, { z: 16, edge: 'rgba(20,20,20,0.3)' }); }
function vtag(g, x, y, z, s, a = 1, col = BRASS, fg = INK) {   // round brass valve tag on a short chain
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2.5); const sw = Math.sin(a * 9) * (1 - clamp(a)) * 0.3;
  g.translate(px, py); g.rotate(sw); g.strokeStyle = '#6A6F72'; g.lineWidth = 3; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(0, -60); g.lineTo(0, -26); g.stroke(); g.setLineDash([]);
  g.font = '900 28px InterTight'; const w = Math.max(64, g.measureText(s).width + 50); lift(g, 8, 0.35); g.fillStyle = col; rr(g, -w / 2, -26, w, 52, 26); g.fill(); flat(g);
  g.strokeStyle = 'rgba(90,60,10,0.55)'; g.lineWidth = 3; rr(g, -w / 2 + 5, -21, w - 10, 42, 21); g.stroke(); txt(g, s, 0, 1, 28, { color: fg, align: 'center', wt: 900 }); g.restore();
}
function brassTap(g, x, y, k, open) {   // riser + brass valve + spout + test tube that fills
  const rise = eo(clamp(k)); if (rise <= 0) return; const z0 = 16;
  isoBox(g, x, y, z0, 40, 40, 70 * rise, '#5D6A70');
  const [hx, hy] = P2(x + 20, y + 20, z0 + 70 * rise + 22); g.save(); g.translate(hx, hy); g.rotate((1 - rise) * 2.5 + open * 1.57);   // the wrench-turned handwheel
  g.fillStyle = BRASS; g.strokeStyle = '#8A6420'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 34, 18, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#8A6420'; g.fillRect(-30, -3, 60, 6); g.restore();
  isoBox(g, x + 40, y + 10, z0 + 40 * rise, 50, 20, 18, BRASS, { edge: 'rgba(90,60,10,0.6)' });   // spout
  isoBox(g, x + 80, y + 0, z0, 44, 44, 12, '#5D6A70');   // tube stand
  const [tx, ty] = P2(x + 102, y + 22, z0 + 12); g.save(); g.fillStyle = 'rgba(230,240,245,0.85)'; rr(g, tx - 14, ty - 90, 28, 90, 12); g.fill(); g.strokeStyle = '#6A7880'; g.lineWidth = 2; g.stroke();
  const f = clamp(open); if (f > 0) { g.fillStyle = PIPE; rr(g, tx - 11, ty - 6 - 76 * f, 22, 76 * f + 3, 9); g.fill(); }
  if (open > 0 && open < 1) { g.strokeStyle = PIPE; g.lineWidth = 6; const [sx, sy] = P2(x + 90, y + 20, z0 + 40); g.beginPath(); g.moveTo(sx, sy); g.lineTo(tx, ty - 90); g.stroke(); }
  g.restore();
}
function tank(g, t) {
  pad(g, 'tank'); const [x, y] = ST.tank;
  isoBox(g, x + 70, y + 70, 16, 260, 260, 300, '#C7D2D6', { edge: 'rgba(20,30,35,0.4)' }); isoBox(g, x + 60, y + 60, 316, 280, 280, 18, PIPE2);
  const [lx, ly] = P2(x + 200, y + 330, 200); g.save(); g.fillStyle = INK; rr(g, lx - 80, ly - 28, 160, 56, 6); g.fill(); txt(g, 'ZI_Orders', lx, ly + 1, 26, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
  // the useless breakpoint flag stuck on the pipe, washed off in the break scene
  const wash = at(C.washW, 0.9)(t); if (wash < 1) { const [fx, fy] = P2(x + 430, y + 260, 110); g.save(); g.translate(fx + wash * 260, fy - Math.sin(wash * Math.PI) * 200 + wash * wash * 300); g.rotate(wash * 5);
    g.globalAlpha = 1 - clamp((wash - 0.7) * 3.3); g.fillStyle = '#4A4F52'; g.fillRect(-3, -120, 6, 120); g.fillStyle = RED; g.beginPath(); g.moveTo(3, -120); g.lineTo(90, -96); g.lineTo(3, -72); g.closePath(); g.fill();
    g.beginPath(); g.arc(40, -96, 10, 0, TAU); g.fillStyle = CREAM; g.fill(); g.restore(); }
  if (wash > 0 && wash < 0.6) { const [jx, jy] = P2(x + 560, y + 250, 120); g.save(); g.strokeStyle = 'rgba(120,190,240,0.9)'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(jx + 140, jy - 40); g.lineTo(jx + 140 - 200 * clamp(wash * 3), jy - 40 + 30 * clamp(wash * 3)); g.stroke(); g.restore(); }
}
function tapSt(g, t, k, i, extra) { pad(g, k); const [x, y] = ST[k], o = OPEN()[i]; brassTap(g, x + 200, y + 120, at(o - 1.2, 0.8)(t) || (t > o ? 1 : 0), at(o + 0.6, 1.2)(t)); vtag(g, x + 130, y + 420, 110, 'TAP ' + (i + 1), at(o + 0.3)(t)); extra && extra(g, t, x, y); }
const DRAW = {
  tank,
  tap1: (g, t) => tapSt(g, t, 'tap1', 0, (g, t, x, y) => { vtag(g, x + 400, y + 400, 110, 'F8', at(C.f8W)(t), CREAM); }),
  tap2: (g, t) => tapSt(g, t, 'tap2', 1, (g, t, x, y) => { const b = at(C.itemsW, 0.6)(t); if (b > 0) { isoBox(g, x + 330, y + 330, 16, 70, 70, 60 * eo(b), RED); isoBox(g, x + 420, y + 330, 16, 70, 70, 60 * eo(b), RED); } }),
  tap3: (g, t) => tapSt(g, t, 'tap3', 2, (g, t, x, y) => { isoBox(g, x + 300, y + 320, 16, 180, 120, 70, '#6B5A48'); isoBox(g, x + 290, y + 310, 86, 200, 140, 10, CREAM); }),
  tap4: (g, t) => tapSt(g, t, 'tap4', 3, (g, t, x, y) => { isoBox(g, x + 300, y + 300, 16, 180, 160, 60, '#5D6A70'); const b = at(C.createW, 0.7)(t); if (b > 0) isoBox(g, x + 290, y + 290, 76, 200, 180 * eo(b), 4, '#2C5D8F'); }),
  tap5: (g, t) => tapSt(g, t, 'tap5', 4, (g, t, x, y) => { const b = at(C.treeW, 1.0)(t); if (b <= 0) return; g.save(); g.strokeStyle = PIPE2; g.lineWidth = 16; g.lineCap = 'round';
    [[340, 300, 300, 440], [340, 300, 440, 440], [340, 300, 470, 300]].forEach(([a, b0, c, d], j) => { const kk = clamp(b * 3 - j); if (kk <= 0) return; const [p0, q0] = P2(x + a, y + b0, 40), [p1, q1] = P2(x + lerp(a, c, kk), y + lerp(b0, d, kk), 40); g.beginPath(); g.moveTo(p0, q0); g.lineTo(p1, q1); g.stroke(); }); g.restore(); }),
};
function droplet(g, t) { const [x, y] = dropPos(t), [px, py] = P2(x, y, 120); const bob = Math.sin(t * 5) * 6; g.save(); g.translate(px, py + bob); lift(g, 10, 0.3);
  g.fillStyle = '#6EC1F2'; g.beginPath(); g.moveTo(0, -46); g.bezierCurveTo(26, -10, 30, 14, 0, 26); g.bezierCurveTo(-30, 14, -26, -10, 0, -46); g.fill(); flat(g); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.ellipse(-8, 0, 6, 10, -0.4, 0, TAU); g.fill(); g.restore(); }

// ───────── screen kit: enamel signs with a gauge-fill reveal, lab-report cards ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.22, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 110), bh = lines.length * lh + 50, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, x0, y0, bw, bh, 18); g.fill(); flat(g); g.strokeStyle = '#7D8B90'; g.lineWidth = 8; rr(g, x0 + 4, y0 + 4, bw - 8, bh - 8, 15); g.stroke();
  g.fillStyle = '#7D8B90'; [[x0 + 22, y0 + 22], [x0 + bw - 22, y0 + 22], [x0 + 22, y0 + bh - 22], [x0 + bw - 22, y0 + bh - 22]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 7, 0, TAU); g.fill(); });
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.28, t0 + i * 0.28 + 0.5)); if (k <= 0) return; const yy = y0 + 25 + lh * (i + 0.5);
    g.save(); g.beginPath(); g.rect(x0, yy + lh / 2 - lh * k, bw, lh * k); g.clip();   // water rising in the gauge tube
    let x = CX - g.measureText(l).width / 2; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? RED : INK, wt: 900 }); x += g.measureText(w + ' ').width; });
    if (k < 1) { g.fillStyle = 'rgba(47,127,193,0.25)'; g.fillRect(x0 + 12, yy + lh / 2 - lh * k, bw - 24, 8); } g.restore(); });
  g.restore();
}
function clampMark(g, x, y, w, k) { if (k <= 0) return; const e = eo(clamp(k * 1.6)); g.save(); g.strokeStyle = BRASS; g.lineWidth = 7; const pad = lerp(60, 8, e);
  rr(g, x - pad, y - 26 - pad * 0.3, w + pad * 2, 52 + pad * 0.6, 10); g.stroke(); g.fillStyle = BRASS; g.fillRect(x - pad - 14, y - 6, 14, 12); g.fillRect(x + w + pad, y - 6, 14, 12); g.restore(); }
function card(g, x, y, title, lines, o = {}) {   // white lab-report card
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 30, lh = 52, h = 96 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(60, 0, eo(clamp(a))));
  lift(g, 16, 0.45); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, 0, w, h, 12); g.fill(); flat(g);
  g.fillStyle = PIPE2; rr(g, -w / 2, 0, w, 56, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, title, -w / 2 + 26, 29, 24, { color: CREAM, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 90 + i * lh, on = o.lit ? o.lit(i) : 1, gone = o.cut ? o.cut(i) : 0; let xx = -w / 2 + 34; g.globalAlpha = clamp(a * 2) * (0.25 + 0.75 * clamp(on * 2)) * (1 - gone * 0.75);
    if (o.dot && o.dot(i)) { g.fillStyle = RED; g.beginPath(); g.arc(-w / 2 + 18, yy, 9, 0, TAU); g.fill(); }
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      txt(g, tk, xx, yy, px, { color: /^(SELECT|FROM|FIELDS|INTO|TABLE|AS|LEFT|OUTER|JOIN|ON|CREATE|VIEW|WHERE|define|view|entity|select|from|association)$/.test(tk) ? '#1F5E96' : /^@|^\d+$/.test(tk) ? GRN : INK, fam: 'JBMono', wt: 700 });
      if (hot > 0) clampMark(g, xx, yy, tw, hot); xx += tw; });
    if (gone > 0) { g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.moveTo(-w / 2 + 30, yy); g.lineTo(-w / 2 + 30 + (w - 60) * eo(gone), yy); g.stroke(); } });
  g.restore();
}
function meter(g, x, y, val, k, label) {   // flow-meter dial: needle swings to the row count
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, y); lift(g, 12, 0.4); g.fillStyle = '#F2F0EA'; g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.fill(); flat(g);
  g.strokeStyle = '#7D8B90'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 116, 0, TAU); g.stroke();
  for (let i = 0; i <= 10; i++) { const an = lerp(Math.PI * 0.8, Math.PI * 2.2, i / 10); g.strokeStyle = i > 7 ? RED : INK; g.lineWidth = i % 5 ? 3 : 6; g.beginPath(); g.moveTo(Math.cos(an) * 92, Math.sin(an) * 92); g.lineTo(Math.cos(an) * (i % 5 ? 80 : 72), Math.sin(an) * (i % 5 ? 80 : 72)); g.stroke(); }
  const an = lerp(Math.PI * 0.8, Math.PI * 0.8 + Math.PI * 1.4 * (val / 250), back(clamp(k * 1.2), 2.2)); g.strokeStyle = RED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * 84, Math.sin(an) * 84); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 12, 0, TAU); g.fill(); txt(g, String(Math.round(val * clamp(k * 1.5))), 0, 52, 40, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, label, 0, 150, 26, { color: CREAM, align: 'center', wt: 800 }); g.restore();
}
function finish(g, t, y = 470) {   // five taps across the top: each turns brass when opened
  g.save(); for (let i = 0; i < 5; i++) { const x = CX - 360 + i * 180, on = at(OPEN()[i], 0.4)(t), b = Math.sin(clamp(on) * Math.PI) * 10;
    g.fillStyle = on > 0 ? BRASS : 'rgba(246,242,232,0.16)'; g.beginPath(); g.arc(x, y - b, 34, 0, TAU); g.fill(); g.fillStyle = on > 0 ? '#8A6420' : 'rgba(246,242,232,0.3)'; g.fillRect(x - 30, y - 4 - b, 60, 8);
    txt(g, String(i + 1), x, y - 56 - b, 30, { color: on > 0 ? CREAM : 'rgba(246,242,232,0.5)', align: 'center', wt: 900 }); } g.restore();
}
function bubble(g, x, y, s, a, w = 860) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 110, 124); g.lineTo(-w / 2 + 190, 52); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(0, lerp(20, 0, eo(clamp(a)))); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 36); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function tree(g, t, y) {   // the dependency tree, one node at a time
  const nodes = [[CX, y, 'ZI_Orders', C.treeW], [CX - 300, y + 170, 'ZI_Customer', C.treeW + 0.5], [CX, y + 170, 'VBAK', C.treeW + 0.8], [CX + 300, y + 170, 'VBAP', C.treeW + 1.1], [CX - 300, y + 320, 'KNA1', C.treeW + 1.4]];
  g.save(); nodes.slice(1).forEach(([x, yy, , w], i) => { const k = at(w, 0.4)(t); if (k <= 0) return; const [px, py] = i === 3 ? [nodes[1][0], nodes[1][1]] : [nodes[0][0], nodes[0][1]]; g.strokeStyle = PIPE; g.lineWidth = 8; g.beginPath(); g.moveTo(px, py + 30); g.lineTo(lerp(px, x, k), lerp(py + 30, yy - 30, k)); g.stroke(); });
  nodes.forEach(([x, yy, s, w]) => { const k = at(w, 0.4)(t); if (k <= 0) return; g.globalAlpha = clamp(k * 2); g.font = '800 30px JBMono'; const bw = g.measureText(s).width + 44; g.fillStyle = s.startsWith('Z') ? CREAM : '#C9D9E6'; rr(g, x - bw / 2, yy - 32, bw, 64, 10); g.fill(); txt(g, s, x, yy, 30, { color: INK, align: 'center', wt: 800, fam: 'JBMono' }); g.globalAlpha = 1; });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('tank', -0.12, 0.009)], [C.s2 - 0.1, camOn('tank', -0.02, 0, 0), 'o'], [C.s3 - 0.1, camOn('tank', 0.0, 0, 30), 'lin'], [C.s4 - 0.1, camOn('tank', 0.05, 0, 30), 'i'],
    [C.s4 + 1.0, camOn('tap1', -0.08, -0.01), 'io'], [C.s5 - 0.1, camOn('tap1', -0.02, -0.004), 'lin'],
    [C.s5 + 1.0, camOn('tap2', -0.1, 0.012), 'io'], [C.s6 - 0.1, camOn('tap2', -0.04, 0.005), 'lin'],
    [C.s6 + 1.0, camOn('tap3', 0.02, 0), 'io'], [C.s7 - 0.1, camOn('tap3', 0.05, 0), 'lin'],
    [C.s7 + 1.0, camOn('tap4', -0.12, -0.009), 'io'], [C.s8 - 0.1, camOn('tap4', -0.06, -0.003), 'lin'],
    [C.s8 + 1.0, camOn('tap5', -0.2, 0), 'io'], [C.s9 - 0.1, camOn('tap5', -0.14, 0), 'lin'],
    [C.s9 + 2.2, { ...isoCam(1150, 1150), y: isoCam(1150, 1150).y + 240, dolly: -1.32 }, 'io'], [C.end, { ...isoCam(1150, 1150), y: isoCam(1150, 1150).y + 230, dolly: -1.4 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 250, y + 250); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s4 + 0.8) { const [fx, fy] = P2(ST.tank[0] + 420, ST.tank[1] + 80, 16), s = 0.85;
      actor(g2, fx, fy - 160 * s, s, t, 'intern', SEED(), { pose: t < C.s2 ? 'shrug' : t < C.s3 ? 'point' : t < C.washW ? 'facepalm' : 'cheer', mood: t < C.s2 ? 'think' : t < C.washW ? 'sweat' : 'happy', look: -1, talk: t > C.s2 && t < C.s2 + 2.0 }); }
    if (t > C.s2 + 1.5 && t < C.s4 + 0.8) { const [sx, sy] = P2(ST.tank[0] + 420, ST.tank[1] + 420, 16), s = 0.8;
      actor(g2, sx, sy - 160 * s, s, t, 'warehouse', SEED() + 'eng', { pose: t > C.tapsW ? 'point' : 'wave', mood: 'happy', look: -1, alpha: seg(t, C.s2 + 1.5, C.s2 + 2.1), talk: t > C.pipeW && t < C.s3 }); }
    droplet(g2, t);
  });
  // ───── screen layer (y 150-1440; captions below) ─────
  if (t < C.s2) { headline(g, ['Stop debugging CDS', 'views in your report'], 150, 74, t, -1, ['stop', 'report']);
    card(g, CX, 1010, 'Z_ORDER_REPORT', ['SELECT FROM zi_orders', '  FIELDS *', '  INTO TABLE @DATA(lt).'], { dot: i => i === 0 }); }
  else if (t < C.s3) { headline(g, ['A sealed pipe,', 'with sample taps'], 150, 80, t, C.s2, ['sealed', 'taps']); bubble(g, CX, 640, 'My view shows double rows. How?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 820);
    chip(g, 1180, 'It runs inside the database', at(C.pipeW)(t), CREAM, INK); chip(g, 1290, "You can't stop it. You can sample it", at(C.tapsW)(t), BRASS, INK); }
  else if (t < C.s4) { headline(g, ['Stops at SELECT,', 'then 200 rows'], 150, 80, t, C.s3, ['select', '200']);
    card(g, CX, 960, 'DEBUGGER', ['SELECT FROM zi_orders ...', '  ? ? ? inside the view', 'lt = 200 rows'], { dot: i => i === 0, lit: i => (i === 0 ? 1 : i === 1 ? at(C.jumpW)(t) : at(C.rowsW)(t)) });
    chip(g, 1340, 'Expected 100', at(C.expW)(t), RED, CREAM); }
  else if (t < C.s5) { headline(g, ['Tap 1: F8', 'Data Preview'], 150, 86, t, C.s4, ['f8']); finish(g, t);
    meter(g, CX, 900, 200, at(C.rows2W)(t), 'rows at the source'); chip(g, 1220, 'No report needed', at(C.noRepW)(t), CREAM, INK); }
  else if (t < C.s6) { headline(g, ['Tap 2: Follow', 'Association'], 150, 84, t, C.s5, ['follow']); finish(g, t);
    card(g, CX, 640, 'ORDER 4711  >  _ITEMS', ['4711  item 10', '4711  item 20'], { a: at(C.itemsW - 0.2)(t), lit: i => at(C.itemsW + i * 0.3)(t) });
    card(g, CX, 1000, 'ZI_ORDERS  ·  RESULT', ['4711  Rs 500  _Items.matnr', '4711  Rs 500  _Items.matnr'], { a: at(C.twiceW - 0.2)(t), hot: (i, tk) => (i === 0 && tk === '_Items.matnr' ? at(C.twiceW + 0.3)(t) : 0) }); }
  else if (t < C.s7) { headline(g, ['Tap 3: edit the', 'query, run again'], 150, 80, t, C.s6, ['edit', 'again']); finish(g, t);
    card(g, CX, 640, 'SQL CONSOLE', ['SELECT FROM zi_orders', '  FIELDS SalesOrder,', '         NetAmount,', '         _Items.matnr'], { cut: i => (i === 3 ? at(C.removeW, 0.5)(t) : 0), px: 30 });
    meter(g, CX, 1150, 100, at(C.hundredW)(t), 'one row per order'); }
  else if (t < C.s8) { headline(g, ['Tap 4: what the', 'database runs'], 150, 80, t, C.s7, ['database']); finish(g, t);
    card(g, CX, 720, 'SHOW SQL CREATE STATEMENT', ['CREATE VIEW "ZI_ORDERS" AS', 'SELECT ... FROM "VBAK"', 'LEFT OUTER JOIN "VBAP"', 'ON ... vbeln = vbeln'], { a: at(C.createW - 0.2)(t), px: 29, hot: (i, tk) => (i === 2 && tk === 'LEFT' ? at(C.joinW)(t) : 0) }); }
  else if (t < C.s9) { headline(g, ['Tap 5: the tree', 'underneath'], 150, 84, t, C.s8, ['tree']); finish(g, t); tree(g, t, 700);
    chip(g, 1280, 'Check it before you blame the data', at(C.blameW)(t), BRASS, INK, 30); }
  else { headline(g, ['Sample the taps,', 'not the pipe'], 150, 82, t, C.s9, ['taps']); finish(g, t);
    chip(g, 1180, 'Which tap shows the real joins? Comment it', at(C.cmW - 0.1)(t), BRASS, INK, 30);
    chip(g, 1290, 'Day 15 tomorrow 10 AM: the VDM layers', at(C.nextW - 0.1)(t), CREAM, INK, 28); }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.pipeW = Math.max(s.t0 + 2.0, K(s, 'database', 0.45)); C.tapsW = Math.max(C.pipeW + 0.9, K(s, 'sample', 0.85, C.pipeW)); return [['pop', s.t0 + 0.2], ['tick', C.pipeW], ['tick', C.tapsW]]; }),
  break: S(3, s => { C.jumpW = Math.max(s.t0 + 0.8, K(s, 'jumps', 0.35)); C.rowsW = Math.max(C.jumpW + 0.6, K(s, 'hundred', 0.5, C.jumpW)); C.expW = Math.max(C.rowsW + 0.6, K(s, 'expected', 0.65, C.rowsW));
    C.washW = Math.min(s.t1 - 1.0, Math.max(C.expW + 0.8, K(s, 'nothing', 0.85, C.expW))); return [['error', C.rowsW], ['error', C.expW], ['snap', C.washW]]; }),
  preview: S(4, s => { C.f8W = Math.max(s.t0 + 0.6, K(s, 'eight', 0.3)); C.rows2W = Math.max(C.f8W + 0.6, K(s, 'rows', 0.55, C.f8W)); C.noRepW = Math.max(C.rows2W + 0.6, K(s, 'report', 0.7, C.rows2W)); return [['tick', C.f8W], ['land', C.rows2W], ['tick', C.noRepW]]; }),
  assoc: S(5, s => { C.itemsW = Math.max(s.t0 + 0.8, K(s, 'items', 0.4)); C.twiceW = Math.max(C.itemsW + 0.8, K(s, 'path', 0.7, C.itemsW)); return [['tick', C.itemsW], ['error', C.twiceW]]; }),
  console: S(6, s => { C.removeW = Math.max(s.t0 + 1.2, K(s, 'remove', 0.6)); C.hundredW = Math.max(C.removeW + 0.8, K(s, 'hundred', 0.85, C.removeW)); return [['snap', C.removeW], ['land', C.hundredW]]; }),
  create: S(7, s => { C.createW = Math.max(s.t0 + 0.5, K(s, 'create', 0.3)); C.joinW = Math.max(C.createW + 1.0, K(s, 'left', 0.8, C.createW)); return [['tick', C.createW], ['land', C.joinW]]; }),
  deps: S(8, s => { C.treeW = Math.max(s.t0 + 0.6, K(s, 'tree', 0.35)); C.blameW = Math.max(C.treeW + 1.8, K(s, 'blame', 0.8, C.treeW)); return [['tick', C.treeW], ['tick', C.blameW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.5); C.nextW = Math.max(C.cmW + 0.8, K(s, 'tomorrow', 0.65, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
