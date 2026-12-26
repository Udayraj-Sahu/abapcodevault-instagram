// CDS & RAP Mastery Day 15: the VDM layers (cinematic engine + isometric map camera, 27 Dec 2026)
// CREATIVE DIRECTION: "The terraced mithai factory". One polished rosewood isometric board on deep indigo with terraces that
// climb up and to the right (REEL_ENGINE_RULES 7.13): the godown with raw sacks (tables) at the bottom, floor 1 kitchen
// (basic I_ views), floor 2 tray room (composite I_ views), and the top terrace with three windows: C_ counter, R_ sealed
// tins (RAP), A_ delivery window. The camera CLIMBS the terraces station by station, earlier floors soft-blurred below.
// Analogy start to end: nobody sells raw sugar at the counter: raw ingredients (tables) are only handled in the kitchen.
// One diagram grows on screen: a stacked floor plan, one bar dropped on per floor like a tiffin tier.
// Motion: headline = icing piped on left to right by a piping-bag tip; wrong = the four copied-join recipe sheets are rolled
// flat by a rolling pin; entrance = terraces / tiers drop down and settle like tiffin tiers; emphasis = a silver vark foil
// sheet laid over the key word; labels = sweet-box labels tied with a string; numbers = a kitchen scale needle. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#1E1B3A', BG2 = '#2C2852', WOOD = '#7A4B2A', WOOD2 = '#5E3920', SAFF = '#F2A541', PIST = '#8FBF6A', CREAM = '#F4EBDD', RED = '#D2453B', SILV = '#C9CCD4', PINK = '#E98FA6', INK = '#221A2E', TEAL = '#4FA3A5';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'mithai';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
// stations: [x, y, z] board coords; terraces climb up-right
const ST = { godown: [0, 1400, 0], basic: [0, 700, 150], comp: [0, 0, 300], cons: [0, -700, 450], rap: [600, -700, 450], api: [1200, -700, 450] };
const P2 = isoPt;
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 330) => { const [x, y, z] = ST[k], c = isoCam(x + 250, y + 250, z); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };
const drop = (t, w) => (w == null ? 1 : t < w ? 0 : back(seg(t, w, w + 0.7), 1.6));   // tiffin-tier drop

// ───────── board ─────────
function board(g) {
  isoTile(g, -500, -1300, 2400, 3300, WOOD2, { edge: 'rgba(0,0,0,0.3)' });
  g.strokeStyle = 'rgba(30,15,8,0.28)'; g.lineWidth = 3;   // rosewood grain
  for (let x = -500; x <= 1900; x += 90) { const [a, b] = P2(x, -1300), [c, d] = P2(x + 40, 2000); g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 18, (b + d) / 2, c, d); g.stroke(); }
}
function terrace(g, k, t, w, col = WOOD, size = 500) {   // a terrace block from the floor up to the station height, drops in
  const [x, y, z] = ST[k], d = drop(t, w); if (d <= 0) return; const lz = (1 - d) * 300;
  g.save(); g.globalAlpha = clamp(d * 3); isoBox(g, x, y, lz, size, size, Math.max(14, z), col, { edge: 'rgba(30,12,4,0.45)' });
  isoBox(g, x + 14, y + 14, z + lz, size - 28, size - 28, 6, '#9A6A43', { edge: 'rgba(30,12,4,0.3)' }); g.restore();
}
function sack(g, x, y, z, lab) { isoBox(g, x, y, z, 90, 90, 90, '#D9C7A1', { edge: 'rgba(60,40,10,0.45)' }); const [px, py] = P2(x + 45, y + 90, z + 50);
  g.save(); g.fillStyle = INK; rr(g, px - 62, py - 20, 124, 40, 6); g.fill(); txt(g, lab, px, py + 1, 22, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function pot(g, x, y, z, col) { isoBox(g, x, y, z, 80, 80, 60, '#3B3540', { edge: 'rgba(255,255,255,0.15)' }); isoBox(g, x + 8, y + 8, z + 60, 64, 64, 6, col); }
function boxLabel(g, x, y, z, s, a = 1, bg = PINK) {   // sweet-box label tied with a string
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2.5); g.translate(px, py - (1 - eo(a)) * 40);
  g.strokeStyle = '#B03A56'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -70); g.lineTo(0, -28); g.stroke(); g.beginPath(); g.ellipse(-10, -72, 10, 6, -0.5, 0, TAU); g.ellipse(10, -72, 10, 6, 0.5, 0, TAU); g.stroke();
  g.font = '900 30px JBMono'; const w = g.measureText(s).width + 46; lift(g, 8, 0.35); g.fillStyle = bg; rr(g, -w / 2, -28, w, 56, 8); g.fill(); flat(g);
  g.setLineDash([6, 5]); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 2; rr(g, -w / 2 + 6, -22, w - 12, 44, 5); g.stroke(); g.setLineDash([]);
  txt(g, s, 0, 1, 30, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
const DRAW = {
  godown(g, t) { terrace(g, 'godown', t, null, WOOD, 560); const [x, y, z] = ST.godown;
    sack(g, x + 60, y + 60, z, 'VBAK'); sack(g, x + 200, y + 60, z, 'KNA1'); sack(g, x + 60, y + 200, z, 'VBAP'); sack(g, x + 340, y + 60, z, 'MARA');
    isoBox(g, x + 300, y + 330, z, 180, 120, 60, '#4A3A5A'); },
  basic(g, t) { terrace(g, 'basic', t, C.s4 - 0.6); const [x, y, z] = ST.basic, a = drop(t, C.s4 - 0.6); if (a < 0.5) return;
    pot(g, x + 80, y + 120, z, SAFF); pot(g, x + 220, y + 120, z, PIST); pot(g, x + 360, y + 120, z, PINK);
    boxLabel(g, x + 250, y + 420, z + 30, 'I_  basic', at(C.basicW)(t), SAFF); },
  comp(g, t) { terrace(g, 'comp', t, C.s5 - 0.6); const [x, y, z] = ST.comp, a = drop(t, C.s5 - 0.6); if (a < 0.5) return;
    isoBox(g, x + 120, y + 140, z, 260, 160, 20, SILV, { edge: 'rgba(0,0,0,0.25)' }); [0, 1, 2].forEach(i => isoBox(g, x + 140 + i * 80, y + 170, z + 20, 60, 60, 26, [SAFF, PIST, PINK][i]));
    boxLabel(g, x + 250, y + 420, z + 30, 'I_  composite', at(C.compW)(t), PIST); },
  cons(g, t) { terrace(g, 'cons', t, C.s6 - 0.6, WOOD, 560); const [x, y, z] = ST.cons, a = drop(t, C.s6 - 0.6); if (a < 0.5) return;
    isoBox(g, x + 80, y + 200, z, 340, 120, 110, '#E8DCC6', { edge: 'rgba(60,30,10,0.35)' }); isoBox(g, x + 80, y + 200, z + 110, 340, 120, 10, 'rgba(200,230,240,0.9)');
    [0, 1, 2, 3].forEach(i => isoBox(g, x + 100 + i * 80, y + 220, z + 120, 50, 50, 18, [SAFF, PINK, PIST, SAFF][i]));
    boxLabel(g, x + 250, y + 460, z + 40, 'C_  one app', at(C.consW)(t), CREAM); },
  rap(g, t) { terrace(g, 'rap', t, C.s7 - 0.6, WOOD, 560); const [x, y, z] = ST.rap, a = drop(t, C.s7 - 0.6); if (a < 0.5) return;
    [0, 1].forEach(i => { isoBox(g, x + 120 + i * 150, y + 180, z, 110, 110, 120, '#A7AEB8', { edge: 'rgba(0,0,0,0.3)' }); isoBox(g, x + 116 + i * 150, y + 176, z + 120, 118, 118, 14, RED); });
    boxLabel(g, x + 250, y + 460, z + 40, 'R_  RAP', at(C.rapW)(t), SILV); },
  api(g, t) { terrace(g, 'api', t, C.s7 + 0.4, WOOD, 560); const [x, y, z] = ST.api, a = drop(t, C.s7 + 0.4); if (a < 0.5) return;
    isoBox(g, x + 120, y + 120, z, 300, 60, 220, '#C9A27A', { edge: 'rgba(60,30,10,0.4)' }); isoBox(g, x + 190, y + 180, z + 80, 160, 4, 90, INK);
    const sc = at(C.apiW, 1.6)(t); isoBox(g, x + 180 + sc * 160, y + 300, z, 140, 70, 60, TEAL); isoBox(g, x + 200 + sc * 160, y + 310, z + 60, 70, 50, 40, SAFF);
    boxLabel(g, x + 250, y + 460, z + 40, 'A_  API', at(C.apiW)(t), TEAL); },
};
const ORDER = ['cons', 'rap', 'api', 'comp', 'basic', 'godown'];   // far (higher) first, near last

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // icing piped on by a piping-bag tip, left to right
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.2, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 44, x0 = CX - bw / 2;
  lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, x0, y0, bw, bh, 26); g.fill(); flat(g);
  g.strokeStyle = PINK; g.lineWidth = 6; g.setLineDash([2, 12]); g.lineCap = 'round'; rr(g, x0 + 10, y0 + 10, bw - 20, bh - 20, 20); g.stroke(); g.setLineDash([]);
  lines.forEach((l, i) => { const k = eio(seg(t, t0 + i * 0.4, t0 + i * 0.4 + 0.6)); if (k <= 0) return; const lw = g.measureText(l).width, lx = CX - lw / 2, yy = y0 + 22 + lh * (i + 0.5);
    g.save(); g.beginPath(); g.rect(lx - 10, yy - lh / 2, (lw + 20) * k, lh); g.clip();
    let x = lx; l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, yy, size, { color: on ? RED : INK, wt: 900 }); x += g.measureText(w + ' ').width; }); g.restore();
    if (k < 1) { const tx = lx + (lw + 10) * k, ty = yy - size * 0.1; g.save(); g.translate(tx, ty); g.rotate(-0.5); g.fillStyle = '#F7F7F7'; g.strokeStyle = '#B7B0A6'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(-26, -90); g.lineTo(26, -90); g.closePath(); g.fill(); g.stroke(); g.fillStyle = SILV; g.fillRect(-8, -6, 16, 12); g.restore(); } });
  g.restore();
}
function foil(g, x, y, w, k) { if (k <= 0) return; const e = eo(clamp(k * 1.4)); g.save(); const gr = g.createLinearGradient(x, y - 30, x + w, y + 30); gr.addColorStop(0, 'rgba(225,228,235,0.85)'); gr.addColorStop(0.5, 'rgba(250,251,255,0.95)'); gr.addColorStop(1, 'rgba(190,195,205,0.85)');
  g.globalCompositeOperation = 'multiply'; g.fillStyle = gr; g.fillRect(x - 8, y - 28, (w + 16) * e, 56); g.restore(); }
function card(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 940, px = o.px || 30, lh = 50, h = 92 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x, y + lerp(50, 0, eo(clamp(a))));
  const sq = o.squash || 0; if (sq > 0) { g.translate(0, h); g.scale(1 + sq * 0.15, Math.max(0.04, 1 - eio(sq))); g.translate(0, -h); g.globalAlpha *= 1 - clamp((sq - 0.7) * 3.3); }
  lift(g, 14, 0.45); g.fillStyle = '#FFFDF8'; rr(g, -w / 2, 0, w, h, 14); g.fill(); flat(g);
  g.fillStyle = o.head || INK; rr(g, -w / 2, 0, w, 54, { upperLeft: 14, upperRight: 14 }); g.fill(); txt(g, title, -w / 2 + 26, 28, 24, { color: CREAM, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 86 + i * lh, on = o.lit ? o.lit(i) : 1; let xx = -w / 2 + 32; g.globalAlpha = clamp(a * 2) * (0.2 + 0.8 * clamp(on * 2));
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
      if (hot > 0) foil(g, xx, yy, tw, hot);
      txt(g, tk, xx, yy, px, { color: /^(define|view|entity|as|select|from|join|association|on|inner|left)$/i.test(tk) ? '#6A3FA0' : /^[IRCA]_/.test(tk) ? '#B0661A' : /^(VBAK|KNA1|VBAP|MARA)/.test(tk) ? RED : INK, fam: 'JBMono', wt: 700 }); xx += tw; }); });
  g.restore();
}
function scaleDial(g, x, y, val, max, k, label) {   // kitchen scale needle
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, y); lift(g, 12, 0.4); g.fillStyle = '#E9E3D6'; rr(g, -130, -110, 260, 250, 30); g.fill(); flat(g);
  g.fillStyle = '#FFFDF8'; g.beginPath(); g.arc(0, 0, 92, Math.PI, TAU); g.fill();
  for (let i = 0; i <= max; i++) { const an = lerp(Math.PI, TAU, i / max); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(Math.cos(an) * 84, Math.sin(an) * 84); g.lineTo(Math.cos(an) * 66, Math.sin(an) * 66); g.stroke(); }
  const an = lerp(Math.PI, Math.PI + Math.PI * (val / max), back(clamp(k * 1.3), 2.4)); g.strokeStyle = RED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(an) * 78, Math.sin(an) * 78); g.stroke();
  txt(g, String(val), 0, 52, 52, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, label, 0, 112, 24, { color: INK, align: 'center', wt: 800 }); g.restore();
}
function bubble(g, x, y, s, a, w = 880) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -54, w, 108, 54); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 140, 46); g.lineTo(-w / 2 + 120, 118); g.lineTo(-w / 2 + 210, 50); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(0, lerp(20, 0, eo(clamp(a)))); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 16); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
// the stacked floor plan that grows one tier at a time (screen space)
function stack(g, t, y0 = 1330) {
  const tiers = [['TABLES', 'VBAK  KNA1  VBAP', '#D9C7A1', C.s3 - 0.2], ['I_  BASIC', 'only floor that reads tables', SAFF, C.basicW], ['I_  COMPOSITE', 'built on I_ views', PIST, C.compW],
    ['C_', 'one app', CREAM, C.consW, 0], ['R_', 'RAP', SILV, C.rapW, 1], ['A_', 'API', TEAL, C.apiW, 2]];
  let y = y0; g.save();
  tiers.forEach(([a, b, col, w, col3], i) => { const d = drop(t, w); if (d <= 0) return; const h = 70, yy = i < 3 ? y0 - i * 82 : y0 - 3 * 82, off = (1 - d) * -220;
    g.globalAlpha = clamp(d * 3);
    if (col3 == null) { lift(g, 8, 0.35); g.fillStyle = col; rr(g, CX - 420, yy - h / 2 + off, 840, h, 12); g.fill(); flat(g); txt(g, a, CX - 390, yy + off, 30, { color: INK, wt: 900, fam: 'JBMono' }); txt(g, b, CX + 390, yy + off, 26, { color: INK, wt: 700, align: 'right' }); }
    else { const bx = CX - 420 + col3 * 285; lift(g, 8, 0.35); g.fillStyle = col; rr(g, bx, yy - h / 2 + off, 270, h, 12); g.fill(); flat(g); txt(g, a + '  ' + b, bx + 135, yy + off, 28, { color: INK, wt: 900, align: 'center', fam: 'JBMono' }); }
    g.globalAlpha = 1; });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const all = { ...isoCam(700, 300, 250) };
  const keys = [[0, camOn('godown', -0.55, 0.008, 0, 260)], [C.s2 - 0.1, camOn('godown', -0.2, 0.002), 'o'], [C.s3 - 0.1, camOn('godown', -0.1, 0, 40), 'lin'], [C.s4 - 0.1, camOn('godown', -0.05, -0.004, 40), 'lin'],
    [C.s4 + 1.1, camOn('basic', -0.12, 0.01), 'io'], [C.s5 - 0.1, camOn('basic', -0.05, 0.004), 'lin'],
    [C.s5 + 1.1, camOn('comp', -0.15, -0.01), 'io'], [C.s6 - 0.1, camOn('comp', -0.08, -0.004), 'lin'],
    [C.s6 + 1.1, camOn('cons', -0.1, 0.006), 'io'], [C.s7 - 0.1, camOn('cons', -0.04, 0.002), 'lin'],
    [C.s7 + 1.2, camOn('rap', -0.12, 0), 'io'], [C.apiW + 0.2, camOn('rap', -0.1, 0), 'lin'], [C.apiW + 1.3, camOn('api', -0.12, -0.008), 'io'], [C.s8 - 0.1, camOn('api', -0.08, -0.003), 'lin'],
    [C.s8 + 1.0, camOn('api', 0.06, 0, -40), 'o'], [C.s9 - 0.1, camOn('api', 0.08, 0, -40), 'lin'],
    [C.s9 + 2.2, { x: all.x, y: all.y + 300, dolly: -1.45 }, 'io'], [C.end, { x: all.x, y: all.y + 290, dolly: -1.52 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y, z] = ST[k], c = isoCam(x + 250, y + 250, z); return Math.hypot((c.x - cam.x) * sc, (c.y - (cam.y - 330)) * sc) < 620 || cam.dolly < -0.5; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s4 + 0.8) { const [x, y, z] = ST.godown, [fx, fy] = P2(x + 430, y + 200, z + 14), s = 0.85;
      actor(g2, fx, fy - 160 * s, s, t, 'intern', SEED(), { pose: t < C.s2 ? 'shrug' : t < C.s3 ? 'point' : t < C.rollW ? 'facepalm' : 'stand', mood: t < C.s3 ? 'think' : t < C.rollW + 0.5 ? 'sweat' : 'happy', look: -1, talk: t > C.s2 && t < C.s2 + 2.2 });
      if (t > C.s2 + 1.6) { const [sx, sy] = P2(x + 470, y + 440, z + 14); actor(g2, sx, sy - 160 * 0.8, 0.8, t, 'shopkeeper', SEED() + 'h', { pose: t > C.sugarW ? 'point' : 'wave', mood: 'happy', look: -1, alpha: seg(t, C.s2 + 1.6, C.s2 + 2.2), talk: t > C.s2 + 2.2 && t < C.s3 }); } }
  });
  // ───── screen layer (y 150-1440; captions below) ─────
  if (t < C.s2) { headline(g, ['Four prefixes decide', 'where your view lives'], 150, 76, t, -1.1, ['four', 'lives']);
    ['I_', 'R_', 'C_', 'A_'].forEach((s, i) => { const k = at(0.15 + i * 0.12, 0.5)(t + 1.0); const x = CX - 330 + i * 220; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, 1180 - (1 - back(k)) * 120); lift(g, 10, 0.4); g.fillStyle = [SAFF, SILV, CREAM, TEAL][i]; rr(g, -90, -80, 180, 160, 18); g.fill(); flat(g); txt(g, s, 0, 4, 84, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }); }
  else if (t < C.s3) { headline(g, ['No raw sugar', 'at the counter'], 150, 84, t, C.s2, ['raw', 'counter']); bubble(g, CX, 1080, 'Why do views start with I or C?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 860);
    chip(g, 1220, 'Raw sugar = the database tables', at(C.sugarW)(t), '#D9C7A1', INK); }
  else if (t < C.s4) { headline(g, ['Every view reads', 'the tables itself'], 150, 78, t, C.s3, ['tables']);
    const sq = at(C.rollW, 0.8)(t); [0, 1, 2, 3].forEach(i => { const show = i === 0 ? 1 : at(C.copyW + (i - 1) * 0.25, 0.4)(t); card(g, CX - 60 + i * 40, 860 + i * 56, 'ZV_REPORT_' + (i + 1), ['select from VBAK', '  join KNA1 on ...'], { a: show, w: 760, squash: sq }); });
    if (sq > 0 && sq < 1) { const x = lerp(-200, W + 200, sq); g.save(); g.translate(x, 1010); lift(g, 14, 0.4); g.fillStyle = '#C89B66'; rr(g, -50, -260, 100, 520, 40); g.fill(); flat(g); g.fillStyle = '#8C5E33'; rr(g, -30, -330, 60, 80, 20); g.fill(); rr(g, -30, 250, 60, 80, 20); g.fill(); g.restore(); }
    scaleDial(g, 860, 700, 4, 4, at(C.fourW)(t) * (1 - sq), 'places to fix'); }
  else if (t < C.s5) { headline(g, ['Floor 1: basic', 'I_ views'], 150, 86, t, C.s4, ['basic']); stack(g, t);
    card(g, CX, 640, 'I_SALESORDER  (BASIC)', ['select from VBAK', '  vbeln as SalesOrder,', '  kunnr as SoldToParty'], { a: at(C.basicW - 0.3)(t), hot: (i, tk) => (i > 0 && /^(SalesOrder|SoldToParty),?$/.test(tk) ? at(C.cleanW)(t) : 0), head: '#B0661A' }); }
  else if (t < C.s6) { headline(g, ['Floor 2: composite', 'I_ views'], 150, 80, t, C.s5, ['composite']); stack(g, t);
    card(g, CX, 640, 'I_SALESORDERWITHCUSTOMER', ['select from I_SalesOrder', '  association to I_Customer'], { a: at(C.compW - 0.3)(t), hot: (i, tk) => (/^I_/.test(tk) ? at(C.otherW)(t) : 0), head: '#5E8A3E', px: 29 }); }
  else if (t < C.s7) { headline(g, ['Top floor: C_', 'for one app'], 150, 86, t, C.s6, ['c_', 'one']); stack(g, t);
    chip(g, 700, 'C_ = consumption view', at(C.consW)(t), CREAM, INK, 36); chip(g, 800, 'Fiori list, one screen', at(C.appW)(t), SAFF, INK); }
  else if (t < C.s8) { headline(g, ['R_ saves.', 'A_ delivers.'], 150, 90, t, C.s7, ['r_', 'a_']); stack(g, t);
    chip(g, 660, 'R_ = restricted reuse: RAP objects', at(C.rapW)(t), SILV, INK, 30); chip(g, 760, 'A_ = remote API, e.g. A_SalesOrder', at(C.apiW)(t), TEAL, CREAM, 30); }
  else if (t < C.s9) { headline(g, ['Check the', 'API State tab'], 150, 90, t, C.s8, ['api']); stack(g, t);
    card(g, CX, 600, 'PROPERTIES  >  API STATE', ['I_Customer', '  Released  (C1)'], { a: at(C.propW - 0.3)(t), hot: (i, tk) => (tk === 'Released' ? at(C.relW)(t) : 0), head: TEAL }); }
  else { headline(g, ['Tables only in', 'basic views'], 150, 84, t, C.s9, ['basic']); stack(g, t);
    chip(g, 720, 'Which letter does your app read?', at(C.cmW - 0.1)(t), SAFF, INK, 32); chip(g, 820, 'Day 16 tomorrow 10 AM: ID + text in Fiori', at(C.nextW - 0.1)(t), CREAM, INK, 28); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.sugarW = Math.max(s.t0 + 2.4, K(s, 'sugar', 0.6)); return [['pop', s.t0 + 0.2], ['tick', C.sugarW]]; }),
  break: S(3, s => { C.copyW = Math.max(s.t0 + 1.2, K(s, 'copy', 0.5)); C.fourW = Math.max(C.copyW + 0.8, K(s, 'four', 0.8, C.copyW)); C.rollW = Math.min(s.t1 - 0.9, C.fourW + 1.0);
    return [['tick', C.copyW], ['error', C.fourW], ['snap', C.rollW]]; }),
  basic: S(4, s => { C.basicW = Math.max(s.t0 + 1.4, K(s, 'basic', 0.45)); C.cleanW = Math.max(C.basicW + 0.8, K(s, 'clean', 0.85, C.basicW)); return [['land', C.basicW], ['tick', C.cleanW]]; }),
  comp: S(5, s => { C.compW = Math.max(s.t0 + 0.5, K(s, 'composite', 0.2)); C.otherW = Math.max(C.compW + 0.8, K(s, 'other', 0.5, C.compW)); return [['land', C.compW], ['tick', C.otherW]]; }),
  cons: S(6, s => { C.consW = Math.max(s.t0 + 0.6, K(s, 'consumption', 0.35)); C.appW = Math.max(C.consW + 0.7, K(s, 'app', 0.6, C.consW)); return [['land', C.consW], ['tick', C.appW]]; }),
  ra: S(7, s => { C.rapW = Math.max(s.t0 + 0.6, K(s, 'restricted', 0.2)); C.apiW = Math.max(C.rapW + 1.6, K(s, 'remote', 0.6, C.rapW)); return [['land', C.rapW], ['land', C.apiW]]; }),
  api: S(8, s => { C.propW = Math.max(s.t0 + 0.8, K(s, 'state', 0.35)); C.relW = Math.max(C.propW + 0.8, K(s, 'released', 0.6, C.propW)); return [['tick', C.propW], ['land', C.relW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.5); C.nextW = Math.max(C.cmW + 0.8, K(s, 'tomorrow', 0.65, C.cmW)); return [['pop', C.cmW], ['pop', C.nextW]]; }),
};
