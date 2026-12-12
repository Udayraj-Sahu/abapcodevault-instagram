// CDS & RAP Mastery Day 3: expressions inside SELECT (cinematic engine, 12 Dec 2026)
// CREATIVE DIRECTION: "The night sorting office". The database is a post-office sorting hall; every row is an envelope
// riding a conveyor belt from the DATABASE vault (right) to YOUR DESK (left). Old way: raw envelopes pile up on your desk
// and you sort them by hand (LOOP). New way: three machines on the belt work on each envelope before it leaves the hall:
//  1 the CASE stamper prints a band (BIG / SMALL), 2 the COALESCE filler prints "No text" on an empty line,
//  3 the CONCAT labeller prints one label from two lines (Sharma Traders Pune).
// Art: plum night hall, cream envelopes, postal red machines, mustard lamps, lime for everything the database now does.
// Motion: headlines are RUBBER-STAMPED line by line (slam + ink squash); the old LOOP sheet is SUCKED UP a pneumatic tube;
// envelopes RIDE the belt in; emphasis = a round POSTMARK stamped around the key word; labels = PARCEL TAGS on a string;
// numbers = a mechanical ODOMETER rolling digits.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const PLUM = '#1E0F24', PLUM2 = '#2E1836', CREAM = '#F4ECDD', RED = '#E8452C', MUST = '#F2B134', LIME = '#B7F34A', INK = '#1A1020', MUTE = '#9C8AA3', STEEL = '#4A3A55';
const C = {}, TAU = Math.PI * 2;
const FL = 200, DESK = -1150, M1 = 150, M2 = 650, M3 = 1150, VAULT = 1750, SPEED = 260, GAP = 300;

// ───────── world ─────────
function hall(g, cam) { g.fillStyle = PLUM; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.fillStyle = PLUM2; for (let i = -8; i < 12; i++) { g2.fillRect(i * 360, -1500, 300, 1500 + FL); }
    g2.fillStyle = 'rgba(242,177,52,0.22)'; for (let i = -8; i < 12; i++) { g2.beginPath(); g2.arc(i * 360 + 150, -700, 60, 0, TAU); g2.fill(); }
    g2.fillStyle = 'rgba(244,236,221,0.06)'; for (let i = -8; i < 12; i++) for (let j = 0; j < 10; j++) g2.fillRect(i * 360 + 20, -1300 + j * 120, 260, 70); }, { dof: 0.4 }); }
function floor(g) { g.fillStyle = '#140A18'; g.fillRect(-3000, FL + 60, 6400, 1500); g.fillStyle = 'rgba(242,177,52,0.08)'; for (let x = -3000; x < 3400; x += 180) g.fillRect(x, FL + 60, 4, 1500); }
function belt(g, t) { lift(g, 10, 0.4); g.fillStyle = '#2A2030'; g.fillRect(DESK + 120, FL, VAULT - DESK - 120, 46); flat(g);
  g.fillStyle = 'rgba(244,236,221,0.18)'; const o = (t * SPEED) % 60; for (let x = DESK + 120; x < VAULT; x += 60) g.fillRect(x - o + 60, FL + 6, 26, 6);
  g.fillStyle = STEEL; for (let x = DESK + 200; x < VAULT; x += 320) g.fillRect(x, FL + 46, 18, 120); }
function vault(g, t) { const x = VAULT; lift(g, 24); g.fillStyle = '#3B2A46'; rr(g, x - 60, -520, 400, FL + 166 + 520, 40); g.fill(); flat(g);
  g.fillStyle = MUST; rr(g, x - 20, -480, 320, 74, 14); g.fill(); txt(g, 'DATABASE', x + 140, -442, 40, { color: INK, align: 'center', wt: 900, ls: 3 });
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#4C3A58' : '#55426A'; rr(g, x, -380 + i * 100, 280, 80, 10); g.fill(); g.fillStyle = 'rgba(183,243,74,0.6)'; g.fillRect(x + 20, -350 + i * 100, 40 + (i * 53 % 180), 10); }
  g.fillStyle = '#120A16'; rr(g, x - 60, FL - 120, 70, 130, 8); g.fill(); }
function desk(g, t, pile) { const x = DESK; lift(g, 18); g.fillStyle = '#6B4630'; rr(g, x - 330, FL - 10, 560, 34, 8); g.fill(); g.fillStyle = '#4F3322'; g.fillRect(x - 300, FL + 24, 26, 200); g.fillRect(x + 170, FL + 24, 26, 200); flat(g);
  lift(g, 10); g.fillStyle = '#20182A'; rr(g, x - 300, FL - 190, 250, 170, 10); g.fill(); flat(g); g.fillStyle = '#3B2F4A'; g.fillRect(x - 320, FL - 22, 290, 14);
  g.fillStyle = 'rgba(244,236,221,0.65)'; for (let i = 0; i < 5; i++) g.fillRect(x - 280, FL - 170 + i * 28, 60 + (i * 47 % 140), 9); txt(g, 'YOUR PROGRAM', x - 175, FL - 214, 26, { color: MUTE, align: 'center', wt: 800, ls: 2 });
  const n = Math.floor(pile * 26); for (let i = 0; i < n; i++) { const c = i % 3, r = Math.floor(i / 3); g.save(); g.translate(x + 20 + c * 66 + (r % 2) * 20, FL - 40 - r * 30); g.rotate(((i * 37) % 9 - 4) * 0.05); g.fillStyle = CREAM; g.fillRect(-60, -18, 120, 36); g.strokeStyle = 'rgba(26,16,32,0.25)'; g.lineWidth = 2; g.strokeRect(-60, -18, 120, 36); g.restore(); } }
function machine(g, x, name, on, t, hot) { const a = on ? 1 : 0.0; lift(g, 22); g.fillStyle = on ? RED : '#4A3A55'; rr(g, x - 150, -230, 300, 190, 26); g.fill(); flat(g);
  g.fillStyle = on ? '#B3341F' : '#3A2D45'; g.fillRect(x - 40, -40, 80, FL - 110 + 40);   // press arm
  const pr = on ? Math.max(0, Math.sin(t * 5.2 + x)) : 0; g.fillStyle = on ? MUST : '#5A4A66'; rr(g, x - 70, FL - 120 + pr * 18, 140, 40, 8); g.fill();
  g.fillStyle = on ? CREAM : '#6A5A76'; rr(g, x - 120, -215, 240, 64, 12); g.fill(); txt(g, name, x, -182, name.length > 7 ? 34 : 40, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
  g.fillStyle = on ? (hot ? LIME : MUST) : '#2A2030'; g.beginPath(); g.arc(x, -96, 30, 0, TAU); g.fill(); if (on) { g.save(); g.globalAlpha = 0.25 + 0.2 * Math.sin(t * 6); g.fillStyle = hot ? LIME : MUST; g.beginPath(); g.arc(x, -96, 60, 0, TAU); g.fill(); g.restore(); } }
// one envelope = one row; lines get printed when a machine that was on handled it
function envelope(g, x, k) { const y = FL - 70; g.save(); g.translate(x, y); lift(g, 8, 0.35); g.fillStyle = CREAM; rr(g, -95, -54, 190, 108, 8); g.fill(); flat(g);
  g.strokeStyle = 'rgba(26,16,32,0.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-95, -54); g.lineTo(0, 0); g.lineTo(95, -54); g.stroke();
  txt(g, k.id, -80, -30, 20, { color: INK, fam: 'JBMono', wt: 800 }); txt(g, k.val, 80, -30, 20, { color: '#6A5060', fam: 'JBMono', wt: 800, align: 'right' });
  if (k.band) { g.save(); g.rotate(-0.12); g.strokeStyle = k.band === 'BIG' ? RED : '#4E8F12'; g.lineWidth = 4; rr(g, -82, 0, 92, 36, 6); g.stroke(); txt(g, k.band, -36, 19, 20, { color: k.band === 'BIG' ? RED : '#4E8F12', align: 'center', wt: 900 }); g.restore(); }
  if (k.text !== undefined) { g.fillStyle = k.text ? 'rgba(183,243,74,0.45)' : 'rgba(26,16,32,0.08)'; g.fillRect(14, 4, 72, 28); if (k.text) txt(g, k.text, 50, 19, 14, { color: INK, align: 'center', wt: 900 }); }
  if (k.label) { g.fillStyle = LIME; g.fillRect(-92, 38, 184, 14); txt(g, k.label, 0, 45, 12, { color: INK, align: 'center', wt: 900 }); }
  g.restore(); }
const ROWS = [['4711', '7.2L', 'BIG'], ['4712', '38K', 'SMALL'], ['4713', '5.5L', 'BIG'], ['4714', '12K', 'SMALL'], ['4715', '91K', 'SMALL'], ['4716', '6.1L', 'BIG'], ['4717', '24K', 'SMALL'], ['4718', '8.4L', 'BIG'], ['4719', '43K', 'SMALL'], ['4720', '2K', 'SMALL']];
function stream(g, t, flowOn) { if (!flowOn) return; const L = VAULT - DESK - 60;
  for (let i = 0; i < 10; i++) { const d = (t * SPEED + i * GAP) % L, x = VAULT - 40 - d, r = ROWS[(i + Math.floor((t * SPEED + i * GAP) / L) * 3) % 10];
    const passed = mx => t - (mx - x) / SPEED;   // time the envelope passed machine mx (only if it is already past it)
    const k = { id: '#' + r[0], val: r[1] };
    if (x < M1 && C.on1 && passed(M1) > C.on1) k.band = r[2];
    if (x < M2 && C.on2 && passed(M2) > C.on2) k.text = (i % 3 === 0) ? 'No text' : 'Rice 5kg';
    if (x < M3 && C.on3 && passed(M3) > C.on3) k.label = ['Sharma Traders Pune', 'Rao & Sons Chennai', 'Gupta Mart Delhi'][i % 3];
    envelope(g, x, k); } }

// ───────── overlays ─────────
function stamped(g, lines, y0, px, k0, t, hot = []) {   // each line slams down like a rubber stamp, ink squash + slight tilt
  g.save(); lines.forEach((l, i) => { const k = seg(t, k0 + i * 0.22, k0 + i * 0.22 + 0.16); if (k <= 0) return; const y = y0 + i * px * 1.18, s = 1 + (1 - eo(k)) * 0.9;
    g.save(); g.translate(CX, y); g.rotate(-0.025 + i * 0.02); g.scale(s, s * (k < 1 ? 1 : 1 + 0.05 * Math.max(0, 1 - (t - k0 - i * 0.22 - 0.16) * 6))); g.globalAlpha = clamp(k * 2);
    const on = hot.some(h => l.toLowerCase().includes(h)); g.font = `900 ${px}px InterTight`; const w = g.measureText(l).width;
    g.fillStyle = on ? LIME : CREAM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l, 0, 0);
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,0.22)'; for (let j = 0; j < 14; j++) { g.fillRect(-w / 2 + ((j * 97) % w), -px * 0.4 + ((j * 31) % px) * 0.8, 6, 3); } g.restore(); });
  g.restore(); }
function codeCard(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 90, w = 900, lh = 50, h = 92 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 3);
  if (o.suck > 0) { const k = eio(o.suck); g.translate(lerp(0, 380, k), lerp(0, -900, k)); g.translate(CX, y + h / 2); g.rotate(k * 2.2); g.scale(1 - k * 0.9, 1 - k * 0.9); g.translate(-CX, -(y + h / 2)); }
  g.translate(0, (1 - eo(clamp(a * 2))) * 40); lift(g, 18, 0.5); g.fillStyle = 'rgba(20,10,24,0.95)'; rr(g, x, y, w, h, 22); g.fill(); flat(g);
  g.strokeStyle = o.ring || 'rgba(244,236,221,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 22); g.stroke();
  txt(g, title, x + 34, y + 44, 28, { color: o.ring || MUTE, wt: 900, ls: 2 }); g.textRendering = 'optimizeSpeed';
  lines.forEach((l, i) => { const p = o.reveal ? seg(o.reveal[0], o.reveal[1] + i * 0.18, o.reveal[1] + i * 0.18 + 0.25) : 1; if (p <= 0) return; g.save(); g.globalAlpha *= p;
    const hl = o.hl && o.hl(i); if (hl) { g.fillStyle = 'rgba(183,243,74,0.16)'; g.fillRect(x + 20, y + 76 + i * lh, w - 40, lh - 4); }
    txt(g, l, x + 34, y + 102 + i * lh, 34, { color: hl ? LIME : CREAM, fam: 'JBMono', wt: 700 }); g.restore(); });
  g.restore(); }
function tube(g, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = 'rgba(244,236,221,0.15)'; rr(g, 860, 120, 120, 380, 60); g.fill(); g.strokeStyle = 'rgba(244,236,221,0.5)'; g.lineWidth = 4; rr(g, 860, 120, 120, 380, 60); g.stroke(); g.restore(); }
function tag(g, x, y, plain, term, a, col = LIME) {   // parcel tag on a string
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 90, sw = Math.sin((1 - eo(a)) * 6) * 0.12;
  g.translate(x, y); g.rotate(sw); g.strokeStyle = MUST; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 + 30, 60); g.quadraticCurveTo(-w / 2 - 20, 0, -w / 2 - 60, -30); g.stroke();
  lift(g, 14, 0.45); g.fillStyle = CREAM; g.beginPath(); g.moveTo(-w / 2, 20); g.lineTo(-w / 2 + 40, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, 124); g.lineTo(-w / 2 + 40, 124); g.lineTo(-w / 2, 104); g.closePath(); g.fill(); flat(g);
  g.fillStyle = PLUM; g.beginPath(); g.arc(-w / 2 + 30, 62, 10, 0, TAU); g.fill(); g.fillStyle = col; g.fillRect(w / 2 - 18, 0, 18, 124);
  txt(g, plain, 20, 50, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 20, 94, 24, { color: '#7A2E1F', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function postmark(g, x, y, r, a) { if (a <= 0) return; const s = 1 + (1 - eo(a)) * 0.6; g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.2); g.globalAlpha = clamp(a * 2) * 0.9; g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.setLineDash([10, 8]); g.beginPath(); g.arc(0, 0, r - 14, 0, TAU); g.stroke(); g.restore(); }
function odometer(g, x, y, val, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const s = Math.floor(val).toLocaleString('en-IN'), cw = 52;
  const w = s.length * cw + 40; g.fillStyle = '#0E0712'; rr(g, x - w / 2, y - 56, w, 112, 16); g.fill(); g.strokeStyle = MUST; g.lineWidth = 3; rr(g, x - w / 2, y - 56, w, 112, 16); g.stroke();
  [...s].forEach((ch, i) => { const cx = x - w / 2 + 20 + i * cw + cw / 2; if (ch !== ',') { g.fillStyle = '#231629'; rr(g, cx - 22, y - 42, 44, 84, 6); g.fill(); }
    const roll = ch === ',' ? 0 : (val % 1) * (i === s.length - 1 ? 1 : 0); txt(g, ch, cx, y + 4 - roll * 20, 56, { color: CREAM, align: 'center', fam: 'JBMono', wt: 900 }); });
  txt(g, 'rows travel first', x, y + 92, 30, { color: MUST, align: 'center', wt: 800 }); g.restore(); }
function finish(g, t, n) { if (t < C.s4 - 0.2) return; const items = ['CASE', 'COALESCE', 'CONCAT'], y = 455; g.save(); g.globalAlpha = seg(t, C.s4 - 0.2, C.s4 + 0.3);
  items.forEach((s, i) => { const x = 210 + i * 330, done = i < n, cur = i === n; g.fillStyle = done ? LIME : cur ? CREAM : 'rgba(244,236,221,0.12)'; rr(g, x - 150, y - 34, 300, 68, 34); g.fill();
    txt(g, (i + 1) + '  ' + s, x, y + 2, 32, { color: done || cur ? INK : MUTE, align: 'center', wt: 900, fam: 'JBMono' }); }); g.restore(); }
function bubble(g, x, y, s, a, w = 640) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -70, w, 140, 36); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 70, 60); g.lineTo(-w / 2 + 30, 120); g.lineTo(-w / 2 + 130, 64); g.fill(); flat(g);
  txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: DESK + 60, y: 120, dolly: 0.30 }], [C.s2 - 0.1, { x: DESK + 40, y: 110, dolly: 0.36 }, 'lin'],
    [C.s2 + 1.4, { x: 300, y: -40, dolly: -1.05 }, 'o'], [C.s3 - 0.2, { x: 320, y: -60, dolly: -1.0 }],
    [C.s3 + 1.1, { x: DESK + 120, y: 90, dolly: 0.12, rot: -0.012 }, 'io'], [C.s4 - 0.2, { x: DESK + 160, y: 100, dolly: 0.18, rot: 0.008 }, 'lin'],
    [C.s4 + 1.2, { x: M1, y: 110, dolly: 0.18 }, 'io'], [C.s5 - 0.2, { x: M1 - 60, y: 115, dolly: 0.21 }, 'lin'],
    [C.s5 + 1.0, { x: M2, y: 110, dolly: 0.18, rot: 0.01 }, 'io'], [C.s6 - 0.2, { x: M2 + 40, y: 115, dolly: 0.21, rot: -0.006 }, 'lin'],
    [C.s6 + 1.0, { x: M3, y: 110, dolly: 0.18 }, 'io'], [C.s7 - 0.2, { x: M3 - 40, y: 115, dolly: 0.21 }, 'lin'],
    [C.s7 + 1.2, { x: 650, y: -120, dolly: -0.55, rot: 0.015 }, 'io'], [C.s8 - 0.2, { x: 600, y: -130, dolly: -0.5, rot: -0.01 }],
    [C.s8 + 1.6, { x: 200, y: -60, dolly: -1.1, rot: 0 }, 'o'], [C.end, { x: 180, y: -80, dolly: -1.16 }]];
  const cam = camAt(keys, t);
  hall(g, cam); keyLight(g, { x: 180, y: 200, r: 1500, warm: 'rgba(242,177,52,0.12)' });
  const pile = t < C.s4 ? clamp(0.55 + 0.45 * seg(t, C.s3, C.s4)) : clamp(1 - seg(t, C.s4, C.s4 + 2));
  layer(g, cam, 1, g2 => { floor(g2); vault(g2, t); belt(g2, t); desk(g2, t, pile);
    machine(g2, M1, 'CASE', t >= C.on1, t, t < C.s5); machine(g2, M2, 'COALESCE', t >= C.on2, t, t >= C.s5 && t < C.s6); machine(g2, M3, 'CONCAT', t >= C.on3, t, t >= C.s6 && t < C.s7);
    stream(g2, t, true); });
  // ───────── overlays ─────────
  if (t < C.s2) { stamped(g, ['Stop labelling rows', 'in a LOOP.'], 250, 76, -1, t, ['loop']);
      codeCard(g, 1080, 'OLD WAY · 40 LINES', ['LOOP AT lt_orders INTO DATA(o).', '  IF o-netwr >= 500000.', "    o-band = 'BIG'.", '  ELSEIF ...'], 1, { ring: RED }); }
  else if (t < C.s3) { stamped(g, ['Let the database', 'do it.'], 250, 76, C.s2 + 0.05, t, ['database']);
      const fa = seg(t, C.askW - 0.2, C.askW + 0.3); if (fa > 0) { g.save(); g.globalAlpha = clamp(fa * 2); actor(g, 230, 1140, 1.25, t, 'intern', (globalThis.STYLE || {}).cast_seed || 'd3', { pose: 'shrug', mood: 'think' }); g.restore(); }
      bubble(g, 640, 960, "Why can't the database do it?", seg(t, C.askW, C.askW + 0.4), 720);
      tag(g, CX, 1130, 'A value calculated per row', 'SQL EXPRESSION', seg(t, C.exprW - 0.1, C.exprW + 0.6)); }
  else if (t < C.s4) { stamped(g, ['Without it:', 'every row travels'], 250, 74, C.s3 + 0.05, t, ['every']);
      odometer(g, CX, 720, lerp(0, 100000, eo(seg(t, C.lakhW - 0.3, C.lakhW + 1.2))), seg(t, C.lakhW - 0.3, C.lakhW));
      codeCard(g, 1000, 'THEN YOU LOOP · 40 LINES', ['LOOP AT lt_orders INTO DATA(o).', '  IF o-netwr >= 500000.', "    o-band = 'BIG'.", '  ELSEIF ...'], seg(t, C.loopW - 0.2, C.loopW + 0.3), { ring: RED, suck: seg(t, C.s4 - 0.9, C.s4 - 0.05) }); tube(g, seg(t, C.s4 - 1.2, C.s4 - 0.9) * (1 - seg(t, C.s4 - 0.1, C.s4))); }
  else if (t < C.s5) { stamped(g, ['CASE stamps', 'a band per row'], 250, 74, C.s4 + 0.05, t, ['case']); finish(g, t, 0);
      codeCard(g, 1060, 'IN THE SELECT', ['CASE WHEN netwr >= 500000', "     THEN 'BIG'", "     ELSE 'SMALL'", 'END AS band,'], seg(t, C.s4 + 0.4, C.s4 + 0.8), { reveal: [t, C.whenW], hl: i => i === 0 && t > C.whenW + 0.6 });
      postmark(g, 320, 1162, 110, seg(t, C.fiveW, C.fiveW + 0.4)); }
  else if (t < C.s6) { stamped(g, ['COALESCE fills', 'the empty line'], 250, 74, C.s5 + 0.05, t, ['coalesce']); finish(g, t, 1);
      codeCard(g, 1050, 'AFTER A LEFT OUTER JOIN', ['FROM mara LEFT OUTER JOIN makt', '  ON ... spras = @sy-langu', 'FIELDS matnr,', "  coalesce( maktx, 'No text' )"], seg(t, C.s5 + 0.4, C.s5 + 0.8), { reveal: [t, C.s5 + 0.5], hl: i => i === 3 && t > C.useW });
      tag(g, CX, 1350, 'Empty? Use this instead', 'COALESCE( value, default )', seg(t, C.useW - 0.1, C.useW + 0.6)); }
  else if (t < C.s7) { stamped(g, ['CONCAT makes', 'one label'], 250, 76, C.s6 + 0.05, t, ['concat']); finish(g, t, 2);
      codeCard(g, 1060, 'TWO FIELDS, ONE SPACE', ['concat_with_space(', '  name1, ort01, 1 )', '  AS label'], seg(t, C.s6 + 0.4, C.s6 + 0.8), { reveal: [t, C.s6 + 0.5], hl: i => i === 1 && t > C.pairW });
      tag(g, CX, 1330, 'Sharma Traders Pune', 'NAME1 + ORT01', seg(t, C.pairW, C.pairW + 0.6)); }
  else if (t < C.s8) { stamped(g, ['One trap'], 250, 84, C.s7 + 0.05, t, ['trap']); finish(g, t, 3);
      codeCard(g, 620, 'STRICT MODE', ['SELECT FROM vbak', '  FIELDS vbeln, CASE ... END', '  WHERE kunnr = @lv_kunnr', '  INTO TABLE @DATA(lt).'], seg(t, C.s7 + 0.3, C.s7 + 0.7), { ring: MUST, hl: i => (i === 1 && t > C.commaW) || (i >= 2 && t > C.atW) });
      tag(g, CX, 1080, 'Commas and @ everywhere', 'RELEASE 7.50+', seg(t, C.atW + 0.2, C.atW + 0.8), MUST); }
  else { stamped(g, ['Labels made in', 'the database'], 250, 72, C.s8 + 0.05, t, ['database']); finish(g, t, 3);
      [['CASE', 'bands per row'], ['COALESCE', 'default for empty'], ['CONCAT', 'one label']].forEach(([a, b], i) => tag(g, CX, 640 + i * 190, b, a, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [LIME, MUST, RED][i]));
      const fa = seg(t, C.ask - 0.3, C.ask + 0.2); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 200, 1180, 1.05, t, 'intern', (globalThis.STYLE || {}).cast_seed || 'd3', { pose: 'cheer', mood: 'happy' }); g.restore(); }
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = LIME; g.font = '800 36px InterTight'; const s = 'Which one first? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX + 60 - w / 2, 1250, w, 76, 38); g.fill(); txt(g, s, CX + 60, 1289, 36, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['land', s.t0 + 0.27]]),
  ask: S(2, s => { C.askW = K(s, 'wait', 0.1); C.exprW = Math.max(C.askW + 1.2, K(s, 'expression', 0.6, C.askW)); return [['pop', C.askW], ['snap', C.exprW]]; }),
  break: S(3, s => { C.lakhW = K(s, 'lakh', 0.2); C.loopW = Math.max(C.lakhW + 0.8, K(s, 'loop', 0.45, C.lakhW)); return [['tick', C.lakhW], ['error', C.loopW], ['pop', s.t1 - 0.8]]; }),
  case: S(4, s => { C.on1 = s.t0 + 0.6; C.whenW = K(s, 'when', 0.25); C.fiveW = Math.max(C.whenW + 0.4, K(s, 'five', 0.4, C.whenW)); return [['land', C.on1], ['snap', C.fiveW]]; }),
  coalesce: S(5, s => { C.on2 = s.t0 + 0.6; C.useW = K(s, 'instead', 0.75); return [['land', C.on2], ['pop', C.useW]]; }),
  concat: S(6, s => { C.on3 = s.t0 + 0.6; C.pairW = K(s, 'sharma', 0.55); return [['land', C.on3], ['pop', C.pairW]]; }),
  trap: S(7, s => { C.commaW = K(s, 'commas', 0.5); C.atW = Math.max(C.commaW + 0.4, K(s, 'signs', 0.65, C.commaW)); return [['error', s.t0 + 0.3], ['tick', C.commaW], ['tick', C.atW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['case', 'coalesce', 'concat'], 0.05, 0.35); C.ask = K(s, 'which', 0.5, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
