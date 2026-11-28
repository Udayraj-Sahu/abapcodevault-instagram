// Custom scene for the Sunday FAQ "Classic ABAP or RAP first?" (29 Nov).
// "tower": a RAP block dropped on empty ground wobbles and topples (no base to stand on);
// then the base blocks stack up one by one on spoken words and RAP lands safely on top.
import { H_ } from '../reel.js';
import { head, pill } from './_kit.js';
const { E, T, fitPx, drop, cue, seqCues, X0, CW, ACC } = H_;
const { PAL, clamp, seg, eo, eio, rr, rgba } = E;

function block(g, x, y, w, h, text, o = {}) {
  const { accent = false, red = false, rot = 0, alpha = 1 } = o; if (alpha <= 0) return;
  g.save(); g.globalAlpha *= clamp(alpha); g.translate(x + w / 2, y + h / 2); g.rotate(rot);
  const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, 18);
  if (accent) E.litShape(g, p, { accent: true, glowR: 24, bbox: [-w / 2, -h / 2, w, h] });
  else E.panel(g, -w / 2, -h / 2, w, h, { r: 18, fill: PAL.surf3, shadow: 0.8 });
  if (red) { g.strokeStyle = rgba(PAL.red, 0.9); g.lineWidth = 3; g.stroke(p); }
  T(g, text, 0, 1, fitPx(g, text, 38, w - 40, 700, 'ui'), { fam: 'ui', wt: 700, align: 'center', color: accent ? '#0A0B0F' : (red ? '#FFB3B5' : PAL.text) });
  g.restore();
}
const tower = {
  plan(s) {
    const B = s.base || [];
    s._drop = Math.max(s.t0 + 0.3, cue(s, s.say_drop || 'jump', 0.1, s.t0));
    s._fall = Math.max(s._drop + 0.9, cue(s, s.say_fall || 'falls', 0.3, s._drop));
    s._b = seqCues({ ...s, t0: s._fall + 0.4 }, B.map(b => b.say), 0.45, 0.8).map((c, i) => Math.max(c, s._fall + 0.6 + i * 0.4));
    const lb = s._b[s._b.length - 1] || s._fall + 1;
    s._land = Math.min(s.t1 - 0.6, Math.max(lb + 0.6, cue(s, s.say_land || 'stands', 0.9, lb)));
    return [['fly', s._drop], ['land', s._drop + 0.35], ['bump', s._fall], ['error', s._fall + 0.15], ...s._b.map(c => ['land', c + 0.3]), ['fly', s._land - 0.3], ['snap', s._land], ['glint', s._land + 0.3]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t), B = s.base || [], bh = 110, gap = 14, ground = y0 + 130 + (B.length + 1) * (bh + gap);
    const bw = CW - 160, bx = X0 + 80;
    // ground
    g.save(); g.strokeStyle = 'rgba(232,234,240,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(X0, ground + 4); g.lineTo(X0 + CW, ground + 4); g.stroke(); g.restore();
    // failed attempt: RAP on empty ground, wobble then topple
    if (t >= s._drop && t < s._b[0] + 0.2) {
      const fallY = seg(t, s._drop, s._drop + 0.35), y = ground - bh - (1 - eo(fallY)) * 500;
      const tip = seg(t, s._fall, s._fall + 0.6), wob = t < s._fall ? Math.sin((t - s._drop) * 18) * 0.06 * (1 - seg(t, s._drop + 0.35, s._fall)) : 0;
      const fade = 1 - seg(t, s._b[0] - 0.3, s._b[0] + 0.2);
      g.save(); g.translate(0, 0);
      block(g, bx + 200, y, bw - 400, bh, s.top || 'RAP', { red: t >= s._fall, rot: wob + eio(tip) * 1.2, alpha: fade });
      g.restore();
      pill(g, s.fail_note || 'no base: nothing to stand on', ground + 50, drop(t, s._fall + 0.1, 0.3) * fade, { red: true });
    }
    // the base, bottom-up
    B.forEach((b, i) => { const c = s._b[i]; if (t < c) return; const u = seg(t, c, c + 0.35), y = ground - (i + 1) * (bh + gap) + gap;
      block(g, bx, y - (1 - eo(u)) * 400, bw, bh, b.title, { alpha: u * 2 }); });
    if (t >= s._land - 0.3) { const u = seg(t, s._land - 0.3, s._land), y = ground - (B.length + 1) * (bh + gap) + gap;
      block(g, bx + 120, y - (1 - eo(u)) * 400, bw - 240, bh, s.top || 'RAP', { accent: true, alpha: u * 2 });
      pill(g, s.ok_note || 'built on the basics, it stands', ground + 50, drop(t, s._land + 0.2, 0.3), { accent: true }); }
  },
};
export default { tower };
