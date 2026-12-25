// Interview: INSERT vs UPDATE vs MODIFY (cinematic engine + isometric map camera, 26 Dec 2026)
// CREATIVE DIRECTION: "The old library card register". One linen-bookcloth isometric board on deep forest green
// (REEL_ENGINE_RULES 7.13): the interviewer's lectern, the register book, three reading-room desks INSERT / UPDATE / MODIFY
// and an internal-table tray. Analogy start to end: a database table is a library register with one line per card number
// (the key); INSERT writes a new card, UPDATE corrects an existing card, MODIFY looks first and does whichever fits.
// One index card slides from desk to desk and the camera follows it, earlier desks softly blurred.
// Motion: headline = the index card is pulled up out of a catalogue drawer and each word inks in left to right; wrong =
// the fresher's answer card is stamped OVERDUE and pushed into the book-return slot; entrance = catalogue drawers slide out
// and cards rise; emphasis = a gold-leaf underline drawn under the key token; labels = small index tabs; numbers = a
// librarian's rotating date-stamp wheel turns to the SY-SUBRC value. NO glow / bloom.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#1B2A22', BG2 = '#243A2E', LINEN = '#E6DCC6', LINEN2 = '#D6CAB0', OX = '#8C2F39', GOLD = '#D8A93B', INK = '#1B1B1B', SAGE = '#7FA08A', WOOD = '#7A5638', WOOD2 = '#5E412A', CARD = '#FBF6EA';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'lib';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { lectern: [0, 0], register: [850, 0], insert: [850, 850], update: [1700, 850], modify: [1700, 1700], tray: [850, 1700] };
const ORDER = ['lectern', 'register', 'insert', 'update', 'modify', 'tray'];
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dx = 0, dy = 60) => { const [x, y] = ST[k], c = isoCam(x + 240, y + 240); return { x: c.x + dx, y: c.y + dy, dolly, rot }; };

// ───────── board ─────────
function board(g) {
  isoTile(g, -420, -420, 2900, 2900, LINEN, { edge: 'rgba(40,30,10,0.3)' });
  g.strokeStyle = 'rgba(120,100,60,0.12)'; g.lineWidth = 2;   // bookcloth weave
  for (let x = -420; x <= 2480; x += 24) { const [a, b] = P2(x, -420), [c, d] = P2(x, 2480); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  for (let y = -420; y <= 2480; y += 24) { const [a, b] = P2(-420, y), [c, d] = P2(2480, y); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  g.save(); g.strokeStyle = 'rgba(140,47,57,0.55)'; g.lineWidth = 90; g.lineJoin = 'round'; g.beginPath();   // oxblood carpet runner between the places
  ORDER.forEach((k, i) => { const [x, y] = ST[k], [px, py] = P2(x + 240, y + 240, 1); i ? g.lineTo(px, py) : g.moveTo(px, py); }); g.stroke(); g.restore();
}
function tab(g, x, y, z, s, a = 1, col = GOLD) {   // small index tab label standing on the board
  if (a <= 0) return; const [px, py] = P2(x, y, z); g.save(); g.globalAlpha = clamp(a * 2); g.translate(px, py - lerp(30, 0, eo(clamp(a)))); g.font = '900 28px InterTight'; const w = g.measureText(s).width + 40;
  lift(g, 8, 0.35); g.fillStyle = CARD; rr(g, -w / 2, -24, w, 48, 4); g.fill(); flat(g); g.fillStyle = col; rr(g, -w / 2 + 10, -44, Math.min(120, w * 0.4), 24, { upperLeft: 6, upperRight: 6 }); g.fill();
  txt(g, s, 0, 1, 28, { color: INK, align: 'center', wt: 900 }); g.restore();
}
function desk(g, k, label, w0) { const [x, y] = ST[k]; isoTile(g, x + 40, y + 40, 440, 440, LINEN2, { z: 10, edge: 'rgba(40,30,10,0.3)' });
  isoBox(g, x + 110, y + 150, 10, 300, 180, 110, WOOD, { edge: 'rgba(30,15,5,0.5)' }); isoBox(g, x + 100, y + 140, 120, 320, 200, 14, WOOD2);
  isoBox(g, x + 300, y + 190, 134, 60, 60, 50, '#3A2A22'); const [hx, hy] = P2(x + 330, y + 220, 200); g.fillStyle = OX; g.beginPath(); g.arc(hx, hy, 18, 0, TAU); g.fill();   // the date stamp
  tab(g, x + 260, y + 430, 60, label, 1); }
function lectern(g, t) { const [x, y] = ST.lectern; isoTile(g, x + 40, y + 40, 440, 440, LINEN2, { z: 10 }); isoBox(g, x + 180, y + 160, 10, 140, 120, 200, WOOD, { edge: 'rgba(30,15,5,0.5)' }); isoBox(g, x + 160, y + 140, 210, 180, 160, 16, WOOD2);
  const [sx, sy] = P2(x + 420, y + 120, 10); g.save(); g.fillStyle = '#3A2A22'; rr(g, sx - 60, sy - 140, 120, 140, 6); g.fill(); g.fillStyle = '#111'; g.fillRect(sx - 40, sy - 110, 80, 16); txt(g, 'RETURNS', sx, sy - 60, 18, { color: GOLD, align: 'center', wt: 900 }); g.restore(); }
function register(g, t) { const [x, y] = ST.register; isoTile(g, x + 40, y + 40, 440, 440, LINEN2, { z: 10 });
  const dr = eo(at(C.s3 + 0.3, 0.6)(t)); isoBox(g, x + 80, y + 80, 10, 160, 320, 200, WOOD, { edge: 'rgba(30,15,5,0.5)' });   // catalogue cabinet with a drawer sliding out
  isoBox(g, x + 80 + 160 * dr * 0.6, y + 120, 120, 100, 100, 50, WOOD2);
  isoBox(g, x + 280, y + 160, 10, 180, 220, 70, OX); isoBox(g, x + 270, y + 150, 80, 200, 240, 10, CARD);   // the open register on a stand
  g.strokeStyle = 'rgba(140,47,57,0.4)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { const [a, b] = P2(x + 290, y + 175 + i * 35, 91), [c, d] = P2(x + 450, y + 175 + i * 35, 91); g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); } }
function tray(g, t) { const [x, y] = ST.tray; isoTile(g, x + 40, y + 40, 440, 440, LINEN2, { z: 10 }); isoBox(g, x + 120, y + 140, 10, 280, 200, 40, SAGE, { edge: 'rgba(20,40,20,0.5)' });
  for (let i = 0; i < 3; i++) isoBox(g, x + 140 + i * 6, y + 160 + i * 50, 50, 240, 40, 6 + i * 2, CARD); tab(g, x + 260, y + 430, 60, 'internal table', 1, SAGE); }
const DRAW = { lectern, register, insert: (g, t) => desk(g, 'insert', 'INSERT'), update: (g, t) => desk(g, 'update', 'UPDATE'), modify: (g, t) => desk(g, 'modify', 'MODIFY'), tray };
function slider(g, t) {   // the one index card that travels from place to place
  const hops = [[C.s3, 'lectern', 'register'], [C.s4, 'register', 'insert'], [C.s5, 'insert', 'update'], [C.s6, 'update', 'modify'], [C.s7, 'modify', 'tray']]; let pos = [ST.lectern[0] + 240, ST.lectern[1] + 240];
  for (const [w, a, b] of hops) { if (!(t >= w)) break; const k = eio(seg(t, w, w + 1.0)); pos = [lerp(ST[a][0], ST[b][0], k) + 240, lerp(ST[a][1], ST[b][1], k) + 240]; }
  const [px, py] = P2(pos[0], pos[1], 160 + Math.sin(t * 3) * 8); g.save(); g.translate(px, py); g.transform(1, -0.577, 1, 0.577, 0, 0); lift(g, 10, 0.3); g.fillStyle = CARD; rr(g, -60, -40, 120, 80, 4); g.fill(); flat(g);
  g.fillStyle = OX; g.fillRect(-60, -40, 120, 8); g.restore(); }

// ───────── screen kit: index-card headline from a drawer, register table, stamp wheel ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.2, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 60, x0 = CX - bw / 2;
  const up = eo(seg(t, t0, t0 + 0.4)); g.translate(0, lerp(120, 0, up)); g.globalAlpha = clamp(up * 2);
  lift(g, 12, 0.4); g.fillStyle = CARD; rr(g, x0, y0, bw, bh, 6); g.fill(); flat(g); g.fillStyle = OX; g.fillRect(x0, y0 + 22, bw, 5);
  g.strokeStyle = 'rgba(80,120,160,0.22)'; g.lineWidth = 2; for (let i = 0; i < lines.length; i++) { const yy = y0 + 40 + lh * (i + 1) - 6; g.beginPath(); g.moveTo(x0 + 20, yy); g.lineTo(x0 + bw - 20, yy); g.stroke(); }
  let wi = 0; lines.forEach((l, i) => { const yy = y0 + 34 + lh * (i + 0.5); let x = CX - g.measureText(l).width / 2;
    l.split(' ').forEach(w => { const k = seg(t, t0 + 0.3 + wi * 0.08, t0 + 0.5 + wi * 0.08); wi++; const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()), ww = g.measureText(w).width;
      if (k > 0) { g.save(); g.beginPath(); g.rect(x, yy - lh / 2, ww * k, lh); g.clip(); txt(g, w, x, yy, size, { color: on ? OX : INK, wt: 900 }); g.restore(); } x += g.measureText(w + ' ').width; }); });
  g.restore();
}
function gold(g, x, y, w, k) { if (k <= 0) return; g.save(); g.fillStyle = GOLD; g.fillRect(x, y + 24, w * eo(clamp(k * 1.5)), 7); g.restore(); }
function stampWheel(g, x, y, val, k, label = 'SY-SUBRC') {   // rotating date-stamp wheel turning to the value
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, y); lift(g, 10, 0.4); g.fillStyle = '#2A2A2A'; rr(g, -150, -60, 300, 120, 14); g.fill(); flat(g);
  txt(g, label, -70, 0, 26, { color: CARD, align: 'center', wt: 900, fam: 'JBMono' }); g.fillStyle = CARD; rr(g, 30, -44, 90, 88, 8); g.fill();
  const roll = 1 - eo(clamp(k * 1.3)), digits = [String(val), String((+val + 1) % 10), String((+val + 2) % 10)]; g.save(); rr(g, 30, -44, 90, 88, 8); g.clip();
  digits.forEach((d, i) => txt(g, d, 75, (i - roll * 2) * 80 * -1 + 0, 64, { color: val === '0' ? '#2E7D4F' : OX, align: 'center', wt: 900, fam: 'JBMono' })); g.restore(); g.restore();
}
function regTable(g, y, rows, t, o = {}) {   // the register on screen: KEY | NAME
  const a = o.a ?? 1; if (a <= 0) return; const w = 760, x0 = CX - w / 2; g.save(); g.globalAlpha = clamp(a * 2);
  lift(g, 14, 0.4); g.fillStyle = CARD; rr(g, x0, y, w, 76 + rows.length * 70, 8); g.fill(); flat(g); g.fillStyle = OX; rr(g, x0, y, w, 60, { upperLeft: 8, upperRight: 8 }); g.fill();
  txt(g, 'CARD NO. (KEY)', x0 + 30, y + 31, 24, { color: CARD, wt: 900 }); txt(g, 'NAME', x0 + 420, y + 31, 24, { color: CARD, wt: 900 });
  if (o.keyHot) gold(g, x0 + 30, y + 31, 200, o.keyHot);
  rows.forEach((r, i) => { const k = r.w == null ? 1 : at(r.w, 0.4)(t); if (k <= 0) return; const yy = y + 100 + i * 70; g.globalAlpha = clamp(a * 2) * clamp(k * 2);
    if (r.flash) { g.fillStyle = r.flash; g.globalAlpha *= 0.25 * (1 - clamp((t - r.w) / 2.5)) + 0.12; g.fillRect(x0 + 8, yy - 32, w - 16, 64); g.globalAlpha = clamp(a * 2) * clamp(k * 2); }
    txt(g, r.key, x0 + 30, yy, 36, { color: INK, wt: 800, fam: 'JBMono' }); const nm = r.chW && t > r.chW ? r.name2 : r.name; txt(g, nm, x0 + 420, yy, 36, { color: r.chW && t > r.chW ? '#2E7D4F' : INK, wt: 800 });
    g.strokeStyle = 'rgba(80,120,160,0.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0 + 20, yy + 35); g.lineTo(x0 + w - 20, yy + 35); g.stroke(); });
  g.restore();
}
function codeCard(g, y, lines, a, hot) { if (a <= 0) return; const w = 900; g.save(); g.globalAlpha = clamp(a * 2); g.translate(0, lerp(40, 0, eo(clamp(a)))); lift(g, 14, 0.45); g.fillStyle = '#1F2622'; rr(g, CX - w / 2, y, w, 40 + lines.length * 56, 10); g.fill(); flat(g);
  lines.forEach((l, i) => { let xx = CX - w / 2 + 34; const yy = y + 48 + i * 56; l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = '700 32px JBMono'; const tw = g.measureText(tk).width;
    txt(g, tk, xx, yy, 32, { color: /^(INSERT|UPDATE|MODIFY|FROM|INDEX|APPEND|TO)$/.test(tk) ? GOLD : /^@/.test(tk) ? '#9FD3B0' : CARD, fam: 'JBMono', wt: 700 }); if (hot && hot(i, tk) > 0) gold(g, xx, yy, tw, hot(i, tk)); xx += tw; }); }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.translate(0, lerp(-24, 0, eo(clamp(a)))); g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 4); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function finish(g, t, y = 470) {   // three index cards, each turned when its statement is explained
  const ws = [C.s4, C.s5, C.s6], names = ['INSERT', 'UPDATE', 'MODIFY'], sub = ['adds', 'changes', 'either']; g.save();
  for (let i = 0; i < 3; i++) { const x = CX - 300 + i * 300, k = at(ws[i], 0.5)(t), fl = Math.abs(Math.cos(clamp(k) * Math.PI)), up = k > 0.5;
    g.save(); g.translate(x, y); g.scale(1, Math.max(0.05, fl)); lift(g, 8, 0.3); g.fillStyle = up ? CARD : '#3A4A40'; rr(g, -130, -50, 260, 100, 6); g.fill(); flat(g);
    if (up) { g.fillStyle = OX; g.fillRect(-130, -50, 260, 7); txt(g, names[i], 0, -10, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, sub[i], 0, 26, 24, { color: OX, align: 'center', wt: 800 }); }
    else txt(g, String(i + 1), 0, 2, 44, { color: 'rgba(230,220,198,0.55)', align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}
function answer(g, t) {   // the fresher's answer card, stamped OVERDUE and pushed into the return slot
  const a = at(C.s2 + 0.2, 0.4)(t), st = at(C.stampW, 0.25)(t), out = at(C.stampW + 0.9, 0.7)(t); if (a <= 0 || out >= 1) return;
  g.save(); g.globalAlpha = clamp(a * 2); g.translate(CX + eio(out) * 40, 900 + eio(out) * 500); g.scale(1 - out * 0.5, 1 - out * 0.5); g.rotate(-0.03 + out * 0.2); lift(g, 14, 0.45); g.fillStyle = CARD; rr(g, -380, -110, 760, 220, 6); g.fill(); flat(g);
  g.fillStyle = OX; g.fillRect(-380, -110, 760, 8); txt(g, '"They all save data.', 0, -26, 48, { color: INK, align: 'center', wt: 900 }); txt(g, 'Same thing."', 0, 40, 48, { color: INK, align: 'center', wt: 900 });
  if (st > 0) { g.save(); g.rotate(-0.18); const sc = lerp(1.8, 1, eo(st)); g.scale(sc, sc); g.globalAlpha = clamp(st * 2) * 0.9; g.strokeStyle = OX; g.lineWidth = 8; rr(g, -220, -56, 440, 112, 10); g.stroke(); txt(g, 'OVERDUE', 0, 2, 70, { color: OX, align: 'center', wt: 900 }); g.restore(); }
  g.restore();
  if (out > 0) { g.save(); g.fillStyle = '#111'; rr(g, CX - 250, 1420, 500, 30, 8); g.fill(); g.restore(); }
}
function bubble(g, x, y, s, a, w = 860) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 10, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -56, w, 112, 18); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 100, 124); g.lineTo(-w / 2 + 190, 52); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: INK, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('lectern', -0.12, -0.009)], [C.s2 - 0.1, camOn('lectern', -0.02, 0), 'o'], [C.s2 + 1.0, camOn('lectern', 0.02, 0, 120, 60), 'io'], [C.s3 - 0.1, camOn('lectern', 0.02, 0, 140, 60), 'lin'],
    [C.s3 + 1.0, camOn('register', -0.08, 0.009), 'io'], [C.s4 - 0.1, camOn('register', -0.04, 0.004), 'lin'],
    [C.s4 + 0.9, camOn('insert', -0.04, 0), 'io'], [C.s5 - 0.1, camOn('insert', 0.0, 0), 'lin'],
    [C.s5 + 0.9, camOn('update', -0.04, -0.01), 'io'], [C.s6 - 0.1, camOn('update', 0.0, -0.004), 'lin'],
    [C.s6 + 1.0, camOn('modify', 0.04, 0), 'io'], [C.s7 - 0.1, camOn('modify', 0.06, 0), 'lin'],
    [C.s7 + 1.0, camOn('tray', -0.06, 0.012), 'io'], [C.s8 - 0.1, camOn('tray', -0.02, 0.005), 'lin'],
    [C.s8 + 2.4, { ...isoCam(1150, 1150), y: isoCam(1150, 1150).y + 240, dolly: -1.25 }, 'io'], [C.end, { ...isoCam(1150, 1150), y: isoCam(1150, 1150).y + 230, dolly: -1.3 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 240, y + 240); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -0.8; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.55 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 9 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 1.0) { const [ix, iy] = P2(ST.lectern[0] + 230, ST.lectern[1] + 60, 10), s = 0.82; actor(g2, ix, iy - 160 * s, s, t, 'auditor', SEED(), { pose: t < C.s2 ? 'point' : 'cross', mood: t < C.s2 ? 'smug' : 'neutral', look: 1, talk: t < C.s2 - 0.3 });
      const [fx, fy] = P2(ST.lectern[0] + 330, ST.lectern[1] + 400, 10); actor(g2, fx, fy - 160 * 0.85, 0.85, t, 'intern', SEED() + 'f', { pose: t < C.stampW ? 'shrug' : 'facepalm', mood: t < C.stampW ? 'think' : 'sweat', look: -1, talk: t > C.s2 && t < C.stampW }); }
    slider(g2, t);
  });
  // ───── screen layer ─────
  if (t < C.s2) { headline(g, ['INSERT, UPDATE, MODIFY:', 'the difference?'], 150, 66, t, -1, ['difference']); finish(g, t);
    bubble(g, CX, 1080, 'Interviewer asks', 1, 520); }
  else if (t < C.s3) { headline(g, ['Most freshers say:'], 150, 76, t, C.s2, ['most']); answer(g, t); chip(g, 1300, 'That answer costs the job', at(C.costW)(t), OX, CARD); }
  else if (t < C.s4) { headline(g, ['One line', 'per card number'], 150, 82, t, C.s3, ['one', 'line']); finish(g, t);
    regTable(g, 700, [{ key: '1001', name: 'Asha' }, { key: '1002', name: 'Ravi' }], t, { a: at(C.s3 + 0.4)(t), keyHot: at(C.keyW)(t) }); chip(g, 1160, 'The key decides what each one does', at(C.diffW)(t), GOLD, INK, 32); }
  else if (t < C.s5) { headline(g, ['1. INSERT adds'], 150, 84, t, C.s4, ['insert']); finish(g, t);
    codeCard(g, 640, ['INSERT zcard FROM @ls_card.'], at(C.s4 + 0.3)(t), (i, tk) => (tk === 'INSERT' ? at(C.addW)(t) : 0));
    regTable(g, 820, [{ key: '1001', name: 'Asha' }, { key: '1002', name: 'Ravi' }, { key: '1003', name: 'Meera', w: C.addW, flash: '#2E7D4F' }, { key: '1001', name: 'refused', w: C.existsW, flash: OX }], t);
    stampWheel(g, CX + 230, 1230, '4', at(C.subrcW)(t)); chip(g, 1360, 'Duplicate from an internal table = dump', at(C.dumpW)(t), OX, CARD, 30); }
  else if (t < C.s6) { headline(g, ['2. UPDATE changes'], 150, 80, t, C.s5, ['update']); finish(g, t);
    codeCard(g, 640, ['UPDATE zcard FROM @ls_card.'], at(C.s5 + 0.3)(t), (i, tk) => (tk === 'UPDATE' ? at(C.chgW)(t) : 0));
    regTable(g, 820, [{ key: '1001', name: 'Asha' }, { key: '1002', name: 'Ravi', name2: 'Ravi Kumar', chW: C.chgW }, { key: '1009', name: 'not there', w: C.missW, flash: OX }], t);
    stampWheel(g, CX + 230, 1180, '4', at(C.subrc2W)(t)); }
  else if (t < C.s7) { headline(g, ['3. MODIFY: either'], 150, 80, t, C.s6, ['modify']); finish(g, t);
    codeCard(g, 640, ['MODIFY zcard FROM @ls_card.'], at(C.s6 + 0.3)(t), (i, tk) => (tk === 'MODIFY' ? at(C.chkW)(t) : 0));
    regTable(g, 820, [{ key: '1001', name: 'Asha' }, { key: '1002', name: 'Ravi', name2: 'Ravi K.', chW: C.upW }, { key: '1004', name: 'Kiran', w: C.insW, flash: '#2E7D4F' }], t);
    chip(g, 1220, 'An upsert', at(C.upsW)(t), GOLD, INK, 40); }
  else if (t < C.s8) { headline(g, ['The trap:', 'internal tables'], 150, 82, t, C.s7, ['trap']); finish(g, t);
    codeCard(g, 640, ['MODIFY lt_cards FROM ls_card', '       INDEX 1.', 'APPEND ls_card TO lt_cards.'], at(C.s7 + 0.3)(t), (i, tk) => (i === 2 && tk === 'APPEND' ? at(C.appW)(t) : 0));
    chip(g, 1000, 'MODIFY never adds a line here', at(C.neverW)(t), OX, CARD, 34); chip(g, 1120, 'New line? INSERT or APPEND', at(C.appW)(t), SAGE, INK, 34); }
  else { headline(g, ['Adds. Changes.', 'Either.'], 150, 84, t, C.s8, ['either']); finish(g, t);
    chip(g, 1160, 'Which gives SUBRC 4 for a missing key? Comment', at(C.cmW - 0.1)(t), GOLD, INK, 28);
    chip(g, 1280, 'Send this to someone with an SAP interview', at(C.sendW - 0.1)(t), CARD, INK, 28); }
  vignette(g, 0.42); grain(g, t, 0.04); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.stampW = Math.max(s.t0 + 1.0, K(s, 'same', 0.4)); C.costW = Math.max(C.stampW + 0.8, K(s, 'costs', 0.75, C.stampW)); return [['error', C.stampW], ['snap', C.stampW + 0.9]]; }),
  term: S(3, s => { C.keyW = Math.max(s.t0 + 1.4, K(s, 'key', 0.5)); C.diffW = Math.max(C.keyW + 0.8, K(s, 'differently', 0.8, C.keyW)); return [['tick', C.keyW], ['tick', C.diffW]]; }),
  insert: S(4, s => { C.addW = Math.max(s.t0 + 0.6, K(s, 'adds', 0.15)); C.existsW = Math.max(C.addW + 0.8, K(s, 'exists', 0.35, C.addW)); C.subrcW = Math.max(C.existsW + 0.6, K(s, 'subrc', 0.55, C.existsW));
    C.dumpW = Math.max(C.subrcW + 0.8, K(s, 'internal', 0.75, C.subrcW)); return [['tick', C.addW], ['error', C.existsW], ['land', C.subrcW], ['error', C.dumpW]]; }),
  update: S(5, s => { C.chgW = Math.max(s.t0 + 0.6, K(s, 'changes', 0.2)); C.missW = Math.max(C.chgW + 0.8, K(s, 'key', 0.45, C.chgW)); C.subrc2W = Math.max(C.missW + 0.6, K(s, 'subrc', 0.7, C.missW)); return [['tick', C.chgW], ['error', C.missW], ['land', C.subrc2W]]; }),
  modify: S(6, s => { C.chkW = Math.max(s.t0 + 0.5, K(s, 'checks', 0.15)); C.upW = Math.max(C.chkW + 0.6, K(s, 'updates', 0.4, C.chkW)); C.insW = Math.max(C.upW + 0.6, K(s, 'inserts', 0.65, C.upW)); C.upsW = Math.max(C.insW + 0.6, K(s, 'upsert', 0.85, C.insW));
    return [['tick', C.upW], ['tick', C.insW], ['land', C.upsW]]; }),
  twist: S(7, s => { C.neverW = Math.max(s.t0 + 1.0, K(s, 'never', 0.35)); C.appW = Math.max(C.neverW + 1.0, K(s, 'append', 0.8, C.neverW)); return [['error', C.neverW], ['tick', C.appW]]; }),
  hired: S(8, s => { C.cmW = K(s, 'comment', 0.6); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.8, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
