// SAP Name Decoder EP 4: partner functions AG / WE / RE / RG (cinematic engine + isometric map camera, 26 Dec 2026)
// CREATIVE DIRECTION: "The gift order lane". One terracotta clay-tile isometric board on deep plum (REEL_ENGINE_RULES 7.13).
// A sand lane runs past four small houses; each house is one person of ONE gift order: the one who orders (AG), the one
// who receives the parcel (WE), the one who gets the bill (RE), the one who pays (RG). A gift box travels down the lane,
// becomes the bill envelope at house 3 and a coin at house 4; the camera glides after it, earlier houses softly blurred.
// Motion: headline = a broad paint brush stroke reveals each line left to right; wrong = the memorised list on a chalk
// slate is wiped away by a felt duster in two passes; entrance = houses pop up from flat like a pop-up book; emphasis =
// the house door swings open on its hinge; labels = engraved brass door nameplates; numbers = 'decoded n/4' as four tiles
// that turn teal one by one. NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#2A1730', BG2 = '#3A2342', CLAY = '#C86B4A', CLAY2 = '#B25B3D', SAND = '#E9D3B0', TEAL = '#1F8A85', MUST = '#E8B33A', CREAM = '#FFF7EA', INK = '#22161F', BRASS = '#C9A24A', DARKB = '#5A4A2E', RED = '#D9443A';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'lane';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { start: [0, 0], h1: [850, 0], h2: [850, 850], h3: [1700, 850], h4: [1700, 1700], table: [850, 1700] };
const ORDER = ['start', 'h1', 'h2', 'h3', 'h4', 'table'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 240, y + 240); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };
const PEOPLE = [
  { k: 'h1', code: 'AG', word: 'Auftraggeber', bold: [0, 7], en: 'order giver', sap: 'SP sold-to', col: '#E7A27C' },
  { k: 'h2', code: 'WE', word: 'Warenempfänger', bold: [0, 5], en: 'goods receiver', sap: 'SH ship-to', col: '#9FC7B8' },
  { k: 'h3', code: 'RE', word: 'Rechnungsempfänger', bold: [0, 9], en: 'bill receiver', sap: 'BP bill-to', col: '#E9C46A' },
  { k: 'h4', code: 'RG', word: 'Regulierer', bold: [0, 2], en: 'the one who settles', sap: 'PY payer', col: '#B9A3D6' },
];
const DEC = () => [C.agW, C.weW, C.reW, C.rgW];   // when each nameplate is decoded

// ───────── board ─────────
function board(g) {
  isoTile(g, -420, -420, 2900, 2900, CLAY, { edge: 'rgba(40,10,10,0.35)' });
  g.strokeStyle = 'rgba(70,25,15,0.3)'; g.lineWidth = 3;
  for (let x = -420; x <= 2480; x += 120) { const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  for (let y = -420; y <= 2480; y += 120) { const [a, b] = P2(-420, y), [c, d] = P2(2480, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  g.save(); g.strokeStyle = SAND; g.lineWidth = 120; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();   // the sand lane
  ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 240, y + 240, 2); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke();
  g.strokeStyle = 'rgba(160,120,70,0.35)'; g.lineWidth = 4; g.setLineDash([18, 22]); g.stroke(); g.restore();
}
function plate(g, x, y, z, p, d) {   // engraved brass door nameplate: dark until decoded
  const [px, py] = P2(x, y, z); g.save(); g.translate(px, py); g.transform(1, -0.577, 0, 1, 0, 0); lift(g, 4, 0.3); g.fillStyle = d > 0 ? BRASS : DARKB; rr(g, -56, -34, 112, 60, 6); g.fill(); flat(g);
  g.strokeStyle = 'rgba(40,25,5,0.6)'; g.lineWidth = 2; rr(g, -50, -28, 100, 48, 4); g.stroke(); txt(g, p.code, 0, -4, 36, { color: d > 0 ? INK : '#8A7A5A', align: 'center', wt: 900 }); g.restore();
}
function house(g, t, p, i) {
  const [x, y] = ST[p.k], pop = back(seg(t, 0.3 + i * 0.18, 0.9 + i * 0.18), 1.8), d = at(DEC()[i])(t), hh = 220 * Math.max(0.05, pop);
  isoTile(g, x + 40, y + 40, 440, 440, CLAY2, { z: 10, edge: 'rgba(40,10,10,0.3)' });
  isoBox(g, x + 120, y + 120, 10, 260, 240, hh, p.col, { edge: 'rgba(40,20,10,0.4)' }); isoBox(g, x + 105, y + 105, 10 + hh, 290, 270, 18 * Math.max(0.05, pop), '#7A3B2E');
  if (pop > 0.6) { // door on the front (y+360 face) that swings open when decoded
    const sw = eo(at(DEC()[i] + 0.4, 0.6)(t)), dx0 = x + 220, dz = 10, dw = 70 * (1 - sw * 0.85);
    const pts = [P2(dx0, y + 360, dz), P2(dx0 + dw, y + 360, dz), P2(dx0 + dw, y + 360, dz + 130), P2(dx0, y + 360, dz + 130)];
    g.fillStyle = sw > 0 ? '#2A1A14' : '#5B3A2A'; const fr = [P2(dx0, y + 360, dz), P2(dx0 + 70, y + 360, dz), P2(dx0 + 70, y + 360, dz + 130), P2(dx0, y + 360, dz + 130)];
    g.beginPath(); fr.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.fill();
    g.fillStyle = TEAL; g.beginPath(); pts.forEach(([a, b], j) => (j ? g.lineTo(a, b) : g.moveTo(a, b))); g.fill();
    plate(g, x + 320, y + 360, 120, p, d);
    isoBox(g, x + 400, y + 400, 10, 40, 40, 40, '#6B4A2B'); const [bx, by] = P2(x + 420, y + 420, 70); g.fillStyle = '#4E8A4A'; g.beginPath(); g.arc(bx, by, 30, 0, TAU); g.fill();   // courtyard plant
  }
}
function start(g, t) { const [x, y] = ST.start; isoTile(g, x + 40, y + 40, 440, 440, CLAY2, { z: 10 });
  isoBox(g, x + 260, y + 120, 10, 30, 30, 120, '#6B4A2B'); const [sx, sy] = P2(x + 275, y + 135, 200); g.save(); g.translate(sx, sy); g.transform(1, -0.577, 0, 1, 0, 0); g.fillStyle = '#2E3B33'; rr(g, -110, -70, 220, 120, 6); g.fill();
  g.strokeStyle = '#8A6A3A'; g.lineWidth = 8; g.stroke(); const wipe = at(C.wipeW, 1.0)(t); g.fillStyle = 'rgba(240,240,230,0.9)';
  if (wipe < 1) { g.globalAlpha = 1 - wipe; ['SP SH', 'BP PY'].forEach((s, j) => txt(g, s, 0, -28 + j * 50, 34, { color: '#EEE', align: 'center', wt: 700 })); } g.restore(); }
function table(g, t) { const [x, y] = ST.table; isoTile(g, x + 40, y + 40, 440, 440, CLAY2, { z: 10 }); isoBox(g, x + 100, y + 160, 10, 320, 160, 90, '#3B2A35'); isoBox(g, x + 90, y + 150, 100, 340, 180, 10, SAND);
  const [lx, ly] = P2(x + 260, y + 240, 112); txt(g, 'VBPA', lx, ly, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); }
const DRAW = { start, h1: (g, t) => house(g, t, PEOPLE[0], 0), h2: (g, t) => house(g, t, PEOPLE[1], 1), h3: (g, t) => house(g, t, PEOPLE[2], 2), h4: (g, t) => house(g, t, PEOPLE[3], 3), table };
function gift(g, t) {   // gift box -> bill envelope (house 3) -> coin (house 4)
  const hops = [[C.agW - 1.2, 'start', 'h1'], [C.weW - 1.2, 'h1', 'h2'], [C.reW - 1.2, 'h2', 'h3'], [C.rgW - 1.2, 'h3', 'h4']]; let pos = [ST.start[0] + 240, ST.start[1] + 240], z = 0;
  for (const [w, a, b] of hops) { if (!(t >= w)) break; const k = eio(seg(t, w, w + 1.0)); pos = [lerp(ST[a][0], ST[b][0], k) + 240, lerp(ST[a][1], ST[b][1], k) + 240]; z = Math.sin(Math.PI * k) * 120; }
  const [px, py] = P2(pos[0], pos[1], 40 + z); g.save(); g.translate(px, py); lift(g, 10, 0.3); const env = at(C.reW - 0.3, 0.5)(t), coin = at(C.rgW - 0.3, 0.5)(t);
  if (coin > 0) { g.fillStyle = MUST; g.beginPath(); g.ellipse(0, -30, 38, 38 * lerp(1, 0.9, coin), 0, 0, TAU); g.fill(); flat(g); txt(g, '₹', 0, -30, 40, { color: INK, align: 'center', wt: 900 }); }
  else if (env > 0) { g.fillStyle = CREAM; rr(g, -50, -64, 100, lerp(80, 64, env), 4); g.fill(); flat(g); g.strokeStyle = '#B08A5A'; g.lineWidth = 3; g.beginPath(); g.moveTo(-50, -64); g.lineTo(0, -30); g.lineTo(50, -64); g.stroke(); }
  else { g.fillStyle = RED; rr(g, -42, -84, 84, 80, 6); g.fill(); flat(g); g.fillStyle = MUST; g.fillRect(-6, -84, 12, 80); g.fillRect(-42, -50, 84, 12); }
  g.restore();
}

// ───────── screen kit: brush-painted headlines, decoded words, plates meter ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.22, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  g.fillStyle = SAND; g.beginPath(); g.moveTo(x0 + 10, y0); g.lineTo(x0 + bw, y0 + 8); g.lineTo(x0 + bw - 8, y0 + bh); g.lineTo(x0, y0 + bh - 6); g.closePath(); lift(g, 12, 0.4); g.fill(); flat(g);
  lines.forEach((l, i) => { const k = seg(t, t0 + i * 0.3, t0 + i * 0.3 + 0.55); if (k <= 0) return; const yy = y0 + 22 + lh * (i + 0.5), lw = g.measureText(l).width, lx = CX - lw / 2, edge = lx - 20 + (lw + 40) * eo(k);
    g.save(); g.beginPath(); g.moveTo(lx - 30, yy - lh / 2); for (let s = 0; s <= 8; s++) g.lineTo(edge + Math.sin(s * 1.7 + i) * 10, yy - lh / 2 + (lh * s) / 8); g.lineTo(lx - 30, yy + lh / 2); g.closePath(); g.clip();
    let x = lx; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? TEAL : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore();
    if (k < 1) { g.fillStyle = 'rgba(31,138,133,0.85)'; g.beginPath(); g.ellipse(edge, yy, 14, lh * 0.5, 0.1, 0, TAU); g.fill(); } });
  g.restore();
}
function dword(g, x, y, p, k, size = 62) {   // the German word, decoded letters bold teal
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const chars = [...p.word]; let w = 0; const f = (b) => `${b ? 900 : 500} ${size}px InterTight`;
  chars.forEach((ch, i) => { g.font = f(p.bold.includes(i)); w += g.measureText(ch).width; }); let xx = x - w / 2;
  lift(g, 14, 0.45); g.fillStyle = 'rgba(34,22,31,0.92)'; rr(g, x - w / 2 - 44, y - size * 0.95, w + 88, size * 2.1, 16); g.fill(); flat(g);   // dark plate so the word reads over the board
  chars.forEach((ch, i) => { const b = p.bold.includes(i); g.font = f(b); const cw = g.measureText(ch).width, lk = clamp(k * 3 - i * 0.12); g.globalAlpha = clamp(lk);
    txt(g, ch, xx, y - (1 - eo(lk)) * 20, size, { color: b ? '#5FE0D6' : CREAM, wt: b ? 900 : 500 }); if (b) { g.fillStyle = '#5FE0D6'; g.fillRect(xx, y + size * 0.55, cw, 5); } xx += cw; });
  g.restore();
}
function plates(g, t, y = 470) {   // the decoded 1/4 meter: four nameplates, teal when decoded
  g.save(); PEOPLE.forEach((p, i) => { const x = CX - 330 + i * 220, d = at(DEC()[i], 0.4)(t), b = Math.sin(clamp(d) * Math.PI) * 12;
    lift(g, 6, 0.35); g.fillStyle = d > 0 ? TEAL : DARKB; rr(g, x - 90, y - 44 - b, 180, 88, 8); g.fill(); flat(g); g.strokeStyle = d > 0 ? '#9FE3DE' : '#7A6A4E'; g.lineWidth = 3; rr(g, x - 82, y - 36 - b, 164, 72, 5); g.stroke();
    txt(g, p.code, x, y - b + 2, 46, { color: d > 0 ? CREAM : '#A8987A', align: 'center', wt: 900 }); });
  const n = DEC().filter(w => t > w).length; txt(g, `decoded ${n}/4`, CX, y + 80, 28, { color: 'rgba(255,247,234,0.75)', align: 'center', wt: 800 }); g.restore();
}
function code(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 940, px = 32, lh = 56, h = 90 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(40, 0, eo(clamp(a))));
  lift(g, 14, 0.45); g.fillStyle = '#1E1420'; rr(g, -w / 2, 0, w, h, 12); g.fill(); flat(g); g.fillStyle = TEAL; rr(g, -w / 2, 0, w, 52, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, title, -w / 2 + 24, 27, 24, { color: CREAM, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const on = o.lit ? o.lit(i) : 1; g.globalAlpha = clamp(a * 2) * (0.2 + 0.8 * clamp(on * 2)); txt(g, l, -w / 2 + 34, 88 + i * lh, px, { color: o.col ? o.col(i) : CREAM, wt: 700, fam: 'JBMono' }); });
  g.restore();
}
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60, k = back(clamp(a * 1.4), 1.4); g.translate(CX, y); g.scale(k, k); g.fillStyle = bg; rr(g, -w / 2, -36, w, 72, 14); g.fill(); txt(g, s, 0, 0, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function bubble(g, x, y, s, a, w = 700) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 100, 124); g.lineTo(-w / 2 + 190, 52); g.fill(); flat(g); txt(g, s, 0, 2, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function duster(g, t) { const k = at(C.wipeW, 1.0)(t); if (k <= 0 || k >= 1) return; const x = lerp(CX - 400, CX + 400, k < 0.5 ? k * 2 : 2 - k * 2), y = 1000 + (k < 0.5 ? -30 : 30);
  g.save(); g.translate(x, y); g.rotate(-0.15); g.fillStyle = '#8A5A3A'; rr(g, -90, -40, 180, 50, 8); g.fill(); g.fillStyle = '#D8D0C0'; rr(g, -90, 6, 180, 30, 6); g.fill(); g.restore(); }
function slate(g, t, y) { const wipe = at(C.wipeW, 1.0)(t), a = at(C.s3 + 0.1)(t); if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); lift(g, 14, 0.45); g.fillStyle = '#2E3B33'; rr(g, CX - 420, y - 130, 840, 260, 10); g.fill(); flat(g);
  g.strokeStyle = '#8A6A3A'; g.lineWidth = 14; rr(g, CX - 420, y - 130, 840, 260, 10); g.stroke();
  ['SP  sold-to', 'SH  ship-to', 'BP  bill-to  ·  PY  payer'].forEach((s, i) => { const vis = 1 - clamp(wipe * 2 - (i === 1 ? 0.5 : 0)); g.globalAlpha = clamp(a * 2) * vis; txt(g, s, CX, y - 70 + i * 70, 44, { color: '#EEEDE6', align: 'center', wt: 600 }); }); g.restore(); duster(g, t); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { ...isoCam(900, 500), y: isoCam(900, 500).y + 80, dolly: -0.95, rot: 0.007 }], [C.s2 - 0.1, { ...isoCam(900, 500), y: isoCam(900, 500).y + 80, dolly: -0.8 }, 'o'],
    [C.s2 + 1.2, camOn('start', 0.0, 0), 'io'], [C.s4 - 0.1, camOn('start', 0.06, 0), 'lin'],
    [C.agW - 0.2, camOn('h1', -0.04, -0.01), 'io'], [C.weW - 1.3, camOn('h1', 0.0, -0.004), 'lin'],
    [C.weW - 0.2, camOn('h2', -0.04, 0.01), 'io'], [C.reW - 1.3, camOn('h2', 0.0, 0.004), 'lin'],
    [C.reW - 0.2, camOn('h3', -0.06, 0), 'io'], [C.rgW - 1.3, camOn('h3', -0.04, 0), 'lin'], [C.rgW - 0.2, camOn('h4', -0.08, 0), 'io'], [C.s7 - 0.1, camOn('h4', -0.05, 0), 'lin'],
    [C.s7 + 1.0, camOn('table', 0.04, 0), 'o'], [C.s8 - 0.1, camOn('table', 0.06, 0), 'lin'],
    [C.s8 + 2.0, { ...isoCam(1100, 1100), y: isoCam(1100, 1100).y + 240, dolly: -1.15 }, 'io'], [C.end, { ...isoCam(1100, 1100), y: isoCam(1100, 1100).y + 230, dolly: -1.2 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 240, y + 240); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.7; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.agW + 0.5) { const [fx, fy] = P2(ST.start[0] + 140, ST.start[1] + 330, 10), s = 0.85; actor(g2, fx, fy - 160 * s, s, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : t < C.wipeW ? 'facepalm' : 'point', mood: t < C.s3 ? 'think' : t < C.wipeW ? 'sweat' : 'happy', look: 1, talk: t > C.askW - 0.4 && t < C.askW + 1.2 }); }
    if (t > C.s6 - 0.5) { const [sx, sy] = P2(ST.table[0] + 400, ST.table[1] + 120, 10), s = 0.82; actor(g2, sx, sy - 160 * s, s, t, 'sales', SEED() + 'sd', { pose: t > C.agTabW ? 'point' : 'wave', mood: 'happy', look: -1, alpha: seg(t, C.s6 - 0.5, C.s6), talk: t > C.s7 && t < C.s7 + 2 }); }
    gift(g2, t);
  });
  // ───── screen layer ─────
  if (t < C.s2) { headline(g, ['Stop memorising', 'SP and SH'], 150, 86, t, -1, ['sp', 'sh']); plates(g, t);
    code(g, CX, 1010, 'VBPA  ·  ORDER 4711', ['PARVW  AG   KUNNR 100045', 'PARVW  WE   KUNNR 100078'], {}); }
  else if (t < C.s3) { headline(g, ['4 people,', '1 gift order'], 150, 88, t, C.s2, ['4', '1']); plates(g, t);
    bubble(g, CX + 40, 700, 'Where are SP and SH?', at(C.askW - 0.2)(t)); chip(g, 1240, 'orders · receives · gets the bill · pays', at(C.fourW)(t), SAND, INK, 30); }
  else if (t < C.s4) { headline(g, ['Memorised.', 'Then 0 rows.'], 150, 88, t, C.s3, ['0']); slate(g, t, 760);
    code(g, CX, 1010, 'SELECT', ["SELECT FROM vbpa", "  WHERE parvw = 'SP'", '  -> 0 rows'], { a: at(C.selW - 0.2)(t), lit: i => (i < 2 ? 1 : at(C.zeroW)(t)), col: i => (i === 2 ? '#FF8A80' : CREAM) }); }
  else if (t < C.s7) { const i = t < C.s5 ? 0 : t < C.s6 ? 1 : t < C.rgW - 0.3 ? 2 : 3, p = PEOPLE[i], w0 = DEC()[i];
    headline(g, [`${i + 1}. ${p.code} = ?`], 150, 96, t, i === 3 ? C.rgW - 0.3 : [C.s4, C.s5, C.s6][i], [p.code.toLowerCase()]); plates(g, t);
    dword(g, CX, 820, p, at(w0, 1.2)(t), p.word.length > 14 ? 60 : 74); chip(g, 960, p.en, at(w0 + 0.7)(t), SAND, INK, 36); chip(g, 1080, p.sap, at(C['sap' + i])(t), TEAL, CREAM, 40); }
  else if (t < C.s8) { headline(g, ['Screen: SP.', 'Table: AG.'], 150, 88, t, C.s7, ['sp', 'ag']); plates(g, t);
    chip(g, 820, 'conversion exit PARVW', at(C.exitW)(t), SAND, INK, 36);
    code(g, CX, 920, 'IN YOUR CODE', ['SELECT FROM vbpa', "  WHERE parvw = 'AG'"], { a: at(C.agTabW - 0.2)(t), col: i => (i ? '#5FE0D6' : CREAM) }); }
  else { headline(g, ['Your turn:', 'what is AP?'], 150, 88, t, C.s8, ['ap']); plates(g, t);
    chip(g, 1140, 'Comment what AP means', at(C.cmW - 0.1)(t), SAND, INK, 34); chip(g, 1260, 'Comment DECODE for the full cheat sheet', at(C.decW - 0.1)(t), MUST, INK, 30); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.askW = Math.max(s.t0 + 1.5, K(s, 'where', 0.35)); C.fourW = Math.max(C.askW + 1.0, K(s, 'orders', 0.7, C.askW)); return [['pop', C.askW], ['tick', C.fourW]]; }),
  rote: S(3, s => { C.selW = Math.max(s.t0 + 1.2, K(s, 'select', 0.55)); C.wipeW = C.selW; C.zeroW = Math.max(C.selW + 0.8, K(s, 'nothing', 0.85, C.selW)); return [['snap', C.wipeW], ['error', C.zeroW]]; }),
  ag: S(4, s => { C.agW = Math.max(s.t0 + 0.5, K(s, 'owf', 0.25)); C.sap0 = Math.max(C.agW + 1.2, K(s, 'sold', 0.75, C.agW)); return [['tick', C.agW], ['land', C.sap0]]; }),
  we: S(5, s => { C.weW = Math.max(s.t0 + 0.5, K(s, 'vah', 0.25)); C.sap1 = Math.max(C.weW + 1.2, K(s, 'ship', 0.75, C.weW)); return [['tick', C.weW], ['land', C.sap1]]; }),
  rerg: S(6, s => { C.reW = Math.max(s.t0 + 0.5, K(s, 'rekh', 0.12)); C.sap2 = Math.max(C.reW + 1.0, K(s, 'bill', 0.35, C.reW)); C.rgW = Math.max(C.sap2 + 1.2, K(s, 'four', 0.55, C.sap2)); C.sap3 = Math.max(C.rgW + 1.2, K(s, 'payer', 0.9, C.rgW));
    return [['tick', C.reW], ['land', C.sap2], ['tick', C.rgW], ['land', C.sap3]]; }),
  senior: S(7, s => { C.exitW = Math.max(s.t0 + 0.8, K(s, 'conversion', 0.35)); C.agTabW = Math.max(C.exitW + 1.0, K(s, 'table', 0.65, C.exitW)); return [['tick', C.exitW], ['land', C.agTabW]]; }),
  cta: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.decW = Math.max(C.cmW + 0.8, K(s, 'decode', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.decW]]; }),
};
