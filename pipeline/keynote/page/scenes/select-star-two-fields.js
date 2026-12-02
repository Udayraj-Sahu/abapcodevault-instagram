// mistake_fix · "Stop using SELECT * for 2 fields": a wide row of columns flows from the database, only 2 are used.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
import SL from './stop-select-in-loop.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, codeLine, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, eio, back, TAU, rr, rgba } = E;

const COLS = ['MATNR', 'ERSDA', 'ERNAM', 'LAEDA', 'AENAM', 'VPSTA', 'PSTAT', 'LVORM', 'MTART', 'MBRSH', 'MATKL', 'BISMT', 'MEINS', 'BSTME', 'ZEINR', 'ZEIAR', 'GROES', 'WRKST', 'NORMT', 'LABOR'];
function rows(g, s, t, wide, t0, used) {     // rows of cells sliding up from the database; unused cells red-tinted
  const n = wide ? COLS.length : 2, cw = wide ? 92 : 300, y0 = sy(s, 1180), y1 = sy(s, 760);
  for (let k = 0; k < 4; k++) { const ph = ((t - t0) * 0.9 + k / 4) % 1; if (t < t0) continue; const y = lerp(y0, y1, ph), al = Math.sin(ph * Math.PI);
    for (let c = 0; c < n; c++) { const x = 540 - (n * cw) / 2 + c * cw; if (x < -200 || x > 1280) continue; const use = !wide || used.includes(c);
      g.fillStyle = use ? rgba(ACC, 0.85 * al) : rgba(PAL.red, 0.35 * al); rr(g, x + 3, y, cw - 6, 46, 8); g.fill(); } }
}
const wide = {
  plan(s) { s._f = s.t0 + 0.2; s._u = Math.max(s.t0 + 1.4, cue(s, 'two', 0.7, s.t0 + 1)); return [['error', s.t0 + 0.05], ['whoosh', s._f], ['glint', s._u]]; },
  draw(g, s, t) {
    { const y = sy(s, 330), w1 = H_.measure(g, 'STOP: ', 76, 700), w2 = H_.measure(g, 'SELECT *', 76, 700, 'mono'), x = 540 - (w1 + w2) / 2;
      T(g, 'STOP: ', x, y, 76, { wt: 700 }); T(g, 'SELECT *', x + w1, y, 76, { wt: 700, fam: 'mono', color: ACC }); T(g, 'for 2 fields', 540, y + 88, 76, { wt: 700, align: 'center' }); }
    const C = [X0, sy(s, 470), CW, 120]; E.panel(g, ...C, { r: 20, fill: '#0F1218' }); g.fillStyle = rgba(PAL.red, 0.18); rr(g, C[0] + 8, C[1] + 8, C[2] - 16, C[3] - 16, 12); g.fill();
    codeLine(g, 'SELECT * FROM mara INTO TABLE lt_mara.', C[0] + 30, C[1] + 60, 34);
    // header of all columns, the 2 used ones lit
    const used = [0, 8], cw = 92, x0 = 540 - (COLS.length * cw) / 2;
    COLS.forEach((c, i) => { const x = x0 + i * cw; if (x < -100 || x > 1180) return; const u = used.includes(i) && t > s._u;
      T(g, c, x + cw / 2, sy(s, 690), 20, { fam: 'mono', wt: 700, align: 'center', color: u ? ACC : PAL.dim }); });
    rows(g, s, t, true, s._f, used);
    T(g, 'every column travels', 540, sy(s, 1290), 44, { wt: 700, align: 'center', color: PAL.red, alpha: ss(seg(t, s._f + 0.4, s._f + 0.8)) });
    if (t > s._u) T(g, 'you use 2', 540, sy(s, 1370), 52, { wt: 700, align: 'center', color: ACC, alpha: ss(seg(t, s._u, s._u + 0.3)) });
  },
};
const narrow = {
  plan(s) { s._f = s.t0 + 0.2; return [['whoosh', s._f], ['snap', s._f + 0.6]]; },
  draw(g, s, t) {
    rich(g, 'Now: only *2 columns* travel', 540, sy(s, 360), 70, { wt: 700, align: 'center', maxw: CW, maxLines: 2 });
    ['MATNR', 'MTART'].forEach((c, i) => T(g, c, 540 - 300 + i * 300 + 150, sy(s, 690), 36, { fam: 'mono', wt: 700, align: 'center', color: ACC }));
    rows(g, s, t, false, s._f, []);
    const a = ss(seg(t, s._f + 0.6, s._f + 0.9)); if (a > 0) { g.save(); g.globalAlpha *= a; mark(g, 'ok', 380, sy(s, 1330), 64, ACC);
      T(g, 'less memory, faster report', 430, sy(s, 1330), 44, { wt: 700, color: ACC }); g.restore(); }
  },
};
export default { wide, narrow, rule: SL.rule };
