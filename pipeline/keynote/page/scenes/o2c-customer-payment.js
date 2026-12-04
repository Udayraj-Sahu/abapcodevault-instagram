// sap_story · Order to Cash, episode 7: the customer pays (F-28 incoming payment clears the open invoice).
// Own story (VIRAL_PLAN 10.3): Shree Ganga Dairy, Pune sells ghee to the supermarket chain FreshKart. FreshKart's
// accountant Kavya paid yesterday but still got a payment reminder; Rohan (dairy accounts) posts the payment in F-28.
// Devices: WhatsApp chat hook · bank credit SMS · SAP screen fill · open-items pick + "not assigned 0" bar ·
// rubber stamp CLEARED + crossed reminder · bank-statement lines drawn onto invoices (auto clearing) + dev bubble.
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { actor } from '../cast.js';
import { tag, win, table, journal, chrome, button } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, seg, ss, eo, back, rr, rgba } = E;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'pay';
const RED = '#FF5A5A';

// phone with chat bubbles: msgs [[text, fromMe, a 0..1]]
function phone(g, x, y, w, h, title, msgs) {
  E.panel(g, x, y, w, h, { r: 46, fill: '#0E1014', stroke: 'rgba(255,255,255,.25)', shadow: 1 });
  g.fillStyle = '#ECE5DD'; rr(g, x + 16, y + 70, w - 32, h - 96, 22); g.fill();
  g.fillStyle = '#128C7E'; rr(g, x + 16, y + 70, w - 32, 76, 22); g.fill(); g.fillRect(x + 16, y + 120, w - 32, 26);
  g.fillStyle = '#DCF0EC'; g.beginPath(); g.arc(x + 62, y + 108, 22, 0, Math.PI * 2); g.fill();
  T(g, title, x + 98, y + 108, fitPx(g, title, 30, w - 140, 700), { wt: 700, color: '#FFFFFF' });
  let yy = y + 180;
  msgs.forEach(([txt, me, a]) => { if (a <= 0) return; const px = 34, lines = txt.split('\n'), bw = Math.min(w - 90, Math.max(...lines.map(l => H_.measure(g, l, px, 600))) + 44), bh = lines.length * 46 + 30;
    const bx = me ? x + w - 34 - bw : x + 34, k = back(clamp(a), 1.5);
    g.save(); g.globalAlpha *= clamp(a * 2); g.translate(bx + bw / 2, yy + bh / 2); g.scale(k, k); g.translate(-(bx + bw / 2), -(yy + bh / 2));
    g.fillStyle = me ? '#D9FDD3' : '#FFFFFF'; rr(g, bx, yy, bw, bh, 18); g.fill();
    lines.forEach((l, i) => T(g, l, bx + 22, yy + 38 + i * 46, px, { wt: 600, color: '#1A1E28' })); g.restore(); yy += bh + 18; });
}
// paper letter / invoice card with optional stamp
function paper(g, x, y, w, h, title, lines, a, rot = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.translate(-(x + w / 2), -(y + h / 2));
  E.panel(g, x, y, w, h, { r: 10, fill: '#FBFAF6', shadow: 1 });
  T(g, title, x + 26, y + 46, fitPx(g, title, 32, w - 52, 800), { wt: 800, color: '#1A1E28' });
  lines.forEach((l, i) => T(g, l, x + 26, y + 96 + i * 42, fitPx(g, l, 26, w - 52, 600, 'mono'), { wt: 600, fam: 'mono', color: '#3B4456' }));
  g.restore();
}
function stamp(g, x, y, text, a, col, rot = -0.18, px = 64) {
  if (a <= 0) return; const k = 1 + 1.6 * (1 - eo(clamp(a))); g.save(); g.globalAlpha *= clamp(a * 3); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  const w = H_.measure(g, text, px, 900) + 56, h = px * 1.5; g.strokeStyle = col; g.lineWidth = 8; rr(g, -w / 2, -h / 2, w, h, 14); g.stroke();
  T(g, text, 0, 4, px, { wt: 900, align: 'center', color: col }); g.restore();
}

// ───────── 1. hook: "We PAID yesterday!" ─────────
const hook = {
  plan(s) { s._u = Math.max(s.t0 + 0.7, cue(s, 'unpaid', 0.4, s.t0)); s._i = Math.max(s._u + 0.5, cue(s, 'what', 0.8, s._u)); return [['notify', s.t0 + 0.05], ['notify', s.t0 + 0.5], ['error', s._u], ['pop', s._i]]; },
  draw(g, s, t) {
    rich(g, 'Paid ₹4.48 lakh. SAP: *unpaid*', 540, sy(s, 350), 66, { wt: 800, align: 'center', maxw: CW });
    phone(g, 90, sy(s, 430), 520, 470, 'Kavya · FreshKart', [
      ['We PAID yesterday!!', false, 1], ['Why another\npayment reminder?', false, ss(seg(t, s.t0 + 0.35, s.t0 + 0.7))]]);
    paper(g, 640, sy(s, 470), 360, 300, 'REMINDER', ['Invoice 90007311', '₹4,48,000', 'Status: UNPAID'], 1, 0.06);
    stamp(g, 820, sy(s, 700), 'UNPAID', ss(seg(t, s._u - 0.1, s._u + 0.25)), RED, -0.2, 48);
    actor(g, 800, sy(s, 1080), 1.25, t, 'customer', SEED(), { pose: 'point', mood: 'angry', label: 'Kavya, FreshKart', talk: t < s._u });
    actor(g, 300, sy(s, 1130), 1.15, t, 'accountant', SEED(), { pose: 'facepalm', mood: 'sweat', label: false });
    tag(g, 'What happens inside SAP?', 540, sy(s, 1400), ss(seg(t, s._i - 0.1, s._i + 0.3)), 36);
  },
};

// ───────── 2. the bank says paid, SAP says open ─────────
const bank = {
  plan(s) { s._b = Math.max(s.t0 + 0.4, cue(s, 'bank', 0.15, s.t0)); s._n = Math.max(s._b + 0.5, cue(s, 'number', 0.5, s._b)); s._o = Math.max(s._n + 0.5, cue(s, 'sap', 0.8, s._n));
    return [['notify', s._b], ['ping', s._n], ['error', s._o]]; },
  draw(g, s, t) {
    rich(g, 'The bank says *paid*', 540, sy(s, 345), 68, { wt: 800, align: 'center', maxw: CW });
    const a = ss(seg(t, s._b - 0.1, s._b + 0.3)), k = eo(clamp(a));
    g.save(); g.globalAlpha *= a; g.translate(0, (1 - k) * -80);
    E.panel(g, X0, sy(s, 420), CW, 250, { r: 30, fill: '#F4F6FA', shadow: 1 });
    g.fillStyle = '#1F4E9A'; rr(g, X0 + 30, sy(s, 450), 70, 70, 16); g.fill(); T(g, '₹', X0 + 65, sy(s, 487), 44, { wt: 800, align: 'center', color: '#FFFFFF' });
    T(g, 'Bank · now', X0 + 120, sy(s, 487), 28, { wt: 600, color: '#5A6274' });
    T(g, 'Credited ₹4,48,000.00', X0 + 30, sy(s, 570), 46, { wt: 800, color: '#1A1E28' });
    const na = ss(seg(t, s._n, s._n + 0.3));
    T(g, 'from FRESHKART · ref INV 90007311', X0 + 30, sy(s, 630), 30, { wt: 700, fam: 'mono', color: na > 0 ? '#1A7F37' : '#5A6274' }); g.restore();
    T(g, 'But in SAP:', 540, sy(s, 750), 40, { wt: 700, align: 'center', color: PAL.dim });
    const oa = ss(seg(t, s._o - 0.2, s._o + 0.2));
    chrome(g, X0, sy(s, 800), CW, 330, 'Customer FRESHKART: open items');
    table(g, X0 + 20, sy(s, 885), CW - 40, [[0, 330, 'Invoice'], [330, 280, 'Amount ₹', 'right'], [610, 290, 'Status']], [['90007311', '4,48,000', oa > 0 ? '● OPEN' : '']],
      { colors: [null, null, RED], lit: oa > 0 ? 0 : null });
    if (oa > 0) mark(g, 'bad', 540, sy(s, 1250), 90 * back(clamp(oa), 1.6), RED);
  },
};

// ───────── 3. F-28 header ─────────
const f28 = {
  plan(s) { s._k = seqCues(s, ['bank', 'amount', 'customer', 'process'], 0.3, 0.88); return [['pop', s.t0 + 0.3], ['key', s._k[0]], ['key', s._k[1]], ['key', s._k[2]], ['press', s._k[3]]]; },
  cam(s, t) { const k = ss(seg(t, s._k[3] - 0.2, s._k[3] + 0.3)); return { zoom: 1 + 0.05 * k, dy: -45 * k }; },
  draw(g, s, t) {
    rich(g, '*F-28* = post incoming payment', 540, sy(s, 345), 60, { wt: 800, align: 'center', maxw: CW });
    const f = i => seg(t, s._k[i], s._k[i] + 0.5), lit = i => t >= s._k[i] && t < (s._k[i + 1] ?? 1e9);
    win(g, X0, sy(s, 420), CW, 470, 'Post Incoming Payments: Header Data', [
      ['Bank account (G/L)', '113100  HDFC current a/c', f(0), lit(0)],
      ['Amount', '4,48,000.00  INR', f(1), lit(1)],
      ['Customer (account type D)', 'FRESHKART', f(2), lit(2)]]);
    const chips = [['which bank got it', 0], ['exactly what arrived', 1], ['who paid', 2]];
    chips.forEach(([c, i]) => { if (lit(i)) chip(g, c, X0 + 40, sy(s, 935), { px: 36, color: ACC, alpha: ss(seg(t, s._k[i], s._k[i] + 0.3)), dot: true }); });
    const pr = ss(seg(t, s._k[3] - 0.1, s._k[3] + 0.15)) - ss(seg(t, s._k[3] + 0.25, s._k[3] + 0.45));
    button(g, X0 + 120, sy(s, 1040), CW - 240, 120, 'Process Open Items', pr, t >= s._k[3] - 0.3 ? 1 : 0.3);
  },
};

// ───────── 4. pick the invoice, not assigned 0, post ─────────
const match = {
  plan(s) { s._l = Math.max(s.t0 + 0.3, cue(s, 'lists', 0.12, s.t0)); s._p = Math.max(s._l + 0.6, cue(s, 'picks', 0.35, s._l)); s._z = Math.max(s._p + 0.6, cue(s, 'zero', 0.55, s._p)); s._po = Math.max(s._z + 0.6, cue(s, 'posts', 0.85, s._z));
    return [['row', s._l], ['row', s._l + 0.15], ['row', s._l + 0.3], ['click', s._p], ['ping', s._z], ['press', s._po], ['notify', s._po + 0.3]]; },
  draw(g, s, t) {
    rich(g, 'Match it *to the rupee*', 540, sy(s, 345), 68, { wt: 800, align: 'center', maxw: CW });
    const C = [X0, sy(s, 420), CW, 470]; chrome(g, ...C, 'Process open items · FRESHKART');
    const sel = t >= s._p;
    table(g, C[0] + 20, C[1] + 86, C[2] - 40, [[0, 90, '✓'], [90, 300, 'Invoice'], [390, 230, 'Date'], [620, 280, 'Amount ₹', 'right']],
      [[sel ? '☑' : '☐', '90007311', '04.12.2026', '4,48,000'], ['☐', '90007402', '28.11.2026', '2,10,000'], ['☐', '90007455', '01.12.2026', '96,000']],
      { rowA: [0, 1, 2].map(i => seg(t, s._l + i * 0.15, s._l + i * 0.15 + 0.3)), lit: sel ? 0 : null });
    // not assigned bar
    const za = t >= s._z, y = C[1] + 330; g.fillStyle = za ? '#1A7F37' : '#D5DAE3'; rr(g, C[0] + 20, y, C[2] - 40, 100, 16); g.fill();
    T(g, 'Not assigned', C[0] + 50, y + 52, 40, { wt: 700, color: za ? '#FFFFFF' : '#5A6274' });
    T(g, za ? '0.00' : '4,48,000.00', C[0] + C[2] - 50, y + 52, 46, { wt: 800, fam: 'mono', align: 'right', color: za ? '#FFFFFF' : RED });
    const pa = ss(seg(t, s._po - 0.1, s._po + 0.15)) - ss(seg(t, s._po + 0.25, s._po + 0.45));
    button(g, X0 + 220, sy(s, 960), CW - 440, 110, 'Post', pa, t >= s._z ? 1 : 0.3);
    const da = ss(seg(t, s._po + 0.3, s._po + 0.6));
    chip(g, 'Document 1400000087 posted · type DZ', X0, sy(s, 1140), { px: 28, color: ACC, alpha: da, dot: true });
  },
};

// ───────── 5. behind the click: entry + CLEARED stamp + reminders stop ─────────
const behind = {
  plan(s) { s._k = seqCues(s, ['bank', 'balance', 'stamped', 'reminders'], 0.3, 0.85); return [['land', s._k[0]], ['land', s._k[1]], ['bump', s._k[2]], ['glitch', s._k[3]]]; },
  cam(s, t) { const k = ss(seg(t, s._k[2] - 0.15, s._k[2] + 0.2)) - ss(seg(t, s._k[3] - 0.3, s._k[3])); return { zoom: 1 + 0.06 * k, dy: -110 * k }; },
  draw(g, s, t) {
    rich(g, 'One click, *four* changes', 540, sy(s, 345), 68, { wt: 800, align: 'center', maxw: CW });
    journal(g, X0, sy(s, 410), CW, 'Accounting doc 1400000087 · automatic', [
      ['Dr', 'Bank HDFC', '4,48,000', seg(t, s._k[0], s._k[0] + 0.4)],
      ['Cr', 'Customer FreshKart', '4,48,000', seg(t, s._k[1], s._k[1] + 0.4)]]);
    paper(g, X0 + 20, sy(s, 860), 430, 320, 'Invoice 90007311', ['FreshKart · ₹4,48,000', 'Clearing 1400000087'], 1, -0.03);
    stamp(g, X0 + 235, sy(s, 1105), 'CLEARED', ss(seg(t, s._k[2] - 0.05, s._k[2] + 0.25)), '#2EC27E', -0.2, 58);
    paper(g, X0 + 510, sy(s, 860), 410, 320, 'REMINDER', ['Invoice 90007311', 'Status: UNPAID'], 1, 0.05);
    const ra = ss(seg(t, s._k[3], s._k[3] + 0.3));
    if (ra > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 14; g.lineCap = 'round'; const L = 300 * ra;
      g.beginPath(); g.moveTo(X0 + 560, sy(s, 900)); g.lineTo(X0 + 560 + L, sy(s, 900) + L * 0.8); g.moveTo(X0 + 860, sy(s, 900)); g.lineTo(X0 + 860 - L, sy(s, 900) + L * 0.8); g.stroke(); g.restore();
      T(g, 'reminders stop', X0 + 715, sy(s, 1210), 34, { wt: 800, align: 'center', color: ACC }); }
    tag(g, 'Customer balance: ₹0', 540, sy(s, 1330), ss(seg(t, s._k[1] + 0.3, s._k[1] + 0.6)), 38);
  },
};

// ───────── 6. built: nightly bank statement auto-clearing ─────────
const STMT = [['UTR …8812  ₹4,48,000  INV 90007311', '90007311'], ['UTR …9034  ₹2,10,000  INV 90007402', '90007402'], ['UTR …9120  ₹96,000  INV 90007455', '90007455']];
const built = {
  plan(s) { s._r = Math.max(s.t0 + 0.6, cue(s, 'statement', 0.3, s.t0)); s._f = Math.max(s._r + 0.6, cue(s, 'finds', 0.45, s._r)); s._c = Math.max(s._f + 0.5, cue(s, 'clears', 0.55, s._f)); s._me = Math.max(s._c + 0.5, cue(s, 'built', 0.72, s._c));
    return [['row', s._r], ['row', s._r + 0.2], ['row', s._r + 0.4], ['draw', s._f], ['tick', s._c], ['tick', s._c + 0.2], ['tick', s._c + 0.4], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'Next month: *nobody* types it', 540, sy(s, 345), 62, { wt: 800, align: 'center', maxw: CW });
    T(g, 'Bank statement · every night', X0, sy(s, 440), 30, { wt: 700, color: PAL.dim });
    STMT.forEach(([l, inv], i) => { const a = ss(seg(t, s._r + i * 0.2, s._r + i * 0.2 + 0.3)), y = sy(s, 480 + i * 120); if (a <= 0) return;
      g.save(); g.globalAlpha *= a; E.panel(g, X0, y, 560, 96, { r: 16, fill: '#F4F6FA' });
      T(g, l, X0 + 20, y + 50, fitPx(g, l, 26, 520, 700, 'mono'), { fam: 'mono', wt: 700, color: '#1A1E28' }); g.restore();
      const k = eo(seg(t, s._f + i * 0.15, s._f + i * 0.15 + 0.4));
      if (k > 0) { g.strokeStyle = ACC; g.lineWidth = 5; g.beginPath(); g.moveTo(X0 + 565, y + 48); g.lineTo(X0 + 565 + 120 * k, y + 48); g.stroke(); }
      const ia = ss(seg(t, s._f + i * 0.15 + 0.3, s._f + i * 0.15 + 0.6)); if (ia > 0) { g.save(); g.globalAlpha *= ia;
        E.panel(g, X0 + 690, y, 250, 96, { r: 16, fill: PAL.surf2, stroke: rgba(ACC, 0.6) }); T(g, inv, X0 + 720, y + 50, 30, { fam: 'mono', wt: 700, color: PAL.text }); g.restore();
        if (t >= s._c + i * 0.2) mark(g, 'ok', X0 + 900, y + 48, 50, ACC); } });
    const ma = ss(seg(t, s._me, s._me + 0.3));
    actor(g, 210, sy(s, 1220), 1.25, t, 'dev', SEED(), { pose: t >= s._me ? 'cheer' : 'type', mood: t >= s._me ? 'smug' : 'think', label: false, talk: t >= s._me });
    if (ma > 0) { const C = [410, sy(s, 930), 590, 200]; g.save(); g.globalAlpha *= ma; const k = back(clamp(ma), 1.3);
      g.translate(C[0], C[1] + 100); g.scale(k, k); g.translate(-C[0], -(C[1] + 100));
      E.panel(g, ...C, { r: 30, fill: '#F4F1E8', shadow: 1 }); g.fillStyle = '#F4F1E8'; g.beginPath(); g.moveTo(C[0] + 2, C[1] + 120); g.lineTo(C[0] - 60, C[1] + 170); g.lineTo(C[0] + 2, C[1] + 165); g.fill();
      T(g, 'The auto-matching?', C[0] + 34, C[1] + 66, 36, { wt: 700, color: '#1A1E28' }); T(g, 'I built that.', C[0] + 34, C[1] + 140, 54, { wt: 800, color: '#1A1E28' }); g.restore(); }
  },
};
export default { hook, bank, f28, match, behind, built };
