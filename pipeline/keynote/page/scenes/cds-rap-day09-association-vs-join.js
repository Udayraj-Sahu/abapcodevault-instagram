// CDS & RAP Mastery Day 9: association vs JOIN (cinematic engine, 20 Dec 2026)
// CREATIVE DIRECTION: "The telephone switchboard". A 1950s telephone exchange at night: walnut switchboard wall, brass
// jacks, pink lamps, cloth patch cords. A JOIN is a patch cord that is ALWAYS plugged in: every call (every read of the
// order view) also rings the customer line, and an odometer counts the wasted customer lookups. An ASSOCIATION is a
// speed-dial button: the link is saved, but the line is rung only when someone presses it (uses the path). One long wall
// the camera travels along: board (hook / break) -> phone desk on the left (analogy: conference call vs speed dial) ->
// back to the board (the cord is yanked out, a speed-dial button "_Customer" appears) -> compare bay (two mini boards,
// two odometers) -> path card (CDS _Customer.CustomerName: the cord plugs in only now) -> ABAP SQL card
// (\_customer-customername) -> trap bay (path inside the base view = every app's cord plugged again; expose _Customer).
// Motion: headline = words switch on one by one like switchboard LAMPS (dark glass -> lit); wrong = the always-plugged
// cord is YANKED out with a spark and whips off; entrance = cards slide along the brass RAIL and drop onto a clip;
// emphasis = a pink LAMP RING pulses around the key token; labels = engraved BRASS NAME PLATES; numbers = a mechanical
// ODOMETER rolls digit by digit.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const PLUM = '#24142C', PLUM2 = '#311B3B', WAL = '#4A2C1E', WAL2 = '#5B3826', BRASS = '#C9A45C', BRASS2 = '#EBCF8E', PINK = '#FF5FA2', CRM = '#F2E9D8', INK = '#1B1620', GRN = '#3FD58A', RED = '#E5484D', CORD = '#E25A8E';
const C = {}, TAU = Math.PI * 2;
const FL = 430, DESK = -1600, BAY = 1550, PATHX = 2950, SQLX = 4200, TRAP = 5450;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'sw';
const ei2 = x => x * x;

// ───────── world ─────────
function wall(g) { g.fillStyle = PLUM; g.fillRect(-3200, -2200, 10400, FL + 2200); g.fillStyle = 'rgba(255,95,162,0.04)'; for (let x = -3200; x < 7200; x += 300) g.fillRect(x, -2200, 140, FL + 2200);
  g.fillStyle = '#1A0F20'; g.fillRect(-3200, FL, 10400, 1200); g.fillStyle = 'rgba(235,207,142,0.12)'; g.fillRect(-3200, FL, 10400, 10); }
function board(g, x, w, h, title) {   // walnut switchboard panel with a brass rail
  lift(g, 18, 0.45); g.fillStyle = WAL; rr(g, x - w / 2, -h, w, h + 40, 18); g.fill(); flat(g);
  g.strokeStyle = WAL2; g.lineWidth = 3; for (let y = -h + 30; y < 30; y += 38) { g.beginPath(); g.moveTo(x - w / 2 + 12, y); g.bezierCurveTo(x - w / 6, y + 8, x + w / 6, y - 8, x + w / 2 - 12, y + 3); g.stroke(); }
  g.fillStyle = BRASS; g.fillRect(x - w / 2, -h, w, 14); g.fillRect(x - w / 2, 26, w, 14);
  if (title) { g.fillStyle = '#2A1810'; rr(g, x - 300, -h + 40, 600, 70, 10); g.fill(); txt(g, title, x, -h + 76, 32, { color: BRASS2, align: 'center', wt: 900, fam: 'JBMono' }); } }
function jack(g, x, y, plain, term, lit) {   // brass ring jack + lamp above + engraved plate below
  const on = lit > 0; g.fillStyle = on ? PINK : '#4A2236'; g.beginPath(); g.arc(x, y - 110, 30, 0, TAU); g.fill();
  if (on) { const gr = g.createRadialGradient(x, y - 110, 6, x, y - 110, 130); gr.addColorStop(0, `rgba(255,95,162,${0.55 * lit})`); gr.addColorStop(1, 'rgba(255,95,162,0)'); g.fillStyle = gr; g.fillRect(x - 130, y - 240, 260, 260); }
  g.fillStyle = BRASS; g.beginPath(); g.arc(x, y, 44, 0, TAU); g.fill(); g.fillStyle = '#120A0E'; g.beginPath(); g.arc(x, y, 22, 0, TAU); g.fill();
  plate(g, x, y + 110, plain, term, 1, 0); }
function plate(g, x, y, plain, term, a, rot = 0, w0) {   // engraved brass name plate: plain words big, term small
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 2.5); g.font = '900 34px InterTight'; const w = w0 || Math.max(g.measureText(plain).width, term.length * 15) + 70;
  lift(g, 6, 0.4); const gr = g.createLinearGradient(0, -46, 0, 46); gr.addColorStop(0, BRASS2); gr.addColorStop(1, BRASS); g.fillStyle = gr; rr(g, -w / 2, -46, w, 92, 8); g.fill(); flat(g);
  g.fillStyle = '#6E5428'; [[-w / 2 + 14, 0], [w / 2 - 14, 0]].forEach(([sx, sy]) => { g.beginPath(); g.arc(sx, sy, 5, 0, TAU); g.fill(); });
  txt(g, plain, 0, -12, 34, { color: '#2A1C0C', align: 'center', wt: 900 }); txt(g, term, 0, 26, 22, { color: '#6B3A50', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function cord(g, x1, y1, x2, y2, k, col = CORD, sag = 220) {   // cloth patch cord drawn from plug 1 toward plug 2 (k = progress)
  if (k <= 0) return; const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + sag; const N = 40, n = Math.round(N * clamp(k));
  g.save(); g.strokeStyle = col; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i <= n; i++) { const u = i / N, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u; const px = a * x1 + b * mx + c * x2, py = a * y1 + b * my + c * y2; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 4; g.stroke(); g.restore();
  plug(g, x1, y1); if (k >= 1) plug(g, x2, y2); }
function plug(g, x, y) { g.fillStyle = BRASS2; rr(g, x - 16, y - 34, 32, 50, 6); g.fill(); g.fillStyle = '#2A1810'; rr(g, x - 20, y + 10, 40, 30, 8); g.fill(); }
function odometer(g, x, y, val, label, col = PINK) {   // mechanical counter: digits roll
  const s = Math.floor(val).toLocaleString('en-IN'), w = 46 * s.length + 60; lift(g, 10, 0.4); g.fillStyle = '#120A0E'; rr(g, x - w / 2, y - 50, w, 100, 12); g.fill(); flat(g);
  const frac = val % 1; [...s].forEach((ch, i) => { const cx = x - w / 2 + 30 + i * 46 + 23; if (ch === ',') { txt(g, ',', cx, y + 10, 40, { color: '#8A7A6A', align: 'center', wt: 900, fam: 'JBMono' }); return; }
    g.fillStyle = '#F2E9D8'; rr(g, cx - 20, y - 38, 40, 76, 5); g.fill(); g.save(); g.beginPath(); g.rect(cx - 20, y - 38, 40, 76); g.clip();
    const roll = i === s.length - 1 ? frac : 0; txt(g, ch, cx, y - roll * 70, 46, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); });
  txt(g, label, x, y + 82, 26, { color: col, align: 'center', wt: 900 }); }
const KW = /^(define|view|entity|as|select|from|key|association|to|on|SELECT|FROM|FIELDS|INTO|TABLE|AS)$/;
function codeCard(g, x, y, title, lines, o = {}) {   // cream code card hanging from a brass rail clip
  const w = o.w || 820, h = 110 + lines.length * 56; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  g.fillStyle = BRASS; g.fillRect(-60, -h / 2 - 40, 120, 30); lift(g, 14, 0.45); g.fillStyle = CRM; rr(g, -w / 2, -h / 2, w, h, 12); g.fill(); flat(g);
  g.fillStyle = PLUM2; rr(g, -w / 2, -h / 2, w, 62, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, title, -w / 2 + 26, -h / 2 + 32, 26, { color: BRASS2, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 100 + i * 56; let xx = -w / 2 + 34; g.font = `700 ${o.px || 30}px JBMono`;
    const hot = o.hot && o.hot(i); const strike = o.strike && o.strike(i);
    if (hot) { const k = hot; g.fillStyle = `rgba(255,95,162,${0.22 * k})`; rr(g, xx - 12, yy - 26, g.measureText(l).width + 24, 52, 10); g.fill(); g.strokeStyle = `rgba(255,95,162,${0.9 * k * (0.7 + 0.3 * Math.sin(o.t * 6))})`; g.lineWidth = 4; g.stroke(); }
    l.split(/(\s+)/).forEach(tk => { const kw = KW.test(tk.replace(/[{},.]/g, '')); const col = tk.includes('_Customer') || tk.includes('\\_customer') ? '#B02D6E' : kw ? '#2C5BB8' : INK; txt(g, tk, xx, yy, o.px || 30, { color: col, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; });
    if (strike) { g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(-w / 2 + 24, yy); g.lineTo(-w / 2 + 34 + strike * (g.measureText(l).width + 20), yy); g.stroke(); } });
  g.restore(); }
function spark(g, x, y, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = BRASS2; g.lineWidth = 6; for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + 0.3, r0 = 20 + k * 40, r1 = 50 + k * 140; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } g.restore(); }
function phone(g, x, y, kind, t, ring) {   // old desk telephone; conference = 5 handsets ringing; speed = one big button
  lift(g, 12, 0.45); g.fillStyle = '#1C1016'; rr(g, x - 170, y - 60, 340, 160, 40); g.fill(); flat(g); g.fillStyle = '#2C1A24'; rr(g, x - 190, y - 130, 380, 70, 35); g.fill();
  if (kind === 'conf') { for (let i = 0; i < 5; i++) { const a = -2.4 + i * 0.55, rx = x + Math.cos(a) * 300, ry = y - 120 + Math.sin(a) * 200, sh = ring ? Math.sin(t * 40 + i) * 6 : 0;
      g.save(); g.translate(rx + sh, ry); g.fillStyle = ring ? PINK : '#5A3A4A'; rr(g, -40, -16, 80, 32, 14); g.fill(); g.restore(); g.strokeStyle = 'rgba(255,95,162,0.4)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - 60); g.lineTo(rx, ry); g.stroke(); }
    txt(g, '5 lines', x, y + 30, 34, { color: CRM, align: 'center', wt: 900 }); }
  else { const pr = ring; g.fillStyle = pr ? PINK : '#7A3A58'; g.beginPath(); g.arc(x, y + 20, 56 - pr * 6, 0, TAU); g.fill(); txt(g, '1', x, y + 22, 50, { color: '#fff', align: 'center', wt: 900 });
    if (pr) { const gr = g.createRadialGradient(x, y + 20, 10, x, y + 20, 160); gr.addColorStop(0, 'rgba(255,95,162,0.45)'); gr.addColorStop(1, 'rgba(255,95,162,0)'); g.fillStyle = gr; g.fillRect(x - 160, y - 140, 320, 320); } } }
function speedBtn(g, x, y, a, pressed) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = back(clamp(a * 1.4), 1.4); g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#2A1810'; rr(g, -120, -120, 240, 240, 30); g.fill(); g.fillStyle = pressed ? PINK : '#8C3A62'; g.beginPath(); g.arc(0, -10, 70 - (pressed ? 6 : 0), 0, TAU); g.fill();
  txt(g, '_Customer', 0, -10, 30, { color: '#fff', align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'saved link', 0, 92, 24, { color: BRASS2, align: 'center', wt: 800 }); g.restore(); }
function app(g, x, y, name, plugged, col) { lift(g, 8, 0.4); g.fillStyle = '#1C1016'; rr(g, x - 110, y - 70, 220, 140, 16); g.fill(); flat(g); txt(g, name, x, y - 20, 28, { color: CRM, align: 'center', wt: 900 });
  g.fillStyle = plugged ? col : '#4A2236'; g.beginPath(); g.arc(x, y + 34, 16, 0, TAU); g.fill(); }

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // words switch on one by one like switchboard lamps
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.18, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 46, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(20,10,18,0.9)'; rr(g, x0, y0, bw, bh, 16); g.fill(); g.strokeStyle = 'rgba(201,164,92,0.6)'; g.lineWidth = 3; g.stroke();
  let n = 0; lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; l.split(' ').forEach(w => { const k = seg(t, t0 + n * 0.09, t0 + n * 0.09 + 0.16); n++; const on = hot.includes(w.replace(/[^\w$]/g, '').toLowerCase());
      const ww = g.measureText(w).width, yy = y0 + 23 + lh * (i + 0.5); if (k > 0) { const gr = g.createRadialGradient(x + ww / 2, yy, 4, x + ww / 2, yy, ww * 0.8); gr.addColorStop(0, `rgba(255,${on ? 95 : 210},${on ? 162 : 150},${0.28 * k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 20, yy - lh / 2, ww + 40, lh); }
      txt(g, w, x, yy, size, { color: k <= 0 ? '#3A2A34' : on ? PINK : CRM, wt: 900 }); g.globalAlpha = 1; x += g.measureText(w + ' ').width; }); }); g.restore(); }
function bubble(g, x, y, s, a, w = 760, tail = -1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) {   // without (red) vs with (green) strip
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(20,10,18,0.92)'; rr(g, x - 235, y - 70, 470, 140, 16); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 24 + i * 48, i ? 26 : 34, { color: i ? CRM : col, align: 'center', wt: 900 })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -260, dolly: 0.12, rot: -0.01 }], [C.s2 - 0.25, { x: 0, y: -260, dolly: 0.02, rot: 0 }, 'lin'],
    [C.s2 + 1.0, { x: DESK, y: -200, dolly: -0.1 }, 'io'], [C.s3 - 0.25, { x: DESK + 60, y: -200, dolly: -0.06 }, 'lin'],
    [C.s3 + 0.9, { x: 0, y: -240, dolly: -0.12 }, 'o'], [C.s4 - 0.2, { x: 0, y: -240, dolly: -0.02 }, 'lin'],
    [C.s4 + 0.6, { x: 60, y: -200, dolly: 0.08, rot: 0.012 }, 'i'], [C.s5 - 0.2, { x: 60, y: -200, dolly: 0.1, rot: 0.012 }, 'lin'],
    [C.s5 + 1.1, { x: BAY, y: -300, dolly: -0.45, rot: 0 }, 'io'], [C.s6 - 0.2, { x: BAY, y: -300, dolly: -0.43 }, 'lin'],
    [C.s6 + 1.0, { x: PATHX, y: -320, dolly: 0.05 }, 'io'], [C.s7 - 0.2, { x: PATHX, y: -300, dolly: 0.1 }, 'lin'],
    [C.s7 + 0.9, { x: SQLX, y: -420, dolly: 0.08, rot: -0.01 }, 'o'], [C.s8 - 0.2, { x: SQLX, y: -400, dolly: 0.12, rot: -0.01 }, 'lin'],
    [C.s8 + 1.2, { x: TRAP, y: -300, dolly: -0.18, rot: 0 }, 'io'], [C.s9 - 0.2, { x: TRAP, y: -300, dolly: -0.16 }, 'lin'],
    [C.s9 + 1.8, { x: 2700, y: -500, dolly: -0.95 }, 'io'], [C.end, { x: 2700, y: -520, dolly: -1.0 }]];
  const cam = camAt(keys, t);
  g.fillStyle = PLUM; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 220, r: 1500, warm: 'rgba(255,200,170,0.12)' });
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#1E1024'; g2.fillRect(-4000, -2600, 12000, 3200); g2.strokeStyle = 'rgba(235,207,142,0.08)'; g2.lineWidth = 3; for (let y = -2600; y < 600; y += 160) { g2.beginPath(); g2.moveTo(-4000, y); g2.lineTo(8000, y); g2.stroke(); } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { wall(g2);
    // ── board: ZI_SalesOrder with the orders jack and the customer jack
    board(g2, 0, 900, 900, 'ZI_SalesOrder');
    const pulled = seg(t, C.yankW, C.yankW + 0.5), lookups = t < C.s2 ? 2400 + t * 9000 : t < C.yankW ? lerp(9000, 100000, ei2(seg(t, C.lakhW - 1.2, C.lakhW + 0.4))) : 100000;
    const ringC = t < C.yankW && Math.floor(t * 6) % 2 === 0;
    jack(g2, -230, -420, 'Orders', 'VBAK', 1); jack(g2, 230, -420, 'Customer', 'KNA1', ringC ? 1 : t > C.s7 && t < C.s8 && t > C.pathW ? 0.6 : 0);
    if (t < C.yankW + 0.6) { if (pulled <= 0) cord(g2, -230, -420, 230, -420, 1, CORD, 160);
      else { const px2 = lerp(230, 900, eio(pulled)), py2 = lerp(-420, -1300, eio(pulled)); cord(g2, -230, -420, px2, py2, 1, CORD, lerp(160, -100, pulled)); spark(g2, 230, -420, seg(t, C.yankW, C.yankW + 0.45)); } }
    odometer(g2, 0, -40, lookups, 'customer lookups', t < C.yankW ? RED : '#8A7A6A');
    speedBtn(g2, 230, -170 - 130, t > C.termW ? seg(t, C.termW, C.termW + 0.5) : 0, false);
    // ── phone desk (analogy)
    lift(g2, 12, 0.45); g2.fillStyle = WAL; g2.fillRect(DESK - 520, 120, 1040, 34); flat(g2); g2.fillStyle = '#2A1810'; g2.fillRect(DESK - 490, 154, 30, FL - 154); g2.fillRect(DESK + 460, 154, 30, FL - 154);
    phone(g2, DESK - 330, 40, 'conf', t, t > C.confW && t < C.s3 + 0.5); phone(g2, DESK + 170, 40, 'speed', t, t > C.dialW && t < C.dialW + 0.5);
    plate(g2, DESK - 330, -470, 'Rings everyone', 'conference call = JOIN', t > C.confW ? seg(t, C.confW, C.confW + 0.4) : 0, -0.02); plate(g2, DESK + 170, -470, 'Rings on press', 'speed dial = association', t > C.dialW ? seg(t, C.dialW - 0.2, C.dialW + 0.3) : 0, 0.02);
    // ── compare bay: two mini boards
    [[BAY - 420, 'JOIN', 1], [BAY + 420, 'ASSOCIATION', 0]].forEach(([x, name, isJoin]) => { board(g2, x, 640, 760, name);
      const k = t > C.s6 ? seg(t, isJoin ? C.withoutW : C.withW, (isJoin ? C.withoutW : C.withW) + 1.6) : 0;
      jack(g2, x - 150, -380, 'Orders', 'VBAK', k > 0 ? 1 : 0); jack(g2, x + 150, -380, 'Customer', 'KNA1', isJoin && k > 0 && Math.floor(t * 6) % 2 === 0 ? 1 : 0);
      if (isJoin) cord(g2, x - 150, -380, x + 150, -380, 1, CORD, 140); else plug(g2, x + 150, -120);
      odometer(g2, x, -40, isJoin ? 100000 * ei2(k) : 0, isJoin ? 'customer reads' : 'customer reads', isJoin ? RED : GRN); });
    // ── path card (CDS) + its mini jack pair: the cord plugs in only when the path is used
    const pk = t > C.pathW ? seg(t, C.pathW, C.pathW + 0.9) : 0, slideIn = x => lerp(x + 1600, x, eo(clamp(x)));
    codeCard(g2, PATHX, -560, 'CONSUMER VIEW', ['define view entity ZC_Orders', '  as select from ZI_SalesOrder', '{ key SalesOrder,', '  _Customer.CustomerName }'], { t, hot: i => i === 3 && t > C.pathW ? seg(t, C.pathW, C.pathW + 0.4) : 0 });
    jack(g2, PATHX - 200, -10, 'Orders', 'ZI_SalesOrder', 1); jack(g2, PATHX + 200, -10, 'Customer', 'ZI_Customer', pk >= 1 ? 1 : 0); cord(g2, PATHX - 200, -10, PATHX + 200, -10, pk, CORD, 140);
    // ── ABAP SQL card
    codeCard(g2, SQLX, -520, 'REPORT CODE · ABAP SQL', ['SELECT FROM zi_salesorder', '  FIELDS salesorder,', '    \\_customer-customername AS name', '  INTO TABLE @DATA(lt_orders).'], { t, w: 860, px: 29, hot: i => i === 2 && t > C.slashW ? seg(t, C.slashW, C.slashW + 0.4) : 0 });
    if (t > C.slashW) { g2.save(); g2.globalAlpha = seg(t, C.slashW + 0.3, C.slashW + 0.7); plate(g2, SQLX - 210, 40, 'Backslash starts it', '\\_customer', 1, -0.02); plate(g2, SQLX + 230, 40, 'Dash, not a dot', '-customername', 1, 0.02); g2.restore(); }
    // ── trap bay: the base view with the path written inside
    const fix = t > C.exposeW ? seg(t, C.exposeW, C.exposeW + 0.6) : 0;
    codeCard(g2, TRAP, -640, 'BASE VIEW ZI_SalesOrder', ['{ key vbeln as SalesOrder,', '  _Customer.CustomerName,', '  _Customer }'], { t, w: 760, hot: i => (i === 1 && t > C.baseW && fix <= 0 ? 1 : 0) || (i === 2 && fix > 0 ? fix : 0), strike: i => i === 1 ? fix : 0 });
    ['Fiori app', 'Report', 'API'].forEach((nm, i) => { const x = TRAP - 330 + i * 330, y = -80, plugged = t > C.baseW && (fix <= 0 || (i === 0 && fix >= 1)); app(g2, x, y, nm, plugged, plugged && fix <= 0 ? RED : GRN);
      if (plugged) cord(g2, x, y + 34, x + 40, 260, 1, fix > 0 ? GRN : RED, 60); });
    // ── fresher (asker) beside the board
    const pose = t < C.s3 ? 'point' : t > C.s9 ? 'cheer' : t > C.s4 && t < C.s5 ? 'stand' : 'shrug', mood = t < C.s3 ? 'think' : t < C.yankW ? 'sweat' : t > C.s9 ? 'happy' : 'neutral';
    actor(g2, t < C.s3 + 0.6 ? DESK + 520 : -720, FL - 170, 1.3, t, 'intern', SEED(), { pose, mood, look: t < C.s3 + 0.6 ? -1 : 1 });
  });
  layer(g, cam, 0.6, g2 => { g2.strokeStyle = 'rgba(226,90,142,0.55)'; g2.lineWidth = 26; g2.lineCap = 'round'; [[-900, 1200], [1800, 1300], [4600, 1250]].forEach(([x, y]) => { g2.beginPath(); g2.moveTo(x - 600, y + 400); g2.bezierCurveTo(x - 200, y - 200, x + 200, y - 200, x + 600, y + 400); g2.stroke(); }); }, { dof: 0.7 });   // foreground cords, blurred
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['Stop paying for joins', 'nobody uses'], 240, 76, t, -1, ['joins']);
  else if (t < C.s3) { headline(g, ['Why not just', 'write a join?'], 240, 76, t, C.s2, ['join']); bubble(g, CX + 60, 610, 'Why not just write a join?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 720, -1); }
  else if (t < C.s4) { headline(g, ['A join rings', 'every time'], 240, 78, t, C.s3, ['every']); plate(g, CX, 1500, 'Customer table read on every query', 'JOIN in the view', seg(t, C.lakhW - 0.6, C.lakhW - 0.1), -0.01); }
  else if (t < C.s5) { headline(g, ['A saved link,', 'used on demand'], 240, 76, t, C.s4, ['saved', 'demand']); plate(g, CX, 1500, 'Runs only when someone uses it', 'association = lazy join', seg(t, C.termW - 0.1, C.termW + 0.4), 0.01); }
  else if (t < C.s6) { headline(g, ['Without vs with'], 260, 80, t, C.s5, ['with']); vs(g, 1480, seg(t, C.withoutW - 0.2, C.withoutW + 0.4), ['JOIN', 'every query pays'], ['ASSOCIATION', 'reads only VBAK']); }
  else if (t < C.s7) { headline(g, ['Follow the path'], 260, 80, t, C.s6, ['path']); plate(g, CX, 1500, 'The join is added only now', '_Customer.CustomerName', seg(t, C.pathW + 0.2, C.pathW + 0.6), -0.01); }
  else if (t < C.s8) { headline(g, ['In report code'], 260, 80, t, C.s7, ['report']); }
  else if (t < C.s9) { headline(g, ['The trap:', 'path in the base view'], 240, 74, t, C.s8, ['trap', 'base']); plate(g, CX, 1500, 'Expose it, let each app decide', '_Customer at the end', seg(t, C.exposeW, C.exposeW + 0.4), 0.01); }
  else { headline(g, ['JOIN: always runs', 'Association: on demand'], 240, 70, t, C.s9, ['always', 'demand']);
    chip(g, 1180, 'Which symbol starts a path? Comment it', seg(t, C.cmW - 0.1, C.cmW + 0.4), PINK, '#fff', 32);
    chip(g, 1290, 'Day 10 tomorrow 10 AM: cardinality + $projection', seg(t, C.nextW - 0.1, C.nextW + 0.4), CRM, INK, 27); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.confW = K(s, 'conference', 0.45); C.dialW = Math.max(C.confW + 1.2, K(s, 'speed', 0.75, C.confW)); return [['pop', s.t0 + 0.2], ['ping', C.confW], ['tick', C.dialW]]; }),
  join: S(3, s => { C.lakhW = Math.max(s.t0 + 2.5, K(s, 'lakh', 0.8)); return [['tick', s.t0 + 0.3], ['error', C.lakhW]]; }),
  term: S(4, s => { C.yankW = s.t0 + 0.25; C.termW = Math.max(C.yankW + 0.9, K(s, 'association', 0.55)); return [['snap', C.yankW], ['land', C.termW]]; }),
  compare: S(5, s => { C.withoutW = K(s, 'without', 0.15); C.withW = Math.max(C.withoutW + 1.5, K(s, 'with', 0.55, C.withoutW + 0.6)); return [['error', C.withoutW + 0.8], ['tick', C.withW]]; }),
  path: S(6, s => { C.pathW = K(s, 'path', 0.3); return [['snap', C.pathW], ['land', C.pathW + 0.9]]; }),
  abap: S(7, s => { C.slashW = K(s, 'backslash', 0.35); return [['tick', s.t0 + 0.3], ['snap', C.slashW]]; }),
  trap: S(8, s => { C.baseW = K(s, 'base', 0.25); C.exposeW = Math.max(C.baseW + 1.5, K(s, 'expose', 0.65, C.baseW)); return [['error', C.baseW + 0.2], ['tick', C.exposeW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.nextW = Math.max(C.cmW + 0.8, K(s, 'ten', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
