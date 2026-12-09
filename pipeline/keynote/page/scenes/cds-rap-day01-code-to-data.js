// CDS & RAP Mastery, Day 1: Code-to-Data (cinematic engine, 9 Dec 2026)
// CREATIVE DIRECTION: "The warehouse and the desk". Your program = a desk (application server), your data = a warehouse
// (database), joined by one long conveyor belt at night. Old way (data to code): every box rides the belt and buries the
// desk, a million rows travel. HANA: the warehouse wall cuts away to glowing in-memory columns. Code to data: the box pile
// MORPHS into one question card that rides to the warehouse, and a single envelope (the answer) rides back.
// Art: night logistics yard, deep navy, sodium-orange lamps, kraft cardboard, mint for HANA, cream labels.
// Motion: headlines FEED OUT of a label printer slot line by line; the wrong habit is TAPED SHUT with red tape and slides
// away on the belt; objects DROP onto the belt with a bounce; emphasis = a sodium LAMP SWEEP; labels = LUGGAGE TAGS that
// swing on a string; numbers = an ODOMETER that rolls.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette, morph } from './_depth.js';
const { cue, seqCues } = H_;
const NAVY = '#0E1A24', NAVY2 = '#16293A', KRAFT = '#C89B6A', KRAFT2 = '#A97D50', SOD = '#FF9F43', MINT = '#5FE3B5', PAPER = '#F2EBDD', INK = '#1B2630', RED = '#E5484D', MUTE = '#8DA2B4';
const C = {}, TAU = Math.PI * 2;
const DESK = { x: -560, y: 230 }, WH = { x: 600 }, BELT = { a: -360, b: 345, y: 262 }, FLOOR = 420;

// ───────── kit ─────────
function sky(g, cam) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#081019'); gr.addColorStop(0.6, NAVY); gr.addColorStop(1, '#0A141C'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.fillStyle = '#122233'; for (let i = -12; i < 14; i++) { const w = 160 + (i * 53 % 90), h = 260 + (i * 97 % 380); g2.fillRect(i * 230, FLOOR - h - 40, w, h + 40); }
    g2.fillStyle = 'rgba(255,159,67,0.55)'; for (let i = -12; i < 14; i++) for (let j = 0; j < 4; j++) if ((i * 7 + j * 3) % 5 === 0) g2.fillRect(i * 230 + 30 + j * 30, FLOOR - 120 - j * 50, 10, 14);
    g2.fillStyle = 'rgba(220,235,255,0.5)'; for (let i = 0; i < 60; i++) { g2.beginPath(); g2.arc((i * 397) % 5200 - 2600, -900 + (i * 211) % 900, 2 + (i % 3), 0, TAU); g2.fill(); } }, { dof: 0.35 });
}
function ground(g) { g.fillStyle = '#0B151E'; g.fillRect(-3000, FLOOR, 6000, 1400); g.strokeStyle = 'rgba(255,159,67,0.25)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-3000, FLOOR); g.lineTo(3000, FLOOR); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.05)'; for (let x = -3000; x < 3000; x += 200) g.fillRect(x, FLOOR + 60, 110, 8); }
function box(g, x, y, w = 72, h = 58, label) { lift(g, 8, 0.35); g.fillStyle = KRAFT; rr(g, x - w / 2, y - h, w, h, 5); g.fill(); flat(g);
  g.fillStyle = KRAFT2; g.fillRect(x - w / 2, y - h, w, 8); g.fillStyle = 'rgba(242,235,221,0.55)'; g.fillRect(x - 5, y - h, 10, h);
  if (label) { g.fillStyle = PAPER; rr(g, x - w / 2 + 6, y - h * 0.62, w - 12, h * 0.42, 4); g.fill(); txt(g, label, x, y - h * 0.41, Math.min(28, h * 0.22), { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); } }
function belt(g, t, speed = 0) { lift(g, 10, 0.3); g.fillStyle = '#25384A'; rr(g, BELT.a, BELT.y, BELT.b - BELT.a, 34, 17); g.fill(); flat(g);
  g.save(); rr(g, BELT.a, BELT.y, BELT.b - BELT.a, 34, 17); g.clip(); g.fillStyle = 'rgba(255,255,255,0.08)'; const off = ((t * speed) % 60 + 60) % 60; for (let x = BELT.a - 60; x < BELT.b + 60; x += 60) g.fillRect(x - off, BELT.y + 4, 24, 26); g.restore();
  g.fillStyle = '#1A2A38'; for (let x = BELT.a + 60; x < BELT.b; x += 180) g.fillRect(x, BELT.y + 34, 14, FLOOR - BELT.y - 34); }
function desk(g, t, codeGlow = 0) {
  lift(g, 14); g.fillStyle = '#3B2E2A'; g.fillRect(DESK.x - 190, DESK.y, 380, 26); g.fillRect(DESK.x - 175, DESK.y + 26, 18, FLOOR - DESK.y - 26); g.fillRect(DESK.x + 157, DESK.y + 26, 18, FLOOR - DESK.y - 26); flat(g);
  g.fillStyle = '#2A3B4C'; g.fillRect(DESK.x - 10, DESK.y - 40, 20, 40); lift(g, 14); g.fillStyle = '#1C2A36'; rr(g, DESK.x - 130, DESK.y - 190, 260, 156, 10); g.fill(); flat(g);
  g.fillStyle = '#0A1620'; rr(g, DESK.x - 118, DESK.y - 178, 236, 132, 6); g.fill();
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 3 === 0 ? SOD : 'rgba(95,227,181,' + (0.5 + 0.4 * codeGlow) + ')'; g.fillRect(DESK.x - 104 + (i % 2) * 20, DESK.y - 166 + i * 20, 60 + (i * 37 % 110), 8); }
  g.fillStyle = 'rgba(255,214,150,0.12)'; g.beginPath(); g.moveTo(DESK.x + 150, DESK.y - 240); g.lineTo(DESK.x + 60, DESK.y); g.lineTo(DESK.x + 260, DESK.y); g.closePath(); g.fill();
  g.strokeStyle = '#6B7D8E'; g.lineWidth = 8; g.beginPath(); g.moveTo(DESK.x + 150, DESK.y); g.lineTo(DESK.x + 150, DESK.y - 220); g.lineTo(DESK.x + 120, DESK.y - 250); g.stroke(); g.fillStyle = SOD; g.beginPath(); g.arc(DESK.x + 120, DESK.y - 248, 18, 0, TAU); g.fill(); }
function warehouse(g, t, cut = 0) {
  const x0 = WH.x - 250, x1 = WH.x + 250, top = -230;
  lift(g, 24); g.fillStyle = '#22384A'; g.beginPath(); g.moveTo(x0 - 30, top); g.lineTo(WH.x, top - 150); g.lineTo(x1 + 30, top); g.closePath(); g.fill();
  g.fillStyle = '#1B2D3C'; g.fillRect(x0, top, x1 - x0, FLOOR - top); flat(g);
  // interior: in-memory column store (glowing mint columns, cells pulse)
  g.save(); g.beginPath(); g.rect(x0 + 20, top + 20, x1 - x0 - 40, FLOOR - top - 20); g.clip(); g.fillStyle = '#07121A'; g.fillRect(x0, top, x1 - x0, FLOOR - top);
  for (let c = 0; c < 5; c++) for (let r = 0; r < 9; r++) { const p = 0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - r * 0.6 + c * 1.3)); g.fillStyle = `rgba(95,227,181,${0.25 + 0.6 * p * cut})`; g.fillRect(x0 + 50 + c * 84, top + 50 + r * 64, 56, 48); }
  g.fillStyle = `rgba(95,227,181,${0.12 * cut})`; g.fillRect(x0, top, x1 - x0, FLOOR - top);
  // front wall slides up (cutaway)
  const wy = -cut * (FLOOR - top + 20); g.translate(0, wy); g.fillStyle = '#1F3445'; g.fillRect(x0, top, x1 - x0, FLOOR - top);
  g.strokeStyle = 'rgba(255,255,255,0.06)'; g.lineWidth = 3; for (let y = top + 30; y < FLOOR; y += 34) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  g.fillStyle = '#2B4459'; g.fillRect(WH.x - 150, 90, 300, FLOOR - 90); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 100; y < FLOOR; y += 22) g.fillRect(WH.x - 150, y, 300, 6);
  g.fillStyle = SOD; g.beginPath(); g.arc(WH.x, top + 70, 14, 0, TAU); g.fill(); g.restore();
  for (let r = 0; r < 4; r++) { lift(g, 6, 0.3); box(g, x1 + 60, FLOOR - r * 58, 72, 58); } }
function lampPost(g, x) { g.fillStyle = '#1A2836'; g.fillRect(x - 8, -320, 16, FLOOR + 320); g.fillRect(x - 8, -320, 80, 12); g.fillStyle = SOD; g.beginPath(); g.arc(x + 70, -300, 14, 0, TAU); g.fill();
  const gr = g.createRadialGradient(x + 70, -300, 0, x + 70, -300, 220); gr.addColorStop(0, 'rgba(255,159,67,0.35)'); gr.addColorStop(1, 'rgba(255,159,67,0)'); g.fillStyle = gr; g.fillRect(x - 160, -520, 460, 440); }
// label printer: each line feeds out of a dark slot like a printed shipping label
function printer(g, lines, y0, px, k, { hl = [], slot = true } = {}) {
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`;
  const ws = lines.map(l => g.measureText(l).width), sw = Math.min(1000, Math.max(...ws) + 90), hh = px * 1.36;
  if (slot) { g.globalAlpha = clamp(k * 4); g.fillStyle = '#05090D'; rr(g, CX - sw / 2 - 20, y0 - 26, sw + 40, 24, 12); g.fill(); g.fillStyle = MINT; g.beginPath(); g.arc(CX + sw / 2 + 2, y0 - 14, 5, 0, TAU); g.fill(); g.globalAlpha = 1; }
  lines.forEach((l, i) => { const p = eo(clamp(k * lines.length * 1.15 - i)); if (p <= 0) return; const y = y0 + i * (hh + 8), w = ws[i] + 60;
    g.save(); g.beginPath(); g.rect(0, y, W, hh * p + 2); g.clip(); g.translate(0, -hh * (1 - p));
    lift(g, 10, 0.4); g.fillStyle = PAPER; rr(g, CX - w / 2, y, w, hh, 6); g.fill(); flat(g);
    g.fillStyle = 'rgba(27,38,48,0.12)'; for (let x = CX - w / 2 + 10; x < CX + w / 2 - 10; x += 16) g.fillRect(x, y + 4, 8, 2);
    let xx = CX - ws[i] / 2; l.split(' ').forEach(word => { const ww = g.measureText(word + ' ').width, on = hl.includes(word.replace(/[^\w→-]/g, '').toLowerCase());
      if (on) { g.fillStyle = SOD; rr(g, xx - 6, y + hh * 0.16, g.measureText(word).width + 12, hh * 0.68, 6); g.fill(); }
      txt(g, word, xx, y + hh / 2 + 2, px, { color: INK, wt: 900 }); xx += ww; }); g.restore(); });
  g.restore(); }
// luggage tag on a string: plain meaning big, SAP term small in mono
function tag(g, x, y, plain, term, a, col = PAPER) {
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 19) + 90;
  const sw = 0.22 * (1 - eo(a)) * Math.cos(a * 14); g.translate(x, y - 70); g.strokeStyle = 'rgba(242,235,221,0.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -60 * eo(a)); g.lineTo(0, 0); g.stroke(); g.rotate(sw);
  lift(g, 14); g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2 + 30, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, 120); g.lineTo(-w / 2, 120); g.lineTo(-w / 2, 30); g.closePath(); g.fill(); flat(g);
  g.fillStyle = NAVY; g.beginPath(); g.arc(-w / 2 + 34, 28, 9, 0, TAU); g.fill();
  txt(g, plain, -w / 2 + 60, 46, 40, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 60, 92, 26, { color: '#B4572A', fam: 'JBMono', wt: 800 }); g.restore(); }
function odometer(g, v, x, y, label, a) {
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2.5); const s = Math.round(v).toLocaleString('en-US'), px = 64, cw = 46;
  g.font = '800 26px InterTight'; const lw = g.measureText(label).width + 2 * 2 * label.length; const w = s.length * cw + lw + 80; g.fillStyle = 'rgba(5,9,13,0.85)'; rr(g, x - w / 2, y - 62, w, 124, 20); g.fill();
  txt(g, label, x - w / 2 + 28, y, 26, { color: MUTE, wt: 800, ls: 2 });
  const x0 = x + w / 2 - 28 - s.length * cw, frac = v - Math.floor(v);
  [...s].forEach((ch, i) => { const cx = x0 + i * cw + cw / 2; if (ch === ',') { txt(g, ',', cx, y + 8, px, { color: PAPER, align: 'center', fam: 'JBMono', wt: 900 }); return; }
    g.fillStyle = '#16232E'; rr(g, cx - cw / 2 + 3, y - 44, cw - 6, 88, 8); g.fill(); g.save(); g.beginPath(); g.rect(cx - cw / 2, y - 44, cw, 88); g.clip();
    const roll = i === s.length - 1 ? frac * 70 : 0; txt(g, ch, cx, y + 4 - roll, px, { color: PAPER, align: 'center', fam: 'JBMono', wt: 900 }); if (roll) txt(g, String((+ch + 1) % 10), cx, y + 74 - roll, px, { color: PAPER, align: 'center', fam: 'JBMono', wt: 900 }); g.restore(); });
  g.restore(); }
// wrong habit: red tape X across it, then it slides away on the belt
function tapeX(g, x, y, w, h, k) { if (k <= 0) return; g.save(); g.translate(x, y); [[-1, 1], [1, 1]].forEach(([sx], i) => { const p = clamp(k * 2 - i); if (p <= 0) return; g.save(); g.rotate(sx * Math.atan2(h, w)); const L = Math.hypot(w, h) + 40;
  lift(g, 6, 0.3); g.fillStyle = RED; g.fillRect(-L / 2, -16, L * eo(p), 32); flat(g); if (i === 1 && p > 0.6) txt(g, 'RETURN', 0, 1, 20, { color: '#fff', align: 'center', wt: 900, ls: 4 }); g.restore(); }); g.restore(); }
// emphasis: sodium lamp sweep
function sweep(g, x, y, a, r = 330) { if (a <= 0) return; const sx = lerp(-300, x, eo(a)); g.save(); g.fillStyle = `rgba(4,8,12,${0.55 * Math.min(1, a * 1.5)})`; g.beginPath(); g.rect(0, 0, W, H); g.arc(sx, y, r, 0, TAU, true); g.fill('evenodd');
  const gr = g.createRadialGradient(sx, y, 0, sx, y, r); gr.addColorStop(0, 'rgba(255,170,90,0.22)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(sx - r, y - r, 2 * r, 2 * r); g.restore(); }
function codePanel(g, x, y, w, title, lines, k, col) {
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const h = 86 + lines.length * 50; lift(g, 20, 0.5); g.fillStyle = 'rgba(8,16,24,0.96)'; rr(g, x, y, w, h, 20); g.fill(); flat(g);
  g.fillStyle = col; rr(g, x, y, w, 60, { upperLeft: 20, upperRight: 20 }); g.fill(); txt(g, title, x + 28, y + 31, 28, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = clamp(k * lines.length * 1.2 - i); if (p <= 0) return; const s = l.slice(0, Math.ceil(l.length * p)); let xx = x + 30; g.font = '700 30px JBMono';
    s.split(/(\s+)/).forEach(tk => { const kw = /^(SELECT|FROM|INTO|TABLE|LOOP|AT|ENDLOOP|WHERE|GROUP|BY|SUM|AS|DATA)\b/.test(tk.replace(/[(@,.]/g, '')); txt(g, tk, xx, y + 110 + i * 50, 30, { color: kw ? SOD : tk.startsWith('"') ? MUTE : PAPER, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); });
  g.restore(); return h; }
function card(g, kind, a = 1) {   // question card / answer envelope (world units, centred on the belt)
  g.save(); g.globalAlpha *= a; g.scale(1.5, 1.5); lift(g, 10, 0.4);
  if (kind === 'q') { g.fillStyle = PAPER; rr(g, -110, -86, 220, 86, 10); g.fill(); flat(g); txt(g, 'SUM per', 0, -58, 26, { color: INK, align: 'center', wt: 900 }); txt(g, 'customer?', 0, -26, 26, { color: INK, align: 'center', wt: 900 }); }
  else { g.fillStyle = '#FFF6E6'; rr(g, -96, -80, 192, 80, 6); g.fill(); flat(g); g.strokeStyle = 'rgba(27,38,48,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-96, -80); g.lineTo(0, -36); g.lineTo(96, -80); g.stroke();
    g.fillStyle = MINT; g.beginPath(); g.arc(0, -36, 14, 0, TAU); g.fill(); txt(g, 'ANSWER', 0, -12, 20, { color: INK, align: 'center', wt: 900, ls: 2 }); }
  g.restore(); }
const pileSlots = n => { const out = []; for (let i = 0; i < n; i++) { const row = Math.floor(i / 5), col = i % 5; out.push([DESK.x - 230 + col * 76 + (row % 2) * 30, FLOOR - row * 58]); } return out; };
function rectPts(cx, cy, w, h, n = 16) { const P = []; const per = 2 * (w + h); for (let i = 0; i < n; i++) { let d = i / n * per; let x, y;
  if (d < w) { x = cx - w / 2 + d; y = cy - h; } else if ((d -= w) < h) { x = cx + w / 2; y = cy - h + d; } else if ((d -= h) < w) { x = cx + w / 2 - d; y = cy; } else { d -= w; x = cx - w / 2; y = cy - d; } P.push([x, y]); } return P; }
function pilePts(n) { const rows = Math.ceil(n / 5), hh = rows * 58, P = rectPts(DESK.x - 78, FLOOR, 400, hh); return P.map(([x, y], i) => [x, y < FLOOR - 1 ? y + ((i % 2) * 18) : y]); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: DESK.x + 20, y: 170, dolly: 0.34 }], [C.s2 - 0.2, { x: DESK.x + 40, y: 165, dolly: 0.4 }, 'lin'], [C.s2 + 1.8, { x: 20, y: -100, dolly: -0.55 }, 'o'], [C.s3 - 0.3, { x: 20, y: -95, dolly: -0.5 }],
    [C.s3 + 0.9, { x: 260, y: 120, dolly: 0.1, rot: 0.015 }], [C.s4 - 0.4, { x: -420, y: 130, dolly: 0.16, rot: -0.01 }, 'io'],
    [C.s4 + 1.1, { x: WH.x, y: 60, dolly: 0.32, rot: 0 }, 'io'], [C.s5 - 0.4, { x: WH.x - 20, y: 70, dolly: 0.42 }],
    [C.s5 + 1.0, { x: -60, y: -40, dolly: -0.4 }, 'io'], [C.s6 - 0.4, { x: 80, y: -40, dolly: -0.36 }],
    [C.s6 + 0.8, { x: DESK.x, y: 110, dolly: 0.55 }, 'io'], [C.s7 - 0.3, { x: DESK.x, y: 100, dolly: 0.62 }],
    [C.s7 + 1.0, { x: 20, y: -90, dolly: -0.45 }, 'io'], [C.s8 - 0.2, { x: 20, y: -90, dolly: -0.48 }], [C.s8 + 1.6, { x: 20, y: -240, dolly: -0.62 }, 'o'], [C.end, { x: 20, y: -250, dolly: -0.66 }]];
  const cam = camAt(keys, t);
  sky(g, cam); keyLight(g, { x: 900, y: 200, r: 1500, warm: 'rgba(255,190,120,0.12)' });
  // boxes stream (old way) and the pile on the floor by the desk
  const boxT = i => C.everyW + i * 0.17, travel = 1.3, NB = 20;
  const morphK = eio(seg(t, C.s5 + 0.1, C.s5 + 0.9));
  const qK = seg(t, C.qW, C.qW + 1.8), aK = seg(t, C.ansW, C.ansW + 1.8);
  layer(g, cam, 1, g2 => {
    ground(g2); warehouse(g2, t, eio(seg(t, C.s4 + 0.6, C.s4 + 1.6)) * (1 - eio(seg(t, C.s5 - 0.3, C.s5 + 0.4))));
    belt(g2, t, t > C.s3 && t < C.s4 ? -260 : t > C.s5 && t < C.s7 ? 140 : 0); desk(g2, t, seg(t, C.s6, C.s6 + 1));
    // hook flash-forward: desk already buried, top box is the bad habit
    if (t < C.s2 + 0.6) { const fade = 1 - seg(t, C.s2, C.s2 + 0.6); g2.save(); g2.globalAlpha = fade; pileSlots(18).forEach(([x, y]) => box(g2, x, y)); g2.restore();
      const tk = seg(t, C.tapeW, C.tapeW + 0.6), sl = eio(seg(t, C.tapeW + 0.7, C.tapeW + 1.5)); g2.save(); g2.globalAlpha = fade * (1 - seg(sl, 0.7, 1)); g2.translate(-sl * 900, -sl * 120);
      box(g2, DESK.x - 80, FLOOR - 4 * 58 - 6, 250, 120, 'SELECT * + LOOP'); tapeX(g2, DESK.x - 80, FLOOR - 4 * 58 - 66, 250, 120, tk); g2.restore(); }
    // old way: boxes drop on at the warehouse, ride to the desk, pile up
    if (t > C.s3 && t < C.s5 + 0.2) { let n = 0; for (let i = 0; i < NB; i++) { const st = boxT(i), p = seg(t, st, st + travel); if (t < st) continue; if (p >= 1) { n++; continue; }
        const drop = seg(t, st, st + 0.25), x = lerp(BELT.b - 40, BELT.a + 10, seg(p, 0.15, 1)), y = BELT.y - (1 - back(drop, 2.2)) * 160; box(g2, x, y); }
      if (morphK === 0) pileSlots(n).forEach(([x, y]) => box(g2, x, y)); }
    // morph: the pile becomes one question card, which rides to the warehouse; the answer envelope rides back
    if (morphK > 0 && morphK < 1) { const A = pilePts(NB), B = rectPts(BELT.a + 40, BELT.y, 330, 129); const P = morph(A, B, morphK); g2.beginPath(); P.forEach(([x, y], i) => i ? g2.lineTo(x, y) : g2.moveTo(x, y)); g2.closePath();
      g2.fillStyle = morphK < 0.5 ? KRAFT : PAPER; lift(g2, 12); g2.fill(); flat(g2); }
    if (t > C.s5 + 0.85 && t < C.s6 + 0.4) { const x = lerp(BELT.a + 40, BELT.b - 70, eio(qK)); g2.save(); g2.translate(x, BELT.y); card(g2, 'q', 1 - seg(qK, 0.92, 1)); g2.restore();
      if (aK > 0) { g2.save(); g2.translate(lerp(BELT.b - 70, BELT.a + 40, eio(aK)), BELT.y - (1 - back(seg(aK, 0, 0.15), 2)) * 80); card(g2, 'a'); g2.restore(); } }
    if (t >= C.s7) { g2.save(); g2.translate(DESK.x - 40, DESK.y); g2.scale(0.9, 0.9); card(g2, 'a'); g2.restore(); }
    // luggage tags on the two machines (idea), HANA tag (hana)
    if (t > C.s2 && t < C.s3 + 0.4) { const fo = 1 - seg(t, C.s3, C.s3 + 0.4); g2.save(); g2.globalAlpha = fo; g2.save(); g2.translate(DESK.x + 150, DESK.y - 280); g2.scale(1.45, 1.45); tag(g2, 0, 0, 'Your program', 'APPLICATION SERVER', seg(t, C.progW - 0.1, C.progW + 0.8)); g2.restore(); g2.save(); g2.translate(WH.x, -420); g2.scale(1.45, 1.45); tag(g2, 0, 0, 'Your data', 'DATABASE', seg(t, C.dataW - 0.1, C.dataW + 0.8), MINT); g2.restore(); g2.restore(); }
  });
  layer(g, cam, 0.62, g2 => { lampPost(g2, -1500); lampPost(g2, 90); lampPost(g2, 1700); }, { dof: 0.5 });
  // screen-space overlays
  const hookK = 1;
  if (t < C.s2) { if (t < C.fastW - 0.15) printer(g, ['Stop pulling a million', 'rows into ABAP.'], 340, 62, hookK, { hl: ['million'] });
      else printer(g, ["There's a faster way:", 'CODE-TO-DATA'], 340, 62, seg(t, C.fastW - 0.15, C.fastW + 0.6), { hl: ['code-to-data'] });
      odometer(g, 1000000, CX, 700, 'ROWS TRAVELLING', 1 - seg(t, C.fastW - 0.2, C.fastW + 0.2)); }
  else if (t < C.s3) { if (t < C.deskW - 0.2) printer(g, ['Program here.', 'Data over there.'], 340, 62, seg(t, C.s2 + 0.1, C.s2 + 1.0), { hl: ['program', 'data'] });
      else printer(g, ['Your desk.', 'A warehouse.'], 340, 64, seg(t, C.deskW - 0.2, C.deskW + 0.7), { hl: ['desk', 'warehouse'] }); }
  else if (t < C.s4) { printer(g, ['The old way:', 'DATA → CODE'], 340, 62, seg(t, C.s3 + 0.05, C.s3 + 0.9), { hl: ['data', 'code'] });
      const n = clamp(seg(t, C.everyW, C.millW + 0.8)); odometer(g, Math.round(1000000 * eio(n)) + (n < 1 ? 0.5 * Math.sin(t * 20) + 0.5 : 0), CX, 700, 'ROWS TRAVELLING', seg(t, C.everyW - 0.2, C.everyW + 0.2)); }
  else if (t < C.s5) { if (t < C.fastW2 - 0.2) printer(g, ['SAP HANA: in memory,', 'stored in columns'], 340, 60, seg(t, C.s4 + 0.1, C.s4 + 1.0), { hl: ['memory', 'columns'] });
      else printer(g, ['Adds, counts, joins.', 'Fast.'], 340, 64, seg(t, C.fastW2 - 0.2, C.fastW2 + 0.6), { hl: ['fast'] });
      sweep(g, CX, 1000, seg(t, C.colW - 0.1, C.colW + 0.9) * (1 - seg(t, C.s5 - 0.4, C.s5)), 380);
      tag(g, CX, 760, 'In memory, in columns', 'COLUMN STORE', seg(t, C.colW, C.colW + 0.8), MINT); }
  else if (t < C.s6) { if (t < C.pushW - 0.2) printer(g, ['Flip it: CODE → DATA', 'Only the answer returns.'], 340, 56, seg(t, C.s5 + 0.05, C.s5 + 1.0), { hl: ['code', 'data', 'answer'] });
      else printer(g, ['Seniors call it', 'CODE PUSHDOWN'], 340, 64, seg(t, C.pushW - 0.2, C.pushW + 0.6), { hl: ['pushdown'] });
      const back1 = seg(t, C.ansW + 0.2, C.ansW + 1.6); odometer(g, back1 > 0 ? lerp(1000000, 12, eio(back1)) : 1000000, CX, 700, back1 > 0 ? 'ROWS COMING BACK' : 'ROWS TRAVELLING', seg(t, C.s5, C.s5 + 0.3)); }
  else if (t < C.s7) { g.save(); g.fillStyle = `rgba(4,8,12,${0.6 * seg(t, C.s6, C.s6 + 0.5)})`; g.fillRect(0, 0, W, H); g.restore();
      printer(g, ['In code'], 340, 60, seg(t, C.s6 + 0.05, C.s6 + 0.6));
      const ok = seg(t, C.s6 + 0.3, C.s6 + 1.4), sl = eio(seg(t, C.writeW + 0.5, C.writeW + 1.2));
      g.save(); g.translate(-sl * 1100, 0); g.globalAlpha = 1 - sl * 0.6; const h1 = codePanel(g, 70, 480, 940, 'OLD · DATA TO CODE', ['SELECT * FROM vbak', '  INTO TABLE @DATA(lt_orders).', 'LOOP AT lt_orders INTO DATA(ls).', '  " add up totals yourself', 'ENDLOOP.'], ok, '#9AA9B6');
      tapeX(g, 540, 480 + h1 / 2 + 30, 900, h1, seg(t, C.writeW - 0.2, C.writeW + 0.4)); g.restore();
      codePanel(g, 70, 560, 940, 'NEW · CODE TO DATA', ['SELECT kunnr, waerk,', '       SUM( netwr ) AS total', '  FROM vbak', '  WHERE erdat >= @lv_from', '  GROUP BY kunnr, waerk', '  INTO TABLE @DATA(lt_totals).'], seg(t, C.writeW + 0.9, C.sumW + 1.6), MINT);
      const r = seg(t, C.resW - 0.1, C.resW + 0.5); if (r > 0) { g.save(); g.globalAlpha = r; g.fillStyle = MINT; rr(g, 70, 1040 + 330, 940, 84, 18); g.fill(); txt(g, 'DB adds it up · 12 rows come back', CX, 1370 + 44, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s8) { printer(g, ['Move the calculation', 'to the data,'], 340, 60, seg(t, C.s7 + 0.05, C.s7 + 1.0), { hl: ['calculation', 'data'] });
      printer(g, ['not the data to', 'the calculation.'], 560, 50, seg(t, C.notW - 0.2, C.notW + 0.8), { slot: false });
      sweep(g, CX + 340, 1020, seg(t, C.s7 + 0.6, C.s7 + 1.6) * (1 - seg(t, C.s8 - 0.4, C.s8)), 300); }
  else { printer(g, ['Code-to-Data', 'in 3 steps'], 340, 64, seg(t, C.s8 + 0.05, C.s8 + 0.8), { hl: ['code-to-data'] });
      const T3 = [['1', 'Send the question', 'SELECT … SUM … GROUP BY'], ['2', 'Database does the work', 'HANA · IN MEMORY'], ['3', 'Only the answer returns', 'SMALL RESULT SET']];
      T3.forEach(([n, a, b], i) => { const k = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.7); tag(g, CX - 40, 800 + i * 170, n + '  ' + a, b, k, [PAPER, MINT, SOD][i]); });
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = SOD; g.font = '800 32px InterTight'; const s = 'Which report still loops over 1M rows?'; const w = g.measureText(s).width + 60; rr(g, CX - w / 2, 1300, w, 70, 35); g.fill(); txt(g, s, CX, 1336, 32, { color: INK, align: 'center', wt: 800 }); g.restore(); }
      const nx = seg(t, C.nextW - 0.1, C.nextW + 0.5); if (nx > 0) { g.save(); g.globalAlpha = nx; g.fillStyle = 'rgba(95,227,181,0.95)'; rr(g, 90, 1395, 900, 64, 32); g.fill(); txt(g, 'DAY 2 · TOMORROW 10 AM · NEW OPEN SQL', CX, 1428, 30, { color: INK, align: 'center', wt: 900, ls: 1 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.tapeW = K(s, 'program', 0.35); C.fastW = Math.max(C.tapeW + 1.6, K(s, 'faster', 0.6, C.tapeW)); return [['pop', s.t0 + 0.3], ['tick', C.tapeW + 0.1], ['tick', C.tapeW + 0.4], ['pop', C.fastW]]; }),
  idea: S(2, s => { C.progW = K(s, 'program', 0.3); C.dataW = K(s, 'data', 0.55, C.progW); C.deskW = Math.max(C.dataW + 0.8, K(s, 'desk', 0.8, C.dataW)); return [['tick', C.progW + 0.3], ['tick', C.dataW + 0.3], ['pop', C.deskW]]; }),
  old: S(3, s => { C.everyW = K(s, 'every', 0.35); C.millW = Math.max(C.everyW + 2.5, K(s, 'million', 0.8, C.everyW)); return [['pop', s.t0 + 0.4], ['land', C.everyW + 0.3], ['land', C.everyW + 1.6], ['land', C.everyW + 2.6]]; }),
  hana: S(4, s => { C.colW = K(s, 'columns', 0.5); C.fastW2 = Math.max(C.colW + 0.9, K(s, 'add', 0.75, C.colW)); return [['pop', s.t0 + 0.6], ['tick', C.colW + 0.2], ['pop', C.fastW2]]; }),
  flip: S(5, s => { C.qW = K(s, 'question', 0.25); C.ansW = Math.max(C.qW + 1.8, K(s, 'answer', 0.5, C.qW)); C.pushW = Math.max(C.ansW + 1.4, K(s, 'pushdown', 0.85, C.ansW)); return [['pop', s.t0 + 0.3], ['tick', C.qW + 0.2], ['land', C.ansW + 1.7], ['pop', C.pushW]]; }),
  code: S(6, s => { C.writeW = K(s, 'write', 0.3); C.sumW = K(s, 'sum', 0.45, C.writeW); C.resW = Math.max(C.sumW + 1.8, K(s, 'result', 0.85, C.sumW)); return [['tick', C.writeW], ['tick', C.writeW + 0.3], ['pop', C.resW]]; }),
  tip: S(7, s => { C.notW = K(s, 'not', 0.55); return [['pop', s.t0 + 0.3], ['pop', C.notW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['send', 'database', 'answer'], 0.05, 0.4); C.ask = K(s, 'which', 0.5, C.rc[2]); C.nextW = K(s, 'tomorrow', 0.8, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.nextW]]; }),
};
