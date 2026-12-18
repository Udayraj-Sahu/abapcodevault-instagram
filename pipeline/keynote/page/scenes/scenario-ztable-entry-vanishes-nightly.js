// Real project scenario: a Z table entry vanishes every night (cinematic engine, 19 Dec 2026)
// CREATIVE DIRECTION: "CCTV in the night storeroom". The custom table is a steel storeroom shelf of labelled boxes
// (rows). The finance lead puts a box on it every evening (cost center 1000 / approver Priya); every morning the slot is
// empty. Break: the junior asks the day staff (where-used list): 3 programs, none deletes, the cards switch off like an
// old CRT. Name: the senior switches on a CCTV camera above the shelf = table logging (SE11 technical settings, Log
// Changes; Basis: rec/client). Replay on the monitor = SCU3: deleted 01:30 by BATCH_NIGHT. A batch user at night = a
// job: SM37 on the board by the back door, a nightly purge program with DELETE FROM (lv_table) over a list of tables,
// and ours is on the list. Experienced layer: a table name in a variable is invisible to the where-used list; logging
// slows mass changes, so keep it on small config tables.
// Motion: headline = CCTV TIMESTAMP OVERLAY types the text in white mono with a blinking red REC dot; wrong = the
// where-used cards fill with TV STATIC and collapse to a thin white line (CRT off); entrance = boxes slide onto the shelf
// on ROLLERS; emphasis = a CCTV ZOOM FRAME with corner brackets snaps tight; labels = brown EVIDENCE TAGS on a string;
// numbers = green PHOSPHOR digits of the replay clock roll forward to 01:30.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WALL = '#2A1712', WALL2 = '#341D16', BOX = '#B07A4A', BOX2 = '#94643A', MINT = '#2EE6A6', RED = '#E4483C', PHOS = '#7CFFB0', PALE = '#D8E8DF', STEEL = '#7D8A90', INK = '#17110E', TAGC = '#A9773F';
const C = {}, TAU = Math.PI * 2;
const FL = 420, SX = 0, DOOR = -1150, DESK = -2250, CAMX = 260, CAMY = -900, MON = 1350, BOARD = 2450;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 's6';
const LV = [-420, -130, 160];   // shelf level y (box bottoms)

// ───────── world ─────────
function wall(g) { g.fillStyle = WALL; g.fillRect(-3600, -1800, 8000, FL + 1800); g.fillStyle = WALL2; for (let x = -3600; x < 4400; x += 220) g.fillRect(x, -1800, 8, FL + 1800);
  g.fillStyle = 'rgba(190,220,255,0.10)'; g.beginPath(); g.moveTo(-500, -1300); g.lineTo(-200, -1300); g.lineTo(600, FL); g.lineTo(-100, FL); g.fill();   // moonlight shaft
  g.fillStyle = '#1B2A3A'; rr(g, -520, -1420, 340, 150, 8); g.fill(); g.fillStyle = 'rgba(200,225,255,0.5)'; g.beginPath(); g.arc(-300, -1360, 28, 0, TAU); g.fill(); }
function floor(g) { g.fillStyle = '#1A0F0B'; g.fillRect(-3600, FL, 8000, 1600); g.strokeStyle = 'rgba(255,255,255,0.04)'; g.lineWidth = 2; for (let x = -3600; x < 4400; x += 300) { g.beginPath(); g.moveTo(x, FL); g.lineTo(x - 200, FL + 1600); g.stroke(); } }
function shelf(g) { g.fillStyle = STEEL; [-470, 470].forEach(x => g.fillRect(SX + x - 14, -720, 28, FL + 720)); LV.forEach(y => { lift(g, 6, 0.4); g.fillStyle = '#9AA6AC'; g.fillRect(SX - 490, y, 980, 22); flat(g); }); }
function box(g, x, y, label, o = {}) { const w = o.w || 240, h = o.h || 180; g.save(); g.globalAlpha = o.a ?? 1; g.translate(x, y); lift(g, 10, 0.45); g.fillStyle = o.hot ? '#C88A50' : BOX; rr(g, -w / 2, -h, w, h, 6); g.fill(); flat(g);
  g.fillStyle = BOX2; g.fillRect(-w / 2, -h, w, 26); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(-10, -h, 20, h);
  g.fillStyle = '#F4EFE6'; rr(g, -w / 2 + 18, -h + 46, w - 36, o.big ? 100 : 62, 4); g.fill(); txt(g, label, 0, -h + (o.big ? 80 : 77), o.big ? 28 : 24, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  if (o.big) txt(g, o.sub, 0, -h + 122, 22, { color: '#555', align: 'center', wt: 800 });
  if (o.roll) { g.fillStyle = '#333'; [-w / 2 + 30, w / 2 - 30].forEach(rx => { g.beginPath(); g.arc(rx, 6, 10, 0, TAU); g.fill(); }); } g.restore(); }
function dust(g, x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = a * 0.6; g.setLineDash([12, 10]); g.strokeStyle = PALE; g.lineWidth = 4; rr(g, x - 140, y - 200, 280, 200, 6); g.stroke(); g.restore(); }
function door(g) { g.fillStyle = '#1E120E'; rr(g, DOOR - 200, -600, 400, FL + 600, 10); g.fill(); g.fillStyle = 'rgba(255,220,160,0.18)'; g.fillRect(DOOR - 180, -580, 360, FL + 580); g.fillStyle = '#C9A24A'; g.beginPath(); g.arc(DOOR + 150, -60, 14, 0, TAU); g.fill(); }
function desk(g, x) { lift(g, 8, 0.35); g.fillStyle = '#4B2E22'; g.fillRect(x - 330, 120, 660, 30); flat(g); g.fillStyle = '#3A231A'; g.fillRect(x - 310, 150, 30, FL - 150); g.fillRect(x + 280, 150, 30, FL - 150); }
function prog(g, x, y, name, what, k, off) {   // where-used result card; off 0..1 = static + CRT collapse
  if (k <= 0) return; g.save(); g.translate(x, y); g.globalAlpha = clamp(k * 3); const sy = off > 0.5 ? Math.max(0.02, 1 - (off - 0.5) * 2) : 1; g.scale(off > 0.8 ? 1 - (off - 0.8) * 4 : 1, sy);
  lift(g, 10, 0.4); g.fillStyle = '#F4EFE6'; rr(g, -230, -70, 460, 140, 10); g.fill(); flat(g); txt(g, name, -205, -24, 30, { color: INK, wt: 900, fam: 'JBMono' }); txt(g, what, -205, 28, 26, { color: '#2F7D55', wt: 800, fam: 'JBMono' });
  if (off > 0) { let s = Math.floor(off * 40) * 97 + x; for (let i = 0; i < 160; i++) { s = (s * 16807) % 2147483647; g.fillStyle = `rgba(${s % 2 ? 240 : 30},${s % 2 ? 240 : 30},${s % 2 ? 240 : 30},${clamp(off * 2)})`; g.fillRect(-230 + (s % 460), -70 + ((s >> 4) % 140), 12, 6); } }
  g.restore(); }
function camera(g, on, t) { g.save(); g.translate(CAMX, CAMY); g.fillStyle = '#3A3F44'; g.fillRect(-12, -300, 24, 300); g.rotate(0.35); lift(g, 10, 0.4); g.fillStyle = '#E4E8EA'; rr(g, -120, -50, 220, 100, 18); g.fill(); flat(g);
  g.fillStyle = '#20262A'; g.beginPath(); g.arc(100, 0, 46, 0, TAU); g.fill(); g.fillStyle = '#4A6C88'; g.beginPath(); g.arc(100, 0, 26, 0, TAU); g.fill();
  g.fillStyle = on && Math.floor(t * 2) % 2 === 0 ? RED : '#5A2A26'; g.beginPath(); g.arc(-80, -20, 12, 0, TAU); g.fill(); g.restore();
  if (on) { g.save(); g.globalAlpha = 0.12; g.fillStyle = MINT; g.beginPath(); g.moveTo(CAMX + 90, CAMY + 40); g.lineTo(SX - 520, FL); g.lineTo(SX + 520, FL); g.closePath(); g.fill(); g.restore(); } }
function monitor(g, t, k) {   // CCTV replay of the shelf (SCU3), phosphor clock rolls to 01:30
  g.save(); g.translate(MON, -250); lift(g, 14, 0.45); g.fillStyle = '#2B2F33'; rr(g, -320, -250, 640, 470, 24); g.fill(); flat(g); g.fillStyle = '#071A10'; rr(g, -290, -220, 580, 400, 16); g.fill();
  g.fillStyle = '#2B2F33'; g.fillRect(-60, 220, 120, 120); g.fillRect(-180, 330, 360, 26);
  if (k > 0) { g.beginPath(); rr(g, -290, -220, 580, 400, 16); g.clip(); g.strokeStyle = 'rgba(124,255,176,0.5)'; g.lineWidth = 4; [-120, -10, 100].forEach(y => { g.beginPath(); g.moveTo(-200, y); g.lineTo(200, y); g.stroke(); });
    const sweep = seg(k, 0.35, 0.8); g.fillStyle = `rgba(124,255,176,${0.6 * (1 - sweep)})`; g.fillRect(-60, -80, 120, 70);   // the box on the replay
    const fx = lerp(-260, 220, seg(k, 0.15, 0.95)); g.fillStyle = 'rgba(124,255,176,0.8)'; g.beginPath(); g.arc(fx, -50, 18, 0, TAU); g.fill(); g.fillRect(fx - 16, -30, 32, 70); g.fillRect(fx + 14, 10, 50, 8);   // the night cleaner
    const mins = Math.floor(lerp(1 * 60 + 12, 1 * 60 + 30, eo(seg(k, 0, 0.6)))); const clock = `0${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}:${String(Math.floor(t * 7) % 60).padStart(2, '0')}`;
    txt(g, clock, 270, -190, 34, { color: PHOS, align: 'right', wt: 800, fam: 'JBMono' }); txt(g, 'CAM 03 · ZFI_APPROVER', -270, -190, 22, { color: PHOS, wt: 800, fam: 'JBMono' });
    for (let y = -220; y < 180; y += 6) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(-290, y, 580, 2); } }
  g.restore(); }
function board(g, k, hl) { g.save(); g.translate(BOARD, -300); lift(g, 12, 0.4); g.fillStyle = '#E9E4D8'; rr(g, -360, -260, 720, 520, 12); g.fill(); flat(g);
  g.fillStyle = '#2C3E50'; rr(g, -360, -260, 720, 66, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, 'SM37 · JOBS · USER BATCH_NIGHT', -330, -226, 26, { color: '#fff', wt: 900, ls: 1 });
  [['ZFI_LOG_ARCHIVE', '23:00'], ['ZFI_NIGHT_PURGE', '01:30'], ['ZSD_STATS', '03:00']].forEach(([n, tm], i) => { const y = -130 + i * 90, a = clamp(k * 3 - i * 0.5); if (a <= 0) return; g.globalAlpha = a;
    if (i === 1 && hl) { g.fillStyle = 'rgba(228,72,60,0.2)'; g.fillRect(-350, y - 36, 700, 72); } txt(g, n, -330, y, 30, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, tm, 200, y, 30, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, '✓', 320, y, 30, { color: '#2F7D55', align: 'center', wt: 900 }); g.globalAlpha = 1; });
  g.restore(); g.fillStyle = '#1E120E'; rr(g, BOARD + 480, -620, 380, FL + 620, 10); g.fill(); txt(g, 'BACK DOOR', BOARD + 670, -660, 26, { color: '#6E5548', align: 'center', wt: 900, ls: 3 }); }

// ───────── screen kit ─────────
function overlay(g, lines, y0, t, t0, hot = []) {   // CCTV timestamp overlay: REC dot + typed white mono headline
  g.save(); const px = 64, lh = 80; g.fillStyle = 'rgba(0,0,0,0.55)'; rr(g, 50, y0 - 70, 980, 80 + lines.length * lh, 14); g.fill();
  if (Math.floor(t * 2) % 2 === 0) { g.fillStyle = RED; g.beginPath(); g.arc(92, y0 - 34, 14, 0, TAU); g.fill(); } txt(g, 'REC  CAM 03  19-12-2026', 120, y0 - 33, 26, { color: PALE, wt: 800, fam: 'JBMono' });
  const total = lines.join('').length, n = Math.floor(clamp((t - t0) / 0.9) * total); let used = 0;
  lines.forEach((l, i) => { const show = l.slice(0, Math.max(0, n - used)); used += l.length; let x = 84; const y = y0 + 40 + i * lh; g.font = `800 ${px}px JBMono`;
    show.split(/(\s+)/).forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, y, px, { color: on ? MINT : '#FFFFFF', fam: 'JBMono', wt: 800 }); x += g.measureText(w).width; });
    if (n - (used - l.length) > 0 && n < used && Math.floor(t * 4) % 2) { g.fillStyle = '#fff'; g.fillRect(x + 4, y - 30, 30, 60); } });
  g.restore(); }
function evid(g, x, y, plain, term, a, t, rot = 0, band = MINT) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot + Math.sin(t * 2 + x) * 0.02 * (1 - clamp(a))); g.globalAlpha = clamp(a * 3);
  g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 110; lift(g, 10, 0.4); g.fillStyle = TAGC;
  g.beginPath(); g.moveTo(-w / 2 + 40, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, 116); g.lineTo(-w / 2 + 40, 116); g.lineTo(-w / 2, 58); g.closePath(); g.fill(); flat(g);
  g.strokeStyle = '#E8D5B5'; g.lineWidth = 3; g.beginPath(); g.arc(-w / 2 + 30, 58, 10, 0, TAU); g.stroke(); g.fillStyle = band; g.fillRect(w / 2 - 14, 0, 14, 116);
  txt(g, plain, -w / 2 + 62, 40, 40, { color: '#1A0F08', wt: 900 }); txt(g, term, -w / 2 + 62, 86, 26, { color: '#FFF3DC', wt: 800, fam: 'JBMono' }); g.restore(); }
function zoom(g, x, y, w, h, k) { if (k <= 0 || k >= 1) return; const s = 1.5 - 0.5 * eo(clamp(k * 2.5)); g.save(); g.globalAlpha = 1 - seg(k, 0.7, 1); g.strokeStyle = MINT; g.lineWidth = 7; const ww = w * s / 2, hh = h * s / 2, c = 46;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { g.beginPath(); g.moveTo(x + a * ww, y + b * hh - b * c); g.lineTo(x + a * ww, y + b * hh); g.lineTo(x + a * ww - a * c, y + b * hh); g.stroke(); }); g.restore(); }
function panel(g, y, title, rows, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 50, h = 74 + rows.length * lh; g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 2))) * 40);
  lift(g, 16, 0.45); g.fillStyle = '#0F1513'; rr(g, x, y, w, h, 14); g.fill(); flat(g); g.fillStyle = o.band || MINT; rr(g, x, y, w, 50, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, x + 24, y + 26, 25, { color: INK, wt: 900, ls: 1.5 });
  rows.forEach((r, i) => { const yy = y + 84 + i * lh; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(46,230,166,0.2)'; g.fillRect(x + 10, yy - 22, w - 20, 44); } const ra = o.reveal ? o.reveal(i) : 1; if (ra <= 0) return; g.globalAlpha = clamp(a * 3) * ra;
    txt(g, r, x + 24, yy, 29, { color: r.startsWith('[x]') ? MINT : r.includes('DELETE') ? '#FF9A8A' : '#E6EFEA', wt: 700, fam: 'JBMono' }); g.globalAlpha = clamp(a * 3); });
  g.restore(); }
function bubble(g, x, y, s, a, w = 560) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 60, 52); g.lineTo(-w / 2 + 14, 112); g.lineTo(-w / 2 + 130, 56); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: SX, y: -160, dolly: -0.04 }], [C.s2 - 0.2, { x: SX, y: -160, dolly: 0 }, 'lin'],
    [C.s2 + 0.8, { x: DOOR + 350, y: -60, dolly: 0.1, rot: 0.014 }, 'o'], [C.goneW - 0.6, { x: DOOR + 420, y: -60, dolly: 0.08, rot: 0.01 }, 'lin'],
    [C.goneW + 0.4, { x: SX, y: -160, dolly: 0.02 }, 'o'], [C.s3 - 0.2, { x: SX, y: -160, dolly: 0.03 }, 'lin'],
    [C.s3 + 1.0, { x: DESK, y: -80, dolly: -0.1 }, 'io'], [C.s4 - 0.2, { x: DESK + 40, y: -80, dolly: -0.1 }, 'lin'],
    [C.s4 + 1.2, { x: CAMX, y: -560, dolly: 0.05 }, 'io'], [C.s5 - 0.2, { x: CAMX + 30, y: -540, dolly: 0.04 }, 'lin'],
    [C.s5 + 0.8, { x: MON, y: -60, dolly: 0.22 }, 'i'], [C.s6 - 0.2, { x: MON, y: -60, dolly: 0.24 }, 'lin'],
    [C.s6 + 1.0, { x: BOARD, y: -120, dolly: 0, rot: -0.01 }, 'io'], [C.s7 - 0.2, { x: BOARD + 20, y: -120, dolly: 0, rot: -0.006 }, 'lin'],
    [C.s7 + 1.0, { x: SX, y: -160, dolly: -0.25 }, 'o'], [C.s8 - 0.2, { x: SX + 40, y: -160, dolly: -0.27 }, 'lin'],
    [C.s8 + 1.6, { x: 300, y: -260, dolly: -0.8 }, 'io'], [C.end, { x: 320, y: -260, dolly: -0.82 }]];
  const cam = camAt(keys, t);
  g.fillStyle = WALL; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 200, r: 1500, warm: 'rgba(255,190,140,0.12)' });
  layer(g, cam, 1.9, g2 => wall(g2), { dof: 0.4 });
  const placed = t > C.s2 && t < C.goneW, restored = t > C.s7 + 0.6, goneA = t > C.goneW && !restored;
  layer(g, cam, 1, g2 => { floor(g2); door(g2); desk(g2, DESK); shelf(g2);
    // other rows (boxes) on the shelf
    [[-300, 0, 'CC 2000'], [0, 0, 'CC 3000'], [300, 0, 'CC 4000'], [-300, 1, 'CC 1100'], [300, 1, 'CC 5000'], [-300, 2, 'CC 6000'], [0, 2, 'CC 7000'], [300, 2, 'CC 8000']].forEach(([x, l, s]) => box(g2, SX + x, LV[l], s, { w: 230, h: 170 }));
    dust(g2, SX, LV[1], t < C.s2 ? 1 : goneA ? seg(t, C.goneW, C.goneW + 0.6) : 0);
    if (placed) { const rk = seg(t, C.addW - 0.2, C.addW + 0.8); box(g2, SX + lerp(-900, 0, eo(rk)), LV[1], 'CC 1000', { big: true, sub: 'approver Priya', w: 260, h: 200, hot: true, roll: rk < 1 }); }
    if (goneA && t < C.goneW + 0.5) box(g2, SX, LV[1] - 80 * seg(t, C.goneW, C.goneW + 0.5), 'CC 1000', { big: true, sub: 'approver Priya', w: 260, h: 200, a: 1 - seg(t, C.goneW, C.goneW + 0.5) });
    if (restored) box(g2, SX + lerp(900, 0, eo(seg(t, C.s7 + 0.6, C.s7 + 1.4))), LV[1], 'CC 1000', { big: true, sub: 'approver Priya', w: 260, h: 200, hot: true, roll: true });
    // junior's where-used cards
    if (t > C.s3) [['ZFI_APPROVE_UPD', 'SELECT only'], ['ZFI_REPORT', 'SELECT only'], ['ZFI_MAINT', 'INSERT · MODIFY']].forEach(([n, w], i) => prog(g2, DESK + (i - 1) * 40, -560 + i * 170, n, w, seg(t, C.wuW + i * 0.35, C.wuW + 0.4 + i * 0.35), seg(t, C.noneW + i * 0.15, C.noneW + 1.1 + i * 0.15)));
    camera(g2, t > C.tickW, t); monitor(g2, t, t > C.s5 ? seg(t, C.s5 + 0.4, C.delW + 0.6) : 0); board(g2, t > C.s6 ? seg(t, C.s6 + 0.6, C.s6 + 1.4) : 0, t > C.jobW);
    actor(g2, DOOR + 40, FL - 170, 1.2, t, 'accountant', SEED() + 'f', { pose: t > C.whoW && t < C.s3 ? 'shrug' : 'stand', mood: t > C.goneW && t < C.s3 ? 'angry' : 'neutral', look: 1 });
    actor(g2, DESK - 160, FL - 170, 1.15, t, 'intern', SEED() + 'j', { pose: t > C.noneW && t < C.s4 ? 'facepalm' : 'type', mood: t > C.noneW ? 'sweat' : 'think', look: 1 });
    actor(g2, MON - 520, FL - 170, 1.2, t, 'dev', SEED() + 's', { pose: t > C.s5 && t < C.s7 ? 'point' : t > C.s8 ? 'cheer' : 'cross', mood: t > C.s5 ? 'smug' : 'neutral', look: 1 });
  });
  layer(g, cam, 0.5, g2 => { g2.fillStyle = 'rgba(60,40,30,0.9)'; g2.fillRect(-2600, -1000, 160, 2200); g2.fillStyle = 'rgba(120,90,60,0.8)'; rr(g2, 2900, 500, 360, 260, 10); g2.fill(); }, { dof: 0.6 });
  if (goneA && t < C.s3) { g.save(); g.fillStyle = `rgba(10,20,40,${0.35 * (1 - seg(t, C.goneW + 0.8, C.s3))})`; g.fillRect(0, 0, W, H); g.restore(); }   // night falls
  // ───── screen layer ─────
  if (t < C.s2) overlay(g, ['Client says: our', 'entry vanishes', 'every night.'], 250, t, -2, ['vanishes']);
  else if (t < C.s3) { overlay(g, ['Evening: added.', 'Morning: gone.'], 250, t, C.s2, ['gone']); bubble(g, 640, 1120, "Who's deleting it?", seg(t, C.whoW - 0.2, C.whoW + 0.3)); }
  else if (t < C.s4) { overlay(g, ['Where-used:', '3 programs.'], 250, t, C.s3, ['3']);
    evid(g, CX, 1290, 'None of them deletes', 'where-used list = dead end', seg(t, C.noneW - 0.1, C.noneW + 0.5), t, 0.015, RED); }
  else if (t < C.s5) { overlay(g, ['Switch on', 'a camera.'], 250, t, C.s4, ['camera']);
    panel(g, 760, 'SE11 · ZFI_APPROVER · TECHNICAL SETTINGS', ['Data class      APPL2', 'Buffering       not allowed', '[x] Log Changes'], seg(t, C.se11W - 0.2, C.se11W + 0.3), { hl: i => i === 2 && t > C.tickW });
    zoom(g, 330, 1018, 420, 70, seg(t, C.tickW, C.tickW + 1.2));
    evid(g, CX, 1170, 'Every change written to a log', 'table logging (like CCTV)', seg(t, C.calledW - 0.1, C.calledW + 0.5), t, -0.015);
    chip(g, 1360, 'Basis: profile parameter rec/client', seg(t, C.recW - 0.1, C.recW + 0.4), '#E9E4D8', INK, 30); }
  else if (t < C.s6) { overlay(g, ['SCU3:', 'the replay.'], 250, t, C.s5, ['scu3']);
    panel(g, 1010, 'SCU3 · TABLE HISTORY · ZFI_APPROVER', ['19.12  01:30:12  BATCH_NIGHT', 'Delete   CC 1000 / PRIYA'], seg(t, C.delW - 0.1, C.delW + 0.3), { band: '#E9E4D8', hl: () => true });
    zoom(g, 540, 1095, 820, 60, seg(t, C.userW, C.userW + 1.2)); }
  else if (t < C.s7) { overlay(g, ['Batch user', 'at night = a job'], 250, t, C.s6, ['job']);
    panel(g, 1030, 'ZFI_NIGHT_PURGE', ['LOOP AT lt_purge INTO DATA(lv_tab).', '  DELETE FROM (lv_tab)', '    WHERE erdat < @lv_cutoff.', 'ENDLOOP.'], seg(t, C.varW - 0.4, C.varW), { band: RED, hl: i => i === 1 });
    evid(g, CX, 1300, 'Your table is on its list', 'lt_purge: ..., ZFI_APPROVER', seg(t, C.listW - 0.1, C.listW + 0.5), t, 0.01, RED); }
  else if (t < C.s8) { overlay(g, ['Invisible to', 'where-used.'], 250, t, C.s7, ['invisible']);
    evid(g, CX, 1040, "Can't see a name built at runtime", 'DELETE FROM (lv_tab)', seg(t, C.s7 + 0.3, C.s7 + 0.8), t, -0.015, RED);
    evid(g, CX, 1190, 'Fix: off the purge list', 'remove ZFI_APPROVER', seg(t, C.offW - 0.1, C.offW + 0.5), t, 0.01);
    evid(g, CX, 1340, 'Log small config tables only', 'logging slows mass changes', seg(t, C.smallW - 0.1, C.smallW + 0.5), t, -0.01, '#E9E4D8'); }
  else { overlay(g, ['Case closed.'], 250, t, C.s8, ['closed']);
    [['Where-used misses dynamic code', 'DELETE FROM (lv_tab)'], ['The log catches the delete', 'SE11 Log Changes'], ['The job list names the program', 'SM37']].forEach(([a, b], i) => evid(g, CX, 600 + i * 150, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), t, [0.012, -0.012, 0.008][i], [RED, MINT, '#E9E4D8'][i]));
    chip(g, 1130, 'Which T-code shows the table history?', seg(t, C.askQ - 0.1, C.askQ + 0.4), MINT, INK, 32);
    chip(g, 1240, 'Send this to a friend chasing a ghost delete', seg(t, C.sendW - 0.1, C.sendW + 0.4), '#E9E4D8', INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.addW = K(s, 'adds', 0.15); C.goneW = Math.max(C.addW + 2.5, K(s, 'gone', 0.7, C.addW)); C.whoW = Math.max(C.goneW + 0.4, K(s, 'who', 0.85, C.goneW)); return [['land', C.addW + 0.6], ['error', C.goneW], ['pop', C.whoW]]; }),
  junior: S(3, s => { C.wuW = K(s, 'where', 0.15); C.noneW = Math.max(C.wuW + 1.6, K(s, 'none', 0.6, C.wuW)); return [['tick', C.wuW], ['tick', C.wuW + 0.35], ['tick', C.wuW + 0.7], ['error', C.noneW]]; }),
  name: S(4, s => { C.se11W = K(s, 'technical', 0.25); C.tickW = Math.max(C.se11W + 0.5, K(s, 'tick', 0.35, C.se11W)); C.calledW = Math.max(C.tickW + 1.0, K(s, 'called', 0.65, C.tickW)); C.recW = Math.max(C.calledW + 1.0, K(s, 'parameter', 0.9, C.calledW)); return [['snap', C.tickW], ['land', C.calledW], ['pop', C.recW]]; }),
  log: S(5, s => { C.delW = K(s, 'deleted', 0.5); C.userW = Math.max(C.delW + 0.5, K(s, 'user', 0.8, C.delW)); return [['error', C.delW], ['tick', C.userW]]; }),
  job: S(6, s => { C.jobW = K(s, 'cleanup', 0.45); C.varW = Math.max(C.jobW + 0.6, K(s, 'variable', 0.7, C.jobW)); C.listW = Math.max(C.varW + 0.6, K(s, 'list', 0.92, C.varW)); return [['snap', C.jobW], ['land', C.varW], ['error', C.listW]]; }),
  fix: S(7, s => { C.offW = K(s, 'fix', 0.5); C.smallW = Math.max(C.offW + 1.0, K(s, 'small', 0.8, C.offW)); return [['land', s.t0 + 0.4], ['snap', C.offW], ['tick', C.smallW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['misses', 'catches', 'names'], 0.05, 0.35); C.askQ = K(s, 'which', 0.55, C.rc[2]); C.sendW = K(s, 'send', 0.85, C.askQ); return [...C.rc.map(c => ['tick', c]), ['pop', C.askQ], ['pop', C.sendW]]; }),
};
