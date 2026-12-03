// Shared drawing helpers for the SAP Story (Order to Cash) episodes from ep 4 on (4 Dec 2026).
// Same look as o2c-sales-order.js / o2c-delivery.js: light SAP-style windows, yellow-lit fields, lime callout tags.
import { H_ } from '../reel.js';
import { person } from '../characters.js';
const { E, T, fitPx, plain, mark, ACC } = H_;
const { PAL, clamp, seg, ss, eo, back, TAU, rr, rgba } = E;

// lime callout pill, centred at (x, y)
export function tag(g, text, x, y, a, px = 38) {
  if (a <= 0) return; const w = H_.measure(g, plain(text), px, 700) + 60, h = px * 1.8;
  g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.4); g.translate(x, y); g.scale(k, k);
  const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, h / 2); E.litShape(g, p, { accent: true, glowR: 26, bbox: [-w / 2, -h / 2, w, h] });
  T(g, plain(text), 0, 2, px, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore();
}
// window chrome (title bar + traffic lights); returns nothing
export function chrome(g, x, y, w, h, title) {
  E.panel(g, x, y, w, h, { r: 22, fill: '#E9ECF2', fill2: '#F4F6FA', stroke: 'rgba(255,255,255,.4)', shadow: 1 });
  g.fillStyle = '#3B4456'; rr(g, x, y, w, 64, 22); g.fill(); g.fillRect(x, y + 40, w, 24);
  T(g, title, x + 28, y + 33, fitPx(g, title, 28, w - 150, 700), { wt: 700, color: '#F2F4F8' });
  ['#FF5F57', '#FEBC2E', '#28C840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + w - 90 + i * 28, y + 32, 9, 0, TAU); g.fill(); });
}
// SAP-style form window: rows of [label, value, fill 0..1, lit]; o.status text + o.statusA, o.statusColor
export function win(g, x, y, w, h, title, rows, o = {}) {
  chrome(g, x, y, w, h, title);
  rows.forEach(([lab, val, f, lit], i) => { const ry = y + 92 + i * 96;
    T(g, lab, x + 28, ry + 14, 24, { wt: 600, color: '#5A6274' });
    g.fillStyle = lit ? '#FFFBE6' : '#FFFFFF'; rr(g, x + 28, ry + 32, w - 56, 52, 8); g.fill();
    g.strokeStyle = lit ? '#E0A800' : '#B8C0CF'; g.lineWidth = lit ? 4 : 2; rr(g, x + 28, ry + 32, w - 56, 52, 8); g.stroke();
    if (f > 0) T(g, val.slice(0, Math.max(1, Math.round(f * val.length))), x + 46, ry + 59, fitPx(g, val, 32, w - 100, 700, 'mono'), { fam: 'mono', wt: 700, color: '#1A1E28' }); });
  if (o.status != null) { const sa = o.statusA ?? 1, col = o.statusColor || '#28A745';
    g.fillStyle = sa > 0 ? rgba(col, 0.25 + 0.75 * sa) : '#D5DAE3'; g.fillRect(x, y + h - 46, w, 46);
    T(g, sa > 0 ? o.status : 'Ready', x + 24, y + h - 22, fitPx(g, sa > 0 ? o.status : 'Ready', 24, w - 48, 700), { wt: 700, color: sa > 0 ? '#FFFFFF' : '#5A6274' }); }
}
// light table: cols [[x, w, label, align?]], rows of strings (null = blank), rowA[i] 0..1, lit row index
export function table(g, x, y, w, cols, rows, o = {}) {
  g.save(); g.globalAlpha *= o.alpha ?? 1;
  g.fillStyle = '#CDD3DE'; rr(g, x, y, w, 46, 6); g.fill();
  cols.forEach(([cx, cw, l, al]) => T(g, l, al === 'right' ? x + cx + cw - 12 : x + 16 + cx, y + 24, 22, { wt: 700, color: '#3B4456', align: al || 'left' }));
  rows.forEach((r, i) => { const a = (o.rowA || [])[i] ?? 1, ry = y + 54 + i * 58, lit = o.lit === i;
    g.fillStyle = lit ? '#FFFBE6' : (i % 2 ? '#F1F3F7' : '#FFFFFF'); rr(g, x, ry, w, 52, 6); g.fill();
    if (lit) { g.strokeStyle = '#E0A800'; g.lineWidth = 4; rr(g, x, ry, w, 52, 6); g.stroke(); }
    if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2);
    r.forEach((v, k) => { if (v == null) return; const [cx, cw, , al] = cols[k];
      T(g, v, al === 'right' ? x + cx + cw - 12 : x + 16 + cx, ry + 27, fitPx(g, v, 28, cw - 18, 700, 'mono'), { fam: 'mono', wt: 700, align: al || 'left', color: (o.colors || [])[k] || '#1A1E28' }); });
    g.restore(); });
  g.restore();
}
// dark journal-entry card: lines [[side 'Dr'|'Cr', account, amount, a 0..1]]
export function journal(g, x, y, w, title, lines, o = {}) {
  const h = 110 + lines.length * 96; E.panel(g, x, y, w, h, { r: 26, fill: '#11141B', stroke: rgba(ACC, 0.5), shadow: 1 });
  T(g, title, x + 34, y + 52, fitPx(g, title, 30, w - 68, 700, 'mono'), { fam: 'mono', wt: 700, color: PAL.dim });
  lines.forEach(([side, acc, amt, a], i) => { if (a <= 0) return; const ly = y + 120 + i * 96, k = eo(clamp(a));
    g.save(); g.globalAlpha *= clamp(a * 2); g.translate((1 - k) * 60, 0);
    const dr = side === 'Dr', col = dr ? ACC : '#7FB2FF';
    g.fillStyle = rgba(col, 0.16); rr(g, x + 30, ly - 34, 92, 68, 14); g.fill();
    T(g, side, x + 76, ly + 1, 34, { wt: 800, align: 'center', color: col });
    T(g, acc, x + 146 + (dr ? 0 : 30), ly + 1, fitPx(g, acc, 38, w - 480, 700), { wt: 700, color: PAL.text });
    T(g, amt, x + w - 34, ly + 1, fitPx(g, amt, 38, 300, 700, 'mono'), { fam: 'mono', wt: 700, align: 'right', color: PAL.text });
    g.restore(); });
  return h;
}
// "SAP did this by itself" tick list: items [[text, cueTime]]
export function ticks(g, x, y, w, items, t) {
  const h = 70 + items.length * 120; E.panel(g, x, y, w, h, { r: 28, fill: '#11141B', stroke: rgba(ACC, 0.5), shadow: 1 });
  items.forEach(([l, c], i) => { const on = t >= c, yy = y + 95 + i * 120, k = ss(seg(t, c, c + 0.25));
    mark(g, 'ok', x + 80, yy, 58 + 10 * (1 - Math.abs(1 - 2 * k)), on ? ACC : PAL.mute);
    T(g, l, x + 140, yy, fitPx(g, l, 44, w - 170, 700), { wt: 700, color: on ? PAL.text : PAL.mute }); });
  return h;
}
// big push button (e.g. "Post Goods Issue"); press 0..1 = pressed state
export function button(g, x, y, w, h, text, press = 0, glow = 1) {
  g.save(); const d = 8 * clamp(press); g.translate(0, d);
  const p = new Path2D(); p.roundRect(x, y, w, h, 20);
  if (glow > 0) E.litShape(g, p, { accent: true, glowR: 30 * glow, bbox: [x, y, w, h] }); else { g.fillStyle = '#28A745'; g.fill(p); }
  T(g, text, x + w / 2, y + h / 2 + 2, fitPx(g, text, 44, w - 50, 800), { wt: 800, align: 'center', color: '#0A0B0F' }); g.restore();
}
// mouse pointer
export function pointer(g, x, y, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(1.6, 1.6);
  g.fillStyle = '#FFFFFF'; g.strokeStyle = '#0A0B0F'; g.lineWidth = 2.5; g.beginPath();
  g.moveTo(0, 0); g.lineTo(0, 34); g.lineTo(9, 26); g.lineTo(16, 40); g.lineTo(22, 37); g.lineTo(15, 23); g.lineTo(26, 23); g.closePath(); g.fill(); g.stroke(); g.restore();
}
// the developer + speech bubble ("I built that.")
export function builtBubble(g, x, y, a, t, line1, line2 = 'I built that.') {
  if (a <= 0) return;
  person(g, x, y + 150, 1.2, 'dev', t, { mood: 'smug', label: false, alpha: a });
  const C = [x + 150, y - 40, 600, 200]; g.save(); g.globalAlpha *= a; const k = back(clamp(a), 1.3);
  g.translate(C[0], C[1] + C[3] / 2); g.scale(k, k); g.translate(-C[0], -(C[1] + C[3] / 2));
  E.panel(g, ...C, { r: 30, fill: '#F4F1E8', shadow: 1 });
  g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(C[0] + 2, C[1] + 110); g.lineTo(C[0] - 50, C[1] + 170); g.lineTo(C[0] + 2, C[1] + 160); g.fill();
  T(g, line1, C[0] + 36, C[1] + 66, fitPx(g, line1, 34, C[2] - 70, 700), { wt: 700, color: '#1A1E28' });
  T(g, line2, C[0] + 36, C[1] + 140, 50, { wt: 800, color: '#1A1E28' }); g.restore();
}
// paint bucket icon
export function bucket(g, x, y, sc = 1, a = 1) {
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc);
  g.fillStyle = '#F4F1E8'; rr(g, -32, -33, 64, 66, 8); g.fill(); g.fillStyle = ACC; g.fillRect(-32, -9, 64, 14);
  g.strokeStyle = '#9AA3B5'; g.lineWidth = 3; g.beginPath(); g.arc(0, -33, 24, Math.PI, 0); g.stroke(); g.restore();
}
// a delivery truck (k = 0..1 drive progress to the right, from x)
export function truck(g, x, y, sc = 1, a = 1) {
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc);
  g.fillStyle = '#E9ECF2'; rr(g, -150, -110, 200, 120, 10); g.fill();
  g.fillStyle = ACC; rr(g, 50, -70, 80, 80, 10); g.fill(); g.fillStyle = '#11141B'; rr(g, 70, -60, 44, 30, 6); g.fill();
  T(g, 'PAINT', -50, -50, 36, { wt: 800, align: 'center', color: '#3B4456' });
  g.fillStyle = '#2A3140'; [-100, 0, 95].forEach(cx => { g.beginPath(); g.arc(cx, 14, 22, 0, TAU); g.fill(); });
  g.fillStyle = '#9AA3B5'; [-100, 0, 95].forEach(cx => { g.beginPath(); g.arc(cx, 14, 9, 0, TAU); g.fill(); });
  g.restore();
}
