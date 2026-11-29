// Custom scene for "GUI_UPLOAD fails in a background job" (30 Nov, 1 PM).
// "nogui": the background job reaches for a file on "your PC" through SAP GUI; the PC is a dashed ghost (no GUI in a job),
// the line snaps and NO_BATCH lands in red. Then the fix: the file moves onto the application server (AL11) and the job reads it.
import { H_ } from '../reel.js';
import { icon } from '../moments.js';
import { head, pill, card, line } from './_kit.js';
const { E, T, fitPx, drop, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rr, rgba, TAU } = E;

const nogui = {
  plan(s) {
    s._reach = Math.max(s.t0 + 0.6, cue(s, s.say_reach || 'reads', 0.1, s.t0));
    s._none = Math.max(s._reach + 0.9, cue(s, s.say_none || 'background', 0.3, s._reach));
    s._err = Math.max(s._none + 0.6, cue(s, s.say_err || 'exception', 0.45, s._none));
    s._fix = Math.max(s._err + 0.8, cue(s, s.say_fix || 'fix', 0.62, s._err));
    s._ok = Math.min(s.t1 - 0.6, Math.max(s._fix + 1.0, cue(s, s.say_ok || 'reads', 0.85, s._fix + 0.3)));
    return [['pop', s.t0 + 0.15], ['draw', s._reach], ['glitch', s._none], ['error', s._err], ['fly', s._fix], ['snap', s._fix + 0.6], ['draw', s._ok], ['ping', s._ok + 0.4]];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 20, w = 400, h = 230, lx = X0, rx = X0 + CW - w, fixed = t >= s._fix;
    // the job (left)
    if (card(g, lx, y0, w, h, drop(t, s.t0 + 0.05, 0.35), { ring: t >= s._ok ? rgba(ACC, 0.85) : null })) {
      icon(g, 'clock', lx + w / 2, y0 + 64, 52, t >= s._ok ? ACC : PAL.dim);
      T(g, s.job || 'ZUPLOAD_ORDERS', lx + w / 2, y0 + 140, fitPx(g, s.job || 'ZUPLOAD_ORDERS', 32, w - 40, 700, 'mono'), { fam: 'mono', wt: 700, align: 'center' });
      T(g, 'background job · 2:00 AM', lx + w / 2, y0 + 190, 26, { fam: 'ui', wt: 500, align: 'center', color: '#C9CEDA' });
      g.restore();
    }
    // the PC (right): solid until "background", then a dashed ghost
    const ghost = t >= s._none, pa = drop(t, s.t0 + 0.25, 0.35) * (fixed ? 1 - clamp(seg(t, s._fix, s._fix + 0.4)) : 1);
    if (pa > 0) {
      g.save(); g.globalAlpha *= clamp(pa * 2) * (ghost ? 0.55 : 1);
      if (!ghost) E.panel(g, rx, y0, w, h, { r: 24, fill: PAL.surf2, shadow: 0.8 });
      else { g.setLineDash([14, 12]); g.strokeStyle = rgba(PAL.red, 0.8); g.lineWidth = 3; rr(g, rx, y0, w, h, 24); g.stroke(); g.setLineDash([]); }
      icon(g, 'user', rx + w / 2, y0 + 64, 52, ghost ? PAL.red : PAL.dim);
      T(g, ghost ? 'no PC, no SAP GUI' : 'your PC · SAP GUI', rx + w / 2, y0 + 140, 30, { fam: 'ui', wt: 700, align: 'center', color: ghost ? '#FFB3B5' : PAL.text });
      T(g, 'C:\\orders.csv', rx + w / 2, y0 + 190, 28, { fam: 'mono', wt: 500, align: 'center', color: '#C9CEDA' });
      g.restore();
    }
    // the reach line
    const ly = y0 + h / 2;
    if (!fixed) {
      const u = seg(t, s._reach, s._reach + 0.5), broken = t >= s._none;
      if (!broken) line(g, lx + w, ly, rx, ly, u, ACC, 5);
      else { const k = 1 - clamp(seg(t, s._none, s._none + 0.3)); line(g, lx + w, ly, lx + w + (rx - lx - w) * 0.45, ly, 1, rgba(PAL.red, 0.4 + 0.6 * k), 5);
        g.save(); g.strokeStyle = PAL.red; g.lineWidth = 5; const cx = (lx + w + rx) / 2, cy = ly; g.beginPath(); g.moveTo(cx - 18, cy - 18); g.lineTo(cx + 18, cy + 18); g.moveTo(cx + 18, cy - 18); g.lineTo(cx - 18, cy + 18); g.stroke(); g.restore(); }
    }
    const by = y0 + h + 50;
    if (t >= s._err && !fixed) pill(g, 'GUI_UPLOAD · exception NO_BATCH', by, drop(t, s._err, 0.3), { red: true, mono: true });
    // the fix: application server card slides in under the job, the file flies into it
    if (fixed) {
      const sy0 = by, sw = CW, sh = 200;
      if (card(g, X0, sy0, sw, sh, drop(t, s._fix, 0.35), { ring: t >= s._ok ? rgba(ACC, 0.85) : null })) {
        icon(g, 'db', X0 + 70, sy0 + 70, 48, ACC);
        T(g, 'Application server · AL11', X0 + 130, sy0 + 70, 34, { fam: 'ui', wt: 700 });
        const fk = eo(clamp(seg(t, s._fix + 0.2, s._fix + 0.8)));
        const fx = lerp(X0 + 400, X0 + 130, fk), fy = 120;
        T(g, '/data/orders.csv', fx, sy0 + fy + 20, 32, { fam: 'mono', wt: 600, color: fk >= 1 ? ACC : PAL.text, alpha: clamp(fk * 2) });
        g.restore();
      }
      line(g, lx + w / 2, y0 + h, lx + w / 2, sy0, seg(t, s._ok, s._ok + 0.4), ACC, 5);
      if (t >= s._ok) { const p = seg(t, s._ok, s._ok + 0.6); if (p < 1) { E.glow(g, lx + w / 2, lerp(sy0, y0 + h, eo(p)), 30, ACC, 0.6); } }
      pill(g, 'OPEN DATASET · the job reads it', sy0 + sh + 40, drop(t, s._ok + 0.2, 0.3), { accent: true, mono: true });
    }
  },
};
export default { nogui };
