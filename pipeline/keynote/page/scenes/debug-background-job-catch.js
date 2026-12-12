// Debugging & performance: debug a background job (cinematic engine, 12 Dec 2026)
// CREATIVE DIRECTION: "The 2 AM railway yard". A background job is a night train that runs with no passengers: you can't
// press F8 and ride along. SM37 is the departures board. Way 1 (job already failed): JDBG replays the trip with you on board,
// but the train really runs again. Way 2 (catch it running): a tiny endless loop is a RED SIGNAL that holds the train at the
// platform; from the signal box (SM50) you board it in the debugger, then flip the lever to green (lv_go = X) and ride along.
// Art: deep navy night yard, sodium-orange lamps, enamel station boards (white with navy border), rails in steel blue.
// Motion: headlines are a SPLIT-FLAP departures board (letters flip through before settling); the F8 keycap SHATTERS into
// shards; the train ROLLS IN from the tunnel; emphasis = a swinging LANTERN BEAM circle; labels = ENAMEL STATION BOARDS;
// numbers = a STATION CLOCK at 2 AM whose minute hand ticks.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const NAVY = '#07101F', NAVY2 = '#0E1C33', STEEL = '#5C7AA6', ENAM = '#F2F4F0', ORG = '#FF8A3D', RED = '#FF4D4D', GRN = '#3DDC84', INK = '#0A1222', MUTE = '#7F93B5', YEL = '#FFD166';
const C = {}, TAU = Math.PI * 2;
const FL = 380, BOARD = -1000, SIG = 120, BOX = 980, TUN = 2000;

// ───────── world ─────────
function sky(g, cam) { g.fillStyle = NAVY; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.7, g2 => { g2.fillStyle = NAVY2; for (let i = -10; i < 12; i++) { const h = 300 + (i * 151 % 500); g2.fillRect(i * 320, FL - 120 - h, 240, h); }
    g2.fillStyle = 'rgba(255,209,102,0.25)'; for (let i = -10; i < 12; i++) for (let j = 0; j < 4; j++) if ((i + j * 3) % 3 === 0) g2.fillRect(i * 320 + 30 + j * 50, FL - 260 - j * 60, 22, 28);
    g2.fillStyle = 'rgba(242,244,240,0.7)'; for (let i = 0; i < 40; i++) g2.fillRect(((i * 397) % 6000) - 3000, -1400 + ((i * 211) % 900), 4, 4); }, { dof: 0.35 }); }
function yard(g, t) { g.fillStyle = '#0A1426'; g.fillRect(-3400, FL, 7800, 1500);
  [0, 140].forEach(dy => { g.fillStyle = '#3A2A20'; for (let x = -3400; x < 4400; x += 60) g.fillRect(x, FL + 30 + dy, 34, 16); g.fillStyle = STEEL; g.fillRect(-3400, FL + 24 + dy, 7800, 8); g.fillRect(-3400, FL + 44 + dy, 7800, 6); });
  g.fillStyle = '#16233C'; g.fillRect(-1700, FL - 60, 1500, 60); g.fillStyle = YEL; g.fillRect(-1700, FL - 64, 1500, 6);   // platform
  for (let x = -1600; x < 1800; x += 700) { g.fillStyle = '#1E2C48'; g.fillRect(x, FL - 640, 14, 580); g.fillStyle = ORG; g.beginPath(); g.arc(x + 7, FL - 650, 18, 0, TAU); g.fill();
    const gr = g.createRadialGradient(x + 7, FL - 640, 0, x + 7, FL - 640, 320); gr.addColorStop(0, 'rgba(255,138,61,0.22)'); gr.addColorStop(1, 'rgba(255,138,61,0)'); g.fillStyle = gr; g.fillRect(x - 320, FL - 960, 650, 980); }
  lift(g, 20); g.fillStyle = '#121E35'; rr(g, TUN - 200, FL - 520, 600, 520, { upperLeft: 260, upperRight: 260 }); g.fill(); flat(g); g.fillStyle = '#030710'; rr(g, TUN - 130, FL - 440, 460, 440, { upperLeft: 220, upperRight: 220 }); g.fill(); }
function board(g, t, rows) { const x = BOARD; lift(g, 22); g.fillStyle = '#111A2C'; rr(g, x - 380, FL - 1000, 760, 420, 20); g.fill(); flat(g); g.fillStyle = '#1E2C48'; g.fillRect(x - 10, FL - 580, 20, 520);
  txt(g, 'SM37 · JOB DEPARTURES', x, FL - 950, 34, { color: YEL, align: 'center', wt: 900, ls: 3 });
  rows.forEach((r, i) => { const y = FL - 870 + i * 90; g.fillStyle = '#0A1120'; rr(g, x - 350, y - 34, 700, 70, 8); g.fill(); txt(g, r[0], x - 330, y, 28, { color: ENAM, fam: 'JBMono', wt: 800 }); txt(g, r[1], x + 60, y, 28, { color: MUTE, fam: 'JBMono', wt: 800 });
    txt(g, r[2], x + 330, y, 26, { color: r[2] === 'CANCELLED' ? RED : r[2] === 'ACTIVE' ? GRN : MUTE, fam: 'JBMono', wt: 900, align: 'right' }); }); }
function signal(g, t, red) { const x = SIG; g.fillStyle = '#1E2C48'; g.fillRect(x - 10, FL - 560, 20, 560); lift(g, 12); g.fillStyle = '#0B1324'; rr(g, x - 50, FL - 760, 100, 220, 20); g.fill(); flat(g);
  [[RED, red], [GRN, !red]].forEach(([c, on], i) => { const y = FL - 700 + i * 100; g.fillStyle = on ? c : '#1A2438'; g.beginPath(); g.arc(x, y, 32, 0, TAU); g.fill();
    if (on) { g.save(); g.globalAlpha = 0.3 + 0.15 * Math.sin(t * 5); g.fillStyle = c; g.beginPath(); g.arc(x, y, 80, 0, TAU); g.fill(); g.restore(); } }); }
function signalBox(g, t, lever) { const x = BOX; lift(g, 24); g.fillStyle = '#26365A'; g.fillRect(x - 230, FL - 560, 460, 560); flat(g); g.fillStyle = '#3A5080'; g.beginPath(); g.moveTo(x - 270, FL - 560); g.lineTo(x, FL - 720); g.lineTo(x + 270, FL - 560); g.fill();
  g.fillStyle = 'rgba(255,209,102,0.75)'; g.fillRect(x - 180, FL - 500, 360, 150); g.fillStyle = ENAM; rr(g, x - 150, FL - 300, 300, 70, 10); g.fill(); txt(g, 'SM50', x, FL - 264, 40, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  const a = lerp(-0.6, 0.6, lever); g.save(); g.translate(x, FL - 380); g.rotate(a); g.fillStyle = lever > 0.5 ? GRN : RED; g.fillRect(-8, -110, 16, 110); g.beginPath(); g.arc(0, -114, 16, 0, TAU); g.fill(); g.restore(); }
function train(g, x, t, ghost = 0, you = 0) { g.save(); if (ghost) g.globalAlpha = 0.5; for (let c = 0; c < 3; c++) { const cx = x + c * 330; lift(g, 14); g.fillStyle = c === 0 ? ORG : '#2F4C7E'; rr(g, cx, FL - 250, 310, 230, c === 0 ? { upperLeft: 80, upperRight: 14, lowerLeft: 10, lowerRight: 10 } : 14); g.fill(); flat(g);
    g.fillStyle = 'rgba(255,209,102,0.7)'; for (let w = 0; w < 3; w++) rr(g, cx + 30 + w * 90, FL - 210, 64, 64, 8), g.fill(); g.fillStyle = '#05080F'; [cx + 60, cx + 250].forEach(wx => { g.beginPath(); g.arc(wx, FL - 18, 28, 0, TAU); g.fill(); }); }
  txt(g, 'Z_INVOICE_RUN', x + 155, FL - 110, 26, { color: INK, align: 'center', fam: 'JBMono', wt: 900 });
  if (you > 0) { g.globalAlpha = clamp(you * 2); g.fillStyle = '#6B4A35'; g.beginPath(); g.arc(x + 480, FL - 180, 24, 0, TAU); g.fill(); g.fillStyle = GRN; rr(g, x + 440, FL - 120, 80, 26, 13); g.fill(); txt(g, 'YOU', x + 480, FL - 106, 18, { color: INK, align: 'center', wt: 900 }); }
  g.restore(); }

// ───────── overlays ─────────
const GLY = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function flap(g, lines, y0, px, k0, t, hot = []) {   // split-flap: every letter flips through random glyphs, then settles
  g.save(); g.font = `900 ${px}px JBMono`; lines.forEach((l, li) => { const cw = px * 0.66, x0 = CX - (l.length * cw) / 2, y = y0 + li * px * 1.42;
    [...l].forEach((ch, i) => { const at = k0 + li * 0.18 + i * 0.03, k = k0 <= -1 ? 1 : seg(t, at, at + 0.32); const x = x0 + i * cw;
      if (ch !== ' ') { g.fillStyle = 'rgba(14,28,51,0.92)'; rr(g, x + 2, y - px * 0.66, cw - 4, px * 1.3, 6); g.fill(); g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(x + 2, y - 1, cw - 4, 3); }
      if (k <= 0) return; const show = k >= 1 || ch === ' ' ? ch : GLY[(Math.floor(t * 30) + i * 7) % GLY.length]; const on = hot.some(h => l.includes(h) && i >= l.indexOf(h) && i < l.indexOf(h) + h.length);
      txt(g, show, x + cw / 2, y + 2, px, { color: k < 1 ? MUTE : on ? ORG : ENAM, align: 'center', fam: 'JBMono', wt: 900 }); }); });
  g.restore(); }
function enamel(g, x, y, plain, term, a, col = ORG) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 90, sc = 0.9 + 0.1 * back(clamp(a * 1.4), 2);
  g.translate(x, y); g.scale(sc, sc); lift(g, 14, 0.45); g.fillStyle = ENAM; rr(g, -w / 2, 0, w, 128, 18); g.fill(); flat(g); g.strokeStyle = '#1B2F55'; g.lineWidth = 6; rr(g, -w / 2 + 8, 8, w - 16, 112, 12); g.stroke();
  g.fillStyle = col; g.beginPath(); g.arc(-w / 2 + 26, 64, 7, 0, TAU); g.arc(w / 2 - 26, 64, 7, 0, TAU); g.fill();
  txt(g, plain, 0, 50, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 94, 24, { color: '#1B4FA0', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function keycap(g, x, y, k) {   // F8 key that shatters (k 0 -> 1)
  g.save(); if (k <= 0) { lift(g, 16); g.fillStyle = '#E6E9EF'; rr(g, x - 110, y - 110, 220, 220, 30); g.fill(); flat(g); g.fillStyle = '#C9CED8'; rr(g, x - 90, y - 96, 180, 170, 22); g.fill(); txt(g, 'F8', x, y - 12, 92, { color: INK, align: 'center', wt: 900 }); g.restore(); return; }
  for (let i = 0; i < 14; i++) { const a = i * 2.3, d = eo(k) * (180 + (i * 37) % 160), sx = x + Math.cos(a) * d, sy = y + Math.sin(a) * d + k * k * 260; g.save(); g.globalAlpha = 1 - k; g.translate(sx, sy); g.rotate(k * (i % 2 ? 5 : -4));
    g.fillStyle = i % 3 ? '#E6E9EF' : '#C9CED8'; g.beginPath(); g.moveTo(-30, -20); g.lineTo(26 + (i % 4) * 6, -14); g.lineTo(6, 30); g.closePath(); g.fill(); g.restore(); } g.restore(); }
function codeCard(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 90, w = 900, lh = 50, h = 92 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 2))) * 40);
  lift(g, 18, 0.5); g.fillStyle = 'rgba(7,16,31,0.95)'; rr(g, x, y, w, h, 22); g.fill(); flat(g); g.strokeStyle = o.ring || 'rgba(242,244,240,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 22); g.stroke();
  txt(g, title, x + 34, y + 44, 28, { color: o.ring || MUTE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const hl = o.hl && o.hl(i); if (hl) { g.fillStyle = 'rgba(255,138,61,0.16)'; g.fillRect(x + 20, y + 76 + i * lh, w - 40, lh - 4); } txt(g, l, x + 34, y + 102 + i * lh, 33, { color: hl ? ORG : ENAM, fam: 'JBMono', wt: 700 }); }); g.restore(); }
function beam(g, x, y, r, a, t) { if (a <= 0) return; const sw = Math.sin(t * 2.4) * 16; g.save(); g.globalAlpha = clamp(a * 2); const gr = g.createRadialGradient(x + sw, y, r * 0.5, x + sw, y, r); gr.addColorStop(0, 'rgba(255,209,102,0)'); gr.addColorStop(0.8, 'rgba(255,209,102,0.25)'); gr.addColorStop(1, 'rgba(255,209,102,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(x + sw, y, r, 0, TAU); g.fill(); g.strokeStyle = YEL; g.lineWidth = 5; g.beginPath(); g.arc(x + sw, y, r * 0.8, 0, TAU); g.stroke(); g.restore(); }
function clock(g, x, y, r, mins, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 12); g.fillStyle = ENAM; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); flat(g); g.strokeStyle = '#1B2F55'; g.lineWidth = 8; g.stroke();
  for (let i = 0; i < 12; i++) { const a2 = i / 12 * TAU; g.fillStyle = INK; g.fillRect(x + Math.cos(a2) * (r - 22) - 3, y + Math.sin(a2) * (r - 22) - 3, 6, 6); }
  const ha = -Math.PI / 2 + TAU * ((2 + mins / 60) / 12), ma = -Math.PI / 2 + TAU * (mins / 60); g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5); g.stroke();
  g.lineWidth = 6; g.strokeStyle = RED; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ma) * r * 0.8, y + Math.sin(ma) * r * 0.8); g.stroke(); g.restore(); }
function bubble(g, x, y, s, a, w) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = ENAM; rr(g, -w / 2, -64, w, 128, 30); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 60, 56); g.lineTo(-w / 2 + 20, 116); g.lineTo(-w / 2 + 120, 60); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: BOARD, y: -240, dolly: 0.12 }], [C.s2 - 0.1, { x: BOARD + 20, y: -230, dolly: 0.18 }, 'lin'],
    [C.s2 + 1.2, { x: -300, y: -120, dolly: -0.85, rot: -0.01 }, 'io'], [C.s3 - 0.3, { x: -260, y: -130, dolly: -0.8 }],
    [C.s3 + 1.2, { x: 900, y: -60, dolly: -0.4, rot: 0.01 }, 'io'], [C.s4 - 0.3, { x: 1100, y: -60, dolly: -0.36 }, 'lin'],
    [C.s4 + 1.0, { x: BOARD + 200, y: -200, dolly: -0.15 }, 'io'], [C.s5 - 0.3, { x: -500, y: -120, dolly: -0.3, rot: -0.01 }, 'lin'],
    [C.s5 + 0.8, { x: -380, y: -100, dolly: -0.2, rot: 0.016 }, 'io'], [C.s6 - 0.3, { x: -340, y: -100, dolly: -0.14, rot: -0.01 }, 'lin'],
    [C.s6 + 1.1, { x: SIG + 60, y: -220, dolly: -0.1 }, 'io'], [C.s7 - 0.3, { x: SIG + 120, y: -210, dolly: -0.04 }, 'lin'],
    [C.s7 + 1.1, { x: BOX - 120, y: -160, dolly: -0.2 }, 'io'], [C.goW, { x: 600, y: -140, dolly: -0.55 }, 'io'], [C.s8 - 0.3, { x: 700, y: -140, dolly: -0.6 }, 'lin'],
    [C.s8 + 1.0, { x: SIG, y: -200, dolly: -0.1, rot: 0.012 }, 'io'], [C.s9 - 0.3, { x: SIG + 30, y: -200, dolly: -0.04, rot: -0.008 }, 'lin'],
    [C.s9 + 1.6, { x: 300, y: -260, dolly: -1.15, rot: 0 }, 'o'], [C.end, { x: 280, y: -270, dolly: -1.2 }]];
  const cam = camAt(keys, t);
  sky(g, cam); keyLight(g, { x: 900, y: 200, r: 1400, warm: 'rgba(255,138,61,0.1)' });
  // the train: runs off empty in the idea shot, is replayed backwards onto the platform (JDBG), held at the red signal, then leaves
  let tx = -2200, ghost = 0, you = 0;
  if (t >= C.s3 && t < C.s4) tx = lerp(-900, TUN + 400, eio(seg(t, C.s3 + 0.4, C.s4 - 0.2)));
  else if (t >= C.s4 && t < C.s6) { tx = lerp(TUN + 400, -1400, eio(seg(t, C.jdbgW, C.jdbgW + 1.6))); ghost = 0; you = seg(t, C.boardW, C.boardW + 0.5); }
  else if (t >= C.s6 && t < C.goW) { tx = lerp(TUN + 400, SIG - 1060, eo(seg(t, C.s6 + 0.3, C.s6 + 1.6))); you = seg(t, C.attachW, C.attachW + 0.5); }
  else if (t >= C.goW && t < C.s8) { tx = lerp(SIG - 1060, TUN + 600, ei2(seg(t, C.goW + 0.2, C.s8))); you = 1; }
  else if (t >= C.s8) tx = -2200;
  const red = !(t >= C.goW && t < C.s8 + 0.2), lever = seg(t, C.goW - 0.2, C.goW + 0.3) * (t < C.s8 + 0.2 ? 1 : 0);
  const rows = t < C.s6 ? [['Z_INVOICE_RUN', '02:00', 'CANCELLED'], ['Z_STOCK_SYNC', '01:30', 'FINISHED'], ['Z_GL_EXPORT', '00:45', 'FINISHED']] : [['Z_INVOICE_RUN', '02:00', 'ACTIVE'], ['Z_STOCK_SYNC', '01:30', 'FINISHED'], ['Z_GL_EXPORT', '00:45', 'FINISHED']];
  layer(g, cam, 1, g2 => { yard(g2, t); board(g2, t, rows); signal(g2, t, red); signalBox(g2, t, lever); if (tx > -2100) train(g2, tx, t, ghost, you); });
  // ───────── overlays ─────────
  if (t < C.s2) { flap(g, ['FAILS ONLY IN', 'BACKGROUND'], 260, 70, -1, t, ['BACKGROUND']); keycap(g, CX, 1120, seg(t, C.f8W, C.f8W + 0.9)); clock(g, 900, 560, 90, 0, 1); }
  else if (t < C.s3) { const fa = seg(t, C.s2, C.s2 + 0.4); g.save(); g.globalAlpha = fa; actor(g, 240, 1150, 1.2, t, 'dev', (globalThis.STYLE || {}).cast_seed || 'bj', { pose: 'panic', mood: 'sweat' }); g.restore();
      bubble(g, 640, 970, 'Can we even debug a job?', seg(t, C.s2 + 0.2, C.s2 + 0.6), 640); flap(g, ['YES. TWO WAYS.'], 300, 70, C.yesW, t, ['TWO']); clock(g, 900, 560, 80, (t - C.s2) * 2, 1); }
  else if (t < C.s4) { flap(g, ['A TRAIN WITH', 'NO PASSENGERS'], 260, 62, C.s3 + 0.1, t, ['NO']); enamel(g, CX, 1080, 'Runs without you', 'BACKGROUND JOB · SM37', seg(t, C.jobW - 0.1, C.jobW + 0.5)); }
  else if (t < C.s5) { flap(g, ['WAY 1: IT', 'ALREADY FAILED'], 260, 62, C.s4 + 0.1, t, ['WAY 1']);
      codeCard(g, 1000, 'SM37 · SELECT THE JOB', ['Command field:  JDBG', 'Enter'], seg(t, C.jdbgW - 0.3, C.jdbgW + 0.2), { hl: i => i === 0 && t > C.jdbgW });
      enamel(g, CX, 1230, 'Replays the job with you on board', 'JDBG', seg(t, C.boardW, C.boardW + 0.5)); beam(g, 380, 1060, 160, seg(t, C.jdbgW, C.jdbgW + 0.3) * (1 - seg(t, C.boardW, C.boardW + 0.3)), t); }
  else if (t < C.s6) { flap(g, ['TRAP: IT REALLY', 'RUNS AGAIN'], 260, 62, C.s5 + 0.1, t, ['AGAIN']);
      enamel(g, CX, 1000, 'Same variant, same updates', 'NOT ON A POSTING JOB IN PROD', seg(t, C.sameW - 0.1, C.sameW + 0.5), RED); }
  else if (t < C.s7) { flap(g, ['WAY 2: CATCH', 'IT RUNNING'], 260, 62, C.s6 + 0.1, t, ['WAY 2']);
      codeCard(g, 960, 'A RED SIGNAL AT THE START', ['IF sy-batch = abap_true.', '  DATA(lv_go) = abap_false.', '  WHILE lv_go = abap_false.', '  ENDWHILE.', 'ENDIF.'], seg(t, C.loopW - 0.3, C.loopW + 0.2), { ring: RED, hl: i => i === 2 && t > C.redW }); }
  else if (t < C.s8) { flap(g, ['BOARD FROM', 'SM50'], 260, 70, C.s7 + 0.1, t, ['SM50']);
      enamel(g, CX, 960, 'Find the BGD process', 'SM50 › SELECT › DEBUGGING', seg(t, C.attachW - 0.6, C.attachW)); enamel(g, CX, 1150, 'Set lv_go = X', 'THE SIGNAL TURNS GREEN', seg(t, C.goW - 0.2, C.goW + 0.4), GRN); beam(g, CX, 1214, 220, seg(t, C.goW, C.goW + 0.3), t); }
  else if (t < C.s9) { flap(g, ['TRAP: GUARD IT,', 'THEN DELETE IT'], 260, 60, C.s8 + 0.1, t, ['DELETE']);
      codeCard(g, 960, 'BEFORE THE TRANSPORT', ['IF sy-batch = abap_true.', '  ...', 'ENDIF.'], seg(t, C.s8 + 0.5, C.s8 + 0.9), { ring: ORG, hl: i => i === 0 }); enamel(g, CX, 1240, 'Only background runs stop', 'SY-BATCH = X', seg(t, C.batchW, C.batchW + 0.5)); }
  else { flap(g, ['DEBUG A JOB'], 260, 74, C.s9 + 0.05, t, ['JOB']);
      [['Finished job', 'SM37 · JDBG'], ['Running job', 'SIGNAL LOOP + SM50'], ['Clean up', 'DELETE THE LOOP']].forEach(([a, b], i) => enamel(g, CX, 470 + i * 190, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [ORG, GRN, RED][i]));
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = ORG; g.font = '800 34px InterTight'; const s = 'Which T-code shows work processes?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1090, w, 74, 37); g.fill(); txt(g, s, CX, 1128, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
function ei2(x) { return x * x; }
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.f8W = Math.max(s.t0 + 1.0, K(s, 'f8', 0.6)); return [['error', s.t0 + 0.15], ['glitch', C.f8W]]; }),
  ask: S(2, s => { C.yesW = K(s, 'yes', 0.5); return [['pop', s.t0 + 0.3], ['snap', C.yesW]]; }),
  idea: S(3, s => { C.jobW = K(s, 'background', 0.6, s.t0 + 1); return [['tick', s.t0 + 0.5], ['pop', C.jobW]]; }),
  way1: S(4, s => { C.jdbgW = K(s, 'type', 0.45); C.boardW = Math.max(C.jdbgW + 1.4, K(s, 'board', 0.85, C.jdbgW)); return [['tick', C.jdbgW], ['notify', C.boardW]]; }),
  trap1: S(5, s => { C.sameW = K(s, 'same', 0.3); return [['error', s.t0 + 0.4], ['pop', C.sameW]]; }),
  way2: S(6, s => { C.loopW = K(s, 'loop', 0.3); C.redW = Math.max(C.loopW + 0.6, K(s, 'red', 0.75, C.loopW)); return [['pop', C.loopW], ['land', C.redW]]; }),
  attach: S(7, s => { C.attachW = K(s, 'debugging', 0.4); C.goW = Math.max(C.attachW + 1.0, K(s, 'set', 0.7, C.attachW)); return [['snap', C.attachW], ['notify', C.goW]]; }),
  trap2: S(8, s => { C.batchW = K(s, 'background', 0.5); return [['error', s.t0 + 0.3], ['pop', C.batchW]]; }),
  recap: S(9, s => { C.rc = seqCues(s, ['finished', 'running', 'delete'], 0.05, 0.4); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
