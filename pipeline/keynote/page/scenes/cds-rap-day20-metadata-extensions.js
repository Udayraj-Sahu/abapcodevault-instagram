// CDS & RAP Mastery Day 20: metadata extensions (cinematic engine, 1 Jan 2027)
// CREATIVE DIRECTION: "The newspaper layout desk". The reporter writes the story (the CDS view = the data); the layout
// desk decides where it goes on the page (the metadata extension = @UI layout). The overstuffed story sheet with 80
// layout lines is SPIKED on the newsroom spike; a transparent tracing sheet slides onto the light table on top of the
// story; layers = tracing sheets stacked CORE .. CUSTOMER, the top one wins.
// One long newsroom desk, the camera travels sideways: PAGE (printed Fiori list) -> REPORTER desk -> STORY sheet ->
// LIGHT TABLE -> crane up over the stacked layers -> pull back over the newsroom.
// Motion: headline = LETTERPRESS type blocks slide one by one into a composing stick; wrong = the story sheet is
// SPIKED (pushed down onto a paper spike) and crumples; entrance = sheets slide in on the light table and settle with
// a paper shadow; emphasis = a RED-PENCIL circle drawn round the key word; labels = proof-correction margin notes
// with a red-pencil caret; numbers = a press impression counter rolls.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const WINE = '#2A0E1C', WINE2 = '#3D1628', VIO = '#A78BFA', PAPER = '#F4EEE2', INK = '#1B1420', RED = '#E5484D', GRN = '#3FC47A', YEL = '#F5C542', WOOD = '#5B3A2A';
const C = {}, TAU = Math.PI * 2;
const DESK = 380, PAGE = 0, REP = -1500, STORY = 1500, LIGHT = 3000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'news';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ROWS = [['4711', 'Sharma Traders', '12,400', 3], ['4712', 'Patel & Sons', '8,950', 2], ['4713', 'Kaveri Foods', '31,000', 1], ['4714', 'Rao Textiles', '5,200', 3]];
const CRIT = { 1: RED, 2: YEL, 3: GRN };

function deskTop(g) {
  g.fillStyle = WOOD; g.fillRect(-3200, DESK, 8000, 60); g.fillStyle = '#3B2419'; g.fillRect(-3200, DESK + 60, 8000, 1500);
  g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 3; for (let x = -3200; x < 4800; x += 240) { g.beginPath(); g.moveTo(x, DESK + 6); g.lineTo(x + 180, DESK + 54); g.stroke(); }
  for (let x = -3000; x < 4800; x += 900) { g.fillStyle = '#2B1A12'; g.fillRect(x, DESK + 60, 30, 900); }
}
function fioriPage(g, x, t) {   // the printed result: a Fiori list report on newsprint
  g.save(); lift(g, 22, 0.5); g.fillStyle = PAPER; rr(g, x - 380, -760, 760, 1080, 6); g.fill(); flat(g);
  g.fillStyle = '#E8DFCC'; g.fillRect(x - 380, -760, 760, 120); txt(g, 'Sales Orders (4)', x - 340, -700, 40, { color: INK, wt: 800 });
  g.fillStyle = '#FFFFFF'; rr(g, x - 340, -610, 420, 60, 8); g.fill(); g.strokeStyle = '#B9AE97'; g.lineWidth = 2; g.stroke(); txt(g, 'Customer:', x - 320, -580, 26, { color: '#6A6050', wt: 700 });
  g.fillStyle = VIO; rr(g, x + 100, -610, 140, 60, 8); g.fill(); txt(g, 'Go', x + 170, -580, 28, { color: INK, align: 'center', wt: 800 });
  ['Order', 'Customer', 'Net', 'Status'].forEach((h, i) => txt(g, h, x - 340 + [0, 150, 440, 600][i], -500, 24, { color: '#6A6050', wt: 800 }));
  ROWS.forEach((r, j) => { const y = -430 + j * 130; g.fillStyle = j % 2 ? '#EFE7D6' : PAPER; g.fillRect(x - 370, y - 50, 740, 120);
    txt(g, r[0], x - 340, y, 30, { color: INK, wt: 800, fam: 'JBMono' }); txt(g, r[1], x - 190, y, 28, { color: INK, wt: 700 }); txt(g, r[2], x + 100, y, 28, { color: INK, wt: 700, fam: 'JBMono' });
    g.fillStyle = CRIT[r[3]]; g.beginPath(); g.arc(x + 290, y, 22, 0, TAU); g.fill(); });
  g.restore();
}
function storySheet(g, x, t, spike) {   // the view source: 10 lines of SELECT drowned in 80 lines of layout; gets spiked
  const k = eio(clamp(spike)); g.save(); g.translate(x + k * 520, -330 + k * 520); g.rotate(-0.04 + k * 0.25); g.scale(1 - k * 0.45, 1 - k * 0.6); g.globalAlpha = 1 - seg(spike, 0.75, 1);
  lift(g, 18, 0.45); g.fillStyle = PAPER; rr(g, -330, -460, 660, 920, 4); g.fill(); flat(g);
  txt(g, 'ZC_SALESORDER  ·  the story', 0, -420, 26, { color: '#6A6050', align: 'center', wt: 800, ls: 2 });
  for (let i = 0; i < 26; i++) { const y = -370 + i * 32, data = i >= 3 && i <= 5; g.fillStyle = data ? INK : 'rgba(229,72,77,0.75)'; g.fillRect(-290, y, data ? 380 : 200 + ((i * 97) % 300), 12); }
  txt(g, 'select · 10 lines', 160, -270, 24, { color: INK, wt: 800 }); g.restore();
}
function spikeTool(g, x) { g.save(); g.fillStyle = '#20161C'; rr(g, x - 90, DESK - 40, 180, 40, 10); g.fill(); g.strokeStyle = '#B8B2AA'; g.lineWidth = 8; g.beginPath(); g.moveTo(x, DESK - 40); g.lineTo(x, DESK - 330); g.stroke(); g.restore(); }
function lightTable(g, x, t) {
  g.save(); lift(g, 16, 0.45); g.fillStyle = '#2E2430'; rr(g, x - 470, -60, 940, DESK + 60, 14); g.fill(); flat(g);
  const glow = g.createRadialGradient(x, -500, 50, x, -500, 700); glow.addColorStop(0, 'rgba(255,250,235,0.55)'); glow.addColorStop(1, 'rgba(255,250,235,0.05)');
  g.fillStyle = glow; rr(g, x - 440, -980, 880, 900, 10); g.fill(); g.strokeStyle = '#5A4A58'; g.lineWidth = 10; rr(g, x - 440, -980, 880, 900, 10); g.stroke(); g.restore();
}
const VIEWCODE = ['@Metadata.allowExtensions: true', 'define view entity ZC_SalesOrder', '  as select from ZI_SalesOrder {', '  key SalesOrder,', '      SoldToParty,', '      NetAmount,', '      Status }'];
const MDECODE = ['@Metadata.layer: #CUSTOMER', 'annotate view ZC_SalesOrder with {', '  @UI.lineItem: [{ position: 10 }]', '  @UI.selectionField: [{ position: 10 }]', '  SalesOrder;', '}'];
function codeSheet(g, x, y, lines, a, k, tint, hot) {   // paper or tracing sheet with code; k = slide-in
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const dx = (1 - eo(k)) * 900; g.translate(x + dx, y); g.rotate((1 - eo(k)) * 0.08);
  lift(g, 14 + (1 - k) * 20, 0.4); g.fillStyle = tint; rr(g, -400, -40, 800, lines.length * 54 + 70, 6); g.fill(); flat(g);
  lines.forEach((l, i) => txt(g, l, -370, 4 + i * 54, 27, { color: i === hot ? '#5B2DBF' : INK, wt: i === hot ? 800 : 600, fam: 'JBMono' })); g.restore();
}
// ───── screen-space pieces ─────
function press(g, lines, y0, size, t, t0, hot = []) {   // headline: letterpress type blocks slide into a composing stick, left to right
  const lh = size * 1.28;
  lines.forEach((l, i) => { const y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`; const tot = g.measureText(l).width; let x = CX - tot / 2; const words = l.split(' ');
    const inLine = words.map(w => w.replace(/[^\w]/g, '').toLowerCase()); let ci = 0;
    words.forEach((wd, j) => { const on = hot.includes(inLine[j]);
      for (const ch of wd + (j < words.length - 1 ? ' ' : '')) { const w = g.measureText(ch).width, s = t - (t0 + i * 0.22 + ci * 0.022); ci++;
        if (s > 0) { const k = eo(clamp(s / 0.22)); g.save(); g.translate((1 - k) * 260, -(1 - k) * 30); g.globalAlpha = k;
          if (ch !== ' ') { g.fillStyle = 'rgba(42,14,28,0.88)'; g.fillRect(x - 2, y - lh / 2 + 8, w + 4, lh - 16); txt(g, ch, x, y, size, { color: on ? VIO : PAPER, wt: 900 }); }
          g.restore(); }
        x += w; } });
    g.restore(); });
}
function pencilCircle(g, x, y, rx, ry, k) { if (k <= 0) return; g.save(); g.strokeStyle = RED; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.ellipse(x, y, rx, ry, -0.06, -0.4, -0.4 + eo(k) * TAU * 1.08); g.stroke(); g.restore(); }
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(42,14,28,0.93)'; rr(g, 50, 780, 980, 330, 20); g.fill(); g.strokeStyle = VIO; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 885 + i * 130, i ? 100 : 108, { color: i ? VIO : PAPER, align: 'center', wt: 900 }));
  pencilCircle(g, 300, 885, 150, 70, seg(t, 0.4, 1.1)); g.restore();
}
function proof(g, x, y, plain, term, a) {   // proof-correction margin note with a red caret
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 90;
  const k = eo(clamp(a * 1.5)); g.translate(x, y); g.scale(1, k);
  lift(g, 10, 0.4); g.fillStyle = PAPER; rr(g, -w / 2, -66, w, 132, 6); g.fill(); flat(g);
  g.strokeStyle = RED; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-w / 2 + 20, 40); g.lineTo(-w / 2 + 38, 10); g.lineTo(-w / 2 + 56, 40); g.stroke();
  txt(g, plain, 18, -14, 38, { color: INK, align: 'center', wt: 900 }); txt(g, term, 18, 34, 23, { color: '#7A2340', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function pressCounter(g, x, y, n, label, a) {
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#20161C'; rr(g, x - 260, y - 64, 520, 128, 12); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
  const v = String(Math.round(n)).padStart(2, '0'); [...v].forEach((d, i) => { g.fillStyle = PAPER; rr(g, x - 230 + i * 80, y - 48, 70, 96, 6); g.fill(); txt(g, d, x - 195 + i * 80, y + 2, 66, { color: RED, align: 'center', wt: 800, fam: 'JBMono' }); });
  txt(g, label, x - 50, y, 30, { color: PAPER, wt: 800 }); g.restore();
}
function spikedNote(g, t) {   // wrong answer: 'put it all in the view' note is spiked
  const a = at(C.s4 + 0.2, 0.4)(t); if (a <= 0) return; const k = eio(seg(t, C.spikeW, C.spikeW + 0.9));
  g.save(); g.globalAlpha = clamp(a * 2) * (1 - seg(k, 0.8, 1)); g.translate(CX, 1170 + k * 140); g.scale(1, 1 - k * 0.55); g.rotate(k * 0.12);
  lift(g, 10, 0.4); g.fillStyle = '#FFF1A8'; rr(g, -380, -80, 760, 160, 6); g.fill(); flat(g);
  txt(g, 'MOST PEOPLE', 0, -36, 24, { color: '#7A6420', align: 'center', wt: 900, ls: 3 }); txt(g, 'put every @UI line in the view', 0, 22, 40, { color: INK, align: 'center', wt: 900 });
  if (k > 0) { g.strokeStyle = '#B8B2AA'; g.lineWidth = 9; g.beginPath(); g.moveTo(0, 160); g.lineTo(0, -60 - k * 60); g.stroke(); } g.restore();
}
function versus(g, t) {
  const a = at(C.mdeW + 0.4, 0.5)(t); if (a <= 0) return;
  [[60, RED, 'ALL IN THE VIEW', ['data + layout mixed', 'move a column =', 'retest the model']], [560, GRN, 'EXTENSION', ['view = data only', 'layout on top', 'change it alone']]].forEach(([x, col, h, rows], i) => {
    const k = at(C.mdeW + 0.4 + i * 0.7, 0.5)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(0, (1 - eo(k)) * 60);
    g.fillStyle = 'rgba(42,14,28,0.93)'; rr(g, x, 1000, 460, 300, 14); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    txt(g, h, x + 230, 1045, 30, { color: col, align: 'center', wt: 900, ls: 2 }); rows.forEach((r, j) => txt(g, (i ? '✓ ' : '✗ ') + r, x + 30, 1110 + j * 60, 31, { color: PAPER, wt: 800 })); g.restore(); });
}
function annoCards(g, t) {   // fix: five annotations, each grows with its tiny page preview
  const items = [['headerInfo', 'names the object', C.hiW], ['lineItem', 'a column in the list', C.liW], ['selectionField', 'a filter on top', C.sfW], ['facet', 'builds the detail page', C.faW], ['criticality', '1 red · 2 yellow · 3 green', C.crW]];
  items.forEach(([a, b, w], i) => { const k = at(w, 0.45)(t); if (k <= 0) return; const y = 560 + i * 148; g.save(); g.globalAlpha = clamp(k * 2); g.translate(0, (1 - eo(k)) * -40);
    lift(g, 10, 0.4); g.fillStyle = PAPER; rr(g, 60, y, 960, 128, 8); g.fill(); flat(g); g.fillStyle = VIO; g.fillRect(60, y, 14, 128);
    txt(g, '@UI.' + a, 100, y + 44, 38, { color: '#4B22A8', wt: 800, fam: 'JBMono' }); txt(g, b, 100, y + 94, 30, { color: INK, wt: 800 });
    if (i === 4) [1, 2, 3].forEach((c, j) => { g.fillStyle = CRIT[c]; g.beginPath(); g.arc(860 + j * 54, y + 64, 20 * eo(clamp((k - j * 0.2) * 2)), 0, TAU); g.fill(); });
    g.restore(); });
  const cur = [C.hiW, C.liW, C.sfW, C.faW, C.crW].filter(w => t > w).length - 1; if (cur >= 0) pencilCircle(g, 300, 560 + cur * 148 + 44, 230, 40, seg(t, [C.hiW, C.liW, C.sfW, C.faW, C.crW][cur], [C.hiW, C.liW, C.sfW, C.faW, C.crW][cur] + 0.5));
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = VIO; rr(g, 50, 540, 980, 760, 20); g.fill(); flat(g); g.fillStyle = WINE; rr(g, 64, 554, 952, 732, 14); g.fill();
  txt(g, 'SENIOR BONUS', CX, 605, 30, { color: VIO, align: 'center', wt: 900, ls: 4 }); txt(g, 'Two layouts disagree?', CX, 670, 52, { color: PAPER, align: 'center', wt: 900 });
  const L = ['CORE', 'LOCALIZATION', 'INDUSTRY', 'PARTNER', 'CUSTOMER'];
  L.forEach((l, i) => { const kk = at(C.layW + i * 0.35, 0.4)(t); if (kk <= 0) return; const y = 1010 - i * 62, top = i === 4;
    g.save(); g.globalAlpha = clamp(kk * 2); g.translate((1 - eo(kk)) * 400, 0); g.fillStyle = top ? 'rgba(167,139,250,0.9)' : `rgba(244,238,226,${0.25 + i * 0.1})`; rr(g, 170 + i * 18, y, 740 - i * 36, 56, 6); g.fill();
    txt(g, l, CX, y + 29, 30, { color: top ? INK : PAPER, align: 'center', wt: 900, fam: 'JBMono' }); g.restore(); });
  if (t > C.layW + 1.6) txt(g, '↑ customer wins · core is weakest', CX, 1105, 30, { color: YEL, align: 'center', wt: 800 });
  const k2 = at(C.beatW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(63,196,122,0.15)'; rr(g, 110, 1150, 860, 110, 10); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    txt(g, 'any extension beats the view\'s own @UI', CX, 1205, 32, { color: PAPER, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: PAGE + 260, y: -260, dolly: -0.2, rot: -0.01 }], [C.s2, { x: PAGE, y: -260, dolly: -0.32 }, 'o'], [C.s3 - 0.1, { x: PAGE - 30, y: -260, dolly: -0.3 }, 'lin'],
    [C.s3 + 1.3, { x: REP, y: -120, dolly: -0.15, rot: 0.008 }, 'io'], [C.s4 - 0.1, { x: REP - 40, y: -120, dolly: -0.12 }, 'lin'],
    [C.s4 + 1.4, { x: STORY, y: -330, dolly: -0.3, rot: 0 }, 'io'], [C.s5 - 0.1, { x: STORY + 30, y: -360, dolly: -0.36 }, 'lin'],
    [C.s5 + 1.3, { x: LIGHT, y: -520, dolly: -0.28, rot: -0.006 }, 'i'], [C.s6 - 0.1, { x: LIGHT, y: -520, dolly: -0.3 }, 'lin'], [C.s7 - 0.1, { x: LIGHT + 20, y: -540, dolly: -0.2 }, 'lin'],
    [C.s7 + 1.2, { x: LIGHT, y: -1000, dolly: -0.4 }, 'io'], [C.s8 - 0.1, { x: LIGHT, y: -1000, dolly: -0.42 }, 'lin'], [C.end, { x: 800, y: -300, dolly: -1.3 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#16060F'); bg.addColorStop(1, WINE2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,226,180,0.13)' });
  layer(g, cam, 2.3, g2 => { for (let x = -5000; x < 7000; x += 420) { g2.fillStyle = '#250B18'; g2.fillRect(x, -1400, 300, 2200); g2.fillStyle = 'rgba(244,238,226,0.06)';
      for (let y = -1300; y < 700; y += 160) g2.fillRect(x + 30, y, 240, 100); } }, { dof: 0.4 });   // back wall: pinned page proofs
  layer(g, cam, 1, g2 => { deskTop(g2);
    fioriPage(g2, PAGE, t);
    actor(g2, REP - 220, DESK - 160, 1.25, t, 'intern', SEED() + 'fr', { pose: t > C.s3 && t < C.s3 + 3 ? 'shrug' : 'type', mood: t < C.s4 ? 'think' : 'shock', look: 1, talk: t > C.s3 && t < C.s3 + 2.6 });
    actor(g2, REP + 220, DESK - 160, 1.3, t, 'boss', SEED() + 'ed', { pose: t > C.s3 + 2.6 && t < C.s4 + 1 ? 'point' : 'cross', mood: 'smug', look: -1, talk: t > C.s3 + 2.6 && t < C.s4 });
    g2.fillStyle = PAPER; g2.fillRect(REP - 80, DESK - 70, 160, 70);   // typewriter-ish paper on the reporter desk
    spikeTool(g2, STORY + 520); storySheet(g2, STORY, t, seg(t, C.spikeW ?? 99, (C.spikeW ?? 99) + 1.0));
    lightTable(g2, LIGHT, t);
    codeSheet(g2, LIGHT, -900, VIEWCODE, at(C.s5 + 0.6)(t), at(C.s5 + 0.6, 0.6)(t), PAPER, t > C.allowW ? 0 : -1);
    codeSheet(g2, LIGHT, -480, MDECODE, at(C.mdeW - 0.2)(t), at(C.mdeW - 0.2, 0.7)(t), 'rgba(220,208,255,0.93)', t > C.mdeW + 0.4 ? 1 : -1);
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = -3000; x < 6000; x += 1500) { rr(g2, x, -1800, 90, 2600, 20); g2.fill(); } }, { dof: 1 });   // near pillars
  // ───── screen layer ─────
  bigLine(g, 'Zero UI lines. | Same Fiori app.', t);
  if (t < 2.0) {}
  else if (t < C.s3) press(g, ['Bonus: who wins when', 'two layouts disagree'], 360, 60, t, Math.max(2.0, C.s2), ['wins']);
  else if (t < C.s4) { press(g, ['Where did the', 'columns come from?'], 360, 70, t, C.s3, ['columns']);
    proof(g, CX, 1220, 'Reporter = data · layout desk = page', 'the view vs where things go', at(C.newsW)(t)); }
  else if (t < C.s5) { press(g, ['10 lines of select,', '80 lines of layout'], 360, 66, t, C.s4, ['80']); spikedNote(g, t);
    pressCounter(g, CX, 1000, lerp(0, 80, seg(t, C.s4 + 0.5, C.s4 + 3)), 'layout lines', at(C.s4 + 0.4)(t)); }
  else if (t < C.s6) { press(g, ['Split the jobs'], 380, 84, t, C.s5, ['split']);
    proof(g, CX, 548, 'Layout in its own file, on top', 'metadata extension · annotate view', at(C.mdeW)(t)); versus(g, t); }
  else if (t < C.s7) { press(g, ['Five lines', 'build the page'], 360, 70, t, C.s6, ['five']); annoCards(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.75 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = WINE; g.fillRect(0, 560, W, 760); g.restore(); press(g, ['Data in the view,', 'layout in the extension'], 360, 60, t, C.s8, ['layout']);
    proof(g, CX, 1000, 'Comment ANNOTATION', 'free CDS annotations cheat sheet in your DMs', at(C.cmW - 0.1)(t));
    followChip(g, 1225, 'Day 20 · follow for Day 21 at 10', at(C.flW - 0.1)(t), { bg: PAPER, fg: INK, icon: VIO, px: 32 }); }
  seriesTag(g, 'CDS & RAP MASTERY · DAY 20', { bg: 'rgba(42,14,28,0.88)', fg: PAPER, dot: VIO, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: VIO, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.newsW = Math.max(s.t0 + 2.0, K(s, 'newspaper', 0.5)); return [['pop', s.t0 + 0.1], ['tick', C.newsW]]; }),
  break: S(4, s => { C.spikeW = Math.max(s.t0 + 3.2, K(s, 'change', 0.6)); return [['tick', s.t0 + 0.5], ['error', C.spikeW]]; }),
  term: S(5, s => { C.mdeW = Math.max(s.t0 + 2.4, K(s, 'separate', 0.4)); C.allowW = Math.max(C.mdeW + 1.5, K(s, 'allow', 0.8, C.mdeW)); return [['snap', s.t0 + 0.6], ['land', C.mdeW], ['tick', C.allowW]]; }),
  fix: S(6, s => { C.hiW = Math.max(s.t0 + 1.0, K(s, 'header', 0.15)); C.liW = Math.max(C.hiW + 1.0, K(s, 'line', 0.3, C.hiW)); C.sfW = Math.max(C.liW + 1.0, K(s, 'selection', 0.45, C.liW));
    C.faW = Math.max(C.sfW + 1.0, K(s, 'facet', 0.6, C.sfW)); C.crW = Math.max(C.faW + 1.0, K(s, 'criticality', 0.72, C.faW)); return [['tick', C.hiW], ['tick', C.liW], ['tick', C.sfW], ['tick', C.faW], ['land', C.crW]]; }),
  bonus: S(7, s => { C.layW = Math.max(s.t0 + 1.2, K(s, 'core', 0.3)); C.beatW = Math.max(C.layW + 2.4, K(s, 'beats', 0.75, C.layW)); return [['land', s.t0 + 0.1], ['tick', C.layW], ['tick', C.beatW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'day', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
