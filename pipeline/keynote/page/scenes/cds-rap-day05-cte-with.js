// CDS & RAP Mastery Day 5: common table expressions, WITH +name (cinematic engine, 16 Dec 2026)
// CREATIVE DIRECTION: "The restaurant kitchen and the prep bowl". The database is the kitchen, your ABAP program is the
// dining table, a serving hatch sits between them. Asker: a curious fresher at the table ("Why not two SELECTs?").
// Break first: the waiter carries a big bowl of per-customer totals OUT to the table (SELECT 1), then carries it BACK
// to fetch the names (SELECT 2 with FOR ALL ENTRIES): two trips, a lakh rows in between. Then the term: a CTE is the
// chef's PREP BOWL, prepared once, named +totals, used in the final dish inside the kitchen. The names jar (KNA1) is
// tipped in, and only one small plate (top 10) goes out through the hatch. Experienced layer: the name must start with +,
// every CTE must be used, needs ABAP 7.51+.
// Art: warm daylight kitchen, cream tiles, brushed steel, terracotta, saffron, herb green.
// Motion: headlines appear on a CHALKBOARD behind a wet-cloth wipe; the two-trip route is SNIPPED by kitchen scissors and
// both halves drop; bowls SLIDE along the steel counter and wobble to a stop; emphasis = STEAM puffs rise from the key
// item; labels = KITCHEN ORDER TICKETS clipped on a rail; numbers = a counter-bell TRIPS display (2 -> 1) with a ding.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const WALL = '#F2E9DA', TILE = '#E4D6BF', STEEL = '#A9B4BA', STEEL2 = '#7D8A92', TERRA = '#C8553D', SAFF = '#F2A541', HERB = '#3E8E5B', INK = '#1E2328', CHALK = '#22352C', PAPER = '#FFFDF7', WOOD = '#8A5A3B';
const C = {}, TAU = Math.PI * 2;
const FL = 420, TABLE = -700, KIT = 620, CTR = 250;      // floor y, dining table x, kitchen centre x, counter top y
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'd5';

// ───────── world ─────────
function wall(g, cam) { g.fillStyle = WALL; g.fillRect(0, 0, W, H);
  layer(g, cam, 1.7, g2 => { g2.fillStyle = TILE; for (let x = -3000; x < 3000; x += 120) for (let y = -1400; y < FL; y += 120) if (((x + y) / 120) % 2 === 0) g2.fillRect(x + 4, y + 4, 112, 112);
    g2.fillStyle = 'rgba(255,255,255,0.35)'; g2.fillRect(-2600, -900, 900, 600); g2.fillRect(1700, -900, 900, 600); }, { dof: 0.3 }); }
function floor(g) { g.fillStyle = '#D9C7A8'; g.fillRect(-3200, FL, 6400, 1600); g.fillStyle = 'rgba(30,35,40,0.06)'; for (let x = -3200; x < 3200; x += 160) g.fillRect(x, FL, 4, 1600); }
function hatch(g) { lift(g, 14); g.fillStyle = '#E8DCC6'; g.fillRect(-160, -420, 320, 860); flat(g);
  g.fillStyle = '#3A2F28'; rr(g, -110, 40, 220, 210, 10); g.fill(); g.fillStyle = 'rgba(255,214,150,0.35)'; rr(g, -98, 52, 196, 186, 8); g.fill();
  g.fillStyle = WOOD; g.fillRect(-140, 246, 280, 22); txt(g, 'HATCH', 0, -330, 30, { color: '#8B7B66', align: 'center', wt: 900, ls: 6 }); }
function table(g, t) { lift(g, 16); g.fillStyle = WOOD; rr(g, TABLE - 230, CTR + 20, 460, 30, 8); g.fill(); g.fillRect(TABLE - 200, CTR + 50, 22, FL - CTR - 50); g.fillRect(TABLE + 178, CTR + 50, 22, FL - CTR - 50); flat(g);
  g.fillStyle = '#2B3138'; rr(g, TABLE - 120, CTR - 120, 220, 140, 10); g.fill(); g.fillStyle = '#12171C'; rr(g, TABLE - 108, CTR - 108, 196, 116, 6); g.fill();
  for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? 'rgba(62,142,91,0.9)' : 'rgba(242,165,65,0.9)'; g.fillRect(TABLE - 96, CTR - 96 + i * 20, 50 + (i * 41 % 100), 8); }
  g.fillStyle = '#3A4048'; g.fillRect(TABLE - 140, CTR + 12, 260, 10); }
function counter(g) { lift(g, 18); g.fillStyle = STEEL; rr(g, KIT - 420, CTR, 840, 34, 6); g.fill(); g.fillStyle = STEEL2; g.fillRect(KIT - 400, CTR + 34, 800, FL - CTR - 34); flat(g);
  g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(KIT - 420, CTR + 4, 840, 6); g.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = KIT - 380; x < KIT + 400; x += 200) g.fillRect(x, CTR + 60, 160, 6);
  // shelf + pot
  g.fillStyle = WOOD; g.fillRect(KIT - 380, -260, 760, 18); for (let i = 0; i < 6; i++) { g.fillStyle = ['#E9C46A', '#C8553D', '#3E8E5B', '#F2A541', '#B9A68A', '#7A9CA8'][i]; rr(g, KIT - 350 + i * 120, -350, 70, 90, 12); g.fill(); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(KIT - 340 + i * 120, -330, 12, 60); }
  g.fillStyle = '#5B636B'; rr(g, KIT + 220, CTR - 110, 160, 110, 14); g.fill(); g.fillStyle = '#41484F'; g.fillRect(KIT + 200, CTR - 120, 200, 16); }
function bowl(g, x, y, s, fill, label, wob = 0) { g.save(); g.translate(x, y); g.rotate(wob); g.scale(s, s); lift(g, 10, 0.35);
  g.fillStyle = '#C9D2D7'; g.beginPath(); g.ellipse(0, -40, 110, 26, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-110, -40); g.quadraticCurveTo(-100, 20, 0, 22); g.quadraticCurveTo(100, 20, 110, -40); g.closePath(); g.fill(); flat(g);
  g.fillStyle = fill; g.beginPath(); g.ellipse(0, -42, 96, 18, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(-70 + i * 18, -44 + (i % 2) * 6, 5, 0, TAU); g.fill(); }
  if (label) { g.fillStyle = PAPER; rr(g, -78, -18, 156, 34, 6); g.fill(); txt(g, label, 0, 0, 24, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); }
  g.restore(); }
function jar(g, x, y, a = 1) { g.save(); g.globalAlpha *= a; g.translate(x, y); lift(g, 10, 0.3); g.fillStyle = 'rgba(200,225,235,0.75)'; rr(g, -60, -150, 120, 150, 18); g.fill(); flat(g);
  g.fillStyle = TERRA; rr(g, -66, -170, 132, 28, 8); g.fill(); g.fillStyle = '#EDE3CF'; for (let i = 0; i < 6; i++) g.fillRect(-42, -128 + i * 20, 84, 10);
  g.fillStyle = PAPER; rr(g, -50, -70, 100, 34, 5); g.fill(); txt(g, 'KNA1', 0, -52, 24, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function plate(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); lift(g, 10, 0.35); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, -14, 120, 30, 0, 0, TAU); g.fill(); flat(g);
  g.fillStyle = '#EFE7DA'; g.beginPath(); g.ellipse(0, -16, 86, 20, 0, 0, TAU); g.fill();
  for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? SAFF : HERB; g.beginPath(); g.arc(-60 + (i % 5) * 30, -24 + Math.floor(i / 5) * 14, 9, 0, TAU); g.fill(); }
  g.fillStyle = INK; g.font = '900 22px InterTight'; txt(g, 'TOP 10', 0, 28, 22, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function waiter(g, x, y, t, carry) { actor(g, x, y, 1.05, t, 'staff', SEED() + 'w', { pose: 'point', mood: 'sweat' }); if (carry) { g.save(); g.translate(x + 70, y - 190); bowl(g, 0, 0, 0.7, SAFF, '1 lakh'); g.restore(); } }
function route(g, k1, k2, cut = 0, drop = 0) {   // dashed arcs: trip out (k1) and trip back (k2)
  const arc = (dir, k, off) => { if (k <= 0) return; g.save(); g.setLineDash([22, 16]); g.lineWidth = 9; g.strokeStyle = dir > 0 ? TERRA : '#B5472F'; g.lineCap = 'round';
    g.beginPath(); const N = 40; for (let i = 0; i <= N * k; i++) { const u = i / N, x = dir > 0 ? lerp(KIT - 200, TABLE + 120, u) : lerp(TABLE + 120, KIT - 200, u), y = CTR - 160 - off - Math.sin(u * Math.PI) * 220; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); };
  if (cut <= 0) { arc(1, k1, 0); arc(-1, k2, 120); return; }
  [-1, 1].forEach(side => { g.save(); g.beginPath(); side < 0 ? g.rect(-4000, -4000, 4000, 8000) : g.rect(0, -4000, 4000, 8000); g.clip(); g.translate(0, drop * 900); g.rotate(side * drop * 0.15); g.globalAlpha = 1 - drop; arc(1, 1, 0); arc(-1, 1, 120); g.restore(); }); }
// ───────── screen kit ─────────
function chalk(g, lines, y0, px, k, hot = []) {   // chalkboard line revealed behind a wet-cloth wipe
  if (k <= 0) return; g.save(); g.font = `800 ${px}px InterTight`; const ws = lines.map(l => g.measureText(l).width), bw = Math.min(1000, Math.max(...ws) + 100), hh = px * 1.4, bh = lines.length * hh + 50;
  g.globalAlpha = clamp(k * 5); lift(g, 18, 0.45); g.fillStyle = WOOD; rr(g, CX - bw / 2 - 14, y0 - 14, bw + 28, bh + 28, 16); g.fill(); flat(g); g.fillStyle = CHALK; rr(g, CX - bw / 2, y0, bw, bh, 10); g.fill(); g.globalAlpha = 1;
  lines.forEach((l, i) => { const p = eo(clamp(k * lines.length * 1.15 - i)); if (p <= 0) return; const y = y0 + 25 + i * hh + hh / 2, x0 = CX - ws[i] / 2, xe = x0 - 30 + (ws[i] + 60) * p;
    g.save(); g.beginPath(); g.rect(x0 - 30, y - hh / 2, xe - x0 + 30, hh); g.clip(); let xx = x0;
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w+]/g, '').toLowerCase()); txt(g, wd, xx, y + 2, px, { color: on ? SAFF : '#F4F1E8', wt: 800 }); xx += g.measureText(wd + ' ').width; }); g.restore();
    if (p < 1) { g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(xe - 10, y - hh / 2, 30, hh); } });
  g.restore(); }
function ticket(g, x, y, plain, term, a, band = TERRA) {   // order ticket clipped on a rail, drops in with a small swing
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 18) + 70;
  const dy = (1 - eo(clamp(a * 1.4))) * -60, sw = 0.08 * (1 - eo(a)) * Math.sin(a * 16); g.translate(x, y + dy); g.rotate(sw);
  g.fillStyle = '#9AA5AB'; g.fillRect(-w / 2 - 20, -10, w + 40, 8); g.fillStyle = '#5E686E'; g.fillRect(-12, -14, 24, 22);
  lift(g, 12, 0.35); g.fillStyle = PAPER; g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, 118); for (let i = 0; i <= 10; i++) g.lineTo(w / 2 - i * w / 10, 118 + (i % 2 ? 8 : 0)); g.closePath(); g.fill(); flat(g);
  g.fillStyle = band; g.fillRect(-w / 2, 0, w, 14); txt(g, plain, -w / 2 + 34, 52, 38, { color: INK, wt: 900 }); txt(g, term, -w / 2 + 34, 94, 26, { color: band, wt: 800, fam: 'JBMono' }); g.restore(); }
function trips(g, n, a, label = 'TRIPS', ding = 0, y = 690) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const x = CX;
  g.fillStyle = 'rgba(30,35,40,0.9)'; rr(g, x - 230, y - 62, 460, 124, 62); g.fill(); g.fillStyle = SAFF; g.beginPath(); g.arc(x - 160, y + 10, 36, Math.PI, 0); g.fill(); g.fillRect(x - 200, y + 10, 80, 8); g.beginPath(); g.arc(x - 160, y - 30, 8, 0, TAU); g.fill();
  if (ding > 0 && ding < 1) { g.strokeStyle = `rgba(242,165,65,${1 - ding})`; g.lineWidth = 4; [0, 1].forEach(r => { g.beginPath(); g.arc(x - 160, y - 4, 50 + ding * 60 + r * 24, -2.6, -0.5); g.stroke(); }); }
  txt(g, label, x - 90, y, 30, { color: '#C9C2B4', wt: 900, ls: 3 }); txt(g, String(n), x + 150, y + 4, 86, { color: '#FFFFFF', wt: 900, align: 'center', fam: 'JBMono' }); g.restore(); }
function steam(g, x, y, a, t) { if (a <= 0) return; g.save(); for (let i = 0; i < 7; i++) { const k = ((t * 0.7 + i / 7) % 1); g.globalAlpha = a * (1 - k) * 0.55; g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(x + Math.sin(k * 6 + i) * 30, y - k * 200, 18 + k * 30, 0, TAU); g.fill(); } g.restore(); }
function scissors(g, x, y, k) { if (k <= 0 || k >= 1) return; g.save(); g.translate(x, y); const o = 0.5 * (1 - eio(clamp(k * 2))); g.globalAlpha = 1 - seg(k, 0.7, 1);
  [-1, 1].forEach(s => { g.save(); g.rotate(s * o); g.fillStyle = '#C9D2D7'; g.beginPath(); g.moveTo(0, 0); g.lineTo(150, s * 10); g.lineTo(0, s * 22); g.closePath(); g.fill(); g.strokeStyle = TERRA; g.lineWidth = 12; g.beginPath(); g.arc(-50, s * 30, 30, 0, TAU); g.stroke(); g.restore(); }); g.restore(); }
function bubble(g, x, y, s, a, w = 640) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.4); g.translate(x, y); g.scale(k, k);
  lift(g, 12, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -66, w, 132, 26); g.fill(); g.beginPath(); g.moveTo(-w / 2 + 60, 60); g.lineTo(-w / 2 + 10, 120); g.lineTo(-w / 2 + 130, 62); g.fill(); flat(g);
  txt(g, s, 0, 2, 40, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function codeCard(g, y, title, lines, a, o = {}) { if (a <= 0) return; const x = 70, w = 940, lh = 46, h = 88 + lines.length * lh;
  g.save(); g.globalAlpha = clamp(a * 3); lift(g, 18, 0.4); g.fillStyle = '#1E2328'; rr(g, x, y, w, h, 20); g.fill(); flat(g);
  g.fillStyle = o.band || HERB; rr(g, x, y, w, 56, { upperLeft: 20, upperRight: 20 }); g.fill(); txt(g, title, x + 28, y + 29, 26, { color: '#FFFFFF', wt: 900, ls: 2 });
  lines.forEach((l, i) => { const r = o.reveal ? o.reveal(i) : 1; if (r <= 0) return; g.save(); g.globalAlpha *= r; const yy = y + 100 + i * lh;
    if (o.hl && o.hl(i)) { g.fillStyle = 'rgba(242,165,65,0.22)'; g.fillRect(x + 14, yy - 22, w - 28, 44); }
    let xx = x + 30; g.font = '700 30px JBMono'; l.split(/(\s+)/).forEach(tk => { const kw = /^(WITH|SELECT|FROM|FIELDS|SUM|AS|GROUP|BY|INNER|JOIN|ON|ORDER|DESCENDING|INTO|TABLE|UP|TO|ROWS|LOOP|AT|ENDLOOP|FOR|ALL|ENTRIES|WHERE|IN)$/.test(tk.replace(/[(),.@]/g, ''));
      txt(g, tk, xx, yy, 30, { color: tk.startsWith('+') ? SAFF : kw ? '#7ED3A0' : '#ECE6DA', fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; }); g.restore(); });
  g.restore(); return h; }
function finish(g, t, n) { if (t < C.s5 - 0.2) return; const items = ['WITH +name', 'USE IT', 'ONE TRIP'], y = 1440; g.save(); g.globalAlpha = seg(t, C.s5 - 0.2, C.s5 + 0.3);
  items.forEach((s, i) => { const x = 220 + i * 320, on = i < n, cur = i === n; g.fillStyle = on ? HERB : cur ? SAFF : 'rgba(30,35,40,0.18)'; rr(g, x - 140, y - 34, 280, 68, 34); g.fill();
    txt(g, (i + 1) + '  ' + s, x, y + 2, 28, { color: on || cur ? '#FFFFFF' : INK, align: 'center', wt: 900 }); }); g.restore(); }

const CTE = ['WITH', '  +totals AS (', '    SELECT FROM vbak', '      FIELDS kunnr, waerk, SUM( netwr ) AS total', '      GROUP BY kunnr, waerk )'];
const MAIN = ['  SELECT FROM +totals AS t', '    INNER JOIN kna1 AS k ON k~kunnr = t~kunnr', '    FIELDS t~kunnr, k~name1, t~waerk, t~total', '    ORDER BY t~total DESCENDING', '    INTO TABLE @DATA(lt_top)', '    UP TO 10 ROWS.'];

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: -40, y: 40, dolly: -0.5 }], [C.s2 - 0.2, { x: -20, y: 40, dolly: -0.46 }, 'lin'],
    [C.s2 + 0.9, { x: TABLE + 40, y: 140, dolly: 0.18 }, 'io'], [C.s3 - 0.2, { x: TABLE + 60, y: 140, dolly: 0.22 }, 'lin'],
    [C.s3 + 1.0, { x: -40, y: 30, dolly: -0.45, rot: 0.01 }, 'io'], [C.s4 - 0.2, { x: 40, y: 30, dolly: -0.45, rot: -0.008 }, 'lin'],
    [C.s4 + 1.0, { x: KIT, y: 80, dolly: 0.12 }, 'io'], [C.s5 - 0.2, { x: KIT - 20, y: 80, dolly: 0.16 }, 'lin'],
    [C.s5 + 0.8, { x: KIT - 60, y: -60, dolly: -0.2 }, 'io'], [C.s6 - 0.2, { x: KIT - 80, y: -60, dolly: -0.2 }, 'lin'],
    [C.s6 + 1.0, { x: 0, y: -40, dolly: -0.42 }, 'io'], [C.s7 - 0.2, { x: -60, y: -40, dolly: -0.42 }, 'lin'],
    [C.s7 + 1.0, { x: KIT, y: -40, dolly: -0.1, rot: 0.01 }, 'io'], [C.s8 - 0.2, { x: KIT - 20, y: -40, dolly: -0.08 }, 'lin'],
    [C.s8 + 1.6, { x: -20, y: 20, dolly: -0.62 }, 'o'], [C.end, { x: -20, y: 10, dolly: -0.66 }]];
  const cam = camAt(keys, t);
  wall(g, cam); keyLight(g, { x: 880, y: 160, r: 1500, warm: 'rgba(255,224,170,0.25)' });
  // story state
  const trip1 = seg(t, C.shipW - 0.2, C.shipW + 1.4), trip2 = seg(t, C.backW - 0.2, C.backW + 1.4), cut = seg(t, C.s4 - 1.1, C.s4 - 0.2), drop = eio(seg(t, C.s4 - 0.5, C.s4 + 0.3));
  const prep = seg(t, C.prepW - 0.3, C.prepW + 0.6), named = t > C.nameW, tip = eio(seg(t, C.joinW - 0.2, C.joinW + 0.9)), out = eio(seg(t, C.sortW + 0.2, C.sortW + 1.8));
  layer(g, cam, 1, g2 => { floor(g2); hatch(g2); table(g2, t); counter(g2);
    // break: the big bowl travels out and back
    if (t > C.s3 - 0.1 && t < C.s4 + 0.4) { route(g2, trip1, trip2, cut, drop);
      const k = trip2 > 0 ? 1 - eio(trip2) : eio(trip1), bx = lerp(KIT - 200, TABLE + 120, k), by = CTR - 60 - Math.sin(k * Math.PI) * 220 - (trip2 > 0 ? 120 * Math.sin(k * Math.PI) : 0);
      bowl(g2, bx, by, 0.9, SAFF, '1 lakh rows', 0.05 * Math.sin(t * 9)); }
    // kitchen: prep bowl slides along the counter and wobbles, gets its +name, names jar tips in, plate goes out
    if (t > C.s4 - 0.2) { const sx = lerp(KIT + 380, KIT - 120, eo(prep)), wob = 0.12 * Math.sin(prep * 18) * (1 - prep);
      if (tip < 1) bowl(g2, sx, CTR, 1, SAFF, named ? '+totals' : 'totals', wob);
      const jx = KIT + 160, ja = t > C.s5 ? 1 : 0; if (ja && tip < 1) { g2.save(); g2.translate(jx, CTR); g2.rotate(-tip * 1.6); jar(g2, 0, 0); g2.restore(); }
      if (tip >= 1) plate(g2, lerp(KIT - 120, TABLE - 20, out), CTR + 8 - Math.sin(out * Math.PI) * 160, 1.1); }
    // fresher at the table
    actor(g2, TABLE - 300, FL, 1.25, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t > C.s8 ? 'cheer' : 'type', mood: t < C.s3 ? 'think' : t < C.s4 ? 'sweat' : 'happy' });
    if (t > C.s3 && t < C.s4 + 0.3) waiter(g2, lerp(KIT - 320, TABLE + 300, eio(trip2 > 0 ? 1 - trip2 : trip1)), FL, t, false);
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(138,90,59,0.9)'; g2.fillRect(-1900, -700, 60, 1400); g2.fillRect(1700, -700, 60, 1400); }, { dof: 0.5 });
  // screen layer
  if (t < C.s2) { chalk(g, ['Two trips?', 'One is enough.'], 300, 76, 1, ['one']); trips(g, 2, 1); }
  else if (t < C.s3) { chalk(g, ['Why not', 'two SELECTs?'], 300, 76, seg(t, C.s2 + 0.05, C.s2 + 0.8), ['selects']);
    bubble(g, 640, 1000, 'Why not two SELECTs?', seg(t, C.freshW - 0.2, C.freshW + 0.3)); }
  else if (t < C.s4) { chalk(g, ['Without it:', 'two trips'], 300, 76, seg(t, C.s3 + 0.05, C.s3 + 0.8), ['two']);
    trips(g, trip2 > 0.5 ? 2 : 1, seg(t, C.shipW - 0.3, C.shipW), 'TRIPS', seg(t, C.backW + 1.0, C.backW + 1.6));
    codeCard(g, 1110, 'TWO SELECTS', ['SELECT ... GROUP BY kunnr', '  INTO TABLE @DATA(lt_totals).', 'SELECT FROM kna1 FIELDS kunnr, name1', '  FOR ALL ENTRIES IN @lt_totals ...'], seg(t, C.shipW + 0.2, C.shipW + 0.6), { band: TERRA, reveal: i => (i < 2 ? 1 : seg(t, C.backW - 0.2, C.backW + 0.3)) });
    const sc = seg(t, C.s4 - 1.2, C.s4 - 0.1); scissors(g, CX, 560, sc); }
  else if (t < C.s5) { chalk(g, ['Common Table', 'Expression'], 300, 76, seg(t, C.s4 + 0.05, C.s4 + 0.9), ['common', 'table', 'expression']);
    ticket(g, CX, 640, 'A middle result in the DB', 'CTE', seg(t, C.dbW - 0.1, C.dbW + 0.6), HERB);
    ticket(g, CX, 1180, 'Prep once, name it, use it', 'WITH +totals', seg(t, C.nameW - 0.1, C.nameW + 0.6), SAFF);
    steam(g, CX + 300, 1000, seg(t, C.prepW, C.prepW + 0.5), t); }
  else if (t < C.s6) { chalk(g, ['Thing 1:', 'WITH +name'], 300, 76, seg(t, C.s5 + 0.05, C.s5 + 0.8), ['with', '+name']); finish(g, t, 0);
    codeCard(g, 640, 'THE PREP BOWL', CTE, 1, { reveal: i => seg(t, C.s5 + 0.4 + i * 0.35, C.s5 + 0.7 + i * 0.35), hl: i => (i === 1 && t > C.plusW && t < C.insW) || (i >= 2 && t > C.insW) }); }
  else if (t < C.s7) { chalk(g, ['Thing 2:', 'use it like a table'], 300, 72, seg(t, C.s6 + 0.05, C.s6 + 0.8), ['table']); finish(g, t, 1);
    codeCard(g, 640, 'THE FINAL DISH', ['WITH +totals AS ( ... )', ...MAIN], 1, { reveal: i => (i === 0 ? 1 : seg(t, C.s6 + 0.3 + i * 0.3, C.s6 + 0.6 + i * 0.3)), hl: i => (i === 1 && t < C.joinW) || (i === 2 && t > C.joinW && t < C.sortW) || ((i === 4 || i === 6) && t > C.sortW) });
    trips(g, 1, seg(t, C.sortW + 1.0, C.sortW + 1.4), 'TRIPS', seg(t, C.sortW + 1.3, C.sortW + 1.9), 1190); }
  else if (t < C.s8) { chalk(g, ['The trap', 'seniors know'], 300, 76, seg(t, C.s7 + 0.05, C.s7 + 0.8), ['trap']); finish(g, t, 2);
    ticket(g, CX, 660, 'Every CTE must be used', 'unused = syntax error', seg(t, C.usedW - 0.1, C.usedW + 0.6), TERRA);
    ticket(g, CX, 870, 'The name starts with +', '+totals, not totals', seg(t, C.plusW2 - 0.1, C.plusW2 + 0.6), SAFF);
    ticket(g, CX, 1080, 'Needs ABAP 7.51 or higher', 'release check', seg(t, C.relW - 0.1, C.relW + 0.6), HERB); }
  else { chalk(g, ['One statement.', 'One trip.'], 300, 76, seg(t, C.s8 + 0.05, C.s8 + 0.8), ['one']); finish(g, t, 3);
    [['Prep it and name it', 'WITH +totals'], ['Select from it', 'like a table'], ['Only the top 10 travel', 'one trip']].forEach(([a, b], i) => ticket(g, CX + 60, 620 + i * 175, a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [SAFF, HERB, TERRA][i]));
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = TERRA; g.font = '800 34px InterTight'; const s = 'Used WITH yet? Comment it.'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1180, w, 74, 37); g.fill(); txt(g, s, CX, 1218, 34, { color: '#FFFFFF', align: 'center', wt: 800 }); g.restore(); }
    const nx = seg(t, C.nextW - 0.1, C.nextW + 0.5); if (nx > 0) { g.save(); g.globalAlpha = nx; g.fillStyle = HERB; rr(g, 90, 1290, 900, 64, 32); g.fill(); txt(g, 'DAY 6 · TOMORROW 10 AM · HANA PERFORMANCE RULES', CX, 1323, 27, { color: '#FFFFFF', align: 'center', wt: 900 }); g.restore(); } }
  vignette(g, 0.32); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.freshW = K(s, 'fresher', 0.35); return [['pop', C.freshW]]; }),
  break: S(3, s => { C.shipW = K(s, 'ships', 0.3); C.backW = Math.max(C.shipW + 1.6, K(s, 'back', 0.55, C.shipW)); return [['tick', C.shipW], ['tick', C.backW], ['error', C.backW + 1.2]]; }),
  name: S(4, s => { C.dbW = K(s, 'database', 0.2); C.prepW = Math.max(C.dbW + 0.8, K(s, 'prep', 0.45, C.dbW)); C.nameW = Math.max(C.prepW + 0.8, K(s, 'name', 0.7, C.prepW)); return [['snap', C.dbW], ['land', C.prepW], ['snap', C.nameW]]; }),
  with: S(5, s => { C.plusW = K(s, 'plus', 0.3); C.insW = Math.max(C.plusW + 1.0, K(s, 'inside', 0.6, C.plusW)); return [['tick', C.plusW], ['tick', C.insW]]; }),
  use: S(6, s => { C.joinW = K(s, 'join', 0.4); C.sortW = Math.max(C.joinW + 0.9, K(s, 'sort', 0.65, C.joinW)); return [['tick', C.joinW], ['land', C.joinW + 0.9], ['pop', C.sortW + 1.3]]; }),
  trap: S(7, s => { C.usedW = K(s, 'used', 0.2); C.plusW2 = Math.max(C.usedW + 0.9, K(s, 'plus', 0.45, C.usedW)); C.relW = Math.max(C.plusW2 + 0.9, K(s, 'seven', 0.75, C.plusW2)); return [['error', C.usedW], ['tick', C.plusW2], ['tick', C.relW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['with', 'table', 'only'], 0.05, 0.4); C.ask = K(s, 'comment', 0.6, C.rc[2]); C.nextW = K(s, 'tomorrow', 0.8, C.ask); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask], ['pop', C.nextW]]; }),
};
