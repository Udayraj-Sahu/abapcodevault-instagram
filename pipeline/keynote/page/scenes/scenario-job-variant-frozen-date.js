// Interview-style scenario #31: the daily job keeps the same old date (cinematic engine, 30 Dec 2026)
// CREATIVE DIRECTION: "The 5 AM newspaper depot". The job is the morning press; the variant is the paper boy's order
// slip. The slip says "the 1 December edition" (a saved value) instead of "today's paper" (a dynamic date), so every
// morning the press prints 01.12.2026 while the tear-off calendar keeps moving. Places on one depot floor:
// DESK (interviewer + fresher) -> PRESS (the job prints the paper) -> SLIP (the variant on a clipboard) -> RACK (bonus:
// one master slip TVARVC tied to many bundles).
// Motion: headline = a PRESS ROLLER rolls across and leaves each line printed; wrong = the fresher's answer strip is
// FOLDED twice and TOSSED onto the bundle pile; entrance = papers DROP off the conveyor and stack; emphasis = a blue
// DATE STAMP thumps on the token; labels = TWINE-TIED bundle tags; numbers = a TEAR-OFF CALENDAR loses its pages.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const BG = '#0F2A22', BG2 = '#173A2F', NEWS = '#EFEADF', NEWS2 = '#DCD4C3', INK = '#191A1C', BLUE = '#7CB8FF', RED = '#FF5A52', GRN = '#45D483', LIME = '#B7F34A', STEEL = '#55636A', STEEL2 = '#3A464C', TWINE = '#C9A46A', CORK = '#A57A4E';
const C = {}, TAU = Math.PI * 2;
const GR = 360, DESK = -1350, PRESS = 0, SLIP = 1450, RACK = 2800;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'depot';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const DAYS = ['01', '02', '05', '09', '14', '19', '23', '27', '30'];

function floor(g) {
  g.fillStyle = BG2; g.fillRect(-3200, -2400, 9000, GR + 2400);
  for (let x = -3200; x < 5800; x += 180) { g.fillStyle = 'rgba(239,234,223,0.03)'; g.fillRect(x, -2400, 90, GR + 2400); }   // corrugated depot wall
  g.fillStyle = '#2B3A33'; g.fillRect(-3200, GR, 9000, 30); g.fillStyle = '#122019'; g.fillRect(-3200, GR + 30, 9000, 1500);
}
function paper(g, x, y, s, date, col, a = 1, rot = 0) {   // a newspaper front page with its date line
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= clamp(a * 3);
  lift(g, 10, 0.4); g.fillStyle = NEWS; rr(g, -150, -200, 300, 400, 4); g.fill(); flat(g);
  txt(g, 'THE DAILY SALES', 0, -160, 30, { color: INK, align: 'center', wt: 900, fam: 'serif' }); g.fillStyle = INK; g.fillRect(-130, -136, 260, 3);
  txt(g, date, 0, -108, 26, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); g.fillRect(-130, -86, 260, 2);
  for (let i = 0; i < 9; i++) { g.fillStyle = 'rgba(25,26,28,0.25)'; g.fillRect(-130, -60 + i * 26, i % 3 === 2 ? 160 : 260, 8); }
  g.restore();
}
function press(g, x, t) {   // the morning job: a steel press with a turning cylinder and a conveyor
  g.save(); lift(g, 16, 0.5); g.fillStyle = STEEL; rr(g, x - 300, -330, 600, 420, 20); g.fill(); flat(g);
  g.fillStyle = STEEL2; rr(g, x - 260, -290, 520, 120, 12); g.fill(); txt(g, 'JOB  Z_DAILY_SALES  ·  06:00', x, -230, 26, { color: BLUE, align: 'center', wt: 900, fam: 'JBMono' });
  g.save(); g.translate(x, -60); g.rotate(t * 3); g.fillStyle = '#89969C'; g.beginPath(); g.arc(0, 0, 90, 0, TAU); g.fill(); g.strokeStyle = STEEL2; g.lineWidth = 8; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(k * TAU / 4) * 90, Math.sin(k * TAU / 4) * 90); g.stroke(); } g.restore();
  g.fillStyle = '#2A3237'; g.fillRect(x - 700, 90, 1400, 34); for (let i = 0; i < 14; i++) { g.fillStyle = '#4A565C'; g.beginPath(); g.arc(x - 680 + ((i * 100 + t * 160) % 1400), 107, 12, 0, TAU); g.fill(); }
  g.restore();
}
function calendar(g, x, y, t) {   // tear-off calendar: one page per morning, the top page tears and falls
  const n = Math.min(DAYS.length - 1, Math.floor(Math.max(0, t - (C.calW ?? 99)) / 0.45)), tear = ((Math.max(0, t - (C.calW ?? 99))) % 0.45) / 0.45;
  g.save(); lift(g, 10, 0.4); g.fillStyle = '#C23B2E'; rr(g, x - 130, y - 190, 260, 70, 10); g.fill(); flat(g); txt(g, 'DEC 2026', x, y - 155, 30, { color: NEWS, align: 'center', wt: 900 });
  g.fillStyle = NEWS; g.fillRect(x - 130, y - 120, 260, 230); txt(g, DAYS[n], x, y - 10, 140, { color: INK, align: 'center', wt: 900 });
  txt(g, 'TODAY', x, y + 82, 24, { color: '#C23B2E', align: 'center', wt: 900, ls: 4 });
  if (n < DAYS.length - 1 && t > (C.calW ?? 99)) { g.save(); g.translate(x + 130 * tear, y - 120 + tear * 420); g.rotate(tear * 1.2); g.globalAlpha = 1 - tear; g.fillStyle = NEWS2; g.fillRect(-130, 0, 260, 230); txt(g, DAYS[n], 0, 110, 140, { color: INK, align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}
function slip(g, x, y, t) {   // the variant = the order slip on a clipboard
  g.save(); lift(g, 14, 0.45); g.fillStyle = CORK; rr(g, x - 300, y - 360, 600, 720, 18); g.fill(); flat(g);
  g.fillStyle = '#B8BEC2'; rr(g, x - 110, y - 390, 220, 70, 14); g.fill(); g.fillStyle = NEWS; g.fillRect(x - 260, y - 310, 520, 640);
  txt(g, 'VARIANT  DAILY', x, y - 260, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'saved screen values', x, y - 214, 24, { color: '#5A5F63', align: 'center', wt: 800 });
  [['Sales org', '1000'], ['Plant', 'MU01'], ['Date', null]].forEach(([l, v], i) => { const yy = y - 130 + i * 110; g.fillStyle = 'rgba(25,26,28,0.08)'; g.fillRect(x - 230, yy - 40, 460, 80);
    txt(g, l, x - 210, yy, 30, { color: INK, wt: 800 });
    if (v) txt(g, v, x + 210, yy, 32, { color: INK, align: 'right', wt: 900, fam: 'JBMono' });
    else { const fx = at(C.dynW, 0.4)(t); txt(g, '01.12.2026', x + 210, yy, 32, { color: RED, align: 'right', wt: 900, fam: 'JBMono' });
      if (fx > 0) { g.save(); g.globalAlpha = fx; g.fillStyle = NEWS; g.fillRect(x - 20, yy - 34, 240, 68); txt(g, 'TODAY  (D)', x + 210, yy, 32, { color: '#167A47', align: 'right', wt: 900, fam: 'JBMono' }); g.restore(); } } });
  g.restore();
}
function stamp(g, x, y, s, k) {   // emphasis: a blue DATE stamp thumps down and leaves a mark
  if (k <= 0) return; const down = k < 0.35 ? 1 - k / 0.35 : 0, mark = seg(k, 0.3, 0.45); g.save();
  if (mark > 0) { g.globalAlpha = mark * 0.9; g.strokeStyle = BLUE; g.lineWidth = 6; g.save(); g.translate(x, y); g.rotate(-0.08); rr(g, -150, -46, 300, 92, 10); g.stroke(); txt(g, s, 0, 0, 40, { color: BLUE, align: 'center', wt: 900, ls: 3 }); g.restore(); }
  if (k < 0.6) { g.globalAlpha = 1 - seg(k, 0.4, 0.6); g.translate(x, y - down * 160 - 70); lift(g, 14 + down * 20, 0.5); g.fillStyle = '#6A4A2E'; rr(g, -40, -130, 80, 110, 20); g.fill(); g.fillStyle = '#2F3B44'; rr(g, -110, -26, 220, 56, 10); g.fill(); flat(g); }
  g.restore();
}
function bundleTag(g, x, y, plain, term, a) {   // twine-tied bundle tag
  if (a <= 0) return; g.save(); const k = eo(clamp(a * 1.5)); g.translate(x, y + (1 - k) * 60); g.globalAlpha = clamp(a * 3);
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 90;
  g.strokeStyle = TWINE; g.lineWidth = 5; g.beginPath(); g.moveTo(-w / 2 - 60, -70); g.lineTo(-w / 2 + 20, -30); g.moveTo(w / 2 + 60, -70); g.lineTo(w / 2 - 20, -30); g.stroke();
  lift(g, 8, 0.35); g.fillStyle = '#E9DFC8'; rr(g, -w / 2, -58, w, 116, 8); g.fill(); flat(g); g.strokeStyle = TWINE; g.lineWidth = 4; g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.globalAlpha *= 0.25; g.stroke(); g.globalAlpha = clamp(a * 3);
  txt(g, plain, 0, -16, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 30, 22, { color: '#1F5A9E', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function roller(g, lines, y0, size, t, t0, hot = []) {   // headline: a press roller rolls across and leaves the line printed
  g.save(); const lh = size * 1.22, bw = 1000, x0 = CX - bw / 2, bh = lines.length * lh + 40;
  lift(g, 10, 0.35); g.fillStyle = NEWS; rr(g, x0, y0, bw, bh, 6); g.fill(); flat(g);
  lines.forEach((l, i) => { const k = eio(seg(t, t0 + i * 0.4, t0 + i * 0.4 + 0.5)); if (k <= 0) return; const base = y0 + 20 + lh * (i + 0.5);
    g.save(); g.beginPath(); g.rect(x0, base - lh / 2, bw * k, lh); g.clip(); g.font = `900 ${size}px InterTight`; let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, base, size, { color: on ? '#C23B2E' : INK, wt: 900 }); x += g.measureText(wd + ' ').width; }); g.restore();
    if (k < 1) { const rx = x0 + bw * k; g.save(); lift(g, 8, 0.4); g.fillStyle = STEEL; rr(g, rx - 26, base - lh / 2 - 10, 52, lh + 20, 26); g.fill(); flat(g); g.fillStyle = '#89969C'; g.fillRect(rx - 6, base - lh / 2 - 10, 12, lh + 20); g.restore(); } });
  g.restore();
}
function bigLine(g, a, b, t) {   // FIRST SECOND: one big centred line on a front page, 0-2 s
  const k = 1 - seg(t, 1.85, 2.15); if (k <= 0) return; g.save(); g.globalAlpha = k; lift(g, 16, 0.5); g.fillStyle = NEWS; rr(g, 50, 790, 980, 300, 10); g.fill(); flat(g);
  txt(g, a, CX, 880, 84, { color: INK, align: 'center', wt: 900 }); txt(g, b, CX, 1000, 84, { color: '#C23B2E', align: 'center', wt: 900 }); g.restore();
}
function strip(g, s, a, toss) {   // the wrong answer on a newspaper strip: folds twice, then is tossed away
  if (a <= 0 || toss >= 1) return; g.save(); g.globalAlpha = clamp(a * 3) * (1 - seg(toss, 0.6, 1)); const f1 = seg(toss, 0, 0.25), f2 = seg(toss, 0.25, 0.45), fly = seg(toss, 0.45, 1);
  g.translate(CX + fly * 700, 1180 - fly * 260 + fly * fly * 700); g.rotate(fly * 2.4); g.scale(1 - f1 * 0.5, 1 - f2 * 0.5);
  lift(g, 10, 0.4); g.fillStyle = NEWS; rr(g, -440, -60, 880, 120, 6); g.fill(); flat(g); txt(g, s, 0, 0, 38, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function vs(g, y, a, L, R) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[L, RED, -1], [R, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(15,42,34,0.95)'; rr(g, x - 238, y - 80, 476, 160, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 30 + i * 52, i ? 28 : 34, { color: i ? NEWS : col, align: 'center', wt: 900 })); }); g.restore(); }
function attrs(g, a, t) {   // SE38 -> Variants -> Attributes: the selection variable column
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const y0 = 560; lift(g, 18, 0.5); g.fillStyle = '#E8ECEF'; rr(g, 50, y0, 980, 560, 12); g.fill(); flat(g);
  g.fillStyle = '#2F5E8E'; rr(g, 50, y0, 980, 70, 12); g.fill(); txt(g, 'Variant attributes  ·  DAILY', 80, y0 + 36, 30, { color: '#fff', wt: 900 });
  const cols = [['Field', 90], ['Selection variable', 380], ['Name of variable', 700]]; cols.forEach(([c, x]) => txt(g, c, x, y0 + 120, 26, { color: '#2F5E8E', wt: 900 }));
  g.fillStyle = '#C9D2D9'; g.fillRect(70, y0 + 150, 940, 3);
  [['Sales org', '', ''], ['Plant', '', ''], ['P_DATE', 'D', 'Current date']].forEach(([f, v, n], i) => { const yy = y0 + 210 + i * 90, hot = i === 2;
    if (hot) { g.fillStyle = 'rgba(124,184,255,0.22)'; g.fillRect(70, yy - 40, 940, 80); }
    txt(g, f, 90, yy, 30, { color: INK, wt: 800, fam: 'JBMono' });
    if (hot) { const k1 = at(C.dW, 0.3)(t), k2 = at(C.curW, 0.3)(t); g.save(); g.globalAlpha = k1; txt(g, 'D  dynamic date', 380, yy, 30, { color: INK, wt: 900, fam: 'JBMono' }); g.restore();
      g.save(); g.globalAlpha = k2; txt(g, n, 700, yy, 30, { color: INK, wt: 900, fam: 'JBMono' }); g.restore(); } });
  txt(g, 'SE38  ›  Variants  ›  Attributes', CX, y0 + 520, 26, { color: '#5A5F63', align: 'center', wt: 800 });
  g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 880); g.scale(s, s); g.translate(-CX, -880);
  lift(g, 20, 0.5); g.fillStyle = BLUE; rr(g, 50, 540, 980, 720, 20); g.fill(); flat(g); g.fillStyle = NEWS; rr(g, 64, 554, 952, 692, 14); g.fill();
  txt(g, 'INTERVIEW BONUS', CX, 610, 32, { color: '#1F5A9E', align: 'center', wt: 900, ls: 4 }); txt(g, 'One value, many jobs: type T', CX, 680, 46, { color: INK, align: 'center', wt: 900 });
  const a1 = at(C.tvW, 0.5)(t), a2 = at(C.stW, 0.6)(t);
  if (a1 > 0) { g.save(); g.globalAlpha = clamp(a1 * 2); g.fillStyle = INK; rr(g, 250, 740, 580, 120, 12); g.fill(); txt(g, 'TVARVC', CX, 778, 40, { color: BLUE, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'Z_SALES_PLANTS = MU01 ... DL02', CX, 828, 26, { color: NEWS, align: 'center', wt: 700, fam: 'JBMono' }); g.restore();
    g.strokeStyle = TWINE; g.lineWidth = 4; for (let i = 0; i < 7; i++) { const bx = 130 + i * 136; g.beginPath(); g.moveTo(CX, 860); g.lineTo(bx + 50, 960 + a2 * 0); g.stroke(); g.fillStyle = a2 > 0 ? '#D7EDD9' : NEWS2; rr(g, bx, 960, 100, 110, 8); g.fill(); txt(g, 'job ' + (i * 7 + 1), bx + 50, 1015, 22, { color: INK, align: 'center', wt: 800, fam: 'JBMono' }); } }
  if (a2 > 0) { g.save(); g.globalAlpha = clamp(a2 * 2); txt(g, 'change one row in STVARV  ›  every job follows', CX, 1130, 30, { color: '#167A47', align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: PRESS + 60, y: -200, dolly: 0.04, rot: -0.01 }], [C.s2, { x: PRESS + 20, y: -120, dolly: -0.12 }, 'o'], [C.s3 - 0.2, { x: PRESS, y: -110, dolly: -0.16 }, 'lin'],
    [C.s3 + 1.0, { x: DESK, y: -40, dolly: -0.22, rot: 0.01 }, 'io'], [C.s4 - 0.3, { x: DESK + 60, y: -40, dolly: -0.18 }, 'lin'],
    [C.s4 + 1.0, { x: PRESS, y: -160, dolly: -0.3, rot: -0.006 }, 'io'], [(C.calW ?? C.s4 + 2) + 2.4, { x: PRESS + 80, y: -160, dolly: -0.24 }, 'lin'],
    [(C.calW ?? C.s4 + 2) + 3.6, { x: SLIP, y: -80, dolly: -0.2, rot: 0.008 }, 'i'], [C.s5 - 0.2, { x: SLIP, y: -80, dolly: -0.14 }, 'lin'],
    [C.s5 + 0.8, { x: SLIP - 80, y: -60, dolly: -0.26 }, 'io'], [C.s6 - 0.2, { x: SLIP - 60, y: -60, dolly: -0.22 }, 'lin'],
    [C.s6 + 0.6, { x: SLIP, y: -60, dolly: -0.3 }, 'o'], [C.s7 - 0.2, { x: SLIP + 40, y: -80, dolly: -0.08 }, 'lin'],
    [C.s7 + 1.0, { x: RACK, y: -60, dolly: -0.3, rot: -0.008 }, 'io'], [C.s8, { x: RACK, y: -60, dolly: -0.26 }, 'lin'], [C.end, { x: 700, y: -120, dolly: -1.0, rot: 0 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = BG; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 200, r: 1500, warm: 'rgba(255,236,190,0.13)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#0B211A'; g2.fillRect(-5000, -3000, 13000, 4000); for (let x = -5000; x < 8000; x += 520) { g2.fillStyle = 'rgba(124,184,255,0.06)'; g2.fillRect(x, -1500, 300, 220); g2.fillStyle = 'rgba(255,236,190,0.05)'; g2.beginPath(); g2.moveTo(x + 150, -1700); g2.lineTo(x - 50, -900); g2.lineTo(x + 350, -900); g2.fill(); } }, { dof: 0.4 });   // high depot windows + hanging lamps
  layer(g, cam, 1, g2 => { floor(g2);
    press(g2, PRESS, t);
    const shown = Math.min(5, Math.floor(Math.max(0, t - 0.0) / 0.9) + 1);
    for (let i = 0; i < shown; i++) { const fall = seg(t, i * 0.9, i * 0.9 + 0.4); paper(g2, PRESS + 440, 60 - i * 14 - (1 - eo(fall)) * 180, 0.7, '01.12.2026', RED, fall, 0.03 * (i % 2 ? 1 : -1)); }   // papers drop and stack
    paper(g2, PRESS - 470, -60, 1.0, t > (C.okW ?? 99) ? '30.12.2026' : '01.12.2026', t > (C.okW ?? 99) ? '#167A47' : RED, 1, -0.04);
    calendar(g2, PRESS - 470, -470, t);
    // DESK: interviewer + fresher
    g2.fillStyle = '#5A3E2A'; rr(g2, DESK - 480, GR - 150, 960, 40, 8); g2.fill(); g2.fillStyle = '#3E2B1D'; g2.fillRect(DESK - 440, GR - 110, 30, 110); g2.fillRect(DESK + 410, GR - 110, 30, 110);
    if (t < C.s5) { actor(g2, DESK - 260, GR - 200, 1.2, t, 'boss', SEED() + 'iv', { pose: t > C.s3 + 0.2 && t < C.s3 + 2 ? 'point' : 'cross', mood: 'smug', look: 1, talk: t > C.s3 && t < C.s3 + 2.2 });
      actor(g2, DESK + 260, GR - 200, 1.2, t, 'intern', SEED(), { pose: t > C.wrongW ? 'shrug' : 'stand', mood: t > C.tossW ? 'sweat' : 'think', look: -1, talk: t > C.wrongW && t < C.wrongW + 1.5 }); }
    slip(g2, SLIP, -120, t);
    // RACK: one master slip, many bundles
    g2.fillStyle = '#2B3A33'; g2.fillRect(RACK - 600, -560, 1200, 24); for (let i = 0; i < 6; i++) { const bx = RACK - 500 + i * 200; g2.strokeStyle = TWINE; g2.lineWidth = 4; g2.beginPath(); g2.moveTo(RACK, -540); g2.lineTo(bx, -40); g2.stroke(); paper(g2, bx, 80, 0.5, i % 2 ? 'TODAY' : 'TODAY', '#167A47', 1, 0); }
  });
  layer(g, cam, 0.62, g2 => { g2.fillStyle = 'rgba(20,30,26,0.9)'; for (let x = -3200; x < 5800; x += 900) { rr(g2, x, 900, 260, 700, 20); g2.fill(); } }, { dof: 0.8 });   // paper stacks in the foreground, blurred
  // ───── screen layer ─────
  bigLine(g, 'Stuck on 1 December.', 'Every single day.', t);
  if (t < 2.0) {}
  else if (t < C.s3) roller(g, ['Your daily job shows', 'the same old date'], 330, 62, t, 2.0, ['same', 'old']);
  else if (t < C.s4) { roller(g, ['Code says: today.', 'Report says: 01.12.'], 330, 64, t, C.s3, ['today', '0112']);
    strip(g, '\u201CThe server clock is wrong.\u201D', at(C.wrongW, 0.4)(t), seg(t, C.tossW, C.tossW + 1.1)); }
  else if (t < C.s5) { roller(g, ['Run it by hand:', 'today. As a job: 1 Dec.'], 330, 60, t, C.s4, ['today', 'job']);
    bundleTag(g, CX, 1200, 'Saved screen values', 'variant  ·  the job\u2019s order slip', at(C.varW - 0.1)(t)); }
  else if (t < C.s6) { roller(g, ['A saved value', 'beats DEFAULT'], 330, 70, t, C.s5, ['beats']);
    vs(g, 1180, at(C.vsW, 0.6)(t), ['DEFAULT sy-datum', 'only fills an empty screen'], ['value in the variant', 'always wins']); }
  else if (t < C.s7) { attrs(g, at(C.s6 + 0.2)(t), t); stamp(g, CX, 1210, 'TODAY', seg(t, C.curW + 0.3, C.curW + 1.3)); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.65 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = BG; g.fillRect(0, 560, W, 760); g.restore(); roller(g, ['A variant saves', 'values, not today'], 330, 66, t, C.s8, ['values']);
    bundleTag(g, CX, 1000, 'Comment INTERVIEW', '25 free S/4HANA interview questions by DM', at(C.cmW - 0.1)(t));
    followChip(g, 1230, 'Question 31 of 100 · follow for #32', at(C.flW - 0.1)(t), { bg: NEWS, fg: INK, icon: '#1F5A9E', px: 28 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #31', { bg: 'rgba(15,42,34,0.88)', fg: NEWS, dot: BLUE, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'INTERVIEW BONUS', { bg: BLUE, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.wrongW = Math.max(s.t0 + 1.2, K(s, 'most', 0.5)); C.tossW = Math.max(C.wrongW + 1.4, Math.min(s.t1 - 1.0, C.wrongW + 2.0)); return [['pop', s.t0 + 0.2], ['pop', C.wrongW], ['snap', C.tossW]]; }),
  break: S(4, s => { C.varW = Math.max(s.t0 + 1.6, K(s, 'variant', 0.4)); C.calW = Math.max(C.varW + 1.0, K(s, 'every', 0.7, C.varW)); return [['tick', C.varW], ['tick', C.calW]]; }),
  term: S(5, s => { C.vsW = Math.max(s.t0 + 1.6, K(s, 'saved', 0.6, s.t0 + 1.0)); return [['snap', C.vsW]]; }),
  fix: S(6, s => { C.dW = Math.max(s.t0 + 1.2, K(s, 'dynamic', 0.4)); C.curW = Math.max(C.dW + 0.8, K(s, 'current', 0.55, C.dW)); C.dynW = C.curW + 0.4; C.okW = Math.max(C.curW + 0.8, K(s, 'today', 0.8, C.curW)); return [['tick', C.dW], ['tick', C.curW], ['land', C.curW + 0.55]]; }),
  bonus: S(7, s => { C.tvW = s.t0 + 1.0; C.stW = Math.max(C.tvW + 1.2, K(s, 'change', 0.75, C.tvW)); return [['land', s.t0 + 0.1], ['tick', C.tvW], ['snap', C.stW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.35); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
