// SAP Interview Questions #35 (13:00 project scenario): the sales report shows double the revenue (cinematic engine, 1 Jan 2027)
// CREATIVE DIRECTION: "The dhaba bill". Order 4711 is one table's meal worth Rs 1,200 (header VBAK-NETWR) with two dishes
// (items VBAP: 700 + 500). The join prints the TABLE TOTAL on every dish line of the bill, the cashier adds the lines and
// gets Rs 2,400: join fan-out. The fix sums the dish lines (VBAP-NETWR). Bonus: a cancelled dish stays on the bill with
// a reason (VBAP-ABGRU, reason for rejection).
// One night dhaba, the camera ZOOMS between places (motion = zoom): CALCULATOR (the wrong total) -> TABLE (interviewer +
// developer) -> RECEIPT PRINTER (the join) -> KITCHEN TICKETS (items) -> CASH COUNTER (the fix) -> pull out.
// Motion: headline = THERMAL RECEIPT lines feed out of a slot top-down with a dot-matrix shimmer; wrong = the 'saved
// twice' slip is TORN OFF along the perforation and flutters away; entrance = plates SLIDE in with a steam puff;
// emphasis = a cyan CALCULATOR-DISPLAY box flashes round the number; labels = steel ORDER-TICKET CLIPS snap a ticket;
// numbers = calculator digits tick 1,200 -> 2,400.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const GRAPH = '#17191D', GRAPH2 = '#24282E', CYAN = '#4FD8FF', SLIP = '#F6F3EA', INK = '#15181C', RED = '#FF5A52', GRN = '#45D483', AMB = '#FFB547', STEEL = '#9AA3AD';
const C = {}, TAU = Math.PI * 2;
const FLOOR = 420, CALC = 0, TABLE = -1450, PRINTER = 1450, KITCHEN = 2850, CASH = 4200;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'dhaba';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const fmt = n => 'Rs ' + Math.round(n).toLocaleString('en-IN');

function room(g, t) {
  g.fillStyle = '#2C2620'; g.fillRect(-3200, FLOOR, 9600, 1600);
  for (let x = -3200; x < 6400; x += 160) { g.fillStyle = (x / 160) % 2 ? '#332B23' : '#2C2620'; g.fillRect(x, FLOOR, 160, 40); }
  for (let x = -3000; x < 6400; x += 700) { g.strokeStyle = 'rgba(255,181,71,0.4)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, -1700); g.lineTo(x, -1380); g.stroke();   // hanging bulbs
    const gl = g.createRadialGradient(x, -1350, 4, x, -1350, 260); gl.addColorStop(0, 'rgba(255,200,120,0.55)'); gl.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gl; g.fillRect(x - 260, -1610, 520, 520);
    g.fillStyle = '#FFD89A'; g.beginPath(); g.arc(x, -1350, 22, 0, TAU); g.fill(); }
}
function calculator(g, x, t, v, flash) {
  g.save(); lift(g, 20, 0.5); g.fillStyle = '#2E333A'; rr(g, x - 330, -900, 660, 1000, 30); g.fill(); flat(g);
  g.fillStyle = '#0B1A1F'; rr(g, x - 280, -850, 560, 200, 14); g.fill(); g.strokeStyle = flash > 0 ? CYAN : '#1F3A44'; g.lineWidth = 6 + flash * 6; rr(g, x - 280, -850, 560, 200, 14); g.stroke();
  txt(g, fmt(v), x + 250, -750, 84, { color: CYAN, align: 'right', wt: 800, fam: 'JBMono' }); txt(g, 'order 4711 · report total', x - 260, -820, 22, { color: 'rgba(79,216,255,0.6)', wt: 700 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = c === 3 ? AMB : '#454C55'; rr(g, x - 270 + c * 140, -600 + r * 150, 120, 120, 16); g.fill();
    txt(g, '789456123.0=+'[(r * 4 + c) % 13] || '', x - 210 + c * 140, -540 + r * 150, 46, { color: c === 3 ? INK : SLIP, align: 'center', wt: 800 }); }
  g.restore();
}
function diningTable(g, x) { g.save(); lift(g, 12, 0.45); g.fillStyle = '#6B4A2E'; rr(g, x - 360, FLOOR - 230, 720, 40, 8); g.fill(); flat(g); g.fillStyle = '#4C3420'; g.fillRect(x - 320, FLOOR - 190, 26, 190); g.fillRect(x + 294, FLOOR - 190, 26, 190);
  g.fillStyle = '#C9CED4'; g.beginPath(); g.ellipse(x - 120, FLOOR - 240, 90, 20, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x + 130, FLOOR - 240, 70, 16, 0, 0, TAU); g.fill(); g.restore(); }
function printer(g, x, t, feed) {   // receipt printer: the JOIN prints the header total on every item line
  g.save(); lift(g, 16, 0.45); g.fillStyle = '#30353C'; rr(g, x - 300, -380, 600, 300, 26); g.fill(); flat(g); g.fillStyle = '#101215'; rr(g, x - 220, -390, 440, 22, 8); g.fill();
  txt(g, 'VBAK  ⋈  VBAP', x, -260, 44, { color: CYAN, align: 'center', wt: 800, fam: 'JBMono' }); txt(g, 'the join', x, -200, 28, { color: STEEL, align: 'center', wt: 700 });
  const len = 120 + eo(clamp(feed)) * 560; g.fillStyle = SLIP; g.fillRect(x - 200, -390 - len, 400, len);
  const lines = [['order', 'item', 'header net'], ['4711', '10', '1,200'], ['4711', '20', '1,200']];
  lines.forEach((l, i) => { const y = -390 - len + 70 + i * 90; if (y > -400) return; l.forEach((c, j) => txt(g, c, x - 180 + j * 120, y, i ? 34 : 24, { color: i && j === 2 ? RED : INK, wt: 800, fam: 'JBMono' })); });
  g.restore();
}
function tickets(g, x, t, k) {   // kitchen: the two dishes = the items
  [[-170, 'item 10', 'Paneer tikka', '700'], [170, 'item 20', 'Dal makhani', '500']].forEach(([dx, a, b, c], i) => { const kk = clamp(k * 2 - i * 0.5); if (kk <= 0) return;
    g.save(); g.globalAlpha = clamp(kk * 2); g.translate(x + dx, -560 + (1 - eo(kk)) * -200); g.rotate((i ? 1 : -1) * 0.03); lift(g, 12, 0.45); g.fillStyle = SLIP; rr(g, -150, -200, 300, 400, 6); g.fill(); flat(g);
    g.fillStyle = STEEL; rr(g, -50, -222, 100, 40, 6); g.fill(); txt(g, a, 0, -140, 30, { color: '#5A6068', align: 'center', wt: 800, fam: 'JBMono' }); txt(g, b, 0, -60, 34, { color: INK, align: 'center', wt: 800 });
    txt(g, 'Rs ' + c, 0, 60, 54, { color: '#0C7A4A', align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'VBAP-NETWR', 0, 140, 22, { color: '#5A6068', align: 'center', wt: 700, fam: 'JBMono' }); g.restore(); });
  g.save(); g.strokeStyle = STEEL; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 400, -790); g.lineTo(x + 400, -790); g.stroke(); g.restore();
}
function cashCounter(g, x, t) { g.save(); lift(g, 14, 0.45); g.fillStyle = '#3A3F46'; rr(g, x - 440, -200, 880, FLOOR + 200, 14); g.fill(); flat(g); txt(g, 'CASH', x, -140, 40, { color: AMB, align: 'center', wt: 900, ls: 10 }); g.restore(); }
// ───── screen-space pieces ─────
function receipt(g, lines, y0, size, t, t0, hot = []) {   // headline: thermal receipt lines feed out top-down, dot-matrix shimmer
  const lh = size * 1.3;
  lines.forEach((l, i) => { const s = t - (t0 + i * 0.3); if (s < 0) return; const k = eo(clamp(s / 0.4)), y = y0 + i * lh;
    g.save(); g.beginPath(); g.rect(0, y0 - lh / 2 - 10, W, (y - y0) + lh * k + 4); g.clip(); g.font = `900 ${size}px InterTight`; let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y, size, { color: on ? CYAN : SLIP, wt: 900 }); x += g.measureText(wd + ' ').width; });
    if (k < 1) { g.globalAlpha = (1 - k) * 0.6; for (let d = 0; d < 60; d++) { g.fillStyle = CYAN; g.fillRect(((d * 97 + Math.floor(t * 40) * 31) % 980) + 50, y + lh * k - lh / 2, 6, 6); } }
    g.restore(); });
}
function bigLine(g, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(23,25,29,0.93)'; rr(g, 50, 770, 980, 350, 20); g.fill(); g.strokeStyle = CYAN; g.lineWidth = 5; g.stroke();
  txt(g, 'Report: Rs 2,400', CX, 880, 100, { color: RED, align: 'center', wt: 900 }); txt(g, 'Real: Rs 1,200', CX, 1010, 100, { color: CYAN, align: 'center', wt: 900 });
  g.strokeStyle = RED; g.lineWidth = 9; const k = eo(seg(t, 0.5, 1.0)); g.beginPath(); g.moveTo(140, 880); g.lineTo(140 + k * 800, 880); g.stroke(); g.restore();
}
function clip(g, x, y, plain, term, a) {   // steel order-ticket clip snaps a ticket
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 80;
  const k = back(clamp(a * 1.6), 2.2); g.translate(x, y); g.scale(1, k);
  lift(g, 10, 0.4); g.fillStyle = SLIP; rr(g, -w / 2, -60, w, 126, 4); g.fill(); flat(g); g.fillStyle = STEEL; rr(g, -70, -82, 140, 40, 8); g.fill(); g.fillStyle = '#5A6068'; g.beginPath(); g.arc(0, -62, 8, 0, TAU); g.fill();
  txt(g, plain, 0, -6, 38, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 38, 23, { color: '#0B6E8E', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function tornSlip(g, t) {   // wrong answer: 'the order was saved twice' slip torn off and flutters away
  const a = at(C.s5 + 0.1, 0.4)(t); if (a <= 0) return; const k = eio(seg(t, C.notW, C.notW + 1.3));
  g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(k, 0.7, 1)); g.translate(CX + k * 420, 1180 - k * 420 + Math.sin(k * 9) * 30); g.rotate(k * 1.4);
  lift(g, 8, 0.35); g.fillStyle = SLIP; rr(g, -380, -78, 760, 156, 4); g.fill(); flat(g);
  g.strokeStyle = '#B9B4A8'; g.setLineDash([10, 8]); g.lineWidth = 3; g.beginPath(); g.moveTo(-380, -78); g.lineTo(380, -78); g.stroke(); g.setLineDash([]);
  txt(g, 'MOST FRESHERS SAY', 0, -30, 24, { color: '#6A6458', align: 'center', wt: 900, ls: 3 }); txt(g, '"The order was saved twice."', 0, 26, 42, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function fanout(g, t) {   // the diagram that grows: one header -> two rows, the header value repeats
  const a = at(C.fanW - 0.2, 0.5)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2);
  g.fillStyle = 'rgba(23,25,29,0.94)'; rr(g, 70, 560, 940, 400, 16); g.fill(); g.strokeStyle = CYAN; g.lineWidth = 4; g.stroke();
  g.fillStyle = CYAN; rr(g, 120, 690, 300, 130, 10); g.fill(); txt(g, 'VBAK 4711', 270, 730, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'net 1,200', 270, 785, 30, { color: INK, align: 'center', wt: 800, fam: 'JBMono' });
  [0, 1].forEach(i => { const k = at(C.fanW + i * 0.5, 0.4)(t); if (k <= 0) return; const y = 620 + i * 170; g.save(); g.globalAlpha = clamp(k * 2);
    g.strokeStyle = STEEL; g.lineWidth = 4; g.beginPath(); g.moveTo(420, 755); g.lineTo(lerp(420, 560, eo(k)), y + 60); g.stroke();
    g.fillStyle = SLIP; rr(g, 560, y, 400, 120, 10); g.fill(); txt(g, `item ${(i + 1) * 10} · net 1,200`, 760, y + 60, 32, { color: INK, align: 'center', wt: 800, fam: 'JBMono' });
    g.strokeStyle = RED; g.lineWidth = 4; rr(g, 840, y + 30, 112, 60, 8); g.stroke(); g.restore(); });
  g.restore();
}
function sumCard(g, t) {   // fix: sum the items + code
  const a = at(C.s6 + 0.3, 0.5)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2);
  const code = ['SELECT vbak~vbeln,', '       SUM( vbap~netwr ) AS net', '  FROM vbak INNER JOIN vbap', '    ON vbap~vbeln = vbak~vbeln', '  GROUP BY vbak~vbeln', '  INTO TABLE @DATA(lt_net).'];
  lift(g, 14, 0.45); g.fillStyle = '#0E1013'; rr(g, 60, 560, 960, 400, 16); g.fill(); flat(g); g.strokeStyle = GRN; g.lineWidth = 4; rr(g, 60, 560, 960, 400, 16); g.stroke();
  code.forEach((l, i) => { const k = at(C.sumW + i * 0.12, 0.3)(t); if (k <= 0) return; g.save(); g.globalAlpha = k; txt(g, l, 100, 620 + i * 58, 31, { color: i === 1 ? GRN : SLIP, wt: 700, fam: 'JBMono' }); g.restore(); });
  const k2 = at(C.addW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(69,212,131,0.14)'; rr(g, 60, 990, 960, 130, 14); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    txt(g, '700 + 500 = Rs 1,200  ✓', CX, 1055, 50, { color: SLIP, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
  const k3 = at(C.va03W, 0.5)(t); if (k3 > 0) clip(g, CX, 1235, 'Check one order by hand', 'compare with VA03', k3);
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = CYAN; rr(g, 50, 540, 980, 740, 20); g.fill(); flat(g); g.fillStyle = GRAPH; rr(g, 64, 554, 952, 712, 14); g.fill();
  txt(g, 'SENIOR BONUS', CX, 605, 30, { color: CYAN, align: 'center', wt: 900, ls: 4 }); txt(g, 'Cancelled dishes stay on the bill', CX, 670, 46, { color: SLIP, align: 'center', wt: 900 });
  const rows = [['10', 'Paneer tikka', '700', ''], ['20', 'Dal makhani', '500', ''], ['30', 'Lassi', '150', '02']];
  txt(g, 'item  dish            net   ABGRU', 110, 760, 28, { color: STEEL, wt: 700, fam: 'JBMono' });
  rows.forEach((r, i) => { const kk = at(C.rejW + i * 0.25, 0.4)(t); if (kk <= 0) return; const y = 830 + i * 90; g.save(); g.globalAlpha = clamp(kk * 2);
    const rej = !!r[3]; g.fillStyle = rej ? 'rgba(255,90,82,0.18)' : 'rgba(246,243,234,0.06)'; rr(g, 100, y - 38, 880, 76, 8); g.fill();
    txt(g, `${r[0]}    ${r[1].padEnd(14)}  ${r[2].padStart(3)}    ${r[3] || '—'}`, 120, y, 32, { color: rej ? RED : SLIP, wt: 700, fam: 'JBMono' }); g.restore(); });
  const k2 = at(C.filtW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(79,216,255,0.12)'; rr(g, 100, 1110, 880, 120, 10); g.fill(); g.strokeStyle = CYAN; g.lineWidth = 4; g.stroke();
    txt(g, 'ABGRU = reason for rejection', CX, 1150, 32, { color: CYAN, align: 'center', wt: 900 }); txt(g, 'filled = cancelled line: leave it out', CX, 1198, 30, { color: SLIP, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: CALC, y: -420, dolly: -0.05, rot: 0.01 }], [C.s2, { x: CALC, y: -440, dolly: -0.42 }, 'o'], [C.s3 - 0.1, { x: CALC, y: -440, dolly: -0.45 }, 'lin'],
    [C.s3 + 1.3, { x: TABLE, y: -140, dolly: -0.1, rot: -0.006 }, 'io'], [C.s4 - 0.1, { x: TABLE + 40, y: -140, dolly: -0.2 }, 'lin'],
    [C.s4 + 1.3, { x: PRINTER, y: -560, dolly: -0.35, rot: 0 }, 'io'], [C.s5 - 0.1, { x: PRINTER, y: -640, dolly: -0.25 }, 'io'],
    [C.s5 + 1.3, { x: KITCHEN, y: -560, dolly: 0.05, rot: 0.007 }, 'i'], [C.s6 - 0.1, { x: KITCHEN, y: -560, dolly: -0.1 }, 'lin'],
    [C.s6 + 1.3, { x: CASH, y: -300, dolly: -0.3, rot: 0 }, 'io'], [C.s7 - 0.1, { x: CASH, y: -300, dolly: -0.2 }, 'lin'],
    [C.s8 - 0.1, { x: CASH - 60, y: -320, dolly: -0.05 }, 'lin'], [C.end, { x: 1400, y: -300, dolly: -1.3 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0C0D10'); bg.addColorStop(1, GRAPH2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,200,130,0.12)' });
  layer(g, cam, 2.3, g2 => { g2.fillStyle = '#1C1F24'; g2.fillRect(-6000, -2000, 14000, 2400); g2.fillStyle = 'rgba(255,181,71,0.08)';
    for (let x = -5000; x < 8000; x += 520) { rr(g2, x, -900, 300, 420, 12); g2.fill(); } txt(g2, 'SHER-E-PUNJAB DHABA', 1400, -1300, 120, { color: 'rgba(255,181,71,0.22)', align: 'center', wt: 900, ls: 20 }); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { room(g2, t);
    calculator(g2, CALC, t, t < C.s8 ? 2400 : 1200, 0);
    diningTable(g2, TABLE);
    actor(g2, TABLE - 300, FLOOR - 160, 1.3, t, 'boss', SEED() + 'iv', { pose: t > C.s3 && t < C.s3 + 2.4 ? 'point' : 'cross', mood: 'smug', look: 1, talk: t < 3.3 || (t > C.s3 && t < C.s3 + 2.4) });
    actor(g2, TABLE + 300, FLOOR - 160, 1.25, t, 'dev', SEED() + 'dv', { pose: t > C.s4 ? 'facepalm' : 'shrug', mood: t > C.s4 ? 'sweat' : 'think', look: -1 });
    printer(g2, PRINTER, t, seg(t, C.s4 + 1.0, C.s4 + 4.5)); tickets(g2, KITCHEN, t, at(C.s5 + 0.8, 1.2)(t)); cashCounter(g2, CASH, t);
    actor(g2, CASH + 260, FLOOR - 160, 1.2, t, 'accountant', SEED() + 'cs', { pose: t > C.s6 + 2 ? 'type' : 'wave', mood: 'happy', look: -1 });
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(255,255,255,0.04)'; for (let x = -3000; x < 7000; x += 1100) { g2.beginPath(); g2.arc(x, -200, 140, 0, TAU); g2.fill(); } }, { dof: 1 });   // near steam / bokeh
  // ───── screen layer ─────
  bigLine(g, t);
  if (t < 2.0) {}
  else if (t < C.s3) receipt(g, ['Don\'t skip the end:', 'one field hides cancelled lines'], 350, 56, t, Math.max(2.0, C.s2), ['cancelled']);
  else if (t < C.s4) { receipt(g, ['"Order 4711 is', 'Rs 1,200, not 2,400"'], 350, 66, t, C.s3, ['1200']);
    clip(g, CX, 1235, 'Table total printed on every dish', 'a dhaba bill', at(C.billW)(t)); }
  else if (t < C.s5) { receipt(g, ['2 items =', '2 rows'], 360, 80, t, C.s4, ['rows']); fanout(g, t);
    clip(g, CX, 1235, `Sum: ${fmt(lerp(1200, 2400, seg(t, C.sumBW, C.sumBW + 1.4)))}`, 'SUM( vbak~netwr ) after the join', at(C.sumBW - 0.2)(t)); }
  else if (t < C.s6) { receipt(g, ['Not saved twice.', 'Repeated.'], 360, 76, t, C.s5, ['repeated']); tornSlip(g, t);
    clip(g, CX, 1100, 'The join repeats the header per item', 'join fan-out', at(C.fanTW)(t));
    if (t > C.neverW) { const k = at(C.neverW, 0.4)(t); g.save(); g.globalAlpha = clamp(k * 2); g.fillStyle = 'rgba(255,90,82,0.16)'; rr(g, 90, 1200, 900, 100, 14); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
      txt(g, 'never sum a header field after the join', CX, 1250, 36, { color: SLIP, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s7) { receipt(g, ['Sum at the', 'right level'], 360, 76, t, C.s6, ['right']); sumCard(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.75 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = GRAPH; g.fillRect(0, 560, W, 760); g.restore(); receipt(g, ['Header values repeat,', 'so sum the items'], 360, 62, t, C.s8, ['items']);
    clip(g, CX, 1000, 'Comment INTERVIEW', '25 free S/4HANA interview questions in your DMs', at(C.cmW - 0.1)(t));
    followChip(g, 1225, 'Question 35 of 100 · follow for #36', at(C.flW - 0.1)(t), { bg: SLIP, fg: INK, icon: CYAN, px: 31 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #35', { bg: 'rgba(23,25,29,0.88)', fg: SLIP, dot: CYAN, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: CYAN, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.billW = Math.max(s.t0 + 2.5, K(s, 'dhaba', 0.6)); return [['pop', s.t0 + 0.1], ['tick', C.billW]]; }),
  break: S(4, s => { C.fanW = Math.max(s.t0 + 1.6, K(s, 'two', 0.35)); C.sumBW = Math.max(C.fanW + 1.6, K(s, 'sum', 0.7, C.fanW)); return [['tick', C.fanW], ['error', C.sumBW]]; }),
  term: S(5, s => { C.notW = Math.max(s.t0 + 1.4, K(s, 'isn', 0.2)); C.fanTW = Math.max(C.notW + 1.4, K(s, 'called', 0.5, C.notW)); C.neverW = Math.max(C.fanTW + 1.4, K(s, 'never', 0.8, C.fanTW)); return [['snap', C.notW], ['land', C.fanTW], ['tick', C.neverW]]; }),
  fix: S(6, s => { C.sumW = Math.max(s.t0 + 1.0, K(s, 'item', 0.2)); C.addW = Math.max(C.sumW + 1.6, K(s, 'seven', 0.4, C.sumW)); C.va03W = Math.max(C.addW + 1.6, K(s, 'check', 0.8, C.addW)); return [['tick', C.sumW], ['land', C.addW], ['tick', C.va03W]]; }),
  bonus: S(7, s => { C.rejW = Math.max(s.t0 + 1.0, K(s, 'rejected', 0.2)); C.filtW = Math.max(C.rejW + 1.6, K(s, 'reason', 0.55, C.rejW)); return [['land', s.t0 + 0.1], ['tick', C.rejW], ['tick', C.filtW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
