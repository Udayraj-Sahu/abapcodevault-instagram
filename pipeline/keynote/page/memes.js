// memes.js — relatable SAP-developer meme reels (1 Dec, viral-first plan). No voiceover: text + music + sound effects.
// Slide: {"kind": "scene", "scene": "meme", "secs": 9, "top": "When the functional says *small change*", "beats": [...]}
// Each beat appears at "at" seconds after the slide start (default: spaced through the slide) and stays:
//   {"type": "text",   "text": "...", "big": true}                  big centred line (setup / punchline)
//   {"type": "chat",   "from": "Functional", "text": "...", "me": false}   chat bubble (me = right side, lime)
//   {"type": "person", "kind": "dev"|"con", "mood": "neutral|happy|shock|dead|cry|sad|smug|angry|sweat", "name": "Me"}
//   {"type": "screen", "title": "ST22 · Runtime Errors", "lines": ["..."], "status": "error"|"ok"|"warn"}
//   {"type": "stamp",  "text": "PROD"}                                rotated stamp that slams in (punchline)
//   {"type": "vs", "left": {...beat}, "right": {...beat}, "left_label": "DEV", "right_label": "PROD"}  two panels side by side
//   {"type": "counter", "label": "Hours spent", "from": 0, "to": 6}    number rolling up
// Beats stack top to bottom automatically; "y" (screen px) overrides. Keep it to 2-4 beats and one clear punchline.
import { H_ } from './reel.js';
import { sy } from './moments.js';
import { person } from './characters.js';
const { E, T, fitPx, rich, drop, plain, mark, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, rr, rgba, TAU } = E;

const H = { text: 170, chat: 170, person: 600, screen: 360, stamp: 220, vs: 560, counter: 220 };
function bubble(g, x, y, w, b, a) {
  const me = !!b.me, px = 40; g.save(); g.globalAlpha *= clamp(a * 2); g.translate(0, (1 - clamp(a)) * 30);
  const lines = Math.max(1, Math.ceil(H_.measure(g, plain(b.text), px, 600) / (w - 80)));
  const h = 74 + lines * 50, bx = me ? x + CW - w : x;
  E.panel(g, bx, y, w, h, { r: 30, fill: me ? '#1E2A12' : PAL.surf2, stroke: me ? rgba(ACC, 0.5) : PAL.line });
  T(g, plain(b.from || (me ? 'Me' : 'Functional')).toUpperCase(), bx + 34, y + 32, 24, { fam: 'mono', wt: 700, color: me ? ACC : PAL.mute });
  rich(g, b.text, bx + 34, y + 76, px, { wt: 600, maxw: w - 70, lh: 50, maxLines: 4 }); g.restore(); return h;
}
function screen(g, x, y, w, b, a, t, t0) {
  g.save(); g.globalAlpha *= clamp(a * 2); const err = b.status === 'error', warn = b.status === 'warn';
  const sh = err && t - t0 < 0.35 ? Math.sin(t * 90) * 10 * (1 - (t - t0) / 0.35) : 0; g.translate(sh, (1 - clamp(a)) * 30);
  const L = b.lines || [], h = 100 + Math.max(1, L.length) * 64 + 20;
  const c = E.windowBox(g, x, y, w, h, { title: plain(b.title || 'SAP'), app: err ? 1 : 6, bar: 76 });
  if (err || warn) { g.fillStyle = rgba(err ? PAL.red : '#F0C04A', 0.14); rr(g, c[0] + 10, c[1] + 10, c[2] - 20, c[3] - 20, 12); g.fill(); }
  L.forEach((ln, i) => T(g, plain(ln), c[0] + 30, c[1] + 50 + i * 64, fitPx(g, plain(ln), 42, w - 70, 600, 'mono'), { fam: 'mono', wt: 600, color: err && i === 0 ? '#FFB3B5' : PAL.text }));
  g.restore(); return h;
}
function beat(g, b, x, y, w, t, t0, s) {
  const a = drop(t, t0, 0.32); if (a <= 0) return;
  switch (b.type) {
    case 'text': { const px = b.big ? 72 : 56; g.save(); g.globalAlpha *= clamp(a * 2); const sc = lerp(0.85, 1, back(clamp(a), 1.6)); g.translate(540, y + 50); g.scale(sc, sc); g.translate(-540, -(y + 50));
      rich(g, b.text, 540, y + 40, px, { wt: 700, align: 'center', maxw: w, lh: px * 1.15, maxLines: 3 }); g.restore(); break; }
    case 'chat': bubble(g, x, y, Math.min(w, 760), b, a); break;
    case 'person': { const px = b.x ?? 540; person(g, px, y + 250 - (1 - clamp(a)) * 60, b.scale ?? 1.6, b.kind || 'dev', t, { mood: b.mood || 'neutral', label: false, alpha: clamp(a * 2), look: b.look || 0 });
      if (b.name) T(g, plain(b.name), px, y + 540, 40, { wt: 700, align: 'center', color: (b.kind || 'dev') === 'dev' ? ACC : '#9FB4E8', alpha: clamp(a * 2) }); break; }
    case 'screen': screen(g, x, y, w, b, a, t, t0); break;
    case 'stamp': { const k = clamp((t - t0) / 0.22), sc = lerp(2.4, 1, eo(k)); g.save(); g.globalAlpha *= clamp(k * 3); g.translate(540, y + 100); g.rotate(-0.12); g.scale(sc, sc);
      const spx = fitPx(g, plain(b.text).toUpperCase(), 84, 800, 700); const tw = Math.max(320, H_.measure(g, plain(b.text).toUpperCase(), spx, 700) + 90); const red = b.color !== 'accent';
      g.strokeStyle = red ? PAL.red : ACC; g.lineWidth = 9; rr(g, -tw / 2, -70, tw, 140, 18); g.stroke();
      T(g, plain(b.text).toUpperCase(), 0, 4, spx, { wt: 700, align: 'center', color: red ? PAL.red : ACC }); g.restore(); break; }
    case 'vs': { const hw = (w - 30) / 2; [['left', 0], ['right', 1]].forEach(([k, i]) => { const sub = b[k] || {}, px = x + i * (hw + 30), st = t0 + i * (b.gap ?? 0.8);
        const lb = b[k + '_label']; if (lb) T(g, plain(lb), px + hw / 2, y + 20, 40, { wt: 700, align: 'center', color: i ? PAL.red : ACC, alpha: ss(seg(t, st, st + 0.2)) });
        if (sub.type === 'person') { const aa = drop(t, st, 0.32); if (aa > 0) person(g, px + hw / 2, y + 290, 1.05, sub.kind || 'dev', t, { mood: sub.mood, label: false, alpha: clamp(aa * 2) }); }
        else if (sub.type === 'screen') { const aa = drop(t, st, 0.32); if (aa > 0) screen(g, px, y + 70, hw, sub, aa, t, st); }
        else if (sub.type === 'text') { const aa = drop(t, st, 0.32); if (aa > 0) { g.save(); g.globalAlpha *= clamp(aa * 2); rich(g, sub.text, px + hw / 2, y + 200, 48, { wt: 700, align: 'center', maxw: hw - 20, maxLines: 5 }); g.restore(); } } });
      break; }
    case 'counter': { g.save(); g.globalAlpha *= clamp(a * 2); T(g, plain(b.label || ''), 540, y + 20, 36, { wt: 600, align: 'center', color: PAL.dim });
      const v = Math.round(lerp(b.from ?? 0, b.to ?? 10, eo(clamp((t - t0) / (b.dur ?? 1.2))))); T(g, String(v) + (b.unit || ''), 540, y + 120, 120, { wt: 700, fam: 'disp', align: 'center', color: ACC }); g.restore(); break; }
  }
}
export const meme = {
  plan(s) {
    const bs = s.beats || [], n = bs.length, span = Math.max(1, (s.t1 - s.t0) - 1.6);
    s._at = bs.map((b, i) => s.t0 + (b.at ?? (0.5 + (n > 1 ? span * i / (n - 1) * 0.85 : 0)))).map(x => (s.i === 0 && x - s.t0 < 0.2 ? s.t0 - 0.35 : x));   // first-frame rule: beats at 0 are already in place on frame 1
    const sfx = { text: 'pop', chat: 'notify', person: 'pop', screen: 'whoosh', stamp: 'bump', vs: 'whoosh', counter: 'digit' };
    return [['pop', s.t0]].concat(bs.flatMap((b, i) => [[b.type === 'screen' && b.status === 'error' ? 'error' : sfx[b.type] || 'pop', s._at[i]]].concat(b.type === 'stamp' ? [['glitch', s._at[i] + 0.05]] : [])));
  },
  cam(s, t) { const st = (s.beats || []).findIndex(b => b.type === 'stamp'); const u = st >= 0 ? seg(t, s._at[st], s._at[st] + 0.3) : 0;
    return { zoom: lerp(1.0, 1.04, seg(t, s.t0, s.t1)), sx: u > 0 && u < 1 ? Math.sin(t * 90) * 14 * (1 - u) : 0 }; },
  draw(g, s, t) {
    // the setup line at the top, meme-style
    if (s.top) { const a = ss(seg(t, s.t0 - 0.3, s.t0)); g.save(); g.globalAlpha *= a; rich(g, s.top, 540, sy(s, 330), 62, { wt: 700, align: 'center', maxw: CW, lh: 72, maxLines: 3 }); g.restore(); }
    let y = sy(s, s.top ? 330 + Math.min(3, Math.ceil(H_.measure(g, plain(s.top), 62, 700) / CW)) * 72 + 50 : 360);
    (s.beats || []).forEach((b, i) => { const yy = b.y != null ? sy(s, b.y) : y; beat(g, b, X0, yy, CW, t, s._at[i], s); if (b.y == null) y += b.h || H[b.type] || 200; });
    if (s.handle !== false) T(g, '@abapcodevault', 540, sy(s, 1440), 30, { fam: 'mono', wt: 700, align: 'center', color: PAL.mute });
  },
};
export default { meme };
