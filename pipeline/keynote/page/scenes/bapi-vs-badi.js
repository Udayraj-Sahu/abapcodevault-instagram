// interview · "Interviewer: BAPI vs BADI?" — the graphics ARE the difference: you call a BAPI; SAP calls your BADI.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, eio, back, TAU, rr, rgba } = E;

const big = (g, s, text, y = 360, px = 72, color = '#F4F6FA') => rich(g, text, 540, sy(s, y), px, { wt: 700, align: 'center', maxw: CW, lh: px * 1.15, maxLines: 2, color });
function card(g, r, title, o = {}) { const { accent = false, glow = 0, px = 40, sub = null } = o; const p = new Path2D(); p.roundRect(...r, 24); E.litShape(g, p, { accent, glowR: glow, bbox: r });
  T(g, title, r[0] + r[2] / 2, r[1] + r[3] / 2 - (sub ? 18 : 0), fitPx(g, title, px, r[2] - 30, 700, 'mono'), { fam: 'mono', wt: 700, align: 'center', color: accent ? '#0A0B0F' : PAL.text });
  if (sub) T(g, sub, r[0] + r[2] / 2, r[1] + r[3] / 2 + 30, 28, { wt: 600, align: 'center', color: accent ? 'rgba(10,11,15,.7)' : PAL.dim }); }
function arrow(g, x0, y0, x1, y1, p, color = ACC) { if (p <= 0) return; const x = lerp(x0, x1, p), y = lerp(y0, y1, p);
  g.save(); g.strokeStyle = color; g.fillStyle = color; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke();
  if (p > 0.95) { const a = Math.atan2(y1 - y0, x1 - x0); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - 26 * Math.cos(a - 0.5), y1 - 26 * Math.sin(a - 0.5)); g.lineTo(x1 - 26 * Math.cos(a + 0.5), y1 - 26 * Math.sin(a + 0.5)); g.fill(); } g.restore(); }

const ask = {   // frame 1: the question + the interviewer
  plan(s) { return [['pop', s.t0], ['notify', s.t0 + 1.2]]; },
  draw(g, s, t) {
    big(g, s, 'Interviewer: *BAPI* vs *BADI*?', 360, 80);
    person(g, 540, sy(s, 900), 1.6, 'con', t, { mood: 'smug', label: false });
    const a = drop(t, s.t0 + 1.2, 0.3); if (a > 0) { g.save(); g.globalAlpha *= clamp(a * 2); T(g, 'most freshers mix them up', 540, sy(s, 1330), 44, { wt: 700, align: 'center', color: PAL.red }); g.restore(); }
  },
};
const wrong = {
  plan(s) { s._x = Math.max(s.t0 + 1.0, cue(s, 'wrong', 0.7, s.t0)); return [['pop', s.t0], ['error', s._x]]; },
  draw(g, s, t) {
    T(g, 'The usual answer:', 540, sy(s, 420), 44, { wt: 600, align: 'center', color: PAL.dim });
    const r = [X0, sy(s, 520), CW, 220]; const p = new Path2D(); p.roundRect(...r, 30); E.litShape(g, p, { bbox: r });
    rich(g, '"Both are enhancements."', 540, sy(s, 630), 60, { wt: 700, align: 'center', maxw: CW - 60 });
    const x = eo(seg(t, s._x, s._x + 0.3)); if (x > 0) { g.save(); g.strokeStyle = PAL.red; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(X0 + 40, sy(s, 630)); g.lineTo(X0 + 40 + (CW - 80) * x, sy(s, 630)); g.stroke(); g.restore();
      mark(g, 'no', 540, sy(s, 900), 140, PAL.red); T(g, 'Wrong.', 540, sy(s, 1060), 72, { wt: 700, align: 'center', color: PAL.red, alpha: x }); }
  },
};
const bapi = {   // YOU call SAP: your program -> BAPI -> a sales order appears
  plan(s) { s._a = s.t0 + 0.3; s._b = Math.max(s.t0 + 1.2, cue(s, 'create', 0.45, s.t0)); s._c = s._b + 0.9; return [['pop', s._a], ['whoosh', s._b], ['snap', s._c]]; },
  draw(g, s, t) {
    big(g, s, '*BAPI*: you call SAP', 360, 76);
    const Y = sy(s, 560); const a = drop(t, s._a, 0.3);
    if (a > 0) { g.save(); g.globalAlpha *= clamp(a * 2); card(g, [X0, Y, 400, 170], 'Your program', { px: 40 });
      T(g, 'or a website / other system', X0 + 200, Y + 210, 28, { align: 'center', color: PAL.dim }); g.restore(); }
    arrow(g, X0 + 410, Y + 85, X0 + 520, Y + 85, eo(seg(t, s._b - 0.3, s._b)));
    const b = drop(t, s._b, 0.3); if (b > 0) { g.save(); g.globalAlpha *= clamp(b * 2); card(g, [X0 + 540, Y, 400, 170], 'BAPI_SALESORDER', { accent: true, glow: 30, px: 34, sub: '_CREATEFROMDAT2' }); g.restore(); }
    arrow(g, X0 + 740, Y + 180, X0 + 740, Y + 330, eo(seg(t, s._c - 0.4, s._c)));
    const c = drop(t, s._c, 0.35); if (c > 0) { g.save(); g.globalAlpha *= clamp(c * 2); const r = [X0 + 520, Y + 350, 440, 230];
      const c2 = E.windowBox(g, ...r, { title: 'VA03 · Sales order', app: 6, bar: 56 }); T(g, 'Order 4711', c2[0] + 24, c2[1] + 50, 40, { fam: 'mono', wt: 700 });
      mark(g, 'ok', c2[0] + c2[2] - 60, c2[1] + 50, 56, ACC); T(g, 'created', c2[0] + 24, c2[1] + 110, 32, { color: ACC, wt: 700 }); g.restore(); }
    T(g, 'a standard function module SAP gives you', 540, sy(s, 1350), 36, { wt: 600, align: 'center', color: PAL.dim, alpha: ss(seg(t, s._a + 0.3, s._a + 0.6)) });
  },
};
const badi = {   // SAP calls YOU: SAP's standard flow runs, reaches a socket, your class plugs in
  plan(s) { s._f = s.t0 + 0.2; s._p = Math.max(s.t0 + 1.6, cue(s, 'calls', 0.45, s.t0)); s._n = Math.max(s._p + 0.8, cue(s, 'without', 0.75, s._p)); return [['whoosh', s._f], ['snap', s._p], ['glint', s._n]]; },
  draw(g, s, t) {
    big(g, s, '*BADI*: SAP calls you', 360, 76);
    const steps = ['Check order', 'Price', 'BADI', 'Save'], Y = sy(s, 640), w = 200, gap = (CW - 4 * w) / 3;
    T(g, "SAP's standard code", X0, Y - 50, 30, { fam: 'mono', wt: 700, color: PAL.mute });
    const run = seg(t, s._f, s._f + 1.6);
    steps.forEach((st, i) => { const x = X0 + i * (w + gap), r = [x, Y, w, 150], on = run * 4 > i;
      if (i === 2) { g.save(); g.strokeStyle = rgba(ACC, 0.9); g.lineWidth = 4; g.setLineDash([12, 9]); rr(g, ...r, 22); g.stroke(); g.setLineDash([]);
        T(g, 'hook', x + w / 2, Y + 75, 34, { fam: 'mono', wt: 700, align: 'center', color: ACC }); g.restore(); }
      else { const p = new Path2D(); p.roundRect(...r, 22); E.litShape(g, p, { bbox: r }); if (on) { g.strokeStyle = 'rgba(232,234,240,.5)'; g.lineWidth = 2; g.stroke(p); }
        T(g, st, x + w / 2, Y + 75, fitPx(g, st, 32, w - 20, 700), { wt: 700, align: 'center' }); }
      if (i < 3) arrow(g, x + w + 6, Y + 75, x + w + gap - 6, Y + 75, clamp(run * 4 - i - 0.5) , 'rgba(232,234,240,.6)'); });
    // your class rises and snaps into the hook
    const p = seg(t, s._p - 0.5, s._p), x = X0 + 2 * (w + gap);
    if (p > 0) { const y = lerp(sy(s, 1200), Y, back(p, 1.4)); const r = [x, y, w, 150]; const q = new Path2D(); q.roundRect(...r, 22);
      E.litShape(g, q, { accent: true, glowR: 34, bbox: r }); T(g, 'your', x + w / 2, y + 55, 32, { wt: 700, align: 'center', color: '#0A0B0F' }); T(g, 'class', x + w / 2, y + 100, 32, { wt: 700, align: 'center', color: '#0A0B0F' }); }
    const n = ss(seg(t, s._n, s._n + 0.3)); if (n > 0) { g.save(); g.globalAlpha *= n; mark(g, 'ok', 300, sy(s, 1000), 70, ACC);
      rich(g, 'your logic, standard code *untouched*', 350, sy(s, 1000), 40, { wt: 700, maxw: 640, maxLines: 2 }); T(g, 'SE18 definition · SE19 implementation', 540, sy(s, 1150), 32, { fam: 'mono', color: PAL.dim, align: 'center' }); g.restore(); }
  },
};
const sum = {
  plan(s) { s._a = s.t0 + 0.2; s._b = Math.max(s._a + 0.8, cue(s, 'baddy', 0.55, s.t0)); return [['snap', s._a], ['snap', s._b]]; },
  draw(g, s, t) {
    T(g, 'Say it like this:', 540, sy(s, 380), 44, { wt: 600, align: 'center', color: PAL.dim });
    [['BAPI', 'You call SAP', s._a, false], ['BADI', 'SAP calls you', s._b, true]].forEach(([n, d, t0, acc], i) => { const a = drop(t, t0, 0.32); if (a <= 0) return;
      const r = [X0, sy(s, 470 + i * 330), CW, 280]; g.save(); g.globalAlpha *= clamp(a * 2); g.translate((i ? 1 : -1) * (1 - a) * 120, 0);
      const p = new Path2D(); p.roundRect(...r, 32); E.litShape(g, p, { accent: acc, glowR: acc ? 40 : 0, bbox: r }); if (!acc) { g.strokeStyle = rgba(ACC, 0.6); g.lineWidth = 3; g.stroke(p); }
      T(g, n, r[0] + 50, r[1] + 140, 84, { fam: 'mono', wt: 700, color: acc ? '#0A0B0F' : ACC }); T(g, d, r[0] + r[2] - 50, r[1] + 140, 56, { wt: 700, align: 'right', color: acc ? '#0A0B0F' : PAL.text }); g.restore(); });
  },
};
const next = {
  plan(s) { s._q = s.t0 + 0.2; s._s = Math.max(s._q + 1.2, cue(s, 'send', 0.6, s.t0)); return [['pop', s._q], ['notify', s._s]]; },
  draw(g, s, t) {
    T(g, 'Their next question:', 540, sy(s, 400), 44, { wt: 600, align: 'center', color: PAL.dim });
    const a = drop(t, s._q, 0.35); if (a > 0) { g.save(); g.globalAlpha *= clamp(a * 2); big(g, s, 'How do you *find* a BADI for a transaction?', 520, 66); g.restore(); }
    person(g, 300, sy(s, 1060), 1.15, 'dev', t, { mood: 'sweat', label: false });
    const sp = drop(t, s._s, 0.35); if (sp > 0) { g.save(); g.globalAlpha *= clamp(sp * 2); E.panel(g, 470, sy(s, 860), 540, 220, { r: 30, fill: PAL.surf2, stroke: rgba(ACC, 0.5) });
      rich(g, 'Answer in the comments. *Send this* to someone with an SAP interview this week.', 500, sy(s, 915), 34, { wt: 700, maxw: 480, lh: 42, maxLines: 4 }); g.restore(); }
  },
};
export default { ask, wrong, bapi, badi, sum, next };
