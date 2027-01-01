// Interview #38: CLEAR vs REFRESH vs FREE (cinematic engine, 2 Jan 2027)
// CREATIVE DIRECTION: "The hotel at midnight". An internal table = a hotel room, its rows = the guests' suitcases.
// CLEAR = housekeeping empties the room and you keep the key (a small first block of memory, ready to refill);
// REFRESH = the old wing's word for emptying the room (obsolete); FREE = check out, the key and the room go back
// (all memory released). The header-line trap = the door card hung outside with the SAME room number: CLEAR itab only
// wipes the door card, the suitcases stay inside.
// One long hotel corridor in midnight blue, the camera ZOOMS and travels: RECEPTION board (plant 2's report full of
// plant 1's rows) -> DESK (interviewer + candidate) -> ROOM 204 (door card vs suitcases) -> KEY RACK (the three
// statements) -> up to the OLD WING sign (REFRESH on header-line tables) -> pull back.
// Motion: headline = SPLIT-FLAP board letters flip through random letters before landing; wrong = the 'CLEAR is broken'
// card drops through a LAUNDRY-CHUTE trapdoor; entrance = cards revealed by ELEVATOR DOORS sliding apart; emphasis = a
// blinking yellow ROOM-NUMBER light frame; labels = hotel KEYCARDS with a magnetic stripe; numbers = an ELEVATOR
// floor indicator counts rows 120 -> 240.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip, bioLine } from './_series.js';
const { cue } = H_;
const NAVY = '#0A1230', NAVY2 = '#162251', YEL = '#FFD23F', CREAM = '#F5F1E6', INK = '#121629', RED = '#E5484D', GRN = '#3FC47A', CARPET = '#5A1E2E', WOODC = '#6B4A35';
const C = {}, TAU = Math.PI * 2;
const FLOOR = 400, REC = 0, DESK = -1500, ROOM = 1500, KEYS = 3000;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'hotel';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));
const RND = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

// ───── world ─────
function corridor(g) {
  g.fillStyle = CARPET; g.fillRect(-3600, FLOOR, 9200, 1500); g.fillStyle = 'rgba(255,210,63,0.08)'; for (let x = -3600; x < 5600; x += 160) { g.beginPath(); g.moveTo(x, FLOOR); g.lineTo(x + 80, FLOOR + 80); g.lineTo(x + 160, FLOOR); g.fill(); }
  g.fillStyle = WOODC; g.fillRect(-3600, FLOOR - 30, 9200, 30);
}
function wall(g) { g.fillStyle = '#1A2450'; g.fillRect(-5600, -1700, 13400, 2100); for (let x = -5600; x < 7800; x += 600) { g.fillStyle = 'rgba(255,210,63,0.16)'; g.beginPath(); g.moveTo(x + 250, -700); g.lineTo(x + 350, -700); g.lineTo(x + 420, -450); g.lineTo(x + 180, -450); g.fill(); g.fillStyle = '#C9A246'; g.fillRect(x + 280, -760, 40, 60); } }
function board(g, x, t) {   // reception board: plant 2's report with plant 1's rows still inside
  g.save(); lift(g, 18, 0.5); g.fillStyle = '#10163A'; rr(g, x - 420, -860, 840, 940, 14); g.fill(); flat(g); g.strokeStyle = YEL; g.lineWidth = 4; rr(g, x - 420, -860, 840, 940, 14); g.stroke();
  txt(g, 'STOCK REPORT · PLANT 2', x, -800, 36, { color: YEL, align: 'center', wt: 900, fam: 'JBMono' });
  [['1000', 'Pune', 1], ['1000', 'Pune', 1], ['1000', 'Pune', 1], ['2000', 'Chennai', 0], ['2000', 'Chennai', 0]].forEach(([p, c, bad], j) => { const y = -700 + j * 135;
    g.fillStyle = bad ? 'rgba(229,72,77,0.22)' : 'rgba(245,241,230,0.08)'; rr(g, x - 390, y - 52, 780, 110, 8); g.fill();
    txt(g, p, x - 360, y + 4, 38, { color: bad ? RED : CREAM, wt: 800, fam: 'JBMono' }); txt(g, c, x - 160, y + 4, 38, { color: bad ? RED : CREAM, wt: 800 }); if (bad) txt(g, '✗ last run', x + 360, y + 4, 30, { color: RED, align: 'right', wt: 900 }); });
  g.restore();
}
function door(g, x, t) {   // room 204: the door card (header line) and the suitcases inside (rows)
  g.save(); lift(g, 16, 0.45); g.fillStyle = WOODC; rr(g, x - 520, -720, 440, FLOOR + 720, 8); g.fill(); flat(g);
  g.fillStyle = '#C9A246'; g.beginPath(); g.arc(x - 130, -160, 20, 0, TAU); g.fill(); txt(g, '204', x - 300, -640, 60, { color: YEL, align: 'center', wt: 900, fam: 'JBMono' });
  const wipe = at(C.cardW, 0.5)(t); g.fillStyle = CREAM; rr(g, x - 400, -480, 200, 240, 10); g.fill(); g.strokeStyle = '#C9A246'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 300, -520); g.lineTo(x - 300, -480); g.stroke();
  if (wipe < 1) { g.save(); g.globalAlpha = 1 - wipe; txt(g, 'itab', x - 300, -400, 34, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'Pune 1000', x - 300, -340, 26, { color: INK, align: 'center', wt: 800 }); g.restore(); }
  else txt(g, '(empty)', x - 300, -370, 28, { color: '#8A8070', align: 'center', wt: 800 });
  g.fillStyle = '#20295C'; rr(g, x - 40, -720, 580, FLOOR + 720, 8); g.fill();   // room interior
  const bags = 6, gone = at(C.bodyW, 0.8)(t);
  for (let i = 0; i < bags; i++) { const bx = x + 20 + (i % 3) * 170, by = FLOOR - 180 - Math.floor(i / 3) * 210; g.save(); g.globalAlpha = 1 - clamp(gone * 1.5 - i * 0.1);
    lift(g, 10, 0.4); g.fillStyle = ['#E0A53A', '#5A8BD8', '#C2503F'][i % 3]; rr(g, bx, by, 150, 180, 16); g.fill(); flat(g); g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, bx + 50, by - 24, 50, 30, 8); g.fill();
    txt(g, 'row', bx + 75, by + 90, 26, { color: INK, align: 'center', wt: 900 }); g.restore(); }
  g.restore();
}
function keyRack(g, x, t) {
  g.save(); lift(g, 16, 0.45); g.fillStyle = WOODC; rr(g, x - 480, -820, 960, 520, 14); g.fill(); flat(g);
  [['CLEAR', 'keeps a key', YEL], ['REFRESH', 'old wing', '#8A8FA8'], ['FREE', 'key returned', GRN]].forEach(([l, s, col], i) => { const kx = x - 320 + i * 320;
    g.fillStyle = '#C9A246'; g.beginPath(); g.arc(kx, -740, 14, 0, TAU); g.fill(); g.fillStyle = col; rr(g, kx - 120, -700, 240, 300, 14); g.fill();
    txt(g, l, kx, -620, l.length > 5 ? 38 : 46, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, s, kx, -520, 28, { color: INK, align: 'center', wt: 800 }); });
  g.restore();
}

// ───── screen space ─────
function flap(g, lines, y0, size, t, t0, hot = []) {   // split-flap board: letters flip through random letters, then land
  const lh = size * 1.3;
  lines.forEach((l, i) => { const y = y0 + i * lh; g.save(); g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width; let x = CX - w / 2;
    if (t > t0 + i * 0.2) { g.fillStyle = 'rgba(10,18,48,0.86)'; rr(g, x - 20, y - lh / 2 + 6, w + 40, lh - 12, 8); g.fill(); }
    const words = l.split(' '); let ci = 0;
    words.forEach((wd, j) => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase());
      for (const ch of wd + (j < words.length - 1 ? ' ' : '')) { const cw = g.measureText(ch).width, s = t - (t0 + i * 0.2 + ci * 0.025); ci++;
        if (s > 0 && ch !== ' ') { const land = s > 0.3; const c = land ? ch : RND[Math.floor((t * 40 + ci * 7)) % RND.length];
          g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x + 1, y - 2, cw - 2, 3);
          txt(g, c, x, y, size, { color: on ? YEL : CREAM, wt: 900 }); }
        x += cw; } });
    g.restore(); });
}
function roomLight(g, x, y, w, h, k) { if (k <= 0) return; g.save(); const on = Math.floor(k * 6) % 2 === 0 || k > 0.8; g.strokeStyle = on ? YEL : 'rgba(255,210,63,0.3)'; g.lineWidth = 6; g.setLineDash([24, 10]); rr(g, x, y, w, h, 14); g.stroke(); g.restore(); }
function bigLine(g, s, t) {
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(10,18,48,0.94)'; rr(g, 50, 770, 980, 350, 22); g.fill(); g.strokeStyle = YEL; g.lineWidth = 5; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 880 + i * 135, i ? 100 : 112, { color: i ? YEL : CREAM, align: 'center', wt: 900 }));
  roomLight(g, 70, 790, 940, 310, seg(t, 0.2, 1.4)); g.restore();
}
function keycard(g, x, y, plain, term, a) {   // hotel keycard: magnetic stripe + chip
  if (a <= 0) return; g.save(); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 14.5) + 130, h = 150; const k = eo(clamp(a * 1.5));
  g.globalAlpha = clamp(a * 3); g.translate(x + (1 - k) * 300, y); g.rotate((1 - k) * 0.12);
  lift(g, 12, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, -h / 2, w, h, 18); g.fill(); flat(g); g.fillStyle = '#20295C'; g.fillRect(-w / 2, -h / 2 + 16, w, 18);
  g.fillStyle = '#C9A246'; rr(g, -w / 2 + 24, -8, 44, 34, 6); g.fill();
  txt(g, plain, 30, -4, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 30, 44, 24, { color: '#2A3C8F', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function floorIndicator(g, x, y, n, label, a) {
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#05091C'; rr(g, x - 270, y - 64, 540, 128, 14); g.fill(); g.strokeStyle = '#C9A246'; g.lineWidth = 4; g.stroke();
  txt(g, '▲', x - 230, y + 2, 40, { color: YEL, wt: 900 }); txt(g, String(Math.round(n)), x - 90, y + 2, 64, { color: RED, align: 'center', wt: 900, fam: 'JBMono' });
  txt(g, label, x + 20, y + 2, 32, { color: CREAM, wt: 800 }); g.restore();
}
function chuteWrong(g, t) {   // wrong answer drops through a laundry-chute trapdoor
  const a = at(C.s5 + 0.1, 0.4)(t); if (a <= 0) return; const k = seg(t, C.chuteW, C.chuteW + 0.9); if (k >= 1) return;
  g.save(); g.globalAlpha = clamp(a * 2);
  g.fillStyle = '#05091C'; rr(g, CX - 400, 820, 800, 40, 8); g.fill();   // the chute opening
  const open = eo(clamp(k * 2)); g.fillStyle = '#C9A246'; g.save(); g.translate(CX - 400, 820); g.rotate(open * 1.2); g.fillRect(0, -8, 400, 14); g.restore(); g.save(); g.translate(CX + 400, 820); g.rotate(-open * 1.2); g.fillRect(-400, -8, 400, 14); g.restore();
  g.save(); g.beginPath(); g.rect(0, 0, W, 840); g.clip(); const dy = eio(seg(k, 0.25, 1)) * 320; g.translate(CX, 700 + dy); g.rotate(dy * 0.0006);
  lift(g, 10, 0.4); g.fillStyle = '#FFF1C2'; rr(g, -380, -90, 760, 180, 8); g.fill(); flat(g);
  txt(g, 'MOST FRESHERS SAY', 0, -40, 24, { color: '#7A5A10', align: 'center', wt: 900, ls: 3 }); txt(g, 'CLEAR is broken', 0, 24, 50, { color: INK, align: 'center', wt: 900 }); g.restore();
  g.restore();
}
function elevator(g, x, y, w, h, k, col, fn) {   // elevator doors slide apart to reveal the card
  if (k <= 0) return; g.save(); lift(g, 14, 0.45); g.fillStyle = 'rgba(10,18,48,0.95)'; rr(g, x, y, w, h, 14); g.fill(); flat(g); g.strokeStyle = col; g.lineWidth = 5; rr(g, x, y, w, h, 14); g.stroke();
  g.save(); g.translate(x, y); fn(); g.restore(); const o = eo(k); if (o < 1) { g.fillStyle = '#8A8FA8'; g.fillRect(x, y, (w / 2) * (1 - o), h); g.fillRect(x + w - (w / 2) * (1 - o), y, (w / 2) * (1 - o), h); }
  g.restore();
}
function threeCards(g, t) {
  const items = [[YEL, 'CLEAR itab', ['deletes all rows', 'keeps a small first block, ready to refill'], C.clW], ['#8A8FA8', 'REFRESH itab', ['deletes the rows', 'obsolete now'], C.rfW], [GRN, 'FREE itab', ['deletes the rows', 'gives ALL the memory back'], C.frW]];
  items.forEach(([col, h, rows, w], i) => { const k = at(w, 0.6)(t), y = 560 + i * 250;
    elevator(g, 60, y, 960, 220, k, col, () => { txt(g, h, 40, 50, 42, { color: col, wt: 900, fam: 'JBMono' }); rows.forEach((r, j) => txt(g, r, 40, 110 + j * 56, 34, { color: CREAM, wt: 800 })); });
    if (k > 0.9 && t < w + 1.6) roomLight(g, 52, y - 8, 976, 236, seg(t, w + 0.5, w + 1.6)); });
}
function versus(g, t) {
  [[60, RED, 'CLEAR itab', ['header line only', 'rows stay inside']], [560, GRN, 'CLEAR itab[ ]', ['the [ ] means body', 'all rows deleted']]].forEach(([x, col, h, rows], i) => {
    const k = at(C.hlW + 0.8 + i * 0.7, 0.6)(t); elevator(g, x, 960, 460, 300, k, col, () => { txt(g, h, 230, 50, 36, { color: col, align: 'center', wt: 900, fam: 'JBMono' });
      rows.forEach((r, j) => txt(g, (i ? '✓ ' : '✗ ') + r, 26, 130 + j * 66, 33, { color: CREAM, wt: 800 })); }); });
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = YEL; rr(g, 50, 540, 980, 780, 22); g.fill(); flat(g); g.fillStyle = NAVY; rr(g, 64, 554, 952, 752, 16); g.fill();
  txt(g, 'INTERVIEW BONUS', CX, 605, 30, { color: YEL, align: 'center', wt: 900, ls: 4 }); txt(g, 'On a header-line table', CX, 670, 50, { color: CREAM, align: 'center', wt: 900 });
  [['REFRESH itab', '✓ empties the rows', GRN, C.b1W], ['CLEAR itab', '✗ only the header line', RED, C.b2W]].forEach(([a, b, col, w], i) => { const kk = at(w, 0.45)(t); if (kk <= 0) return; const y = 800 + i * 150;
    g.save(); g.globalAlpha = clamp(kk * 2); g.translate((1 - eo(kk)) * 300, 0); g.fillStyle = 'rgba(245,241,230,0.08)'; rr(g, 110, y - 60, 860, 120, 12); g.fill();
    txt(g, a, 140, y, 40, { color: YEL, wt: 900, fam: 'JBMono' }); txt(g, b, 940, y, 34, { color: col, align: 'right', wt: 900 }); g.restore(); });
  const k2 = at(C.newW, 0.5)(t); if (k2 > 0) { g.save(); g.globalAlpha = clamp(k2 * 2); g.fillStyle = 'rgba(63,196,122,0.14)'; rr(g, 110, 1120, 860, 140, 12); g.fill(); g.strokeStyle = GRN; g.lineWidth = 4; g.stroke();
    txt(g, "that's why old code is full of REFRESH", CX, 1165, 32, { color: CREAM, align: 'center', wt: 900 }); txt(g, 'new code: no header lines · CLEAR or FREE', CX, 1218, 30, { color: GRN, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: REC, y: -300, dolly: -0.05 }], [C.s2, { x: REC, y: -300, dolly: -0.32 }, 'o'], [C.s3 - 0.1, { x: REC + 20, y: -300, dolly: -0.34 }, 'lin'],
    [C.s3 + 1.4, { x: DESK, y: -140, dolly: -0.16 }, 'io'], [C.s4 - 0.1, { x: DESK - 30, y: -150, dolly: -0.2 }, 'lin'],
    [C.s4 + 1.5, { x: ROOM, y: -200, dolly: -0.22 }, 'io'], [C.s5 - 0.1, { x: ROOM + 40, y: -220, dolly: -0.3 }, 'lin'], [C.s6 - 0.1, { x: ROOM - 30, y: -240, dolly: -0.26 }, 'lin'],
    [C.s6 + 1.3, { x: KEYS, y: -560, dolly: -0.3 }, 'i'], [C.s7 - 0.1, { x: KEYS, y: -570, dolly: -0.34 }, 'lin'],
    [C.s7 + 1.3, { x: KEYS, y: -1150, dolly: -0.36 }, 'io'], [C.s8 - 0.1, { x: KEYS, y: -1160, dolly: -0.38 }, 'lin'], [C.end, { x: 800, y: -320, dolly: -1.3 }, 'io']];
  const cam = camAt(keys, t); cam.y += 100;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#050920'); bg.addColorStop(1, NAVY2); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 220, y: 240, r: 1500, warm: 'rgba(255,220,150,0.12)' });
  layer(g, cam, 2.2, g2 => wall(g2), { dof: 0.4 });
  layer(g, cam, 1, g2 => { corridor(g2); board(g2, REC, t);
    g2.fillStyle = WOODC; rr(g2, DESK - 480, FLOOR - 300, 960, 300, 14); g2.fill(); g2.fillStyle = '#C9A246'; g2.fillRect(DESK - 480, FLOOR - 300, 960, 16);   // reception desk
    actor(g2, DESK + 240, FLOOR - 300, 1.3, t, 'boss', SEED() + 'iv', { pose: t > C.s3 && t < C.s3 + 2.2 ? 'point' : 'cross', mood: 'smug', look: -1, talk: t > C.s3 && t < C.s3 + 2.0 });
    actor(g2, DESK - 240, FLOOR - 300, 1.26, t, 'intern', SEED() + 'cd', { pose: t > C.s3 + 2.2 && t < C.s4 ? 'shrug' : 'stand', mood: t < C.s5 ? 'think' : 'happy', look: 1, talk: false });
    door(g2, ROOM, t); keyRack(g2, KEYS, t);
    g2.save(); g2.fillStyle = '#10163A'; rr(g2, KEYS - 380, -1520, 760, 180, 16); g2.fill(); g2.strokeStyle = '#8A8FA8'; g2.lineWidth = 4; g2.stroke(); txt(g2, 'OLD WING · header lines', KEYS, -1430, 46, { color: '#C7CADB', align: 'center', wt: 900 }); g2.restore();
  });
  layer(g, cam, 0.6, g2 => { g2.fillStyle = 'rgba(0,0,0,0.3)'; for (let x = -3000; x < 6000; x += 1500) { rr(g2, x, -1900, 100, 2700, 30); g2.fill(); } }, { dof: 1 });
  // ───── screen layer ─────
  bigLine(g, "CLEAR didn't | clear it.", t);
  if (t < 2.0) {}
  else if (t < C.s3) flap(g, ['Bonus: the header', 'line trap'], 360, 66, t, Math.max(2.0, C.s2), ['trap']);
  else if (t < C.s4) { flap(g, ['CLEAR, REFRESH,', 'FREE?'], 360, 76, t, C.s3, ['free']);
    keycard(g, CX, 1200, 'Empty the room, or check out?', 'keep the key vs give it back', at(C.hotelW)(t)); }
  else if (t < C.s5) { flap(g, ['Plant 2 shows', "plant 1's rows"], 360, 70, t, C.s4, ['plant']);
    floorIndicator(g, CX, 1180, lerp(120, 240, seg(t, C.s4 + 2.5, C.s4 + 4.5)), 'rows in the table', at(C.s4 + 1.5)(t)); }
  else if (t < C.s6) { flap(g, ["It isn't broken"], 380, 80, t, C.s5, ['broken']); chuteWrong(g, t);
    if (t > C.hlW) keycard(g, CX, 800, 'A work area with the same name', 'header line · CLEAR itab[ ]', at(C.hlW)(t)); versus(g, t); }
  else if (t < C.s7) { flap(g, ['So, the three'], 380, 80, t, C.s6, ['three']); threeCards(g, t); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.78 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = NAVY; g.fillRect(0, 560, W, 760); g.restore(); flap(g, ['CLEAR to reuse,', 'FREE to give back'], 360, 66, t, C.s8, ['clear', 'free']);
    keycard(g, CX, 990, 'Comment INTERVIEW', '25 free S/4HANA interview questions, by DM', at(C.cmW - 0.1)(t));
    bioLine(g, 1105, at(C.cmW + 0.3)(t), { color: 'rgba(199,202,219,0.75)' });
    followChip(g, 1230, 'Question 38 of 100 · follow for #39', at(C.flW - 0.1)(t), { bg: CREAM, fg: INK, icon: YEL, px: 32 }); }
  seriesTag(g, 'SAP INTERVIEW QUESTIONS · #38', { bg: 'rgba(10,18,48,0.88)', fg: CREAM, dot: YEL, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'INTERVIEW BONUS', { bg: YEL, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.hotelW = Math.max(s.t0 + 2.4, K(s, 'hotel', 0.55)); return [['pop', s.t0 + 0.1], ['tick', C.hotelW]]; }),
  break: S(4, s => { C.cardW = Math.max(s.t0 + 2.0, K(s, 'wipes', 0.5)); C.bodyW = 999; return [['tick', s.t0 + 0.6], ['error', C.cardW + 1.2]]; }),
  term: S(5, s => { C.chuteW = Math.max(s.t0 + 1.4, K(s, 'isn', 0.2)); C.hlW = Math.max(C.chuteW + 1.1, K(s, 'called', 0.5, C.chuteW)); return [['error', C.chuteW], ['land', C.hlW]]; }),
  fix: S(6, s => { C.clW = Math.max(s.t0 + 0.8, K(s, 'clear', 0.15)); C.rfW = Math.max(C.clW + 2.0, K(s, 'refresh', 0.45, C.clW)); C.frW = Math.max(C.rfW + 1.8, K(s, 'free', 0.7, C.rfW)); C.bodyW = C.frW; return [['tick', C.clW], ['tick', C.rfW], ['land', C.frW]]; }),
  bonus: S(7, s => { C.b1W = Math.max(s.t0 + 1.0, K(s, 'refresh', 0.25)); C.b2W = Math.max(C.b1W + 1.0, K(s, 'clear', 0.45, C.b1W)); C.newW = Math.max(C.b2W + 1.4, K(s, 'why', 0.7, C.b2W)); return [['land', s.t0 + 0.1], ['tick', C.b1W], ['error', C.b2W], ['tick', C.newW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'question', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
