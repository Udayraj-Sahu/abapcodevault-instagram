// Interview reel: field symbol vs work area (cinematic engine + isometric map camera, 24 Dec 2026)
// CREATIVE DIRECTION: "The toy shop counter". One white plastic toy board on mustard yellow (REEL_ENGINE_RULES 7.13), a blue
// toy road links the dioramas and the camera glides along it, earlier dioramas softly blurred. Analogy start to end: a shop
// register; a work area is a PHOTOCOPY of one line, a field symbol is your FINGER on the line itself.
// Stations: interview table (hook + wrong answer) -> shop register (term) -> photocopier (LOOP INTO: the copy changes, the
// register does not, MODIFY needed) -> finger on the register (LOOP ASSIGNING: the row changes in place) -> loop track (code)
// -> empty slot (trap: READ TABLE fails, GETWA_NOT_ASSIGNED) -> wide pull-back (hire line).
// Motion: headline = each word is a toy tile that flips up from flat; wrong = the fresher's answer balloon is popped by a
// pin and bursts into confetti bits; entrance = pieces bounce in with squash and stretch; emphasis = a toy magnifying glass
// slides over the key token; labels = rounded plastic toy tags on a string; numbers = the price tile pops out and a new
// tile drops in. NO glow.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, vignette, isoPt, isoBox, isoTile, isoCam } from './_depth.js';
const { cue } = H_;
const BG = '#F2C14E', BG2 = '#F6D27A', TOY = '#F7F3EA', TOY2 = '#ECE5D6', CORAL = '#F25C54', BLUE = '#3A6EA5', INK = '#1B1B1E', GRN = '#43AA8B', LILAC = '#9C89B8', ROAD = '#5B8FC9';
const C = {}, TAU = Math.PI * 2;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'toyshop';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ST = { table: [0, 0], reg: [1150, 0], copy: [2300, 0], finger: [2300, 1150], track: [2300, 2300], trap: [3450, 2300] };
const ORDER = Object.keys(ST);
const P2 = (x, y, z = 0) => isoPt(x, y, z);
const camOn = (k, dolly = 0, rot = 0, dy = 10) => { const [x, y] = ST[k], c = isoCam(x + 270, y + 250); return { x: c.x, y: c.y + dy, dolly: dolly + 0.28, rot }; };
const bounce = k => (k <= 0 ? 0 : k >= 1 ? 1 : back(k, 2.2));

function board(g) {
  isoTile(g, -450, -450, 4500, 3300, TOY, { edge: 'rgba(27,27,30,0.18)' });
  g.fillStyle = 'rgba(27,27,30,0.06)'; for (let x = -400; x < 4050; x += 150) for (let y = -400; y < 2850; y += 150) { const [a, b] = P2(x, y); g.beginPath(); g.ellipse(a, b, 16, 9, 0, 0, TAU); g.fill(); }   // toy-brick studs
  const path = [[260, 260], [2560, 260], [2560, 2560], [3710, 2560]];
  for (let i = 0; i < path.length - 1; i++) { const [x0, y0] = path[i], [x1, y1] = path[i + 1], hor = y0 === y1;
    isoTile(g, Math.min(x0, x1) - (hor ? 0 : 60), Math.min(y0, y1) - (hor ? 60 : 0), hor ? Math.abs(x1 - x0) : 120, hor ? 120 : Math.abs(y1 - y0), ROAD, { z: 6, edge: 'rgba(0,0,0,0.12)' }); }
}
function base(g, k, col = TOY2) { const [x, y] = ST[k]; isoTile(g, x, y, 540, 540, col, { z: 22, edge: 'rgba(27,27,30,0.25)' }); }
function tag(g, x, y, z, plain, term, a = 1, col = '#FFFFFF') {   // rounded plastic toy tag on a string
  if (a <= 0) return; const [px, py] = P2(x, y, z); const k = bounce(clamp(a)); g.save(); g.globalAlpha = clamp(a * 3); g.translate(px, py); g.scale(1, k);
  g.font = '900 30px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 70; lift(g, 6, 0.3); g.fillStyle = col; rr(g, -w / 2, -76, w, 76, 22); g.fill(); flat(g);
  g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = BG; g.beginPath(); g.arc(-w / 2 + 22, -38, 8, 0, TAU); g.fill(); g.stroke();
  txt(g, plain, 12, -50, 28, { color: INK, align: 'center', wt: 900 }); if (term) txt(g, term, 12, -20, 20, { color: BLUE, align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
// the shop register: a book with lines, price in the last column
function register(g, x, y, z, price, { hl = 0, rows = 3, empty = -1 } = {}) {
  isoBox(g, x - 6, y - 6, z - 8, 312, 242, 8, BLUE, { edge: null }); isoBox(g, x, y, z, 300, 230, 26, '#FFFFFF', { edge: 'rgba(0,0,0,0.3)' });
  for (let r = 0; r < rows; r++) { const yy = y + 40 + r * 62; const [px, py] = P2(x + 20, yy, z + 26); g.save(); g.translate(px, py); g.transform(0.866, 0.5, -0.866, 0.5, 0, 0);
    if (r === empty) { g.strokeStyle = CORAL; g.setLineDash([8, 6]); g.lineWidth = 3; g.strokeRect(0, -22, 260, 44); g.restore(); continue; }
    if (r === 0 && hl > 0) { g.fillStyle = `rgba(67,170,139,${0.35 * hl})`; g.fillRect(-6, -24, 272, 48); }
    txt(g, ['M-100 pen', 'M-200 ink', 'M-300 pad'][r], 0, 0, 26, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, r === 0 ? '₹' + price : '₹' + (r === 1 ? 40 : 75), 260, 0, 28, { color: r === 0 && hl > 0 ? GRN : INK, wt: 900, align: 'right', fam: 'JBMono' }); g.restore(); }
}
function sheet(g, x, y, z, price, col) { isoBox(g, x, y, z, 230, 70, 4, '#FFFFFF', { edge: 'rgba(0,0,0,0.3)' }); const [px, py] = P2(x + 12, y + 35, z + 4); g.save(); g.translate(px, py); g.transform(0.866, 0.5, -0.866, 0.5, 0, 0);
  txt(g, 'M-100 pen', 0, 0, 24, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, '₹' + price, 210, 0, 26, { color: col, wt: 900, align: 'right', fam: 'JBMono' }); g.restore(); }
function hand(g, x, y, z, k = 1, col = CORAL) {   // toy pointing finger
  if (k <= 0) return; const [px, py] = P2(x, y, z + lerp(160, 0, bounce(k))); g.save(); g.translate(px, py); g.rotate(-0.5); lift(g, 8, 0.3);
  g.fillStyle = col; rr(g, -18, -130, 36, 110, 18); g.fill(); rr(g, -50, -40, 100, 80, 26); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 3; rr(g, -18, -130, 36, 110, 18); g.stroke(); rr(g, -50, -40, 100, 80, 26); g.stroke(); g.restore();
}
// stations
function table(g, t) { base(g, 'table'); const [x, y] = ST.table; isoBox(g, x + 180, y + 180, 22, 200, 200, 70, CORAL); isoBox(g, x + 170, y + 170, 92, 220, 220, 12, '#FFFFFF'); }
function reg(g, t) { base(g, 'reg'); const [x, y] = ST.reg; isoBox(g, x + 100, y + 120, 22, 360, 300, 60, LILAC); register(g, x + 130, y + 150, 82, 100); }
function copy(g, t) { base(g, 'copy'); const [x, y] = ST.copy, k = at(C.copyW, 1.0)(t), ed = at(C.editW, 0.5)(t);
  isoBox(g, x + 60, y + 100, 22, 180, 240, 140, '#B9C2CC'); isoBox(g, x + 60, y + 100, 162, 180, 240, 14, '#7D8894');   // copier
  register(g, x + 270, y + 60, 22, 100);
  if (k > 0) sheet(g, lerp(x + 100, x + 200, eo(k)), y + 380, 22, ed > 0.5 ? 110 : 100, ed > 0.5 ? CORAL : INK);
  if (t > C.modW) tag(g, x + 400, y + 350, 60, 'Table still ₹100', 'MODIFY needed', at(C.modW)(t), '#FFE3E1'); }
function finger(g, t) { base(g, 'finger'); const [x, y] = ST.finger, k = at(C.assignW, 0.6)(t), ch = at(C.changeW, 0.5)(t);
  isoBox(g, x + 100, y + 120, 22, 360, 300, 60, LILAC); register(g, x + 130, y + 150, 82, ch > 0.5 ? 110 : 100, { hl: ch }); hand(g, x + 140, y + 190, 120, k);
  if (ch > 0.5) tag(g, x + 300, y + 470, 60, 'The row itself changed', 'no MODIFY', ch, '#E3F6EE'); }
function track(g, t) { base(g, 'track'); const [x, y] = ST.track; isoBox(g, x + 100, y + 120, 22, 360, 300, 60, LILAC); const k = at(C.s6 + 0.6, 4.0)(t);
  const row = Math.min(2, Math.floor(k * 3)); const prices = [k > 0.2 ? 110 : 100]; register(g, x + 130, y + 150, 82, prices[0], { hl: k > 0.2 ? 1 : 0 }); hand(g, x + 140, y + 190 + row * 62, 120, k > 0 ? 1 : 0, BLUE); }
function trap(g, t) { base(g, 'trap'); const [x, y] = ST.trap, k = at(C.nothingW, 0.6)(t), d = at(C.dumpW, 0.5)(t);
  isoBox(g, x + 100, y + 120, 22, 360, 300, 60, LILAC); register(g, x + 130, y + 150, 82, 100, { empty: 0 }); hand(g, x + 140, y + 190, 120, k, '#BDBDBD');
  if (d > 0) { isoBox(g, x + 330, y + 40, 22, 160, 30, 200, '#2B2B30'); const [sx, sy] = P2(x + 410, y + 55, 150); g.save(); g.globalAlpha = clamp(d * 2); g.translate(sx, sy); g.transform(1, -0.5, 0, 1, 0, 0);
    g.fillStyle = '#C0392B'; rr(g, -78, -70, 156, 120, 6); g.fill(); txt(g, 'DUMP', 0, -36, 26, { color: '#fff', align: 'center', wt: 900 }); txt(g, 'ST22', 0, 4, 22, { color: '#fff', align: 'center', wt: 800, fam: 'JBMono' }); txt(g, '????_???_??', 0, 28, 16, { color: '#fff', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); } }
const DRAW = { table, reg, copy, finger, track, trap };

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // each word is a toy tile that flips up from flat
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.3, bw = Math.min(1000, Math.max(...lines.map(l => g.measureText(l).width)) + 90), bh = lines.length * lh + 36, x0 = CX - bw / 2;
  lift(g, 10, 0.3); g.fillStyle = '#FFFFFF'; rr(g, x0, y0, bw, bh, 30); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  let n = 0; lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const yy = y0 + 18 + lh * (i + 0.5);
    l.split(' ').forEach(w => { const ww = g.measureText(w + ' ').width, k = seg(t, t0 + n * 0.08, t0 + n * 0.08 + 0.35), on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); n++;
      if (k > 0) { g.save(); g.translate(x, yy + size * 0.4); g.scale(1, Math.max(0.05, bounce(k))); txt(g, w, 0, -size * 0.4, size, { color: on ? CORAL : INK, wt: 900 }); g.restore(); } x += ww; }); });
  g.restore();
}
function lens(g, x, y, w, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 3); const cx = lerp(x - 80, x + w / 2, eo(k)); g.strokeStyle = BLUE; g.lineWidth = 4; g.fillStyle = 'rgba(58,110,165,0.12)'; g.beginPath(); g.arc(cx, y, Math.max(30, w * 0.62), 0, TAU); g.fill(); g.stroke();
  g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + Math.max(26, w * 0.6) * 0.7, y + Math.max(26, w * 0.6) * 0.7); g.lineTo(cx + Math.max(26, w * 0.6) * 1.2, y + Math.max(26, w * 0.6) * 1.2); g.stroke(); g.restore(); }
const KW = /^(LOOP|AT|ASSIGNING|FIELD-SYMBOL|ENDLOOP\.|READ|TABLE|WITH|KEY|IF|IS|ASSIGNED\.|INTO|MODIFY|FROM|DATA)$/;
function card(g, x, y, title, lines, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w || 960, px = o.px || 28, h = 92 + lines.length * 50; const k = bounce(clamp(a)); g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); g.scale(1, k);
  lift(g, 12, 0.35); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, 0, w, h, 26); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.fillStyle = BLUE; rr(g, -w / 2 + 24, 18, g.measureText ? 360 : 360, 40, 20); g.fill(); txt(g, title, -w / 2 + 44, 38, 22, { color: '#fff', wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = 96 + i * 50; let xx = -w / 2 + 36; l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width, hot = o.hot ? o.hot(i, tk) : 0;
    txt(g, tk, xx, yy, px, { color: KW.test(tk) ? BLUE : tk.startsWith('<') ? CORAL : tk.startsWith("'") ? GRN : INK, fam: 'JBMono', wt: 700 }); lens(g, xx, yy, tw, hot); xx += tw; }); });
  g.restore();
}
function balloon(g, x, y, s, a, pop = 0) {   // the fresher's answer balloon; wrong = popped by a pin, confetti bits
  if (a <= 0) return; g.save(); g.translate(x, y);
  if (pop < 0.15) { const k = bounce(clamp(a * 1.4)); g.scale(k, k); lift(g, 10, 0.3); g.fillStyle = '#FFFFFF'; g.beginPath(); g.ellipse(0, 0, 400, 100, 0, 0, TAU); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); if (pop > 0) { g.strokeStyle = '#888'; g.lineWidth = 4; g.beginPath(); g.moveTo(460 - pop * 300, -90); g.lineTo(400 - pop * 300, -20); g.stroke(); } }
  else { const k = seg(pop, 0.15, 1); for (let i = 0; i < 26; i++) { const an = i * 2.4, r = 60 + eo(k) * 420; g.fillStyle = [CORAL, BLUE, GRN, LILAC][i % 4]; g.globalAlpha = 1 - k; g.save(); g.translate(Math.cos(an) * r, Math.sin(an) * r * 0.6 + k * k * 300); g.rotate(an + k * 5); g.fillRect(-12, -6, 24, 12); g.restore(); } }
  g.restore();
}
function bubble(g, x, y, s, a, w = 820) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 8, 0.3); g.fillStyle = INK; rr(g, -w / 2, -56, w, 112, 56); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 80, 124); g.lineTo(-w / 2 + 190, 54); g.fill(); flat(g); txt(g, s, 0, 2, 34, { color: '#fff', align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 60; g.fillStyle = bg; rr(g, CX - w / 2, y - 36, w, 72, 36); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, left, right) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[left, CORAL, -1], [right, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 248 * k; g.fillStyle = '#FFFFFF'; rr(g, x - 236, y - 72, 472, 144, 28); g.fill(); g.strokeStyle = col; g.lineWidth = 7; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 22 + i * 50, i ? 27 : 34, { color: i ? INK : col, align: 'center', wt: 900 })); }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, camOn('table', -0.02, 0.01)], [C.s3 - 0.2, camOn('table', 0.06, 0), 'o'],
    [C.s3 + 1.0, camOn('reg', -0.06, -0.01), 'io'], [C.s4 - 0.2, camOn('reg', 0.02, -0.01), 'lin'],
    [C.s4 + 1.0, camOn('copy', -0.08, 0.012), 'io'], [C.s5 - 0.2, camOn('copy', -0.02, 0.006), 'lin'],
    [C.s5 + 1.0, camOn('finger', 0.0, -0.01), 'io'], [C.s6 - 0.2, camOn('finger', 0.06, -0.01), 'lin'],
    [C.s6 + 1.0, camOn('track', -0.1, 0.01, 130), 'io'], [C.s7 - 0.2, camOn('track', -0.06, 0.0, 130), 'lin'],
    [C.s7 + 1.0, camOn('trap', -0.04, -0.012), 'io'], [C.s8 - 0.2, camOn('trap', 0.04, 0), 'lin'],
    [C.s8 + 2.2, { ...isoCam(1900, 1300), y: isoCam(1900, 1300).y + 250, dolly: -1.7, rot: 0 }, 'io'], [C.end, { ...isoCam(1900, 1300), y: isoCam(1900, 1300).y + 240, dolly: -1.75 }]];
  const cam = camAt(keys, t), sc = 1 / (1 - cam.dolly);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, BG2); gr.addColorStop(1, BG); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const near = k => { const [x, y] = ST[k], c = isoCam(x + 270, y + 270); return Math.hypot((c.x - cam.x) * sc, (c.y - cam.y) * sc) < 640 || cam.dolly < -1.0; };
  layer(g, cam, 1, g2 => board(g2));
  layer(g, { ...cam, focus: 1.6 }, 1, g2 => ORDER.forEach(k => { if (!near(k)) DRAW[k](g2, t); }), { blurMax: 10 });
  layer(g, cam, 1, g2 => { ORDER.forEach(k => { if (near(k)) DRAW[k](g2, t); });
    if (t < C.s3 + 0.8) { const [ix, iy] = P2(ST.table[0] + 380, ST.table[1] + 90, 22), [fx, fy] = P2(ST.table[0] + 100, ST.table[1] + 420, 22), s = 0.9;
      actor(g2, ix, iy - 144, s, t, 'boss', SEED() + 'interviewer', { pose: t < C.s2 ? 'point' : 'cross', mood: t < C.s2 ? 'neutral' : 'smug', look: -1, talk: t < 2.6 });
      actor(g2, fx, fy - 144, s, t, 'intern', SEED() + 'fresher', { pose: t < C.s2 ? 'stand' : t < C.popW ? 'shrug' : 'facepalm', mood: t < C.s2 ? 'think' : t < C.popW ? 'smug' : 'sweat', look: 1, talk: t > C.s2 && t < C.popW }); }
  });
  // ───── screen layer ─────
  if (t < C.s2) { headline(g, ['Field symbol vs', 'work area. Go.'], 150, 84, t, -1, ['field', 'symbol', 'work', 'area']); bubble(g, CX + 40, 470, 'Interviewer asks', 1, 520); }
  else if (t < C.s3) { headline(g, ['Most freshers', 'say this'], 150, 84, t, C.s2, ['freshers']); balloon(g, CX, 1250, '"Same thing, just another work area"', at(C.s2 + 0.3)(t), at(C.popW, 0.9)(t)); }
  else if (t < C.s4) { headline(g, ['A copy of the row,', 'or the row itself'], 150, 76, t, C.s3, ['copy', 'itself']);
    vs(g, 1260, at(C.fingerW)(t), ['WORK AREA', 'a photocopy'], ['FIELD SYMBOL', 'your finger on the line']); }
  else if (t < C.s5) { headline(g, ['LOOP ... INTO', 'copies every row'], 150, 82, t, C.s4, ['into', 'copies']);
    card(g, CX, 1120, 'WORK AREA', ['LOOP AT lt_mat INTO DATA(ls_mat).', '  ls_mat-price = 110.', '  MODIFY lt_mat FROM ls_mat.', 'ENDLOOP.'], { a: at(C.s4 + 0.3)(t), px: 27, hot: (i, tk) => (i === 2 && tk === 'MODIFY' ? at(C.modW)(t) : 0) }); }
  else if (t < C.s6) { headline(g, ['ASSIGNING points', 'at the row'], 150, 82, t, C.s5, ['assigning']); }
  else if (t < C.s7) { headline(g, ['No copy.', 'No MODIFY.'], 150, 88, t, C.s6, ['no']);
    card(g, CX, 1000, 'FIELD SYMBOL', ['LOOP AT lt_mat', '     ASSIGNING FIELD-SYMBOL(<ls_mat>).', "  <ls_mat>-price = <ls_mat>-price * '1.1'.", 'ENDLOOP.'], { a: at(C.s6 + 0.2)(t), px: 27, hot: (i, tk) => (i === 1 && tk === 'ASSIGNING' ? at(C.codeW)(t) : 0) }); }
  else if (t < C.s8) { headline(g, ['The trap: it points', 'at nothing'], 150, 76, t, C.s7, ['nothing']);
    card(g, CX, 1060, 'CHECK FIRST', ['READ TABLE lt_mat ASSIGNING <ls_mat>', "     WITH KEY matnr = 'M-999'.", 'IF <ls_mat> IS ASSIGNED.  " or sy-subrc = 0'], { a: at(C.checkW)(t), px: 26, hot: (i, tk) => (i === 2 && tk === 'IS' ? at(C.checkW + 0.4)(t) : 0) }); }
  else { headline(g, ['Work area: a copy.', 'Field symbol: the row.'], 150, 72, t, C.s8, ['copy', 'row']);
    chip(g, 1180, 'Which dump hits an unassigned field symbol? Comment it', at(C.cmW - 0.1)(t), '#FFFFFF', INK, 28);
    chip(g, 1290, 'Send this to someone with an SAP interview', at(C.sendW - 0.1)(t), CORAL, '#fff', 30); }
  vignette(g, 0.25); grain(g, t, 0.035); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.popW = Math.max(s.t0 + 2.0, K(s, 'costs', 0.7)); return [['pop', s.t0 + 0.3], ['error', C.popW]]; }),
  term: S(3, s => { C.fingerW = Math.max(s.t0 + 2.5, K(s, 'finger', 0.8)); return [['tick', K(s, 'copy', 0.2)], ['land', C.fingerW]]; }),
  copy: S(4, s => { C.copyW = s.t0 + 0.8; C.editW = Math.max(C.copyW + 1.0, K(s, 'change', 0.4)); C.modW = Math.max(C.editW + 1.0, K(s, 'modify', 0.8, C.editW)); return [['tick', C.copyW], ['tick', C.editW], ['error', C.modW]]; }),
  finger: S(5, s => { C.assignW = Math.max(s.t0 + 0.4, K(s, 'assigning', 0.15)); C.changeW = Math.max(C.assignW + 1.4, K(s, 'changes', 0.5, C.assignW)); return [['land', C.assignW], ['snap', C.changeW]]; }),
  code: S(6, s => { C.codeW = Math.max(s.t0 + 0.8, K(s, 'assigning', 0.3)); return [['tick', C.codeW]]; }),
  trap: S(7, s => { C.nothingW = Math.max(s.t0 + 0.8, K(s, 'nothing', 0.3)); C.dumpW = Math.max(C.nothingW + 1.0, K(s, 'dumps', 0.55, C.nothingW)); C.checkW = Math.max(C.dumpW + 0.8, K(s, 'check', 0.8, C.dumpW)); return [['tick', C.nothingW], ['error', C.dumpW], ['tick', C.checkW]]; }),
  hired: S(8, s => { C.cmW = K(s, 'comment', 0.5); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.8, C.cmW)); return [['land', s.t0 + 0.3], ['pop', C.cmW], ['pop', C.sendW]]; }),
};
