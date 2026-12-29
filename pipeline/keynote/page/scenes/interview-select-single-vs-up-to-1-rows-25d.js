// Interview #32: SELECT SINGLE vs SELECT ... UP TO 1 ROWS (cinematic engine, 30 Dec 2026)
// CREATIVE DIRECTION: "The school assembly". Database rows are students standing in the morning assembly, each holding a
// placard (order number + date). SELECT SINGLE with the full key = calling a roll number: exactly one steps out. Without
// the full key = "anyone from class 7?": whoever is closest, random. UP TO 1 ROWS + ORDER BY = line them up by date first,
// the first in line steps out. Places on one school ground: DESK (interviewer + fresher) -> YARD (the rows) -> MIC (roll
// call) -> LINE (sorted queue).
// Motion: headline = each line UNROLLS like a cloth school banner from a wooden rod; wrong = the fresher's answer card gets a
// red teacher's CROSS and is TORN IN HALF; entrance = students MARCH in from the side in step; emphasis = a wooden RULER
// slaps under the token; labels = ID CARDS on lanyards swing in; numbers = placards are WRITTEN ON one by one.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const TEAL = '#0F3B3E', TEAL2 = '#165257', SAND = '#E7D7B5', SAND2 = '#CDB88E', CREAM = '#FFF8EA', RED = '#FF4D4D', GRN = '#3FD68A', INK = '#13191A', NAVY = '#24406E', WOOD = '#8A5A33', LIME = '#B7F34A';
const C = {}, TAU = Math.PI * 2;
const GR = 320, DESK = -1450, YARD = 0, MIC = 1500, LINE = 2900;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'school';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
// the customer's orders (rows of VBAK): number, date, sort rank by date (0 = newest)
const ROWS = [['4711', '03.02.2025', 4], ['5120', '30.12.2026', 0], ['4890', '17.06.2025', 3], ['5034', '02.11.2026', 1], ['4952', '21.01.2026', 2]];
const SHIRTS = ['#F2F2F2', '#DDE6F2', '#F2F2F2', '#DDE6F2', '#F2F2F2'];

function ground(g) {
  g.fillStyle = TEAL2; g.fillRect(-3400, -2400, 9400, GR + 2400);
  g.fillStyle = '#1D6168'; for (let x = -3400; x < 6000; x += 300) g.fillRect(x, -700, 8, GR + 700);   // railing posts of the school building
  g.fillStyle = '#21707A'; g.fillRect(-3400, -720, 9400, 14);
  g.fillStyle = SAND; g.fillRect(-3400, GR, 9400, 1500); g.fillStyle = SAND2; for (let x = -3400; x < 6000; x += 140) g.fillRect(x + ((x / 140) % 2) * 40, GR + 120, 50, 6);
}
function kid(g, x, y, s, num, date, a, hot, t, i) {   // a student with a placard; marches in, bobbing in step
  if (a <= 0) return; const k = eo(clamp(a * 1.3)), bob = Math.abs(Math.sin(t * 7 + i)) * 10 * (1 - k);
  g.save(); g.translate(x - (1 - k) * 700, y - bob); g.scale(s, s); g.globalAlpha = clamp(a * 3);
  lift(g, 8, 0.35); g.fillStyle = NAVY; rr(g, -34, 40, 68, 110, 14); g.fill(); g.fillStyle = SHIRTS[i % 5]; rr(g, -46, -60, 92, 110, 22); g.fill(); flat(g);
  g.fillStyle = ['#8D5A3B', '#A86F48', '#6E4529', '#B07B55', '#7C4E32'][i % 5]; g.beginPath(); g.arc(0, -110, 44, 0, TAU); g.fill();
  g.fillStyle = '#1C1410'; g.beginPath(); g.arc(0, -124, 46, Math.PI * 1.05, Math.PI * 1.95); g.fill(); g.fillStyle = '#C0392B'; g.fillRect(-10, -58, 20, 44);   // hair + school tie
  g.fillStyle = INK; g.beginPath(); g.arc(-14, -108, 5, 0, TAU); g.arc(14, -108, 5, 0, TAU); g.fill();
  lift(g, 6, 0.3); g.fillStyle = hot === 1 ? '#D9F7E6' : hot === -1 ? '#FFE0E0' : CREAM; rr(g, -110, -20, 220, 120, 10); g.fill(); flat(g);
  g.strokeStyle = hot === 1 ? GRN : hot === -1 ? RED : 'rgba(0,0,0,0.2)'; g.lineWidth = 5; g.stroke();
  const w1 = seg(t, (C.numW ?? 0) + i * 0.15, (C.numW ?? 0) + i * 0.15 + 0.4);   // the placard is written on
  g.save(); g.beginPath(); g.rect(-100, -20, 200 * w1 + 1, 120); g.clip(); txt(g, num, 0, 20, 40, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, date, 0, 68, 26, { color: '#3A4A4C', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
  g.restore();
}
function banner(g, lines, y0, size, t, t0, hot = []) {   // headline: a cloth banner unrolls from a wooden rod
  g.save(); const lh = size * 1.2, bh = lines.length * lh + 40, bw = 1000, x0 = CX - bw / 2, k = eio(seg(t, t0, t0 + 0.7));
  g.fillStyle = WOOD; rr(g, x0 - 20, y0 - 18, bw + 40, 24, 12); g.fill();
  g.save(); g.beginPath(); g.rect(x0, y0, bw, bh * k); g.clip(); lift(g, 8, 0.3); g.fillStyle = CREAM; g.fillRect(x0, y0, bw, bh); flat(g);
  g.fillStyle = RED; g.fillRect(x0, y0, bw, 8); g.fillRect(x0, y0 + bh - 8, bw, 8);
  lines.forEach((l, i) => { g.font = `900 ${size}px InterTight`; let x = CX - g.measureText(l).width / 2; const y = y0 + 20 + lh * (i + 0.5);
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y, size, { color: on ? RED : INK, wt: 900 }); x += g.measureText(wd + ' ').width; }); });
  g.restore(); if (k < 1) { g.fillStyle = WOOD; rr(g, x0 - 20, y0 + bh * k - 14, bw + 40, 28, 14); g.fill(); }
  g.restore();
}
function idCard(g, x, y, plain, term, a) {   // ID card on a lanyard, swings in
  if (a <= 0) return; g.save(); const k = clamp(a * 1.5), sw = Math.sin(k * 9) * 0.12 * (1 - k); g.translate(x, y - 160); g.rotate(sw); g.globalAlpha = clamp(a * 3);
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 100;
  g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.moveTo(-90, -120); g.lineTo(0, 100); g.lineTo(90, -120); g.stroke();
  lift(g, 10, 0.35); g.fillStyle = CREAM; rr(g, -w / 2, 100, w, 130, 14); g.fill(); flat(g); g.fillStyle = NAVY; rr(g, -w / 2, 100, w, 22, [14, 14, 0, 0]); g.fill();
  txt(g, plain, 0, 152, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 198, 22, { color: '#8E2A20', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function ruler(g, x, y, w, k) {   // emphasis: a wooden ruler slaps down under the token
  if (k <= 0) return; const d = k < 0.3 ? (1 - k / 0.3) : 0; g.save(); g.translate(x, y + 26 - d * 80); g.rotate(-d * 0.3); lift(g, 6, 0.35); g.fillStyle = '#E0B060'; rr(g, -w / 2 - 20, -9, w + 40, 18, 4); g.fill(); flat(g);
  g.fillStyle = 'rgba(0,0,0,0.4)'; for (let i = -w / 2 - 10; i < w / 2 + 20; i += 14) g.fillRect(i, -9, 2, i % 28 ? 6 : 10); g.restore();
}
function tornCard(g, s, a, tk) {   // the wrong answer: red cross, then torn in half and dropped
  if (a <= 0 || tk >= 1) return; g.save(); g.globalAlpha = clamp(a * 3) * (1 - seg(tk, 0.6, 1)); const y = 1190, sp = eo(seg(tk, 0.3, 1)) * 140, dr = seg(tk, 0.45, 1) * 300;
  g.font = '900 38px InterTight'; const w = g.measureText(s).width + 100;
  [-1, 1].forEach(sd => { g.save(); g.beginPath(); g.rect(sd < 0 ? 0 : CX, 0, CX, H); g.clip(); g.translate(sd * sp, dr); g.rotate(sd * seg(tk, 0.3, 1) * 0.3);
    lift(g, 10, 0.4); g.fillStyle = CREAM; rr(g, CX - w / 2, y - 60, w, 120, 8); g.fill(); flat(g); txt(g, s, CX, y, 38, { color: INK, align: 'center', wt: 900 });
    const cx = seg(tk, 0, 0.3); if (cx > 0) { g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(CX - 70, y - 50); g.lineTo(CX - 70 + 140 * cx, y - 50 + 100 * cx); if (cx > 0.5) { g.moveTo(CX + 70, y - 50); g.lineTo(CX + 70 - 140 * (cx - 0.5) * 2, y - 50 + 100 * (cx - 0.5) * 2); } g.stroke(); }
    g.restore(); }); g.restore();
}
const KW = /^(SELECT|SINGLE|FROM|WHERE|INTO|ORDER|BY|DESCENDING,?|UP|TO|ROWS\.|ENDSELECT\.)$/;
function code(g, x, y, title, lines, a, hotTok, hk) {
  if (a <= 0) return; const lh = 50, h = 90 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); lift(g, 16, 0.45); g.fillStyle = '#15302F'; rr(g, x, y, 1000, h, 14); g.fill(); flat(g);
  g.strokeStyle = WOOD; g.lineWidth = 10; rr(g, x, y, 1000, h, 14); g.stroke(); txt(g, title, x + 30, y + 40, 24, { color: SAND, wt: 900, ls: 3 });
  lines.forEach((l, i) => { let xx = x + 30; const yy = y + 92 + i * lh; l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = '700 28px JBMono'; const tw = g.measureText(tk).width;
    txt(g, tk, xx, yy, 28, { color: tk.startsWith('@') ? '#FFC2A8' : KW.test(tk) ? '#8FE3FF' : /^(kna1|vbak|erdat|kunnr)/.test(tk) ? '#FFD27A' : CREAM, fam: 'JBMono', wt: 700 });
    if (hotTok && hotTok === i + ':' + tk) ruler(g, xx + tw / 2, yy, tw, hk); xx += tw; }); });
  g.restore();
}
function bigLine(g, t) { const k = 1 - seg(t, 1.85, 2.15); if (k <= 0) return; g.save(); g.globalAlpha = k; lift(g, 16, 0.5); g.fillStyle = CREAM; rr(g, 50, 790, 980, 300, 14); g.fill(); flat(g);
  g.fillStyle = RED; g.fillRect(50, 790, 980, 10); txt(g, 'It picked the', CX, 885, 100, { color: INK, align: 'center', wt: 900 }); txt(g, 'OLDEST order.', CX, 1000, 100, { color: RED, align: 'center', wt: 900 }); g.restore(); }
function report(g, a, ok) {   // the Z report line that is wrong
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#EAF0F0'; rr(g, 140, 1060, 800, 130, 10); g.fill(); g.strokeStyle = ok ? GRN : RED; g.lineWidth = 5; g.stroke();
  txt(g, 'Customer 100230  ·  latest order', 170, 1100, 28, { color: '#36494B', wt: 800 }); txt(g, ok ? '5120  ·  30.12.2026' : '4711  ·  03.02.2025', 170, 1152, 38, { color: ok ? '#167A47' : RED, wt: 900, fam: 'JBMono' }); g.restore(); }
function vs(g, y, a, L, R) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[L, GRN, -1], [R, RED, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(15,59,62,0.95)'; rr(g, x - 238, y - 80, 476, 160, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 30 + i * 52, i ? 28 : 34, { color: i ? CREAM : col, align: 'center', wt: 900 })); }); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 880); g.scale(s, s); g.translate(-CX, -880);
  lift(g, 20, 0.5); g.fillStyle = RED; rr(g, 50, 540, 980, 720, 22); g.fill(); flat(g); g.fillStyle = CREAM; rr(g, 64, 554, 952, 692, 16); g.fill();
  txt(g, 'INTERVIEW BONUS', CX, 610, 32, { color: RED, align: 'center', wt: 900, ls: 4 }); txt(g, 'HANA has no default order', CX, 680, 50, { color: INK, align: 'center', wt: 900 });
  const r1 = at(C.runW, 0.4)(t), r2 = at(C.runW + 0.9, 0.4)(t), r3 = at(C.prodW, 0.5)(t);
  [['run 1  (test)', '5120 · 30.12.2026', '#167A47', r1], ['run 2  (production)', '4711 · 03.02.2025', RED, r2]].forEach(([l, v, col, a], i) => { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3);
    g.fillStyle = 'rgba(0,0,0,0.05)'; rr(g, 120, 750 + i * 150, 840, 120, 12); g.fill(); txt(g, l, 150, 790 + i * 150, 30, { color: '#36494B', wt: 800 }); txt(g, v, 150, 838 + i * 150, 38, { color: col, wt: 900, fam: 'JBMono' }); g.restore(); });
  if (r3 > 0) { g.save(); g.globalAlpha = clamp(r3 * 3); txt(g, 'no ORDER BY = any row, any run', CX, 1120, 40, { color: RED, align: 'center', wt: 900 }); txt(g, 'works in testing, fails in production', CX, 1180, 32, { color: INK, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: YARD - 160, y: -60, dolly: -0.22, rot: -0.01 }], [C.s2, { x: YARD - 40, y: -60, dolly: -0.36 }, 'o'], [C.s3 - 0.2, { x: YARD, y: -60, dolly: -0.4 }, 'lin'],
    [C.s3 + 1.0, { x: DESK, y: -30, dolly: -0.2, rot: 0.008 }, 'io'], [C.s4 - 0.2, { x: DESK + 50, y: -30, dolly: -0.16 }, 'lin'],
    [C.s4 + 1.0, { x: YARD + 40, y: -60, dolly: -0.46, rot: -0.006 }, 'io'], [C.anyW ?? (C.s4 + 3), { x: YARD, y: -60, dolly: -0.4 }, 'lin'],
    [C.s5 + 0.9, { x: MIC, y: -40, dolly: -0.22, rot: 0.006 }, 'i'], [C.s6 - 0.2, { x: MIC + 60, y: -40, dolly: -0.16 }, 'lin'],
    [C.s6 + 1.1, { x: LINE, y: -60, dolly: -0.4, rot: -0.008 }, 'io'], [C.s7 - 0.2, { x: LINE + 80, y: -60, dolly: -0.32 }, 'lin'],
    [C.s8 + 0.2, { x: LINE - 200, y: -60, dolly: -0.5 }, 'io'], [C.end, { x: 800, y: -100, dolly: -1.05, rot: 0 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = TEAL; g.fillRect(0, 0, W, H); keyLight(g, { x: 900, y: 180, r: 1500, warm: 'rgba(255,236,190,0.16)' });
  layer(g, cam, 2.0, g2 => { g2.fillStyle = '#0C3033'; g2.fillRect(-5000, -3000, 13000, 4000); for (let x = -5000; x < 8000; x += 420) { g2.fillStyle = 'rgba(255,248,234,0.07)'; g2.fillRect(x, -1500, 220, 300); g2.fillRect(x, -1050, 220, 300); } g2.fillStyle = 'rgba(255,77,77,0.15)'; for (let x = -5000; x < 8000; x += 180) { g2.beginPath(); g2.moveTo(x, -1700); g2.lineTo(x + 90, -1700); g2.lineTo(x + 45, -1620); g2.fill(); } }, { dof: 0.4 });   // classroom windows + bunting
  layer(g, cam, 1, g2 => { ground(g2);
    // DESK: interviewer + fresher
    g2.fillStyle = WOOD; rr(g2, DESK - 480, GR - 150, 960, 40, 8); g2.fill();
    if (t < C.s5) { actor(g2, DESK - 260, GR - 200, 1.2, t, 'boss', SEED() + 'iv', { pose: t > C.s3 - 0.5 && t < C.s3 + 0.8 ? 'point' : 'cross', mood: 'smug', look: 1, talk: t < (C.s2 ?? 2) });
      actor(g2, DESK + 260, GR - 200, 1.2, t, 'intern', SEED(), { pose: t > C.tearW ? 'facepalm' : 'shrug', mood: t > C.tearW ? 'sweat' : 'happy', look: -1, talk: t > C.s3 && t < C.s3 + 2.0 }); }
    // YARD: the rows of the table stand in assembly (the conflict: one is wrongly picked)
    ROWS.forEach(([n, d], i) => { const pick = (t < C.s3 && i === 0) || (t > (C.anyW ?? 99) && t < C.s5 + 1 && i === Math.floor((t * 3) % 5)) ? -1 : 0;
      kid(g2, YARD - 520 + i * 260 + (pick ? 0 : 0), GR - 130 + (pick ? 60 : 0), 1, n, d, t < 3 ? 1 : 1, pick, t, i); });
    txt(g2, 'VBAK  ·  orders of customer 100230', YARD, GR + 160, 34, { color: TEAL, align: 'center', wt: 900, fam: 'JBMono' });
    // MIC: roll call = full key, one student
    g2.fillStyle = '#2C2C2C'; g2.fillRect(MIC - 360, -260, 10, GR + 260); g2.beginPath(); g2.arc(MIC - 355, -270, 26, 0, TAU); g2.fill();
    kid(g2, MIC + 120, GR - 130 + (t > (C.rollW ?? 99) ? 60 : 0), 1.1, '100230', 'KNA1 · key', 1, t > (C.rollW ?? 99) ? 1 : 0, t, 2);
    // LINE: sorted by date, newest first, the first in line steps out
    const so = eo(seg(t, C.sortW ?? 99, (C.sortW ?? 99) + 1.2));
    ROWS.forEach(([n, d, r], i) => { const x0 = LINE - 520 + i * 260, x1 = LINE - 520 + r * 260, first = r === 0 && t > (C.firstW ?? 99);
      kid(g2, lerp(x0, x1, so), GR - 130 + (first ? 60 : 0) - Math.sin(so * Math.PI) * 40 * (i % 2 ? 1 : -1), 1, n, d, at(C.s6 + 0.3, 0.8)(t), first ? 1 : 0, t, i); });
    if (so > 0.9) txt(g2, 'ORDER BY erdat DESCENDING  →  newest first', LINE, GR + 160, 32, { color: TEAL, align: 'center', wt: 900, fam: 'JBMono' });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(138,90,51,0.85)'; for (let x = -3400; x < 6000; x += 1300) { rr(g2, x, 1000, 260, 120, 12); g2.fill(); rr(g2, x + 20, 1110, 30, 300, 6); g2.fill(); rr(g2, x + 210, 1110, 30, 300, 6); g2.fill(); } }, { dof: 0.8 });   // benches in the foreground, blurred
  // ───── screen layer ─────
  bigLine(g, t);
  if (t < 2.0) {}
  else if (t < C.s3) banner(g, ['SELECT SINGLE or', 'UP TO 1 ROWS?'], 330, 66, t, 2.0, ['single', 'rows']);
  else if (t < C.s4) { banner(g, ['\u201CThey\u2019re the same.\u201D', 'Are they?'], 330, 68, t, C.s3, ['same']);
    tornCard(g, 'Both give one row: same thing', at(C.wrongW, 0.4)(t), seg(t, C.tearW, C.tearW + 1.0)); report(g, at(C.repW, 0.4)(t), false); }
  else if (t < C.s5) { banner(g, ['Roll number', 'or anyone?'], 330, 74, t, C.s4, ['anyone']);
    idCard(g, CX, 1100, 'Anyone from class 7?', 'no full key = any row, random', at(C.anyW)(t)); }
  else if (t < C.s6) { banner(g, ['Full key:', 'SELECT SINGLE'], 330, 74, t, C.s5, ['single']);
    vs(g, 1180, at(C.vsW, 0.6)(t), ['full key', 'exactly one row'], ['no full key', 'any matching row']); }
  else if (t < C.s7) { banner(g, ['One of many?', 'Line them up'], 300, 64, t, C.s6, ['line']);
    code(g, 40, 560, 'NEWEST ORDER OF A CUSTOMER', ['SELECT vbeln, erdat FROM vbak', '  WHERE kunnr = @lv_kunnr', '  ORDER BY erdat DESCENDING,', '           vbeln DESCENDING', '  INTO @DATA(ls_last)', '  UP TO 1 ROWS.', 'ENDSELECT.'], at(C.s6 + 0.3)(t), at(C.firstW)(t) > 0 ? '5:ROWS.' : '2:ORDER', at(C.ordW, 0.6)(t) + 0 * at(C.firstW)(t));
    report(g, at(C.firstW + 0.3, 0.4)(t), true); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.6 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = TEAL; g.fillRect(0, 560, W, 760); g.restore();
    banner(g, ['Full key: SINGLE.', 'One of many: ORDER BY'], 330, 60, t, C.s8, ['single', 'order']);
    idCard(g, CX, 980, 'Comment INTERVIEW', '25 free S/4HANA interview questions by DM', at(C.cmW - 0.1)(t));
    followChip(g, 1240, 'Question 32 of 100 · follow for #33', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: RED, px: 28 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #32', { bg: 'rgba(15,59,62,0.88)', fg: CREAM, dot: RED, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'INTERVIEW BONUS', { bg: RED, fg: CREAM, lock: CREAM });
  vignette(g, 0.45); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.numW = -3; return [['land', s.t0 + 0.02]]; }),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.wrongW = Math.max(s.t0 + 0.6, K(s, 'same', 0.3) - 0.6); C.repW = Math.max(C.wrongW + 1.2, K(s, 'report', 0.6, C.wrongW)); C.tearW = Math.max(C.repW + 0.6, Math.min(s.t1 - 1.0, C.repW + 1.6)); return [['pop', C.wrongW], ['error', C.repW], ['snap', C.tearW]]; }),
  break: S(5 - 1, s => { C.rollW = 99; C.anyW = Math.max(s.t0 + 2.0, K(s, 'anyone', 0.55)); return [['tick', K(s, 'roll', 0.2)], ['pop', C.anyW]]; }),
  term: S(5, s => { C.rollW = Math.max(s.t0 + 0.5, K(s, 'roll', 0.15)); C.vsW = Math.max(C.rollW + 1.5, K(s, 'without', 0.7, C.rollW)); return [['tick', C.rollW], ['snap', C.vsW]]; }),
  fix: S(6, s => { C.ordW = Math.max(s.t0 + 1.3, K(s, 'order', 0.35)); C.sortW = C.ordW + 0.2; C.firstW = Math.max(C.sortW + 1.4, K(s, 'newest', 0.7, C.ordW)); return [['tick', C.ordW], ['snap', C.sortW + 1.2], ['land', C.firstW]]; }),
  bonus: S(7, s => { C.runW = Math.max(s.t0 + 1.2, K(s, 'row', 0.45)); C.prodW = Math.max(C.runW + 1.8, K(s, 'testing', 0.75, C.runW)); return [['land', s.t0 + 0.1], ['tick', C.runW], ['error', C.runW + 0.9], ['snap', C.prodW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
