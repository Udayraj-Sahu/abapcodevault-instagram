// sap_story · Order to Cash, episode 3: "Order saved. The paint is still in the warehouse." (VL01N delivery + picking).
// Scenes: hook (saved order vs full shelves) · vl01n (shipping point, date, order → items copied) · pick (storage
// location, picked qty fills, status C) · behind (what SAP did by itself) · built (the delivery note print).
import { H_ } from '../reel.js';
import { sy, icon } from '../moments.js';
import { person } from '../characters.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, TAU, rr, rgba } = E;

function tag(g, text, x, y, a, px = 40) {
  if (a <= 0) return; const w = H_.measure(g, text, px, 700) + 60, h = px * 1.8;
  g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.4); g.translate(x, y); g.scale(k, k);
  const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, h / 2); E.litShape(g, p, { accent: true, glowR: 26, bbox: [-w / 2, -h / 2, w, h] });
  T(g, text, 0, 2, px, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore();
}
// light SAP-style window: title + rows of [label, value, fill 0..1, lit]
function win(g, x, y, w, h, title, rows, o = {}) {
  E.panel(g, x, y, w, h, { r: 22, fill: '#E9ECF2', fill2: '#F4F6FA', stroke: 'rgba(255,255,255,.4)', shadow: 1 });
  g.fillStyle = '#3B4456'; rr(g, x, y, w, 64, 22); g.fill(); g.fillRect(x, y + 40, w, 24);
  T(g, title, x + 28, y + 33, fitPx(g, title, 28, w - 150, 700), { wt: 700, color: '#F2F4F8' });
  ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + w - 90 + i * 28, y + 32, 9, 0, TAU); g.fill(); });
  rows.forEach(([lab, val, f, lit], i) => { const ry = y + 96 + i * 96;
    T(g, lab, x + 28, ry + 14, 24, { wt: 600, color: '#5A6274' });
    g.fillStyle = lit ? '#FFFBE6' : '#FFFFFF'; rr(g, x + 28, ry + 32, w - 56, 52, 8); g.fill();
    g.strokeStyle = lit ? '#E0A800' : '#B8C0CF'; g.lineWidth = lit ? 4 : 2; rr(g, x + 28, ry + 32, w - 56, 52, 8); g.stroke();
    if (f > 0) T(g, val.slice(0, Math.max(1, Math.round(f * val.length))), x + 46, ry + 59, 32, { fam: 'mono', wt: 700, color: '#1A1E28' }); });
  if (o.status) { const sa = o.statusA ?? 1; g.fillStyle = sa > 0 ? rgba('#28A745', 0.25 + 0.75 * sa) : '#D5DAE3'; g.fillRect(x, y + h - 46, w, 46);
    T(g, sa > 0 ? o.status : 'Ready', x + 24, y + h - 22, 24, { wt: 700, color: sa > 0 ? '#FFFFFF' : '#5A6274' }); }
}
function itemsTable(g, x, y, w, rows, a = 1) {   // rows: [item, material, qty, picked, unit]
  g.save(); g.globalAlpha *= a; const cols = [[0, 80, 'Item'], [80, 340, 'Material'], [420, 170, 'Deliv. qty'], [590, 170, 'Picked'], [760, 100, 'Unit']];
  g.fillStyle = '#CDD3DE'; rr(g, x, y, w, 46, 6); g.fill(); cols.forEach(([cx, , l]) => T(g, l, x + 16 + cx, y + 24, 22, { wt: 700, color: '#3B4456' }));
  rows.forEach((r, i) => { const ry = y + 54 + i * 58; g.fillStyle = i % 2 ? '#F1F3F7' : '#FFFFFF'; rr(g, x, ry, w, 52, 6); g.fill();
    r.forEach((v, k) => { if (v == null) return; T(g, v, x + 16 + cols[k][0], ry + 27, fitPx(g, v, 28, cols[k][1] - 14, 700, 'mono'), { fam: 'mono', wt: 700, color: k === 3 && v !== '0' ? '#1E7B34' : '#1A1E28' }); }); });
  g.restore();
}
function shelf(g, x, y, n, t) {   // a warehouse rack with paint buckets (n of 12 still there)
  g.save(); g.strokeStyle = '#4A5468'; g.lineWidth = 8; [0, 1, 2].forEach(r => { g.beginPath(); g.moveTo(x, y + r * 110 + 100); g.lineTo(x + 380, y + r * 110 + 100); g.stroke(); });
  g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x, y + 330); g.moveTo(x + 380, y - 20); g.lineTo(x + 380, y + 330); g.stroke();
  for (let k = 0; k < 12; k++) { if (k >= n) continue; const r = Math.floor(k / 4), c = k % 4, bx = x + 30 + c * 88, by = y + r * 110 + 30;
    g.fillStyle = '#F4F1E8'; rr(g, bx, by, 64, 66, 8); g.fill(); g.fillStyle = ACC; g.fillRect(bx, by + 24, 64, 14); g.strokeStyle = '#9AA3B5'; g.lineWidth = 3; g.beginPath(); g.arc(bx + 32, by, 24, Math.PI, 0); g.stroke(); }
  g.restore();
}

// ───────── 1. hook ─────────
const hook = {
  plan(s) { s._q = Math.max(s.t0 + 1.4, cue(s, 'leave', 0.7, s.t0)); return [['pop', s.t0], ['glint', s._q]]; },
  draw(g, s, t) {
    rich(g, 'Order *saved.*', 540, sy(s, 345), 80, { wt: 700, align: 'center', maxw: CW });
    rich(g, 'Paint still in the *warehouse.*', 540, sy(s, 440), 66, { wt: 700, align: 'center', maxw: CW });
    const C = [X0, sy(s, 530), 420, 150]; E.panel(g, ...C, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.6) });
    mark(g, 'ok', C[0] + 60, C[1] + 75, 54, ACC); T(g, 'Order 12345', C[0] + 110, C[1] + 56, 36, { wt: 700 }); T(g, 'saved · 2,500 buckets', C[0] + 110, C[1] + 104, 28, { wt: 600, color: PAL.dim });
    shelf(g, X0 + 530, sy(s, 560), 12, t);
    person(g, 280, sy(s, 1080), 1.15, 'con', t, { mood: t < s._q ? 'sweat' : 'neutral', label: false });
    T(g, 'Warehouse', 280, sy(s, 1290), 32, { wt: 700, align: 'center', color: '#9FB4E8' });
    person(g, 800, sy(s, 1080), 1.15, 'dev', t, { mood: 'smug', label: false, look: -1 });
    T(g, 'Developer', 800, sy(s, 1290), 32, { wt: 700, align: 'center', color: ACC });
    tag(g, 'How it leaves, inside SAP', 540, sy(s, 1390), ss(seg(t, s._q, s._q + 0.3)), 36);
  },
};

// ───────── 2. VL01N: shipping point, date, order → items copied ─────────
const vl01n = {
  plan(s) { s._c = seqCues(s, ['shipping', 'date', 'number', 'enter'], 0.2, 0.78); return [...s._c.slice(0, 3).map(c => ['key', c]), ['press', s._c[3]], ['row', s._c[3] + 0.5], ['row', s._c[3] + 0.8]]; },
  draw(g, s, t) {
    rich(g, '*VL01N* = create delivery', 540, sy(s, 345), 66, { wt: 700, align: 'center', maxw: CW });
    const f = s._c.slice(0, 3).map(c => seg(t, c, c + 0.35)), lit = s._c.findIndex((c, i) => i < 3 && t >= c && t < (s._c[i + 1] || 1e9));
    const done = t >= s._c[3];
    win(g, X0, sy(s, 430), CW, done ? 470 : 400, done ? 'Outbound Delivery 80001234 Create: Overview' : 'Create Outbound Delivery with Order Reference',
      done ? [['Shipping Point', '1000', 1, false], ['Sales Order', '12345', 1, false], ['Delivery Date', '14.12.2026', 1, false]]
        : [['Shipping Point', '1000', f[0], lit === 0], ['Selection Date', '14.12.2026', f[1], lit === 1], ['Order', '12345', f[2], lit === 2]],
      done ? { status: 'Items copied from sales order 12345', statusA: ss(seg(t, s._c[3], s._c[3] + 0.3)) } : {});
    if (done) { const a = seg(t, s._c[3] + 0.4, s._c[3] + 0.8); itemsTable(g, X0, sy(s, 930), CW, [['10', 'PAINT-WHITE-20L', '2,000', '0', 'BKT'], ['20', 'PRIMER-10L', '500', '0', 'BKT']], a);
      tag(g, 'Order → delivery, nothing retyped', 540, sy(s, 1250), ss(seg(t, s._c[3] + 0.9, s._c[3] + 1.2)), 34); }
  },
};

// ───────── 3. picking ─────────
const pick = {
  plan(s) { s._sl = Math.max(s.t0 + 0.8, cue(s, 'storage', 0.3, s.t0)); s._p = Math.max(s._sl + 0.8, cue(s, 'picked', 0.5, s._sl)); s._c = Math.max(s._p + 1.6, cue(s, 'fully', 0.85, s._p));
    return [['pop', s._sl], ['digit', s._p], ['digit', s._p + 0.5], ['digit', s._p + 1.0], ['ping', s._c]]; },
  draw(g, s, t) {
    rich(g, 'Now they *pick* the buckets', 540, sy(s, 345), 66, { wt: 700, align: 'center', maxw: CW });
    const k = seg(t, s._p, s._p + 1.5), left = Math.round(12 - 12 * k);
    shelf(g, X0 + 280, sy(s, 450), left, t);
    chip(g, 'Storage location 0001 · Paint store', X0, sy(s, 830), { px: 28, color: t >= s._sl ? ACC : PAL.dim, dot: t >= s._sl });
    const n1 = Math.round(2000 * eo(k)).toLocaleString('en-US'), n2 = String(Math.round(500 * eo(k)));
    E.panel(g, X0, sy(s, 890), CW, 210, { r: 20, fill: '#E9ECF2', shadow: 0.8 });
    itemsTable(g, X0 + 20, sy(s, 910), CW - 40, [['10', 'PAINT-WHITE-20L', '2,000', k > 0 ? n1 : '0', 'BKT'], ['20', 'PRIMER-10L', '500', k > 0 ? n2 : '0', 'BKT']]);
    tag(g, 'Picking status C = fully picked', 540, sy(s, 1220), ss(seg(t, s._c, s._c + 0.3)), 36);
  },
};

// ───────── 4. behind the scenes ─────────
const DID = [['Checked stock availability', 'availability'], ['Proposed the route and dates', 'route'], ['Worked out the weight', 'weight'], ['Linked it to order 12345', 'linked']];
const behind = {
  plan(s) { s._k = seqCues(s, DID.map(d => d[1]), 0.25, 0.85); return s._k.map(c => ['tick', c]); },
  draw(g, s, t) {
    rich(g, 'SAP did this *by itself*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    const C = [X0, sy(s, 450), CW, 560]; E.panel(g, ...C, { r: 28, fill: '#11141B', stroke: rgba(ACC, 0.5), shadow: 1 });
    DID.forEach(([l], i) => { const on = t >= s._k[i], y = C[1] + 90 + i * 125;
      mark(g, 'ok', C[0] + 80, y, 58, on ? ACC : PAL.mute); T(g, l, C[0] + 140, y, fitPx(g, l, 44, C[2] - 170, 700), { wt: 700, color: on ? PAL.text : PAL.mute }); });
    chip(g, 'Document flow: Order 12345 → Delivery 80001234', X0, sy(s, 1080), { px: 26, color: ACC, alpha: ss(seg(t, s._k[3], s._k[3] + 0.3)) });
  },
};

// ───────── 5. built: the delivery note print ─────────
const built = {
  plan(s) { s._pr = Math.max(s.t0 + 0.4, cue(s, 'prints', 0.25, s.t0)); s._me = Math.max(s._pr + 1.2, cue(s, 'built', 0.55, s._pr)); return [['crt', s._pr], ['draw', s._pr + 0.3], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'The paper on the *truck*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    const k = eo(seg(t, s._pr, s._pr + 1.0)), P = [X0 + 160, sy(s, 440) - (1 - k) * 200, CW - 320, 560];
    if (k > 0) { g.save(); g.globalAlpha *= clamp(k * 2); g.beginPath(); g.rect(0, sy(s, 430), 1080, 900); g.clip();
      E.panel(g, ...P, { r: 10, fill: '#FBFAF6', shadow: 1 });
      T(g, 'DELIVERY NOTE', P[0] + 40, P[1] + 60, 40, { wt: 800, color: '#1A1E28' }); T(g, 'No. 80001234 · Order 12345', P[0] + 40, P[1] + 110, 28, { wt: 600, fam: 'mono', color: '#3B4456' });
      T(g, 'Ship to: BuildMart, Indore', P[0] + 40, P[1] + 160, 28, { wt: 600, color: '#3B4456' });
      g.fillStyle = '#D5DAE3'; g.fillRect(P[0] + 40, P[1] + 195, P[2] - 80, 3);
      [['PAINT-WHITE-20L', '2,000 BKT'], ['PRIMER-10L', '500 BKT']].forEach(([m, q], i) => { T(g, m, P[0] + 40, P[1] + 245 + i * 52, 30, { wt: 700, fam: 'mono', color: '#1A1E28' }); T(g, q, P[0] + P[2] - 40, P[1] + 245 + i * 52, 30, { wt: 700, fam: 'mono', color: '#1A1E28', align: 'right' }); });
      for (let b = 0; b < 46; b++) { g.fillStyle = '#1A1E28'; g.fillRect(P[0] + 40 + b * 9, P[1] + 380, (b * 7) % 3 + 2, 90); }
      T(g, 'Signature: ____________', P[0] + 40, P[1] + 515, 26, { wt: 600, color: '#5A6274' }); g.restore(); }
    const a = ss(seg(t, s._me, s._me + 0.3));
    if (a > 0) { person(g, 270, sy(s, 1180), 1.2, 'dev', t, { mood: 'smug', label: false, alpha: a });
      const C = [440, sy(s, 1030), 560, 200]; g.save(); g.globalAlpha *= a; E.panel(g, ...C, { r: 30, fill: '#F4F1E8', shadow: 1 });
      g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(C[0] + 2, C[1] + 110); g.lineTo(C[0] - 50, C[1] + 170); g.lineTo(C[0] + 2, C[1] + 160); g.fill();
      T(g, 'That delivery note form?', C[0] + 36, C[1] + 66, 34, { wt: 700, color: '#1A1E28' }); T(g, 'I built that.', C[0] + 36, C[1] + 140, 50, { wt: 800, color: '#1A1E28' }); g.restore(); }
  },
};
export default { hook, vl01n, pick, behind, built };
