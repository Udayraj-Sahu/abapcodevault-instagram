// sap_story · Order to Cash, episode 6: "Invoice saved. Where does the PDF come from?" (output RD00 + Adobe form).
// Scenes: hook (saved invoice, empty page) · output (output type RD00, medium email, timing on save) · form (the PDF
// builds piece by piece as each part is spoken) · rest (PDF, email, archive, green) · built (SFP form, "I built that").
import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { person } from '../characters.js';
import { tag, table, ticks, builtBubble, chrome } from './_o2c.js';
const { E, T, fitPx, rich, mark, cue, seqCues, chip, X0, CW, ACC } = H_;
const { PAL, clamp, lerp, seg, ss, eo, back, rr, rgba, TAU } = E;

function qr(g, x, y, sz) { g.fillStyle = '#FFFFFF'; g.fillRect(x, y, sz, sz); const n = 13, c = sz / n; g.fillStyle = '#1A1E28';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const fin = (i < 4 && j < 4) || (i < 4 && j > 8) || (i > 8 && j < 4);
    if (fin ? ((i % 9 === 0 || i % 9 === 3 || j % 9 === 0 || j % 9 === 3) || ((i % 9) > 0 && (i % 9) < 3 && (j % 9) > 0 && (j % 9) < 3)) : ((i * 7 + j * 13 + i * j) % 3 === 0)) g.fillRect(x + i * c, y + j * c, c, c); } }
// the PDF page; parts[0..4] = logo+GSTIN, address, items, tax, QR (0..1 each)
function pdf(g, x, y, w, h, parts, o = {}) {
  E.panel(g, x, y, w, h, { r: 12, fill: '#FBFAF6', shadow: 1 });
  if (o.dashed) { g.save(); g.setLineDash([16, 12]); g.strokeStyle = '#9AA3B5'; g.lineWidth = 4; rr(g, x + 20, y + 20, w - 40, h - 40, 10); g.stroke(); g.restore(); }
  const P = (i, fn) => { const a = parts[i] || 0; if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 2); g.translate(0, (1 - eo(clamp(a))) * -30); fn(); g.restore(); };
  P(0, () => { g.fillStyle = ACC; rr(g, x + 30, y + 30, 90, 90, 18); g.fill(); T(g, 'P', x + 75, y + 78, 60, { wt: 900, align: 'center', color: '#0A0B0F' });
    T(g, 'YOUR PAINTS LTD', x + 140, y + 62, 34, { wt: 800, color: '#1A1E28' }); T(g, 'GSTIN 27ABCDE1234F1Z5', x + 140, y + 104, 24, { wt: 700, fam: 'mono', color: '#3B4456' });
    T(g, 'TAX INVOICE 90005678', x + w - 30, y + 62, 24, { wt: 800, align: 'right', color: '#1A1E28' }); });
  P(1, () => { T(g, 'Bill to: BuildMart Stores', x + 30, y + 175, 30, { wt: 700, color: '#1A1E28' }); T(g, 'Ship to: BM-INDORE · PO-7781', x + 30, y + 218, 26, { wt: 600, color: '#3B4456' }); });
  P(2, () => { table(g, x + 30, y + 255, w - 60, [[0, 330, 'Item'], [330, 150, 'HSN'], [480, 110, 'Qty', 'right'], [590, w - 650, 'Net ₹', 'right']],
    [['PAINT-WHITE-20L', '3209', '2,000', '50,00,000'], ['PRIMER-10L', '3209', '500', '5,00,000']]); });
  P(3, () => { T(g, 'IGST 18%', x + 30, y + 470, 30, { wt: 700, color: '#3B4456' }); T(g, '₹9,90,000', x + w - 30, y + 470, 32, { wt: 800, fam: 'mono', align: 'right', color: '#1A1E28' });
    T(g, 'Total', x + 30, y + 525, 36, { wt: 800, color: '#1A1E28' }); T(g, '₹64,90,000', x + w - 30, y + 525, 40, { wt: 800, fam: 'mono', align: 'right', color: '#1A1E28' }); });
  P(4, () => { qr(g, x + 30, y + 565, 150); T(g, 'IRN a1f9…7c2e', x + 200, y + 610, 26, { wt: 700, fam: 'mono', color: '#3B4456' }); T(g, 'e-invoice QR', x + 200, y + 655, 26, { wt: 600, color: '#5A6274' }); });
}

// ───────── 1. hook ─────────
const hook = {
  plan(s) { s._q = Math.max(s.t0 + 0.8, cue(s, 'nobody', 0.5, s.t0)); return [['ping', s.t0 + 0.1], ['pop', s._q]]; },
  draw(g, s, t) {
    rich(g, 'Your invoice *PDF?*', 540, sy(s, 345), 80, { wt: 800, align: 'center', maxw: CW });
    rich(g, 'Nobody makes it *by hand.*', 540, sy(s, 445), 66, { wt: 700, align: 'center', maxw: CW });
    const C = [X0, sy(s, 530), 420, 150]; E.panel(g, ...C, { r: 24, fill: PAL.surf2, stroke: rgba(ACC, 0.6) });
    mark(g, 'ok', C[0] + 60, C[1] + 75, 54, ACC); T(g, 'Invoice 90005678', C[0] + 110, C[1] + 56, fitPx(g, 'Invoice 90005678', 34, 290, 700), { wt: 700 }); T(g, 'saved · ₹64,90,000', C[0] + 110, C[1] + 104, 28, { wt: 600, color: PAL.dim });
    // empty page with a big "?"
    const k = back(ss(seg(t, s._q - 0.1, s._q + 0.3)), 1.4);
    E.panel(g, X0 + 520, sy(s, 520), 420, 380, { r: 12, fill: '#FBFAF6', shadow: 1 });
    g.save(); g.setLineDash([16, 12]); g.strokeStyle = '#9AA3B5'; g.lineWidth = 4; rr(g, X0 + 540, sy(s, 540), 380, 340, 10); g.stroke(); g.restore();
    T(g, 'PDF', X0 + 730, sy(s, 600), 34, { wt: 800, align: 'center', color: '#9AA3B5' });
    g.save(); g.translate(X0 + 730, sy(s, 740)); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); T(g, '?', 0, 0, 220, { wt: 900, align: 'center', color: ACC }); g.restore();
    person(g, 230, sy(s, 1140), 1.05, 'con', t, { mood: 'sweat', label: false });
    T(g, 'Finance', 230, sy(s, 1330), 32, { wt: 700, align: 'center', color: '#9FB4E8' });
    person(g, 760, sy(s, 1140), 1.05, 'dev', t, { mood: 'smug', label: false, look: -1 });
    T(g, 'Developer', 760, sy(s, 1330), 32, { wt: 700, align: 'center', color: ACC });
  },
};

// ───────── 2. output: RD00, email, on save ─────────
const output = {
  plan(s) { s._k = seqCues(s, ['output', 'medium', 'timing'], 0.2, 0.75); return s._k.map(c => ['row', c]); },
  draw(g, s, t) {
    rich(g, 'SAP checks its *output* settings', 540, sy(s, 345), 60, { wt: 700, align: 'center', maxw: CW });
    const C = [X0, sy(s, 430), CW, 400]; chrome(g, ...C, 'Invoice 90005678: Output');
    const lit = s._k.findIndex((c, i) => t >= c && t < (s._k[i + 1] ?? 1e9));
    // the three settings as big rows
    [['Output type', 'RD00 · Invoice', 0], ['Medium', '5 · Email (external send)', 1], ['Timing', '4 · Immediately on save', 2]].forEach(([l, v, i]) => {
      const a = ss(seg(t, s._k[i], s._k[i] + 0.3)), y = C[1] + 100 + i * 96; if (a <= 0) return;
      g.save(); g.globalAlpha *= a; g.fillStyle = lit === i ? '#FFFBE6' : '#FFFFFF'; rr(g, C[0] + 20, y, C[2] - 40, 76, 10); g.fill();
      if (lit === i) { g.strokeStyle = '#E0A800'; g.lineWidth = 4; rr(g, C[0] + 20, y, C[2] - 40, 76, 10); g.stroke(); }
      T(g, l, C[0] + 44, y + 39, 28, { wt: 600, color: '#5A6274' }); T(g, v, C[0] + 250, y + 39, fitPx(g, v, 36, C[2] - 300, 700, 'mono'), { wt: 700, fam: 'mono', color: '#1A1E28' }); g.restore(); });
    tag(g, 'Which form · how · when', 540, sy(s, 920), ss(seg(t, s._k[2] + 0.5, s._k[2] + 0.8)), 38);
  },
};

// ───────── 3. form: the PDF builds as each part is spoken ─────────
const form = {
  plan(s) { s._pp = Math.max(s.t0 + 0.4, cue(s, 'program', 0.12, s.t0)); s._k = seqCues(s, ['logo', 'address', 'items', 'tax', 'scannable'], 0.3, 0.85);
    return [['draw', s._pp], ...s._k.map(c => ['land', c])]; },
  draw(g, s, t) {
    rich(g, 'A program *fills the form*', 540, sy(s, 345), 64, { wt: 700, align: 'center', maxw: CW });
    chip(g, 'Print program → reads invoice 90005678', X0, sy(s, 425), { px: 26, color: ACC, alpha: ss(seg(t, s._pp, s._pp + 0.3)), dot: true });
    pdf(g, X0, sy(s, 480), CW, 720, s._k.map(c => seg(t, c, c + 0.35)), { dashed: t < s._k[0] });
  },
};

// ───────── 4. the rest ─────────
const DID = [['Turned it into a PDF', 'pdf'], ['Emailed it to BuildMart', 'emails'], ['Stored a copy with the invoice', 'stores'], ['Output status: green', 'green']];
const rest = {
  plan(s) { s._k = seqCues(s, DID.map(d => d[1]), 0.22, 0.8); return s._k.map(c => ['tick', c]); },
  draw(g, s, t) {
    rich(g, 'Then SAP does *the rest*', 540, sy(s, 345), 68, { wt: 700, align: 'center', maxw: CW });
    ticks(g, X0, sy(s, 440), CW, DID.map(([l], i) => [l, s._k[i]]), t);
    const a = ss(seg(t, s._k[3], s._k[3] + 0.3));
    if (a > 0) { g.save(); g.globalAlpha *= a; g.fillStyle = '#28C840'; g.beginPath(); g.arc(X0 + 40, sy(s, 1050), 22, 0, TAU); g.fill(); g.restore();
      T(g, 'RD00 · processed successfully', X0 + 80, sy(s, 1050), 32, { wt: 700, fam: 'mono', color: PAL.text, alpha: a }); }
  },
};

// ───────── 5. built: the Adobe form ─────────
const built = {
  plan(s) { s._ad = Math.max(s.t0 + 0.4, cue(s, 'adobe', 0.2, s.t0)); s._sfp = Math.max(s._ad + 0.6, cue(s, 'layout', 0.45, s._ad)); s._me = Math.max(s._sfp + 1.0, cue(s, 'built', 0.68, s._sfp));
    return [['pop', s._ad], ['key', s._sfp], ['pop', s._me]]; },
  draw(g, s, t) {
    rich(g, 'Behind the PDF: *an Adobe form*', 540, sy(s, 345), 60, { wt: 700, align: 'center', maxw: CW });
    const C = [X0, sy(s, 430), CW, 460]; chrome(g, ...C, 'Form Builder (SFP): ZSD_INVOICE_GST');
    const a = ss(seg(t, s._ad, s._ad + 0.3));
    g.save(); g.globalAlpha *= a;
    ['Properties', 'Interface', 'Context', 'Layout'].forEach((l, i) => { const on = i === 3; g.fillStyle = on ? '#FFFBE6' : '#D5DAE3'; rr(g, C[0] + 24 + i * 222, C[1] + 84, 208, 54, 8); g.fill();
      if (on) { g.strokeStyle = '#E0A800'; g.lineWidth = 3; rr(g, C[0] + 24 + i * 222, C[1] + 84, 208, 54, 8); g.stroke(); }
      T(g, l, C[0] + 128 + i * 222, C[1] + 112, 26, { wt: 700, align: 'center', color: '#3B4456' }); });
    // mini layout preview with blocks
    g.fillStyle = '#FFFFFF'; rr(g, C[0] + 24, C[1] + 160, C[2] - 48, 270, 10); g.fill();
    [['LOGO', 0, 0, 160, 70], ['HEADER: GSTIN, invoice no.', 180, 0, 690, 70], ['ADDRESS', 0, 90, 420, 60], ['ITEMS table (HSN, qty, net)', 0, 170, 870, 50], ['QR', 760, 90, 110, 60]].forEach(([l, bx, by, bw, bh], i) => {
      const k = ss(seg(t, s._ad + 0.2 + i * 0.15, s._ad + 0.5 + i * 0.15)); g.save(); g.globalAlpha *= k; g.fillStyle = rgba(ACC, 0.18); rr(g, C[0] + 40 + bx, C[1] + 175 + by, bw, bh, 6); g.fill();
      g.strokeStyle = ACC; g.lineWidth = 2; rr(g, C[0] + 40 + bx, C[1] + 175 + by, bw, bh, 6); g.stroke();
      T(g, l, C[0] + 52 + bx, C[1] + 175 + by + bh / 2, fitPx(g, l, 22, bw - 20, 700, 'mono'), { wt: 700, fam: 'mono', color: '#3B4456' }); g.restore(); });
    g.restore();
    chip(g, 'Layout · logic · email = the developer', X0, sy(s, 940), { px: 26, color: ACC, alpha: ss(seg(t, s._sfp, s._sfp + 0.3)) });
    builtBubble(g, 110, sy(s, 1080), ss(seg(t, s._me, s._me + 0.3)), t, 'The whole invoice PDF?');
  },
};
export default { hook, output, form, rest, built };
