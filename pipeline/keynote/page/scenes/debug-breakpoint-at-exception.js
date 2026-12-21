// Debugging & performance: breakpoint at exception (cinematic engine, 22 Dec 2026)
// CREATIVE DIRECTION: "The 2 AM house fire drill". A dark cut-away house (one long ember-lit floor) the camera walks
// through with a torch. The analogy runs start to end: the smoke alarm in the HALL beeps (the CATCH block shows "Something
// went wrong"), but the fire started in the KITCHEN (the line that RAISED the exception). Breakpoint at exception = a
// camera on the matchstick, not on the alarm.
// Places: bedroom (ask: on-call teammate on the phone at 02:07) -> hall (break: the alarm = CATCH cx_root, twenty useless
// breakpoints) -> kitchen (term: exception = the error object thrown where it breaks; the fire = lv_qty = 0) -> debugger
// panel (tool: Breakpoints > Breakpoint at > Breakpoint at Exception, class CX_SY_ZERODIVIDE) -> back to the kitchen (hit:
// the debugger stops on the raising line) -> code card (trap + insider: CATCH cx_root hides it; get_source_position).
// Motion: headline = a TORCH BEAM sweeps across a dark board and lights the words it passes; wrong = the twenty breakpoint
// dots are BLOWN OUT like candles, a smoke curl rising from each; entrance = things rise up through a floor TRAPDOOR;
// emphasis = a torch SPOTLIGHT circle lands on the token; labels = red FIRE-SAFETY signs with white text; numbers = a
// 7-SEGMENT alarm clock.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const NIGHT = '#140C0A', WALL = '#2A1A14', WALL2 = '#352219', RED = '#FF4D4D', AMB = '#FFB35C', CRM = '#F7EEE2', INK = '#17100D', GRN = '#3FD58A', SMOKE = 'rgba(200,190,185,';
const C = {}, TAU = Math.PI * 2;
const FL = 330, BED = -1550, HALL = 0, KIT = 1500, DBG = 3000, CODE = 4450;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'fd';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function house(g) {
  g.fillStyle = WALL; g.fillRect(-3600, -2400, 11000, FL + 2400);
  [[-2300, -800], [-800, 800], [800, 2250], [2250, 3750], [3750, 5300]].forEach(([a, b], i) => { g.fillStyle = i % 2 ? WALL2 : WALL; g.fillRect(a, -1000, b - a, FL + 1000); g.fillStyle = '#100906'; g.fillRect(b - 14, -1000, 28, FL + 1000); });
  g.fillStyle = '#100906'; g.fillRect(-3600, -1040, 11000, 50); g.fillStyle = '#0C0705'; g.fillRect(-3600, FL, 11000, 1400);
  g.fillStyle = 'rgba(255,179,92,0.08)'; for (let x = -3600; x < 7400; x += 160) g.fillRect(x, FL + 20, 120, 8);   // floorboards
}
function sign(g, x, y, plain, term, a, rot = 0, bg = '#C8202A') {   // fire-safety sign: plain words big, term small
  if (a <= 0) return; g.save(); g.translate(x, y + lerp(80, 0, eo(clamp(a)))); g.rotate(rot); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 80;
  lift(g, 8, 0.45); g.fillStyle = bg; rr(g, -w / 2, -52, w, 104, 8); g.fill(); flat(g); g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; rr(g, -w / 2 + 8, -44, w - 16, 88, 5); g.stroke();
  txt(g, plain, 0, -12, 34, { color: '#FFFFFF', align: 'center', wt: 900 }); txt(g, term, 0, 24, 22, { color: '#FFE0C2', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function spot(g, x, y, r, k) { if (k <= 0) return; g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, r * (0.6 + 0.4 * eo(k))); gr.addColorStop(0, `rgba(255,214,150,${0.35 * k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore();
  g.save(); g.strokeStyle = `rgba(255,214,150,${0.8 * k})`; g.lineWidth = 4; g.beginPath(); g.arc(x, y, r * 0.55 * (0.6 + 0.4 * eo(k)), 0, TAU); g.stroke(); g.restore(); }
const SEGS = { 0: 'abcfed', 1: 'bc', 2: 'abged', 7: 'abc' };
function seven(g, x, y, s, col) {   // 7-segment digits
  let xx = x; for (const ch of s) { if (ch === ':') { g.fillStyle = col; g.fillRect(xx + 6, y - 22, 10, 10); g.fillRect(xx + 6, y + 12, 10, 10); xx += 30; continue; }
    const on = SEGS[ch] || '', w = 44, h = 80, th = 10; const P = { a: [xx, y - h / 2, w, th], b: [xx + w - th, y - h / 2, th, h / 2], c: [xx + w - th, y, th, h / 2], d: [xx, y + h / 2 - th, w, th], e: [xx, y, th, h / 2], f: [xx, y - h / 2, th, h / 2], g: [xx, y - th / 2, w, th] };
    for (const k in P) { g.fillStyle = on.includes(k) ? col : 'rgba(255,77,77,0.08)'; g.fillRect(...P[k]); } xx += w + 18; }
}
function bedroom(g, t) {
  const x = BED; g.fillStyle = '#3C2A3A'; rr(g, x - 520, 120, 760, 210, 20); g.fill(); g.fillStyle = '#E8DCCB'; rr(g, x - 500, 90, 220, 80, 30); g.fill();   // bed + pillow
  g.fillStyle = '#0E0806'; rr(g, x + 280, 40, 300, 150, 14); g.fill(); seven(g, x + 300, 115, '02:07', RED);   // alarm clock
  g.fillStyle = 'rgba(120,160,255,0.12)'; rr(g, x - 300, -820, 420, 520, 10); g.fill(); g.strokeStyle = '#100906'; g.lineWidth = 16; g.strokeRect(x - 300, -820, 420, 520); g.beginPath(); g.moveTo(x - 90, -820); g.lineTo(x - 90, -300); g.stroke();   // window
  g.fillStyle = '#E8EEF8'; g.beginPath(); g.arc(x - 160, -700, 40, 0, TAU); g.fill();   // moon
}
function hall(g, t) {   // smoke alarm = the CATCH block, twenty useless breakpoints get blown out
  const x = HALL, beep = t > C.s3 && t < C.s4 + 1 ? (Math.floor(t * 4) % 2) : 0;
  g.fillStyle = '#E8DCCB'; g.beginPath(); g.ellipse(x, -930, 90, 30, 0, 0, TAU); g.fill(); g.fillStyle = beep ? RED : '#7A2A2A'; g.beginPath(); g.arc(x, -925, 12, 0, TAU); g.fill();
  if (beep) { g.strokeStyle = 'rgba(255,77,77,0.6)'; g.lineWidth = 5; [60, 100].forEach(r => { g.beginPath(); g.arc(x, -920, r, 0.2, Math.PI - 0.2); g.stroke(); }); }
  // the CATCH card on the hall wall
  lift(g, 16, 0.45); g.fillStyle = CRM; rr(g, x - 440, -700, 880, 400, 10); g.fill(); flat(g);
  g.fillStyle = '#3A2418'; rr(g, x - 440, -700, 880, 58, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'ZCL_ORDER_SAVE  ·  where it is CAUGHT', x - 416, -671, 24, { color: AMB, wt: 900, ls: 1 });
  ['TRY.', '    lo_order->save( ).', '  CATCH cx_root.', "    MESSAGE 'Something went wrong'", '      TYPE \'E\'.', 'ENDTRY.'].forEach((l, i) => txt(g, l, x - 400, -600 + i * 46, 27, { color: i === 2 || i === 3 ? '#A0202A' : INK, wt: 700, fam: 'JBMono' }));
  // twenty breakpoint dots, blown out like candles
  const n = t > C.bpW ? Math.min(20, Math.floor(seg(t, C.bpW, C.bpW + 1.6) * 20 + 0.999)) : 0, out = at(C.outW, 1.2)(t);
  for (let i = 0; i < n; i++) { const xx = x - 420 + (i % 10) * 92, yy = -230 + Math.floor(i / 10) * 80, f = clamp(out * 2 - i * 0.05);
    if (f < 1) { g.save(); g.globalAlpha = 1 - f; g.fillStyle = RED; g.shadowColor = RED; g.shadowBlur = 12; g.beginPath(); g.arc(xx, yy, 18, 0, TAU); g.fill(); g.restore(); }
    if (f > 0) { g.save(); g.globalAlpha = 0.6 * (1 - seg(f, 0.6, 1)); g.strokeStyle = SMOKE + '0.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(xx, yy); for (let j = 1; j < 8; j++) g.lineTo(xx + Math.sin(j + t * 3) * 10, yy - j * 12 * f); g.stroke(); g.restore(); } }
  if (n) txt(g, n + ' breakpoints  ·  still nothing', x, -50, 30, { color: out > 0.5 ? 'rgba(247,238,226,0.4)' : AMB, align: 'center', wt: 900 });
  // smoke drifting in from the kitchen
  if (t > C.s3) { g.save(); for (let i = 0; i < 10; i++) { const k = ((t * 0.25 + i / 10) % 1); g.fillStyle = SMOKE + (0.10 * (1 - k)) + ')'; g.beginPath(); g.arc(lerp(KIT - 200, x + 300, k), -820 + Math.sin(i + t) * 40, 90 + k * 80, 0, TAU); g.fill(); } g.restore(); }
}
function kitchen(g, t) {   // the fire = the line that raised the exception
  const x = KIT, fire = t > C.s3 ? 1 : 0, hit = at(C.hitW, 0.6)(t);
  g.fillStyle = '#4A3428'; rr(g, x - 500, 40, 1000, 290, 12); g.fill(); g.fillStyle = '#5E4434'; g.fillRect(x - 500, 40, 1000, 30);   // counter
  g.fillStyle = '#1E1410'; rr(g, x - 150, -30, 300, 80, 10); g.fill();   // stove
  if (fire) for (let i = 0; i < 7; i++) { const fl = 0.7 + 0.3 * Math.sin(t * 12 + i * 2), hh = (60 + i % 3 * 30) * fl; g.fillStyle = i % 2 ? AMB : RED; g.beginPath(); g.moveTo(x - 110 + i * 36, -30); g.quadraticCurveTo(x - 128 + i * 36, -30 - hh, x - 92 + i * 36 + Math.sin(t * 9 + i) * 8, -30 - hh * 1.4); g.quadraticCurveTo(x - 80 + i * 36, -30 - hh * 0.6, x - 74 + i * 36, -30); g.fill(); }
  lift(g, 16, 0.45); g.fillStyle = CRM; rr(g, x - 440, -760, 880, 470, 10); g.fill(); flat(g);
  g.fillStyle = '#3A2418'; rr(g, x - 440, -760, 880, 58, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'ZCL_PRICE  ·  where it is RAISED', x - 416, -731, 24, { color: AMB, wt: 900, ls: 1 });
  ['METHOD unit_price.', '  " qty from the order item', '  rv_price = iv_total / iv_qty.', '  " iv_qty = 0  ->  CX_SY_ZERODIVIDE', 'ENDMETHOD.'].forEach((l, i) => { const yy = -660 + i * 56;
    if (i === 2 && hit > 0) { g.fillStyle = `rgba(255,214,92,${0.55 * hit})`; g.fillRect(x - 430, yy - 26, 860, 52); g.fillStyle = '#2B6FE0'; g.beginPath(); g.moveTo(x - 430, yy - 18); g.lineTo(x - 404, yy); g.lineTo(x - 430, yy + 18); g.fill(); }
    txt(g, l, x - 390, yy, 27, { color: i === 3 ? '#8A6A58' : i === 2 ? '#A0202A' : INK, wt: 700, fam: 'JBMono' }); });
  if (hit > 0) spot(g, x - 40, -548, 460, hit);
}
function debuggerPanel(g, t) {   // the menu path, step by step
  const x = DBG, k1 = at(C.menuW)(t), k2 = at(C.menuW + 0.7)(t), k3 = at(C.menuW + 1.4)(t), k4 = at(C.classW)(t);
  lift(g, 18, 0.5); g.fillStyle = '#E4E7EC'; rr(g, x - 480, -820, 960, 1060, 12); g.fill(); flat(g);
  g.fillStyle = '#1F3550'; rr(g, x - 480, -820, 960, 64, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, 'ABAP Debugger  ·  new debugger', x - 452, -788, 26, { color: '#FFFFFF', wt: 900 });
  [['Breakpoints', k1, 0], ['Breakpoint at', k2, 1], ['Breakpoint at Exception', k3, 2]].forEach(([s, a, i]) => { if (a <= 0) return; const yy = -690 + i * 92;
    g.save(); g.globalAlpha = clamp(a * 2); g.fillStyle = i === 2 ? '#FFE6C7' : '#FFFFFF'; rr(g, x - 420 + i * 60, yy - 38, 640, 76, 8); g.fill(); g.strokeStyle = '#9AA4B2'; g.lineWidth = 2; g.stroke();
    txt(g, s, x - 390 + i * 60, yy, 32, { color: INK, wt: 900 }); if (i < 2) txt(g, '>', x + 190 + i * 60, yy, 32, { color: '#5A6472', wt: 900 }); g.restore(); });
  if (k4 > 0) { g.save(); g.globalAlpha = clamp(k4 * 2); txt(g, 'Exception class', x - 420, -370, 28, { color: '#5A6472', wt: 900 }); g.fillStyle = '#FFFFFF'; rr(g, x - 420, -330, 840, 84, 8); g.fill(); g.strokeStyle = '#2B6FE0'; g.lineWidth = 3; g.stroke();
    const s = 'CX_SY_ZERODIVIDE', n = Math.floor(clamp(k4 * 1.3) * s.length); txt(g, s.slice(0, n) + (n < s.length ? '|' : ''), x - 396, -288, 38, { color: INK, wt: 800, fam: 'JBMono' }); g.restore();
    sign(g, x, -110, 'Or every exception at once', 'CX_ROOT  ·  noisy: standard ones too', at(C.rootW)(t), 0.01, '#8A2A20'); }
  sign(g, x, 120, 'Stop where it is RAISED', 'not where it is caught', at(C.hitW)(t), -0.01, '#1E6B45');
}
function codeCard(g, t) {
  const x = CODE, y = -380, k = at(C.posW, 0.8)(t); lift(g, 18, 0.45); g.fillStyle = CRM; rr(g, x - 480, y - 300, 960, 600, 10); g.fill(); flat(g);
  g.fillStyle = '#3A2418'; rr(g, x - 480, y - 300, 960, 58, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'LOG THE REAL CAUSE', x - 456, y - 271, 24, { color: AMB, wt: 900, ls: 2 });
  ['CATCH cx_root INTO DATA(lx).', '  lx->get_source_position(', '    IMPORTING program_name = DATA(lv_prog)', '              source_line  = DATA(lv_line) ).', '  " ZCL_PRICE ... line 3', '  lv_text = lx->get_text( ).'].forEach((l, i) => { const yy = y - 200 + i * 62;
    if (i === 1 && k > 0) { g.fillStyle = `rgba(255,179,92,${0.35 * k})`; g.fillRect(x - 470, yy - 26, 940, 52); }
    txt(g, l, x - 450, yy, 27, { color: i === 4 ? '#8A6A58' : i === 1 ? '#A0202A' : INK, wt: 700, fam: 'JBMono' }); });
  if (k > 0) spot(g, x - 120, y - 138, 380, k);
}

function headline(g, lines, y0, size, t, t0, hot = []) {   // a torch beam sweeps across a dark board and lights the words it passes
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(14,8,6,0.94)'; rr(g, x0, y0, bw, bh, 14); g.fill();
  const k = seg(t, t0, t0 + 0.9), bx = lerp(x0 - 200, x0 + bw + 200, eio(k));
  lines.forEach((l, i) => { const base = y0 + 22 + lh * (i + 0.5); let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(w => { const ww = g.measureText(w + ' ').width, lit = x + ww * 0.3 < bx || k >= 1, on = hot.includes(w.replace(/[^\w']/g, '').toLowerCase());
      txt(g, w, x, base, size, { color: lit ? (on ? RED : CRM) : 'rgba(247,238,226,0.08)', wt: 900 }); x += ww; }); });
  if (k < 1) { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(bx, y0 + bh / 2, 0, bx, y0 + bh / 2, 220); gr.addColorStop(0, 'rgba(255,214,150,0.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x0, y0, bw, bh); g.restore(); }
  g.restore();
}
function bubble(g, x, y, s, a, w = 860) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 14); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 80, 130); g.lineTo(-w / 2 + 190, 56); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 8); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(14,8,6,0.95)'; rr(g, x - 238, y - 74, 476, 148, 10); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 26 + i * 50, i ? 26 : 32, { color: i ? CRM : col, align: 'center', wt: 900, fam: i ? 'InterTight' : 'JBMono' })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: HALL, y: -420, dolly: 0.08, rot: -0.01 }], [C.s2 - 0.2, { x: HALL, y: -420, dolly: 0.0, rot: 0 }, 'o'],
    [C.s2 + 1.0, { x: BED + 100, y: -260, dolly: -0.08, rot: 0.008 }, 'io'], [C.s3 - 0.2, { x: BED + 120, y: -260, dolly: -0.04, rot: 0.008 }, 'lin'],
    [C.s3 + 1.1, { x: HALL, y: -400, dolly: -0.1, rot: 0 }, 'io'], [C.s4 - 0.2, { x: HALL + 40, y: -400, dolly: -0.04 }, 'lin'],
    [C.s4 + 1.2, { x: KIT, y: -360, dolly: -0.06, rot: -0.01 }, 'io'], [C.s5 - 0.2, { x: KIT, y: -380, dolly: 0.02, rot: -0.01 }, 'lin'],
    [C.s5 + 1.2, { x: DBG, y: -360, dolly: -0.12, rot: 0 }, 'io'], [C.s6 - 0.2, { x: DBG, y: -340, dolly: -0.08 }, 'lin'],
    [C.s6 + 1.2, { x: KIT, y: -420, dolly: 0.04, rot: 0.01 }, 'io'], [C.s7 - 0.2, { x: KIT - 30, y: -440, dolly: 0.1, rot: 0.01 }, 'lin'],
    [C.s7 + 1.6, { x: CODE, y: -340, dolly: -0.1, rot: 0 }, 'io'], [C.s8 - 0.2, { x: CODE, y: -340, dolly: -0.04 }, 'lin'],
    [C.s8 + 2.0, { x: 1450, y: -440, dolly: -1.0, rot: 0 }, 'io'], [C.end, { x: 1450, y: -450, dolly: -1.05 }]];
  const cam = camAt(keys, t);
  g.fillStyle = NIGHT; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 260, r: 1400, warm: 'rgba(255,170,100,0.12)' });
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#0C0705'; g2.fillRect(-4600, -3000, 14000, 3600); g2.fillStyle = 'rgba(255,240,220,0.5)'; for (let i = 0; i < 90; i++) { const x = -4600 + (i * 157) % 14000, y = -2900 + (i * 389) % 1600; g2.fillRect(x, y, 3, 3); } }, { dof: 0.4 });   // night sky
  layer(g, cam, 1, g2 => { house(g2); bedroom(g2, t); hall(g2, t); kitchen(g2, t); debuggerPanel(g2, t); codeCard(g2, t);
    sign(g2, KIT, 200, 'Exception = the error object', 'thrown here: RAISED', at(C.objW)(t), 0.015);
    sign(g2, HALL, 210, 'The alarm, not the fire', 'CATCH cx_root', at(C.alarmW)(t), -0.015);
    sign(g2, CODE, 120, 'Where did it come from?', 'get_source_position( )', at(C.posW)(t), 0.01, '#1E6B45');
    if (t < C.s3 + 1.0) actor(g2, BED - 120, FL - 170, 1.25, t, 'dev', SEED(), { pose: 'shrug', mood: t < C.s2 + 1.5 ? 'sweat' : 'think', look: 1, talk: t > C.s2 && t < C.s2 + 2.8 });
    if (t > C.s5 && t < C.s7 + 0.4) actor(g2, DBG - 640, FL - 170, 1.2, t, 'dev', SEED() + 'b', { pose: t > C.hitW ? 'cheer' : 'type', mood: t > C.hitW ? 'happy' : 'neutral', look: 1, alpha: seg(t, C.s5, C.s5 + 0.5) });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(12,7,5,0.85)'; [[-2280, 1300], [-780, 1300], [820, 1300], [2270, 1300], [3770, 1300]].forEach(([x, y]) => g2.fillRect(x - 40, -1600, 80, 3200)); }, { dof: 0.8 });   // near door frames, blurred
  if (t < C.s2) headline(g, ['"Something went wrong."', 'But where?'], 150, 70, t, -0.6, ['where?']);
  else if (t < C.s3) { headline(g, ['02:07 AM.', 'Which line broke?'], 150, 76, t, C.s2, ['which']); bubble(g, CX + 20, 470, 'The order save says something went wrong.', seg(t, C.s2 + 0.1, C.s2 + 0.5)); }
  else if (t < C.s4) headline(g, ['The alarm is in the hall.', 'The fire is not.'], 150, 66, t, C.s3, ['fire']);
  else if (t < C.s5) headline(g, ['Raised here,', 'caught far away'], 150, 80, t, C.s4, ['raised']);
  else if (t < C.s6) headline(g, ['Breakpoint at', 'exception'], 150, 84, t, C.s5, ['exception']);
  else if (t < C.s7) { headline(g, ['It stops on', 'the exact line'], 150, 80, t, C.s6, ['exact']); vs(g, 560, at(C.hitW, 0.6)(t), ['20 breakpoints', 'still guessing'], ['1 exception bp', 'the raising line']); }
  else if (t < C.s8) headline(g, ['The object knows', 'where it came from'], 150, 72, t, C.s7, ['knows']);
  else { headline(g, ["Stop where it's raised,", "not where it's caught"], 150, 66, t, C.s8, ["raised,"]);
    chip(g, 1180, 'Which class catches every exception?', at(C.cmW - 0.1)(t), RED, '#FFFFFF', 30);
    chip(g, 1290, 'Send this to your on-call teammate', at(C.sendW - 0.1)(t), CRM, INK, 28); }
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => [['pop', s.t0 + 0.2]]),
  break: S(3, s => { C.alarmW = K(s, 'catches', 0.15); C.bpW = Math.max(C.alarmW + 1.0, K(s, 'breakpoints', 0.4, C.alarmW)); C.outW = Math.max(C.bpW + 1.8, K(s, 'smoke', 0.7, C.bpW)); return [['error', C.alarmW], ['tick', C.bpW], ['snap', C.outW]]; }),
  term: S(4, s => { C.objW = Math.max(s.t0 + 0.6, K(s, 'object', 0.3)); return [['land', C.objW]]; }),
  tool: S(5, s => { C.menuW = Math.max(s.t0 + 0.4, K(s, 'breakpoints', 0.2)); C.classW = Math.max(C.menuW + 2.2, K(s, 'class', 0.55, C.menuW)); C.rootW = Math.max(C.classW + 1.4, K(s, 'root', 0.8, C.classW)); return [['tick', C.menuW], ['tick', C.menuW + 0.7], ['tick', C.menuW + 1.4], ['land', C.classW], ['tick', C.rootW]]; }),
  hit: S(6, s => { C.hitW = Math.max(s.t0 + 0.8, K(s, 'stops', 0.3)); return [['snap', C.hitW]]; }),
  insider: S(7, s => { C.posW = Math.max(s.t0 + 1.5, K(s, 'source', 0.6)); return [['error', s.t0 + 0.3], ['land', C.posW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
