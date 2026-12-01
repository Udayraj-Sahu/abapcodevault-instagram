// Viral-style test (1 Dec): "How S/4HANA changed every ABAP developer's job" — series 1 of 5.
// Big simple objects, two recurring characters (Developer, Consultant), one before -> after payoff per scene.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
const { E, T, fitPx, rich, drop, plain, mark, cue, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, eio, back, hash, TAU, rr, rgba, font } = E;

import { person } from '../characters.js';
export { person };
// small "who is this about" badge at the top of each scene (the character + name)
function who(g, s, t, kind = 'dev') {
  const a = ss(seg(t, s.t0 - 0.1, s.t0 + 0.2)); if (a <= 0) return;
  person(g, 140, sy(s, 330), 0.42, kind, t, { label: false, alpha: a });
  T(g, kind === 'dev' ? 'Developer' : 'Consultant', 210, sy(s, 318), 44, { wt: 700, color: ACC, alpha: a });
}
function cross(g, r, u) {               // a red X drawn over a "before" object
  if (u <= 0) return; g.save(); g.strokeStyle = rgba(PAL.red, 0.9); g.lineWidth = 10; g.lineCap = 'round';
  const k1 = eo(clamp(u * 2)), k2 = eo(clamp(u * 2 - 1));
  g.beginPath(); g.moveTo(r[0], r[1]); g.lineTo(r[0] + r[2] * k1, r[1] + r[3] * k1); g.stroke();
  if (k2 > 0) { g.beginPath(); g.moveTo(r[0] + r[2], r[1]); g.lineTo(r[0] + r[2] - r[2] * k2, r[1] + r[3] * k2); g.stroke(); }
  g.restore();
}
function box(g, r, title, o = {}) {      // a big simple labelled block
  const { accent = false, glow = 0, color = PAL.text, px = 46 } = o;
  const p = new Path2D(); p.roundRect(...r, 26); E.litShape(g, p, { accent, glowR: glow, bbox: r });
  if (title) T(g, title, r[0] + r[2] / 2, r[1] + 56, fitPx(g, title, px, r[2] - 40, 700), { wt: 700, align: 'center', color: accent ? '#0A0B0F' : color });
}
const sx = v => v;

// 1 · hook: S/4HANA platform, the two characters land on it
const duo = {
  plan(s) { s._p = s.t0 - 0.3; s._d = s.t0 - 0.2; s._c = s.t0 - 0.05; s._w = cue(s, 'developer', 0.5, s.t0); return [['land', s._p], ['pop', s._d], ['pop', s._c], ['glint', s._w]]; },
  cam(s, t) { return { zoom: lerp(1.12, 1.0, eo(seg(t, s.t0, s.t0 + 1.2))) }; },
  draw(g, s, t) {
    const pa = drop(t, s._p, 0.35); if (pa > 0) {
      const y = sy(s, 1180); g.save(); g.globalAlpha *= clamp(pa * 2); g.translate(0, (1 - pa) * 120);
      const p = new Path2D(); p.roundRect(X0 + 40, y, CW - 80, 110, 30); E.litShape(g, p, { accent: true, glowR: 50, bbox: [X0 + 40, y, CW - 80, 110] });
      T(g, 'S/4HANA', 540, y + 57, 64, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore();
      // roof lines
      const rp = eo(seg(t, s._p + 0.2, s._p + 0.7)); g.save(); g.strokeStyle = rgba(ACC, 0.7); g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(X0 + 60, sy(s, 560)); g.lineTo(lerp(X0 + 60, 540, rp), lerp(sy(s, 560), sy(s, 420), rp)); g.lineTo(lerp(540, CW + X0 - 60, rp), lerp(sy(s, 420), sy(s, 560), rp)); g.stroke();
      g.globalAlpha *= 0.35; g.beginPath(); g.moveTo(X0 + 60, sy(s, 560)); g.lineTo(X0 + 60, lerp(sy(s, 560), sy(s, 1180), rp)); g.moveTo(CW + X0 - 60, sy(s, 560)); g.lineTo(CW + X0 - 60, lerp(sy(s, 560), sy(s, 1180), rp)); g.stroke(); g.restore(); }
    const d = drop(t, s._d, 0.4), c = drop(t, s._c, 0.4);
    if (d > 0) person(g, 330, sy(s, 820) - (1 - d) * 400, 1.25, 'dev', t, { wave: t > s._w ? ss(seg(t, s._w, s._w + 0.3)) * (1 - ss(seg(t, s._w + 1.2, s._w + 1.5))) : 0, look: 1, alpha: clamp(d * 2), happy: 1 });
    if (c > 0) person(g, 750, sy(s, 820) - (1 - c) * 400, 1.25, 'con', t, { look: -1, alpha: clamp(c * 2) });
  },
};

// 2 · before: rows stream from the database into ABAP, a loop spins, a pile grows. after: HANA sums in memory, only one number travels
const pushdown = {
  plan(s) { s._x = Math.max(s.t0 + 2.2, cue(s, 'now', 0.5, s.t0)); s._r = s._x + 0.9; return [['whoosh', s.t0 + 0.1], ['error', s._x - 0.35], ['press', s._x + 0.25], ['notify', s._r]]; },
  draw(g, s, t) {
    who(g, s, t);
    const AB = [X0 + 170, sy(s, 470), CW - 340, 260], DB = [X0 + 170, sy(s, 1060), CW - 340, 200];
    const before = 1 - ss(seg(t, s._x, s._x + 0.4));
    // ABAP box with a spinning loop and a growing pile
    box(g, AB, 'ABAP');
    if (before > 0.01) { g.save(); g.globalAlpha *= before;
      g.strokeStyle = PAL.text; g.lineWidth = 8; g.lineCap = 'round'; const a0 = t * 7; g.beginPath(); g.arc(AB[0] + 120, AB[1] + 160, 46, a0, a0 + 4.6); g.stroke();
      const n = Math.floor(clamp((t - s.t0) / (s._x - s.t0)) * 24); for (let i = 0; i < n; i++) { g.fillStyle = 'rgba(232,234,240,.85)'; rr(g, AB[0] + 220 + (i % 8) * 38, AB[1] + 200 - Math.floor(i / 8) * 26, 32, 20, 4); g.fill(); }
      // rows flying up from the database
      for (let k = 0; k < 6; k++) { const ph = ((t - s.t0) * 1.6 + k / 6) % 1; if (t < s.t0 + 0.2) continue;
        g.fillStyle = `rgba(232,234,240,${0.9 * Math.sin(ph * Math.PI)})`; rr(g, 520 + Math.sin(k * 2.1) * 40, lerp(DB[1] - 10, AB[1] + AB[3] + 10, ph), 40, 22, 4); g.fill(); }
      g.restore(); }
    g.save(); g.globalAlpha *= 1 - ss(seg(t, s._r, s._r + 0.4)); cross(g, [AB[0] + 50, AB[1] + 90, AB[2] - 100, AB[3] - 110], seg(t, s._x - 0.4, s._x)); g.restore();
    // database becomes HANA, in memory, sigma
    const hu = ss(seg(t, s._x, s._x + 0.4));
    box(g, DB, hu > 0.5 ? 'HANA · in memory' : 'Database', { accent: hu > 0.5, glow: 40 * hu });
    if (hu > 0) { const sp = back(seg(t, s._x + 0.25, s._x + 0.6), 1.6); g.save(); g.translate(540, DB[1] + 140); g.scale(sp, sp);
      T(g, 'Σ', 0, 0, 80, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore(); }
    // one result flies up
    const pr = seg(t, s._r, s._r + 0.5); if (pr > 0) { const y = lerp(DB[1] - 30, AB[1] + 140, eio(pr));
      const p = new Path2D(); p.roundRect(390, y - 50, 300, 100, 50); E.litShape(g, p, { accent: true, glowR: 40, bbox: [390, y - 50, 300, 100] });
      T(g, '1,284,900', 540, y + 1, 46, { fam: 'mono', wt: 700, align: 'center', color: '#0A0B0F' }); }
  },
};

// 3 · reports: an SE38 + ALV window collapses, a CDS view card types in, a Fiori tile pops out of it
const report = {
  plan(s) { s._x = Math.max(s.t0 + 1.8, cue(s, 'now', 0.45, s.t0)); s._f = Math.max(s._x + 1.0, cue(s, 'fiori', 0.8, s._x)); return [['pop', s.t0 + 0.1], ['crt', s._x - 0.1], ['key', s._x + 0.2], ['key', s._x + 0.4], ['key', s._x + 0.6], ['snap', s._f]]; },
  draw(g, s, t) {
    who(g, s, t);
    const R = [X0 + 60, sy(s, 470), CW - 120, 420];
    const a = drop(t, s.t0 + 0.05, 0.3), out = seg(t, s._x - 0.1, s._x + 0.2);
    if (out < 1 && a > 0) { g.save(); g.globalAlpha *= clamp(a * 2); const cx = 540, cy = R[1] + R[3] / 2; g.translate(cx, cy); g.scale(1, 1 - eo(out)); g.translate(-cx, -cy);
      const c = E.windowBox(g, ...R, { title: 'SE38 · ZREPORT_SALES', app: 6, bar: 70 });
      for (let r = 0; r < 5; r++) for (let k = 0; k < 4; k++) { g.fillStyle = r === 0 ? 'rgba(232,234,240,.25)' : 'rgba(232,234,240,.08)'; rr(g, c[0] + 24 + k * 205, c[1] + 24 + r * 60, 190, 46, 6); g.fill(); }
      T(g, 'ALV', R[0] + R[2] - 90, R[1] + 35, 30, { fam: 'mono', wt: 700, color: PAL.mute }); g.restore(); }
    if (t >= s._x) { const p = drop(t, s._x, 0.3); g.save(); g.globalAlpha *= clamp(p * 2);
      const C = [X0 + 60, sy(s, 470), CW - 120, 300]; const pth = new Path2D(); pth.roundRect(...C, 26); E.litShape(g, pth, { bbox: C });
      g.strokeStyle = rgba(ACC, 0.7); g.lineWidth = 3; g.stroke(pth);
      T(g, 'CDS VIEW', C[0] + 40, C[1] + 50, 28, { fam: 'mono', wt: 700, color: ACC });
      const code = ['define view entity ZI_Sales', '  as select from I_SalesOrder'];
      const sh = clamp((t - s._x - 0.15) / 0.9); let n = Math.round((code[0].length + code[1].length) * sh);
      code.forEach((ln, i) => { const k = Math.max(0, Math.min(ln.length, n)); n -= ln.length; T(g, ln.slice(0, k), C[0] + 40, C[1] + 130 + i * 62, 36, { fam: 'mono', wt: 600 }); });
      g.restore();
      const f = drop(t, s._f, 0.4); if (f > 0) { const F = [340, sy(s, 860), 400, 330]; g.save(); g.globalAlpha *= clamp(f * 2);
        g.translate(540, F[1] + F[3] / 2); g.scale(lerp(0.5, 1, f), lerp(0.5, 1, f)); g.translate(-540, -(F[1] + F[3] / 2));
        g.fillStyle = '#F4F6FA'; rr(g, ...F, 26); g.fill(); g.fillStyle = '#0A6ED1'; rr(g, F[0], F[1], F[2], 70, 26); g.fill(); g.fillRect(F[0], F[1] + 40, F[2], 30);
        T(g, 'Fiori', F[0] + 30, F[1] + 36, 32, { wt: 700, color: '#FFFFFF' });
        T(g, 'Sales Orders', F[0] + 30, F[1] + 130, 40, { wt: 700, color: '#1A1C22' });
        g.fillStyle = '#0A6ED1'; [0.5, 0.8, 0.35, 0.95, 0.6].forEach((h, k) => rr(g, F[0] + 40 + k * 66, F[1] + 300 - 120 * h, 44, 120 * h, 6) || g.fill()); g.restore(); } }
  },
};

// 4 · tools: an SE80 window gets crossed out, an Eclipse (ADT) window slides in; the CDS card can only live there
const ide = {
  plan(s) { s._x = Math.max(s.t0 + 1.5, cue(s, 'now', 0.4, s.t0)); s._o = Math.max(s._x + 0.8, cue(s, 'only', 0.7, s._x)); return [['pop', s.t0 + 0.1], ['error', s._x - 0.3], ['whoosh', s._x], ['press', s._o]]; },
  draw(g, s, t) {
    who(g, s, t);
    const A = [X0, sy(s, 480), CW, 300], B = [X0, sy(s, 860), CW, 430];
    const a = drop(t, s.t0 + 0.05, 0.3); g.save(); g.globalAlpha *= clamp(a * 2) * (1 - 0.6 * ss(seg(t, s._x, s._x + 0.4)));
    const c = E.windowBox(g, ...A, { title: 'SE80 · Object Navigator', app: 6, bar: 70 });
    ['Package', 'Program', 'Function group', 'Class'].forEach((x, i) => T(g, '▸ ' + x, c[0] + 30, c[1] + 36 + i * 50, 32, { fam: 'mono', color: PAL.dim })); g.restore();
    cross(g, [A[0] + 30, A[1] + 30, A[2] - 60, A[3] - 60], seg(t, s._x - 0.35, s._x));
    const b = drop(t, s._x, 0.4); if (b > 0) { g.save(); g.globalAlpha *= clamp(b * 2); g.translate((1 - b) * 600, 0);
      const c2 = E.windowBox(g, ...B, { title: 'Eclipse · ABAP Development Tools', app: 3, bar: 70 });
      g.fillStyle = 'rgba(255,255,255,.04)'; rr(g, c2[0] + 16, c2[1] + 16, 260, c2[3] - 32, 12); g.fill();
      ['ZI_Sales', 'ZC_Sales', 'ZBP_Sales'].forEach((x, i) => T(g, x, c2[0] + 36, c2[1] + 50 + i * 50, 28, { fam: 'mono', color: i === 0 ? ACC : PAL.dim }));
      const o = ss(seg(t, s._o, s._o + 0.3)); const r = [c2[0] + 300, c2[1] + 30, c2[2] - 330, 140];
      const p = new Path2D(); p.roundRect(...r, 20); E.litShape(g, p, { accent: o > 0.5, glowR: 30 * o, bbox: r });
      T(g, 'define view entity', r[0] + 30, r[1] + 70, 34, { fam: 'mono', wt: 700, color: o > 0.5 ? '#0A0B0F' : PAL.text });
      if (o > 0) { g.save(); g.globalAlpha *= o; T(g, 'CDS: only in ADT', c2[0] + 300, c2[1] + 250, 40, { wt: 700, color: ACC }); g.restore(); }
      g.restore(); }
  },
};

// 5 · clean core: a big SAP core block with a lock; a hand-edit bounces off; extension blocks snap around it on released APIs
const core = {
  plan(s) { s._b = Math.max(s.t0 + 1.0, cue(s, 'instead', 0.25, s.t0) + 0.6); s._e = Math.max(s._b + 0.7, cue(s, 'around', 0.55, s._b)); s._c = Math.max(s._e + 0.8, cue(s, 'clean', 0.85, s._e));
    return [['land', s.t0 + 0.1], ['bump', s._b], ['snap', s._e], ['snap', s._e + 0.2], ['snap', s._e + 0.4], ['glint', s._c]]; },
  cam(s, t) { const u = seg(t, s._b, s._b + 0.25); return { sx: u > 0 && u < 1 ? Math.sin(t * 90) * 8 * (1 - u) : 0 }; },
  draw(g, s, t) {
    who(g, s, t);
    const C = [330, sy(s, 640), 420, 420], cx = 540, cy = C[1] + 210;
    const a = drop(t, s.t0 + 0.1, 0.4); if (a <= 0) return;
    g.save(); g.globalAlpha *= clamp(a * 2); g.translate(cx, cy); g.scale(lerp(0.6, 1, a), lerp(0.6, 1, a)); g.translate(-cx, -cy);
    const p = new Path2D(); p.roundRect(...C, 34); E.litShape(g, p, { bbox: C, glowR: 0 }); g.strokeStyle = 'rgba(232,234,240,.4)'; g.lineWidth = 3; g.stroke(p);
    T(g, 'SAP core', cx, cy - 20, 60, { wt: 700, align: 'center' }); H_.padlock(g, cx, cy + 60, 70, PAL.dim); g.restore();
    // a pencil (modification) flies in and bounces off
    const pb = seg(t, s.t0 + 0.4, s._b), bk = seg(t, s._b, s._b + 0.5);
    if (t < s._b + 0.6 && t > s.t0 + 0.4) { const x = lerp(-80, C[0] - 50, eio(pb)) - 220 * eo(bk), y = cy - 140 - 120 * Math.sin(bk * Math.PI);
      g.save(); g.translate(x, y); g.rotate(-0.7 - bk * 2); g.fillStyle = '#F0C04A'; rr(g, -14, -80, 28, 120, 6); g.fill(); g.fillStyle = '#E9D7C5'; g.beginPath(); g.moveTo(-14, 40); g.lineTo(14, 40); g.lineTo(0, 70); g.fill(); g.restore();
      if (bk > 0) T(g, 'no modifications', cx, C[1] - 40, 38, { wt: 700, color: PAL.red, align: 'center', alpha: 1 - bk }); }
    // extensions snap around
    [[C[0] - 230, cy - 90], [C[0] + C[2] + 30, cy - 90], [cx - 100, C[1] + C[3] + 40]].forEach(([x, y], i) => { const e = drop(t, s._e + i * 0.2, 0.3); if (e <= 0) return;
      const r = [x, y, 200, 180]; g.save(); g.globalAlpha *= clamp(e * 2); g.translate((1 - e) * (i === 0 ? -200 : i === 1 ? 200 : 0), (1 - e) * (i === 2 ? 200 : 0));
      const q = new Path2D(); q.roundRect(...r, 24); E.litShape(g, q, { accent: true, glowR: 24, bbox: r });
      T(g, ['Extension', 'Extension', 'Extension'][i], x + 100, y + 76, 30, { wt: 700, color: '#0A0B0F', align: 'center' });
      T(g, 'released API', x + 100, y + 120, 24, { fam: 'mono', wt: 700, color: 'rgba(10,11,15,.7)', align: 'center' }); g.restore(); });
    const cl = ss(seg(t, s._c, s._c + 0.4)); if (cl > 0) T(g, 'clean core', cx, sy(s, 1400), 56, { wt: 700, color: ACC, align: 'center', alpha: cl });
  },
};

// 6 · debate: the two characters, a dashed line between them gets thinner; two answer pills
const debate = {
  plan(s) { s._l = s.t0 + 0.3; s._q = Math.max(s.t0 + 2, cue(s, 'which', 0.6, s.t0)); return [['pop', s.t0 + 0.1], ['draw', s._l], ['row', s._q], ['row', s._q + 0.25]]; },
  draw(g, s, t) {
    const a = drop(t, s.t0 + 0.05, 0.35);
    person(g, 280, sy(s, 640), 1.15, 'dev', t, { label: false, alpha: clamp(a * 2), look: 1 });
    person(g, 800, sy(s, 640), 1.15, 'con', t, { label: false, alpha: clamp(a * 2), look: -1 });
    T(g, plain(s.left || 'Classic ABAP'), 280, sy(s, 900), 38, { wt: 700, align: 'center', color: PAL.text, alpha: a });
    T(g, plain(s.right || 'CDS · RAP'), 800, sy(s, 900), 38, { wt: 700, align: 'center', color: ACC, alpha: a });
    // the line between them gets thinner and the two step closer
    const thin = seg(t, s._l, s.t1 - 0.4); g.save(); g.strokeStyle = rgba(ACC, 0.8); g.lineWidth = lerp(10, 1.5, thin); g.setLineDash([22, 16]);
    g.beginPath(); g.moveTo(540, sy(s, 420)); g.lineTo(540, lerp(sy(s, 420), sy(s, 960), eo(seg(t, s._l, s._l + 0.6)))); g.stroke(); g.restore();
    (s.answers || ['Comment CLASSIC', 'Comment CDS']).forEach((x, i) => { const p = drop(t, s._q + i * 0.25, 0.3); if (p <= 0) return; const y = sy(s, 1060 + i * 130);
      g.save(); g.globalAlpha *= clamp(p * 2); const r = [X0 + 100, y, CW - 200, 104]; const q = new Path2D(); q.roundRect(...r, 52);
      E.litShape(g, q, { accent: i === 1, glowR: i === 1 ? 30 : 0, bbox: r });
      T(g, x, 540, y + 53, 42, { wt: 700, align: 'center', color: i === 1 ? '#0A0B0F' : PAL.text }); g.restore(); });
  },
};

// 7 · series card: brand, dots, follow for the next part
export { cross, who, box };
const series = {
  plan(s) { s._d = s.t0 + 0.3; s._f = s.t0 + 1.1; return [['whoosh', s.t0], ...[0, 1, 2, 3, 4].map(i => ['tick', s._d + i * 0.12]), ['press', s._f]]; },
  cam(s, t) { return { zoom: lerp(0.95, 1.0, eo(seg(t, s.t0, s.t0 + 0.8))) }; },
  draw(g, s, t) {
    const a = ss(seg(t, s.t0, s.t0 + 0.3));
    T(g, '@abapcodevault', 540, sy(s, 600), 72, { wt: 700, align: 'center', color: ACC, alpha: a });
    T(g, plain(s.sub || 'ABAP, explained simply'), 540, sy(s, 690), 40, { wt: 500, align: 'center', color: PAL.dim, alpha: a });
    const n = s.total || 5, k = s.part || 1;
    for (let i = 0; i < n; i++) { const p = drop(t, s._d + i * 0.12, 0.25); if (p <= 0) continue; const x = 540 + (i - (n - 1) / 2) * 90, y = sy(s, 840);
      g.save(); g.translate(x, y); g.scale(p, p); g.beginPath(); g.arc(0, 0, 26, 0, TAU);
      if (i < k) { E.glow(g, 0, 0, 50, ACC, 0.5); g.fillStyle = ACC; g.fill(); } else { g.strokeStyle = 'rgba(232,234,240,.35)'; g.lineWidth = 4; g.stroke(); } g.restore(); }
    T(g, plain(s.name || 'S/4HANA for ABAP developers'), 540, sy(s, 930), 40, { wt: 700, align: 'center', alpha: ss(seg(t, s._d + 0.5, s._d + 0.8)) });
    const f = drop(t, s._f, 0.35); if (f > 0) { const r = [240, sy(s, 1050), 600, 120]; g.save(); g.globalAlpha *= clamp(f * 2);
      g.translate(540, r[1] + 60); g.scale(lerp(0.6, 1, f), lerp(0.6, 1, f)); g.translate(-540, -(r[1] + 60));
      const q = new Path2D(); q.roundRect(...r, 60); E.litShape(g, q, { accent: true, glowR: 44, bbox: r });
      T(g, `Follow for part ${k + 1}`, 540, r[1] + 62, 50, { wt: 700, align: 'center', color: '#0A0B0F' }); g.restore(); }
  },
};
export default { duo, pushdown, report, ide, core, debate, series };
