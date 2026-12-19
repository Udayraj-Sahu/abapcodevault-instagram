// Debugging & performance: parallel cursor (cinematic engine, 20 Dec 2026)
// CREATIVE DIRECTION: "The exam evaluation hall at 2 AM". A long night hall with a chalkboard wall, desks and piles of
// answer sheets (items) for each roll number (header). The slow way: for every roll number the examiner flips through the
// WHOLE pile (LOOP AT ... WHERE on a standard table = all items for every header); a chalk counter runs to
// 4,000,000,000 checks. The fast way: the pile is sorted by roll number with tabs, the examiner cuts the pile in half
// until he finds the first sheet (BINARY SEARCH -> sy-tabix), takes sheets until the number changes (EXIT): a parallel
// cursor. One continuous hall the camera travels along: chalkboard (hook) -> on-call teammate's laptop (asker) -> slow
// code card (red examiner's pen) -> two desks unsorted vs sorted (analogy + term) -> code card 1 (SORT + READ BINARY
// SEARCH, the pile halves) -> code card 2 (LOOP FROM + EXIT) -> two chalk counters -> trap desk (unsorted pile = wrong total;
// SORTED table key).
// Motion: headline = letters CHALKED one by one with a bobbing chalk stick and dust; wrong = a red EXAMINER'S PEN slashes
// a cross over the slow code and circles 0/10; entrance = answer sheets DEALT onto the desk like cards; emphasis = a
// CHALK CIRCLE is drawn around the key token; labels = ROLL-NUMBER SLIPS under a binder clip; numbers = chalk counters
// rewritten digit by digit with an eraser smudge.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const MID = '#0E1424', MID2 = '#141C30', BRD = '#1B2B27', CHK = '#EDEDE4', BLUE = '#7CB8FF', RED = '#E5484D', PAP = '#F4F0E6', INK = '#16181F', WOOD = '#6B4A2E', GRN = '#4FD18B';
const C = {}, TAU = Math.PI * 2;
const FL = 430, LAP = -1150, SLOW = 0, DESKS = 1450, CODE1 = 2750, CODE2 = 4000, CNT = 5250, TRAP = 6500;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'ex';
const ei2 = x => x * x;

// ───────── world ─────────
function hall(g) { g.fillStyle = MID; g.fillRect(-3400, -2400, 12600, FL + 2400); g.fillStyle = MID2; for (let x = -3400; x < 9200; x += 520) g.fillRect(x, -2400, 18, FL + 2400);
  g.fillStyle = BRD; g.fillRect(-3400, -1150, 12600, 620); g.fillStyle = '#5A4632'; g.fillRect(-3400, -540, 12600, 22); g.fillStyle = 'rgba(237,237,228,0.05)'; for (let i = 0; i < 40; i++) g.fillRect(-3400 + i * 320, -1100 + (i * 97) % 500, 180, 6);
  g.fillStyle = '#0A0F1B'; g.fillRect(-3400, FL, 12600, 1400); g.strokeStyle = 'rgba(124,184,255,0.08)'; g.lineWidth = 3; for (let x = -3400; x < 9200; x += 200) { g.beginPath(); g.moveTo(x, FL); g.lineTo(x - 400, FL + 1400); g.stroke(); } }
function desk(g, x, w = 900) { lift(g, 12, 0.45); g.fillStyle = WOOD; g.fillRect(x - w / 2, 120, w, 36); flat(g); g.fillStyle = '#4A321F'; g.fillRect(x - w / 2 + 30, 156, 26, FL - 156); g.fillRect(x + w / 2 - 56, 156, 26, FL - 156); }
function pile(g, x, y, n, o = {}) {   // pile of answer sheets: n visible sheets, optional roll-number tabs (sorted) or mixed
  for (let i = 0; i < n; i++) { const dx = o.sorted ? 0 : Math.sin(i * 2.3) * 14, yy = y - i * 9; g.fillStyle = i === o.hot ? '#FFF6C9' : PAP; g.fillRect(x - 170 + dx, yy - 8, 340, 9); g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(x - 170 + dx, yy, 340, 1);
    if (o.tabs && i % 4 === 0) { const col = ['#7CB8FF', '#4FD18B', '#F2B84B', '#E57AB0', '#B79CFF'][(i / 4) % 5]; g.fillStyle = col; g.fillRect(x + 170, yy - 9, 26, 10); } } }
function sheet(g, x, y, roll, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.globalAlpha = o.a ?? 1; lift(g, 8, 0.35); g.fillStyle = PAP; rr(g, -90, -120, 180, 240, 4); g.fill(); flat(g);
  g.fillStyle = 'rgba(22,24,31,0.25)'; for (let i = 0; i < 6; i++) g.fillRect(-64, -40 + i * 26, 128, 5); txt(g, roll, 0, -84, 30, { color: o.col || INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function chalkCounter(g, x, y, val, label, col = CHK) { const s = Math.floor(val).toLocaleString('en-US'); txt(g, s, x, y, 92, { color: col, align: 'center', wt: 800, fam: 'JBMono' });
  txt(g, label, x, y + 82, 34, { color: 'rgba(237,237,228,0.75)', align: 'center', wt: 800 }); }
const KW = /^(LOOP|AT|INTO|DATA\(|WHERE|ENDLOOP\.|SORT|BY|READ|TABLE|TRANSPORTING|NO|FIELDS\.?|WITH|KEY|BINARY|SEARCH\.|FROM|IF|EXIT\.|ENDIF\.|TYPE|SORTED|OF|NON-UNIQUE)$/;
function codeCard(g, x, y, title, lines, o = {}) { const w = o.w || 900, h = 104 + lines.length * 54; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1; lift(g, 14, 0.45); g.fillStyle = '#121A2C'; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); flat(g);
  g.strokeStyle = 'rgba(124,184,255,0.45)'; g.lineWidth = 3; g.stroke(); txt(g, title, -w / 2 + 30, -h / 2 + 36, 26, { color: BLUE, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 92 + i * 54; let xx = -w / 2 + 30; g.font = `700 ${o.px || 28}px JBMono`;
    l.split(/(\s+)/).forEach(tk => { const col = tk.startsWith('"') ? '#7A8BA8' : KW.test(tk) ? BLUE : tk.includes('sy-tabix') || tk.includes('lv_from') ? '#F2B84B' : CHK; txt(g, tk, xx, yy, o.px || 28, { color: col, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; });
    const c = o.circle ? o.circle(i) : 0; if (c > 0) { const tw = g.measureText(l.trim()).width, lx = -w / 2 + 30 + g.measureText(l.match(/^\s*/)[0]).width; chalkCircle(g, lx + tw / 2, yy, tw / 2 + 30, 40, c); } });
  if (o.pen > 0) redPen(g, w, h, o.pen); g.restore(); }
function chalkCircle(g, x, y, rx, ry, k) { g.save(); g.strokeStyle = 'rgba(237,237,228,0.95)'; g.lineWidth = 6; g.lineCap = 'round'; g.setLineDash([22, 5]); g.beginPath();
  const n = Math.round(60 * clamp(k)); for (let i = 0; i <= n; i++) { const a = -2.6 + (i / 60) * TAU * 1.08, j = Math.sin(i * 1.7) * 3; const px = x + Math.cos(a) * (rx + j), py = y + Math.sin(a) * (ry + j); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }
function redPen(g, w, h, k) { g.save(); g.strokeStyle = RED; g.lineWidth = 14; g.lineCap = 'round'; const a = clamp(k * 2), b = clamp(k * 2 - 1);
  g.beginPath(); g.moveTo(-w / 2 + 40, -h / 2 + 70); g.lineTo(lerp(-w / 2 + 40, w / 2 - 40, a), lerp(-h / 2 + 70, h / 2 - 30, a)); g.stroke();
  if (b > 0) { g.beginPath(); g.moveTo(w / 2 - 40, -h / 2 + 70); g.lineTo(lerp(w / 2 - 40, -w / 2 + 40, b), lerp(-h / 2 + 70, h / 2 - 30, b)); g.stroke(); g.lineWidth = 8; g.beginPath(); g.arc(w / 2 - 110, -h / 2 + 10, 70, 0, TAU * b); g.stroke(); txt(g, '0/10', w / 2 - 110, -h / 2 + 10, 40, { color: RED, align: 'center', wt: 900 }); } g.restore(); }
function laptop(g, x, y, k) { lift(g, 10, 0.4); g.fillStyle = '#2A3346'; rr(g, x - 260, y - 330, 520, 330, 14); g.fill(); flat(g); g.fillStyle = '#0B1020'; rr(g, x - 240, y - 312, 480, 294, 6); g.fill(); g.fillStyle = '#3A445A'; g.fillRect(x - 300, y, 600, 20);
  txt(g, 'SM37 · ZDELIVERY_SUM', x - 220, y - 280, 22, { color: BLUE, wt: 800, fam: 'JBMono' }); txt(g, 'Active', x - 220, y - 230, 30, { color: '#F2B84B', wt: 900 }); txt(g, `${Math.floor(38 + k * 4)} min`, x - 220, y - 180, 54, { color: CHK, wt: 900, fam: 'JBMono' });
  txt(g, '20,000 deliveries', x - 220, y - 110, 26, { color: CHK, wt: 700 }); txt(g, '2,00,000 items', x - 220, y - 70, 26, { color: CHK, wt: 700 }); }

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // letters chalked one by one, a chalk stick bobs at the edge, dust falls
  g.save(); g.font = `800 ${size}px InterTight`; const lh = size * 1.18, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 46, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(27,43,39,0.95)'; rr(g, x0, y0, bw, bh, 6); g.fill(); g.strokeStyle = '#5A4632'; g.lineWidth = 10; g.stroke();
  let n = 0, tip = null; lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const yy = y0 + 23 + lh * (i + 0.5);
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w,]/g, '').toLowerCase()); [...(w + ' ')].forEach(ch => { const k = seg(t, t0 + n * 0.022, t0 + n * 0.022 + 0.06); n++; const cw = g.measureText(ch).width;
        if (k > 0) { g.save(); g.globalAlpha = 0.35 + 0.65 * k; txt(g, ch, x, yy, size, { color: on ? BLUE : CHK, wt: 800 }); g.restore(); if (k < 1) tip = [x + cw, yy]; } x += cw; }); }); });
  if (tip) { g.save(); g.translate(tip[0], tip[1] - 30 + Math.sin(t * 40) * 6); g.rotate(-0.6); g.fillStyle = '#F4F4EC'; rr(g, -10, -60, 20, 70, 4); g.fill(); g.restore(); g.fillStyle = 'rgba(237,237,228,0.6)'; for (let j = 0; j < 6; j++) g.fillRect(tip[0] + (j * 13) % 20 - 10, tip[1] + 20 + ((t * 300 + j * 40) % 60), 3, 3); }
  g.restore(); }
function slip(g, x, y, plain, term, a, rot = 0) {   // roll-number slip under a binder clip
  if (a <= 0) return; g.save(); g.translate(x, y + (1 - eo(clamp(a * 1.6))) * -60); g.rotate(rot); g.globalAlpha = clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 90;
  lift(g, 10, 0.4); g.fillStyle = PAP; rr(g, -w / 2, -56, w, 116, 4); g.fill(); flat(g); g.strokeStyle = 'rgba(124,184,255,0.35)'; g.lineWidth = 2; for (let yy = -20; yy < 60; yy += 28) { g.beginPath(); g.moveTo(-w / 2 + 10, yy); g.lineTo(w / 2 - 10, yy); g.stroke(); }
  g.fillStyle = '#20242E'; rr(g, -50, -76, 100, 36, 6); g.fill(); g.fillStyle = '#9AA3B5'; g.fillRect(-30, -96, 6, 24); g.fillRect(24, -96, 6, 24);
  txt(g, plain, 0, -14, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 32, 26, { color: '#2C63B0', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function bubble(g, x, y, s, a, w = 780, tail = 1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: SLOW, y: -640, dolly: 0.1 }], [C.s2 - 0.2, { x: SLOW, y: -620, dolly: 0.02 }, 'lin'],
    [C.s2 + 1.0, { x: LAP, y: -260, dolly: -0.1, rot: 0.01 }, 'io'], [C.s3 - 0.2, { x: LAP + 30, y: -260, dolly: -0.06, rot: 0.01 }, 'lin'],
    [C.s3 + 0.9, { x: SLOW, y: -230, dolly: -0.05, rot: 0 }, 'o'], [C.s4 - 0.2, { x: SLOW, y: -230, dolly: 0.04 }, 'lin'],
    [C.s4 + 1.1, { x: DESKS, y: -200, dolly: -0.35 }, 'io'], [C.s5 - 0.2, { x: DESKS, y: -200, dolly: -0.32 }, 'lin'],
    [C.s5 + 1.0, { x: CODE1, y: -330, dolly: 0.0, rot: -0.01 }, 'i'], [C.s6 - 0.2, { x: CODE1, y: -330, dolly: 0.05, rot: -0.01 }, 'lin'],
    [C.s6 + 0.9, { x: CODE2, y: -330, dolly: 0.02, rot: 0 }, 'o'], [C.s7 - 0.2, { x: CODE2, y: -330, dolly: 0.06 }, 'lin'],
    [C.s7 + 1.1, { x: CNT, y: -650, dolly: -0.15 }, 'io'], [C.s8 - 0.2, { x: CNT, y: -650, dolly: -0.12 }, 'lin'],
    [C.s8 + 1.1, { x: TRAP, y: -300, dolly: -0.12 }, 'io'], [C.s9 - 0.2, { x: TRAP, y: -300, dolly: -0.08 }, 'lin'],
    [C.s9 + 1.8, { x: 3300, y: -500, dolly: -1.0 }, 'io'], [C.end, { x: 3300, y: -520, dolly: -1.05 }]];
  const cam = camAt(keys, t);
  g.fillStyle = MID; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 200, r: 1500, warm: 'rgba(200,220,255,0.10)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#0A0F1C'; g2.fillRect(-4200, -2800, 14800, 3400); g2.fillStyle = 'rgba(124,184,255,0.06)'; for (let x = -4200; x < 10600; x += 700) { rr(g2, x, -2200, 260, 600, 120); g2.fill(); } }, { dof: 0.4 });   // tall arched windows
  layer(g, cam, 1, g2 => { hall(g2);
    // chalkboard counter over the slow code (hook)
    const cnt = t < C.s4 ? 4e9 * (t < C.s2 ? lerp(0.3, 1, eo(seg(t, 0, 2.0))) : 1) : 4e9; if (t < C.s2 + 1.2) chalkCounter(g2, SLOW, -900, cnt, 'checks for one report', t < C.s2 ? CHK : RED);
    codeCard(g2, SLOW, -250, 'ZDELIVERY_SUM · the slow way', ['LOOP AT lt_likp INTO DATA(ls_likp).', '  LOOP AT lt_lips INTO DATA(ls_lips)', '       WHERE vbeln = ls_likp-vbeln.', '    " add up the item quantity', '  ENDLOOP.', 'ENDLOOP.'],
      { circle: i => i === 2 && t > C.whereW ? seg(t, C.whereW, C.whereW + 0.6) : 0, pen: t > C.penW ? seg(t, C.penW, C.penW + 1.0) : 0 });
    // on-call laptop
    desk(g2, LAP, 760); laptop(g2, LAP - 60, 120, seg(t, C.s2, C.s3));
    // analogy desks: unsorted vs sorted
    desk(g2, DESKS - 450, 760); desk(g2, DESKS + 450, 760);
    const un = t > C.unW ? seg(t, C.unW, C.unW + 2.4) : 0; pile(g2, DESKS - 450, 110, 26, { hot: Math.floor(un * 26) }); txt(g2, 'UNSORTED', DESKS - 450, -330, 40, { color: RED, align: 'center', wt: 900, ls: 3 });
    if (un > 0 && un < 1) sheet(g2, DESKS - 450 + Math.sin(un * 30) * 120, -120, ['4711', '1203', '0890', '4711', '2550'][Math.floor(un * 25) % 5], { rot: Math.sin(un * 20) * 0.2 });
    const so = t > C.soW ? seg(t, C.soW, C.soW + 1.6) : 0; pile(g2, DESKS + 450, 110, 26, { sorted: true, tabs: true, hot: so > 0 ? 12 : -1 }); txt(g2, 'SORTED', DESKS + 450, -330, 40, { color: GRN, align: 'center', wt: 900, ls: 3 });
    if (so > 0) [0, 1, 2].forEach(i => sheet(g2, DESKS + 300 + i * 150, -130 - i * 6, '4711', { a: clamp(so * 3 - i * 0.6), rot: (i - 1) * 0.08, col: GRN }));
    // code 1: SORT + READ BINARY SEARCH, the pile halves
    codeCard(g2, CODE1, -560, '1 · SORT once   2 · READ per header', ['SORT lt_lips BY vbeln.', 'READ TABLE lt_lips TRANSPORTING NO FIELDS', '     WITH KEY vbeln = ls_likp-vbeln', '     BINARY SEARCH.', 'DATA(lv_from) = sy-tabix.'],
      { w: 940, px: 27, circle: i => (i === 0 && t > C.sortW && t < C.binW) ? seg(t, C.sortW, C.sortW + 0.5) : (i === 3 && t > C.binW && t < C.tabW) ? seg(t, C.binW, C.binW + 0.5) : (i === 4 && t > C.tabW) ? seg(t, C.tabW, C.tabW + 0.5) : 0 });
    desk(g2, CODE1, 900); { const hk = t > C.binW ? seg(t, C.binW, C.binW + 1.6) : 0, steps = Math.floor(hk * 4.99); let lo = 0, hi = 40; for (let s = 0; s < steps; s++) { const mid = (lo + hi) >> 1; if (mid < 22) lo = mid; else hi = mid; }
      for (let i = 0; i < 40; i++) { const inR = i >= lo && i <= hi; g2.fillStyle = i === 22 && hk >= 1 ? '#F2B84B' : inR ? PAP : 'rgba(244,240,230,0.18)'; g2.fillRect(CODE1 - 400 + i * 20, 20, 14, 90); }
      if (hk > 0) txt(g2, hk >= 1 ? 'first 4711 at position 22' : 'cut in half: ' + (steps + 1) + 'x', CODE1, -60, 36, { color: hk >= 1 ? '#F2B84B' : CHK, align: 'center', wt: 900 }); }
    // code 2: LOOP FROM + EXIT
    codeCard(g2, CODE2, -560, '3 · LOOP FROM, EXIT on change', ['LOOP AT lt_lips INTO DATA(ls_lips)', '     FROM lv_from.', '  IF ls_lips-vbeln <> ls_likp-vbeln.', '    EXIT.', '  ENDIF.', 'ENDLOOP.'],
      { circle: i => (i === 1 && t > C.fromW && t < C.chW) ? seg(t, C.fromW, C.fromW + 0.5) : (i === 3 && t > C.chW) ? seg(t, C.chW, C.chW + 0.5) : 0 });
    desk(g2, CODE2, 900); { const wk = t > C.fromW ? seg(t, C.fromW, C.chW + 0.6) : 0; ['4711', '4711', '4711', '4712', '4712'].forEach((r, i) => { const vis = wk * 5 > i, stop = i === 3 && t > C.chW;
        sheet(g2, CODE2 - 360 + i * 180, 0, r, { a: vis ? 1 : 0.25, col: stop ? RED : i < 3 ? GRN : INK, rot: 0 }); if (stop) txt(g2, 'EXIT', CODE2 - 360 + i * 180, 160, 40, { color: RED, align: 'center', wt: 900 }); }); }
    // counters
    { const a = t > C.woW ? seg(t, C.woW, C.woW + 1.2) : 0, b = t > C.wiW ? seg(t, C.wiW, C.wiW + 1.2) : 0; chalkCounter(g2, CNT - 10, -930, 4e9 * eo(a), 'without: checks', RED); chalkCounter(g2, CNT - 10, -620, 200000 * eo(b), 'with: reads', GRN);
      if (b >= 1) { g2.save(); g2.globalAlpha = seg(t, C.wiW + 1.2, C.wiW + 1.6); txt(g2, 'SAT: compare the loop time', CNT, -380, 36, { color: BLUE, align: 'center', wt: 900 }); g2.restore(); } }
    // trap desk
    desk(g2, TRAP, 900); const fk = t > C.forgetW ? seg(t, C.forgetW, C.forgetW + 0.8) : 0; pile(g2, TRAP - 220, 110, 22, {}); txt(g2, 'not sorted', TRAP - 220, -110, 34, { color: RED, align: 'center', wt: 900 });
    if (fk > 0) { g2.save(); g2.globalAlpha = clamp(fk * 2); txt(g2, 'total: 12 pcs  (should be 40)', TRAP + 250, -40, 32, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); txt(g2, 'no dump', TRAP + 250, 20, 32, { color: CHK, align: 'center', wt: 800 }); g2.restore(); }
    codeCard(g2, TRAP, -620, 'new code: let the key do it', ['DATA lt_lips TYPE SORTED TABLE OF lips', '     WITH NON-UNIQUE KEY vbeln.', 'LOOP AT lt_lips INTO DATA(ls_lips)', '     WHERE vbeln = ls_likp-vbeln.'],
      { w: 900, px: 27, a: t > C.secW ? seg(t, C.secW, C.secW + 0.6) : 0, circle: i => i === 0 && t > C.secW + 0.6 ? seg(t, C.secW + 0.6, C.secW + 1.2) : 0 });
    // the on-call teammate (asker) and the developer
    actor(g2, LAP + 420, FL - 170, 1.3, t, 'staff', SEED(), { pose: t < C.s3 ? 'point' : t > C.s9 ? 'cheer' : 'cross', mood: t < C.s3 ? 'sweat' : t > C.s9 ? 'happy' : 'think', look: -1 });
    actor(g2, DESKS + 30, FL - 170, 1.25, t, 'intern', SEED() + 'd', { pose: t > C.soW && t < C.s5 ? 'point' : 'stand', mood: t > C.unW && t < C.soW ? 'sweat' : 'happy', look: 1 });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(107,74,46,0.9)'; [[-600, 1200], [2100, 1260], [4600, 1220], [7200, 1240]].forEach(([x, y]) => g2.fillRect(x - 380, y, 760, 50)); }, { dof: 0.7 });   // foreground desk edges, blurred
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['One nested loop:', '4 billion checks'], 230, 78, t, -2, ['billion']);
  else if (t < C.s3) { headline(g, ['2 AM: the report', 'is stuck'], 240, 76, t, C.s2, ['stuck']); bubble(g, CX + 40, 640, 'Delivery report stuck for 40 min!', seg(t, C.s2 + 0.2, C.s2 + 0.6), 760, -1); }
  else if (t < C.s4) { headline(g, ['WHERE reads', 'every item'], 240, 80, t, C.s3, ['every']); slip(g, CX, 1320, '20,000 x 2,00,000 = 4 billion', 'LOOP ... WHERE on a standard table', seg(t, C.billW - 0.2, C.billW + 0.3), -0.01); }
  else if (t < C.s5) { headline(g, ['Sorted pile:', 'jump, take, stop'], 240, 76, t, C.s4, ['jump', 'stop']); slip(g, CX, 1320, 'Jump to the first, stop on change', 'parallel cursor', seg(t, C.parW - 0.1, C.parW + 0.4), 0.01); }
  else if (t < C.s6) { headline(g, ['Find the start', 'in a few cuts'], 240, 76, t, C.s5, ['start']); slip(g, CX, 1320, 'Position of the first item', 'sy-tabix', seg(t, C.tabW, C.tabW + 0.4), -0.01); }
  else if (t < C.s7) { headline(g, ['Walk, then stop'], 260, 80, t, C.s6, ['stop']); slip(g, CX, 1320, 'Each item read about once', 'EXIT when vbeln changes', seg(t, C.chW + 0.4, C.chW + 0.8), 0.01); }
  else if (t < C.s8) { headline(g, ['Without vs with'], 260, 80, t, C.s7, ['with']); }
  else if (t < C.s9) { headline(g, ['The trap:', 'forget the SORT'], 240, 78, t, C.s8, ['sort']); slip(g, CX, 1320, 'Same speed, less code', 'SORTED table or secondary key', seg(t, C.secW + 0.3, C.secW + 0.7), -0.01); }
  else { headline(g, ['Sort, search,', 'loop FROM, exit'], 240, 76, t, C.s9, ['from', 'exit']);
    chip(g, 1180, 'Which field gives the start position?', seg(t, C.cmW - 0.1, C.cmW + 0.4), BLUE, INK, 32);
    chip(g, 1290, 'Send this to your on-call buddy', seg(t, C.sendW - 0.1, C.sendW + 0.4), PAP, INK, 30); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => [['notify', s.t0 + 0.3], ['pop', s.t0 + 0.5]]),
  slow: S(3, s => { C.whereW = K(s, 'where', 0.3); C.billW = Math.max(C.whereW + 1.5, K(s, 'billion', 0.85, C.whereW)); C.penW = C.billW + 0.3; return [['tick', C.whereW], ['error', C.penW]]; }),
  term: S(4, s => { C.unW = K(s, 'unsorted', 0.25); C.soW = Math.max(C.unW + 2.0, K(s, 'sorted', 0.55, C.unW + 0.6)); C.parW = Math.max(C.soW + 1.0, K(s, 'parallel', 0.85, C.soW)); return [['tick', C.unW], ['snap', C.soW], ['land', C.parW]]; }),
  code1: S(5, s => { C.sortW = K(s, 'sort', 0.15); C.binW = Math.max(C.sortW + 1.0, K(s, 'binary', 0.5, C.sortW)); C.tabW = Math.max(C.binW + 1.8, K(s, 'tabix', 0.85, C.binW)); return [['tick', C.sortW], ['snap', C.binW], ['tick', C.tabW]]; }),
  code2: S(6, s => { C.fromW = K(s, 'from', 0.3); C.chW = Math.max(C.fromW + 1.2, K(s, 'changes', 0.6, C.fromW)); return [['tick', C.fromW], ['error', C.chW]]; }),
  compare: S(7, s => { C.woW = K(s, 'without', 0.1); C.wiW = Math.max(C.woW + 1.4, K(s, 'with', 0.45, C.woW + 0.8)); return [['error', C.woW + 0.6], ['snap', C.wiW + 0.6]]; }),
  trap: S(8, s => { C.forgetW = K(s, 'forget', 0.2); C.secW = Math.max(C.forgetW + 2.0, K(s, 'secondary', 0.7, C.forgetW)); return [['error', C.forgetW + 0.4], ['tick', C.secW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
