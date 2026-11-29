// Custom scene for "Structures & table types part 5 · Enhancement category" (30 Nov).
// "slot": ZS_CUSTOMER with an empty dashed slot at its end ("added later"); the category tag drops on;
// a CHAR field slides into the slot (fits, green), then a number field tries and bounces off (red warning).
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card } from './_kit.js';
const { E, T, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rr, rgba } = E;

const slot = {
  plan(s) {
    s._add = Math.max(s.t0 + 0.7, cue(s, s.say_add || 'adds', 0.15, s.t0));
    s._cat = Math.max(s._add + 0.8, cue(s, s.say_cat || 'category', 0.45, s._add));
    s._char = Math.max(s._cat + 0.8, cue(s, s.say_char || 'Character', 0.65, s._cat));
    s._num = Math.min(s.t1 - 0.8, Math.max(s._char + 1.0, cue(s, s.say_num || 'number', 0.85, s._char)));
    return [['pop', s.t0 + 0.15], ['draw', s._add], ['land', s._cat], ['fly', s._char], ['snap', s._char + 0.45], ['fly', s._num], ['bump', s._num + 0.45], ['error', s._num + 0.5]];
  },
  cam(s, t) { const u = seg(t, s._num + 0.45, s._num + 0.75); return { sx: u > 0 && u < 1 ? Math.sin(t * 90) * 6 * (1 - u) : 0 }; },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, F = s.fields || ['CUSTOMER_ID · CHAR 10', 'NAME · CHAR 35', 'CITY · CHAR 35', 'COUNTRY · CHAR 3'];
    const rh = 78, H = 110 + (F.length + 2) * rh + 10;
    if (!card(g, X0, y0, CW, H, drop(t, s.t0 + 0.05, 0.35))) return;
    icon(g, 'table', X0 + 50, y0 + 48, 36, PAL.dim);
    T(g, (s.structure || 'ZS_CUSTOMER'), X0 + 90, y0 + 48, 32, { fam: 'mono', wt: 700 });
    F.forEach((f, i) => cell(g, X0 + 30, y0 + 100 + i * rh, CW - 60, 62, f, { px: 28, align: 'left', alpha: clamp(drop(t, s.t0 + 0.15 + i * 0.07, 0.25) * 2) }));
    const sy0 = y0 + 100 + F.length * rh, ok = t >= s._char + 0.45;
    if (t >= s._add) {
      g.save(); g.globalAlpha *= clamp(drop(t, s._add, 0.3) * 2);
      g.setLineDash([12, 10]); g.strokeStyle = ok ? ACC : 'rgba(255,255,255,.5)'; g.lineWidth = 3; rr(g, X0 + 30, sy0, CW - 60, 62, 12); g.stroke(); g.setLineDash([]);
      if (!ok) T(g, '+ added later, at the end', X0 + CW / 2, sy0 + 32, 28, { fam: 'ui', wt: 600, align: 'center', color: '#9AA1B2' });
      g.restore();
    }
    // category tag on the card's top-right
    const ca = drop(t, s._cat, 0.35);
    if (ca > 0) { g.save(); g.globalAlpha *= clamp(ca * 2); g.translate(0, (1 - eo(clamp(ca))) * -60);
      const tw = 380, tx = X0 + CW - tw - 24, ty = y0 + 18, p = new Path2D(); p.roundRect(tx, ty, tw, 60, 30);
      E.litShape(g, p, { accent: true, glowR: 20, bbox: [tx, ty, tw, 60] });
      T(g, 'Can Be Enh. (Character-Type)', tx + tw / 2, ty + 31, 24, { fam: 'ui', wt: 700, align: 'center', color: '#0A0B0F' }); g.restore(); }
    // a text field slides into the slot
    const k1 = eo(clamp(seg(t, s._char, s._char + 0.45)));
    if (t >= s._char) cell(g, lerp(X0 + CW + 40, X0 + 30, k1), sy0, CW - 60, 62, 'POSTCODE · CHAR 10   ✓', { px: 28, align: 'left', accent: ok });
    // a number field tries and bounces back
    if (t >= s._num) {
      const u = seg(t, s._num, s._num + 0.45), b = seg(t, s._num + 0.45, s._num + 0.9);
      const x = u < 1 ? lerp(X0 + CW + 40, X0 + 120, eo(u)) : lerp(X0 + 120, X0 + 300, eo(b));
      cell(g, x, sy0 + rh + 10, CW - 260, 62, 'AMOUNT · INT4', { px: 28, align: 'left', ring: rgba(PAL.red, 0.9), color: '#FFB3B5' });
    }
    g.restore();
    if (t >= s._num + 0.5) pill(g, 'number field → warning for this category', y0 + H + 30, drop(t, s._num + 0.5, 0.3), { red: true });
    else if (ok) pill(g, 'text field → fits the category', y0 + H + 30, drop(t, s._char + 0.5, 0.3), { accent: true });
  },
};
export default { slot };
