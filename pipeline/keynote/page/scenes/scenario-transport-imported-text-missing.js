// Real project scenario: transport imported, the SO10 text never reached production (cinematic engine + isometric map, 26 Dec 2026)
// CREATIVE DIRECTION: "The model-railway goods yard". One cork-ballast model-railway baseboard with green flock grass
// (REEL_ENGINE_RULES 7.13). One track runs through three small stations DEV -> QA -> PRD; behind them a signal box (STMS),
// a loading crane at DEV (RSTXTRAN) and a freight office (SE09). Analogy start to end: a transport request is a goods train,
// it only carries the wagons that were loaded. The SO10 standard text is an orange crate nobody loaded, still on the DEV
// platform. The camera rides the track between the places, earlier places softly blurred.
// Motion: headline = split-flap departure board, every letter flips through random letters before it lands; wrong = the
// junior's 'import it again' note is run over by a train and flattened, then slides away; entrance = wagons roll in and
// couple with a jolt; emphasis = a railway semaphore arm drops to point at the key token; labels = green enamel station
// boards on two posts; numbers = a platform clock jumps to the import time. NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#24261C', BG2 = '#33362A', CORK = '#B9A37A', GRASS = '#6E7C4B', GRASS2 = '#5C6A3D', RED = '#C1472F', ORANGE = '#E8962E', INK = '#171812', CREAM = '#F2E9D8', ENAMEL = '#2F6B45', BLUE = '#2E6E8E', RAIL = '#5E5A55';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'rail';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { dev: [0, 0], qa: [1000, 0], prd: [2000, 0], crane: [0, 950], office: [1000, 950], signal: [2000, 950] };
const ORDER = ['dev', 'qa', 'prd', 'crane', 'office', 'signal'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 250, y + 260); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };
const TY = 640;   // track runs along y = TY in board units

// ───────── board ─────────
function board(g) {
  isoTile(g, -500, -400, 3100, 2000, GRASS, { edge: 'rgba(20,20,10,0.35)' });
  g.fillStyle = GRASS2; for (let i = 0; i < 120; i++) { const x = -480 + ((i * 397) % 3060), y = -380 + ((i * 211) % 1960), [a, b] = P2(x, y); g.beginPath(); g.ellipse(a, b, 18, 9, 0, 0, TAU); g.fill(); }   // flock tufts
  isoBox(g, -500, TY - 70, 0, 3100, 140, 12, CORK, { edge: 'rgba(60,40,10,0.25)' });   // ballast bed
  g.strokeStyle = '#6B4A2E'; g.lineWidth = 10; for (let x = -480; x < 2600; x += 60) { const [a, b] = P2(x, TY - 50, 13), [c, d] = P2(x, TY + 50, 13); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }   // sleepers
  g.strokeStyle = RAIL; g.lineWidth = 6; [TY - 30, TY + 30].forEach(y => { const [a, b] = P2(-500, y, 16), [c, d] = P2(2600, y, 16); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); });
}
function sign(g, x, y, z, s, a = 1, col = ENAMEL) {   // green enamel station board on two posts
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.font = '900 34px InterTight'; const w = g.measureText(s).width + 50, up = lerp(30, 0, eo(clamp(a)));
  g.fillStyle = '#3A3A36'; g.fillRect(px - w / 2 + 14, py - up, 6, 70); g.fillRect(px + w / 2 - 20, py - up, 6, 70);
  lift(g, 8, 0.35); g.fillStyle = col; rr(g, px - w / 2, py - 56 - up, w, 56, 6); g.fill(); flat(g); g.strokeStyle = CREAM; g.lineWidth = 3; rr(g, px - w / 2 + 5, py - 51 - up, w - 10, 46, 4); g.stroke();
  txt(g, s, px, py - 28 - up, 34, { color: CREAM, align: 'center', wt: 900 }); g.restore();
}
function platform(g, k, label, col) { const [x, y] = ST[k]; isoBox(g, x + 60, TY - 300, 0, 420, 200, 34, '#C9BFAE', { edge: 'rgba(40,30,20,0.35)' }); isoBox(g, x + 60, TY - 108, 0, 420, 16, 36, '#E8D27A');
  isoBox(g, x + 140, TY - 420, 0, 260, 120, 150, col, { edge: 'rgba(30,20,10,0.35)' }); isoBox(g, x + 120, TY - 440, 150, 300, 160, 18, '#6A3A2A'); sign(g, x + 270, TY - 180, 34, label, 1); }
function crate(g, x, y, z, a = 1) { if (a <= 0) return; isoBox(g, x, y, z, 90, 90, 80, ORANGE, { edge: 'rgba(90,40,0,0.6)' }); const [px, py] = P2(x + 45, y + 90, z + 40); g.save(); g.globalAlpha = a; txt(g, 'SO10', px + 10, py, 20, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function wagon(g, x, col = RED, load = 0) { isoBox(g, x, TY - 45, 22, 200, 90, 90, col, { edge: 'rgba(40,10,0,0.5)' }); isoBox(g, x - 4, TY - 49, 112, 208, 98, 8, '#3A2A22');
  [[x + 30], [x + 160]].forEach(([wx]) => { const [a, b] = P2(wx, TY + 46, 26); g.fillStyle = '#222'; g.beginPath(); g.ellipse(a, b, 16, 12, 0, 0, TAU); g.fill(); });
  if (load) crate(g, x + 55, TY - 45, 120); }
function train(g, t) {   // the goods train that already arrived at PRD (it never carried the text)
  const x0 = ST.prd[0] - 200; wagon(g, x0 + 560, '#3A3A36'); wagon(g, x0 + 330, RED); wagon(g, x0 + 100, RED);
  const k = eio(at(C.releaseW, 2.4)(t)), jolt = Math.sin(clamp(at(C.loadW + 0.9, 0.3)(t)) * Math.PI) * 10;   // the new wagon with the crate
  if (t > C.loadW) wagon(g, lerp(ST.dev[0] + 200, ST.prd[0] - 340, k) + jolt, BLUE, t > C.loadW + 0.9 ? 1 : 0);
}
const DRAW = {
  dev: (g, t) => { platform(g, 'dev', 'DEV', '#8A9A6A'); if (!(t > C.loadW + 0.4)) { const lift0 = at(C.liftW, 1.0)(t); crate(g, ST.dev[0] + 220 + lift0 * 0, TY - 260 + lift0 * 160, 34 + Math.sin(lift0 * Math.PI) * 220, 1); }
    sign(g, ST.dev[0] + 120, TY - 230, 34, 'left behind', at(C.behindW)(t), RED); },
  qa: (g, t) => platform(g, 'qa', 'QA', '#9A8A6A'),
  prd: (g, t) => { platform(g, 'prd', 'PRD', '#6A7A9A'); },
  crane: (g, t) => { const [x, y] = ST.crane; isoTile(g, x + 40, y + 40, 420, 420, CORK, { z: 14 }); isoBox(g, x + 220, y + 100, 14, 60, 60, 420, '#E0A83A', { edge: 'rgba(80,50,0,0.5)' });
    const sw = at(C.liftW, 1.0)(t); const [ax, ay] = P2(x + 250, y + 130, 434), [bx, by] = P2(lerp(x + 250, x + 300, sw), lerp(y - 400, y - 360, sw), 470); g.save(); g.strokeStyle = '#E0A83A'; g.lineWidth = 18; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke(); g.restore();
    sign(g, x + 250, y + 420, 14, 'RSTXTRAN', at(C.progW)(t), BLUE); },
  office: (g, t) => { const [x, y] = ST.office; isoTile(g, x + 40, y + 40, 420, 420, CORK, { z: 14 }); isoBox(g, x + 120, y + 120, 14, 260, 220, 170, '#D9CBB0'); isoBox(g, x + 100, y + 100, 184, 300, 260, 18, RED);
    sign(g, x + 250, y + 430, 14, 'SE09', at(C.s6)(t), ENAMEL); },
  signal: (g, t) => { const [x, y] = ST.signal; isoTile(g, x + 40, y + 40, 420, 420, CORK, { z: 14 }); isoBox(g, x + 140, y + 140, 14, 220, 200, 200, '#B85C3E'); isoBox(g, x + 120, y + 120, 214, 260, 240, 20, '#3A2A22');
    const ok = at(C.importW)(t); const [lx, ly] = P2(x + 380, y + 200, 160); g.save(); g.fillStyle = '#222'; rr(g, lx - 22, ly - 60, 44, 110, 10); g.fill(); g.fillStyle = ok > 0 ? '#4FB061' : '#555'; g.beginPath(); g.arc(lx, ly - 30, 14, 0, TAU); g.fill(); g.fillStyle = '#553'; g.beginPath(); g.arc(lx, ly + 14, 14, 0, TAU); g.fill(); g.restore();
    sign(g, x + 250, y + 430, 14, 'STMS', 1, ENAMEL); },
};

// ───────── screen kit: split-flap headline, waybill cards, semaphore emphasis ─────────
const FLAPS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
function headline(g, lines, y0, size, t, t0, hot = []) {
  g.save(); g.font = `800 ${size}px JBMono`; const cw = g.measureText('M').width + 6, lh = size * 1.45, n = Math.max(...lines.map(l => l.length)), bw = Math.min(1040, n * cw + 70), bh = lines.length * lh + 40, x0 = CX - bw / 2;
  lift(g, 12, 0.45); g.fillStyle = '#111'; rr(g, x0, y0, bw, bh, 12); g.fill(); flat(g); let ci = 0;
  lines.forEach((l, i) => { const yy = y0 + 20 + lh * (i + 0.5); let x = CX - (l.length * cw) / 2; const wds = l.split(' '); let wi = 0, inW = 0;
    for (let j = 0; j < l.length; j++) { const ch = l[j]; if (ch === ' ') { wi++; x += cw; continue; } const w = wds[wi].replace(/[^\w]/g, '').toLowerCase(), on = hot.includes(w);
      const land = t0 + 0.05 + ci * 0.025 + i * 0.1, k = seg(t, t0, land); ci++;
      g.fillStyle = on ? '#B8741A' : '#2A2A2A'; rr(g, x - cw / 2 + 2, yy - size * 0.62, cw - 4, size * 1.24, 5); g.fill();
      const shown = k >= 1 ? ch : FLAPS[(Math.floor(t * 24) + j * 7 + i * 3) % FLAPS.length]; if (t > t0) txt(g, shown, x, yy + 2, size, { color: on ? '#FFF2D6' : CREAM, align: 'center', wt: 800, fam: 'JBMono' });
      g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(x - cw / 2 + 2, yy, cw - 4, 2); x += cw; } });
  g.restore();
}
function semaphore(g, x, y, k) { if (k <= 0) return; const an = lerp(-1.3, 0, back(clamp(k * 1.4), 1.6)); g.save(); g.translate(x - 30, y - 70); g.fillStyle = '#3A3A36'; g.fillRect(-4, 0, 8, 100);
  g.rotate(an); g.fillStyle = RED; g.fillRect(0, -9, 90, 18); g.fillStyle = CREAM; g.fillRect(64, -9, 10, 18); g.restore(); }
function waybill(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 30, lh = 54, h = 96 + lines.length * lh; g.save(); g.globalAlpha = clamp(a * 2); g.translate(x + lerp(-80, 0, eo(clamp(a))), y);
  lift(g, 16, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, h, 6); g.fill(); flat(g); g.strokeStyle = '#8A7A5A'; g.lineWidth = 2; g.setLineDash([8, 6]); rr(g, -w / 2 + 10, 64, w - 20, h - 74, 4); g.stroke(); g.setLineDash([]);
  g.fillStyle = INK; rr(g, -w / 2, 0, w, 56, { upperLeft: 6, upperRight: 6 }); g.fill(); txt(g, title, -w / 2 + 24, 29, 24, { color: '#E8D27A', wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 96 + i * lh, on = o.lit ? o.lit(i) : 1; let xx = -w / 2 + 34; g.globalAlpha = clamp(a * 2) * (0.22 + 0.78 * clamp(on * 2));
    const col = o.col ? o.col(i) : INK; g.font = `700 ${px}px JBMono`;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0; txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); if (hot > 0) { semaphore(g, xx, yy, hot); g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(xx, yy + 22); g.lineTo(xx + tw * clamp(hot * 2), yy + 22); g.stroke(); } xx += tw; }); });
  g.restore();
}
function clock(g, x, y, s, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, y); lift(g, 10, 0.4); g.fillStyle = '#FAF6EC'; g.beginPath(); g.arc(0, 0, 90, 0, TAU); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 8; g.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; g.lineWidth = 4; g.beginPath(); g.moveTo(Math.cos(an) * 70, Math.sin(an) * 70); g.lineTo(Math.cos(an) * 80, Math.sin(an) * 80); g.stroke(); }
  const m = lerp(0, 14, eo(clamp(k * 1.3))); g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-Math.PI / 2 + m / 60 * TAU) * 62, Math.sin(-Math.PI / 2 + m / 60 * TAU) * 62); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-Math.PI / 2 + (2 + m / 60) / 12 * TAU) * 40, Math.sin(-Math.PI / 2 + (2 + m / 60) / 12 * TAU) * 40); g.stroke();
  txt(g, s, 0, 128, 30, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); }
function note(g, y, t) {   // the junior's 'import it again' note, run over by a train
  const a = at(C.againW, 0.3)(t); if (a <= 0) return; const run = at(C.againW + 0.9, 0.8)(t), flatK = clamp(run * 2.2 - 0.6), out = at(C.againW + 1.9, 0.6)(t); if (out >= 1) return;
  g.save(); g.translate(CX + eio(out) * 900, y); g.scale(1, lerp(1, 0.12, eo(flatK))); g.rotate(-0.04); lift(g, 10, 0.4); g.fillStyle = '#F4DB5A'; rr(g, -250, -80, 500, 160, 6); g.fill(); flat(g);
  txt(g, 'Import it again?', 0, 0, 44, { color: INK, align: 'center', wt: 900 }); g.restore();
  if (run > 0 && run < 1) { const x = lerp(-500, W + 500, run); g.save(); g.translate(x, y - 20); g.fillStyle = RED; rr(g, -320, -70, 300, 120, 10); g.fill(); g.fillStyle = '#3A3A36'; rr(g, 0, -90, 260, 140, 10); g.fill(); g.fillStyle = '#222'; [-280, -100, 40, 200].forEach(wx => { g.beginPath(); g.arc(wx, 60, 22, 0, TAU); g.fill(); }); g.restore(); }
}
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(lerp(-40, 0, eo(clamp(a))), 0); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 8); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function bubble(g, x, y, s, a, w = 420) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(-40, 50); g.lineTo(-10, 120); g.lineTo(30, 52); g.fill(); flat(g); txt(g, s, 0, 2, 44, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('prd', -0.14, -0.007, 0, -120)], [C.s2 - 0.1, camOn('prd', -0.03, 0, 0, -120), 'o'], [C.s3 - 0.1, camOn('prd', 0.0, 0, -40, -120), 'lin'],
    [C.s3 + 1.0, camOn('signal', 0.04, 0.009, 0, -60), 'io'], [C.s4 - 0.1, camOn('signal', 0.06, 0.004, 0, -60), 'lin'],
    [C.s4 + 1.6, camOn('dev', -0.1, -0.01, 0, -120), 'io'], [C.s5 - 0.1, camOn('dev', -0.06, -0.004, 0, -120), 'lin'],
    [C.s5 + 1.0, camOn('crane', 0.03, 0.007, 0, -300), 'o'], [C.s6 - 0.1, camOn('crane', 0.0, 0.003, 300, -300), 'lin'],
    [C.s6 + 0.9, camOn('office', -0.06, 0, 0, -60), 'io'], [C.s7 - 0.1, camOn('office', -0.02, 0, 0, -60), 'lin'],
    [C.s7 + 2.2, { ...isoCam(1250, 700), y: isoCam(1250, 700).y + 220, dolly: -1.25 }, 'io'], [C.end, { ...isoCam(1250, 700), y: isoCam(1250, 700).y + 210, dolly: -1.3 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 250, y + 260); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 700 || cam.dolly < -0.8; };
  const back3 = ['crane', 'office', 'signal'], front3 = ['dev', 'qa', 'prd'];
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { back3.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    train(g2, t); front3.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.8) { const [fx, fy] = P2(ST.prd[0] + 200, TY - 230, 34), s = 0.8; actor(g2, fx, fy - 160 * s, s, t, 'boss', SEED(), { pose: t < C.whyW ? 'cross' : 'shrug', mood: t < C.whyW ? 'angry' : 'think', look: 1, talk: t > C.whyW - 0.3 && t < C.whyW + 0.8 }); }
    if (t > C.s3 - 0.4 && t < C.s4 + 1.2) { const [jx, jy] = P2(ST.signal[0] + 120, ST.signal[1] + 380, 14), s = 0.8; actor(g2, jx, jy - 160 * s, s, t, 'dev', SEED() + 'jr', { pose: t < C.againW ? 'type' : 'facepalm', mood: t < C.sameW ? 'smug' : 'sweat', look: 1, alpha: seg(t, C.s3 - 0.4, C.s3) }); }
    if (t > C.s4 + 0.6) { const [sx, sy] = P2(ST.crane[0] + 120, ST.crane[1] + 360, 14), s = 0.82; actor(g2, sx, sy - 160 * s, s, t, 'driver', SEED() + 'sr', { pose: t > C.progW ? 'point' : 'wave', mood: 'happy', look: 1, alpha: seg(t, C.s4 + 0.6, C.s4 + 1.2), talk: t > C.s5 && t < C.s5 + 2 }); }
  });
  // ───── screen layer ─────
  if (t < C.s2) { headline(g, ['1 TEXT NEVER', 'REACHED PRODUCTION'], 150, 56, t, -1, ['text', 'never']);
    waybill(g, CX, 1000, 'INVOICE 90012  ·  PRD', ['Net value     Rs 18,400', 'Footer: Payment immediately'], { col: i => (i === 1 ? RED : INK) }); }
  else if (t < C.s3) { headline(g, ['DEV SAYS 30 DAYS', 'PRD SAYS THE OLD'], 150, 56, t, C.s2, ['30', 'old']);
    waybill(g, CX, 880, 'FOOTER LINE', ['DEV: Pay within 30 days', 'PRD: Payment immediately'], { lit: i => (i ? at(C.prdW)(t) : at(C.devW)(t)), col: i => (i ? RED : ENAMEL) });
    bubble(g, CX - 160, 650, 'Why?', at(C.whyW - 0.2)(t)); chip(g, 1270, 'A train only carries what was loaded', at(C.trainW)(t), '#E8D27A', INK); }
  else if (t < C.s4) { headline(g, ['STMS: IMPORTED', 'GREEN. STILL OLD.'], 150, 56, t, C.s3, ['green', 'old']); clock(g, CX - 300, 820, 'imported 02:14', at(C.importW)(t));
    note(g, 1110, t); chip(g, 1300, 'Same old line', at(C.sameW)(t), RED, CREAM); }
  else if (t < C.s5) { headline(g, ['NEVER LOADED', 'ON THE TRAIN'], 150, 60, t, C.s4, ['never', 'loaded']);
    waybill(g, CX, 840, 'WHAT THE REQUEST CARRIED', ['SmartForm  ZINVOICE      on board', 'SO10 text  ZINV_FOOTER   not listed'], { px: 28, col: i => (i ? RED : ENAMEL), lit: i => (i ? at(C.stdW)(t) : 1), hot: (i, tk) => (i === 1 && tk === 'not' ? at(C.neverW)(t) : 0) });
    chip(g, 1240, 'SO10 saves without a transport request', at(C.neverW + 0.3)(t), CREAM, INK, 30); }
  else if (t < C.s6) { headline(g, ['LOAD IT WITH', 'RSTXTRAN'], 150, 62, t, C.s5, ['rstxtran']);
    waybill(g, CX, 840, 'SE38  ·  RSTXTRAN', ['Text name   ZINV_FOOTER', 'Text ID     ST', 'Request     DEVK900417'], { a: at(C.progW - 0.2)(t), lit: i => (i < 2 ? 1 : at(C.reqW)(t)), hot: (i, tk) => (i === 2 && tk === 'DEVK900417' ? at(C.reqW + 0.2)(t) : 0) });
    chip(g, 1300, 'Release, import, done', at(C.releaseW)(t), '#E8D27A', INK); }
  else if (t < C.s7) { headline(g, ['READ THE OBJECT', 'LIST IN SE09'], 150, 58, t, C.s6, ['object', 'se09']);
    waybill(g, CX, 820, 'DEVK900417  ·  OBJECTS', ['R3TR SSFO  ZINVOICE', 'R3TR TEXT  ZINV_FOOTER'], { lit: i => (i ? at(C.listW)(t) : 1), hot: (i, tk) => (i === 1 && tk === 'ZINV_FOOTER' ? at(C.listW + 0.3)(t) : 0) });
    chip(g, 1240, "Not listed = not going", at(C.notW)(t), RED, CREAM, 34); }
  else { headline(g, ["ONLY WHAT'S LOADED", 'TRAVELS'], 150, 54, t, C.s7, ['loaded']);
    chip(g, 1180, 'Which program loads an SO10 text? Comment it', at(C.cmW - 0.1)(t), '#E8D27A', INK, 30);
    chip(g, 1290, 'Send this to whoever imports your transports', at(C.sendW - 0.1)(t), CREAM, INK, 28); }
  vignette(g, 0.42); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  ask: S(2, s => { C.devW = Math.max(s.t0 + 0.5, K(s, 'development', 0.3)); C.prdW = Math.max(C.devW + 0.7, K(s, 'production', 0.45, C.devW)); C.whyW = Math.max(C.prdW + 0.6, K(s, 'why', 0.6, C.prdW));
    C.trainW = Math.max(C.whyW + 0.8, K(s, 'train', 0.8, C.whyW)); return [['tick', C.devW], ['error', C.prdW], ['pop', C.whyW], ['tick', C.trainW]]; }),
  break: S(3, s => { C.importW = Math.max(s.t0 + 0.6, K(s, 'imported', 0.25)); C.againW = Math.max(C.importW + 1.0, K(s, 'again', 0.55, C.importW)); C.sameW = Math.max(C.againW + 1.2, K(s, 'same', 0.75, C.againW));
    return [['tick', C.importW], ['snap', C.againW + 1.2], ['error', C.sameW]]; }),
  cause: S(4, s => { C.stdW = Math.max(s.t0 + 1.4, K(s, 'standard', 0.2)); C.neverW = Math.max(C.stdW + 0.8, K(s, 'never', 0.45, C.stdW)); C.behindW = Math.max(C.neverW + 0.8, K(s, 'behind', 0.85, C.neverW));
    return [['tick', C.stdW], ['error', C.neverW], ['land', C.behindW]]; }),
  fix: S(5, s => { C.progW = Math.max(s.t0 + 0.5, K(s, 'program', 0.15)); C.reqW = Math.max(C.progW + 1.0, K(s, 'request', 0.5, C.progW)); C.liftW = C.reqW; C.loadW = C.reqW + 0.6;
    C.releaseW = Math.min(s.t1 - 1.6, Math.max(C.loadW + 1.2, K(s, 'release', 0.8, C.reqW))); return [['tick', C.progW], ['land', C.loadW + 0.9], ['pop', C.releaseW]]; }),
  senior: S(6, s => { C.listW = Math.max(s.t0 + 0.8, K(s, 'object', 0.45)); C.notW = Math.max(C.listW + 0.8, K(s, 'listed', 0.75, C.listW)); return [['tick', C.listW], ['land', C.notW]]; }),
  recap: S(7, s => { C.cmW = K(s, 'comment', 0.5); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
