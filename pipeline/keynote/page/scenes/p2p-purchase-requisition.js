// sap_story · Procure to Pay, episode 1: the purchase requisition (ME51N).
// Own story (VIRAL_PLAN 10.3): Navrang Textiles, Surat. Storekeeper Imran sees 2 drums of reactive blue dye left and
// Monday's dyeing needs 40. Devices: drum-stack gauge + Monday calendar · paper chit vs SAP document split screen ·
// item-overview grid filling cell by cell · three "not happening" cards with X stamps · receipt printer printing the
// checks · phone approval card with tap ripple + developer bubble.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { actor } from '../cast.js';
import { tag, chrome } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, seg, ss, eo, back, rr, rgba, TAU } = E;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'p2p';
const RED = '#FF5A5A';

function drum(g, x, y, sc, a, full = true) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sc, sc);
  if (full) { g.fillStyle = '#2F6FE0'; rr(g, -30, -40, 60, 80, 8); g.fill(); g.fillStyle = '#1D4FB0'; g.fillRect(-30, -14, 60, 6); g.fillRect(-30, 12, 60, 6); g.fillStyle = '#6FA0FF'; g.beginPath(); g.ellipse(0, -40, 30, 8, 0, 0, TAU); g.fill(); }
  else { g.strokeStyle = rgba('#FFFFFF', 0.35); g.lineWidth = 3; g.setLineDash([8, 8]); rr(g, -30, -40, 60, 80, 8); g.stroke(); g.setLineDash([]); }
  g.restore();
}

// ───────── 1. hook: 2 drums left, Monday needs 40 ─────────
const hook = {
  plan(s) { s._f = Math.max(s.t0 + 0.8, cue(s, 'forty', 0.45, s.t0)); s._w = Math.max(s._f + 0.5, cue(s, 'what', 0.8, s._f)); return [['error', s.t0 + 0.1], ['row', s._f], ['pop', s._w]]; },
  draw(g, s, t) {
    rich(g, '2 drums left. Monday needs *40*', 540, sy(s, 350), 64, { wt: 800, align: 'center', maxw: CW });
    // 40 slots: 8 x 5 grid, 2 full drums
    const ga = clamp(seg(t, s._f - 0.1, s._f + 0.9));
    for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8), x = 165 + c * 107, y = sy(s, 500 + r * 106);
      if (i < 2) drum(g, x, y, 1.2, 1, true); else drum(g, x, y, 1.2, 0.45 + 0.55 * (i / 40 < ga ? 1 : 0), false); }
    T(g, 'Reactive blue dye · in stock: 2 of 40', 540, sy(s, 1005), 36, { wt: 700, align: 'center', color: RED });
    // Monday calendar
    E.panel(g, 790, sy(s, 1040), 190, 200, { r: 20, fill: '#F4F6FA', shadow: 1 }); g.fillStyle = RED; rr(g, 790, sy(s, 1040), 190, 60, 20); g.fill(); g.fillRect(790, sy(s, 1080), 190, 20);
    T(g, 'MON', 885, sy(s, 1072), 34, { wt: 800, align: 'center', color: '#FFFFFF' }); T(g, '7', 885, sy(s, 1175), 84, { wt: 800, align: 'center', color: '#1A1E28' });
    actor(g, 280, sy(s, 1200), 1.1, t, 'warehouse', SEED(), { pose: 'panic', mood: 'shock', label: 'Imran, store' });
    tag(g, 'What happens inside SAP?', 640, sy(s, 1330), ss(seg(t, s._w - 0.1, s._w + 0.3)), 36);
  },
};

// ───────── 2. chit vs SAP ─────────
const chit = {
  plan(s) { s._c = Math.max(s.t0 + 0.6, cue(s, 'chit', 0.3, s.t0)); s._p = Math.max(s._c + 0.6, cue(s, 'properly', 0.6, s._c)); s._r = Math.max(s._p + 0.5, cue(s, 'called', 0.8, s._p)); return [['draw', s._c - 0.2], ['bump', s._p - 0.1], ['land', s._p], ['ping', s._r]]; },
  draw(g, s, t) {
    rich(g, 'A chit, or a *requisition*', 540, sy(s, 350), 64, { wt: 800, align: 'center', maxw: CW });
    // left: crumpled chit
    const ca = ss(seg(t, s.t0 + 0.05, s.t0 + 0.35)), lost = ss(seg(t, s._p - 0.2, s._p + 0.4));
    g.save(); g.globalAlpha *= ca * (1 - 0.55 * lost); g.translate(290, sy(s, 760)); g.rotate(-0.08 - 0.2 * lost); g.scale(1 - 0.15 * lost, 1 - 0.15 * lost);
    g.fillStyle = '#FFF4B8'; g.beginPath(); g.moveTo(-190, -210); g.lineTo(180, -195); g.lineTo(195, 200); g.lineTo(-175, 215); g.closePath(); g.fill();
    ['40 blue dye!!', 'urgent', '- Imran'].forEach((l, i) => T(g, l, -150, -120 + i * 90, i ? 40 : 46, { wt: 700, color: '#3A3A8C', fam: 'mono' }));
    g.restore();
    if (lost > 0) { mark(g, 'bad', 290, sy(s, 1060), 90 * back(clamp(lost), 1.6), RED); T(g, 'lost, no approval, no trail', 290, sy(s, 1150), 28, { wt: 700, align: 'center', color: RED }); }
    // right: SAP document
    const pa = ss(seg(t, s._p - 0.1, s._p + 0.35)), k = eo(clamp(pa));
    if (pa > 0) { g.save(); g.globalAlpha *= pa; g.translate((1 - k) * 300, 0);
      E.panel(g, 560, sy(s, 540), 450, 460, { r: 22, fill: '#F4F6FA', shadow: 1 }); g.fillStyle = '#3B4456'; rr(g, 560, sy(s, 540), 450, 70, 22); g.fill(); g.fillRect(560, sy(s, 580), 450, 30);
      T(g, 'SAP', 590, sy(s, 577), 32, { wt: 800, color: ACC });
      ['Purchase Requisition', 'No. 10004521', 'Requested by: store', 'Approval: tracked'].forEach((l, i) => T(g, l, 590, sy(s, 670 + i * 80), fitPx(g, l, i ? 30 : 36, 390, 700), { wt: i ? 600 : 800, fam: i ? 'mono' : undefined, color: '#1A1E28' }));
      g.restore(); }
    tag(g, 'Purchase requisition = official request', 540, sy(s, 1290), ss(seg(t, s._r, s._r + 0.3)), 34);
  },
};

// ───────── 3. ME51N item overview, cell by cell ─────────
const CELLS = [['Material', 'REACT-BLUE-25', 'material', 'what we need'], ['Quantity', '40 DR', 'quantity', 'how much'], ['Plant', '2000 Surat', 'plant', 'where'], ['Deliv. date', '07.12.2026', 'delivery', 'by when']];
const me51n = {
  plan(s) { s._k = seqCues(s, [...CELLS.map(c => c[2]), 'save'], 0.2, 0.85); return [['pop', s.t0 + 0.2], ...CELLS.map((_, i) => ['key', s._k[i]]), ['press', s._k[4]], ['notify', s._k[4] + 0.35]]; },
  cam(s, t) { const k = ss(seg(t, s._k[4] - 0.1, s._k[4] + 0.3)); return { zoom: 1 + 0.05 * k, dy: -50 * k }; },
  draw(g, s, t) {
    rich(g, '*ME51N* = create requisition', 540, sy(s, 345), 62, { wt: 800, align: 'center', maxw: CW });
    const C = [X0, sy(s, 420), CW, 760]; chrome(g, ...C, 'Create Purchase Requisition · type NB');
    CELLS.forEach(([lab, val, , mean], i) => { const y = C[1] + 100 + i * 140, c = s._k[i], f = seg(t, c, c + 0.45), lit = t >= c && t < s._k[i + 1];
      T(g, lab, C[0] + 40, y + 46, 32, { wt: 700, color: '#5A6274' });
      g.fillStyle = lit ? '#FFFBE6' : '#FFFFFF'; rr(g, C[0] + 300, y, 600, 92, 10); g.fill(); g.strokeStyle = lit ? '#E0A800' : '#B8C0CF'; g.lineWidth = lit ? 4 : 2; rr(g, C[0] + 300, y, 600, 92, 10); g.stroke();
      if (f > 0) T(g, val.slice(0, Math.max(1, Math.round(f * val.length))), C[0] + 325, y + 48, 40, { fam: 'mono', wt: 700, color: '#1A1E28' });
      if (lit) T(g, mean, C[0] + 880, y + 48, 28, { wt: 700, align: 'right', color: '#B07A00' }); });
    const sa = ss(seg(t, s._k[4] + 0.3, s._k[4] + 0.6)); g.fillStyle = sa > 0 ? rgba('#28A745', 0.25 + 0.75 * sa) : '#D5DAE3'; g.fillRect(C[0], C[1] + C[3] - 56, C[2], 56);
    T(g, sa > 0 ? 'Purchase requisition 10004521 created' : 'Ready', C[0] + 24, C[1] + C[3] - 28, 30, { wt: 700, color: sa > 0 ? '#FFFFFF' : '#5A6274' });
    tag(g, 'Requisition 10004521', 540, sy(s, 1290), sa, 40);
  },
};

// ───────── 4. it is NOT an order ─────────
const NOT = [['Vendor sees it', 'vendor'], ['Money moves', 'money'], ['Stock changes', 'stock']];
const notorder = {
  plan(s) { s._n = Math.max(s.t0 + 0.6, cue(s, 'not', 0.25, s.t0)); s._k = seqCues(s, NOT.map(n => n[1]), 0.45, 0.75); s._w = Math.max(s._k[2] + 0.5, cue(s, 'waits', 0.88, s._k[2])); return [['glitch', s._n], ...s._k.map(c => ['bump', c]), ['pop', s._w]]; },
  draw(g, s, t) {
    rich(g, 'A requisition is *not* an order', 540, sy(s, 350), 62, { wt: 800, align: 'center', maxw: CW });
    NOT.forEach(([l], i) => { const c = s._k[i], y = sy(s, 460 + i * 230), a = ss(seg(t, s._n + i * 0.1, s._n + i * 0.1 + 0.3)); if (a <= 0) return;
      g.save(); g.globalAlpha *= a; E.panel(g, X0, y, CW, 190, { r: 26, fill: PAL.surf2, stroke: rgba(PAL.text, 0.15) });
      const x = t >= c; T(g, l, X0 + 50, y + 97, 54, { wt: 800, color: x ? PAL.mute : PAL.text }); g.restore();
      if (x) { const k = clamp(seg(t, c, c + 0.25)), sc = 1 + 1.4 * (1 - eo(k)); g.save(); g.globalAlpha *= clamp(k * 3); g.translate(X0 + CW - 130, y + 95); g.rotate(-0.15); g.scale(sc, sc);
        g.strokeStyle = RED; g.lineWidth = 7; rr(g, -95, -50, 190, 100, 14); g.stroke(); T(g, 'NO', 0, 4, 64, { wt: 900, align: 'center', color: RED }); g.restore(); } });
    tag(g, 'Internal request · waits for a buyer', 540, sy(s, 1240), ss(seg(t, s._w, s._w + 0.3)), 36);
  },
};

// ───────── 5. receipt printer: what SAP checks ─────────
const RCPT = [['✓ REACT-BLUE-25 exists in plant 2000', 'checks'], ['Value: 40 × ₹6,000 = ₹2,40,000', 'value'], ['Limit ₹1,00,000 → needs approval', 'limit'], ['Status: BLOCKED for release', 'holds']];
const checks = {
  plan(s) { s._k = seqCues(s, RCPT.map(r => r[1]), 0.15, 0.82); return [['crt', s.t0 + 0.1], ...s._k.map(c => ['tick', c]), ['error', s._k[3]]]; },
  draw(g, s, t) {
    rich(g, 'Behind the save, SAP *checks*', 540, sy(s, 345), 62, { wt: 800, align: 'center', maxw: CW });
    // printer
    E.panel(g, 130, sy(s, 420), 820, 120, { r: 26, fill: '#2A2F3A', stroke: rgba(PAL.text, 0.2) }); g.fillStyle = '#0A0B0F'; rr(g, 180, sy(s, 500), 720, 22, 8); g.fill();
    g.fillStyle = ACC; g.beginPath(); g.arc(900, sy(s, 460), 10, 0, TAU); g.fill();
    let n = 0; s._k.forEach(c => { if (t >= c) n += 1; }); const last = n ? s._k[n - 1] : s.t0, roll = n ? eo(seg(t, last, last + 0.35)) : 0;
    const h = 40 + (n - 1 + roll) * 110 + (n ? 110 : 0), py = sy(s, 512);
    if (n > 0) { g.save(); g.beginPath(); g.rect(170, py, 740, 900); g.clip();
      g.fillStyle = '#FBFAF6'; g.beginPath(); g.moveTo(200, py); g.lineTo(880, py); g.lineTo(880, py + h); for (let x = 880; x > 200; x -= 34) g.lineTo(x - 17, py + h + 16), g.lineTo(x - 34, py + h); g.closePath(); g.fill();
      RCPT.forEach(([l], i) => { if (i >= n) return; const red = i >= 2; T(g, l, 230, py + 70 + i * 110, fitPx(g, l, 34, 620, 700, 'mono'), { fam: 'mono', wt: 700, color: red ? '#C0392B' : '#1A1E28' });
        if (i < n - 1 || roll >= 1) { g.strokeStyle = '#D5DAE3'; g.setLineDash([6, 6]); g.lineWidth = 2; g.beginPath(); g.moveTo(230, py + 120 + i * 110); g.lineTo(850, py + 120 + i * 110); g.stroke(); g.setLineDash([]); } });
      g.restore(); }
    tag(g, 'Release strategy', 540, sy(s, 1290), ss(seg(t, s._k[3] + 0.2, s._k[3] + 0.5)), 40);
  },
};

// ───────── 6. one-tap approval + dev ─────────
const approve = {
  plan(s) { s._p = Math.max(s.t0 + 0.4, cue(s, 'phone', 0.2, s.t0)); s._t = Math.max(s._p + 0.5, cue(s, 'tap', 0.35, s._p)); s._o = Math.max(s._t + 0.5, cue(s, 'order', 0.55, s._t)); s._b = Math.max(s._o + 0.5, cue(s, 'built', 0.72, s._o));
    return [['notify', s._p], ['press', s._t], ['ping', s._t + 0.25], ['whoosh', s._o], ['pop', s._b]]; },
  cam(s, t) { const k = ss(seg(t, s._t - 0.2, s._t + 0.15)) - ss(seg(t, s._o - 0.3, s._o)); return { zoom: 1 + 0.08 * k, dx: 60 * k, dy: -40 * k }; },
  draw(g, s, t) {
    rich(g, 'Approved with *one tap*', 540, sy(s, 345), 64, { wt: 800, align: 'center', maxw: CW });
    const P = [90, sy(s, 420), 470, 520]; E.panel(g, ...P, { r: 50, fill: '#0E1014', stroke: 'rgba(255,255,255,.25)', shadow: 1 });
    const pa = ss(seg(t, s._p - 0.1, s._p + 0.3)); if (pa > 0) { g.save(); g.globalAlpha *= pa;
      E.panel(g, P[0] + 26, P[1] + 70, P[2] - 52, 400, { r: 24, fill: '#F4F6FA' });
      T(g, 'Approve requisition?', P[0] + 54, P[1] + 125, 32, { wt: 800, color: '#1A1E28' });
      ['PR 10004521', 'Blue dye · 40 drums', '₹2,40,000 · Surat'].forEach((l, i) => T(g, l, P[0] + 54, P[1] + 190 + i * 56, 30, { wt: 600, fam: 'mono', color: '#3B4456' }));
      const ok = t >= s._t; const bx = P[0] + 54, by = P[1] + 370, bw = P[2] - 108;
      g.fillStyle = ok ? '#1A7F37' : '#28A745'; rr(g, bx, by, bw, 76, 38); g.fill(); T(g, ok ? '✓ Released' : 'Approve', bx + bw / 2, by + 40, 36, { wt: 800, align: 'center', color: '#FFFFFF' });
      const rk = seg(t, s._t, s._t + 0.5); if (rk > 0 && rk < 1) { g.strokeStyle = rgba('#FFFFFF', 1 - rk); g.lineWidth = 6; g.beginPath(); g.arc(bx + bw / 2, by + 38, 30 + 110 * rk, 0, TAU); g.stroke(); }
      g.restore(); }
    actor(g, 280, sy(s, 1160), 1.0, t, 'boss', SEED(), { pose: t >= s._t ? 'cheer' : 'stand', mood: t >= s._t ? 'happy' : 'think', label: 'Plant head' });
    const oa = ss(seg(t, s._o - 0.1, s._o + 0.3)); if (oa > 0) { g.save(); g.globalAlpha *= oa; const k = eo(clamp(oa));
      g.strokeStyle = ACC; g.lineWidth = 7; g.beginPath(); g.moveTo(590, sy(s, 700)); g.lineTo(590 + 90 * k, sy(s, 700)); g.stroke();
      E.panel(g, 700, sy(s, 620), 300, 160, { r: 22, fill: PAL.surf2, stroke: rgba(ACC, 0.6) }); T(g, 'Buyer:', 730, sy(s, 670), 30, { wt: 700, color: PAL.dim }); T(g, 'PO next →', 730, sy(s, 730), 40, { wt: 800, color: ACC }); g.restore(); }
    const ba = ss(seg(t, s._b, s._b + 0.3));
    actor(g, 880, sy(s, 1280), 0.9, t, 'dev', SEED(), { pose: ba > 0 ? 'point' : 'type', mood: ba > 0 ? 'smug' : 'think', label: false, talk: ba > 0 });
    if (ba > 0) { const C = [430, sy(s, 920), 560, 180]; g.save(); g.globalAlpha *= ba; const k = back(clamp(ba), 1.3); g.translate(C[0] + C[2] - 90, C[1] + C[3]); g.scale(k, k); g.translate(-(C[0] + C[2] - 90), -(C[1] + C[3]));
      E.panel(g, ...C, { r: 30, fill: '#F4F1E8', shadow: 1 }); g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(C[0] + C[2] - 140, C[1] + C[3] - 2); g.lineTo(C[0] + C[2] - 60, C[1] + C[3] + 50); g.lineTo(C[0] + C[2] - 80, C[1] + C[3] - 2); g.fill();
      T(g, 'That approval message?', C[0] + 32, C[1] + 62, 34, { wt: 700, color: '#1A1E28' }); T(g, 'I built that.', C[0] + 32, C[1] + 136, 54, { wt: 800, color: '#1A1E28' }); g.restore(); }
  },
};
export default { hook, chit, me51n, notorder, checks, approve };
