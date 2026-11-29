// Custom scene for "Structures & table types part 3 · Create a structure in SE11" (30 Nov).
// "createtype": the SE11 first screen has no "Structure" option (red pill); "Data type" lights up, ZS_CUSTOMER is typed,
// Create is pressed, the "Create Type" popup grows in and the cursor picks "Structure".
import { H_ } from '../reel.js';
import { icon, button } from '../moments.js';
import { head, pill, card } from './_kit.js';
const { E, T, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, seg, eo, rgba, TAU } = E;

function radio(g, x, y, on, ring) {
  g.save(); g.strokeStyle = on ? ACC : 'rgba(255,255,255,.45)'; g.lineWidth = 3;
  g.beginPath(); g.arc(x, y, 15, 0, TAU); g.stroke();
  if (on) { g.fillStyle = ACC; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }
  if (ring) { g.strokeStyle = rgba(PAL.red, 0.8); g.beginPath(); g.arc(x, y, 24, 0, TAU); g.stroke(); }
  g.restore();
}
const createtype = {
  plan(s) {
    s._miss = Math.max(s.t0 + 0.7, cue(s, s.say_miss || 'no', 0.12, s.t0));
    s._pick = Math.max(s._miss + 0.8, cue(s, s.say_pick || 'pick', 0.35, s._miss));
    s._create = Math.max(s._pick + 0.9, cue(s, s.say_create || 'Create', 0.55, s._pick));
    s._popup = Math.max(s._create + 0.5, cue(s, s.say_popup || 'popup', 0.65, s._create));
    s._choose = Math.min(s.t1 - 0.7, Math.max(s._popup + 0.7, cue(s, s.say_choose || 'Choose', 0.82, s._popup)));
    return [['pop', s.t0 + 0.15], ['error', s._miss], ['click', s._pick], ['key', s._pick + 0.3], ['press', s._create], ['pop', s._popup], ['click', s._choose], ['glint', s._choose + 0.3]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, R = s.options || ['Database table', 'View', 'Data type', 'Type Group', 'Domain', 'Search help', 'Lock object'];
    const rh = 62, H = 90 + R.length * rh, dt = R.indexOf('Data type');
    if (card(g, X0, y0, CW, H, drop(t, s.t0 + 0.05, 0.35))) {
      icon(g, 'search', X0 + 50, y0 + 46, 36, PAL.dim);
      T(g, 'SE11 · ABAP Dictionary: Initial Screen', X0 + 90, y0 + 46, 30, { fam: 'ui', wt: 700 });
      R.forEach((r, i) => {
        const y = y0 + 110 + i * rh, on = i === dt && t >= s._pick, a = drop(t, s.t0 + 0.15 + i * 0.06, 0.25);
        if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2);
        radio(g, X0 + 60, y, on, false);
        T(g, r, X0 + 100, y + 1, 34, { fam: 'ui', wt: on ? 700 : 500, color: on ? ACC : '#D5D9E3' });
        if (on) T(g, s.name || 'ZS_CUSTOMER', X0 + CW - 40, y + 1, 32, { fam: 'mono', wt: 700, align: 'right', color: ACC, reveal: 1 });
        g.restore();
      });
      g.restore();
    }
    const by = y0 + H + 24;
    if (t >= s._miss && t < s._pick + 0.2) pill(g, 'no "Structure" on this screen?', by, drop(t, s._miss, 0.3), { red: true });
    if (t >= s._pick) {
      const n = s.name || 'ZS_CUSTOMER', k = Math.floor(clamp(seg(t, s._pick + 0.2, s._pick + 0.9)) * n.length);
      g.save(); g.globalAlpha *= clamp(drop(t, s._pick, 0.3) * 2);
      E.panel(g, X0, by, CW - 260, 90, { r: 16, fill: PAL.surf3, shadow: 0.6 });
      T(g, 'Data type: ' + n.slice(0, k), X0 + 30, by + 46, 34, { fam: 'mono', wt: 600 });
      button(g, X0 + CW - 230, by, 230, 90, 'Create', t >= s._create && t < s._create + 0.25 ? 1 : 0);
      g.restore();
    }
    const pa = drop(t, s._popup, 0.35);
    if (pa > 0) {
      const O = s.types || ['Data element', 'Structure', 'Table type'], px = X0 + 50, pw = CW - 100, py = y0 + 150, ph = 120 + O.length * 80;
      g.save(); g.globalAlpha *= clamp(pa * 2) * 0.75; g.fillStyle = '#0A0B0F'; E.rr(g, X0 - 4, y0 - 4, CW + 8, H + 8, 26); g.fill(); g.restore();
      g.save(); g.globalAlpha *= clamp(pa * 2); const sc = 0.9 + 0.1 * eo(clamp(pa));
      g.translate(px + pw / 2, py + ph / 2); g.scale(sc, sc); g.translate(-(px + pw / 2), -(py + ph / 2));
      E.panel(g, px, py, pw, ph, { r: 24, fill: PAL.surf3, shadow: 1 });
      g.strokeStyle = rgba(ACC, 0.6); g.lineWidth = 2; g.strokeRect(px + 1, py + 1, pw - 2, ph - 2);
      T(g, 'Create Type ' + (s.name || 'ZS_CUSTOMER'), px + 40, py + 56, 34, { fam: 'ui', wt: 700 });
      O.forEach((o, i) => {
        const y = py + 130 + i * 80, on = o === 'Structure' && t >= s._choose;
        radio(g, px + 60, y, on, false);
        T(g, o, px + 100, y + 1, 38, { fam: 'ui', wt: on ? 700 : 500, color: on ? ACC : '#D5D9E3' });
      });
      g.restore();
      if (t >= s._choose) pill(g, 'Structure → Enter', py + ph + 30, drop(t, s._choose + 0.1, 0.3), { accent: true });
    }
  },
};
export default { createtype };
