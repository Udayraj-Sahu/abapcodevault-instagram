// Interview: what is an LUW / update task (cinematic engine, 12 Dec 2026)
// CREATIVE DIRECTION: "The waiter's order slip". One continuous restaurant at night, seen from the side: the dining table
// (your screens) on the left, the waiter's station with the order SLIP and spike, the kitchen PASS with heat lamps (the update
// work process), and the big LEDGER on the right (the database tables VBAK / VBAP). A database LUW ends at every screen; the
// SAP LUW writes every change on one slip (CALL FUNCTION ... IN UPDATE TASK) and hands it to the kitchen at COMMIT WORK.
// Art: graphite night, warm brass heat lamps, chalkboards, cream paper slips, red for failure, green for saved rows.
// Motion: headline LETTERS FALL into place from above and bounce; the fresher's wrong answer is CRUMPLED into a paper ball
// and thrown into a bin; slips UNROLL from the order pad; emphasis = a CHALK CIRCLE drawn around the key thing; labels =
// small CHALKBOARD signs (plain meaning in chalk, term small); numbers = kitchen ORDER TICKETS #1-#5 clipping onto a rail.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const GR = '#121417', GR2 = '#1D2126', CHALK = '#2B3A33', PAPER = '#F6F0E4', BRASS = '#D9A441', RED = '#FF4D4D', GRN = '#43D68A', INK = '#15171A', MUTE = '#8E959E';
const C = {}, TAU = Math.PI * 2;
const FL = 360, TABLE = -1150, SPIKE = -360, PASS = 420, LEDGER = 1220;

// ───────── world ─────────
function room(g, cam) { g.fillStyle = GR; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.fillStyle = GR2; for (let i = -9; i < 12; i++) g2.fillRect(i * 300, -1600, 260, 1600 + FL);
    g2.fillStyle = 'rgba(217,164,65,0.16)'; for (let i = -9; i < 12; i++) { g2.beginPath(); g2.arc(i * 300 + 130, -820, 54, 0, TAU); g2.fill(); } }, { dof: 0.4 }); }
function floor(g) { g.fillStyle = '#0C0D0F'; g.fillRect(-3200, FL, 7000, 1500); g.fillStyle = 'rgba(246,240,228,0.05)'; for (let x = -3200; x < 3800; x += 160) { g.fillRect(x, FL, 80, 1500); } }
function dining(g, t, screens) { const x = TABLE; lift(g, 16); g.fillStyle = '#5A3B28'; rr(g, x - 320, FL - 200, 640, 30, 8); g.fill(); g.fillStyle = '#43291A'; g.fillRect(x - 280, FL - 170, 24, 170); g.fillRect(x + 256, FL - 170, 24, 170); flat(g);
  for (let i = 0; i < 5; i++) { const sx = x - 260 + i * 124, on = i < screens; lift(g, 8); g.fillStyle = on ? '#2E3A48' : '#1E242C'; rr(g, sx, FL - 330, 104, 120, 10); g.fill(); flat(g);
    txt(g, String(i + 1), sx + 52, FL - 270, 44, { color: on ? PAPER : MUTE, align: 'center', wt: 900 }); } txt(g, 'YOUR SCREENS', x, FL - 370, 28, { color: MUTE, align: 'center', wt: 800, ls: 2 }); }
function station(g, t) { const x = SPIKE; lift(g, 14); g.fillStyle = '#3A3F46'; rr(g, x - 200, FL - 260, 400, 260, 14); g.fill(); flat(g); g.fillStyle = BRASS; g.fillRect(x - 4, FL - 520, 8, 260); g.beginPath(); g.arc(x, FL - 262, 30, 0, TAU); g.fill(); }
function pass(g, t, heat) { const x = PASS; lift(g, 22); g.fillStyle = '#2A2F36'; g.fillRect(x - 280, FL - 900, 560, 900); flat(g); g.fillStyle = '#0E1013'; rr(g, x - 220, FL - 600, 440, 300, 14); g.fill();
  for (let i = 0; i < 3; i++) { const lx = x - 150 + i * 150; g.fillStyle = BRASS; g.fillRect(lx - 4, FL - 600, 8, 50); g.beginPath(); g.moveTo(lx - 50, FL - 520); g.lineTo(lx + 50, FL - 520); g.lineTo(lx + 30, FL - 550); g.lineTo(lx - 30, FL - 550); g.fill();
    if (heat > 0) { g.save(); g.globalAlpha = heat * (0.4 + 0.15 * Math.sin(t * 7 + i)); const gr = g.createLinearGradient(0, FL - 520, 0, FL - 300); gr.addColorStop(0, 'rgba(255,140,60,0.8)'); gr.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = gr; g.fillRect(lx - 60, FL - 520, 120, 220); g.restore(); } }
  g.fillStyle = '#4A4F57'; g.fillRect(x - 260, FL - 300, 520, 30); g.fillStyle = BRASS; rr(g, x - 240, FL - 860, 480, 90, 14); g.fill(); txt(g, 'KITCHEN', x, FL - 830, 36, { color: INK, align: 'center', wt: 900, ls: 4 }); txt(g, 'UPDATE WORK PROCESS', x, FL - 792, 20, { color: INK, align: 'center', fam: 'JBMono', wt: 800 }); }
function ledger(g, t, head, items, fail) { const x = LEDGER; lift(g, 24); g.fillStyle = '#6B2B2B'; rr(g, x - 330, FL - 760, 660, 740, 20); g.fill(); flat(g);
  [['VBAK · HEADER', head, false], ['VBAP · ITEMS', items, fail]].forEach(([n, k, bad], i) => { const px = x - 310 + i * 320; g.fillStyle = PAPER; rr(g, px, FL - 740, 300, 700, 10); g.fill(); txt(g, n, px + 150, FL - 700, 22, { color: '#6B2B2B', align: 'center', fam: 'JBMono', wt: 900 });
    g.fillStyle = 'rgba(21,23,26,0.12)'; for (let r = 0; r < 8; r++) g.fillRect(px + 20, FL - 640 + r * 70, 260, 2);
    const n2 = i === 0 ? 1 : 3; for (let r = 0; r < n2; r++) { const p = clamp(k * n2 - r); if (p > 0) { g.fillStyle = `rgba(67,214,138,${0.5 * p})`; g.fillRect(px + 20, FL - 690 + r * 70 + 52, 260 * p, 50); txt(g, i === 0 ? '4711  Sharma' : `4711 / ${(r + 1) * 10}`, px + 36, FL - 690 + r * 70 + 78, 24, { color: INK, fam: 'JBMono', wt: 800 }); } }
    if (bad > 0) { g.save(); g.globalAlpha = bad; g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.moveTo(px + 60, FL - 600); g.lineTo(px + 240, FL - 420); g.moveTo(px + 240, FL - 600); g.lineTo(px + 60, FL - 420); g.stroke(); txt(g, 'MISSING', px + 150, FL - 360, 34, { color: RED, align: 'center', wt: 900 }); g.restore(); } });
  txt(g, 'DATABASE', x, FL - 800, 34, { color: PAPER, align: 'center', wt: 900, ls: 4 }); }
function slip(g, x, y, lines, k, rot = 0, a = 1) { if (k <= 0 || a <= 0) return; const h = 60 + lines.length * 52 * eo(k); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); lift(g, 12, 0.4); g.fillStyle = PAPER; g.fillRect(-120, 0, 240, h); flat(g);
  g.fillStyle = 'rgba(21,23,26,0.7)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(-110 + i * 20, h, 10, 0, Math.PI); g.fill(); }
  txt(g, 'ORDER SLIP', 0, 30, 22, { color: RED, align: 'center', wt: 900, ls: 2 }); lines.forEach((l, i) => { if (eo(k) * lines.length > i + 0.3) txt(g, l, -100, 78 + i * 52, 24, { color: INK, fam: 'JBMono', wt: 800 }); }); g.restore(); }

// ───────── overlays ─────────
function fall(g, lines, y0, px, k0, t, hot = []) {   // letters fall from above and bounce into place
  g.save(); g.font = `900 ${px}px InterTight`; lines.forEach((l, li) => { const tot = g.measureText(l).width; let x = CX - tot / 2; const y = y0 + li * px * 1.2, on = hot.some(h => l.toLowerCase().includes(h));
    [...l].forEach((ch, i) => { const at = k0 + li * 0.2 + i * 0.018, k = k0 <= -1 ? 1 : seg(t, at, at + 0.4), w = g.measureText(ch).width; if (k > 0) { const dy = -(1 - back(k, 2.2)) * 160;
      g.save(); g.globalAlpha = clamp(k * 3); txt(g, ch, x, y + dy, px, { color: on && /[A-Z]/.test(ch) ? RED : PAPER, wt: 900 }); g.restore(); } x += w; }); });
  g.restore(); }
function chalk(g, x, y, plain, term, a, col = BRASS) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '700 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 90, dy = (1 - eo(a)) * 40;
  g.translate(x, y + dy); lift(g, 14, 0.45); g.fillStyle = '#6E4A2E'; rr(g, -w / 2 - 12, -12, w + 24, 150, 12); g.fill(); flat(g); g.fillStyle = CHALK; rr(g, -w / 2, 0, w, 126, 8); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.04)'; for (let i = 0; i < 8; i++) g.fillRect(-w / 2 + 20 + i * w / 8, 10 + (i % 3) * 30, w / 10, 6);
  txt(g, plain, 0, 52, 40, { color: '#F1EFE6', align: 'center', wt: 700 }); txt(g, term, 0, 98, 24, { color: col, align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function chalkCircle(g, x, y, rx, ry, k) { if (k <= 0) return; g.save(); g.strokeStyle = 'rgba(241,239,230,0.9)'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); const n = 40, e = eo(k) * 1.08;
  for (let i = 0; i <= n * e; i++) { const a = -0.6 + i / n * TAU, j = 1 + Math.sin(i * 1.7) * 0.03; g.lineTo(x + Math.cos(a) * rx * j, y + Math.sin(a) * ry * j); } g.stroke(); g.restore(); }
function bubble(g, x, y, s, a, w, crumple = 0) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3);
  if (crumple > 0) { const k = eio(crumple); g.translate(lerp(x, 900, k), lerp(y, 1300, k) - Math.sin(k * Math.PI) * 300); g.rotate(k * 6); const r = lerp(1, 0.12, clamp(k * 1.6)); g.scale(r, r); }
  else { const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); }
  lift(g, 12, 0.4); g.fillStyle = PAPER; if (crumple > 0.3) { g.beginPath(); for (let i = 0; i < 14; i++) { const a2 = i / 14 * TAU, r = (i % 2 ? 0.7 : 1) * w / 2; g.lineTo(Math.cos(a2) * r, Math.sin(a2) * r); } g.fill(); g.restore(); return; }
  rr(g, -w / 2, -64, w, 128, 30); g.fill(); g.beginPath(); g.moveTo(w / 2 - 60, 56); g.lineTo(w / 2 - 20, 116); g.lineTo(w / 2 - 120, 60); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function bin(g, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#3A3F46'; g.beginPath(); g.moveTo(830, 1290); g.lineTo(970, 1290); g.lineTo(950, 1440); g.lineTo(850, 1440); g.fill(); g.fillStyle = '#545A63'; g.fillRect(820, 1280, 160, 16); g.restore(); }
function codeCard(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 90, w = 900, lh = 50, h = 92 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 2))) * 40);
  lift(g, 18, 0.5); g.fillStyle = 'rgba(12,13,15,0.95)'; rr(g, x, y, w, h, 22); g.fill(); flat(g); g.strokeStyle = o.ring || 'rgba(246,240,228,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 22); g.stroke();
  txt(g, title, x + 34, y + 44, 28, { color: o.ring || MUTE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const hl = o.hl && o.hl(i); if (hl) { g.fillStyle = 'rgba(255,77,77,0.14)'; g.fillRect(x + 20, y + 76 + i * lh, w - 40, lh - 4); } txt(g, l, x + 34, y + 102 + i * lh, 33, { color: hl ? '#FF9A9A' : PAPER, fam: 'JBMono', wt: 700 }); }); g.restore(); }
function tickets(g, n, y, a, labelOf) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = BRASS; g.fillRect(100, y - 70, 880, 8);
  for (let i = 0; i < 5; i++) { const p = clamp(n - i); if (p <= 0) continue; const x = 140 + i * 172, dy = (1 - back(p, 2)) * -60; lift(g, 8); g.fillStyle = PAPER; g.fillRect(x, y - 60 + dy, 150, 150); flat(g); g.fillStyle = BRASS; g.fillRect(x + 60, y - 74 + dy, 30, 20);
    txt(g, '#' + (i + 1), x + 75, y - 10 + dy, 40, { color: INK, align: 'center', wt: 900 }); txt(g, labelOf(i), x + 75, y + 50 + dy, 22, { color: RED, align: 'center', fam: 'JBMono', wt: 900 }); } g.restore(); }
function phone(g, x, y, amt, col, label, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); lift(g, 14); g.fillStyle = '#23272D'; rr(g, x - 130, y - 200, 260, 400, 36); g.fill(); flat(g); g.fillStyle = '#0B0D10'; rr(g, x - 110, y - 170, 220, 340, 22); g.fill();
  txt(g, amt, x, y - 20, 54, { color: col, align: 'center', wt: 900 }); txt(g, label, x, y + 50, 28, { color: MUTE, align: 'center', wt: 800 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: TABLE + 200, y: -100, dolly: -0.3 }], [C.s2 - 0.1, { x: TABLE + 240, y: -110, dolly: -0.24 }, 'lin'],
    [C.s2 + 1.2, { x: 0, y: -260, dolly: -1.1, rot: 0.01 }, 'o'], [C.s3 - 0.3, { x: 40, y: -270, dolly: -1.05 }],
    [C.s3 + 1.2, { x: LEDGER, y: -330, dolly: -0.2, rot: -0.012 }, 'io'], [C.s4 - 0.3, { x: LEDGER - 40, y: -330, dolly: -0.14, rot: 0.01 }, 'lin'],
    [C.s4 + 1.2, { x: TABLE, y: -200, dolly: 0.0 }, 'io'], [C.s5 - 0.3, { x: TABLE + 60, y: -200, dolly: 0.06 }, 'lin'],
    [C.s5 + 1.0, { x: SPIKE, y: -260, dolly: -0.05, rot: 0.012 }, 'io'], [C.s6 - 0.3, { x: SPIKE + 30, y: -250, dolly: 0.02, rot: -0.008 }, 'lin'],
    [C.s6 + 0.8, { x: SPIKE + 60, y: -240, dolly: 0.12 }, 'io'], [C.s7 - 0.3, { x: SPIKE + 90, y: -240, dolly: 0.16 }, 'lin'],
    [C.s7 + 1.4, { x: (PASS + LEDGER) / 2, y: -300, dolly: -0.65 }, 'io'], [C.s8 - 0.3, { x: (PASS + LEDGER) / 2 + 40, y: -300, dolly: -0.6 }, 'lin'],
    [C.s8 + 1.0, { x: LEDGER, y: -260, dolly: -0.1, rot: 0.014 }, 'io'], [C.s9 - 0.3, { x: LEDGER - 30, y: -250, dolly: -0.04 }, 'lin'],
    [C.s9 + 1.6, { x: 0, y: -280, dolly: -1.2 }, 'o'], [C.end, { x: -20, y: -290, dolly: -1.26 }]];
  const cam = camAt(keys, t);
  room(g, cam); keyLight(g, { x: 240, y: 200, r: 1500, warm: 'rgba(217,164,65,0.12)' });
  // ledger state: break shot writes the header and fails the items; commit shot writes all; rollback empties
  let head = 0, items = 0, fail = 0;
  if (t >= C.s3 && t < C.s4 + 0.6) { head = seg(t, C.headW, C.headW + 0.5); fail = seg(t, C.failW, C.failW + 0.4); }
  if (t >= C.s7) { head = seg(t, C.commitW + 0.6, C.commitW + 1.0); items = seg(t, C.commitW + 0.8, C.commitW + 1.6); if (t >= C.rbW) { const r = seg(t, C.rbW, C.rbW + 0.3); head = items = t < C.s8 ? 1 - r : 1; if (t >= C.s8) head = items = 1; } }
  const slipK = seg(t, C.slipW, C.slipW + 1.4), slipLines = ['VBAK  header', 'VBAP  items', 'VBPA  partners'];
  let sx = SPIKE, sy = FL - 640, sa = t >= C.s5 && t < C.s8 ? 1 : 0;
  if (t >= C.s7) { const m = eio(seg(t, C.commitW, C.commitW + 0.8)); sx = lerp(SPIKE, PASS, m); sy = lerp(FL - 640, FL - 560, m); if (t > C.commitW + 1.0 && t < C.rbW) sa = 1 - seg(t, C.commitW + 1.0, C.commitW + 1.3); }
  layer(g, cam, 1, g2 => { floor(g2); dining(g2, t, t >= C.s4 ? Math.floor(seg(t, C.s4 + 0.4, C.screenW + 1.6) * 5 + 0.01) : 5); station(g2, t); pass(g2, t, t >= C.commitW && t < C.rbW ? 1 : 0.15); ledger(g2, t, head, items, fail);
    if (t >= C.s5) slip(g2, sx, sy, slipLines, t >= C.s7 && t >= C.rbW ? 1 : slipK, 0.03, sa);
    if (t >= C.rbW && t < C.s8) { const r = seg(t, C.rbW, C.rbW + 0.8); slip(g2, PASS + r * 200, FL - 560 + r * 600, slipLines, 1, r * 3, 1 - r); } });
  // ───────── overlays ─────────
  if (t < C.s2) { fall(g, ['Interviewer asks:', 'what is an LUW?'], 250, 74, -1, t, ['luw']);
      g.save(); actor(g, 250, 1120, 1.2, t, 'boss', (globalThis.STYLE || {}).cast_seed || 'lw', { pose: 'point', mood: 'think' }); actor(g, 830, 1120, 1.2, t, 'intern', (globalThis.STYLE || {}).cast_seed || 'lw', { pose: 'shrug', mood: t > C.mostW ? 'sweat' : 'neutral' }); g.restore();
      bubble(g, 640, 840, "It's just a commit.", seg(t, C.mostW, C.mostW + 0.4), 560); }
  else if (t < C.s3) { fall(g, ['All or nothing'], 270, 84, C.s2 + 0.1, t, []); bin(g, 1 - seg(t, C.s2 + 1.5, C.s2 + 1.8)); bubble(g, 640, 840, "It's just a commit.", 1 - seg(t, C.s2 + 1.2, C.s2 + 1.3), 560, seg(t, C.s2, C.s2 + 1.2));
      phone(g, 300, 800, '− ₹500', RED, 'your account', seg(t, C.upiW, C.upiW + 0.3)); phone(g, 780, 800, '+ ₹500', GRN, "friend's account", seg(t, C.upiW + 0.5, C.upiW + 0.8));
      chalk(g, CX, 1100, 'Changes that succeed or fail together', 'LUW · LOGICAL UNIT OF WORK', seg(t, C.luwW - 0.1, C.luwW + 0.5), BRASS); }
  else if (t < C.s4) { fall(g, ['Break it: a', 'half-saved order'], 260, 70, C.s3 + 0.1, t, ['half']);
      chalk(g, CX, 1120, 'Header saved, items failed', 'NO LUW = BROKEN DATA', seg(t, C.failW, C.failW + 0.5), RED); chalkCircle(g, 640, 820, 200, 230, seg(t, C.failW + 0.2, C.failW + 0.9)); }
  else if (t < C.s5) { fall(g, ['Every screen', 'ends one'], 260, 76, C.s4 + 0.1, t, []);
      tickets(g, seg(t, C.s4 + 0.4, C.screenW + 1.6) * 5, 1010, seg(t, C.s4 + 0.3, C.s4 + 0.6), () => 'COMMIT'); chalk(g, CX, 1180, 'Ends at every screen change', 'DATABASE LUW', seg(t, C.dbW - 0.1, C.dbW + 0.5)); }
  else if (t < C.s6) { fall(g, ['Write it all', 'on one slip'], 260, 76, C.s5 + 0.1, t, []);
      chalk(g, CX, 1120, 'Collect first, write at the end', 'SAP LUW', seg(t, C.sapW - 0.1, C.sapW + 0.5)); }
  else if (t < C.s7) { fall(g, ['IN UPDATE TASK'], 270, 80, C.s6 + 0.1, t, ['update']);
      codeCard(g, 1000, 'WRITES IT ON THE SLIP', ["CALL FUNCTION 'Z_SAVE_ORDER'", '  IN UPDATE TASK', '  EXPORTING is_head = ls_head.'], seg(t, C.s6 + 0.3, C.s6 + 0.7), { hl: i => i === 1 && t > C.taskW });
      chalk(g, CX, 1290, "Doesn't run yet", 'UPDATE TASK', seg(t, C.yetW - 0.1, C.yetW + 0.5)); }
  else if (t < C.s8) { fall(g, ['COMMIT or', 'ROLLBACK'], 260, 80, C.s7 + 0.1, t, ['commit', 'rollback']);
      codeCard(g, 1040, t < C.rbW ? 'HAND THE SLIP OVER' : 'TEAR UP THE SLIP', [t < C.rbW ? 'COMMIT WORK.' : 'ROLLBACK WORK.'], seg(t, C.commitW - 0.3, C.commitW), { ring: t < C.rbW ? GRN : RED, hl: () => true });
      chalk(g, CX, 1240, t < C.rbW ? 'All rows saved together' : 'Nothing is saved', t < C.rbW ? 'UPDATE WORK PROCESS' : 'ROLLBACK WORK', t < C.rbW ? seg(t, C.commitW + 1.0, C.commitW + 1.5) : seg(t, C.rbW + 0.2, C.rbW + 0.7), t < C.rbW ? GRN : RED); }
  else if (t < C.s9) { fall(g, ['The line that', 'gets you hired'], 250, 72, C.s8 + 0.1, t, []);
      codeCard(g, 960, 'SM13 · UPDATE REQUESTS', ['Z_SAVE_ORDER   status  ERR', 'Dump: SAPSQL_ARRAY_INSERT_DUPREC'], seg(t, C.sm13W - 0.2, C.sm13W + 0.3), { ring: RED, hl: i => i === 0 }); chalkCircle(g, 540, 1110, 420, 80, seg(t, C.errW, C.errW + 0.8));
      chalk(g, CX, 1250, 'A failed update lands here', 'SM13', seg(t, C.errW + 0.3, C.errW + 0.8), RED); }
  else { fall(g, ['LUW = all', 'or nothing'], 250, 78, C.s9 + 0.05, t, ['luw']);
      [['Ends at every screen', 'DATABASE LUW'], ['One slip, written at the end', 'SAP LUW · IN UPDATE TASK'], ['Hand over or tear up', 'COMMIT WORK / ROLLBACK WORK']].forEach(([a, b], i) => chalk(g, CX, 480 + i * 200, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [BRASS, GRN, RED][i]));
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = RED; g.font = '800 34px InterTight'; const s = 'Which T-code shows failed updates?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1140, w, 74, 37); g.fill(); txt(g, s, CX, 1178, 34, { color: PAPER, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.mostW = K(s, 'most', 0.6); return [['pop', s.t0 + 0.1], ['error', C.mostW + 0.4]]; }),
  idea: S(2, s => { C.upiW = K(s, 'transfer', 0.35); C.luwW = Math.max(C.upiW + 1.5, K(s, 'logical', 0.8, C.upiW)); return [['land', s.t0 + 1.2], ['tick', C.upiW], ['tick', C.upiW + 0.5], ['snap', C.luwW]]; }),
  break: S(3, s => { C.headW = K(s, 'header', 0.3); C.failW = Math.max(C.headW + 0.8, K(s, 'fail', 0.5, C.headW)); return [['pop', C.headW], ['error', C.failW]]; }),
  dbluw: S(4, s => { C.screenW = K(s, 'screen', 0.3); C.dbW = Math.max(C.screenW + 1.5, K(s, 'database', 0.8, C.screenW + 1)); return [['tick', C.screenW], ['tick', C.screenW + 0.4], ['tick', C.screenW + 0.8], ['snap', C.dbW]]; }),
  sapluw: S(5, s => { C.sapW = K(s, 'sap', 0.3); C.slipW = Math.max(C.sapW + 0.6, K(s, 'slip', 0.6, C.sapW)); return [['snap', C.sapW], ['pop', C.slipW]]; }),
  update: S(6, s => { C.taskW = K(s, 'task', 0.3); C.yetW = Math.max(C.taskW + 0.8, K(s, 'yet', 0.6, C.taskW)); return [['tick', C.taskW], ['pop', C.yetW]]; }),
  commit: S(7, s => { C.commitW = K(s, 'commit', 0.15); C.rbW = Math.max(C.commitW + 3.0, K(s, 'rollback', 0.7, C.commitW + 1)); return [['land', C.commitW + 0.8], ['notify', C.commitW + 1.6], ['error', C.rbW]]; }),
  hire: S(8, s => { C.sm13W = K(s, 'thirteen', 0.5); C.errW = C.sm13W + 0.5; return [['snap', C.sm13W]]; }),
  recap: S(9, s => { C.rc = seqCues(s, ['database', 'sap', 'commit'], 0.1, 0.45); C.ask = K(s, 'which', 0.6, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
