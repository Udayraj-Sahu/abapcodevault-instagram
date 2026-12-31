// SAP Interview Questions #36: what are control break statements? (cinematic engine, 1 Jan 2027)
// CREATIVE DIRECTION: "The school marks register". The internal table is the marks register sorted by class; when the
// class changes the teacher draws a line and writes the class total: AT NEW / AT END OF fire on a change of value,
// SUM adds the numbers of the group. Without them: a variable with the old class, a compare on every row, and the last
// class's total never printed.
// Motion = CUT: hard cuts with a chalk-dust flash between places of one evening classroom: BLACKBOARD (the register) ->
// DESKS (interviewer + fresher) -> the RULE SHEET (code) -> the TOTAL line -> the BONUS card.
// Motion: headline = CHALK WRITING, letters appear with rough chalk texture and dust; wrong = the 'IF inside a loop'
// answer is WIPED OFF by a duster in two swipes; entrance = answer sheets drop onto the stack with a slap; emphasis = a
// CHALK BOX drawn round the key; labels = paper SLIPS pinned with a drawing pin; numbers = the class total counts up in chalk.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const EMB = '#1E0F0A', EMB2 = '#2E1710', ORG = '#FF8A3D', CHALK = '#F2EEE6', BOARDC = '#1F3A2E', INK = '#1A120E', RED = '#FF5C5C', GRN = '#59D98E', PAPER = '#F7EFD9';
const C = {}, TAU = Math.PI * 2;
const FLR = 420, BOARDX = 0, DESKS = -1600, SHEET = 1600, BONUSX = 3100;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'school';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ROWS = [['8A', 'Aarav', 78], ['8A', 'Diya', 85], ['8B', 'Kabir', 64], ['8B', 'Meera', 91], ['8B', 'Rohan', 70]];

function room(g) {
  g.fillStyle = '#3B2418'; g.fillRect(-3200, -2000, 8000, 2420); g.fillStyle = '#5A3A26'; g.fillRect(-3200, FLR, 8000, 1500);
  for (let x = -3200; x < 4800; x += 200) { g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(x, FLR, 6, 1500); }
  g.fillStyle = '#2A1810'; g.fillRect(-3200, FLR - 30, 8000, 30);
}
function blackboard(g, x, t, lines, totals) {
  g.save(); lift(g, 16, 0.5); g.fillStyle = '#6B4A2E'; rr(g, x - 520, -1150, 1040, 980, 12); g.fill(); flat(g); g.fillStyle = BOARDC; rr(g, x - 490, -1120, 980, 920, 6); g.fill();
  txt(g, 'MARKS REGISTER · sorted by class', x - 450, -1060, 30, { color: 'rgba(242,238,230,0.7)', wt: 700 });
  let y = -970; ROWS.forEach((r, i) => { if (i >= lines) return; txt(g, r[0], x - 450, y, 44, { color: CHALK, wt: 600, fam: 'JBMono' }); txt(g, r[1], x - 300, y, 44, { color: CHALK, wt: 600 }); txt(g, String(r[2]), x + 400, y, 44, { color: CHALK, wt: 600, fam: 'JBMono', align: 'right' }); y += 80;
    if ((i === 1 || i === 4) && totals > (i === 1 ? 0 : 1)) { g.strokeStyle = ORG; g.lineWidth = 5; g.beginPath(); g.moveTo(x - 460, y - 40); g.lineTo(x + 440, y - 40); g.stroke();
      txt(g, `total ${r[0]}`, x - 300, y + 4, 40, { color: ORG, wt: 700 }); txt(g, i === 1 ? '163' : '225', x + 400, y + 4, 44, { color: ORG, wt: 800, fam: 'JBMono', align: 'right' }); y += 90; } });
  g.fillStyle = '#4A3020'; g.fillRect(x - 500, -205, 1000, 26); g.fillStyle = CHALK; g.fillRect(x + 300, -220, 60, 16);
  g.restore();
}
function desks(g, x) { g.save(); [-300, 300].forEach(dx => { lift(g, 10, 0.45); g.fillStyle = '#7A5636'; rr(g, x + dx - 220, FLR - 230, 440, 34, 6); g.fill(); flat(g); g.fillStyle = '#4A3020'; g.fillRect(x + dx - 190, FLR - 196, 20, 196); g.fillRect(x + dx + 170, FLR - 196, 20, 196); }); g.restore(); }
function sheetStack(g, x, t, k) {   // answer sheets drop onto the stack, sorted by class
  for (let i = 0; i < 5; i++) { const kk = clamp(k * 5 - i); if (kk <= 0) continue; const y = FLR - 60 - i * 26 - (1 - eo(kk)) * 400; g.save(); lift(g, 6, 0.4); g.fillStyle = i < 2 ? '#FFE3C2' : PAPER; rr(g, x - 300 + (i % 2) * 8, y - 20, 600, 26, 3); g.fill(); flat(g); g.restore(); }
}
// ───── screen-space pieces ─────
function chalk(g, lines, y0, size, t, t0, hot = []) {   // headline: chalk writing, letter by letter with dust
  const lh = size * 1.3;
  lines.forEach((l, i) => { g.save(); g.font = `700 ${size}px InterTight`; const tw = g.measureText(l).width; let x = CX - tw / 2; const y = y0 + i * lh; let ci = 0;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase());
      for (const ch of wd + ' ') { const w = g.measureText(ch).width, s = t - (t0 + i * 0.3 + ci * 0.028); ci++;
        if (s > 0 && ch !== ' ') { const k = clamp(s / 0.12); g.save(); g.globalAlpha = k; txt(g, ch, x, y, size, { color: on ? ORG : CHALK, wt: 700 });
          if (s < 0.3) { g.fillStyle = 'rgba(242,238,230,0.55)'; for (let d = 0; d < 5; d++) g.fillRect(x + ((d * 13) % w), y + size * 0.4 + s * 80 + d * 6, 3, 3); }
          g.restore(); }
        x += w; } });
    g.restore(); });
}
function chalkBox(g, x, y, w, h, k) { if (k <= 0) return; g.save(); g.strokeStyle = ORG; g.lineWidth = 6; g.lineCap = 'round'; const p = eo(k) * 2 * (w + h); g.setLineDash([p, 99999]); g.strokeRect(x, y, w, h); g.restore(); }
function bigLine(g, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(31,58,46,0.95)'; rr(g, 50, 780, 980, 330, 18); g.fill(); g.strokeStyle = ORG; g.lineWidth = 5; g.stroke();
  txt(g, '"IF inside a loop."', CX, 880, 92, { color: CHALK, align: 'center', wt: 800 }); txt(g, 'Not quite.', CX, 1010, 110, { color: ORG, align: 'center', wt: 900 });
  const k = seg(t, 0.6, 1.4); if (k > 0) { g.fillStyle = 'rgba(31,58,46,0.9)'; g.beginPath(); g.ellipse(lerp(60, 1020, k), 880, 160, 80, 0, 0, TAU); g.fill(); }   // the duster passes
  g.restore();
}
function slip(g, x, y, plain, term, a) {   // pinned paper slip
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 80;
  const k = eo(clamp(a * 1.5)); g.translate(x, y - (1 - k) * 60); g.rotate(-0.02 + (1 - k) * 0.1);
  lift(g, 10, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -60, w, 124, 3); g.fill(); flat(g); g.fillStyle = RED; g.beginPath(); g.arc(0, -52, 12, 0, TAU); g.fill();
  txt(g, plain, 0, -6, 38, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 38, 23, { color: '#A2470F', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function wiped(g, t) {   // wrong answer card wiped by a duster
  const a = at(C.s3 + 0.1, 0.4)(t); if (a <= 0) return; const k1 = seg(t, C.closeW, C.closeW + 0.45), k2 = seg(t, C.closeW + 0.5, C.closeW + 0.95);
  g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(t, C.closeW + 0.95, C.closeW + 1.2)); g.fillStyle = BOARDC; rr(g, 90, 1090, 900, 180, 10); g.fill();
  txt(g, 'MOST FRESHERS SAY', CX, 1135, 24, { color: 'rgba(242,238,230,0.7)', align: 'center', wt: 900, ls: 3 }); txt(g, '"IF conditions inside a loop"', CX, 1200, 46, { color: CHALK, align: 'center', wt: 700 });
  g.fillStyle = BOARDC; if (k1 > 0) g.fillRect(90, 1090, 900 * k1, 90); if (k2 > 0) g.fillRect(990 - 900 * k2, 1180, 900 * k2, 90);
  const dk = k2 > 0 ? 990 - 900 * k2 : 90 + 900 * k1, dy = k2 > 0 ? 1225 : 1135; if ((k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1)) { g.fillStyle = '#8A5A34'; rr(g, dk - 70, dy - 40, 140, 80, 10); g.fill(); g.fillStyle = '#DDD'; g.fillRect(dk - 70, dy + 22, 140, 18); }
  g.restore();
}
function manual(g, t) {   // break: the manual way with a variable; last class forgotten
  const a = at(C.s4 + 0.2, 0.5)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2);
  g.fillStyle = 'rgba(20,10,6,0.92)'; rr(g, 60, 560, 960, 470, 14); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
  ['IF ls_m-class <> lv_old.', '  " print total of lv_old', '  lv_old = ls_m-class.', 'ENDIF.'].forEach((l, i) => txt(g, l, 100, 620 + i * 56, 32, { color: CHALK, wt: 600, fam: 'JBMono' }));
  const k = at(C.lastW, 0.5)(t); if (k > 0) { g.save(); g.globalAlpha = clamp(k * 2); g.fillStyle = 'rgba(255,92,92,0.15)'; rr(g, 90, 860, 900, 140, 10); g.fill();
    txt(g, 'total 8A  163  ✓', 130, 900, 34, { color: CHALK, wt: 700, fam: 'JBMono' }); txt(g, 'total 8B  ???  never printed', 130, 955, 34, { color: RED, wt: 800, fam: 'JBMono' }); g.restore(); }
  g.restore();
}
function four(g, t) {   // term: AT FIRST / AT NEW / AT END OF / AT LAST + versus
  const items = [['AT FIRST', 'before the first row'], ['AT NEW class', 'a new class starts'], ['AT END OF class', 'a class ends'], ['AT LAST', 'after the last row']];
  items.forEach(([a, b], i) => { const k = at(C.atW + i * 0.35, 0.4)(t); if (k <= 0) return; const y = 760 + i * 120; g.save(); g.globalAlpha = clamp(k * 2); g.translate((1 - eo(k)) * -120, 0);
    g.fillStyle = 'rgba(31,58,46,0.95)'; rr(g, 60, y, 960, 104, 10); g.fill(); txt(g, a, 100, y + 52, 38, { color: ORG, wt: 800, fam: 'JBMono' }); txt(g, b, 980, y + 52, 32, { color: CHALK, wt: 700, align: 'right' }); g.restore(); });
  const k = at(C.loopW, 0.5)(t); if (k > 0) { g.save(); g.globalAlpha = clamp(k * 2); txt(g, 'only inside LOOP AT itab', CX, 1270, 34, { color: GRN, align: 'center', wt: 800 }); g.restore(); }
}
function rules(g, t) {   // fix: three rules + code
  const code = ['SORT lt_marks BY class.', 'LOOP AT lt_marks INTO DATA(ls_m).', '  AT END OF class.', '    SUM.', '    WRITE: / ls_m-class, ls_m-marks.', '  ENDAT.', 'ENDLOOP.'];
  const a = at(C.s6 + 0.2, 0.5)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2);
  g.fillStyle = 'rgba(20,10,6,0.94)'; rr(g, 60, 560, 960, 450, 14); g.fill(); g.strokeStyle = ORG; g.lineWidth = 4; g.stroke();
  code.forEach((l, i) => txt(g, l, 100, 612 + i * 56, 31, { color: (i === 0 && t > C.r1W) || (i === 3 && t > C.r3W) ? ORG : CHALK, wt: 600, fam: 'JBMono' }));
  chalkBox(g, 80, 585, 520, 56, at(C.r1W, 0.4)(t)); chalkBox(g, 120, 750, 360, 56, at(C.r3W, 0.4)(t));
  const rs = [['1', 'SORT by those fields first', C.r1W], ['2', 'AT NEW fires if the field OR any field to its left changes', C.r2W], ['3', 'SUM in AT END OF adds the number fields', C.r3W]];
  rs.forEach(([n, s, w], i) => { const k = at(w, 0.4)(t); if (k <= 0) return; const y = 1040 + i * 92; g.save(); g.globalAlpha = clamp(k * 2); g.fillStyle = PAPER; rr(g, 60, y, 960, 80, 8); g.fill();
    g.fillStyle = ORG; g.beginPath(); g.arc(104, y + 40, 26, 0, TAU); g.fill(); txt(g, n, 104, y + 41, 32, { color: INK, align: 'center', wt: 900 }); txt(g, s, 146, y + 41, i === 1 ? 26 : 31, { color: INK, wt: 800 }); g.restore(); });
  g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = ORG; rr(g, 50, 540, 980, 740, 20); g.fill(); flat(g); g.fillStyle = EMB; rr(g, 64, 554, 952, 712, 14); g.fill();
  txt(g, 'INTERVIEW BONUS', CX, 605, 30, { color: ORG, align: 'center', wt: 900, ls: 4 }); txt(g, 'Inside AT NEW, the right side is masked', CX, 668, 40, { color: CHALK, align: 'center', wt: 900 });
  const k1 = at(C.maskW, 0.5)(t); if (k1 > 0) { g.save(); g.globalAlpha = clamp(k1 * 2); g.fillStyle = BOARDC; rr(g, 110, 720, 860, 160, 10); g.fill();
    txt(g, 'class   name     marks', 140, 760, 30, { color: 'rgba(242,238,230,0.6)', wt: 600, fam: 'JBMono' }); txt(g, '8B      ******   ***', 140, 830, 40, { color: RED, wt: 700, fam: 'JBMono' }); g.restore(); }
  const k2 = at(C.copyW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(89,217,142,0.12)'; rr(g, 110, 910, 860, 330, 10); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    ['LOOP AT lt_marks INTO DATA(ls_m).', '  DATA(ls_copy) = ls_m.', '  AT NEW class.', '    WRITE: / ls_copy-name.', '  ENDAT.'].forEach((l, i) => txt(g, l, 140, 960 + i * 54, 30, { color: i === 1 || i === 3 ? GRN : CHALK, wt: 600, fam: 'JBMono' })); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const cut = (tt, a) => [[tt - 0.01, a, 'lin'], [tt, a, 'lin']];
  const keys = [[0, { x: BOARDX + 120, y: -660, dolly: -0.28, rot: 0.012 }], [C.s2, { x: BOARDX, y: -680, dolly: -0.36 }, 'o'], [C.s3 - 0.02, { x: BOARDX - 20, y: -680, dolly: -0.38 }, 'lin'],
    [C.s3, { x: DESKS, y: -120, dolly: -0.05, rot: -0.008 }, 'lin'], [C.s4 - 0.02, { x: DESKS + 80, y: -140, dolly: -0.2 }, 'lin'],
    [C.s4, { x: BOARDX, y: -660, dolly: -0.4, rot: 0.006 }, 'lin'], [C.s5 - 0.02, { x: BOARDX, y: -560, dolly: -0.3 }, 'lin'],
    [C.s5, { x: SHEET, y: -200, dolly: -0.25, rot: 0 }, 'lin'], [C.s6 - 0.02, { x: SHEET - 60, y: -200, dolly: -0.15 }, 'lin'],
    [C.s6, { x: BOARDX, y: -800, dolly: -0.15, rot: -0.005 }, 'lin'], [C.s7 - 0.02, { x: BOARDX, y: -700, dolly: -0.3 }, 'lin'],
    [C.s7, { x: BONUSX, y: -500, dolly: -0.3 }, 'lin'], [C.s8 - 0.02, { x: BONUSX + 40, y: -500, dolly: -0.36 }, 'lin'], [C.s8, { x: BOARDX, y: -500, dolly: -0.6 }, 'lin'], [C.end, { x: 800, y: -400, dolly: -1.2 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#120804'); bg.addColorStop(1, EMB2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 900, y: 200, r: 1500, warm: 'rgba(255,150,80,0.16)' });   // evening sun through the window
  layer(g, cam, 2.3, g2 => { for (let x = -5000; x < 7000; x += 900) { g2.fillStyle = 'rgba(255,170,90,0.16)'; rr(g2, x, -1500, 420, 700, 10); g2.fill(); g2.fillStyle = '#2A160C'; g2.fillRect(x + 200, -1500, 20, 700); g2.fillRect(x, -1160, 420, 20); } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { room(g2);
    blackboard(g2, BOARDX, t, t < C.s4 ? 5 : t < C.s6 ? lerp(0, 5, seg(t, C.s4 + 0.3, C.s4 + 2.5)) : 5, t > C.s6 ? 1 + (t > C.r3W) : t > (C.lastW ?? 99) && t < C.s5 ? 1 : 0);
    desks(g2, DESKS);
    actor(g2, DESKS - 300, FLR - 160, 1.3, t, 'boss', SEED() + 'iv', { pose: t < 3.2 ? 'point' : 'cross', mood: 'smug', look: 1, talk: t < 3.2 });
    actor(g2, DESKS + 300, FLR - 160, 1.25, t, 'intern', SEED() + 'fr', { pose: t > (C.closeW ?? 99) ? 'facepalm' : 'shrug', mood: t > (C.closeW ?? 99) ? 'sweat' : 'happy', look: -1, talk: t > C.s3 && t < (C.closeW ?? 99) });
    sheetStack(g2, SHEET, t, at(C.s5 + 0.2, 1.4)(t));
    actor(g2, SHEET + 420, FLR - 160, 1.25, t, 'staff', SEED() + 'tc', { pose: t > C.s5 + 1 ? 'point' : 'wave', mood: 'happy', look: -1 });
    g2.fillStyle = '#3A2418'; rr(g2, BONUSX - 450, -1100, 900, 1100, 14); g2.fill();
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(255,200,150,0.05)'; for (let i = 0; i < 40; i++) { g2.beginPath(); g2.arc(-2000 + i * 160, -800 + ((i * 271) % 900), 6 + (i % 4) * 3, 0, TAU); g2.fill(); } }, { dof: 1 });   // chalk dust in the light
  // cut flashes: chalk-dust flash on each hard cut
  [C.s3, C.s4, C.s5, C.s6, C.s7, C.s8].forEach(c => { const k = seg(t, c, c + 0.25); if (k > 0 && k < 1) { g.save(); g.fillStyle = `rgba(242,238,230,${(1 - k) * 0.35})`; g.fillRect(0, 0, W, H); g.restore(); } });
  // ───── screen layer ─────
  bigLine(g, t);
  if (t < 2.0) {}
  else if (t < C.s3) chalk(g, ['Stay for the end:', 'one copy line saves your fields'], 360, 58, t, Math.max(2.0, C.s2), ['copy']);
  else if (t < C.s4) { chalk(g, ['Close.', 'But no.'], 360, 84, t, C.s3, ['no']); wiped(g, t);
    slip(g, CX, 760, 'Class changes = draw a line, write the total', 'the school marks register', at(C.regW)(t)); }
  else if (t < C.s5) { chalk(g, ['The manual way', 'forgets the last class'], 360, 64, t, C.s4, ['last']); manual(g, t); }
  else if (t < C.s6) { chalk(g, ['The loop', 'does it for you'], 360, 72, t, C.s5, ['loop']);
    slip(g, CX, 610, 'Fires when a value changes', 'control break statements', at(C.cbW)(t)); four(g, t); }
  else if (t < C.s7) { chalk(g, ['Three rules'], 380, 84, t, C.s6, ['three']); rules(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.75 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = EMB; g.fillRect(0, 560, W, 760); g.restore(); chalk(g, ['Sort first, watch the left,', 'sum at the end'], 360, 60, t, C.s8, ['sort']);
    slip(g, CX, 1000, 'Comment INTERVIEW', '25 free S/4HANA interview questions in your DMs', at(C.cmW - 0.1)(t));
    followChip(g, 1225, 'Question 36 of 100 · follow for #37', at(C.flW - 0.1)(t), { bg: PAPER, fg: INK, icon: ORG, px: 31 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #36', { bg: 'rgba(30,15,10,0.88)', fg: CHALK, dot: ORG, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'INTERVIEW BONUS', { bg: ORG, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.closeW = Math.max(s.t0 + 1.8, K(s, 'close', 0.3)); C.regW = Math.max(C.closeW + 1.4, K(s, 'register', 0.6, C.closeW)); return [['pop', s.t0 + 0.1], ['snap', C.closeW], ['tick', C.regW]]; }),
  break: S(4, s => { C.lastW = Math.max(s.t0 + 3.0, K(s, 'forget', 0.7)); return [['tick', s.t0 + 0.5], ['error', C.lastW]]; }),
  term: S(5, s => { C.cbW = Math.max(s.t0 + 1.6, K(s, 'called', 0.4)); C.atW = Math.max(C.cbW + 1.2, K(s, 'first', 0.6, C.cbW)); C.loopW = Math.max(C.atW + 1.6, K(s, 'inside', 0.85, C.atW)); return [['land', C.cbW], ['tick', C.atW], ['tick', C.loopW]]; }),
  fix: S(6, s => { C.r1W = Math.max(s.t0 + 1.0, K(s, 'sort', 0.15)); C.r2W = Math.max(C.r1W + 1.6, K(s, 'two', 0.4, C.r1W)); C.r3W = Math.max(C.r2W + 2.0, K(s, 'three', 0.75, C.r2W)); return [['tick', C.r1W], ['tick', C.r2W], ['land', C.r3W]]; }),
  bonus: S(7, s => { C.maskW = Math.max(s.t0 + 1.0, K(s, 'masked', 0.3)); C.copyW = Math.max(C.maskW + 1.6, K(s, 'copy', 0.65, C.maskW)); return [['land', s.t0 + 0.1], ['tick', C.maskW], ['tick', C.copyW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
