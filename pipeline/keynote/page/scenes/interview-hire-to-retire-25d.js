// "Interviewer asks: explain Hire to Retire" (cinematic engine, 8 Dec 2026).
// CREATIVE DIRECTION: "The employee passport". One employee's working life is a passport; every stage of the job adds a
// stamp (joined, details, time, paid, settled), and SAP keeps all the stamps in one place.
// Art: dark green leather desk, cream passport pages, gold foil, orange + teal ink stamps, warm lamp light from the
// upper right, soft shadows, paper grain. Camera: slow rotating push-in on the closed passport (hook), horizontal track
// along a life timeline (foundation), page opens (analogy), alternating push / tilt / focus pull per page (stages),
// static then push (tip), pull-back over fanned pages (recap). Transitions: hard cut, page turn, diagonal wipe, pull-back.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette, cached } from './_depth.js';
const { cue, seqCues } = H_;
const LEATHER = '#13261F', LEATHER2 = '#1B3329', PAGE = '#F3ECDD', PAGE2 = '#E6DCC6', INK = '#1E1B16', ORANGE = '#E2572B', TEAL = '#2F6F6A', GOLD = '#D4A84B', RED = '#C8402E', GRN = '#3E9C62';
const C = {}, TAU = Math.PI * 2;

// ───────── kit ─────────
function desk(g, cam) {   // dark green leather with a faint stitched border pattern (drawn once)
  g.fillStyle = LEATHER; g.fillRect(0, 0, W, H);
  const tile = cached('leather', 320, 320, c => { c.globalAlpha = 0.06; c.fillStyle = '#9FC7A8'; let s = 7;
    for (let i = 0; i < 900; i++) { s = (s * 16807) % 2147483647; const x = s % 320; s = (s * 16807) % 2147483647; const y = s % 320; c.fillRect(x, y, 2, 2); } });
  layer(g, cam, 3.5, g2 => { g2.fillStyle = g2.createPattern(tile, 'repeat'); g2.fillRect(-3000, -3000, 6000, 6000);
    g2.globalAlpha = 0.18; g2.strokeStyle = GOLD; g2.lineWidth = 3; g2.setLineDash([18, 14]); rr(g2, -700, -1300, 1400, 2600, 40); g2.stroke(); g2.setLineDash([]); }, { dof: 0 });
}
function lamp(g) { keyLight(g, { x: 900, y: 180, r: 1500, warm: 'rgba(255,214,150,0.18)' }); }
function passportClosed(g) {
  lift(g, 30); g.fillStyle = '#123E35'; rr(g, -300, -420, 600, 840, 26); g.fill(); flat(g);
  const gr = g.createLinearGradient(-300, -420, 300, 420); gr.addColorStop(0, 'rgba(255,255,255,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0.25)'); g.fillStyle = gr; rr(g, -300, -420, 600, 840, 26); g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 4; rr(g, -260, -380, 520, 760, 18); g.stroke();
  txt(g, 'EMPLOYEE', 0, -250, 52, { color: GOLD, align: 'center', wt: 900, ls: 8 }); txt(g, 'PASSPORT', 0, -185, 52, { color: GOLD, align: 'center', wt: 900, ls: 8 });
  g.strokeStyle = GOLD; g.lineWidth = 6; g.beginPath(); g.arc(0, 40, 110, 0, TAU); g.stroke(); txt(g, 'SAP', 0, 44, 70, { color: GOLD, align: 'center', wt: 900 });
  txt(g, 'HIRE · TO · RETIRE', 0, 260, 30, { color: GOLD, align: 'center', wt: 800, ls: 4 });
}
function passportOpen(g, left, right, turn = 0) {   // two pages; turn (0..1) flips the right page over to the left
  lift(g, 30); g.fillStyle = '#123E35'; rr(g, -470, -360, 940, 720, 22); g.fill(); flat(g);
  const pg = (x, draw) => { g.save(); g.translate(x, 0); g.fillStyle = PAGE; rr(g, -440 / 2 + (x < 0 ? -10 : 10) - 0, -340, 440, 680, 10); g.fill();
    g.strokeStyle = 'rgba(30,27,22,0.06)'; g.lineWidth = 2; for (let y = -300; y < 330; y += 46) { g.beginPath(); g.moveTo(-200, y); g.lineTo(200, y); g.stroke(); } draw && draw(g); g.restore(); };
  pg(-225, left); pg(225, right);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(-6, -340, 12, 680);
  if (turn > 0 && turn < 1) { const sx = Math.cos(turn * Math.PI); g.save(); g.translate(0, 0); g.scale(sx, 1); g.fillStyle = sx > 0 ? PAGE : PAGE2; rr(g, 0, -340, 440, 680, 10); g.fill();
    g.fillStyle = `rgba(0,0,0,${0.25 * Math.sin(turn * Math.PI)})`; rr(g, 0, -340, 440, 680, 10); g.fill(); g.restore(); }
}
function stamp(g, label, sub, col, shape, a) {   // ink stamp landing (a 0..1)
  if (a <= 0) return; const k = 1 + 0.9 * (1 - eo(a)); g.save(); g.globalAlpha = clamp(a * 1.6) * 0.92; g.rotate(-0.16); g.scale(k, k); g.strokeStyle = col; g.lineWidth = 8;
  if (shape === 'circle') { g.beginPath(); g.arc(0, 0, 120, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, 96, 0, TAU); g.lineWidth = 3; g.stroke(); }
  else if (shape === 'rect') { rr(g, -170, -78, 340, 156, 10); g.stroke(); rr(g, -156, -64, 312, 128, 6); g.lineWidth = 3; g.stroke(); }
  else { g.beginPath(); for (let i = 0; i < 8; i++) { const an = i / 8 * TAU + Math.PI / 8; g.lineTo(Math.cos(an) * 132, Math.sin(an) * 132); } g.closePath(); g.stroke(); }
  txt(g, label, 0, -8, 50, { color: col, align: 'center', wt: 900, ls: 3 }); txt(g, sub, 0, 40, 24, { color: col, align: 'center', fam: 'JBMono', wt: 800 }); g.restore();
}
function idCard(g) { lift(g, 12); g.fillStyle = '#fff'; rr(g, -170, -110, 340, 220, 16); g.fill(); flat(g); g.fillStyle = TEAL; rr(g, -170, -110, 340, 50, { upperLeft: 16, upperRight: 16 }); g.fill();
  txt(g, 'NEW JOINER', -150, -84, 24, { color: '#fff', wt: 800, ls: 2 }); g.fillStyle = '#C9D6D2'; g.beginPath(); g.arc(-90, 20, 50, 0, TAU); g.fill(); g.fillStyle = '#8AA6A0'; g.beginPath(); g.arc(-90, 8, 20, 0, TAU); g.fill();
  txt(g, 'Riya Sharma', -20, 0, 30, { color: INK, wt: 800 }); txt(g, 'Emp no. 10045', -20, 44, 26, { color: ORANGE, fam: 'JBMono', wt: 800 }); }
function folders(g, k) { [['0008', 'Basic pay', ORANGE], ['0009', 'Bank', TEAL], ['0006', 'Address', GOLD]].forEach(([n, l, c], i) => { const a = clamp(k * 3 - i); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.translate(0, -130 + i * 120 + (1 - eo(a)) * 30); lift(g, 8); g.fillStyle = c; rr(g, -180, -20, 120, 34, { upperLeft: 10, upperRight: 10 }); g.fill(); g.fillStyle = '#FBF6EA'; rr(g, -180, 8, 360, 86, 10); g.fill(); flat(g);
  g.fillStyle = c; g.fillRect(-180, 8, 360, 8); txt(g, l, -160, 52, 34, { color: INK, wt: 800 }); txt(g, 'IT ' + n, 160, 52, 26, { color: '#6A6458', fam: 'JBMono', wt: 800, align: 'right' }); g.restore(); }); }
function calendar(g, k) { lift(g, 10); g.fillStyle = '#fff'; rr(g, -190, -200, 380, 400, 14); g.fill(); flat(g); g.fillStyle = ORANGE; rr(g, -190, -200, 380, 64, { upperLeft: 14, upperRight: 14 }); g.fill();
  txt(g, 'DECEMBER', 0, -166, 30, { color: '#fff', align: 'center', wt: 900, ls: 3 });
  for (let i = 0; i < 28; i++) { const x = -160 + (i % 7) * 53, y = -100 + Math.floor(i / 7) * 70, a = clamp(k * 28 - i); const mark = i === 9 || i === 10 ? 'L' : i % 7 > 4 ? '' : '✓';
    g.globalAlpha = a; txt(g, mark, x + 13, y + 18, 30, { color: mark === 'L' ? ORANGE : TEAL, align: 'center', wt: 900 }); g.globalAlpha = 1; g.strokeStyle = 'rgba(30,27,22,0.1)'; g.strokeRect(x - 10, y - 10, 46, 56); } }
function payslip(g, k) { lift(g, 12); g.fillStyle = '#fff'; rr(g, -190, -230, 380, 460, 12); g.fill(); flat(g); txt(g, 'PAYSLIP · DEC', -160, -190, 28, { color: INK, wt: 900, ls: 2 });
  const rows = [['Gross', 50000, INK], ['− PF', 1800, RED], ['− Tax', 2200, RED]]; rows.forEach(([l, v, c], i) => { const a = clamp(k * 4 - i); g.globalAlpha = a; const n = Math.round(v * eo(a));
    txt(g, l, -160, -110 + i * 70, 32, { color: '#6A6458', wt: 700 }); txt(g, '₹' + n.toLocaleString('en-IN'), 160, -110 + i * 70, 34, { color: c, align: 'right', fam: 'JBMono', wt: 800 }); g.globalAlpha = 1; });
  g.fillStyle = INK; g.fillRect(-160, 95, 320, 4); const a = clamp(k * 4 - 3); g.globalAlpha = a; txt(g, 'Net pay', -160, 150, 34, { color: INK, wt: 900 }); txt(g, '₹' + Math.round(46000 * eo(a)).toLocaleString('en-IN'), 160, 150, 40, { color: GRN, align: 'right', fam: 'JBMono', wt: 900 }); g.globalAlpha = 1; }
function door(g, k) { lift(g, 14); g.fillStyle = '#5B3A24'; rr(g, -130, -230, 260, 460, 8); g.fill(); flat(g); g.fillStyle = '#2A1A10'; g.save(); g.translate(-130, 0); g.scale(Math.cos(k * 1.1), 1); rr(g, 0, -220, 250, 440, 6); g.fillStyle = '#7A5236'; g.fill(); g.fillStyle = GOLD; g.beginPath(); g.arc(210, 10, 12, 0, TAU); g.fill(); g.restore();
  g.fillStyle = GRN; rr(g, -90, -300, 180, 50, 8); g.fill(); txt(g, 'EXIT', 0, -274, 30, { color: '#fff', align: 'center', wt: 900, ls: 4 }); }
function headline(g, lines, x, y, px, a, color = PAGE) { g.save(); let wi = 0; lines.forEach((ln, li) => { const words = ln.split(' '); g.font = `900 ${px}px InterTight`;
  const tot = words.reduce((s, w) => s + g.measureText(w.replace(/\*/g, '') + ' ').width, 0); let xx = x - tot / 2;
  words.forEach(w => { const hl = w.includes('*'), s = w.replace(/\*/g, ''), k = clamp(a * 6 - wi * 0.55); wi++; if (k > 0) { g.save(); g.globalAlpha = clamp(k * 1.5); g.translate(0, (1 - eo(k)) * 40); txt(g, s, xx, y + li * px * 1.08, px, { color: hl ? ORANGE : color, wt: 900 }); g.restore(); } xx += g.measureText(s + ' ').width; }); }); g.restore(); }
function chip(g, s, x, y, col = ORANGE, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: '#fff', align: 'center', wt: 800, ls: 2 }); }
function stageLabel(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - eo(a)) * 30);
  txt(g, n, 90, 330, 120, { color: GOLD, wt: 900 }); txt(g, plain, 265, 316, 52, { color: PAGE, wt: 900 }); txt(g, term, 265, 370, 28, { color: '#E9A27F', fam: 'JBMono', wt: 800 }); g.restore(); }

// ───────── shots ─────────
function shotHook(g, t) {   // slow rotating push-in on the closed passport; the fresher answer gets struck out
  const cam = camAt([[0, { x: 0, y: 140, dolly: -0.3, rot: 0.05 }], [C.s2, { x: 0, y: 120, dolly: 0.12, rot: -0.02 }, 'lin']], t);
  desk(g, cam); lamp(g);
  layer(g, cam, 1, g2 => { g2.translate(0, 330); g2.rotate(0.08); passportClosed(g2); });
  layer(g, cam, 0.6, g2 => { g2.save(); g2.translate(520, 900); g2.rotate(-0.5); lift(g2, 20); g2.fillStyle = GOLD; rr(g2, -30, -380, 60, 760, 30); g2.fill(); g2.restore(); }, { dof: 0.6 });   // a pen, out of focus
  if (t < C.most - 0.2) { chip(g, 'INTERVIEW QUESTION', CX, 330); headline(g, ['Explain', '*Hire* *to* *Retire*'], CX, 470, 96, seg(t, 0.05, 1.2)); }
  else { const a = seg(t, C.most - 0.2, C.most + 0.2); g.save(); g.globalAlpha = a; txt(g, 'Most freshers say', CX, 330, 44, { color: '#B9C9BE', align: 'center', wt: 700 }); g.restore();
    headline(g, ['“Hire, then pay salary.”'], CX, 430, 74, seg(t, C.most, C.most + 1.2)); const k = eo(seg(t, C.short - 0.1, C.short + 0.25));
    if (k > 0) { g.strokeStyle = ORANGE; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(120, 435); g.lineTo(120 + 840 * k, 435); g.stroke(); } }
}
function shotLife(g, t) {   // horizontal track along one working life: first day → last day
  const cam = camAt([[C.s2, { x: -500, y: 200, dolly: 0.05 }], [C.s3 - 0.2, { x: 520, y: 200, dolly: 0.08 }, 'io']], t);
  desk(g, cam); lamp(g);
  const P = [[-760, 'Day 1'], [-380, 'Details'], [0, 'Time'], [380, 'Salary'], [760, 'Last day']];
  layer(g, cam, 1, g2 => { g2.strokeStyle = GOLD; g2.lineWidth = 8; g2.beginPath(); g2.moveTo(-900, 420); g2.lineTo(900, 420); g2.stroke();
    P.forEach(([x, l], i) => { g2.save(); g2.translate(x, 420); lift(g2, 10); g2.fillStyle = i === 0 || i === 4 ? ORANGE : PAGE; g2.beginPath(); g2.arc(0, 0, 34, 0, TAU); g2.fill(); flat(g2); txt(g2, l, 0, 80, 34, { color: PAGE, align: 'center', wt: 800 }); g2.restore(); });
    const wx = lerp(-760, 760, eio(seg(t, C.s2 + 0.6, C.s3 - 0.3))); g2.save(); g2.translate(wx, 320); lift(g2, 12); g2.fillStyle = TEAL; rr(g2, -40, -40, 80, 110, 30); g2.fill(); g2.fillStyle = '#E9C2A0'; g2.beginPath(); g2.arc(0, -78, 34, 0, TAU); g2.fill(); flat(g2); g2.restore(); });
  layer(g, cam, 0.55, g2 => { g2.globalAlpha = 0.85; g2.fillStyle = LEATHER2; for (let i = -3; i < 5; i++) { rr(g2, i * 700, 1050, 300, 500, 30); g2.fill(); } }, { dof: 0.6 });
  chip(g, 'FIRST, THE SIMPLE IDEA', CX, 330, TEAL);
  headline(g, ['Everything for *one* *employee,*', 'first day to last day'], CX, 450, 62, seg(t, C.s2 + 0.2, C.s2 + 1.6));
  const h = seg(t, C.hcm - 0.1, C.hcm + 0.3); if (h > 0) { g.save(); g.globalAlpha = h; chip(g, 'In SAP: HR, also called HCM', CX, 1400, ORANGE, 36); g.restore(); }
}
function shotOpen(g, t) {   // the passport opens: every stage = a stamp, kept in one place
  const cam = camAt([[C.s3, { x: 0, y: 260, dolly: 0.25 }], [C.s3 + 1.2, { x: 0, y: 220, dolly: 0.0 }, 'o'], [C.s4, { x: 0, y: 200, dolly: 0.05 }]], t);
  desk(g, cam); lamp(g); const op = eo(seg(t, C.s3 + 0.2, C.s3 + 1.0));
  layer(g, cam, 1, g2 => { g2.translate(0, 240); if (op < 0.5) { g2.scale(1 - op, 1); passportClosed(g2); } else passportOpen(g2, null, g3 => { [['circle', TEAL], ['rect', ORANGE], ['oct', GOLD]].forEach(([sh, c], i) => { g3.save(); g3.translate(0, -180 + i * 190); g3.scale(0.55, 0.55); g3.globalAlpha = 0.35; stamp(g3, '?', '', c, sh, 1); g3.restore(); }); }); });
  headline(g, ['Like a *passport:*', 'every stage adds a stamp'], CX, 400, 66, seg(t, C.passW - 0.2, C.passW + 1.2));
}
const STAGES = [
  ['01', 'Joining day', 'HIRING ACTION · PA40', 'JOINED', 'PA40', TEAL, 'circle', idCard],
  ['02', 'Their details', 'INFO TYPES · PA30', 'DETAILS', 'PA30', ORANGE, 'rect', folders],
  ['03', 'Leave & attendance', 'TIME · PA61', 'TIME', 'PA61', GOLD, 'oct', calendar],
  ['04', 'Salary every month', 'PAYROLL', 'PAID', 'PC00_M40', GRN, 'circle', payslip],
  ['05', 'The last day', 'FULL & FINAL · PA40', 'SETTLED', 'PA40', RED, 'rect', door]];
function shotStages(g, t) {   // page per stage: the right page turns over, the left shows the stage, the stamp lands on the right
  let i = 0; while (i < 4 && t >= C.st[i + 1]) i++;
  const t0 = C.st[i], t1 = i < 4 ? C.st[i + 1] : C.s9, moves = [[{ dolly: 0.02, y: 220 }, { dolly: 0.14, y: 200 }], [{ dolly: 0.12, y: 120, x: -120 }, { dolly: 0.12, y: 260, x: 60 }], [{ dolly: 0.18, y: 240, x: 80 }, { dolly: 0.04, y: 220, x: -40 }], [{ dolly: 0.0, y: 220, x: -150 }, { dolly: 0.16, y: 200, x: -120 }], [{ dolly: 0.1, y: 260, rot: 0.04 }, { dolly: 0.02, y: 220, rot: -0.02 }]][i];
  const cam = camAt([[t0, moves[0]], [t1, moves[1], i === 3 ? 'o' : 'io']], t);
  desk(g, cam); lamp(g);
  const S = STAGES[i], turn = seg(t, t0, t0 + 0.5), k = seg(t, t0 + 0.4, t1 - 0.6), land = seg(t, C.stampAt[i] - 0.05, C.stampAt[i] + 0.25);
  layer(g, cam, 1, g2 => { g2.translate(0, 240); passportOpen(g2, g3 => { g3.save(); g3.translate(0, 10); g3.scale(1.05, 1.05); S[7](g3, k); g3.restore(); },
    g3 => { for (let j = 0; j < i; j++) { g3.save(); g3.translate(-110 + (j % 2) * 220, -220 + Math.floor(j / 2) * 170); g3.scale(0.42, 0.42); stamp(g3, STAGES[j][3], STAGES[j][4], STAGES[j][5], STAGES[j][6], 1); g3.restore(); }
      g3.save(); g3.translate(0, 150); stamp(g3, S[3], S[4], S[5], S[6], land); g3.restore(); }, i > 0 ? 1 - turn : 0); });
  const shake = Math.max(0, 1 - Math.abs(t - C.stampAt[i] - 0.25) / 0.12); if (shake > 0) { g.fillStyle = `rgba(255,236,210,${0.1 * shake})`; g.fillRect(0, 0, W, H); }
  stageLabel(g, S[0], S[1], S[2], seg(t, t0, t0 + 0.4));
  if (i === 1) { const a = seg(t, C.infoW - 0.1, C.infoW + 0.3); if (a > 0) { g.save(); g.globalAlpha = a; chip(g, 'Each folder = an info type', CX, 1420, TEAL, 34); g.restore(); } }
  if (i === 4) { const a = seg(t, C.fnfW - 0.1, C.fnfW + 0.3); if (a > 0) { g.save(); g.globalAlpha = a; chip(g, 'Final dues = full & final settlement', CX, 1420, RED, 32); g.restore(); } }
}
function shotTip(g, t) {   // payroll reads the folders: right folders → right salary, one wrong folder → wrong salary
  const cam = camAt([[C.s9, { x: 0, y: 220, dolly: -0.05 }], [C.wrongW, { x: 0, y: 220, dolly: -0.03 }], [C.s10, { x: 80, y: 200, dolly: 0.14 }, 'o']], t);
  desk(g, cam); lamp(g); const bad = t > C.wrongW;
  layer(g, cam, 1, g2 => { g2.save(); g2.translate(-260, 260); folders(g2, 1); if (bad) { g2.save(); g2.globalAlpha = seg(t, C.wrongW, C.wrongW + 0.3); g2.strokeStyle = RED; g2.lineWidth = 8; rr(g2, -190, -140, 380, 110, 12); g2.stroke(); g2.restore(); } g2.restore();
    const fl = seg(t, C.readsW - 0.1, C.readsW + 0.9); for (let j = 0; j < 3; j++) { const p = clamp(fl * 1.6 - j * 0.3); if (p <= 0 || p >= 1) continue; g2.fillStyle = [ORANGE, TEAL, GOLD][j]; g2.beginPath(); g2.arc(lerp(-80, 120, p), 150 + j * 110 - Math.sin(p * Math.PI) * 80, 14, 0, TAU); g2.fill(); }
    g2.save(); g2.translate(290, 260); g2.scale(0.9, 0.9); payslip(g2, seg(t, C.readsW + 0.3, C.readsW + 1.6)); if (bad) { const a = seg(t, C.wrongW + 0.2, C.wrongW + 0.5); g2.save(); g2.globalAlpha = a; g2.rotate(-0.15); g2.strokeStyle = RED; g2.lineWidth = 9; rr(g2, -200, 110, 400, 100, 10); g2.stroke(); txt(g2, 'WRONG SALARY', 0, 162, 44, { color: RED, align: 'center', fam: 'JBMono', wt: 900 }); g2.restore(); } g2.restore(); });
  chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 300, ORANGE);
  headline(g, bad ? ['Wrong info type =', '*wrong* *salary*'] : ['Payroll *reads* the', 'info types'], CX, 410, 72, bad ? seg(t, C.wrongW - 0.1, C.wrongW + 0.7) : seg(t, C.readsW - 0.3, C.readsW + 0.6));
}
function shotRecap(g, t) {   // pull back: the five stamped pages fanned out, each lights as it is named
  const cam = camAt([[C.s10, { x: 0, y: 260, dolly: 0.35 }], [C.s10 + 1.6, { x: 0, y: 220, dolly: 0.0 }, 'o'], [C.end, { x: 0, y: 200, dolly: -0.04 }]], t);
  desk(g, cam); lamp(g);
  layer(g, cam, 1, g2 => { STAGES.forEach((S, i) => { const on = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.25), ang = (i - 2) * 0.22; g2.save(); g2.translate(0, 900); g2.rotate(ang); g2.translate(0, -620 - Math.sin(on * Math.PI) * 40);
    lift(g2, 14); g2.fillStyle = PAGE; rr(g2, -150, -210, 300, 420, 12); g2.fill(); flat(g2); g2.save(); g2.scale(0.62, 0.62); g2.translate(0, -40); stamp(g2, S[3], S[4], S[5], S[6], on > 0 ? 1 : 0.0001); g2.restore();
    txt(g2, ['Join', 'Details', 'Time', 'Payroll', 'Exit'][i], 0, 150, 34, { color: INK, align: 'center', wt: 900 }); g2.restore(); }); });
  headline(g, ['*Hire* *to* *Retire*', 'in 5 stamps'], CX, 330, 80, seg(t, C.s10 + 0.2, C.s10 + 1.4));
  const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'Which info type holds basic pay?', CX, 1440, ORANGE, 38); g.restore(); }
}
function diag(g, k, draw) { if (k <= 0 || k >= 1) return; g.save(); g.beginPath(); const x = lerp(-W, W * 1.6, eio(k)); g.moveTo(x, 0); g.lineTo(x + 700, 0); g.lineTo(x - 300, H); g.lineTo(x - 1000, H); g.closePath(); g.clip(); draw(g); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const shots = [[0, shotHook], [C.s2, shotLife], [C.s3, shotOpen], [C.s4, shotStages], [C.s9, shotTip], [C.s10, shotRecap]];
  let i = 0; while (i < shots.length - 1 && t >= shots[i + 1][0]) i++;
  shots[i][1](g, t);
  if (i === 3 && shots[4][0] - t < 0.4 && shots[4][0] - t > 0) diag(g, 1 - (shots[4][0] - t) / 0.4, g2 => shotTip(g2, shots[4][0]));   // diagonal wipe into the tip
  vignette(g, 0.55); grain(g, t, 0.07); g.restore();
}
globalThis.FILM = { draw };

// ───────── cue times (slide plans run in init, before the first frame) ─────────
const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; C.st = C.st || []; C.stampAt = C.stampAt || []; return fn ? fn(s) || [] : []; }, draw() {} });
const ST = (n, i, w, f) => S(n, s => { C.st[i] = s.t0; C.stampAt[i] = Math.min(s.t1 - 0.8, Math.max(s.t0 + 1.2, K(s, w, f))); return [['whoosh', s.t0], ['land', C.stampAt[i] + 0.2]]; });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.4); C.short = Math.max(C.most + 1.0, K(s, 'short', 0.9, C.most)); return [['pop', s.t0 + 0.05], ['land', C.short]]; }),
  life: S(2, s => { C.hcm = K(s, 'hcm', 0.9); return [['whoosh', s.t0 + 0.4], ['pop', C.hcm]]; }),
  open: S(3, s => { C.passW = K(s, 'passport', 0.3); return [['whoosh', s.t0 + 0.2], ['pop', C.passW]]; }),
  s1: ST(4, 0, 'hiring', 0.8), s2: S(5, s => { C.st[1] = s.t0; C.infoW = K(s, 'info', 0.85); C.stampAt[1] = Math.min(s.t1 - 0.8, C.infoW + 0.6); return [['whoosh', s.t0], ['tick', s.t0 + 1.0], ['tick', s.t0 + 1.4], ['land', C.stampAt[1] + 0.2]]; }),
  s3: ST(6, 2, 'pay', 0.8), s4: ST(7, 3, 'payroll', 0.85),
  s5: S(8, s => { C.st[4] = s.t0; C.fnfW = K(s, 'full', 0.85); C.stampAt[4] = Math.min(s.t1 - 0.6, C.fnfW + 0.3); return [['whoosh', s.t0], ['land', C.stampAt[4] + 0.2]]; }),
  tip: S(9, s => { C.readsW = K(s, 'reads', 0.4); C.wrongW = Math.max(C.readsW + 1.5, K(s, 'wrong', 0.8, C.readsW)); return [['pop', C.readsW], ['error', C.wrongW + 0.2]]; }),
  recap: S(10, s => { C.rc = seqCues(s, ['join', 'details', 'time', 'payroll', 'exit'], 0.05, 0.5); C.ask = K(s, 'which', 0.7, C.rc[4]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
