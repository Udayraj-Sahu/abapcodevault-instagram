// Interview: explain the events of a report (cinematic engine, 19 Dec 2026)
// CREATIVE DIRECTION: "The stage manager's cue sheet". A theatre at night: a report is a play, the events are the scenes
// the stage manager calls in a FIXED order, whatever order the script pages lie on the desk. Hook: spotlit closed curtain,
// the interviewer in the stalls. Wrong: the fresher names two events; "where do you set a default date?"; a sandbag drops
// from the fly loft and flattens the answer card. Term: the shuffled script pages fly up and lock into cue order. Then the
// camera travels along five cue stations (bulb + hanging cue card + a prop lowered on ropes): 1 INITIALIZATION (default
// date; break: empty date if set in START-OF-SELECTION), 2 AT SELECTION-SCREEN OUTPUT (a field hides / shows), 3 AT
// SELECTION-SCREEN (error keeps the screen vs user thrown out), 4 START-OF-SELECTION (read data; default event), 5
// END-OF-SELECTION + TOP-OF-PAGE. Hire: crane up to the cue sheet with the fixed runtime order, LOAD-OF-PROGRAM first.
// Motion: headline = the CURTAIN PARTS from the middle and a follow spot snaps on the line; wrong = a SANDBAG drops and
// flattens the card; entrance = props LOWERED FROM THE FLY BARS on two ropes with a bounce; emphasis = a cyan FOLLOW-SPOT
// circle slides to the key word; labels = cream PROGRAMME STRIPS fold open; numbers = cue BULBS switch red standby -> green go.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BLK = '#16181D', VEL = '#8E1F2C', VEL2 = '#6E1622', CYAN = '#4FD8FF', TUNG = '#E8B25A', CRM = '#EDE6D6', INK = '#15161A', GRN = '#3BD47A', RED = '#E5484D', BOARDS = '#4A3426';
const C = {}, TAU = Math.PI * 2;
const FL = 360, DESKX = -1350, ST0 = 1500, SDX = 720, SHEETY = -1150;
const sx = i => ST0 + i * SDX;
const EV = ['INITIALIZATION', 'AT SELECTION-SCREEN\nOUTPUT', 'AT SELECTION-SCREEN', 'START-OF-SELECTION', 'END-OF-SELECTION'];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'th';

// ───────── world ─────────
function back_(g) { g.fillStyle = BLK; g.fillRect(-3000, -2200, 9000, FL + 2200); g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 3; for (let x = -3000; x < 6000; x += 180) { g.beginPath(); g.moveTo(x, -2200); g.lineTo(x, FL); g.stroke(); }
  g.strokeStyle = 'rgba(232,178,90,0.35)'; g.lineWidth = 4; for (let x = -2600; x < 6000; x += 360) { g.beginPath(); g.moveTo(x, -2200); g.lineTo(x, -300); g.stroke(); } }   // fly ropes
function stage(g) { g.fillStyle = BOARDS; g.fillRect(-3000, FL, 9000, 900); g.strokeStyle = 'rgba(0,0,0,0.3)'; g.lineWidth = 3; for (let x = -3000; x < 6000; x += 120) { g.beginPath(); g.moveTo(x, FL); g.lineTo(x, FL + 900); g.stroke(); }
  g.fillStyle = 'rgba(255,200,120,0.08)'; g.fillRect(-3000, FL, 9000, 30); }
function curtain(g, k, t) {   // closed red curtain at x 0; k = parted
  const half = 560, open = eio(k) * 520; [-1, 1].forEach(sd => { g.save(); const x0 = sd < 0 ? -half - open : open, w = half; g.fillStyle = VEL; g.fillRect(x0, -1100, w, FL + 1100);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? VEL2 : 'rgba(255,255,255,0.05)'; g.fillRect(x0 + i * w / 8, -1100, w / 16, FL + 1100); } g.restore(); });
  g.fillStyle = '#5A1019'; g.fillRect(-700, -1180, 1400, 130); g.fillStyle = TUNG; g.fillRect(-700, -1060, 1400, 10); }
function spotPool(g, x, y, r, a) { if (a <= 0) return; const gr = g.createRadialGradient(x, y, 10, x, y, r); gr.addColorStop(0, `rgba(255,240,200,${0.35 * a})`); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r, r * 0.9, 0, 0, TAU); g.fill(); }
function card(g, x, y, lines, o = {}) { const w = o.w || 520, h = 40 + lines.length * 52; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(1, o.sy ?? 1); g.globalAlpha = o.a ?? 1; lift(g, 12, 0.45);
  g.fillStyle = CRM; rr(g, -w / 2, -h / 2, w, h, 10); g.fill(); flat(g); lines.forEach((l, i) => txt(g, l, 0, -h / 2 + 46 + i * 52, o.px || 34, { color: o.color || INK, align: 'center', wt: 900, fam: o.mono ? 'JBMono' : 'InterTight' })); g.restore(); }
function sandbag(g, x, y) { lift(g, 12, 0.5); g.fillStyle = '#B49A6E'; g.beginPath(); g.ellipse(x, y, 110, 80, 0, 0, TAU); g.fill(); flat(g); g.fillStyle = '#8C7650'; g.fillRect(x - 12, y - 110, 24, 40); g.strokeStyle = TUNG; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - 110); g.lineTo(x, y - 2000); g.stroke(); txt(g, '25 kg', x, y + 10, 30, { color: '#4A3B22', align: 'center', wt: 900 }); }
function deskPages(g, t) { lift(g, 8, 0.4); g.fillStyle = '#3B2A20'; g.fillRect(DESKX - 360, 140, 720, 30); flat(g); g.fillStyle = '#2A1E17'; g.fillRect(DESKX - 340, 170, 30, FL - 170); g.fillRect(DESKX + 310, 170, 30, FL - 170);
  g.fillStyle = TUNG; g.beginPath(); g.arc(DESKX + 260, 60, 50, Math.PI, TAU); g.fill(); g.fillRect(DESKX + 255, 60, 10, 80);
  const order = ['START-OF-SELECTION', 'INITIALIZATION', 'TOP-OF-PAGE', 'AT SELECTION-SCREEN'], fly = seg(t, C.orderW, C.orderW + 1.4);
  const sorted = ['INITIALIZATION', 'AT SELECTION-SCREEN', 'START-OF-SELECTION', 'TOP-OF-PAGE'];
  order.forEach((p, i) => { const j = sorted.indexOf(p), k = eio(clamp(fly * 1.3 - i * 0.1)); const x0 = DESKX - 200 + i * 130, y0 = 110 - i * 8, r0 = [-0.3, 0.2, -0.1, 0.35][i];
    const x1 = DESKX, y1 = -620 + j * 110; g.save(); g.translate(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120); g.rotate(lerp(r0, 0, k)); lift(g, 6 + k * 14, 0.4); g.fillStyle = CRM; rr(g, -230, -44, 460, 88, 6); g.fill(); flat(g);
    txt(g, (k > 0.9 ? (j + 1) + '  ' : '') + p, -205, 0, 30, { color: INK, wt: 800, fam: 'JBMono' }); g.restore(); }); }
function bulb(g, x, y, on) { g.fillStyle = '#2A2C33'; rr(g, x - 60, y - 60, 120, 120, 16); g.fill(); g.fillStyle = on ? GRN : '#7A1E22'; g.beginPath(); g.arc(x, y, 40, 0, TAU); g.fill();
  if (on) { const gr = g.createRadialGradient(x, y, 10, x, y, 160); gr.addColorStop(0, 'rgba(59,212,122,0.5)'); gr.addColorStop(1, 'rgba(59,212,122,0)'); g.fillStyle = gr; g.fillRect(x - 160, y - 160, 320, 320); } }
function lowered(g, x, yEnd, k, draw) {   // prop lowered from the fly bars on two ropes with a small bounce
  if (k <= 0) return; const y = lerp(yEnd - 1400, yEnd, back(clamp(k), 1.2)); g.strokeStyle = TUNG; g.lineWidth = 4; [-200, 200].forEach(dx => { g.beginPath(); g.moveTo(x + dx, y - 2000); g.lineTo(x + dx, y - 180); g.stroke(); }); g.save(); g.translate(x, y); draw(g); g.restore(); }
function selScreen(g, rows, o = {}) {   // mini SAP selection screen prop, rows: [label, value, state]
  const w = 560, h = 120 + rows.length * 70 + (o.msg ? 70 : 0); lift(g, 14, 0.45); g.fillStyle = '#F2F4F7'; rr(g, -w / 2, -180, w, h, 12); g.fill(); flat(g);
  g.fillStyle = '#354A5F'; rr(g, -w / 2, -180, w, 54, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, o.title || 'ZSALES_REPORT', -w / 2 + 22, -153, 24, { color: '#fff', wt: 800 });
  rows.forEach(([l, v, st], i) => { const y = -90 + i * 70, a = st === 'hide' ? 0.12 : 1; g.save(); g.globalAlpha = a; txt(g, l, -w / 2 + 24, y, 26, { color: INK, wt: 700 });
    g.fillStyle = st === 'bad' ? '#FDE2E2' : '#FFFFFF'; g.strokeStyle = st === 'bad' ? RED : '#8996A3'; g.lineWidth = 3; rr(g, -20, y - 24, 260, 48, 6); g.fill(); g.stroke(); txt(g, v, -6, y, 26, { color: st === 'bad' ? RED : INK, wt: 700, fam: 'JBMono' }); g.restore(); });
  if (o.msg) { const y = -90 + rows.length * 70 + 10; g.fillStyle = o.msgBad ? RED : '#E8A33D'; rr(g, -w / 2 + 14, y - 26, w - 28, 52, 8); g.fill(); txt(g, o.msg, -w / 2 + 30, y, 24, { color: '#fff', wt: 800 }); } }
function station(g, i, t, k, on) { const x = sx(i); bulb(g, x, -760, on); txt(g, String(i + 1), x, -860, 44, { color: on ? GRN : '#6A6E78', align: 'center', wt: 900 });
  const ls = EV[i].split('\n'); card(g, x, -560, ls, { w: 600, px: 32, mono: true, a: clamp(k * 3) }); }

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // curtain parts from the middle, follow spot snaps on
  const k = seg(t, t0, t0 + 0.55); g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.15, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(10,10,14,0.88)'; rr(g, x0, y0, bw, bh, 14); g.fill(); const sp = seg(t, t0 + 0.3, t0 + 0.6); if (sp > 0) { const gr = g.createRadialGradient(CX, y0 + bh / 2, 20, CX, y0 + bh / 2, bw * 0.6); gr.addColorStop(0, `rgba(255,236,190,${0.22 * sp})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x0, y0, bw, bh); }
  lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w-]/g, '').toLowerCase()); txt(g, w, x, y0 + 22 + lh * (i + 0.5), size, { color: on ? CYAN : CRM, wt: 900 }); x += g.measureText(w + ' ').width; }); });
  const op = eio(k) * (bw / 2 + 10); g.beginPath(); g.rect(x0 - 10, y0 - 10, bw + 20, bh + 20); g.clip(); [-1, 1].forEach(sd => { const w = bw / 2 - op + 10; if (w <= 0) return; g.fillStyle = VEL; const x = sd < 0 ? x0 - 10 : CX + op; g.fillRect(x, y0 - 10, w, bh + 20);
    g.fillStyle = VEL2; for (let j = 0; j < w; j += 40) g.fillRect(x + j, y0 - 10, 14, bh + 20); }); g.restore(); }
function strip(g, x, y, plain, term, a, rot = 0, band = CYAN) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 90, k = eo(clamp(a * 1.6));
  g.scale(1, k); lift(g, 10, 0.4); g.fillStyle = CRM; rr(g, -w / 2, -58, w, 116, 8); g.fill(); flat(g); g.fillStyle = band; g.fillRect(-w / 2, -58, 12, 116); g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.stroke();
  txt(g, plain, -w / 2 + 36, -18, 40, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 36, 30, 26, { color: '#1C7FA3', wt: 800, fam: 'JBMono' }); g.restore(); }
function follow(g, x, y, r, k) { if (k <= 0 || k >= 1) return; const xx = lerp(x - 500, x, eo(clamp(k * 2.2))); g.save(); g.globalAlpha = 1 - seg(k, 0.7, 1); g.globalCompositeOperation = 'screen';
  const gr = g.createRadialGradient(xx, y, 10, xx, y, r); gr.addColorStop(0, 'rgba(79,216,255,0.45)'); gr.addColorStop(0.8, 'rgba(79,216,255,0.2)'); gr.addColorStop(1, 'rgba(79,216,255,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(xx, y, r * 1.6, r, 0, 0, TAU); g.fill(); g.restore(); }
function bubble(g, x, y, s, a, w = 700, tail = -1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 70), 52); g.lineTo(tail * (w / 2 - 20), 116); g.lineTo(tail * (w / 2 - 140), 56); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

const SHEET = ['LOAD-OF-PROGRAM', 'INITIALIZATION', 'AT SELECTION-SCREEN OUTPUT', 'AT SELECTION-SCREEN', 'START-OF-SELECTION', 'END-OF-SELECTION'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -180, dolly: -0.06 }], [C.s2 - 0.2, { x: 0, y: -180, dolly: 0.05 }, 'lin'],
    [C.s2 + 0.8, { x: 0, y: -60, dolly: 0.12 }, 'o'], [C.s3 - 0.2, { x: 0, y: -70, dolly: 0.13 }, 'lin'],
    [C.s3 + 1.1, { x: DESKX + 100, y: -200, dolly: -0.35 }, 'io'], [C.s4 - 0.2, { x: DESKX + 120, y: -220, dolly: -0.36 }, 'lin'],
    [C.s4 + 1.2, { x: sx(0), y: -260, dolly: 0 }, 'io'], [C.s5 - 0.2, { x: sx(0) + 20, y: -260, dolly: 0.01 }, 'lin'],
    [C.s5 + 0.7, { x: sx(1), y: -260, dolly: 0, rot: 0.012 }, 'o'], [C.s6 - 0.2, { x: sx(1) + 20, y: -260, dolly: 0, rot: 0.008 }, 'lin'],
    [C.s6 + 0.9, { x: sx(2), y: -200, dolly: 0.08, rot: 0 }, 'i'], [C.s7 - 0.2, { x: sx(2), y: -200, dolly: 0.1 }, 'lin'],
    [C.s7 + 1.0, { x: sx(3), y: -260, dolly: -0.02 }, 'io'], [C.fiveW, { x: sx(3) + 60, y: -260, dolly: -0.03 }, 'lin'], [C.fiveW + 1.0, { x: sx(4), y: -260, dolly: -0.05 }, 'io'], [C.s8 - 0.2, { x: sx(4), y: -260, dolly: -0.06 }, 'lin'],
    [C.s8 + 1.6, { x: sx(2), y: SHEETY + 300, dolly: -0.45 }, 'io'], [C.s9 - 0.2, { x: sx(2), y: SHEETY + 300, dolly: -0.47 }, 'lin'],
    [C.s9 + 1.6, { x: sx(1), y: -500, dolly: -0.85 }, 'o'], [C.end, { x: sx(1) + 20, y: -500, dolly: -0.86 }]];
  const cam = camAt(keys, t);
  g.fillStyle = BLK; g.fillRect(0, 0, W, H); keyLight(g, { x: 300, y: 200, r: 1400, warm: 'rgba(255,200,130,0.12)' });
  layer(g, cam, 1.9, g2 => back_(g2), { dof: 0.4 });
  layer(g, cam, 1, g2 => { stage(g2);
    // cue sheet high up
    g2.save(); g2.globalAlpha = t > C.s8 ? seg(t, C.s8, C.s8 + 0.8) : 0; lift(g2, 14, 0.4); g2.fillStyle = CRM; rr(g2, sx(2) - 520, SHEETY - 300, 1040, 640, 14); g2.fill(); flat(g2); txt(g2, 'CUE SHEET · RUNTIME ORDER', sx(2), SHEETY - 250, 34, { color: VEL, align: 'center', wt: 900, ls: 3 });
    SHEET.forEach((s, i) => { const a = t > C.s8 ? seg(t, C.s8 + 0.8 + i * 0.3, C.s8 + 1.1 + i * 0.3) : 0; g2.globalAlpha = Math.max(t > C.s8 ? 0.2 : 0, a); txt(g2, `${i + 1}  ${s}`, sx(2) - 460, SHEETY - 170 + i * 80, 38, { color: INK, wt: 800, fam: 'JBMono' }); }); g2.globalAlpha = 1; g2.restore();
    deskPages(g2, t);
    for (let i = 0; i < 5; i++) { const on = t > [C.s4, C.s5, C.s6, C.s7, C.fiveW][i]; station(g2, i, t, t > C.s3 ? seg(t, C.s3 + 1.5 + i * 0.15, C.s3 + 2.0 + i * 0.15) : 0.25, on); }
    // 1 INITIALIZATION prop
    lowered(g2, sx(0), -40, t > C.s4 ? seg(t, C.s4 + 0.2, C.s4 + 0.9) : 0, gg => { selScreen(gg, [['Order date', t > C.defW ? '19.12.2026' : '', 'ok'], ['Sales org', '1000', 'ok']]);
      if (t > C.emptyW) { gg.save(); gg.translate(0, -250); gg.globalAlpha = seg(t, C.emptyW, C.emptyW + 0.4); gg.fillStyle = 'rgba(229,72,77,0.14)'; rr(gg, -280, -40, 560, 80, 10); gg.fill(); txt(gg, 'in START-OF-SELECTION:  __.__.____', 0, 0, 25, { color: RED, align: 'center', wt: 800, fam: 'JBMono' }); gg.restore(); } });
    // 2 OUTPUT prop: a field hides / shows
    lowered(g2, sx(1), -40, t > C.s5 ? seg(t, C.s5 + 0.2, C.s5 + 0.9) : 0, gg => { const hide = t > C.hideW && Math.floor((t - C.hideW) * 1.2) % 2 === 0; selScreen(gg, [['Report type', 'Detail', 'ok'], ['Layout', '/STD', hide ? 'hide' : 'ok'], ['Max rows', '500', 'ok']]); });
    // 3 AT SELECTION-SCREEN prop: error keeps the screen; vs thrown out
    lowered(g2, sx(2), -40, t > C.s6 ? seg(t, C.s6 + 0.2, C.s6 + 0.9) : 0, gg => { const err = t > C.valW; selScreen(gg, [['Order date', '19.12.2099', err ? 'bad' : 'ok'], ['Sales org', '1000', 'ok']], { msg: err ? 'E: Date in the future. Fix and run again.' : '', msgBad: true });
      if (err) { gg.save(); gg.globalAlpha = seg(t, C.valW + 0.2, C.valW + 0.6); txt(gg, '✓ user stays on the screen', 0, -275, 28, { color: GRN, align: 'center', wt: 900 }); gg.restore(); }
      if (t > C.outW) { gg.save(); gg.globalAlpha = seg(t, C.outW, C.outW + 0.4); txt(gg, '✗ START-OF-SELECTION: thrown out', 0, -228, 28, { color: RED, align: 'center', wt: 900 }); gg.restore(); } });
    // 4 START-OF-SELECTION prop: database -> rows
    lowered(g2, sx(3), -40, t > C.s8a ? seg(t, C.s8a + 0.2, C.s8a + 0.9) : 0, gg => { gg.fillStyle = '#2E3A4A'; gg.beginPath(); gg.ellipse(-150, -120, 110, 34, 0, 0, TAU); gg.fill(); gg.fillRect(-260, -120, 220, 180); gg.beginPath(); gg.ellipse(-150, 60, 110, 34, 0, 0, TAU); gg.fill(); txt(gg, 'VBAK', -150, -30, 32, { color: CYAN, align: 'center', wt: 900, fam: 'JBMono' });
      for (let i = 0; i < 4; i++) { const a = seg(t, C.s8a + 1.0 + i * 0.25, C.s8a + 1.3 + i * 0.25); gg.globalAlpha = a; gg.fillStyle = CRM; rr(gg, 20 + (1 - a) * -100, -150 + i * 60, 240, 44, 6); gg.fill(); txt(gg, '45000' + (12 + i), 40, -128 + i * 60, 24, { color: INK, wt: 700, fam: 'JBMono' }); } gg.globalAlpha = 1;
      if (t > C.noKeyW) { gg.globalAlpha = seg(t, C.noKeyW, C.noKeyW + 0.4); txt(gg, 'no event keyword = lands here', 0, -250, 28, { color: CYAN, align: 'center', wt: 900 }); gg.globalAlpha = 1; } });
    // 5 END-OF-SELECTION + TOP-OF-PAGE prop: list with a header band
    lowered(g2, sx(4), -40, t > C.fiveW ? seg(t, C.fiveW + 0.2, C.fiveW + 0.9) : 0, gg => { lift(gg, 12, 0.4); gg.fillStyle = '#FFFFFF'; rr(gg, -280, -180, 560, 330, 10); gg.fill(); flat(gg); gg.fillStyle = TUNG; rr(gg, -280, -180, 560, 64, { upperLeft: 10, upperRight: 10 }); gg.fill();
      txt(gg, 'TOP-OF-PAGE: Sales report 19.12', -260, -148, 24, { color: INK, wt: 900 }); for (let i = 0; i < 4; i++) txt(gg, `45000${12 + i}   Rs ${[5000, 2300, 900, 7400][i]}`, -260, -80 + i * 54, 25, { color: INK, wt: 700, fam: 'JBMono' }); });
    // curtain + fresher + answer card + sandbag
    curtain(g2, seg(t, C.s2 - 0.1, C.s2 + 0.8), t); spotPool(g2, 0, FL - 40, 420, t < C.s2 ? 1 : 0.6);
    if (t > C.s2) { actor(g2, -80, FL - 170, 1.3, t, 'intern', SEED(), { pose: t < C.dateW ? 'point' : t > C.s9 ? 'cheer' : 'shrug', mood: t > C.dateW && t < C.s4 ? 'sweat' : t > C.s8 ? 'happy' : 'neutral', look: 1 });
      const sb = seg(t, C.silW, C.silW + 0.35), cardSy = sb >= 1 ? 0.18 : 1; if (t < C.s4) card(g2, 140, -380, ['START-OF-SELECTION', 'END-OF-SELECTION'], { w: 560, mono: true, px: 32, rot: -0.04, sy: cardSy, a: seg(t, C.sayW - 0.2, C.sayW + 0.2) });
      if (t > C.silW - 0.4 && t < C.s4) sandbag(g2, 140, lerp(-2200, -330 + (sb >= 1 ? 60 : 0), ei_(sb))); }
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(8,8,12,0.95)'; [-560, -260, 40].forEach((x, i) => { g2.beginPath(); g2.arc(x, 1180, 120, Math.PI, TAU); g2.fill(); g2.fillRect(x - 140, 1180, 280, 600); });
    g2.fillStyle = 'rgba(232,178,90,0.4)'; g2.fillRect(-640, 1130, 160, 12); }, { dof: 0.6 });   // stalls: the interviewer + two seats, clipboard glint
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['Interviewer asks:', 'explain the events', 'of a report'], 240, 72, t, -1, ['events']);
  else if (t < C.s3) { headline(g, ['"Where do you set', 'a default date?"'], 240, 70, t, C.dateW - 0.3, ['default']); if (t > C.dateW - 0.3) bubble(g, 560, 1200, 'Where do you set a default date?', seg(t, C.dateW - 0.2, C.dateW + 0.3), 720, -1);
    strip(g, CX, 1360, 'Most freshers name two events', 'START / END-OF-SELECTION', seg(t, C.sayW, C.sayW + 0.5), -0.015, RED); }
  else if (t < C.s4) { headline(g, ['Fixed order,', 'not code order'], 240, 76, t, C.s3, ['fixed']);
    strip(g, CX, 1280, 'Code the system calls at a fixed moment', 'event', seg(t, C.evW - 0.1, C.evW + 0.5), 0.01); follow(g, CX, 1250, 260, seg(t, C.orderW, C.orderW + 1.4)); }
  else if (t < C.s5) { headline(g, ['1 · INITIALIZATION'], 260, 74, t, C.s4, ['initialization']);
    strip(g, CX, 1330, 'Before the screen appears: defaults', 'INITIALIZATION', seg(t, C.defW - 0.1, C.defW + 0.5), -0.01); }
  else if (t < C.s6) { headline(g, ['2 · Every redraw'], 260, 78, t, C.s5, ['redraw']);
    strip(g, CX, 1330, 'Hide or show fields', 'AT SELECTION-SCREEN OUTPUT', seg(t, C.hideW - 0.1, C.hideW + 0.5), 0.01); }
  else if (t < C.s7) { headline(g, ['3 · Validate here'], 260, 78, t, C.s6, ['validate']);
    strip(g, CX, 1360, 'Error = user stays to fix it', 'AT SELECTION-SCREEN', seg(t, C.valW + 0.2, C.valW + 0.7), -0.01); follow(g, CX, 1340, 280, seg(t, C.valW + 0.2, C.valW + 1.6)); }
  else if (t < C.s8) { headline(g, t < C.fiveW ? ['4 · The main work'] : ['5 · Then the list'], 260, 78, t, t < C.fiveW ? C.s7 : C.fiveW, ['main', 'list']);
    if (t < C.fiveW) strip(g, CX, 1360, 'Read the data', 'START-OF-SELECTION (the default)', seg(t, C.s7 + 0.6, C.s7 + 1.1), 0.01);
    else strip(g, CX, 1360, 'Finish, then page headers', 'END-OF-SELECTION · TOP-OF-PAGE', seg(t, C.fiveW + 0.3, C.fiveW + 0.8), -0.01); }
  else if (t < C.s9) { headline(g, ['The line that', 'gets you hired'], 240, 76, t, C.s8, ['hired']);
    strip(g, CX, 1380, 'Your code order doesn\'t matter', 'runtime order is fixed', seg(t, C.matW - 0.1, C.matW + 0.5), 0.01); follow(g, CX, 1360, 300, seg(t, C.matW, C.matW + 1.4)); }
  else { headline(g, ['Where do you', 'validate a field?'], 240, 76, t, C.s9, ['validate']);
    chip(g, 1180, 'Comment the event', seg(t, C.cmW - 0.1, C.cmW + 0.4), CYAN, INK, 36);
    chip(g, 1290, 'Send this to someone with an SAP interview', seg(t, C.sendW - 0.1, C.sendW + 0.4), CRM, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
const ei_ = x => x * x;
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.sayW = K(s, 'start', 0.3); C.dateW = Math.max(C.sayW + 1.2, K(s, 'where', 0.55, C.sayW)); C.silW = Math.max(C.dateW + 1.2, K(s, 'silence', 0.92, C.dateW)); return [['pop', C.sayW], ['pop', C.dateW], ['error', C.silW + 0.3]]; }),
  term: S(3, s => { C.evW = K(s, 'event', 0.1); C.orderW = Math.max(C.evW + 1.5, K(s, 'manager', 0.6, C.evW)); return [['land', C.evW + 0.3], ['snap', C.orderW + 1.2]]; }),
  init: S(4, s => { C.defW = K(s, 'defaults', 0.45); C.emptyW = Math.max(C.defW + 1.0, K(s, 'empty', 0.9, C.defW)); return [['tick', s.t0 + 0.3], ['snap', C.defW], ['error', C.emptyW]]; }),
  output: S(5, s => { C.hideW = K(s, 'hide', 0.7); return [['tick', s.t0 + 0.3], ['snap', C.hideW]]; }),
  check: S(6, s => { C.valW = K(s, 'validate', 0.45); C.outW = Math.max(C.valW + 1.2, K(s, 'throws', 0.9, C.valW)); return [['tick', s.t0 + 0.3], ['error', C.valW + 0.1], ['error', C.outW]]; }),
  main: S(7, s => { C.s8a = s.t0; C.noKeyW = K(s, 'keyword', 0.45); C.fiveW = Math.max(C.noKeyW + 1.0, K(s, 'five', 0.65, C.noKeyW)); return [['tick', s.t0 + 0.3], ['land', C.noKeyW], ['tick', C.fiveW]]; }),
  hire: S(8, s => { C.matW = K(s, 'matter', 0.9); return [['land', s.t0 + 0.8], ['snap', C.matW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = K(s, 'send', 0.75, C.cmW); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
