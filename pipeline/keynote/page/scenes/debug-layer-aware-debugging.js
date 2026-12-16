// Debugging & performance: layer-aware debugging (cinematic engine, 17 Dec 2026)
// CREATIVE DIRECTION: "The express lift". The call stack of VA02 is a TALL BUILDING seen in cross-section: every floor
// is a layer of code (screen logic, pricing, partners, texts, availability, credit ... SAP standard), and YOUR Z CODE
// (USEREXIT_SAVE_DOCUMENT in MV45AFZZ) is the basement floor. Asker: a teammate on call at 2 AM ("My user exit is deep
// inside VA02. How do I get there?"). Break first: the junior takes the STAIRS (F5, step by step), an F5 counter climbs
// into the hundreds. Then the term: layer-aware debugging = an EXPRESS LIFT that stops only on the floors you choose.
// How: Configure Debugger Layer -> package / Z* visible -> Next Object Set. Experienced layer: save it as an object set
// in SLAD and reuse it; hiding too much skips the broken line.
// Art: blueprint-navy building section at night, steel-blue accent, brass floor plaques, warm lift-car light.
// Motion: headline = LIFT DOORS slide apart to reveal it; wrong = a red-white OUT OF ORDER tape is slapped diagonally over
// the stairs plan; entrance = cards arrive like a lift car (rise + small bounce + ding ring); emphasis = a lift CALL-BUTTON
// RING lights around the key item; labels = BRASS FLOOR PLAQUES; numbers = a lift FLOOR INDICATOR / F5 counter display.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const NAVY = '#0E1A33', NAVY2 = '#16264A', LINE = 'rgba(124,184,255,0.18)', BLUE = '#7CB8FF', BRASS = '#D9B56A', RED = '#E5484D', GRN = '#43C59E', INK = '#0B1222', PAPER = '#F4F7FC';
const C = {}, TAU = Math.PI * 2;
const FH = 300, TOP = -1500, NF = 8, BX = -560, BW = 1000, SH = 560;   // floor height, top y, floors, building x, width, shaft x
const FLOORS = ['SAP GUI screen', 'Screen logic', 'Pricing', 'Partners', 'Texts', 'Availability', 'Credit check', 'YOUR Z CODE'];
const fy = i => TOP + i * FH;            // floor slab y (top of floor i)
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'l5';

// ───────── world ─────────
function bg(g) { g.fillStyle = NAVY; g.fillRect(0, 0, W, H); }
function grid(g) { g.strokeStyle = LINE; g.lineWidth = 2; for (let x = -2400; x < 2400; x += 120) { g.beginPath(); g.moveTo(x, -2600); g.lineTo(x, 2400); g.stroke(); } for (let y = -2600; y < 2400; y += 120) { g.beginPath(); g.moveTo(-2400, y); g.lineTo(2400, y); g.stroke(); } }
function building(g, hotZ, t) {
  for (let i = 0; i < NF; i++) { const y = fy(i), z = i === NF - 1; lift(g, 12, 0.35); g.fillStyle = z ? (hotZ ? '#1F4E45' : '#1B2F55') : NAVY2; g.fillRect(BX, y, BW, FH - 18); flat(g);
    g.fillStyle = '#2B3D66'; g.fillRect(BX - 20, y + FH - 18, BW + 40, 18);
    // plaque
    g.fillStyle = z ? GRN : BRASS; rr(g, BX + 30, y + 26, 430, 72, 8); g.fill(); txt(g, FLOORS[i], BX + 54, y + 62, 40, { color: INK, wt: 900 });
    txt(g, z ? 'Z' : 'SAP', BX + BW - 330, y + 62, 40, { color: z ? GRN : 'rgba(244,247,252,0.45)', wt: 900, fam: 'JBMono', ls: 3 });
    // desks / code lines on each floor
    for (let k = 0; k < 4; k++) { g.fillStyle = z ? 'rgba(67,197,158,0.5)' : 'rgba(124,184,255,0.25)'; g.fillRect(BX + 30, y + 120 + k * 32, 120 + ((i * 7 + k * 13) % 5) * 50, 12); } }
  // stairs on the right side, lift shaft at SH
  g.strokeStyle = 'rgba(217,181,106,0.55)'; g.lineWidth = 6; for (let i = 0; i < NF - 1; i++) { const y = fy(i) + FH - 18; g.beginPath(); for (let s = 0; s <= 8; s++) { const x = BX + BW - 60 - s * 22, yy = y + s * (FH / 8); s ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
  g.fillStyle = '#0A1428'; g.fillRect(SH - 70, TOP - 60, 140, NF * FH + 40); g.strokeStyle = '#3B5487'; g.lineWidth = 4; g.strokeRect(SH - 70, TOP - 60, 140, NF * FH + 40);
  g.strokeStyle = '#516B9E'; g.lineWidth = 3; g.beginPath(); g.moveTo(SH - 20, TOP - 60); g.lineTo(SH - 20, fy(NF)); g.moveTo(SH + 20, TOP - 60); g.lineTo(SH + 20, fy(NF)); g.stroke();
  txt(g, 'VA02 · SAVE', BX + BW / 2, TOP - 130, 44, { color: PAPER, align: 'center', wt: 900, ls: 6 }); }
function liftCar(g, y, glow) { lift(g, 14, 0.4); g.fillStyle = '#E8D6A8'; rr(g, SH - 60, y - 200, 120, 200, 8); g.fill(); flat(g); g.fillStyle = `rgba(255,220,150,${0.3 + glow * 0.5})`; g.fillRect(SH - 50, y - 190, 100, 180);
  g.strokeStyle = '#8B7344'; g.lineWidth = 3; g.beginPath(); g.moveTo(SH, y - 190); g.lineTo(SH, y - 10); g.stroke(); }
// ───────── screen kit ─────────
function doors(g, lines, y0, px, k, hot = []) {   // headline behind lift doors that slide apart
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), bw = Math.min(1000, Math.max(...ws) + 100), hh = px * 1.28, bh = lines.length * hh + 44, x0 = CX - bw / 2;
  g.globalAlpha = clamp(k * 5); lift(g, 16, 0.5); g.fillStyle = '#0A1226'; rr(g, x0, y0, bw, bh, 12); g.fill(); flat(g); g.globalAlpha = 1;
  lines.forEach((l, i) => { let xx = CX - ws[i] / 2; const y = y0 + 22 + i * hh + hh / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? BLUE : PAPER, wt: 900 }); g.font = `900 ${px}px InterTight`; xx += g.measureText(wd + ' ').width; }); });
  const o = eio(clamp(k * 1.4)); if (o < 1) { [-1, 1].forEach(s => { const w = bw / 2 * (1 - o); g.fillStyle = '#9AA6BA'; const x = s < 0 ? x0 : CX + bw / 2 * o; g.fillRect(x, y0, w, bh); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(s < 0 ? x + w - 8 : x, y0, 8, bh); }); }
  g.strokeStyle = BRASS; g.lineWidth = 6; rr(g, x0 - 6, y0 - 6, bw + 12, bh + 12, 14); g.stroke(); g.restore(); }
function plaque(g, x, y, plain, term, a, col = BRASS) { if (a <= 0) return; g.save(); const k = clamp(a * 1.5), dy = (1 - eo(k)) * 90 - Math.sin(clamp(k * 1.6 - 0.6) * Math.PI) * 10; g.globalAlpha = clamp(a * 3); g.translate(x, y + dy); g.font = '900 38px InterTight';
  const w = Math.max(g.measureText(plain).width, term.length * 17) + 80; lift(g, 12, 0.45); g.fillStyle = col; rr(g, -w / 2, -58, w, 116, 10); g.fill(); flat(g); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; rr(g, -w / 2 + 8, -50, w - 16, 100, 7); g.stroke();
  txt(g, plain, 0, -12, 38, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 30, 26, { color: '#2A2210', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function indicator(g, x, y, label, val, a, col = RED) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 12, 0.4); g.fillStyle = '#05080F'; rr(g, x - 210, y - 62, 420, 124, 16); g.fill(); flat(g); g.strokeStyle = BRASS; g.lineWidth = 4; g.stroke();
  txt(g, label, x - 180, y, 28, { color: '#8FA3C8', wt: 900, ls: 3 }); g.shadowColor = col; g.shadowBlur = 16; txt(g, val, x + 180, y + 4, 70, { color: col, align: 'right', wt: 900, fam: 'JBMono' }); g.restore(); }
function ring(g, x, y, r, a, t) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = BLUE; g.lineWidth = 6; g.shadowColor = BLUE; g.shadowBlur = 20; g.beginPath(); g.arc(x, y, r + Math.sin(t * 6) * 4, 0, TAU); g.stroke(); g.restore(); }
function tape(g, x, y, w, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(-0.22); const s = back(clamp(k * 1.5), 2); g.scale(s, 1); g.fillStyle = '#FFFFFF'; g.fillRect(-w / 2, -40, w, 80); g.save(); g.beginPath(); g.rect(-w / 2, -40, w, 80); g.clip();
  g.fillStyle = RED; for (let i = -20; i < 40; i++) { g.beginPath(); g.moveTo(-w / 2 + i * 60, -40); g.lineTo(-w / 2 + i * 60 + 30, -40); g.lineTo(-w / 2 + i * 60 - 10, 40); g.lineTo(-w / 2 + i * 60 - 40, 40); g.fill(); } g.restore();
  g.fillStyle = '#FFFFFF'; rr(g, -200, -28, 400, 56, 6); g.fill(); txt(g, 'OUT OF ORDER', 0, 2, 38, { color: RED, align: 'center', wt: 900, ls: 3 }); g.restore(); }
function card(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 52, h = 80 + lines.length * lh; const k = clamp(a * 1.5), dy = (1 - eo(k)) * 120;
  g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, dy); lift(g, 18, 0.45); g.fillStyle = '#EEF2F9'; rr(g, x, y, w, h, 14); g.fill(); flat(g); g.fillStyle = o.band || BLUE; rr(g, x, y, w, 50, { upperLeft: 14, upperRight: 14 }); g.fill();
  txt(g, title, x + 26, y + 26, 26, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; const yy = y + 92 + i * lh; g.save(); g.globalAlpha *= r; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(124,184,255,0.35)'; rr(g, x + 14, yy - 24, w - 28, 48, 8); g.fill(); }
    txt(g, l[0], x + 30, yy, 32, { color: INK, wt: 900 }); if (l[1]) txt(g, l[1], x + w - 30, yy, 28, { color: '#3B5487', align: 'right', wt: 800, fam: 'JBMono' }); g.restore(); });
  g.restore(); }
function bubble(g, x, y, s, a, w = 820) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -64, w, 128, 28); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 70, 56); g.lineTo(-w / 2 + 20, 118); g.lineTo(-w / 2 + 140, 60); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const midY = fy(NF / 2), zY = fy(NF - 1) + 140;
  const keys = [[0, { x: 20, y: midY - 160, dolly: -0.72 }], [C.s2 - 0.2, { x: 20, y: midY - 120, dolly: -0.68 }, 'lin'],
    [C.s2 + 1.0, { x: -80, y: zY - 60, dolly: -0.2, rot: 0.012 }, 'io'], [C.s3 - 0.2, { x: -80, y: zY - 80, dolly: -0.16 }, 'lin'],
    [C.s3 + 0.9, { x: 180, y: fy(1), dolly: -0.35 }, 'io'], [C.s4 - 0.2, { x: 180, y: fy(4), dolly: -0.38 }, 'lin'],
    [C.s4 + 1.2, { x: 20, y: midY - 100, dolly: -0.74 }, 'o'], [C.s5 - 0.2, { x: 40, y: midY - 60, dolly: -0.72, rot: -0.006 }, 'lin'],
    [C.s5 + 1.0, { x: SH, y: fy(0), dolly: -0.45 }, 'io'], [C.nosW + 0.1, { x: SH, y: fy(0) + 40, dolly: -0.45 }, 'lin'], [C.nosW + 2.2, { x: SH - 40, y: zY - 40, dolly: -0.3 }, 'i'], [C.s6 - 0.2, { x: SH - 60, y: zY - 40, dolly: -0.26 }, 'lin'],
    [C.s6 + 1.0, { x: 40, y: zY - 260, dolly: -0.6, rot: 0.01 }, 'io'], [C.s7 - 0.2, { x: 40, y: zY - 280, dolly: -0.62 }, 'lin'],
    [C.s7 + 1.6, { x: 20, y: midY + 60, dolly: -0.78 }, 'o'], [C.end, { x: 20, y: midY + 80, dolly: -0.8 }]];
  const cam = camAt(keys, t);
  bg(g); keyLight(g, { x: 900, y: 300, r: 1500, warm: 'rgba(255,214,150,0.12)' });
  layer(g, cam, 2.0, g2 => grid(g2), { dof: 0.3 });
  // lift position: at the top until Next Object Set, then express down to the Z floor
  const ride = eio(seg(t, C.nosW + 0.2, C.nosW + 2.0)), carY = t < C.s5 ? fy(0) + FH - 18 : lerp(fy(0) + FH - 18, fy(NF - 1) + FH - 18, ride);
  const stairs = t > C.s3 && t < C.s4 + 0.5 ? seg(t, C.s3 + 0.3, C.s4 - 0.4) : 0, sf = Math.min(NF - 2, Math.floor(stairs * 5)), sk = (stairs * 5) % 1;
  layer(g, cam, 1, g2 => { building(g2, t > C.s5 && ride > 0.95, t); liftCar(g2, carY, t > C.s4 ? 1 : 0);
    if (stairs > 0) actor(g2, BX + BW - 140 - sk * 120, fy(sf) + FH - 18 + sk * FH * 0.6, 0.8, t, 'dev', SEED() + 'j', { pose: 'stand', mood: stairs > 0.6 ? 'cry' : 'sweat' });
    if (t > C.s5) actor(g2, SH, carY - 10, 0.62, t, 'dev', SEED() + 'j', { pose: ride > 0.95 ? 'cheer' : 'stand', mood: 'happy' });
    // teammate on call (2 AM) at the Z floor
    actor(g2, BX + 620, fy(NF - 1) + FH - 18, 0.95, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s7 ? 'cheer' : 'stand', mood: t < C.s3 ? 'think' : t < C.s5 ? 'sweat' : 'happy' });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(40,60,100,0.6)'; g2.fillRect(-1800, -3000, 80, 6000); g2.fillRect(1800, -3000, 80, 6000); }, { dof: 0.6 });
  // screen layer
  if (t < C.s2) { doors(g, ['Stuck pressing F5', 'through SAP code?'], 300, 74, 1, ['f5', 'sap']); indicator(g, CX, 1340, 'F5 PRESSES', '412', 1); }
  else if (t < C.s3) { doors(g, ['"My user exit is', 'deep inside VA02"'], 300, 68, seg(t, C.s2, C.s2 + 0.7), ['va02']); bubble(g, CX, 980, 'How do I get there?', seg(t, C.askW - 0.2, C.askW + 0.3), 660);
    plaque(g, CX, 640, 'Where the code waits', 'USEREXIT_SAVE_DOCUMENT', seg(t, C.s2 + 0.6, C.s2 + 1.2), GRN); }
  else if (t < C.s4) { doors(g, ['The junior takes', 'the stairs'], 300, 76, seg(t, C.s3, C.s3 + 0.7), ['stairs']);
    indicator(g, CX, 1340, 'F5 PRESSES', String(Math.floor(stairs * stairs * 400) + 1), seg(t, C.s3 + 0.2, C.s3 + 0.6));
    tape(g, CX, 980, 1300, seg(t, C.hourW - 0.1, C.hourW + 0.3)); }
  else if (t < C.s5) { doors(g, ['Layer-aware', 'debugging'], 300, 84, seg(t, C.s4, C.s4 + 0.7), ['layer']);
    plaque(g, CX, 660, 'Each floor = a layer of code', 'SAP standard · Z code', seg(t, C.floorW - 0.1, C.floorW + 0.5));
    plaque(g, CX, 1300, 'An express lift to your floor', 'layer-aware debugging', seg(t, C.liftW - 0.1, C.liftW + 0.5), BLUE); }
  else if (t < C.s6) { doors(g, ['Make your code', 'the visible layer'], 300, 72, seg(t, C.s5, C.s5 + 0.7), ['visible']);
    card(g, 1000, 'IN THE DEBUGGER', [['1  Configure Debugger Layer', 'button'], ['2  Visible: your package / Z*', 'package'], ['3  Next Object Set', 'Ctrl+Shift+F5']], 1,
      { reveal: i => seg(t, [C.cfgW, C.zW, C.nosW][i] - 0.1, [C.cfgW, C.zW, C.nosW][i] + 0.3), hl: i => (i === 0 && t < C.zW) || (i === 1 && t > C.zW && t < C.nosW) || (i === 2 && t > C.nosW) });
    ring(g, 900, 1000 + 92 + 2 * 52, 34, seg(t, C.nosW, C.nosW + 0.3), t);
    indicator(g, CX, 720, 'FLOOR', ride > 0.95 ? 'Z' : String(Math.max(1, Math.round(1 + ride * 6))), seg(t, C.nosW, C.nosW + 0.3), ride > 0.95 ? GRN : BLUE); }
  else if (t < C.s7) { doors(g, ['The trap', 'seniors know'], 300, 80, seg(t, C.s6, C.s6 + 0.7), ['trap']);
    plaque(g, CX, 680, 'Save it, reuse it', 'object set · SLAD', seg(t, C.sladW - 0.1, C.sladW + 0.5), BRASS);
    plaque(g, CX, 1300, 'Hide too much = miss the bug', 'keep the suspect layer visible', seg(t, C.hideW - 0.1, C.hideW + 0.5), RED); }
  else { doors(g, ['Skip the stairs.', 'Take the lift.'], 300, 78, seg(t, C.s7, C.s7 + 0.7), ['lift']);
    [['Define your layer', 'package / Z*'], ['Hide the rest', 'SAP standard'], ['Jump', 'Next Object Set']].forEach(([a, b], i) => plaque(g, CX, 640 + i * 150, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.4), [GRN, BRASS, BLUE][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = BLUE; g.font = '800 34px InterTight'; const s = 'Which T-code saves object sets?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1120, w, 74, 37); g.fill(); txt(g, s, CX, 1158, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = K(s, 'how', 0.5); return [['pop', C.askW]]; }),
  break: S(3, s => { C.hourW = K(s, 'hour', 0.8); return [['tick', s.t0 + 1], ['tick', s.t0 + 2], ['error', C.hourW]]; }),
  name: S(4, s => { C.floorW = K(s, 'floor', 0.3); C.liftW = Math.max(C.floorW + 1.5, K(s, 'express', 0.7, C.floorW)); return [['snap', C.floorW], ['land', C.liftW]]; }),
  how: S(5, s => { C.cfgW = K(s, 'configure', 0.15); C.zW = Math.max(C.cfgW + 1.0, K(s, 'package', 0.4, C.cfgW)); C.nosW = Math.max(C.zW + 1.2, K(s, 'next', 0.65, C.zW)); return [['tick', C.cfgW], ['tick', C.zW], ['pop', C.nosW], ['land', C.nosW + 2.0]]; }),
  trap: S(6, s => { C.sladW = K(s, 'save', 0.2); C.hideW = Math.max(C.sladW + 1.5, K(s, 'hide', 0.7, C.sladW)); return [['snap', C.sladW], ['error', C.hideW]]; }),
  recap: S(7, s => { C.rc = seqCues(s, ['define', 'hide', 'jump'], 0.05, 0.35); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
