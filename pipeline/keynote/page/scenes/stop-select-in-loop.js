// Viral test (1 Dec) · mistake_fix · "Stop putting SELECT inside a LOOP".
// trips: the program and the database, one trip per loop pass, a counter racing up (the cost IS the picture).
// onetrip: one fat trip, counter 1. rule: the rule in big type + the send line.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, codeLine, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, eio, back, TAU, rr, rgba } = E;

function hook(g, s, t, text, color = '#F4F6FA') {           // big hook text, fully visible at t0
  rich(g, text, 540, sy(s, 360), 74, { wt: 700, align: 'center', maxw: CW, lh: 84, maxLines: 2, color });
}
function nodes(g, s, t, lit) {
  const P = [X0, sy(s, 640), 380, 200], D = [X0 + CW - 380, sy(s, 640), 380, 200];
  [[P, 'Program'], [D, 'Database']].forEach(([r, n], i) => { const p = new Path2D(); p.roundRect(...r, 26);
    E.litShape(g, p, { accent: i === 1 && lit, glowR: i === 1 && lit ? 30 : 0, bbox: r });
    T(g, n, r[0] + r[2] / 2, r[1] + 70, 46, { wt: 700, align: 'center', color: i === 1 && lit ? '#0A0B0F' : PAL.text }); });
  return [P, D];
}
const trips = {
  plan(s) { s._k = Math.max(s.t0 + 1.2, cue(s, 'every', 0.3, s.t0)); return [['error', s.t0 + 0.05], ...Array.from({ length: 14 }, (_, i) => ['tick', s._k + i * 0.25])]; },
  cam(s, t) { return { zoom: lerp(1.04, 1.0, eo(seg(t, s.t0, s.t0 + 0.8))) }; },
  draw(g, s, t) {
    hook(g, s, t, s.hook || 'STOP: *SELECT* inside *LOOP*');
    const [P, D] = nodes(g, s, t, false);
    // code under the boxes, culprit line red from frame 1
    const C = [X0, sy(s, 930), CW, 270]; E.panel(g, ...C, { r: 22, fill: '#0F1218' });
    const L = ['LOOP AT lt_orders INTO ls_order.', '  SELECT SINGLE * FROM vbap', '    WHERE vbeln = ls_order-vbeln ...', 'ENDLOOP.'];
    g.fillStyle = rgba(PAL.red, 0.18); rr(g, C[0] + 10, C[1] + 70, C[2] - 20, 118, 10); g.fill();
    L.forEach((l, i) => codeLine(g, l, C[0] + 30, C[1] + 50 + i * 58, 34));
    // trips: dots shuttle between program and database, faster and faster; counter races
    const u = Math.max(0, t - s._k), n = Math.floor(u * u * 900 + u * 6), shown = Math.min(5000, n);
    for (let k = 0; k < 6; k++) { const ph = ((t * (2 + u * 3)) + k / 6) % 1, go = Math.floor(((t * (2 + u * 3)) + k / 6)) % 2 === 0;
      const x = go ? lerp(P[0] + P[2], D[0], ph) : lerp(D[0], P[0] + P[2], ph); if (t < s._k) continue;
      g.fillStyle = go ? '#F4F6FA' : ACC; g.beginPath(); g.arc(x, P[1] + 100 + (go ? -30 : 30), 12, 0, TAU); g.fill(); }
    if (t >= s._k) { T(g, 'database trips', 540, sy(s, 1290), 34, { wt: 600, align: 'center', color: PAL.dim });
      T(g, shown.toLocaleString('en-US'), 540, sy(s, 1370), 92, { wt: 700, fam: 'disp', align: 'center', color: shown > 1000 ? PAL.red : PAL.text }); }
  },
};
const onetrip = {
  plan(s) { s._g = s.t0 + 0.4; return [['whoosh', s._g], ['press', s._g + 0.5], ['digit', s._g + 0.7]]; },
  draw(g, s, t) {
    hook(g, s, t, s.hook || 'Now: *one* trip');
    const [P, D] = nodes(g, s, t, t > s._g + 0.5);
    const p = eio(seg(t, s._g, s._g + 0.5)); if (p > 0 && p < 1) { const x = lerp(P[0] + P[2], D[0], p); const q = new Path2D(); q.roundRect(x - 60, P[1] + 60, 120, 80, 40); E.litShape(g, q, { accent: true, glowR: 30, bbox: [x - 60, P[1] + 60, 120, 80] }); }
    const r = seg(t, s._g + 0.55, s._g + 1.1); if (r > 0) { const x = lerp(D[0], P[0] + P[2], eio(r));
      for (let k = 0; k < 5; k++) { g.fillStyle = rgba(ACC, 0.9 - k * 0.15); rr(g, x - 70 + k * 10, P[1] + 40 + k * 26, 140, 18, 6); g.fill(); }
      if (r >= 1) T(g, '5,000 rows, one trip', 540, sy(s, 930), 44, { wt: 700, align: 'center', color: ACC }); }
    T(g, 'database trips', 540, sy(s, 1290), 34, { wt: 600, align: 'center', color: PAL.dim, alpha: ss(seg(t, s._g + 0.6, s._g + 0.9)) });
    if (t > s._g + 0.6) E.scramble(g, '1', 540, sy(s, 1410), t, [s._g + 0.9], { px: 92, start: s._g + 0.6, align: 'center', color: ACC });
  },
};
const rule = {
  plan(s) { s._r = s.t0 + 0.1; s._s = Math.max(s.t0 + 1.2, cue(s, 'send', 0.6, s.t0)); return [['press', s._r], ['notify', s._s]]; },
  draw(g, s, t) {
    const a = drop(t, s._r, 0.35); if (a > 0) { g.save(); g.globalAlpha *= clamp(a * 2); const r = [X0, sy(s, 520), CW, 300];
      g.translate(540, r[1] + 150); g.scale(lerp(0.8, 1, a), lerp(0.8, 1, a)); g.translate(-540, -(r[1] + 150));
      const p = new Path2D(); p.roundRect(...r, 34); E.litShape(g, p, { accent: true, glowR: 50, bbox: r });
      rich(g, s.rule || 'One SELECT *before* the loop.', 540, r[1] + 110, 64, { wt: 700, align: 'center', maxw: CW - 80, color: '#0A0B0F', hi: '#0A0B0F', maxLines: 2 }); g.restore(); }
    person(g, 300, sy(s, 1130), 1.1, 'dev', t, { mood: 'smug', label: false, alpha: ss(seg(t, s._r + 0.2, s._r + 0.5)) });
    const sp = drop(t, s._s, 0.35); if (sp > 0) { g.save(); g.globalAlpha *= clamp(sp * 2);
      E.panel(g, 470, sy(s, 960), 540, 170, { r: 30, fill: PAL.surf2, stroke: rgba(ACC, 0.5) }); H_.mark && null;
      rich(g, 'Send this to the dev who *still does this*', 500, sy(s, 1010), 38, { wt: 700, maxw: 480, lh: 46, maxLines: 3 }); g.restore(); }
  },
};
export default { trips, onetrip, rule };
