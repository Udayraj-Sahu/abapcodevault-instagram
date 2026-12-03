// sap_story · Order to Cash, episode 5: "The paint's delivered. Now SAP sends the bill." (VF01 billing).
// Scenes: hook (delivered truck + invoice) · vf01 (one field: the delivery) · invoice (prices copied, net, GST 18%,
// total) · posting (Dr customer / Cr revenue / Cr GST) · did (4 ticks) · built (e-invoice IRN from the portal).
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
import { tag, win, table, journal, ticks, builtBubble, truck, chrome } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, rr, rgba, TAU } = E;

function invoiceCard(g, x, y, w, a, o = {}) {   // small paper invoice
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2); const k = back(clamp(a), 1.3) * (o.sc ?? 1);
  g.translate(x + w / 2, y + 220); g.rotate(o.rot ?? -0.05); g.scale(k, k); g.translate(-(x + w / 2), -(y + 220));
  E.panel(g, x, y, w, 440, { r: 12, fill: '#FBFAF6', shadow: 1 });
  T(g, 'TAX INVOICE', x + 34, y + 56, 38, { wt: 800, color: '#1A1E28' }); T(g, 'No. 90005678', x + 34, y + 104, 28, { wt: 600, fam: 'mono', color: '#3B4456' });
  T(g, 'Bill to: BuildMart Stores', x + 34, y + 150, 26, { wt: 600, color: '#3B4456' });
  g.fillStyle = '#D5DAE3'; g.fillRect(x + 34, y + 180, w - 68, 3); [0, 1, 2].forEach(i => { g.fillStyle = '#E3E6EC'; rr(g, x + 34, y + 205 + i * 42, w - 68 - i * 60, 22, 6); g.fill(); });
  T(g, 'Total', x + 34, y + 385, 30, { wt: 700, color: '#3B4456' }); T(g, '₹64,90,000', x + w - 34, y + 385, 40, { wt: 800, fam: 'mono', align: 'right', color: '#1A1E28' });
  g.restore();
}

// ───────── 1. hook ─────────
const hook = {
  plan(s) { s._b = Math.max(s.t0 + 0.9, cue(s, 'billed', 0.6, s.t0)); return [['land', s.t0 + 0.1], ['pop', s._b]]; },
  draw(g, s, t) {
    rich(g, 'Paint delivered.', 540, sy(s, 345), 74, { wt: 700, align: 'center', maxw: CW });
    rich(g, '*₹64 lakh not billed yet*', 540, sy(s, 445), 70, { wt: 800, align: 'center', maxw: CW });
    truck(g, 270, sy(s, 700), 1.15, 1);
    mark(g, 'ok', 270, sy(s, 560), 64, ACC); T(g, 'Delivered to BM-INDORE', 270, sy(s, 790), 28, { wt: 700, align: 'center', color: PAL.dim });
    invoiceCard(g, 560, sy(s, 470), 420, 0.6 + 0.4 * ss(seg(t, s._b, s._b + 0.4)), { rot: 0.04, sc: 0.82 });
    person(g, 280, sy(s, 1140), 1.1, 'con', t, { mood: 'neutral', label: false });
    T(g, 'Finance', 280, sy(s, 1335), 32, { wt: 700, align: 'center', color: '#9FB4E8' });
    person(g, 760, sy(s, 1140), 1.1, 'dev', t, { mood: 'smug', label: false, look: -1 });
    T(g, 'Developer', 760, sy(s, 1335), 32, { wt: 700, align: 'center', color: ACC });
    tag(g, 'What happens inside SAP', 540, sy(s, 1410), ss(seg(t, s._b + 0.2, s._b + 0.5)), 36);
  },
};

// ───────── 2. VF01: one field ─────────
const vf01 = {
  plan(s) { s._o = Math.max(s.t0 + 0.6, cue(s, 'one', 0.35, s.t0)); s._d = Math.max(s._o + 0.6, cue(s, 'delivery', 0.5, s._o)); s._s = Math.max(s._d + 0.8, cue(s, 'save', 0.75, s._d));
    return [['pop', s._o], ['key', s._d], ['key', s._d + 0.2], ['press', s._s], ['notify', s._s + 0.4]]; },
  draw(g, s, t) {
    rich(g, '*VF01* = create billing', 540, sy(s, 345), 64, { wt: 700, align: 'center', maxw: CW });
    const f = seg(t, s._d, s._d + 0.5), lit = t >= s._o && t < s._s;
    win(g, X0, sy(s, 430), CW, 430, 'Create Billing Document', [['Billing Type', 'F2  Invoice', 1, false], ['Document (delivery)', '80001234', f, lit]],
      { status: t >= s._s + 0.3 ? 'Document 90005678 has been saved' : '', statusA: ss(seg(t, s._s + 0.3, s._s + 0.6)) });
    tag(g, 'One field: the delivery', 540, sy(s, 930), ss(seg(t, s._o, s._o + 0.3)), 38);
    const sa = ss(seg(t, s._s + 0.4, s._s + 0.8));
    chip(g, 'Invoice 90005678 · billing type F2', X0, sy(s, 1050), { px: 28, color: ACC, alpha: sa, dot: true });
  },
};

// ───────── 3. the invoice: prices, GST, total ─────────
const COLS = [[0, 300, 'Material'], [300, 140, 'Qty', 'right'], [440, 170, 'Price ₹', 'right'], [610, 290, 'Net ₹', 'right']];
const invoice = {
  plan(s) { s._k = seqCues(s, ['white', 'primer', 'net', 'eighteen', 'total'], 0.15, 0.85); return [['row', s._k[0]], ['row', s._k[1]], ['digit', s._k[2]], ['digit', s._k[3]], ['ping', s._k[4]]]; },
  draw(g, s, t) {
    rich(g, 'Prices come from the *order*', 540, sy(s, 345), 64, { wt: 700, align: 'center', maxw: CW });
    const C = [X0, sy(s, 420), CW, 720]; chrome(g, ...C, 'Invoice 90005678 (F2): Overview');
    table(g, C[0] + 20, C[1] + 90, C[2] - 40, COLS, [['PAINT-WHITE-20L', '2,000', '2,500', '50,00,000'], ['PRIMER-10L', '500', '1,000', '5,00,000']],
      { rowA: [seg(t, s._k[0], s._k[0] + 0.3), seg(t, s._k[1], s._k[1] + 0.3)], lit: t >= s._k[0] && t < s._k[1] ? 0 : (t >= s._k[1] && t < s._k[2] ? 1 : null) });
    const L = [['Net value', '55,00,000', s._k[2]], ['IGST 18%', '9,90,000', s._k[3]], ['Total', '64,90,000', s._k[4]]];
    L.forEach(([l, v, c], i) => { const a = ss(seg(t, c, c + 0.3)), y = C[1] + 330 + i * 120, tot = i === 2;
      if (a <= 0) return; g.save(); g.globalAlpha *= a;
      if (tot) { const p = new Path2D(); p.roundRect(C[0] + 20, y - 46, C[2] - 40, 92, 14); E.litShape(g, p, { accent: true, glowR: 24, bbox: [C[0] + 20, y - 46, C[2] - 40, 92] }); }
      else { g.fillStyle = '#FFFFFF'; rr(g, C[0] + 20, y - 46, C[2] - 40, 92, 14); g.fill(); }
      T(g, l, C[0] + 50, y, tot ? 44 : 38, { wt: 700, color: tot ? '#0A0B0F' : '#3B4456' });
      T(g, '₹' + v, C[0] + C[2] - 50, y, tot ? 52 : 42, { wt: 800, fam: 'mono', align: 'right', color: '#0A0B0F' }); g.restore(); });
    chip(g, 'GST on paint: 18%', X0, sy(s, 1210), { px: 26, color: ACC, alpha: ss(seg(t, s._k[3] + 0.3, s._k[3] + 0.6)) });
  },
};

// ───────── 4. posting: the accounting entry ─────────
const posting = {
  plan(s) { s._k = seqCues(s, ['owes', 'revenue', 'payable'], 0.25, 0.8); return [['draw', s.t0 + 0.2], ...s._k.map(c => ['land', c])]; },
  draw(g, s, t) {
    rich(g, 'Finance typed *nothing*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    journal(g, X0, sy(s, 430), CW, 'Accounting doc 90005678 · auto', [
      ['Dr', 'Customer BuildMart', '64,90,000', seg(t, s._k[0], s._k[0] + 0.4)],
      ['Cr', 'Sales revenue', '55,00,000', seg(t, s._k[1], s._k[1] + 0.4)],
      ['Cr', 'GST payable', '9,90,000', seg(t, s._k[2], s._k[2] + 0.4)]]);
    const a = ss(seg(t, s._k[2] + 0.5, s._k[2] + 0.8));
    tag(g, 'Debit = Credit · 64,90,000', 540, sy(s, 920), a, 38);
    chip(g, 'Billing doc → accounting doc, same click', X0, sy(s, 1040), { px: 26, color: ACC, alpha: a });
  },
};

// ───────── 5. what SAP did ─────────
const DID = [['Copied prices from the order', 'copied'], ['Worked out the GST', 'tax'], ['Open item due in 30 days', 'thirty'], ['Linked invoice to delivery', 'linked']];
const did = {
  plan(s) { s._k = seqCues(s, DID.map(d => d[1]), 0.2, 0.82); return s._k.map(c => ['tick', c]); },
  draw(g, s, t) {
    rich(g, 'SAP did this *by itself*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    ticks(g, X0, sy(s, 440), CW, DID.map(([l], i) => [l, s._k[i]]), t);
    chip(g, 'Payment terms NT30 → due 13.01.2027', X0, sy(s, 1050), { px: 26, color: ACC, alpha: ss(seg(t, s._k[2], s._k[2] + 0.3)) });
  },
};

// ───────── 6. built: e-invoice IRN ─────────
function qr(g, x, y, sz) { g.fillStyle = '#FFFFFF'; g.fillRect(x, y, sz, sz); const n = 13, c = sz / n; g.fillStyle = '#1A1E28';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const fin = (i < 4 && j < 4) || (i < 4 && j > 8) || (i > 8 && j < 4);
    if (fin ? ((i % 9 === 0 || i % 9 === 3 || j % 9 === 0 || j % 9 === 3) || ((i % 9) > 0 && (i % 9) < 3 && (j % 9) > 0 && (j % 9) < 3)) : ((i * 7 + j * 13 + i * j) % 3 === 0)) g.fillRect(x + i * c, y + j * c, c, c); } }
const built = {
  plan(s) { s._p = Math.max(s.t0 + 0.8, cue(s, 'portal', 0.35, s.t0)); s._r = Math.max(s._p + 0.8, cue(s, 'seconds', 0.55, s._p)); s._me = Math.max(s._r + 0.6, cue(s, 'built', 0.68, s._r));
    return [['whoosh', s._p - 0.3], ['notify', s._r], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'In India: *register* every invoice', 540, sy(s, 345), 60, { wt: 700, align: 'center', maxw: CW });
    // SAP box → portal box, IRN back
    const A = [X0, sy(s, 450), 360, 220], B = [X0 + 580, sy(s, 450), 360, 220];
    E.panel(g, ...A, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.5) }); T(g, 'SAP', A[0] + 180, A[1] + 80, 56, { wt: 800, align: 'center', color: ACC }); T(g, 'Invoice 90005678', A[0] + 180, A[1] + 155, 28, { wt: 700, fam: 'mono', align: 'center', color: PAL.dim });
    const pa = ss(seg(t, s._p - 0.2, s._p + 0.3));
    g.save(); g.globalAlpha *= pa; E.panel(g, ...B, { r: 24, fill: PAL.surf2, stroke: rgba('#7FB2FF', 0.7) }); T(g, 'e-Invoice', B[0] + 180, B[1] + 80, 48, { wt: 800, align: 'center', color: '#7FB2FF' }); T(g, 'portal (IRP)', B[0] + 180, B[1] + 150, 32, { wt: 700, align: 'center', color: PAL.dim }); g.restore();
    const k1 = eo(seg(t, s._p - 0.2, s._p + 0.5)), k2 = eo(seg(t, s._r - 0.4, s._r + 0.2));
    g.strokeStyle = ACC; g.lineWidth = 6; g.beginPath(); g.moveTo(A[0] + 370, A[1] + 80); g.lineTo(A[0] + 370 + 200 * k1, A[1] + 80); g.stroke();
    g.strokeStyle = '#7FB2FF'; g.beginPath(); g.moveTo(B[0] - 10, B[1] + 150); g.lineTo(B[0] - 10 - 200 * k2, B[1] + 150); g.stroke();
    const ra = ss(seg(t, s._r, s._r + 0.4));
    if (ra > 0) { g.save(); g.globalAlpha *= ra; E.panel(g, X0, sy(s, 720), CW, 200, { r: 24, fill: '#11141B', stroke: rgba(ACC, 0.6) });
      qr(g, X0 + 30, sy(s, 740), 160); T(g, 'IRN received', X0 + 230, sy(s, 780), 40, { wt: 800, color: ACC });
      T(g, 'a1f9…7c2e · signed QR', X0 + 230, sy(s, 850), 32, { wt: 700, fam: 'mono', color: PAL.dim }); g.restore(); }
    builtBubble(g, 110, sy(s, 1060), ss(seg(t, s._me, s._me + 0.3)), t, 'The code that gets it?');
  },
};
export default { hook, vf01, invoice, posting, did, built };
