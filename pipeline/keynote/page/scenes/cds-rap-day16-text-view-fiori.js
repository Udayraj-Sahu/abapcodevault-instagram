// CDS & RAP Mastery Day 16: ID + description in Fiori with a CDS text view (cinematic engine, 28 Dec 2026)
// CREATIVE DIRECTION: "The single-screen cinema". One film, subtitles in many languages: the material (MARA) is the film,
// MAKT holds one subtitle reel per language, the projector picks the reel for the viewer's language.
// Places on one long wall: SCREEN (Fiori list, numbers only -> duplicates -> ID + name) -> REEL SHELF (the text view,
// one can per material + language) -> PROJECTOR BOOTH (the association + text annotation) -> back to the screen.
// Motion: headline = cinema MARQUEE bulbs switch on letter block by block; wrong = duplicate rows BURN like a melting film
// frame; entrance = film cans ROLL in on their edge; emphasis = a FOLLOW-SPOT beam swings onto the key word;
// labels = TICKET STUBS with a perforated edge; numbers = a mechanical REEL COUNTER rolls the digits.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const VEL = '#5A0F1E', VEL2 = '#7A1628', DARK = '#14100F', WALL = '#231A18', GOLD = '#E8B44A', BULB = '#FFE7A3', CREAM = '#F5ECD9', INK = '#1A1412', PINK = '#FF5FA2', RED = '#FF5A4F', GRN = '#43D18A', STEEL = '#AEB4BC';
const C = {}, TAU = Math.PI * 2;
const FL = 420, SCR = 0, SHELF = 1550, BOOTH = 3050;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'cin';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function world(g) {
  g.fillStyle = WALL; g.fillRect(-3000, -2600, 9600, FL + 2600);
  for (let x = -3000; x < 6600; x += 180) { g.fillStyle = 'rgba(232,180,74,0.05)'; g.fillRect(x, -2600, 6, FL + 2600); }   // art-deco wall ribs
  g.fillStyle = '#3A2420'; g.fillRect(-3000, FL, 9600, 40); g.fillStyle = '#0E0A09'; g.fillRect(-3000, FL + 40, 9600, 1400);
  for (let x = -3000; x < 6600; x += 140) { g.fillStyle = VEL; rr(g, x + 10, FL + 70, 120, 90, 30); g.fill(); g.fillStyle = VEL2; rr(g, x + 18, FL + 60, 104, 40, 18); g.fill(); }   // seat backs
}
function curtain(g, x, w, side) {   // velvet curtain folds beside the screen
  for (let i = 0; i < 6; i++) { const xx = x + side * i * (w / 6); const gr = g.createLinearGradient(xx, 0, xx + w / 6, 0); gr.addColorStop(0, VEL); gr.addColorStop(0.5, VEL2); gr.addColorStop(1, VEL);
    g.fillStyle = gr; g.fillRect(Math.min(xx, xx + side * w / 6), -1000, w / 6, 1420); }
}
function stub(g, x, y, plain, term, a, rot = 0, bg = CREAM) {   // ticket-stub label, perforated left edge
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot * (1 - eo(clamp(a)))); g.globalAlpha = clamp(a * 2.5);
  g.font = '900 34px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14) + 110;
  lift(g, 8, 0.4); g.fillStyle = bg; rr(g, -w / 2, -50, w, 100, 10); g.fill(); flat(g);
  g.fillStyle = DARK; for (let yy = -40; yy <= 40; yy += 16) { g.beginPath(); g.arc(-w / 2 + 40, yy, 4, 0, TAU); g.fill(); }
  g.fillStyle = PINK; g.fillRect(-w / 2, -50, 22, 100);
  txt(g, plain, 30, -12, 34, { color: INK, align: 'center', wt: 900 }); txt(g, term, 30, 26, 22, { color: '#A3123E', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function counter(g, x, y, n, k, label) {   // mechanical reel counter rolling to n
  g.save(); lift(g, 8, 0.35); g.fillStyle = '#2B2321'; rr(g, x - 150, y - 46, 300, 92, 14); g.fill(); flat(g);
  const s = String(n); s.split('').forEach((d, i) => { const xx = x - 60 + i * 60 - (s.length - 2) * 30; g.fillStyle = CREAM; rr(g, xx - 24, y - 34, 48, 68, 6); g.fill();
    g.save(); g.beginPath(); g.rect(xx - 24, y - 34, 48, 68); g.clip(); const roll = (1 - eo(clamp(k))) * 10;
    for (let j = -1; j <= 1; j++) { const v = ((+d - Math.floor(roll) + j) % 10 + 10) % 10; txt(g, String(v), xx, y + (j + (roll % 1)) * 68, 48, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); } g.restore(); });
  txt(g, label, x, y + 76, 24, { color: GOLD, align: 'center', wt: 800 }); g.restore();
}
// the cinema screen = a Fiori list report
function screen(g, t) {
  const x = SCR, y = -360, w = 900, h = 760; curtain(g, x - w / 2 - 20, 260, -1); curtain(g, x + w / 2 + 20, 260, 1);
  g.fillStyle = GOLD; g.fillRect(x - w / 2 - 30, y - h / 2 - 40, w + 60, 26);
  g.save(); g.shadowColor = 'rgba(255,240,200,0.35)'; g.shadowBlur = 60; g.fillStyle = '#F7F7F5'; g.fillRect(x - w / 2, y - h / 2, w, h); g.restore();
  g.fillStyle = '#354A5F'; g.fillRect(x - w / 2, y - h / 2, w, 70); txt(g, 'Materials', x - w / 2 + 30, y - h / 2 + 36, 30, { color: '#fff', wt: 800 });
  g.fillStyle = '#EEF1F4'; g.fillRect(x - w / 2, y - h / 2 + 70, w, 60); txt(g, 'Material', x - w / 2 + 30, y - h / 2 + 100, 24, { color: '#556', wt: 800 }); txt(g, 'Description', x - 40, y - h / 2 + 100, 24, { color: '#556', wt: 800 });
  const mode = t < C.s4 ? 0 : t < C.burnW ? 1 : t < C.showW ? 2 : 3;   // 0 numbers only, 1 duplicates, 2 empty after burn, 3 ID + name
  const base = [['100234', 'Cement 50 kg'], ['100235', 'TMT bar 12 mm'], ['100236', 'Paint 20 L']];
  let rows = [];
  if (mode === 0) rows = base.map(([m]) => [m, '', 0]);
  if (mode === 1) { const k = at(C.dupW, 1.2)(t); base.forEach(([m], i) => [['EN', ['Cement 50 kg', 'TMT bar 12 mm', 'Paint 20 L'][i]], ['DE', ['Zement 50 kg', 'Betonstahl 12 mm', 'Farbe 20 L'][i]], ['FR', ['Ciment 50 kg', 'Barre 12 mm', 'Peinture 20 L'][i]]]
    .forEach(([l, n], j) => { if (j === 0 || k * 3 > j) rows.push([m, n + '  (' + l + ')', j]); })); }
  if (mode === 3) rows = base.map(([m, n]) => [m, n, 0]);
  rows.slice(0, 9).forEach(([m, n, dup], i) => { const yy = y - h / 2 + 170 + i * 66, a = mode === 3 ? at(C.showW + i * 0.25)(t) : 1;
    g.save(); g.globalAlpha = a; g.fillStyle = dup ? '#FFE9EC' : (i % 2 ? '#FAFAFA' : '#FFFFFF'); g.fillRect(x - w / 2, yy - 30, w, 62);
    txt(g, m, x - w / 2 + 30, yy, 30, { color: '#0A6ED1', wt: 800, fam: 'JBMono' }); txt(g, n || '—', x - 40, yy, 30, { color: n ? (dup ? RED : '#223') : '#99A', wt: 700 }); g.restore(); });
  if (mode === 1 && t > C.burnW - 1.0) { const k = seg(t, C.burnW - 1.0, C.burnW);   // the film frame burns: brown hole spreads from the centre
    g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2 + 130, w, h - 130); g.clip(); const r = eio(k) * 760;
    const gr = g.createRadialGradient(x + 80, y + 60, r * 0.6, x + 80, y + 60, r + 40); gr.addColorStop(0, DARK); gr.addColorStop(0.7, '#6B2E12'); gr.addColorStop(0.9, '#F59E3A'); gr.addColorStop(1, 'rgba(245,158,58,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x + 80, y + 60, r + 40, 0, TAU); g.fill(); g.restore(); }
  if (mode === 2) { g.fillStyle = DARK; g.fillRect(x - w / 2, y - h / 2 + 130, w, h - 130); }
}
function can(g, x, y, mat, lang, name, a, hot = 0) {   // film can on the shelf = one text row
  if (a <= 0) return; const k = eo(clamp(a)); g.save(); g.translate(lerp(x + 420, x, k), y); g.rotate((1 - k) * 6);
  lift(g, 10, 0.4); g.fillStyle = STEEL; g.beginPath(); g.arc(0, 0, 92, 0, TAU); g.fill(); flat(g);
  g.strokeStyle = '#7E858E'; g.lineWidth = 4; [80, 58].forEach(r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); });
  g.fillStyle = '#5E646C'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(Math.cos(i * TAU / 5) * 36, Math.sin(i * TAU / 5) * 36, 11, 0, TAU); g.fill(); }
  g.restore(); if (k < 0.95) return;
  g.save(); g.globalAlpha = clamp((a - 0.9) * 10); g.fillStyle = hot ? '#FFF3C4' : CREAM; rr(g, x + 110, y - 52, 330, 104, 8); g.fill();
  txt(g, mat + ' · ' + lang, x + 130, y - 20, 26, { color: '#A3123E', wt: 900, fam: 'JBMono' }); txt(g, name, x + 130, y + 22, 28, { color: INK, wt: 800 }); g.restore();
}
const KW = /^(define|view|entity|as|select|from|key|association|to|on|\{|\})$/;
function code(g, x, y, title, lines, o = {}) {   // code card on a lobby poster frame
  const w = o.w || 1000, px = o.px || 27, h = 100 + lines.length * 54; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1;
  lift(g, 16, 0.45); g.fillStyle = GOLD; rr(g, -w / 2 - 12, -h / 2 - 12, w + 24, h + 24, 10); g.fill(); flat(g); g.fillStyle = '#1C1614'; rr(g, -w / 2, -h / 2, w, h, 6); g.fill();
  txt(g, title, -w / 2 + 26, -h / 2 + 34, 24, { color: BULB, wt: 900, ls: 3 });
  lines.forEach((l, i) => { const yy = -h / 2 + 90 + i * 54; let xx = -w / 2 + 26;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = `700 ${px}px JBMono`; const tw = g.measureText(tk).width;
      const col = tk.startsWith('@') ? PINK : tk.startsWith('#') || tk.startsWith("'_") ? GOLD : KW.test(tk) ? '#8FB8FF' : /^(makt|mara|_Text)/.test(tk) ? GRN : CREAM;
      txt(g, tk, xx, yy, px, { color: col, fam: 'JBMono', wt: 700 }); const hk = o.hot ? o.hot(i, tk) : 0;
      if (hk > 0) { g.save(); g.globalAlpha = 0.28 * clamp(hk * 2); g.fillStyle = BULB; g.beginPath(); g.ellipse(xx + tw / 2, yy, tw / 2 + 26, 30, 0, 0, TAU); g.fill(); g.restore(); }   // follow-spot
      xx += tw; }); });
  g.restore();
}
function projector(g, t) {
  const x = BOOTH, k = at(C.assocW, 0.8)(t); g.save(); g.translate(0, -260);
  g.fillStyle = '#2A201D'; g.fillRect(x - 520, -140, 1040, 560); g.fillStyle = '#0E0A09'; rr(g, x - 440, -80, 300, 200, 12); g.fill();   // booth window
  lift(g, 18, 0.5); g.fillStyle = '#3B3F45'; rr(g, x - 160, 40, 420, 230, 30); g.fill(); flat(g);
  [[x - 40, -10], [x + 150, -10]].forEach(([xx, yy], i) => { g.save(); g.translate(xx, yy); g.rotate(t * (k > 0 ? 3 : 0.4) * (i ? -1 : 1)); g.fillStyle = STEEL; g.beginPath(); g.arc(0, 0, 90, 0, TAU); g.fill();
    g.fillStyle = '#5E646C'; for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(Math.cos(j * TAU / 5) * 45, Math.sin(j * TAU / 5) * 45, 14, 0, TAU); g.fill(); } g.restore(); });
  txt(g, 'MARA film', x + 55, 160, 30, { color: CREAM, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
  if (k > 0) { g.save(); g.globalAlpha = 0.25 * k; g.fillStyle = BULB; g.beginPath(); g.moveTo(x - 160, 120); g.lineTo(x - 1500, -260 - 300 * k); g.lineTo(x - 1500, 260 * k + 60); g.closePath(); g.fill(); g.restore(); }   // beam toward the reels
}
function marquee(g, lines, y0, size, t, t0, hot = []) {   // headline on a marquee board: bulbs switch on left to right, words appear behind them
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.28, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 110), bh = lines.length * lh + 56, x0 = CX - bw / 2;
  g.fillStyle = '#1C1614'; rr(g, x0, y0, bw, bh, 18); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 6; g.stroke();
  const k = eo(seg(t, t0, t0 + 0.7)), edge = x0 + bw * k;
  for (let x = x0 + 22; x < x0 + bw - 10; x += 34) [y0 + 14, y0 + bh - 14].forEach(yy => { const on = x < edge; g.fillStyle = on ? (Math.floor(t * 4 + x / 34) % 3 ? BULB : '#FFFFFF') : '#4A3B2A'; g.beginPath(); g.arc(x, yy, 6, 0, TAU); g.fill(); });
  lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const base = y0 + 28 + lh * (i + 0.5) + 6;
    l.split(' ').forEach(w => { const ww = g.measureText(w + ' ').width; if (x < edge) { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); txt(g, w, x, base, size, { color: on ? PINK : CREAM, wt: 900 }); } x += ww; }); });
  g.restore();
}
function bubble(g, x, y, s, a, w = 820) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = CREAM; rr(g, -w / 2, -58, w, 116, 58); g.fill();
  g.beginPath(); g.moveTo(-w / 2 + 120, 50); g.lineTo(-w / 2 + 70, 130); g.lineTo(-w / 2 + 200, 54); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function vs(g, y, a, L, R) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = eo(clamp(a * 1.5));
  [[L, RED, -1], [R, GRN, 1]].forEach(([s, col, sd]) => { const x = CX + sd * 250 * k; g.fillStyle = 'rgba(20,16,15,0.95)'; rr(g, x - 238, y - 74, 476, 148, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    s.forEach((l, i) => txt(g, l, x, y - 26 + i * 50, i ? 26 : 34, { color: i ? CREAM : col, align: 'center', wt: 900 })); }); g.restore(); }
function bonusCard(g, t) {   // the pill opens into a poster card with the filtered path
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4);
  g.translate(CX, 760); g.scale(s, s); g.translate(-CX, -760);
  lift(g, 20, 0.5); g.fillStyle = BULB; rr(g, 50, 440, 980, 640, 26); g.fill(); flat(g); g.fillStyle = '#1C1614'; rr(g, 66, 456, 948, 608, 20); g.fill();
  txt(g, 'SENIOR BONUS  ·  the name inside your own view', CX, 510, 30, { color: BULB, align: 'center', wt: 900 });
  code(g, CX, 720, 'FILTERED PATH  ·  ONE ROW', ['_Text[1: Language =', '      $session.system_language]', '  .MaterialName as MaterialName'], { w: 860, px: 30, hot: (i, tk) => (i === 1 ? at(C.langW)(t) : 0) });
  txt(g, 'one row per material, in the user\u2019s language', CX, 980, 30, { color: CREAM, align: 'center', wt: 800 });
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: SCR, y: -420, dolly: -0.3, rot: 0.01 }], [C.s2, { x: SCR, y: -420, dolly: -0.12 }, 'o'], [C.s3 - 0.2, { x: SCR + 20, y: -420, dolly: -0.08 }, 'lin'],
    [C.s3 + 0.9, { x: SCR - 620, y: -260, dolly: -0.36, rot: -0.008 }, 'io'], [C.s4 - 0.2, { x: SCR - 600, y: -260, dolly: -0.3 }, 'lin'],
    [C.s4 + 0.8, { x: SCR, y: -420, dolly: -0.1, rot: 0 }, 'io'], [C.s5 - 0.2, { x: SCR, y: -420, dolly: -0.04 }, 'lin'],
    [C.s5 + 1.2, { x: SHELF + 200, y: -560, dolly: -0.3, rot: 0.01 }, 'io'], [C.catW - 0.3, { x: SHELF + 200, y: -540, dolly: -0.26 }, 'lin'],
    [C.catW + 0.5, { x: SHELF + 250, y: 120, dolly: -0.06, rot: 0 }, 'io'], [C.s6 - 0.2, { x: SHELF + 250, y: 130, dolly: -0.02 }, 'lin'],
    [C.s6 + 1.0, { x: BOOTH, y: -560, dolly: -0.08, rot: -0.01 }, 'io'], [C.showW - 0.9, { x: BOOTH, y: -560, dolly: -0.02 }, 'lin'],
    [C.showW + 0.1, { x: SCR, y: -420, dolly: -0.1, rot: 0 }, 'io'], [C.s7 - 0.2, { x: SCR, y: -420, dolly: -0.06 }, 'lin'],
    [C.s8 + 0.2, { x: SCR, y: -420, dolly: -0.12 }, 'io'], [C.end, { x: SCR + 500, y: -440, dolly: -0.7 }, 'io']];
  const cam = camAt(keys, t);
  g.fillStyle = DARK; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 260, r: 1500, warm: 'rgba(255,220,160,0.10)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#1A1210'; g2.fillRect(-4600, -3200, 12000, 4000); g2.fillStyle = 'rgba(232,180,74,0.06)'; for (let x = -4600; x < 7400; x += 520) { g2.beginPath(); g2.moveTo(x, -1600); g2.lineTo(x + 200, -1900); g2.lineTo(x + 400, -1600); g2.fill(); } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { world(g2); screen(g2, t);
    // reel shelf = text view
    g2.fillStyle = '#3A2A24'; [-760, -470, -180].forEach(yy => g2.fillRect(SHELF - 200, yy + 100, 900, 18));
    txt(g2, 'SUBTITLE REELS = TEXT VIEW', SHELF + 250, -1000, 30, { color: GOLD, align: 'center', wt: 900, ls: 3 });
    g2.save(); g2.globalAlpha = 1 - 0.85 * at(C.catW + 0.1, 0.6)(t) * (t < C.s6 + 0.5 ? 1 : 0);
    [['100234', 'EN', 'Cement 50 kg'], ['100234', 'DE', 'Zement 50 kg'], ['100234', 'FR', 'Ciment 50 kg']].forEach(([m, l, n], i) => can(g2, SHELF, -860 + i * 290, m, l, n, at(C.rowW + i * 0.35, 0.9)(t), i === 0 && t > C.semW)); g2.restore();
    code(g2, SHELF + 250, 140, 'ZI_MaterialText  ·  TEXT VIEW', ['@ObjectModel.dataCategory: #TEXT', 'define view entity ZI_MaterialText', '  as select from makt {', '  key matnr as Material,', '  @Semantics.language: true key spras as Language,', '  @Semantics.text: true maktx as MaterialName }'],
      { a: at(C.catW - 0.3)(t), hot: (i, tk) => (i === 0 && tk === '#TEXT' ? at(C.catW)(t) : 0) || (i === 4 && tk.startsWith('@') ? at(C.langSemW)(t) : 0) || (i === 5 && tk.startsWith('@') ? at(C.semW)(t) : 0) });
    projector(g2, t);
    code(g2, BOOTH, -720, 'ZI_Material  ·  THE FILM', ['define view entity ZI_Material as select from mara', '  association [0..*] to ZI_MaterialText as _Text', '    on $projection.Material = _Text.Material {', "  @ObjectModel.text.association: '_Text'", '  key matnr as Material,', '  _Text }'],
      { a: at(C.s6 - 0.2)(t), hot: (i, tk) => (i === 1 && tk === 'association' ? at(C.assocW)(t) : 0) || (i === 3 && tk.startsWith('@') ? at(C.annoW)(t) : 0) });
    // cast: curious fresher in row 1 + the projectionist
    if (t < C.s5 + 0.6) actor(g2, SCR - 760, FL - 150, 1.25, t, 'intern', SEED(), { pose: t < C.s4 ? 'shrug' : t < C.burnW ? 'facepalm' : 'point', mood: t < C.s4 ? 'think' : t < C.burnW ? 'sweat' : 'happy', look: 1, talk: t > C.s3 && t < C.s3 + 2.4 });
    if (t > C.s3 + 0.4 && t < C.s5 + 0.6) actor(g2, SCR - 1180, FL - 150, 1.2, t, 'staff', SEED() + 'proj', { pose: t > C.s3 + 2.6 ? 'point' : 'stand', mood: 'smug', look: 1, alpha: seg(t, C.s3 + 0.4, C.s3 + 0.9) });
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(122,22,40,0.85)'; for (let x = -3000; x < 6600; x += 260) { rr(g2, x, 1000, 220, 300, 60); g2.fill(); } }, { dof: 0.8 });   // front-row seats, blurred
  // ───── screen layer ─────
  const NTAG = (globalThis.FILMDAY || 16);
  if (t < C.s2) marquee(g, ['Stop showing users', 'bare material numbers'], 330, 70, t, -0.6, ['bare', 'numbers']);
  else if (t < C.s3) marquee(g, ['The last 10 seconds:', 'the trick seniors use'], 330, 66, t, C.s2, ['trick']);
  else if (t < C.s4) { marquee(g, ['Numbers, not names?'], 330, 76, t, C.s3, ['names']); bubble(g, CX + 60, 1200, 'Why only numbers, not names?', seg(t, C.s3 + 0.1, C.s3 + 0.5)); }
  else if (t < C.s5) { marquee(g, ['Join MAKT =', 'every row 3 times'], 330, 72, t, C.s4, ['3']); if (t > C.dupW) counter(g, CX, 1210, 9, at(C.dupW, 1.2)(t), 'rows for 3 materials'); }
  else if (t < C.s6) { marquee(g, ['One row per', 'material + language'], 330, 70, t, C.s5, ['language']); stub(g, CX, 1300, 'Names in their own view', 'text view · #TEXT', at(C.termW - 0.1)(t), 0.2); }
  else if (t < C.s7) { marquee(g, ['Link it + one', 'annotation'], 330, 74, t, C.s6, ['annotation']);
    vs(g, 1230, at(C.showW, 0.6)(t), ['join MAKT', '3 rows, all languages'], ['text association', 'ID + name, your language']); }
  else if (t < C.s8) { bonusCard(g, t); }
  else { marquee(g, ['Names live in a', 'text view, by language'], 330, 66, t, C.s8, ['text', 'language']);
    stub(g, CX, 1010, 'Which table holds material texts?', 'comment it', at(C.cmW - 0.1)(t), 0.1, BULB);
    followChip(g, 1200, 'Day 16 of CDS & RAP Mastery · Day 17 tomorrow 10 AM', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: PINK, px: 27 }); }
  seriesTag(g, 'CDS & RAP MASTERY · DAY ' + NTAG, { bg: 'rgba(28,22,20,0.85)', fg: BULB, dot: PINK });
  bonusPill(g, t, C.s2, C.s7, 'SENIOR BONUS', { bg: GOLD, fg: INK, lock: INK });
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  tease: S(2, s => [['pop', s.t0 + 0.1]]),
  ask: S(3, s => [['pop', s.t0 + 0.2], ['tick', K(s, 'cinema', 0.6)]]),
  break: S(4, s => { C.dupW = K(s, 'joins', 0.45); C.burnW = s.t1 - 0.1; return [['error', C.dupW + 0.6], ['snap', C.burnW - 0.9]]; }),
  term: S(5, s => { C.rowW = s.t0 + 0.5; C.termW = Math.max(s.t0 + 1.2, K(s, 'called', 0.4)); C.catW = Math.max(C.termW + 0.5, K(s, 'category', 0.6, C.termW)); C.langSemW = Math.max(C.catW + 0.6, K(s, 'language', 0.75, C.catW)); C.semW = Math.max(C.langSemW + 0.6, K(s, 'name', 0.88, C.langSemW)); return [['land', C.termW], ['tick', C.catW], ['tick', C.langSemW], ['tick', C.semW]]; }),
  assoc: S(6, s => { C.assocW = Math.max(s.t0 + 0.6, K(s, 'association', 0.3)); C.annoW = Math.max(C.assocW + 0.8, K(s, 'object', 0.5, C.assocW)); C.showW = Math.max(C.annoW + 1.0, K(s, 'fiori', 0.7, C.annoW)); return [['tick', C.assocW], ['tick', C.annoW], ['snap', C.showW]]; }),
  bonus: S(7, s => { C.langW = Math.max(s.t0 + 1.2, K(s, 'language', 0.7)); return [['land', s.t0 + 0.1], ['tick', C.langW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'which', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'day', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
