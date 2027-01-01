// CDS & RAP Mastery Day 21: AMDP, when and when not (cinematic engine, 2 Jan 2027)
// CREATIVE DIRECTION: "The restaurant kitchen at night". A CDS view = a dish from the MENU: you say what you want, the
// kitchen (the database) already knows the fastest way to cook it. AMDP = YOUR OWN RECIPE CARD: many steps in a row,
// cooked in the same kitchen. Both run in HANA, so a recipe card for a plain dish is not faster, only harder to share.
// One long steel kitchen line in forest green, the camera TILTS and travels: PASS (two plates under the heat lamps,
// equal timers) -> CHEF corner (fresher + head chef) -> ORDER RAIL (the needless recipe for a simple join) -> RECIPE
// STAND (the AMDP card) -> tilt up to the SPICE SHELF (the seniors' order: CDS, ABAP SQL, AMDP) -> pull back.
// Motion: headline = words LADLED in (each word drops from above and lands with a ripple line under it); wrong = the
// 'AMDP is always faster' ticket SINKS into a steaming pot and dissolves; entrance = cards slide UP out of the steel
// pass hatch; emphasis = a STEAM RING expands round the key item; labels = kitchen tags HANGING from a string on a hook,
// swinging in; numbers = two kitchen-timer dials sweep to the same 40 ms.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip, bioLine } from './_series.js';
const { cue } = H_;
const FOR = '#0C2419', FOR2 = '#123526', RED = '#FF4D4D', STEEL = '#C9D1CC', CREAM = '#F3EFE4', INK = '#14201A', GRN = '#3FC47A', AMB = '#F5B942', TILE = '#173F2E';
const C = {}, TAU = Math.PI * 2;
const LINE = 380, PASS = 0, CHEF = -1500, RAIL = 1500, STAND = 3000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'kitchen';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

// ───── world pieces ─────
function kitchenLine(g) {
  g.fillStyle = '#8E9A94'; g.fillRect(-3400, LINE, 8400, 26); g.fillStyle = '#5E6B65'; g.fillRect(-3400, LINE + 26, 8400, 1500);
  for (let x = -3400; x < 5000; x += 300) { g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(x, LINE + 40, 6, 900); }
  g.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = -3300; x < 5000; x += 600) { rr(g, x, LINE + 120, 480, 300, 10); g.fill(); }   // cupboard doors
}
function tileWall(g) {
  for (let x = -5200; x < 7400; x += 140) for (let y = -1600; y < 500; y += 80) { g.fillStyle = ((x / 140 + y / 80) & 1) ? TILE : '#15392A'; g.fillRect(x, y, 136, 76); }
}
function heatLamp(g, x, on) {
  g.strokeStyle = '#2A3A33'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, -1500); g.lineTo(x, -620); g.stroke();
  g.fillStyle = '#2F3C36'; g.beginPath(); g.moveTo(x - 110, -560); g.lineTo(x + 110, -560); g.lineTo(x + 60, -640); g.lineTo(x - 60, -640); g.closePath(); g.fill();
  const gl = g.createLinearGradient(0, -560, 0, LINE); gl.addColorStop(0, `rgba(255,140,60,${0.32 * on})`); gl.addColorStop(1, 'rgba(255,140,60,0)');
  g.fillStyle = gl; g.beginPath(); g.moveTo(x - 100, -560); g.lineTo(x + 100, -560); g.lineTo(x + 260, LINE); g.lineTo(x - 260, LINE); g.closePath(); g.fill();
}
function plate(g, x, label, col, t) {
  g.save(); lift(g, 12, 0.45); g.fillStyle = CREAM; g.beginPath(); g.ellipse(x, LINE - 30, 190, 46, 0, 0, TAU); g.fill(); flat(g);
  g.fillStyle = col; g.beginPath(); g.ellipse(x, LINE - 48, 110, 30, 0, 0, TAU); g.fill();
  for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); g.strokeStyle = `rgba(255,255,255,${0.22 * (1 - k)})`; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 40 + i * 40, LINE - 80 - k * 160); g.quadraticCurveTo(x - 10 + i * 40, LINE - 120 - k * 160, x - 40 + i * 40, LINE - 160 - k * 160); g.stroke(); }
  g.fillStyle = '#20302A'; rr(g, x - 130, LINE - 330, 260, 100, 10); g.fill(); txt(g, label, x, LINE - 280, 38, { color: CREAM, align: 'center', wt: 900 });
  g.restore();
}
function orderRail(g, x) {
  g.fillStyle = STEEL; g.fillRect(x - 520, -700, 1040, 22); for (let i = 0; i < 5; i++) { g.fillStyle = '#8E9A94'; g.fillRect(x - 460 + i * 230, -690, 24, 40); }
  g.save(); lift(g, 8, 0.35); g.fillStyle = CREAM; g.translate(x - 200, -660); g.rotate(-0.03); rr(g, -150, 0, 300, 420, 4); g.fill(); flat(g);
  txt(g, 'ORDER #4711', 0, 50, 30, { color: INK, align: 'center', wt: 900 }); ['orders', '+ customers', 'one join'].forEach((l, i) => txt(g, l, -120, 130 + i * 70, 36, { color: INK, wt: 800 }));
  g.restore();
}
function recipeStand(g, x) {
  g.fillStyle = '#3A2A1E'; g.fillRect(x - 30, -200, 60, LINE + 200 - 0); g.fillStyle = '#4C3726'; rr(g, x - 420, -260, 840, 80, 10); g.fill();
}
function shelf(g, x, t) {   // tilt-up destination: three labelled jars, the seniors' order
  g.fillStyle = '#3A2A1E'; g.fillRect(x - 520, -820, 1040, 30);
  [['1', 'CDS', GRN], ['2', 'ABAP SQL', AMB], ['3', 'AMDP', RED]].forEach(([n, l, col], i) => { const k = at(C.jarW + i * 0.45, 0.5)(t), jx = x - 340 + i * 340;
    g.save(); g.translate(jx, -820); g.scale(1, eo(k) || 0.001); lift(g, 10, 0.4); g.fillStyle = 'rgba(243,239,228,0.9)'; rr(g, -120, -300, 240, 300, 26); g.fill(); flat(g);
    g.fillStyle = col; rr(g, -120, -140, 240, 140, 20); g.fill(); g.fillStyle = '#5A4632'; rr(g, -100, -330, 200, 40, 8); g.fill();
    txt(g, n, 0, -230, 70, { color: INK, align: 'center', wt: 900 }); txt(g, l, 0, -70, l.length > 5 ? 34 : 44, { color: INK, align: 'center', wt: 900 }); g.restore(); });
}

// ───── screen-space pieces ─────
function ladle(g, lines, y0, size, t, t0, hot = []) {   // headline: each word drops from above and lands with a ripple line
  const lh = size * 1.25; let wi = 0;
  lines.forEach((l, i) => { const y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`; const words = l.split(' '); const sp = g.measureText(' ').width;
    const ws = words.map(w => g.measureText(w).width); let x = CX - (ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1)) / 2;
    words.forEach((wd, j) => { const s = t - (t0 + wi * 0.09); wi++; const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase());
      if (s > 0) { const k = clamp(s / 0.32), yy = y - (1 - eo(k)) * 150 + Math.sin(k * Math.PI) * 6;
        g.save(); g.globalAlpha = clamp(k * 2); g.fillStyle = 'rgba(8,24,16,0.55)'; g.fillRect(x - 8, y - lh / 2 + 10, ws[j] + 16, lh - 20);
        txt(g, wd, x, yy, size, { color: on ? RED : CREAM, wt: 900 }); const r = seg(s, 0.25, 0.7);
        if (r > 0 && r < 1) { g.strokeStyle = `rgba(243,239,228,${0.6 * (1 - r)})`; g.lineWidth = 4; g.beginPath(); g.ellipse(x + ws[j] / 2, y + size * 0.5, ws[j] * (0.4 + r * 0.5), 10 + r * 8, 0, 0, TAU); g.stroke(); }
        g.restore(); }
      x += ws[j] + sp; });
    g.restore(); });
}
function steamRing(g, x, y, rx, ry, k) { if (k <= 0 || k >= 1) return; g.save(); g.strokeStyle = `rgba(243,239,228,${0.85 * (1 - k)})`; g.lineWidth = 10 - k * 6;
  g.beginPath(); for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, w = 1 + Math.sin(a * 6 + k * 8) * 0.04; const px = x + Math.cos(a) * rx * (0.8 + k * 0.5) * w, py = y + Math.sin(a) * ry * (0.8 + k * 0.5) * w; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(8,24,16,0.93)'; rr(g, 50, 770, 980, 350, 22); g.fill(); g.strokeStyle = RED; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 880 + i * 135, 104, { color: i ? RED : CREAM, align: 'center', wt: 900 }));
  steamRing(g, CX, 945, 470, 170, seg(t, 0.15, 1.4)); g.restore();
}
function hangTag(g, x, y, plain, term, a, t) {   // kitchen tag on a string: swings in from a hook
  if (a <= 0) return; g.save(); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 80;
  const sw = Math.sin((t - 0) * 6) * 0.12 * (1 - clamp(a * 1.2)); g.globalAlpha = clamp(a * 3); g.translate(x, y - 120); g.rotate(sw + (1 - eo(clamp(a * 1.5))) * -0.5);
  g.strokeStyle = STEEL; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -10); g.lineTo(0, 50); g.stroke(); g.fillStyle = STEEL; g.beginPath(); g.arc(0, -12, 10, 0, TAU); g.fill();
  lift(g, 10, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, 50, w, 140, 14); g.fill(); flat(g); g.fillStyle = FOR; g.beginPath(); g.arc(0, 72, 9, 0, TAU); g.fill();
  txt(g, plain, 0, 112, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 160, 24, { color: '#9C2323', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function timer(g, x, y, label, ms, k, col) {   // kitchen timer dial sweeps to its value
  g.save(); lift(g, 10, 0.4); g.fillStyle = CREAM; g.beginPath(); g.arc(x, y, 120, 0, TAU); g.fill(); flat(g);
  g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 104, -Math.PI / 2, -Math.PI / 2 + TAU * 0.33 * eo(k)); g.closePath(); g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(x, y, 60, 0, TAU); g.fill(); txt(g, Math.round(ms * eo(k)) + ' ms', x, y + 2, 34, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, label, x, y + 165, 36, { color: CREAM, align: 'center', wt: 900 }); g.restore();
}
function sinkTicket(g, t) {   // wrong answer: the ticket sinks into a steaming pot and dissolves
  const a = at(C.s4 + 0.2, 0.4)(t); if (a <= 0) return; const k = eio(seg(t, C.sinkW, C.sinkW + 1.2));
  g.save(); g.globalAlpha = clamp(a * 2);
  g.save(); g.beginPath(); g.rect(0, 0, W, 1205); g.clip(); g.translate(CX, 1050 + k * 230); g.rotate(-0.05 + k * 0.1); g.globalAlpha = clamp(a * 2) * (1 - seg(k, 0.55, 1));
  lift(g, 10, 0.4); g.fillStyle = '#FFF4C8'; rr(g, -340, -90, 680, 180, 6); g.fill(); flat(g);
  txt(g, 'MOST FRESHERS HEAR', 0, -40, 24, { color: '#7A5A10', align: 'center', wt: 900, ls: 3 }); txt(g, 'AMDP = always faster', 0, 24, 46, { color: INK, align: 'center', wt: 900 }); g.restore();
  g.fillStyle = '#3B4A44'; rr(g, CX - 380, 1205, 760, 110, 18); g.fill(); g.fillStyle = '#263530'; g.beginPath(); g.ellipse(CX, 1205, 380, 36, 0, 0, TAU); g.fill();   // the pot
  g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.ellipse(CX, 1205, 340, 24, 0, 0, TAU); g.fill();
  if (k > 0) for (let i = 0; i < 6; i++) { const b = (t * 1.3 + i / 6) % 1; g.fillStyle = `rgba(255,255,255,${0.5 * (1 - b)})`; g.beginPath(); g.arc(CX - 250 + i * 100, 1200 - b * 60, 10 + b * 8, 0, TAU); g.fill(); }
  g.restore();
}
function hatchCard(g, x, y, w, h, k, col, fn) {   // a card slides UP out of the steel pass hatch
  if (k <= 0) return; g.save(); g.beginPath(); g.rect(x - 20, y - 40, w + 40, h + 60); g.clip(); g.translate(0, (1 - eo(k)) * (h + 40));
  lift(g, 12, 0.4); g.fillStyle = 'rgba(8,24,16,0.94)'; rr(g, x, y, w, h, 16); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 5; rr(g, x, y, w, h, 16); g.stroke(); fn(); g.restore();
  g.fillStyle = STEEL; g.fillRect(x - 20, y + h + 14, w + 40, 10);
}
const AMDP = ['METHOD get_top_customers', '  BY DATABASE PROCEDURE', '  FOR HDB LANGUAGE SQLSCRIPT', '  USING vbak.', '  -- step 1, step 2, RANK ...', 'ENDMETHOD.'];
function codeCard(g, t) {
  const k = at(C.codeW, 0.6)(t); hatchCard(g, 60, 650, 960, 470, k, RED, () => {
    txt(g, 'class implements if_amdp_marker_hdb', 100, 700, 26, { color: AMB, wt: 800, fam: 'JBMono' });
    AMDP.forEach((l, i) => txt(g, l, 100, 770 + i * 58, 34, { color: i === 1 || i === 2 ? RED : CREAM, wt: i === 1 || i === 2 ? 800 : 600, fam: 'JBMono' })); });
}
function whenCards(g, t) {
  const items = [[GRN, 'CDS VIEW  ·  the menu', ['joins, filters, totals', 'reusable by every app', 'annotations + access control'], C.cdsW], [AMB, 'AMDP  ·  your own recipe', ['many steps in a row', 'in-between results', 'HANA-only, like RANK'], C.amdpW]];
  items.forEach(([col, h, rows, w], i) => { const k = at(w, 0.6)(t); const y = 580 + i * 370;
    hatchCard(g, 60, y, 960, 330, k, col, () => { txt(g, h, 100, y + 50, 38, { color: col, wt: 900 }); rows.forEach((r, j) => { const kk = at(w + 0.5 + j * 0.45, 0.35)(t); if (kk > 0) { g.save(); g.globalAlpha = kk; txt(g, '✓ ' + r, 110, y + 125 + j * 66, 38, { color: CREAM, wt: 800 }); g.restore(); } }); });
    if (k > 0.9) steamRing(g, 300, y + 50, 250, 50, seg(t, w + 0.4, w + 1.3)); });
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = RED; rr(g, 50, 540, 980, 780, 22); g.fill(); flat(g); g.fillStyle = FOR; rr(g, 64, 554, 952, 752, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 605, 30, { color: RED, align: 'center', wt: 900, ls: 4 }); txt(g, 'The order seniors follow', CX, 670, 50, { color: CREAM, align: 'center', wt: 900 });
  [['1', 'CDS view', GRN], ['2', 'ABAP SQL · Open SQL', AMB], ['3', 'AMDP, last', RED]].forEach(([n, l, col], i) => { const kk = at(C.ordW + i * 0.55, 0.45)(t); if (kk <= 0) return; const y = 770 + i * 120;
    g.save(); g.globalAlpha = clamp(kk * 2); g.translate((1 - eo(kk)) * -300, 0); g.fillStyle = col; g.beginPath(); g.arc(170, y, 44, 0, TAU); g.fill(); txt(g, n, 170, y + 2, 50, { color: INK, align: 'center', wt: 900 });
    txt(g, l, 240, y, 50, { color: CREAM, wt: 900 }); if (i < 2) txt(g, '↓', 170, y + 62, 34, { color: STEEL, align: 'center', wt: 900 }); g.restore(); });
  const k2 = at(C.adtW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(245,185,66,0.14)'; rr(g, 110, 1130, 860, 130, 12); g.fill(); g.strokeStyle = AMB; g.lineWidth = 4; g.stroke();
    txt(g, 'AMDP is edited only in Eclipse ADT', CX, 1175, 34, { color: CREAM, align: 'center', wt: 900 }); txt(g, 'not in SE24', CX, 1225, 30, { color: AMB, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: PASS - 90, y: -250, dolly: -0.18, rot: 0.012 }], [C.s2, { x: PASS, y: -240, dolly: -0.3, rot: 0 }, 'o'], [C.s3 - 0.1, { x: PASS + 30, y: -230, dolly: -0.28 }, 'lin'],
    [C.s3 + 1.3, { x: CHEF, y: -140, dolly: -0.14, rot: -0.01 }, 'io'], [C.s4 - 0.1, { x: CHEF + 40, y: -150, dolly: -0.12 }, 'lin'],
    [C.s4 + 1.5, { x: RAIL, y: -420, dolly: -0.26, rot: 0.006 }, 'io'], [C.s5 - 0.1, { x: RAIL - 30, y: -440, dolly: -0.3 }, 'lin'],
    [C.s5 + 1.2, { x: STAND, y: -300, dolly: -0.22, rot: 0 }, 'i'], [C.s6 - 0.1, { x: STAND, y: -310, dolly: -0.25 }, 'lin'], [C.s7 - 0.1, { x: STAND + 20, y: -330, dolly: -0.2 }, 'lin'],
    [C.s7 + 1.3, { x: STAND, y: -1050, dolly: -0.36, rot: -0.008 }, 'io'], [C.s8 - 0.1, { x: STAND, y: -1060, dolly: -0.38 }, 'lin'], [C.end, { x: 900, y: -350, dolly: -1.25 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#071710'); bg.addColorStop(1, FOR2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 200, y: 240, r: 1500, warm: 'rgba(255,200,140,0.12)' });
  layer(g, cam, 2.2, g2 => tileWall(g2), { dof: 0.4 });
  layer(g, cam, 1, g2 => { kitchenLine(g2);
    heatLamp(g2, PASS - 230, 1); heatLamp(g2, PASS + 230, 1);
    plate(g2, PASS - 230, 'CDS  40 ms', GRN, t); plate(g2, PASS + 230, 'AMDP  40 ms', AMB, t);
    actor(g2, CHEF - 230, LINE - 160, 1.25, t, 'intern', SEED() + 'fr', { pose: t > C.s3 && t < C.s3 + 3 ? 'shrug' : 'stand', mood: t < C.s4 ? 'think' : 'shock', look: 1, talk: t > C.s3 && t < C.s3 + 2.2 });
    actor(g2, CHEF + 230, LINE - 160, 1.32, t, 'boss', SEED() + 'ch', { pose: t > C.s3 + 2.2 && t < C.s4 + 1 ? 'point' : 'cross', mood: 'smug', look: -1, talk: t > C.s3 + 2.2 && t < C.s4 });
    g2.fillStyle = '#2F3C36'; rr(g2, CHEF - 60, LINE - 90, 120, 90, 8); g2.fill();   // stock pot on the chef counter
    orderRail(g2, RAIL); recipeStand(g2, STAND);
    g2.save(); lift(g2, 12, 0.4); g2.fillStyle = CREAM; rr(g2, STAND - 380, -640, 760, 380, 8); g2.fill(); flat(g2); txt(g2, 'MY OWN RECIPE', STAND, -590, 34, { color: '#9C2323', align: 'center', wt: 900, ls: 3 });
    ['1. filter orders', '2. total per customer', '3. RANK them', '4. keep the top 10'].forEach((l, i) => txt(g2, l, STAND - 330, -520 + i * 62, 36, { color: INK, wt: 800 })); g2.restore();
    shelf(g2, STAND, t);
  });
  layer(g, cam, 0.62, g2 => { g2.fillStyle = 'rgba(0,0,0,0.26)'; for (let x = -3000; x < 6000; x += 1500) { rr(g2, x, -1900, 80, 2700, 20); g2.fill(); } }, { dof: 1 });   // near hanging racks
  // ───── screen layer ─────
  bigLine(g, 'AMDP is always | faster? No.', t);
  if (t < 2.0) {}
  else if (t < C.s3) ladle(g, ['Bonus: the rule seniors', 'follow first'], 360, 62, t, Math.max(2.0, C.s2), ['rule']);
  else if (t < C.s4) { ladle(g, ['What even is', 'AMDP?'], 360, 80, t, C.s3, ['amdp']);
    hangTag(g, CX, 800, 'Menu dish vs your own recipe', 'CDS view vs AMDP', at(C.menuW)(t), t); }
  else if (t < C.s5) { ladle(g, ['AMDP for a', 'simple join?'], 360, 76, t, C.s4, ['simple']);
    { const pa = at(C.s4 + 0.4)(t); if (pa > 0) { g.save(); g.globalAlpha = pa; g.fillStyle = 'rgba(8,24,16,0.98)'; rr(g, 60, 540, 960, 400, 24); g.fill(); g.restore(); } }
    timer(g, 300, 690, 'CDS', 40, at(C.s4 + 0.6, 1.2)(t), GRN); timer(g, 780, 690, 'AMDP', 40, at(C.s4 + 0.9, 1.2)(t), AMB);
    if (t > C.s4 + 2.2) txt(g, 'same speed', CX, 690, 34, { color: CREAM, align: 'center', wt: 900 }); sinkTicket(g, t); }
  else if (t < C.s6) { ladle(g, ['Your own recipe,', 'cooked in HANA'], 360, 70, t, C.s5, ['recipe']); codeCard(g, t);
    hangTag(g, CX, 1230, 'Many steps, run in the database', 'AMDP · ABAP Managed Database Procedure', at(C.termW)(t), t); }
  else if (t < C.s7) { ladle(g, ['So when?'], 380, 90, t, C.s6, ['when']); whenCards(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.78 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = FOR; g.fillRect(0, 560, W, 760); g.restore(); ladle(g, ['CDS first,', 'AMDP last'], 360, 76, t, C.s8, ['cds', 'amdp']);
    hangTag(g, CX, 1000, 'Comment CDS', 'free CDS preview in your DMs', at(C.cmW - 0.1)(t), t);
    bioLine(g, 1110, at(C.cmW + 0.3)(t), { color: 'rgba(201,209,204,0.7)' });
    followChip(g, 1230, 'Day 21 · follow for Day 22 at 10', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: RED, px: 32 }); }
  seriesTag(g, 'CDS & RAP MASTERY · DAY 21', { bg: 'rgba(8,24,16,0.88)', fg: CREAM, dot: RED, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: RED, fg: CREAM, lock: CREAM });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.menuW = Math.max(s.t0 + 2.0, K(s, 'menu', 0.5)); return [['pop', s.t0 + 0.1], ['tick', C.menuW]]; }),
  break: S(4, s => { C.sinkW = Math.max(s.t0 + 3.0, K(s, 'same', 0.6)); return [['tick', s.t0 + 0.6], ['error', C.sinkW]]; }),
  term: S(5, s => { C.codeW = Math.max(s.t0 + 1.2, K(s, 'method', 0.4)); C.termW = Math.max(C.codeW + 1.2, K(s, 'called', 0.75, C.codeW)); return [['snap', C.codeW], ['land', C.termW]]; }),
  fix: S(6, s => { C.cdsW = Math.max(s.t0 + 0.8, K(s, 'joins', 0.2)); C.amdpW = Math.max(C.cdsW + 3.0, K(s, 'many', 0.6, C.cdsW)); return [['tick', C.cdsW], ['tick', C.amdpW]]; }),
  bonus: S(7, s => { C.ordW = Math.max(s.t0 + 1.0, K(s, 'first', 0.25)); C.jarW = C.ordW; C.adtW = Math.max(C.ordW + 2.2, K(s, 'eclipse', 0.7, C.ordW)); return [['land', s.t0 + 0.1], ['tick', C.ordW], ['tick', C.adtW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'day', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
