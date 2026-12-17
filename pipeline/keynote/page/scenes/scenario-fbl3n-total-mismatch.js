// Real project scenario: "Your report total doesn't match FBL3N" (cinematic engine, 18 Dec 2026)
// CREATIVE DIRECTION: "Zip the two lists shut". Two long paper rolls hang from a brass rod in an audit room at night:
// left = FBL3N (the standard G/L line item list), right = the Z report. Asker: the finance controller (client) with a
// calculator: "Your report says 12,40,000, FBL3N says 11,90,000". The junior rechecks dates and account (both fine, his
// guess card gets an ink blot and drops). The senior lines both lists up by document number and runs a ZIPPER down the
// middle: every row must find its partner, and the tooth that doesn't close is the difference = line-by-line
// reconciliation. Cause 1: the reversal 100000162 (-50,000) is only in FBL3N, because the report filters document type
// SA and the reversal was posted with another type (reverse document type, set per type in OBA7). Cause 2 (experienced
// layer): in S/4, ACDOCA has one line per ledger; without rldnr = '0L' a parallel ledger counts everything twice.
// Art: dark green felt audit desk, brass rod and lamp, cream ledger paper with blue rules, red ink, pink highlighter accent.
// Motion: headline = a PINK HIGHLIGHTER SWEEP reveals the words under the ink; wrong = a RED INK BLOT spreads over the
// junior's guess card and it drops below the desk edge; entrance = paper ROLLS UNROLL downward from the rod; emphasis =
// ZIPPER TEETH close with a glint, the unmatched tooth pulses pink; labels = brass-edged INDEX TABS slide out from the roll
// edge; numbers = ADDING-MACHINE odometer digits roll to the totals.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const FELT = '#163226', FELT2 = '#1D3F30', BRASS = '#C9A24A', PAPER = '#F6F0E0', RULE = '#B9CBE4', INK = '#1B1E22', RED = '#D63A3A', PINK = '#FF5FA2', BLUE = '#2F6FD6', GRN = '#2FA36B';
const C = {}, TAU = Math.PI * 2;
const ROD = -1320, LX = -270, RX = 270, RW = 440, R0 = -1130, RH = 132, FL = 470;
const ROWS = [['100000141', '1,20,000'], ['100000143', '2,40,000'], ['100000145', '50,000'], ['100000150', '3,10,000'], ['100000158', '5,20,000'], ['100000162', '-50,000']];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 's5';
const ry = i => R0 + i * RH;

// ───────── world ─────────
function room(g) { g.fillStyle = '#0F1A16'; g.fillRect(-3000, -2400, 6000, 4000); g.fillStyle = 'rgba(255,255,255,0.025)'; for (let x = -3000; x < 3000; x += 160) g.fillRect(x, -2400, 70, FL + 2400); }
function lamp(g) { g.fillStyle = 'rgba(255,226,160,0.07)'; g.beginPath(); g.moveTo(-160, -1560); g.lineTo(160, -1560); g.lineTo(900, FL); g.lineTo(-900, FL); g.fill(); g.fillStyle = BRASS; g.beginPath(); g.moveTo(-150, -1560); g.lineTo(150, -1560); g.lineTo(90, -1650); g.lineTo(-90, -1650); g.fill(); }
function desk(g) { g.fillStyle = FELT; g.fillRect(-3000, FL - 40, 6000, 1400); g.fillStyle = FELT2; g.fillRect(-3000, FL - 40, 6000, 24); g.fillStyle = '#5A3A22'; g.fillRect(-3000, FL - 16, 6000, 30); }
function rod(g) { lift(g, 10, 0.35); g.fillStyle = BRASS; rr(g, -720, ROD - 18, 1440, 36, 18); g.fill(); flat(g); [-720, 720].forEach(x => { g.beginPath(); g.arc(x, ROD, 30, 0, TAU); g.fill(); }); }
function roll(g, x, title, band, n, k, missing, t) {   // a paper roll unrolled to length k (0..1), n = rows shown
  const full = (ROWS.length + 1) * RH + 120, h = 90 + full * eo(k); lift(g, 14, 0.38); g.fillStyle = PAPER; g.beginPath(); g.moveTo(x - RW / 2, ROD + 20); g.lineTo(x + RW / 2, ROD + 20); g.lineTo(x + RW / 2, ROD + 20 + h);
  for (let i = 0; i <= 14; i++) g.lineTo(x + RW / 2 - i * RW / 14, ROD + 20 + h + (i % 2 ? 10 : 0)); g.closePath(); g.fill(); flat(g);
  g.fillStyle = '#E6DCC4'; rr(g, x - RW / 2 - 14, ROD + 4, RW + 28, 46, 22); g.fill(); g.fillStyle = band; g.fillRect(x - RW / 2, ROD + 50, RW, 70); txt(g, title, x, ROD + 86, 38, { color: '#fff', align: 'center', wt: 900, ls: 2 });
  g.save(); g.beginPath(); g.rect(x - RW / 2, ROD + 120, RW, h - 100); g.clip();
  ROWS.forEach(([d, a], i) => { if (i >= n) return; const y = ry(i); const gone = missing && i === 5; g.strokeStyle = RULE; g.lineWidth = 3; g.beginPath(); g.moveTo(x - RW / 2 + 16, y + 60); g.lineTo(x + RW / 2 - 16, y + 60); g.stroke();
    if (gone) { g.strokeStyle = 'rgba(214,58,58,0.6)'; g.setLineDash([12, 10]); rr(g, x - RW / 2 + 18, y - 40, RW - 36, 84, 10); g.stroke(); g.setLineDash([]); txt(g, '— missing —', x, y + 2, 30, { color: RED, align: 'center', wt: 800, fam: 'JBMono' }); return; }
    txt(g, d, x - RW / 2 + 26, y, 30, { color: INK, wt: 700, fam: 'JBMono' }); txt(g, a, x + RW / 2 - 26, y, 32, { color: a.startsWith('-') ? RED : INK, align: 'right', wt: 800, fam: 'JBMono' }); });
  g.restore(); }
function zipper(g, upto, t, hit) {   // teeth between the rolls; rows < upto are closed; row 5 has only a left tooth
  for (let i = 0; i < ROWS.length; i++) { const y = ry(i), closed = upto > i + 0.5; const lonely = i === 5;
    g.fillStyle = BRASS; lift(g, 4, 0.3); rr(g, -58 + (closed ? 14 : 0), y - 16, 46, 32, 6); g.fill(); if (!lonely) { rr(g, 12 - (closed ? 14 : 0), y - 16, 46, 32, 6); g.fill(); } flat(g);
    if (closed && upto < i + 1.2) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.arc(0, y, 26 * (1 - (upto - i - 0.5) / 0.7), 0, TAU); g.fill(); }
    if (lonely && hit > 0) { const p = 0.5 + 0.5 * Math.sin(t * 8); g.strokeStyle = PINK; g.lineWidth = 8; g.globalAlpha = hit; g.beginPath(); g.arc(-36, y, 46 + p * 10, 0, TAU); g.stroke(); g.globalAlpha = 1; } }
  const y = R0 - 120 + clamp(upto / ROWS.length) * (ROWS.length * RH); lift(g, 10, 0.4); g.fillStyle = '#E7C76A'; rr(g, -44, y - 50, 88, 100, 16); g.fill(); g.fillStyle = BRASS; rr(g, -18, y + 40, 36, 90, 10); g.fill(); flat(g); }
function ghost(g, k) { if (k <= 0) return; g.save(); g.globalAlpha = 0.55 * k; g.translate(70 * k, -50 * k); g.fillStyle = '#E9E2CF'; rr(g, RX - RW / 2, ROD + 20, RW, (ROWS.length + 1) * RH + 200, 6); g.fill();
  g.fillStyle = '#7A5BB5'; g.fillRect(RX - RW / 2, ROD + 50, RW, 70); txt(g, 'LEDGER 2L', RX, ROD + 86, 34, { color: '#fff', align: 'center', wt: 900 }); g.restore(); }

// ───────── screen kit ─────────
function marker(g, lines, y0, px, k, hot = []) {   // pink highlighter sweeps across each line and the words show under the ink
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const lh = px * 1.3;
  lines.forEach((l, i) => { const w = g.measureText(l).width, x0 = CX - w / 2, y = y0 + i * lh, kk = clamp(k * 1.5 - i * 0.35), sw = eio(kk);
    if (kk <= 0) return; g.fillStyle = 'rgba(10,16,14,0.72)'; rr(g, x0 - 30, y - lh / 2 - 6, w + 60, lh + 6, 10); g.fill();
    g.fillStyle = 'rgba(255,95,162,0.92)'; g.save(); g.transform(1, 0, -0.18, 1, 0, 0); g.fillRect(x0 - 20 + (y) * 0.18, y - lh / 2 + 6, (w + 40) * sw, lh - 12); g.restore();
    g.save(); g.beginPath(); g.rect(x0 - 30, y - lh, (w + 60) * sw, lh * 2); g.clip(); let xx = x0; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, y, px, { color: on ? '#fff' : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; }); g.restore(); });
  g.restore(); }
function tab(g, x, y, plain, term, a, side = 1, band = BRASS) { if (a <= 0) return; g.save(); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 80; const k = eo(clamp(a * 1.4));
  g.globalAlpha = clamp(a * 3); g.translate(x + side * (1 - k) * 300, y); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, 0, w, 116, 14); g.fill(); flat(g); g.fillStyle = band; g.fillRect(side > 0 ? -w / 2 : w / 2 - 14, 0, 14, 116);
  txt(g, plain, -w / 2 + 36, 42, 38, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 36, 86, 26, { color: '#B0306E', wt: 800, fam: 'JBMono' }); g.restore(); }
function odo(g, x, y, label, value, k, color) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.font = '800 46px JBMono'; const w = 380;
  lift(g, 10, 0.4); g.fillStyle = '#1A2420'; rr(g, x - w / 2, y, w, 118, 14); g.fill(); flat(g); txt(g, label, x, y + 26, 22, { color: '#9FB3AA', align: 'center', wt: 900, ls: 3 });
  const s = value, n = s.length; g.beginPath(); g.rect(x - w / 2 + 10, y + 46, w - 20, 62); g.clip();
  for (let i = 0; i < n; i++) { const ch = s[i], d = /\d/.test(ch) ? +ch : -1, roll = d < 0 ? 0 : (1 - eo(clamp(k * 1.6 - i * 0.05))) * (6 + i); const cx = x - (n - 1) * 14 + i * 28;
    if (d < 0) { txt(g, ch, cx, y + 78, 46, { color, align: 'center', wt: 800, fam: 'JBMono' }); continue; } for (let j = -1; j <= 1; j++) { const v = ((Math.floor(d + roll) + j) % 10 + 10) % 10, off = (roll % 1); txt(g, String(v), cx, y + 78 + (j - off) * 56 * -1, 46, { color, align: 'center', wt: 800, fam: 'JBMono' }); } }
  g.restore(); }
function guess(g, x, y, lines, a, blot) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y + blot * blot * 700); g.rotate(blot * 0.3); lift(g, 10, 0.35); g.fillStyle = '#FFF6C9'; rr(g, -220, 0, 440, 70 + lines.length * 52, 10); g.fill(); flat(g);
  txt(g, 'JUNIOR CHECKS', -190, 32, 22, { color: '#8A7A3A', wt: 900, ls: 3 }); lines.forEach((l, i) => txt(g, l, -190, 82 + i * 52, 36, { color: INK, wt: 800 }));
  if (blot > 0) { g.fillStyle = 'rgba(190,30,40,0.88)'; g.beginPath(); for (let i = 0; i < 20; i++) { const q = i / 20 * TAU, r = (40 + 120 * eo(clamp(blot * 3))) * (0.75 + 0.25 * Math.sin(i * 2.7)); g.lineTo(40 + Math.cos(q) * r, 70 + Math.sin(q) * r * 0.8); } g.fill(); }
  g.restore(); }
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -64, w, 128, 26); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 70, 56); g.lineTo(-w / 2 + 20, 116); g.lineTo(-w / 2 + 140, 60); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
const KW = /^(SELECT|FROM|FIELDS|WHERE|AND|INTO|TABLE|DATA)$/;
function code(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 48, h = 80 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.45); g.fillStyle = '#111A16'; rr(g, x, y, w, h, 16); g.fill(); flat(g);
  g.fillStyle = o.band || PINK; rr(g, x, y, w, 50, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, title, x + 26, y + 26, 25, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = y + 94 + i * lh, st = o.state ? o.state(i) : null; if (st === 'hide') return; g.save(); if (st === 'new') { g.globalAlpha *= o.newA || 1; g.fillStyle = 'rgba(47,163,107,0.28)'; g.fillRect(x + 10, yy - 23, w - 20, 46); }
    if (st === 'bad') { g.fillStyle = 'rgba(214,58,58,0.25)'; g.fillRect(x + 10, yy - 23, w - 20, 46); }
    let xx = x + 26; g.font = '700 30px JBMono'; l.split(/(\s+)/).forEach(tk => { const k = KW.test(tk.replace(/[(),.@]/g, '')); txt(g, tk, xx, yy, 30, { color: tk.startsWith("'") ? '#FFB3D1' : k ? '#7FE0B0' : '#EAF0EC', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; });
    if (st === 'bad' && o.cut > 0) { g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 22, yy); g.lineTo(x + 22 + (xx - x - 10) * eo(o.cut), yy); g.stroke(); } g.restore(); });
  g.restore(); }
function finish(g, t, n) { if (t < C.s4 - 0.2) return; g.save(); g.globalAlpha = seg(t, C.s4 - 0.2, C.s4 + 0.3); [['1', 'REVERSAL'], ['2', 'LEDGER']].forEach(([a, b], i) => { const x = 330 + i * 420, on = i < n;
  g.fillStyle = on ? GRN : 'rgba(255,255,255,0.12)'; rr(g, x - 190, 1400, 380, 64, 32); g.fill(); txt(g, a + '  ' + b, x, 1433, 28, { color: on ? '#fff' : '#C9D3CE', align: 'center', wt: 900, ls: 2 }); }); g.restore(); }

const BAD = ['SELECT FROM acdoca', '  FIELDS belnr, hsl', '  WHERE racct = @lv_account', "    AND blart = 'SA'", "    AND rldnr = '0L'", '  INTO TABLE @DATA(lt_items).'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -620, dolly: -0.95 }], [C.s2 - 0.2, { x: 0, y: -640, dolly: -0.9 }, 'lin'],
    [C.s2 + 1.0, { x: -380, y: 120, dolly: -0.2, rot: -0.012 }, 'io'], [C.s3 - 0.2, { x: -340, y: 120, dolly: -0.16, rot: -0.008 }, 'lin'],
    [C.s3 + 1.2, { x: 0, y: -1000, dolly: -0.35 }, 'o'], [C.zipE, { x: 0, y: -520, dolly: -0.38 }, 'lin'], [C.s4 - 0.2, { x: 0, y: -500, dolly: -0.36 }, 'lin'],
    [C.s4 + 0.9, { x: -140, y: -420, dolly: 0.05, rot: 0.01 }, 'i'], [C.s5 - 0.2, { x: -120, y: -430, dolly: 0.08, rot: 0.01 }, 'lin'],
    [C.s5 + 1.0, { x: 420, y: -200, dolly: -0.55 }, 'io'], [C.s6 - 0.2, { x: 440, y: -220, dolly: -0.55 }, 'lin'],
    [C.s6 + 1.1, { x: 260, y: -700, dolly: -0.85, rot: -0.014 }, 'o'], [C.s7 - 0.2, { x: 220, y: -700, dolly: -0.88, rot: -0.01 }, 'lin'],
    [C.s7 + 1.4, { x: 0, y: -560, dolly: -1.0 }, 'io'], [C.end, { x: 0, y: -560, dolly: -1.02 }]];
  const cam = camAt(keys, t);
  g.fillStyle = '#0F1A16'; g.fillRect(0, 0, W, H); keyLight(g, { x: 540, y: 160, r: 1400, warm: 'rgba(255,220,150,0.13)' });
  layer(g, cam, 1.7, g2 => { room(g2); lamp(g2); }, { dof: 0.4 });
  const unroll = seg(t, 0, 0.9), up = t < C.s3 ? 0 : t < C.zipE ? seg(t, C.zipW, C.zipE) * 5.5 : 5.5;
  layer(g, cam, 1, g2 => { ghost(g2, t > C.s6 && t < C.s7 ? seg(t, C.ledW - 0.2, C.ledW + 0.6) : 0); rod(g2);
    roll(g2, LX, 'FBL3N', BLUE, 6, unroll, false, t); roll(g2, RX, 'Z REPORT', PINK, 6, unroll, true, t);
    zipper(g2, up, t, t > C.s3 && t < C.s6 ? seg(t, C.revW - 0.4, C.revW) : 0);
    desk(g2);
    actor(g2, -820, FL, 1.2, t, 'accountant', SEED(), { pose: t < C.s3 ? 'point' : t > C.s7 ? 'cheer' : 'cross', mood: t < C.s4 ? 'angry' : t > C.s6 ? 'happy' : 'think', look: 1 });
    actor(g2, 820, FL, 1.1, t, 'dev', SEED() + 'j', { pose: t < C.s3 ? (t > C.chkW ? 'shrug' : 'type') : 'stand', mood: t < C.s3 ? 'sweat' : t > C.revW ? 'shock' : 'think', look: -1 });
    actor(g2, 0, FL + 60, 1.25, t, 'boss', SEED() + 's', { pose: t > C.s3 && t < C.s4 ? 'point' : t > C.s7 ? 'cheer' : 'stand', mood: 'smug', alpha: seg(t, C.s3 - 0.2, C.s3 + 0.4) });
  });
  layer(g, cam, 0.5, g2 => { g2.fillStyle = 'rgba(40,30,20,0.92)'; g2.fillRect(-2200, -1500, 160, 2600); g2.fillRect(2000, -1500, 160, 2600); }, { dof: 0.6 });
  // ───── screen layer ─────
  if (t < C.s2) { marker(g, ["Client: your total", "doesn't match FBL3N"], 360, 70, seg(t, 0, 0.5), ['fbl3n']);
    odo(g, 290, 1060, 'FBL3N', '11,90,000', seg(t, 0.1, 0.7), '#9CC3FF'); odo(g, 790, 1060, 'Z REPORT', '12,40,000', seg(t, 0.25, 0.85), '#FFB3D1'); }
  else if (t < C.s3) { marker(g, ['50,000 gone.', 'Where?'], 360, 80, seg(t, C.s2, C.s2 + 0.6), ['50000']);
    bubble(g, 560, 1000, '12,40,000 vs 11,90,000?', seg(t, C.s2 + 0.2, C.s2 + 0.7));
    tab(g, CX, 640, 'All G/L line items of an account', 'FBL3N', seg(t, C.fblW - 0.1, C.fblW + 0.5), -1, BLUE);
    guess(g, CX, 1130, ['Dates? fine', 'Account? fine'], seg(t, C.chkW - 0.2, C.chkW + 0.3), seg(t, C.chkW + 1.6, C.s3)); }
  else if (t < C.s4) { marker(g, ['Line them up.', 'Zip them shut.'], 360, 80, seg(t, C.s3, C.s3 + 0.6), ['zip']);
    tab(g, CX, 1100, 'Every line must find its partner', 'sort both by document number', seg(t, C.zipW - 0.1, C.zipW + 0.5), 1);
    tab(g, CX, 1250, "The tooth that won't close = the difference", 'line-by-line reconciliation', seg(t, C.recW - 0.1, C.recW + 0.5), -1, PINK); }
  else if (t < C.s5) { marker(g, ['The reversal is', 'missing'], 360, 80, seg(t, C.s4, C.s4 + 0.6), ['reversal']); finish(g, t, 0);
    tab(g, CX, 1000, 'Document cancelled by a minus copy', 'reversal: FB08 · 100000162', seg(t, C.revW2 - 0.1, C.revW2 + 0.5), 1, RED);
    tab(g, CX, 1150, 'Reversals get their own type', 'reverse doc type: OBA7', seg(t, C.typeW - 0.1, C.typeW + 0.5), -1); }
  else if (t < C.s6) { marker(g, ["Don't filter", 'by document type'], 360, 76, seg(t, C.s5, C.s5 + 0.6), ['type']); finish(g, t, 1);
    code(g, 640, 'Z REPORT · THE FIX', BAD, seg(t, C.s5 + 0.1, C.s5 + 0.5), { state: i => i === 3 ? 'bad' : i === 4 ? (t > C.ledW0 ? 'new' : 'hide') : null, cut: seg(t, C.everyW, C.everyW + 0.7) });
    tab(g, CX, 1180, 'Original and reversal stay together', 'net = 0', seg(t, C.togW - 0.1, C.togW + 0.5), 1, GRN); }
  else if (t < C.s7) { marker(g, ['S/4 trap:', 'one line per ledger'], 360, 76, seg(t, C.s6, C.s6 + 0.6), ['ledger']); finish(g, t, 1);
    code(g, 640, 'Z REPORT · THE FIX', BAD, 1, { state: i => i === 3 ? 'bad' : i === 4 ? 'new' : null, cut: 1, newA: 0.6 + 0.4 * Math.sin(t * 6) });
    odo(g, CX, 1050, 'WITHOUT LEDGER 0L', '23,80,000', seg(t, C.ledW, C.ledW + 0.8), '#FF8C8C');
    tab(g, CX, 1200, 'Parallel ledger = every line twice', "ACDOCA: WHERE rldnr = '0L'", seg(t, C.twiceW - 0.1, C.twiceW + 0.5), -1, '#7A5BB5'); }
  else { marker(g, ['Find the line', 'with no partner'], 360, 78, seg(t, C.s7, C.s7 + 0.6), ['partner']); finish(g, t, 2);
    [['Line up both lists by document', 'sort · compare · find the gap'], ['Reversals: no doc-type filter', 'reverse doc type in OBA7'], ['S/4: read only the leading ledger', "rldnr = '0L'"]].forEach(([a, b], i) => tab(g, CX, 600 + i * 150, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), i % 2 ? -1 : 1, [BLUE, RED, '#7A5BB5'][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = PINK; g.font = '800 34px InterTight'; const s = 'Which T-code reverses a document? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1090, w, 74, 37); g.fill(); txt(g, s, CX, 1128, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); }
    const sd = seg(t, C.sendW - 0.1, C.sendW + 0.5); if (sd > 0) { g.save(); g.globalAlpha = sd; g.fillStyle = PAPER; rr(g, 120, 1200, 840, 64, 32); g.fill(); txt(g, 'SEND THIS TO THE DEV WHOSE TOTAL IS OFF', CX, 1233, 27, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  vignette(g, 0.45); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['digit', s.t0 + 0.4], ['digit', s.t0 + 0.6]]),
  ask: S(2, s => { C.fblW = K(s, 'line', 0.35); C.chkW = Math.max(C.fblW + 1.0, K(s, 'junior', 0.65, C.fblW)); return [['pop', C.fblW], ['tick', C.chkW + 0.8], ['error', C.chkW + 1.6]]; }),
  zip: S(3, s => { C.zipW = Math.max(s.t0 + 0.8, K(s, 'zipper', 0.3)); C.zipE = Math.max(C.zipW + 2.6, K(s, 'tooth', 0.7, C.zipW)); C.recW = Math.max(C.zipW + 1.2, K(s, 'reconciliation', 0.85, C.zipW)); return [['snap', C.zipW + 0.5], ['snap', C.zipW + 1.0], ['snap', C.zipW + 1.5], ['snap', C.zipW + 2.0], ['error', C.zipE], ['land', C.recW]]; }),
  cause: S(4, s => { C.revW = s.t0 + 0.1; C.revW2 = K(s, 'reversal', 0.3); C.typeW = Math.max(C.revW2 + 1.2, K(s, 'different', 0.7, C.revW2)); return [['pop', C.revW2], ['tick', C.typeW]]; }),
  fix: S(5, s => { C.everyW = K(s, 'never', 0.25); C.togW = Math.max(C.everyW + 1.2, K(s, 'together', 0.8, C.everyW)); C.ledW0 = 1e9; return [['error', C.everyW + 0.3], ['land', C.togW]]; }),
  ledger: S(6, s => { C.ledW0 = s.t0; C.ledW = K(s, 'every', 0.3); C.twiceW = Math.max(C.ledW + 1.0, K(s, 'twice', 0.8, C.ledW)); return [['digit', C.ledW + 0.3], ['error', C.twiceW]]; }),
  recap: S(7, s => { C.rc = seqCues(s, ['line', 'reversals', 'ledger'], 0.05, 0.4); C.ask = K(s, 'which', 0.6, C.rc[2]); C.sendW = K(s, 'send', 0.85, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.sendW]]; }),
};
