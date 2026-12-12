// Interviewer asks: what is a lock object? (cinematic engine, 13 Dec 2026)
// CREATIVE DIRECTION: "The cinema seat hold". The database is a cinema hall and one record (customer 1000) is seat F7.
// Two people want to change it at once, like two friends booking the same seat. Without a hold, the last one to save
// wins and the other change is lost. A lock is the seat hold you get while you pay: it lives at the BOX OFFICE
// (the enqueue server's lock table), not on the seat (the database row). The lock object (SE11, EZ_CUST) gives you
// ENQUEUE (take the hold) and DEQUEUE (release it); FOREIGN_LOCK tells you who holds it. Hire line: a lock is a promise,
// a program that never asks can still write; stuck holds are in SM12.
// Art: deep plum-black cinema, rows of red velvet seats, a glowing screen, a brass box office with a bulb-lit board.
// Motion: headlines light up like a CINEMA MARQUEE (bulbs sweep left to right); the wrong answer is TICKET-PUNCHED
// (three holes, then it drops away); seats FLIP DOWN; emphasis = an usher's TORCH BEAM; labels = TICKETS with a
// perforated stub; numbers = a flip tally on the box office board.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BG = '#120A1E', BG2 = '#1D1230', CREAM = '#F6EEDF', SEAT = '#C8283C', GOLD = '#FFC145', CYAN = '#4FD8FF', INK = '#140B1F', MUTE = '#A396B5', SCREEN = '#EAF2FF';
const C = {}, TAU = Math.PI * 2;
const FL = 300, HALL = -700, OFFICE = 1300, F7 = { r: 3, c: 6 };
const seatXY = (r, c) => [HALL - 520 + c * 130 + (r % 2) * 20, FL - 40 - (5 - r) * 70];

// ───────── world ─────────
function room(g, cam) { g.fillStyle = BG; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.6, g2 => { g2.fillStyle = BG2; g2.fillRect(-4000, -1700, 9000, 2100); g2.fillStyle = 'rgba(255,193,69,0.07)'; for (let i = -14; i < 20; i++) { g2.beginPath(); g2.arc(i * 260, -1200, 40, 0, TAU); g2.fill(); } }, { dof: 0.45 });
  layer(g, cam, 1.6, g2 => { const x = HALL; const gr = g2.createRadialGradient(x, -700, 0, x, -700, 1100); gr.addColorStop(0, 'rgba(234,242,255,0.08)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g2.fillStyle = gr; g2.fillRect(x - 1100, -1500, 2200, 1800);
    g2.fillStyle = '#2C3350'; rr(g2, x - 640, -1060, 1280, 420, 10); g2.fill(); g2.strokeStyle = 'rgba(234,242,255,0.35)'; g2.lineWidth = 6; rr(g2, x - 640, -1060, 1280, 420, 10); g2.stroke(); g2.fillStyle = '#7A1020'; g2.fillRect(x - 720, -1100, 80, 520); g2.fillRect(x + 640, -1100, 80, 520); }, { dof: 0.6 }); }
function floor(g) { g.fillStyle = '#0B0612'; g.fillRect(-4000, FL + 20, 9000, 1800); }
function seats(g, t) { for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const [x, y] = seatXY(r, c), on = r === F7.r && c === F7.c;
    const drop = clamp(seg(t, 0.0 + (r * 9 + c) * 0.004, 0.3 + (r * 9 + c) * 0.004));   // seats flip down (already down at t = 0 for the hook)
    g.save(); g.translate(x, y); lift(g, 6, 0.35); g.fillStyle = on && t > (C.s2 || 1e9) ? GOLD : SEAT; rr(g, -50, -70, 100, 62, 14); g.fill(); g.fillStyle = on && t > (C.s2 || 1e9) ? '#D99A1A' : '#9A1B2C'; rr(g, -54, -14 * drop, 108, 24, 8); g.fill(); flat(g);
    if (on) { txt(g, 'F7', 0, -40, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); }
    g.restore(); }
  if (C.holdA && t > C.holdA && (t < C.s3 || t > C.s6)) { const [x, y] = seatXY(F7.r, F7.c), k = back(seg(t, C.holdA, C.holdA + 0.5), 1.5), rel = C.relW && t > C.relW ? eo(seg(t, C.relW, C.relW + 0.6)) : 0;
    g.save(); g.translate(x, y - 130 - rel * 200); g.scale(k, k); g.globalAlpha *= 1 - rel; lift(g, 10); g.fillStyle = CYAN; rr(g, -90, -34, 180, 68, 12); g.fill(); flat(g); txt(g, 'HELD', 0, 2, 36, { color: INK, align: 'center', wt: 900, ls: 3 }); g.restore(); } }
function office(g, t) { const x = OFFICE; lift(g, 24); g.fillStyle = '#3A2410'; rr(g, x - 420, FL - 260, 840, 280, 16); g.fill(); g.fillStyle = '#5A3A18'; rr(g, x - 460, FL - 290, 920, 40, 10); g.fill(); flat(g);
  g.fillStyle = '#24160A'; rr(g, x - 380, -900, 760, 620, 20); g.fill();
  for (let i = 0; i < 18; i++) { const bx = x - 360 + i * 42.3; g.fillStyle = (Math.floor(t * 4) + i) % 3 ? GOLD : '#7A5A1A'; g.beginPath(); g.arc(bx, -880, 7, 0, TAU); g.fill(); g.beginPath(); g.arc(bx, -300, 7, 0, TAU); g.fill(); }
  txt(g, 'BOX OFFICE', x, -820, 52, { color: GOLD, align: 'center', wt: 900, ls: 6 }); txt(g, 'lock table · enqueue server', x, -760, 28, { color: MUTE, align: 'center', wt: 800, fam: 'JBMono' });
  const rows = [['KNA1', '1000', 'RAVI', 'E'], ['VBAK', '4711', 'ANITA', 'E'], ['MARA', 'RICE-5', 'JOB_17', 'S']];
  rows.forEach((rw, i) => { const a = i === 0 ? (C.rowA ? seg(t, C.rowA, C.rowA + 0.5) : 0) * (1 - (C.relW && t > C.relW ? seg(t, C.relW, C.relW + 0.5) : 0)) : (C.s5 ? seg(t, C.s5 + 0.3 + i * 0.2, C.s5 + 0.6 + i * 0.2) : 0); if (a <= 0) return;
    const y = -690 + i * 120; g.save(); g.globalAlpha *= a; g.translate((1 - eo(a)) * 300, 0); g.fillStyle = i === 0 ? 'rgba(79,216,255,0.22)' : 'rgba(246,238,223,0.08)'; rr(g, x - 340, y, 680, 96, 10); g.fill();
    rw.forEach((c, j) => txt(g, c, x - 310 + [0, 170, 340, 560][j], y + 50, 36, { color: i === 0 ? CYAN : CREAM, fam: 'JBMono', wt: 800 })); g.restore(); }); }
function sneak(g, t) { if (!C.sneakA || t < C.sneakA) return; const k = eio(seg(t, C.sneakA, C.sneakA + 1.6)); const [sx, sy] = seatXY(F7.r, F7.c);
  g.save(); g.strokeStyle = '#FF4D6A'; g.lineWidth = 8; g.setLineDash([22, 14]); g.lineDashOffset = -t * 80; g.beginPath(); const x0 = OFFICE + 200, y0 = FL + 160;
  const pts = 40; for (let i = 0; i <= pts * k; i++) { const p = i / pts, x = lerp(x0, sx, p), y = lerp(y0, sy + 20, p) + Math.sin(p * Math.PI) * 260; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
  const p = k, x = lerp(x0, sx, p), y = lerp(y0, sy + 20, p) + Math.sin(p * Math.PI) * 260; g.fillStyle = '#FF4D6A'; rr(g, x - 110, y - 40, 220, 80, 14); g.fill(); txt(g, 'ZREPORT', x, y + 2, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }

// ───────── overlays ─────────
function marquee(g, lines, y0, px, t0, t, hot = []) {   // each line lights up like a cinema marquee: dim letters, then a bulb sweep
  lines.forEach((l, i) => { const a = t0 + i * 0.2, k = seg(t, a, a + 0.5); if (k <= 0 && t0 > 0) return; const y = y0 + i * px * 1.2, on = hot.some(h => l.toLowerCase().includes(h));
    g.font = `900 ${px}px InterTight`; const w = g.measureText(l).width;
    g.save(); g.globalAlpha = clamp(seg(t, a - 0.15, a + 0.05) * 3) || (t0 < 0 ? 1 : 0); txt(g, l, CX, y, px, { color: 'rgba(246,238,223,0.18)', align: 'center', wt: 900 });
    g.beginPath(); g.rect(CX - w / 2 - 10, y - px, (w + 20) * eo(t0 < 0 ? 1 : k), px * 2); g.clip(); g.shadowColor = on ? GOLD : 'rgba(255,230,180,0.6)'; g.shadowBlur = 18;
    txt(g, l, CX, y, px, { color: on ? GOLD : CREAM, align: 'center', wt: 900 }); g.restore();
    const n = Math.floor(w / 34); for (let j = 0; j <= n; j++) { const bx = CX - w / 2 + j * (w / n), lit = (t0 < 0 ? 1 : k) * n >= j; g.fillStyle = lit ? ((Math.floor(t * 5) + j) % 2 ? GOLD : '#FFE3A0') : 'rgba(255,193,69,0.15)'; g.beginPath(); g.arc(bx, y + px * 0.68, 5, 0, TAU); g.fill(); } }); }
function bubble(g, x, y, s, a, punch = 0, w = 600) { if (a <= 0) return; const fall = seg(punch, 0.6, 1); if (fall >= 1) return; g.save(); g.globalAlpha = clamp(a * 3) * (1 - fall); const k = back(clamp(a * 1.5), 1.4);
  g.translate(x, y + eio(fall) * 600); g.rotate(fall * 0.9); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -64, w, 128, 26); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 70, 60); g.lineTo(-w / 2 + 24, 118); g.lineTo(-w / 2 + 140, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 });
  const holes = Math.floor(clamp(punch / 0.5) * 3 + (punch > 0 ? 1 : 0)); g.globalCompositeOperation = 'destination-out'; for (let j = 0; j < Math.min(3, holes); j++) { g.beginPath(); g.arc(-w / 2 + 120 + j * (w - 240) / 2, 0, 30, 0, TAU); g.fill(); } g.restore(); }
function ticket(g, x, y, plain, term, a, col = GOLD) {   // ticket with a perforated stub: plain meaning big, term small
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 170;
  g.translate(x + (1 - eo(clamp(a * 1.5))) * 120, y); lift(g, 12, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, 120, 10); g.fill(); flat(g);
  g.fillStyle = col; rr(g, w / 2 - 110, 0, 110, 120, 10); g.fill(); g.fillStyle = BG; g.beginPath(); g.arc(-w / 2, 60, 14, 0, TAU); g.arc(w / 2, 60, 14, 0, TAU); g.fill();
  g.fillStyle = 'rgba(20,11,31,0.35)'; for (let j = 0; j < 8; j++) g.fillRect(w / 2 - 112, 8 + j * 14, 4, 7);
  txt(g, 'ADMIT', w / 2 - 55, 60, 20, { color: INK, align: 'center', wt: 900, ls: 2 });
  txt(g, plain, -55, 46, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, -55, 92, 24, { color: '#6A1A2A', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function card(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 80, w = 920, lh = 50, h = 92 + lines.length * lh;
  g.save(); g.globalAlpha = clamp(a * 3); g.translate(0, (1 - eo(clamp(a * 2))) * 40); lift(g, 16, 0.5); g.fillStyle = 'rgba(10,5,18,0.95)'; rr(g, x, y, w, h, 18); g.fill(); flat(g);
  g.strokeStyle = o.ring || 'rgba(246,238,223,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 18); g.stroke(); txt(g, title, x + 32, y + 44, 27, { color: o.ring || MUTE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const p = o.reveal ? clamp(o.reveal(i)) : 1; if (p <= 0) return; g.save(); g.globalAlpha *= p; const hl = o.hl && o.hl(i);
    if (hl) { g.fillStyle = 'rgba(79,216,255,0.14)'; g.fillRect(x + 18, y + 74 + i * lh, w - 36, lh - 4); }
    txt(g, l, x + 32, y + 100 + i * lh, 31, { color: hl ? CYAN : (o.col && o.col(i)) || CREAM, fam: 'JBMono', wt: 700 }); g.restore(); });
  g.restore(); }
function torch(g, x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2) * 0.9; g.globalCompositeOperation = 'screen'; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,236,190,0.35)'); gr.addColorStop(0.7, 'rgba(255,236,190,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(W + 100, H * 0.95); g.lineTo(x - r, y); g.arc(x, y, r, Math.PI, 0); g.closePath(); g.fill(); g.restore(); }
function recordCard(g, t, a) { if (a <= 0) return; const x = 120, y = 980, w = 840, h = 330; g.save(); g.globalAlpha = clamp(a * 3);
  lift(g, 16, 0.5); g.fillStyle = 'rgba(10,5,18,0.95)'; rr(g, x, y, w, h, 18); g.fill(); flat(g); g.strokeStyle = 'rgba(246,238,223,0.15)'; g.lineWidth = 3; rr(g, x, y, w, h, 18); g.stroke();
  txt(g, 'CUSTOMER 1000 · in the database', x + 32, y + 44, 27, { color: MUTE, wt: 900, ls: 2 });
  const rv = t > C.ravW, pr = t > C.priW, last = t > C.lastW;
  const phone = last ? '98200 11111' : rv ? '98765 43210' : '98200 11111', city = pr && last ? 'Mumbai' : 'Pune';
  txt(g, 'PHONE', x + 40, y + 130, 30, { color: MUTE, fam: 'JBMono', wt: 800 }); txt(g, phone, x + 260, y + 130, 40, { color: last ? '#FF4D6A' : rv ? CYAN : CREAM, fam: 'JBMono', wt: 800 });
  txt(g, 'CITY', x + 40, y + 210, 30, { color: MUTE, fam: 'JBMono', wt: 800 }); txt(g, city, x + 260, y + 210, 40, { color: last ? GOLD : CREAM, fam: 'JBMono', wt: 800 });
  if (last) { const k = seg(t, C.goneW, C.goneW + 0.4); if (k > 0) { g.globalAlpha *= k; g.fillStyle = '#FF4D6A'; rr(g, x + 160, y + 250, 520, 60, 30); g.fill(); txt(g, "Ravi's change is gone", x + 420, y + 281, 32, { color: INK, align: 'center', wt: 900 }); } }
  g.restore(); }
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'l4';

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const [fx] = seatXY(F7.r, F7.c);
  const keys = [[0, { x: HALL, y: 280, dolly: -0.35 }], [C.s2 - 0.1, { x: HALL + 40, y: 285, dolly: -0.25 }, 'lin'],
    [C.s2 + 1.4, { x: fx, y: 300, dolly: 0.15, rot: -0.01 }, 'io'], [C.s3 - 0.1, { x: fx - 30, y: 290, dolly: 0.2 }, 'lin'],
    [C.s3 + 1.0, { x: HALL - 100, y: 280, dolly: -0.05, rot: 0.012 }, 'io'], [C.s4 - 0.1, { x: HALL + 200, y: 280, dolly: -0.05 }, 'lin'],
    [C.s4 + 1.5, { x: OFFICE - 300, y: -200, dolly: -0.45 }, 'io'], [C.s5 - 0.1, { x: OFFICE - 200, y: -210, dolly: -0.42 }, 'lin'],
    [C.s5 + 1.4, { x: 300, y: -300, dolly: -1.3 }, 'o'], [C.s6 - 0.1, { x: 320, y: -300, dolly: -1.3 }, 'lin'],
    [C.s6 + 1.0, { x: OFFICE, y: -380, dolly: -0.12 }, 'io'], [C.s7 - 0.1, { x: OFFICE + 20, y: -390, dolly: -0.08, rot: 0.006 }, 'lin'],
    [C.s7 + 1.2, { x: 450, y: 150, dolly: -1.2, rot: -0.012 }, 'io'], [C.s8 - 0.1, { x: 430, y: 150, dolly: -1.22 }, 'lin'],
    [C.s8 + 1.6, { x: 300, y: -350, dolly: -1.35 }, 'o'], [C.end, { x: 290, y: -360, dolly: -1.4 }]];
  const cam = camAt(keys, t);
  room(g, cam); keyLight(g, { x: 260, y: 240, r: 1500, warm: 'rgba(255,214,150,0.10)' });
  layer(g, cam, 1, g2 => { floor(g2); seats(g2, t); office(g2, t); sneak(g2, t); });
  const sd = SEED();
  if (t < C.s2) { marquee(g, ['Interviewer asks:', 'what is a lock object?'], 330, 70, -1, t, ['lock']);
    actor(g, 860, 1160, 1.15, t, 'boss', sd, { pose: 'cross', mood: 'smug', look: -1 });
    const fa = seg(t, C.wrongW - 0.2, C.wrongW + 0.2); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 200, 1180, 1.05, t, 'intern', sd + 'f', { pose: 'shrug', mood: 'neutral' }); g.restore(); }
    bubble(g, 450, 980, 'It locks the table.', seg(t, C.wrongW, C.wrongW + 0.4), seg(t, C.s2 - 0.9, C.s2 - 0.05), 560); }
  else if (t < C.s3) { marquee(g, ['A hold while', 'you change it'], 330, 78, C.s2 + 0.05, t, ['hold']);
    torch(g, 540, 800, 220, seg(t, C.seatW, C.seatW + 0.5));
    ticket(g, CX, 1080, 'Same seat, two people', 'ONE RECORD', seg(t, C.seatW, C.seatW + 0.6), SEAT);
    ticket(g, CX, 1250, 'The hold while you change', 'LOCK', seg(t, C.holdA, C.holdA + 0.6), CYAN); }
  else if (t < C.s4) { marquee(g, ['No lock?', 'Last save wins'], 330, 80, C.s3 + 0.05, t, ['last']);
    recordCard(g, t, seg(t, C.s3 + 0.2, C.s3 + 0.6));
    const ra = seg(t, C.ravW - 0.3, C.ravW); if (ra > 0) { g.save(); g.globalAlpha = ra; actor(g, 200, 720, 0.8, t, 'sales', sd + 'r', { pose: 'type', mood: t > C.goneW ? 'shock' : 'happy', label: 'RAVI' }); g.restore(); }
    const pa = seg(t, C.priW - 0.3, C.priW); if (pa > 0) { g.save(); g.globalAlpha = pa; actor(g, 880, 720, 0.8, t, 'accountant', sd + 'p', { pose: 'type', mood: 'neutral', label: 'PRIYA' }); g.restore(); } }
  else if (t < C.s5) { marquee(g, ['Built in SE11'], 330, 84, C.s4 + 0.05, t, ['se11']);
    card(g, 980, 'LOCK OBJECT · SE11', ['name      EZ_CUST', 'table     KNA1  key KUNNR', 'generated ENQUEUE_EZ_CUST', '          DEQUEUE_EZ_CUST'], seg(t, C.s4 + 0.3, C.s4 + 0.7), { ring: GOLD, reveal: i => (i < 2 ? seg(t, C.nameW - 0.1 + i * 0.3, C.nameW + 0.2 + i * 0.3) : seg(t, (i === 2 ? C.enqW : C.deqW) - 0.1, (i === 2 ? C.enqW : C.deqW) + 0.3)), hl: i => (i === 2 && t > C.enqW && t < C.deqW) || (i === 3 && t > C.deqW) });
    ticket(g, CX, 1310, 'Name starts with E', 'EZ / EY = yours', seg(t, C.nameW + 0.4, C.nameW + 1.0)); }
  else if (t < C.s6) { marquee(g, ['The hold is not', 'on the seat'], 330, 76, C.s5 + 0.05, t, ['not']);
    ticket(g, CX, 1000, 'Kept at the box office', 'LOCK TABLE · ENQUEUE SERVER', seg(t, C.tabW, C.tabW + 0.6), CYAN);
    ticket(g, CX, 1170, 'The database row stays open', 'NO DATABASE LOCK', seg(t, C.openW, C.openW + 0.6), SEAT); }
  else if (t < C.s7) { marquee(g, ['Ask first,', 'then change'], 330, 80, C.s6 + 0.05, t, ['ask']);
    card(g, 960, 'IN YOUR PROGRAM', ["CALL FUNCTION 'ENQUEUE_EZ_CUST'", '  EXPORTING kunnr = lv_kunnr', '  EXCEPTIONS foreign_lock = 1.', 'IF sy-subrc <> 0. " sy-msgv1 = RAVI'], seg(t, C.s6 + 0.2, C.s6 + 0.6), { ring: CYAN, hl: i => (i === 0 && t < C.flW) || (i >= 2 && t > C.flW) });
    ticket(g, CX, 1300, 'Customer 1000 locked by RAVI', 'FOREIGN_LOCK', seg(t, C.whoW, C.whoW + 0.6), '#FF4D6A'); }
  else if (t < C.s8) { marquee(g, ['The line that', 'gets you hired'], 330, 76, C.s7 + 0.05, t, ['hired']);
    ticket(g, CX, 540, 'A promise, not a wall', 'SKIP ENQUEUE = STILL WRITES', seg(t, C.promW, C.promW + 0.6), '#FF4D6A');
    ticket(g, CX, 710, 'See who holds what', 'SM12', seg(t, C.smW, C.smW + 0.6), GOLD); }
  else { marquee(g, ['A reservation,', 'not a database lock'], 330, 70, C.s8 + 0.05, t, ['reservation']);
    [['Take the hold first', 'ENQUEUE'], ['Release after save', 'DEQUEUE'], ['Open holds', 'SM12']].forEach(([a, b], i) => ticket(g, CX + 40, 600 + i * 160, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [CYAN, GOLD, SEAT][i]));
    const fa = seg(t, C.ask - 0.3, C.ask + 0.2); if (fa > 0) { g.save(); g.globalAlpha = fa; actor(g, 180, 1200, 1.0, t, 'intern', sd + 'f', { pose: 'cheer', mood: 'happy' }); g.restore(); }
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = CYAN; g.font = '800 36px InterTight'; const s = 'Which T-code shows locks?'; const w = g.measureText(s).width + 64; rr(g, CX + 70 - w / 2, 1150, w, 76, 38); g.fill(); txt(g, s, CX + 70, 1189, 36, { color: INK, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.wrongW = K(s, 'most', 0.55); return [['land', s.t0 + 0.05], ['pop', C.wrongW], ['error', s.t1 - 0.6]]; }),
  idea: S(2, s => { C.seatW = K(s, 'cinema', 0.4); C.holdA = Math.max(C.seatW + 1.0, K(s, 'holds', 0.65, C.seatW)); return [['pop', C.seatW], ['land', C.holdA]]; }),
  break: S(3, s => { C.ravW = K(s, 'changes', 0.3); C.priW = Math.max(C.ravW + 0.8, K(s, 'priya', 0.45, C.ravW + 0.5)); C.lastW = Math.max(C.priW + 1.0, K(s, 'last', 0.75, C.priW)); C.goneW = Math.max(C.lastW + 0.5, K(s, 'gone', 0.92, C.lastW));
    return [['tick', C.ravW], ['tick', C.priW], ['error', C.lastW], ['error', C.goneW]]; }),
  create: S(4, s => { C.nameW = K(s, 'name', 0.3); C.enqW = Math.max(C.nameW + 1.0, K(s, 'enqueue', 0.65, C.nameW)); C.deqW = Math.max(C.enqW + 0.8, K(s, 'dequeue', 0.85, C.enqW)); return [['snap', C.nameW], ['tick', C.enqW], ['tick', C.deqW]]; }),
  server: S(5, s => { C.tabW = K(s, 'table', 0.35); C.rowA = C.tabW + 0.2; C.openW = Math.max(C.tabW + 1.2, K(s, 'open', 0.8, C.tabW)); return [['pop', C.tabW], ['snap', C.openW]]; }),
  code: S(6, s => { C.flW = K(s, 'foreign', 0.45); C.whoW = Math.max(C.flW + 0.8, K(s, 'locked', 0.7, C.flW)); C.relW = Math.max(C.whoW + 1.0, K(s, 'dequeue', 0.9, C.whoW)); return [['tick', s.t0 + 0.4], ['error', C.flW], ['pop', C.whoW], ['snap', C.relW]]; }),
  hire: S(7, s => { C.promW = K(s, 'promise', 0.3); C.sneakA = C.promW + 0.3; C.smW = Math.max(C.promW + 1.5, K(s, 'twelve', 0.8, C.promW)); return [['pop', C.promW], ['error', C.sneakA + 1.2], ['snap', C.smW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['enqueue', 'dequeue', 'which'], 0.1, 0.45); C.ask = K(s, 'which', 0.6, C.rc[1]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
