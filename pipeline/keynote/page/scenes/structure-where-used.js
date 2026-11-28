// Custom scene for "Structures & table types part 2 · Where structures are used" (29 Nov).
// "hub": structure ZS_ADDRESS in the middle; lines draw out to a program, a function module and a table on spoken
// words; then a new field is added once and travels down every line (one change, every user gets it).
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card, line } from './_kit.js';
const { E, T, fitPx, drop, cue, seqCues, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rgba, TAU } = E;

const hub = {
  plan(s) {
    const U = s.users || [];
    s._c = seqCues(s, U.map(u => u.say), 0.15, 0.62);
    const last = s._c[s._c.length - 1] || s.t0;
    s._chg = Math.min(s.t1 - 1.0, Math.max(last + 0.8, cue(s, s.say_chg || 'change', 0.8, last)));
    return [['pop', s.t0 + 0.15], ...s._c.flatMap(c => [['draw', c], ['land', c + 0.35]]), ['snap', s._chg], ['ping', s._chg + 0.5]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, U = s.users || [], nf = s.new_field || 'POSTCODE';
    const hw = 560, hx = X0 + (CW - hw) / 2, hh = 150, chg = t >= s._chg;
    if (card(g, hx, y0, hw, hh, drop(t, s.t0 + 0.05, 0.35), { ring: chg ? rgba(ACC, 0.85) : null })) {
      icon(g, 'table', hx + 50, y0 + 48, 38, chg ? ACC : PAL.dim);
      T(g, s.structure || 'ZS_ADDRESS', hx + 90, y0 + 48, 34, { fam: 'mono', wt: 700 });
      T(g, chg ? 'STREET · CITY · ' + nf : 'STREET · CITY · COUNTRY', hx + hw / 2, y0 + 108, fitPx(g, 'STREET · CITY · POSTCODE', 28, hw - 40, 600, 'mono'), { fam: 'mono', wt: 600, align: 'center', color: chg ? ACC : '#C9CEDA' });
      g.restore();
    }
    const ty = y0 + hh + 230, n = U.length, tw = (CW - (n - 1) * 20) / n, th = 250;
    U.forEach((u, i) => {
      const c = s._c[i], x = X0 + i * (tw + 20), cx = x + tw / 2;
      line(g, X0 + CW / 2, y0 + hh, cx, ty, seg(t, c, c + 0.35), t >= c ? ACC : PAL.mute);
      if (chg) { const p = seg(t, s._chg + 0.1 + i * 0.1, s._chg + 0.6 + i * 0.1); if (p > 0 && p < 1) { const px = lerp(X0 + CW / 2, cx, eo(p)), py = lerp(y0 + hh, ty, eo(p));
        E.glow(g, px, py, 30, ACC, 0.6); g.fillStyle = ACC; g.beginPath(); g.arc(px, py, 10, 0, TAU); g.fill(); } }
      if (!card(g, x, ty, tw, th, drop(t, c + 0.25, 0.3), { fill: PAL.surf3, ring: chg && t >= s._chg + 0.6 + i * 0.1 ? rgba(ACC, 0.7) : null })) return;
      icon(g, u.icon || 'code', cx, ty + 56, 44, t >= c ? ACC : PAL.dim);
      T(g, u.title, cx, ty + 120, fitPx(g, u.title, 34, tw - 30, 700, 'ui'), { fam: 'ui', wt: 700, align: 'center' });
      T(g, u.sub || '', cx, ty + 180, fitPx(g, u.sub || '', 26, tw - 30, 500, 'mono'), { fam: 'mono', wt: 500, align: 'center', color: '#C9CEDA' });
      g.restore();
    });
    pill(g, 'change it once → every user gets it', ty + th + 60, drop(t, s._chg + 0.8, 0.3), { accent: true });
  },
};
export default { hub };
