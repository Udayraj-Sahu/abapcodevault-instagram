// SAP Name Decoder EP 3: 10 field names (cinematic engine + isometric map camera, 24 Dec 2026)
// CREATIVE DIRECTION: "The letterpress type case". One walnut isometric board on ink green (REEL_ENGINE_RULES 7.13): a
// printer's type case with compartments; the camera glides from compartment to compartment, earlier ones softly blurred.
// Analogy start to end: a printer sets every word from the same few metal type blocks; SAP builds every field name from the
// same few German blocks (NR = Nummer, DAT = Datum). Learn the blocks, read any name.
// Stations: composing stick (MATNR splits into MAT | NR) -> memorised list (rote, inked out) -> NR compartment (MATNR,
// KUNNR, LIFNR, BELNR) -> DAT compartment (BUDAT, BLDAT, ERDAT, AEDAT) -> two everywhere (BUKRS, MANDT) -> calendar
// blocks (senior: BLDAT 28 Dec vs BUDAT 2 Jan, BUDAT decides the period) -> quiz ERNAM.
// Motion: headline = each letter is a type block dropped into a composing stick; wrong = an ink roller rolls across the
// memorised list and blacks it out; entrance = blocks slide out of their compartment; emphasis = the block is pressed
// and its face turns red with ink; labels = paper proof strips (plain word big, German word small); numbers = a
// 'decoded n/10' meter of ten brass quads. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#14261F', BG2 = '#1D3329', WAL = '#7A5230', WAL2 = '#5E3E24', LEAD = '#9AA3A8', BRASS = '#D4A24C', PAPER = '#F4EFE3', INK = '#1A1A1A', RED = '#E0412F', GRN = '#3D9A62';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'press';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { stick: [0, 0], list: [0, 1150], nr: [1150, 1150], dat: [1150, 2300], two: [2300, 2300], cal: [2300, 3450], quiz: [3450, 3450] };
const ORDER = Object.keys(ST);
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dy = 150) => { const [x, y] = ST[k], c = isoCam(x + 270, y + 250); return { x: c.x, y: c.y + dy, dolly: dolly + 0.3, rot }; };

function board(g) {
  isoTile(g, -450, -450, 4500, 4500, WAL, { edge: 'rgba(0,0,0,0.3)' });
  g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2; for (let y = -450; y <= 4050; y += 90) { const [a, b] = P2(-450, y), [c, d] = P2(4050, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }   // wood grain
}
function tray(g, k, col = WAL2) { const [x, y] = ST[k]; isoBox(g, x, y, 0, 540, 540, 20, col, { edge: 'rgba(0,0,0,0.35)' }); isoBox(g, x + 20, y + 20, 20, 500, 500, 2, '#4A301B', { edge: null }); }
function block(g, x, y, z, ch, { ink = 0, w = 64, col = LEAD } = {}) {   // a metal type block with its letter on the top face
  const press = ink > 0 ? Math.sin(clamp(ink * 2) * Math.PI) * 10 : 0; isoBox(g, x, y, z - press, w, w, 46, ink > 0.5 ? '#C9C2B8' : col, { edge: 'rgba(0,0,0,0.4)', lw: 1.5 });
  const [px, py] = P2(x + w / 2, y + w / 2, z + 46 - press); g.save(); g.translate(px, py); g.transform(0.866, 0.5, -0.866, 0.5, 0, 0);
  txt(g, ch, 0, 2, w * 0.82, { color: ink > 0.5 ? RED : '#2A2E31', align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
function word(g, x, y, z, s, { split = -1, gapK = 0, ink = () => 0, w = 64 } = {}) {   // a row of blocks along +x; split = index where the word opens
  for (let i = 0; i < s.length; i++) block(g, x + i * (w + 6) + (split >= 0 && i >= split ? gapK * 60 : 0), y, z, s[i], { ink: ink(i), w });
}
function strip(g, x, y, z, plain, german, a = 1, col = PAPER) {   // paper proof strip: plain word big, German word small
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.translate(px, py - lerp(24, 0, eo(clamp(a))));
  g.font = '900 30px InterTight'; const w = Math.max(g.measureText(plain).width, german.length * 13) + 44; lift(g, 6, 0.35); g.fillStyle = col; g.fillRect(-w / 2, -40, w, 80); flat(g);
  txt(g, plain, 0, -10, 30, { color: INK, align: 'center', wt: 900 }); txt(g, german, 0, 22, 21, { color: '#8A2E22', align: 'center', wt: 700, fam: 'JBMono' }); g.restore();
}
// stations
function stick(g, t) { tray(g, 'stick'); const [x, y] = ST.stick; isoBox(g, x + 40, y + 200, 20, 460, 110, 16, '#B8BEC2');
  const sp = at(C.splitW, 0.8)(t); word(g, x + 70, y + 222, 36, 'MATNR', { split: 3, gapK: eo(sp), ink: i => (i >= 3 ? sp : 0) });
  if (sp > 0) { strip(g, x + 130, y + 420, 40, 'material', 'Material', sp); strip(g, x + 420, y + 420, 40, 'number', 'Nummer', sp, '#FFE3DC'); } }
function list(g, t) { tray(g, 'list'); const [x, y] = ST.list, roll = at(C.rollW, 1.4)(t);
  const F = ['MATNR', 'KUNNR', 'LIFNR', 'BELNR', 'BUKRS', 'BUDAT', 'BLDAT', 'MANDT', 'ERDAT', 'AEDAT', 'WAERS', 'MEINS'];
  F.forEach((f, i) => { const cx = x + 60 + (i % 3) * 150, cy = y + 60 + Math.floor(i / 3) * 110; isoBox(g, cx, cy, 20, 130, 80, 3, PAPER, { edge: 'rgba(0,0,0,0.25)', lw: 1 });
    const [px, py] = P2(cx + 65, cy + 40, 24); g.save(); g.translate(px, py); g.transform(0.866, 0.5, -0.866, 0.5, 0, 0); txt(g, f, 0, 0, 24, { color: INK, align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
    if (roll > 0 && cx - x < 60 + roll * 520) isoBox(g, cx, cy, 24, 130, 80, 1, '#121212', { edge: null }); });
  if (roll > 0 && roll < 1) isoBox(g, x + 20 + roll * 470, y + 30, 24, 50, 460, 50, '#2B2B2B'); }
function famStation(g, t, k, words, cut, cues, labels, off = 0) { tray(g, k); const [x, y] = ST[k];
  words.forEach((wd, i) => { const a = at(cues[i] - 0.2, 0.5)(t); if (a <= 0) return; const yy = y + 50 + (i + off) * 118, slide = lerp(-160, 0, eo(a));
    word(g, x + 40 + slide, yy, 20, wd, { w: 54, ink: j => (j >= cut(wd) ? at(cues[i] + 0.3)(t) : 0) });
    const nxt = cues[i + 1]; if (!(nxt && t > nxt - 0.2)) strip(g, x + 470, yy + 30, 70, labels[i][0], labels[i][1], at(cues[i] + 0.3)(t)); }); }
function nr(g, t) { famStation(g, t, 'nr', ['MATNR', 'KUNNR', 'LIFNR', 'BELNR'], w => w.length - 2, [C.nrW, C.kunW, C.lifW, C.belW], [['material no.', 'Material'], ['customer no.', 'Kunde'], ['vendor no.', 'Lieferant'], ['document no.', 'Beleg']], 0.6); }
function dat(g, t) { famStation(g, t, 'dat', ['BUDAT', 'BLDAT', 'ERDAT', 'AEDAT'], w => w.length - 3, [C.datW, C.blW, C.erW, C.aeW], [['posting date', 'Buchung'], ['document date', 'Beleg'], ['created on', 'erstellt'], ['changed on', 'Änderung']], 0.6); }
function two(g, t) { famStation(g, t, 'two', ['BUKRS', 'MANDT'], () => 99, [C.bukW, C.manW], [['company code', 'Buchungskreis'], ['client', 'Mandant']], 1.5); }
function cal(g, t) { tray(g, 'cal'); const [x, y] = ST.cal, a = at(C.bldW)(t), b = at(C.budW)(t);
  const day = (cx, cy, top, d, m, lab, k, col) => { if (k <= 0) return; const z = lerp(-80, 20, eo(k)); isoBox(g, cx, cy, z, 170, 170, 120, PAPER, { edge: 'rgba(0,0,0,0.3)' }); isoBox(g, cx, cy, z + 120, 170, 170, 26, col);
    const [px, py] = P2(cx + 85, cy + 85, z + 146); g.save(); g.translate(px, py); g.transform(0.866, 0.5, -0.866, 0.5, 0, 0); txt(g, d + ' ' + m, 0, 0, 34, { color: '#fff', align: 'center', wt: 900 }); g.restore();
    strip(g, cx + 85, cy + 230, z + 40, lab, top, k); };
  day(x + 50, y + 80, 'BLDAT', '28', 'Dec', 'invoice dated', a, '#6C7A80'); day(x + 300, y + 260, 'BUDAT', '2', 'Jan', 'posted: decides the period', b, RED); }
function quiz(g, t) { tray(g, 'quiz'); const [x, y] = ST.quiz, a = at(C.s8 + 0.3, 0.6)(t); if (a <= 0) return; word(g, x + 90, y + 220, 20, 'ERNAM', { w: 64, ink: i => (i < 2 ? at(C.s8 + 1.0)(t) : 0) });
  const [qx, qy] = P2(x + 330, y + 420, 80); txt(g, '?', qx, qy, 110, { color: BRASS, align: 'center', wt: 900 }); }
const DRAW = { stick, list, nr, dat, two, cal, quiz };

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each letter dropped in like a type block into a composing stick
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.26, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 36, x0 = CX - bw / 2;
  lift(g, 12, 0.45); g.fillStyle = PAPER; g.fillRect(x0, y0, bw, bh); flat(g); g.fillStyle = '#B8BEC2'; g.fillRect(x0, y0 + bh - 10, bw, 10);
  let n = 0; lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const yy = y0 + 18 + lh * (i + 0.5);
    l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); for (const ch of wd + ' ') { const cw = g.measureText(ch).width, k = seg(t, t0 + n * 0.022, t0 + n * 0.022 + 0.22); n++;
      if (k > 0) { g.save(); g.globalAlpha = clamp(k * 3); txt(g, ch, x, yy - lerp(60, 0, eo(k)), size, { color: on ? RED : INK, wt: 900 }); g.restore(); } x += cw; } }); });
  g.restore();
}
function meter(g, n, y = 1250) {   // decoded n/10: ten brass quads
  g.save(); const x0 = CX - 5 * 62 + 6; txt(g, 'DECODED ' + n + '/10', CX, y - 56, 28, { color: PAPER, align: 'center', wt: 900, ls: 3 });
  for (let i = 0; i < 10; i++) { g.fillStyle = i < n ? BRASS : 'rgba(244,239,227,0.15)'; rr(g, x0 + i * 62, y - 20, 50, 40, 4); g.fill(); } g.restore();
}
function proof(g, rows, t, y0 = 1170) {   // growing proof sheet: one decoded pair per row
  const vis = rows.filter(r => t > r[2]); if (!vis.length) return; g.save(); const h = 30 + vis.length * 56; lift(g, 10, 0.4); g.fillStyle = PAPER; g.fillRect(CX - 420, y0, 840, h); flat(g);
  vis.forEach(([a, b], i) => { const k = eo(seg(t, rows[i][2], rows[i][2] + 0.4)); g.globalAlpha = k; txt(g, a, CX - 390, y0 + 44 + i * 56, 34, { color: RED, wt: 900, fam: 'JBMono' }); txt(g, b, CX - 160, y0 + 44 + i * 56, 32, { color: INK, wt: 800 }); }); g.restore();
}
function bubble(g, x, y, s, a, w = 760) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 56); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 140, 50); g.lineTo(-w / 2 + 110, 124); g.lineTo(-w / 2 + 210, 54); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; g.fillRect(CX - w / 2, y - 36, w, 72); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, '#8A949A', -1], [right, RED, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 248 * k; g.fillStyle = PAPER; g.fillRect(x - 236, y - 72, 472, 144); g.strokeStyle = col; g.lineWidth = 6; g.strokeRect(x - 236, y - 72, 472, 144);
    s.forEach((l, i) => txt(g, l, x, y - 22 + i * 50, i ? 27 : 36, { color: i ? INK : col, align: 'center', wt: 900, fam: i ? 'InterTight' : 'JBMono' })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('stick', -0.04, -0.01)], [C.s3 - 0.2, camOn('stick', 0.06, 0), 'o'],
    [C.s3 + 0.9, camOn('list', -0.06, 0.01), 'io'], [C.s4 - 0.2, camOn('list', 0.0, 0.01), 'lin'],
    [C.s4 + 0.9, camOn('nr', -0.04, -0.01), 'io'], [C.s5 - 0.2, camOn('nr', 0.02, -0.01), 'lin'],
    [C.s5 + 0.9, camOn('dat', -0.04, 0.012), 'io'], [C.s6 - 0.2, camOn('dat', 0.02, 0.006), 'lin'],
    [C.s6 + 0.9, camOn('two', 0.02, -0.01), 'io'], [C.s7 - 0.2, camOn('two', 0.06, -0.01), 'lin'],
    [C.s7 + 0.9, camOn('cal', -0.14, 0.01, -40), 'io'], [C.s8 - 0.2, camOn('cal', -0.08, 0.0, -40), 'lin'],
    [C.s8 + 1.0, camOn('quiz', 0.0, 0), 'io'], [C.end, camOn('quiz', 0.08, 0), 'lin']];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 270, y + 270); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.6 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 10 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t > C.s2 - 0.2 && t < C.s4 + 0.6) { const [fx, fy] = P2(ST.stick[0] + 520, ST.stick[1] + 520, 0); actor(g2, fx, fy - 136, 0.85, t, 'intern', SEED(), { pose: t < C.s3 ? 'shrug' : 'facepalm', mood: t < C.s3 ? 'think' : 'sweat', look: -1, talk: t > C.s2 && t < C.s2 + 2.0, alpha: seg(t, C.s2 - 0.2, C.s2 + 0.4) }); }
    if (t > C.s7 && t < C.s8 + 0.6) { const [ax, ay] = P2(ST.cal[0] + 470, ST.cal[1] + 60, 20); actor(g2, ax, ay - 136, 0.85, t, 'accountant', SEED() + 'senior', { pose: 'point', mood: 'smug', look: -1 }); }
  });
  // ───── screen layer ─────
  const dec = (t > C.splitW ? 1 : 0) + [C.kunW, C.lifW, C.belW, C.datW, C.blW, C.erW, C.aeW, C.bukW, C.manW].filter(w => t > w).length;
  if (t < C.s2) { headline(g, ['Stop memorising', 'MATNR. Decode it.'], 150, 80, t, -1, ['matnr', 'decode']); }
  else if (t < C.s3) { headline(g, ['Same few blocks,', 'every field name'], 150, 78, t, C.s2, ['blocks']); bubble(g, CX - 30, 480, 'Why not MATERIAL_ID?', seg(t, C.s2 + 0.1, C.s2 + 0.5), 640); }
  else if (t < C.s4) { headline(g, ['Memorised lists', 'fall apart'], 150, 82, t, C.s3, ['fall']); }
  else if (t < C.s5) { headline(g, ['NR = Nummer', 'number'], 150, 86, t, C.s4, ['nr', 'number']); meter(g, dec, 1110); proof(g, [['MATNR', 'material number', C.nrW], ['KUNNR', 'customer number', C.kunW], ['LIFNR', 'vendor number', C.lifW], ['BELNR', 'document number', C.belW]], t); }
  else if (t < C.s6) { headline(g, ['DAT = Datum', 'date'], 150, 86, t, C.s5, ['dat', 'date']); meter(g, dec, 1110); proof(g, [['BUDAT', 'posting date', C.datW], ['BLDAT', 'document date', C.blW], ['ERDAT', 'created on', C.erW], ['AEDAT', 'changed on', C.aeW]], t); }
  else if (t < C.s7) { headline(g, ['Two you see', 'everywhere'], 150, 84, t, C.s6, ['everywhere']); meter(g, dec, 1110); proof(g, [['BUKRS', 'company code', C.bukW], ['MANDT', 'client', C.manW]], t); }
  else if (t < C.s8) { headline(g, ['Senior tip:', 'BUDAT ≠ BLDAT'], 150, 84, t, C.s7, ['budat', 'bldat']); vs(g, 1330, at(C.budW + 0.6)(t), ['BLDAT', 'date on the invoice'], ['BUDAT', 'decides the period']); }
  else { headline(g, ['Your turn:', 'what is ERNAM?'], 150, 84, t, C.s8, ['ernam']);
    chip(g, 1180, 'Comment what ERNAM means', at(C.cmW - 0.1)(t), BRASS, INK, 32);
    chip(g, 1290, 'Comment DECODE for the FULL cheat sheet', at(C.decW - 0.1)(t), RED, '#fff', 30); }
  vignette(g, 0.45); grain(g, t, 0.045); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.splitW = s.t0 + 1.6; return [['land', s.t0 + 0.05], ['snap', C.splitW]]; }),
  ask: S(2, s => [['pop', s.t0 + 0.2]]),
  rote: S(3, s => { C.rollW = Math.max(s.t0 + 1.5, K(s, 'freeze', 0.6)); return [['error', C.rollW]]; }),
  nr: S(4, s => { C.nrW = s.t0 + 0.3; C.kunW = Math.max(C.nrW + 1.6, K(s, 'kunnr', 0.4)); C.lifW = Math.max(C.kunW + 1.2, K(s, 'lifnr', 0.6, C.kunW)); C.belW = Math.max(C.lifW + 1.2, K(s, 'belnr', 0.8, C.lifW)); return [['tick', C.kunW], ['tick', C.lifW], ['tick', C.belW]]; }),
  dat: S(5, s => { C.datW = Math.max(s.t0 + 0.4, K(s, 'budat', 0.3)); C.blW = Math.max(C.datW + 1.2, K(s, 'bldat', 0.5, C.datW)); C.erW = Math.max(C.blW + 1.0, K(s, 'erdat', 0.7, C.blW)); C.aeW = Math.max(C.erW + 1.0, K(s, 'aedat', 0.85, C.erW)); return [['tick', C.datW], ['tick', C.blW], ['tick', C.erW], ['tick', C.aeW]]; }),
  two: S(6, s => { C.bukW = Math.max(s.t0 + 0.6, K(s, 'bukrs', 0.35)); C.manW = Math.max(C.bukW + 1.2, K(s, 'mandt', 0.75, C.bukW)); return [['tick', C.bukW], ['land', C.manW]]; }),
  senior: S(7, s => { C.bldW = Math.max(s.t0 + 0.8, K(s, '28', 0.35)); C.budW = Math.max(C.bldW + 1.2, K(s, 'posted', 0.6, C.bldW)); return [['land', C.bldW], ['land', C.budW]]; }),
  cta: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.decW = Math.max(C.cmW + 0.8, K(s, 'decode', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.decW]]; }),
};
