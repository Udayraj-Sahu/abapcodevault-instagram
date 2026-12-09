// "Interviewer asks: what happens when you save a sales order?" (cinematic engine, 9 Dec 2026)
// CREATIVE DIRECTION: "The order receipt". Analogy: a food-delivery app - you tap Place order and it checks price,
// availability and payment in one second; SAP does the same when a sales order is saved.
// One continuous world (a tall strip): the phone at the top, a receipt printer below it, the printed receipt running down
// (pricing, availability, credit lines), the SAVED stamp, then the document-flow chain at the bottom. The camera travels
// down that strip. Morph: the phone's Place-order button stretches into the receipt paper.
// Art: charcoal night-kitchen, tomato red + cream receipt + mint + amber, warm printer lamp from above, thermal-paper grain.
// Motion: headlines TYPEWRITER with a block cursor; wrong answer TORN IN HALF; objects PRINT line by line; emphasis
// INK-HIGHLIGHT SWEEP; numbers ROLL like a counter.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const BG = '#17171B', BG2 = '#202027', RED = '#E8483B', CREAM = '#FBF7EF', INK = '#1D1D22', MINT = '#3DBE8B', AMB = '#F2A93B', GREY = '#8E8E99';
const C = {}, TAU = Math.PI * 2;

// ───────── kit ─────────
function room(g, cam) { g.fillStyle = BG; g.fillRect(0, 0, W, H);
  layer(g, cam, 3, g2 => { g2.globalAlpha = 0.5; g2.fillStyle = BG2; for (let y = -2000; y < 6000; y += 520) { rr(g2, -900, y, 520, 360, 40); g2.fill(); rr(g2, 420, y + 260, 520, 360, 40); g2.fill(); } }, { dof: 0.4 }); }
function lamp(g) { keyLight(g, { x: CX, y: -100, r: 1400, warm: 'rgba(255,200,140,0.16)' }); }
function typewriter(g, s, x, y, px, k, { color = CREAM, hl = [], cursor = true } = {}) {   // types left to right; hl = words in red
  const n = Math.floor(clamp(k) * s.length), shown = s.slice(0, n); g.save(); g.font = `800 ${px}px JBMono`; const w = g.measureText(s).width; let xx = x - w / 2;
  if (n > 0) { g.fillStyle = 'rgba(17,17,21,0.88)'; rr(g, x - w / 2 - 24, y - px * 0.78, w + 48 + px * 0.6, px * 1.56, 14); g.fill(); }   // backdrop: text stays readable over the receipt
  shown.split(/(\s+)/).forEach(part => { const red = hl.some(h => part.replace(/[^\w]/g, '').toLowerCase() === h); txt(g, part, xx, y, px, { color: red ? RED : color, fam: 'JBMono', wt: 800 }); xx += g.measureText(part).width; });
  if (cursor && k > 0 && k < 1.2 && Math.floor(performanceT * 2.5) % 2 === 0) { g.fillStyle = RED; g.fillRect(xx + 4, y - px * 0.45, px * 0.55, px * 0.9); } g.restore(); }
let performanceT = 0;
function phone(g, press) {   // food-delivery style app screen
  lift(g, 34); g.fillStyle = '#0D0D10'; rr(g, -250, -470, 500, 940, 60); g.fill(); flat(g); g.fillStyle = CREAM; rr(g, -226, -446, 452, 892, 44); g.fill();
  g.fillStyle = RED; rr(g, -226, -446, 452, 120, { upperLeft: 44, upperRight: 44 }); g.fill(); txt(g, 'Your order', -190, -386, 40, { color: '#fff', wt: 900 });
  [['Ball bearings × 50', '₹18,000'], ['Delivery', 'Fri 12 Dec'], ['Pay by', 'company credit']].forEach(([a, b], i) => { const y = -260 + i * 96; txt(g, a, -190, y, 30, { color: INK, wt: 700 }); txt(g, b, 190, y, 30, { color: INK, wt: 800, align: 'right' });
    g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(-190, y + 40, 380, 2); });
  const k = back(clamp(press), 1.2), s = 1 - 0.06 * Math.sin(clamp(press) * Math.PI); g.save(); g.translate(0, 300); g.scale(s, s); g.fillStyle = press > 0.5 ? MINT : RED; rr(g, -190, -52, 380, 104, 52); g.fill();
  txt(g, press > 0.5 ? 'Order placed ✓' : 'PLACE ORDER', 0, 2, 38, { color: '#fff', align: 'center', wt: 900 }); g.restore(); }
function printer(g) { lift(g, 30); g.fillStyle = '#2B2B33'; rr(g, -330, -110, 660, 220, 36); g.fill(); flat(g); g.fillStyle = '#0D0D10'; rr(g, -270, 60, 540, 24, 12); g.fill();
  g.fillStyle = MINT; g.beginPath(); g.arc(250, -50, 12, 0, TAU); g.fill(); txt(g, 'SAP', -260, -40, 34, { color: GREY, wt: 900, fam: 'JBMono' }); }
function receiptPaper(g, y0, len) { lift(g, 16); g.fillStyle = CREAM; g.beginPath(); g.moveTo(-250, y0); g.lineTo(250, y0); g.lineTo(250, y0 + len);
  for (let x = 250; x > -250; x -= 25) g.lineTo(x - 12.5, y0 + len + ((x / 25) % 2 ? 12 : 0)); g.lineTo(-250, y0 + len); g.closePath(); g.fill(); flat(g); }
function line(g, y, a, label, value, ok, sub) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const n = Math.floor(clamp(a * 1.4) * (label.length + 12));
  txt(g, label.slice(0, n), -215, y, 34, { color: INK, fam: 'JBMono', wt: 900 }); if (a > 0.6) { txt(g, value, 215, y, 32, { color: INK, fam: 'JBMono', wt: 800, align: 'right' });
    txt(g, sub, -215, y + 48, 24, { color: GREY, fam: 'JBMono', wt: 700 }); }
  if (a > 0.85) { const k = eo(seg(a, 0.85, 1)); g.fillStyle = ok === 'ok' ? 'rgba(61,190,139,0.25)' : 'rgba(242,169,59,0.3)'; g.fillRect(-222, y - 24, 444 * k, 48); }   // ink-highlight sweep
  g.strokeStyle = 'rgba(0,0,0,0.15)'; g.setLineDash([6, 8]); g.beginPath(); g.moveTo(-215, y + 82); g.lineTo(215, y + 82); g.stroke(); g.setLineDash([]); g.restore(); }
function stampSaved(g, a, blocked) { if (a <= 0) return; const k = 1 + 1.2 * (1 - eo(a)); g.save(); g.globalAlpha = clamp(a * 2) * 0.92; g.rotate(-0.12); g.scale(k, k); g.strokeStyle = MINT; g.lineWidth = 9;
  rr(g, -210, -70, 420, 140, 14); g.stroke(); txt(g, 'SAVED', 0, -14, 64, { color: MINT, align: 'center', fam: 'JBMono', wt: 900 }); txt(g, 'Order 12011', 0, 40, 30, { color: MINT, align: 'center', fam: 'JBMono', wt: 800 });
  g.restore(); if (blocked > 0) { g.save(); g.globalAlpha = blocked; g.translate(150, 90); g.rotate(0.1); g.fillStyle = RED; rr(g, -150, -34, 300, 68, 34); g.fill(); txt(g, 'CREDIT BLOCK', 0, 2, 32, { color: '#fff', align: 'center', wt: 900 }); g.restore(); } }
function chainCard(g, title, sub, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.translate(0, (1 - eo(a)) * 40); lift(g, 14); g.fillStyle = CREAM; rr(g, -150, -90, 300, 180, 18); g.fill(); flat(g);
  g.fillStyle = col; rr(g, -150, -90, 300, 16, { upperLeft: 18, upperRight: 18 }); g.fill(); txt(g, title, 0, -20, 38, { color: INK, align: 'center', wt: 900 }); txt(g, sub, 0, 32, 26, { color: GREY, align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function gauge(g, used, a, bad) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,0.12)'; rr(g, -215, -16, 430, 32, 16); g.fill(); g.fillStyle = bad ? RED : MINT; rr(g, -215, -16, 430 * used * eo(a), 32, 16); g.fill(); g.restore(); }
function chip(g, s, x, y, col = RED, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: '#fff', align: 'center', wt: 800, ls: 2 }); }
function label2(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate((1 - eo(a)) * -40, 0); g.fillStyle = 'rgba(17,17,21,0.85)'; rr(g, 40, 250, 1000, 150, 22); g.fill(); txt(g, n, 80, 330, 110, { color: RED, wt: 900, fam: 'JBMono' });
  txt(g, plain, 250, 316, 50, { color: CREAM, wt: 900 }); txt(g, term, 250, 368, 28, { color: '#F4A79F', fam: 'JBMono', wt: 800 }); g.restore(); }

// world positions (one tall strip): phone y 0, printer y 980, receipt lines from y 1160 down, saved stamp ~2050, chain ~2450
const LINES = [['PRICING', '₹17,100', 'ok', '₹360 × 50 · −5% customer discount'], ['AVAILABLE', '50 on 12 Dec', 'ok', 'stock checked · date confirmed'], ['CREDIT', 'OK', 'ok', 'limit ₹5,00,000 · used ₹3,10,000']];
function draw(g, t) {
  performanceT = t; g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const cam = camAt([
    [0, { x: 0, y: 160, dolly: -0.15 }], [C.s2 - 0.3, { x: 0, y: 120, dolly: 0.02 }, 'lin'], [C.morph, { x: 0, y: 160, dolly: 0.05 }], [C.morph + 1.4, { x: 0, y: 1060, dolly: -0.05 }],
    [C.l[0] - 0.3, { x: 0, y: 1180, dolly: 0.08 }], [C.l[1] - 0.3, { x: 0, y: 1380, dolly: 0.1, rot: 0.02 }], [C.l[2] - 0.3, { x: 0, y: 1560, dolly: 0.12, rot: -0.02 }],
    [C.saveW - 0.4, { x: 0, y: 1880, dolly: 0.12 }], [C.flowW - 0.2, { x: 0, y: 2300, dolly: -0.12 }], [C.s6, { x: 0, y: 2250, dolly: -0.1 }],
    [C.s7, { x: 0, y: 1880, dolly: 0.05 }], [C.blockW + 0.6, { x: 0, y: 1900, dolly: 0.16 }], [C.s8, { x: 0, y: 1650, dolly: -0.35 }], [C.end, { x: 0, y: 1600, dolly: -0.4 }]], t);
  room(g, cam); lamp(g);
  const press = seg(t, C.tap - 0.1, C.tap + 0.3), mk = eio(seg(t, C.morph, C.morph + 1.2));
  layer(g, cam, 1, g2 => {
    if (mk < 1) { g2.save(); g2.globalAlpha = 1 - seg(mk, 0.7, 1); g2.translate(0, 250); phone(g2, press); g2.restore(); }
    if (mk > 0) { g2.save(); g2.fillStyle = MINT; const w = lerp(380, 500, mk), top = lerp(500, 1060, mk), h = lerp(104, 40, mk); rr(g2, -w / 2, top, w, h, lerp(52, 4, mk)); g2.globalAlpha = 1 - seg(mk, 0.8, 1); g2.fill(); g2.restore(); }   // morph: button → paper
    g2.save(); g2.translate(0, 980); g2.globalAlpha = seg(mk, 0.3, 0.8); printer(g2); g2.restore();
    const len = t < C.l[0] ? 60 * mk : lerp(60, 1300, eio(seg(t, C.l[0] - 0.4, C.flowW)));
    if (mk > 0.6) receiptPaper(g2, 1070, len);
    LINES.forEach(([lb, v, ok, sub], i) => { const credBad = i === 2 && t > C.s7; g2.save(); g2.translate(0, 1220 + i * 190);
      line(g2, 0, seg(t, C.l[i] - 0.1, C.l[i] + 1.4), lb, credBad ? 'LIMIT!' : v, credBad ? 'warn' : ok, credBad ? 'over limit → order saved, blocked' : sub);
      if (i === 2) { g2.translate(0, 120); gauge(g2, credBad ? 1 : 0.62, seg(t, C.l[2] + 0.6, C.l[2] + 1.4), credBad); } g2.restore(); });
    g2.save(); g2.translate(0, 2000); stampSaved(g2, seg(t, C.saveW, C.saveW + 0.35), seg(t, C.blockW, C.blockW + 0.3)); g2.restore();
    const F = [['Order', '12011', RED], ['Delivery', '80015', AMB], ['Invoice', '90021', MINT]];
    F.forEach(([a, b, c], i) => { g2.save(); g2.translate(-330 + i * 330, 2440); chainCard(g2, a, b, c, seg(t, C.flowW + i * 0.35, C.flowW + i * 0.35 + 0.4));
      if (i < 2 && t > C.flowW + i * 0.35 + 0.3) { g2.strokeStyle = CREAM; g2.lineWidth = 6; g2.beginPath(); g2.moveTo(155, 0); g2.lineTo(155 + 20 * eo(seg(t, C.flowW + i * 0.35 + 0.3, C.flowW + i * 0.35 + 0.6)), 0); g2.stroke(); } g2.restore(); });
    if (t > C.s7) { const tk = seg(t, C.blockW + 0.4, C.blockW + 0.9), rel = seg(t, C.relW, C.relW + 0.6); g2.save(); g2.translate(0, 2440); g2.globalAlpha = tk;   // truck stuck at a barrier until released
      g2.fillStyle = 'rgba(23,23,27,0.85)'; rr(g2, -520, -120, 1040, 240, 30); g2.fill(); g2.translate(-200 + rel * 500, 0); lift(g2, 12); g2.fillStyle = AMB; rr(g2, -110, -60, 150, 110, 12); g2.fill(); g2.fillStyle = CREAM; rr(g2, 40, -30, 80, 80, 12); g2.fill(); flat(g2);
      g2.fillStyle = INK; [[-70, 56], [80, 56]].forEach(([x, y]) => { g2.beginPath(); g2.arc(x, y, 22, 0, TAU); g2.fill(); }); g2.restore();
      g2.save(); g2.translate(80, 2440); g2.globalAlpha = tk; g2.fillStyle = RED; g2.save(); g2.rotate(-Math.PI / 2 * eio(rel)); g2.fillRect(0, -10, 240, 20); g2.restore(); g2.restore(); }
  });
  // recap: four steps in a row
  if (t > C.s8) { const P = ['Price', 'Stock', 'Credit', 'Save']; P.forEach((p, i) => { const a = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.3); g.save(); g.globalAlpha = clamp(a * 2); g.translate(160 + i * 253, 1150 + (1 - eo(a)) * 30);
    lift(g, 14); g.fillStyle = i === 3 ? MINT : CREAM; rr(g, -110, -80, 220, 160, 24); g.fill(); flat(g); txt(g, String(i + 1), 0, -26, 40, { color: i === 3 ? '#fff' : RED, align: 'center', fam: 'JBMono', wt: 900 }); txt(g, p, 0, 30, 38, { color: i === 3 ? '#fff' : INK, align: 'center', wt: 900 }); g.restore(); }); }
  // 2D text layer
  if (t < C.s2) {
    if (t < C.most - 0.2) { chip(g, 'INTERVIEW QUESTION', CX, 300); typewriter(g, 'What happens when you', CX, 420, 50, seg(t, 0.05, 1.0)); typewriter(g, 'save a sales order?', CX, 490, 56, seg(t, 0.9, 1.8), { hl: ['save', 'sales', 'order'] }); }
    else { txt(g, 'Most freshers say', CX, 330, 42, { color: GREY, align: 'center', wt: 700 }); const tear = seg(t, C.closeW - 0.1, C.closeW + 0.6), q = '“It just saves the data.”';
      [-1, 1].forEach(side => { g.save(); g.beginPath(); side < 0 ? g.rect(0, 380, CX + 6, 120) : g.rect(CX - 6, 380, CX + 6, 120); g.clip(); g.translate(side * 140 * eo(tear), 260 * tear * tear); g.rotate(side * 0.35 * tear); g.globalAlpha = 1 - seg(tear, 0.6, 1);
        typewriter(g, q, CX, 440, 50, seg(t, C.most, C.most + 1.2), { cursor: false }); g.restore(); });
      if (tear > 0) { const k = seg(t, C.closeW + 0.2, C.closeW + 0.8); g.save(); g.globalAlpha = k; typewriter(g, 'Not even close.', CX, 450, 60, k, { hl: ['close'] }); g.restore(); } }
  } else if (t < C.s3) { chip(g, 'FIRST, THE SIMPLE IDEA', CX, 300, '#4A4A57');
    if (t < C.app - 0.2) { typewriter(g, 'Sales order =', CX, 410, 54, seg(t, C.s2 + 0.2, C.s2 + 0.9), { hl: [] }); typewriter(g, "a customer's order in SAP", CX, 480, 46, seg(t, C.s2 + 0.8, C.s2 + 1.8), { hl: ['order'] }); }
    else { typewriter(g, 'Like a food app:', CX, 410, 54, seg(t, C.app - 0.2, C.app + 0.5)); typewriter(g, '3 checks, then save', CX, 480, 50, seg(t, C.app + 0.4, C.app + 1.2), { hl: ['checks'] }); } }
  else if (t < C.s7) { const L = [['01', 'What does it cost?', 'PRICING · conditions'], ['02', 'Is it there, and when?', 'AVAILABILITY CHECK · ATP'], ['03', 'Can they pay?', 'CREDIT CHECK'], ['04', 'Saved + linked', 'DOCUMENT FLOW · VA01']];
    const st = [C.s3, C.s4, C.s5, C.s6]; let i = 0; while (i < 3 && t >= st[i + 1]) i++; label2(g, L[i][0], L[i][1], L[i][2], seg(t, st[i], st[i] + 0.4)); }
  else if (t < C.s8) { chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 300); typewriter(g, 'Credit fails?', CX, 410, 58, seg(t, C.s7 + 0.3, C.s7 + 1.0)); typewriter(g, 'Still saved. Just blocked.', CX, 485, 48, seg(t, C.blockW - 0.2, C.blockW + 0.8), { hl: ['blocked'] }); }
  else { typewriter(g, 'Saving a sales order', CX, 400, 54, seg(t, C.s8 + 0.1, C.s8 + 0.9)); typewriter(g, '= 4 steps', CX, 475, 56, seg(t, C.s8 + 0.8, C.s8 + 1.3), { hl: ['4'] });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'T-code to create one? Comment it', CX, 1420, RED, 36); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.06); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; C.l = C.l || []; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.45); C.closeW = Math.max(C.most + 1.3, K(s, 'close', 0.92, C.most)); return [['key', s.t0 + 0.3], ['key', s.t0 + 1.1], ['error', C.closeW]]; }),
  what: S(2, s => { C.app = K(s, 'food', 0.45); C.tap = K(s, 'tap', 0.6, C.app); C.morph = Math.max(C.tap + 0.8, K(s, 'same', 0.92, C.tap) - 0.2); return [['pop', C.tap + 0.1], ['tick', C.morph + 0.6]]; }),
  price: S(3, s => { C.l[0] = s.t0 + 0.3; return [['key', s.t0 + 0.4], ['tick', s.t0 + 1.4]]; }),
  stock: S(4, s => { C.l[1] = s.t0 + 0.3; return [['key', s.t0 + 0.4], ['tick', s.t0 + 1.4]]; }),
  credit: S(5, s => { C.l[2] = s.t0 + 0.3; return [['key', s.t0 + 0.4], ['tick', s.t0 + 1.6]]; }),
  saved: S(6, s => { C.saveW = K(s, 'saves', 0.2); C.flowW = Math.max(C.saveW + 1.2, K(s, 'every', 0.55, C.saveW)); return [['land', C.saveW + 0.2], ['tick', C.flowW + 0.3], ['tick', C.flowW + 0.65], ['ping', C.flowW + 1.0]]; }),
  tip: S(7, s => { C.blockW = K(s, 'block', 0.6); C.relW = Math.max(C.blockW + 1.0, K(s, 'releases', 0.95, C.blockW)); return [['error', C.blockW + 0.1], ['ping', C.relW + 0.3]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['price', 'stock', 'credit', 'save'], 0.05, 0.45); C.ask = K(s, 'code', 0.7, C.rc[3]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
