// CDS & RAP Mastery Day 8: anatomy of a CDS view (cinematic engine, 19 Dec 2026)
// CREATIVE DIRECTION: "A CDS view is a passport". A passport office counter at dusk. Hook: a closed navy passport with
// gold foil "Every CDS view has 4 parts" and four page tabs. The fresher asks what is inside; the cover swings open and
// the pages unfold accordion-style into one long strip the camera travels along: page 1 = the cover/header (annotations,
// define view entity, select from vbak), page 2 = the passport number (key; break: a Fiori list that can't open a row),
// page 3 = details in plain words (VBELN / KUNNR / NETWR / WAERK painted over with correction fluid, aliases written on
// top; break: 5,000 rupees or yen? -> @Semantics.amount.currencyCode stamp), page 4 = visa stamps (association to
// I_Customer, _Customer exposed, a dashed thread to a second passport beyond the counter).
// Motion: headline = gold foil words HOT-PRESSED one by one with a glint; wrong = CORRECTION FLUID strokes paint over the
// cryptic names; entrance = pages UNFOLD accordion-style; emphasis = a RUBBER STAMP ring thumps around the key word;
// labels = brown LUGGAGE TAGS swinging on a string; numbers = the amount is stamped, then the currency stamp thumps down.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const NAVY = '#14233F', NAVY2 = '#1C3158', CREAM = '#F3EBD8', GOLD = '#C9A24A', GOLD2 = '#F1D58A', SKY = '#7CB8FF', INK = '#1B1E27', PURP = '#8A3FA0', RED = '#D2403A', WOOD = '#5A3A26', WOOD2 = '#6E4A30', TAG = '#B98A5A';
const C = {}, TAU = Math.PI * 2;
const PT = -440, PB = 300, PW = 600, GAP = 680, CTR = 420;   // page top / bottom, page width, spacing, counter top
const px = i => i * GAP;   // page i centre x (0 = cover)
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'p8';

// ───────── world ─────────
function wall(g) { g.fillStyle = '#20324A'; g.fillRect(-3000, -1800, 8000, 2300); g.fillStyle = 'rgba(124,184,255,0.06)';
  for (let x = -3000; x < 5000; x += 260) g.fillRect(x, -1800, 120, 2300); }
function windowGlow(g) { const gr = g.createLinearGradient(0, -1500, 0, -500); gr.addColorStop(0, '#F2A65A'); gr.addColorStop(1, '#3B4C78'); g.fillStyle = gr; rr(g, -1500, -1500, 900, 900, 20); g.fill();
  g.strokeStyle = '#14233F'; g.lineWidth = 24; g.strokeRect(-1500, -1500, 900, 900); g.beginPath(); g.moveTo(-1050, -1500); g.lineTo(-1050, -600); g.moveTo(-1500, -1050); g.lineTo(-600, -1050); g.stroke(); }
function counter(g) { g.fillStyle = WOOD; g.fillRect(-3000, CTR - 900, 8000, 2400); g.strokeStyle = WOOD2; g.lineWidth = 3;
  for (let y = CTR - 880; y < CTR + 1500; y += 46) { g.beginPath(); g.moveTo(-3000, y); for (let x = -3000; x <= 5000; x += 400) g.lineTo(x, y + Math.sin(x * 0.003 + y) * 8); g.stroke(); } }
function lamp(g, x) { g.fillStyle = GOLD; g.beginPath(); g.ellipse(x, -720, 160, 70, 0, Math.PI, TAU); g.fill(); g.fillStyle = 'rgba(255,230,170,0.10)'; g.beginPath(); g.moveTo(x - 150, -720); g.lineTo(x + 150, -720); g.lineTo(x + 520, PB + 200); g.lineTo(x - 520, PB + 200); g.fill(); }
function guilloche(g, x, w, tint) { g.save(); g.strokeStyle = tint; g.lineWidth = 1.5; g.globalAlpha = 0.35; for (let k = 0; k < 7; k++) { g.beginPath();
  for (let i = 0; i <= 60; i++) { const u = i / 60, yy = PT + 80 + k * 100 + Math.sin(u * 18 + k) * 18; i ? g.lineTo(x - w / 2 + u * w, yy) : g.moveTo(x - w / 2, yy); } g.stroke(); } g.restore(); }
function page(g, i, open, title) {   // a cream passport page; open 0..1 = unfold (scaleX from the previous page's edge)
  if (open <= 0) return; const x = px(i); g.save(); const k = eo(open); g.translate(x - PW / 2 - 40, 0); g.transform(k, (1 - k) * 0.25, 0, 1, 0, 0); g.translate(-(x - PW / 2 - 40), 0);
  lift(g, 16, 0.4); g.fillStyle = CREAM; rr(g, x - PW / 2, PT, PW, PB - PT, 14); g.fill(); flat(g); guilloche(g, x, PW - 40, i % 2 ? SKY : PURP);
  g.fillStyle = NAVY; rr(g, x - PW / 2, PT, PW, 64, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, x - PW / 2 + 26, PT + 33, 28, { color: GOLD2, wt: 900, ls: 3 });
  txt(g, String(i), x + PW / 2 - 40, PT + 33, 34, { color: SKY, align: 'center', wt: 900 }); g.restore(); }
const KW = /^(define|view|entity|as|select|from|key|association|to|on|@AccessControl\.authorizationCheck:|@EndUserText\.label:|@Semantics\.amount\.currencyCode:)$/;
function codeLines(g, x, y, lines, reveal, o = {}) { lines.forEach((l, i) => { const r = reveal(i); if (r <= 0) return; const yy = y + i * 46; g.save(); g.globalAlpha = r;
  if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(124,184,255,0.30)'; g.fillRect(x - 14, yy - 22, PW - 40, 44); }
  let xx = x; g.font = `700 ${o.px || 25}px JBMono`; l.split(/(\s+)/).forEach(tk => { const kw = KW.test(tk.replace(/[{},]/g, '')); txt(g, tk, xx, yy, o.px || 25, { color: tk.startsWith("'") || tk.startsWith('#') ? '#B5562C' : kw ? '#1F5FBF' : INK, fam: 'JBMono', wt: kw ? 800 : 700 }); xx += g.measureText(tk).width; }); g.restore(); }); }
function cover(g, k, t) {   // the navy cover; k = swing open 0..1 (folds to the left, behind)
  const x = px(0); g.save(); const s = 1 - eio(k) * 2; g.translate(x - PW / 2, 0); g.scale(Math.abs(s) < 0.02 ? 0.02 : s, 1); g.translate(-(x - PW / 2), 0);
  lift(g, 22, 0.5); g.fillStyle = s > 0 ? NAVY : NAVY2; rr(g, x - PW / 2, PT, PW, PB - PT, 18); g.fill(); flat(g);
  if (s > 0) { g.strokeStyle = GOLD; g.lineWidth = 3; rr(g, x - PW / 2 + 24, PT + 24, PW - 48, PB - PT - 48, 10); g.stroke();
    g.save(); g.translate(x, PT + 520); g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 70, 0, TAU); g.stroke(); for (let a = 0; a < 12; a++) { g.beginPath(); g.moveTo(Math.cos(a / 12 * TAU) * 40, Math.sin(a / 12 * TAU) * 40); g.lineTo(Math.cos(a / 12 * TAU) * 66, Math.sin(a / 12 * TAU) * 66); g.stroke(); } g.restore();
    txt(g, 'CDS VIEW', x, PT + 640, 34, { color: GOLD, align: 'center', wt: 900, ls: 8 }); }
  g.restore();
  for (let i = 1; i <= 4; i++) { if (k > 0.3) break; g.fillStyle = [SKY, GOLD, PURP, RED][i - 1]; rr(g, x + PW / 2 - 6, PT + 40 + i * 120, 54, 80, 8); g.fill(); txt(g, String(i), x + PW / 2 + 22, PT + 80 + i * 120, 34, { color: '#fff', align: 'center', wt: 900 }); } }
function fluid(g, x, y, w, k) { if (k <= 0) return; g.save(); g.fillStyle = '#FFFFFF'; g.globalAlpha = 0.96; g.beginPath(); const ww = w * eo(k);
  g.moveTo(x, y - 20); for (let i = 0; i <= 12; i++) g.lineTo(x + ww * i / 12, y - 22 + Math.sin(i * 1.7) * 4); for (let i = 12; i >= 0; i--) g.lineTo(x + ww * i / 12, y + 22 + Math.cos(i * 1.3) * 4); g.closePath(); g.fill(); g.restore(); }
function stampMark(g, x, y, s, color, k, rot = -0.12, w = 220) { if (k <= 0) return; const d = k < 0.35 ? 1.7 - 2 * k : 1; g.save(); g.translate(x, y); g.rotate(rot); g.scale(d, d); g.globalAlpha = clamp(k * 3) * 0.9;
  g.strokeStyle = color; g.lineWidth = 6; rr(g, -w / 2, -42, w, 84, 10); g.stroke(); txt(g, s, 0, 2, 44, { color, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function miniList(g, x, y, k, keyed, t) {   // a tiny Fiori list: 3 rows; without a key the tap shows "which row?"
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); lift(g, 10, 0.35); g.fillStyle = '#FFFFFF'; rr(g, x - 250, y, 500, 260, 16); g.fill(); flat(g);
  g.fillStyle = '#0A6ED1'; rr(g, x - 250, y, 500, 50, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, 'Sales Orders', x - 226, y + 26, 24, { color: '#fff', wt: 800 });
  ['4500 · Rs 5,000', '4500 · Rs 5,000', '4501 · Rs 2,300'].forEach((r, i) => { const yy = y + 86 + i * 58; g.fillStyle = i === 1 && !keyed ? 'rgba(210,64,58,0.16)' : i === 1 ? 'rgba(124,184,255,0.25)' : 'transparent'; g.fillRect(x - 240, yy - 26, 480, 52);
    txt(g, keyed ? ['4500 · Rs 5,000', '4501 · Rs 2,300', '4502 · Rs 900'][i] : r, x - 220, yy, 24, { color: INK, wt: 700, fam: 'JBMono' }); txt(g, '›', x + 220, yy, 30, { color: '#888', align: 'center' }); });
  g.restore(); }
function thread(g, x1, y1, x2, y2, k) { if (k <= 0) return; g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); const n = 40;
  for (let i = 0; i <= n * k; i++) { const u = i / n, mx = (x1 + x2) / 2, my = Math.max(y1, y2) + 160; const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; const xx = a * x1 + b * mx + c * x2, yy = a * y1 + b * my + c * y2; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore(); }
function custPass(g, x, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, 0); g.rotate(0.08); lift(g, 18, 0.45); g.fillStyle = '#5B1F2A'; rr(g, -200, -300, 400, 540, 16); g.fill(); flat(g);
  g.strokeStyle = GOLD; g.lineWidth = 3; rr(g, -180, -280, 360, 500, 10); g.stroke(); txt(g, 'I_Customer', 0, -120, 40, { color: GOLD2, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'name · city · country', 0, -60, 24, { color: '#E9D9B8', align: 'center', wt: 700 }); g.restore(); }

// ───────── screen kit ─────────
function foil(g, lines, y0, size, t, t0, hot = []) {   // gold foil headline on a navy band: words hot-pressed one by one, glint sweep
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.18, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 40;
  lift(g, 14, 0.45); g.fillStyle = NAVY; rr(g, CX - bw / 2, y0, bw, bh, 18); g.fill(); flat(g); g.strokeStyle = GOLD; g.lineWidth = 2; rr(g, CX - bw / 2 + 10, y0 + 10, bw - 20, bh - 20, 12); g.stroke();
  let n = 0; lines.forEach((l, li) => { const ws = l.split(' '), tw = g.measureText(l).width; let x = CX - tw / 2; const y = y0 + 20 + lh * (li + 0.5);
    ws.forEach(w => { const k = seg(t, t0 + n * 0.12, t0 + n * 0.12 + 0.22); n++; const ww = g.measureText(w + ' ').width; if (k > 0) { const s = 1 + (1 - eo(k)) * 0.5; g.save(); g.translate(x + ww / 2, y); g.scale(s, s); g.globalAlpha = clamp(k * 2);
      const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, -ww / 2, 0, size, { color: on ? SKY : GOLD2, wt: 900 }); g.restore(); } x += ww; }); });
  const gk = seg(t, t0 + n * 0.12, t0 + n * 0.12 + 0.9); if (gk > 0 && gk < 1) { g.beginPath(); g.rect(CX - bw / 2, y0, bw, bh); g.clip(); const gx = CX - bw / 2 + gk * (bw + 300) - 150;
    const gr = g.createLinearGradient(gx - 80, 0, gx + 80, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,250,220,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(gx - 80, y0, 160, bh); }
  g.restore(); }
function tag(g, x, y, plain, term, a, t, rot = 0) { if (a <= 0) return; g.save(); const sw = Math.sin(t * 2.2 + x) * 0.05 * (1 - clamp(a * 1.5 - 0.5)) + rot; g.translate(x, y - 60); g.rotate(sw * (1 - eo(clamp(a * 2))) * 4 + rot); g.translate(0, 60);
  g.globalAlpha = clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 110;
  g.strokeStyle = '#E9D9B8'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 + 30, 0); g.lineTo(-w / 2 + 6, -70); g.stroke();
  lift(g, 10, 0.4); g.fillStyle = TAG; g.beginPath(); g.moveTo(-w / 2 + 36, -4); g.lineTo(w / 2, -4); g.lineTo(w / 2, 110); g.lineTo(-w / 2 + 36, 110); g.lineTo(-w / 2, 53); g.closePath(); g.fill(); flat(g);
  g.fillStyle = '#3B2614'; g.beginPath(); g.arc(-w / 2 + 28, 53, 9, 0, TAU); g.fill();
  txt(g, plain, -w / 2 + 60, 34, 40, { color: '#1E140B', wt: 900 }); txt(g, term, -w / 2 + 60, 80, 26, { color: '#FFF3DC', wt: 800, fam: 'JBMono' }); g.restore(); }
function ring(g, x, y, r, k) { if (k <= 0 || k >= 1) return; const d = k < 0.2 ? 1.6 - 3 * k : 1; g.save(); g.globalAlpha = (1 - seg(k, 0.7, 1)) * 0.85; g.strokeStyle = PURP; g.lineWidth = 9; g.translate(x, y); g.scale(d, d);
  g.beginPath(); g.ellipse(0, 0, r, r * 0.42, -0.05, 0, TAU); g.stroke(); g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, r - 14, r * 0.42 - 12, -0.05, 0, TAU); g.stroke(); g.restore(); }
function bubble(g, x, y, s, a, w = 660) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 70, 52); g.lineTo(-w / 2 + 20, 116); g.lineTo(-w / 2 + 140, 56); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

const HEAD = ['@AccessControl.authorizationCheck:', "    #NOT_REQUIRED", "@EndUserText.label: 'Sales order'", 'define view entity ZI_SalesOrder', '  as select from vbak'];
const NAMES = [['kunnr', 'SoldToParty'], ['netwr', 'NetAmount'], ['waerk', 'Currency']];
const LINK = ['association [0..1] to I_Customer', '  as _Customer on', '  $projection.SoldToParty', '    = _Customer.Customer', '{ key vbeln as SalesOrder,', '  ...', '  _Customer }'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -40, dolly: -0.05 }], [C.s2 - 0.2, { x: 0, y: -40, dolly: 0.04 }, 'lin'],
    [C.s2 + 0.9, { x: -420, y: 0, dolly: -0.3, rot: -0.01 }, 'o'], [C.s3 - 0.3, { x: -300, y: 0, dolly: -0.32, rot: -0.006 }, 'lin'],
    [C.s3 + 1.1, { x: px(1), y: 0, dolly: 0 }, 'io'], [C.s4 - 0.2, { x: px(1) + 20, y: 0, dolly: 0.01 }, 'lin'],
    [C.s4 + 0.9, { x: px(2), y: 20, dolly: 0.05 }, 'o'], [C.s5 - 0.2, { x: px(2) + 10, y: 20, dolly: 0.06 }, 'lin'],
    [C.s5 + 0.8, { x: px(3), y: -40, dolly: 0.12, rot: 0.012 }, 'i'], [C.s6 - 0.2, { x: px(3), y: -40, dolly: 0.13, rot: 0.01 }, 'lin'],
    [C.s6 + 0.9, { x: px(3) + 30, y: 60, dolly: 0.1, rot: 0 }, 'io'], [C.s7 - 0.2, { x: px(3) + 40, y: 60, dolly: 0.1 }, 'lin'],
    [C.s7 + 1.4, { x: px(4) + 300, y: 0, dolly: -0.22 }, 'io'], [C.s8 - 0.2, { x: px(4) + 330, y: 0, dolly: -0.24 }, 'lin'],
    [C.s8 + 1.8, { x: px(2) + 200, y: 120, dolly: -0.9 }, 'io'], [C.end, { x: px(2) + 220, y: 120, dolly: -0.92 }]];
  const cam = camAt(keys, t);
  g.fillStyle = '#1A2A40'; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 220, r: 1500, warm: 'rgba(255,214,160,0.16)' });
  layer(g, cam, 2.0, g2 => { wall(g2); windowGlow(g2); }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { counter(g2); lamp(g2, 200);
    const openK = seg(t, C.openW, C.openW + 1.2);
    // pages unfold one after another
    const pk = i => seg(t, C.openW + 0.4 + i * 0.25, C.openW + 1.1 + i * 0.25);
    page(g2, 1, pk(1), 'HEADER'); page(g2, 2, pk(2), 'KEY'); page(g2, 3, pk(3), 'FIELDS'); page(g2, 4, pk(4), 'ASSOCIATIONS');
    // page 1: header code
    if (pk(1) >= 1) codeLines(g2, px(1) - PW / 2 + 30, PT + 120, HEAD, i => t < C.s3 ? 0.25 : seg(t, C.s3 + 0.4 + i * 0.45, C.s3 + 0.7 + i * 0.45), { px: 24, hl: i => t > C.selW && i === 4 });
    // page 2: key
    if (pk(2) >= 1) { const keyed = t > C.keyW; miniList(g2, px(2), PT + 100, t < C.s4 ? 0.3 : seg(t, C.s4 + 0.2, C.s4 + 0.6), keyed, t);
      if (t > C.s4 && !keyed) stampMark(g2, px(2) + 120, PT + 300, 'which row?', RED, seg(t, C.whichW, C.whichW + 0.4), 0.1, 300);
      codeLines(g2, px(2) - PW / 2 + 40, PT + 470, ['{ key vbeln as SalesOrder,'], () => t < C.s4 ? 0.25 : seg(t, C.keyW - 0.2, C.keyW + 0.2), { px: 28, hl: () => t > C.keyW });
      if (keyed) stampMark(g2, px(2), PT + 600, 'UNIQUE', '#2F8F5B', seg(t, C.keyW + 0.3, C.keyW + 0.7), -0.08); }
    // page 3: renamed fields, correction fluid, money stamp
    if (pk(3) >= 1) { NAMES.forEach(([a, b], i) => { const y = PT + 130 + i * 84, x0 = px(3) - PW / 2 + 40; const fk = seg(t, C.asW + i * 0.35, C.asW + 0.4 + i * 0.35);
        txt(g2, a.toUpperCase(), x0, y, 34, { color: t < C.s5 ? 'rgba(27,30,39,0.3)' : INK, wt: 800, fam: 'JBMono' }); fluid(g2, x0 - 10, y, 170, fk);
        if (fk >= 1) txt(g2, b, x0, y, 34, { color: '#1F5FBF', wt: 900, fam: 'JBMono' }); txt(g2, fk >= 1 ? 'as' : '', x0 + 280, y, 26, { color: '#888', fam: 'JBMono' }); txt(g2, fk >= 1 ? a : '', x0 + 330, y, 26, { color: '#888', fam: 'JBMono' }); });
      if (t > C.s6) { const ak = seg(t, C.s6 + 0.2, C.s6 + 0.6); stampMark(g2, px(3) - 90, PT + 480, '5,000', INK, ak, -0.06, 230);
        stampMark(g2, px(3) + 140, PT + 480, t > C.semW ? 'INR' : '???', t > C.semW ? '#2F8F5B' : RED, t > C.semW ? seg(t, C.semW, C.semW + 0.4) : seg(t, C.yenW, C.yenW + 0.4), 0.1, 150);
        codeLines(g2, px(3) - PW / 2 + 26, PT + 610, ["@Semantics.amount.currencyCode:", "  'Currency'"], i => seg(t, C.semW - 0.3 + i * 0.2, C.semW + i * 0.2), { px: 24, hl: () => true }); } }
    // page 4: association + exposed _Customer + visa stamp + thread
    if (pk(4) >= 1) { codeLines(g2, px(4) - PW / 2 + 26, PT + 110, LINK, i => t < C.s7 ? 0.2 : seg(t, C.s7 + 0.3 + i * 0.3, C.s7 + 0.6 + i * 0.3), { px: 23, hl: i => (i === 6 && t > C.expW) || (i === 0 && t > C.s7 + 0.4 && t < C.expW) });
      if (t > C.s7) stampMark(g2, px(4) + 150, PT + 560, 'VISA _Customer', PURP, seg(t, C.expW, C.expW + 0.4), -0.14, 340);
      thread(g2, px(4) + 300, PT + 560, px(4) + 820, -40, seg(t, C.folW, C.folW + 1.2)); custPass(g2, px(4) + 900, seg(t, C.folW + 0.6, C.folW + 1.2)); }
    cover(g2, openK, t);
    actor(g2, -1000, CTR + 120, 1.25, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s8 ? 'cheer' : 'point', mood: t < C.openW ? 'think' : t > C.s8 ? 'happy' : 'neutral', look: 1 });
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(20,35,63,0.9)'; g2.beginPath(); g2.ellipse(-1700, 900, 300, 120, 0, 0, TAU); g2.fill(); g2.fillStyle = 'rgba(201,162,74,0.85)'; rr(g2, 3600, 700, 220, 300, 20); g2.fill(); }, { dof: 0.7 });
  // ───── screen layer ─────
  if (t < C.s2) { foil(g, ['Every CDS view', 'has 4 parts'], 250, 84, t, -1.2, ['4']); }
  else if (t < C.s3) { foil(g, ['"What\'s inside', 'a CDS view?"'], 250, 80, t, C.s2, ['inside']); bubble(g, 600, 1080, "What's inside a CDS view?", seg(t, C.askW - 0.2, C.askW + 0.3));
    tag(g, CX, 1330, 'A passport: cover, number, details, stamps', 'header · key · fields · associations', seg(t, C.passW, C.passW + 0.6), t, 0.01); }
  else if (t < C.s4) { foil(g, ['1 · The cover'], 300, 84, t, C.s3, ['cover']);
    tag(g, CX, 1330, 'Who it is, read from which table', 'annotations + define view entity', seg(t, C.hdrW - 0.1, C.hdrW + 0.5), t, -0.01); }
  else if (t < C.s5) { foil(g, ['2 · The number'], 300, 84, t, C.s4, ['number']);
    tag(g, CX, 1330, 'One value = exactly one row', 'key field', seg(t, C.keyNameW - 0.1, C.keyNameW + 0.5), t, 0.01); }
  else if (t < C.s6) { foil(g, ['3 · Plain names'], 300, 84, t, C.s5, ['plain']);
    tag(g, CX, 1330, 'A readable name for a column', 'alias with AS', seg(t, C.aliasW - 0.1, C.aliasW + 0.5), t, -0.01); ring(g, CX, 1310, 360, seg(t, C.aliasW + 0.1, C.aliasW + 1.2)); }
  else if (t < C.s7) { foil(g, ['5,000 what?'], 300, 90, t, C.s6, ['what']);
    tag(g, CX, 1330, 'An amount always with its currency', '@Semantics.amount.currencyCode', seg(t, C.everyW - 0.1, C.everyW + 0.5), t, 0.01); }
  else if (t < C.s8) { foil(g, ['4 · The stamps'], 300, 84, t, C.s7, ['stamps']);
    tag(g, CX, 1330, 'A link apps follow only when needed', 'association, exposed: _Customer', seg(t, C.folW - 0.1, C.folW + 0.5), t, -0.01); ring(g, CX, 1310, 380, seg(t, C.expW + 0.1, C.expW + 1.2)); }
  else { foil(g, ['Header · Key ·', 'Fields · Associations'], 250, 70, t, C.s8, ['key']);
    chip(g, 1180, 'Which keyword marks the unique field? Comment it.', seg(t, C.askQ - 0.1, C.askQ + 0.4), SKY, INK, 31);
    chip(g, 1290, 'DAY 9 · TOMORROW 10 AM · ASSOCIATION vs JOIN', seg(t, C.nextW - 0.1, C.nextW + 0.5), GOLD, '#1E140B', 28); }
  vignette(g, 0.45); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = K(s, 'inside', 0.2); C.passW = Math.max(C.askW + 1.0, K(s, 'passport', 0.4, C.askW)); C.openW = Math.max(C.passW + 0.3, K(s, 'cover', 0.5, C.passW)); return [['pop', C.askW], ['snap', C.openW]]; }),
  header: S(3, s => { C.selW = K(s, 'select', 0.6); C.hdrW = Math.max(C.selW + 0.6, K(s, 'header', 0.85, C.selW)); return [['tick', C.selW], ['land', C.hdrW]]; }),
  key: S(4, s => { C.whichW = K(s, 'tell', 0.3); C.keyW = Math.max(C.whichW + 1.4, K(s, 'write', 0.65, C.whichW)); C.keyNameW = Math.max(C.keyW + 0.8, K(s, 'field', 0.88, C.keyW)); return [['error', C.whichW], ['snap', C.keyW], ['land', C.keyNameW]]; }),
  names: S(5, s => { C.asW = K(s, 'rename', 0.5); C.aliasW = Math.max(C.asW + 1.3, K(s, 'alias', 0.88, C.asW)); return [['tick', C.asW], ['tick', C.asW + 0.35], ['tick', C.asW + 0.7], ['land', C.aliasW]]; }),
  money: S(6, s => { C.yenW = K(s, 'yen', 0.25); C.semW = Math.max(C.yenW + 1.0, K(s, 'point', 0.6, C.yenW)); C.everyW = Math.max(C.semW + 0.8, K(s, 'every', 0.8, C.semW)); return [['land', s.t0 + 0.3], ['error', C.yenW], ['snap', C.semW]]; }),
  link: S(7, s => { C.expW = K(s, 'exposes', 0.55); C.folW = Math.max(C.expW + 0.6, K(s, 'follow', 0.72, C.expW)); return [['land', C.expW], ['pop', C.folW]]; }),
  recap: S(8, s => { C.askQ = K(s, 'which', 0.45); C.nextW = K(s, 'tomorrow', 0.75, C.askQ); return [['tick', s.t0 + 0.4], ['pop', C.askQ], ['pop', C.nextW]]; }),
};
