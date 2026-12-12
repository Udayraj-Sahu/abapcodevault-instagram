// CDS & RAP Mastery Day 4: stop LOOP + COLLECT, use GROUP BY / SUM / COUNT / HAVING (cinematic engine, 13 Dec 2026)
// CREATIVE DIRECTION: "The bank counting room". Every order row is a banknote. Old way: the whole sack of notes is
// carried to YOUR DESK and you count them by hand per customer (LOOP + COLLECT). New way: the bank's counting table does
// it where the money is: notes drop into one tray per customer (GROUP BY), each tray is totalled on a brass LED counter
// (SUM) with a slip count (COUNT), and a brass bar at 5 lakh lets only the tall stacks through (HAVING).
// Trap (experienced layer): NETWR is in the order currency, so a tray mixing INR and USD notes is nonsense: group by WAERK.
// Art: teal-black counting room, cream notes, brass fittings, pink accent for what the database now does.
// Motion: headlines MASK-SLIDE up from behind a brass rule; the old LOOP card ROLLS UP like a window blind;
// notes FLUTTER DOWN into trays; emphasis = a brass MAGNIFYING LENS glides over the key value; labels = perforated
// DEPOSIT SLIPS; numbers = red LED counters.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BG = '#0B1A1C', BG2 = '#123033', CREAM = '#F1EAD8', BRASS = '#C9A227', RED = '#E5484D', PINK = '#FF5FA2', INK = '#0E1416', MUTE = '#8FA6A3', NOTE = '#E9DFC4', USD = '#7FBF8A';
const C = {}, TAU = Math.PI * 2;
const FL = 300, DESK = -1200, TR = [0, 400, 800, 1200], PX = 50;   // floor, desk x, tray x, px per lakh
const CUST = [['SHARMA', 7.2, 12], ['RAO', 3.1, 7], ['GUPTA', 9.4, 15], ['IYER', 1.8, 4]];

// ───────── world ─────────
function room(g, cam) { g.fillStyle = BG; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.4, g2 => { g2.fillStyle = BG2; for (let i = -9; i < 10; i++) { g2.fillRect(i * 300 - 10, -1600, 20, 2000); }
    for (let i = -9; i < 10; i++) { g2.fillStyle = 'rgba(201,162,39,0.10)'; rr(g2, i * 300 + 40, -1100, 220, 520, 110); g2.fill(); }   // arched vault windows
    g2.fillStyle = 'rgba(241,234,216,0.05)'; g2.fillRect(-3000, -300, 6000, 18); }, { dof: 0.5 });
  layer(g, cam, 1.6, g2 => { for (let i = -4; i < 6; i++) { const x = i * 520; g2.strokeStyle = 'rgba(201,162,39,0.35)'; g2.lineWidth = 3; g2.beginPath(); g2.moveTo(x, -1400); g2.lineTo(x, -760); g2.stroke();
      g2.fillStyle = 'rgba(201,162,39,0.6)'; g2.beginPath(); g2.moveTo(x - 70, -700); g2.lineTo(x + 70, -700); g2.lineTo(x + 34, -760); g2.lineTo(x - 34, -760); g2.closePath(); g2.fill();
      const gr = g2.createRadialGradient(x, -690, 0, x, -690, 420); gr.addColorStop(0, 'rgba(255,220,140,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gr; g2.fillRect(x - 420, -690, 840, 840); } }, { dof: 0.6 }); }
function floor(g) { g.fillStyle = '#081214'; g.fillRect(-3200, FL + 40, 6800, 1800); g.fillStyle = 'rgba(201,162,39,0.07)'; for (let x = -3200; x < 3600; x += 220) g.fillRect(x, FL + 40, 3, 1800); }
function note(g, x, y, r, col = NOTE, s = 1) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.fillStyle = col; g.fillRect(-46, -14, 92, 28); g.strokeStyle = 'rgba(14,20,22,0.35)'; g.lineWidth = 2; g.strokeRect(-40, -9, 80, 18); g.fillStyle = 'rgba(14,20,22,0.25)'; g.beginPath(); g.arc(0, 0, 6, 0, TAU); g.fill(); g.restore(); }
function desk(g, t, pile) { const x = DESK; lift(g, 18); g.fillStyle = '#5A3B28'; rr(g, x - 300, FL - 10, 600, 34, 8); g.fill(); g.fillStyle = '#3F2919'; g.fillRect(x - 270, FL + 24, 26, 220); g.fillRect(x + 244, FL + 24, 26, 220); flat(g);
  lift(g, 10); g.fillStyle = '#1B2A2C'; rr(g, x - 280, FL - 190, 240, 170, 10); g.fill(); flat(g); g.fillStyle = '#2A3C3E'; g.fillRect(x - 300, FL - 22, 280, 14);
  g.fillStyle = 'rgba(241,234,216,0.6)'; for (let i = 0; i < 5; i++) g.fillRect(x - 258, FL - 168 + i * 28, 50 + (i * 47 % 140), 9);
  txt(g, 'YOUR PROGRAM', x - 160, FL - 214, 26, { color: MUTE, align: 'center', wt: 800, ls: 2 });
  const n = Math.floor(pile * 60); for (let i = 0; i < n; i++) { const c = i % 5, r = Math.floor(i / 5); note(g, x + 10 + c * 52 + (r % 2) * 22 - r * 3, FL - 26 - r * 22, ((i * 37) % 11 - 5) * 0.06); } }
function hopper(g, t) { lift(g, 20); g.fillStyle = '#1D3A3D'; g.beginPath(); g.moveTo(300, -980); g.lineTo(900, -980); g.lineTo(700, -760); g.lineTo(500, -760); g.closePath(); g.fill(); flat(g);
  g.fillStyle = BRASS; rr(g, 380, -1060, 440, 74, 14); g.fill(); txt(g, 'DATABASE', 600, -1022, 40, { color: INK, align: 'center', wt: 900, ls: 4 }); }
function tray(g, i, t) { const x = TR[i], [name, tot, cnt] = CUST[i];
  const fill = clamp(seg(t, C.on1 + i * 0.25, C.on1 + 2.6 + i * 0.25));   // GROUP BY: notes landed in this tray
  const neat = clamp(seg(t, C.s5 + 0.3, C.s5 + 1.2));                       // SUM: stack straightened into a bundle
  const sink = C.s6 && tot < 5 ? eio(seg(t, C.cutW, C.cutW + 1.1)) : 0;      // HAVING: small stacks drop through the floor
  const keep = C.s6 && tot >= 5 && t > C.cutW;
  g.save(); g.translate(0, sink * 520); g.globalAlpha *= 1 - sink * 0.85;
  lift(g, 16); g.fillStyle = keep ? '#2C4F2E' : '#22393C'; rr(g, x - 140, FL - 30, 280, 70, 12); g.fill(); flat(g);
  g.fillStyle = keep ? PINK : BRASS; rr(g, x - 120, FL - 6, 240, 40, 8); g.fill(); txt(g, name, x, FL + 15, 28, { color: INK, align: 'center', wt: 900, ls: 2 });
  const h = tot * PX * fill, n = Math.floor(h / 22);
  for (let j = 0; j < n; j++) { const jit = (1 - neat) * (((j * 53 + i * 17) % 13) - 6) * 3, rot = (1 - neat) * (((j * 29) % 9) - 4) * 0.05;
    const usd = C.s7 && i === 2 && j % 3 === 1 && t > C.s7 - 0.1;   // the trap: dollar notes hiding in Gupta's stack
    note(g, x + jit, FL - 44 - j * 22, rot, usd ? USD : NOTE, 1.45); }
  if (neat > 0.5) { g.fillStyle = BRASS; g.fillRect(x - 70, FL - 44 - h * 0.55, 140, 14); }
  // LED counter (SUM) + slip count (COUNT)
  const la = clamp(seg(t, C.s5 + 0.2, C.s5 + 0.6)); if (la > 0) { const v = tot * eo(seg(t, C.sumW, C.sumW + 1.6 + i * 0.2)), cv = Math.round(cnt * eo(seg(t, C.cntW, C.cntW + 0.9)));
    const y = FL - 44 - tot * PX - 120; g.save(); g.globalAlpha *= la; g.fillStyle = '#05090A'; rr(g, x - 130, y, 260, 92, 12); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 3; rr(g, x - 130, y, 260, 92, 12); g.stroke();
    g.shadowColor = RED; g.shadowBlur = 16; txt(g, v.toFixed(1) + ' L', x, y + 40, 44, { color: '#FF6B5E', align: 'center', fam: 'JBMono', wt: 800 }); flat(g);
    if (t > C.cntW - 0.1) txt(g, cv + ' orders', x, y + 76, 22, { color: MUTE, align: 'center', fam: 'JBMono', wt: 700 }); g.restore(); }
  g.restore(); }
function flutter(g, t) { if (!C.on1 || t < C.on1 || t > C.on1 + 3.6) return;   // notes fall from the hopper into their own tray
  for (let k = 0; k < 28; k++) { const i = k % 4, t0 = C.on1 + k * 0.1, p = seg(t, t0, t0 + 0.9); if (p <= 0 || p >= 1) continue;
    const x = lerp(600, TR[i], eio(p)) + Math.sin(p * 9 + k) * 30, y = lerp(-760, FL - 60 - CUST[i][1] * PX * 0.6, p * p); note(g, x, y, Math.sin(p * 7 + k) * 0.9, NOTE, 1.3); } }
function bar5(g, t) { if (!C.s6 || t < C.s6) return; const k = eo(seg(t, C.s6 + 0.3, C.s6 + 1.4)), y = FL - 44 - 5 * PX, x0 = -260, x1 = lerp(x0, 1460, k);
  g.save(); g.shadowColor = PINK; g.shadowBlur = 24; g.strokeStyle = PINK; g.lineWidth = 8; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); flat(g);
  g.fillStyle = PINK; rr(g, x0 - 230, y - 34, 210, 68, 12); g.fill(); txt(g, '5 LAKH', x0 - 125, y + 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }

// ───────── overlays (screen space) ─────────
function maskHead(g, lines, y0, px, t0, t, hot = []) {   // each line slides up from behind a brass rule that draws itself first
  lines.forEach((l, i) => { const a = t0 + i * 0.16, k = seg(t, a, a + 0.36), r = seg(t, a - 0.12, a + 0.2); if (r <= 0) return; const y = y0 + i * px * 1.16;
    g.font = `900 ${px}px InterTight`; const w = g.measureText(l).width;
    g.fillStyle = BRASS; g.fillRect(CX - w / 2, y + px * 0.52, w * eo(r), 5);
    if (k <= 0) return; g.save(); g.beginPath(); g.rect(0, y - px * 0.7, W, px * 1.22); g.clip();
    const on = hot.some(h => l.toLowerCase().includes(h)); txt(g, l, CX, y + (1 - eo(k)) * px * 1.2, px, { color: on ? PINK : CREAM, align: 'center', wt: 900 }); g.restore(); }); }
function codeCard(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 80, w = 920, lh = 48, h = 90 + lines.length * lh;
  const roll = o.roll ? eio(o.roll) : 0; if (roll >= 1) return; const vis = h * (1 - roll);
  g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 2))) * 36);
  lift(g, 18, 0.5); g.fillStyle = 'rgba(6,14,15,0.95)'; rr(g, x, y, w, vis, 20); g.fill(); flat(g);
  g.save(); g.beginPath(); g.rect(x, y, w, vis); g.clip(); g.strokeStyle = o.ring || 'rgba(241,234,216,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 20); g.stroke();
  txt(g, title, x + 32, y + 42, 27, { color: o.ring || MUTE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = o.reveal ? clamp(o.reveal(i)) : 1; if (p <= 0) return; g.save(); g.globalAlpha *= p; const hl = o.hl && o.hl(i);
    if (hl) { g.fillStyle = 'rgba(255,95,162,0.16)'; g.fillRect(x + 18, y + 72 + i * lh, w - 36, lh - 4); }
    txt(g, l, x + 32 + (1 - p) * 30, y + 98 + i * lh, 32, { color: hl ? PINK : CREAM, fam: 'JBMono', wt: 700 }); g.restore(); });
  g.restore();
  if (roll > 0) { const ry = y + vis; const gr = g.createLinearGradient(0, ry - 18, 0, ry + 18); gr.addColorStop(0, '#3A4A4C'); gr.addColorStop(0.5, '#C9D2D0'); gr.addColorStop(1, '#2A3436'); g.fillStyle = gr; rr(g, x - 6, ry - 18, w + 12, 36, 18); g.fill(); }
  g.restore(); }
function slip(g, x, y, plain, term, a, col = PINK) {   // perforated deposit slip: plain meaning big, SQL term small
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 110;
  g.translate(x, y + (1 - back(clamp(a * 1.4), 1.3)) * 40); lift(g, 14, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, 124, 6); g.fill(); flat(g);
  g.fillStyle = col; g.fillRect(-w / 2, 0, 46, 124); g.fillStyle = BG; for (let j = 0; j < 7; j++) { g.beginPath(); g.arc(-w / 2 + 46, 10 + j * 17, 4, 0, TAU); g.fill(); }
  txt(g, plain, 23, 48, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 23, 94, 24, { color: '#7A1E4A', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function lens(g, x0, y0, x1, y1, a, r = 92) { if (a <= 0) return; const k = eio(clamp(a * 1.3)), x = lerp(x0, x1, k), y = lerp(y0, y1, k);
  g.save(); g.globalAlpha = clamp(a * 3); g.globalCompositeOperation = 'screen'; g.fillStyle = 'rgba(255,240,200,0.18)'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
  g.strokeStyle = BRASS; g.lineWidth = 10; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + r * 0.72, y + r * 0.72); g.lineTo(x + r * 1.5, y + r * 1.5); g.stroke(); g.restore(); }
function led(g, x, y, val, a, sub) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const s = Math.floor(val).toLocaleString('en-IN'); g.font = '800 92px JBMono'; const w = g.measureText(s).width + 80;
  g.fillStyle = '#05090A'; rr(g, x - w / 2, y - 66, w, 132, 18); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 3; rr(g, x - w / 2, y - 66, w, 132, 18); g.stroke();
  g.shadowColor = RED; g.shadowBlur = 22; txt(g, s, x, y + 4, 92, { color: '#FF6B5E', align: 'center', fam: 'JBMono', wt: 800 }); flat(g); g.font = '800 32px InterTight'; const sw = g.measureText(sub).width + 48; g.fillStyle = 'rgba(5,9,10,0.92)'; rr(g, x - sw / 2, y + 80, sw, 50, 25); g.fill(); txt(g, sub, x, y + 106, 32, { color: BRASS, align: 'center', wt: 800 }); g.restore(); }
function finish(g, t, n) { if (t < C.s4 - 0.2) return; const items = ['GROUP BY', 'SUM · COUNT', 'HAVING'], y = 1440; g.save(); g.globalAlpha = seg(t, C.s4 - 0.2, C.s4 + 0.3);
  items.forEach((s, i) => { const x = 200 + i * 340, done = i < n, cur = i === n; g.fillStyle = done ? PINK : cur ? CREAM : 'rgba(241,234,216,0.12)'; rr(g, x - 158, y - 32, 316, 64, 10); g.fill();
    txt(g, (i + 1) + ' ' + s, x, y + 2, 29, { color: done || cur ? INK : MUTE, align: 'center', wt: 900, fam: 'JBMono' }); }); g.restore(); }
function bubble(g, x, y, s, a, w = 660) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -66, w, 132, 22); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 60, 60); g.lineTo(-w / 2 + 20, 118); g.lineTo(-w / 2 + 130, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'd4';
const SQL = ['SELECT FROM vbak', '  FIELDS kunnr,', '    SUM( netwr ) AS total,', '    COUNT(*) AS orders', '  GROUP BY kunnr', '  HAVING SUM( netwr ) > 500000'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: DESK + 40, y: 360, dolly: 0.30 }], [C.s2 - 0.1, { x: DESK + 60, y: 355, dolly: 0.34 }, 'lin'],
    [C.s3 - 0.2, { x: DESK + 120, y: 350, dolly: 0.30, rot: 0.01 }, 'io'],
    [C.s3 + 1.0, { x: DESK + 40, y: 300, dolly: 0.22, rot: -0.01 }, 'io'], [C.s4 - 0.2, { x: DESK + 20, y: 295, dolly: 0.2 }, 'lin'],
    [C.s4 + 1.5, { x: 600, y: 330, dolly: -0.42 }, 'io'], [C.s5 - 0.2, { x: 620, y: 325, dolly: -0.38 }, 'lin'],
    [C.s5 + 0.8, { x: 420, y: 300, dolly: -0.32 }, 'io'], [C.s6 - 0.2, { x: 780, y: 300, dolly: -0.32 }, 'lin'],
    [C.s6 + 1.0, { x: 600, y: 330, dolly: -0.5 }, 'io'], [C.s7 - 0.2, { x: 610, y: 330, dolly: -0.48 }, 'lin'],
    [C.s7 + 1.0, { x: 800, y: 300, dolly: -0.3, rot: 0.012 }, 'io'], [C.s8 - 0.2, { x: 800, y: 300, dolly: -0.26, rot: 0.004 }, 'lin'],
    [C.s8 + 1.6, { x: 100, y: 480, dolly: -1.0 }, 'o'], [C.end, { x: 80, y: 490, dolly: -1.05 }]];
  const cam = camAt(keys, t);
  room(g, cam); keyLight(g, { x: 200, y: 220, r: 1500, warm: 'rgba(255,214,140,0.12)' });
  const pile = t < C.s4 ? clamp(0.45 + 0.55 * seg(t, C.s3, C.s3 + 2.5)) : clamp(1 - seg(t, C.s4, C.s4 + 1.5));
  layer(g, cam, 1, g2 => { floor(g2); desk(g2, t, pile); hopper(g2, t); for (let i = 0; i < 4; i++) tray(g2, i, t); flutter(g2, t); bar5(g2, t); });
  const sd = SEED();
  if (t < C.s2) { maskHead(g, ['One SELECT replaces', 'your LOOP + COLLECT'], 330, 74, -1, t, ['collect']);
    codeCard(g, 1000, 'OLD WAY · EVERY ROW TO YOUR DESK', ['LOOP AT lt_vbak INTO DATA(ls_vbak).', '  ls_sum-kunnr = ls_vbak-kunnr.', '  ls_sum-total = ls_vbak-netwr.', '  COLLECT ls_sum INTO lt_sum.', 'ENDLOOP.'], 1, { ring: RED }); }
  else if (t < C.s3) { maskHead(g, ['What does', 'COLLECT do?'], 330, 78, C.s2 + 0.05, t, ['collect']);
    const fa = seg(t, C.s2, C.s2 + 0.4); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 220, 1170, 1.2, t, 'intern', sd, { pose: 'shrug', mood: 'think' }); g.restore(); }
    bubble(g, 640, 960, 'What does COLLECT do?', seg(t, C.askW, C.askW + 0.4), 640);
    slip(g, CX + 80, 1110, 'Adds rows with the same key', 'COLLECT', seg(t, C.addW - 0.1, C.addW + 0.6), BRASS);
    slip(g, CX + 80, 1270, 'Let the database count', 'AGGREGATION', seg(t, C.aggW - 0.1, C.aggW + 0.6)); }
  else if (t < C.s4) { maskHead(g, ['Without it:', 'every row travels'], 330, 74, C.s3 + 0.05, t, ['every']);
    led(g, CX, 640, lerp(0, 100000, eo(seg(t, C.lakhW - 0.3, C.lakhW + 1.3))), seg(t, C.lakhW - 0.3, C.lakhW), 'order rows to your desk');
    codeCard(g, 1000, 'THEN LOOP + COLLECT + DELETE', ['LOOP AT lt_vbak INTO DATA(ls_vbak).', '  ...', '  COLLECT ls_sum INTO lt_sum.', 'ENDLOOP.', 'DELETE lt_sum WHERE total <= 500000.'], seg(t, C.loopW - 0.2, C.loopW + 0.3), { ring: RED, roll: seg(t, C.s4 - 1.0, C.s4 - 0.1), hl: i => i === 4 && t > C.delW }); }
  else if (t < C.s5) { maskHead(g, ['GROUP BY:', 'one tray per customer'], 330, 72, C.s4 + 0.05, t, ['group']); finish(g, t, 0);
    codeCard(g, 1000, 'IN THE DATABASE', [SQL[0], SQL[1], SQL[4]], seg(t, C.s4 + 0.5, C.s4 + 0.9), { reveal: i => seg(t, C.s4 + 0.6 + i * 0.25, C.s4 + 0.9 + i * 0.25), hl: i => i === 2 && t > C.grpW });
    slip(g, CX, 1250, 'Rows with the same customer', 'GROUP BY kunnr', seg(t, C.grpW, C.grpW + 0.6)); }
  else if (t < C.s6) { maskHead(g, ['SUM and COUNT:', 'one row per tray'], 330, 72, C.s5 + 0.05, t, ['sum']); finish(g, t, 1);
    codeCard(g, 1000, 'IN THE DATABASE', SQL.slice(0, 5), 1, { reveal: i => (i === 2 ? seg(t, C.sumW - 0.2, C.sumW + 0.2) : i === 3 ? seg(t, C.cntW - 0.2, C.cntW + 0.2) : 1), hl: i => (i === 2 && t > C.sumW && t < C.cntW + 0.2) || (i === 3 && t > C.cntW) });
    lens(g, 900, 1450, 305, 1194, seg(t, C.sumW + 0.3, C.sumW + 1.1), 80); }
  else if (t < C.s7) { maskHead(g, ['HAVING keeps', 'the big trays'], 330, 76, C.s6 + 0.05, t, ['having']); finish(g, t, 2);
    codeCard(g, 980, 'IN THE DATABASE', ['  ...', SQL[4], SQL[5]], 1, { reveal: i => (i === 2 ? seg(t, C.s6 + 0.3, C.s6 + 0.7) : 1), hl: i => i === 2 });
    slip(g, 290, 1240, 'Filters rows', 'WHERE · before', seg(t, C.whW, C.whW + 0.6), MUTE); slip(g, 790, 1240, 'Filters trays', 'HAVING · after', seg(t, C.afW, C.afW + 0.6)); }
  else if (t < C.s8) { maskHead(g, ['Trap: INR + USD'], 330, 80, C.s7 + 0.05, t, ['trap']); finish(g, t, 3);
    codeCard(g, 1000, 'GROUP BY THE CURRENCY TOO', ['  FIELDS kunnr, waerk,', '    SUM( netwr ) AS total,', '  GROUP BY kunnr, waerk'], seg(t, C.fixW - 0.3, C.fixW + 0.1), { ring: PINK, hl: i => i !== 1 });
    if (t < C.fixW) slip(g, CX, 1080, 'Rupees + dollars = nonsense', 'NETWR is in WAERK', seg(t, C.s7 + 1.2, C.s7 + 1.8), RED);
    slip(g, CX, 1300, 'One total per currency', 'WAERK in GROUP BY', seg(t, C.fixW + 0.6, C.fixW + 1.2)); }
  else { maskHead(g, ['Only the result', 'travels'], 330, 76, C.s8 + 0.05, t, ['result']); finish(g, t, 3);
    [['Makes the trays', 'GROUP BY'], ['Totals each tray', 'SUM · COUNT'], ['Keeps the big ones', 'HAVING']].forEach(([a, b], i) => slip(g, CX + 40, 620 + i * 170, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [PINK, BRASS, PINK][i]));
    const fa = seg(t, C.ask - 0.3, C.ask + 0.2); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 190, 1190, 1.0, t, 'intern', sd, { pose: 'cheer', mood: 'happy' }); g.restore(); }
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = PINK; g.font = '800 36px InterTight'; const s = 'WHERE or HAVING? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX + 70 - w / 2, 1180, w, 76, 38); g.fill(); txt(g, s, CX + 70, 1219, 36, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05], ['land', s.t0 + 0.25]]),
  ask: S(2, s => { C.askW = K(s, 'what', 0.05); C.addW = Math.max(C.askW + 1.0, K(s, 'adds', 0.35, C.askW)); C.aggW = Math.max(C.addW + 1.2, K(s, 'aggregation', 0.85, C.addW)); return [['pop', C.askW], ['snap', C.addW], ['snap', C.aggW]]; }),
  break: S(3, s => { C.lakhW = K(s, 'lakh', 0.2); C.loopW = Math.max(C.lakhW + 0.8, K(s, 'loop', 0.4, C.lakhW)); C.delW = Math.max(C.loopW + 0.6, K(s, 'delete', 0.7, C.loopW)); return [['tick', C.lakhW], ['error', C.loopW], ['tick', C.delW]]; }),
  groupby: S(4, s => { C.on1 = s.t0 + 0.7; C.grpW = K(s, 'tray', 0.5); return [['land', C.on1], ['snap', C.grpW]]; }),
  sum: S(5, s => { C.sumW = K(s, 'sum', 0.25, s.t0 + 0.6); C.cntW = Math.max(C.sumW + 1.2, K(s, 'count', 0.55, C.sumW + 0.5)); return [['tick', C.sumW], ['tick', C.cntW]]; }),
  having: S(6, s => { C.cutW = Math.max(s.t0 + 1.6, K(s, 'only', 0.4)); C.whW = K(s, 'where', 0.65, C.cutW); C.afW = Math.max(C.whW + 0.8, K(s, 'groups', 0.85, C.whW)); return [['land', s.t0 + 0.4], ['error', C.cutW], ['pop', C.whW], ['pop', C.afW]]; }),
  trap: S(7, s => { C.fixW = Math.max(s.t0 + 3, K(s, 'fix', 0.6, s.t0 + 1.5)); return [['error', s.t0 + 0.4], ['snap', C.fixW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['group', 'sum', 'having'], 0.05, 0.35); C.ask = K(s, 'where', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
