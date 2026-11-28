// Shared helpers for custom scenes (29 Nov): heading, cards, pills, cells, connector lines.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
const { E, T, fitPx, rich, chip, drop, plain, mark, X0, CW, ACC } = H_;
const { PAL, clamp, seg, ss, eo, rr, rgba } = E;
export function head(g, s, t) {
  let y = sy(s, 330);
  if (s.label) { chip(g, plain(s.label), X0, y, { alpha: ss(seg(t, s.t0 - 0.1, s.t0 + 0.15)) }); y += 70; }
  if (s.heading) y += rich(g, s.heading, X0, y + 10, 68, { wt: 700, maxLines: 2, reveal: k => seg(t, s.t0 + k * 0.05, s.t0 + k * 0.05 + 0.22) }) + 50;
  return y;
}
export function pill(g, text, y, a, o = {}) {
  const { red = false, accent = false, h = 100, x = X0, w = CW, mono = false } = o; if (a <= 0) return;
  g.save(); g.globalAlpha *= clamp(a * 2); const yy = y + (1 - clamp(a)) * 30;
  const p = new Path2D(); p.roundRect(x, yy, w, h, h / 2);
  if (accent) E.litShape(g, p, { accent: true, glowR: 30, bbox: [x, yy, w, h] }); else E.panel(g, x, yy, w, h, { r: h / 2, fill: PAL.surf2, shadow: 0.7 });
  if (red) { g.strokeStyle = rgba(PAL.red, 0.9); g.lineWidth = 3; g.stroke(p); mark(g, 'no', x + 56, yy + h / 2, 48, PAL.red); }
  const tx = red ? x + 100 : x + w / 2, al = red ? 'left' : 'center', mw = red ? w - 130 : w - 60, fam = mono ? 'mono' : 'ui';
  T(g, text, tx, yy + h / 2 + 1, fitPx(g, text, 38, mw, 600, fam), { fam, wt: 600, align: al, color: accent ? '#0A0B0F' : (red ? '#FFB3B5' : PAL.text) });
  g.restore();
}
export function cell(g, x, y, w, h, txt, o = {}) {
  const { ring = null, fill = 'rgba(255,255,255,.045)', color = '#D5D9E3', px = 34, alpha = 1, accent = false, align = 'center', fam = 'mono' } = o;
  g.save(); g.globalAlpha *= alpha;
  if (accent) { const p = new Path2D(); p.roundRect(x, y, w, h, 12); E.litShape(g, p, { accent: true, glowR: 16, bbox: [x, y, w, h] }); }
  else { g.fillStyle = fill; rr(g, x, y, w, h, 12); g.fill(); }
  if (ring) { g.strokeStyle = ring; g.lineWidth = 3; rr(g, x + 1, y + 1, w - 2, h - 2, 12); g.stroke(); }
  const tx = align === 'left' ? x + 24 : x + w / 2;
  T(g, String(txt), tx, y + h / 2 + 1, fitPx(g, String(txt), px, w - 40, 600, fam), { fam, wt: 600, align, color: accent ? '#0A0B0F' : color });
  g.restore();
}
export function card(g, x, y, w, h, a, o = {}) {
  if (a <= 0) return false; g.save(); g.globalAlpha *= clamp(a * 2); g.translate(0, (1 - clamp(a)) * 30);
  E.panel(g, x, y, w, h, { r: 24, fill: o.fill || PAL.surf2, shadow: 0.8 });
  if (o.ring) { g.strokeStyle = o.ring; g.lineWidth = 3; rr(g, x + 1, y + 1, w - 2, h - 2, 24); g.stroke(); }
  return true;
}
export function line(g, x1, y1, x2, y2, u, color = ACC, w = 4) {   // a connector that draws from (x1,y1) towards (x2,y2)
  if (u <= 0) return; const k = eo(clamp(u)); g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k); g.stroke(); g.restore();
}
