// "Interviewer asks" format (breakout 6 Dec 2026: o2c-recap-interview, 582 views, 18 saves, 5 shares).
// makeInterview(cfg) builds the six scenes of that reel from data, so follow-ups keep the winning structure:
// hook (question + candidate freezes) · wrong (the short fresher answer struck out + N empty slots) ·
// stepsA / stepsB (metro-line timeline, stations light as spoken) · hire (a real SAP screen that proves the answer) ·
// dev (where the developer fits: pins dropped on the chain). Looks still change per reel via the style pack.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { actor } from '../cast.js';
import { tag, chrome } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, seg, ss, eo, back, rr, rgba, TAU } = E;
const RED = '#FF5A5A';

function bubble(g, x, y, w, h, text, a, tail = 'left', px = 44) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.4);
  g.translate(x + w / 2, y + h); g.scale(k, k); g.translate(-(x + w / 2), -(y + h));
  E.panel(g, x, y, w, h, { r: 28, fill: '#F4F1E8', shadow: 1 }); g.fillStyle = '#F4F1E8'; g.beginPath();
  const tx = tail === 'left' ? x + 70 : x + w - 70; g.moveTo(tx - 22, y + h - 2); g.lineTo(tx + (tail === 'left' ? -30 : 30), y + h + 46); g.lineTo(tx + 22, y + h - 2); g.fill();
  text.split('\n').forEach((l, i, arr) => rich(g, l, x + w / 2, y + h / 2 + (i - (arr.length - 1) / 2) * px * 1.25 + 4, px, { wt: 700, align: 'center', color: '#1A1E28', maxw: w - 50 }));
  g.restore();
}

export function makeInterview(C) {
  const SEED = () => (globalThis.STYLE || {}).cast_seed || C.slug;
  const N = C.steps.length;

  const hook = {
    plan(s) { s._f = Math.max(s.t0 + 0.8, cue(s, C.freezeWord || 'freezes', 0.75, s.t0)); return [['pop', s.t0 + 0.05], ['glitch', s._f]]; },
    draw(g, s, t) {
      rich(g, C.hookText, 540, sy(s, 360), 64, { wt: 800, align: 'center', maxw: CW });
      bubble(g, 80, sy(s, 500), 640, 210, C.question, 1, 'left', 48);
      g.fillStyle = '#3B2F28'; rr(g, 60, sy(s, 1250), 960, 40, 10); g.fill(); g.fillStyle = '#2A211C'; g.fillRect(120, sy(s, 1290), 30, 140); g.fillRect(930, sy(s, 1290), 30, 140);
      actor(g, 260, sy(s, 1040), 1.3, t, 'boss', SEED(), { pose: 'point', mood: 'neutral', label: 'Interviewer', talk: t < s._f - 0.3 });
      const fz = t >= s._f; actor(g, 800, sy(s, 1040), 1.3, t, 'intern', SEED(), { pose: fz ? 'panic' : 'stand', mood: fz ? 'sweat' : 'neutral', label: C.candidate, look: -1 });
      const ta = ss(seg(t, s._f, s._f + 0.3)); if (ta > 0) { g.save(); g.globalAlpha *= ta; E.panel(g, 740, sy(s, 560), 250, 110, { r: 55, fill: '#11141B', stroke: rgba(RED, 0.8) });
        T(g, '⏱ 0:60', 865, sy(s, 617), 46, { wt: 800, fam: 'mono', align: 'center', color: RED }); g.restore(); }
    },
  };

  const wrong = {
    plan(s) { s._t = Math.max(s.t0 + 1, cue(s, C.wrongCue, 0.35, s.t0)); s._v = Math.max(s._t + 0.6, cue(s, C.realCue, 0.6, s._t)); return [['pop', s.t0 + 0.2], ['error', s._t + 0.1], ['snap', s._v]]; },
    draw(g, s, t) {
      rich(g, C.wrongTitle, 540, sy(s, 350), 62, { wt: 800, align: 'center', maxw: CW });
      bubble(g, 110, sy(s, 450), 860, 170, C.wrongAnswer, 1, 'right', 44);
      const k = eo(seg(t, s._t, s._t + 0.4)); if (k > 0) { g.strokeStyle = RED; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(170, sy(s, 535)); g.lineTo(170 + 740 * k, sy(s, 535)); g.stroke(); }
      if (t >= s._t + 0.2) mark(g, 'bad', 540, sy(s, 740), 110 * back(clamp(seg(t, s._t + 0.2, s._t + 0.5)), 1.6), RED);
      const va = ss(seg(t, s._v - 0.1, s._v + 0.3));
      if (va > 0) { g.save(); g.globalAlpha *= va; T(g, 'The real answer:', 540, sy(s, 880), 40, { wt: 700, align: 'center', color: PAL.dim });
        const gap = Math.min(180, 860 / N), x0 = 540 - gap * (N - 1) / 2;
        C.steps.forEach((_, i) => { const a = ss(seg(t, s._v + i * 0.1, s._v + i * 0.1 + 0.25)), x = x0 + i * gap, y = sy(s, 1040);
          g.save(); g.globalAlpha *= a; g.strokeStyle = ACC; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 62 * back(clamp(a), 1.6), 0, TAU); g.stroke();
          T(g, String(i + 1), x, y + 3, 60, { wt: 800, align: 'center', color: ACC }); g.restore(); if (i < N - 1) { g.fillStyle = rgba(ACC, 0.5 * a); g.fillRect(x + 66, y - 3, gap - 132, 6); } });
        T(g, C.realLine, 540, sy(s, 1200), 40, { wt: 700, align: 'center', color: PAL.text }); g.restore(); }
    },
  };

  function line(g, s, t, on) {
    const x = 150, y0 = sy(s, 470), dy = N <= 3 ? 300 : 196;
    g.strokeStyle = rgba(PAL.text, 0.18); g.lineWidth = 10; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + dy * (N - 1)); g.stroke();
    let last = -1; on.forEach((c, i) => { if (t >= c) last = i; });
    if (last >= 0) { const c = on[last], k = last === 0 ? 1 : eo(seg(t, c - 0.35, c)); g.strokeStyle = ACC; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 + dy * Math.max(0, last - 1 + k)); g.stroke(); }
    C.steps.forEach(([tc, name, what], i) => { const y = y0 + dy * i, a = ss(seg(t, on[i], on[i] + 0.35)), lit = a > 0;
      g.fillStyle = lit ? ACC : PAL.surf2; g.beginPath(); g.arc(x, y, 34, 0, TAU); g.fill(); g.strokeStyle = lit ? ACC : rgba(PAL.text, 0.3); g.lineWidth = 5; g.stroke();
      T(g, String(i + 1), x, y + 2, 36, { wt: 800, align: 'center', color: lit ? '#0A0B0F' : PAL.mute });
      if (!lit) { T(g, name, 230, y, 38, { wt: 700, color: PAL.mute }); return; }
      const k = eo(clamp(a)); g.save(); g.globalAlpha *= clamp(a * 2); g.translate((1 - k) * 80, 0);
      E.panel(g, 220, y - 80, 790, 160, { r: 22, fill: PAL.surf2, stroke: rgba(ACC, 0.45) });
      g.fillStyle = rgba(ACC, 0.18); rr(g, 244, y - 62, 190, 54, 12); g.fill(); T(g, tc, 339, y - 34, fitPx(g, tc, 32, 170, 800, 'mono'), { fam: 'mono', wt: 800, align: 'center', color: ACC });
      T(g, name, 454, y - 34, fitPx(g, name, 40, 540, 800), { wt: 800, color: PAL.text });
      T(g, what, 244, y + 38, fitPx(g, what, 30, 750, 600), { wt: 600, color: PAL.dim }); g.restore(); });
  }
  const split = C.split ?? Math.min(2, N);
  const stepsA = {
    plan(s) { s._k = seqCues(s, C.stepCues.slice(0, split), 0.1, 0.7); return s._k.map(c => ['land', c]); },
    draw(g, s, t) { rich(g, C.stepsTitle, 540, sy(s, 350), 62, { wt: 800, align: 'center', maxw: CW }); line(g, s, t, C.steps.map((_, i) => i < split ? s._k[i] : Infinity)); },
  };
  const stepsB = {
    plan(s) { s._k = seqCues(s, C.stepCues.slice(split), 0.05, 0.75); return [...s._k.map(c => ['land', c]), ['ping', s._k[s._k.length - 1] + 0.8]]; },
    cam(s, t) { if (N <= 3) return {}; const k = ss(seg(t, s._k[0] - 0.3, s._k[0] + 0.3)); return { dy: -120 * k }; },
    draw(g, s, t) { rich(g, C.stepsTitle, 540, sy(s, 350), 62, { wt: 800, align: 'center', maxw: CW }); line(g, s, t, C.steps.map((_, i) => i < split ? -1 : s._k[i - split])); },
  };

  const H = C.hire;
  const hire = {
    plan(s) { s._l = Math.max(s.t0 + 0.6, cue(s, H.cues[0], 0.25, s.t0)); s._f = Math.max(s._l + 0.4, cue(s, H.cues[1], 0.45, s._l)); s._p = Math.max(s._f + 0.8, cue(s, H.cues[2], 0.85, s._f));
      return [['pop', s._l], ['whoosh', s._f], ...H.rows.map((_, i) => ['row', s._l + 0.3 + i * (s._p - s._l) / H.rows.length]), ['ping', s._p + 0.2]]; },
    cam(s, t) { const k = ss(seg(t, s._p, s._p + 0.4)); return { zoom: 1 + 0.05 * k, dy: -40 * k }; },
    draw(g, s, t) {
      rich(g, 'The line that gets you *hired*', 540, sy(s, 350), 62, { wt: 800, align: 'center', maxw: CW });
      chip(g, H.chip, X0, sy(s, 440), { px: 30, color: ACC, alpha: ss(seg(t, s._l, s._l + 0.3)), dot: true });
      const W = [X0, sy(s, 500), CW, 150 + H.rows.length * 100], wa = ss(seg(t, s.t0 + 0.05, s.t0 + 0.35)); if (wa <= 0) return;
      g.save(); g.globalAlpha *= wa; chrome(g, ...W, H.title);
      H.rows.forEach(([lv, name, no, st, hot], i) => { const c = s._l + 0.3 + i * (s._p - s._l) / H.rows.length, a = ss(seg(t, c, c + 0.3)); if (a <= 0) return;
        const y = W[1] + 110 + i * 100, x = W[0] + 40 + lv * 46; g.save(); g.globalAlpha *= a;
        if (lv > 0) { g.strokeStyle = '#9AA3B5'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 26, y - 60); g.lineTo(x - 26, y); g.lineTo(x - 6, y); g.stroke(); }
        T(g, name, x, y, fitPx(g, name, 32, 420 - lv * 46, 700), { wt: 700, color: '#1A1E28' });
        T(g, no, W[0] + 500, y, fitPx(g, no, 30, 200, 700, 'mono'), { wt: 700, fam: 'mono', color: '#3B4456' });
        const col = hot === 'bad' ? '#C0392B' : hot ? '#1A7F37' : null; g.fillStyle = col || '#D7F0DD'; rr(g, W[0] + 720, y - 24, 190, 48, 24); g.fill();
        T(g, st, W[0] + 815, y + 1, fitPx(g, st, 26, 170, 700), { wt: 700, align: 'center', color: col ? '#FFFFFF' : '#1A7F37' }); g.restore(); });
      g.restore();
      tag(g, H.tag, 540, sy(s, 1300), ss(seg(t, s._p + 0.2, s._p + 0.5)), 38);
    },
  };

  const D = C.dev;
  const dev = {
    plan(s) { s._k = seqCues(s, D.pins.map(p => p[2]), 0.25, 0.62); s._d = Math.max(s._k[s._k.length - 1] + 0.6, cue(s, D.cue || 'developers', 0.75, s._k[s._k.length - 1])); return [...s._k.map(c => ['land', c]), ['pop', s._d]]; },
    draw(g, s, t) {
      rich(g, 'Where the *developer* fits', 540, sy(s, 350), 64, { wt: 800, align: 'center', maxw: CW });
      const y = sy(s, 820), gap = 820 / (N - 1), xs = C.steps.map((_, i) => 130 + i * gap);
      g.strokeStyle = rgba(ACC, 0.6); g.lineWidth = 8; g.beginPath(); g.moveTo(xs[0], y); g.lineTo(xs[N - 1], y); g.stroke();
      C.steps.forEach(([tc], i) => { g.fillStyle = PAL.surf2; g.beginPath(); g.arc(xs[i], y, 44, 0, TAU); g.fill(); g.strokeStyle = ACC; g.lineWidth = 5; g.stroke();
        T(g, tc, xs[i], y + 86, fitPx(g, tc, 28, Math.min(200, gap - 10), 800, 'mono'), { fam: 'mono', wt: 800, align: 'center', color: PAL.text }); T(g, String(i + 1), xs[i], y + 2, 34, { wt: 800, align: 'center', color: ACC }); });
      D.pins.forEach(([i, l], j) => { const c = s._k[j], a = clamp(seg(t, c - 0.1, c + 0.35)); if (a <= 0) return; const drop = (1 - eo(a)) * -200, x = xs[i], py = y - 150 + drop;
        g.save(); g.globalAlpha *= clamp(a * 3); g.fillStyle = ACC; g.beginPath(); g.moveTo(x, y - 52); g.lineTo(x - 26, py + 40); g.lineTo(x + 26, py + 40); g.fill();
        g.beginPath(); g.arc(x, py + 20, 34, 0, TAU); g.fill(); g.fillStyle = '#0A0B0F'; g.beginPath(); g.arc(x, py + 20, 12, 0, TAU); g.fill();
        const w = H_.measure(g, l, 30, 800) + 34, bx = Math.min(1010 - w, Math.max(70, x - w / 2));
        const ly = py - 64 - (j % 2 ? 62 : 0); E.panel(g, bx, ly, w, 54, { r: 27, fill: '#F4F1E8' }); T(g, l, bx + w / 2, ly + 28, 30, { wt: 800, align: 'center', color: '#1A1E28' }); g.restore(); });
      const da = ss(seg(t, s._d, s._d + 0.3));
      actor(g, 270, sy(s, 1150), 1.15, t, 'dev', SEED(), { pose: da > 0 ? 'point' : 'type', mood: da > 0 ? 'smug' : 'think', label: false, talk: da > 0 });
      actor(g, 820, sy(s, 1150), 1.15, t, 'intern', SEED(), { pose: da > 0 ? 'cheer' : 'stand', mood: da > 0 ? 'happy' : 'think', label: false });
      tag(g, D.tag, 540, sy(s, 1400), da, 38);
    },
  };
  return { hook, wrong, stepsA, stepsB, hire, dev };
}
