// sap_story · Procure to Pay, episode 2: the purchase order (ME21N) + release strategy + PO output.
// Own story (VIRAL_PLAN 10.3): Sahyadri Auto Parts, Pune. 6 PM, the assembly line stops tomorrow without bearings.
// Buyer Priya picks a vendor and raises the PO. Devices (all new vs ep 1): WhatsApp chat storm + wall clock ·
// vendor quote bar race · PR card flips into a PO card · two-panel header/item screen with typewriter fields ·
// approval ladder climbing level by level · envelope flying along a route to the vendor + developer bubble.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { actor } from '../cast.js';
import { tag, chrome } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, X0, CW, ACC } = H_;
const { PAL, clamp, seg, ss, eo, back, rr, rgba, TAU } = E;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'p2p2';
const RED = '#FF5A5A', GRN = '#28C76F';

function bubble(g, x, y, w, text, a, mine, px = 34) {
  if (a <= 0) return; const h = px * 2.1; g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.5);
  g.translate(x + (mine ? w : 0), y); g.scale(k, k); g.translate(-(x + (mine ? w : 0)), -y);
  g.fillStyle = mine ? '#DCF8C6' : '#FFFFFF'; rr(g, x, y, w, h, 22); g.fill();
  T(g, text, x + 26, y + h / 2 + 2, fitPx(g, text, px, w - 52, 600), { wt: 600, color: '#1A1E28' }); g.restore();
}

// ───────── 1. hook: 6 PM, chat storm, line stops tomorrow ─────────
const MSGS = ['Bearings kab aayenge??', 'Line stops tomorrow 8 AM', 'Only 40 left in store', 'Raise the PO NOW'];
const hook = {
  plan(s) { s._m = MSGS.map((_, i) => s.t0 + 0.05 + i * 0.32); s._w = Math.max(s.t0 + 1.6, cue(s, 'what', 0.8, s.t0)); return [['notify', s.t0 + 0.05], ['notify', s._m[1]], ['notify', s._m[2]], ['error', s._m[3]], ['pop', s._w]]; },
  cam(s, t) { const k = ss(seg(t, s._m[3], s._m[3] + 0.25)) * (1 - ss(seg(t, s._w, s._w + 0.4))); return { zoom: 1 + 0.05 * k }; },
  draw(g, s, t) {
    rich(g, 'No bearings = *line stops*', 540, sy(s, 330), 66, { wt: 800, align: 'center', maxw: CW });
    // wall clock at 6
    const cx = 830, cy = sy(s, 520); g.fillStyle = '#F4F6FA'; g.beginPath(); g.arc(cx, cy, 95, 0, TAU); g.fill(); g.strokeStyle = RED; g.lineWidth = 8; g.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.fillStyle = '#3B4456'; g.fillRect(cx + Math.sin(a) * 78 - 3, cy - Math.cos(a) * 78 - 3, 6, 6); }
    g.strokeStyle = '#1A1E28'; g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 50); g.stroke();
    const sw = (t - s.t0) * 3; g.lineWidth = 5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(sw) * 72, cy - Math.cos(sw) * 72); g.stroke();
    T(g, '6:00 PM', cx, cy + 135, 38, { wt: 800, align: 'center', color: RED });
    // phone with chat storm
    const P = [110, sy(s, 420), 560, 700]; E.panel(g, ...P, { r: 50, fill: '#0B141A', stroke: 'rgba(255,255,255,.25)', shadow: 1 });
    g.fillStyle = '#1F2C34'; rr(g, P[0] + 16, P[1] + 16, P[2] - 32, 80, 34); g.fill(); T(g, 'Plant Ops · Pune', P[0] + 50, P[1] + 58, 32, { wt: 700, color: '#E9EDEF' });
    MSGS.forEach((m, i) => bubble(g, P[0] + 34, P[1] + 130 + i * 128, P[2] - 68, m, ss(seg(t, s._m[i] - 0.3, s._m[i])), false, i === 3 ? 38 : 34));
    actor(g, 830, sy(s, 1200), 1.05, t, 'buyer', SEED(), { pose: t > s._m[3] ? 'facepalm' : 'stand', mood: 'sweat', label: 'Priya, buyer' });
    tag(g, 'What happens inside SAP?', 540, sy(s, 1340), ss(seg(t, s._w - 0.1, s._w + 0.3)), 36);
  },
};

// ───────── 2. quote bar race ─────────
const QUOTES = [['Rathi Steel', 9.0, 'rathi'], ['Mehta Industries', 8.1, 'mehta'], ['Kumar Bearings', 7.2, 'kumar']];
const quotes = {
  plan(s) { s._k = seqCues(s, QUOTES.map(q => q[2]), 0.3, 0.7); s._p = Math.max(s._k[2] + 0.6, cue(s, 'picks', 0.85, s._k[2])); return [...s._k.map(c => ['row', c]), ['land', s._p]]; },
  draw(g, s, t) {
    rich(g, 'Three quotes. *Cheapest wins.*', 540, sy(s, 340), 62, { wt: 800, align: 'center', maxw: CW });
    T(g, '2,000 ball bearings', 540, sy(s, 430), 36, { wt: 700, align: 'center', color: PAL.dim });
    QUOTES.forEach(([n, v], i) => { const c = s._k[i], a = ss(seg(t, c - 0.15, c + 0.15)); if (a <= 0) return; const y = sy(s, 520 + i * 200);
      const win = t >= s._p && i === 2, lose = t >= s._p && i !== 2, grow = eo(clamp(seg(t, c, c + 0.6)));
      g.save(); g.globalAlpha *= a * (lose ? 0.4 : 1);
      T(g, n, X0, y, 40, { wt: 800, color: PAL.text });
      const bw = (CW - 220) * (v / 9) * grow; g.fillStyle = win ? GRN : rgba(PAL.text, 0.25); rr(g, X0, y + 36, Math.max(8, bw), 70, 14); g.fill();
      T(g, '₹' + v.toFixed(1) + ' L', X0 + bw + 24, y + 72, 44, { wt: 800, color: win ? GRN : PAL.text }); g.restore();
      if (win) mark(g, 'ok', X0 + CW - 60, y + 70, 70 * back(clamp(seg(t, s._p, s._p + 0.3)), 1.6), GRN); });
    tag(g, 'Vendor picked: Kumar Bearings', 540, sy(s, 1220), ss(seg(t, s._p + 0.1, s._p + 0.4)), 36);
  },
};

// ───────── 3. PR card flips into a PO ─────────
const flip = {
  plan(s) { s._f = Math.max(s.t0 + 0.8, cue(s, 'pulls', 0.3, s.t0)); s._v = Math.max(s._f + 0.8, cue(s, 'vendor', 0.7, s._f)); return [['whoosh', s._f], ['bump', s._f + 0.45], ['ping', s._v]]; },
  cam(s, t) { const k = ss(seg(t, s._f, s._f + 0.4)); return { zoom: 1 + 0.06 * k }; },
  draw(g, s, t) {
    rich(g, 'Requisition *becomes* an order', 540, sy(s, 340), 60, { wt: 800, align: 'center', maxw: CW });
    const p = clamp(seg(t, s._f, s._f + 0.7)), sx = Math.abs(Math.cos(p * Math.PI)), po = p >= 0.5;
    const x = 540, y = sy(s, 820), w = 720, h = 620;
    g.save(); g.translate(x, y); g.scale(Math.max(0.02, sx), 1);
    E.panel(g, -w / 2, -h / 2, w, h, { r: 30, fill: '#F4F6FA', shadow: 1 });
    g.fillStyle = po ? ACC : '#3B4456'; rr(g, -w / 2, -h / 2, w, 100, 30); g.fill(); g.fillRect(-w / 2, -h / 2 + 60, w, 40);
    T(g, po ? 'PURCHASE ORDER' : 'Purchase requisition', -w / 2 + 40, -h / 2 + 52, 40, { wt: 800, color: po ? '#0A0B0F' : '#FFFFFF' });
    const vv = po ? ss(seg(t, s._v - 0.1, s._v + 0.3)) : 0;
    const rows = po ? [['Material', 'BEARING-6204'], ['Quantity', '2,000 PC'], ['Vendor', 'Kumar Bearings'], ['Price', '₹360 / PC']] : [['Material', 'BEARING-6204'], ['Quantity', '2,000 PC'], ['Vendor', '?'], ['Price', '?']];
    rows.forEach(([l, v], i) => { const ry = -h / 2 + 170 + i * 105, nw = i >= 2 && po; g.save(); if (nw) g.globalAlpha *= 0.25 + 0.75 * vv;
      T(g, l, -w / 2 + 40, ry, 32, { wt: 700, color: '#5A6274' }); T(g, v, w / 2 - 40, ry, 38, { wt: 800, fam: 'mono', align: 'right', color: nw ? '#B0006A' : (v === '?' ? '#B8C0CF' : '#1A1E28') }); g.restore(); });
    g.restore();
    tag(g, 'Same item + vendor + price', 540, sy(s, 1260), vv, 38);
  },
};

// ───────── 4. ME21N: header panel + item panel, typewriter ─────────
const HEAD = [['Supplier', 'KUMAR-BRG', 'vendor'], ['Purch. org', '1000', 'org']];
const ITEM = [['Net price', '360.00 INR', 'price'], ['Deliv. date', 'Fri 11.12', 'friday']];
const me21n = {
  plan(s) { s._k = seqCues(s, [...HEAD, ...ITEM].map(r => r[2]).concat('save'), 0.25, 0.88); return [['crt', s.t0 + 0.1], ...s._k.slice(0, 4).map(c => ['key', c]), ['press', s._k[4]], ['notify', s._k[4] + 0.35]]; },
  cam(s, t) { const k = ss(seg(t, s._k[4] - 0.1, s._k[4] + 0.3)); return { zoom: 1 + 0.05 * k, dy: -40 * k }; },
  draw(g, s, t) {
    rich(g, '*ME21N* = create purchase order', 540, sy(s, 340), 58, { wt: 800, align: 'center', maxw: CW });
    const field = (x, y, w, lab, val, c, next) => { const f = seg(t, c, c + 0.5), lit = t >= c && t < next;
      T(g, lab, x + 24, y, 26, { wt: 700, color: '#5A6274' });
      g.fillStyle = lit ? '#FFF0F7' : '#FFFFFF'; rr(g, x + 24, y + 22, w - 48, 74, 10); g.fill(); g.strokeStyle = lit ? ACC : '#B8C0CF'; g.lineWidth = lit ? 4 : 2; rr(g, x + 24, y + 22, w - 48, 74, 10); g.stroke();
      if (f > 0) { const n = Math.max(1, Math.round(f * val.length)), sh = val.slice(0, n); T(g, sh + (f < 1 && Math.floor(t * 6) % 2 ? '|' : ''), x + 44, y + 61, 38, { fam: 'mono', wt: 700, color: '#1A1E28' }); } };
    const A = [X0, sy(s, 420), CW, 360]; chrome(g, ...A, 'Header · Purchase Order 4500017321');
    HEAD.forEach(([l, v], i) => field(A[0], A[1] + 100 + i * 120, A[2], l, v, s._k[i], s._k[i + 1]));
    const B = [X0, sy(s, 810), CW, 470]; chrome(g, ...B, 'Item 10 · BEARING-6204 · 2,000 PC · Plant 1100');
    ITEM.forEach(([l, v], i) => field(B[0], B[1] + 100 + i * 120, B[2], l, v, s._k[2 + i], s._k[3 + i]));
    const sa = ss(seg(t, s._k[4] + 0.3, s._k[4] + 0.6)); g.fillStyle = sa > 0 ? rgba('#28A745', 0.25 + 0.75 * sa) : '#D5DAE3'; g.fillRect(B[0], B[1] + B[3] - 60, B[2], 60);
    T(g, sa > 0 ? 'Purchase order 4500017321 created' : 'Ready', B[0] + 24, B[1] + B[3] - 30, 30, { wt: 700, color: sa > 0 ? '#FFFFFF' : '#5A6274' });
    tag(g, 'Header = who · Item = what', 540, sy(s, 1340), ss(seg(t, s.t0 + 1.0, s.t0 + 1.3)) * (1 - sa), 34);
    tag(g, 'Total ₹7,20,000', 540, sy(s, 1340), sa, 40);
  },
};

// ───────── 5. approval ladder ─────────
const RUNGS = [['Priya · buyer', 'up to ₹1 L', 'limit'], ['Purchase manager', 'up to ₹5 L', 'manager'], ['Plant head', 'above ₹5 L', 'plant']];
const ladder = {
  plan(s) { s._k = seqCues(s, RUNGS.map(r => r[2]), 0.15, 0.75); s._r = Math.max(s._k[2] + 0.6, cue(s, 'real', 0.9, s._k[2])); return [['error', s._k[0]], ['tick', s._k[1]], ['tick', s._k[2]], ['bump', s._r]]; },
  draw(g, s, t) {
    rich(g, '₹7.2 L needs *two approvals*', 540, sy(s, 340), 60, { wt: 800, align: 'center', maxw: CW });
    // rails
    const L = 230, R = 850, top = sy(s, 470), bot = sy(s, 1150); g.strokeStyle = rgba(PAL.text, 0.35); g.lineWidth = 10;
    [L, R].forEach(x => { g.beginPath(); g.moveTo(x, top); g.lineTo(x, bot); g.stroke(); });
    RUNGS.forEach(([who, lim], i) => { const y = bot - 90 - i * 230, c = s._k[i], on = t >= c, ok = i > 0 && on;
      g.fillStyle = on ? (i === 0 ? rgba(RED, 0.85) : rgba(GRN, 0.9)) : rgba(PAL.text, 0.12); rr(g, L - 20, y - 70, R - L + 40, 140, 20); g.fill();
      T(g, who, L + 20, y - 18, 40, { wt: 800, color: on ? '#FFFFFF' : PAL.dim }); T(g, lim, L + 20, y + 32, 30, { wt: 600, color: on ? '#FFFFFF' : PAL.mute });
      if (on) T(g, i === 0 ? 'over limit' : '✓ released', R - 20, y + 4, 34, { wt: 800, align: 'right', color: '#FFFFFF' }); });
    // PO token climbing
    let n = 0; s._k.forEach(c => { if (t >= c) n += 1; }); const last = n ? s._k[n - 1] : s.t0, k = eo(seg(t, last, last + 0.45));
    const yy = (i) => bot - 90 - i * 230; const py = n ? yy(Math.max(0, n - 2)) + (yy(n - 1) - yy(Math.max(0, n - 2))) * k : yy(0);
    E.panel(g, R + 40, py - 45, 150, 90, { r: 16, fill: ACC }); T(g, 'PO', R + 115, py + 2, 44, { wt: 900, align: 'center', color: '#0A0B0F' });
    const ra = ss(seg(t, s._r, s._r + 0.3)); if (ra > 0) { g.save(); g.globalAlpha *= ra; g.translate(540, sy(s, 1270)); g.rotate(-0.08); const sc = 1 + 1.2 * (1 - eo(clamp(seg(t, s._r, s._r + 0.25)))); g.scale(sc, sc);
      g.strokeStyle = GRN; g.lineWidth = 8; rr(g, -260, -60, 520, 120, 16); g.stroke(); T(g, 'ORDER IS LIVE', 0, 4, 58, { wt: 900, align: 'center', color: GRN }); g.restore(); }
    T(g, 'Release strategy · ME29N', 540, sy(s, 425), 30, { wt: 700, align: 'center', color: PAL.dim });
  },
};

// ───────── 6. PO flies to the vendor + dev ─────────
const send = {
  plan(s) { s._e = Math.max(s.t0 + 0.5, cue(s, 'emails', 0.2, s.t0)); s._a = s._e + 1.4; s._b = Math.max(s._a + 0.3, cue(s, 'built', 0.6, s._e)); return [['whoosh', s._e], ['ping', s._a], ['pop', s._b]]; },
  cam(s, t) { const k = ss(seg(t, s._b - 0.2, s._b + 0.2)); return { zoom: 1 + 0.03 * k }; },
  draw(g, s, t) {
    rich(g, 'Released → PO *emailed* to vendor', 540, sy(s, 340), 56, { wt: 800, align: 'center', maxw: CW });
    // route: Pune factory -> Kumar Bearings, Nashik
    const A = [200, sy(s, 820)], B = [800, sy(s, 600)], C = [540, sy(s, 480)];
    g.strokeStyle = rgba(PAL.text, 0.3); g.lineWidth = 5; g.setLineDash([14, 12]); g.beginPath(); g.moveTo(...A); g.quadraticCurveTo(...C, ...B); g.stroke(); g.setLineDash([]);
    [[A, 'Sahyadri Auto, Pune'], [B, 'Kumar Bearings, Nashik']].forEach(([p, l], i) => { g.fillStyle = i ? ACC : '#F4F6FA'; g.beginPath(); g.arc(p[0], p[1], 22, 0, TAU); g.fill(); T(g, l, p[0], p[1] + 62, 30, { wt: 700, align: 'center', color: PAL.text }); });
    const k = eo(clamp(seg(t, s._e, s._a))); if (k > 0) { const u = 1 - k, x = u * u * A[0] + 2 * u * k * C[0] + k * k * B[0], y = u * u * A[1] + 2 * u * k * C[1] + k * k * B[1];
      g.save(); g.translate(x, y - 70 * k); g.rotate(-0.2); E.panel(g, -75, -50, 150, 100, { r: 10, fill: '#FFFFFF', shadow: 1 }); g.strokeStyle = '#C0C6D2'; g.lineWidth = 4; g.beginPath(); g.moveTo(-75, -50); g.lineTo(0, 10); g.lineTo(75, -50); g.stroke();
      T(g, 'PDF', 0, 30, 26, { wt: 900, align: 'center', color: RED }); g.restore(); }
    const da = ss(seg(t, s._a, s._a + 0.3)); tag(g, 'Output type NEU · PO form', 540, sy(s, 960), da, 34);
    const ba = ss(seg(t, s._b, s._b + 0.3));
    actor(g, 260, sy(s, 1250), 0.95, t, 'dev', SEED(), { pose: ba > 0 ? 'point' : 'type', mood: ba > 0 ? 'smug' : 'think', label: false, talk: ba > 0 });
    if (ba > 0) { const R = [420, sy(s, 1040), 540, 180]; g.save(); g.globalAlpha *= ba; const kk = back(clamp(ba), 1.3); g.translate(R[0] + 60, R[1] + R[3]); g.scale(kk, kk); g.translate(-(R[0] + 60), -(R[1] + R[3]));
      E.panel(g, ...R, { r: 30, fill: '#F4F1E8', shadow: 1 }); g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(R[0] + 60, R[1] + R[3] - 2); g.lineTo(R[0] - 20, R[1] + R[3] + 50); g.lineTo(R[0] + 120, R[1] + R[3] - 2); g.fill();
      T(g, 'That PDF + email?', R[0] + 32, R[1] + 62, 36, { wt: 700, color: '#1A1E28' }); T(g, 'I built that.', R[0] + 32, R[1] + 136, 54, { wt: 800, color: '#1A1E28' }); g.restore(); }
  },
};
export default { hook, quotes, flip, me21n, ladder, send };
