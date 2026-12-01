// Custom scenes for the 2 Dec 1 PM cheat_sheet reel "5 T-codes seniors use, juniors never open".
// tc_hook: hook text + a SAP command field typing the five T-codes over a list marked "never opened" (frame 1 = the count + list).
// tc_item: one T-code per slide: big code, its real screen (a small result table), the row that matters lights up on the cue word.
// tc_all:  all five on one screen (the screenshot) + the save line.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { pill, cell } from './_kit.js';
const { E, T, fitPx, rich, drop, plain, cue, win, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, rr, rgba } = E;

const CODES = [['SAT', 'find the slow statement'], ['SE16H', 'count + sum any table'], ['SM50', 'find a stuck job'], ['SCI', 'catch SELECT in LOOP'], ['SE39', 'compare two programs']];

const tc_hook = {
  plan(s) { s._ty = s.t0 + 0.25; return [['pop', s.t0], ...CODES.map((_, i) => ['key', s._ty + i * 0.62])]; },
  cam(s, t) { return { zoom: lerp(1.03, 1.0, eo(seg(t, s.t0, s.t0 + 1.0))) }; },
  draw(g, s, t) {
    rich(g, s.hook || '*5 T-codes* seniors use, juniors never open', 540, sy(s, 360), 76, { wt: 700, align: 'center', maxw: CW, lh: 86, maxLines: 2 });
    const y0 = sy(s, 560), H = 820; const c = win(g, X0, y0, CW, H, 'SAP Easy Access');
    // command field cycling through the five codes
    const k = Math.min(CODES.length - 1, Math.max(0, Math.floor((t - s._ty) / 0.62))), u = clamp(((t - s._ty) - k * 0.62) / 0.35);
    const cd = CODES[k][0], typed = t < s._ty ? '' : cd.slice(0, Math.ceil(u * cd.length));
    g.fillStyle = 'rgba(255,255,255,.06)'; rr(g, c[0] + 30, c[1] + 24, c[2] - 60, 96, 14); g.fill();
    g.strokeStyle = ACC; g.lineWidth = 3; rr(g, c[0] + 31, c[1] + 25, c[2] - 62, 94, 14); g.stroke();
    const tw = T(g, '/n' + typed, c[0] + 60, c[1] + 73, 52, { fam: 'mono', wt: 700, color: '#F4F6FA' });
    if (Math.floor(t * 2.2) % 2 === 0) { g.fillStyle = ACC; g.fillRect(c[0] + 66 + tw, c[1] + 48, 5, 50); }
    CODES.forEach(([code, use], i) => { const yy = c[1] + 170 + i * 104, on = t >= s._ty && i === k;
      if (on) { g.fillStyle = rgba(ACC, 0.10); rr(g, c[0] + 20, yy - 6, c[2] - 40, 92, 12); g.fill(); }
      T(g, String(i + 1), c[0] + 50, yy + 40, 40, { fam: 'disp', wt: 700, color: on ? ACC : PAL.mute });
      T(g, code, c[0] + 110, yy + 40, 48, { fam: 'mono', wt: 700, color: on ? ACC : '#F4F6FA' });
      T(g, 'never opened', c[0] + c[2] - 40, yy + 40, 32, { wt: 600, align: 'right', color: '#FF8A8E' }); });
  },
};

const tc_item = {
  plan(s) {
    s._hot = Math.max(s.t0 + 0.9, cue(s, s.say_hot, 0.45, s.t0));
    s._use = Math.min(s.t1 - 0.6, Math.max(s._hot + 0.7, cue(s, s.say_use, 0.75, s._hot)));
    return [['whoosh', s.t0], ...(s.rows || []).map((_, i) => ['row', s.t0 + 0.25 + i * 0.12]), [s.hot_red ? 'error' : 'ping', s._hot], ['pop', s._use]];
  },
  draw(g, s, t) {
    const a = ss(seg(t, s.t0 - 0.25, s.t0 + 0.05));
    // number + big T-code + name
    g.save(); g.globalAlpha *= a;
    const nb = [X0, sy(s, 320), 120, 120], p = new Path2D(); p.roundRect(...nb, 28); E.litShape(g, p, { accent: true, glowR: 24, bbox: nb });
    T(g, String(s.num), nb[0] + 60, nb[1] + 63, 72, { fam: 'disp', wt: 700, align: 'center', color: '#0A0B0F' });
    T(g, s.tcode, X0 + 160, sy(s, 360), fitPx(g, s.tcode, 112, CW - 170, 700, 'mono'), { fam: 'mono', wt: 700, color: ACC });
    T(g, s.name, X0 + 162, sy(s, 432), 40, { wt: 600, color: PAL.dim });
    g.restore();
    // the real screen: a small result table
    const cols = s.cols || [], rows = s.rows || [], fr = s.w || cols.map(() => 1 / cols.length);
    const rh = 92, y0 = sy(s, 520), H = 72 + 80 + rows.length * rh + 24, pw = drop(t, s.t0 - 0.1, 0.3); if (pw <= 0) return;
    g.save(); g.globalAlpha *= clamp(pw * 2);
    const c = win(g, X0, y0, CW, H, s.window || s.tcode);
    const xs = []; let xx = c[0] + 24; fr.forEach(f => { xs.push(xx); xx += f * (c[2] - 48); });
    cols.forEach((cn, k) => T(g, cn.toUpperCase(), xs[k] + 8, c[1] + 44, fitPx(g, cn.toUpperCase(), 26, fr[k] * (c[2] - 48) - 16, 700, 'mono'), { fam: 'mono', wt: 700, color: PAL.mute }));
    g.fillStyle = PAL.line; g.fillRect(c[0] + 16, c[1] + 78, c[2] - 32, 1);
    rows.forEach((r, i) => { const pr = drop(t, s.t0 + 0.2 + i * 0.12, 0.25); if (pr <= 0) return;
      const yy = c[1] + 90 + i * rh, hot = i === s.hot && t >= s._hot, col = s.hot_red ? PAL.red : ACC;
      g.save(); g.globalAlpha *= clamp(pr * 2); g.translate((1 - clamp(pr)) * 40, 0);
      if (hot) { const k = eo(clamp((t - s._hot) / 0.25)); g.fillStyle = rgba(col, 0.16); rr(g, c[0] + 12, yy, (c[2] - 24) * k, rh - 10, 12); g.fill();
        g.strokeStyle = col; g.lineWidth = 3; rr(g, c[0] + 12, yy, c[2] - 24, rh - 10, 12); g.globalAlpha *= k; g.stroke(); }
      r.forEach((v, k) => { const str = String(v ?? ''); T(g, str, xs[k] + 8, yy + rh / 2 - 4, fitPx(g, str, 36, fr[k] * (c[2] - 48) - 16, 600, 'mono'),
        { fam: 'mono', wt: hot ? 700 : 500, color: hot ? (s.hot_red ? '#FFB3B5' : '#F4F6FA') : (k === 0 ? '#D5D9E3' : PAL.dim) }); });
      g.restore(); });
    g.restore();
    pill(g, s.use, y0 + H + 40, drop(t, s._use, 0.3), { accent: true });
  },
};

const tc_all = {
  plan(s) { s._s = Math.min(s.t1 - 0.6, Math.max(s.t0 + 1.4, cue(s, s.say_save || 'save', 0.7, s.t0))); return [['whoosh', s.t0], ...CODES.map((_, i) => ['snap', s.t0 + 0.15 + i * 0.14]), ['notify', s._s]]; },
  draw(g, s, t) {
    rich(g, s.heading || '*5 T-codes* to screenshot', 540, sy(s, 350), 70, { wt: 700, align: 'center', maxw: CW, maxLines: 2 });
    CODES.forEach(([code, use], i) => { const a = drop(t, s.t0 - 0.1 + i * 0.14, 0.3); const yy = sy(s, 450 + i * 150);
      cell(g, X0, yy, 280, 120, code, { accent: true, px: 52, alpha: clamp(a * 2) });
      cell(g, X0 + 300, yy, CW - 300, 120, use, { px: 40, alpha: clamp(a * 2), fam: 'ui', align: 'left', color: '#F4F6FA' }); });
    pill(g, s.save || 'Save this for your next slow report', sy(s, 1220), drop(t, s._s, 0.3), {});
    T(g, '@abapcodevault', 540, sy(s, 1400), 30, { fam: 'mono', wt: 700, align: 'center', color: PAL.mute });
  },
};
export default { tc_hook, tc_item, tc_all };
