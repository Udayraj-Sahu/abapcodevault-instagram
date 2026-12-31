// SAP Name Decoder EP 7: FI tables BKPF, BSEG, BSID / BSAD / BSIK / BSAK (cinematic engine, 1 Jan 2027)
// CREATIVE DIRECTION: "The kirana shop's khata". The shopkeeper's red cloth-bound ledger (khata) at night: every entry has
// a head (date, who: BKPF) and lines under it (how much, where: BSEG); a wooden cabinet with four drawers keeps the
// dues: customers still owing / settled, suppliers still owed / settled (BSID / BSAD / BSIK / BSAK). In S/4HANA the
// drawers are only windows onto one big journal (compatibility views, ACDOCA).
// One counter at night, the camera slides sideways: KHATA (open book) -> LETTER TILES (decode) -> CABINET (4 drawers)
// -> JOURNAL (S/4 scroll) -> pull back.
// Motion: headline = INK PEN writes each line left to right (a nib leads, ink fills behind); wrong = the 'memorise the
// list' flash card is SCRIBBLED over with ink hatching and fades; entrance = DRAWERS slide out of the cabinet; emphasis
// = a mint INK UNDERLINE swipe; labels = BRASS LABEL-HOLDERS with a card sliding in; numbers = ABACUS beads slide
// across for 'decoded n/6'.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const MID = '#0B0F1E', MID2 = '#141A30', MINT = '#2EE6A6', CREAM = '#F3E9D2', INK = '#1A1730', KHATA = '#A3242C', BRASS = '#C9A253', WOODC = '#5A3B24';
const C = {}, TAU = Math.PI * 2;
const CNT = 400, BOOK = 0, TILES = 1500, CAB = 3000, JRNL = 4500;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'khata';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function counter(g) {
  g.fillStyle = WOODC; g.fillRect(-3000, CNT, 9600, 60); g.fillStyle = '#3A2616'; g.fillRect(-3000, CNT + 60, 9600, 1500);
  for (let x = -3000; x < 6600; x += 330) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x, CNT + 60, 8, 1500); }
}
function khata(g, x, t, hi) {   // open red ledger: header line + item lines
  g.save(); lift(g, 18, 0.5); g.fillStyle = KHATA; rr(g, x - 470, -560, 940, 920, 16); g.fill(); flat(g);
  g.fillStyle = CREAM; rr(g, x - 440, -530, 430, 860, 6); g.fill(); rr(g, x + 10, -530, 430, 860, 6); g.fill(); g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(x - 6, -530, 12, 860);
  g.strokeStyle = 'rgba(163,36,44,0.35)'; g.lineWidth = 2; for (let y = -420; y < 320; y += 56) { g.beginPath(); g.moveTo(x - 430, y); g.lineTo(x + 430, y); g.stroke(); }
  const hk = hi === 1 ? 1 : 0, lk = hi === 2 ? 1 : 0;
  g.fillStyle = hk ? 'rgba(46,230,166,0.35)' : 'rgba(0,0,0,0)'; g.fillRect(x - 430, -500, 860, 110);
  txt(g, '01.01.2027 · Sharma ji · doc 1800000042', x - 410, -445, 30, { color: INK, wt: 800, fam: 'JBMono' });
  g.fillStyle = lk ? 'rgba(46,230,166,0.3)' : 'rgba(0,0,0,0)'; g.fillRect(x - 430, -370, 860, 240);
  [['debit  customer Sharma', '1,180'], ['credit sales revenue', '1,000'], ['credit output tax', '180']].forEach(([a, b], i) => { txt(g, a, x - 410, -320 + i * 76, 30, { color: INK, wt: 700, fam: 'JBMono' }); txt(g, b, x + 410, -320 + i * 76, 30, { color: INK, wt: 800, fam: 'JBMono', align: 'right' }); });
  g.restore();
}
function tileWall(g, x, t, word, lit) {   // big letter tiles of the name being decoded
  const n = word.length, w = 170; g.save();
  [...word].forEach((ch, i) => { const k = lit[i] || 0, X = x - (n * w) / 2 + i * w + w / 2; lift(g, 12, 0.45); g.fillStyle = k > 0 ? MINT : '#232A44'; rr(g, X - 75, -700, 150, 190, 14); g.fill(); flat(g);
    txt(g, ch, X, -605, 120, { color: k > 0 ? INK : 'rgba(243,233,210,0.45)', align: 'center', wt: 900 }); });
  g.restore();
}
const DRAWERS = [['BSID', 'customers · open', 0], ['BSAD', 'customers · cleared', 1], ['BSIK', 'vendors · open', 2], ['BSAK', 'vendors · cleared', 3]];
function cabinet(g, x, t, out, ghost) {
  g.save(); lift(g, 18, 0.5); g.fillStyle = '#4A301C'; rr(g, x - 420, -1060, 840, CNT + 1060, 12); g.fill(); flat(g);
  DRAWERS.forEach(([n, s], i) => { const k = eo(clamp(out[i] || 0)), y = -1010 + i * 340; g.save(); g.globalAlpha = ghost ? 1 - ghost * 0.6 : 1;
    g.translate(0, 0); lift(g, 6 + k * 18, 0.45); g.fillStyle = '#6B4529'; rr(g, x - 380 - k * 30, y + k * 20, 760 + k * 60, 300, 10); g.fill(); flat(g);
    g.fillStyle = BRASS; rr(g, x - 150 - k * 15, y + 40 + k * 20, 300 + k * 30, 110, 8); g.fill(); g.fillStyle = CREAM; rr(g, x - 136 - k * 15, y + 52 + k * 20, 272 + k * 30, 86, 4); g.fill();
    txt(g, n, x, y + 96 + k * 20, 56, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, s, x, y + 215 + k * 20, 34, { color: CREAM, align: 'center', wt: 800 });
    g.fillStyle = BRASS; rr(g, x - 60, y + 250 + k * 20, 120, 22, 10); g.fill(); g.restore(); });
  g.restore();
}
function journal(g, x, t, k) {   // S/4: one long scroll = the universal journal
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const len = eo(clamp(k)) * 1300; lift(g, 16, 0.45); g.fillStyle = CREAM; g.fillRect(x - 320, -1000, 640, len); flat(g);
  g.fillStyle = '#D9CBAA'; rr(g, x - 360, -1040, 720, 70, 30); g.fill(); txt(g, 'ACDOCA', x, -880, 70, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'universal journal', x, -810, 32, { color: '#6B5A3A', align: 'center', wt: 800 });
  for (let i = 0; i < 9; i++) { const y = -740 + i * 70; if (y > -1000 + len) break; g.fillStyle = 'rgba(26,23,48,0.6)'; g.fillRect(x - 280, y, 200 + ((i * 131) % 300), 14); }
  g.restore();
}
// ───── screen-space pieces ─────
function pen(g, lines, y0, size, t, t0, hot = []) {   // headline: an ink nib writes each line left to right
  const lh = size * 1.3;
  lines.forEach((l, i) => { const s = t - (t0 + i * 0.45); if (s < 0) return; const k = eo(clamp(s / 0.55)), y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`;
    const tw = g.measureText(l).width, x0 = CX - tw / 2; g.beginPath(); g.rect(x0 - 10, y - lh / 2, (tw + 20) * k, lh); g.clip();
    let x = x0; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y, size, { color: on ? MINT : CREAM, wt: 900 }); x += g.measureText(wd + ' ').width; });
    g.restore(); if (k < 1) { const nx = x0 + tw * k; g.save(); g.translate(nx, y + size * 0.3); g.rotate(-0.7); g.fillStyle = BRASS; g.beginPath(); g.moveTo(0, 0); g.lineTo(14, -60); g.lineTo(-14, -60); g.fill(); g.fillStyle = INK; g.fillRect(-14, -150, 28, 90); g.restore(); } });
}
function underline(g, x, y, w, k) { if (k <= 0) return; g.save(); g.strokeStyle = MINT; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w / 2, y + 12, x + w * eo(k), y - 4); g.stroke(); g.restore(); }
function bigLine(g, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(11,15,30,0.93)'; rr(g, 60, 780, 960, 330, 22); g.fill(); g.strokeStyle = MINT; g.lineWidth = 5; g.stroke();
  txt(g, 'Stop memorising', CX, 880, 96, { color: CREAM, align: 'center', wt: 900 }); txt(g, 'BSEG.', CX, 1010, 120, { color: MINT, align: 'center', wt: 900, fam: 'JBMono' });
  underline(g, 380, 1075, 320, seg(t, 0.5, 1.1)); g.restore();
}
function holder(g, x, y, plain, term, a) {   // brass label holder, a card slides in from the side
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 90;
  lift(g, 10, 0.45); g.fillStyle = BRASS; rr(g, x - w / 2 - 14, y - 74, w + 28, 148, 10); g.fill(); flat(g);
  g.save(); g.beginPath(); g.rect(x - w / 2, y - 62, w, 124); g.clip(); g.translate((1 - eo(clamp(a * 1.4))) * -w, 0);
  g.fillStyle = CREAM; g.fillRect(x - w / 2, y - 62, w, 124); txt(g, plain, x, y - 12, 38, { color: INK, align: 'center', wt: 900 }); txt(g, term, x, y + 34, 23, { color: '#0B7A57', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); g.restore();
}
function abacus(g, n, a) {   // decoded n / 6
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.fillStyle = 'rgba(11,15,30,0.85)'; rr(g, 44, 290, 520, 72, 36); g.fill();
  g.strokeStyle = BRASS; g.lineWidth = 4; g.beginPath(); g.moveTo(80, 326); g.lineTo(380, 326); g.stroke();
  for (let i = 0; i < 6; i++) { const on = i < n, bx = on ? 90 + i * 34 : 230 + i * 26; g.fillStyle = on ? MINT : '#3A4466'; g.beginPath(); g.ellipse(bx, 326, 15, 20, 0, 0, TAU); g.fill(); }
  txt(g, `decoded ${n}/6`, 400, 327, 28, { color: CREAM, wt: 800 }); g.restore();
}
function scribble(g, t) {   // wrong: 'memorise the list' flash card scribbled out
  const a = at(C.s4 + 0.1, 0.4)(t); if (a <= 0) return; const k = seg(t, C.mixW, C.mixW + 1.0);
  g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(t, C.mixW + 1.2, C.mixW + 1.7)); g.translate(CX, 1080);
  lift(g, 10, 0.4); g.fillStyle = CREAM; rr(g, -400, -150, 800, 300, 10); g.fill(); flat(g);
  txt(g, 'MEMORISE:', -360, -100, 26, { color: '#7A6A4A', wt: 900, ls: 3 }); ['BKPF  BSEG  BSID', 'BSAD  BSIK  BSAK'].forEach((l, i) => txt(g, l, 0, -30 + i * 76, 56, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }));
  if (k > 0) { g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); const n = Math.floor(k * 22); for (let i = 0; i < n; i++) { const xx = -380 + i * 36; g.moveTo(xx, -120 + (i % 2) * 10); g.lineTo(xx + 60, 130 - (i % 3) * 8); } g.stroke(); }
  g.restore();
}
function meaning(g, y, rows, t) {   // decoded letters: [letters, German, English, wake time]
  rows.forEach(([l, de, en, w], i) => { const k = at(w, 0.45)(t); if (k <= 0) return; const yy = y + i * (rows.length > 3 ? 140 : 150); g.save(); g.globalAlpha = clamp(k * 2); g.translate((1 - eo(k)) * 120, 0);
    g.fillStyle = 'rgba(11,15,30,0.93)'; rr(g, 60, yy, 960, 130, 14); g.fill(); g.strokeStyle = 'rgba(46,230,166,0.5)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = MINT; rr(g, 80, yy + 18, 190, 94, 10); g.fill(); txt(g, l, 175, yy + 66, 54, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    txt(g, de, 300, yy + 44, 40, { color: CREAM, wt: 900 }); txt(g, en, 300, yy + 96, 31, { color: MINT, wt: 800 }); g.restore(); });
}
function bonusCard(g, t) {
  const k = at(C.s8, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = MINT; rr(g, 50, 540, 980, 740, 20); g.fill(); flat(g); g.fillStyle = MID; rr(g, 64, 554, 952, 712, 14); g.fill();
  txt(g, 'S/4HANA BONUS', CX, 605, 30, { color: MINT, align: 'center', wt: 900, ls: 4 }); txt(g, 'The 4 drawers are windows now', CX, 670, 46, { color: CREAM, align: 'center', wt: 900 });
  ['BSID', 'BSAD', 'BSIK', 'BSAK'].forEach((n, i) => { const kk = at(C.cvW + i * 0.2, 0.4)(t); if (kk <= 0) return; g.save(); g.globalAlpha = clamp(kk * 2); const x = 150 + i * 200;
    g.strokeStyle = CREAM; g.lineWidth = 4; g.setLineDash([10, 8]); rr(g, x - 80, 740, 160, 110, 10); g.stroke(); g.setLineDash([]); txt(g, n, x, 795, 36, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' });
    g.strokeStyle = MINT; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 850); g.lineTo(lerp(x, CX, 0.6), 960); g.stroke(); g.restore(); });
  const k2 = at(C.cvW + 0.6, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); txt(g, 'compatibility views · old code still reads them', CX, 905, 30, { color: MINT, align: 'center', wt: 800 }); g.restore(); }
  const k3 = at(C.acdW, 0.5)(t); if (k3 > 0) { g.save(); g.globalAlpha = clamp(k3 * 2); g.fillStyle = CREAM; rr(g, 200, 990, 680, 120, 12); g.fill(); txt(g, 'ACDOCA', CX, 1035, 50, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'universal journal · new code reads this', CX, 1082, 26, { color: '#6B5A3A', align: 'center', wt: 800 }); g.restore(); }
  const k4 = at(C.neverW, 0.5)(t); if (k4 > 0) { g.save(); g.globalAlpha = clamp(k4 * 2); txt(g, 'read them, never write to them', CX, 1180, 36, { color: '#FF7A7A', align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: TILES - 220, y: -560, dolly: -0.3, rot: 0.01 }], [C.s2, { x: TILES, y: -560, dolly: -0.36 }, 'o'], [C.s3 - 0.1, { x: TILES + 30, y: -560, dolly: -0.34 }, 'lin'],
    [C.s3 + 1.3, { x: BOOK, y: -150, dolly: -0.2, rot: -0.007 }, 'io'], [C.s4 - 0.1, { x: BOOK - 30, y: -170, dolly: -0.24 }, 'lin'],
    [C.s5 + 0.9, { x: BOOK, y: -230, dolly: -0.35, rot: 0 }, 'io'], [C.s6 - 0.1, { x: BOOK + 20, y: -230, dolly: -0.38 }, 'lin'],
    [C.s6 + 1.3, { x: CAB, y: -470, dolly: -0.2, rot: 0.006 }, 'io'], [C.s7 - 0.1, { x: CAB - 30, y: -470, dolly: -0.22 }, 'lin'],
    [C.s8 - 0.1, { x: CAB - 40, y: -470, dolly: -0.24 }, 'lin'], [C.s8 + 1.3, { x: JRNL, y: -500, dolly: -0.3 }, 'io'], [C.s9 - 0.1, { x: JRNL, y: -500, dolly: -0.32 }, 'lin'], [C.end, { x: 2200, y: -300, dolly: -1.3 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#060812'); bg.addColorStop(1, MID2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,214,150,0.13)' });
  layer(g, cam, 2.3, g2 => { for (let x = -5000; x < 9000; x += 360) { g2.fillStyle = '#121833'; g2.fillRect(x, -1600, 300, 2000); g2.fillStyle = 'rgba(201,162,83,0.12)';   // shelves of jars
      for (let y = -1450; y < 300; y += 260) { g2.fillRect(x, y + 130, 300, 14); g2.beginPath(); g2.arc(x + 80, y + 80, 40, 0, TAU); g2.arc(x + 220, y + 80, 40, 0, TAU); g2.fill(); } } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { counter(g2);
    khata(g2, BOOK, t, t > C.s5 && t < (C.bsegW ?? 99) ? 1 : t > (C.bsegW ?? 99) && t < C.s6 ? 2 : 0);
    actor(g2, BOOK - 640, CNT - 160, 1.25, t, 'intern', SEED() + 'fr', { pose: t > C.s3 && t < C.s3 + 2.6 ? 'shrug' : 'cross', mood: t > C.s4 && t < C.s5 ? 'sweat' : 'think', look: 1, talk: t > C.s3 && t < C.s3 + 2.6 });
    actor(g2, BOOK + 640, CNT - 160, 1.3, t, 'sales', SEED() + 'sk', { pose: t > C.s3 + 2.6 && t < C.s4 ? 'point' : 'wave', mood: 'happy', look: -1, talk: t > C.s3 + 2.6 && t < C.s4 });
    const word = t < C.s5 + 0.5 ? 'BSEG' : t < C.s6 ? 'BKPF' : 'BSID';
    tileWall(g2, TILES, t, word, word === 'BSEG' ? [0, 0, 0, 0] : word === 'BKPF' ? [1, at(C.bkW)(t), at(C.bkW)(t), at(C.bkW)(t)] : [1, 1, 1, 1]);
    cabinet(g2, CAB, t, [at(C.dW, 0.5)(t), at(C.dW + 0.9, 0.5)(t), at(C.kW, 0.5)(t), at(C.kW + 0.9, 0.5)(t)], at(C.s8 + 0.4, 0.8)(t));
    journal(g2, JRNL, t, at(C.s8 + 0.8, 1.0)(t));
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(201,162,83,0.08)'; for (let x = -3000; x < 8000; x += 1300) { g2.beginPath(); g2.arc(x, -1100, 200, 0, TAU); g2.fill(); } }, { dof: 1 });
  // ───── screen layer ─────
  bigLine(g, t);
  const dec = (t > (C.bkW ?? 99)) + (t > (C.bsegW ?? 99)) + (t > (C.dW ?? 99)) + (t > (C.dW ?? 99) + 0.9) + (t > (C.kW ?? 99)) + (t > (C.kW ?? 99) + 0.9);
  if (t < 2.0) {}
  else if (t < C.s3) pen(g, ['The end has the S/4HANA', 'detail freshers miss'], 420, 60, t, Math.max(2.0, C.s2), ['s4hana']);
  else if (t < C.s4) { pen(g, ['Why BKPF for an', 'accounting document?'], 420, 64, t, C.s3, ['bkpf']);
    holder(g, CX, 1230, 'Head of the entry + lines under it', 'the shop\'s khata', at(C.khW)(t)); }
  else if (t < C.s5) { pen(g, ['Learn it by heart,', 'forget it by Monday'], 420, 64, t, C.s4, ['forget']); scribble(g, t); }
  else if (t < C.s6) { pen(g, ['Head and lines'], 430, 80, t, C.s5, ['lines']);
    meaning(g, 840, [['B', 'Buchhaltungsbeleg', 'the accounting document', C.s5 + 0.6], ['KPF', 'Kopf (head)', 'BKPF = document header', C.bkW], ['SEG', 'Segment', 'BSEG = the line items', C.bsegW]], t); }
  else if (t < C.s8) { pen(g, ['Four drawers', 'of dues'], 420, 72, t, C.s6, ['four']);
    meaning(g, 720, [['I', 'open items', 'SAP never spelt this one out', C.iW], ['A', 'ausgeglichen', 'cleared, settled', C.aW], ['D', 'Debitor', 'customer', C.dW], ['K', 'Kreditor', 'vendor', C.kW]], t); }
  else if (t < C.s9) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.75 * seg(t, C.s9, C.s9 + 0.6); g.fillStyle = MID; g.fillRect(0, 560, W, 760); g.restore(); pen(g, ['One more: BSIS'], 420, 76, t, C.s9, ['bsis']);
    holder(g, CX, 760, 'S = Sachkonto: G/L open items', 'BSIS · BSAS = G/L cleared', at(C.s9 + 0.8)(t));
    holder(g, CX, 1000, 'Comment DECODE', 'free T-code decoder in your DMs', at(C.cmW - 0.1)(t));
    followChip(g, 1225, 'Episode 7 · follow for episode 8', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: MINT, px: 32 }); }
  if (t > C.s5 && t < C.s8) abacus(g, dec, seg(t, C.s5, C.s5 + 0.4));
  seriesTag(g, 'SAP NAME DECODER · EP 7', { bg: 'rgba(11,15,30,0.88)', fg: CREAM, dot: MINT, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s8, 'S/4HANA BONUS', { bg: MINT, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.khW = Math.max(s.t0 + 2.4, K(s, 'khata', 0.5)); return [['pop', s.t0 + 0.1], ['tick', C.khW]]; }),
  break: S(4, s => { C.mixW = Math.max(s.t0 + 1.2, K(s, 'mix', 0.45)); return [['tick', s.t0 + 0.4], ['error', C.mixW]]; }),
  bkpf: S(5, s => { C.bkW = Math.max(s.t0 + 2.2, K(s, 'kopf', 0.35)); C.bsegW = Math.max(C.bkW + 2.0, K(s, 'segment', 0.7, C.bkW)); return [['tick', s.t0 + 0.6], ['tick', C.bkW], ['land', C.bsegW]]; }),
  list: S(6, s => { C.iW = Math.max(s.t0 + 1.4, K(s, 'open', 0.15)); C.aW = Math.max(C.iW + 1.2, K(s, 'ausgeglichen', 0.3, C.iW)); C.dW = Math.max(C.aW + 1.2, K(s, 'debitor', 0.45, C.aW)); return [['tick', C.iW], ['tick', C.aW], ['tick', C.dW]]; }),
  vendors: S(7, s => { C.kW = Math.max(s.t0 + 0.2, K(s, 'kreditor', 0.2)); return [['tick', C.kW], ['land', C.kW + 0.9]]; }),
  bonus: S(8, s => { C.cvW = Math.max(s.t0 + 1.2, K(s, 'compatibility', 0.3)); C.acdW = Math.max(C.cvW + 1.6, K(s, 'universal', 0.7, C.cvW)); C.neverW = Math.max(C.cvW + 1.0, K(s, 'never', 0.5, C.cvW)); return [['land', s.t0 + 0.1], ['tick', C.cvW], ['tick', C.neverW], ['tick', C.acdW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.flW = Math.max(C.cmW + 1.0, K(s, 'episode', 0.75, C.cmW)); return [['pop', s.t0 + 0.6], ['pop', C.cmW], ['pop', C.flW]]; }),
};
