// Interview: user exit vs BAdI vs enhancement point (cinematic engine, 11 Dec 2026)
// CREATIVE DIRECTION: "The rented flat". SAP's standard code is a flat you rent: you can't knock down walls, but you can use
// what the landlord allows. One floor of a cut-paper apartment, seen in cross-section, three rooms side by side:
//  1 the STOREROOM (user exit): space SAP left for you inside its own code, but its door needs the landlord's key (access key);
//  2 the LIVING ROOM wall SOCKETS (BAdI): SAP built the socket shape (interface), your appliance plug is a class, several plugs;
//  3 the HALLWAY HOOK RAILS (enhancement points): hooks at the start and end of every routine where you hang your own lines.
// Art: wine-red night wall, cut-paper rooms in warm cream and dusty rose, brass name plates, yellow light for what you add.
// Motion: headlines in SPLIT LINES (top and bottom halves slide together from opposite sides); the wrong answer's speech bubble
// is TORN IN HALF and the halves fall apart; objects UNFOLD from a paper fold line; emphasis = COLOUR FLIP from grey paper to
// yellow; labels = BRASS NAME PLATES with screws; numbers = door numbers that SWING on a nail.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WINE = '#2A0E1A', WINE2 = '#3D1527', CREAM = '#F4E9DA', ROSE = '#D99A9A', ROSE2 = '#B9767A', YEL = '#FFD23F', BRASS = '#C9A24A', INK = '#1E1016', GREY = '#9A8F94', RED = '#E5484D', TEAL = '#4FB8A8';
const C = {}, TAU = Math.PI * 2; let SIGNA = 1;
const R1 = -820, R2 = 0, R3 = 820, FLR = 420, CEIL = -420, RW = 760;

// ───────── world ─────────
function night(g, cam) { g.fillStyle = WINE; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.fillStyle = WINE2; for (let i = -9; i < 10; i++) { const h = 900 + (i * 173 % 700); g2.fillRect(i * 340, FLR + 200 - h, 260, h); }
    g2.fillStyle = 'rgba(255,210,63,0.35)'; for (let i = -9; i < 10; i++) for (let j = 0; j < 8; j++) if ((i * 3 + j * 5) % 4 === 1) g2.fillRect(i * 340 + 40 + (j % 2) * 120, FLR - 500 - j * 90, 44, 54); }, { dof: 0.35 }); }
function building(g, t) {
  lift(g, 30, 0.5); g.fillStyle = '#4A2233'; g.fillRect(-RW * 1.5 - 60, CEIL - 260, RW * 3 + 120, FLR - CEIL + 340); flat(g);
  if (SIGNA > 0) { g.save(); g.globalAlpha = SIGNA; g.fillStyle = BRASS; rr(g, -330, CEIL - 220, 660, 110, 16); g.fill(); txt(g, 'SAP STANDARD CODE', 0, CEIL - 163, 46, { color: INK, align: 'center', wt: 900, ls: 3 }); g.restore(); }
  [R1, R2, R3].forEach((x, i) => { g.fillStyle = [CREAM, '#F7E3D6', '#EFE2D2'][i]; g.fillRect(x - RW / 2 + 14, CEIL, RW - 28, FLR - CEIL);
    g.fillStyle = 'rgba(30,16,22,0.06)'; for (let y = CEIL + 30; y < FLR; y += 60) g.fillRect(x - RW / 2 + 14, y, RW - 28, 3);
    g.fillStyle = ROSE2; g.fillRect(x - RW / 2 + 14, FLR - 40, RW - 28, 40); });
  g.fillStyle = '#3A1A28'; g.fillRect(-RW * 1.5 - 60, FLR, RW * 3 + 120, 60); }
function storeroom(g, t, open, keyK) { const x = R1;   // a door in SAP's wall with a padlock; inside: an empty FORM
  lift(g, 16); g.fillStyle = ROSE; rr(g, x - 150, FLR - 520, 300, 480, 10); g.fill(); flat(g);
  g.save(); g.beginPath(); g.rect(x - 150, FLR - 520, 300, 480); g.clip(); g.fillStyle = '#2B1520'; g.fillRect(x - 150, FLR - 520, 300, 480);
  g.fillStyle = 'rgba(255,210,63,0.9)'; txt(g, 'FORM userexit_', x, FLR - 330, 24, { color: YEL, align: 'center', fam: 'JBMono', wt: 800 }); txt(g, 'save_document', x, FLR - 296, 24, { color: YEL, align: 'center', fam: 'JBMono', wt: 800 }); txt(g, '_prepare.', x, FLR - 262, 24, { color: YEL, align: 'center', fam: 'JBMono', wt: 800 });
  txt(g, '" your code', x, FLR - 210, 24, { color: GREY, align: 'center', fam: 'JBMono', wt: 700 }); txt(g, 'ENDFORM.', x, FLR - 170, 24, { color: YEL, align: 'center', fam: 'JBMono', wt: 800 });
  g.translate(x - 150, 0); g.scale(Math.max(0.05, 1 - open * 0.9), 1); g.fillStyle = ROSE; g.fillRect(0, FLR - 520, 300, 480); g.fillStyle = ROSE2; g.fillRect(24, FLR - 490, 252, 190); g.fillRect(24, FLR - 270, 252, 200); g.restore();
  if (open < 0.3) { g.fillStyle = BRASS; g.beginPath(); g.arc(x + 110, FLR - 270, 34, Math.PI, TAU); g.lineWidth = 10; g.strokeStyle = BRASS; g.stroke(); rr(g, x + 80, FLR - 274, 60, 54, 8); g.fill(); }
  txt(g, 'MV45AFZZ', x, FLR - 560, 30, { color: INK, align: 'center', fam: 'JBMono', wt: 900 });
  if (keyK > 0) { const kx = lerp(x + 380, x + 140, eio(keyK)), ky = FLR - 250; g.save(); g.translate(kx, ky); g.rotate(-keyK * 0.6); g.fillStyle = YEL; lift(g, 10); g.beginPath(); g.arc(50, 0, 26, 0, TAU); g.fill(); g.fillRect(-50, -8, 90, 16); g.fillRect(-50, 8, 14, 18); g.fillRect(-24, 8, 12, 14); flat(g); g.restore(); } }
function sockets(g, t, plugs, flipK) { const x = R2;
  for (let i = 0; i < 3; i++) { const sx = x - 220 + i * 220, sy = FLR - 280; const on = clamp(flipK * 3 - i);
    lift(g, 10); g.fillStyle = on > 0.5 ? YEL : '#E8DDD2'; rr(g, sx - 70, sy - 90, 140, 180, 20); g.fill(); flat(g);
    g.fillStyle = INK; rr(g, sx - 30, sy - 40, 18, 44, 6); g.fill(); rr(g, sx + 12, sy - 40, 18, 44, 6); g.fill(); g.beginPath(); g.arc(sx, sy + 40, 12, 0, TAU); g.fill();
    const p = clamp(plugs * 3 - i); if (p > 0) { const py = sy - 260 + 260 * eo(p); g.strokeStyle = TEAL; g.lineWidth = 10; g.beginPath(); g.moveTo(sx, py - 40); g.bezierCurveTo(sx, py - 200, sx + 80, CEIL + 200, sx + 30, CEIL); g.stroke();
      lift(g, 12); g.fillStyle = TEAL; rr(g, sx - 56, py - 50, 112, 70, 14); g.fill(); flat(g); txt(g, ['ZCL_A', 'ZCL_B', 'ZCL_C'][i], sx, py - 14, 24, { color: INK, align: 'center', fam: 'JBMono', wt: 900 }); } }
  txt(g, 'BAdI', x, FLR - 520, 40, { color: INK, align: 'center', wt: 900, ls: 4 }); }
function hooks(g, t, hang) { const x = R3;
  g.fillStyle = BRASS; g.fillRect(x - 300, FLR - 470, 600, 16); g.fillRect(x - 300, FLR - 150, 600, 16);
  txt(g, 'START', x - 250, FLR - 500, 26, { color: INK, wt: 900, ls: 3 }); txt(g, 'END', x - 250, FLR - 180, 26, { color: INK, wt: 900, ls: 3 });
  g.fillStyle = '#E8DDD2'; rr(g, x - 170, FLR - 420, 340, 250, 12); g.fill(); txt(g, 'FUNCTION / FORM', x, FLR - 370, 24, { color: GREY, align: 'center', wt: 900 }); txt(g, '/ METHOD', x, FLR - 336, 24, { color: GREY, align: 'center', wt: 900 });
  for (let i = 0; i < 4; i++) { g.fillStyle = INK; g.beginPath(); g.arc(x - 220 + i * 150 - (i > 1 ? 0 : 0), FLR - 445, 10, 0, TAU); g.fill(); }
  [[x - 70, FLR - 454], [x + 80, FLR - 134]].forEach(([hx, hy], i) => { const p = clamp(hang * 2 - i); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(hx, hy + 22, 16, -Math.PI * 0.2, Math.PI * 1.1); g.stroke();
    if (p > 0) { const yy = hy + 40 - (1 - back(p, 2)) * 120; g.save(); g.translate(hx, yy); g.rotate(Math.sin(t * 3 + i) * 0.05 * (1 - p * 0.5)); lift(g, 12); g.fillStyle = YEL; rr(g, -110, 0, 220, 76, 10); g.fill(); flat(g); txt(g, 'your lines', 0, 38, 30, { color: INK, align: 'center', wt: 900 }); g.restore(); } }); }

// ───────── overlays ─────────
function split(g, lines, y0, px, k, hl = []) {   // split typography: top halves slide in from the left, bottom halves from the right
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const hh = px * 1.2;
  lines.forEach((l, i) => { const p = eo(clamp(k * (lines.length + 0.6) - i * 0.6)); if (p <= 0) return; const y = y0 + i * (hh + 10), w = g.measureText(l).width, x = CX - w / 2;
    const paint = (gg, dx) => { let xx = x + dx; l.split(' ').forEach(word => { const on = hl.includes(word.replace(/[^\w']/g, '').toLowerCase()); txt(gg, word, xx, y + hh / 2, px, { color: on ? YEL : CREAM, wt: 900 }); xx += gg.measureText(word + ' ').width; }); };
    g.save(); g.beginPath(); g.rect(0, y, W, hh / 2); g.clip(); paint(g, -(1 - p) * 700); g.restore();
    g.save(); g.beginPath(); g.rect(0, y + hh / 2, W, hh / 2 + 4); g.clip(); paint(g, (1 - p) * 700); g.restore(); });
  g.restore(); }
function plate(g, x, y, plain, term, a, col = BRASS) {   // brass name plate with screws, unfolds down from a fold line
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 90, u = eo(a);
  g.translate(x, y); g.scale(1, Math.max(0.04, u)); lift(g, 14, 0.45); g.fillStyle = col; rr(g, -w / 2, 0, w, 124, 12); g.fill(); flat(g);
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; rr(g, -w / 2 + 10, 10, w - 20, 104, 8); g.stroke(); g.fillStyle = 'rgba(0,0,0,0.35)'; [[-w / 2 + 24, 22], [w / 2 - 24, 22], [-w / 2 + 24, 102], [w / 2 - 24, 102]].forEach(([sx, sy]) => { g.beginPath(); g.arc(sx, sy, 5, 0, TAU); g.fill(); });
  txt(g, plain, 0, 52, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 94, 25, { color: '#4A2A10', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function doorNo(g, x, y, n, a) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(Math.sin(a * 9) * 0.35 * (1 - eo(a))); g.fillStyle = BRASS; g.beginPath(); g.arc(0, -10, 6, 0, TAU); g.fill();
  lift(g, 10); g.fillStyle = INK; g.beginPath(); g.arc(0, 50, 54, 0, TAU); g.fill(); flat(g); txt(g, String(n), 0, 52, 62, { color: YEL, align: 'center', wt: 900 }); g.restore(); }
function bubble(g, x, y, text, k, tear) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.font = '900 46px InterTight'; const w = g.measureText(text).width + 90, h = 120;
  const half = (side) => { g.save(); const dx = side * tear * 120, dy = tear * tear * 900, rot = side * tear * 0.5; g.translate(x + dx, y + dy); g.rotate(rot);
    g.beginPath(); if (side < 0) { g.moveTo(-w / 2, -h / 2); g.lineTo(6, -h / 2); for (let i = 0; i <= 6; i++) g.lineTo(i % 2 ? -10 : 8, -h / 2 + i * h / 6); g.lineTo(-w / 2, h / 2); }
    else { g.moveTo(w / 2, -h / 2); g.lineTo(6, -h / 2); for (let i = 0; i <= 6; i++) g.lineTo(i % 2 ? -10 : 8, -h / 2 + i * h / 6); g.lineTo(w / 2, h / 2); } g.closePath(); g.clip();
    g.fillStyle = CREAM; rr(g, -w / 2, -h / 2, w, h, 30); g.fill(); g.beginPath(); g.moveTo(-60, h / 2 - 2); g.lineTo(-20, h / 2 + 40); g.lineTo(0, h / 2 - 2); g.fill();
    txt(g, text, 0, 2, 46, { color: INK, align: 'center', wt: 900 }); g.restore(); };
  half(-1); half(1); g.restore(); }
function code(g, x, y, w, title, lines, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const h = 90 + lines.length * 52; lift(g, 20, 0.5); g.fillStyle = 'rgba(30,12,20,0.96)'; rr(g, x, y, w, h, 22); g.fill(); flat(g);
  g.fillStyle = YEL; rr(g, x, y, w, 62, { upperLeft: 22, upperRight: 22 }); g.fill(); txt(g, title, x + 28, y + 32, 28, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = clamp(k * lines.length * 1.2 - i); if (p > 0) txt(g, l.slice(0, Math.ceil(l.length * p)), x + 28, y + 116 + i * 52, 30, { color: /^\s*"/.test(l) ? GREY : CREAM, fam: 'JBMono', wt: 700 }); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -160, dolly: -0.5 }], [C.s2 - 0.1, { x: 0, y: -170, dolly: -0.43 }, 'lin'], [C.s2 + 1.2, { x: 0, y: -260, dolly: -0.9 }, 'o'], [C.s3 - 0.3, { x: 0, y: -250, dolly: -0.86 }],
    [C.s3 + 1.0, { x: R1, y: -170, dolly: 0.1, rot: -0.012 }, 'io'], [C.s4 - 0.3, { x: R1 + 60, y: -160, dolly: 0.16, rot: 0 }, 'lin'],
    [C.s4 + 1.0, { x: R2, y: -150, dolly: 0.04 }, 'io'], [C.s5 - 0.3, { x: R2, y: -120, dolly: 0.08 }, 'io'],
    [C.s5 + 1.0, { x: R3, y: -170, dolly: 0.1, rot: 0.01 }, 'io'], [C.s6 - 0.3, { x: R3 - 40, y: -150, dolly: 0.14, rot: -0.008 }, 'lin'],
    [C.s6 + 1.2, { x: 0, y: -200, dolly: -0.7 }, 'io'], [C.s7 - 0.3, { x: 0, y: -210, dolly: -0.66 }],
    [C.s7 + 1.4, { x: 0, y: -340, dolly: -1.05 }, 'o'], [C.end, { x: 0, y: -350, dolly: -1.1 }]];
  const cam = camAt(keys, t); SIGNA = clamp((-cam.dolly - 0.15) * 4);
  night(g, cam); keyLight(g, { x: 260, y: 200, r: 1500, warm: 'rgba(255,215,160,0.12)' });
  layer(g, cam, 1, g2 => { building(g2, t);
    storeroom(g2, t, seg(t, C.keyW + 0.6, C.keyW + 1.4) * (1 - seg(t, C.s4 + 0.6, C.s4 + 1.2)), seg(t, C.keyW - 0.4, C.keyW + 0.6) * (1 - seg(t, C.s4 + 0.6, C.s4 + 1.0)));
    sockets(g2, t, seg(t, C.classW - 0.2, C.moreW + 1.0), t >= C.s6 + 0.5 ? seg(t, C.firstW, C.firstW + 0.8) : seg(t, C.s4 + 0.3, C.s4 + 1.0) * (1 - seg(t, C.s5, C.s5 + 0.3)));
    hooks(g2, t, seg(t, C.hangW, C.implW + 0.4));
    [R1, R2, R3].forEach((x, i) => doorNo(g2, x + RW / 2 - 90, CEIL + 40, i + 1, seg(t, C.doorW + i * 0.25, C.doorW + i * 0.25 + 1.2))); });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = '#170710'; g2.fillRect(-3000, FLR + 300, 6000, 900); }, { dof: 0.7 });
  // ───────── overlays ─────────
  if (t < C.s2) { split(g, ['Interviewer asks:', 'user exit vs BAdI', 'vs enhancement point?'], 150, 66, 1, ['badi', 'exit', 'point?']);
      bubble(g, CX, 1180, '"They\'re all the same."', seg(t, C.sameW - 0.1, C.sameW + 0.3), eio(seg(t, C.notW, C.notW + 0.9))); }
  else if (t < C.s3) { split(g, ["SAP's code is", "SAP's flat"], 190, 70, seg(t, C.s2 + 0.1, C.s2 + 1.0), ["sap's"]);
      plate(g, CX, 420, 'Places SAP lets you plug in', 'ENHANCEMENTS', seg(t, C.enhW - 0.1, C.enhW + 0.6)); }
  else if (t < C.s4) { split(g, ['1  User exit:', 'needs the key'], 190, 70, seg(t, C.s3 + 0.1, C.s3 + 1.0), ['key']);
      plate(g, CX, 420, 'Your code inside SAP\'s code', 'ACCESS KEY · SSCR', seg(t, C.keyW, C.keyW + 0.6)); }
  else if (t < C.s5) { split(g, ['2  BAdI:', 'a socket'], 190, 76, seg(t, C.s4 + 0.1, C.s4 + 1.0), ['socket']);
      plate(g, CX, 400, 'The socket shape', 'INTERFACE · SE18', seg(t, C.shapeW - 0.1, C.shapeW + 0.6)); plate(g, CX, 545, 'Your plug', 'CLASS · SE19', seg(t, C.classW - 0.1, C.classW + 0.6), TEAL); }
  else if (t < C.s6) { split(g, ['3  Enhancement', 'point: a hook'], 190, 70, seg(t, C.s5 + 0.1, C.s5 + 1.0), ['hook']);
      plate(g, CX, 420, 'Hidden at start and end', 'IMPLICIT ENHANCEMENT POINT', seg(t, C.implW - 0.1, C.implW + 0.6)); }
  else if (t < C.s7) { g.save(); g.fillStyle = `rgba(20,6,12,${0.72 * seg(t, C.s6, C.s6 + 0.5)})`; g.fillRect(0, 0, W, H); g.restore(); split(g, ['The line that', 'gets you hired'], 190, 70, seg(t, C.s6 + 0.1, C.s6 + 1.0), ['hired']);
      const O = [['1', 'BAdI', YEL], ['2', 'User exit', BRASS], ['3', 'Implicit point (last)', ROSE]];
      O.forEach(([n, s, c], i) => { const k = seg(t, C.ord[i] - 0.1, C.ord[i] + 0.5); if (k <= 0) return; const u = eo(k); g.save(); g.translate(CX, 470 + i * 150); g.scale(1, Math.max(0.05, u)); lift(g, 12, 0.45); g.fillStyle = c; rr(g, -380, 0, 760, 120, 18); g.fill(); flat(g);
        txt(g, n, -320, 62, 56, { color: INK, align: 'center', wt: 900 }); txt(g, s, -260, 62, 46, { color: INK, wt: 900 }); g.restore(); });
      const s = seg(t, C.stableW - 0.1, C.stableW + 0.5); if (s > 0) { g.save(); g.globalAlpha = s; g.fillStyle = 'rgba(20,6,12,0.9)'; rr(g, 80, 960, 920, 140, 24); g.fill(); txt(g, "SAP keeps a BAdI's shape stable,", CX, 1008, 36, { color: CREAM, align: 'center', wt: 800 }); txt(g, 'not the code around a hook', CX, 1056, 36, { color: YEL, align: 'center', wt: 900 }); g.restore(); } }
  else { g.save(); g.fillStyle = 'rgba(20,6,12,0.72)'; g.fillRect(0, 0, W, H); g.restore(); split(g, ['Key. Socket.', 'Hook.'], 190, 76, seg(t, C.s7 + 0.05, C.s7 + 0.9), ['key.', 'socket.', 'hook.']);
      const R = [['User exit', 'NEEDS THE ACCESS KEY', BRASS], ['BAdI', 'A SOCKET: INTERFACE + CLASS', YEL], ['Enhancement point', 'A HOOK AT START / END', ROSE]];
      R.forEach(([a, b, c], i) => plate(g, CX, 460 + i * 160, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), c));
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = YEL; g.font = '800 34px InterTight'; const s2 = "T-code for a BAdI's definition?"; const w = g.measureText(s2).width + 64; rr(g, CX - w / 2, 980, w, 72, 36); g.fill(); txt(g, s2, CX, 1017, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.sameW = K(s, 'same', 0.7); C.notW = Math.max(C.sameW + 0.5, K(s, 'not', 0.9, C.sameW)); return [['pop', s.t0 + 0.3], ['pop', C.sameW], ['error', C.notW + 0.1]]; }),
  idea: S(2, s => { C.enhW = K(s, 'enhancements', 0.55); C.doorW = K(s, 'flat', 0.8, C.enhW); return [['tick', s.t0 + 0.4], ['pop', C.enhW], ['tick', C.doorW + 0.2]]; }),
  exit: S(3, s => { C.keyW = K(s, 'key', 0.65); return [['pop', s.t0 + 0.4], ['tick', C.keyW], ['snap', C.keyW + 0.9]]; }),
  badi: S(4, s => { C.shapeW = K(s, 'shape', 0.3); C.classW = Math.max(C.shapeW + 1, K(s, 'class', 0.55, C.shapeW)); C.moreW = Math.max(C.classW + 1, K(s, 'more', 0.85, C.classW)); return [['pop', C.shapeW], ['snap', C.classW + 0.4], ['snap', C.moreW], ['snap', C.moreW + 0.4]]; }),
  point: S(5, s => { C.hangW = K(s, 'hang', 0.3); C.implW = Math.max(C.hangW + 1.2, K(s, 'implicit', 0.8, C.hangW)); return [['land', C.hangW + 0.3], ['land', C.hangW + 1.0], ['pop', C.implW]]; }),
  tip: S(6, s => { C.ord = seqCues(s, ['badi', 'exit', 'implicit'], 0.15, 0.5); C.firstW = C.ord[0]; C.stableW = K(s, 'keeps', 0.75, C.ord[2]); return [['pop', s.t0 + 0.3], ...C.ord.map(c => ['tick', c]), ['pop', C.stableW]]; }),
  recap: S(7, s => { C.rc = seqCues(s, ['exit', 'badi', 'enhancement'], 0.05, 0.4); C.ask = K(s, 'which', 0.55, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
