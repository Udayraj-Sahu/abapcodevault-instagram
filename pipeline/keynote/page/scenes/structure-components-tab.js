// Custom scene for "Structures & table types part 4 · The Components tab" (30 Nov).
// "autofill": a component row is typed (CUSTOMER_ID + KUNNR), Enter is pressed and Data Type, Length and Short Description
// flow in from the data element on their own; then three more rows fill the same way.
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card } from './_kit.js';
const { E, T, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, seg, eo, rgba } = E;

const ROWS = [['CUSTOMER_ID', 'KUNNR', 'CHAR', '10', 'Customer Number'], ['NAME', 'NAME1_GP', 'CHAR', '35', 'Name 1'], ['CITY', 'ORT01_GP', 'CHAR', '35', 'City'], ['COUNTRY', 'LAND1', 'CHAR', '3', 'Country Key']];
const autofill = {
  plan(s) {
    s._type = Math.max(s.t0 + 0.6, cue(s, s.say_type || 'Type', 0.18, s.t0));
    s._enter = Math.max(s._type + 1.0, cue(s, s.say_enter || 'Enter', 0.38, s._type));
    s._more = Math.min(s.t1 - 1.6, Math.max(s._enter + 1.2, cue(s, s.say_more || 'Same', 0.68, s._enter)));
    return [['pop', s.t0 + 0.15], ['key', s._type], ['key', s._type + 0.3], ['key', s._type + 0.6], ['press', s._enter], ['row', s._enter + 0.25], ['row', s._enter + 0.45], ['row', s._enter + 0.65],
      ['row', s._more], ['row', s._more + 0.35], ['row', s._more + 0.7], ['glint', s._more + 1.1]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, R = s.rows || ROWS, rh = 128, H = 110 + R.length * rh;
    const cols = [[0, 300], [310, 250], [570, 140], [720, 180]];   // component, component type, data type, length
    if (!card(g, X0, y0, CW, H, drop(t, s.t0 + 0.05, 0.35))) return;
    icon(g, 'table', X0 + 46, y0 + 44, 34, PAL.dim);
    T(g, 'ZS_CUSTOMER · Components', X0 + 84, y0 + 44, 30, { fam: 'mono', wt: 700 });
    ['Component', 'Comp. Type', 'Type', 'Length'].forEach((h, i) => T(g, h, X0 + 30 + cols[i][0], y0 + 92, 24, { fam: 'ui', wt: 600, color: PAL.mute }));
    R.forEach((r, i) => {
      const y = y0 + 120 + i * rh, typed = i === 0 ? clamp(seg(t, s._type, s._type + 0.8)) : clamp(seg(t, s._more + (i - 1) * 0.35, s._more + (i - 1) * 0.35 + 0.3));
      const fill = i === 0 ? seg(t, s._enter + 0.15, s._enter + 0.7) : typed;
      const live = i === 0 && t >= s._enter && t < s._more;
      cell(g, X0 + 30 + cols[0][0], y, cols[0][1], 64, typed > 0 ? r[0].slice(0, Math.ceil(typed * r[0].length)) : '', { px: 26, align: 'left', ring: live ? ACC : null });
      cell(g, X0 + 30 + cols[1][0], y, cols[1][1], 64, typed > 0 ? r[1].slice(0, Math.ceil(typed * r[1].length)) : '', { px: 26, align: 'left', accent: live });
      [2, 3].forEach((c, j) => {
        const a = clamp(seg(fill, j * 0.25, j * 0.25 + 0.5));
        cell(g, X0 + 30 + cols[c][0], y, cols[c][1], 64, a > 0 ? r[c] : '', { px: 26, alpha: 0.35 + 0.65 * a, ring: live && a > 0 ? rgba(ACC, 0.6) : null, color: a > 0 && live ? ACC : '#D5D9E3' });
      });
      const da = clamp(seg(fill, 0.6, 1));
      if (da > 0) T(g, '“' + r[4] + '”  · from the data element', X0 + 40, y + 98, 24, { fam: 'ui', wt: 500, color: live ? ACC : '#9AA1B2', alpha: da });
    });
    g.restore();
    if (t >= s._enter + 0.6) pill(g, t >= s._more + 1.1 ? '4 rows · no length typed by hand' : 'Enter → type, length, text filled', y0 + H + 34, drop(t, s._enter + 0.6, 0.3), { accent: true });
  },
};
export default { autofill };
