// quiz · "What does this print?" 7 / 2 into TYPE i -> 4 (integer results are rounded, not cut off). DIV gives 3.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, codeLine, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, eio, back, TAU, rr, rgba } = E;

const CODE = ['DATA lv_num TYPE i VALUE 7.', 'lv_num = lv_num / 2.', 'WRITE lv_num.'];
const OPTS = ['3', '3.5', '4'];
function code(g, s, y, hl = -1) { const C = [X0, sy(s, y), CW, 250]; E.panel(g, ...C, { r: 22, fill: '#0F1218' });
  if (hl >= 0) { g.fillStyle = rgba(ACC, 0.12); rr(g, C[0] + 8, C[1] + 34 + hl * 66, C[2] - 16, 60, 10); g.fill(); }
  CODE.forEach((l, i) => codeLine(g, l, C[0] + 34, C[1] + 64 + i * 66, 40)); }
function opts(g, s, t, y, reveal) {
  OPTS.forEach((o, i) => { const r = [X0 + i * (CW / 3), sy(s, y), CW / 3 - 20, 150], right = i === 2 && reveal, dim = reveal && i !== 2;
    g.save(); g.globalAlpha *= dim ? 0.35 : 1; const p = new Path2D(); p.roundRect(...r, 26); E.litShape(g, p, { accent: right, glowR: right ? 40 : 0, bbox: r });
    T(g, 'ABC'[i], r[0] + 36, r[1] + 40, 28, { fam: 'mono', wt: 700, color: right ? '#0A0B0F' : ACC });
    T(g, o, r[0] + r[2] / 2, r[1] + 90, 70, { wt: 700, fam: 'disp', align: 'center', color: right ? '#0A0B0F' : PAL.text }); g.restore(); });
}
const q = {
  plan(s) { s._cd = Math.max(s.t0 + 3.0, cue(s, 'comment', 0.75, s.t0)); return [['pop', s.t0], ['tick', s._cd], ['tick', s._cd + 0.6], ['tick', s._cd + 1.2]]; },
  draw(g, s, t) {
    rich(g, 'What does this *print?*', 540, sy(s, 360), 80, { wt: 700, align: 'center', maxw: CW, maxLines: 2 });
    code(g, s, 470); opts(g, s, t, 790, false);
    for (let k = 0; k < 3; k++) { const p = seg(t, s._cd + k * 0.6, s._cd + k * 0.6 + 0.55); if (p > 0 && p < 1) T(g, String(3 - k), 540, sy(s, 1150), 200 * (1.25 - p * 0.25), { wt: 700, fam: 'disp', align: 'center', color: rgba(ACC, 1 - p * 0.7) }); }
    person(g, 860, sy(s, 1200), 0.8, 'dev', t, { mood: 'shock', label: false, alpha: ss(seg(t, s.t0 + 0.5, s.t0 + 0.8)) });
  },
};
const a = {
  plan(s) { s._r = s.t0 + 0.05; s._w = Math.max(s.t0 + 1.4, cue(s, 'rounds', 0.35, s.t0)); s._d = Math.max(s._w + 1.2, cue(s, 'div', 0.8, s._w)); return [['press', s._r], ['glint', s._w], ['snap', s._d]]; },
  draw(g, s, t) {
    rich(g, 'It prints *4*', 540, sy(s, 360), 84, { wt: 700, align: 'center', maxw: CW });
    code(g, s, 470, 1); opts(g, s, t, 790, true);
    const w = ss(seg(t, s._w, s._w + 0.3)); if (w > 0) { g.save(); g.globalAlpha *= w; rich(g, 'TYPE i *rounds* the result: 3.5 → 4', 540, sy(s, 1030), 46, { wt: 700, align: 'center', maxw: CW }); g.restore(); }
    const d = drop(t, s._d, 0.32); if (d > 0) { g.save(); g.globalAlpha *= clamp(d * 2); const C = [X0, sy(s, 1120), CW, 200]; E.panel(g, ...C, { r: 22, fill: '#0F1218', stroke: rgba(ACC, 0.5) });
      T(g, 'Want 3? Use DIV:', C[0] + 34, C[1] + 50, 32, { wt: 700, color: PAL.dim }); codeLine(g, "lv_num = 7 DIV 2.   \" 3", C[0] + 34, C[1] + 130, 40); g.restore(); }
  },
};
export default { q, a };
