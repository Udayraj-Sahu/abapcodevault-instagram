// Real project scenario: Excel upload can't find material 12, MM03 shows it (cinematic engine, 21 Dec 2026)
// CREATIVE DIRECTION: "The bank locker vault". A teal-tiled vault: brushed-steel locker doors with red enamel number
// plates, a round vault door, a counter window with a slip tray. The table is the vault: every locker door carries its
// FULL label (000000000000000012) and the clerk compares labels character by character, so a slip that says "12" opens
// nothing. The conversion exit is the counter clerk who writes the zeros on the way in and covers them on the way out;
// Excel walks past the counter. One continuous wall the camera travels along: client's Excel clipboard (hook / ask) ->
// the junior's checklist board on the left (wrong answer is LOCKED in a deposit box) -> the locker aisle on the right
// (slip 12 opens no door, zeros pour onto the slip, counter = conversion exit) -> two SELECT tickets -> the code slip
// (CONVERSION_EXIT_MATN1_INPUT) -> the senior bay (ALPHA pads 40 digits in S/4, MATN1 follows OMSL).
// Motion: headline = letters roll on vertical COMBINATION-LOCK TUMBLERS and click in; wrong = card fed into a DEPOSIT
// SLOT, the flap slams, a red LOCKED light; entrance = locker DOORS SWING open on hinges; emphasis = a red security LASER
// scans across the key token and leaves it outlined; labels = steel KEY TAGS on a ring; numbers = ZEROS POUR onto a slip.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const TEAL = '#0E3B3D', TEAL2 = '#13494B', TILE = '#175457', STEEL = '#9FB7B8', STEEL2 = '#C9D8D8', DARK = '#0A2122', RED = '#FF4D4D', CRM = '#F3EEDF', INK = '#132022', GRN = '#2FBF71', XL = '#1F7A4D';
const C = {}, TAU = Math.PI * 2;
const FL = 60, JUN = -1500, VAULT = 1500, CMP = 3000, FIX = 4400, SEN = 5800;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'vault';
const hsh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const Z18 = '000000000000000012', Z40 = '0'.repeat(38) + '12';

// ───────── world ─────────
function wall(g) { g.fillStyle = TEAL; g.fillRect(-3400, -2400, 11000, FL + 2400);
  g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 3; for (let x = -3400; x < 7600; x += 120) { g.beginPath(); g.moveTo(x, -2400); g.lineTo(x, FL); g.stroke(); }
  for (let y = -2400; y < FL; y += 120) { g.beginPath(); g.moveTo(-3400, y); g.lineTo(7600, y); g.stroke(); }
  g.fillStyle = '#082022'; g.fillRect(-3400, FL, 11000, 1400); g.fillStyle = 'rgba(201,216,216,0.16)'; g.fillRect(-3400, FL, 11000, 8); }
function steelPanel(g, x, y, w, h, r = 14) { lift(g, 16, 0.45); const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, STEEL2); gr.addColorStop(1, STEEL); g.fillStyle = gr; rr(g, x, y, w, h, r); g.fill(); flat(g);
  g.strokeStyle = 'rgba(255,255,255,0.18)'; g.lineWidth = 2; for (let yy = y + 10; yy < y + h; yy += 9) { g.beginPath(); g.moveTo(x + 8, yy); g.lineTo(x + w - 8, yy); g.stroke(); }
  g.fillStyle = '#6F8788'; [[x + 18, y + 18], [x + w - 18, y + 18], [x + 18, y + h - 18], [x + w - 18, y + h - 18]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 6, 0, TAU); g.fill(); }); }
function excel(g, x, y, t) {   // the client's sheet on a clipboard
  const w = 540, h = 600; lift(g, 18, 0.45); g.fillStyle = '#6B4A2E'; rr(g, x - w / 2 - 24, y - 40, w + 48, h + 70, 18); g.fill(); flat(g);
  g.fillStyle = '#FFFFFF'; rr(g, x - w / 2, y, w, h, 6); g.fill(); g.fillStyle = STEEL; rr(g, x - 90, y - 64, 180, 50, 10); g.fill();
  g.fillStyle = XL; g.fillRect(x - w / 2, y, w, 64); txt(g, 'upload.xlsx', x - w / 2 + 24, y + 33, 28, { color: '#fff', wt: 900 });
  const cols = [x - w / 2, x - w / 2 + 170, x - w / 2 + 290, x + w / 2];
  g.fillStyle = '#E8F1EC'; g.fillRect(x - w / 2, y + 64, w, 62); ['Material', 'Qty', 'Status'].forEach((s, i) => txt(g, s, cols[i] + 18, y + 96, 26, { color: XL, wt: 900 }));
  [['12', '50'], ['7', '20'], ['305', '10']].forEach(([m, q], i) => { const yy = y + 126 + i * 100; g.strokeStyle = '#C6D6CC'; g.lineWidth = 2; g.strokeRect(x - w / 2, yy, w, 100);
    txt(g, m, cols[0] + 22, yy + 50, 44, { color: INK, wt: 900, fam: 'JBMono' }); txt(g, q, cols[1] + 22, yy + 50, 40, { color: INK, wt: 800, fam: 'JBMono' });
    const k = t < C.s2 ? 1 : seg(t, C.failW + i * 0.25, C.failW + i * 0.25 + 0.3); if (k > 0 || t < C.s2) { g.save(); g.globalAlpha = t < C.s2 ? 1 : k; g.fillStyle = RED; rr(g, cols[2] + 12, yy + 24, 226, 52, 26); g.fill(); txt(g, 'not found', cols[2] + 125, yy + 51, 26, { color: '#fff', align: 'center', wt: 900 }); g.restore(); } });
  [cols[1], cols[2]].forEach(cx => { g.strokeStyle = '#C6D6CC'; g.beginPath(); g.moveTo(cx, y + 64); g.lineTo(cx, y + 426); g.stroke(); });
  txt(g, 'Material 12 does not exist', x, y + 500, 30, { color: RED, align: 'center', wt: 900 }); }
function mm03(g, x, y) { lift(g, 12, 0.4); g.fillStyle = '#E4EAEA'; rr(g, x - 190, y - 100, 380, 200, 14); g.fill(); flat(g); g.fillStyle = '#3D5A5C'; rr(g, x - 190, y - 100, 380, 50, { upperLeft: 14, upperRight: 14 }); g.fill();
  txt(g, 'MM03  Display Material', x - 170, y - 75, 22, { color: '#fff', wt: 900 }); txt(g, 'Material  12', x - 160, y + 0, 34, { color: INK, wt: 900, fam: 'JBMono' });
  g.fillStyle = GRN; g.beginPath(); g.arc(x + 130, y + 40, 30, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.moveTo(x + 116, y + 40); g.lineTo(x + 127, y + 52); g.lineTo(x + 146, y + 28); g.stroke();
  txt(g, 'exists', x - 160, y + 50, 26, { color: '#3D5A5C', wt: 800 }); }
function tick(g, x, y, k, col = GRN) { if (k <= 0) return; g.save(); g.strokeStyle = col; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); const p = clamp(k);
  g.moveTo(x - 18, y); if (p < 0.4) g.lineTo(x - 18 + 14 * p / 0.4, y + 14 * p / 0.4); else { g.lineTo(x - 4, y + 14); g.lineTo(x - 4 + 26 * (p - 0.4) / 0.6, y + 14 - 32 * (p - 0.4) / 0.6); } g.stroke(); g.restore(); }
function door(g, x, y, w, h, label, open, hot, t) {   // locker door that swings open on its left hinge (open 0..1 = closed..gone)
  g.fillStyle = DARK; rr(g, x, y, w, h, 8); g.fill();
  const sx = Math.cos(clamp(open) * Math.PI * 0.5); if (sx < 0.03) return; g.save(); g.translate(x, y); g.scale(sx, 1);
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, STEEL2); gr.addColorStop(1, STEEL); g.fillStyle = gr; rr(g, 0, 0, w, h, 8); g.fill();
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; rr(g, 8, 8, w - 16, h - 16, 6); g.stroke();
  g.fillStyle = '#5D7475'; g.beginPath(); g.arc(w - 34, h / 2, 13, 0, TAU); g.fill();
  const pw = hot ? w - 30 : w - 70; g.fillStyle = hot ? RED : '#B03A3A'; rr(g, (w - pw) / 2, 22, pw, hot ? 52 : 36, 6); g.fill();
  txt(g, label, w / 2, hot ? 49 : 41, hot ? 21 : 16, { color: '#fff', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function slip(g, x, y, text, o = {}) {   // cream deposit slip with a mono value; o.n = how many characters of text are visible from the right
  const w = o.w || 520, px = o.px || 34; g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.globalAlpha = o.a ?? 1; lift(g, 10, 0.4); g.fillStyle = CRM; rr(g, -w / 2, -55, w, 110, 8); g.fill(); flat(g);
  g.strokeStyle = 'rgba(19,32,34,0.25)'; g.setLineDash([8, 8]); g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 18, 30); g.lineTo(w / 2 - 18, 30); g.stroke(); g.setLineDash([]);
  if (o.title) txt(g, o.title, -w / 2 + 18, -34, 22, { color: '#7A6A50', wt: 800, ls: 2 });
  const s = o.n != null ? text.slice(text.length - o.n) : text; txt(g, s, w / 2 - 22, 2, px, { color: o.col || INK, align: 'right', wt: 800, fam: 'JBMono' });
  g.restore(); }
function laser(g, x, y, w, h, k, t) {   // red security laser scans across a rect, then leaves an outline
  if (k <= 0) return; g.save(); const p = clamp(k * 1.6), lx = x + w * p;
  if (p < 1) { g.strokeStyle = 'rgba(255,77,77,0.95)'; g.lineWidth = 5; g.shadowColor = RED; g.shadowBlur = 24; g.beginPath(); g.moveTo(lx, y - 24); g.lineTo(lx, y + h + 24); g.stroke(); g.shadowBlur = 0;
    g.fillStyle = 'rgba(255,77,77,0.12)'; g.fillRect(x, y, w * p, h); }
  else { g.strokeStyle = `rgba(255,77,77,${0.7 + 0.3 * Math.sin(t * 7)})`; g.lineWidth = 5; rr(g, x - 8, y - 6, w + 16, h + 12, 10); g.stroke(); }
  g.restore(); }
function keyTag(g, x, y, plain, term, a, rot = 0) {   // steel key tag on a ring: plain words big, term small in mono
  if (a <= 0) return; g.save(); g.translate(x, y); g.globalAlpha = clamp(a * 2.5); const sw = Math.sin(clamp(a) * 6) * (1 - clamp(a)) * 0.12; g.rotate(rot + sw);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 110;
  g.strokeStyle = STEEL2; g.lineWidth = 6; g.beginPath(); g.arc(-w / 2 + 10, -50, 26, 0, TAU); g.stroke();
  lift(g, 8, 0.4); const gr = g.createLinearGradient(0, -46, 0, 46); gr.addColorStop(0, '#E7EFEF'); gr.addColorStop(1, STEEL); g.fillStyle = gr; rr(g, -w / 2, -46, w, 92, 14); g.fill(); flat(g);
  g.fillStyle = RED; rr(g, -w / 2, -46, 22, 92, { upperLeft: 14, lowerLeft: 14 }); g.fill(); g.fillStyle = DARK; g.beginPath(); g.arc(-w / 2 + 44, 0, 9, 0, TAU); g.fill();
  txt(g, plain, 22, -12, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 22, 26, 22, { color: '#A3262A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
const KW = /^(DATA|TYPE|CALL|FUNCTION|EXPORTING|IMPORTING|SELECT|SINGLE|FROM|FIELDS|WHERE|INTO)$/;
function codeSlip(g, x, y, title, lines, o = {}) {
  const w = o.w || 900, px = o.px || 28, h = 100 + lines.length * 54; g.save(); g.translate(x, y);
  lift(g, 14, 0.45); g.fillStyle = CRM; rr(g, -w / 2, -h / 2, w, h, 10); g.fill(); flat(g);
  g.fillStyle = TEAL2; rr(g, -w / 2, -h / 2, w, 58, { upperLeft: 10, upperRight: 10 }); g.fill(); txt(g, title, -w / 2 + 24, -h / 2 + 30, 24, { color: STEEL2, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 94 + i * 54; let xx = -w / 2 + 30; g.font = `700 ${px}px JBMono`; const lw = g.measureText(l).width;
    const hk = o.hot ? o.hot(i) : 0; if (hk > 0) laser(g, xx - 4, yy - 24, lw + 8, 48, hk, o.t);
    l.split(/(\s+)/).forEach(tk => { const kw = KW.test(tk.replace(/[.,]/g, '')); const col = /MATN1|lv_matnr|@lv_matnr/.test(tk) ? '#B3262B' : /^'/.test(tk) ? '#1F7A4D' : kw ? '#1F5C9E' : INK; txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); });
  g.restore(); }
function ticket(g, x, y, lines, result, ok, k, t) {   // SELECT ticket; result stamp appears with k
  const w = 480, h = 340; lift(g, 12, 0.42); g.fillStyle = CRM; rr(g, x - w / 2, y - h / 2, w, h, 12); g.fill(); flat(g);
  g.fillStyle = TEAL; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(x - w / 2 + 30 + i * 48, y - h / 2, 12, 0, Math.PI); g.fill(); }
  lines.forEach((l, i) => txt(g, l, x - w / 2 + 26, y - h / 2 + 60 + i * 46, 28, { color: i === 0 ? '#1F5C9E' : INK, fam: 'JBMono', wt: 700 }));
  if (k > 0) { g.save(); g.translate(x, y + 92); const s = lerp(1.6, 1, eo(clamp(k * 2))); g.scale(s, s); g.globalAlpha = clamp(k * 3); g.strokeStyle = ok ? GRN : RED; g.lineWidth = 6; rr(g, -150, -40, 300, 80, 12); g.stroke();
    txt(g, result, 0, 2, 40, { color: ok ? GRN : RED, align: 'center', wt: 900 }); g.restore(); } }

// ───────── screen kit ─────────
const ROLL = '0123456789ABCDEFGHJKLMNPRSTUVXYZ';
function headline(g, lines, y0, size, t, t0, hot = []) {   // letters roll on vertical combination-lock tumblers and click in, left to right
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.2, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 96), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  lift(g, 14, 0.5); g.fillStyle = 'rgba(8,30,31,0.94)'; rr(g, x0, y0, bw, bh, 18); g.fill(); flat(g); g.strokeStyle = 'rgba(201,216,216,0.55)'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#6F8788'; [[x0 + 16, y0 + 16], [x0 + bw - 16, y0 + 16], [x0 + 16, y0 + bh - 16], [x0 + bw - 16, y0 + bh - 16]].forEach(([a, b]) => { g.beginPath(); g.arc(a, b, 5, 0, TAU); g.fill(); });
  let n = 0; lines.forEach((l, li) => { let x = CX - g.measureText(l).width / 2; const yy = y0 + 22 + lh * (li + 0.5); const words = l.split(' ');
    words.forEach((wd, wi) => { const on = hot.includes(wd.replace(/[^\w$]/g, '').toLowerCase());
      for (const ch of wd) { const cw = g.measureText(ch).width, k = seg(t, t0 + n * 0.028, t0 + n * 0.028 + 0.22); n++;
        if (k <= 0) { x += cw; continue; }
        g.save(); g.beginPath(); g.rect(x - 2, yy - lh / 2, cw + 4, lh); g.clip();
        if (k < 1) { const r = ROLL[Math.floor(hsh(n + Math.floor(t * 40)) * ROLL.length)], off = (1 - k) * lh * 0.6; txt(g, r, x, yy - off, size, { color: '#5E7F80', wt: 900 }); txt(g, ch, x, yy + lh - off * 1.6 + (k > 0.7 ? 0 : lh), size, { color: on ? RED : CRM, wt: 900 }); }
        else txt(g, ch, x, yy, size, { color: on ? RED : CRM, wt: 900 });
        g.restore(); x += cw; }
      if (wi < words.length - 1) x += g.measureText(' ').width; }); });
  g.restore(); }
function bubble(g, x, y, s, a, w = 760, tail = -1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, RED, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(8,30,31,0.94)'; rr(g, x - 235, y - 70, 470, 140, 16); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 24 + i * 48, i ? 26 : 34, { color: i ? CRM : col, align: 'center', wt: 900 })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 40, y: -260, dolly: -0.08 }], [C.s2 - 0.2, { x: 40, y: -260, dolly: 0.04 }, 'lin'],
    [C.s3 - 0.2, { x: 55, y: -250, dolly: 0.0, rot: 0.009 }, 'io'],
    [C.s3 + 1.1, { x: JUN, y: -260, dolly: -0.06, rot: 0 }, 'io'], [C.s4 - 0.2, { x: JUN + 40, y: -260, dolly: -0.03 }, 'lin'],
    [C.s4 + 1.4, { x: VAULT, y: -280, dolly: -0.04 }, 'o'], [C.zeroW, { x: VAULT, y: -260, dolly: 0.02 }, 'lin'], [C.zeroW + 0.8, { x: VAULT, y: -240, dolly: 0.1, rot: -0.01 }, 'io'], [C.s5 - 0.2, { x: VAULT, y: -250, dolly: 0.06, rot: -0.01 }, 'lin'],
    [C.s5 + 1.0, { x: CMP, y: -280, dolly: -0.06, rot: 0 }, 'io'], [C.s6 - 0.2, { x: CMP, y: -280, dolly: -0.02 }, 'lin'],
    [C.s6 + 1.0, { x: FIX, y: -320, dolly: 0.02 }, 'io'], [C.s7 - 0.2, { x: FIX, y: -320, dolly: 0.05 }, 'lin'],
    [C.s7 + 0.9, { x: SEN, y: -400, dolly: 0.0, rot: 0.008 }, 'o'], [C.s8 - 0.2, { x: SEN, y: -400, dolly: 0.03, rot: 0.008 }, 'lin'],
    [C.s8 + 1.8, { x: 2900, y: -380, dolly: -0.95, rot: 0 }, 'io'], [C.end, { x: 2900, y: -390, dolly: -1.05 }]];
  const cam = camAt(keys, t);
  g.fillStyle = TEAL; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 240, r: 1500, warm: 'rgba(210,255,250,0.10)' });
  layer(g, cam, 1.8, g2 => { g2.fillStyle = '#0A2E30'; g2.fillRect(-4200, -2800, 13000, 3400);   // far vault ceiling beams
    g2.fillStyle = 'rgba(201,216,216,0.06)'; for (let x = -4200; x < 8800; x += 700) g2.fillRect(x, -2800, 80, 3400); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { wall(g2);
    // ── hook / ask: client's Excel clipboard + MM03 card
    excel(g2, 220, -640, t); mm03(g2, -295, -420);
    // ── junior's checklist board + deposit box
    steelPanel(g2, JUN - 160, -760, 560, 420); txt(g2, 'CHECKED', JUN + 120, -722, 26, { color: TEAL, align: 'center', wt: 900, ls: 4 });
    const items = ['Master data', 'Plant', 'Spelling', 'Authorization'];
    items.forEach((s, i) => { const y = -660 + i * 80; txt(g2, s, JUN - 110, y, 34, { color: INK, wt: 900 }); g2.strokeStyle = '#5D7475'; g2.lineWidth = 3; g2.strokeRect(JUN + 290, y - 24, 48, 48); tick(g2, JUN + 314, y - 6, t > C.s3 ? seg(t, C.chkW + i * 0.35, C.chkW + i * 0.35 + 0.3) : 0); });
    const bx = JUN + 120, by = -170;   // deposit box
    steelPanel(g2, bx - 210, by, 420, 200, 10); g2.fillStyle = DARK; rr(g2, bx - 150, by + 30, 300, 26, 6); g2.fill(); txt(g2, 'DEPOSIT', bx, by + 120, 30, { color: TEAL, align: 'center', wt: 900, ls: 4 });
    const lk = t > C.lockW ? seg(t, C.lockW, C.lockW + 0.5) : 0, lit = t > C.lockW + 0.5;
    g2.fillStyle = lit ? RED : '#4A2A2A'; g2.beginPath(); g2.arc(bx + 160, by + 120, 18, 0, TAU); g2.fill(); if (lit) { g2.save(); g2.shadowColor = RED; g2.shadowBlur = 30; g2.fill(); g2.restore(); txt(g2, 'LOCKED', bx + 160, by + 168, 22, { color: RED, align: 'center', wt: 900 }); }
    if (t > C.blameW && lk < 1) { const cy = lerp(by - 100, by + 60, eio(lk)); g2.save(); g2.beginPath(); g2.rect(bx - 260, by - 170, 520, 170 + 43); g2.clip();
      g2.globalAlpha = seg(t, C.blameW, C.blameW + 0.3); lift(g2, 10, 0.4); g2.fillStyle = '#FFFFFF'; rr(g2, bx - 210, cy - 60, 420, 120, 12); g2.fill(); flat(g2); g2.strokeStyle = RED; g2.lineWidth = 4; g2.stroke();
      txt(g2, 'Blame the Excel file?', bx, cy, 32, { color: INK, align: 'center', wt: 900 }); g2.restore(); }
    if (lk > 0) { g2.fillStyle = STEEL2; rr(g2, bx - 160, by + 18 + 30 * (1 - eio(seg(lk, 0.8, 1))) - 30, 320, 14, 4); g2.fill(); }
    // ── vault: locker wall + counter
    const cols = 3, rows = 2, dw = 260, dh = 200, vx0 = VAULT - (cols * dw + (cols - 1) * 24) / 2, vy0 = -720;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const hot = r === 1 && c === 1, x = vx0 + c * (dw + 24), y = vy0 + r * (dh + 22);
      const lab = hot ? Z18 : ('0000000000000000' + String(10 + r * 3 + c)).slice(-18);
      const op = t > C.s4 ? 1 - seg(t, C.vaultW + (r * 3 + c) * 0.06, C.vaultW + (r * 3 + c) * 0.06 + 0.4) : 0; // doors swing round on their hinges into view (entrance)
      door(g2, x, y, dw, dh, hot ? lab : lab.replace(/^0+/, m => '0'.repeat(Math.min(6, m.length)) + '…'), op, hot, t);
      if (hot && t > C.labelW) laser(g2, x + 15, y + 22, dw - 30, 52, seg(t, C.labelW, C.labelW + 0.8), t); }
    g2.fillStyle = '#2B4F51'; g2.fillRect(VAULT - 520, 0, 1040, 22); g2.fillStyle = '#163638'; g2.fillRect(VAULT - 500, 22, 1000, FL - 22);
    // slip on the counter: "12", rejected, then zeros pour in from the left
    if (t > C.s4) { const sx = t < C.clerkW ? lerp(VAULT - 900, VAULT, eo(seg(t, C.s4 + 0.3, C.s4 + 1.2))) : VAULT;
      const nz = t > C.zeroW ? Math.floor(16 * seg(t, C.zeroW, C.zeroW + 1.4)) : 0, txt0 = t > C.zeroW ? Z18 : '12', n = 2 + nz;
      slip(g2, sx, -64, txt0, { n: Math.min(18, n), title: t > C.zeroW ? 'AS THE TABLE STORES IT' : 'FROM EXCEL', col: nz >= 16 ? '#1F7A4D' : INK, w: 560 });
      if (t > C.clerkW && t < C.zeroW) { const k = seg(t, C.clerkW + 0.3, C.clerkW + 0.6); g2.save(); g2.globalAlpha = k; g2.strokeStyle = RED; g2.lineWidth = 10; g2.lineCap = 'round';
        g2.beginPath(); g2.moveTo(VAULT + 300, -100); g2.lineTo(VAULT + 360, -40); g2.moveTo(VAULT + 360, -100); g2.lineTo(VAULT + 300, -40); g2.stroke(); g2.restore(); } }
    // counter clerk booth: screen <-> table
    if (t > C.addW) { const k = seg(t, C.addW, C.addW + 0.6); g2.save(); g2.globalAlpha = k;
      [[VAULT - 330, '12', 'ON SCREEN'], [VAULT + 330, '0…012', 'IN THE TABLE']].forEach(([x, v, ttl]) => { g2.fillStyle = DARK; rr(g2, x - 130, -270, 260, 140, 14); g2.fill(); g2.strokeStyle = STEEL2; g2.lineWidth = 3; g2.stroke();
        txt(g2, ttl, x, -240, 20, { color: STEEL2, align: 'center', wt: 900, ls: 2 }); txt(g2, v, x, -180, 44, { color: CRM, align: 'center', wt: 900, fam: 'JBMono' }); });
      txt(g2, 'adds zeros →', VAULT, -228, 24, { color: GRN, align: 'center', wt: 900 }); txt(g2, '← hides zeros', VAULT, -172, 24, { color: RED, align: 'center', wt: 900 }); g2.restore(); }
    // ── compare: two SELECT tickets
    const wk = t > C.s5 ? seg(t, C.withoutW, C.withoutW + 0.5) : 0, ok = t > C.s5 ? seg(t, C.withW, C.withW + 0.5) : 0;
    ticket(g2, CMP - 260, -420, ['SELECT FROM mara', "WHERE matnr = '12'", '', ''], '0 rows', false, wk, t);
    ticket(g2, CMP + 260, -420, ['SELECT FROM mara', 'WHERE matnr =', '  @lv_matnr', "('0…012')"], '1 row', true, ok, t);
    // ── fix: the code slip
    codeSlip(g2, FIX, -380, 'CONVERT FIRST · THEN SELECT', ['DATA lv_matnr TYPE matnr.', "CALL FUNCTION 'CONVERSION_EXIT_MATN1_INPUT'", '  EXPORTING input  = ls_row-matnr', '  IMPORTING output = lv_matnr.', 'SELECT SINGLE FROM mara FIELDS matnr', '  WHERE matnr = @lv_matnr INTO @DATA(ls_mara).'],
      { t, w: 940, px: 26, hot: i => (i === 1 && t > C.fixW ? seg(t, C.fixW, C.fixW + 0.8) : 0) || (i === 5 && t > C.tblW ? seg(t, C.tblW, C.tblW + 0.8) : 0) });
    // ── senior bay: ALPHA 40 vs stored 18 vs MATN1
    const ak = t > C.fortyW ? seg(t, C.fortyW, C.fortyW + 1.4) : 0, mk = t > C.followW ? seg(t, C.followW, C.followW + 0.6) : 0;
    slip(g2, SEN, -640, Z18, { title: 'STORED IN MARA (18 DIGITS)', w: 900, px: 30 });
    slip(g2, SEN, -440, Z40, { title: 'ALPHA INTO A 40-CHAR FIELD', w: 900, px: 23, n: t > C.s7 ? Math.max(2, Math.floor(40 * ak)) : 2, col: ak >= 1 ? RED : INK });
    if (ak >= 1) txt(g2, '≠', SEN + 480, -540, 70, { color: RED, align: 'center', wt: 900 });
    if (mk > 0) { g2.save(); g2.globalAlpha = mk; slip(g2, SEN, -240, Z18, { title: 'MATN1 · FOLLOWS OMSL SETTINGS', w: 900, px: 30, col: '#1F7A4D' }); txt(g2, '=', SEN + 480, -340, 70, { color: GRN, align: 'center', wt: 900 }); g2.restore(); }
    // ── characters: client (asker) and junior
    const cPose = t < C.s3 ? (t > C.failW ? 'point' : 'cross') : t > C.s8 ? 'cheer' : 'cross', cMood = t < C.s3 ? 'angry' : t > C.s8 ? 'happy' : 'neutral';
    actor(g2, t > C.s8 ? 2400 : -330, FL, 1.05, t, 'boss', SEED(), { pose: cPose, mood: cMood, look: 1 });
    const jPose = t < C.blameW ? 'type' : t < C.lockW + 0.5 ? 'shrug' : 'facepalm', jMood = t < C.blameW ? 'think' : t < C.lockW ? 'smug' : 'shock';
    actor(g2, t > C.s8 ? 3400 : JUN - 420, FL, 1.05, t, 'dev', SEED(), { pose: t > C.s8 ? 'cheer' : jPose, mood: t > C.s8 ? 'happy' : jMood, look: -1 });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(159,183,184,0.35)'; [[-900, 700], [2200, 760], [5000, 720]].forEach(([x, y]) => { g2.beginPath(); g2.arc(x, y, 300, 0, TAU); g2.fill();   // blurred foreground vault wheels
    g2.strokeStyle = 'rgba(10,33,34,0.6)'; g2.lineWidth = 30; for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + t * 0.2; g2.beginPath(); g2.moveTo(x, y); g2.lineTo(x + Math.cos(a) * 280, y + Math.sin(a) * 280); g2.stroke(); } }); }, { dof: 0.7 });
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ["The upload can't find", 'material 12'], 230, 76, t, -1, ['12']);
  else if (t < C.s3) { headline(g, ['Every row fails'], 250, 82, t, C.s2, ['fails']); bubble(g, CX + 40, 1320, 'MM03 shows it. Why not found?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 760, -1); }
  else if (t < C.s4) { headline(g, ['The junior checks', 'everything else'], 230, 76, t, C.s3, ['else']); keyTag(g, CX, 1320, 'Every check passes', 'so the cause is elsewhere', seg(t, C.wrongW - 0.2, C.wrongW + 0.3), -0.02); }
  else if (t < C.s5) { headline(g, ['The table stores', 'the zeros'], 230, 76, t, C.s4, ['zeros']); keyTag(g, CX, 1320, 'Adds zeros in, hides them out', 'conversion exit', seg(t, C.termW - 0.1, C.termW + 0.4), 0.02); }
  else if (t < C.s6) { headline(g, ['Excel skips the screen'], 250, 74, t, C.s5, ['skips']); vs(g, 1300, seg(t, C.withoutW - 0.2, C.withoutW + 0.4), ['WITHOUT', "asks for '12': nothing"], ['WITH', 'padded value: found']); }
  else if (t < C.s7) { headline(g, ['Convert first,', 'then SELECT'], 230, 78, t, C.s6, ['convert']); keyTag(g, CX, 1320, 'Change the input, not the table', 'MATN1 for material numbers', seg(t, C.tblW - 0.1, C.tblW + 0.4), -0.02); }
  else if (t < C.s8) { headline(g, ['Senior detail:', 'ALPHA misses in S/4'], 230, 74, t, C.s7, ['alpha']); keyTag(g, CX, 1320, 'Follows your material settings', 'MATN1 · OMSL', seg(t, C.followW, C.followW + 0.4), 0.02); }
  else { headline(g, ['Screen shows 12,', 'table stores zeros'], 230, 72, t, C.s8, ['zeros']);
    chip(g, 1180, 'Which exit fits materials? Comment it', seg(t, C.cmW - 0.1, C.cmW + 0.4), RED, '#fff', 32);
    chip(g, 1290, 'Send this to whoever writes your uploads', seg(t, C.sendW - 0.1, C.sendW + 0.4), CRM, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.failW = K(s, 'exist', 0.6); return [['pop', s.t0 + 0.2], ['error', C.failW]]; }),
  junior: S(3, s => { C.chkW = K(s, 'master', 0.15); C.blameW = Math.max(C.chkW + 1.6, K(s, 'blames', 0.65)); C.wrongW = C.blameW; C.lockW = Math.max(C.blameW + 0.8, K(s, 'wrong', 0.88, C.blameW)); return [['tick', C.chkW], ['pop', C.blameW], ['land', C.lockW]]; }),
  term: S(4, s => { C.vaultW = s.t0 + 0.1; C.labelW = K(s, 'door', 0.12); C.clerkW = Math.max(C.labelW + 1.0, K(s, 'matches', 0.3, C.labelW)); C.zeroW = Math.max(C.clerkW + 1.5, K(s, 'eighteen', 0.5, C.clerkW));
    C.addW = Math.max(C.zeroW + 1.6, K(s, 'adds', 0.7, C.zeroW)); C.termW = Math.max(C.addW + 1.0, K(s, 'conversion', 0.9, C.addW)); return [['tick', C.labelW], ['error', C.clerkW + 0.3], ['digit', C.zeroW], ['ping', C.addW], ['land', C.termW]]; }),
  compare: S(5, s => { C.withoutW = K(s, 'without', 0.2); C.withW = Math.max(C.withoutW + 1.6, K(s, 'with', 0.65, C.withoutW + 0.6)); return [['error', C.withoutW + 0.9], ['tick', C.withW + 0.6]]; }),
  fix: S(6, s => { C.fixW = K(s, 'conversion', 0.45); C.tblW = Math.max(C.fixW + 1.2, K(s, 'table', 0.85, C.fixW)); return [['snap', C.fixW], ['tick', C.tblW]]; }),
  senior: S(7, s => { C.fortyW = K(s, 'forty', 0.4); C.followW = Math.max(C.fortyW + 1.8, K(s, 'follows', 0.85, C.fortyW)); return [['digit', C.fortyW], ['error', C.fortyW + 1.4], ['tick', C.followW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.6); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.85, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
