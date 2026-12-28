// SAP Debugging Tricks #11: ST12, one trace for ABAP and SQL together (cinematic engine, 29 Dec 2026)
// CREATIVE DIRECTION: "The night highway". A slow delivery truck: is it the driving (ABAP) or the waiting at every toll
// gate (database)? ST12 is the dashcam that records engine and road in ONE run. Places on one road: HIGHWAY (truck +
// stopwatch, hook) -> CABIN (2 AM call with the on-call teammate) -> ST12 SCREEN on a roadside gantry -> RESULTS board
// (ABAP vs DB split, SQL summary) -> TRAP (first run cold buffers).
// Motion: headline = REFLECTIVE ROAD SIGNS flip up from flat and catch a headlight glint; wrong = the two separate
// printouts (SAT, ST05) are BLOWN AWAY by the truck's wind and tumble off; entrance = TOLL GATES rise out of the road;
// emphasis = a HEADLIGHT BEAM sweeps onto the key part; labels = yellow NUMBER PLATES; numbers = a SPEEDOMETER needle.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, ei, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const SKY = '#06201F', SKY2 = '#0B3532', ROAD = '#1C2324', LINE = '#E8E3C8', SIGN = '#0F6B4E', MINT = '#2EE6A6', AMB = '#FFB547', WHITE = '#F4F6F2', INK = '#0C1414', RED = '#FF5A4F', PLATE = '#F7D046';
const C = {}, TAU = Math.PI * 2;
const FL = 460, HWY = 0, CABIN = -1350, GANTRY = 1600, BOARDX = 3150;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'hwy';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g, t) {
  g.fillStyle = SKY2; g.fillRect(-3400, -2600, 10600, FL + 2600);
  for (let x = -3400; x < 7200; x += 700) { g.fillStyle = '#0A2A28'; g.beginPath(); g.moveTo(x, FL); g.lineTo(x + 350, FL - 520 - (x % 3) * 40); g.lineTo(x + 700, FL); g.fill(); }   // dark hills
  g.fillStyle = ROAD; g.fillRect(-3400, FL, 10600, 1500); g.fillStyle = '#2A3334'; g.fillRect(-3400, FL, 10600, 18);
  for (let x = -3400; x < 7200; x += 260) { g.fillStyle = LINE; g.fillRect(x - ((t * 300) % 260), FL + 160, 140, 14); }   // moving lane dashes
  for (let x = -3400; x < 7200; x += 900) { g.fillStyle = '#3A4446'; g.fillRect(x, FL - 520, 14, 520); g.fillStyle = 'rgba(255,181,71,0.25)'; g.beginPath(); g.arc(x + 7, FL - 520, 60, 0, TAU); g.fill(); g.fillStyle = AMB; g.beginPath(); g.arc(x + 7, FL - 520, 12, 0, TAU); g.fill(); }   // street lamps
}
function plate(g, x, y, plain, term, a) {   // yellow number-plate label
  if (a <= 0) return; g.save(); const k = back(clamp(a * 1.4), 1.5); g.translate(x, y); g.scale(1, k); g.globalAlpha = clamp(a * 3);
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 90;
  lift(g, 8, 0.45); g.fillStyle = PLATE; rr(g, -w / 2, -54, w, 108, 12); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 5; rr(g, -w / 2 + 8, -46, w - 16, 92, 8); g.stroke();
  [[-w / 2 + 24, -32], [w / 2 - 24, -32], [-w / 2 + 24, 32], [w / 2 - 24, 32]].forEach(([bx, by]) => { g.fillStyle = '#9A8420'; g.beginPath(); g.arc(bx, by, 5, 0, TAU); g.fill(); });
  txt(g, plain, 0, -12, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 28, 22, { color: '#3B3000', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function signs(g, lines, y0, size, t, t0, hot = []) {   // reflective road signs flip up from flat, one per line, with a glint
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.45;
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.3, t0 + i * 0.3 + 0.5)); if (k <= 0) return; const w = Math.min(1010, g.measureText(l).width + 90), y = y0 + i * (lh + 12);
    g.save(); g.translate(CX, y + lh); g.scale(1, Math.max(0.02, k)); g.translate(-CX, -(y + lh)); lift(g, 10, 0.45); g.fillStyle = SIGN; rr(g, CX - w / 2, y, w, lh, 14); g.fill(); flat(g);
    g.strokeStyle = WHITE; g.lineWidth = 4; rr(g, CX - w / 2 + 8, y + 8, w - 16, lh - 16, 10); g.stroke();
    let x = CX - g.measureText(l).width / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y + lh / 2 + 4, size, { color: on ? PLATE : WHITE, wt: 900 }); x += g.measureText(wd + ' ').width; });
    const gl = seg(t, t0 + i * 0.3 + 0.4, t0 + i * 0.3 + 1.0); if (gl > 0 && gl < 1) { g.save(); g.beginPath(); g.rect(CX - w / 2, y, w, lh); g.clip(); const gx = CX - w / 2 + (w + 300) * gl - 150; const gr = g.createLinearGradient(gx - 80, 0, gx + 80, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(gx - 80, y, 160, lh); g.restore(); }
    g.restore(); });
  g.restore();
}
function truck(g, x, y, t, lights = 1) {
  g.save(); g.translate(x, y + Math.sin(t * 9) * 2); lift(g, 14, 0.5); g.fillStyle = '#D8DDD6'; rr(g, -380, -300, 520, 280, 14); g.fill(); g.fillStyle = MINT; rr(g, 150, -220, 230, 200, 22); g.fill(); flat(g);
  g.fillStyle = '#0B2422'; rr(g, 200, -200, 140, 80, 10); g.fill(); txt(g, 'Z_SALES_REPORT', -120, -160, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  [-260, -60, 270].forEach(wx => { g.fillStyle = '#111'; g.beginPath(); g.arc(wx, -10, 54, 0, TAU); g.fill(); g.fillStyle = '#777'; g.save(); g.translate(wx, -10); g.rotate(t * 8); g.fillRect(-26, -5, 52, 10); g.restore(); });
  if (lights) { g.fillStyle = 'rgba(255,240,190,0.18)'; g.beginPath(); g.moveTo(380, -90); g.lineTo(1200, -260); g.lineTo(1200, 120); g.closePath(); g.fill(); }
  g.restore();
}
function tollGate(g, x, y, a, lbl) {   // toll gates rise out of the road = database calls
  if (a <= 0) return; const k = back(clamp(a), 1.4); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = '#C9CFC8'; g.fillRect(-60, -260, 120, 260); g.fillStyle = RED; g.fillRect(-60, -260, 120, 30);
  g.save(); g.translate(60, -150); g.fillStyle = WHITE; g.fillRect(0, -10, 300, 20); for (let i = 0; i < 6; i++) { g.fillStyle = RED; g.fillRect(i * 50, -10, 25, 20); } g.restore();
  txt(g, lbl, 0, -300, 26, { color: AMB, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
function stopwatch(g, x, y, mins, k) { g.save(); lift(g, 12, 0.45); g.fillStyle = WHITE; g.beginPath(); g.arc(x, y, 130, 0, TAU); g.fill(); flat(g); g.fillStyle = INK; g.fillRect(x - 20, y - 170, 40, 40);
  g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.arc(x, y, 110, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(k)); g.stroke(); txt(g, mins, x, y + 4, 54, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function st12(g, x, y, t) {   // ST12 screen on a roadside gantry
  g.save(); g.fillStyle = '#3A4446'; g.fillRect(x - 520, y - 520, 22, 1000); g.fillRect(x + 498, y - 520, 22, 1000);
  lift(g, 16, 0.5); g.fillStyle = '#EEF2F0'; rr(g, x - 480, y - 470, 960, 760, 12); g.fill(); flat(g);
  g.fillStyle = '#1F4E5A'; rr(g, x - 480, y - 470, 960, 72, 12); g.fill(); txt(g, 'ST12  Single Transaction Analysis', x - 450, y - 434, 30, { color: WHITE, wt: 800 });
  txt(g, 'Trace for', x - 450, y - 350, 26, { color: '#4A5A5A', wt: 800 });
  const modes = ['User/Tasks', 'Work Process', 'Current Mode', 'For a Schedule'], pick = t > C.schW ? 3 : t > C.modeW ? 2 : -1;
  modes.forEach((m, i) => { const yy = y - 290 + i * 66; g.fillStyle = i === pick ? MINT : '#FFFFFF'; rr(g, x - 450, yy - 26, 420, 52, 8); g.fill(); g.strokeStyle = '#B7C4C0'; g.lineWidth = 2; g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(x - 420, yy, 11, 0, TAU); g.stroke(); if (i === pick) { g.beginPath(); g.arc(x - 420, yy, 6, 0, TAU); g.fill(); } txt(g, m, x - 396, yy, 28, { color: INK, wt: 800 }); });
  const ck = at(C.bothW, 0.4)(t);
  [['ABAP trace', 0], ['SQL trace (performance)', 0.35]].forEach(([s, d], i) => { const yy = y - 290 + i * 80, a = clamp((ck - d) * 3);
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x + 10, yy - 18, 36, 36); if (a > 0) { g.strokeStyle = '#0E8F62'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 16, yy); g.lineTo(x + 26, yy + 12); g.lineTo(x + 26 + 18 * a, yy - 14); g.stroke(); }
    txt(g, s, x + 62, yy, 28, { color: INK, wt: 800 }); });
  txt(g, 'Transaction:', x + 10, y - 100, 26, { color: '#4A5A5A', wt: 800 }); g.fillStyle = '#FFFFFF'; rr(g, x + 10, y - 70, 420, 56, 6); g.fill(); g.strokeStyle = '#B7C4C0'; g.stroke();
  const tc = 'ZSALES'; txt(g, tc.slice(0, Math.ceil(tc.length * at(C.modeW + 0.4, 0.6)(t))), x + 26, y - 42, 30, { color: INK, wt: 800, fam: 'JBMono' });
  const go = at(C.runW, 0.3)(t); g.fillStyle = go > 0 ? '#0E8F62' : '#1F4E5A'; rr(g, x - 450, y + 110, 880, 90, 12); g.fill(); txt(g, go > 0 ? 'Running with both traces on \u2026' : 'Execute / Start trace', x, y + 155, 32, { color: WHITE, align: 'center', wt: 900 });
  g.restore();
}
function speedo(g, x, y, pct, k, label, col) {   // speedometer needle swings to the percentage
  g.save(); lift(g, 10, 0.4); g.fillStyle = '#0B2422'; g.beginPath(); g.arc(x, y, 170, Math.PI, 0); g.closePath(); g.fill(); flat(g);
  for (let i = 0; i <= 10; i++) { const a = Math.PI + Math.PI * i / 10; g.strokeStyle = i > 7 ? RED : WHITE; g.lineWidth = 4; g.beginPath(); g.moveTo(x + Math.cos(a) * 150, y + Math.sin(a) * 150); g.lineTo(x + Math.cos(a) * 128, y + Math.sin(a) * 128); g.stroke(); }
  const v = pct * eo(clamp(k)), a = Math.PI + Math.PI * v / 100; g.strokeStyle = col; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 130, y + Math.sin(a) * 130); g.stroke();
  txt(g, Math.round(v) + '%', x, y - 40, 48, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, label, x, y + 40, 28, { color: WHITE, align: 'center', wt: 900 }); g.restore();
}
function results(g, x, y, t) {
  g.save(); lift(g, 16, 0.5); g.fillStyle = '#0E2E2B'; rr(g, x - 500, y - 520, 1000, 1000, 18); g.fill(); flat(g); g.strokeStyle = MINT; g.lineWidth = 3; g.stroke();
  txt(g, 'ONE RUN  ·  BOTH TRACES', x, y - 470, 28, { color: MINT, align: 'center', wt: 900, ls: 3 });
  speedo(g, x - 240, y - 210, 12, at(C.abW, 1.0)(t), 'ABAP (driving)', MINT); speedo(g, x + 240, y - 210, 88, at(C.dbW, 1.0)(t), 'Database (tolls)', RED);
  const a = at(C.sumW, 0.6)(t); g.save(); g.globalAlpha = clamp(a * 2); txt(g, 'SQL SUMMARY', x - 450, y - 40, 26, { color: AMB, wt: 900, ls: 2 });
  [['SELECT VBAP', '48,210 x', '71%'], ['SELECT KNA1', '48,210 x', '14%'], ['SELECT VBAK', '1 x', '3%']].forEach(([s, n, p], i) => { const yy = y + 30 + i * 80, hot = i === 0 && t > C.fixW;
    g.fillStyle = hot ? 'rgba(255,90,79,0.25)' : 'rgba(255,255,255,0.05)'; rr(g, x - 460, yy - 32, 920, 64, 8); g.fill(); txt(g, s, x - 430, yy, 30, { color: WHITE, wt: 800, fam: 'JBMono' }); txt(g, n, x + 170, yy, 30, { color: '#B9C9C4', align: 'right', wt: 800, fam: 'JBMono' }); txt(g, p, x + 430, yy, 32, { color: i === 0 ? RED : WHITE, align: 'right', wt: 900, fam: 'JBMono' }); });
  if (t > C.fixW) { const b = seg(t, C.fixW, C.fixW + 0.8); g.save(); g.globalAlpha = 0.3 * b; g.fillStyle = 'rgba(255,240,190,1)'; g.beginPath(); g.moveTo(x - 500, y + 300); g.lineTo(x - 460, y - 2); g.lineTo(x + 460, y - 2); g.lineTo(x + 500, y + 300); g.closePath(); g.fill(); g.restore();
    txt(g, 'fix the SELECT in the loop, not the loop', x, y + 330, 30, { color: PLATE, align: 'center', wt: 900 }); }
  g.restore();
  g.restore();
  // TRAP: run twice
  const tr = at(C.trW, 0.6)(t); if (tr > 0) { g.save(); g.globalAlpha = clamp(tr * 2); const yy = y + 620; g.fillStyle = 'rgba(12,20,20,0.95)'; rr(g, x - 500, yy - 110, 1000, 220, 16); g.fill(); g.strokeStyle = AMB; g.lineWidth = 4; g.stroke();
    txt(g, 'Run 1: cold buffers  \u2192  20 min', x, yy - 40, 34, { color: RED, align: 'center', wt: 900 }); g.globalAlpha = clamp(tr * 2) * at(C.tr2W, 0.4)(t); txt(g, 'Run 2: the real number  \u2192  measure this one', x, yy + 30, 32, { color: MINT, align: 'center', wt: 900 }); g.restore(); }
}
function sheets(g, k, y) {   // two separate printouts blown away by the wind of the passing truck
  if (k <= 0 || k >= 1) return; [['SAT', 'ABAP only', -1], ['ST05', 'SQL only', 1]].forEach(([n, s, sd], i) => { const b = ei(seg(k, 0.35 + i * 0.08, 1));
    g.save(); g.translate(CX + sd * 230 + b * 1400, y - b * 300 + Math.sin(b * 9) * 40); g.rotate(sd * 0.05 + b * 4); g.globalAlpha = 1 - b * 0.6; lift(g, 10, 0.4); g.fillStyle = WHITE; rr(g, -200, -150, 400, 300, 10); g.fill(); flat(g);
    txt(g, n, 0, -80, 56, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, s, 0, -10, 30, { color: '#556', align: 'center', wt: 800 }); txt(g, i ? 'run 2: 14:05' : 'run 1: 13:52', 0, 60, 28, { color: RED, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); });
  const w = seg(k, 0.3, 0.9); if (w > 0 && w < 1) { g.save(); g.strokeStyle = 'rgba(244,246,242,0.35)'; g.lineWidth = 4; for (let i = 0; i < 6; i++) { const yy = y - 220 + i * 80, x0 = -200 + w * 1400 - i * 60; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x0 + 300, yy - 10); g.stroke(); } g.restore(); }
}
function bubble(g, x, y, s, a, w = 900) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = WHITE; rr(g, -w / 2, -58, w, 116, 18); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 52); g.lineTo(-w / 2 + 70, 126); g.lineTo(-w / 2 + 200, 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s8, 0.6)(t); if (k <= 0) return; g.save(); g.fillStyle = 'rgba(6,32,31,' + (0.88 * clamp(k * 2)) + ')'; g.fillRect(0, 0, W, H); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4);
  g.translate(CX, 820); g.scale(s, s); g.translate(-CX, -820);
  lift(g, 20, 0.5); g.fillStyle = MINT; rr(g, 50, 470, 980, 700, 24); g.fill(); flat(g); g.fillStyle = '#0B2422'; rr(g, 66, 486, 948, 668, 18); g.fill();
  txt(g, 'SENIOR BONUS  ·  THE NIGHT JOB', CX, 545, 32, { color: MINT, align: 'center', wt: 900, ls: 3 });
  const a1 = at(C.schB, 0.5)(t), a2 = at(C.apiW, 0.5)(t);
  g.save(); g.globalAlpha = clamp(a1 * 2); g.fillStyle = MINT; rr(g, 140, 620, 800, 90, 12); g.fill(); txt(g, '\u25C9  For a Schedule', CX, 665, 44, { color: INK, align: 'center', wt: 900 });
  txt(g, 'ST12 waits for the job and traces it', CX, 770, 34, { color: WHITE, align: 'center', wt: 900 }); txt(g, 'pick the job by name, user or program', CX, 825, 28, { color: '#B9C9C4', align: 'center', wt: 800 }); g.restore();
  g.save(); g.globalAlpha = clamp(a2 * 2); plate(g, CX, 990, 'No ST12? Ask Basis', 'add-on ST-A/PI', 1); g.restore();
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: HWY + 120, y: 40, dolly: -0.16, rot: 0.01 }], [C.s2, { x: HWY - 40, y: 40, dolly: -0.1 }, 'o'], [C.s3 - 0.2, { x: HWY - 80, y: 40, dolly: -0.08 }, 'lin'],
    [C.s3 + 1.0, { x: CABIN, y: 60, dolly: -0.26, rot: -0.012 }, 'io'], [C.s4 - 0.2, { x: CABIN + 40, y: 60, dolly: -0.2 }, 'lin'],
    [C.s4 + 0.9, { x: HWY, y: 0, dolly: -0.2, rot: 0 }, 'io'], [C.s5 - 0.2, { x: HWY + 60, y: 0, dolly: -0.16 }, 'lin'],
    [C.s5 + 1.0, { x: GANTRY, y: -260, dolly: -0.08, rot: 0.008 }, 'io'], [C.s6 - 0.2, { x: GANTRY, y: -250, dolly: -0.03 }, 'lin'],
    [C.s6 + 1.0, { x: BOARDX, y: -380, dolly: -0.2, rot: -0.006 }, 'o'], [C.s7 - 0.2, { x: BOARDX, y: -360, dolly: -0.14 }, 'lin'],
    [C.s7 + 0.9, { x: BOARDX, y: 60, dolly: -0.2, rot: 0 }, 'io'], [C.s8 - 0.2, { x: BOARDX, y: 60, dolly: -0.16 }, 'lin'],
    [C.s9 + 0.2, { x: BOARDX - 300, y: -100, dolly: -0.36 }, 'io'], [C.end, { x: 900, y: -200, dolly: -1.0, rot: 0.006 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = SKY; g.fillRect(0, 0, W, H); keyLight(g, { x: 200, y: 220, r: 1500, warm: 'rgba(255,214,150,0.08)' });
  layer(g, cam, 2.1, g2 => { g2.fillStyle = SKY; g2.fillRect(-6000, -3800, 15000, 4800); for (let i = 0; i < 70; i++) { g2.fillStyle = 'rgba(244,246,242,' + (0.15 + (i % 4) * 0.08) + ')'; g2.beginPath(); g2.arc(-6000 + (i * 547) % 15000, -2600 + (i * 331) % 1400, 3, 0, TAU); g2.fill(); }
    g2.fillStyle = 'rgba(244,246,242,0.7)'; g2.beginPath(); g2.arc(2400, -2300, 110, 0, TAU); g2.fill(); }, { dof: 0.4 });   // stars + moon
  layer(g, cam, 1, g2 => { world(g2, t);
    truck(g2, HWY - 260, FL + 120, t); stopwatch(g2, HWY + 360, -250, '20:00', seg(t, 0, 3));
    [0, 1, 2].forEach(i => tollGate(g2, HWY + 650 + i * 360, FL + 40, at(C.tollW + i * 0.3, 0.6)(t), 'SELECT'));
    // CABIN: the 2 AM call
    g2.fillStyle = '#123E3A'; rr(g2, CABIN - 620, -420, 1240, 880, 30); g2.fill(); g2.fillStyle = '#0B2422'; rr(g2, CABIN - 560, -360, 1120, 520, 20); g2.fill();
    txt(g2, '02:07', CABIN + 430, -300, 40, { color: AMB, align: 'right', wt: 900, fam: 'JBMono' }); txt(g2, 'ON-CALL  \u00B7  Z_SALES_REPORT', CABIN, -200, 40, { color: MINT, align: 'center', wt: 900, fam: 'JBMono' }); txt(g2, 'still running: 20 min', CABIN, -120, 36, { color: RED, align: 'center', wt: 800, fam: 'JBMono' });
    if (t < C.s5) { actor(g2, CABIN - 260, FL - 120, 1.2, t, 'dev', SEED(), { pose: t < C.s4 ? 'type' : 'point', mood: t < C.s4 ? 'neutral' : 'smug', look: 1, talk: t > C.s3 + 2.2 && t < C.s4 });
      actor(g2, CABIN + 260, FL - 120, 1.2, t, 'staff', SEED() + 'oncall', { pose: t < C.s3 + 2.2 ? 'panic' : 'shrug', mood: t < C.s3 + 2.2 ? 'sweat' : 'think', look: -1, talk: t > C.s3 && t < C.s3 + 2.2, alpha: seg(t, C.s3, C.s3 + 0.5) }); }
    st12(g2, GANTRY, -200, t); results(g2, BOARDX, -330, t);
  });
  layer(g, cam, 0.6, g2 => { for (let x = -3400; x < 7200; x += 600) { g2.fillStyle = 'rgba(232,227,200,0.5)'; g2.fillRect(x, 1260, 40, 200); g2.fillStyle = 'rgba(255,90,79,0.6)'; g2.fillRect(x, 1260, 40, 26); } }, { dof: 0.8 });   // roadside reflector posts, blurred
  // ───── screen layer ─────
  if (t < C.s2) signs(g, ['Report: 20 minutes.', 'Code or database?'], 310, 64, t, -0.6, ['code', 'database']);
  else if (t < C.s3) signs(g, ['The end: the trick', 'for night jobs'], 310, 64, t, C.s2, ['night']);
  else if (t < C.s4) { signs(g, ['Where do I start?'], 310, 70, t, C.s3, ['start']); bubble(g, CX, 1230, 'It\u2019s 2 AM. Where do I even start?', seg(t, C.s3 + 0.1, C.s3 + 0.5)); }
  else if (t < C.s5) { signs(g, ['Two tools,', 'two runs'], 310, 70, t, C.s4, ['two']); sheets(g, seg(t, C.s4 + 0.5, C.s5 - 0.1), 1200); }
  else if (t < C.s6) { signs(g, ['One run,', 'both traces'], 300, 70, t, C.s5, ['both']); plate(g, CX, 1350, 'Records code + database', 'ST12 · single transaction analysis', at(C.termW - 0.1)(t)); }
  else if (t < C.s7) { signs(g, ['Read the split'], 300, 70, t, C.s6, ['split']); }
  else if (t < C.s8) { signs(g, ['Trap: run it twice'], 300, 70, t, C.s7, ['twice']); }
  else if (t < C.s9) bonusCard(g, t);
  else { signs(g, ['One run,', 'ABAP + SQL together'], 300, 66, t, C.s9, ['together']);
    plate(g, CX, 1030, 'Which T-code traces both?', 'comment it', at(C.cmW - 0.1)(t));
    followChip(g, 1230, 'Trick 11 · follow for trick 12', at(C.flW - 0.1)(t), { bg: MINT, fg: INK, icon: INK }); }
  seriesTag(g, 'SAP DEBUGGING TRICKS · #11', { bg: 'rgba(6,32,31,0.85)', fg: WHITE, dot: MINT });
  bonusPill(g, t, C.s2, C.s8, 'SENIOR BONUS', { bg: MINT, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => { C.tollW = Math.max(s.t0 + 1.5, K(s, 'toll', 0.75)); return [['pop', s.t0 + 0.2], ['tick', K(s, 'truck', 0.5)], ['land', C.tollW]]; }),
  break: S(4, s => [['tick', s.t0 + 0.4], ['error', K(s, 'never', 0.8)]]),
  term: S(5, s => { C.termW = Math.max(s.t0 + 0.8, K(s, 'single', 0.3)); C.modeW = Math.max(C.termW + 0.8, K(s, 'current', 0.55, C.termW)); C.bothW = Math.max(C.modeW + 1.0, K(s, 'both', 0.8, C.modeW)); C.runW = C.bothW + 0.6; return [['land', C.termW], ['tick', C.modeW], ['tick', C.bothW], ['snap', C.runW]]; }),
  read: S(6, s => { C.abW = Math.max(s.t0 + 0.6, K(s, 'code', 0.25)); C.dbW = Math.max(C.abW + 0.8, K(s, 'slowest', 0.5, C.abW)); C.sumW = C.dbW + 0.3; C.fixW = Math.max(C.sumW + 0.8, K(s, 'fix', 0.85, C.dbW)); return [['tick', C.abW], ['tick', C.dbW], ['snap', C.fixW]]; }),
  trap: S(7, s => { C.trW = s.t0 + 0.6; C.tr2W = Math.max(C.trW + 1.0, K(s, 'second', 0.7)); return [['error', C.trW], ['tick', C.tr2W]]; }),
  bonus: S(8, s => { C.schB = Math.max(s.t0 + 0.8, K(s, 'schedule', 0.3)); C.apiW = Math.max(C.schB + 1.0, K(s, 'add', 0.75, C.schB)); C.schW = C.schB; return [['land', s.t0 + 0.1], ['tick', C.schB], ['tick', C.apiW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'which', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'trick', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
