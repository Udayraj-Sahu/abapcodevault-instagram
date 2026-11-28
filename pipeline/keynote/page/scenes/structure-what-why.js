// Custom scene for "Structures & table types part 1 · What a structure is and why" (29 Nov).
// "bundle": six loose variables, a seventh arrives and every call has to change (red);
// then they all fly into one structure ZS_CUSTOMER and a single variable ls_customer carries them.
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card } from './_kit.js';
const { E, T, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, eio, rgba } = E;

const bundle = {
  plan(s) {
    s._loose = s.t0 + 0.2;
    s._add = Math.max(s.t0 + 0.8, cue(s, s.say_add || 'add', 0.3, s.t0));
    s._bun = Math.max(s._add + 1.0, cue(s, s.say_bundle || 'structure', 0.55, s._add));
    s._one = Math.min(s.t1 - 0.6, Math.max(s._bun + 0.9, cue(s, s.say_one || 'one', 0.8, s._bun)));
    return [['pop', s._loose], ['pop', s._loose + 0.2], ['pop', s._loose + 0.4], ['error', s._add + 0.1], ['fly', s._bun], ['snap', s._bun + 0.55], ['glint', s._one]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, V = s.vars || ['NAME', 'STREET', 'CITY', 'COUNTRY', 'PHONE', 'EMAIL'], nv = s.new_var || 'POSTCODE';
    const all = t >= s._add ? [...V, nv] : V, rh = 66;
    // loose positions: 2 columns, slightly scattered
    const loose = i => [X0 + (i % 2) * (CW / 2 + 10) + ((i * 37) % 40), y0 + Math.floor(i / 2) * 92 + ((i * 53) % 24)];
    // packed positions inside the structure card
    const cy = y0 + 40, packed = i => [X0 + 40, cy + 100 + i * rh];
    const k = eio(seg(t, s._bun, s._bun + 0.55));
    if (k > 0 && card(g, X0, cy, CW, 120 + all.length * rh, drop(t, s._bun, 0.3), { ring: t >= s._one ? rgba(ACC, 0.85) : null })) {
      icon(g, 'table', X0 + 56, cy + 50, 40, t >= s._one ? ACC : PAL.dim);
      T(g, (s.structure || 'ZS_CUSTOMER') + ' · structure', X0 + 100, cy + 50, 34, { fam: 'mono', wt: 700 });
      g.restore();
    }
    all.forEach((v, i) => {
      const isNew = v === nv, a = isNew ? drop(t, s._add, 0.3) : drop(t, s._loose + i * 0.08, 0.3); if (a <= 0) return;
      const [lx, ly] = loose(i), [px, py] = packed(i), x = lerp(lx, px, k), y = lerp(ly, py, k), w = lerp(CW / 2 - 50, CW - 80, k);
      g.save(); g.globalAlpha *= clamp(a * 2);
      cell(g, x, y, w, 56, (k < 0.5 ? 'lv_' + v.toLowerCase() : v), { px: 30, align: 'left', accent: isNew && t < s._bun, ring: !isNew && t >= s._add && t < s._bun ? rgba(PAL.red, 0.55) : null });
      g.restore();
    });
    const by = y0 + (k > 0 ? 40 + 120 + all.length * rh + 40 : 4 * 92 + 40);
    if (t >= s._add && t < s._bun) pill(g, 'one more field → change every call', by, drop(t, s._add + 0.15, 0.3), { red: true });
    if (t >= s._one) pill(g, (s.var_name || 'ls_customer') + ' · one variable, all fields', by, drop(t, s._one, 0.3), { accent: true, mono: true });
  },
};
export default { bundle };
