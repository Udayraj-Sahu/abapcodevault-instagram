// CDS & RAP Mastery Day 13: annotations you must know (cinematic engine + isometric map camera, 25 Dec 2026)
// CREATIVE DIRECTION: "The post office parcel counter". One corrugated-cardboard isometric board (REEL_ENGINE_RULES 7.13);
// a red painted route links six post-office stations and ONE parcel hops along it in an arc, the camera gliding after it,
// earlier stations softly blurred. Analogy start to end: an annotation is the label on a parcel: it never changes what is
// inside, it tells every counter how to handle it (the view's data stays the same, the tools around it read the labels).
// Stations: counter (no labels, Fiori preview: 500 what?) -> label printer (@ = annotation, header vs field) -> guard gate
// (#CHECK, EndUserText.label) -> scale (currencyCode, text.element) -> shop window (allowExtensions, UI.lineItem /
// selectionField) -> x-ray tunnel (insider: same SQL CREATE with or without them).
// Motion: headline = each word slammed down like a rubber stamp on an airmail envelope; wrong = the empty preview gets a
// red RETURN TO SENDER stamp and slides back out; entrance = the parcel is tossed in an arc and lands with a squash;
// emphasis = a red postmark ring drawn around the key token; labels = brown luggage tags on a string; numbers = a
// franking-machine counter clicking digit by digit. NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#3E231C', BG2 = '#5A3326', CARD = '#C99A62', CARD2 = '#B8874F', KRAFT = '#D8B27A', POST = '#C8312B', INK = '#1E2433', CREAM = '#FFF4DE', GRN = '#2F8F57', BLUE = '#2F5DA8', STEEL = '#7D8790', TAG = '#E9C98F';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'post';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { counter: [0, 0], printer: [950, 0], guard: [950, 950], scale: [1900, 950], window: [1900, 1900], xray: [950, 1900] };
const ORDER = ['counter', 'printer', 'guard', 'scale', 'window', 'xray'];
const camOn = (k, dolly = 0, rot = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 230, y + 230); return { x: c.x, y: c.y + dy, dolly, rot }; };
const P2 = (x, y, z = 0) => isoPt(x, y, z);
// which station the parcel is at, and when it hops (same windows as the camera glides)
const HOPS = () => [[C.s4, 'counter', 'printer'], [C.s5, 'printer', 'guard'], [C.s6, 'guard', 'scale'], [C.s7, 'scale', 'window'], [C.s8, 'window', 'xray']];
function parcelPos(t) {
  let pos = ST.counter, z = 0, squash = 0;
  for (const [w, a, b] of HOPS()) { if (t < w) break; const k = seg(t, w, w + 0.95); const A = ST[a], B = ST[b];
    pos = [lerp(A[0], B[0], eio(k)), lerp(A[1], B[1], eio(k))]; z = Math.sin(Math.PI * k) * 300; squash = k >= 1 ? Math.max(0, 1 - (t - w - 0.95) * 4) : 0; }
  return { x: pos[0] + 250, y: pos[1] + 250, z, squash };
}
// annotation tags that end up on the parcel (one per explained annotation)
const TAGS = () => [C.termW, C.checkW, C.labelW, C.curW, C.textW, C.extW, C.lineW];

// ───────── board ─────────
function board(g, t) {
  isoTile(g, -420, -420, 2900, 2900, CARD, { edge: 'rgba(30,20,10,0.3)' });
  g.strokeStyle = 'rgba(90,55,20,0.14)'; g.lineWidth = 3;   // corrugation ribs
  for (let x = -420; x <= 2480; x += 46) { const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  // red painted route between the stations (dashed)
  g.save(); g.strokeStyle = 'rgba(200,49,43,0.75)'; g.lineWidth = 10; g.setLineDash([34, 26]); g.lineCap = 'round'; g.beginPath();
  ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 260, y + 260); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); g.restore();
  // packing tape strips on the board edge
  g.fillStyle = 'rgba(230,200,140,0.5)'; [[-420, 600], [-420, 1700]].forEach(([x, y]) => { g.beginPath(); [[x, y], [x + 300, y], [x + 300, y + 90], [x, y + 90]].map(([a, b]) => P2(a, b)).forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.fill(); });
}
function base(g, k, col = CARD2) { const [x, y] = ST[k]; isoTile(g, x, y, 520, 520, col, { z: 18, edge: 'rgba(30,20,10,0.32)' }); }
function plate(g, x, y, z, s, col = POST, a = 1) {   // small enamel sign on a post
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.fillStyle = STEEL; g.fillRect(px - 3, py, 6, 60);
  g.font = '900 26px InterTight'; const w = g.measureText(s).width + 36; g.fillStyle = col; rr(g, px - w / 2, py - 44, w, 46, 8); g.fill(); txt(g, s, px, py - 20, 26, { color: CREAM, align: 'center', wt: 900 }); g.restore();
}
function ltag(g, x, y, z, s, a = 1, col = TAG, fg = INK) {   // brown luggage tag on a string, standing on the board
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2.5); g.translate(px, py - lerp(40, 0, eo(clamp(a)))); g.rotate(Math.sin(a * 8) * (1 - clamp(a)) * 0.2 - 0.04);
  g.font = '900 28px InterTight'; const w = g.measureText(s).width + 64; lift(g, 8, 0.35);
  g.fillStyle = col; g.beginPath(); g.moveTo(-w / 2 + 22, -26); g.lineTo(w / 2, -26); g.lineTo(w / 2, 26); g.lineTo(-w / 2 + 22, 26); g.lineTo(-w / 2, 0); g.closePath(); g.fill(); flat(g);
  g.strokeStyle = 'rgba(60,40,15,0.45)'; g.lineWidth = 2; g.stroke(); g.fillStyle = BG; g.beginPath(); g.arc(-w / 2 + 16, 0, 6, 0, TAU); g.fill();
  g.strokeStyle = '#8A6A3A'; g.lineWidth = 2; g.beginPath(); g.moveTo(-w / 2 + 16, 0); g.quadraticCurveTo(-w / 2 - 20, -30, -w / 2 - 34, -10); g.stroke();
  txt(g, s, 8, 1, 28, { color: fg, align: 'center', wt: 900 }); g.restore();
}
function parcel(g, t) {   // the one parcel that travels the route; its luggage tags pile up
  const p = parcelPos(t), sq = Math.sin(p.squash * Math.PI) * 0.18, w = 150, hgt = 110 * (1 - sq);
  const [sx, sy] = P2(p.x + 75, p.y + 75, 20); g.save(); g.fillStyle = 'rgba(20,10,5,0.22)'; g.beginPath(); g.ellipse(sx, sy, 120 - p.z * 0.12, 60 - p.z * 0.06, 0, 0, TAU); g.fill(); g.restore();
  isoBox(g, p.x, p.y, 20 + p.z, w, w, hgt, KRAFT, { edge: 'rgba(60,40,15,0.5)' });
  g.strokeStyle = '#8A3A22'; g.lineWidth = 4; const zt = 20 + p.z + hgt;   // twine cross on top
  [[[p.x + w / 2, p.y], [p.x + w / 2, p.y + w]], [[p.x, p.y + w / 2], [p.x + w, p.y + w / 2]]].forEach(([a, b]) => { const [x0, y0] = P2(a[0], a[1], zt), [x1, y1] = P2(b[0], b[1], zt); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); });
  const n = TAGS().filter(w0 => t > w0).length, cols = [POST, BLUE, TAG, GRN, '#E39B2D', '#7A4FA0', '#2C8C8C'];
  for (let i = 0; i < n; i++) { const [tx, ty] = P2(p.x + 20 + i * 18, p.y + w, 20 + p.z + hgt * 0.55); const k = clamp((t - TAGS()[i]) * 3);
    g.save(); g.translate(tx, ty); g.rotate(0.35 + Math.sin(t * 3 + i) * 0.05); g.globalAlpha = k; g.fillStyle = cols[i]; rr(g, -4, 4, 26, 40 * k, 4); g.fill(); g.restore(); }
}
// station 1: post counter with the Fiori preview monitor
function counter(g, t) {
  base(g, 'counter'); const [x, y] = ST.counter;
  isoBox(g, x + 40, y + 330, 18, 440, 140, 100, '#8E3A2A'); isoBox(g, x + 30, y + 320, 118, 460, 160, 14, CREAM);
  isoBox(g, x + 330, y + 60, 18, 40, 140, 150, '#2B2F3A'); isoBox(g, x + 300, y + 40, 168, 70, 180, 120, '#2B2F3A');   // monitor on a stand
  const [mx, my] = P2(x + 335, y + 220, 228); g.save(); g.translate(mx, my); g.transform(1, -0.58, 0, 1, 0, 0); g.fillStyle = '#EAF1F8'; g.fillRect(-60, -50, 120, 90);
  const bad = at(C.amtW)(t); g.fillStyle = bad > 0 ? POST : '#9AA6B2'; g.fillRect(-48, -36, 70, 12); g.fillStyle = '#9AA6B2'; g.fillRect(-48, -14, 50, 12); g.fillRect(-48, 8, 84, 12); g.restore();
  plate(g, x + 80, y + 470, 150, 'COUNTER 1', POST);
}
// station 2: label printer prints the @ label
function printer(g, t) {
  base(g, 'printer'); const [x, y] = ST.printer, k = at(C.termW, 1.0)(t);
  isoBox(g, x + 120, y + 120, 18, 220, 200, 120, '#3B4250'); isoBox(g, x + 140, y + 140, 138, 180, 160, 14, '#565E6E');
  const len = 170 * eo(k); if (k > 0) { isoBox(g, x + 340, y + 170, 70, len, 100, 6, CREAM, { edge: 'rgba(0,0,0,0.3)', lw: 1.5 });
    const [lx, ly] = P2(x + 340 + len * 0.6, y + 220, 76); txt(g, '@', lx, ly - 4, 58, { color: POST, align: 'center', wt: 900, fam: 'JBMono' }); }
  ltag(g, x + 260, y + 460, 120, 'Header: above define', at(C.headW)(t), TAG); ltag(g, x + 260, y + 460, 30, 'Field: above the field', at(C.fieldW)(t), '#CFE3D3');
}
// station 3: guard gate (#CHECK) + name board (EndUserText.label)
function guard(g, t) {
  base(g, 'guard'); const [x, y] = ST.guard, up = eio(at(C.guardW, 0.8)(t));
  isoBox(g, x + 60, y + 60, 18, 150, 150, 200, '#E7DCC8'); isoBox(g, x + 50, y + 50, 218, 170, 170, 22, POST);   // booth
  isoBox(g, x + 300, y + 80, 18, 36, 36, 120, STEEL);   // barrier post
  const [bx, by] = P2(x + 318, y + 98, 130), ang = lerp(0.48, -1.05, up), L = 300; g.save(); g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { g.strokeStyle = i % 2 ? CREAM : POST; g.lineWidth = 18; const a0 = i / 6, a1 = (i + 1) / 6; g.beginPath(); g.moveTo(bx + Math.cos(ang) * L * a0, by + Math.sin(ang) * L * a0); g.lineTo(bx + Math.cos(ang) * L * a1, by + Math.sin(ang) * L * a1); g.stroke(); } g.restore();
  plate(g, x + 135, y + 300, 240, '#CHECK', GRN, at(C.checkW)(t));
  const nb = at(C.labelW, 0.7)(t); if (nb > 0) { isoBox(g, x + 360, y + 330, 18, 120, 30, 90 * eo(nb), '#6B4A2B'); ltag(g, x + 420, y + 345, 150 * eo(nb), "'Sales order items'", nb, CREAM); }
}
// station 4: platform scale (currency) + text tag
function scale(g, t) {
  base(g, 'scale'); const [x, y] = ST.scale;
  isoBox(g, x + 300, y + 60, 18, 180, 180, 40, '#5C6670'); isoBox(g, x + 315, y + 75, 58, 150, 150, 10, '#C6CDD3');
  isoBox(g, x + 120, y + 80, 18, 120, 60, 160, '#3B4250');   // franking counter column
  const [fx, fy] = P2(x + 180, y + 110, 190), r = at(C.rupW, 0.6)(t); g.save(); g.fillStyle = '#14161C'; rr(g, fx - 92, fy - 34, 184, 62, 8); g.fill();
  const digits = '500'.split(''); digits.forEach((d, i) => { const k = at(C.amtScaleW + i * 0.12, 0.3)(t); txt(g, k > 0 ? d : '0', fx - 60 + i * 34, fy - 2 - (1 - eo(k || 1)) * 10, 40, { color: '#F4E3B0', align: 'center', wt: 800, fam: 'JBMono' }); });
  if (r > 0) { g.globalAlpha = clamp(r * 2); txt(g, '₹', fx + 56, fy - 2, 40, { color: '#7CE0A0', align: 'center', wt: 900 }); } g.restore();
  ltag(g, x + 140, y + 420, 40, r > 0 ? '500.00 INR' : '500.00 ?', at(C.curW)(t), r > 0 ? '#CFE3D3' : '#F3C2B8');
  const lp = at(C.lapW, 0.6)(t); ltag(g, x + 420, y + 420, 40, lp > 0 ? 'M-100  Laptop' : 'M-100', at(C.textW)(t), lp > 0 ? '#CFE3D3' : TAG);
}
// station 5: shop window (Fiori list report: columns + filter bar, extension drawer)
function windowSt(g, t) {
  base(g, 'window'); const [x, y] = ST.window;
  isoBox(g, x + 60, y + 60, 18, 400, 60, 260, '#2B2F3A'); const [wx, wy] = P2(x + 60, y + 120, 270);
  g.save(); g.translate(wx, wy); g.transform(0.866, 0.5, 0, 1, 0, 0); g.fillStyle = '#EEF3F8'; g.fillRect(14, 10, 372, 230); if (!(t > C.colW)) txt(g, 'no columns', 200, 150, 26, { color: '#9AA6B2', align: 'center', wt: 800 });
  const fb = at(C.filW)(t); if (fb > 0) { g.globalAlpha = clamp(fb * 2); g.fillStyle = '#C9D6E6'; g.fillRect(26, 22, 348 * eo(fb), 34); txt(g, 'Material ▾', 40, 39, 18, { color: INK, wt: 800 }); g.globalAlpha = 1; }
  ['Item', 'Material', 'Amount'].forEach((h, i) => { const k = at(C.colW + i * 0.25)(t); if (k <= 0) return; g.globalAlpha = clamp(k * 2); g.fillStyle = BLUE; g.fillRect(26 + i * 118, 70, 108, 26); txt(g, h, 32 + i * 118, 83, 16, { color: '#fff', wt: 800 });
    for (let r = 0; r < 4; r++) { g.fillStyle = '#B9C4D0'; g.fillRect(26 + i * 118, 108 + r * 30, 80 - r * 6, 12); } g.globalAlpha = 1; }); g.restore();
  const ex = at(C.sepW, 0.8)(t); if (ex > 0) { isoBox(g, x + 300, y + 330, 18, 160, 130, 60, '#8E3A2A'); isoBox(g, lerp(x + 300, x + 300, 1), lerp(y + 330, y + 400, eo(ex)), 78, 150, 120, 12, CREAM);
    ltag(g, x + 380, y + 470, 110, 'separate file', ex, TAG); }
}
// station 6: x-ray tunnel: the inside is the same with or without labels
function xray(g, t) {
  base(g, 'xray'); const [x, y] = ST.xray;
  isoBox(g, x + 80, y + 140, 18, 360, 220, 200, '#5C6670'); isoBox(g, x + 70, y + 130, 218, 380, 240, 18, POST);
  const k = at(C.showW, 0.8)(t); if (k > 0) { const [sx, sy] = P2(x + 260, y + 360, 120); g.save(); g.globalAlpha = clamp(k * 2); g.fillStyle = '#10232E'; rr(g, sx - 150, sy - 90, 300, 150, 10); g.fill();
    g.strokeStyle = '#8FD3E8'; g.lineWidth = 3; [[-95, 'labels'], [55, 'none']].forEach(([dx]) => { g.strokeRect(sx + dx - 40, sy - 55, 80, 70); }); txt(g, '=', sx, sy - 20, 54, { color: '#F4E3B0', align: 'center', wt: 900 });
    txt(g, 'SELECT', sx - 95, sy - 20, 18, { color: '#8FD3E8', align: 'center', wt: 800, fam: 'JBMono' }); txt(g, 'SELECT', sx + 55, sy - 20, 18, { color: '#8FD3E8', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
  ltag(g, x + 260, y + 470, 40, 'same SQL', at(C.sameW)(t), '#CFE3D3');
}
const DRAW = { counter, printer, guard, scale, window: windowSt, xray };

// ───────── screen kit: airmail envelope headlines, customs-slip code cards ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each word slammed down like a rubber stamp
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.25, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, x0, y0, bw, bh, 6); g.fill(); flat(g);
  g.save(); rr(g, x0, y0, bw, bh, 6); g.clip(); g.lineWidth = 14; for (let i = -2; i < (bw + bh) / 36 + 2; i++) { g.strokeStyle = i % 2 ? POST : BLUE; g.beginPath(); const sx = x0 + i * 36; g.moveTo(sx, y0); g.lineTo(sx - 18, y0 + 12); g.stroke(); g.beginPath(); g.moveTo(sx, y0 + bh); g.lineTo(sx - 18, y0 + bh - 12); g.stroke(); } g.restore();
  let wi = 0; lines.forEach((l, i) => { const ws = l.split(' '); let x = CX - g.measureText(l).width / 2; const yy = y0 + 22 + lh * (i + 0.5);
    ws.forEach(w => { const ww = g.measureText(w + ' ').width, k = seg(t, t0 + wi * 0.09, t0 + wi * 0.09 + 0.22); wi++; if (k > 0) {
      const sc = lerp(1.7, 1, eo(k)), on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()), wd = g.measureText(w).width;
      g.save(); g.translate(x + wd / 2, yy); g.scale(sc, sc); g.rotate((1 - k) * 0.12 + (on ? -0.02 : 0)); g.globalAlpha = clamp(k * 1.6); txt(g, w, -wd / 2, 0, size, { color: on ? POST : INK, wt: 900 }); g.restore(); }
      x += ww; }); });
  g.restore();
}
function postmark(g, x, y, w, k) { if (k <= 0) return; g.save(); g.strokeStyle = POST; g.lineWidth = 4; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(x + w / 2, y, w / 2 + 16, 26, -0.05, -Math.PI / 2, -Math.PI / 2 + TAU * eo(clamp(k * 1.5))); g.stroke(); g.restore(); }
function slip(g, x, y, title, lines, o = {}) {   // customs-slip code card (kraft paper)
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 28, lh = 50, h = 92 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(50, 0, eo(clamp(a))));
  lift(g, 16, 0.45); g.fillStyle = '#F2E2C4'; rr(g, -w / 2, 0, w, h, 8); g.fill(); flat(g); g.strokeStyle = '#8A6A3A'; g.lineWidth = 3; g.stroke();
  g.fillStyle = INK; rr(g, -w / 2, 0, w, 54, { upperLeft: 8, upperRight: 8 }); g.fill(); txt(g, title, -w / 2 + 24, 28, 24, { color: CREAM, wt: 900, ls: 2 });
  g.strokeStyle = 'rgba(138,106,58,0.35)'; g.lineWidth = 1.5; g.setLineDash([6, 6]); for (let i = 1; i < lines.length; i++) { g.beginPath(); g.moveTo(-w / 2 + 20, 62 + i * lh); g.lineTo(w / 2 - 20, 62 + i * lh); g.stroke(); } g.setLineDash([]);
  lines.forEach((l, i) => { const yy = 86 + i * lh, on = o.lit ? o.lit(i) : 1; let xx = -w / 2 + 30; g.globalAlpha = clamp(a * 2) * (0.25 + 0.75 * clamp(on * 2));
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      txt(g, tk, xx, yy, px, { color: tk.startsWith('@') ? POST : /^'|'\]?,?$/.test(tk) ? GRN : /^#/.test(tk) ? BLUE : /^(define|view|entity|as|select|from|true)$/.test(tk) ? BLUE : INK, fam: 'JBMono', wt: 700 });
      if (hot > 0) postmark(g, xx, yy, tw, hot); xx += tw; }); });
  g.restore();
}
function finish(g, t, y = 452) {   // finish line: 6 luggage tags, each fills when its annotation is explained
  const ws = [C.checkW, C.labelW, C.curW, C.textW, C.extW, C.lineW]; g.save();
  for (let i = 0; i < 6; i++) { const x = CX - 375 + i * 150, on = at(ws[i], 0.4)(t), bump = Math.sin(clamp(on) * Math.PI) * 10;
    g.fillStyle = on > 0 ? (i < 2 ? POST : i < 4 ? GRN : BLUE) : 'rgba(255,244,222,0.18)'; g.beginPath(); g.moveTo(x - 50, y - 30 - bump); g.lineTo(x + 62, y - 30 - bump); g.lineTo(x + 62, y + 30 - bump); g.lineTo(x - 50, y + 30 - bump); g.lineTo(x - 66, y - bump); g.closePath(); g.fill();
    g.fillStyle = BG; g.beginPath(); g.arc(x - 48, y - bump, 6, 0, TAU); g.fill(); txt(g, String(i + 1), x + 8, y - bump + 1, 34, { color: on > 0 ? CREAM : 'rgba(255,244,222,0.55)', align: 'center', wt: 900 }); }
  g.restore();
}
function preview(g, y, t) {   // the bare Fiori preview of a view with no annotations
  const a = at(C.s3 + 0.1)(t), out = at(C.rtsW + 0.5, 0.7)(t); if (a <= 0 || out >= 1) return; g.save(); g.globalAlpha = clamp(a * 2); g.translate(lerp(0, -1200, eio(out)), lerp(50, 0, eo(a)));
  const w = 900, x0 = CX - w / 2; lift(g, 16, 0.4); g.fillStyle = '#F4F7FA'; rr(g, x0, y, w, 380, 12); g.fill(); flat(g);
  g.fillStyle = '#354A5F'; rr(g, x0, y, w, 60, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, 'Fiori preview  ·  ZI_SalesItem', x0 + 26, y + 31, 26, { color: '#fff', wt: 800 });
  [['NetAmount', '500.00', C.amtW, C.whatW, '500 what?'], ['Material', 'M-100', C.matW, C.nameW, 'no name'], ['Columns', '(empty list)', C.emptyW, C.emptyW + 0.3, 'pick them']].forEach(([f, v, w0, w1, bad], i) => {
    const k = at(w0)(t), b = at(w1)(t); if (k <= 0) return; const yy = y + 110 + i * 90; g.globalAlpha = clamp(a * 2) * clamp(k * 2);
    txt(g, f, x0 + 30, yy, 30, { color: '#556677', wt: 700, fam: 'JBMono' }); txt(g, v, x0 + 330, yy, 32, { color: INK, wt: 800, fam: 'JBMono' });
    if (b > 0) { g.save(); g.globalAlpha *= clamp(b * 2); g.font = '900 28px InterTight'; const bw = g.measureText(bad).width + 36; g.fillStyle = POST; rr(g, x0 + w - 40 - bw, yy - 24, bw, 48, 24); g.fill(); txt(g, bad, x0 + w - 40 - bw / 2, yy + 1, 28, { color: '#fff', align: 'center', wt: 900 }); g.restore(); } });
  const st = at(C.rtsW, 0.25)(t); if (st > 0) { g.save(); g.globalAlpha = clamp(st * 2); g.translate(CX, y + 200); g.rotate(-0.16); const sc = lerp(1.8, 1, eo(st)); g.scale(sc, sc);
    g.strokeStyle = POST; g.lineWidth = 8; rr(g, -330, -62, 660, 124, 14); g.stroke(); g.lineWidth = 3; rr(g, -318, -50, 636, 100, 10); g.stroke(); txt(g, 'RETURN TO SENDER', 0, 2, 56, { color: POST, align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}
function bubble(g, x, y, s, a, w = 720) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(w / 2 - 170, 50); g.lineTo(w / 2 - 120, 124); g.lineTo(w / 2 - 90, 52); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 10); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('counter', -0.08, -0.01)], [C.s3 - 0.2, camOn('counter', 0.0, 0, 50), 'o'], [C.s4 - 0.1, camOn('counter', 0.02, 0.004, 50), 'lin'],
    [C.s4 + 0.95, camOn('printer', -0.1, 0.012), 'io'], [C.s5 - 0.1, camOn('printer', -0.02, 0.006), 'lin'],
    [C.s5 + 0.95, camOn('guard', -0.14, -0.012), 'io'], [C.s6 - 0.1, camOn('guard', -0.06, -0.004), 'lin'],
    [C.s6 + 0.95, camOn('scale', -0.06, 0.01), 'io'], [C.s7 - 0.1, camOn('scale', 0.02, 0.002), 'lin'],
    [C.s7 + 0.95, camOn('window', -0.12, -0.008), 'io'], [C.s8 - 0.1, camOn('window', -0.04, 0), 'lin'],
    [C.s8 + 0.95, camOn('xray', -0.04, 0.008), 'io'], [C.s9 - 0.1, camOn('xray', 0.03, 0), 'lin'],
    [C.s9 + 2.2, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 240, dolly: -1.35, rot: 0 }, 'io'], [C.end, { ...isoCam(1180, 1180), y: isoCam(1180, 1180).y + 230, dolly: -1.42 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 260, y + 260); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2, t));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s4 + 0.6) { const [fx, fy] = P2(ST.counter[0] + 150, ST.counter[1] + 170, 18), s = 0.85;   // the asker: a curious fresher
      actor(g2, fx, fy - 160 * s, s, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t < C.rtsW ? 'facepalm' : 'point', mood: t < C.s3 ? 'think' : t < C.rtsW ? 'sweat' : 'happy', look: 1, talk: t > C.s2 && t < C.s2 + 1.8 }); }
    if (t > C.s2 && t < C.s4 + 0.6) { const [sx, sy] = P2(ST.counter[0] + 150, ST.counter[1] + 470, 18), s = 0.8;   // postmaster behind the counter
      actor(g2, sx, sy - 160 * s, s, t, 'shopkeeper', SEED() + 'post', { pose: t > C.parcelW ? 'point' : 'wave', mood: 'happy', look: -1, alpha: seg(t, C.s2, C.s2 + 0.6), talk: t > C.parcelW && t < C.s3 }); }
    if (t > C.s5 - 0.5 && t < C.s6 + 0.8) { const [gx, gy] = P2(ST.guard[0] + 250, ST.guard[1] + 220, 18), s = 0.8;   // the guard at the gate
      actor(g2, gx, gy - 160 * s, s, t, 'driver', SEED() + 'guard', { pose: t > C.guardW ? 'point' : 'cross', mood: t > C.guardW ? 'happy' : 'smug', look: -1, alpha: seg(t, C.s5 - 0.5, C.s5 + 0.2) }); }
    parcel(g2, t);
  });
  // ───── screen layer (y 150-1440; captions sit below) ─────
  if (t < C.s2) { headline(g, ['6 annotations', 'you must know'], 150, 86, t, -1, ['6', 'annotations']); finish(g, t);
    slip(g, CX, 1010, 'ZI_SALESITEM  ·  THE LABELS', ['@AccessControl.authorizationCheck: #CHECK', "@EndUserText.label: 'Sales order items'", '@Semantics.amount.currencyCode: ...', '@ObjectModel.text.element: [...]', '@UI.lineItem: [{ position: 10 }]'], { a: 1 }); }
  else if (t < C.s3) { headline(g, ['A label, not', "what's inside"], 150, 84, t, C.s2, ['label']); bubble(g, CX + 40, 600, 'What are these @ lines?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 680);
    chip(g, 1250, 'Label = how to handle it. Inside = same', at(C.labelSayW)(t), CREAM, INK, 32); }
  else if (t < C.s4) { headline(g, ['No labels:', '500 what?'], 150, 86, t, C.s3, ['500', 'what']); preview(g, 980, t); }
  else if (t < C.s5) { headline(g, ["That's called", 'an annotation'], 150, 84, t, C.s4, ['annotation']);
    slip(g, CX, 1010, 'WHERE THE LABELS GO', ["@EndUserText.label: 'Sales items'", 'define view entity ZI_SalesItem ...', '  @Semantics.amount.currencyCode: ...', '  netwr as NetAmount,'], { a: at(C.termW - 0.2)(t), lit: i => (i < 2 ? at(C.headW)(t) : at(C.fieldW)(t)) || (t < C.headW ? 1 : 0), hot: (i, tk) => (i === 0 && tk.startsWith('@') ? at(C.headW)(t) : i === 2 && tk.startsWith('@') ? at(C.fieldW)(t) : 0) }); }
  else if (t < C.s6) { headline(g, ['Who may read it,', 'what it is called'], 150, 76, t, C.s5, ['read', 'called']); finish(g, t);
    slip(g, CX, 1080, '1 + 2  ·  HEADER', ['@AccessControl.authorizationCheck: #CHECK', "@EndUserText.label: 'Sales order items'"], { a: at(C.checkW - 0.2)(t), lit: i => (i ? at(C.labelW)(t) : 1), hot: (i, tk) => (i === 0 && tk === '#CHECK' ? at(C.guardW)(t) : 0) }); }
  else if (t < C.s7) { headline(g, ['Money gets its', 'currency, IDs a name'], 150, 74, t, C.s6, ['currency', 'name']); finish(g, t);
    slip(g, CX, 1030, '3 + 4  ·  FIELDS', ["@Semantics.amount.currencyCode: 'Currency'", 'netwr as NetAmount,', "@ObjectModel.text.element: ['MaterialName']", 'matnr as Material,'], { a: at(C.curW - 0.2)(t), px: 27, lit: i => (i < 2 ? 1 : at(C.textW)(t)), hot: (i, tk) => (i === 0 && tk === "'Currency'" ? at(C.rupW)(t) : i === 2 && tk === "['MaterialName']" ? at(C.lapW)(t) : 0) }); }
  else if (t < C.s8) { headline(g, ['Columns and filters', 'without UI code'], 150, 74, t, C.s7, ['columns', 'filters']); finish(g, t);
    slip(g, CX, 1030, '5 + 6  ·  FIORI', ['@Metadata.allowExtensions: true', '@UI.lineItem: [{ position: 10 }]', '@UI.selectionField: [{ position: 10 }]', 'matnr as Material,'], { a: at(C.extW - 0.2)(t), lit: i => (i === 0 ? 1 : at(C.lineW)(t)), hot: (i, tk) => (i === 1 && tk === '@UI.lineItem:' ? at(C.colW)(t) : i === 2 && tk === '@UI.selectionField:' ? at(C.filW)(t) : 0) }); }
  else if (t < C.s9) { headline(g, ['Insider: same SQL,', 'with or without'], 150, 76, t, C.s8, ['same', 'sql']);
    chip(g, 1120, 'Show SQL CREATE Statement', at(C.showW)(t), INK, CREAM, 34); chip(g, 1240, 'The frameworks read the labels', at(C.fwW)(t), CREAM, INK, 32); }
  else { headline(g, ['Labels on the parcel,', 'not the parcel'], 150, 72, t, C.s9, ['labels', 'not']); finish(g, t);
    chip(g, 1180, 'Which one gives 500 its currency? Comment it', at(C.cmW - 0.1)(t), TAG, INK, 30);
    chip(g, 1290, 'Day 14 tomorrow 10 AM: debug a CDS view', at(C.nextW - 0.1)(t), CREAM, INK, 28); }
  vignette(g, 0.4); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.parcelW = K(s, 'parcel', 0.45); C.labelSayW = Math.max(C.parcelW + 0.8, K(s, 'label', 0.65, C.parcelW)); return [['pop', s.t0 + 0.2], ['tick', C.parcelW]]; }),
  break: S(3, s => { C.amtW = Math.max(s.t0 + 0.5, K(s, 'amount', 0.3)); C.whatW = Math.max(C.amtW + 0.6, K(s, 'what', 0.42, C.amtW));
    C.matW = Math.max(C.whatW + 0.4, K(s, 'material', 0.55, C.whatW)); C.nameW = Math.max(C.matW + 0.6, K(s, 'name', 0.68, C.matW));
    C.emptyW = Math.max(C.nameW + 0.4, K(s, 'empty', 0.8, C.nameW)); C.rtsW = Math.min(s.t1 - 1.2, Math.max(C.emptyW + 0.8, K(s, 'list', 0.9, C.emptyW)));
    return [['tick', C.amtW], ['error', C.whatW], ['error', C.nameW], ['snap', C.rtsW]]; }),
  term: S(4, s => { C.termW = Math.max(s.t0 + 0.8, K(s, 'annotation', 0.3)); C.headW = Math.max(C.termW + 1.0, K(s, 'header', 0.65, C.termW)); C.fieldW = Math.max(C.headW + 0.8, K(s, 'field', 0.85, C.headW));
    return [['land', C.termW], ['tick', C.headW], ['tick', C.fieldW]]; }),
  guard: S(5, s => { C.checkW = Math.max(s.t0 + 0.5, K(s, 'access', 0.12)); C.guardW = Math.max(C.checkW + 0.8, K(s, 'guard', 0.4, C.checkW)); C.labelW = Math.max(C.guardW + 0.8, K(s, 'end', 0.7, C.guardW));
    return [['tick', C.checkW], ['land', C.guardW], ['tick', C.labelW]]; }),
  scale: S(6, s => { C.curW = Math.max(s.t0 + 0.5, K(s, 'semantics', 0.12)); C.amtScaleW = C.curW + 0.2; C.rupW = Math.max(C.curW + 0.9, K(s, 'rupees', 0.4, C.curW));
    C.textW = Math.max(C.rupW + 0.6, K(s, 'object', 0.6, C.rupW)); C.lapW = Math.max(C.textW + 0.8, K(s, 'laptop', 0.88, C.textW)); return [['tick', C.curW], ['land', C.rupW], ['tick', C.textW], ['land', C.lapW]]; }),
  window: S(7, s => { C.extW = Math.max(s.t0 + 0.5, K(s, 'metadata', 0.12)); C.sepW = Math.max(C.extW + 0.8, K(s, 'separate', 0.35, C.extW)); C.lineW = Math.max(C.sepW + 0.6, K(s, 'six', 0.55, C.sepW));
    C.colW = Math.max(C.lineW + 0.4, K(s, 'line', 0.6, C.lineW)); C.filW = Math.max(C.colW + 0.6, K(s, 'selection', 0.72, C.colW)); return [['tick', C.extW], ['tick', C.lineW], ['land', C.colW], ['tick', C.filW]]; }),
  insider: S(8, s => { C.showW = Math.max(s.t0 + 0.6, K(s, 'show', 0.25)); C.sameW = Math.max(C.showW + 1.0, K(s, 'same', 0.55, C.showW)); C.fwW = Math.max(C.sameW + 0.6, K(s, 'frameworks', 0.75, C.sameW)); return [['tick', C.showW], ['land', C.sameW], ['tick', C.fwW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.5); C.nextW = Math.max(C.cmW + 0.8, K(s, 'tomorrow', 0.65, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
