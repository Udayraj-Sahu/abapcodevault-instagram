// Custom scene for the 1 PM reel "Hide fields with MODIF ID" (1 Dec, backup run).
// "toggle": a selection-screen window shows BOTH path fields (red: users fill the wrong one); the pointer clicks the
// "Server file" radio button; the PC path field collapses away (CRT-off), the server path slides up and lights up.
import { H_ } from '../reel.js';
import { collapse } from '../moments.js';
import { head, pill } from './_kit.js';
const { E, T, fitPx, drop, cue, pointer, win, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rr, rgba, TAU } = E;

function radio(g, x, y, on, label, hot) {
  g.save(); g.strokeStyle = hot ? ACC : '#C9CEDA'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 18, 0, TAU); g.stroke();
  if (on) { g.fillStyle = ACC; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); }
  g.restore(); T(g, label, x + 36, y + 1, 34, { fam: 'ui', wt: 600, color: on ? PAL.text : '#9AA1B2' });
}
function input(g, x, y, w, label, val, o = {}) {
  const { ring = null, alpha = 1 } = o; g.save(); g.globalAlpha *= alpha;
  T(g, label, x, y + 36, 28, { fam: 'ui', wt: 600, color: '#9AA1B2' });
  const fx = x + 230, fw = w - 230; g.fillStyle = 'rgba(255,255,255,.05)'; rr(g, fx, y, fw, 72, 12); g.fill();
  g.strokeStyle = ring || 'rgba(255,255,255,.14)'; g.lineWidth = ring ? 3 : 1; rr(g, fx + 0.5, y + 0.5, fw - 1, 71, 12); g.stroke();
  T(g, val, fx + 20, y + 37, fitPx(g, val, 28, fw - 40, 600, 'mono'), { fam: 'mono', wt: 600 });
  g.restore();
}

const toggle = {
  plan(s) {
    s._both = Math.max(s.t0 + 0.5, cue(s, s.say_both || 'both', 0.1, s.t0));
    s._click = Math.max(s._both + 1.2, cue(s, s.say_click || 'click', 0.5, s._both));
    s._hide = Math.max(s._click + 0.7, cue(s, s.say_hide || 'disappears', 0.7, s._click));
    s._stay = Math.min(s.t1 - 0.7, Math.max(s._hide + 0.6, cue(s, s.say_stay || 'server', 0.85, s._hide)));
    return [['pop', s.t0 + 0.15], ['error', s._both + 0.3], ['click', s._click + 0.45], ['crt', s._hide], ['snap', s._hide + 0.35], ['ping', s._stay]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 10, H = 620, a = drop(t, s.t0 + 0.05, 0.35);
    if (a <= 0) return;
    g.save(); g.globalAlpha *= clamp(a * 2); g.translate(0, (1 - clamp(a)) * 30);
    win(g, X0, y0, CW, H, s.window || 'ZFILE_LOAD · Selection screen');
    const bx = X0 + 50, by = y0 + 130, on = t >= s._click + 0.45;
    radio(g, bx + 18, by, !on, 'PC file', false);
    radio(g, bx + 18 + 400, by, on, 'Server file', on);
    const bad = t >= s._both && t < s._click + 0.45, ring = bad ? rgba(PAL.red, 0.5 + 0.4 * Math.sin(t * 9)) : null;
    // PC path field: collapses on _hide
    const r1 = [bx, by + 90, CW - 100, 72];
    if (t < s._hide + 0.3) { g.save(); if (collapse(g, r1, t, s._hide)) input(g, bx, by + 90, CW - 100, 'PC file', s.pc || 'C:\\data\\orders.csv', { ring }); g.restore(); }
    // server path: slides up into the free place
    const up = eo(clamp(seg(t, s._hide + 0.25, s._hide + 0.6))), yy = lerp(by + 200, by + 90, up), lit = t >= s._hide + 0.5;
    input(g, bx, yy, CW - 100, 'Server path', s.srv || '/usr/sap/upload/orders.csv', { ring: lit ? ACC : ring });
    if (lit) E.glow(g, X0 + CW / 2, yy + 36, 260, ACC, 0.12);
    T(g, 'F8 Execute', X0 + CW - 50, y0 + H - 60, 28, { fam: 'ui', wt: 600, align: 'right', color: '#7D8496' });
    // pointer travels to the Server file radio and clicks
    const m = eo(clamp(seg(t, s._click - 0.1, s._click + 0.4))), press = clamp(1 - Math.abs(t - (s._click + 0.45)) / 0.15);
    if (t >= s._click - 0.1 && t < s._stay + 1.2) pointer(g, lerp(X0 + CW - 120, bx + 418, m), lerp(y0 + H - 80, by - 2, m), press);
    g.restore();
    if (bad) pill(g, 'both shown → users fill the wrong one', y0 + H + 40, drop(t, s._both + 0.2, 0.3), { red: true });
    else if (t >= s._stay) pill(g, 'only the field they need', y0 + H + 40, drop(t, s._stay, 0.3), { accent: true });
  },
};
export default { toggle };
