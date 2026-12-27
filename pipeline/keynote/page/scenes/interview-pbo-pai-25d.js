// 21:15 "Interviewer asks: explain PBO and PAI" (cinematic engine, 28 Dec 2026)
// CREATIVE DIRECTION: "The bank counter". A teller slides a filled-in form out under the glass before you write anything
// (PBO = process before output), you fill it and push it back, the teller reads and checks it (PAI = process after input),
// then slides it out again: every Enter is one full turn. One navy-and-brass banking hall; the form is screen 0100.
// A loop diagram PBO -> SCREEN -> USER -> PAI grows piece by piece at the side.
// Motion: headline = EMBOSSED letters press up from the paper with a light sweep; wrong = the wrong-answer slip is
// SHREDDED into strips; entrance = forms SLIDE through the counter tray under the glass; emphasis = a brass BELL ring
// pulses around the word; labels = DEPOSIT SLIPS with a perforated counterfoil; numbers = a red LED TOKEN display.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const NAVY = '#0E1A33', NAVY2 = '#172748', MARBLE = '#E9E4DA', BRASS = '#C9A24B', BRASS2 = '#8E6F2C', PAPER = '#FFFDF6', INK = '#16202E', ORANGE = '#FF8A3D', RED = '#FF4F4F', GRN = '#3FD28A', GLASS = 'rgba(180,220,255,0.10)';
const C = {}, TAU = Math.PI * 2;
const FL = 400, CNT = 0, LOOP = 1700;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'bank';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g) {
  g.fillStyle = NAVY2; g.fillRect(-3000, -2600, 8000, FL + 2600);
  g.fillStyle = 'rgba(201,162,75,0.10)'; for (let x = -3000; x < 5000; x += 400) { rr(g, x + 60, -1500, 280, 1300, 140); g.fill(); }   // arched wall panels
  g.fillStyle = MARBLE; g.fillRect(-3000, FL - 120, 8000, 120); g.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = -3000; x < 5000; x += 160) g.fillRect(x, FL - 120, 3, 120);   // marble counter front
  g.fillStyle = BRASS; g.fillRect(-3000, FL - 130, 8000, 12); g.fillStyle = '#0A1426'; g.fillRect(-3000, FL, 8000, 1400);
}
function grille(g, x, y, w, h) {   // brass grille + glass over the counter window
  g.fillStyle = GLASS; g.fillRect(x - w / 2, y - h, w, h); g.strokeStyle = BRASS; g.lineWidth = 6;
  for (let xx = x - w / 2; xx <= x + w / 2; xx += 90) { g.beginPath(); g.moveTo(xx, y - h); g.lineTo(xx, y - h * 0.62); g.stroke(); }
  g.lineWidth = 10; g.strokeRect(x - w / 2, y - h, w, h); g.beginPath(); g.moveTo(x - w / 2, y - h * 0.62); g.lineTo(x + w / 2, y - h * 0.62); g.stroke();
  g.fillStyle = BRASS2; rr(g, x - 260, y - 22, 520, 36, 8); g.fill();   // the slide tray slot
}
function form(g, x, y, s, t, st) {   // screen 0100 as a bank form; st = { filled, title, hidden, typed, err, chain }
  g.save(); g.translate(x, y); g.scale(s, s); lift(g, 14, 0.4); g.fillStyle = PAPER; rr(g, -300, -380, 600, 760, 12); g.fill(); flat(g);
  g.fillStyle = INK; rr(g, -300, -380, 600, 76, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, st.title ? 'Create Customer · 0100' : 'Screen 0100', -270, -342, 30, { color: PAPER, wt: 900 });
  const rows = [['Customer', st.typed ? '10045' : ''], ['Country', st.filled ? 'IN' : ''], ['Credit limit', st.hidden ? '' : (st.filled ? '50,000' : '')]];
  rows.forEach(([l, v], i) => { const yy = -230 + i * 140, hide = st.hidden && i === 2; g.save(); g.globalAlpha = hide ? 0.25 : 1;
    txt(g, l, -260, yy - 26, 26, { color: '#5A6676', wt: 800 }); g.strokeStyle = st.err && i === 0 ? RED : '#9AA5B4'; g.lineWidth = st.err && i === 0 ? 5 : 3; g.strokeRect(-260, yy, 520, 64);
    if (v) txt(g, v, -240, yy + 33, 34, { color: i === 0 && st.typed ? '#1A56C9' : INK, wt: 800, fam: 'JBMono' }); if (hide) txt(g, 'hidden for this user', -240, yy + 33, 26, { color: '#5A6676', wt: 700 }); g.restore(); });
  [['SAVE', ORANGE], ['BACK', '#9AA5B4']].forEach(([b, col], i) => { g.fillStyle = col; rr(g, -260 + i * 280, 220, 240, 76, 38); g.fill(); txt(g, b, -140 + i * 280, 258, 30, { color: INK, align: 'center', wt: 900 }); });
  if (st.press > 0) { g.save(); g.globalAlpha = 1 - st.press; g.strokeStyle = ORANGE; g.lineWidth = 8; g.beginPath(); g.arc(-140, 258, 60 + st.press * 90, 0, TAU); g.stroke(); g.restore(); }
  g.restore();
}
function slip(g, x, y, plain, term, a, bg = PAPER) {   // deposit-slip label with a perforated counterfoil
  if (a <= 0) return; g.save(); g.translate(lerp(x - 80, x, eo(clamp(a))), y); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 150;
  lift(g, 8, 0.4); g.fillStyle = bg; rr(g, -w / 2, -50, w, 100, 6); g.fill(); flat(g); g.fillStyle = ORANGE; rr(g, -w / 2, -50, 70, 100, { upperLeft: 6, lowerLeft: 6 }); g.fill();
  g.save(); g.setLineDash([6, 6]); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 70, -50); g.lineTo(-w / 2 + 70, 50); g.stroke(); g.restore();
  txt(g, plain, 35, -12, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 35, 26, 22, { color: '#B4501A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function bell(g, x, y, r, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = BRASS; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, r * (1 + k * 0.4), 46 * (1 + k * 0.4), 0, 0, TAU); g.stroke(); g.restore(); }
function loopDiagram(g, x, y, t) {   // PBO -> SCREEN -> USER -> PAI -> back to PBO
  const nodes = [['PBO', 'before output', ORANGE, C.pboW], ['SCREEN', 'shown', MARBLE, C.pboW + 1.5], ['USER', 'types + Enter', MARBLE, C.typeW], ['PAI', 'after input', GRN, C.paiW]], R = 330;
  nodes.forEach(([n, sub, col, w], i) => { const a = at(w, 0.6)(t); if (a <= 0) return; const ang = -Math.PI / 2 + i * TAU / 4, nx = x + Math.cos(ang) * R, ny = y + Math.sin(ang) * R;
    g.save(); g.globalAlpha = clamp(a * 2); g.translate(nx, ny); g.scale(back(clamp(a), 1.6), back(clamp(a), 1.6)); lift(g, 10, 0.4); g.fillStyle = '#0A1426'; rr(g, -150, -64, 300, 128, 20); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    txt(g, n, 0, -16, 44, { color: col, align: 'center', wt: 900 }); txt(g, sub, 0, 32, 24, { color: MARBLE, align: 'center', wt: 800 }); g.restore();
    if (i > 0 || t > C.circW) { const prev = i === 0 ? 3 : i - 1, a0 = -Math.PI / 2 + prev * TAU / 4 + 0.32, a1 = ang - 0.32, k = i === 0 ? at(C.circW, 0.8)(t) : a;
      g.save(); g.strokeStyle = BRASS; g.lineWidth = 6; g.beginPath(); g.arc(x, y, R, a0, lerp(a0, a1 < a0 ? a1 + TAU : a1, eo(k))); g.stroke(); g.restore(); } });
  if (t > C.circW + 0.8) { const a = -Math.PI / 2 + ((t - C.circW) * 1.6) % TAU; g.fillStyle = ORANGE; g.beginPath(); g.arc(x + Math.cos(a) * R, y + Math.sin(a) * R, 16, 0, TAU); g.fill(); }   // the Enter travelling round
}
function token(g, x, y, n, k) { g.save(); g.fillStyle = '#1B0606'; rr(g, x - 150, y - 60, 300, 120, 12); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 5; g.stroke();
  txt(g, 'ENTER #', x - 120, y, 26, { color: '#FF9A9A', wt: 900, fam: 'JBMono' }); txt(g, String(Math.round(lerp(n - 1, n, eo(k)))), x + 90, y, 64, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function emboss(g, lines, y0, size, t, t0, hot = []) {   // embossed headline: letters press up from cream paper, a light sweep passes
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.28, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  lift(g, 12, 0.45); g.fillStyle = MARBLE; rr(g, x0, y0, bw, bh, 10); g.fill(); flat(g); g.strokeStyle = BRASS; g.lineWidth = 5; g.strokeRect(x0 + 10, y0 + 10, bw - 20, bh - 20);
  const k = eo(seg(t, t0, t0 + 0.6)), sweep = x0 + lerp(-200, bw + 200, seg(t, t0 + 0.2, t0 + 1.0));
  lines.forEach((l, i) => { const yy = y0 + 22 + lh * (i + 0.5); let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); g.save(); g.globalAlpha = k;
      txt(g, w, x + 2 * k, yy + 3 * k, size, { color: 'rgba(0,0,0,0.25)', wt: 900 }); txt(g, w, x - 1, yy - 1, size, { color: 'rgba(255,255,255,0.9)', wt: 900 }); txt(g, w, x, yy, size, { color: on ? '#C4561B' : INK, wt: 900 }); g.restore();
      x += g.measureText(w + ' ').width; }); });
  g.save(); g.beginPath(); g.rect(x0, y0, bw, bh); g.clip(); const gr = g.createLinearGradient(sweep - 120, 0, sweep + 120, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x0, y0, bw, bh); g.restore();
  g.restore();
}
function shred(g, x, y, s, k) {   // wrong answer slip fed into a shredder, strips fall
  g.save(); g.fillStyle = '#2C3A55'; rr(g, x - 260, y + 40, 520, 120, 16); g.fill(); g.fillStyle = '#0A1426'; g.fillRect(x - 220, y + 36, 440, 14);
  const d = eio(clamp(k)); g.save(); g.beginPath(); g.rect(x - 300, y - 300, 600, 340); g.clip(); g.fillStyle = PAPER; rr(g, x - 220, y - 120 + d * 160, 440, 110, 6); g.fill();
  txt(g, s, x, y - 65 + d * 160, 32, { color: RED, align: 'center', wt: 900 }); g.restore();
  if (k > 0.2) for (let i = 0; i < 11; i++) { const fy = y + 160 + (k - 0.2) * 420 + Math.sin(i * 1.7) * 30; g.save(); g.globalAlpha = 1 - clamp((k - 0.8) * 5); g.fillStyle = PAPER; g.fillRect(x - 210 + i * 40, fy - 60, 30, 120 * d); g.restore(); }
  g.restore();
}
function bubble(g, x, y, s, a, w = 800) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -58, w, 116, 58); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 140, 50); g.lineTo(w / 2 - 70, 130); g.lineTo(w / 2 - 200, 54); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 800); g.scale(s, s); g.translate(-CX, -800);
  lift(g, 20, 0.5); g.fillStyle = BRASS; rr(g, 50, 430, 980, 720, 26); g.fill(); flat(g); g.fillStyle = '#0A1426'; rr(g, 66, 446, 948, 688, 20); g.fill();
  txt(g, 'INTERVIEW BONUS  ·  when values arrive', CX, 500, 32, { color: BRASS, align: 'center', wt: 900 });
  const lines = ['PROCESS AFTER INPUT.', '  FIELD kunnr MODULE check_kunnr.', '  CHAIN.', '    FIELD: land1, klimk.', '    MODULE check_credit.', '  ENDCHAIN.'];
  lines.forEach((l, i) => { const a = i === 1 ? 1 : i >= 2 ? at(C.chainW + (i - 2) * 0.15)(t) : 1; g.save(); g.globalAlpha = a; txt(g, l, 120, 590 + i * 56, 32, { color: /FIELD|CHAIN|ENDCHAIN|MODULE|PROCESS/.test(l.trim().split(' ')[0]) ? '#9CC3FF' : MARBLE, wt: 700, fam: 'JBMono' }); g.restore(); });
  bell(g, 470, 646, 300, seg(t, C.fieldW, C.fieldW + 0.8));
  txt(g, 'kunnr reaches your program here, not before', CX, 960, 30, { color: ORANGE, align: 'center', wt: 900 });
  txt(g, 'error in check_kunnr: only Customer stays open', CX, 1020, 28, { color: MARBLE, align: 'center', wt: 800 });
  txt(g, 'CHAIN: all its fields stay open together', CX, 1076, 28, { color: GRN, align: 'center', wt: 800 });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: CNT + 120, y: -420, dolly: -0.05, rot: -0.012 }], [C.s2, { x: CNT + 60, y: -420, dolly: -0.16, rot: 0 }, 'o'], [C.s3 - 0.2, { x: CNT + 60, y: -420, dolly: -0.2 }, 'lin'],
    [C.s3 + 1.0, { x: CNT - 700, y: -240, dolly: -0.34, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: CNT - 680, y: -240, dolly: -0.3, rot: 0.01 }, 'lin'],
    [C.s4 + 0.9, { x: CNT, y: -420, dolly: -0.1, rot: 0 }, 'io'], [C.s5 - 0.2, { x: CNT, y: -420, dolly: -0.04 }, 'lin'],
    [C.s5 + 0.6, { x: CNT + 40, y: -400, dolly: -0.12, rot: -0.008 }, 'o'], [C.s6 - 0.2, { x: CNT + 40, y: -420, dolly: -0.06, rot: -0.008 }, 'lin'],
    [C.s6 + 1.1, { x: LOOP, y: -460, dolly: -0.12, rot: 0 }, 'io'], [C.s7 - 0.2, { x: LOOP, y: -460, dolly: -0.04 }, 'lin'],
    [C.s8 + 0.2, { x: LOOP, y: -470, dolly: -0.12 }, 'io'], [C.cmW, { x: LOOP, y: -470, dolly: -0.6 }, 'io'], [C.end, { x: LOOP - 250, y: -460, dolly: -0.8, rot: 0.01 }, 'lin']];
  const cam = camAt(keys, t);
  g.fillStyle = NAVY; g.fillRect(0, 0, W, H); keyLight(g, { x: 230, y: 250, r: 1500, warm: 'rgba(255,220,170,0.12)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#0A1428'; g2.fillRect(-5000, -3400, 12000, 4200); g2.strokeStyle = 'rgba(201,162,75,0.10)'; g2.lineWidth = 10; for (let x = -5000; x < 7000; x += 800) { g2.beginPath(); g2.arc(x, -800, 300, Math.PI, 0); g2.stroke(); } }, { dof: 0.4 });   // far arches
  layer(g, cam, 1, g2 => { world(g2); grille(g2, CNT, FL - 130, 1040, 1200);
    // the form: slides out (PBO), gets filled (user), slides back in (PAI), out again
    const out1 = at(C.pboW, 0.9)(t), back1 = at(C.paiW - 0.6, 0.7)(t), out2 = at(C.againW, 0.9)(t);
    let fy = lerp(-200, -500, eo(out1)); if (t > C.paiW - 0.6) fy = lerp(-500, -250, eio(back1)); if (t > C.againW) fy = lerp(-250, -500, eo(out2));
    const st = { title: t > C.titleW, filled: t > C.fillW, hidden: t > C.hideW, typed: t > C.typeW, err: t > C.checkW && t < C.againW, press: t > C.enterW ? seg(t, C.enterW, C.enterW + 0.6) : 0 };
    if (t >= C.s4 + 0.6 || t < C.s3) form(g2, CNT, fy, 0.95, t, t < C.s3 ? { title: false } : st);
    if (t > C.s5) token(g2, CNT + 400, -1180, t > C.againW ? 2 : 1, t > C.againW ? at(C.againW, 0.6)(t) : 1);
    loopDiagram(g2, LOOP, -480, t);
    if (t > C.s3 && t < C.s4 + 0.6) shred(g2, CNT - 700, -560, '"Two events of a report"', at(C.wrongW, 1.6)(t));
    // teller behind the glass, interviewer + candidate in front
    actor(g2, CNT + 420, FL - 330, 1.05, t, 'accountant', SEED() + 'teller', { pose: t > C.pboW && t < C.paiW ? 'point' : 'stand', mood: t > C.checkW && t < C.againW ? 'think' : 'happy', look: -1, alpha: 0.95 });
    actor(g2, CNT - 1150, FL - 150, 1.2, t, 'boss', SEED(), { pose: t < C.s3 ? 'point' : 'cross', mood: t < C.s4 ? 'smug' : 'happy', look: 1, talk: t < C.s2 - 0.2 });
    actor(g2, CNT - 720, FL - 150, 1.2, t, 'dev', SEED() + 'cand', { pose: t < C.wrongW + 1 ? 'shrug' : t > C.s6 ? 'cheer' : 'point', mood: t < C.wrongW + 1.5 ? 'think' : 'happy', look: 1 });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(201,162,75,0.55)'; for (let x = -3000; x < 5000; x += 700) { g2.fillRect(x, 900, 24, 700); g2.beginPath(); g2.arc(x + 12, 900, 34, 0, TAU); g2.fill(); } g2.fillRect(-3000, 1000, 8000, 16); }, { dof: 0.9 });   // queue rope posts, blurred
  // ───── screen layer ─────
  if (t < C.s2) emboss(g, ['Interviewer asks:', 'explain PBO and PAI'], 320, 72, t, -0.6, ['pbo', 'pai']);
  else if (t < C.s3) emboss(g, ['The bonus at the end:', 'what they love to hear'], 320, 62, t, C.s2, ['bonus']);
  else if (t < C.s4) { emboss(g, ['"Two report events"?', 'No. Screens.'], 320, 70, t, C.s3, ['screens']); bubble(g, CX, 1250, 'Form out, then form back in', at(C.bankW)(t), 760); }
  else if (t < C.s5) { emboss(g, ['Before the screen', 'appears'], 320, 76, t, C.s4, ['before']); slip(g, CX, 1350, 'Prepare the screen', 'PROCESS BEFORE OUTPUT', at(C.pboW - 0.1)(t)); }
  else if (t < C.s6) { emboss(g, ['After the user', 'presses Enter'], 320, 74, t, C.s5, ['after']); slip(g, CX, 1350, 'Read + check + react', 'PROCESS AFTER INPUT · ok_code', at(C.paiW - 0.1)(t), '#E8FFF2'); }
  else if (t < C.s7) emboss(g, ['Every Enter =', 'one full circle'], 320, 76, t, C.s6, ['circle']);
  else if (t < C.s8) bonusCard(g, t);
  else { emboss(g, ['Before output, after', 'input, in a loop'], 320, 66, t, C.s8, ['before', 'after']);
    slip(g, CX, 1270, 'Which field holds the button?', 'comment it', at(C.cmW - 0.1)(t));
    followChip(g, 1395, 'Question 28 of 100 · follow for #29', at(C.flW - 0.1)(t), { bg: ORANGE, fg: INK, icon: INK, px: 30 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #28', { bg: 'rgba(10,20,38,0.88)', fg: MARBLE, dot: ORANGE });
  bonusPill(g, t, C.s2, C.s7, 'INTERVIEW BONUS', { bg: BRASS, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => { C.wrongW = Math.max(s.t0 + 0.5, K(s, 'wrong', 0.3)); C.bankW = Math.max(C.wrongW + 1.2, K(s, 'bank', 0.6, C.wrongW)); return [['error', C.wrongW], ['tick', C.bankW]]; }),
  pbo: S(4, s => { C.pboW = Math.max(s.t0 + 0.8, K(s, 'process', 0.3)); C.titleW = Math.max(C.pboW + 1.0, K(s, 'title', 0.65, C.pboW)); C.fillW = Math.max(C.pboW + 0.6, K(s, 'fill', 0.55, C.pboW)); C.hideW = Math.max(C.titleW + 0.5, K(s, 'hide', 0.82, C.titleW)); return [['land', C.pboW], ['tick', C.fillW], ['tick', C.titleW], ['tick', C.hideW]]; }),
  pai: S(5, s => { C.typeW = s.t0 + 0.3; C.enterW = Math.max(s.t0 + 1.0, K(s, 'enter', 0.25)); C.paiW = Math.max(C.enterW + 1.0, K(s, 'process', 0.5, C.enterW)); C.checkW = Math.max(C.paiW + 0.8, K(s, 'check', 0.75, C.paiW)); return [['tick', C.enterW], ['land', C.paiW], ['error', C.checkW]]; }),
  loop: S(6, s => { C.againW = Math.max(s.t0 + 0.4, K(s, 'again', 0.25)); C.circW = Math.max(C.againW + 1.0, K(s, 'circle', 0.6, C.againW)); return [['tick', C.againW], ['snap', C.circW]]; }),
  bonus: S(7, s => { C.fieldW = Math.max(s.t0 + 1.0, K(s, 'field', 0.35)); C.chainW = Math.max(C.fieldW + 1.4, K(s, 'chain', 0.75, C.fieldW)); return [['land', s.t0 + 0.1], ['tick', C.fieldW], ['tick', C.chainW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.35); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
