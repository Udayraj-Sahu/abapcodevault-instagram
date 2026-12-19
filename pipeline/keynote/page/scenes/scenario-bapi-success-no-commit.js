// Scenario: "Client says: BAPI said saved. VA03 can't find it." (cinematic engine, 20 Dec 2026)
// CREATIVE DIRECTION: "The courier dock at closing time". A night loading dock of a courier warehouse (forest-green
// corrugated walls, sodium lamps, cardboard parcels, lime accent). The BAPI is the packer: it packs and LABELS the parcel
// ("Order 12345 saved") and sets it on the staging line, but nothing leaves until the truck comes: COMMIT. When the shift
// ends (the program ends) the staging line is cleared: rollback. One continuous dock the camera travels along:
// shutter bay (hook: a labelled parcel, the empty VBAK shelf) -> VA03 wall monitor (the client asks) -> the junior's
// desk with the RETURN board (type S; his "database problem?" card goes through the SHREDDER) -> staging line + clock
// (closing time: the floor tips and the parcels slide away) -> pallet (create + change strapped together = one LUW) ->
// gate with two lanes (E / A -> ROLLBACK lane, else COMMIT truck) -> the shelf with WAIT = X (next step arrives before /
// after the parcel is on the shelf).
// Motion: headline = STENCIL SPRAY: a spray nozzle sweeps each line and the letters appear with a speckled edge;
// wrong = the junior's guess card is fed into a SHREDDER and drops out as strips; entrance = parcels ROLL IN on a roller
// conveyor; emphasis = a lime HAZARD-STRIPE bracket blinks around the key line; labels = SHIPPING LABELS with a barcode;
// numbers = the order number is INK-ROLLER stamped onto the parcel.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const FOR = '#10221A', FOR2 = '#173126', LIME = '#B7F34A', SOD = '#F0A040', BOX = '#C8965A', BOX2 = '#A87A44', CRM = '#F3EDE0', INK = '#141A16', RED = '#E5484D', STEEL = '#3A4A42';
const C = {}, TAU = Math.PI * 2;
const FL = 420, MON = -1000, JR = 1150, STG = 2450, PAL = 3750, GATE = 5050, SHELF = 6350;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'dk';

// ───────── world ─────────
function dock(g) { g.fillStyle = FOR; g.fillRect(-3200, -2400, 12000, FL + 2400); g.fillStyle = FOR2; for (let x = -3200; x < 8800; x += 70) g.fillRect(x, -2400, 28, FL + 2400);
  g.fillStyle = '#0A140F'; g.fillRect(-3200, FL, 12000, 1400); g.fillStyle = 'rgba(183,243,74,0.6)'; for (let x = -3200; x < 8800; x += 120) { g.save(); g.translate(x, FL + 20); g.transform(1, 0, -0.6, 1, 0, 0); g.fillRect(0, 0, 60, 26); g.restore(); } }
function sodium(g, x) { g.fillStyle = '#2A2A22'; g.fillRect(x - 6, -1500, 12, 380); g.fillStyle = SOD; g.beginPath(); g.ellipse(x, -1110, 90, 30, 0, 0, TAU); g.fill();
  const gr = g.createRadialGradient(x, -1000, 20, x, -300, 900); gr.addColorStop(0, 'rgba(240,160,64,0.20)'); gr.addColorStop(1, 'rgba(240,160,64,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 80, -1100); g.lineTo(x + 80, -1100); g.lineTo(x + 700, FL); g.lineTo(x - 700, FL); g.fill(); }
function parcel(g, x, y, w, h, lab, o = {}) {   // cardboard parcel with tape + optional shipping label
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.globalAlpha = o.a ?? 1; lift(g, 12, 0.45); g.fillStyle = BOX; rr(g, -w / 2, -h, w, h, 8); g.fill(); flat(g);
  g.fillStyle = BOX2; g.fillRect(-w / 2, -h, w, 16); g.fillStyle = 'rgba(240,220,170,0.55)'; g.fillRect(-18, -h, 36, h);
  if (lab) { g.fillStyle = CRM; rr(g, -w / 2 + 24, -h + 40, w - 48, Math.min(h - 70, 46 + lab.length * 42), 6); g.fill(); lab.forEach((l, i) => txt(g, l, 0, -h + 72 + i * 42, o.px || 30, { color: o.col && i === 0 ? o.col : INK, align: 'center', wt: 900, fam: i ? 'InterTight' : 'JBMono' })); }
  g.restore(); }
function shelf(g, x, label, filled, k) { lift(g, 10, 0.4); g.fillStyle = STEEL; g.fillRect(x - 330, -700, 24, FL + 700); g.fillRect(x + 306, -700, 24, FL + 700); [-500, -140, 220].forEach(y => g.fillRect(x - 330, y, 660, 20)); flat(g);
  txt(g, label, x, -760, 34, { color: LIME, align: 'center', wt: 900, fam: 'JBMono' }); if (filled > 0) parcel(g, x, -140, 260, 200 * eo(filled), ['12345'], { a: clamp(filled * 2), px: 30 });
  if (k) for (let i = 0; i < 3; i++) parcel(g, x - 180 + i * 180, 220, 140, 120, null, { a: 0.6 }); }
function stamp(g, x, y, s, k) { if (k <= 0) return; const rx = lerp(x - 260, x + 200, eio(k)); g.save(); g.beginPath(); g.rect(x - 220, y - 40, (rx - x + 220), 80); g.clip(); txt(g, s, x, y, 44, { color: '#2B4A1A', align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
  if (k < 1) { g.fillStyle = '#2B2B2B'; rr(g, rx - 30, y - 60, 60, 120, 20); g.fill(); g.fillStyle = '#6B6B6B'; g.fillRect(rx - 6, y - 140, 12, 80); } }
function board(g, x, y, rows, a) {   // RETURN table board on the wall
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); lift(g, 12, 0.45); g.fillStyle = '#0E1A14'; rr(g, x - 470, y - 160, 940, 120 + rows.length * 70, 12); g.fill(); flat(g);
  g.strokeStyle = LIME; g.lineWidth = 3; g.stroke(); txt(g, 'lt_return  (BAPI RETURN table)', x - 440, y - 118, 26, { color: LIME, wt: 800, fam: 'JBMono' });
  rows.forEach(([ty, msg], i) => { const yy = y - 50 + i * 70; g.fillStyle = ty === 'S' ? '#2E7D4F' : RED; rr(g, x - 440, yy - 26, 60, 52, 8); g.fill(); txt(g, ty, x - 410, yy, 32, { color: '#fff', align: 'center', wt: 900, fam: 'JBMono' }); txt(g, msg, x - 360, yy, 27, { color: CRM, wt: 700, fam: 'JBMono' }); }); g.restore(); }
function monitor(g, x, y, k) { lift(g, 14, 0.45); g.fillStyle = '#1B1F1D'; rr(g, x - 430, y - 260, 860, 470, 18); g.fill(); flat(g); g.fillStyle = '#E9EEF2'; rr(g, x - 400, y - 230, 800, 410, 8); g.fill();
  g.fillStyle = '#354A5F'; g.fillRect(x - 400, y - 230, 800, 56); txt(g, 'VA03  Display Sales Order', x - 380, y - 202, 26, { color: '#fff', wt: 800 }); txt(g, 'Order', x - 370, y - 110, 28, { color: INK, wt: 700 });
  g.strokeStyle = '#8996A3'; g.lineWidth = 3; g.fillStyle = '#fff'; rr(g, x - 240, y - 136, 220, 52, 6); g.fill(); g.stroke(); txt(g, '12345', x - 226, y - 110, 28, { color: INK, wt: 700, fam: 'JBMono' });
  if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = RED; rr(g, x - 380, y + 40, 760, 110, 8); g.fill(); txt(g, 'SD document 12345', x - 360, y + 72, 28, { color: '#fff', wt: 900 }); txt(g, 'is not in the database', x - 360, y + 116, 28, { color: '#fff', wt: 900 }); g.restore(); } }
function shredder(g, x, y, k, t) {   // guess card fed into a shredder
  g.fillStyle = '#2B3A33'; rr(g, x - 200, y, 400, 220, 14); g.fill(); g.fillStyle = '#111'; g.fillRect(x - 170, y - 6, 340, 14); txt(g, 'SHRED', x, y + 120, 34, { color: LIME, align: 'center', wt: 900, ls: 4 });
  const cy = lerp(y - 220, y + 40, eio(clamp(k))); if (k < 1) { g.save(); g.beginPath(); g.rect(x - 300, y - 400, 600, 400); g.clip(); lift(g, 8, 0.4); g.fillStyle = CRM; rr(g, x - 160, cy - 110, 320, 130, 8); g.fill(); flat(g);
    txt(g, 'Database', x, cy - 70, 32, { color: INK, align: 'center', wt: 900 }); txt(g, 'problem?', x, cy - 28, 32, { color: INK, align: 'center', wt: 900 }); g.restore(); }
  const st = clamp(k * 1.3 - 0.2); if (st > 0) for (let i = 0; i < 9; i++) { const sx = x - 150 + i * 37, len = 40 + st * 160 + (i % 3) * 20; g.fillStyle = CRM; g.save(); g.translate(sx, y + 220); g.rotate(Math.sin(t * 3 + i) * 0.05); g.fillRect(-12, 0, 24, len); g.restore(); } }
function clock(g, x, y, hh) { g.fillStyle = CRM; g.beginPath(); g.arc(x, y, 120, 0, TAU); g.fill(); g.strokeStyle = '#2B3A33'; g.lineWidth = 12; g.stroke();
  const a = (hh / 12) * TAU - Math.PI / 2, m = (hh % 1) * TAU - Math.PI / 2; g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 60, y + Math.sin(a) * 60); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(m) * 90, y + Math.sin(m) * 90); g.stroke(); }
function rollers(g, x0, x1, y, t, run) { g.fillStyle = STEEL; g.fillRect(x0, y, x1 - x0, 26); for (let x = x0 + 20; x < x1; x += 60) { g.fillStyle = '#56655C'; g.beginPath(); g.arc(x, y + 13, 16, 0, TAU); g.fill(); g.strokeStyle = '#2A332E'; g.lineWidth = 3; const a = run ? t * 8 : 0; g.beginPath(); g.moveTo(x, y + 13); g.lineTo(x + Math.cos(a) * 14, y + 13 + Math.sin(a) * 14); g.stroke(); } }
function truck(g, x, y, label, col, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; lift(g, 14, 0.45); g.fillStyle = col; rr(g, x - 300, y - 300, 440, 300, 10); g.fill(); g.fillStyle = '#26302B'; rr(g, x + 140, y - 210, 170, 210, 16); g.fill(); flat(g);
  g.fillStyle = '#9CC9E0'; g.fillRect(x + 175, y - 190, 100, 70); [x - 200, x + 220].forEach(wx => { g.fillStyle = '#111'; g.beginPath(); g.arc(wx, y + 10, 50, 0, TAU); g.fill(); g.fillStyle = '#777'; g.beginPath(); g.arc(wx, y + 10, 20, 0, TAU); g.fill(); });
  txt(g, label, x - 80, y - 150, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
const KW = /^(IF|OR|ELSE\.|ENDIF\.|CALL|FUNCTION|EXPORTING|line_exists\()$/;
function codeCard(g, x, y, lines, o = {}) { const w = o.w || 940, h = 70 + lines.length * 52; g.save(); g.translate(x, y); lift(g, 14, 0.45); g.fillStyle = '#0E1A14'; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g); g.strokeStyle = 'rgba(183,243,74,0.5)'; g.lineWidth = 3; g.stroke();
  lines.forEach((l, i) => { const yy = -h / 2 + 60 + i * 52, hot = o.hot ? o.hot(i) : 0; g.font = `700 ${o.px || 27}px JBMono`;
    if (hot > 0) hazard(g, -w / 2 + 14, yy - 26, w - 28, 52, hot, o.t);
    let xx = -w / 2 + 30; l.split(/(\s+)/).forEach(tk => { const col = tk.startsWith("'") ? SOD : KW.test(tk) ? '#7FC8FF' : tk.includes('abap_true') ? LIME : CRM; txt(g, tk, xx, yy, o.px || 27, { color: col, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); });
  g.restore(); }
function hazard(g, x, y, w, h, k, t) {   // lime hazard-stripe bracket that blinks
  const on = (Math.floor((t || 0) * 4) % 2 === 0) ? 1 : 0.55; g.save(); g.globalAlpha = clamp(k) * on; g.beginPath(); g.rect(x - 10, y - 6, w + 20, h + 12); g.rect(x, y, w, h); g.clip('evenodd');
  for (let i = -h; i < w + h; i += 28) { g.fillStyle = i % 56 === 0 ? LIME : '#1A1A1A'; g.beginPath(); g.moveTo(x + i, y - 8); g.lineTo(x + i + 14, y - 8); g.lineTo(x + i + 14 - h, y + h + 8); g.lineTo(x + i - h, y + h + 8); g.fill(); } g.restore(); }

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // stencil spray: a nozzle sweeps each line, letters appear with a speckled edge
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.18, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 46, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(8,18,13,0.9)'; rr(g, x0, y0, bw, bh, 8); g.fill();
  lines.forEach((l, i) => { const k = seg(t, t0 + i * 0.28, t0 + i * 0.28 + 0.4), lw = g.measureText(l).width, lx = CX - lw / 2, yy = y0 + 23 + lh * (i + 0.5), edge = lx + eo(k) * (lw + 40) - 20;
    g.save(); g.beginPath(); g.rect(lx - 20, yy - lh / 2, Math.max(0, edge - lx + 20), lh); g.clip(); let x = lx; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? LIME : CRM, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore();
    if (k > 0 && k < 1) { g.fillStyle = 'rgba(243,237,224,0.5)'; for (let j = 0; j < 22; j++) { const sx = edge + ((j * 37) % 30) - 10, sy = yy - lh / 2 + ((j * 53 + Math.floor(t * 30) * 7) % lh); g.fillRect(sx, sy, 4, 4); }
      g.fillStyle = '#3A3A3A'; rr(g, edge - 18, yy - lh / 2 - 50, 36, 60, 8); g.fill(); g.fillStyle = SOD; g.fillRect(edge - 6, yy - lh / 2 + 6, 12, 10); } }); g.restore(); }
function label(g, x, y, plain, term, a, rot = 0) {   // shipping label: barcode, plain meaning big, term small
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 170, k = back(clamp(a * 1.5), 1.2); g.scale(k, k);
  lift(g, 10, 0.4); g.fillStyle = CRM; rr(g, -w / 2, -60, w, 120, 6); g.fill(); flat(g); g.fillStyle = INK; for (let i = 0; i < 18; i++) g.fillRect(-w / 2 + 20 + i * 5, -40, i % 3 ? 2 : 4, 80);
  txt(g, plain, -w / 2 + 130, -18, 40, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 130, 30, 26, { color: '#3D6B12', wt: 800, fam: 'JBMono' }); g.restore(); }
function bubble(g, x, y, s, a, w = 760, tail = 1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, LIME, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(8,18,13,0.92)'; rr(g, x - 235, y - 70, 470, 140, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 24 + i * 48, i ? 26 : 34, { color: i ? CRM : col, align: 'center', wt: 900 })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -300, dolly: -0.05 }], [C.s2 - 0.2, { x: 0, y: -260, dolly: 0.06 }, 'lin'],
    [C.s2 + 1.0, { x: MON + 140, y: -220, dolly: -0.1, rot: -0.01 }, 'io'], [C.s3 - 0.2, { x: MON + 160, y: -220, dolly: -0.07, rot: -0.01 }, 'lin'],
    [C.s3 + 1.1, { x: JR, y: -340, dolly: -0.15, rot: 0 }, 'io'], [C.s4 - 0.2, { x: JR + 40, y: -320, dolly: -0.1 }, 'lin'],
    [C.s4 + 1.1, { x: STG, y: -260, dolly: -0.2 }, 'o'], [C.s5 - 0.2, { x: STG + 30, y: -240, dolly: -0.14 }, 'lin'],
    [C.s5 + 1.0, { x: PAL, y: -180, dolly: 0.06, rot: 0.012 }, 'io'], [C.s6 - 0.2, { x: PAL, y: -180, dolly: 0.1, rot: 0.012 }, 'lin'],
    [C.s6 + 1.1, { x: GATE, y: -420, dolly: -0.06, rot: 0 }, 'i'], [C.s7 - 0.2, { x: GATE, y: -400, dolly: -0.02 }, 'lin'],
    [C.s7 + 1.0, { x: SHELF, y: -260, dolly: -0.22 }, 'io'], [C.s8 - 0.2, { x: SHELF, y: -260, dolly: -0.2 }, 'lin'],
    [C.s8 + 1.8, { x: 2900, y: -900, dolly: -1.75 }, 'io'], [C.end, { x: 2900, y: -920, dolly: -1.8 }]];
  const cam = camAt(keys, t);
  g.fillStyle = FOR; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 200, r: 1500, warm: 'rgba(240,170,90,0.12)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#0B1812'; g2.fillRect(-4000, -2800, 14000, 3400); g2.fillStyle = 'rgba(240,160,64,0.08)'; for (let x = -4000; x < 10000; x += 900) g2.fillRect(x, -2800, 300, 3400); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { dock(g2); [-600, 1700, 4300, 6900].forEach(x => sodium(g2, x));
    // hook bay: shutter, labelled parcel on rollers, the empty VBAK shelf
    g2.fillStyle = STEEL; g2.fillRect(-560, -1000, 520, FL + 1000); g2.strokeStyle = '#2A332E'; g2.lineWidth = 4; for (let y = -980; y < FL; y += 40) { g2.beginPath(); g2.moveTo(-560, y); g2.lineTo(-40, y); g2.stroke(); }
    txt(g2, 'TRUCK BAY', -300, -900, 34, { color: SOD, align: 'center', wt: 900, ls: 4 });
    rollers(g2, -60, 700, FL - 130, t, t < C.s2); parcel(g2, 330, FL - 130, 380, 300, ['12345', 'saved'], { col: '#2B6E1A', px: 36 }); shelf(g2, 560 + 400, 'VBAK', 0, false);
    // monitor bay
    monitor(g2, MON, -420, t > C.notW ? seg(t, C.notW, C.notW + 0.4) : 0);
    // junior desk: RETURN board + shredder
    board(g2, JR, -760, [['S', 'Standard Order 12345 has been saved']], t > C.s3 ? seg(t, C.s3 + 0.4, C.s3 + 0.9) : 0);
    shredder(g2, JR + 300, -60, t > C.shredW ? seg(t, C.shredW, C.shredW + 1.0) : 0, t);
    // staging line + clock: closing time, the floor tips, parcels slide away (rollback)
    clock(g2, STG + 360, -780, 5.5 + (t > C.s4 ? seg(t, C.closeW - 1.2, C.closeW) * 0.5 : 0) + 0.0);
    txt(g2, 'STAGING  (not shipped yet)', STG - 120, -580, 32, { color: LIME, align: 'center', wt: 900, fam: 'JBMono' });
    const tip = t > C.closeW ? seg(t, C.closeW, C.closeW + 1.2) : 0; g2.save(); g2.translate(STG - 120, FL - 200); g2.rotate(tip * 0.28); rollers(g2, -480, 480, 0, t, false);
    [-320, 0, 320].forEach((dx, i) => { const sl = ei_(clamp(tip * 1.3 - i * 0.1)); parcel(g2, dx + sl * 900, 0 + sl * 120, 220, 220, [['12345', '12346', '12347'][i]], { a: 1 - sl, rot: sl * 0.4, px: 28 }); }); g2.restore();
    if (tip > 0) { g2.save(); g2.globalAlpha = seg(t, C.closeW + 0.3, C.closeW + 0.7); txt(g2, 'program ends = all rolled back', STG - 120, -480, 34, { color: RED, align: 'center', wt: 900 }); g2.restore(); }
    truck(g2, STG - 900, FL - 40, 'COMMIT', '#4A5A52', t > C.s4 && t < C.closeW ? 0.25 : 0);
    // pallet: create + change strapped together
    g2.fillStyle = '#8A6A3A'; g2.fillRect(PAL - 380, FL - 60, 760, 60); const pk = t > C.s5 ? seg(t, C.s5 + 0.3, C.s5 + 1.0) : 0;
    parcel(g2, lerp(PAL - 1100, PAL - 180, eo(pk)), FL - 60, 320, 280, ['CREATE', 'order'], { px: 32 }); parcel(g2, lerp(PAL + 1100, PAL + 180, eo(clamp(pk * 1.2 - 0.1))), FL - 60, 320, 280, ['CHANGE', 'order'], { px: 32 });
    const strap = t > C.bothW ? seg(t, C.bothW, C.bothW + 0.5) : 0; if (strap > 0) { g2.fillStyle = LIME; g2.fillRect(PAL - 360, FL - 220, 720 * strap, 22); g2.fillRect(PAL - 360, FL - 120, 720 * strap, 22); }
    if (strap >= 1) txt(g2, 'both, or neither', PAL, -330, 44, { color: LIME, align: 'center', wt: 900 });
    // gate: check RETURN, two lanes
    codeCard(g2, GATE, -660, ["IF line_exists( lt_return[ type = 'E' ] )", "OR line_exists( lt_return[ type = 'A' ] ).", "  CALL FUNCTION 'BAPI_TRANSACTION_ROLLBACK'.", 'ELSE.', "  CALL FUNCTION 'BAPI_TRANSACTION_COMMIT'", '    EXPORTING wait = abap_true.', 'ENDIF.'],
      { t, px: 26, hot: i => (i < 2 && t > C.eaW && t < C.commitW ? 1 : 0) || (i === 4 && t > C.commitW ? 1 : 0) || (i === 2 && t > C.rbW ? 0.8 : 0) });
    const tk = t > C.commitW ? seg(t, C.commitW, C.commitW + 1.4) : 0; truck(g2, lerp(GATE - 900, GATE + 150, eio(tk)), FL - 40, 'COMMIT', LIME, t > C.commitW ? 1 : 0);
    // shelf with WAIT
    shelf(g2, SHELF, 'VBAK', t > C.s7 ? (t > C.waitW ? seg(t, C.waitW + 0.5, C.waitW + 1.0) : seg(t, C.noWaitW + 1.2, C.noWaitW + 1.8)) : 0, false);
    if (t > C.noWaitW) { const k = seg(t, C.noWaitW, C.noWaitW + 0.8), ok = t > C.waitW; g2.save(); g2.globalAlpha = clamp(k * 2) * (ok ? 0.0 : 1); parcel(g2, SHELF - 420, 60, 240, 160, ['next step'], { px: 28 }); txt(g2, 'Order 12345 not found', SHELF - 300, -860, 32, { color: RED, align: 'center', wt: 900 }); g2.restore(); }
    // characters: the client (asker) and the junior
    actor(g2, MON + 560, FL - 170, 1.3, t, 'boss', SEED(), { pose: t < C.s3 && t > C.s2 ? 'point' : t > C.s8 ? 'cheer' : 'cross', mood: t > C.s8 ? 'happy' : t > C.s2 ? 'angry' : 'neutral', look: -1 });
    actor(g2, JR - 330, FL - 170, 1.3, t, 'intern', SEED() + 'j', { pose: t < C.shredW ? 'point' : t < C.s5 ? 'facepalm' : 'stand', mood: t > C.shredW && t < C.s6 ? 'sweat' : t > C.s8 ? 'happy' : 'think', look: 1 });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(200,150,90,0.85)'; [[-800, 1150], [2000, 1250], [4600, 1180], [7000, 1220]].forEach(([x, y]) => { rr(g2, x - 220, y, 440, 300, 10); g2.fill(); }); }, { dof: 0.7 });   // foreground parcels, blurred
  // ───── screen layer ─────
  if (t < C.s2) { label(g, CX, 220, 'Client says:', 'scenario · interface', 1, -0.02); headline(g, ['Order 12345 saved.', "VA03 can't find it."], 340, 74, t, 0.0, ['saved', "can't"]); }
  else if (t < C.s3) { headline(g, ['Where did', 'the order go?'], 240, 76, t, C.s2, ['go']); bubble(g, CX - 60, 1120, 'BAPI said saved. Where is it?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 760, 1); }
  else if (t < C.s4) { headline(g, ['The junior checks', 'the RETURN table'], 240, 72, t, C.s3, ['return']); label(g, CX, 1330, 'Type S = success, no errors', 'lt_return-type', seg(t, C.typeW - 0.1, C.typeW + 0.4), 0.01); }
  else if (t < C.s5) { headline(g, ['Packed.', 'Never shipped.'], 240, 82, t, C.s4, ['never']); label(g, CX, 1330, 'Save it all now', 'COMMIT WORK', seg(t, C.commitTermW - 0.1, C.commitTermW + 0.4), -0.01); }
  else if (t < C.s6) { headline(g, ['Why no', 'auto-commit?'], 240, 80, t, C.s5, ['why']); label(g, CX, 1330, 'Steps saved together, or not at all', 'one LUW (logical unit of work)', seg(t, C.luwW - 0.1, C.luwW + 0.4), 0.01); }
  else if (t < C.s7) { headline(g, ['The fix'], 260, 84, t, C.s6, ['fix']); vs(g, 1330, seg(t, C.commitW - 0.1, C.commitW + 0.4), ['E or A', 'ROLLBACK'], ['no errors', 'COMMIT']); }
  else if (t < C.s8) { headline(g, ["Don't skip", 'wait = X'], 240, 82, t, C.s7, ['wait']); vs(g, 1330, seg(t, C.waitW - 0.1, C.waitW + 0.4), ['no WAIT', 'next step: not found'], ['WAIT = X', 'saved, then next step']); }
  else { headline(g, ['Success message', '+ no commit = no order'], 240, 70, t, C.s8, ['commit']);
    chip(g, 1180, 'Which BAPI saves it all? Comment its name', seg(t, C.cmW - 0.1, C.cmW + 0.4), LIME, INK, 31);
    chip(g, 1290, 'Send this to the developer who owns your interfaces', seg(t, C.sendW - 0.1, C.sendW + 0.4), CRM, INK, 27); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
const ei_ = x => x * x;
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.notW = Math.max(s.t0 + 1.5, K(s, 'exist', 0.6)); return [['pop', s.t0 + 0.2], ['error', C.notW]]; }),
  junior: S(3, s => { C.typeW = K(s, 'type', 0.3); C.shredW = Math.max(C.typeW + 1.2, K(s, 'blames', 0.65, C.typeW)); return [['tick', C.typeW], ['glitch', C.shredW + 0.2]]; }),
  term: S(4, s => { C.commitTermW = K(s, 'commit', 0.55); C.closeW = Math.max(s.t0 + 1.6, K(s, 'shift', 0.35)); return [['tick', s.t0 + 0.3], ['error', C.closeW + 0.3], ['land', C.commitTermW]]; }),
  why: S(5, s => { C.bothW = K(s, 'both', 0.5); C.luwW = Math.max(C.bothW + 0.6, K(s, 'unit', 0.8, C.bothW)); return [['land', s.t0 + 1.0], ['snap', C.bothW], ['tick', C.luwW]]; }),
  fix: S(6, s => { C.eaW = K(s, 'type', 0.25); C.commitW = Math.max(C.eaW + 1.2, K(s, 'commit', 0.6, C.eaW)); C.rbW = Math.max(C.commitW + 0.8, K(s, 'rollback', 0.85, C.commitW)); return [['tick', C.eaW], ['land', C.commitW], ['tick', C.rbW]]; }),
  wait: S(7, s => { C.noWaitW = Math.max(s.t0 + 0.8, K(s, 'without', 0.35)); C.waitW = Math.max(C.noWaitW + 2.4, K(s, 'with', 0.75, C.noWaitW + 1.0)); return [['error', C.noWaitW + 0.6], ['snap', C.waitW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
