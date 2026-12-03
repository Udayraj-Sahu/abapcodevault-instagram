// sap_story · Order to Cash, episode 4: "One click moves stock and money inside SAP." (post goods issue, VL02N).
// Scenes: hook (the button + truck) · vl02n (delivery 80001234, picked, click Post Goods Issue) · stock (movement
// type 601, 5,000 → 3,000) · money (Dr cost of goods sold / Cr inventory, posted by itself) · did (4 ticks) ·
// built (the custom check that blocks goods issue without a vehicle number).
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
import { tag, win, journal, ticks, button, pointer, builtBubble, bucket, truck, chrome } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, rr, rgba } = E;

// ───────── 1. hook ─────────
const hook = {
  plan(s) { s._q = Math.max(s.t0 + 1.0, cue(s, 'buckets', 0.4, s.t0)); s._m = Math.max(s._q + 0.4, cue(s, 'money', 0.75, s._q)); return [['press', s.t0 + 0.35], ['pop', s._q], ['ping', s._m]]; },
  draw(g, s, t) {
    rich(g, '*One click.*', 540, sy(s, 345), 92, { wt: 800, align: 'center', maxw: CW });
    rich(g, '2,000 buckets *move.*', 540, sy(s, 450), 70, { wt: 700, align: 'center', maxw: CW });
    const pr = clamp(1 - Math.abs(t - (s.t0 + 0.4)) / 0.25);
    button(g, 200, sy(s, 540), 680, 120, 'Post Goods Issue', pr, 1);
    pointer(g, 760 - 40 * ss(seg(t, s.t0 - 0.3, s.t0 + 0.3)), sy(s, 610), 1);
    // stock counter + money chip
    const ka = ss(seg(t, s._q, s._q + 0.6)), n = Math.round(lerp(5000, 3000, ka)).toLocaleString('en-US');
    E.panel(g, X0, sy(s, 720), 440, 170, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.5) });
    bucket(g, X0 + 70, sy(s, 805), 1.0);
    T(g, 'Stock', X0 + 130, sy(s, 765), 30, { wt: 600, color: PAL.dim }); T(g, n, X0 + 130, sy(s, 835), 60, { wt: 800, fam: 'mono', color: ka > 0 ? '#FF8A8A' : PAL.text });
    const ma = ss(seg(t, s._m, s._m + 0.4));
    E.panel(g, X0 + 500, sy(s, 720), 440, 170, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.5) });
    T(g, 'Accounting', X0 + 540, sy(s, 765), 30, { wt: 600, color: PAL.dim });
    T(g, ma > 0 ? '₹39,50,000' : '—', X0 + 540, sy(s, 835), 54, { wt: 800, fam: 'mono', color: ma > 0 ? ACC : PAL.mute });
    person(g, 280, sy(s, 1090), 1.1, 'con', t, { mood: 'neutral', label: false });
    T(g, 'Warehouse', 280, sy(s, 1290), 32, { wt: 700, align: 'center', color: '#9FB4E8' });
    person(g, 760, sy(s, 1090), 1.1, 'dev', t, { mood: 'smug', label: false, look: -1 });
    T(g, 'Developer', 760, sy(s, 1290), 32, { wt: 700, align: 'center', color: ACC });
    tag(g, 'What happens inside SAP', 540, sy(s, 1385), ss(seg(t, s._m + 0.2, s._m + 0.5)), 36);
  },
};

// ───────── 2. VL02N: delivery, picked, the button ─────────
const vl02n = {
  plan(s) { s._d = Math.max(s.t0 + 0.6, cue(s, 'delivery', 0.3, s.t0)); s._p = Math.max(s._d + 0.8, cue(s, 'picked', 0.55, s._d)); s._b = Math.max(s._p + 0.8, cue(s, 'post', 0.8, s._p));
    return [['key', s._d], ['tick', s._p], ['press', s._b], ['whoosh', s._b + 0.5]]; },
  draw(g, s, t) {
    rich(g, '*VL02N* = change delivery', 540, sy(s, 345), 64, { wt: 700, align: 'center', maxw: CW });
    const f = seg(t, s._d, s._d + 0.5);
    win(g, X0, sy(s, 420), CW, 420, 'Change Outbound Delivery', [['Outbound Delivery', '80001234', f, t >= s._d && t < s._p], ['Picking Status', 'C  Fully picked', t >= s._p ? 1 : 0, t >= s._p && t < s._b]],
      { status: t >= s._b + 0.3 ? 'Goods issue posted · delivery 80001234' : '', statusA: ss(seg(t, s._b + 0.3, s._b + 0.6)) });
    const pr = clamp(1 - Math.abs(t - s._b) / 0.25);
    button(g, 200, sy(s, 880), 680, 110, 'Post Goods Issue', pr, t >= s._p - 0.2 ? 1 : 0.3);
    pointer(g, lerp(900, 700, ss(seg(t, s._p, s._b))), lerp(sy(s, 1100), sy(s, 945), ss(seg(t, s._p, s._b))), ss(seg(t, s._p - 0.3, s._p)));
    const k = eo(seg(t, s._b + 0.4, s._b + 2.0));
    truck(g, 330 + k * 560, sy(s, 1240), 1.1, 1 - clamp((k - 0.8) * 5));
    T(g, 'BM-INDORE', 330 + k * 560 - 40, sy(s, 1310), 26, { wt: 700, align: 'center', fam: 'mono', color: PAL.dim, alpha: 1 - clamp((k - 0.8) * 5) });
  },
};

// ───────── 3. stock: movement type 601 ─────────
const stock = {
  plan(s) { s._mv = Math.max(s.t0 + 0.5, cue(s, 'movement', 0.2, s.t0)); s._out = Math.max(s._mv + 0.8, cue(s, 'out', 0.45, s._mv)); s._dr = Math.max(s._out + 0.8, cue(s, 'drops', 0.72, s._out));
    return [['pop', s._mv], ['fly', s._out], ['digit', s._dr], ['digit', s._dr + 0.4], ['land', s._dr + 0.9]]; },
  draw(g, s, t) {
    rich(g, 'First, the *stock*', 540, sy(s, 345), 70, { wt: 700, align: 'center', maxw: CW });
    // material document card
    const C = [X0, sy(s, 430), CW, 250]; chrome(g, ...C, 'Material Document 4900005678');
    const ma = ss(seg(t, s._mv, s._mv + 0.3));
    g.save(); g.globalAlpha *= ma;
    T(g, 'Movement type', C[0] + 30, C[1] + 115, 28, { wt: 600, color: '#5A6274' }); T(g, '601', C[0] + 30, C[1] + 180, 64, { wt: 800, fam: 'mono', color: '#1A1E28' });
    T(g, '= goods issue for a delivery', C[0] + 210, C[1] + 180, 34, { wt: 700, color: '#3B4456' });
    g.restore();
    // plant box with buckets flying out
    const P = [X0, sy(s, 730), 520, 420]; E.panel(g, ...P, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.4) });
    T(g, 'Plant 1000 · Sloc 0001', P[0] + 30, P[1] + 50, 30, { wt: 700, color: PAL.dim });
    const ko = seg(t, s._out, s._out + 1.4);
    for (let i = 0; i < 10; i++) { const gone = i < 4, kk = gone ? eo(clamp(ko * 1.6 - i * 0.15)) : 0;
      const bx = P[0] + 80 + (i % 5) * 90 + kk * (700 - (i % 5) * 60), by = P[1] + 150 + Math.floor(i / 5) * 120 - kk * 60;
      bucket(g, bx, by, 0.9, 1 - clamp((kk - 0.7) * 3)); }
    T(g, '−2,000 BKT', P[0] + 30, P[1] + 380, 40, { wt: 800, fam: 'mono', color: '#FF8A8A', alpha: ss(seg(t, s._out + 0.3, s._out + 0.6)) });
    // counter
    const kd = ss(seg(t, s._dr, s._dr + 1.0)), n = Math.round(lerp(5000, 3000, kd)).toLocaleString('en-US');
    const Q = [X0 + 560, sy(s, 730), CW - 560, 420]; E.panel(g, ...Q, { r: 24, fill: '#11141B', stroke: rgba(ACC, 0.5) });
    T(g, 'PAINT-WHITE-20L', Q[0] + Q[2] / 2, Q[1] + 60, fitPx(g, 'PAINT-WHITE-20L', 30, Q[2] - 40, 700, 'mono'), { fam: 'mono', wt: 700, align: 'center', color: PAL.dim });
    T(g, 'Unrestricted', Q[0] + Q[2] / 2, Q[1] + 130, 28, { wt: 600, align: 'center', color: PAL.dim });
    T(g, n, Q[0] + Q[2] / 2, Q[1] + 240, 84, { wt: 800, fam: 'mono', align: 'center', color: kd > 0 ? ACC : PAL.text });
    T(g, 'BKT', Q[0] + Q[2] / 2, Q[1] + 320, 32, { wt: 700, align: 'center', color: PAL.dim });
    tag(g, 'Stock updated in real time', 540, sy(s, 1240), ss(seg(t, s._dr + 1.0, s._dr + 1.3)), 34);
  },
};

// ───────── 4. money: the accounting entry SAP posts by itself ─────────
const money = {
  plan(s) { s._e = Math.max(s.t0 + 0.4, cue(s, 'entry', 0.25, s.t0)); s._c = Math.max(s._e + 0.6, cue(s, 'cost', 0.45, s._e)); s._i = Math.max(s._c + 0.6, cue(s, 'inventory', 0.65, s._c)); s._f = Math.max(s._i + 0.6, cue(s, 'finance', 0.85, s._i));
    return [['draw', s._e], ['land', s._c], ['land', s._i], ['glint', s._f]]; },
  draw(g, s, t) {
    rich(g, 'Then, the *money*', 540, sy(s, 345), 70, { wt: 700, align: 'center', maxw: CW });
    const a = ss(seg(t, s.t0 - 0.3, s.t0));
    g.save(); g.globalAlpha *= a;
    journal(g, X0, sy(s, 440), CW, 'Accounting doc · type WL · auto', [['Dr', 'Cost of goods sold', '39,50,000', seg(t, s._c, s._c + 0.4)], ['Cr', 'Inventory (paint)', '39,50,000', seg(t, s._i, s._i + 0.4)]]);
    g.restore();
    const ka = ss(seg(t, s._c + 0.2, s._c + 0.5));
    chip(g, '2,000 × ₹1,800 + 500 × ₹700 (cost price)', X0, sy(s, 780), { px: 28, color: ACC, alpha: ka });
    // finance person, nothing typed
    const fa = ss(seg(t, s._f, s._f + 0.4));
    person(g, 300, sy(s, 1080), 1.1, 'con', t, { mood: fa > 0 ? 'happy' : 'neutral', label: false });
    T(g, 'Finance', 300, sy(s, 1280), 32, { wt: 700, align: 'center', color: '#9FB4E8' });
    g.save(); g.globalAlpha *= fa; E.panel(g, 470, sy(s, 920), 440, 150, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.6) });
    T(g, 'Typed by finance:', 500, sy(s, 970), 30, { wt: 600, color: PAL.dim }); T(g, 'nothing', 500, sy(s, 1030), 50, { wt: 800, color: ACC }); g.restore();
  },
};

// ───────── 5. what SAP did with that click ─────────
const DID = [['Stock reduced (601)', 'reduces'], ['Accounting entry posted', 'posts'], ['Goods movement status C', 'status'], ['Document flow updated', 'flow']];
const did = {
  plan(s) { s._k = seqCues(s, DID.map(d => d[1]), 0.22, 0.8); return s._k.map(c => ['tick', c]); },
  draw(g, s, t) {
    rich(g, 'SAP did *four things*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    ticks(g, X0, sy(s, 440), CW, DID.map(([l], i) => [l, s._k[i]]), t);
    chip(g, 'Order 12345 → Delivery 80001234 → Goods issue', X0, sy(s, 1050), { px: 26, color: ACC, alpha: ss(seg(t, s._k[3], s._k[3] + 0.3)) });
    tag(g, 'Next stop: billing', 540, sy(s, 1180), ss(seg(t, s._k[3] + 0.6, s._k[3] + 0.9)), 36);
  },
};

// ───────── 6. built: the custom check ─────────
const built = {
  plan(s) { s._tr = Math.max(s.t0 + 0.4, cue(s, 'truck', 0.15, s.t0)); s._bl = Math.max(s._tr + 1.0, cue(s, 'blocked', 0.4, s._tr)); s._me = Math.max(s._bl + 1.0, cue(s, 'built', 0.62, s._bl));
    return [['whoosh', s._tr], ['error', s._bl], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'One day, a truck left *unnamed*', 540, sy(s, 345), 62, { wt: 700, align: 'center', maxw: CW });
    win(g, X0, sy(s, 430), CW, 330, 'Change Outbound Delivery 80001234', [['Vehicle Number', '', 0, t >= s._bl]], {});
    const ea = ss(seg(t, s._bl, s._bl + 0.3));
    if (ea > 0) { g.save(); g.globalAlpha *= ea; const C = [X0 + 30, sy(s, 640), CW - 60, 96];
      g.fillStyle = '#B3261E'; rr(g, ...C, 14); g.fill(); mark(g, 'x', C[0] + 56, C[1] + 48, 46, '#FFFFFF');
      const m = 'Enter vehicle number before goods issue'; T(g, m, C[0] + 100, C[1] + 50, fitPx(g, m, 32, C[2] - 130, 700), { wt: 700, color: '#FFFFFF' }); g.restore();
      chip(g, 'Custom check · user exit in MV50AFZ1', X0, sy(s, 800), { px: 26, color: ACC, alpha: ss(seg(t, s._bl + 0.4, s._bl + 0.7)) }); }
    builtBubble(g, 110, sy(s, 960), ss(seg(t, s._me, s._me + 0.3)), t, 'That check?');
  },
};
export default { hook, vl02n, stock, money, did, built };
