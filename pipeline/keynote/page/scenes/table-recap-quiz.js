// Custom scene for "Tables part 18 · Recap quiz" (29 Nov).
// "assemble": everything the Tables topic taught snaps onto one table ZTAIRLINE, layer by layer, on spoken words;
// then the Activate button is pressed and the table turns ACTIVE (a real database table).
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card } from './_kit.js';
const { E, T, drop, seqCues, cue, X0, CW, ACC } = H_;
const { PAL, clamp, seg, eo, rgba } = E;

const assemble = {
  plan(s) {
    const L = s.layers || [];
    s._c = seqCues(s, L.map(l => l.say), 0.1, 0.72);
    s._act = Math.max((s._c[s._c.length - 1] || s.t0) + 0.6, cue(s, s.say_act || 'activate', 0.86, s._c[s._c.length - 1] || s.t0));
    s._act = Math.min(s._act, s.t1 - 0.6);
    return [['pop', s.t0 + 0.15], ...s._c.flatMap(c => [['fly', c], ['snap', c + 0.35]]), ['press', s._act], ['glint', s._act + 0.35]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, L = s.layers || [], rh = 112, H = 100 + L.length * rh + 20, on = t >= s._act;
    if (card(g, X0, y0, CW, H, drop(t, s.t0 + 0.05, 0.35), { ring: on ? rgba(ACC, 0.85) : null })) {
      icon(g, 'table', X0 + 56, y0 + 50, 40, on ? ACC : PAL.dim);
      T(g, (s.table || 'ZTAIRLINE') + ' · SE11', X0 + 100, y0 + 50, 34, { fam: 'mono', wt: 700 });
      T(g, on ? 'ACTIVE' : 'NEW', X0 + CW - 40, y0 + 50, 30, { fam: 'mono', wt: 700, align: 'right', color: on ? ACC : PAL.mute });
      L.forEach((l, i) => {
        const c = s._c[i], u = seg(t, c, c + 0.4), y = y0 + 100 + i * rh;
        if (u <= 0) { cell(g, X0 + 30, y, CW - 60, rh - 18, '', { fill: 'rgba(255,255,255,.025)' }); return; }
        g.save(); g.globalAlpha *= clamp(u * 2); g.translate((1 - eo(u)) * 600, 0);
        const cur = t >= c && (i === L.length - 1 ? t < s._act : t < s._c[i + 1]);
        cell(g, X0 + 30, y, CW - 60, rh - 18, '', { ring: cur ? ACC : null });
        T(g, l.title, X0 + 60, y + 34, 34, { fam: 'ui', wt: 700, color: cur ? ACC : PAL.text });
        T(g, l.sub || '', X0 + 60, y + 72, 28, { fam: 'mono', wt: 500, color: '#C9CEDA' });
        g.restore();
      });
      g.restore();
    }
    pill(g, 'Activate → the real database table', y0 + H + 40, drop(t, s._act, 0.3), { accent: true });
  },
};
export default { assemble };
