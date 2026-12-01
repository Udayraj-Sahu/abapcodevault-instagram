// Custom scenes for the 2 Dec 6:30 PM career reel "ECC support ends 2027. Your job?".
// ecc_hook: hook text + a calendar page "31 DEC 2027" and the days left counter (from the posting day) + a sweating developer.
// ecc_timeline: SAP's own dates drawn down a timeline: end 2027 mainstream ends (red), end 2030 extended (extra fee); source line.
// ecc_turn: the optimistic turn: the skills that still count light up, then the comment question.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
import { pill, line } from './_kit.js';
const { E, T, fitPx, rich, drop, plain, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, rr, rgba } = E;

function calendar(g, x, y, w, h, mon, day, red) {
  E.panel(g, x, y, w, h, { r: 28, fill: '#F2F4F8', shadow: 0.9 });
  g.save(); g.fillStyle = red ? PAL.red : ACC; g.beginPath(); g.roundRect(x, y, w, 96, [28, 28, 0, 0]); g.fill(); g.restore();
  T(g, mon, x + w / 2, y + 50, 46, { wt: 700, align: 'center', color: red ? '#FFFFFF' : '#0A0B0F' });
  T(g, day, x + w / 2, y + 96 + (h - 96) / 2 + 6, 170, { fam: 'disp', wt: 700, align: 'center', color: '#0A0B0F' });
}

const ecc_hook = {
  plan(s) { s._d = s.t0 + 0.2; return [['error', s.t0 + 0.05], ['digit', s._d], ['tick', s._d + 0.4], ['tick', s._d + 0.8]]; },
  cam(s, t) { return { zoom: lerp(1.04, 1.0, eo(seg(t, s.t0, s.t0 + 0.9))) }; },
  draw(g, s, t) {
    rich(g, s.hook || '*ECC support ends 2027.* Your job?', 540, sy(s, 360), 76, { wt: 700, align: 'center', maxw: CW, lh: 86, maxLines: 2 });
    const sh = t - s.t0 < 0.3 ? Math.sin(t * 80) * 8 * (1 - (t - s.t0) / 0.3) : 0;
    g.save(); g.translate(sh, 0); calendar(g, X0, sy(s, 570), 400, 400, 'DEC 2027', '31', true); g.restore();
    // days left counter (counts down to the real value from the posting day)
    const v = s.days || 394, pz = 1 + 0.06 * Math.max(0, Math.sin((t - s.t0) * 4.2));
    g.save(); g.translate(X0 + 700, sy(s, 720)); g.scale(pz, pz); T(g, String(v), 0, 0, 170, { fam: 'disp', wt: 700, align: 'center', color: PAL.red }); g.restore();
    T(g, 'days left', X0 + 700, sy(s, 830), 46, { wt: 600, align: 'center', color: PAL.dim });
    T(g, 'SAP ECC 6.0 · mainstream support', X0 + 700, sy(s, 900), fitPx(g, 'SAP ECC 6.0 · mainstream support', 30, 480, 600), { wt: 600, align: 'center', color: PAL.mute });
    person(g, 540, sy(s, 1180), 1.25, 'dev', t, { mood: 'shock', label: false });
  },
};

const ecc_timeline = {
  plan(s) {
    s._a = Math.max(s.t0 + 0.4, cue(s, s.say_a || 'mainstream', 0.2, s.t0));
    s._b = Math.max(s._a + 1.0, cue(s, s.say_b || 'extended', 0.6, s._a));
    s._src = Math.min(s.t1 - 0.5, s._b + 1.6);
    return [['draw', s.t0], ['error', s._a], ['pop', s._b], ['tick', s._src]];
  },
  draw(g, s, t) {
    rich(g, s.heading || 'What *SAP* says', X0, sy(s, 350), 68, { wt: 700, maxLines: 2 });
    const lx = X0 + 60, top = sy(s, 500), bot = sy(s, 1200);
    line(g, lx, top, lx, bot, seg(t, s.t0 - 0.2, s.t0 + 0.8), PAL.line, 6);
    // today
    const p0 = ss(seg(t, s.t0 - 0.2, s.t0 + 0.1));
    g.save(); g.globalAlpha *= p0; g.fillStyle = PAL.text; g.beginPath(); g.arc(lx, top + 20, 14, 0, Math.PI * 2); g.fill();
    T(g, 'Today · Dec 2026', lx + 50, top + 20, 40, { wt: 600, color: PAL.dim }); g.restore();
    const M = [[s._a, top + 260, 'End of 2027', 'Mainstream maintenance ends', PAL.red], [s._b, top + 520, 'End of 2030', 'Extended maintenance · extra fee', '#F0C04A']];
    M.forEach(([at, y, d, txt, col]) => { const a = drop(t, at, 0.32); if (a <= 0) return;
      g.save(); g.globalAlpha *= clamp(a * 2); E.glow(g, lx, y, 40, col, 0.5); g.fillStyle = col; g.beginPath(); g.arc(lx, y, 20 * lerp(1.6, 1, clamp(a)), 0, Math.PI * 2); g.fill();
      T(g, d, lx + 50, y - 30, 64, { wt: 700, color: col }); T(g, txt, lx + 52, y + 40, fitPx(g, txt, 42, CW - 130, 600), { wt: 600, color: PAL.text }); g.restore(); });
    const sa = ss(seg(t, s._src, s._src + 0.3));
    T(g, s.source || 'Source: SAP support, maintenance strategy for SAP Business Suite 7', 540, sy(s, 1330), fitPx(g, s.source || 'Source: SAP support, maintenance strategy for SAP Business Suite 7', 30, CW, 600), { wt: 600, align: 'center', color: PAL.mute, alpha: sa });
  },
};

const ecc_turn = {
  plan(s) {
    const keys = s.skills_say || ['select', 'debugging', 'bappy'];
    s._k = keys.map((k, i) => Math.max(s.t0 + 0.5 + i * 0.35, cue(s, k, 0.15 + i * 0.1, s.t0)));
    s._q = Math.min(s.t1 - 0.8, Math.max(s._k[2] + 1.0, cue(s, s.say_q || 'which', 0.75, s._k[2])));
    return [...s._k.map(c => ['snap', c]), ['notify', s._q]];
  },
  draw(g, s, t) {
    rich(g, s.heading || 'Your skills *still count*', 540, sy(s, 350), 70, { wt: 700, align: 'center', maxw: CW, maxLines: 2 });
    const sk = s.skills || ['SELECT', 'Debugging', 'BAPIs'];
    sk.forEach((k, i) => { const a = drop(t, s._k[i], 0.3); const r = [X0 + i * (CW / 3) + 10, sy(s, 480), CW / 3 - 20, 120];
      g.save(); g.globalAlpha *= clamp(a * 2) * 0.85 + 0.15; const p = new Path2D(); p.roundRect(...r, 24); E.litShape(g, p, { accent: a > 0, glowR: a > 0 ? 24 : 0, bbox: r });
      T(g, k, r[0] + r[2] / 2, r[1] + 62, fitPx(g, k, 44, r[2] - 30, 700, 'mono'), { fam: 'mono', wt: 700, align: 'center', color: a > 0 ? '#0A0B0F' : PAL.mute }); g.restore(); });
    person(g, 540, sy(s, 860), 1.35, 'dev', t, { mood: t >= s._k[2] ? 'happy' : 'neutral', label: false });
    const qa = drop(t, s._q, 0.32); if (qa > 0) { g.save(); g.globalAlpha *= clamp(qa * 2); g.translate(0, (1 - clamp(qa)) * 30);
      const r = [X0, sy(s, 1150), CW, 200]; E.panel(g, ...r, { r: 34, fill: PAL.surf2, stroke: rgba(ACC, 0.6) });
      rich(g, s.question || 'Which are you on: *ECC* or *S/4HANA*?', 540, r[1] + 70, 54, { wt: 700, align: 'center', maxw: CW - 80, lh: 64, maxLines: 2 }); g.restore(); }
  },
};
export default { ecc_hook, ecc_timeline, ecc_turn };
