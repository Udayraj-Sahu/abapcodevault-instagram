// Scenario (asked as an interview question) #37: material descriptions blank for some materials (cinematic engine, 2 Jan 2027)
// CREATIVE DIRECTION: "The museum plaques". Every exhibit (material) has one brass plaque PER LANGUAGE (MAKT: MATNR,
// SPRAS, MAKTX). The English tour guide (the report, reading with SY-LANGU = E) reads only the English plaque; an
// exhibit that came from the German wing has only a German plaque, so the guide says nothing (blank column).
// One long museum gallery in deep wine with brass light, the camera slides horizontally: CATALOG board (the report with
// the blank cell) -> BENCH (interviewer + candidate) -> EXHIBIT (plaque rack, the guide's torch on the empty E slot) ->
// PLAQUE WALL (the text table, one row per language) -> crane up to the brass KEY TAG (E/D stored, EN/DE shown).
// Motion: headline = ENGRAVED by a moving bright burin point, gold letters left behind; wrong = a VELVET ROPE swings
// across the wrong answer and it fades behind frosted glass; entrance = cards turn in on a vertical HINGE like a gallery
// door; emphasis = a museum SPOTLIGHT cone narrows onto the key item; labels = BRASS PLAQUES with corner screws;
// numbers = a mechanical visitor counter clicks rows found 1 -> 0.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip, bioLine } from './_series.js';
const { cue } = H_;
const WINE = '#240A14', WINE2 = '#3A1020', VIO = '#A78BFA', BRASS = '#D9B25F', IVORY = '#F6F0E2', INK = '#1E1216', RED = '#E5484D', GRN = '#3FC47A', STONE = '#4A2A33';
const C = {}, TAU = Math.PI * 2;
const FLOOR = 400, CAT = 0, BENCH = -1500, EXH = 1500, WALL = 3000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'museum';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

// ───── world ─────
function gallery(g) {
  g.fillStyle = '#5A3A2A'; g.fillRect(-3600, FLOOR, 9000, 30); g.fillStyle = '#2E1A14'; g.fillRect(-3600, FLOOR + 30, 9000, 1500);
  for (let x = -3600; x < 5400; x += 200) { g.fillStyle = 'rgba(255,220,160,0.04)'; g.fillRect(x, FLOOR + 30, 100, 1500); }   // parquet
  g.fillStyle = 'rgba(217,178,95,0.5)'; g.fillRect(-3600, -1000, 9000, 6); g.fillRect(-3600, 250, 9000, 6);   // brass rails
}
function wallPanels(g) { for (let x = -5400; x < 7600; x += 520) { g.fillStyle = '#2C0C18'; g.fillRect(x, -1600, 480, 2100); g.strokeStyle = 'rgba(217,178,95,0.12)'; g.lineWidth = 6; g.strokeRect(x + 40, -1400, 400, 1500); } }
function catalog(g, x, t) {   // the report: material, description; one row blank
  g.save(); lift(g, 20, 0.5); g.fillStyle = IVORY; rr(g, x - 420, -820, 840, 900, 8); g.fill(); flat(g);
  g.fillStyle = '#E9DFC8'; g.fillRect(x - 420, -820, 840, 110); txt(g, 'ZMM_STOCK · Pune plant', x - 380, -765, 36, { color: INK, wt: 900 });
  txt(g, 'Material', x - 380, -660, 26, { color: '#6A5A50', wt: 800 }); txt(g, 'Description', x - 120, -660, 26, { color: '#6A5A50', wt: 800 });
  [['100-200', 'Hex bolt M8'], ['100-310', ''], ['100-420', 'Pump seal'], ['100-515', '']].forEach(([m, d], j) => { const y = -570 + j * 150;
    g.fillStyle = j % 2 ? '#F0E8D6' : IVORY; g.fillRect(x - 410, y - 60, 820, 140); txt(g, m, x - 380, y + 10, 34, { color: INK, wt: 800, fam: 'JBMono' });
    if (d) txt(g, d, x - 120, y + 10, 34, { color: INK, wt: 800 }); else { g.strokeStyle = RED; g.lineWidth = 5; g.setLineDash([14, 10]); rr(g, x - 130, y - 30, 480, 80, 8); g.stroke(); g.setLineDash([]); } });
  g.restore();
}
function plinth(g, x, kind) {
  g.save(); lift(g, 16, 0.45); g.fillStyle = '#EDE4D0'; g.fillRect(x - 150, FLOOR - 360, 300, 360); flat(g); g.fillStyle = '#D8CDB5'; g.fillRect(x - 170, FLOOR - 390, 340, 40);
  g.translate(x, FLOOR - 470);
  if (kind === 'pump') { g.fillStyle = '#7A8890'; rr(g, -90, -60, 180, 120, 30); g.fill(); g.fillStyle = '#5A666C'; g.fillRect(70, -20, 70, 40); g.beginPath(); g.arc(-20, 0, 34, 0, TAU); g.fillStyle = '#94A2AA'; g.fill(); }
  else { g.fillStyle = '#8D969B'; g.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.lineTo(Math.cos(a) * 70, -50 + Math.sin(a) * 40); } g.closePath(); g.fill(); g.fillStyle = '#6E777C'; g.fillRect(-22, -20, 44, 150); }
  g.restore();
}
function plaqueRack(g, x, t) {   // one slot per language: D filled, E empty; the guide's torch hits the empty E slot
  g.save(); g.fillStyle = '#3A1F26'; rr(g, x - 300, -620, 600, 300, 14); g.fill();
  [['E', '', -150], ['D', 'Pumpendichtung', 150]].forEach(([l, s, dx]) => { g.save(); lift(g, 8, 0.4); g.fillStyle = s ? BRASS : 'rgba(217,178,95,0.18)'; rr(g, x + dx - 130, -580, 260, 220, 10); g.fill(); flat(g);
    txt(g, l, x + dx, -530, 52, { color: s ? INK : 'rgba(246,240,226,0.5)', align: 'center', wt: 900, fam: 'JBMono' });
    if (s) txt(g, s, x + dx, -430, 26, { color: INK, align: 'center', wt: 800 }); else txt(g, '(nothing)', x + dx, -430, 28, { color: 'rgba(246,240,226,0.5)', align: 'center', wt: 800 }); g.restore(); });
  const k = at(C.torchW, 0.6)(t); if (k > 0) { g.fillStyle = `rgba(255,236,170,${0.22 * k})`; g.beginPath(); g.moveTo(x - 900, FLOOR - 200); g.lineTo(x - 290, -600); g.lineTo(x - 10, -340); g.closePath(); g.fill(); }
  g.restore();
}
function plaqueWall(g, x, t) {   // the text table MAKT: one row per language
  g.save(); lift(g, 16, 0.45); g.fillStyle = '#2A1218'; rr(g, x - 460, -920, 920, 880, 16); g.fill(); flat(g);
  txt(g, 'MAKT', x, -860, 44, { color: BRASS, align: 'center', wt: 900, fam: 'JBMono', ls: 6 });
  ['MATNR', 'SPRAS', 'MAKTX'].forEach((h, i) => txt(g, h, x - 400 + [0, 260, 440][i], -780, 28, { color: 'rgba(246,240,226,0.7)', wt: 800, fam: 'JBMono' }));
  [['100-200', 'E', 'Hex bolt M8'], ['100-200', 'D', 'Sechskantschraube'], ['100-310', 'D', 'Pumpendichtung']].forEach((r, j) => { const k = at(C.rowW + j * 0.4, 0.45)(t); if (k <= 0) return; const y = -690 + j * 150;
    g.save(); g.globalAlpha = clamp(k * 2); g.translate((1 - eo(k)) * 300, 0); g.fillStyle = BRASS; rr(g, x - 420, y - 55, 840, 115, 8); g.fill();
    txt(g, r[0], x - 400, y + 2, 30, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, r[1], x - 110, y + 2, 38, { color: '#7A2340', wt: 900, fam: 'JBMono' }); txt(g, r[2], x + 40, y + 2, 28, { color: INK, wt: 800 }); g.restore(); });
  g.restore();
}

// ───── screen space ─────
function engrave(g, lines, y0, size, t, t0, hot = []) {   // headline engraved left to right by a bright burin point
  const lh = size * 1.26;
  lines.forEach((l, i) => { const y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width, x0 = CX - w / 2;
    const k = clamp((t - t0 - i * 0.35) / (0.25 + l.length * 0.028)); if (k <= 0) { g.restore(); return; }
    g.fillStyle = 'rgba(36,10,20,0.82)'; rr(g, x0 - 20, y - lh / 2 + 6, (w + 40) * Math.min(1, k * 1.05 + 0.05), lh - 12, 8); g.fill();
    g.save(); g.beginPath(); g.rect(x0 - 10, y - lh, w * k + 10, lh * 2); g.clip(); let x = x0;
    l.split(' ').forEach((wd, j, arr) => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y, size, { color: on ? VIO : BRASS, wt: 900 }); x += g.measureText(wd + ' ').width; });
    g.restore();
    if (k < 1) { const px = x0 + w * k; g.fillStyle = '#FFF6D8'; g.beginPath(); g.arc(px, y + size * 0.2, 9, 0, TAU); g.fill(); for (let s = 0; s < 5; s++) { g.fillStyle = `rgba(255,230,150,${0.7 - s * 0.12})`; g.fillRect(px - 4 + Math.sin(t * 50 + s) * 18, y + size * 0.25 + s * 7, 4, 4); } }
    g.restore(); });
}
function spotlight(g, x, y, r, k) { if (k <= 0) return; g.save(); const rr_ = lerp(r * 2.6, r, eo(k)); const gr = g.createRadialGradient(x, y, rr_ * 0.6, x, y, rr_ * 1.15);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${0.45 * clamp(k * 2)})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = `rgba(255,236,170,${0.7 * (1 - seg(k, 0.6, 1))})`; g.lineWidth = 4; g.beginPath(); g.arc(x, y, rr_, 0, TAU); g.stroke(); g.restore(); }
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(36,10,20,0.94)'; rr(g, 50, 770, 980, 350, 20); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 880 + i * 135, i ? 96 : 112, { color: i ? BRASS : IVORY, align: 'center', wt: 900 }));
  spotlight(g, CX, 945, 520, seg(t, 0.1, 1.2) * 0.8); g.restore();
}
function plaque(g, x, y, plain, term, a) {   // brass plaque with four corner screws, turns in on a hinge
  if (a <= 0) return; g.save(); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 100; const k = eo(clamp(a * 1.4));
  g.globalAlpha = clamp(a * 3); g.translate(x - w / 2, y); g.scale(Math.max(0.02, k), 1); g.translate(w / 2, 0);
  lift(g, 12, 0.45); g.fillStyle = BRASS; rr(g, -w / 2, -72, w, 144, 10); g.fill(); flat(g); g.strokeStyle = 'rgba(80,50,10,0.5)'; g.lineWidth = 3; rr(g, -w / 2 + 10, -62, w - 20, 124, 6); g.stroke();
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.fillStyle = '#8A6A2A'; g.beginPath(); g.arc(sx * (w / 2 - 24), sy * 48, 7, 0, TAU); g.fill(); });
  txt(g, plain, 0, -16, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 34, 24, { color: '#5A1A2A', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function counter(g, x, y, n, label, a) {
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#1A080E'; rr(g, x - 250, y - 66, 500, 132, 14); g.fill(); g.strokeStyle = BRASS; g.lineWidth = 4; g.stroke();
  g.fillStyle = IVORY; rr(g, x - 220, y - 48, 90, 96, 8); g.fill(); txt(g, String(n), x - 175, y + 2, 70, { color: n ? INK : RED, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, label, x - 100, y, 34, { color: IVORY, wt: 800 }); g.restore();
}
function ropeWrong(g, t) {   // wrong answer: a velvet rope swings across, the card fades behind frosted glass
  const a = at(C.s5 + 0.1, 0.4)(t); if (a <= 0) return; const k = eio(seg(t, C.ropeW, C.ropeW + 0.9));
  g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(t, C.ropeW + 1.4, C.ropeW + 1.9)); g.translate(CX, 700);
  lift(g, 10, 0.4); g.fillStyle = '#FFF1C9'; rr(g, -380, -90, 760, 180, 10); g.fill(); flat(g);
  txt(g, 'MOST FRESHERS SAY', 0, -40, 24, { color: '#7A5A10', align: 'center', wt: 900, ls: 3 }); txt(g, 'the data is missing', 0, 24, 48, { color: INK, align: 'center', wt: 900 });
  if (k > 0) { g.fillStyle = `rgba(246,240,226,${0.55 * k})`; rr(g, -380, -90, 760, 180, 10); g.fill();
    g.strokeStyle = '#9E1B32'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-440, -60); g.quadraticCurveTo(0, lerp(-60, 60, k), lerp(-440, 440, k), lerp(-60, 0, k)); g.stroke();
    g.fillStyle = BRASS; g.beginPath(); g.arc(-440, -60, 18, 0, TAU); g.fill(); g.beginPath(); g.arc(lerp(-440, 440, k), lerp(-60, 0, k), 18, 0, TAU); g.fill(); }
  g.restore();
}
function hinge(g, x, y, w, h, k, col, fn) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(Math.max(0.02, eo(k)), 1); g.globalAlpha = clamp(k * 2);
  lift(g, 14, 0.45); g.fillStyle = 'rgba(36,10,20,0.95)'; rr(g, 0, 0, w, h, 14); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 5; rr(g, 0, 0, w, h, 14); g.stroke(); fn(); g.restore(); }
function versus(g, t) {
  [[60, RED, 'ONE LANGUAGE ONLY', ['read sy-langu', 'no row? blank', 'client calls you']], [560, GRN, 'WITH A FALLBACK', ['read sy-langu', 'no row? read D', 'always a text']]].forEach(([x, col, h, rows], i) => {
    const k = at(C.textW + 0.6 + i * 0.6, 0.5)(t); hinge(g, x, 920, 460, 330, k, col, () => { txt(g, h, 230, 45, 29, { color: col, align: 'center', wt: 900, ls: 1 });
      rows.forEach((r, j) => txt(g, (i ? '✓ ' : '✗ ') + r, 30, 115 + j * 66, 34, { color: IVORY, wt: 800 })); }); });
}
const CODE = ['SELECT SINGLE maktx FROM makt', '  WHERE matnr = @lv_matnr', '    AND spras = @sy-langu', '  INTO @DATA(lv_text).', 'IF sy-subrc <> 0.', "  \" read again with spras = 'D'"];
function codeCard(g, t) { const k = at(C.codeW, 0.6)(t); hinge(g, 60, 600, 960, 440, k, VIO, () => CODE.forEach((l, i) => txt(g, l, 40, 60 + i * 60, 35, { color: i >= 4 ? VIO : IVORY, wt: i === 2 || i >= 4 ? 800 : 600, fam: 'JBMono' })));
  if (t > C.mmW) plaque(g, CX, 1170, 'Or maintain the text in MM02', 'in every language the plants use', at(C.mmW)(t)); }
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = BRASS; rr(g, 50, 540, 980, 780, 20); g.fill(); flat(g); g.fillStyle = WINE; rr(g, 64, 554, 952, 752, 14); g.fill();
  txt(g, 'SENIOR BONUS', CX, 605, 30, { color: BRASS, align: 'center', wt: 900, ls: 4 }); txt(g, 'One letter in the database', CX, 670, 50, { color: IVORY, align: 'center', wt: 900 });
  [['E', 'English', 'EN'], ['D', 'German · Deutsch', 'DE']].forEach(([a, b, c], i) => { const kk = at(C.letW + i * 0.7, 0.45)(t); if (kk <= 0) return; const y = 800 + i * 150;
    g.save(); g.globalAlpha = clamp(kk * 2); g.translate((1 - eo(kk)) * -300, 0); g.fillStyle = BRASS; rr(g, 120, y - 55, 130, 110, 10); g.fill(); txt(g, a, 185, y + 2, 66, { color: INK, align: 'center', wt: 900, fam: 'JBMono' });
    txt(g, b, 280, y, 42, { color: IVORY, wt: 900 }); txt(g, 'shown: ' + c, 960, y, 32, { color: VIO, align: 'right', wt: 800, fam: 'JBMono' }); g.restore(); });
  const k2 = at(C.isoW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(167,139,250,0.14)'; rr(g, 110, 1110, 860, 150, 12); g.fill(); g.strokeStyle = VIO; g.lineWidth = 4; g.stroke();
    txt(g, 'EN / DE on screen = conversion exit ISOLA', CX, 1160, 32, { color: IVORY, align: 'center', wt: 900 }); txt(g, "in code: sy-langu or 'D', never 'DE'", CX, 1215, 30, { color: VIO, align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: CAT + 300, y: -300, dolly: -0.22 }], [C.s2, { x: CAT, y: -300, dolly: -0.3 }, 'o'], [C.s3 - 0.1, { x: CAT - 30, y: -290, dolly: -0.29 }, 'lin'],
    [C.s3 + 1.4, { x: BENCH, y: -130, dolly: -0.14 }, 'io'], [C.s4 - 0.1, { x: BENCH + 40, y: -140, dolly: -0.13 }, 'lin'],
    [C.s4 + 1.5, { x: EXH, y: -330, dolly: -0.26 }, 'io'], [C.s5 - 0.1, { x: EXH - 40, y: -330, dolly: -0.3 }, 'lin'],
    [C.s5 + 1.3, { x: WALL, y: -480, dolly: -0.24 }, 'i'], [C.s6 - 0.1, { x: WALL + 20, y: -480, dolly: -0.27 }, 'lin'], [C.s7 - 0.1, { x: WALL - 20, y: -500, dolly: -0.22 }, 'lin'],
    [C.s7 + 1.3, { x: WALL, y: -1400, dolly: -0.38 }, 'io'], [C.s8 - 0.1, { x: WALL, y: -1410, dolly: -0.4 }, 'lin'], [C.end, { x: 800, y: -350, dolly: -1.3 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#12040A'); bg.addColorStop(1, WINE2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 240, y: 220, r: 1500, warm: 'rgba(255,214,150,0.14)' });
  layer(g, cam, 2.3, g2 => wallPanels(g2), { dof: 0.4 });
  layer(g, cam, 1, g2 => { gallery(g2); catalog(g2, CAT, t);
    g2.fillStyle = '#3A2418'; rr(g2, BENCH - 420, FLOOR - 120, 840, 40, 8); g2.fill(); g2.fillRect(BENCH - 380, FLOOR - 80, 30, 80); g2.fillRect(BENCH + 350, FLOOR - 80, 30, 80);   // bench
    actor(g2, BENCH + 220, FLOOR - 160, 1.3, t, 'boss', SEED() + 'iv', { pose: t > C.s3 && t < C.s3 + 3 ? 'point' : 'cross', mood: 'smug', look: -1, talk: t > C.s3 && t < C.s3 + 2.6 });
    actor(g2, BENCH - 220, FLOOR - 160, 1.25, t, 'dev', SEED() + 'cd', { pose: t > C.s3 + 2.6 && t < C.s4 ? 'shrug' : 'stand', mood: t < C.s4 ? 'think' : 'shock', look: 1, talk: false });
    plinth(g2, EXH - 380, 'bolt'); plinth(g2, EXH + 380, 'pump'); plaqueRack(g2, EXH + 380, t);
    plaqueWall(g2, WALL, t);
    g2.save(); g2.fillStyle = BRASS; rr(g2, WALL - 200, -1820, 400, 160, 20); g2.fill(); txt(g2, 'SPRAS', WALL, -1740, 60, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); g2.restore();
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(0,0,0,0.28)'; for (let x = -3000; x < 6000; x += 1500) { rr(g2, x, -1900, 100, 2700, 30); g2.fill(); } }, { dof: 1 });   // near columns
  // ───── screen layer ─────
  bigLine(g, 'Blank. | But the text exists.', t);
  if (t < 2.0) {}
  else if (t < C.s3) engrave(g, ['Bonus: what SE16 shows', "vs what's stored"], 360, 60, t, Math.max(2.0, C.s2), ['stored']);
  else if (t < C.s4) { engrave(g, ['Some descriptions', 'are blank. Why?'], 360, 70, t, C.s3, ['blank']);
    plaque(g, CX, 800, 'One plaque per language', 'the guide reads only his own', at(C.museW)(t)); }
  else if (t < C.s5) { engrave(g, ['The report reads', 'one language'], 360, 72, t, C.s4, ['one']);
    counter(g, CX, 1180, t > C.germW ? 0 : 1, 'rows found for E', at(C.s4 + 0.6)(t)); spotlight(g, 720, 760, 260, at(C.germW, 0.8)(t) * 0.7); }
  else if (t < C.s6) { engrave(g, ["It isn't missing"], 380, 80, t, C.s5, ['missing']); ropeWrong(g, t);
    if (t > C.textW) plaque(g, CX, 560 + 200, 'Texts in their own table, per language', 'language-dependent text table · MAKT', at(C.textW)(t)); versus(g, t); }
  else if (t < C.s7) { engrave(g, ['Read, then fall back'], 380, 74, t, C.s6, ['fall']); codeCard(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.78 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = WINE; g.fillRect(0, 560, W, 760); g.restore(); engrave(g, ['Texts live per language:', 'plan a fallback'], 360, 62, t, C.s8, ['fallback']);
    plaque(g, CX, 990, 'Comment INTERVIEW', '25 free S/4HANA interview questions, by DM', at(C.cmW - 0.1)(t));
    bioLine(g, 1105, at(C.cmW + 0.3)(t), { color: 'rgba(217,178,95,0.75)' });
    followChip(g, 1230, 'Question 37 of 100 · follow for #38', at(C.flW - 0.1)(t), { bg: IVORY, fg: INK, icon: VIO, px: 32 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #37', { bg: 'rgba(36,10,20,0.88)', fg: IVORY, dot: BRASS, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: BRASS, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.museW = Math.max(s.t0 + 2.4, K(s, 'museum', 0.5)); return [['pop', s.t0 + 0.1], ['tick', C.museW]]; }),
  break: S(4, s => { C.torchW = s.t0 + 0.8; C.germW = Math.max(s.t0 + 2.5, K(s, 'finds', 0.7)); return [['tick', s.t0 + 0.6], ['error', C.germW]]; }),
  term: S(5, s => { C.ropeW = Math.max(s.t0 + 1.4, K(s, 'isn', 0.2)); C.textW = Math.max(C.ropeW + 2.0, K(s, 'texts', 0.4, C.ropeW)); C.rowW = C.textW; return [['error', C.ropeW], ['land', C.textW]]; }),
  fix: S(6, s => { C.codeW = Math.max(s.t0 + 0.6, K(s, 'read', 0.15)); C.mmW = Math.max(C.codeW + 3.5, K(s, 'maintain', 0.75, C.codeW)); return [['snap', C.codeW], ['tick', C.mmW]]; }),
  bonus: S(7, s => { C.letW = Math.max(s.t0 + 1.0, K(s, 'english', 0.3)); C.isoW = Math.max(C.letW + 2.0, K(s, 'conversion', 0.7, C.letW)); return [['land', s.t0 + 0.1], ['tick', C.letW], ['tick', C.isoW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
