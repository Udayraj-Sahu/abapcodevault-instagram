// Custom scene for "Structures & table types part 8 · Nested structures" (1 Dec, backup run).
// "nest": three owners (customer, vendor, plant) each carry their own copy of STREET/CITY/COUNTRY (red duplicates);
// on "Build" one ZS_ADDRESS card forms; on "component" it shrinks and drops into ZS_VENDOR as the ADDRESS row, which
// then unfolds its sub-fields one level in; "nested" lights the path ls_vendor-address-city.
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card } from './_kit.js';
const { E, T, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rgba } = E;

const nest = {
  plan(s) {
    s._dup = Math.max(s.t0 + 0.4, cue(s, s.say_dup || 'copy', 0.2, s.t0));
    s._build = Math.max(s._dup + 0.8, cue(s, s.say_build || 'build', 0.4, s._dup));
    s._drop = Math.max(s._build + 0.9, cue(s, s.say_drop || 'component', 0.65, s._build));
    s._nest = Math.min(s.t1 - 0.8, Math.max(s._drop + 1.0, cue(s, s.say_nest || 'nested', 0.9, s._drop)));
    return [['pop', s.t0 + 0.15], ['error', s._dup + 0.2], ['snap', s._build + 0.3], ['fly', s._drop], ['land', s._drop + 0.55], ['row', s._drop + 0.8], ['ping', s._nest]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, sub = ['STREET', 'CITY', 'COUNTRY'];
    // phase 1: three owners, each with a duplicated address (fades when the ZS_ADDRESS card is built)
    const fade = 1 - clamp(seg(t, s._build, s._build + 0.4));
    if (fade > 0) {
      const own = s.owners || ['ZS_CUSTOMER', 'ZS_VENDOR', 'ZS_PLANT'], w = (CW - 40) / 3;
      own.forEach((o, i) => {
        const x = X0 + i * (w + 20);
        g.save(); g.globalAlpha *= fade;
        if (card(g, x, y0, w, 330, drop(t, s.t0 + 0.05 + i * 0.08, 0.3))) {
          T(g, o, x + w / 2, y0 + 44, 26, { fam: 'mono', wt: 700, align: 'center' });
          sub.forEach((f, j) => cell(g, x + 16, y0 + 90 + j * 76, w - 32, 60, f, { px: 24, ring: t >= s._dup ? rgba(PAL.red, 0.8) : null, color: t >= s._dup ? '#FFB3B5' : '#D5D9E3' }));
          g.restore();
        }
        g.restore();
      });
      if (t >= s._dup) { g.save(); g.globalAlpha *= fade; pill(g, 'same 3 fields, copied 3 times', y0 + 380, drop(t, s._dup + 0.2, 0.3), { red: true }); g.restore(); }
    }
    if (t < s._build) return;
    // phase 2: the target structure ZS_VENDOR
    const k = eo(clamp(seg(t, s._drop, s._drop + 0.55))), lift = eo(clamp(seg(t, s._drop + 0.55, s._drop + 0.95)));
    const tw = CW, th = 100 + 3 * 78 + (t >= s._drop + 0.6 ? 3 * 64 : 0) + 20, tx = X0, ty = y0 + 300 - lift * 280;
    if (t >= s._drop - 0.3 && card(g, tx, ty, tw, th, drop(t, s._drop - 0.3, 0.3), { ring: t >= s._nest ? rgba(ACC, 0.7) : null })) {
      icon(g, 'table', tx + 50, ty + 48, 36, PAL.dim); T(g, s.structure || 'ZS_VENDOR', tx + 90, ty + 48, 32, { fam: 'mono', wt: 700 });
      cell(g, tx + 30, ty + 96, tw - 60, 62, 'VENDOR_ID   LIFNR', { px: 26, align: 'left' });
      cell(g, tx + 30, ty + 174, tw - 60, 62, 'NAME        NAME1_GP', { px: 26, align: 'left' });
      if (k >= 1) {
        cell(g, tx + 30, ty + 252, tw - 60, 62, 'ADDRESS     ZS_ADDRESS', { px: 26, align: 'left', accent: true });
        sub.forEach((f, j) => {
          const a = clamp(seg(t, s._drop + 0.6 + j * 0.15, s._drop + 0.9 + j * 0.15)), hot = t >= s._nest && f === 'CITY';
          cell(g, tx + 110, ty + 330 + j * 64, tw - 140, 52, '-' + f, { px: 24, align: 'left', alpha: a, accent: hot });
        });
      }
      g.restore();
    }
    // the ZS_ADDRESS card: built at the top, then shrinks into the ADDRESS row
    if (k < 1) {
      const bx = lerp(X0 + 140, tx + 30, k), by = lerp(y0 + 20, ty + 252, k), bw = lerp(CW - 280, tw - 60, k), bh = lerp(250, 62, k);
      g.save(); g.globalAlpha *= clamp(drop(t, s._build, 0.35) * 2);
      const p = new Path2D(); p.roundRect(bx, by, bw, bh, 16); E.litShape(g, p, { accent: true, glowR: 24, bbox: [bx, by, bw, bh] });
      T(g, 'ZS_ADDRESS', bx + bw / 2, by + Math.min(44, bh / 2), 30, { fam: 'mono', wt: 700, align: 'center', color: '#0A0B0F' });
      if (bh > 160) T(g, sub.join(' · '), bx + bw / 2, by + 150, 28, { fam: 'mono', wt: 600, align: 'center', color: '#0A0B0F', alpha: clamp(1 - k * 3) });
      g.restore();
      if (t < s._drop) T(g, 'built once', X0 + CW / 2, y0 + 310, 28, { fam: 'ui', wt: 600, align: 'center', color: ACC });
    }
    if (t >= s._nest) pill(g, 'ls_vendor-address-city', ty + th + 40, drop(t, s._nest, 0.3), { mono: true, accent: true });
  },
};
export default { nest };
