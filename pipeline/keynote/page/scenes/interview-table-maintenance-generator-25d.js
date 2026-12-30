// SAP Interview Questions #34: what is a table maintenance generator? (cinematic engine, 31 Dec 2026)
// CREATIVE DIRECTION: "The scoreboard at a local cricket ground". The Z table is the floodlit scoreboard; without a
// control box every change means calling the electrician up the ladder (developer, ticket, transport). The TMG is the
// scorer's control box built once: the authorization group is the key on his lanyard, the function group the cabinet
// behind the board, one step = one panel of numbers, two step = the batting list where a tap opens one batsman's card.
// One night ground, the camera tilts and travels: BOARD -> BOUNDARY (interviewer) -> LADDER -> HUT (control box) -> LIST.
// Motion: headline = SCOREBOARD PLATES flip on a horizontal axis; wrong = the 'It's just SM30' card is BOWLED and
// cartwheels away; entrance = FLOODLIGHTS switch on and objects fade up under the beam; emphasis = a magenta FLOODLIGHT
// CONE; labels = white BOUNDARY-BOARD signs on two chains; numbers = scoreboard RUN COUNTER digits roll.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const NIGHTG = '#071A12', GRASS = '#0F3324', GRASS2 = '#14432F', MAG = '#FF5FA2', CHALK = '#F3F7EE', GOLD = '#FFD23F', RED = '#FF4F4F', BLK = '#0A0C0B', GRN = '#5BE38E';
const C = {}, TAU = Math.PI * 2;
const GR = 420, BOARD = 0, LADDER = 420, BOUND = -1500, HUT = 1500, LIST = 2750;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'cric';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const ROWS = [['1000', 'PUNE', '4.50'], ['1100', 'NASIK', '4.80'], ['1200', 'SURAT', '5.10']];

function ground(g, t) {
  g.fillStyle = GRASS; g.fillRect(-3400, GR, 8200, 1600);
  for (let x = -3400; x < 4800; x += 300) { g.fillStyle = (x / 300) % 2 ? GRASS2 : GRASS; g.fillRect(x, GR, 300, 1600); }   // mowing stripes
  g.strokeStyle = 'rgba(243,247,238,0.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-3400, GR + 120); g.quadraticCurveTo(700, GR + 40, 4800, GR + 120); g.stroke();   // boundary rope
  for (let x = -3200; x < 4800; x += 1300) { g.fillStyle = '#1B1F1D'; g.fillRect(x, -1500, 26, GR + 1500); g.fillStyle = '#2A302D'; rr(g, x - 110, -1600, 246, 110, 8); g.fill();   // floodlight towers
    for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(255,250,220,0.95)'; g.beginPath(); g.arc(x - 80 + k * 38, -1545, 14, 0, TAU); g.fill(); } }
}
function scoreboard(g, x, t, newRow) {
  g.save(); g.fillStyle = '#202523'; g.fillRect(x - 30, -200, 60, GR + 200); lift(g, 18, 0.5); g.fillStyle = BLK; rr(g, x - 340, -1080, 680, 900, 10); g.fill(); flat(g);
  g.strokeStyle = '#2E3532'; g.lineWidth = 8; rr(g, x - 340, -1080, 680, 900, 10); g.stroke();
  txt(g, 'Z_PLANT_RATES', x, -1020, 44, { color: GOLD, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'your Z table', x, -970, 26, { color: 'rgba(243,247,238,0.6)', align: 'center', wt: 800 });
  ['PLANT', 'CITY', 'RATE'].forEach((h, i) => txt(g, h, x - 280 + i * 200, -900, 26, { color: MAG, wt: 900, ls: 3 }));
  const rows = newRow > 0 ? ROWS.concat([['1300', 'INDORE', '4.95']]) : ROWS;
  rows.forEach((r, j) => { const a = j === 3 ? clamp(newRow * 2) : 1; g.save(); g.globalAlpha = a; r.forEach((c, i) => { g.fillStyle = '#151A18'; rr(g, x - 290 + i * 200, -860 + j * 150, 180, 110, 6); g.fill(); txt(g, c, x - 200 + i * 200, -805 + j * 150, i === 1 ? 34 : 46, { color: j === 3 ? GRN : CHALK, align: 'center', wt: 800, fam: 'JBMono' }); }); g.restore(); });
  g.restore();
}
function ladder(g, x, fold) {
  if (fold >= 1) return; g.save(); g.translate(x, GR); g.rotate(-0.18 - fold * 1.3); g.globalAlpha = 1 - fold; g.strokeStyle = '#B98B4E'; g.lineWidth = 12;
  g.beginPath(); g.moveTo(-60, 0); g.lineTo(-60, -1000); g.moveTo(60, 0); g.lineTo(60, -1000); g.stroke(); g.lineWidth = 8; for (let y = -80; y > -1000; y -= 110) { g.beginPath(); g.moveTo(-60, y); g.lineTo(60, y); g.stroke(); } g.restore();
}
function hut(g, x, t, lit) {
  g.save(); lift(g, 14, 0.45); g.fillStyle = '#5A3A22'; g.fillRect(x - 420, -420, 840, GR + 420); flat(g); g.fillStyle = '#3E2716'; g.beginPath(); g.moveTo(x - 480, -420); g.lineTo(x, -620); g.lineTo(x + 480, -420); g.fill();
  txt(g, 'SCORER', x, -350, 36, { color: CHALK, align: 'center', wt: 900, ls: 8 });
  g.fillStyle = '#2B3330'; rr(g, x - 260, -250, 520, 380, 14); g.fill(); g.fillStyle = lit ? '#0D2A1E' : '#111'; rr(g, x - 230, -220, 460, 230, 8); g.fill();   // control box
  if (lit) { txt(g, 'SM30', x, -170, 40, { color: GRN, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'Maintain: Z_PLANT_RATES', x, -110, 26, { color: CHALK, align: 'center', wt: 800, fam: 'JBMono' });
    g.fillStyle = MAG; rr(g, x - 120, -70, 240, 50, 8); g.fill(); txt(g, 'New Entries', x, -45, 26, { color: BLK, align: 'center', wt: 900 }); }
  for (let k = 0; k < 4; k++) { g.fillStyle = lit && (Math.floor(t * 3) + k) % 2 ? GRN : '#3A4440'; g.beginPath(); g.arc(x - 150 + k * 100, 70, 18, 0, TAU); g.fill(); }
  g.restore();
}
function listBoard(g, x, t, open) {   // two step: list -> detail card
  g.save(); lift(g, 14, 0.45); g.fillStyle = BLK; rr(g, x - 330, -900, 660, 820, 10); g.fill(); flat(g);
  txt(g, 'TWO STEP', x, -840, 34, { color: MAG, align: 'center', wt: 900, ls: 4 });
  ROWS.forEach((r, j) => { g.fillStyle = j === 1 && open > 0 ? 'rgba(255,95,162,0.25)' : '#151A18'; rr(g, x - 290, -780 + j * 110, 580, 90, 6); g.fill(); txt(g, r[0] + '  ' + r[1], x - 260, -735 + j * 110, 34, { color: CHALK, wt: 800, fam: 'JBMono' }); });
  if (open > 0) { g.save(); g.globalAlpha = clamp(open * 2); const k = back(clamp(open), 1.4); g.translate(x, -260); g.scale(k, k); g.fillStyle = CHALK; rr(g, -260, -150, 520, 300, 12); g.fill();
    txt(g, 'detail: plant 1100', 0, -100, 30, { color: BLK, align: 'center', wt: 900 }); ['city   NASIK', 'rate   4.80', 'valid  01.01.2027'].forEach((s, i) => txt(g, s, -220, -40 + i * 56, 28, { color: BLK, wt: 700, fam: 'JBMono' })); g.restore(); }
  g.restore();
}
// ───── screen-space pieces ─────
function flip(g, lines, y0, size, t, t0, hot = []) {   // headline: each word is a black scoreboard plate that flips on a horizontal axis
  const lh = size * 1.3;
  lines.forEach((l, i) => { const y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`; const words = l.split(' '), sp = g.measureText(' ').width, tot = g.measureText(l).width + (words.length - 1) * 18;
    let x = CX - tot / 2; words.forEach((wd, j) => { const w = g.measureText(wd).width, s = t - (t0 + i * 0.25 + j * 0.09); if (s < 0) { x += w + sp + 18; return; }
      const k = clamp(s / 0.35), sy = Math.abs(Math.cos((1 - k) * Math.PI)); const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase());
      g.save(); g.translate(x + w / 2, y); g.scale(1, Math.max(0.02, sy)); g.fillStyle = BLK; rr(g, -w / 2 - 14, -lh / 2 + 6, w + 28, lh - 12, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(-w / 2 - 14, -1, w + 28, 2);
      if (k > 0.5) txt(g, wd, 0, 0, size, { color: on ? MAG : CHALK, align: 'center', wt: 900 }); g.restore(); x += w + sp + 18; });
    g.restore(); });
}
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(7,26,18,0.9)'; rr(g, 50, 790, 980, 310, 22); g.fill(); g.strokeStyle = MAG; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 885 + i * 125, i ? 116 : 92, { color: i ? MAG : CHALK, align: 'center', wt: 900 })); g.restore();
}
function sign(g, x, y, plain, term, a, t) {   // white boundary-board sign swinging down on two chains
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = eo(clamp(a * 1.4)), sw = Math.sin(seg(a, 0, 1) * 10) * 0.05 * (1 - seg(a, 0, 1));
  g.font = '900 38px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 90; g.translate(x, y - 160 * (1 - k)); g.rotate(sw);
  g.strokeStyle = '#9AA39E'; g.lineWidth = 4; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(-w / 2 + 40, -64); g.lineTo(-w / 2 + 70, -200); g.moveTo(w / 2 - 40, -64); g.lineTo(w / 2 - 70, -200); g.stroke(); g.setLineDash([]);
  lift(g, 10, 0.45); g.fillStyle = CHALK; rr(g, -w / 2, -64, w, 128, 8); g.fill(); flat(g); g.fillStyle = MAG; g.fillRect(-w / 2, -64, w, 10);
  txt(g, plain, 0, -12, 38, { color: BLK, align: 'center', wt: 900 }); txt(g, term, 0, 34, 23, { color: '#8A1E52', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function counter(g, x, y, n, label, col, a) {   // scoreboard run counter
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = BLK; rr(g, x - 240, y - 66, 480, 132, 10); g.fill(); g.strokeStyle = '#2E3532'; g.lineWidth = 6; g.stroke();
  const v = String(Math.round(n)).padStart(2, '0'); [...v].forEach((d, i) => { g.fillStyle = '#151A18'; rr(g, x - 210 + i * 86, y - 52, 76, 104, 6); g.fill(); txt(g, d, x - 172 + i * 86, y + 2, 76, { color: col, align: 'center', wt: 800, fam: 'JBMono' }); });
  txt(g, label, x - 20, y, 30, { color: CHALK, wt: 800 }); g.restore();
}
function cone(g, x, y, w, k) { if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2) * 0.9; g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(x, y - 500, x, y); gr.addColorStop(0, 'rgba(255,95,162,0)'); gr.addColorStop(1, 'rgba(255,95,162,0.28)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - 30, y - 500); g.lineTo(x + 30, y - 500); g.lineTo(x + w / 2, y + 30); g.lineTo(x - w / 2, y + 30); g.fill(); g.restore(); }
function wrongCard(g, a, hit, t) {   // 'It's just SM30.' card bowled by a ball, cartwheels away
  if (a <= 0) return; const fly = eo(clamp(hit)); g.save(); g.globalAlpha = clamp(a * 3) * (1 - seg(hit, 0.7, 1));
  g.translate(CX + fly * 700, 1090 - Math.sin(fly * Math.PI) * 300); g.rotate(fly * 5);
  lift(g, 10, 0.4); g.fillStyle = '#FFF4C2'; rr(g, -360, -100, 720, 200, 8); g.fill(); flat(g);
  txt(g, 'MOST FRESHERS SAY', 0, -45, 26, { color: '#7A6420', align: 'center', wt: 900, ls: 3 }); txt(g, '"It\'s just SM30."', 0, 22, 56, { color: BLK, align: 'center', wt: 900 }); g.restore();
  if (hit > 0 && hit < 0.5) { const bx = lerp(-60, CX - 330, clamp(hit * 2)); g.save(); g.fillStyle = '#C8202A'; g.beginPath(); g.arc(bx, 1090, 26, 0, TAU); g.fill(); g.strokeStyle = CHALK; g.lineWidth = 3; g.beginPath(); g.arc(bx, 1090, 18, -0.6, 0.6); g.stroke(); g.restore(); }
}
function versus(g, a, t) {   // without vs with
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2);
  [[60, RED, 'WITHOUT', ['developer', 'ticket', 'transport', 'every row']], [560, GRN, 'WITH TMG', ['business user', 'SM30', 'no code', 'done']]].forEach(([x, col, h, rows], i) => {
    const k = at((C.tmgW ?? 99) + i * 0.7, 0.5)(t) || (i === 0 ? 1 : 0); if (k <= 0) return; g.save(); g.globalAlpha *= clamp(k * 2);
    g.fillStyle = 'rgba(7,26,18,0.92)'; rr(g, x, 880, 460, 400, 16); g.fill(); g.strokeStyle = col; g.lineWidth = 5; g.stroke();
    txt(g, h, x + 230, 930, 34, { color: col, align: 'center', wt: 900, ls: 3 }); rows.forEach((r, j) => txt(g, (i ? '✓ ' : '✗ ') + r, x + 40, 1000 + j * 66, 34, { color: CHALK, wt: 800 })); g.restore(); });
  g.restore();
}
function choices(g, t) {   // fix: the three choices grow one at a time
  const items = [['1', 'Authorization group', 'the key to the box', C.authW], ['2', 'Function group', 'where the screens live', C.fgW], ['3', 'One step  or  two step', 'one list  ·  list + detail screen', C.stepW]];
  items.forEach(([n, a, b, w], i) => { const k = at(w, 0.5)(t); if (k <= 0) return; const y = 560 + i * 200; g.save(); g.globalAlpha = clamp(k * 2); g.translate((1 - eo(k)) * -200, 0);
    lift(g, 12, 0.45); g.fillStyle = 'rgba(7,26,18,0.92)'; rr(g, 60, y, 960, 170, 14); g.fill(); flat(g); g.strokeStyle = MAG; g.lineWidth = 3; rr(g, 60, y, 960, 170, 14); g.stroke();
    g.fillStyle = BLK; rr(g, 90, y + 30, 110, 110, 8); g.fill(); txt(g, n, 145, y + 88, 76, { color: GOLD, align: 'center', wt: 800, fam: 'JBMono' });
    txt(g, a, 230, y + 62, 42, { color: CHALK, wt: 900 }); txt(g, b, 230, y + 118, 30, { color: MAG, wt: 800 }); g.restore(); });
  cone(g, 540, 560 + 2 * 200 + 85, 980, at(C.twoW, 0.5)(t) * (1 - at(C.twoW + 2.5)(t)));
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = MAG; rr(g, 50, 540, 980, 740, 22); g.fill(); flat(g); g.fillStyle = '#0A1F16'; rr(g, 64, 554, 952, 712, 16); g.fill();
  txt(g, 'INTERVIEW BONUS', CX, 610, 32, { color: MAG, align: 'center', wt: 900, ls: 4 }); txt(g, 'TMG events', CX, 680, 54, { color: CHALK, align: 'center', wt: 900 });
  const a1 = at(C.ev5W, 0.5)(t), a2 = at(C.ev1W, 0.5)(t);
  if (a1 > 0) { g.save(); g.globalAlpha = clamp(a1 * 2); g.fillStyle = BLK; rr(g, 110, 740, 860, 270, 12); g.fill();
    txt(g, '05  new entry', 140, 785, 32, { color: GOLD, wt: 900, fam: 'JBMono' });
    ['FORM on_new_entry.', '  zplant_rates-ernam = sy-uname.', '  zplant_rates-erdat = sy-datum.', 'ENDFORM.'].forEach((l, i) => txt(g, l, 140, 840 + i * 44, 27, { color: i % 3 ? CHALK : MAG, wt: 700, fam: 'JBMono' })); g.restore(); }
  if (a2 > 0) { g.save(); g.globalAlpha = clamp(a2 * 2); g.fillStyle = 'rgba(91,227,142,0.12)'; rr(g, 110, 1040, 860, 170, 12); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    txt(g, '01  before saving', 140, 1090, 32, { color: GRN, wt: 900, fam: 'JBMono' }); txt(g, 'your last checks before the database', 140, 1150, 30, { color: CHALK, wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: BOARD, y: 0, dolly: -0.4, rot: 0.014 }], [C.s2, { x: BOARD, y: -560, dolly: -0.25, rot: 0 }, 'o'], [C.s3 - 0.1, { x: BOARD + 30, y: -560, dolly: -0.23 }, 'lin'],
    [C.s3 + 1.3, { x: BOUND, y: -60, dolly: -0.12, rot: -0.009 }, 'io'], [C.s4 - 0.1, { x: BOUND + 40, y: -60, dolly: -0.1 }, 'lin'],
    [C.s4 + 1.2, { x: LADDER - 100, y: -100, dolly: -0.3, rot: 0 }, 'io'], [C.s5 - 0.1, { x: LADDER - 100, y: -420, dolly: -0.2 }, 'io'],
    [C.s5 + 1.3, { x: HUT, y: -140, dolly: -0.25, rot: 0.007 }, 'i'], [C.s6 - 0.1, { x: HUT, y: -150, dolly: -0.22, rot: 0 }, 'lin'], [C.s7 - 0.1, { x: HUT + 20, y: -150, dolly: -0.12 }, 'lin'],
    [C.s7 + 1.3, { x: LIST, y: -450, dolly: -0.25 }, 'io'], [C.s8 - 0.1, { x: LIST, y: -450, dolly: -0.25 }, 'lin'], [C.end, { x: 1200, y: -300, dolly: -1.2 }, 'io']];
  const cam = camAt(keys, t); cam.y += 120;
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#030806'); sky.addColorStop(1, NIGHTG); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 200, y: 200, r: 1500, warm: 'rgba(255,250,220,0.10)' });
  layer(g, cam, 2.4, g2 => { g2.fillStyle = '#0B140F'; for (let x = -5000; x < 6000; x += 140) { const h = 120 + ((x * 31) % 90 + 90) % 90; g2.fillRect(x, 300 - h, 120, h + 1000); }
    for (let i = 0; i < 80; i++) { g2.fillStyle = ['#FF5FA2', '#FFD23F', '#7CB8FF', '#F3F7EE'][i % 4]; g2.globalAlpha = 0.35; g2.beginPath(); g2.arc(-4800 + i * 130, 220 - (i * 37) % 60, 10, 0, TAU); g2.fill(); } g2.globalAlpha = 1; }, { dof: 0.4 });   // the stand + spectators
  layer(g, cam, 1, g2 => { ground(g2, t);
    scoreboard(g2, BOARD, t, at(C.addW, 0.6)(t));
    const fold = at(C.s5 + 0.6, 0.9)(t); ladder(g2, LADDER, fold);
    if (fold < 1) { const climb = seg(t, C.s4 + 1.4, C.s5 - 0.4); actor(g2, LADDER - 30 + Math.sin(t * 8) * 4 * (climb > 0 && climb < 1), GR - 160 - climb * 620, 1.15, t, 'warehouse', SEED() + 'elec', { pose: 'point', mood: 'sweat', look: -1, alpha: 1 - fold }); }
    hut(g2, HUT, t, t > C.s5 + 1.0); listBoard(g2, LIST, t, at(C.twoW ?? 99, 0.6)(t) || (t > C.s7 ? 1 : 0));
    actor(g2, HUT + 300, GR - 160, 1.2, t, 'staff', SEED() + 'scorer', { pose: t > C.s6 ? 'type' : 'wave', mood: 'happy', look: -1 });
    actor(g2, BOUND - 220, GR - 160, 1.3, t, 'boss', SEED() + 'iv', { pose: t > C.s3 && t < C.s3 + 2 ? 'point' : 'cross', mood: 'smug', look: 1, talk: t < 3.5 });
    actor(g2, BOUND + 200, GR - 160, 1.25, t, 'intern', SEED() + 'fr', { pose: t > (C.doorW ?? 99) ? 'facepalm' : 'shrug', mood: t > (C.doorW ?? 99) ? 'sweat' : 'happy', look: -1, talk: t > C.s3 && t < (C.doorW ?? 99) });
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(243,247,238,0.05)'; for (let x = -3000; x < 5000; x += 700) { g2.beginPath(); g2.moveTo(x, -2000); g2.lineTo(x + 140, -2000); g2.lineTo(x + 500, 1400); g2.lineTo(x - 360, 1400); g2.fill(); } }, { dof: 0.9 });   // floodlight beams, near
  // ───── screen layer ─────
  bigLine(g, '"It\'s just SM30." | Wrong.', t);
  if (t < 2.0) {}
  else if (t < C.s3) flip(g, ['Bonus: the next', 'follow-up question'], 360, 64, t, Math.max(2.0, C.s2), ['follow']);
  else if (t < C.s4) { flip(g, ['SM30 is only', 'the door'], 360, 76, t, C.s3, ['door']); wrongCard(g, 1, seg(t, C.doorW, C.doorW + 1.2), t);
    sign(g, CX, 1235, 'Your Z table = the scoreboard', 'who may change it, and how?', at(C.boardW)(t), t); }
  else if (t < C.s5) { flip(g, ['Every change =', 'call the electrician'], 360, 64, t, C.s4, ['electrician']);
    counter(g, CX, 1235, lerp(0, 47, seg(t, C.devW, C.devW + 3)), 'tickets this year', RED, at(C.devW - 0.2)(t)); }
  else if (t < C.s6) { flip(g, ['Build the', 'control box once'], 360, 72, t, C.s5, ['once']); versus(g, at(C.s5 + 0.6)(t), t);
    sign(g, CX, 760, 'Screens generated for you', 'table maintenance generator · SE11 → SM30', at(C.addW - 0.3)(t), t); }
  else if (t < C.s7) { flip(g, ['You pick', 'three things'], 360, 72, t, C.s6, ['three']); choices(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.72 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = NIGHTG; g.fillRect(0, 560, W, 760); g.restore(); flip(g, ['Generated screens,', 'one key, 1 or 2 steps'], 360, 62, t, C.s8, ['generated']);
    sign(g, CX, 1000, 'Comment SE11', 'free SE11 preview in your DMs', at(C.cmW - 0.1)(t), t);
    followChip(g, 1225, 'Question 34 of 100 · follow for #35', at(C.flW - 0.1)(t), { bg: CHALK, fg: BLK, icon: MAG, px: 31 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #34', { bg: 'rgba(7,26,18,0.85)', fg: CHALK, dot: MAG, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'INTERVIEW BONUS', { bg: MAG, fg: BLK, lock: BLK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.doorW = Math.max(s.t0 + 1.6, K(s, 'door', 0.45)); C.boardW = Math.max(C.doorW + 1.2, K(s, 'scoreboard', 0.8, C.doorW)); return [['pop', s.t0 + 0.1], ['snap', C.doorW], ['tick', C.boardW]]; }),
  break: S(4, s => { C.devW = Math.max(s.t0 + 2.4, K(s, 'developer', 0.6)); return [['tick', s.t0 + 0.5], ['error', C.devW]]; }),
  term: S(5, s => { C.tmgW = Math.max(s.t0 + 1.4, K(s, 'screens', 0.3)); C.addW = Math.max(C.tmgW + 2.0, K(s, 'called', 0.65, C.tmgW)); return [['snap', s.t0 + 0.6], ['land', C.tmgW], ['tick', C.addW]]; }),
  fix: S(6, s => { C.authW = Math.max(s.t0 + 0.8, K(s, 'authorization', 0.15)); C.fgW = Math.max(C.authW + 1.4, K(s, 'function', 0.4, C.authW)); C.stepW = Math.max(C.fgW + 1.4, K(s, 'one', 0.6, C.fgW + 0.5)); C.twoW = Math.max(C.stepW + 1.5, K(s, 'list', 0.8, C.stepW + 1)); return [['tick', C.authW], ['tick', C.fgW], ['tick', C.stepW], ['land', C.twoW]]; }),
  bonus: S(7, s => { C.ev5W = Math.min(s.t0 + 2.0, Math.max(s.t0 + 1.0, K(s, 'event', 0.3))); C.ev1W = Math.max(C.ev5W + 1.8, K(s, 'before', 0.75, C.ev5W)); return [['land', s.t0 + 0.1], ['tick', C.ev5W], ['tick', C.ev1W]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
