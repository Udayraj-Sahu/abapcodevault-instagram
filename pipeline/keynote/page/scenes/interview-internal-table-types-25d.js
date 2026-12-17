// Interview: explain the internal table types (cinematic engine, 18 Dec 2026; follow-up 1 of the RFC types breakout)
// CREATIVE DIRECTION: "The library with three ways to find a book". One long library at night, the camera walks left to
// right: an interview table by the entrance, then a PILE of books (standard table: rows in arrival order, found one by
// one), then a SHELF in A-Z order (sorted table: SAP opens it in the middle and halves the search = binary search,
// automatically), then a wall of numbered LOCKERS (hashed table: full unique key -> straight to the box, no index).
// Asker: the interviewer ("explain the internal table types"); the fresher says "just standard". Break: a tally counter
// counts the search steps for 10,000 rows (up to 10,000 / about 14 / 1). Experienced layer (the hire line): READ TABLE
// WITH KEY on a STANDARD table inside a big LOOP searches row by row every time; make the lookup table SORTED or HASHED.
// Art: night library, walnut shelves, green banker's lamps, burgundy and ochre book spines, brass locker numbers, navy
// walls, coral-red accent.
// Motion: headline = an INDEX CARD rises out of a wooden CATALOGUE DRAWER; wrong = the fresher's answer card is sucked
// into a BOOK RETURN SLOT; entrance = books DROP onto the pile / SLIDE onto the shelf; emphasis = a READING-LAMP
// SPOTLIGHT cone hops onto the row being checked; labels = cloth SPINE LABELS with a bookmark ribbon tail; numbers = a
// hand TALLY CLICKER counting steps.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const NAVY = '#16203A', NAVY2 = '#1C2846', WAL = '#5B3A24', WAL2 = '#7A5032', CORAL = '#FF4D4D', OCHRE = '#E0A43A', CREAM = '#F5EEDC', INK = '#17181D', GRN = '#2F8F5B', BRASS = '#D4AE5A';
const C = {}, TAU = Math.PI * 2;
const FL = 520, TBL = -2050, STD = -1050, SRT = 100, HSH = 1250;
const SPINE = ['#8C2F39', '#E0A43A', '#2F5D8C', '#3E7D5A', '#B5562F', '#6A4C93', '#C9B27C', '#2D6E6E'];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'it7';

// ───────── world ─────────
function room(g) { g.fillStyle = NAVY; g.fillRect(-3500, -2000, 7000, FL + 2000); g.fillStyle = NAVY2; for (let x = -3500; x < 3500; x += 240) g.fillRect(x, -2000, 120, FL + 2000);
  g.fillStyle = WAL; g.fillRect(-3500, FL - 30, 7000, 30); }
function floor(g) { g.fillStyle = '#3A2618'; g.fillRect(-3500, FL, 7000, 1500); g.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = -3500; x < 3500; x += 180) g.fillRect(x, FL, 4, 1500); }
function lampGlow(g, x, y, on = 1) { g.fillStyle = GRN; g.beginPath(); g.ellipse(x, y, 70, 26, 0, Math.PI, 0); g.fill(); g.fillStyle = BRASS; g.fillRect(x - 6, y, 12, 60); g.fillRect(x - 40, y + 56, 80, 12);
  if (on > 0) { g.fillStyle = `rgba(255,236,170,${0.12 * on})`; g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x + 60, y); g.lineTo(x + 260, y + 600); g.lineTo(x - 260, y + 600); g.fill(); } }
function table(g, t) { const x = TBL; lift(g, 10, 0.35); g.fillStyle = WAL2; rr(g, x - 330, 300, 660, 34, 6); g.fill(); flat(g); g.fillStyle = WAL; g.fillRect(x - 300, 334, 26, FL - 334); g.fillRect(x + 274, 334, 26, FL - 334); lampGlow(g, x, 230); }
function pile(g, n, hot, t) {   // standard: books stacked in arrival order
  for (let i = 0; i < n; i++) { const y = FL - 40 - i * 42, x = STD + Math.sin(i * 2.3) * 26, w = 300 + (i * 37 % 60);
    const k = clamp(t * 4 - i * 0.25); if (k <= 0) continue; const dy = (1 - back(k, 1.6)) * -260;
    lift(g, 6, 0.3); g.fillStyle = SPINE[i % 8]; rr(g, x - w / 2, y + dy, w, 38, 5); g.fill(); flat(g); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x - w / 2 + 14, y + dy + 8, 8, 22);
    txt(g, ['K', 'B', 'X', 'D', 'R', 'A', 'M', 'T', 'E', 'P', 'C', 'H'][i % 12] + (1000 + i * 37), x, y + dy + 20, 22, { color: '#FFF4DA', align: 'center', wt: 800, fam: 'JBMono' });
    if (hot === i) { g.strokeStyle = '#FFE9A8'; g.lineWidth = 6; rr(g, x - w / 2 - 8, y + dy - 6, w + 16, 50, 8); g.stroke(); } } }
function shelf(g, hot, found, t) {   // sorted: A-Z on a shelf
  const n = 16, bw = 52, x0 = SRT - n * bw / 2; lift(g, 10, 0.35); g.fillStyle = WAL; rr(g, x0 - 50, -380, n * bw + 100, 700, 12); g.fill(); flat(g);
  for (let r = 0; r < 2; r++) { g.fillStyle = WAL2; g.fillRect(x0 - 40, -100 + r * 320, n * bw + 80, 22); }
  for (let i = 0; i < n; i++) { const x = x0 + i * bw, h = 220 + (i * 29 % 50), y = -100 - h; const k = clamp(t * 3 - i * 0.12); if (k <= 0) continue; const dx = (1 - eo(k)) * 500;
    g.fillStyle = i === found ? CORAL : SPINE[(i * 3) % 8]; g.fillRect(x + 4 + dx, y, bw - 8, h); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(x + 10 + dx, y + 14, bw - 20, 6);
    txt(g, String.fromCharCode(65 + i), x + bw / 2 + dx, y + h - 30, 28, { color: '#FFF4DA', align: 'center', wt: 900 }); }
  if (hot) { g.fillStyle = 'rgba(255,240,180,0.25)'; g.fillRect(x0 + hot[0] * bw, -420, (hot[1] - hot[0] + 1) * bw, 340); }
  g.fillStyle = WAL2; g.fillRect(x0 - 40, 230, n * bw + 80, 22); txt(g, 'A → Z, ALWAYS', SRT, 140, 34, { color: OCHRE, align: 'center', wt: 900, ls: 3 }); }
function lockers(g, open, t) {   // hashed: numbered lockers
  const cols = 4, rows = 4, lw = 150, lh = 170, x0 = HSH - cols * lw / 2, y0 = -560;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * lw, y = y0 + r * lh, id = 1001 + r * cols + c, me = id === 1010;
    lift(g, 6, 0.3); g.fillStyle = me && open > 0 ? '#2A3550' : '#4A5878'; rr(g, x + 6, y + 6, lw - 12, lh - 12, 8); g.fill(); flat(g);
    if (me && open > 0) { g.fillStyle = OCHRE; g.fillRect(x + 30, y + 60, lw - 60, 60); g.save(); g.translate(x + 6, y + 6); g.scale(1 - eo(open) * 0.85, 1); g.fillStyle = '#6B7CA0'; rr(g, 0, 0, lw - 12, lh - 12, 8); g.fill(); g.restore(); }
    else { g.fillStyle = 'rgba(0,0,0,0.25)'; for (let v = 0; v < 3; v++) g.fillRect(x + 30, y + 30 + v * 14, lw - 60, 6); }
    g.fillStyle = BRASS; rr(g, x + lw / 2 - 40, y + lh - 54, 80, 32, 6); g.fill(); txt(g, String(id), x + lw / 2, y + lh - 37, 22, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); } }
function keyTag(g, x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); g.fillStyle = BRASS; g.beginPath(); g.arc(0, 0, 30, 0, TAU); g.fill(); g.fillRect(24, -8, 90, 16); g.fillRect(90, 8, 12, 18); g.fillRect(70, 8, 12, 14);
  g.fillStyle = CREAM; rr(g, -150, -30, 110, 60, 8); g.fill(); txt(g, '1010', -95, 2, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function spot(g, x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; const gr = g.createRadialGradient(x, y, 10, x, y, r); gr.addColorStop(0, 'rgba(255,238,170,0.45)'); gr.addColorStop(1, 'rgba(255,238,170,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }

// ───────── screen kit ─────────
function drawerCard(g, lines, y0, px, k, hot = []) {   // index card rises out of a catalogue drawer
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), bw = Math.min(980, Math.max(...ws) + 100), lh = px * 1.25, ch = 50 + lines.length * lh;
  const dy = (1 - back(clamp(k * 1.4), 1.2)) * ch; const dTop = y0 + ch - 10;
  g.beginPath(); g.rect(0, 0, W, dTop + 4); g.clip(); lift(g, 10, 0.4); g.fillStyle = CREAM; rr(g, CX - bw / 2, y0 + dy, bw, ch + 20, 10); g.fill(); flat(g);
  g.strokeStyle = 'rgba(214,80,80,0.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(CX - bw / 2 + 20, y0 + dy + 22); g.lineTo(CX + bw / 2 - 20, y0 + dy + 22); g.stroke();
  g.strokeStyle = 'rgba(70,110,180,0.25)'; g.lineWidth = 2; for (let i = 1; i <= lines.length; i++) { g.beginPath(); g.moveTo(CX - bw / 2 + 20, y0 + dy + 22 + i * lh); g.lineTo(CX + bw / 2 - 20, y0 + dy + 22 + i * lh); g.stroke(); }
  lines.forEach((l, i) => { let xx = CX - ws[i] / 2; const y = y0 + dy + 30 + i * lh + lh / 2 - 6; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? '#C8263A' : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; }); });
  g.restore(); g.save(); lift(g, 12, 0.45); g.fillStyle = WAL2; rr(g, CX - bw / 2 - 30, dTop, bw + 60, 70, 8); g.fill(); flat(g); g.fillStyle = BRASS; rr(g, CX - 70, dTop + 20, 140, 30, 15); g.fill(); g.restore(); }
function spineLabel(g, x, y, plain, term, a, band = CORAL) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = eo(clamp(a * 1.5)); g.translate(x, y + (1 - k) * 50);
  g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 90; lift(g, 10, 0.4); g.fillStyle = '#F3E9D2'; rr(g, -w / 2, 0, w, 116, 6); g.fill(); flat(g);
  g.fillStyle = band; g.fillRect(-w / 2, 0, w, 12); g.fillRect(-w / 2, 104, w, 12); g.beginPath(); g.moveTo(w / 2 - 70, 116); g.lineTo(w / 2 - 70, 116 + 60 * k); g.lineTo(w / 2 - 55, 116 + 46 * k); g.lineTo(w / 2 - 40, 116 + 60 * k); g.lineTo(w / 2 - 40, 116); g.fill();
  txt(g, plain, -w / 2 + 36, 46, 38, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 36, 86, 26, { color: '#B0263A', wt: 800, fam: 'JBMono' }); g.restore(); }
function tally(g, x, y, label, n, a, color = CREAM) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 10, 0.4); g.fillStyle = '#B8BCC6'; g.beginPath(); g.arc(x, y + 70, 90, 0, TAU); g.fill(); flat(g);
  g.fillStyle = '#2A2E36'; rr(g, x - 70, y + 40, 140, 56, 8); g.fill(); txt(g, n.toLocaleString('en-US'), x, y + 70, 36, { color, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, label, x, y + 130, 22, { color: INK, align: 'center', wt: 900, ls: 2 });
  g.fillStyle = '#B8BCC6'; rr(g, x + 50, y - 30, 30, 50, 6); g.fill(); g.restore(); }
function answerCard(g, x, y, s, a, slot) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3);
  if (slot > 0) { g.fillStyle = '#3A2618'; rr(g, x - 260, y + 160, 520, 90, 10); g.fill(); g.fillStyle = '#0E0E12'; rr(g, x - 210, y + 190, 420, 26, 13); g.fill(); txt(g, 'BOOK RETURN', x, y + 236, 20, { color: BRASS, align: 'center', wt: 900, ls: 3 }); g.beginPath(); g.rect(0, 0, W, y + 203); g.clip(); }
  const k = eio(slot); g.translate(x, y + k * 260); g.scale(1 - k * 0.3, 1); lift(g, 10, 0.4); g.fillStyle = CREAM; rr(g, -240, -60, 480, 120, 10); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
const KW = /^(DATA|TYPE|STANDARD|SORTED|HASHED|TABLE|OF|WITH|EMPTY|UNIQUE|NON-UNIQUE|KEY|READ|LOOP|AT|INTO|ENDLOOP)$/;
function code(g, y, title, lines, a, band = CORAL) { if (a <= 0) return; const x = 70, w = 940, lh = 46, h = 76 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 16, 0.45); g.fillStyle = '#12151F'; rr(g, x, y, w, h, 14); g.fill(); flat(g);
  g.fillStyle = band; rr(g, x, y, w, 46, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, x + 26, y + 24, 24, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = y + 86 + i * lh; let xx = x + 26; g.font = '700 30px JBMono'; l.split(/(\s+)/).forEach(tk => { const k = KW.test(tk.replace(/[(),.]/g, '')); txt(g, tk, xx, yy, 30, { color: k ? '#FF9A8A' : '#ECEAF2', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: TBL + 150, y: 40, dolly: -0.25 }], [C.s2 - 0.2, { x: TBL + 190, y: 40, dolly: -0.2 }, 'lin'],
    [C.s2 + 0.8, { x: TBL + 260, y: 120, dolly: 0.1, rot: 0.012 }, 'o'], [C.s3 - 0.2, { x: TBL + 280, y: 120, dolly: 0.14, rot: 0.012 }, 'lin'],
    [C.s3 + 1.3, { x: -500, y: -150, dolly: -0.9 }, 'io'], [C.s4 - 0.2, { x: -420, y: -150, dolly: -0.92 }, 'lin'],
    [C.s4 + 1.0, { x: STD, y: 60, dolly: -0.2, rot: -0.01 }, 'io'], [C.s5 - 0.2, { x: STD, y: -40, dolly: -0.22, rot: -0.01 }, 'lin'],
    [C.s5 + 1.2, { x: SRT, y: -120, dolly: -0.3 }, 'io'], [C.s6 - 0.2, { x: SRT + 20, y: -140, dolly: -0.22 }, 'lin'],
    [C.s6 + 1.2, { x: HSH, y: -200, dolly: -0.3, rot: 0.01 }, 'i'], [C.s7 - 0.2, { x: HSH, y: -220, dolly: -0.16, rot: 0.004 }, 'lin'],
    [C.s7 + 1.0, { x: STD + 300, y: -100, dolly: -0.6 }, 'o'], [C.s8 - 0.2, { x: STD + 400, y: -100, dolly: -0.62 }, 'lin'],
    [C.s8 + 1.6, { x: 0, y: -150, dolly: -1.05 }, 'io'], [C.end, { x: 20, y: -150, dolly: -1.08 }]];
  const cam = camAt(keys, t);
  g.fillStyle = NAVY; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 220, r: 1500, warm: 'rgba(255,226,170,0.13)' });
  layer(g, cam, 1.8, g2 => room(g2), { dof: 0.4 });
  const stdHot = t > C.s4 && t < C.s5 ? 11 - Math.floor(seg(t, C.pileW, C.pileW + 3.0) * 12) : -1;
  const steps = [[0, 15], [8, 15], [8, 11], [10, 11], [10, 10]], sk = t > C.s5 && t < C.s6 ? Math.min(4, Math.floor(seg(t, C.halfW, C.halfW + 2.4) * 5)) : -1;
  layer(g, cam, 1, g2 => { floor(g2); table(g2, t);
    pile(g2, 12, stdHot >= 0 && stdHot <= 11 ? Math.max(0, stdHot) : -1, t > C.s3 - 0.5 ? (t - C.s3 + 0.5) : 0);
    shelf(g2, sk >= 0 ? steps[sk] : null, sk === 4 ? 10 : -1, t > C.s3 - 0.3 ? t - C.s3 + 0.3 : 0);
    lockers(g2, t > C.s6 ? seg(t, C.lockW + 0.8, C.lockW + 1.4) : 0, t);
    if (t > C.s6 && t < C.s7) { const k = eio(seg(t, C.lockW, C.lockW + 0.9)); keyTag(g2, lerp(HSH - 700, HSH - 75, k), lerp(200, -135, k), seg(t, C.lockW - 0.3, C.lockW)); }
    [STD, SRT, HSH].forEach(x => lampGlow(g2, x, -720, 1));
    actor(g2, TBL - 170, FL - 175, 1.2, t, 'boss', SEED() + 'i', { pose: t < C.s2 ? 'point' : t < C.s3 ? 'cross' : 'stand', mood: t < C.s3 ? 'think' : 'smug', look: 1 });
    actor(g2, TBL + 200, FL - 175, 1.15, t, 'intern', SEED(), { pose: t < C.s2 ? 'shrug' : t > C.s8 ? 'cheer' : 'stand', mood: t < C.s3 ? 'sweat' : 'happy', look: -1 });
  });
  layer(g, cam, 0.5, g2 => { g2.fillStyle = 'rgba(60,40,26,0.94)'; g2.fillRect(-2900, -1300, 170, 2800); g2.fillRect(2400, -1300, 170, 2800); }, { dof: 0.6 });
  if (t > C.s4 && t < C.s5) spot(g, CX, 980, 260, 0.6);
  // ───── screen layer ─────
  if (t < C.s2) { drawerCard(g, ['Interviewer: explain', 'the internal table types'], 330, 62, 1, ['types']); answerCard(g, 640, 1130, '"Just standard?"', seg(t, C.fresW - 0.2, C.fresW + 0.3), 0); }
  else if (t < C.s3) { drawerCard(g, ['There are three'], 330, 84, seg(t, C.s2, C.s2 + 0.6), ['three']); answerCard(g, 640, 1130, '"Just standard?"', 1, seg(t, C.s2 + 0.3, C.s2 + 1.4));
    spineLabel(g, CX, 640, 'The wrong one = a slow report', 'READ TABLE in a big LOOP', seg(t, C.slowW - 0.1, C.slowW + 0.5)); }
  else if (t < C.s4) { drawerCard(g, ['Rows in memory', 'while it runs'], 330, 78, seg(t, C.s3, C.s3 + 0.6), ['memory']);
    spineLabel(g, CX, 1150, 'A list your program holds in memory', 'internal table', seg(t, C.itW - 0.1, C.itW + 0.5));
    spineLabel(g, CX, 1310, 'The type decides how you find a row', 'STANDARD · SORTED · HASHED', seg(t, C.libW - 0.1, C.libW + 0.5), OCHRE); }
  else if (t < C.s5) { drawerCard(g, ['1. Standard', '= a pile'], 330, 80, seg(t, C.s4, C.s4 + 0.6), ['standard']);
    tally(g, 880, 1040, 'STEPS', Math.max(1, Math.floor(seg(t, C.pileW, C.pileW + 3.0) * 10000)), seg(t, C.pileW - 0.2, C.pileW + 0.2));
    code(g, 1180, 'STANDARD TABLE', ['DATA lt_std TYPE STANDARD TABLE OF vbak', '            WITH EMPTY KEY.'], seg(t, C.okW - 0.2, C.okW + 0.2)); }
  else if (t < C.s6) { drawerCard(g, ['2. Sorted', '= a shelf, A to Z'], 330, 78, seg(t, C.s5, C.s5 + 0.6), ['sorted']);
    tally(g, 880, 1040, 'STEPS', sk < 0 ? 0 : [1, 4, 8, 11, 14][sk], seg(t, C.halfW - 0.2, C.halfW + 0.2));
    spineLabel(g, 420, 1050, 'Halve it, again and again', 'binary search, automatic', seg(t, C.binW - 0.1, C.binW + 0.5), OCHRE);
    code(g, 1240, 'SORTED TABLE', ['DATA lt_srt TYPE SORTED TABLE OF vbak', '            WITH UNIQUE KEY vbeln.'], seg(t, C.dupW - 0.2, C.dupW + 0.2), OCHRE); }
  else if (t < C.s7) { drawerCard(g, ['3. Hashed', '= a locker number'], 330, 78, seg(t, C.s6, C.s6 + 0.6), ['hashed']);
    tally(g, 880, 1040, 'STEPS', 1, seg(t, C.lockW + 0.8, C.lockW + 1.0));
    spineLabel(g, 420, 1050, 'Full key, straight to the box', 'unique key · no index', seg(t, C.uniqW - 0.1, C.uniqW + 0.5), '#6B7CA0');
    code(g, 1240, 'HASHED TABLE', ['DATA lt_hsh TYPE HASHED TABLE OF kna1', '            WITH UNIQUE KEY kunnr.'], seg(t, C.uniqW - 0.2, C.uniqW + 0.2), '#8FA3CC'); }
  else if (t < C.s8) { drawerCard(g, ['The line that', 'gets you hired'], 330, 78, seg(t, C.s7, C.s7 + 0.6), ['hired']);
    code(g, 660, 'SLOW: STANDARD LOOKUP IN A LOOP', ['LOOP AT lt_items INTO DATA(ls_item).', '  READ TABLE lt_std WITH KEY', '    kunnr = ls_item-kunnr ...'], seg(t, C.loopW - 0.2, C.loopW + 0.2));
    spineLabel(g, CX, 1000, 'Row by row, every single pass', '50,000 passes x 10,000 rows', seg(t, C.rowW - 0.1, C.rowW + 0.5));
    spineLabel(g, CX, 1160, 'Lookup table SORTED or HASHED', 'same LOOP, fast', seg(t, C.fastW - 0.1, C.fastW + 0.5), GRN); }
  else { drawerCard(g, ['Pile, shelf,', 'locker'], 330, 84, seg(t, C.s8, C.s8 + 0.6), ['locker']);
    [['Standard: a pile, check one by one', 'STANDARD TABLE'], ['Sorted: a shelf, halve the search', 'SORTED TABLE'], ['Hashed: a locker, full key only', 'HASHED TABLE']].forEach(([a, b], i) => spineLabel(g, CX, 600 + i * 160, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [CORAL, OCHRE, '#6B7CA0'][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = CORAL; g.font = '800 34px InterTight'; const s = 'Which type has no index access? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1110, w, 74, 37); g.fill(); txt(g, s, CX, 1148, 34, { color: '#fff', align: 'center', wt: 800 }); g.restore(); }
    const sd = seg(t, C.sendW - 0.1, C.sendW + 0.5); if (sd > 0) { g.save(); g.globalAlpha = sd; g.fillStyle = CREAM; rr(g, 100, 1220, 880, 64, 32); g.fill(); txt(g, 'SEND THIS TO A FRIEND WITH AN INTERVIEW', CX, 1253, 27, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.fresW = K(s, 'standard', 0.7); return [['land', s.t0 + 0.05], ['pop', C.fresW]]; }),
  ask: S(2, s => { C.slowW = K(s, 'slow', 0.6); return [['error', s.t0 + 0.8], ['pop', C.slowW]]; }),
  name: S(3, s => { C.itW = K(s, 'list', 0.25); C.libW = Math.max(C.itW + 1.2, K(s, 'three', 0.6, C.itW)); return [['land', C.itW], ['snap', C.libW]]; }),
  std: S(4, s => { C.pileW = K(s, 'pile', 0.2); C.okW = Math.max(C.pileW + 1.5, K(s, 'small', 0.75, C.pileW)); return [['tick', C.pileW + 0.5], ['tick', C.pileW + 1.5], ['tick', C.pileW + 2.5], ['land', C.okW]]; }),
  srt: S(5, s => { C.halfW = K(s, 'middle', 0.3); C.binW = Math.max(C.halfW + 1.0, K(s, 'binary', 0.55, C.halfW)); C.dupW = Math.max(C.binW + 0.8, K(s, 'duplicates', 0.8, C.binW)); return [['tick', C.halfW], ['tick', C.halfW + 0.5], ['tick', C.halfW + 1.0], ['snap', C.binW], ['land', C.dupW]]; }),
  hsh: S(6, s => { C.lockW = K(s, 'key', 0.3); C.uniqW = Math.max(C.lockW + 1.4, K(s, 'unique', 0.65, C.lockW)); return [['snap', C.lockW + 0.9], ['land', C.uniqW]]; }),
  hire: S(7, s => { C.loopW = K(s, 'read', 0.2); C.rowW = Math.max(C.loopW + 1.0, K(s, 'row', 0.5, C.loopW)); C.fastW = Math.max(C.rowW + 1.0, K(s, 'sorted', 0.8, C.rowW)); return [['land', C.loopW], ['error', C.rowW], ['snap', C.fastW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['pile', 'shelf', 'locker'], 0.05, 0.35); C.ask = K(s, 'which', 0.55, C.rc[2]); C.sendW = K(s, 'send', 0.85, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.sendW]]; }),
};
