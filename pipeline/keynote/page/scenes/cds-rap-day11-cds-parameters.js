// CDS & RAP Mastery Day 11: CDS parameters (cinematic engine, 22 Dec 2026)
// CREATIVE DIRECTION: "The tailor shop". One long plum cutting table the camera travels along. The analogy runs start to
// end: a tailor keeps ONE shirt pattern and asks your size before he cuts; a CDS view WITH PARAMETERS is one view that
// asks for values (from date, to date) before it reads.
// Places: pattern rack (break: twelve copied views ZI_Sales_Jan ... Dec hang on the rack) -> order slip (term: the tailor's
// measurement slip with two boxes p_from / p_to) -> pattern-paper code card (with parameters / $parameters.p_from) ->
// cutting machine (call: ABAP SQL passes the values, only December pieces come out) -> mannequin (insider: colon inside
// CDS, @Environment.systemField #SYSTEM_DATE fills p_to with today).
// Motion: headline = a yellow MEASURING TAPE slides out under each line and the words appear as its brass tip passes them;
// wrong = the twelve copies are ROLLED UP like a fabric bolt and dropped into a remnants bin; entrance = pieces are PINNED
// on with a pin that pokes in; emphasis = a zigzag TAILOR'S CHALK mark under the key token; labels = paper pattern TAGS
// with a pin head; numbers = a tape-measure READOUT where the tape slides to the number.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const PLUM = '#22142E', PLUM2 = '#2F1C40', TABLE = '#4A2F5E', PINK = '#FF5FA2', TAPE = '#F2B33D', PAPER = '#F3E9D2', INK = '#1E1626', CHALK = '#FFFFFF', GRN = '#3FD58A', RED = '#FF5A5F', BRASS = '#C9A45C';
const C = {}, TAU = Math.PI * 2;
const FL = 330, RACK = -1550, SLIP = 0, CODE = 1500, MACH = 3000, DUMMY = 4450;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'tl';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

// ───────── world ─────────
function world(g) {
  g.fillStyle = PLUM2; g.fillRect(-3600, -2600, 11000, FL + 2600);
  g.strokeStyle = 'rgba(242,179,61,0.06)'; g.lineWidth = 2; for (let x = -3600; x < 7400; x += 120) { g.beginPath(); g.moveTo(x, -2600); g.lineTo(x, FL); g.stroke(); }   // pinstripe wallpaper
  g.fillStyle = TABLE; g.fillRect(-3600, FL, 11000, 60); g.fillStyle = '#170D20'; g.fillRect(-3600, FL + 60, 11000, 1400);
  g.fillStyle = 'rgba(242,179,61,0.5)'; for (let x = -3600; x < 7400; x += 40) g.fillRect(x, FL + 8, 2, x % 200 === 0 ? 26 : 12);   // ruler edge on the table
}
function chalk(g, x, y, w, k, col = CHALK) {   // zigzag tailor's chalk mark drawn left to right
  if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = 0.9; g.beginPath(); g.moveTo(x, y);
  const n = Math.max(2, Math.floor(w / 26)), m = Math.ceil(n * clamp(k)); for (let i = 1; i <= m; i++) g.lineTo(x + (w * i) / n, y + (i % 2 ? -9 : 9)); g.stroke(); g.restore();
}
function pin(g, x, y, k = 1, col = PINK) {   // a dressmaker pin that pokes in
  if (k <= 0) return; const d = lerp(-40, 0, eo(clamp(k))); g.save(); g.globalAlpha = clamp(k * 3);
  g.strokeStyle = '#C8CDD4'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + d); g.lineTo(x + 22, y + 30 + d); g.stroke();
  g.fillStyle = col; g.beginPath(); g.arc(x, y + d, 11, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.arc(x - 3, y - 3 + d, 4, 0, TAU); g.fill(); g.restore();
}
function ptag(g, x, y, plain, term, a, rot = 0, bg = PAPER) {   // paper pattern tag: plain words big, the term small
  if (a <= 0) return; g.save(); g.translate(x, y + lerp(-30, 0, eo(clamp(a)))); g.rotate(rot); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 80;
  lift(g, 8, 0.4); g.fillStyle = bg; g.beginPath(); g.moveTo(-w / 2 + 30, -48); g.lineTo(w / 2, -48); g.lineTo(w / 2, 48); g.lineTo(-w / 2 + 30, 48); g.lineTo(-w / 2, 0); g.closePath(); g.fill(); flat(g);
  g.save(); g.strokeStyle = 'rgba(30,22,38,0.35)'; g.lineWidth = 2; g.setLineDash([8, 6]); g.strokeRect(-w / 2 + 40, -38, w - 50, 76); g.restore();
  txt(g, plain, 18, -12, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 18, 24, 22, { color: '#B0306E', align: 'center', wt: 800, fam: 'JBMono' });
  g.restore(); pin(g, x - w / 2 + 22, y - 4, a);
}
function pattern(g, x, y, w, h, label, col = PAPER, rot = 0, a = 1) {   // a hanging paper shirt pattern with a view name
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a);
  g.strokeStyle = BRASS; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -h / 2 - 40); g.lineTo(0, -h / 2); g.stroke();
  lift(g, 10, 0.35); g.fillStyle = col; g.beginPath(); g.moveTo(-w * 0.28, -h / 2); g.lineTo(w * 0.28, -h / 2); g.lineTo(w / 2, -h / 2 + h * 0.22); g.lineTo(w * 0.36, -h / 2 + h * 0.32);
  g.lineTo(w * 0.36, h / 2); g.lineTo(-w * 0.36, h / 2); g.lineTo(-w * 0.36, -h / 2 + h * 0.32); g.lineTo(-w / 2, -h / 2 + h * 0.22); g.closePath(); g.fill(); flat(g);
  g.save(); g.strokeStyle = 'rgba(30,22,38,0.3)'; g.setLineDash([6, 5]); g.lineWidth = 2; g.stroke(); g.restore();
  txt(g, label, 0, h * 0.12, Math.min(22, w * 0.095), { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function rack(g, t) {   // twelve copied views on a rail; later rolled up like a bolt and dropped in the remnants bin
  const n = t < C.s2 ? 12 : t > C.copyW ? Math.floor(clamp((t - C.copyW) / 2.2) * 12 + 0.999) : 1, roll = t > C.rollW ? seg(t, C.rollW, C.rollW + 1.3) : 0;
  g.fillStyle = BRASS; g.fillRect(RACK - 560, -720, 1120, 12);
  txt(g, 'COPIED VIEWS', RACK, -770, 28, { color: TAPE, align: 'center', wt: 900, ls: 4 });
  if (roll < 0.35) MONTHS.slice(0, n).forEach((m, i) => { const col = i % 4, row = Math.floor(i / 4), k = roll / 0.35;
    const x = lerp(RACK - 405 + col * 270, RACK, k), y = lerp(-560 + row * 290, -300, k);
    pattern(g, x, y, lerp(220, 120, k), lerp(240, 120, k), 'ZI_Sales_' + m, i === 11 ? '#FFE3EF' : PAPER, Math.sin(t * 2 + i) * 0.03 * (1 - k)); });
  // remnants bin + the rolled bolt
  g.fillStyle = '#3A2450'; rr(g, RACK - 220, 60, 440, 230, 18); g.fill(); txt(g, 'REMNANTS', RACK, 175, 30, { color: 'rgba(243,233,210,0.5)', align: 'center', wt: 900, ls: 4 });
  if (roll >= 0.35) { const k = seg(roll, 0.35, 1), y = lerp(-300, 110, k * k), r = 70; g.save(); g.translate(RACK + Math.sin(k * 3) * 30, y); g.rotate(k * 7);
    lift(g, 10, 0.4); g.fillStyle = PAPER; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); flat(g); g.strokeStyle = 'rgba(30,22,38,0.35)'; g.lineWidth = 3;
    for (let i = 1; i < 6; i++) { g.beginPath(); g.arc(0, 0, r * i / 6, 0, TAU * 0.85); g.stroke(); } g.restore();
    if (k > 0.9) txt(g, '12 copies gone', RACK, -40, 34, { color: GRN, align: 'center', wt: 900 }); }
  if (t > C.loopW && t < C.s4 + 0.5) { const a = seg(t, C.loopW, C.loopW + 0.5);   // or: read everything, throw most away
    g.save(); g.globalAlpha = a; for (let i = 0; i < 26; i++) { const yy = -640 + ((t * 300 + i * 61) % 900); g.fillStyle = i % 9 === 0 ? PINK : 'rgba(243,233,210,0.8)'; rr(g, RACK + 620 + (i % 3) * 40, yy, 30, 18, 4); g.fill(); } g.restore();
    ptag(g, RACK + 680, -760, 'Read all, keep few', 'SELECT * + IF in LOOP', a, 0.03, '#FFD0D0'); }
}
function slip(g, t) {   // the tailor's measurement slip = the parameter list
  const x = SLIP, y = -300, a1 = at(C.fromW)(t), a2 = at(C.toW)(t); lift(g, 18, 0.45); g.fillStyle = PAPER; rr(g, x - 380, y - 330, 760, 660, 10); g.fill(); flat(g);
  g.fillStyle = PINK; rr(g, x - 380, y - 330, 760, 80, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, 'ORDER SLIP  ·  tell me first', x - 350, y - 290, 28, { color: INK, wt: 900, ls: 2 });
  txt(g, 'Shirt pattern: ONE', x - 340, y - 190, 32, { color: INK, wt: 900 });
  [[y - 80, 'From date', 'p_from : abap.dats', '01.12.2026', a1], [y + 80, 'To date', 'p_to : abap.dats', '31.12.2026', a2]].forEach(([yy, lab, term, v, a]) => {
    txt(g, lab, x - 340, yy - 20, 32, { color: INK, wt: 900 }); txt(g, term, x - 340, yy + 22, 22, { color: '#B0306E', wt: 800, fam: 'JBMono' });
    g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x + 20, yy - 44, 320, 88);
    if (a > 0) { g.save(); g.globalAlpha = clamp(a * 2); txt(g, v, x + 180, yy, 40, { color: '#2A1A40', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); chalk(g, x + 40, yy + 58, 280, seg(a, 0.4, 1)); } });
  txt(g, 'then I cut', x, y + 260, 30, { color: '#7A6A80', align: 'center', wt: 800 });
}
const KW = /^(define|view|entity|with|parameters|as|select|from|key|where|between|and|SELECT|FROM|FIELDS|INTO|TABLE)$/;
function codeCard(g, x, y, title, lines, o = {}) {   // pattern-paper code card with a dotted grain
  const w = o.w || 920, px = o.px || 28, h = 110 + lines.length * 56; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  lift(g, 18, 0.45); g.fillStyle = PAPER; rr(g, -w / 2, -h / 2, w, h, 8); g.fill(); flat(g);
  g.fillStyle = 'rgba(30,22,38,0.06)'; for (let yy = -h / 2 + 70; yy < h / 2; yy += 28) for (let xx = -w / 2 + 14; xx < w / 2; xx += 28) g.fillRect(xx, yy, 3, 3);
  g.fillStyle = INK; rr(g, -w / 2, -h / 2, w, 60, { upperLeft: 8, upperRight: 8 }); g.fill(); txt(g, title, -w / 2 + 24, -h / 2 + 31, 25, { color: TAPE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 100 + i * 56; let xx = -w / 2 + 28; g.font = `700 ${px}px JBMono`;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; const tw = (g.font = `700 ${px}px JBMono`, g.measureText(tk).width), hot = o.hot ? o.hot(i, tk) : 0;
      const col = tk.includes('$parameters') || /^p_(from|to)/.test(tk) || tk.includes('(') && /p_/.test(tk) ? '#B0306E' : tk.startsWith('@') ? '#8A5A00' : KW.test(tk) ? '#3B4FB8' : INK;
      txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); if (hot > 0) chalk(g, xx, yy + 26, tw, hot, PINK); xx += tw; }); });
  g.restore();
}
function machine(g, t) {   // cutting machine: values go in, only December pieces come out
  const x = MACH, k = at(C.passW, 0.6)(t), out = at(C.onlyW, 2.0)(t);
  lift(g, 20, 0.5); g.fillStyle = '#3A2450'; rr(g, x - 300, -420, 600, 520, 28); g.fill(); flat(g);
  g.fillStyle = '#2A1A3A'; rr(g, x - 240, -360, 480, 160, 16); g.fill(); txt(g, 'ZI_SalesByDate', x, -320, 30, { color: TAPE, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, '( p_from = 01.12 , p_to = 31.12 )', x, -250, 24, { color: k > 0 ? PINK : 'rgba(255,255,255,0.25)', align: 'center', wt: 800, fam: 'JBMono' });
  g.save(); g.translate(x, -60); g.rotate(t * 6 * (k > 0 ? 1 : 0.1)); g.fillStyle = '#C8CDD4'; for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); rr(g, -10, -110, 20, 70, 6); g.fill(); } g.fillStyle = BRASS; g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.fill(); g.restore();
  // output tray: only December rows
  g.fillStyle = '#2A1A3A'; rr(g, x - 360, 120, 720, 190, 16); g.fill();
  for (let i = 0; i < 4; i++) { const a = clamp(out * 4 - i); if (a <= 0) continue; const xx = x - 270 + i * 180;
    g.save(); g.globalAlpha = a; g.translate(xx, lerp(40, 215, eo(a))); lift(g, 6, 0.35); g.fillStyle = '#FFE3EF'; rr(g, -76, -46, 152, 92, 8); g.fill(); flat(g);
    txt(g, ['02.12', '09.12', '17.12', '28.12'][i], 0, -12, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'Dec', 0, 22, 22, { color: '#B0306E', align: 'center', wt: 900 }); g.restore(); }
}
function mannequin(g, t) {   // dress form with the two insider tags
  const x = DUMMY; g.fillStyle = BRASS; g.fillRect(x - 6, -20, 12, 340); g.fillRect(x - 120, 300, 240, 14);
  lift(g, 16, 0.45); g.fillStyle = '#E9D8C0'; g.beginPath(); g.moveTo(x - 170, -520); g.quadraticCurveTo(x, -600, x + 170, -520); g.quadraticCurveTo(x + 120, -280, x + 150, -40); g.quadraticCurveTo(x, 10, x - 150, -40); g.quadraticCurveTo(x - 120, -280, x - 170, -520); g.fill(); flat(g);
  g.strokeStyle = TAPE; g.lineWidth = 14; g.beginPath(); g.moveTo(x - 160, -500); g.quadraticCurveTo(x - 20, -250, x + 140, -60); g.stroke();
}
function readout(g, x, y, label, val, k, col) {   // tape-measure readout: the tape slides to the number
  g.save(); lift(g, 10, 0.4); g.fillStyle = INK; rr(g, x - 300, y - 62, 600, 124, 18); g.fill(); flat(g); txt(g, label, x - 270, y, 30, { color: PAPER, wt: 900 });
  g.save(); g.beginPath(); g.rect(x + 20, y - 40, 250, 80); g.clip(); const off = lerp(260, 0, eo(clamp(k)));
  g.fillStyle = TAPE; g.fillRect(x + 20, y - 40, 250, 80); g.fillStyle = INK; for (let i = 0; i < 30; i++) g.fillRect(x + 20 + i * 12 - (off % 12), y - 40, 2, i % 5 ? 14 : 26);
  txt(g, String(val), x + 145, y + 10, 46, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); g.restore();
}

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // a measuring tape slides out under each line; words appear as its tip passes
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.3, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 40, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(34,20,46,0.93)'; rr(g, x0, y0, bw, bh, 16); g.fill();
  lines.forEach((l, i) => { const k = eo(seg(t, t0 + i * 0.2, t0 + i * 0.2 + 0.55)), base = y0 + 20 + lh * (i + 1), tip = x0 + 30 + (bw - 60) * k;
    g.fillStyle = TAPE; g.fillRect(x0 + 30, base - 14, tip - x0 - 30, 12); g.fillStyle = INK; for (let x = x0 + 34; x < tip; x += 14) g.fillRect(x, base - 14, 2, (x - x0) % 70 < 14 ? 9 : 5);
    g.fillStyle = BRASS; g.fillRect(tip - 4, base - 20, 10, 24);
    let x = CX - g.measureText(l).width / 2; l.split(' ').forEach(w => { const ww = g.measureText(w + ' ').width; if (x + ww * 0.4 < tip) { const on = hot.includes(w.replace(/[^\w$.:]/g, '').toLowerCase());
      txt(g, w, x, base - lh / 2 - 6, size, { color: on ? PINK : PAPER, wt: 900 }); } x += ww; }); });
  g.restore();
}
function bubble(g, x, y, s, a, w = 800) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 60); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 140, 50); g.lineTo(w / 2 - 70, 130); g.lineTo(w / 2 - 200, 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 10); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(34,20,46,0.95)'; rr(g, x - 238, y - 74, 476, 148, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 26 + i * 50, i ? 26 : 34, { color: i ? PAPER : col, align: 'center', wt: 900, fam: i ? 'InterTight' : 'JBMono' })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: RACK + 40, y: -230, dolly: -0.16, rot: -0.01 }], [C.s2 - 0.2, { x: RACK + 20, y: -250, dolly: -0.08, rot: 0 }, 'o'],
    [C.s2 + 0.9, { x: SLIP - 960, y: -230, dolly: -0.16 }, 'io'], [C.s3 - 0.2, { x: SLIP - 930, y: -230, dolly: -0.12 }, 'lin'],
    [C.s3 + 1.1, { x: RACK + 60, y: -250, dolly: -0.14, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: RACK + 80, y: -240, dolly: -0.1, rot: 0.01 }, 'lin'],
    [C.s4 + 1.0, { x: SLIP, y: -300, dolly: -0.02, rot: 0 }, 'io'], [C.s5 - 0.2, { x: SLIP, y: -310, dolly: 0.05 }, 'lin'],
    [C.s5 + 1.1, { x: CODE, y: -330, dolly: -0.04, rot: -0.008 }, 'io'], [C.s6 - 0.2, { x: CODE, y: -330, dolly: 0.02, rot: -0.008 }, 'lin'],
    [C.s6 + 1.1, { x: MACH, y: -300, dolly: -0.24, rot: 0 }, 'o'], [C.s7 - 0.2, { x: MACH, y: -300, dolly: -0.2 }, 'lin'],
    [C.s7 + 1.3, { x: DUMMY - 80, y: -300, dolly: -0.14, rot: 0.01 }, 'io'], [C.s8 - 0.2, { x: DUMMY - 80, y: -300, dolly: -0.08, rot: 0.01 }, 'lin'],
    [C.s8 + 2.0, { x: CODE, y: -260, dolly: -0.5, rot: 0 }, 'io'], [C.end, { x: CODE, y: -250, dolly: -0.55 }]];
  const cam = camAt(keys, t);
  g.fillStyle = PLUM; g.fillRect(0, 0, W, H); keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,214,170,0.12)' });
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#1A0F24'; g2.fillRect(-4600, -3000, 14000, 3600); g2.fillStyle = 'rgba(255,95,162,0.05)'; for (let x = -4600; x < 9400; x += 460) { g2.beginPath(); g2.arc(x, -900, 120, 0, TAU); g2.fill(); } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { world(g2);
    rack(g2, t);
    slip(g2, t);
    // ── code card: the view with parameters
    const c1 = C.s5 ? at(C.withW)(t) : 0;
    codeCard(g2, CODE, -330, 'ZI_SalesByDate  ·  ONE PATTERN', ['define view entity ZI_SalesByDate', '  with parameters p_from : abap.dats,', '                  p_to   : abap.dats', '  as select from vbak', '{ key vbeln as SalesOrder, erdat }', 'where erdat between $parameters.p_from', '                and $parameters.p_to'],
      { w: 960, px: 27, hot: (i, tk) => ((i === 1 && tk === 'parameters') ? c1 : 0) || (i === 5 && tk.startsWith('$parameters') ? at(C.dollarW)(t) : 0) });
    ptag(g2, CODE - 200, 170, 'The size the tailor asked for', '$parameters.p_from', at(C.dollarW)(t), -0.02);
    // ── machine (ABAP SQL call)
    machine(g2, t);
    codeCard(g2, MACH, -720, 'IN YOUR PROGRAM  ·  ABAP SQL', ["SELECT FROM zi_salesbydate(", "    p_from = '20261201', p_to = '20261231' )", '  FIELDS salesorder, erdat', '  INTO TABLE @DATA(lt_dec).'], { w: 960, px: 27, a: at(C.programW)(t), hot: (i, tk) => (i === 1 && tk === 'p_from' ? at(C.passW)(t) : 0) });
    // ── mannequin (insider)
    mannequin(g2, t);
    ptag(g2, DUMMY - 40, -560, 'Inside CDS: colon', 'zi_salesbydate( p_from: $parameters.p_from )', at(C.colonW)(t), -0.02);
    ptag(g2, DUMMY - 40, -330, 'Skip it? Today', '@Environment.systemField: #SYSTEM_DATE', at(C.sysW)(t), 0.02, '#FFE3EF');
    if (t > C.sysW) readout(g2, DUMMY - 40, 140, 'p_to filled with', 'sy-datum', at(C.sysW + 0.6, 0.8)(t), '#B0306E');
    // ── asker: curious fresher; the tailor
    const pose = t < C.s3 ? (t < C.tailorW ? 'shrug' : 'point') : t < C.s4 ? 'facepalm' : 'cheer', mood = t < C.tailorW ? 'think' : t < C.s4 && t > C.s3 ? 'sweat' : 'happy';
    if (t < C.s4 + 1.2) actor(g2, SLIP - 760, FL - 170, 1.25, t, 'intern', SEED(), { pose, mood, look: 1, talk: t > C.s2 && t < C.s2 + 2.2 });
    if (t > C.s2 && t < C.s4 + 1.2) actor(g2, SLIP - 1180, FL - 170, 1.2, t, 'shopkeeper', SEED() + 'tailor', { pose: t > C.tailorW ? 'point' : 'stand', mood: 'smug', look: 1, alpha: seg(t, C.s2, C.s2 + 0.5) });
  });
  layer(g, cam, 0.62, g2 => { g2.strokeStyle = 'rgba(242,179,61,0.4)'; g2.lineWidth = 26; [[-1800, 1000], [1500, 1080], [4300, 1020]].forEach(([x, y]) => { g2.beginPath(); g2.moveTo(x - 900, y + 260); g2.bezierCurveTo(x - 300, y - 120, x + 300, y - 140, x + 900, y + 260); g2.stroke(); }); }, { dof: 0.7 });   // foreground measuring tapes, blurred
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['12 monthly views?', 'One is enough.'], 150, 82, t, -1, ['12', 'one']);
  else if (t < C.s3) { headline(g, ['A new view for', 'every month?'], 150, 78, t, C.s2, ['every']); bubble(g, CX + 20, 470, 'A new view every month?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 760); }
  else if (t < C.s4) headline(g, ['Twelve copies.', 'Or read it all.'], 150, 80, t, C.s3, ['twelve']);
  else if (t < C.s5) { headline(g, ['The view asks', 'before it reads'], 150, 80, t, C.s4, ['asks']); ptag(g, CX, 1430, 'Values the view asks for', 'CDS parameter', at(C.termW - 0.1)(t), -0.01); }
  else if (t < C.s6) headline(g, ['with parameters', '+ $parameters'], 150, 80, t, C.s5, ['parameters', '$parameters']);
  else if (t < C.s7) { headline(g, ['Pass the values', 'in brackets'], 150, 80, t, C.s6, ['brackets']); vs(g, 560, at(C.onlyW - 0.2, 0.6)(t), ['12 views', 'or read all, filter'], ['1 view', 'only December']); }
  else if (t < C.s8) headline(g, ['Insider:', 'colon + system date'], 150, 78, t, C.s7, ['colon']);
  else { headline(g, ['Parameters: the view', 'asks first, then reads'], 150, 68, t, C.s8, ['asks']);
    chip(g, 1180, 'In CDS: colon or equals? Comment it', at(C.cmW - 0.1)(t), PINK, INK, 32);
    chip(g, 1290, 'Day 12 tomorrow 10 AM: CASE and CAST in CDS', at(C.nextW - 0.1)(t), PAPER, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.tailorW = K(s, 'tailor', 0.45); return [['pop', s.t0 + 0.2], ['tick', C.tailorW]]; }),
  break: S(3, s => { C.copyW = K(s, 'copies', 0.25); C.loopW = Math.max(C.copyW + 2.4, K(s, 'reads', 0.65, C.copyW)); C.rollW = s.t1 - 1.4; return [['tick', C.copyW], ['error', C.loopW]]; }),
  term: S(4, s => { C.termW = Math.max(s.t0 + 1.0, K(s, 'parameter', 0.5)); C.fromW = Math.max(C.termW + 0.4, K(s, 'name', 0.7, C.termW)); C.toW = C.fromW + 0.8; return [['land', C.termW], ['tick', C.fromW], ['tick', C.toW]]; }),
  code: S(5, s => { C.withW = s.t0 + 0.5; C.dollarW = Math.max(C.withW + 1.2, K(s, 'dollar', 0.5)); return [['tick', C.withW], ['land', C.dollarW]]; }),
  call: S(6, s => { C.programW = s.t0 + 0.3; C.passW = Math.max(C.programW + 1.0, K(s, 'pass', 0.3)); C.onlyW = Math.max(C.passW + 1.2, K(s, 'only', 0.7, C.passW)); return [['tick', C.passW], ['snap', C.onlyW]]; }),
  insider: S(7, s => { C.colonW = Math.max(s.t0 + 0.6, K(s, 'colon', 0.3)); C.sysW = Math.max(C.colonW + 1.4, K(s, 'environment', 0.6, C.colonW)); return [['tick', C.colonW], ['land', C.sysW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.5); C.nextW = Math.max(C.cmW + 0.8, K(s, 'twelve', 0.65, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
