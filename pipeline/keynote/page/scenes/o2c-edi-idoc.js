// sap_story · Order to Cash, episode 2: "200 orders a day. Nobody types them." (EDI → IDoc ORDERS05 → sales order).
// Scenes: hook (orders pile in by themselves) · flow (PO → EDI → IDoc → partner profile → sales order) · idoc
// (segments map to the VA01 fields) · status (64 waiting · 53 posted · 51 error) · built (customer material exit).
import { H_ } from '../reel.js';
import { sy, icon } from '../moments.js';
import { person } from '../characters.js';
import { gui } from './o2c-sales-order.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, TAU, rr, rgba } = E;

function tag(g, text, x, y, a, px = 40) {
  if (a <= 0) return; const w = H_.measure(g, text, px, 700) + 60, h = px * 1.8;
  g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.4); g.translate(x, y); g.scale(k, k);
  const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, h / 2); E.litShape(g, p, { accent: true, glowR: 26, bbox: [-w / 2, -h / 2, w, h] });
  T(g, text, 0, 2, px, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore();
}
function box(g, x, y, w, h, a, title, sub, o = {}) {      // a node card in the flow
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2); g.translate(0, (1 - clamp(a)) * 24);
  E.panel(g, x, y, w, h, { r: 22, fill: o.lit ? '#1E2614' : PAL.surf2, stroke: o.lit ? rgba(ACC, 0.8) : PAL.line, shadow: 0.8 });
  if (o.icon) icon(g, o.icon, x + 58, y + h / 2, 46, o.lit ? ACC : PAL.dim);
  const tx = o.icon ? x + 110 : x + 30;
  T(g, title, tx, y + (sub ? h / 2 - 20 : h / 2), fitPx(g, title, 38, w - (tx - x) - 20, 700), { wt: 700, color: o.lit ? ACC : PAL.text });
  if (sub) T(g, sub, tx, y + h / 2 + 24, fitPx(g, sub, 28, w - (tx - x) - 20, 600, o.mono ? 'mono' : 'ui'), { wt: 600, fam: o.mono ? 'mono' : 'ui', color: PAL.dim });
  g.restore();
}
function arrow(g, x, y1, y2, u) { if (u <= 0) return; const k = eo(clamp(u)), y = y1 + (y2 - y1) * k;
  g.save(); g.strokeStyle = ACC; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y1); g.lineTo(x, y); g.stroke();
  if (k > 0.9) { g.fillStyle = ACC; g.beginPath(); g.moveTo(x - 14, y - 12); g.lineTo(x + 14, y - 12); g.lineTo(x, y + 6); g.fill(); } g.restore(); }

// ───────── 1. hook: orders arrive by themselves ─────────
const hook = {
  plan(s) { s._h = Math.max(s.t0 + 1.4, cue(s, 'how', 0.75, s.t0)); return [['notify', s.t0], ['digit', s.t0 + 0.4], ['digit', s.t0 + 0.9], ['glint', s._h]]; },
  draw(g, s, t) {
    rich(g, '*200 orders* a day.', 540, sy(s, 350), 78, { wt: 700, align: 'center', maxw: CW });
    rich(g, 'Nobody *types* them.', 540, sy(s, 445), 78, { wt: 700, align: 'center', maxw: CW });
    // a stack of order cards flowing in (6 visible at t = 0)
    for (let k = 0; k < 4; k++) { const ph = ((t - s.t0) * 0.3 + k / 4) % 1, y = sy(s, 560) + ph * 340, al = Math.min(1, Math.sin(ph * Math.PI) * 1.6);
      g.save(); g.globalAlpha *= al; E.panel(g, X0 + 60 + k % 2 * 40, y, CW - 160, 72, { r: 18, fill: PAL.surf2, stroke: rgba(ACC, 0.35), shadow: 0.6 });
      icon(g, 'send', X0 + 120 + k % 2 * 40, y + 36, 32, ACC);
      T(g, `BuildMart order PO-${7781 + k}`, X0 + 165 + k % 2 * 40, y + 36, 32, { wt: 700 }); g.restore(); }
    const n = Math.min(200, Math.floor(120 + (t - s.t0 + 2) * 18));
    T(g, `${n} today`, 900, sy(s, 545), 34, { wt: 700, align: 'right', fam: 'mono', color: ACC });
    person(g, 260, sy(s, 1120), 1.1, 'con', t, { mood: t < s._h ? 'shock' : 'happy', label: false });
    T(g, 'Sales team', 260, sy(s, 1320), 32, { wt: 700, align: 'center', color: '#9FB4E8' });
    T(g, 'no typing?', 260, sy(s, 960), 30, { wt: 700, align: 'center', color: PAL.dim });
    person(g, 820, sy(s, 1120), 1.1, 'dev', t, { mood: 'smug', label: false, look: -1 });
    T(g, 'Developer', 820, sy(s, 1320), 32, { wt: 700, align: 'center', color: ACC });
    tag(g, 'Here\'s how', 540, sy(s, 1400), ss(seg(t, s._h, s._h + 0.3)), 38);
  },
};

// ───────── 2. flow: PO → EDI → IDoc → partner profile → sales order ─────────
const NODES = [['BuildMart creates a PO', 'PO-7781 in their own system', 'db', 'purchase'], ['Sent as an EDI message', 'over the network, no email', 'send', 'sends'],
  ['SAP receives an IDoc', 'basic type ORDERS05', 'code', 'idoc'], ['Partner profile WE20', 'is it really BuildMart?', 'key', 'partner'], ['Sales order 12345', 'created by itself', 'check', 'creates']];
const flow = {
  plan(s) { s._n = seqCues(s, NODES.map(n => n[3]), 0.05, 0.85); return s._n.map(c => ['land', c]); },
  draw(g, s, t) {
    rich(g, 'The *EDI* path', 540, sy(s, 345), 70, { wt: 700, align: 'center', maxw: CW });
    NODES.forEach(([ti, sub, ic], i) => { const y = sy(s, 430 + i * 200), a = i === 0 ? 1 : seg(t, s._n[i] - 0.1, s._n[i] + 0.25), last = i === NODES.length - 1;
      box(g, X0 + 60, y, CW - 120, 140, a, ti, sub, { icon: ic, lit: last || (i === 2), mono: i === 2 });
      if (i) arrow(g, 540, y - 58, y - 6, seg(t, s._n[i] - 0.35, s._n[i] - 0.05)); });
  },
};

// ───────── 3. idoc: segments = the fields your sales team typed ─────────
const SEGS = [['E1EDK01', 'Header: currency, doc type', 'header'], ['E1EDKA1', 'Partners: AG buys, WE ships to', 'partners'], ['E1EDK02', 'Their PO number: PO-7781', 'number'], ['E1EDP01', 'Item: 2,000 BKT', 'item'], ['E1EDP19', 'Material: their product code', 'material']];
const idoc = {
  plan(s) { s._s = seqCues(s, SEGS.map(x => x[2]), 0.18, 0.8); s._same = Math.max(s.t0 + 0.5, cue(s, 'same', 0.12, s.t0)); return [['pop', s._same], ...s._s.map(c => ['row', c])]; },
  draw(g, s, t) {
    rich(g, 'Inside the *IDoc*', 540, sy(s, 345), 70, { wt: 700, align: 'center', maxw: CW });
    chip(g, 'IDoc 0000000004512 · ORDERS05 · from BUILDMART', X0, sy(s, 440), { px: 26, color: ACC, dot: true });
    const C = [X0, sy(s, 490), CW, 640]; E.panel(g, ...C, { r: 24, fill: '#0F1218' });
    SEGS.forEach(([seg_, txt], i) => { const a = 0.3 + 0.7 * seg(t, s._s[i] - 0.1, s._s[i] + 0.25), y = C[1] + 40 + i * 118, lit = t >= s._s[i] && (i === SEGS.length - 1 || t < s._s[i + 1]);
      g.save(); g.globalAlpha *= a;
      if (lit) { g.fillStyle = rgba(ACC, 0.12); rr(g, C[0] + 14, y - 6, C[2] - 28, 100, 14); g.fill(); }
      g.strokeStyle = rgba(ACC, 0.5); g.lineWidth = 3; g.beginPath(); g.moveTo(C[0] + 44, y + 44); g.lineTo(C[0] + 74, y + 44); g.stroke();
      T(g, seg_, C[0] + 90, y + 26, 36, { wt: 700, fam: 'mono', color: ACC });
      T(g, txt, C[0] + 90, y + 70, fitPx(g, txt, 32, C[2] - 120, 600), { wt: 600, color: PAL.text }); g.restore(); });
    tag(g, 'Same data your team typed in VA01', 540, sy(s, 1210), ss(seg(t, s._same, s._same + 0.3)), 36);
  },
};

// ───────── 4. status: 64 waiting · 53 order posted · 51 error ─────────
const ST = [['64', 'Ready to be posted', 'waiting', '#FEBC2E'], ['53', 'Application document posted', 'created', '#28C840'], ['51', 'Error: material not found', 'error', PAL.red]];
const status = {
  plan(s) { s._k = seqCues(s, ST.map(x => x[2]), 0.15, 0.62); s._call = Math.max(s._k[2] + 0.8, cue(s, 'call', 0.9, s._k[2])); return [...s._k.map(c => ['tick', c]), ['error', s._k[2]], ['notify', s._call]]; },
  draw(g, s, t) {
    rich(g, 'Every IDoc has a *status*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    chip(g, 'WE02 · IDoc list', X0, sy(s, 440), { px: 26, color: PAL.dim });
    ST.forEach(([n, txt, , col], i) => { const a = seg(t, s._k[i] - 0.1, s._k[i] + 0.25), y = sy(s, 500 + i * 190); if (a <= 0) return;
      g.save(); g.globalAlpha *= clamp(a * 2); E.panel(g, X0, y, CW, 160, { r: 24, fill: PAL.surf2, stroke: rgba(col, 0.6), shadow: 0.7 });
      E.glow(g, X0 + 80, y + 80, 50, col, 0.5); g.fillStyle = col; g.beginPath(); g.arc(X0 + 80, y + 80, 30, 0, TAU); g.fill();
      T(g, n, X0 + 150, y + 80, 76, { wt: 700, fam: 'disp', color: col });
      T(g, txt, X0 + 270, y + 80, fitPx(g, txt, 38, CW - 300, 700), { wt: 700 }); g.restore(); });
    const c = ss(seg(t, s._call, s._call + 0.3));
    if (c > 0) { person(g, 260, sy(s, 1210), 0.85, 'dev', t, { mood: 'sweat', label: false, alpha: c });
      g.save(); g.globalAlpha *= c; E.panel(g, 400, sy(s, 1110), 600, 150, { r: 26, fill: '#F4F1E8', shadow: 1 });
      T(g, 'Ring ring: "Order didn\'t', 430, sy(s, 1160), 34, { wt: 700, color: '#1A1E28' }); T(g, 'come in!"', 430, sy(s, 1210), 34, { wt: 700, color: '#1A1E28' }); g.restore(); }
  },
};

// ───────── 5. built: BuildMart's product codes → your material numbers ─────────
const built = {
  plan(s) { s._m = Math.max(s.t0 + 0.8, cue(s, 'turns', 0.35, s.t0)); s._me = Math.max(s._m + 1.0, cue(s, 'built', 0.6, s._m)); return [['whoosh', s._m], ['snap', s._m + 0.5], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'Their codes ≠ *your codes*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    const L = [X0, sy(s, 460), 400, 150], R = [X0 + CW - 400, sy(s, 460), 400, 150];
    box(g, ...L, 1, 'BM-WHT-PNT-20', 'BuildMart code', { mono: true });
    const m = seg(t, s._m, s._m + 0.5); box(g, ...R, Math.max(0.001, m), 'PAINT-WHITE-20L', 'your material', { lit: true, mono: true });
    if (m > 0) { g.save(); g.strokeStyle = ACC; g.lineWidth = 5; g.beginPath(); g.moveTo(L[0] + L[2] + 10, L[1] + 75); g.lineTo(L[0] + L[2] + 10 + (R[0] - L[0] - L[2] - 20) * eo(m), L[1] + 75); g.stroke(); g.restore(); }
    gui(g, X0 + 150, sy(s, 660), 0.68, { items: [1, 1], status: 'Sales order 12345 created from IDoc', statusA: ss(seg(t, s._m + 0.5, s._m + 0.8)) });
    const a = ss(seg(t, s._me, s._me + 0.3));
    if (a > 0) { g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(10,11,15,.6)'; g.fillRect(0, sy(s, 640), 1080, 760); g.restore();
      person(g, 300, sy(s, 1150), 1.3, 'dev', t, { mood: 'smug', label: false, alpha: a });
      const C = [470, sy(s, 860), 540, 230]; g.save(); g.globalAlpha *= a; E.panel(g, ...C, { r: 30, fill: '#F4F1E8', shadow: 1 });
      g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(C[0] + 40, C[1] + C[3] - 2); g.lineTo(C[0] - 30, C[1] + C[3] + 50); g.lineTo(C[0] + 110, C[1] + C[3] - 2); g.fill();
      T(g, 'The code that maps', C[0] + 36, C[1] + 60, 34, { wt: 700, color: '#1A1E28' }); T(g, 'their products to yours?', C[0] + 36, C[1] + 108, 34, { wt: 700, color: '#1A1E28' });
      T(g, 'I built that.', C[0] + 36, C[1] + 176, 50, { wt: 800, color: '#1A1E28' }); g.restore(); }
  },
};
export default { hook, flow, idoc, status, built };
