// CDS & RAP Mastery Day 7: what is a CDS view? (cinematic engine, 18 Dec 2026)
// CREATIVE DIRECTION: "One recipe card for the whole kitchen". A restaurant kitchen at night: the pantry jars on the left
// are the database tables (VBAK orders, KNA1 customers); three cook stations on the right are the consumers (REPORT,
// FIORI APP, API). Break first: every station has its OWN scribbled copy of the same JOIN; the business adds one rule
// ("only standard orders, TA"), two copies get fixed, one is missed, and two plates show two different totals. Then the
// term: one recipe card slides along the ticket rail into the middle = the CDS view, defined once in the database, and
// strings run from the jars to the card and from the card to every station. Code: define view entity (written in ADT),
// read with a normal SELECT. Experienced layer: old "define view" + @AbapCatalog.sqlViewName made a second SQL view in
// SE11 = obsolete; new code is always "define view entity".
// Art: night kitchen, dark slate tiles, brushed steel, copper pans, masking-tape labels, tomato red + basil green, mint accent.
// Motion: headline = a KITCHEN TICKET PRINTER feeds the order slip down line by line (paper unrolls, tear edge);
// wrong = the copied cards go grey and are SCRAPED off by a steel bench scraper sliding across; entrance = the recipe card
// SLIDES ALONG THE TICKET RAIL and clips in with a swing; emphasis = a STEAM RING puffs up around the key word; labels =
// masking-tape strips with marker text; numbers = little toothpick FLAGS on the plates with the totals.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const TILE = '#1E2A2E', TILE2 = '#24333A', STEEL = '#9AA6AE', STEEL2 = '#5E6A72', MINT = '#2EE6A6', TOM = '#F0543C', BASIL = '#5CC86B', TAPE = '#F2E3B3', INK = '#1A1D1F', PAPER = '#FBF7EE', COPPER = '#C8743A';
const C = {}, TAU = Math.PI * 2;
const FL = 540, TOP = 330, RAIL = -330, PAN = -1150, ST0 = 520, SDX = 340;   // floor, worktop, ticket rail, pantry x, first station x, spacing
const STN = ['REPORT', 'FIORI APP', 'API'];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'c7';
const sx = i => ST0 + i * SDX;

// ───────── world ─────────
function wall(g) { g.fillStyle = TILE; g.fillRect(-3000, -1600, 6000, FL + 1600); g.strokeStyle = TILE2; g.lineWidth = 4;
  for (let y = -1600; y < FL; y += 90) { g.beginPath(); g.moveTo(-3000, y); g.lineTo(3000, y); g.stroke(); }
  for (let y = -1600, r = 0; y < FL; y += 90, r++) for (let x = -3000 + (r % 2) * 90; x < 3000; x += 180) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 90); g.stroke(); } }
function hood(g) { g.fillStyle = '#2B3A40'; g.beginPath(); g.moveTo(250, -760); g.lineTo(1500, -760); g.lineTo(1580, -560); g.lineTo(170, -560); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,240,200,0.07)'; g.beginPath(); g.moveTo(200, -560); g.lineTo(1560, -560); g.lineTo(1700, TOP); g.lineTo(60, TOP); g.fill(); }
function floor(g) { g.fillStyle = '#151D20'; g.fillRect(-3000, FL, 6000, 1500); }
function worktop(g) { lift(g, 10, 0.35); g.fillStyle = STEEL; rr(g, -1600, TOP, 3300, 26, 6); g.fill(); flat(g); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(-1600, TOP + 3, 3300, 4); }
function counterFront(g) { g.fillStyle = STEEL2; g.fillRect(-1600, TOP + 26, 3300, FL - TOP - 26); g.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = -1600; x < 1700; x += 300) g.fillRect(x, TOP + 40, 4, 600); }
function jar(g, x, name, sub, hot) { lift(g, 14, 0.4); g.fillStyle = 'rgba(200,230,235,0.22)'; rr(g, x - 110, TOP - 300, 220, 300, 26); g.fill(); flat(g);
  g.fillStyle = hot ? MINT : '#C9A66B'; rr(g, x - 96, TOP - 170, 192, 160, 18); g.fill(); g.fillStyle = COPPER; rr(g, x - 120, TOP - 330, 240, 44, 10); g.fill();
  g.fillStyle = TAPE; g.save(); g.translate(x, TOP - 230); g.rotate(-0.04); g.fillRect(-90, -30, 180, 62); txt(g, name, 0, -6, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, sub, 0, 22, 20, { color: '#5B5B5B', align: 'center', wt: 800 }); g.restore(); }
function plate(g, x, a = 1) { g.save(); g.globalAlpha = a; lift(g, 8, 0.35); g.fillStyle = '#F4F1EA'; g.beginPath(); g.ellipse(x, TOP - 14, 120, 30, 0, 0, TAU); g.fill(); flat(g); g.fillStyle = '#E2DDD2'; g.beginPath(); g.ellipse(x, TOP - 16, 80, 18, 0, 0, TAU); g.fill();
  g.fillStyle = TOM; g.beginPath(); g.arc(x - 24, TOP - 30, 22, 0, TAU); g.fill(); g.fillStyle = BASIL; g.beginPath(); g.ellipse(x + 20, TOP - 30, 26, 12, 0.4, 0, TAU); g.fill(); g.restore(); }
function flag(g, x, s, color, k) { if (k <= 0) return; const h = 170 * eo(k); g.strokeStyle = '#D9C9A6'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, TOP - 30); g.lineTo(x, TOP - 30 - h); g.stroke();
  if (k > 0.5) { const a = seg(k, 0.5, 1); g.save(); g.globalAlpha = a; g.fillStyle = color; g.beginPath(); g.moveTo(x, TOP - 30 - h); g.lineTo(x + 210, TOP - 30 - h + 6); g.lineTo(x + 196, TOP - 30 - h + 38); g.lineTo(x + 210, TOP - 30 - h + 70); g.lineTo(x, TOP - 30 - h + 70); g.fill(); txt(g, s, x + 14, TOP - 30 - h + 36, 32, { color: '#fff', wt: 900, fam: 'JBMono' }); g.restore(); } }
function sign(g, i) { const x = sx(i); g.fillStyle = '#10171A'; rr(g, x - 150, -560, 300, 70, 10); g.fill(); txt(g, STN[i], x, -525, 34, { color: MINT, align: 'center', wt: 900, ls: 2 }); }
function rail(g) { lift(g, 8, 0.3); g.fillStyle = STEEL; rr(g, -620, RAIL - 14, 1240, 28, 14); g.fill(); flat(g); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-610, RAIL - 10, 1220, 5); }
function card(g, x, y, rot, lines, o = {}) {   // a recipe card hanging from a clip
  g.save(); g.translate(x, y); g.rotate(rot); const w = o.w || 300, h = 60 + lines.length * 40; g.globalAlpha = o.a ?? 1;
  lift(g, 12, 0.4); g.fillStyle = o.grey ? '#8F9599' : PAPER; rr(g, -w / 2, 0, w, h, 8); g.fill(); flat(g);
  g.fillStyle = o.band || (o.grey ? '#6E7377' : TOM); g.fillRect(-w / 2, 0, w, 44); txt(g, o.title || 'RECIPE', 0, 23, 24, { color: '#fff', align: 'center', wt: 900, ls: 2 });
  lines.forEach((l, i) => { const bad = o.badLine === i; txt(g, l, -w / 2 + 18, 70 + i * 40, 24, { color: bad ? TOM : INK, wt: 700, fam: 'JBMono' }); });
  if (o.scrib) { g.strokeStyle = 'rgba(30,30,30,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 + 20, h - 16); for (let k = 0; k < 8; k++) g.lineTo(-w / 2 + 20 + k * 34, h - 16 - (k % 2) * 10); g.stroke(); }
  if (o.tick) { g.fillStyle = o.tick === 'ok' ? BASIL : TOM; g.beginPath(); g.arc(w / 2 - 6, 6, 26, 0, TAU); g.fill(); txt(g, o.tick === 'ok' ? '✓' : '!', w / 2 - 6, 8, 32, { color: '#fff', align: 'center', wt: 900 }); }
  g.fillStyle = '#3B4246'; rr(g, -26, -22, 52, 36, 6); g.fill(); g.restore(); }
function string(g, x1, y1, x2, y2, k, color = MINT) { if (k <= 0) return; g.save(); g.strokeStyle = color; g.lineWidth = 6; g.setLineDash([18, 12]); g.lineDashOffset = -k * 60;
  const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 120; g.beginPath(); const n = 40; for (let i = 0; i <= n * k; i++) { const u = i / n, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; const px = a * x1 + b * mx + c * x2, py = a * y1 + b * my + c * y2; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore(); }

// ───────── screen kit ─────────
function ticket(g, lines, y0, px, k, hot = []) {   // kitchen ticket printer: the slip feeds down line by line
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), bw = Math.min(980, Math.max(...ws) + 100), lh = px * 1.25;
  const full = 46 + lines.length * lh, h = full * eo(clamp(k * 1.4)); const x = CX - bw / 2;
  g.fillStyle = '#101416'; rr(g, x - 20, y0 - 34, bw + 40, 40, 12); g.fill(); g.fillStyle = MINT; g.fillRect(x - 6, y0 - 12, 24, 6);
  g.beginPath(); g.rect(x - 30, y0, bw + 60, h + 20); g.clip(); lift(g, 12, 0.4); g.fillStyle = PAPER;
  g.beginPath(); g.moveTo(x, y0); g.lineTo(x + bw, y0); g.lineTo(x + bw, y0 + h); for (let i = 0; i <= 24; i++) g.lineTo(x + bw - i * bw / 24, y0 + h + (i % 2 ? 9 : 0)); g.closePath(); g.fill(); flat(g);
  lines.forEach((l, i) => { const yy = y0 + 30 + i * lh + lh / 2; if (yy > y0 + h) return; let xx = CX - ws[i] / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, xx, yy, px, { color: on ? '#0E8F63' : INK, wt: 900 }); xx += g.measureText(wd + ' ').width; }); });
  g.restore(); }
function tape(g, x, y, plain, term, a, rot = -0.02, band = MINT) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); g.rotate(rot); const sc = 0.9 + 0.1 * eo(clamp(a * 2)); g.scale(sc, sc);
  g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 80, ww = w * eo(clamp(a * 1.6)); lift(g, 8, 0.35); g.fillStyle = TAPE;
  g.beginPath(); g.moveTo(-w / 2, 0); for (let i = 0; i <= 10; i++) g.lineTo(-w / 2 + ww * i / 10, (i % 2) * 4); g.lineTo(-w / 2 + ww, 116); g.lineTo(-w / 2, 116); g.closePath(); g.fill(); flat(g);
  g.beginPath(); g.rect(-w / 2, -10, ww, 140); g.clip(); g.fillStyle = band; g.fillRect(-w / 2, 0, 12, 116);
  txt(g, plain, -w / 2 + 34, 42, 40, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 34, 88, 26, { color: '#0E8F63', wt: 800, fam: 'JBMono' }); g.restore(); }
function steam(g, x, y, s, a, t) { if (a <= 0 || a >= 1) return; g.save(); const r = 60 + eo(a) * 150; g.globalAlpha = (1 - a) * 0.8; g.strokeStyle = '#E8F7F2'; g.lineWidth = 14 * (1 - a) + 2;
  for (let i = 0; i < 9; i++) { const q = i / 9 * TAU + t * 0.6; g.beginPath(); g.arc(x + Math.cos(q) * r, y + Math.sin(q) * r * 0.55 - a * 40, 24 + 20 * a, 0, TAU); g.stroke(); } g.restore();
  g.save(); g.globalAlpha = clamp(a * 4) * (1 - seg(a, 0.8, 1)); txt(g, s, x, y - a * 40, 46, { color: '#fff', align: 'center', wt: 900 }); g.restore(); }
function bubble(g, x, y, s, a, w = 640) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 60, 52); g.lineTo(-w / 2 + 10, 110); g.lineTo(-w / 2 + 130, 56); g.fill(); flat(g); txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
const KW = /^(define|view|entity|as|select|from|inner|join|on|key|where|SELECT|FROM|FIELDS|INTO|TABLE|DATA|WHERE)$/;
function code(g, y, title, lines, a, o = {}) { if (a <= 0) return 0; const x = 70, w = 940, lh = 46, h = 80 + lines.length * lh, sc = o.scrape || 0;
  g.save(); g.globalAlpha = clamp(a * 3) * (1 - sc); g.translate(sc * sc * 1200, 0); lift(g, 18, 0.45); g.fillStyle = '#101618'; rr(g, x, y, w, h, 16); g.fill(); flat(g);
  g.fillStyle = o.band || MINT; rr(g, x, y, w, 50, { upperLeft: 16, upperRight: 16 }); g.fill(); txt(g, title, x + 26, y + 26, 25, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; const yy = y + 92 + i * lh; g.save(); g.globalAlpha *= r; if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(46,230,166,0.22)'; g.fillRect(x + 10, yy - 22, w - 20, 44); }
    let xx = x + 26; g.font = '700 29px JBMono'; l.split(/(\s+)/).forEach(tk => { const k = KW.test(tk.replace(/[(),.@:{}]/g, '')); txt(g, tk, xx, yy, 29, { color: tk.startsWith("'") ? '#FFC98A' : k ? MINT : '#E9EEF0', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  g.restore(); if (sc > 0 && sc < 1) scraper(g, x + w * sc * 1.2 - 40, y, h); return h; }
function scraper(g, x, y, h) { g.save(); lift(g, 10, 0.4); g.fillStyle = '#C9D1D6'; rr(g, x, y - 20, 26, h + 40, 4); g.fill(); g.fillStyle = '#3A2A1E'; rr(g, x - 60, y + h / 2 - 50, 64, 100, 14); g.fill(); flat(g); g.restore(); }

const COPY = ['FROM vbak', 'JOIN kna1', 'ON kunnr'];
const CDS = ["define view entity ZI_StdOrder", "  as select from vbak", "    inner join kna1 on kna1.kunnr = vbak.kunnr", "{ key vbak.vbeln as SalesOrder,", "      kna1.name1 as CustomerName }", "where vbak.auart = 'TA'"];
const READ = ['SELECT FROM zi_stdorder', '  FIELDS SalesOrder, CustomerName', '  INTO TABLE @DATA(lt_orders).'];
const OLD = ['@AbapCatalog.sqlViewName: \'ZV_ORD\'', 'define view ZI_StdOrder ...'];
const NEW = ['define view entity ZI_StdOrder', '  as select from vbak ...'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 820, y: -140, dolly: -0.02 }], [C.s2 - 0.2, { x: 870, y: -140, dolly: 0.02 }, 'lin'],
    [C.s2 + 0.9, { x: -380, y: 120, dolly: 0.18, rot: 0.01 }, 'o'], [C.s3 - 0.2, { x: -360, y: 120, dolly: 0.22, rot: 0.01 }, 'lin'],
    [C.s3 + 1.1, { x: sx(1), y: -40, dolly: -0.2 }, 'io'], [C.s4 - 0.2, { x: sx(1) + 40, y: -20, dolly: -0.16 }, 'lin'],
    [C.s4 + 1.2, { x: -120, y: -180, dolly: -0.5, rot: -0.012 }, 'io'], [C.s5 - 0.2, { x: -60, y: -180, dolly: -0.52, rot: 0 }, 'lin'],
    [C.s5 + 1.0, { x: 100, y: -400, dolly: -0.1 }, 'i'], [C.s6 - 0.2, { x: 100, y: -380, dolly: -0.06 }, 'lin'],
    [C.s6 + 1.0, { x: PAN + 300, y: -360, dolly: -0.15, rot: 0.014 }, 'o'], [C.s7 - 0.2, { x: PAN + 340, y: -360, dolly: -0.17, rot: 0.006 }, 'lin'],
    [C.s7 + 1.6, { x: 200, y: -200, dolly: -0.62 }, 'io'], [C.end, { x: 220, y: -200, dolly: -0.65 }]];
  const cam = camAt(keys, t);
  g.fillStyle = TILE; g.fillRect(0, 0, W, H); keyLight(g, { x: 260, y: 240, r: 1500, warm: 'rgba(255,214,170,0.15)' });
  layer(g, cam, 1.8, g2 => { wall(g2); hood(g2); }, { dof: 0.4 });
  const fixW = C.ruleW || 1e9, oneK = seg(t, C.oneW, C.oneW + 1.4), scr = seg(t, C.oneW - 1.0, C.oneW - 0.1);
  layer(g, cam, 1, g2 => { floor(g2); rail(g2);
    for (let i = 0; i < 3; i++) sign(g2, i);
    jar(g2, PAN - 130, 'VBAK', 'orders', t > C.s4 && t < C.s5 + 2); jar(g2, PAN + 150, 'KNA1', 'customers', t > C.s4 && t < C.s5 + 2);
    // break: own copies above every station
    if (t < C.oneW) for (let i = 0; i < 3; i++) { const fixed = t > fixW + i * 0.7 && i < 2, missed = i === 2 && t > fixW + 1.6;
      const lines = fixed ? [...COPY, "+ auart = 'TA'"] : COPY; const sw = Math.sin(t * 1.3 + i) * 0.03;
      g2.save(); g2.translate(-scr * scr * 900, 0); card(g2, sx(i), -440, sw, lines, { title: 'COPY ' + (i + 1), grey: scr > 0, scrib: true, tick: fixed ? 'ok' : missed ? 'miss' : null, a: 1 - scr, badLine: fixed ? 3 : -1 }); g2.restore(); }
    // the one recipe card slides along the rail
    if (t > C.oneW - 0.2) { const k = eio(oneK), x = lerp(-700, 0, k), sw = Math.sin(t * 2.4) * 0.12 * (1 - seg(t, C.oneW + 1.2, C.oneW + 2.6)) * (k >= 1 ? 1 : 0.3);
      card(g2, x, RAIL + 10, sw, ['vbak + kna1', "auart = 'TA'", 'SalesOrder', 'CustomerName'], { title: 'ZI_StdOrder', band: '#0E8F63', w: 340 });
      const sk = seg(t, C.everyW, C.everyW + 1.6); string(g2, PAN - 130, TOP - 330, -120, RAIL + 230, seg(t, C.oneW + 0.8, C.oneW + 2.0), '#C9A66B'); string(g2, PAN + 150, TOP - 330, -60, RAIL + 230, seg(t, C.oneW + 1.0, C.oneW + 2.2), '#C9A66B');
      for (let i = 0; i < 3; i++) string(g2, 120, RAIL + 230, sx(i), -500, clamp(sk * 1.6 - i * 0.3)); }
    for (let i = 0; i < 3; i++) actor(g2, sx(i) + 120, TOP - 10, 1.0, t, 'staff', SEED() + 'k' + i, { pose: t > C.s3 && t < C.oneW && i === 2 && t > C.totW ? 'shrug' : 'stand', mood: t > C.totW && t < C.oneW ? (i === 2 ? 'shock' : 'think') : 'neutral' });
    worktop(g2);
    for (let i = 0; i < 3; i++) plate(g2, sx(i));
    // plate flags: totals
    if (t > C.s3 && t < C.s4 + 1.2) { const fk = seg(t, C.totW, C.totW + 0.9); flag(g2, sx(0), '₹4.80 L', BASIL, fk); flag(g2, sx(1), '₹4.80 L', BASIL, clamp(fk * 1.2 - 0.1)); flag(g2, sx(2), '₹5.10 L', TOM, clamp(fk * 1.4 - 0.3)); }
    if (t > C.s7) { const fk = seg(t, C.s7 + 0.3, C.s7 + 1.2); for (let i = 0; i < 3; i++) flag(g2, sx(i), '₹4.80 L', BASIL, clamp(fk * 1.3 - i * 0.15)); }
    // cooks (consumers) and the curious fresher
    counterFront(g2);
    actor(g2, -420, FL - 175, 1.15, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s7 ? 'cheer' : t > C.oneW ? 'point' : 'stand', mood: t < C.s3 ? 'think' : t < C.oneW ? 'sweat' : 'happy', look: 1 });
  });
  layer(g, cam, 0.5, g2 => { g2.fillStyle = 'rgba(60,72,78,0.92)'; g2.fillRect(-2100, -900, 140, 1900); g2.fillStyle = COPPER; g2.beginPath(); g2.arc(1750, -500, 120, 0, TAU); g2.fill(); g2.fillRect(1850, -520, 260, 40); }, { dof: 0.6 });
  // ───── screen layer ─────
  if (t < C.s2) { ticket(g, ['Same JOIN, copied', 'in 3 programs'], 330, 76, 1, ['join', '3']); }
  else if (t < C.s3) { ticket(g, ['"What is a', 'CDS view?"'], 330, 82, seg(t, C.s2, C.s2 + 0.6), ['cds']); bubble(g, 640, 1040, 'What is a CDS view?', seg(t, C.askW - 0.2, C.askW + 0.3));
    tape(g, CX, 1220, 'Each program writes its own JOIN', 'report · Fiori app · API', seg(t, C.ownW - 0.1, C.ownW + 0.5), 0.015, TOM); }
  else if (t < C.s4) { ticket(g, ['One new rule.', 'Three places to fix.'], 330, 72, seg(t, C.s3, C.s3 + 0.6), ['three']);
    tape(g, CX, 1180, 'Only standard orders', "order type TA", seg(t, C.ruleW - 0.1, C.ruleW + 0.5), -0.02, TOM);
    tape(g, CX, 1330, 'Two screens, two totals', 'one copy was missed', seg(t, C.totW + 0.6, C.totW + 1.1), 0.02, TOM); }
  else if (t < C.s5) { ticket(g, ['Write it once.', 'Everyone reads it.'], 330, 76, seg(t, C.s4, C.s4 + 0.6), ['once']);
    tape(g, CX, 1150, 'The data, described once, in the database', 'CDS view = Core Data Services', seg(t, C.nameW - 0.1, C.nameW + 0.5));
    steam(g, CX, 920, 'ONE CARD', seg(t, C.cardW, C.cardW + 1.6), t); }
  else if (t < C.s6) { ticket(g, ['define view entity'], 330, 80, seg(t, C.s5, C.s5 + 0.6), ['entity']);
    const ck = seg(t, C.s5 + 0.2, C.s5 + 0.6); code(g, 650, 'ZI_STDORDER · WRITTEN IN ECLIPSE (ADT)', CDS, ck, { reveal: i => seg(t, C.s5 + 0.3 + i * 0.35, C.s5 + 0.6 + i * 0.35), hl: i => i === 5 && t > C.ruleW2 });
    code(g, 1080, 'ANY REPORT: A NORMAL SELECT', READ, seg(t, C.readW - 0.2, C.readW + 0.2), { band: '#FFC98A', hl: i => i === 0 });
    steam(g, 820, 1000, 'SAME VIEW', seg(t, C.sameW, C.sameW + 1.6), t); }
  else if (t < C.s7) { ticket(g, ['The old way', 'is obsolete'], 330, 80, seg(t, C.s6, C.s6 + 0.6), ['obsolete']);
    code(g, 650, 'OLD: TWO OBJECTS (+ SE11 SQL VIEW)', OLD, seg(t, C.s6 + 0.2, C.s6 + 0.6), { band: TOM, scrape: seg(t, C.newW - 0.6, C.newW + 0.4) });
    if (t > C.newW - 0.2) code(g, 650, 'NEW CODE: ALWAYS', NEW, seg(t, C.newW - 0.2, C.newW + 0.2), { hl: i => i === 0 });
    tape(g, CX, 1000, 'No extra SQL view in SE11', 'sqlViewName = obsolete', seg(t, C.sqlW - 0.1, C.sqlW + 0.5), 0.015, TOM); }
  else { ticket(g, ['CDS view =', 'one data model'], 330, 80, seg(t, C.s7, C.s7 + 0.6), ['one']);
    [['Written once, in the database', 'define view entity'], ['Read by reports, Fiori, APIs', 'a normal SELECT'], ['Change the rule in one place', 'no more copies']].forEach(([a, b], i) => tape(g, CX, 640 + i * 150, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [0.015, -0.015, 0.01][i], [MINT, '#FFC98A', BASIL][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = MINT; g.font = '800 34px InterTight'; const s = 'Which tool do you write CDS in? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1110, w, 74, 37); g.fill(); txt(g, s, CX, 1148, 34, { color: INK, align: 'center', wt: 800 }); g.restore(); }
    const nx = seg(t, C.nextW - 0.1, C.nextW + 0.5); if (nx > 0) { g.save(); g.globalAlpha = nx; g.fillStyle = TAPE; rr(g, 90, 1220, 900, 64, 32); g.fill(); txt(g, 'DAY 8 · TOMORROW 10 AM · ANATOMY OF A CDS VIEW', CX, 1253, 26, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = K(s, 'fresher', 0.25); C.ownW = Math.max(C.askW + 1.2, K(s, 'own', 0.75, C.askW)); return [['pop', C.askW], ['snap', C.ownW]]; }),
  rule: S(3, s => { C.ruleW = K(s, 'standard', 0.2); C.totW = Math.max(C.ruleW + 2.4, K(s, 'totals', 0.75, C.ruleW)); return [['tick', C.ruleW + 0.6], ['tick', C.ruleW + 1.3], ['error', C.totW]]; }),
  name: S(4, s => { C.oneW = Math.max(s.t0 + 1.2, K(s, 'once', 0.2)); C.nameW = Math.max(C.oneW + 0.8, K(s, 'called', 0.45, C.oneW)); C.cardW = Math.max(C.nameW + 0.8, K(s, 'card', 0.7, C.nameW)); C.everyW = Math.max(C.cardW + 0.4, K(s, 'every', 0.8, C.cardW)); return [['snap', C.oneW + 1.0], ['land', C.nameW], ['pop', C.cardW]]; }),
  code: S(5, s => { C.ruleW2 = K(s, 'rule', 0.4); C.readW = Math.max(C.ruleW2 + 0.8, K(s, 'normal', 0.6, C.ruleW2)); C.sameW = Math.max(C.readW + 1.0, K(s, 'same', 0.85, C.readW)); return [['tick', C.ruleW2], ['land', C.readW], ['pop', C.sameW]]; }),
  old: S(6, s => { C.sqlW = K(s, 'second', 0.3); C.newW = Math.max(C.sqlW + 1.6, K(s, 'always', 0.75, C.sqlW)); return [['error', C.sqlW], ['snap', C.newW]]; }),
  recap: S(7, s => { C.rc = seqCues(s, ['once', 'reused', 'rule'], 0.05, 0.35); C.ask = K(s, 'which', 0.55, C.rc[2]); C.nextW = K(s, 'tomorrow', 0.8, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.nextW]]; }),
};
