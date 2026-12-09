// "Interviewer asks: explain Plan to Produce" (cinematic engine, 9 Dec 2026)
// CREATIVE DIRECTION: "The bakery blueprint". Analogy: a bakery that gets an order for 100 cakes - plan, write the job
// card (ingredient list + recipe steps), take ingredients from the store, bake and report, put the cakes on the shelf.
// One continuous world: a big blueprint floor plan laid out left to right (planning board → job card → store room →
// oven → shop shelf). The camera travels across it with diagonal drifts. Morphs: BOM lines turn into ingredient jars
// that fly to the oven; baked cakes turn into stock boxes.
// Art: blueprint blue paper, white technical line drawings, yellow marker, pale cyan notes, faint grid, cool light.
// Motion: headlines HAND-WRITTEN (revealed behind a moving pen nib); wrong answer CROSSED OUT with a hand-drawn X;
// objects DRAW ON line by line; emphasis HAND-DRAWN CIRCLE; numbers hand-written COUNTER.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BLUE = '#133B66', BLUE2 = '#184878', LINE = '#EAF4FF', CYAN = '#9FD6FF', YEL = '#FFD34E', PINK = '#FF8FA3', DIM = 'rgba(234,244,255,0.35)';
const C = {}, TAU = Math.PI * 2;

// ───────── kit: line art that "draws on" with progress k ─────────
function sheet(g, cam) { g.fillStyle = BLUE; g.fillRect(0, 0, W, H);   // grid: only the lines in view, no blur (speed)
  layer(g, cam, 2.4, g2 => { g2.strokeStyle = 'rgba(159,214,255,0.10)'; g2.lineWidth = 2; const x0 = Math.floor((cam.x - 1500) / 80) * 80, y0 = Math.floor((cam.y - 2400) / 80) * 80;
    g2.beginPath(); for (let x = x0; x < cam.x + 1500; x += 80) { g2.moveTo(x, cam.y - 2400); g2.lineTo(x, cam.y + 2400); } for (let y = y0; y < cam.y + 2400; y += 80) { g2.moveTo(cam.x - 1500, y); g2.lineTo(cam.x + 1500, y); } g2.stroke(); }, { dof: 0 }); }
function pen(g, w = 5, col = LINE) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; }
function drawOn(g, k, paths) {   // paths: array of point lists; reveals total length progressively
  const segs = []; let total = 0; paths.forEach(p => { for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); segs.push([p[i - 1], p[i], l]); total += l; } });
  let left = total * clamp(k); g.beginPath(); for (const [a, b, l] of segs) { if (left <= 0) break; const f = Math.min(1, left / l); g.moveTo(a[0], a[1]); g.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); left -= l; } g.stroke(); }
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
function handText(g, s, x, y, px, k, { color = LINE, hl = [] } = {}) {   // hand-written reveal: text appears behind a moving pen nib
  g.save(); g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width, x0 = x - w / 2, edge = x0 + w * clamp(k);
  g.beginPath(); g.rect(x0 - 10, y - px, edge - x0 + 10, px * 2); g.clip(); let xx = x0;
  s.split(/(\s+)/).forEach(p => { const yel = hl.includes(p.replace(/[^\w]/g, '').toLowerCase()); txt(g, p, xx, y, px, { color: yel ? YEL : color, wt: 800 }); xx += g.measureText(p).width; }); g.restore();
  if (k > 0 && k < 1) { g.save(); g.translate(edge, y + px * 0.2); g.rotate(-0.6); g.fillStyle = YEL; rr(g, -8, -70, 16, 64, 4); g.fill(); g.fillStyle = LINE; g.beginPath(); g.moveTo(-8, -6); g.lineTo(8, -6); g.lineTo(0, 10); g.fill(); g.restore(); } }
function circleMark(g, x, y, rx, ry, k, col = YEL) { if (k <= 0) return; pen(g, 6, col); g.beginPath(); for (let i = 0; i <= 60 * clamp(k); i++) { const a = -1.9 + i / 60 * TAU * 1.08; g.lineTo(x + Math.cos(a) * rx * (1 + 0.04 * Math.sin(i)), y + Math.sin(a) * ry); } g.stroke(); }
function callout(g, x, y, tx, ty, s, k, col = CYAN) { if (k <= 0) return; pen(g, 3, col); drawOn(g, k, [[[x, y], [tx, ty]]]); g.save(); g.globalAlpha = seg(k, 0.6, 1); txt(g, s, tx + (tx > x ? 12 : -12), ty + 34, 30, { color: col, wt: 800, align: tx > x ? 'left' : 'right', fam: 'JBMono' }); g.restore(); }
// stations (world x): board 0, job card 900, store 1800, oven 2700, shelf 3600 - all at y 600
function board(g, k, t) { pen(g); drawOn(g, k, [box(-300, 300, 600, 420), [[-300, 380], [300, 380]]]); g.save(); g.globalAlpha = seg(k, 0.5, 1); txt(g, 'MRP · PLAN', -270, 342, 30, { color: CYAN, fam: 'JBMono', wt: 900 });
  [['Cakes needed', '100'], ['In stock', '20'], ['Make', '80'], ['Buy flour', '40 kg']].forEach(([a, b], i) => { txt(g, a, -270, 440 + i * 66, 32, { color: LINE, wt: 700 }); txt(g, b, 270, 440 + i * 66, 34, { color: i === 2 ? YEL : LINE, wt: 900, align: 'right', fam: 'JBMono' }); }); g.restore(); }
function jobCard(g, k, bom, rout) { pen(g); drawOn(g, k, [box(-330, 220, 660, 560), [[-330, 300], [330, 300]], [[0, 320], [0, 760]]]); g.save(); g.globalAlpha = seg(k, 0.5, 1);
  txt(g, 'PRODUCTION ORDER 1000452', -300, 262, 28, { color: CYAN, fam: 'JBMono', wt: 900 }); txt(g, 'BOM', -300, 350, 34, { color: YEL, wt: 900 }); txt(g, 'ROUTING', 30, 350, 34, { color: YEL, wt: 900 });
  ['Flour 40 kg', 'Sugar 20 kg', 'Eggs 600', 'Butter 15 kg'].forEach((s, i) => { g.globalAlpha = clamp(bom * 4 - i); txt(g, s, -300, 420 + i * 70, 30, { color: LINE, wt: 700 }); });
  ['10 Mix', '20 Bake 40 min', '30 Cool', '40 Pack'].forEach((s, i) => { g.globalAlpha = clamp(rout * 4 - i); txt(g, s, 30, 420 + i * 70, 30, { color: LINE, wt: 700, fam: 'JBMono' }); }); g.restore(); }
function store(g, k) { pen(g); drawOn(g, k, [box(-300, 260, 600, 520), [[-300, 430], [300, 430]], [[-300, 600], [300, 600]]]); g.save(); g.globalAlpha = seg(k, 0.4, 1); txt(g, 'STORE ROOM', -280, 225, 30, { color: CYAN, fam: 'JBMono', wt: 900 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -230 + c * 150, y = 340 + r * 170; pen(g, 4, DIM); g.strokeRect(x - 40, y - 50, 80, 90); } g.restore(); }
function jar(g, x, y, s, label) { g.save(); g.translate(x, y); g.scale(s, s); pen(g, 5, LINE); g.strokeRect(-36, -46, 72, 86); g.beginPath(); g.moveTo(-28, -46); g.lineTo(-28, -60); g.lineTo(28, -60); g.lineTo(28, -46); g.stroke();
  txt(g, label, 0, -2, 22, { color: YEL, align: 'center', wt: 900 }); g.restore(); }
function oven(g, k, heat) { pen(g); drawOn(g, k, [box(-300, 240, 600, 560), box(-240, 380, 480, 320), [[-260, 300], [-200, 300]], [[-160, 300], [-100, 300]]]);
  if (heat > 0) { g.save(); g.globalAlpha = heat * 0.9; const gr = g.createLinearGradient(0, 700, 0, 380); gr.addColorStop(0, 'rgba(255,143,163,0.55)'); gr.addColorStop(1, 'rgba(255,211,78,0.05)'); g.fillStyle = gr; g.fillRect(-236, 384, 472, 312); g.restore(); }
  g.save(); g.globalAlpha = seg(k, 0.5, 1); txt(g, 'OVEN · WORK CENTRE', -280, 205, 28, { color: CYAN, fam: 'JBMono', wt: 900 }); g.restore(); }
function cake(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); pen(g, 5, LINE); g.beginPath(); g.ellipse(0, -30, 60, 18, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-60, -30); g.lineTo(-60, 20); g.ellipse(0, 20, 60, 18, 0, Math.PI, 0, true); g.lineTo(60, -30); g.stroke();
  g.strokeStyle = PINK; g.beginPath(); g.moveTo(-50, -10); g.quadraticCurveTo(0, 10, 50, -10); g.stroke(); g.restore(); }
function shelf(g, k) { pen(g); drawOn(g, k, [box(-320, 240, 640, 560), [[-320, 420], [320, 420]], [[-320, 610], [320, 610]]]); g.save(); g.globalAlpha = seg(k, 0.5, 1); txt(g, 'SHOP STOCK', -300, 205, 30, { color: CYAN, fam: 'JBMono', wt: 900 }); g.restore(); }
function stockBox(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); pen(g, 5, YEL); g.strokeRect(-50, -40, 100, 80); g.beginPath(); g.moveTo(-50, -10); g.lineTo(50, -10); g.stroke(); g.restore(); }
function chip(g, s, x, y, col = YEL, tc = BLUE, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: tc, align: 'center', wt: 800, ls: 2 }); }
function label2(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; txt(g, n, 80, 330, 110, { color: YEL, wt: 900 }); g.save(); g.beginPath(); g.rect(240, 270, 800 * eo(a), 130); g.clip();
  txt(g, plain, 250, 316, 50, { color: LINE, wt: 900 }); txt(g, term, 250, 368, 28, { color: CYAN, fam: 'JBMono', wt: 800 }); g.restore(); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const cam = camAt([
    [0, { x: 1800, y: 640, dolly: -0.42, rot: 0.03 }], [C.s2 - 0.3, { x: 1700, y: 640, dolly: -0.36, rot: 0.02 }, 'lin'], [C.s3 - 0.6, { x: 1800, y: 620, dolly: -0.4, rot: -0.02 }],
    [C.s3 + 0.4, { x: 0, y: 560, dolly: 0.1, rot: 0.02 }], [C.s4 - 0.6, { x: 60, y: 600, dolly: 0.12 }],
    [C.s4 + 0.6, { x: 900, y: 560, dolly: 0.12, rot: -0.02 }], [C.s5 - 0.6, { x: 940, y: 580, dolly: 0.15 }],
    [C.s5 + 0.6, { x: 1800, y: 560, dolly: 0.1, rot: 0.02 }], [C.s6 + 0.3, { x: 1850, y: 580, dolly: 0.08 }],
    [C.s6 + 1.8, { x: 2600, y: 560, dolly: 0.05 }], [C.s7 - 0.2, { x: 2700, y: 580, dolly: 0.12 }], [C.s8 - 0.5, { x: 2700, y: 600, dolly: 0.2, rot: -0.02 }],
    [C.s8 + 0.7, { x: 3600, y: 560, dolly: 0.12 }], [C.s9 - 0.5, { x: 3650, y: 600, dolly: 0.15 }],
    [C.s9 + 0.8, { x: 900, y: 470, dolly: 0.2 }], [C.s10 - 0.3, { x: 900, y: 480, dolly: 0.24 }],
    [C.s10 + 1.4, { x: 1800, y: 640, dolly: -0.42 }], [C.end, { x: 1800, y: 660, dolly: -0.45 }]], t);
  sheet(g, cam); keyLight(g, { x: 200, y: 200, r: 1600, warm: 'rgba(200,230,255,0.10)' });
  const S = [0, 900, 1800, 2700, 3600], on = i => seg(t, 0.15 + i * 0.3, 1.0 + i * 0.3);   // the plan draws itself on during the hook
  const bomK = seg(t, C.bomW - 0.1, C.bomW + 1.0), routK = seg(t, C.routW - 0.1, C.routW + 1.0);
  layer(g, cam, 1, g2 => {
    g2.save(); pen(g2, 4, DIM); g2.setLineDash([18, 16]); drawOn(g2, on(0), [[[0, 860], [3600, 860]]]); g2.setLineDash([]); g2.restore();   // the route on the floor plan
    g2.save(); g2.translate(S[0], 0); board(g2, on(0), t); g2.restore();
    g2.save(); g2.translate(S[1], 0); jobCard(g2, on(1), t > C.s4 ? bomK : 0, t > C.s4 ? routK : 0); g2.restore();
    g2.save(); g2.translate(S[2], 0); store(g2, on(2)); g2.restore();
    g2.save(); g2.translate(S[3], 0); oven(g2, on(3), seg(t, C.s7 + 0.3, C.s7 + 1.5) * (1 - seg(t, C.s8 - 0.3, C.s8))); g2.restore();
    g2.save(); g2.translate(S[4], 0); shelf(g2, on(4)); g2.restore();
    // morph 1: BOM lines leave the job card as jars, wait in the store, then go to the oven on the goods issue
    ['Flour', 'Sugar', 'Eggs', 'Butter'].forEach((n, i) => { const a = seg(t, C.s6 + 0.2 + i * 0.2, C.s6 + 1.2 + i * 0.2); if (t < C.s5) return;
      const sx = S[2] - 230 + i * 150, sy = 340 + (i % 3) * 170, ex = S[3] - 150 + i * 100, ey = 540; const x = lerp(sx, ex, eio(a)), y = lerp(sy, ey, eio(a)) - Math.sin(a * Math.PI) * 220;
      if (t < C.s8) jar(g2, x, y, lerp(1, 0.7, a), n); });
    // bake: cakes rise in the oven; counter
    const baked = seg(t, C.s7 + 0.5, C.s7 + 2.5); if (t > C.s7 && t < C.s8 + 0.8) { for (let i = 0; i < 4; i++) cake(g2, S[3] - 165 + i * 110, 620, 0.62 * eo(clamp(baked * 4 - i))); }
    // morph 2: cakes become stock boxes on the shelf
    const gr = seg(t, C.s8 + 0.1, C.s8 + 1.2); if (t > C.s8) for (let i = 0; i < 8; i++) { const x = lerp(S[3] - 165 + (i % 4) * 110, S[4] - 240 + (i % 4) * 160, eio(gr)), y = lerp(620, 520 + Math.floor(i / 4) * 190, eio(gr)) - Math.sin(gr * Math.PI) * 160;
      if (gr < 0.5 && i < 4) cake(g2, x, y, 0.62); else if (gr >= 0.5) stockBox(g2, x, y, 0.9); }
    // tip: BOM vs routing circled
    if (t > C.s9 - 0.4 && t < C.s10) { g2.save(); g2.translate(S[1], 0); circleMark(g2, -170, 530, 180, 210, seg(t, C.whatW - 0.1, C.whatW + 0.6)); circleMark(g2, 170, 530, 180, 210, seg(t, C.howW - 0.1, C.howW + 0.6), PINK);
      callout(g2, -170, 760, -120, 880, 'WHAT goes in', seg(t, C.whatW + 0.4, C.whatW + 1.0), YEL); callout(g2, 170, 760, 120, 880, 'HOW + WHERE', seg(t, C.howW + 0.4, C.howW + 1.0), PINK); g2.restore(); }
    // recap: stops light up along the route
    if (t > C.s10) S.forEach((x, i) => { const a = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.3); if (a <= 0) return; circleMark(g2, x, 520, 360, 340, a, i === 4 ? '#7CF0B4' : YEL); });
  });
  // counters on the oven step
  if (t > C.s7 && t < C.s8) { const n = Math.round(80 * seg(t, C.s7 + 0.5, C.s7 + 2.6)); g.save(); g.globalAlpha = seg(t, C.s7 + 0.3, C.s7 + 0.6); chip(g, `Confirmed: ${n} / 80 cakes · 40 min`, CX, 1430, LINE, BLUE, 34); g.restore(); }
  // 2D text
  if (t < C.s2) { chip(g, 'INTERVIEW QUESTION', CX, 300);
    if (t < C.most - 0.2) { handText(g, 'Explain', CX, 420, 60, seg(t, 0.05, 0.6)); handText(g, 'Plan to Produce', CX, 500, 78, seg(t, 0.5, 1.6), { hl: ['plan', 'produce'] }); }
    else { txt(g, 'Most freshers say', CX, 400, 42, { color: CYAN, align: 'center', wt: 700 }); handText(g, '“You make a production order.”', CX, 480, 48, seg(t, C.most, C.most + 1.4));
      const x = seg(t, C.oneW - 0.1, C.oneW + 0.5); if (x > 0) { pen(g, 10, PINK); drawOn(g, x * 2, [[[120, 430], [960, 530]]]); drawOn(g, x * 2 - 1, [[[960, 430], [120, 530]]]); }
      const r = seg(t, C.oneW + 0.3, C.oneW + 1.3); if (r > 0) handText(g, "That's 1 step out of 5.", CX, 590, 50, r, { hl: ['1', '5'] }); } }
  else if (t < C.s3) { chip(g, 'FIRST, THE SIMPLE IDEA', CX, 300, CYAN);
    if (t < C.bakeryW - 0.2) { handText(g, 'Decide what to make,', CX, 420, 54, seg(t, C.s2 + 0.2, C.s2 + 1.2)); handText(g, 'make it, stock it', CX, 492, 54, seg(t, C.s2 + 1.0, C.s2 + 2.0), { hl: ['make', 'stock'] }); }
    else { handText(g, 'Like a bakery with', CX, 420, 54, seg(t, C.bakeryW - 0.2, C.bakeryW + 0.6)); handText(g, 'an order for 100 cakes', CX, 492, 54, seg(t, C.bakeryW + 0.5, C.bakeryW + 1.5), { hl: ['100', 'cakes'] }); } }
  else if (t < C.s9) { const L = [['01', 'Plan what to make + buy', 'MRP · MD01 / MD04'], ['02', 'Write the job card', 'PRODUCTION ORDER · CO01'], ['03', 'Take ingredients out', 'GOODS ISSUE · MIGO 261'], ['04', 'Bake + report the work', 'CONFIRMATION · CO11N'], ['05', 'Cakes into stock', 'GOODS RECEIPT · 101']];
    const st = [C.s3, C.s4, C.s5, C.s7, C.s8]; let i = 0; while (i < 4 && t >= st[i + 1]) i++; label2(g, L[i][0], L[i][1], L[i][2], seg(t, st[i], st[i] + 0.6));
    if (t > C.s4 && t < C.s5) { const a = seg(t, C.bomW - 0.1, C.bomW + 0.3), b = seg(t, C.routW - 0.1, C.routW + 0.3); g.save(); g.globalAlpha = a; chip(g, 'Ingredient list = BOM', 300, 1430, YEL, BLUE, 30); g.globalAlpha = b; chip(g, 'Recipe steps = routing', 790, 1430, PINK, BLUE, 30); g.restore(); } }
  else if (t < C.s10) { chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 300, PINK); handText(g, 'BOM = what goes in.', CX, 420, 56, seg(t, C.whatW - 0.2, C.whatW + 0.7), { hl: ['bom'] }); handText(g, 'Routing = how + where.', CX, 495, 56, seg(t, C.howW - 0.2, C.howW + 0.7), { hl: ['routing'] }); }
  else { handText(g, 'Plan to Produce', CX, 410, 64, seg(t, C.s10 + 0.1, C.s10 + 0.9), { hl: ['produce'] }); handText(g, 'in 5 stops', CX, 485, 54, seg(t, C.s10 + 0.8, C.s10 + 1.3));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'T-code for the stock/requirements list?', CX, 1430, YEL, BLUE, 32); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S_ = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S_(1, s => { C.most = K(s, 'most', 0.4); C.oneW = Math.max(C.most + 1.5, K(s, 'one', 0.8, C.most)); return [['key', s.t0 + 0.3], ['error', C.oneW + 0.1]]; }),
  idea: S_(2, s => { C.bakeryW = K(s, 'bakery', 0.6); return [['tick', s.t0 + 0.6], ['pop', C.bakeryW]]; }),
  s1: S_(3, s => [['tick', s.t0 + 0.9], ['pop', K(s, 'mrp', 0.85)]]),
  s2: S_(4, s => { C.bomW = K(s, 'ingredient', 0.45); C.routW = Math.max(C.bomW + 1.0, K(s, 'recipe', 0.75, C.bomW)); return [['tick', C.bomW], ['tick', C.routW]]; }),
  s3: S_(5, s => [['pop', s.t0 + 0.6]]),
  gi: S_(6, s => [['tick', s.t0 + 0.4], ['tick', s.t0 + 0.8], ['tick', s.t0 + 1.2], ['land', s.t0 + 1.8]]),
  s4: S_(7, s => [['pop', s.t0 + 0.5], ['ping', s.t0 + 2.6]]),
  s5: S_(8, s => [['land', s.t0 + 1.0], ['ping', s.t0 + 1.3]]),
  tip: S_(9, s => { C.whatW = K(s, 'what', 0.35); C.howW = Math.max(C.whatW + 1.0, K(s, 'how', 0.65, C.whatW)); return [['tick', C.whatW], ['tick', C.howW], ['pop', C.howW + 1.2]]; }),
  recap: S_(10, s => { C.rc = seqCues(s, ['plan', 'order', 'issue', 'confirm', 'receive'], 0.05, 0.5); C.ask = K(s, 'code', 0.7, C.rc[4]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
