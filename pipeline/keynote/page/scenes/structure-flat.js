// Custom scene for "Structures & table types part 7 · Flat structures" (1 Dec, backup run).
// "ruler": ZS_ADDRESS's four CHAR fields drop as fixed-width blocks onto a length ruler (60 · 40 · 10 · 3) on their
// spoken names; the total "113 characters" locks in; then a STRING block tries to join, its width keeps growing
// and the ruler can't measure it ("? length" → not flat).
import { H_ } from '../reel.js';
import { head, pill } from './_kit.js';
const { E, T, fitPx, drop, seqCues, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, eo, rr, rgba } = E;

const ruler = {
  plan(s) {
    const F = s.blocks || [];
    s._c = s.instant ? F.map((f, i) => s.t0 + 0.1 + i * 0.08) : seqCues(s, F.map(f => f.say), 0.15, 0.6);
    const last = s._c[s._c.length - 1] || s.t0;
    s._tot = s.instant ? s.t0 + 0.5 : Math.max(last + 0.7, cue(s, s.say_total || 'whole', 0.75, last));
    s._str = s.say_string ? Math.min(s.t1 - 0.9, Math.max(s._tot + 0.9, cue(s, s.say_string, 0.9, s._tot))) : s.t1 + 9;
    return [['pop', s.t0 + 0.15], ...s._c.map(c => ['land', c]), ['snap', s._tot], ['ping', s._tot + 0.3], ...(s.say_string ? [['glitch', s._str + 0.4]] : [])];
  },
  draw(g, s, t) {
    const y0 = head(g, s, t) + 30, F = s.blocks || [];
    const total = F.reduce((a, f) => a + f.len, 0), scale = (CW - 20) / Math.max(total, 1);
    // ruler axis
    const ry = y0 + 230, ra = drop(t, s.t0 + 0.05, 0.35);
    if (ra > 0) {
      g.save(); g.globalAlpha *= clamp(ra * 2); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(X0, ry, CW, 3);
      for (let v = 0; v <= total; v += 10) { const x = X0 + v * scale; g.fillRect(x, ry, 2, v % 50 === 0 ? 26 : 14); if (v % 50 === 0) T(g, String(v), x, ry + 50, 24, { fam: 'mono', wt: 500, align: 'center', color: '#7D8496' }); }
      g.restore();
    }
    let acc = 0, nn = F.filter(f => f.len * scale <= 90).length, ni = 0;
    F.forEach((f, i) => {
      const c = s._c[i], w = f.len * scale, x = X0 + acc * scale; acc += f.len;
      const k = eo(clamp(seg(t, c, c + 0.35))); if (t < c) return;
      const y = lerp(y0 - 40, y0 + 70, k), hot = t >= s._tot;
      g.save(); g.globalAlpha *= clamp(k * 3);
      const p = new Path2D(); p.roundRect(x + 2, y, w - 4, 140, 12);
      if (hot) E.litShape(g, p, { accent: true, glowR: 16, bbox: [x, y, w, 140] }); else { g.fillStyle = PAL.surf3; g.fill(p); g.strokeStyle = rgba(ACC, 0.7); g.lineWidth = 2; g.stroke(p); }
      const col = hot ? '#0A0B0F' : PAL.text;
      if (w > 90) T(g, f.name, x + w / 2, y + 48, fitPx(g, f.name, 28, w - 20, 700, 'mono'), { fam: 'mono', wt: 700, align: 'center', color: col });
      T(g, String(f.len), x + w / 2, y + (w > 90 ? 100 : 70), w > 90 ? 34 : 26, { fam: 'mono', wt: 700, align: 'center', color: col });
      g.restore();
      if (w <= 90) { const ly = y - 26 - (nn - 1 - ni) * 32; ni++; if (k >= 1) T(g, f.name, x + w, ly, 24, { fam: 'mono', wt: 600, align: 'right', color: '#C9CEDA' }); }
    });
    if (t >= s._tot) pill(g, `${s.structure || 'ZS_ADDRESS'} = always ${total} characters`, ry + 110, drop(t, s._tot, 0.3), { accent: t < s._str, mono: true });
    // the STRING block that never stops growing
    if (t >= s._str) {
      const u = t - s._str, w = Math.min(CW, 560 + u * 160), y = ry + 260;
      g.save(); g.globalAlpha *= clamp(u * 3);
      g.setLineDash([14, 10]); g.strokeStyle = rgba(PAL.red, 0.9); g.lineWidth = 3; rr(g, X0, y, w, 110, 12); g.stroke(); g.setLineDash([]);
      g.fillStyle = rgba(PAL.red, 0.08); rr(g, X0, y, w, 110, 12); g.fill();
      T(g, 'REMARK · STRING', X0 + 30, y + 56, 30, { fam: 'mono', wt: 700, color: '#FFB3B5' });
      T(g, '? length', X0 + w - 30, y + 56, 30, { fam: 'mono', wt: 700, align: 'right', color: '#FFB3B5' });
      g.restore();
      pill(g, 'grows as you fill it → not flat', y + 150, drop(t, s._str + 0.5, 0.3), { red: true });
    }
  },
};
export default { ruler };
