// sap_story · Order to Cash, episode 1: "2,000 buckets ordered. What happens inside SAP?" (VA01 sales order).
// Story world (fixed for the whole series): your company makes paint; the customer is the store chain BuildMart.
// Scenes: hook (order lands) · header (VA01 fields fill on their spoken words) · items · checks (save → 4 checks
// tick → order saved) · edi (the chain's system sends the order itself, the developer: "I built that").
import { H_ } from '../reel.js';
import { sy, icon } from '../moments.js';
import { person } from '../characters.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, TAU, rr, rgba } = E;

// ───────── the SAP order screen (shared by header / items / checks / edi) ─────────
export const HEAD = [   // [label, value, col, row]
  ['Order Type', 'OR', 0, 0], ['Sales Org.', '1000', 0, 1], ['Distr. Channel', '10', 0, 2], ['Division', '00', 0, 3],
  ['Sold-To Party', 'BUILDMART', 1, 0], ['Ship-To Party', 'BM-INDORE', 1, 1], ['Customer PO', 'PO-7781', 1, 2], ['Req. Deliv. Date', '15.12.2026', 1, 3],
  ['Payment Terms', 'NT30', 0, 4],
];
export const ITEMS = [['10', 'PAINT-WHITE-20L', '2,000', 'BKT', '1000'], ['20', 'PRIMER-10L', '500', 'BKT', '1000']];
const ITEM_COLS = [[0, 90, 'Item'], [90, 380, 'Material'], [470, 190, 'Quantity'], [660, 100, 'Unit'], [760, 140, 'Plant']];

// gui(g, x, y, w, scale, o): o.fill = [0..1 per HEAD field], o.ring = index lit, o.items = [0..1 per item],
// o.itemRing, o.tcode (0..1 typed), o.status (text or ''), o.statusA, o.dimHead
export function gui(g, x, y, sc, o = {}) {
  g.save(); g.translate(x, y); g.scale(sc, sc);
  const w = 940, h = 900;   // header rows 88 apart, items from y 660
  E.panel(g, 0, 0, w, h, { r: 22, fill: '#E9ECF2', fill2: '#F4F6FA', stroke: 'rgba(255,255,255,.4)', shadow: 1 });
  g.fillStyle = '#3B4456'; rr(g, 0, 0, w, 64, 22); g.fill(); g.fillRect(0, 40, w, 24);
  T(g, 'Create Standard Order: Overview', 28, 33, 28, { wt: 700, color: '#F2F4F8' });
  ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(w - 90 + i * 28, 32, 9, 0, TAU); g.fill(); });
  // command field
  const tc = o.tcode ?? 1, txt = 'VA01'.slice(0, Math.round(tc * 4));
  g.fillStyle = '#FFFFFF'; rr(g, 24, 84, 230, 56, 8); g.fill(); g.strokeStyle = tc < 1 ? ACC : '#9AA3B5'; g.lineWidth = tc < 1 ? 4 : 2; rr(g, 24, 84, 230, 56, 8); g.stroke();
  T(g, txt, 44, 113, 32, { fam: 'mono', wt: 700, color: '#1A1E28' });
  g.fillStyle = '#28A745'; rr(g, 270, 90, 44, 44, 8); g.fill(); mark(g, 'ok', 292, 112, 28, '#FFFFFF');
  // header block
  g.save(); g.globalAlpha *= o.dimHead ? 0.45 : 1;
  T(g, 'Header', 28, 172, 26, { wt: 700, color: '#3B4456' });
  HEAD.forEach(([lab, val, c, r], i) => {
    const fx = 28 + c * 458, fy = 192 + r * 88, fw = 430, f = (o.fill || [])[i] ?? 1, lit = o.ring === i;
    T(g, lab, fx, fy + 14, 24, { wt: 600, color: '#5A6274' });
    g.fillStyle = lit ? '#FFFBE6' : '#FFFFFF'; rr(g, fx, fy + 32, fw, 52, 8); g.fill();
    g.strokeStyle = lit ? '#E0A800' : '#B8C0CF'; g.lineWidth = lit ? 4 : 2; rr(g, fx, fy + 32, fw, 52, 8); g.stroke();
    if (f > 0) T(g, val.slice(0, Math.max(1, Math.round(f * val.length))), fx + 18, fy + 59, 32, { fam: 'mono', wt: 700, color: '#1A1E28' });
  });
  g.restore();
  // items block
  const iy = 660; T(g, 'Items', 28, iy, 26, { wt: 700, color: '#3B4456' });
  g.fillStyle = '#CDD3DE'; rr(g, 24, iy + 22, w - 48, 46, 6); g.fill();
  ITEM_COLS.forEach(([cx, cw, lab]) => T(g, lab, 40 + cx, iy + 46, 22, { wt: 700, color: '#3B4456' }));
  ITEMS.forEach((row, r) => { const a = (o.items || [])[r] ?? 0, ry = iy + 78 + r * 58, lit = o.itemRing === r;
    g.fillStyle = lit ? '#FFFBE6' : (r % 2 ? '#F1F3F7' : '#FFFFFF'); rr(g, 24, ry, w - 48, 52, 6); g.fill();
    if (lit) { g.strokeStyle = '#E0A800'; g.lineWidth = 4; rr(g, 24, ry, w - 48, 52, 6); g.stroke(); }
    if (a > 0) { g.save(); g.globalAlpha *= clamp(a * 2); row.forEach((v, k) => T(g, v, 40 + ITEM_COLS[k][0], ry + 27, fitPx(g, v, 28, ITEM_COLS[k][1] - 16, 700, 'mono'), { fam: 'mono', wt: 700, color: '#1A1E28' })); g.restore(); } });
  // status bar
  const sa = o.statusA ?? 0;
  g.fillStyle = sa > 0 ? rgba('#28A745', 0.25 + 0.75 * sa) : '#D5DAE3'; rr(g, 0, h - 46, w, 46, 0); g.fill();
  T(g, sa > 0 ? (o.status || '') : 'Ready', 24, h - 22, 24, { wt: 700, color: sa > 0 ? '#FFFFFF' : '#5A6274' });
  g.restore();
}
function tag(g, text, x, y, a, o = {}) {      // yellow callout pill ("HEADER = whole order")
  if (a <= 0) return; const px = o.px || 40, w = H_.measure(g, plain(text), px, 700) + 60, h = px * 1.8;
  g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.4); g.translate(x, y); g.scale(k, k);
  const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, h / 2); E.litShape(g, p, { accent: true, glowR: 26, bbox: [-w / 2, -h / 2, w, h] });
  T(g, plain(text), 0, 2, px, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore();
}
const GX = X0, GY = 455, GS = 1;   // order screen placement (screen y 470-1370)

// ───────── 1. hook: the order lands ─────────
const hook = {
  plan(s) { s._n = s.t0; s._q = Math.max(s.t0 + 1.2, cue(s, 'inside', 0.7, s.t0)); return [['notify', s.t0], ['pop', s.t0 + 0.05], ['glint', s._q]]; },
  draw(g, s, t) {
    rich(g, '*2,000 buckets* ordered.', 540, sy(s, 350), 76, { wt: 700, align: 'center', maxw: CW });
    rich(g, 'What happens in *SAP?*', 540, sy(s, 445), 76, { wt: 700, align: 'center', maxw: CW });
    // order notification card (visible at t = 0, tiny drop for life)
    const d = clamp(0.75 + 0.25 * drop(t, s._n - 0.3, 0.4)), C = [X0 + 20, sy(s, 560) - (1 - d) * 40, CW - 40, 210];
    E.panel(g, ...C, { r: 30, fill: PAL.surf2, stroke: rgba(ACC, 0.45), shadow: 1 });
    icon(g, 'send', C[0] + 70, C[1] + 70, 56, ACC);
    T(g, 'NEW ORDER · BuildMart Stores', C[0] + 130, C[1] + 66, 34, { wt: 700, color: ACC });
    T(g, '2,000 × White Paint 20 L', C[0] + 130, C[1] + 122, 40, { wt: 700 });
    T(g, '500 × Primer 10 L  ·  ship to Indore', C[0] + 130, C[1] + 170, 30, { wt: 600, color: PAL.dim });
    // the owner (paper + clipboard) and the developer at his laptop
    const surprised = t < s._q;
    person(g, 300, sy(s, 1060), 1.35, 'con', t, { mood: surprised ? 'shock' : 'happy', label: false, wave: surprised ? 0 : 1 });
    T(g, 'Sales team', 300, sy(s, 1300), 34, { wt: 700, align: 'center', color: '#9FB4E8' });
    person(g, 790, sy(s, 1060), 1.35, 'dev', t, { mood: 'smug', label: false, look: -1 });
    T(g, 'Developer', 790, sy(s, 1300), 34, { wt: 700, align: 'center', color: ACC });
    tag(g, 'Here\'s what happens inside SAP', 540, sy(s, 1390), ss(seg(t, s._q, s._q + 0.3)), { px: 34 });
  },
};

// ───────── 2. header: VA01 + every header field fills as it is named ─────────
const KEYS = ['order', 'sales', 'channel', 'division', 'sold', 'ship', 'number', 'date', 'payment'];
const header = {
  plan(s) { s._tc = s.t0 + 0.1; s._c = seqCues(s, KEYS, 0.12, 0.82); s._hd = Math.max(s._c[8] + 0.8, cue(s, 'header', 0.92, s._c[8]));
    return [['key', s._tc], ['key', s._tc + 0.15], ['press', s._tc + 0.6], ...s._c.map(c => ['key', c]), ['snap', s._hd]]; },
  draw(g, s, t) {
    rich(g, '*VA01* = create sales order', 540, sy(s, 360), 66, { wt: 700, align: 'center', maxw: CW });
    const fill = HEAD.map((_, i) => seg(t, s._c[i], s._c[i] + 0.35));
    let ring = -1; s._c.forEach((c, i) => { if (t >= c && t < c + 1.4 && t < s._hd) ring = i; });
    gui(g, GX, sy(s, GY), GS, { tcode: seg(t, s._tc, s._tc + 0.4), fill, ring });
    const lab = ['who sells', 'who sells', 'who sells', 'who sells', 'who buys', 'where it goes', 'their PO number', 'when they want it', 'when they pay'][ring];
    if (ring >= 0) chip(g, lab, X0, sy(s, 440), { px: 30, color: ACC, dot: true });
    tag(g, 'HEADER = the whole order', 540, sy(s, 1412), ss(seg(t, s._hd, s._hd + 0.3)), { px: 40 });
  },
};

// ───────── 3. items: what's being sold ─────────
const items = {
  plan(s) { s._i = seqCues(s, ['white', 'primer'], 0.3, 0.6); s._m = Math.max(s._i[1] + 0.8, cue(s, 'many', 0.85, s._i[1])); return [['row', s._i[0]], ['row', s._i[1]], ['pop', s._m]]; },
  draw(g, s, t) {
    rich(g, 'ITEMS = *what\'s being sold*', 540, sy(s, 360), 64, { wt: 700, align: 'center', maxw: CW });
    const it = s._i.map(c => seg(t, c, c + 0.35)); let ir = -1; s._i.forEach((c, k) => { if (t >= c) ir = k; });
    gui(g, GX, sy(s, GY), GS, { dimHead: true, items: it, itemRing: t < s._m ? ir : -1 });
    tag(g, 'One order, many items', 540, sy(s, 1412), ss(seg(t, s._m, s._m + 0.3)), { px: 40 });
  },
};

// ───────── 4. checks: save → SAP checks 4 things → saved ─────────
const CHECKS = [['Price', 'price'], ['Credit limit', 'credit'], ['Stock', 'stock'], ['Delivery date', 'delivery']];
const checks = {
  plan(s) { s._sv = Math.max(s.t0 + 0.2, cue(s, 'save', 0.08, s.t0 - 0.1)); s._k = seqCues(s, CHECKS.map(c => c[1]), 0.3, 0.72);
    s._ok = Math.max(s._k[3] + 0.9, cue(s, 'saved', 0.92, s._k[3])); return [['press', s._sv], ['whoosh', s._sv + 0.2], ...s._k.map(c => ['tick', c]), ['ping', s._ok]]; },
  draw(g, s, t) {
    rich(g, 'SAP checks *4 things*', 540, sy(s, 360), 64, { wt: 700, align: 'center', maxw: CW });
    const done = t >= s._ok;
    gui(g, GX, sy(s, GY), GS, { items: [1, 1], status: 'Standard Order 12345 has been saved', statusA: ss(seg(t, s._ok, s._ok + 0.3)) });
    // the check panel over the screen
    const a = done ? 1 - ss(seg(t, s._ok + 0.9, s._ok + 1.3)) : ss(seg(t, s._sv + 0.15, s._sv + 0.45));
    if (a > 0) { g.save(); g.globalAlpha *= a; const C = [X0 + 110, sy(s, 640), CW - 220, 470];
      E.panel(g, ...C, { r: 28, fill: '#11141B', stroke: rgba(ACC, 0.6), shadow: 1 });
      T(g, 'SAP checks…', C[0] + 50, C[1] + 70, 44, { wt: 700, color: ACC });
      CHECKS.forEach(([lab], i) => { const on = t >= s._k[i], y = C[1] + 160 + i * 84;
        mark(g, 'ok', C[0] + 80, y, 52, on ? ACC : PAL.mute); T(g, lab, C[0] + 130, y, 44, { wt: 700, color: on ? PAL.text : PAL.mute }); });
      g.restore(); }
    tag(g, 'All clear → order saved', 540, sy(s, 1412), ss(seg(t, s._ok, s._ok + 0.3)), { px: 40 });
  },
};

// ───────── 5. edi: the chain's own system sends the order; "I built that" ─────────
const edi = {
  plan(s) { s._sys = s.t0; s._fly = Math.max(s.t0 + 0.8, cue(s, 'sends', 0.25, s.t0)); s._self = Math.max(s._fly + 1.0, cue(s, 'itself', 0.45, s._fly));
    s._me = Math.max(s._self + 1.0, cue(s, 'built', 0.68, s._self)); return [['whoosh', s._fly], ['land', s._fly + 0.9], ['shimmer', s._self], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'Big chains *don\'t type* orders', 540, sy(s, 350), 64, { wt: 700, align: 'center', maxw: CW });
    // their system box
    const B = [X0 + 170, sy(s, 440), CW - 340, 110]; const p = new Path2D(); p.roundRect(...B, 24);
    E.litShape(g, p, { accent: false, glowR: 18, bbox: B }); g.strokeStyle = rgba(ACC, 0.7); g.lineWidth = 3; g.stroke(p);
    icon(g, 'db', B[0] + 70, B[1] + 55, 54, ACC); T(g, 'BuildMart system', B[0] + 130, B[1] + 56, 42, { wt: 700 });
    // the order message (IDoc) flies down into SAP
    const f = seg(t, s._fly, s._fly + 0.9);
    if (f > 0 && f < 1) { const y = lerp(B[1] + 130, sy(s, 720), eo(f)); tagAt(g, 'EDI · IDoc', 540, y); }
    if (t >= s._fly + 0.9) tagAt(g, 'EDI · IDoc', 540, sy(s, 590), 0.9);
    // smaller order screen fills by itself
    const k = seg(t, s._fly + 0.9, s._self + 0.6), fill = HEAD.map((_, i) => clamp(k * 1.6 - i * 0.07));
    gui(g, X0 + 120, sy(s, 650), 0.745, { fill, items: [clamp(k * 1.6 - 0.7), clamp(k * 1.6 - 0.8)], status: 'Order created automatically · no typing', statusA: ss(seg(t, s._self, s._self + 0.3)) });
    // the developer: "I built that"
    const m = ss(seg(t, s._me, s._me + 0.3));
    if (m > 0) { g.save(); g.globalAlpha *= m; g.fillStyle = 'rgba(10,11,15,.55)'; g.fillRect(0, sy(s, 650), 1080, 700); g.restore();
      person(g, 300, sy(s, 1130), 1.3, 'dev', t, { mood: 'smug', label: false, alpha: m });
      const C = [480, sy(s, 860), 520, 210]; g.save(); g.globalAlpha *= m; E.panel(g, ...C, { r: 30, fill: '#F4F1E8', shadow: 1 });
      g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(C[0] + 40, C[1] + C[3] - 2); g.lineTo(C[0] - 30, C[1] + C[3] + 50); g.lineTo(C[0] + 110, C[1] + C[3] - 2); g.fill();
      T(g, 'That automatic order?', C[0] + 36, C[1] + 70, 36, { wt: 700, color: '#1A1E28' });
      T(g, 'I built that.', C[0] + 36, C[1] + 140, 50, { wt: 800, color: '#1A1E28' }); g.restore(); }
  },
};
function tagAt(g, text, x, y, a = 1) { tag(g, text, x, y, a, { px: 34 }); }

export default { hook, header, items, checks, edi };
