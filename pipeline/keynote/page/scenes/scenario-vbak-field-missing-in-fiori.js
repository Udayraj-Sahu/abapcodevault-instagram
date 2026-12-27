// 13:00 scenario as an interview question: "You added a field to VBAK. Fiori doesn't show it. Why?" (cinematic engine, 28 Dec 2026)
// CREATIVE DIRECTION: "The chai stall menu board". The kitchen cooks a new dish, but customers only order from the menu
// board, and the waiter only carries what is on the board. Table (kitchen) -> CDS view (menu board) -> OData service
// (waiter with a tray) -> Fiori app (the customer's table card). The new field ZZPRIORITY is a paper chit that has to
// travel up every layer. A four-step ladder diagram TABLE > VIEW > SERVICE > SCREEN grows on screen.
// Motion: headline = SPLIT-FLAP words flip down from their top half; wrong = the "refresh the app" chit is DUNKED in a
// tea glass and dissolves; entrance = things slide in on a steel TRAY; emphasis = a STEAM swirl circles the key word;
// labels = paper chits held by a wooden CLOTHES-PEG; numbers = CHALK TALLY marks.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const TEAL = '#0D3B3E', TEAL2 = '#145257', WOOD = '#8A5A34', WOOD2 = '#6B4226', CHALKB = '#1F2B26', CHALK = '#EDEFE6', CHAI = '#C98A4B', MINT = '#2EE6A6', PAPER = '#FBF4E2', INK = '#1B1B1B', RED = '#FF5A4F', TIN = '#B8C1C6', SAFF = '#FFB547';
const C = {}, TAU = Math.PI * 2;
const FL = 440, KIT = -1500, BOARD = 0, WAIT = 1500, TABLE = 3000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'chai';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g, t) {
  g.fillStyle = TEAL2; g.fillRect(-3200, -2600, 9200, FL + 2600);
  for (let x = -3200; x < 6000; x += 300) { g.fillStyle = 'rgba(255,255,255,0.035)'; g.fillRect(x, -2600, 150, FL + 2600); }   // painted wall stripes
  g.fillStyle = '#F2C14E'; for (let x = -3200; x < 6000; x += 90) { g.beginPath(); g.moveTo(x, -1180); g.lineTo(x + 45, -1100); g.lineTo(x + 90, -1180); g.fill(); }   // bunting
  g.fillStyle = WOOD2; g.fillRect(-3200, FL, 9200, 50); g.fillStyle = '#082427'; g.fillRect(-3200, FL + 50, 9200, 1400);
}
function peg(g, x, y) { g.fillStyle = '#C79A5B'; rr(g, x - 9, y - 30, 18, 52, 5); g.fill(); g.fillStyle = '#9C7442'; g.fillRect(x - 2, y - 30, 4, 52); }
function chit(g, x, y, plain, term, a, bg = PAPER, rot = -0.03) {   // pegged paper chit: plain big, term small
  if (a <= 0) return; g.save(); g.translate(x, y + lerp(-24, 0, eo(clamp(a)))); g.rotate(rot + Math.sin(a * 6) * 0.02 * (1 - clamp(a))); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 33px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 70;
  lift(g, 8, 0.4); g.fillStyle = bg; g.beginPath(); g.moveTo(-w / 2, -46); g.lineTo(w / 2, -46); for (let x = w / 2; x > -w / 2; x -= 20) g.lineTo(x - 10, 46 + (x / 20 % 2 ? 5 : -2)); g.closePath(); g.fill(); flat(g);
  txt(g, plain, 0, -10, 33, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 26, 22, { color: '#0B6B57', align: 'center', wt: 800, fam: 'JBMono' }); peg(g, 0, -46); g.restore();
}
function steam(g, x, y, w, k) {   // steam swirl circling a word
  if (k <= 0) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath();
  const n = 60, m = Math.floor(n * clamp(k)); for (let i = 0; i <= m; i++) { const a = (i / n) * TAU * 1.1 - 1.4, r = 1 + Math.sin(i * 0.6) * 0.06; const px = x + Math.cos(a) * (w / 2 + 24) * r, py = y + Math.sin(a) * 40 * r; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.stroke(); g.restore();
}
function kitchen(g, t) {   // the table VBAK = the kitchen with labelled pots
  const x = KIT; g.fillStyle = '#3B2A1E'; rr(g, x - 520, -260, 1040, 700, 18); g.fill(); txt(g, 'KITCHEN = TABLE VBAK', x, -210, 30, { color: SAFF, align: 'center', wt: 900, ls: 3 });
  g.fillStyle = '#2A2A2A'; g.fillRect(x - 480, 160, 960, 40);
  const pots = ['VBELN', 'ERDAT', 'AUART', 'KUNNR'], nk = at(C.appendW, 0.7)(t);
  pots.forEach((p, i) => { const xx = x - 380 + i * 200; lift(g, 10, 0.4); g.fillStyle = TIN; rr(g, xx - 80, 20, 160, 140, 18); g.fill(); flat(g); g.fillStyle = '#8E989E'; g.fillRect(xx - 92, 10, 184, 16);
    txt(g, p, xx, 92, 26, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); });
  if (nk > 0) { const xx = x, yy = lerp(-160, -120, eo(nk)); g.save(); g.globalAlpha = clamp(nk * 2); lift(g, 14, 0.45); g.fillStyle = SAFF; rr(g, xx - 150, yy - 70, 300, 140, 20); g.fill(); flat(g);
    txt(g, 'ZZPRIORITY', xx, yy - 12, 32, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'new dish · append', xx, yy + 30, 22, { color: '#5A3A10', align: 'center', wt: 800 }); g.restore(); }
  for (let i = 0; i < 5; i++) { const yy = -300 - ((t * 60 + i * 70) % 300); g.strokeStyle = `rgba(255,255,255,${0.12 - ((t * 60 + i * 70) % 300) / 3000})`; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 200 + i * 100, yy); g.quadraticCurveTo(x - 170 + i * 100, yy - 40, x - 200 + i * 100, yy - 80); g.stroke(); }
}
function board(g, t) {   // CDS view = chalk menu board listing its fields one by one
  const x = BOARD, y = -460, has = t > C.listW, k = at(C.extW, 0.9)(t);
  g.fillStyle = WOOD; rr(g, x - 420, y - 470, 840, 940, 16); g.fill(); g.fillStyle = CHALKB; rr(g, x - 390, y - 440, 780, 880, 10); g.fill();
  txt(g, 'MENU = CDS VIEW', x, y - 380, 34, { color: CHALK, align: 'center', wt: 900, ls: 3 }); txt(g, 'C_SalesOrder...', x, y - 330, 24, { color: 'rgba(237,239,230,0.55)', align: 'center', wt: 700, fam: 'JBMono' });
  ['SalesOrder', 'CreationDate', 'OrderType', 'SoldToParty'].forEach((f, i) => { const yy = y - 230 + i * 100, a = has ? at(C.listW + i * 0.3)(t) : 1;
    g.save(); g.globalAlpha = a; txt(g, '· ' + f, x - 320, yy, 40, { color: CHALK, wt: 800, fam: 'JBMono' }); g.restore(); });
  const yy = y + 190; if (t > C.missW && k <= 0) { g.save(); g.setLineDash([12, 10]); g.strokeStyle = 'rgba(255,90,79,0.8)'; g.lineWidth = 4; g.strokeRect(x - 330, yy - 40, 620, 80); g.restore(); txt(g, 'ZZPRIORITY?  not on the board', x - 310, yy, 30, { color: RED, wt: 800 }); }
  if (k > 0) { g.save(); g.beginPath(); g.rect(x - 340, yy - 50, 680 * eo(k), 100); g.clip(); txt(g, '· Priority', x - 320, yy, 40, { color: MINT, wt: 900, fam: 'JBMono' }); g.restore(); }
  // tally: fields on the board
  const n = 4 + (k > 0.8 ? 1 : 0); g.strokeStyle = CHALK; g.lineWidth = 6; for (let i = 0; i < n; i++) { const xx = x + 220 + (i < 4 ? i * 22 : 0); g.beginPath(); if (i < 4) { g.moveTo(xx, y + 330); g.lineTo(xx, y + 400); } else { g.moveTo(x + 205, y + 390); g.lineTo(x + 300, y + 340); } g.stroke(); }
}
function waiter(g, t, x) {   // OData service = waiter carrying a tray of chits
  g.fillStyle = TIN; g.beginPath(); g.ellipse(x + 120, -60, 190, 30, 0, 0, TAU); g.fill();
  const items = ['SalesOrder', 'CreationDate', 'OrderType', 'SoldToParty'].concat(t > C.uiW ? ['Priority'] : []);
  items.forEach((s, i) => { const a = s === 'Priority' ? at(C.uiW, 0.7)(t) : 1; g.save(); g.globalAlpha = a; g.fillStyle = s === 'Priority' ? '#DFFBEF' : PAPER; rr(g, x - 50 + (i % 3) * 120, -130 - Math.floor(i / 3) * 56, 112, 46, 6); g.fill();
    txt(g, s.slice(0, 8), x + 6 + (i % 3) * 120, -107 - Math.floor(i / 3) * 56, 18, { color: INK, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); });
  txt(g, 'WAITER = ODATA SERVICE', x + 120, -330, 28, { color: SAFF, align: 'center', wt: 900, ls: 3 });
}
function phone(g, t) {   // Fiori app on the customer's table
  const x = TABLE, y = -360, show = t > C.showW, k = at(C.showW, 0.7)(t);
  g.fillStyle = WOOD; g.fillRect(x - 520, 120, 1040, 40); lift(g, 20, 0.5); g.fillStyle = '#121212'; rr(g, x - 280, y - 480, 560, 900, 56); g.fill(); flat(g);
  g.fillStyle = '#F4F6F8'; rr(g, x - 250, y - 440, 500, 820, 34); g.fill(); g.fillStyle = '#354A5F'; rr(g, x - 250, y - 440, 500, 90, { upperLeft: 34, upperRight: 34 }); g.fill();
  txt(g, 'Sales Order 4711', x - 220, y - 395, 28, { color: '#fff', wt: 800 });
  [['Order type', 'OR'], ['Sold-to', '10045'], ['Created', '28.12.2026']].concat(show ? [['Priority', 'HIGH']] : []).forEach(([l, v], i) => { const yy = y - 280 + i * 120, a = l === 'Priority' ? k : 1;
    g.save(); g.globalAlpha = a; txt(g, l, x - 210, yy - 18, 24, { color: '#6A7380', wt: 700 }); txt(g, v, x - 210, yy + 22, 34, { color: l === 'Priority' ? '#0B6B57' : '#1D2D3E', wt: 900 }); g.restore(); });
  if (!show && t > C.missW) txt(g, 'no Priority field', x, y + 260, 30, { color: RED, align: 'center', wt: 900 });
  txt(g, 'CUSTOMER = FIORI APP', x, -900, 28, { color: SAFF, align: 'center', wt: 900, ls: 3 });
}
function ladder(g, y, steps, a) {   // TABLE > VIEW > SERVICE > SCREEN grows one rung at a time
  if (a <= 0) return; const names = ['TABLE', 'VIEW', 'SERVICE', 'SCREEN'], w = 220, x0 = CX - (names.length * w + 3 * 24) / 2;
  g.save(); g.globalAlpha = clamp(a * 2); names.forEach((n, i) => { const k = steps[i] || 0, x = x0 + i * (w + 24); if (k <= 0 && i > 0) return;
    const ok = k >= 1; g.fillStyle = ok ? '#0B3B33' : 'rgba(8,36,39,0.9)'; rr(g, x, y - 46, w, 92, 14); g.fill(); g.strokeStyle = ok ? MINT : RED; g.lineWidth = 4; g.stroke();
    txt(g, n, x + w / 2 - 14, y, 28, { color: CHALK, align: 'center', wt: 900 }); txt(g, ok ? '\u2713' : '\u2715', x + w - 30, y, 30, { color: ok ? MINT : RED, align: 'center', wt: 900 });
    if (i < 3) txt(g, '\u203A', x + w + 12, y, 40, { color: SAFF, align: 'center', wt: 900 }); }); g.restore();
}
function flap(g, lines, y0, size, t, t0, hot = []) {   // split-flap headline: each word flips down from its top half
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.3; let wi = 0;
  const bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 36; g.fillStyle = 'rgba(8,36,39,0.92)'; rr(g, CX - bw / 2, y0, bw, bh, 14); g.fill();
  lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const yc = y0 + 18 + lh * (i + 0.5);
    l.split(' ').forEach(w => { const ww = g.measureText(w).width, sp = g.measureText(' ').width, k = seg(t, t0 + wi * 0.08, t0 + wi * 0.08 + 0.3); wi++;
      if (k > 0) { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); g.save(); g.translate(x + ww / 2, yc); g.scale(1, k < 1 ? Math.abs(Math.cos((1 - eo(k)) * Math.PI / 2)) : 1);
        g.fillStyle = 'rgba(255,255,255,0.06)'; rr(g, -ww / 2 - 6, -lh / 2 + 4, ww + 12, lh - 8, 6); g.fill(); txt(g, w, -ww / 2, 0, size, { color: on ? MINT : CHALK, wt: 900 });
        g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-ww / 2 - 6, 0); g.lineTo(ww / 2 + 6, 0); g.stroke(); g.restore(); }
      x += ww + sp; }); });
  g.restore();
}
function dunk(g, x, y, k) {   // wrong answer chit dunked into a tea glass and dissolving
  g.save(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(x - 90, y - 40); g.lineTo(x + 90, y - 40); g.lineTo(x + 70, y + 170); g.lineTo(x - 70, y + 170); g.closePath(); g.fill();
  g.fillStyle = CHAI; g.beginPath(); g.moveTo(x - 84, y + 10); g.lineTo(x + 84, y + 10); g.lineTo(x + 70, y + 166); g.lineTo(x - 70, y + 166); g.closePath(); g.fill();
  const d = eio(clamp(k)); g.save(); g.beginPath(); g.rect(x - 400, y - 400, 800, 410 + (1 - d) * 400); g.clip(); g.globalAlpha = 1 - clamp((k - 0.6) * 2.5);
  g.translate(x, lerp(y - 160, y + 60, d)); g.rotate(-0.08); g.fillStyle = PAPER; rr(g, -190, -46, 380, 92, 6); g.fill(); txt(g, '"Refresh the app"', 0, 0, 34, { color: RED, align: 'center', wt: 900 }); g.restore();
  g.restore();
}
function bubble(g, x, y, s, a, w = 820) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -58, w, 116, 58); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 140, 50); g.lineTo(w / 2 - 70, 130); g.lineTo(w / 2 - 200, 54); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 780); g.scale(s, s); g.translate(-CX, -780);
  lift(g, 20, 0.5); g.fillStyle = SAFF; rr(g, 50, 430, 980, 700, 26); g.fill(); flat(g); g.fillStyle = CHALKB; rr(g, 66, 446, 948, 668, 20); g.fill();
  txt(g, 'S/4HANA BONUS  ·  the senior answer', CX, 500, 32, { color: SAFF, align: 'center', wt: 900 });
  txt(g, 'Custom Fields app', CX, 590, 56, { color: MINT, align: 'center', wt: 900 }); steam(g, CX, 590, 520, at(C.cfW, 1)(t));
  txt(g, 'one field, every layer at once:', CX, 680, 30, { color: CHALK, align: 'center', wt: 800 });
  ladder(g, 800, [1, at(C.cfW + 0.4)(t) * 2, at(C.cfW + 0.8)(t) * 2, at(C.cfW + 1.2)(t) * 2], 1);
  txt(g, 'then clear the metadata cache', CX, 930, 32, { color: CHALK, align: 'center', wt: 900 }); txt(g, '/IWFND/CACHE_CLEANUP', CX, 985, 28, { color: SAFF, align: 'center', wt: 800, fam: 'JBMono' });
  txt(g, 'a plain SE11 append only reaches the table', CX, 1060, 26, { color: 'rgba(237,239,230,0.7)', align: 'center', wt: 700 });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: TABLE, y: -380, dolly: -0.4, rot: -0.01 }], [C.s2, { x: TABLE, y: -380, dolly: -0.24 }, 'o'], [C.s3 - 0.2, { x: TABLE - 30, y: -380, dolly: -0.2 }, 'lin'],
    [C.s3 + 1.2, { x: KIT + 300, y: -300, dolly: -0.36, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: KIT + 260, y: -300, dolly: -0.3, rot: 0.01 }, 'lin'],
    [C.listW, { x: BOARD, y: -460, dolly: -0.22, rot: 0 }, 'io'], [C.s5 - 0.2, { x: BOARD, y: -440, dolly: -0.16 }, 'lin'],
    [C.s5 + 0.9, { x: BOARD - 40, y: -380, dolly: -0.3, rot: -0.012 }, 'io'], [C.s6 - 0.2, { x: BOARD, y: -420, dolly: -0.22 }, 'lin'],
    [C.uiW, { x: WAIT + 150, y: -300, dolly: -0.3, rot: 0.01 }, 'io'], [C.showW, { x: TABLE, y: -380, dolly: -0.22, rot: 0 }, 'io'], [C.s7 - 0.2, { x: TABLE, y: -380, dolly: -0.18 }, 'lin'],
    [C.s8 + 0.2, { x: TABLE - 200, y: -380, dolly: -0.3 }, 'io'], [C.end, { x: BOARD + 700, y: -380, dolly: -1.1 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = TEAL; g.fillRect(0, 0, W, H); keyLight(g, { x: 230, y: 240, r: 1500, warm: 'rgba(255,214,150,0.12)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#0A2E31'; g2.fillRect(-4800, -3200, 12600, 4000); g2.fillStyle = 'rgba(255,181,71,0.08)'; for (let x = -4800; x < 7800; x += 380) { g2.beginPath(); g2.arc(x, -1500, 26, 0, TAU); g2.fill(); } }, { dof: 0.4 });   // string lights far away
  layer(g, cam, 1, g2 => { world(g2, t); kitchen(g2, t); board(g2, t); waiter(g2, t, WAIT); phone(g2, t);
    if (t > C.s3 && t < C.s4 + 0.4) dunk(g2, KIT + 700, -60, at(C.wrongW, 1.4)(t));
    const ws = SEED() + 'w'; actor(g2, WAIT - 60, FL - 160, 1.25, t, 'staff', ws, { pose: 'stand', mood: t > C.uiW ? 'happy' : 'neutral', look: 1 });
    // interviewer at the customer's table + the candidate
    actor(g2, TABLE + 420, FL - 160, 1.2, t, 'boss', SEED(), { pose: t < C.s3 ? 'point' : 'cross', mood: t < C.s3 ? 'smug' : t > C.showW ? 'happy' : 'think', look: -1, talk: t < C.s2 - 0.2 });
    actor(g2, TABLE - 430, FL - 160, 1.2, t, 'dev', SEED() + 'cand', { pose: t < C.s4 ? 'shrug' : t > C.showW ? 'cheer' : 'point', mood: t < C.wrongW + 1 ? 'think' : 'happy', look: 1 });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(138,90,52,0.8)'; [-2400, -600, 1200, 3000, 4700].forEach(x => { g2.beginPath(); g2.ellipse(x, 1180, 200, 60, 0, 0, TAU); g2.fill(); }); }, { dof: 0.8 });   // tea glasses, blurred foreground
  // ───── screen layer ─────
  if (t < C.s2) flap(g, ['Added a field to VBAK.', 'Fiori doesn\u2019t show it.'], 320, 66, t, -0.5, ['vbak', 'fiori']);
  else if (t < C.s3) flap(g, ['Bonus at the end:', 'the senior follow-up'], 320, 68, t, C.s2, ['senior']);
  else if (t < C.s4) { flap(g, ['"Refresh the app"?', 'Wrong.'], 320, 74, t, C.s3, ['wrong']); bubble(g, CX, 1220, 'Customers order from the board', at(C.boardW)(t)); }
  else if (t < C.s5) { flap(g, ['Apps don\u2019t read', 'tables'], 320, 80, t, C.s4, ['tables']); ladder(g, 1240, [1, at(C.listW)(t) > 0 ? 0.5 : 0, at(C.odataW)(t) > 0 ? 0.5 : 0, at(C.missW)(t) > 0 ? 0.5 : 0], at(C.s4 + 0.4)(t)); }
  else if (t < C.s6) { flap(g, ['Carry it up', 'every layer'], 320, 80, t, C.s5, ['every']); chit(g, CX, 1230, 'Put the field in the view', 'EXTEND VIEW ENTITY', at(C.extW - 0.1)(t)); }
  else if (t < C.s7) { flap(g, ['Tell the screen', 'where it goes'], 320, 78, t, C.s6, ['screen']); ladder(g, 1240, [1, 1, at(C.uiW, 0.5)(t) * 2, at(C.showW, 0.5)(t) * 2], 1); chit(g, CX, 1080, 'Screen position', '@UI.identification', at(C.uiW - 0.2)(t), '#DFFBEF'); }
  else if (t < C.s8) bonusCard(g, t);
  else { flap(g, ['Table, view,', 'service, screen'], 320, 78, t, C.s8, ['view', 'screen']);
    chit(g, CX, 1000, 'Which layer did your field miss?', 'comment it', at(C.cmW - 0.1)(t), '#DFFBEF', 0.02);
    followChip(g, 1200, 'Question 27 of 100 · follow for #28', at(C.flW - 0.1)(t), { bg: SAFF, fg: INK, icon: INK, px: 30 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #27', { bg: 'rgba(8,36,39,0.85)', fg: CHALK, dot: MINT });
  bonusPill(g, t, C.s2, C.s7, 'S/4HANA BONUS', { bg: SAFF, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => { C.wrongW = Math.max(s.t0 + 0.6, K(s, 'wrong', 0.3)); C.appendW = s.t0 + 0.4; C.boardW = Math.max(C.wrongW + 1.2, K(s, 'menu', 0.8, C.wrongW)); return [['error', C.wrongW], ['tick', C.boardW]]; }),
  break: S(4, s => { C.listW = Math.max(s.t0 + 1.2, K(s, 'view', 0.35)); C.odataW = Math.max(C.listW + 0.6, K(s, 'data', 0.5, C.listW)); C.missW = Math.max(C.odataW + 0.8, K(s, 'yours', 0.85, C.odataW)); return [['tick', C.listW], ['tick', C.odataW], ['error', C.missW]]; }),
  term: S(5, s => { C.extW = Math.max(s.t0 + 1.0, K(s, 'extending', 0.45)); return [['land', C.extW]]; }),
  ui: S(6, s => { C.uiW = Math.max(s.t0 + 0.4, K(s, 'annotation', 0.3)); C.showW = Math.max(C.uiW + 1.4, K(s, 'shows', 0.8, C.uiW)); return [['tick', C.uiW], ['snap', C.showW]]; }),
  bonus: S(7, s => { C.cfW = Math.max(s.t0 + 0.8, K(s, 'custom', 0.35)); return [['land', s.t0 + 0.1], ['tick', C.cfW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.35); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
