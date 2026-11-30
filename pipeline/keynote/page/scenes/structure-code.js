// Custom scenes for "Structures & table types part 6 · Structures in code" (1 Dec, backup run).
// "hyphen": four loose lv_ variables fly into ONE ls_customer card (its four slots fill with values); the selector
// ls_customer-name types in, the hyphen glows and the NAME slot lights up; CLEAR empties every slot at once.
// "corr": MOVE-CORRESPONDING. ls_order -> ls_customer: same-name fields travel across, AMOUNT is skipped (red),
// CITY and COUNTRY keep their old values (pulse).
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, cell, card, line } from './_kit.js';
const { E, T, fitPx, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rgba } = E;

const hyphen = {
  plan(s) {
    s._dec = Math.max(s.t0 + 0.6, cue(s, s.say_decl || 'declare', 0.12, s.t0));
    s._hold = Math.max(s._dec + 0.8, cue(s, s.say_hold || 'holds', 0.3, s._dec));
    s._hy = Math.max(s._hold + 0.8, cue(s, s.say_hy || 'hyphen', 0.5, s._hold));
    s._clr = Math.min(s.t1 - 0.9, Math.max(s._hy + 1.4, cue(s, s.say_clear || 'clear', 0.85, s._hy)));
    return [['pop', s.t0 + 0.15], ['fly', s._dec], ['snap', s._dec + 0.6], ['row', s._hold], ['key', s._hy], ['ping', s._hy + 0.6], ['zero', s._clr], ['tick', s._clr + 0.3]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, F = s.fields || [['CUSTOMER_ID', "'0000001000'"], ['NAME', "'Asha Rao'"], ['CITY', "'Pune'"], ['COUNTRY', "'IN'"]];
    const rh = 78, H = 110 + F.length * rh + 20, k = eo(clamp(seg(t, s._dec, s._dec + 0.6)));
    // the structure card
    if (t >= s._dec && card(g, X0, y0, CW, H, drop(t, s._dec, 0.35), { ring: t >= s._hy && t < s._clr ? rgba(ACC, 0.6) : null })) {
      icon(g, 'table', X0 + 50, y0 + 50, 36, ACC);
      T(g, 'ls_customer', X0 + 90, y0 + 50, 34, { fam: 'mono', wt: 700 });
      T(g, 'TYPE ' + (s.structure || 'zs_customer'), X0 + CW - 30, y0 + 50, 28, { fam: 'mono', wt: 600, align: 'right', color: '#9AA1B2' });
      g.restore();
    }
    F.forEach(([c, v], i) => {
      const lx = X0 + (i % 2) * (CW / 2 + 10), ly = y0 + 30 + Math.floor(i / 2) * 120, lw = CW / 2 - 10;
      const tx = X0 + 30, ty = y0 + 100 + i * rh, tw = CW - 60;
      const x = lerp(lx, tx, k), y = lerp(ly, ty, k), w = lerp(lw, tw, k), h = lerp(90, 62, k);
      const filled = t >= s._hold + i * 0.12 && t < s._clr + i * 0.06;
      const hot = i === 1 && t >= s._hy + 0.5 && t < s._clr;
      const txt = k < 0.5 ? 'DATA lv_' + c.toLowerCase().replace('customer_', '') : (c + (filled ? '   ' + v : ''));
      cell(g, x, y, w, h, txt, { px: 28, align: 'left', alpha: clamp(drop(t, s.t0 + 0.1 + i * 0.08, 0.25) * 2), accent: hot,
        ring: k < 0.5 ? rgba(PAL.red, 0.55) : null, color: k < 0.5 ? '#FFB3B5' : '#D5D9E3' });
    });
    if (t < s._dec) T(g, '4 loose variables for 1 customer', X0 + CW / 2, y0 + 300, 30, { fam: 'ui', wt: 600, align: 'center', color: '#9AA1B2' });
    // the component selector, typed
    const sel = 'ls_customer-name', n = Math.floor(clamp(seg(t, s._hy, s._hy + 0.55)) * sel.length);
    if (t >= s._hy) {
      const ly = y0 + H + 80, full = 60, txt = sel.slice(0, n);
      const left = X0 + 150;
      const pre = txt.slice(0, 11), dash = txt.slice(11, 12), post = txt.slice(12);
      let x = left; x += T(g, pre, x, ly, full, { fam: 'mono', wt: 700 }) || 0; const dx = x;
      if (dash) { E.glow(g, x + full * 0.3, ly, 40, ACC, 0.7 * (t < s._clr ? 1 : 0.3)); x += T(g, dash, x, ly, full, { fam: 'mono', wt: 700, color: ACC }) || 0; }
      if (post) T(g, post, x, ly, full, { fam: 'mono', wt: 700 });
      if (n >= 12) { g.save(); g.globalAlpha *= clamp(seg(t, s._hy + 0.4, s._hy + 0.7)); T(g, '↑ component selector', dx + full * 0.3, ly + 75, 30, { fam: 'ui', wt: 600, align: 'center', color: ACC }); g.restore(); }
    }
    if (t >= s._clr) pill(g, 'CLEAR ls_customer → every field empty', y0 + H + 230, drop(t, s._clr + 0.2, 0.3), { mono: true });
  },
};

const corr = {
  plan(s) {
    s._copy = Math.max(s.t0 + 0.6, cue(s, s.say_copy || 'copies', 0.2, s.t0));
    s._match = Math.max(s._copy + 0.8, cue(s, s.say_match || 'match', 0.45, s._copy));
    s._skip = Math.max(s._match + 1.0, cue(s, s.say_skip || 'amount', 0.65, s._match));
    s._stay = Math.min(s.t1 - 0.8, Math.max(s._skip + 0.9, cue(s, s.say_stay || 'city', 0.85, s._skip)));
    return [['pop', s.t0 + 0.15], ['draw', s._copy], ['fly', s._match], ['land', s._match + 0.5], ['bump', s._skip], ['error', s._skip + 0.05], ['ping', s._stay]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, cw = (CW - 40) / 2, rh = 80, xl = X0, xr = X0 + cw + 40;
    const L = [['CUSTOMER_ID', '1000'], ['NAME', 'Asha Rao'], ['AMOUNT', '250.00']];
    const R = [['CUSTOMER_ID', ''], ['NAME', ''], ['CITY', 'Pune'], ['COUNTRY', 'IN']];
    const H = 100 + R.length * rh + 10;
    if (card(g, xl, y0, cw, H, drop(t, s.t0 + 0.05, 0.35))) { T(g, 'ls_order', xl + 24, y0 + 50, 32, { fam: 'mono', wt: 700 }); g.restore(); }
    if (card(g, xr, y0, cw, H, drop(t, s.t0 + 0.15, 0.35))) { T(g, 'ls_customer', xr + 24, y0 + 50, 32, { fam: 'mono', wt: 700 }); g.restore(); }
    L.forEach(([c, v], i) => {
      const skip = i === 2 && t >= s._skip;
      cell(g, xl + 20, y0 + 96 + i * rh, cw - 40, 62, c + ' ' + v, { px: 26, align: 'left', alpha: clamp(drop(t, s.t0 + 0.2 + i * 0.07, 0.25) * 2),
        ring: skip ? rgba(PAL.red, 0.9) : null, color: skip ? '#FFB3B5' : '#D5D9E3' });
    });
    R.forEach(([c, v], i) => {
      const got = i < 2 && t >= s._match + 0.5 + i * 0.15, keep = i >= 2 && t >= s._stay;
      const val = i < 2 ? (got ? L[i][1] : '') : v;
      const pulse = keep ? 0.5 + 0.5 * Math.sin((t - s._stay) * 8) : 0;
      cell(g, xr + 20, y0 + 96 + i * rh, cw - 40, 62, c + (val ? ' ' + val : ''), { px: 26, align: 'left', alpha: clamp(drop(t, s.t0 + 0.3 + i * 0.07, 0.25) * 2),
        accent: got, ring: keep ? rgba('#9AA1B2', 0.5 + 0.4 * pulse) : null });
    });
    // same-name rows travel across
    [0, 1].forEach(i => {
      const a = s._match + i * 0.15, yy = y0 + 96 + i * rh + 31;
      line(g, xl + cw - 20, yy, xr + 20, yy, seg(t, a, a + 0.35), ACC, 4);
    });
    if (t >= s._skip) T(g, 'no partner → skipped', xl + cw / 2, y0 + 96 + 3 * rh + 32, 26, { fam: 'ui', wt: 600, align: 'center', color: '#FFB3B5', alpha: clamp(seg(t, s._skip, s._skip + 0.3)) });
    pill(g, 'MOVE-CORRESPONDING ls_order TO ls_customer', y0 + H + 40, drop(t, s._copy, 0.3), { mono: true, accent: t >= s._match });
    if (t >= s._stay) pill(g, 'same name → copied · others → unchanged', y0 + H + 170, drop(t, s._stay + 0.2, 0.3));
  },
};
export default { hyphen, corr };
