// Debugging & performance: a dump inside SAP standard code is not SAP's bug (cinematic engine, 16 Dec 2026)
// CREATIVE DIRECTION: "The crash investigation". A night highway: the wreck sits in SAP's lane, so the junior blames SAP.
// The investigator follows the skid marks BACK along the road: numbered evidence markers = ST22 "Active Calls/Events"
// (the call stack, newest on top). Standard, standard, then the first Z car pulled over: your code, where the bad value
// (an empty sales org) went in. Experienced layer: Source Code Extract marks the line with >>>>>, and "Chosen variables"
// shows the values at the crash.
// Art: night asphalt, hazard amber, signal green road signs, police blue, white lane paint.
// Motion: headlines on GREEN ROAD SIGNS that swing down on chains; the "SAP BUG" verdict sign is TOWED away by a hook;
// evidence markers POP UP from the asphalt; emphasis = HAZARD-LIGHT amber pulses; labels = numbered EVIDENCE TENT CARDS;
// numbers = a road sign counting the stops left to your Z code (3, 2, 1, 0).
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const ASPH = '#1C2024', ASPH2 = '#25292E', AMBER = '#FFB020', SIGN = '#1E7B4F', POLICE = '#2D6BFF', RED = '#FF4D4D', PAPER = '#F5F2EA', INK = '#15181C', MUTE = '#9AA3AD';
const C = {}, TAU = Math.PI * 2;
const RY = 260, WRECK = 820, ST = [820, 420, 20, -420], ZC = -420;   // road y, wreck x, evidence stations, Z car x
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'dd5';

function night(g, cam) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#05070B'); gr.addColorStop(0.55, '#0E141C'); gr.addColorStop(1, '#141A20'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.5, g2 => { g2.fillStyle = '#0F1720'; for (let i = -14; i < 14; i++) { const h = 120 + (i * 71 % 200); g2.beginPath(); g2.moveTo(i * 260, RY - 120); g2.lineTo(i * 260 + 130, RY - 120 - h); g2.lineTo(i * 260 + 260, RY - 120); g2.fill(); }
    g2.fillStyle = 'rgba(230,240,255,0.6)'; for (let i = 0; i < 70; i++) { g2.beginPath(); g2.arc((i * 331) % 6000 - 3000, -1200 + (i * 173) % 1100, 1.5 + (i % 3), 0, TAU); g2.fill(); } }, { dof: 0.35 }); }
function road(g, t) { g.fillStyle = ASPH; g.fillRect(-3200, RY, 6400, 1400); g.fillStyle = ASPH2; g.fillRect(-3200, RY, 6400, 18);
  g.fillStyle = 'rgba(255,255,255,0.75)'; for (let x = -3200; x < 3200; x += 200) g.fillRect(x, RY + 150, 110, 12); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-3200, RY + 330, 6400, 8); }
function skid(g, k) { if (k <= 0) return; g.save(); g.strokeStyle = 'rgba(0,0,0,0.65)'; g.lineWidth = 16; g.lineCap = 'round'; const x1 = lerp(WRECK - 60, ZC + 40, k);
  [0, 46].forEach(o => { g.beginPath(); g.moveTo(WRECK - 60, RY + 210 + o); for (let x = WRECK - 60; x >= x1; x -= 20) g.lineTo(x, RY + 210 + o + Math.sin(x * 0.01) * 14); g.stroke(); }); g.restore(); }
function car(g, x, y, col, label, wreck = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(wreck * 0.18); lift(g, 14, 0.4); g.fillStyle = col; rr(g, -150, -70, 300, 70, 20); g.fill(); rr(g, -90, -120, 170, 60, 18); g.fill(); flat(g);
  g.fillStyle = 'rgba(180,220,255,0.35)'; rr(g, -78, -110, 70, 42, 8); g.fill(); rr(g, 2, -110, 66, 42, 8); g.fill();
  g.fillStyle = '#0B0D10'; [-90, 90].forEach(wx => { g.beginPath(); g.arc(wx, 0, 30, 0, TAU); g.fill(); });
  if (wreck) { g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(110, -70); g.lineTo(130, -40); g.lineTo(150, -60); g.stroke(); for (let i = 0; i < 6; i++) { const k = (t * 0.6 + i / 6) % 1; g.fillStyle = `rgba(160,170,180,${0.35 * (1 - k)})`; g.beginPath(); g.arc(120 + Math.sin(i) * 20, -80 - k * 220, 16 + k * 40, 0, TAU); g.fill(); } }
  g.fillStyle = PAPER; rr(g, -120, -56, 240, 40, 6); g.fill(); txt(g, label, 0, -36, 24, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function marker(g, x, n, k, col = AMBER) { if (k <= 0) return; const s = back(clamp(k * 1.3), 2); g.save(); g.translate(x, RY + 120); g.scale(s, s); lift(g, 10, 0.4);
  g.fillStyle = col; g.beginPath(); g.moveTo(-44, 0); g.lineTo(0, -96); g.lineTo(44, 0); g.closePath(); g.fill(); flat(g); txt(g, String(n), 0, -32, 44, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function cones(g, x, n) { for (let i = 0; i < n; i++) { g.fillStyle = '#FF7A1A'; g.beginPath(); g.moveTo(x + i * 70 - 22, RY + 60); g.lineTo(x + i * 70, RY - 10); g.lineTo(x + i * 70 + 22, RY + 60); g.fill(); g.fillStyle = '#FFF'; g.fillRect(x + i * 70 - 12, RY + 22, 24, 8); } }
// ───────── screen kit ─────────
function roadSign(g, lines, y0, px, k, hot = []) {   // green road sign swinging down on two chains
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), w = Math.min(1000, Math.max(...ws) + 90), h = lines.length * px * 1.3 + 50;
  const p = eo(clamp(k * 1.2)), sw = 0.16 * (1 - p) * Math.cos(k * 12); g.translate(CX, y0 - 40); g.rotate(sw); g.translate(0, (1 - p) * -260);
  g.strokeStyle = '#8D96A0'; g.lineWidth = 5; [-w / 3, w / 3].forEach(cx => { g.beginPath(); g.moveTo(cx, -200); g.lineTo(cx, 40); g.stroke(); });
  lift(g, 18, 0.5); g.fillStyle = SIGN; rr(g, -w / 2, 40, w, h, 16); g.fill(); flat(g); g.strokeStyle = '#EAF5EE'; g.lineWidth = 5; rr(g, -w / 2 + 10, 50, w - 20, h - 20, 10); g.stroke();
  lines.forEach((l, i) => { let xx = -ws[i] / 2; const y = 40 + 25 + i * px * 1.3 + px * 0.68; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? AMBER : '#FFFFFF', wt: 900 }); xx += g.measureText(wd + ' ').width; }); });
  g.restore(); }
function tent(g, x, y, n, plain, term, a, col = AMBER) {   // numbered evidence tent card
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const s = back(clamp(a * 1.4), 1.6); g.translate(x, y); g.scale(s, s); g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 150;
  lift(g, 14, 0.4); g.fillStyle = col; rr(g, -w / 2, -60, w, 120, 14); g.fill(); flat(g); g.fillStyle = INK; rr(g, -w / 2 + 14, -46, 80, 92, 10); g.fill();
  txt(g, String(n), -w / 2 + 54, 4, 52, { color: col, align: 'center', wt: 900 }); txt(g, plain, -w / 2 + 112, -10, 36, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 112, 34, 26, { color: '#3A3F46', wt: 800, fam: 'JBMono' }); g.restore(); }
function hazard(g, x, y, a, t, r = 120) { if (a <= 0) return; g.save(); for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i / 3) % 1; g.strokeStyle = `rgba(255,176,32,${a * (1 - k) * 0.8})`; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, r * (0.7 + k * 0.8), r * 0.45 * (0.7 + k * 0.8), 0, 0, TAU); g.stroke(); } g.restore(); }
function towSign(g, k, drag) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3) * (1 - seg(drag, 0.8, 1)); const x = CX + eio(drag) * 1100, y = 800;
  if (drag > 0) { g.strokeStyle = '#B8C0C8'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 200, y - 40); g.lineTo(x + 700, y - 200); g.stroke(); g.strokeStyle = AMBER; g.lineWidth = 10; g.beginPath(); g.arc(x + 200, y - 20, 22, -1.5, 2.2); g.stroke(); }
  g.translate(x, y); g.rotate(drag * 0.25); lift(g, 14, 0.4); g.fillStyle = RED; rr(g, -260, -70, 520, 140, 16); g.fill(); flat(g); txt(g, '"SAP BUG. Raise a ticket."', 0, 2, 38, { color: '#FFFFFF', align: 'center', wt: 900 }); g.restore(); }
function st22(g, y, a, t) {   // ST22 panel: Active Calls/Events, newest on top
  if (a <= 0) return; const x = 70, w = 940; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.45); g.fillStyle = '#F4F6F8'; rr(g, x, y, w, 520, 18); g.fill(); flat(g);
  g.fillStyle = '#3C4A5A'; rr(g, x, y, w, 60, { upperLeft: 18, upperRight: 18 }); g.fill(); txt(g, 'ST22 · Active Calls/Events', x + 28, y + 31, 28, { color: '#FFFFFF', wt: 900 });
  const rows = [['SAP standard', 'function module', 0], ['SAP standard', 'form routine', 0], ['SAP standard', 'function module', 0], ['ZSD_ORDER_UPLOAD', 'CREATE_ORDER', 1], ['ZSD_ORDER_UPLOAD', 'START-OF-SELECTION', 1]];
  rows.forEach(([p, n, z], i) => { const k = seg(t, C.topW - 0.2 + i * 0.35, C.topW + 0.1 + i * 0.35); if (k <= 0) return; const yy = y + 100 + i * 84; g.save(); g.globalAlpha *= k;
    const hit = z && i === 3 && t > C.zW; if (hit) { g.fillStyle = 'rgba(255,176,32,0.35)'; rr(g, x + 14, yy - 34, w - 28, 72, 10); g.fill(); }
    txt(g, String(5 - i), x + 40, yy, 30, { color: MUTE, wt: 900, fam: 'JBMono' }); txt(g, p, x + 90, yy, 30, { color: z ? '#B3261E' : '#3C4A5A', wt: 900, fam: 'JBMono' }); txt(g, n, x + 520, yy, 26, { color: '#5B6773', wt: 700, fam: 'JBMono' });
    if (hit) txt(g, '← your code', x + w - 40, yy, 26, { color: '#B3261E', align: 'right', wt: 900 }); g.restore(); });
  txt(g, 'crash point (newest) is on top', x + 28, y + 490, 24, { color: MUTE, wt: 800 }); g.restore(); }
function extract(g, y, a, t) { if (a <= 0) return; const x = 70, w = 940; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.45); g.fillStyle = '#141A22'; rr(g, x, y, w, 330, 18); g.fill(); flat(g);
  g.fillStyle = '#3C4A5A'; rr(g, x, y, w, 56, { upperLeft: 18, upperRight: 18 }); g.fill(); txt(g, 'Source Code Extract', x + 28, y + 29, 26, { color: '#FFFFFF', wt: 900 });
  const L = ['    ls_header-doc_type   = lv_auart.', '    ls_header-sales_org  = lv_vkorg.', '>>>>> CALL FUNCTION ...', '      EXPORTING order_header_in = ls_header'];
  L.forEach((l, i) => { const yy = y + 100 + i * 52; if (i === 2) { g.fillStyle = 'rgba(255,77,77,0.25)'; g.fillRect(x + 14, yy - 24, w - 28, 48); } txt(g, l, x + 30, yy, 28, { color: i === 2 ? '#FFB3B3' : '#DDE3EA', fam: 'JBMono', wt: 700 }); });
  g.restore(); }
function vars(g, y, a) { if (a <= 0) return; const x = 120, w = 840; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 16, 0.4); g.fillStyle = '#F4F6F8'; rr(g, x, y, w, 230, 18); g.fill(); flat(g);
  g.fillStyle = AMBER; rr(g, x, y, w, 56, { upperLeft: 18, upperRight: 18 }); g.fill(); txt(g, 'Chosen variables (at the crash)', x + 28, y + 29, 26, { color: INK, wt: 900 });
  txt(g, 'LV_AUART', x + 40, y + 110, 30, { color: '#3C4A5A', wt: 900, fam: 'JBMono' }); txt(g, 'OR', x + 480, y + 110, 30, { color: '#1E7B4F', wt: 900, fam: 'JBMono' });
  txt(g, 'LV_VKORG', x + 40, y + 175, 30, { color: '#3C4A5A', wt: 900, fam: 'JBMono' }); txt(g, '(empty)', x + 480, y + 175, 30, { color: '#B3261E', wt: 900, fam: 'JBMono' }); g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -66, w, 132, 26); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 70, 60); g.lineTo(-w / 2 + 20, 120); g.lineTo(-w / 2 + 140, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: WRECK - 80, y: 120, dolly: 0.1 }], [C.s2 - 0.2, { x: WRECK - 60, y: 120, dolly: 0.14 }, 'lin'],
    [C.s2 + 0.9, { x: 320, y: 80, dolly: -0.2 }, 'io'], [C.s3 - 0.2, { x: 300, y: 80, dolly: -0.18 }, 'lin'],
    [C.s3 + 0.9, { x: WRECK - 120, y: 100, dolly: 0.0, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: WRECK - 140, y: 100, dolly: 0.02 }, 'lin'],
    [C.s4 + 1.2, { x: 200, y: 40, dolly: -0.5 }, 'io'], [C.s5 - 0.2, { x: 180, y: 40, dolly: -0.5 }, 'lin'],
    [C.s5 + 0.6, { x: ST[1], y: 100, dolly: -0.05 }, 'io'], [C.zW, { x: ZC + 40, y: 100, dolly: 0.05, rot: -0.01 }, 'io'], [C.s6 - 0.2, { x: ZC + 20, y: 100, dolly: 0.1 }, 'lin'],
    [C.s6 + 1.0, { x: ZC, y: 60, dolly: 0.22 }, 'io'], [C.s7 - 0.2, { x: ZC, y: 60, dolly: 0.26 }, 'lin'],
    [C.s7 + 1.0, { x: ZC + 80, y: -20, dolly: 0.0, rot: 0.01 }, 'io'], [C.s8 - 0.2, { x: ZC + 80, y: -20, dolly: 0.02 }, 'lin'],
    [C.s8 + 1.6, { x: 200, y: 20, dolly: -0.6 }, 'o'], [C.end, { x: 200, y: 10, dolly: -0.64 }]];
  const cam = camAt(keys, t), sd = SEED();
  night(g, cam); keyLight(g, { x: 700, y: 300, r: 1300, warm: 'rgba(255,176,32,0.12)' });
  const sk = seg(t, C.s5, C.zW + 0.4);
  layer(g, cam, 1, g2 => { road(g2, t); skid(g2, sk); cones(g2, WRECK - 260, 3);
    car(g2, WRECK, RY + 190, '#C9D3DD', 'SAP standard', 1, t); car(g2, ZC, RY + 300, '#FFB020', 'ZSD_ORDER_UPLOAD', 0, t);
    if (t > C.s4) for (let i = 0; i < 4; i++) marker(g2, ST[i] - (i === 0 ? 180 : 0), 4 - i, seg(t, C.s5 + i * 0.5 - (i === 3 ? 0 : 0.4), C.s5 + i * 0.5 + 0.2), i === 3 ? RED : AMBER);
    actor(g2, WRECK - 420, RY + 40, 1.1, t, 'staff', sd + 't', { pose: t < C.s3 ? 'shrug' : 'cross', mood: t < C.s3 ? 'think' : 'neutral' });
    if (t > C.s3 - 0.2 && t < C.s4 + 0.4) actor(g2, WRECK - 140, RY + 40, 1.05, t, 'intern', sd + 'j', { pose: 'point', mood: 'smug' });
    const bl = Math.floor(t * 3) % 2; g2.fillStyle = bl ? POLICE : RED; g2.beginPath(); g2.arc(WRECK + 260, RY - 40, 18, 0, TAU); g2.fill();
  });
  // screen
  if (t < C.s2) { roadSign(g, ['Dump in SAP standard?', "It's not SAP's bug."], 320, 58, Math.max(0.85, seg(t, 0, 0.4)), ['not']); }
  else if (t < C.s3) { roadSign(g, ['Then why does it', 'point to SAP?'], 320, 60, seg(t, C.s2, C.s2 + 0.9), ['sap']);
    bubble(g, CX, 1020, 'Why does the dump point to SAP?', seg(t, C.askW - 0.2, C.askW + 0.3), 760); }
  else if (t < C.s4) { roadSign(g, ['The junior', 'blames SAP'], 320, 62, seg(t, C.s3, C.s3 + 0.9), ['sap']);
    towSign(g, seg(t, C.bugW - 0.2, C.bugW + 0.2), seg(t, C.lostW, C.lostW + 1.2)); }
  else if (t < C.s5) { roadSign(g, ['Read the crash report:', 'ACTIVE CALLS'], 320, 58, seg(t, C.s4, C.s4 + 0.9), ['active', 'calls']);
    tent(g, CX, 820, '1', 'A dump = a crash report', 'ST22', seg(t, C.repW - 0.1, C.repW + 0.5));
    tent(g, CX, 1010, '2', 'Every program running', 'ACTIVE CALLS = CALL STACK', seg(t, C.stackW - 0.1, C.stackW + 0.5), '#FFD66B');
    tent(g, CX, 1200, '3', 'Newest on top', 'crash point first', seg(t, C.newW - 0.1, C.newW + 0.5), '#9EE6B8'); }
  else if (t < C.s6) { roadSign(g, ['Top down until', 'the first Z program'], 320, 60, seg(t, C.s5, C.s5 + 0.9), ['z']);
    st22(g, 640, 1, t); hazard(g, CX, 640 + 100 + 3 * 84, seg(t, C.zW, C.zW + 0.4), t, 420); }
  else if (t < C.s7) { roadSign(g, ['Double-click it'], 330, 64, seg(t, C.s6, C.s6 + 0.9), ['double']);
    extract(g, 680, seg(t, C.s6 + 0.4, C.s6 + 0.8), t); tent(g, CX, 1160, '>>', 'The exact statement', 'line marked >>>>>', seg(t, C.arrW - 0.1, C.arrW + 0.5)); }
  else if (t < C.s8) { roadSign(g, ['The trap', 'seniors know'], 320, 64, seg(t, C.s7, C.s7 + 0.9), ['trap']);
    vars(g, 700, seg(t, C.chW - 0.2, C.chW + 0.3)); hazard(g, CX + 220, 700 + 175, seg(t, C.emW, C.emW + 0.5), t, 160);
    tent(g, CX, 1150, '!', 'Empty value = SAP stops', 'on purpose, not a bug', seg(t, C.purW - 0.1, C.purW + 0.5), '#FFD66B'); }
  else { roadSign(g, ['Follow the skid marks', 'back to your code'], 320, 56, seg(t, C.s8, C.s8 + 0.9), ['your']);
    [['1', 'Read Active Calls', 'top down'], ['2', 'Stop at the first Z', 'your code'], ['3', 'Check the variables', 'Chosen variables']].forEach(([n, a, b], i) => tent(g, CX, 660 + i * 150, n, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), ['#FFB020', '#FFD66B', '#9EE6B8'][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = AMBER; g.font = '800 34px InterTight'; const s = 'Which T-code opens a dump? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1120, w, 74, 37); g.fill(); txt(g, s, CX, 1158, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); }
    const sp = seg(t, C.sendW - 0.1, C.sendW + 0.4); if (sp > 0) { g.save(); g.globalAlpha = sp; g.fillStyle = SIGN; rr(g, 120, 1230, 840, 64, 32); g.fill(); txt(g, 'Send this to whoever blames SAP first', CX, 1263, 30, { color: '#FFFFFF', align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = K(s, 'why', 0.3); return [['pop', C.askW]]; }),
  break: S(3, s => { C.bugW = K(s, 'bug', 0.5); C.lostW = Math.max(C.bugW + 1.0, K(s, 'lost', 0.8, C.bugW)); return [['error', C.bugW], ['tick', C.lostW]]; }),
  name: S(4, s => { C.repW = K(s, 'crash', 0.2); C.stackW = Math.max(C.repW + 1.2, K(s, 'stack', 0.6, C.repW)); C.newW = Math.max(C.stackW + 1.0, K(s, 'newest', 0.85, C.stackW)); return [['snap', C.repW], ['snap', C.stackW], ['tick', C.newW]]; }),
  read: S(5, s => { C.topW = K(s, 'top', 0.15); C.zW = Math.max(C.topW + 2.2, K(s, 'first', 0.55, C.topW)); return [['tick', C.topW + 0.4], ['tick', C.topW + 0.8], ['tick', C.topW + 1.2], ['pop', C.zW]]; }),
  jump: S(6, s => { C.arrW = K(s, 'arrows', 0.6); return [['tick', s.t0 + 0.4], ['pop', C.arrW]]; }),
  trap: S(7, s => { C.chW = K(s, 'chosen', 0.25); C.emW = Math.max(C.chW + 1.0, K(s, 'empty', 0.6, C.chW)); C.purW = Math.max(C.emW + 0.6, K(s, 'purpose', 0.85, C.emW)); return [['snap', C.chW], ['error', C.emW], ['tick', C.purW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['active', 'first', 'variables'], 0.05, 0.4); C.ask = K(s, 'which', 0.6, C.rc[2]); C.sendW = K(s, 'send', 0.85, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.sendW]]; }),
};
