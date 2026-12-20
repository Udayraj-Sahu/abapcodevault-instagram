// Interview: SAP memory vs ABAP memory (cinematic engine, 21 Dec 2026)
// CREATIVE DIRECTION: "The night hotel". SAP memory = the guest's KEY CARD: it belongs to the guest (the user), opens
// every door on every floor (every window of the logon) until check-out (log off), but holds one short value.
// ABAP memory = a ROOM SERVICE TROLLEY: carries big loads (a whole internal table) from room to room along ONE corridor
// (one window's call chain: SUBMIT / CALL TRANSACTION) and never reaches another floor (another window).
// One continuous world the camera travels through: reception (hook / wrong, interviewer behind the desk) -> concierge
// display (term: key card vs trolley on rising platforms) -> hotel cut-away, floor 1 = WINDOW 1, floor 2 = WINDOW 2
// (1: key card flies from VA01 to VA03 and fills the order field; 2: trolley EXPORT -> SUBMIT -> IMPORT along floor 1;
// 3: window 2 IMPORT gets 0 rows, the trolley is stopped at the service lift) -> luggage room scale (4: one value vs a
// whole table) -> rooftop notice board (hire: SHARED MEMORY for other users) -> pull-back over the hotel.
// Motion: headline = brushed-steel ELEVATOR DOORS slide apart; wrong = answer card sucked up a PNEUMATIC TUBE; entrance =
// objects RISE on small elevator platforms; emphasis = card-reader LED STRIP sweeps green under the token; labels = white
// ENAMEL DOOR PLATES with a blue corner tab; numbers = a vintage FLOOR-INDICATOR DIAL needle swings to 1-4.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const NIGHT = '#0B1424', NIGHT2 = '#16233D', BLUE = '#7CB8FF', GOLD = '#D9B45A', GOLD2 = '#F0D58C', CARPET = '#6A1F2F', CRM = '#F1EBDD', INK = '#0E1420', RED = '#E5484D', GRN = '#3FD58A', STEEL = '#9AA4B2', WOOD = '#3B2A22';
const C = {}, TAU = Math.PI * 2;
const GR = 300, F1C = -120, F2F = -160, F2C = -580, ROOF = -620;          // floor 1: -120..300, floor 2: -580..-160
const CON = 1300, HX0 = 2100, HX1 = 5000, LUG = 6250;
const D_VA01 = 2450, D_REP = 3150, D_DET = 3850, D_VA03 = 2450, D_AUD = 3850, LIFT = 4650;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'ht';

// ───────── world ─────────
function street(g) { g.fillStyle = NIGHT; g.fillRect(-3000, -2400, 12000, GR + 2400); g.fillStyle = '#070D18'; g.fillRect(-3000, GR, 12000, 1400); g.fillStyle = 'rgba(217,180,90,0.22)'; g.fillRect(-3000, GR, 12000, 8); }
function lobby(g, t) {
  g.fillStyle = NIGHT2; g.fillRect(-1100, -900, 2200, GR + 900); g.fillStyle = '#1D2C4A'; for (let x = -1100; x < 1100; x += 220) g.fillRect(x, -900, 6, GR + 900);
  g.fillStyle = 'rgba(241,235,221,0.06)'; for (let x = -1100; x < 1100; x += 160) g.fillRect(x, GR - 4, 80, 4);
  // key rack behind the desk
  g.fillStyle = WOOD; rr(g, 20, -760, 420, 300, 10); g.fill(); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const x = 60 + c * 64, y = -720 + r * 90; g.fillStyle = GOLD; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); g.fillStyle = (r + c) % 4 ? '#2D6AA8' : '#4A90D9'; rr(g, x - 14, y + 10, 28, 42, 4); g.fill(); }
  txt(g, 'RECEPTION', 230, -820, 30, { color: GOLD2, align: 'center', wt: 900, ls: 6 });
  // brass pneumatic tube on the left wall
  g.fillStyle = '#8C6A2E'; g.fillRect(-448, -1500, 56, 1000); g.fillStyle = GOLD; g.fillRect(-468, -560, 96, 40); g.fillStyle = '#4A3818'; rr(g, -458, -520, 76, 30, 8); g.fill();
  txt(g, 'TUBE', -420, -590, 20, { color: '#2A1E0C', align: 'center', wt: 900 });
}
function desk(g) { lift(g, 14, 0.45); g.fillStyle = WOOD; rr(g, 20, 150, 520, GR - 150, 10); g.fill(); flat(g); g.fillStyle = GOLD; g.fillRect(20, 150, 520, 12); g.fillStyle = '#4B372C'; g.fillRect(50, 190, 460, 6);
  g.fillStyle = GOLD2; g.beginPath(); g.arc(480, 136, 22, Math.PI, TAU); g.fill(); g.fillRect(454, 134, 52, 8); }   // desk + bell
function keycard(g, x, y, s, o = {}) {   // blue key card with a chip and a value line
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); g.globalAlpha = o.a ?? 1;
  lift(g, 12, 0.45); const gr = g.createLinearGradient(-150, -95, 150, 95); gr.addColorStop(0, '#4A90D9'); gr.addColorStop(1, '#1F4E8C'); g.fillStyle = gr; rr(g, -150, -95, 300, 190, 18); g.fill(); flat(g);
  g.fillStyle = GOLD; rr(g, -118, -50, 62, 48, 8); g.fill(); g.strokeStyle = '#8C6A2E'; g.lineWidth = 2; g.strokeRect(-108, -40, 42, 28);
  txt(g, 'GUEST', 40, -48, 26, { color: CRM, align: 'center', wt: 900, ls: 3 }); if (o.val) { g.fillStyle = 'rgba(7,13,24,0.55)'; rr(g, -120, 22, 240, 50, 10); g.fill(); txt(g, o.val, 0, 47, 30, { color: '#FFFFFF', align: 'center', wt: 900, fam: 'JBMono' }); }
  if (o.glow) { g.strokeStyle = `rgba(124,184,255,${0.7 * o.glow})`; g.lineWidth = 8; rr(g, -160, -105, 320, 210, 24); g.stroke(); }
  g.restore(); }
function trolley(g, x, y, s, rows = 0, o = {}) {   // room service trolley (y = floor), rows = paper rows stacked on it
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = o.a ?? 1;
  g.strokeStyle = STEEL; g.lineWidth = 8; g.beginPath(); g.moveTo(-150, -40); g.lineTo(-150, -200); g.moveTo(150, -40); g.lineTo(150, -200); g.moveTo(150, -200); g.lineTo(200, -250); g.stroke();
  lift(g, 10, 0.4); g.fillStyle = '#C8CFD9'; rr(g, -170, -215, 340, 22, 6); g.fill(); rr(g, -170, -110, 340, 18, 6); g.fill(); flat(g);
  g.fillStyle = '#2B3442'; [-120, 120].forEach(wx => { g.beginPath(); g.arc(wx, -22, 22, 0, TAU); g.fill(); g.fillStyle = STEEL; g.beginPath(); g.arc(wx, -22, 8, 0, TAU); g.fill(); g.fillStyle = '#2B3442'; });
  g.fillStyle = '#E9EDF2'; g.fillRect(-160, -200, 320, 84); g.fillStyle = CARPET; g.fillRect(-160, -150, 320, 10);   // tablecloth
  const n = Math.round(rows); for (let i = 0; i < n; i++) { const yy = -222 - i * 16; g.fillStyle = i % 2 ? '#F7F3EA' : '#E8E0CC'; rr(g, -120 + (i % 3) * 6, yy - 12, 230, 13, 3); g.fill(); g.fillStyle = 'rgba(14,20,32,0.35)'; g.fillRect(-100 + (i % 3) * 6, yy - 7, 150, 3); }
  if (!n) { g.fillStyle = '#D5DBE3'; g.beginPath(); g.arc(0, -215, 80, Math.PI, TAU); g.fill(); g.fillStyle = STEEL; g.beginPath(); g.arc(0, -300, 10, 0, TAU); g.fill(); }   // cloche
  if (o.tag) { g.fillStyle = BLUE; rr(g, -110, -95, 220, 44, 10); g.fill(); txt(g, o.tag, 0, -73, 24, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); }
  g.restore(); }
function platform(g, x, y, k) { if (k <= 0) return; g.fillStyle = '#26334F'; rr(g, x - 190, y, 380, 26, 6); g.fill(); g.fillStyle = GOLD; g.fillRect(x - 190, y, 380, 5); g.fillStyle = '#1A2440'; g.fillRect(x - 160, y + 26, 320, Math.max(0, (GR - y - 26))); }
function plate(g, x, y, plain, term, a, rot = 0, sc = 1) {   // white enamel door plate, blue corner tab: plain big, term small
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(a * 2.5); g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 90;
  lift(g, 8, 0.4); g.fillStyle = '#F7F7F4'; rr(g, -w / 2, -48, w, 96, 12); g.fill(); flat(g); g.strokeStyle = '#1F4E8C'; g.lineWidth = 3; rr(g, -w / 2 + 6, -42, w - 12, 84, 9); g.stroke();
  g.fillStyle = '#1F4E8C'; g.beginPath(); g.moveTo(-w / 2 + 6, -42); g.lineTo(-w / 2 + 40, -42); g.lineTo(-w / 2 + 6, -8); g.fill();
  txt(g, plain, 0, -12, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 26, 22, { color: '#1F4E8C', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function hotel(g) {   // cut-away: roof, floor 2 = WINDOW 2, floor 1 = WINDOW 1
  lift(g, 20, 0.5); g.fillStyle = '#1A2540'; g.fillRect(HX0 - 60, ROOF - 40, HX1 - HX0 + 120, GR - ROOF + 40); flat(g);
  [[F2C, F2F, 'WINDOW 2', 'floor 2'], [F1C, GR, 'WINDOW 1', 'floor 1']].forEach(([c, f, nm]) => {
    const gr = g.createLinearGradient(0, c, 0, f); gr.addColorStop(0, '#24314F'); gr.addColorStop(1, '#1B2742'); g.fillStyle = gr; g.fillRect(HX0, c, HX1 - HX0, f - c);
    g.fillStyle = 'rgba(240,213,140,0.10)'; for (let x = HX0 + 200; x < HX1; x += 350) { const lg = g.createRadialGradient(x, c + 20, 4, x, c + 20, 160); lg.addColorStop(0, 'rgba(240,213,140,0.35)'); lg.addColorStop(1, 'rgba(240,213,140,0)'); g.fillStyle = lg; g.fillRect(x - 160, c, 320, 200); g.fillStyle = GOLD2; g.fillRect(x - 30, c, 60, 8); }
    g.fillStyle = CARPET; g.fillRect(HX0, f - 30, HX1 - HX0, 30); g.fillStyle = 'rgba(217,180,90,0.5)'; g.fillRect(HX0, f - 30, HX1 - HX0, 3);
    g.fillStyle = '#0E1628'; rr(g, HX0 + 20, c + 24, 250, 56, 8); g.fill(); txt(g, nm, HX0 + 145, c + 53, 30, { color: BLUE, align: 'center', wt: 900, ls: 3 }); });
  g.fillStyle = '#0F1830'; g.fillRect(HX0 - 60, F2F, HX1 - HX0 + 120, F1C - F2F); g.fillRect(HX0 - 60, ROOF - 40, HX1 - HX0 + 120, 40 + (F2C - ROOF));
  g.fillStyle = GOLD; g.fillRect(HX0 - 60, ROOF - 40, HX1 - HX0 + 120, 8);
  txt(g, 'HOTEL  SAP', (HX0 + HX1) / 2, ROOF - 4, 30, { color: GOLD2, align: 'center', wt: 900, ls: 10 }); }
function door(g, x, f, name, led, o = {}) {   // door on floor line f, name plate above, card reader with LED
  lift(g, 6, 0.35); g.fillStyle = o.col || '#5A3B2C'; rr(g, x - 80, f - 30 - 250, 160, 250, { upperLeft: 8, upperRight: 8 }); g.fill(); flat(g);
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.strokeRect(x - 58, f - 30 - 225, 116, 90); g.strokeRect(x - 58, f - 30 - 120, 116, 80);
  g.fillStyle = GOLD; g.beginPath(); g.arc(x + 54, f - 150, 8, 0, TAU); g.fill();
  g.fillStyle = '#0E1628'; rr(g, x - 110, f - 30 - 320, 220, 56, 8); g.fill(); txt(g, name, x, f - 30 - 292, 30, { color: CRM, align: 'center', wt: 900, fam: 'JBMono' });
  g.fillStyle = '#1B1F27'; rr(g, x + 92, f - 200, 34, 64, 6); g.fill(); const col = led === 'g' ? GRN : led === 'r' ? RED : '#3A4458';
  g.fillStyle = col; g.beginPath(); g.arc(x + 109, f - 182, 8, 0, TAU); g.fill();
  if (led === 'g' || led === 'r') { const lg = g.createRadialGradient(x + 109, f - 182, 2, x + 109, f - 182, 60); lg.addColorStop(0, led === 'g' ? 'rgba(63,213,138,0.6)' : 'rgba(229,72,77,0.6)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(x + 49, f - 242, 120, 120); } }
function miniScreen(g, x, y, filled, k) {   // VA03 initial screen with the order field
  lift(g, 10, 0.45); g.fillStyle = '#DDE3EA'; rr(g, x - 190, y - 90, 380, 180, 10); g.fill(); flat(g); g.fillStyle = '#2D5C8F'; rr(g, x - 190, y - 90, 380, 44, { upperLeft: 10, upperRight: 10 }); g.fill();
  txt(g, 'VA03  Display Order', x - 170, y - 68, 24, { color: '#fff', wt: 800 }); txt(g, 'Order', x - 170, y + 20, 26, { color: INK, wt: 800 });
  g.fillStyle = '#fff'; rr(g, x - 60, y - 6, 220, 52, 6); g.fill(); g.strokeStyle = filled ? GRN : '#8A96A6'; g.lineWidth = filled ? 4 : 2; g.stroke();
  if (filled) { g.save(); g.globalAlpha = clamp(k * 2); txt(g, '12345', x + 50, y + 21, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); } }
function menuCard(g, x, y, title, lines, o = {}) {   // cream room-service menu card, gold double border; code in mono
  const w = o.w || 860, px = o.px || 30, h = 96 + lines.length * (px + 22); g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1; if (o.flip !== undefined) g.scale(Math.max(0.02, Math.abs(Math.cos(o.flip * Math.PI))), 1);
  lift(g, 14, 0.45); g.fillStyle = CRM; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g); g.strokeStyle = GOLD; g.lineWidth = 3; rr(g, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 10); g.stroke(); rr(g, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 8); g.stroke();
  txt(g, title, 0, -h / 2 + 50, 24, { color: '#8C6A2E', align: 'center', wt: 900, ls: 4 });
  lines.forEach((l, i) => { const yy = -h / 2 + 96 + i * (px + 22); g.font = `700 ${px}px JBMono`; const lw = g.measureText(l).width, x0 = -w / 2 + 50;
    const cm = l.trim().startsWith('"'); txt(g, l, x0, yy, px, { color: cm ? '#6B7A8F' : INK, fam: 'JBMono', wt: 700 });
    const hk = o.hot ? o.hot(i) : 0; if (hk > 0) { const ww = lw * eo(hk); g.fillStyle = GRN; rr(g, x0, yy + px * 0.62, ww, 7, 3); g.fill(); if (Math.floor((o.t || 0) * 5) % 2 === 0) { g.fillStyle = '#B9FFD8'; g.beginPath(); g.arc(x0 + ww + 10, yy + px * 0.62 + 3, 7, 0, TAU); g.fill(); } } });
  g.restore(); }
function barrier(g, x, f, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); g.fillStyle = '#2A3346'; g.fillRect(x - 10, f - 200, 20, 170); g.save(); g.translate(x, f - 190); g.rotate(-Math.PI / 2 * (1 - eo(k)));
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#F7F7F4' : RED; g.fillRect(i * 40, -12, 40, 24); } g.restore(); g.restore(); }
function scale(g, x, y, tilt) {   // luggage scale beam
  g.fillStyle = '#26334F'; g.fillRect(x - 20, y - 300, 40, 300 + (GR - y)); g.save(); g.translate(x, y - 300); g.rotate(tilt); g.fillStyle = GOLD; rr(g, -560, -12, 1120, 24, 8); g.fill(); g.restore();
  g.fillStyle = GOLD2; g.beginPath(); g.moveTo(x - 40, y - 270); g.lineTo(x, y - 330); g.lineTo(x + 40, y - 270); g.fill(); }
function noticeBoard(g, x, y, k, sh = 0) { lift(g, 16, 0.5); g.fillStyle = WOOD; rr(g, x - 520, y - 220, 1040, 400, 14); g.fill(); flat(g); g.fillStyle = '#C9A877'; rr(g, x - 490, y - 190, 980, 340, 8); g.fill();
  g.fillStyle = '#2A3346'; g.fillRect(x - 380, y + 180, 24, ROOF - 40 - (y + 180)); g.fillRect(x + 356, y + 180, 24, ROOF - 40 - (y + 180));
  txt(g, 'NOTICE BOARD · ALL GUESTS', x, y - 140, 34, { color: '#2A1E0C', align: 'center', wt: 900, ls: 3 });
  ['Breakfast 7-10', 'Pool closed', 'Wi-Fi: SAPHOTEL'].forEach((s, i) => { const nx = x - 330 + i * 330, ny = y - 10 + (i % 2) * 30, a = seg(k, i * 0.2, i * 0.2 + 0.4); if (a <= 0) return;
    g.save(); g.translate(nx, ny); g.rotate((i - 1) * 0.04); g.globalAlpha = a; g.fillStyle = ['#FFF3B0', '#CDE7FF', '#FFD6D6'][i]; g.fillRect(-140, -70, 280, 140); g.fillStyle = RED; g.beginPath(); g.arc(0, -60, 9, 0, TAU); g.fill();
    txt(g, s, 0, 6, 28, { color: INK, align: 'center', wt: 800 }); g.restore(); });
  if (sh > 0) { g.save(); g.translate(x, y + 20); g.rotate(-0.03); const k2 = back(clamp(sh * 1.3), 1.5); g.scale(k2, k2); lift(g, 10, 0.4); g.fillStyle = BLUE; g.fillRect(-300, -95, 600, 190); flat(g); g.fillStyle = RED; g.beginPath(); g.arc(0, -82, 11, 0, TAU); g.fill();
    txt(g, 'For every guest:', 0, -30, 30, { color: INK, align: 'center', wt: 800 }); txt(g, 'SHARED MEMORY', 0, 30, 46, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); } }

// ───────── screen kit ─────────
function dial(g, x, y, n, k) {   // vintage floor-indicator dial, needle swings to n (1..4)
  g.save(); g.fillStyle = '#1B2338'; g.beginPath(); g.arc(x, y + 22, 74, Math.PI, TAU); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke();
  for (let i = 1; i <= 4; i++) { const a = Math.PI + (i - 0.5) * Math.PI / 4; txt(g, String(i), x + Math.cos(a) * 52, y + 22 + Math.sin(a) * 52, 22, { color: i === n ? BLUE : '#8C96A8', align: 'center', wt: 900 }); }
  const a0 = Math.PI + (Math.max(1, n - 1) - 0.5) * Math.PI / 4, a1 = Math.PI + (n - 0.5) * Math.PI / 4, a = n === 1 ? lerp(Math.PI + 0.05, a1, back(k, 1.6)) : lerp(a0, a1, back(k, 1.6));
  g.strokeStyle = RED; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y + 22); g.lineTo(x + Math.cos(a) * 40, y + 22 + Math.sin(a) * 40); g.stroke(); g.fillStyle = GOLD; g.beginPath(); g.arc(x, y + 22, 8, 0, TAU); g.fill(); g.restore(); }
function headline(g, lines, y0, size, t, t0, hot = [], n = 0) {   // elevator doors slide apart to reveal the headline
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.18, pad = n ? 260 : 100, bw = Math.min(1020, Math.max(...lines.map(l => g.measureText(l).width)) + pad), bh = lines.length * lh + 46, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(8,13,26,0.92)'; rr(g, x0, y0, bw, bh, 14); g.fill(); g.strokeStyle = 'rgba(217,180,90,0.7)'; g.lineWidth = 3; g.stroke();
  const tx = n ? 80 : 0; lines.forEach((l, i) => { let x = CX + tx - g.measureText(l).width / 2; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase());
    txt(g, w, x, y0 + 23 + lh * (i + 0.5), size, { color: on ? BLUE : CRM, wt: 900 }); x += g.measureText(w + ' ').width; }); });
  const k = eio(seg(t, t0 + 0.05, t0 + 0.5)); if (n) dial(g, x0 + 92, y0 + bh / 2 - 22, n, seg(t, t0 + 0.3, t0 + 0.9));
  if (k < 1) { g.save(); rr(g, x0, y0, bw, bh, 14); g.clip(); const half = bw / 2 * (1 - k);
    [[x0, 1], [x0 + bw - half, -1]].forEach(([lx]) => { const gr = g.createLinearGradient(lx, 0, lx + half, 0); gr.addColorStop(0, '#7E8796'); gr.addColorStop(0.5, '#C3CAD4'); gr.addColorStop(1, '#6C7584'); g.fillStyle = gr; g.fillRect(lx, y0, half, bh);
      g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; for (let yy = y0 + 8; yy < y0 + bh; yy += 9) { g.beginPath(); g.moveTo(lx, yy); g.lineTo(lx + half, yy); g.stroke(); } });
    g.fillStyle = '#20242C'; g.fillRect(CX - 2, y0, 4, bh * (k > 0 ? 0 : 1)); g.restore(); }
  const lamp = t > t0 && t < t0 + 1.2; g.fillStyle = lamp ? GOLD2 : '#3A4256'; g.beginPath(); g.moveTo(CX - 18, y0 - 10); g.lineTo(CX, y0 - 34); g.lineTo(CX + 18, y0 - 10); g.fill();
  g.restore(); }
function bubble(g, x, y, s, a, w = 760, tail = -1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function answerCard(g, x, y, s, k, suck) {   // the fresher's answer; suck = 0..1 pneumatic tube (roll into capsule, up the tube)
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3);
  const tx = -420, ty = -540, toMouth = eio(seg(suck, 0, 0.45)), up = ei2(seg(suck, 0.45, 1));
  const cx = lerp(x, tx, toMouth), cy = lerp(y, ty, toMouth) - up * 1100, sx = lerp(1, 0.16, toMouth), sy = lerp(1, 0.55, toMouth);
  g.translate(cx, cy); g.scale(sx, sy); lift(g, 10, 0.4); g.fillStyle = suck > 0.3 ? '#C9A877' : '#FFFFFF'; rr(g, -270, -70, 540, 140, suck > 0.3 ? 70 : 16); g.fill(); flat(g);
  if (suck < 0.3) { txt(g, 'Most freshers:', 0, -28, 26, { color: '#6B7A8F', align: 'center', wt: 800 }); txt(g, s, 0, 20, 36, { color: RED, align: 'center', wt: 900 }); }
  g.restore(); if (suck > 0.4 && suck < 1) { g.save(); g.globalAlpha = 1 - seg(suck, 0.4, 1); g.strokeStyle = CRM; g.lineWidth = 4; for (let i = 0; i < 3; i++) { const r = 30 + i * 26 + seg(suck, 0.4, 1) * 60; g.beginPath(); g.ellipse(tx, ty + 10, r, r * 0.35, 0, 0, TAU); g.stroke(); } g.restore(); } }
const ei2 = x => x * x;

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 230, y: -40, dolly: 0.2 }], [C.s2 - 0.05, { x: 230, y: -40, dolly: 0.14 }, 'lin'],
    [C.s2 + 0.35, { x: 10, y: -60, dolly: 0.25 }, 'o'], [C.s3 - 0.2, { x: 20, y: -60, dolly: 0.28 }, 'lin'],
    [C.s3 + 1.2, { x: CON, y: -100, dolly: 0.08 }, 'io'], [C.s4 - 0.2, { x: CON, y: -100, dolly: 0.11 }, 'lin'],
    [C.s4 + 1.1, { x: 2700, y: -270, dolly: -0.12 }, 'io'], [C.s5 - 0.2, { x: 2720, y: -270, dolly: -0.1 }, 'lin'],
    [C.s5 + 0.8, { x: 3150, y: -140, dolly: 0 }, 'io'], [C.s6 - 0.2, { x: 3750, y: -140, dolly: 0.04, rot: 0.009 }, 'io'],
    [C.s6 + 0.6, { x: 4250, y: -270, dolly: -0.12, rot: -0.01 }, 'o'], [C.s7 - 0.2, { x: 4270, y: -270, dolly: -0.1, rot: -0.01 }, 'lin'],
    [C.s7 + 0.55, { x: LUG, y: -80, dolly: -0.25, rot: 0 }, 'i'], [C.s8 - 0.2, { x: LUG, y: -80, dolly: -0.2 }, 'lin'],
    [C.s8 + 1.2, { x: 3550, y: -900, dolly: -0.05 }, 'io'], [C.s9 - 0.2, { x: 3550, y: -880, dolly: -0.02 }, 'lin'],
    [C.s9 + 1.8, { x: 3600, y: -380, dolly: -1.3 }, 'io'], [C.end, { x: 3600, y: -380, dolly: -1.4 }]];
  const cam = camAt(keys, t);
  g.fillStyle = NIGHT; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 220, r: 1500, warm: 'rgba(240,213,140,0.10)' });
  layer(g, cam, 2.2, g2 => { g2.fillStyle = '#060B16'; g2.fillRect(-5000, -3000, 16000, 3600); g2.fillStyle = 'rgba(241,235,221,0.5)'; for (let i = 0; i < 160; i++) { const x = -4000 + (i * 977) % 14000, y = -2900 + (i * 613) % 2200; g2.fillRect(x, y, 4, 4); }
    g2.fillStyle = '#0D1526'; [[-2600, 900], [-900, 1400], [900, 1100], [5600, 1300], [7600, 1000], [9200, 1500]].forEach(([x, h]) => g2.fillRect(x, 400 - h, 900, h)); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { street(g2); lobby(g2, t);
    // ── reception: interviewer behind the desk, fresher in front, key card + trolley at t = 0
    actor(g2, 300, GR - 170, 1.3, t, 'boss', SEED() + 'i', { pose: t > C.whyW && t < C.s3 ? 'point' : 'stand', mood: t < C.s3 ? 'smug' : 'neutral', look: -1, talk: (t > C.whyW && t < C.whyW + 1.6) || t < C.s2 });
    desk(g2);
    keycard(g2, 170, 90, 0.5, { rot: -0.08 }); trolley(g2, 640, GR, 0.8, 0);
    if (t < C.s3 + 0.5) { g2.save(); g2.globalAlpha = 1 - seg(t, C.s2 + 0.2, C.s2 + 0.6); txt(g2, '?', 420, -160, 150, { color: BLUE, align: 'center', wt: 900 }); g2.restore(); }
    answerCard(g2, -60, -330, 'Same thing, just storage', t > C.sayW ? seg(t, C.sayW, C.sayW + 0.3) : 0, t > C.tubeW ? seg(t, C.tubeW, C.tubeW + 0.9) : 0);
    // ── concierge display: key card vs trolley rising on platforms
    const rk = t > C.cardW ? eo(seg(t, C.cardW, C.cardW + 0.6)) : 0, rt = t > C.trolW ? eo(seg(t, C.trolW, C.trolW + 0.6)) : 0;
    lift(g2, 10, 0.4); g2.fillStyle = '#16233D'; rr(g2, CON - 620, -480, 1240, 110, 12); g2.fill(); flat(g2); txt(g2, 'CONCIERGE', CON, -425, 40, { color: GOLD2, align: 'center', wt: 900, ls: 8 });
    const pyK = lerp(GR, -10, rk), pyT = lerp(GR, -10, rt); platform(g2, CON - 240, pyK, rk); platform(g2, CON + 240, pyT, rt);
    if (rk > 0) keycard(g2, CON - 240, pyK - 130, 0.8 * back(clamp(rk * 1.2), 1.4), { glow: t > C.cardW + 0.6 && t < C.s4 ? 0.6 + 0.4 * Math.sin(t * 6) : 0 });
    if (rt > 0) trolley(g2, CON + 240, pyT, 0.85, 8);
    plate(g2, CON - 240, 190, 'Every door', 'SAP memory', t > C.sapW ? seg(t, C.sapW, C.sapW + 0.4) : 0, -0.02, 1.1);
    plate(g2, CON + 240, 190, 'One corridor', 'ABAP memory', t > C.abapW ? seg(t, C.abapW, C.abapW + 0.4) : 0, 0.02, 1.1);
    // ── hotel cut-away
    hotel(g2);
    const logon = t > C.logonW && t < C.s5 ? seg(t, C.logonW, C.logonW + 0.5) : 0;
    if (logon > 0) { g2.save(); g2.globalAlpha = logon * (0.6 + 0.3 * Math.sin(t * 5)); g2.strokeStyle = BLUE; g2.lineWidth = 10; g2.strokeRect(HX0 + 6, F2C + 6, HX1 - HX0 - 12, GR - F2C - 12); g2.restore();
      if (t < C.s5) plate(g2, 3550, -380, 'One user, every window', 'logon = your stay', logon, 0.01, 1.3); }
    const flyK = t > C.va03W ? eio(seg(t, C.va03W - 0.9, C.va03W)) : 0, setOn = t > C.setW;
    door(g2, D_VA01, GR, 'VA01', setOn && t < C.s5 ? 'g' : null); door(g2, D_REP, GR, 'ZREPORT', t > C.expW && t < C.s7 ? 'g' : null); door(g2, D_DET, GR, 'ZDETAIL', t > C.impW && t < C.s7 ? 'g' : null);
    door(g2, D_VA03, F2F, 'VA03', flyK >= 1 && t < C.s5 + 0.5 ? 'g' : null); door(g2, D_AUD, F2F, 'ZAUDIT', t > C.nothW && t < C.s7 + 0.5 ? 'r' : null, { col: '#4A3348' });
    // service lift between the floors (no way up for the trolley)
    g2.fillStyle = '#111A2E'; g2.fillRect(LIFT - 110, F2C + 90, 220, GR - F2C - 120); g2.strokeStyle = STEEL; g2.lineWidth = 4; g2.strokeRect(LIFT - 110, F2C + 90, 220, GR - F2C - 120);
    txt(g2, 'SERVICE LIFT', LIFT, F2C + 120, 22, { color: STEEL, align: 'center', wt: 900, ls: 2 });
    if (t > C.s4 && t < C.s5 + 0.3) miniScreen(g2, 2980, -380, flyK >= 1, seg(t, C.va03W, C.va03W + 0.4));
    if (t > C.s4 - 0.5 && t < C.s5 + 0.6) { const kx = lerp(D_VA01 + 170, D_VA03 + 170, flyK), ky = lerp(120, -330, flyK) - Math.sin(flyK * Math.PI) * 160; keycard(g2, kx, ky, 0.42, { val: setOn ? '12345' : '', rot: Math.sin(flyK * Math.PI) * 0.3, a: flyK >= 1 ? 1 - seg(t, C.va03W + 0.1, C.va03W + 0.5) : 1 }); }
    // trolley along floor 1: ZREPORT -> ZDETAIL -> service lift (stopped)
    const roll1 = t > C.subW ? eio(seg(t, C.subW, C.subW + 1.4)) : 0, roll2 = t > C.s6 ? eio(seg(t, C.s6 + 0.2, C.s6 + 1.6)) : 0;
    const trX = lerp(lerp(D_REP + 230, D_DET + 230, roll1), LIFT - 260, roll2), load = t < C.expW ? 0 : t < C.impW ? 9 * eo(seg(t, C.expW, C.expW + 0.8)) : 9;
    trolley(g2, trX, GR, 0.8, load, { tag: 'ZORD' });
    barrier(g2, LIFT - 140, GR, t > C.s6 + 1.4 ? seg(t, C.s6 + 1.4, C.s6 + 1.8) : 0);
    if (t > C.nothW && t < C.s7 + 0.5) { g2.save(); g2.globalAlpha = seg(t, C.nothW, C.nothW + 0.3); g2.fillStyle = 'rgba(8,13,26,0.92)'; rr(g2, D_AUD + 150, -470, 520, 150, 14); g2.fill(); g2.strokeStyle = RED; g2.lineWidth = 4; g2.stroke();
      txt(g2, 'IMPORT: 0 rows', D_AUD + 410, -420, 36, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); txt(g2, 'sy-subrc = 4', D_AUD + 410, -364, 30, { color: CRM, align: 'center', wt: 800, fam: 'JBMono' }); g2.restore(); }
    // ── luggage room: one value vs a whole table
    g2.fillStyle = NIGHT2; g2.fillRect(LUG - 750, -700, 1500, GR + 700); txt(g2, 'LUGGAGE ROOM', LUG, -640, 34, { color: GOLD2, align: 'center', wt: 900, ls: 6 });
    const tilt = t > C.tabW ? 0.12 * eo(seg(t, C.tabW, C.tabW + 0.8)) : 0; scale(g2, LUG, 40, tilt);
    const lyL = 40 - 300 - Math.sin(-tilt) * 420, lyR = 40 - 300 + Math.sin(tilt) * 420;
    keycard(g2, LUG - 420, lyL - 120, 0.6, { val: '12345', a: t > C.s7 ? seg(t, C.s7 + 0.4, C.s7 + 0.8) : 0 });
    if (t > C.tabW - 0.4) trolley(g2, LUG + 420, lyR - 12, 0.7, 14 * eo(seg(t, C.tabW - 0.4, C.tabW + 0.6)), { tag: 'lt_orders' });
    plate(g2, LUG - 420, 210, 'One short value', 'SET / GET PARAMETER', t > C.cardV ? seg(t, C.cardV, C.cardV + 0.4) : 0, -0.02, 1.25);
    plate(g2, LUG + 420, 210, 'A whole table', 'EXPORT / IMPORT', t > C.tabW ? seg(t, C.tabW + 0.2, C.tabW + 0.6) : 0, 0.02, 1.25);
    // ── rooftop notice board
    noticeBoard(g2, 3550, -980, t > C.s8 ? seg(t, C.s8 + 0.8, C.s8 + 2.2) : 0, t > C.sharedW ? seg(t, C.sharedW, C.sharedW + 0.5) : 0);
    // ── fresher (the one being interviewed)
    const fx = t < C.s3 + 0.6 ? -150 : t < C.s4 + 0.6 ? CON - 620 : t < C.s7 + 0.3 ? HX0 - 160 : LUG - 720;
    const pose = t < C.s3 ? (t > C.whyW ? 'shrug' : 'stand') : t > C.s9 ? 'cheer' : t > C.s6 && t < C.s7 ? 'facepalm' : 'point', mood = t < C.tubeW ? 'sweat' : t < C.s3 + 0.5 ? 'shock' : t > C.s8 ? 'happy' : 'think';
    actor(g2, fx, GR - 170, 1.3, t, 'intern', SEED(), { pose, mood, look: 1 });
  });
  layer(g, cam, 0.62, g2 => { g2.fillStyle = 'rgba(106,31,47,0.85)'; [[-900, 1250], [2000, 1300], [4700, 1250], [7000, 1300]].forEach(([x, y]) => { g2.fillRect(x - 40, y, 80, 700); g2.fillStyle = 'rgba(217,180,90,0.7)'; g2.fillRect(x - 70, y, 140, 30); g2.fillStyle = 'rgba(106,31,47,0.85)'; }); }, { dof: 0.7 });   // foreground rope posts
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['Interviewer asks:', 'SAP memory or', 'ABAP memory?'], 230, 78, t, -2, ['sap', 'abap']);
  else if (t < C.s3) { headline(g, ['"So why can\'t window 2', 'see your data?"'], 240, 64, t, C.s2, ['why', 'window']); bubble(g, CX + 40, 830, 'Why can\'t window 2 see it?', seg(t, C.whyW - 0.2, C.whyW + 0.3), 640, 1); }
  else if (t < C.s4) headline(g, ['Key card vs', 'room service trolley'], 240, 72, t, C.s3, ['card', 'trolley']);
  else if (t < C.s5) { headline(g, ['SAP memory = you'], 230, 70, t, C.s4, ['you'], 1); menuCard(g, CX, 540, 'SAP MEMORY', ["SET PARAMETER ID 'AUN'", '  FIELD lv_vbeln.'], { t, w: 820, hot: i => i === 0 && t > C.setW ? seg(t, C.setW, C.setW + 0.6) : 0, a: seg(t, C.s4 + 0.3, C.s4 + 0.7) }); }
  else if (t < C.s6) { headline(g, ['ABAP memory = 1 window'], 230, 64, t, C.s5, ['window'], 2); const fl = t > C.impW - 0.3 ? seg(t, C.impW - 0.3, C.impW + 0.2) : 0;
    menuCard(g, CX, 560, fl < 0.5 ? 'ZREPORT · ABAP MEMORY' : 'ZDETAIL · ABAP MEMORY', fl < 0.5 ? ['EXPORT orders = lt_orders', "  TO MEMORY ID 'ZORD'.", 'SUBMIT zdetail AND RETURN.'] : ['IMPORT orders = lt_orders', "  FROM MEMORY ID 'ZORD'.", '" same window: rows arrive'], { t, w: 860, flip: fl, hot: i => (fl < 0.5 ? (i === 0 && t > C.expW ? seg(t, C.expW, C.expW + 0.6) : i === 2 && t > C.subW ? seg(t, C.subW, C.subW + 0.6) : 0) : (i === 0 ? seg(t, C.impW + 0.2, C.impW + 0.8) : 0)), a: seg(t, C.s5 + 0.3, C.s5 + 0.7) }); }
  else if (t < C.s7) { headline(g, ['Window 2 gets nothing'], 230, 66, t, C.s6, ['nothing'], 3); menuCard(g, CX, 560, 'ZAUDIT · WINDOW 2', ['IMPORT orders = lt_orders', "  FROM MEMORY ID 'ZORD'.", '" sy-subrc = 4, 0 rows'], { t, w: 860, hot: i => i === 2 && t > C.nothW ? seg(t, C.nothW, C.nothW + 0.6) : 0, a: seg(t, C.s6 + 0.3, C.s6 + 0.7) }); }
  else if (t < C.s8) headline(g, ['One value vs', 'a whole table'], 230, 72, t, C.s7, ['value', 'table'], 4);
  else if (t < C.s9) { headline(g, ['The line that', 'gets you hired'], 230, 76, t, C.s8, ['hired']);
    menuCard(g, CX, 640, 'THE ANSWER', ['SAP memory: small values,', '  all your windows', 'ABAP memory: data down', '  one call chain'], { t, w: 860, px: 30, a: seg(t, C.s8 + 0.5, C.s8 + 0.9), hot: i => (i === 0 && t > C.smallW ? seg(t, C.smallW, C.smallW + 0.6) : i === 2 && t > C.chainW ? seg(t, C.chainW, C.chainW + 0.6) : 0) });
    plate(g, CX, 1330, 'Other users: the notice board', 'SHARED MEMORY / SHARED BUFFER', t > C.sharedW ? seg(t, C.sharedW, C.sharedW + 0.4) : 0, 0.01); }
  else { headline(g, ['Which statement reads', 'SAP memory?'], 240, 70, t, C.s9, ['reads', 'sap']);
    chip(g, 1180, 'Comment the statement', seg(t, C.cmW - 0.1, C.cmW + 0.4), BLUE, INK, 34);
    chip(g, 1290, 'Send this to someone with an SAP interview', seg(t, C.sendW - 0.1, C.sendW + 0.4), CRM, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.sayW = K(s, 'same', 0.2); C.whyW = Math.max(C.sayW + 1.0, K(s, 'why', 0.55, C.sayW)); C.tubeW = Math.max(C.whyW + 1.2, K(s, 'silence', 0.92, C.whyW)); return [['pop', C.sayW], ['ping', C.whyW], ['snap', C.tubeW]]; }),
  term: S(3, s => { C.cardW = K(s, 'key', 0.3); C.sapW = C.cardW + 0.5; C.trolW = Math.max(C.cardW + 1.5, K(s, 'trolley', 0.7, C.cardW)); C.abapW = Math.max(C.trolW + 0.5, K(s, 'corridor', 0.9, C.trolW) - 0.6); return [['pop', C.cardW], ['pop', C.trolW]]; }),
  one: S(4, s => { C.logonW = K(s, 'logon', 0.35); C.setW = Math.max(C.logonW + 0.8, K(s, 'parameter', 0.55, C.logonW)); C.va03W = Math.max(C.setW + 1.2, K(s, 'opens', 0.8, C.setW)); return [['tick', s.t0 + 0.3], ['snap', C.setW], ['tick', C.va03W]]; }),
  two: S(5, s => { C.expW = K(s, 'export', 0.3); C.subW = Math.max(C.expW + 1.0, K(s, 'submit', 0.6, C.expW)); C.impW = Math.max(C.subW + 1.5, K(s, 'imports', 0.85, C.subW)); return [['tick', s.t0 + 0.3], ['snap', C.expW], ['tick', C.impW]]; }),
  three: S(6, s => { C.nothW = Math.max(s.t0 + 1.6, K(s, 'nothing', 0.45)); return [['tick', s.t0 + 0.3], ['error', C.nothW]]; }),
  four: S(7, s => { C.cardV = K(s, 'card', 0.25); C.tabW = Math.max(C.cardV + 1.2, K(s, 'trolley', 0.6, C.cardV)); return [['tick', s.t0 + 0.3], ['land', C.tabW + 0.6]]; }),
  hire: S(8, s => { C.smallW = K(s, 'small', 0.3); C.chainW = Math.max(C.smallW + 1.0, K(s, 'chain', 0.6, C.smallW)); C.sharedW = Math.max(C.chainW + 0.8, K(s, 'shared', 0.8, C.chainW)); return [['land', s.t0 + 0.6], ['snap', C.chainW], ['tick', C.sharedW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
