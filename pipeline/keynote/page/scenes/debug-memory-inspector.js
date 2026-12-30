// SAP Debugging Tricks #12: which internal table eats the memory? Memory snapshots + S_MEMORY_INSPECTOR (31 Dec 2026)
// CREATIVE DIRECTION: "The electricity bill at home". The out-of-memory dump is the main fuse tripping at 2 AM; internal
// tables are appliances; a memory snapshot is a meter reading; two readings compared on the bill show the appliance that
// keeps eating units (LT_LOG, the geyser left on). Bound memory = what the meter would drop by if you unplugged it.
// One dark flat, visited with HARD CUTS on the beats (style motion "cut"): FUSE -> LAPTOP -> PHONE (teammate) ->
// APPLIANCES -> METER -> BILL table -> GEYSER -> window.
// Motion: headline = DIGITAL METER segments light left to right (dim, then full); wrong = the breakpoint note is
// SHORT-CIRCUITED, chars and crumbles; entrance = appliances SWITCH ON (outline draws, LED blinks); emphasis = a TORCH
// BEAM swings onto the key row; labels = ENERGY-RATING stickers; numbers = the METER disc spins, counter rolls.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const DARK = '#071127', NAVY = '#13264D', BLUE = '#7CB8FF', SNOW = '#EEF3FF', RED = '#FF5A4F', GOLD = '#FFD166', GRN = '#5EE6A0', INK = '#08101F', WALLC = '#0E1B38';
const C = {}, TAU = Math.PI * 2;
const FL = 320, METER = -1700, FUSE = -950, LAPTOP = -250, FRIDGE = 450, AC = 800, GEYSER = 1150, PHONE = 1850, BILL = 2650;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'flat';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const fmt = mb => (mb >= 1000 ? (mb / 1000).toFixed(1) + ' GB' : Math.round(mb) + ' MB');

function flat2(g, t, lit) {
  g.fillStyle = WALLC; g.fillRect(-3000, -1600, 7200, FL + 1600); g.fillStyle = '#0A1430'; g.fillRect(-3000, FL, 7200, 1400);
  for (let x = -3000; x < 4200; x += 180) { g.fillStyle = 'rgba(124,184,255,0.03)'; g.fillRect(x, FL, 90, 1400); }   // floor tiles
  // window with city at the far right
  g.fillStyle = '#0B2045'; rr(g, BILL + 500, -900, 600, 700, 10); g.fill(); g.strokeStyle = '#2B4A80'; g.lineWidth = 8; g.strokeRect(BILL + 500, -900, 600, 700);
  for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(255,209,102,${0.2 + (i % 3) * 0.15})`; g.fillRect(BILL + 540 + (i % 4) * 140, -820 + Math.floor(i / 4) * 200, 40, 60); }
  // table under the bill
  g.fillStyle = '#1B2C55'; g.fillRect(BILL - 450, FL - 120, 900, 30); g.fillRect(BILL - 420, FL - 90, 24, 90); g.fillRect(BILL + 396, FL - 90, 24, 90);
}
function fuseBox(g, x, y, trip, t) {
  g.save(); lift(g, 10, 0.5); g.fillStyle = '#26345A'; rr(g, x - 200, y - 520, 400, 520, 12); g.fill(); flat(g);
  txt(g, 'MAIN', x, y - 470, 30, { color: SNOW, align: 'center', wt: 900, ls: 4 });
  for (let i = 0; i < 4; i++) { const bx = x - 150 + i * 100, main = i === 1, down = main && trip > 0.5; g.fillStyle = '#0B1430'; rr(g, bx - 30, y - 400, 60, 180, 8); g.fill();
    g.fillStyle = main ? (down ? RED : GRN) : GRN; rr(g, bx - 22, down ? y - 300 : y - 390, 44, 80, 6); g.fill(); }
  txt(g, down0(trip) ? 'OFF' : 'ON', x - 50, y - 180, 34, { color: trip > 0.5 ? RED : GRN, align: 'center', wt: 900, fam: 'JBMono' });
  if (trip > 0 && trip < 1) { g.strokeStyle = `rgba(255,209,102,${1 - trip})`; g.lineWidth = 5; for (let j = 0; j < 8; j++) { const a = j * TAU / 8; g.beginPath(); g.moveTo(x - 50 + Math.cos(a) * 40, y - 300 + Math.sin(a) * 40); g.lineTo(x - 50 + Math.cos(a) * (80 + trip * 120), y - 300 + Math.sin(a) * (80 + trip * 120)); g.stroke(); } }
  g.restore();
}
const down0 = k => k > 0.5;
function laptop(g, x, y, t, err) {
  g.save(); g.fillStyle = '#2A3A63'; g.beginPath(); g.moveTo(x - 300, y); g.lineTo(x + 300, y); g.lineTo(x + 260, y - 30); g.lineTo(x - 260, y - 30); g.fill();
  lift(g, 10, 0.5); g.fillStyle = '#1A2546'; rr(g, x - 250, y - 380, 500, 350, 12); g.fill(); flat(g); g.fillStyle = '#050A16'; rr(g, x - 230, y - 362, 460, 312, 6); g.fill();
  if (err) { g.fillStyle = 'rgba(255,90,79,0.12)'; g.fillRect(x - 230, y - 362, 460, 312); txt(g, 'Runtime Error', x, y - 310, 30, { color: RED, align: 'center', wt: 900 });
    txt(g, 'TSV_TNEW_PAGE', x, y - 240, 34, { color: SNOW, align: 'center', wt: 800, fam: 'JBMono' }); txt(g, '_ALLOC_FAILED', x, y - 196, 34, { color: SNOW, align: 'center', wt: 800, fam: 'JBMono' });
    txt(g, 'no more memory for', x, y - 130, 24, { color: BLUE, align: 'center', wt: 700 }); txt(g, 'an internal table', x, y - 98, 24, { color: BLUE, align: 'center', wt: 700 }); }
  g.restore();
}
function appliance(g, x, y, w, h, name, mb, on, hot, t) {   // switches on: outline draws, LED blinks
  if (on <= 0) return; g.save(); const k = clamp(on * 1.5); g.strokeStyle = hot ? RED : BLUE; g.lineWidth = 6; g.lineJoin = 'round';
  const per = 2 * (w + h), L = per * k; g.setLineDash([L, per]); rr(g, x - w / 2, y - h, w, h, 14); g.stroke(); g.setLineDash([]);
  g.globalAlpha = seg(on, 0.6, 1); g.fillStyle = hot ? 'rgba(255,90,79,0.10)' : 'rgba(124,184,255,0.07)'; rr(g, x - w / 2, y - h, w, h, 14); g.fill();
  g.fillStyle = (Math.floor(t * 3) % 2 && on > 0.9) ? GRN : '#1E3A2E'; g.beginPath(); g.arc(x + w / 2 - 28, y - h + 28, 10, 0, TAU); g.fill();
  txt(g, name, x, y - h + 70, 30, { color: SNOW, align: 'center', wt: 800, fam: 'JBMono' });
  g.fillStyle = '#050A16'; rr(g, x - 110, y - 110, 220, 70, 8); g.fill(); txt(g, fmt(mb), x, y - 75, 34, { color: hot ? RED : BLUE, align: 'center', wt: 800, fam: 'JBMono' });
  g.restore();
}
function meter(g, x, y, t, flash) {
  g.save(); lift(g, 10, 0.5); g.fillStyle = '#D6DCE6'; rr(g, x - 190, y - 460, 380, 460, 16); g.fill(); flat(g);
  g.fillStyle = '#0B1430'; rr(g, x - 150, y - 420, 300, 110, 8); g.fill(); const mb = lerp(120, 1900, seg(t, C.s5 ?? 99, (C.snap2W ?? 99)));
  txt(g, fmt(mb), x, y - 365, 50, { color: GOLD, align: 'center', wt: 800, fam: 'JBMono' });
  g.save(); g.translate(x, y - 180); g.scale(1, 0.3); g.fillStyle = '#9AA3B2'; g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.fill(); g.fillStyle = RED; g.rotate(t * 6); g.fillRect(-120, -10, 40, 20); g.restore();
  txt(g, 'kWh', x, y - 60, 30, { color: INK, align: 'center', wt: 900 }); g.restore();
  if (flash > 0) { g.save(); g.fillStyle = `rgba(255,255,255,${0.7 * (1 - flash)})`; g.beginPath(); g.arc(x, y - 300, 600 * flash + 100, 0, TAU); g.fill(); g.restore(); }
}
// ───── screen-space pieces ─────
function led(g, lines, y0, size, t, t0, hot = []) {   // headline: digital meter segments light left to right, dim first then full
  const lh = size * 1.25;
  lines.forEach((l, i) => { const s = t - (t0 + i * 0.3); if (s < 0) return; const y = y0 + i * lh;
    g.save(); g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width + 60; g.fillStyle = 'rgba(5,10,22,0.86)'; rr(g, CX - w / 2, y - lh / 2, w, lh - 6, 12); g.fill();
    g.strokeStyle = 'rgba(124,184,255,0.35)'; g.lineWidth = 2; rr(g, CX - w / 2, y - lh / 2, w, lh - 6, 12); g.stroke();
    const n = l.length, lit = s / 0.5 * n; let x = CX - (w - 60) / 2, ci = 0;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase());
      for (const ch of wd + ' ') { const a = ci < lit - 3 ? 1 : ci < lit ? 0.35 : 0; if (a > 0) { g.save(); g.globalAlpha = a; if (a === 1) { g.shadowColor = on ? BLUE : 'rgba(238,243,255,0.6)'; g.shadowBlur = 14; } txt(g, ch, x, y, size, { color: on ? BLUE : SNOW, wt: 900 }); g.restore(); }
        g.font = `900 ${size}px InterTight`; x += g.measureText(ch).width; ci++; } });
    g.restore(); });
}
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(5,10,22,0.88)'; rr(g, 50, 790, 980, 310, 22); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
  s.split(' | ').forEach((l, i) => { g.save(); g.shadowColor = i ? RED : BLUE; g.shadowBlur = 20; txt(g, l, CX, 885 + i * 125, 104, { color: i ? RED : SNOW, align: 'center', wt: 900 }); g.restore(); }); g.restore();
}
function sticker(g, x, y, plain, term, a) {   // energy-rating sticker
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.6), 2.2); g.translate(x, y); g.rotate(-0.02); g.scale(k, k);
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 150;
  lift(g, 10, 0.4); g.fillStyle = SNOW; rr(g, -w / 2, -66, w, 132, 12); g.fill(); flat(g);
  const cols = ['#2FB36A', '#7CCB4C', '#E8D23A', '#F39A2D', '#E5483A']; cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(-w / 2 + 18, -50 + i * 21, 30 + i * 10, 16); });
  txt(g, plain, 50, -16, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 50, 30, 23, { color: '#2A4E8A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function note(g, a, burn) {   // the wrong way: breakpoint note, short-circuited
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3) * (1 - seg(burn, 0.8, 1)); g.translate(CX, 1130 + seg(burn, 0.7, 1) * 200); g.rotate(0.03);
  lift(g, 10, 0.4); g.fillStyle = '#FFE36B'; rr(g, -380, -100, 760, 200, 6); g.fill(); flat(g);
  txt(g, 'BREAKPOINT IN THE LOOP', 0, -40, 40, { color: INK, align: 'center', wt: 900 }); txt(g, 'stop 1 of 1,000,000 ...', 0, 30, 36, { color: '#5A4A10', align: 'center', wt: 800, fam: 'JBMono' });
  if (burn > 0) { const p = clamp(burn * 1.5); g.fillStyle = `rgba(20,14,10,${0.92 * p})`; rr(g, -380, -100, 760 * p, 200, 6); g.fill();
    g.fillStyle = GOLD; g.shadowColor = GOLD; g.shadowBlur = 20; g.beginPath(); g.arc(-380 + 760 * p, Math.sin(burn * 40) * 50, 12, 0, TAU); g.fill(); }
  g.restore();
}
function torch(g, x, y, w, h, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.fillStyle = 'rgba(5,10,22,0.6)'; g.beginPath(); g.rect(40, 540, 1000, 660); g.ellipse(x, y, w, h, 0, 0, TAU); g.fill('evenodd');
  g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 10, x, y, w); gr.addColorStop(0, 'rgba(255,240,200,0.10)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(x - w, y - h, w * 2, h * 2); g.restore(); }
function photo(g, x, y, label, sub, a, rot) {   // snapshot = a meter reading photo
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.4), 1.5); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  lift(g, 14, 0.5); g.fillStyle = SNOW; rr(g, -200, -150, 400, 300, 6); g.fill(); flat(g); g.fillStyle = '#0B1430'; rr(g, -180, -130, 360, 200, 4); g.fill();
  txt(g, label, 0, -30, 44, { color: GOLD, align: 'center', wt: 800, fam: 'JBMono' }); txt(g, sub, 0, 110, 26, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function bill(g, a, t) {   // S_MEMORY_INSPECTOR compare = the electricity bill
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); lift(g, 16, 0.45); g.fillStyle = SNOW; rr(g, 50, 540, 980, 640, 10); g.fill(); flat(g);
  txt(g, 'S_MEMORY_INSPECTOR  ·  compare', 80, 590, 30, { color: '#2A4E8A', wt: 900, fam: 'JBMono' });
  ['memory object', 'reading 1', 'reading 2'].forEach((h, i) => txt(g, h, [80, 560, 800][i], 650, 26, { color: '#6B7A99', wt: 800 }));
  const rows = [['LT_VBAP', 120, 121], ['LT_PRICES', 40, 40], ['LT_LOG', 2, 1900]];
  rows.forEach(([n, a1, a2], i) => { const ra = at((C.cmpW ?? 99) + i * 0.35, 0.4)(t); if (ra <= 0) return; const y = 720 + i * 80, hot = i === 2; g.save(); g.globalAlpha *= clamp(ra * 2);
    g.fillStyle = hot && t > (C.hereW ?? 99) ? 'rgba(255,90,79,0.14)' : 'rgba(19,38,77,0.05)'; rr(g, 70, y - 34, 940, 68, 8); g.fill();
    txt(g, n, 80, y, 32, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, fmt(a1), 560, y, 32, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, fmt(hot ? lerp(a1, a2, seg(t, C.cmpW + 1, C.cmpW + 2.2)) : a2), 800, y, 32, { color: hot ? RED : INK, wt: 900, fam: 'JBMono' }); g.restore(); });
  if (t > (C.clearW ?? 99)) { const k = at(C.clearW, 0.5)(t); g.save(); g.globalAlpha *= clamp(k * 2); g.fillStyle = '#0B1430'; rr(g, 70, 980, 940, 170, 10); g.fill();
    txt(g, 'APPEND ... TO lt_log.   " every pass', 100, 1030, 28, { color: '#FF9C94', wt: 700, fam: 'JBMono' }); txt(g, 'CLEAR lt_log.  " after each package', 100, 1090, 28, { color: GRN, wt: 700, fam: 'JBMono' }); g.restore(); }
  g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = BLUE; rr(g, 50, 540, 980, 720, 22); g.fill(); flat(g); g.fillStyle = '#0B1430'; rr(g, 64, 554, 952, 692, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 610, 32, { color: BLUE, align: 'center', wt: 900, ls: 4 }); txt(g, 'Sort by BOUND memory', CX, 680, 50, { color: SNOW, align: 'center', wt: 900 });
  const a1 = at(C.boundW, 0.5)(t), a2 = at(C.refW, 0.5)(t);
  if (a1 > 0) { g.save(); g.globalAlpha = clamp(a1 * 2); g.fillStyle = 'rgba(94,230,160,0.14)'; rr(g, 120, 750, 840, 200, 14); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    txt(g, 'bound', 160, 805, 36, { color: GRN, wt: 900, fam: 'JBMono' }); g.fillStyle = GRN; g.fillRect(340, 788, 560 * eo(clamp(a1 * 1.5)), 34);
    txt(g, 'what you get back if it were gone', CX, 895, 30, { color: SNOW, align: 'center', wt: 800 }); g.restore(); }
  if (a2 > 0) { g.save(); g.globalAlpha = clamp(a2 * 2); g.fillStyle = 'rgba(255,90,79,0.12)'; rr(g, 120, 990, 840, 200, 14); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
    txt(g, 'referenced', 160, 1045, 36, { color: RED, wt: 900, fam: 'JBMono' }); g.fillStyle = 'rgba(255,90,79,0.7)'; g.fillRect(420, 1028, 300, 34); g.fillRect(720, 1028, 180, 34); txt(g, 'shared x2', 810, 1045, 22, { color: INK, align: 'center', wt: 900 });
    txt(g, 'can count shared data twice', CX, 1135, 30, { color: SNOW, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const H0 = 0.12;   // hard cuts = near-instant camera keys
  const keys = [[0, { x: FUSE, y: 60, dolly: -0.3, rot: 0.01 }], [0.9, { x: LAPTOP, y: 40, dolly: -0.2 }, 'o'], [C.s3 - 0.05, { x: LAPTOP, y: 40, dolly: -0.18 }, 'lin'],
    [C.s3 + H0, { x: PHONE, y: 0, dolly: -0.25 }, 'lin'], [C.s4 - 0.05, { x: PHONE + 20, y: 0, dolly: -0.12 }, 'lin'],
    [C.s4 + H0, { x: AC, y: 60, dolly: -0.5 }, 'lin'], [(C.mostW ?? C.s4 + 4), { x: LAPTOP, y: 40, dolly: -0.3 }, 'io'], [C.s5 - 0.05, { x: LAPTOP + 10, y: 40, dolly: -0.28 }, 'lin'],
    [C.s5 + 1.0, { x: METER, y: -60, dolly: -0.2, rot: 0.008 }, 'i'], [C.s6 - 0.05, { x: METER, y: -60, dolly: -0.15, rot: 0 }, 'lin'],
    [C.s6 + H0, { x: BILL, y: 40, dolly: -0.2 }, 'lin'], [C.s7 - 0.05, { x: BILL, y: 100, dolly: -0.12 }, 'lin'],
    [C.s7 + H0, { x: GEYSER, y: 60, dolly: -0.35 }, 'lin'], [C.s8 - 0.05, { x: GEYSER, y: 60, dolly: -0.1 }, 'o'], [C.end, { x: 600, y: 0, dolly: -1.2 }, 'io']];
  const cam = camAt(keys, t); cam.y += 60; cam.dolly += 0.25;
  g.fillStyle = DARK; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 260, r: 1400, warm: 'rgba(124,184,255,0.10)' });
  const trip = seg(t, -0.5, 0.2), lit = t > (C.s5 ?? 99) ? 1 : 0;
  layer(g, cam, 1, g2 => { flat2(g2, t, lit);
    fuseBox(g2, FUSE, FL - 120, trip, t); laptop(g2, LAPTOP, FL - 120, t, true);
    g2.fillStyle = '#1B2C55'; g2.fillRect(LAPTOP - 380, FL - 120, 760, 26);
    const on = at(C.s4 + 0.2, 0.9)(t) || (t > C.s5 ? 1 : 0), logMb = lerp(2, 1900, seg(t, C.s4 + 0.5, C.s4 + 6));
    appliance(g2, FRIDGE, FL, 260, 560, 'LT_VBAP', 120, on, false, t); appliance(g2, AC, FL - 260, 300, 180, 'LT_PRICES', 40, at(C.s4 + 0.4, 0.9)(t) || (t > C.s5 ? 1 : 0), false, t);
    appliance(g2, GEYSER, FL - 120, 220, 380, 'LT_LOG', t > C.s7 ? 1900 : logMb, at(C.s4 + 0.6, 0.9)(t) || (t > C.s5 ? 1 : 0), true, t);
    meter(g2, METER, FL - 120, t, seg(t, C.snap1W ?? 99, (C.snap1W ?? 99) + 0.5) * (t < (C.snap1W ?? 99) + 0.5 ? 1 : 0) || seg(t, C.snap2W ?? 99, (C.snap2W ?? 99) + 0.5) * (t < (C.snap2W ?? 99) + 0.5 ? 1 : 0));
    actor(g2, PHONE, FL - 160, 1.3, t, 'dev', SEED() + 'oncall', { pose: 'stand', mood: t < C.s3 + 2.5 ? 'sweat' : 'think', look: -1, talk: t > C.s3 && t < C.s3 + 2.2 });
    if (t > C.s3 - 0.1 && t < C.s4) { g2.fillStyle = 'rgba(124,184,255,0.18)'; g2.beginPath(); g2.arc(PHONE + 40, FL - 380, 160, 0, TAU); g2.fill(); }
  });
  layer(g, cam, 0.6, g2 => { g2.strokeStyle = 'rgba(124,184,255,0.10)'; g2.lineWidth = 10; for (let x = -3000; x < 4000; x += 900) { g2.beginPath(); g2.moveTo(x, -1200); g2.lineTo(x + 200, 1400); g2.stroke(); } }, { dof: 0.9 });
  if (trip > 0.5 && t < C.s5) { g.save(); g.fillStyle = `rgba(0,0,0,${0.25 * clamp((trip - 0.5) * 2)})`; g.fillRect(0, 0, W, H); g.restore(); }
  // ───── screen layer ─────
  bigLine(g, 'Out of memory. | Again.', t);
  if (t < 2.0) {}
  else if (t < C.s3) led(g, ['Bonus at the end:', 'the number that', 'finds the culprit'], 340, 62, t, Math.max(2.0, C.s2), ['culprit']);
  else if (t < C.s4) { led(g, ['"Which table', 'is eating it?"'], 360, 76, t, C.s3, ['table']); sticker(g, CX, 1230, 'Meter says: too much', 'but which appliance?', at(C.elecW)(t)); }
  else if (t < C.s5) { led(g, ['One table', 'couldn\'t grow'], 360, 74, t, C.s4, ['grow']);
    sticker(g, CX, 1235, 'A table ran out of room', 'TSV_TNEW_PAGE_ALLOC_FAILED', at(C.s4 + 0.4)(t) * (1 - at(C.mostW - 0.3, 0.3)(t)));
    note(g, at(C.mostW)(t), seg(t, C.mostW + 2.4, C.mostW + 3.6)); }
  else if (t < C.s6) { led(g, ['Take two', 'meter readings'], 360, 74, t, C.s5, ['readings']);
    photo(g, 300, 900, '120 MB', 'reading 1 · pass 1', at(C.snap1W)(t), -0.06); photo(g, 780, 960, '1.9 GB', 'reading 2 · pass 1,000', at(C.snap2W)(t), 0.05);
    sticker(g, CX, 1230, 'All memory at one moment', 'memory snapshot · Memory Analysis or /hmusa', at(C.snapW)(t)); }
  else if (t < C.s7) { bill(g, at(C.s6 + 0.1)(t), t); torch(g, 540, 880, 500, 60, at(C.hereW, 0.6)(t) * (1 - at(C.clearW - 0.2, 0.4)(t))); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.72 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = DARK; g.fillRect(0, 560, W, 760); g.restore(); led(g, ['Two readings,', 'one culprit'], 360, 76, t, C.s8, ['one']);
    sticker(g, CX, 980, 'Comment PDF', 'all free SAP PDFs in your DMs', at(C.cmW - 0.1)(t));
    followChip(g, 1220, 'Trick 12 · follow for trick 13', at(C.flW - 0.1)(t), { bg: SNOW, fg: INK, icon: BLUE, px: 32 }); }
  seriesTag(g, 'SAP DEBUGGING TRICKS · #12', { bg: 'rgba(5,10,22,0.85)', fg: SNOW, dot: BLUE, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: BLUE, fg: INK, lock: INK });
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['error', s.t0 + 0.12]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.elecW = Math.max(s.t0 + 2.0, K(s, 'electricity', 0.55)); return [['pop', s.t0 + 0.1], ['tick', C.elecW]]; }),
  break: S(4, s => { C.mostW = Math.max(s.t0 + 3.5, K(s, 'most', 0.6)); return [['error', s.t0 + 0.3], ['land', C.mostW], ['error', C.mostW + 2.4]]; }),
  term: S(5, s => { C.snapW = Math.max(s.t0 + 2.0, K(s, 'snapshot', 0.35)); C.snap1W = Math.max(C.snapW + 1.0, K(s, 'start', 0.75, C.snapW)); C.snap2W = Math.max(C.snap1W + 1.0, K(s, 'later', 0.92, C.snap1W)); return [['land', C.snapW], ['snap', C.snap1W], ['snap', C.snap2W]]; }),
  fix: S(6, s => { C.cmpW = Math.max(s.t0 + 0.6, K(s, 'compare', 0.25)); C.hereW = Math.max(C.cmpW + 1.6, K(s, 'here', 0.45, C.cmpW)); C.clearW = Math.max(C.hereW + 1.6, K(s, 'clear', 0.8, C.hereW)); return [['tick', C.cmpW], ['error', C.hereW], ['tick', C.clearW]]; }),
  bonus: S(7, s => { C.boundW = Math.min(s.t0 + 1.8, Math.max(s.t0 + 1.0, K(s, 'bound', 0.3))); C.refW = Math.max(C.boundW + 1.6, K(s, 'referenced', 0.75, C.boundW + 1.5)); return [['land', s.t0 + 0.1], ['tick', C.boundW], ['error', C.refW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'trick', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
