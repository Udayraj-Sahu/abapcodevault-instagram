// "Interviewer asks: how do you build an ALV report?" (cinematic engine, 10 Dec 2026)
// CREATIVE DIRECTION: "The stadium scoreboard". Analogy used from start to end: a cricket stadium at night. The ALV is
// the giant scoreboard (sort, filter, totals, Excel for free). The camera cranes DOWN from the board to the scorer's
// desk (selection screen = pick the match; SELECT pours the rows into the scorebook = internal table), UP to the column
// strip (field catalog), and UP again to the board (factory + display). Tip: SALV reads the column names from the
// dictionary; editable cells need CL_GUI_ALV_GRID.
// Art: night stadium - deep blue-black sky, white floodlight beams, striped turf, amber LED dot-matrix, white, team pink.
// Motion: headlines LIGHT UP BULB BY BULB on an LED dot-matrix; the wrong answer gets a red OUT! buzzer flash and its
// bulbs switch off column by column; rows POUR out of a database drum into the book; emphasis is a ZOOM PUNCH; numbers
// TICK UP like scoreboard runs.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette, cached } from './_depth.js';
const { cue, seqCues } = H_;
const NIGHT = '#0B1026', NIGHT2 = '#141B3A', TURF = '#2E8B57', TURF2 = '#287A4C', LED = '#FFB000', WHITE = '#F4F7FF', PINK = '#FF4F8B', BOARD = '#06080F', PAPER = '#F3EEDF', INK = '#141824', RED = '#FF3B3B';
const C = {}, TAU = Math.PI * 2;
const BY = -800, DY = 760, SY = 80;   // board, desk, column strip (world y)

// ───────── kit ─────────
const DOTS = new Map();
function dots(s, px, wt = 900) {   // dot-matrix sample of a text line (cached per text)
  const key = s + '|' + px; if (DOTS.has(key)) return DOTS.get(key);
  const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = `${wt} ${px}px InterTight`; const w = Math.ceil(x.measureText(s).width) + 8, h = Math.ceil(px * 1.3); c.width = w; c.height = h;
  x.font = `${wt} ${px}px InterTight`; x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(s, 4, h / 2); const im = x.getImageData(0, 0, w, h).data, st = Math.max(3, Math.round(px / 15)), out = [];
  for (let yy = st / 2; yy < h; yy += st) for (let xx = st / 2; xx < w; xx += st) if (im[(Math.floor(yy) * w + Math.floor(xx)) * 4 + 3] > 110) out.push([xx, yy]);
  const r = { w, h, st, pts: out }; DOTS.set(key, r); return r; }
function ledText(g, s, x, y, px, k, { col = LED, align = 'center', off = 0 } = {}) {   // bulbs light up left to right; off = bulbs switch off left to right
  if (k <= 0) return; const d = dots(s, px), x0 = align === 'center' ? x - d.w / 2 : align === 'right' ? x - d.w : x, y0 = y - d.h / 2, r = d.st * 0.46;
  g.save(); g.fillStyle = col; g.shadowColor = col; g.shadowBlur = r * 2.2;
  for (const [px_, py_] of d.pts) { const f = px_ / d.w; if (f > k * 1.15 - 0.1) continue; if (off > 0 && f < off * 1.1) continue; g.beginPath(); g.arc(x0 + px_, y0 + py_, r, 0, TAU); g.fill(); }
  g.restore(); }
function chip(g, s, x, y, col = LED, tc = INK, px = 30) { g.font = `800 ${px}px InterTight`; const w = g.measureText(s).width + 56; g.fillStyle = col; rr(g, x - w / 2, y - px, w, px * 2, px); g.fill(); txt(g, s, x, y + 1, px, { color: tc, align: 'center', wt: 800, ls: 2 }); }
function stadium(g, cam, t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, NIGHT); gr.addColorStop(1, NIGHT2); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  layer(g, cam, 3.2, g2 => { g2.fillStyle = 'rgba(244,247,255,0.5)'; for (let i = 0; i < 60; i++) { const x = ((i * 397) % 3600) - 1800, y = -2600 + ((i * 211) % 1400); g2.fillRect(x, y, 4, 4); }
    [-1500, 1500].forEach(x => { g2.fillStyle = '#2A3050'; g2.fillRect(x - 12, -2300, 24, 1700); g2.fillStyle = WHITE; rr(g2, x - 110, -2380, 220, 110, 10); g2.fill(); }); }, { dof: 0.3 });
  layer(g, cam, 2.4, g2 => { [-1500, 1500].forEach(x => { const b = g2.createLinearGradient(x, -2330, 0, 400); b.addColorStop(0, 'rgba(244,247,255,0.16)'); b.addColorStop(1, 'rgba(244,247,255,0)'); g2.fillStyle = b; g2.beginPath(); g2.moveTo(x - 80, -2330); g2.lineTo(x + 80, -2330); g2.lineTo(x > 0 ? -300 : 700, 600); g2.lineTo(x > 0 ? -1100 : -100, 600); g2.fill(); });
    g2.fillStyle = '#1A2246'; g2.beginPath(); g2.moveTo(-2400, -200); g2.quadraticCurveTo(0, -520, 2400, -200); g2.lineTo(2400, 400); g2.lineTo(-2400, 400); g2.fill();
    for (let i = 0; i < 260; i++) { g2.fillStyle = ['#FF4F8B', '#4FC3FF', '#FFB000', '#F4F7FF'][i % 4]; g2.globalAlpha = 0.35; g2.fillRect(-2300 + (i * 89) % 4600, -260 + ((i * 37) % 300) + Math.abs(((i * 89) % 4600) - 2300) * -0.08, 10, 10); } g2.globalAlpha = 1; }, { dof: 0.4 });
  layer(g, cam, 1.3, g2 => { for (let y = 300; y < 2400; y += 140) { g2.fillStyle = (y / 140) % 2 ? TURF : TURF2; g2.fillRect(-2600, y, 5200, 140); } }, { dof: 0.3 });
}
function board(g, t) {   // the giant scoreboard frame, centred
  lift(g, 30, 0.5); g.fillStyle = '#20263F'; rr(g, -470, -330, 940, 660, 20); g.fill(); flat(g); g.fillStyle = BOARD; rr(g, -440, -300, 880, 600, 10); g.fill();
  g.fillStyle = 'rgba(255,176,0,0.05)'; for (let y = -290; y < 300; y += 10) for (let x = -430; x < 440; x += 10) g.fillRect(x, y, 3, 3);
  g.fillStyle = '#2A3050'; g.fillRect(-180, 330, 30, 400); g.fillRect(150, 330, 30, 400); }
const ROWS = [['Rohit', '54', '38', '3'], ['Gill', '71', '62', '2'], ['Virat', '103', '91', '4'], ['Rahul', '12', '15', '0'], ['Hardik', '33', '19', '3']];
const COLS = ['Batter', 'Runs', 'Balls', '6s'], CX4 = [-380, -40, 140, 300];
function table(g, t, k, { x0 = -400, y0 = -200, w = 800, rowH = 74, colK = 1, sortK = 0 } = {}) {   // the ALV grid on the board
  const xs = [x0 + 20, x0 + w * 0.45, x0 + w * 0.67, x0 + w * 0.88];
  COLS.forEach((c, i) => { const a = clamp(colK * 4 - i); if (a <= 0) return; g.save(); g.globalAlpha = a; txt(g, c, xs[i], y0, 34, { color: PINK, wt: 900, align: i ? 'right' : 'left' }); g.restore(); });
  g.fillStyle = 'rgba(255,79,139,0.5)'; g.fillRect(x0, y0 + 30, w * clamp(colK), 4);
  let rows = ROWS.map((r, i) => [r, i]); if (sortK > 0) { const sorted = [...rows].sort((a, b) => +b[0][1] - +a[0][1]); rows = rows.map(([r, i]) => [r, i, sorted.findIndex(z => z[1] === i)]); }
  rows.forEach(([r, i, j]) => { const a = clamp(k * ROWS.length * 1.2 - i); if (a <= 0) return; const yy = y0 + 80 + lerp(i, j ?? i, eio(sortK)) * rowH; g.save(); g.globalAlpha = a; g.translate(0, (1 - eo(a)) * 60);
    r.forEach((v, c) => txt(g, c === 1 ? String(Math.round(+v * eo(a))) : v, xs[c], yy, 36, { color: c ? LED : WHITE, wt: 800, fam: c ? 'JBMono' : 'InterTight', align: c ? 'right' : 'left' })); g.restore(); }); }
function icons(g, k) { ['Sort', 'Filter', 'Total', 'Excel'].forEach((s, i) => { const a = clamp(k * 4 - i); if (a <= 0) return; g.save(); g.translate(-330 + i * 220, 245); const sc = back(a, 2); g.scale(sc, sc); g.fillStyle = i === 3 ? '#1F9D55' : '#2A3050'; rr(g, -95, -32, 190, 64, 32); g.fill(); txt(g, s, 0, 2, 30, { color: WHITE, wt: 900, align: 'center' }); g.restore(); }); }
function codePanel(g, lines, k, x, y, w) { if (k <= 0) return; const h = 40 + lines.length * 36; g.save(); g.globalAlpha = clamp(k * 2); g.translate(0, (1 - eo(k)) * 50); lift(g, 16); g.fillStyle = '#10141F'; rr(g, x - w / 2, y - h / 2, w, h, 14); g.fill(); flat(g);
  g.fillStyle = LED; g.fillRect(x - w / 2, y - h / 2, 8, h); lines.forEach((l, i) => { const r = clamp(k * lines.length * 1.4 - i); g.globalAlpha = r; txt(g, l, x - w / 2 + 34, y - h / 2 + 38 + i * 36, 26, { color: /^\s*(SELECT|FROM|INTO|TRY|CATCH|ENDTRY)/.test(l) ? '#7FD1FF' : '#E6E9F2', wt: 700, fam: 'JBMono' }); }); g.restore(); }
function label2(g, n, plain, term, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; lift(g, 14, 0.5); g.fillStyle = BOARD; rr(g, 40, 230, 1000, 170, 16); g.fill(); flat(g); g.strokeStyle = '#2A3050'; g.lineWidth = 6; rr(g, 40, 230, 1000, 170, 16); g.stroke(); g.restore();
  g.save(); g.globalAlpha = a; ledText(g, n, 120, 315, 110, seg(a, 0, 0.6)); g.restore();
  g.save(); g.globalAlpha = seg(a, 0.3, 1); txt(g, plain, 220, 296, 50, { color: WHITE, wt: 900 }); txt(g, term, 220, 356, 28, { color: LED, fam: 'JBMono', wt: 800 }); g.restore(); }
function drum(g, k) { lift(g, 14); g.fillStyle = '#3A4466'; g.fillRect(-120, -110, 240, 220); g.beginPath(); g.ellipse(0, 110, 120, 34, 0, 0, TAU); g.fill(); flat(g); g.fillStyle = '#56628F'; g.beginPath(); g.ellipse(0, -110, 120, 34, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 4; [-40, 30].forEach(y => { g.beginPath(); g.ellipse(0, y, 120, 34, 0, 0, Math.PI); g.stroke(); }); txt(g, 'DATABASE', 0, 175, 26, { color: WHITE, wt: 900, align: 'center', ls: 3 }); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: BY + 40, dolly: 0.12, rot: -0.012 }], [C.s2 - 0.2, { x: 0, y: BY + 30, dolly: 0.18, rot: 0 }, 'lin'], [C.s2 + 1.0, { x: 0, y: BY + 100, dolly: -0.05 }, 'o'], [C.s3 - 0.3, { x: 0, y: BY + 100, dolly: -0.02 }],
    [C.s3 + 1.3, { x: -150, y: DY - 40, dolly: 0.2, rot: 0.012 }, 'io'], [C.s4 - 0.3, { x: -140, y: DY - 40, dolly: 0.24 }],
    [C.s4 + 1.0, { x: 40, y: DY + 60, dolly: 0.0, rot: -0.008 }, 'io'], [C.s5 - 0.3, { x: 40, y: DY + 60, dolly: 0.04 }],
    [C.s5 + 1.1, { x: 0, y: SY + 60, dolly: 0.12, rot: 0 }, 'io'], [C.s6 - 0.3, { x: 0, y: SY + 60, dolly: 0.16 }],
    [C.s6 + 1.2, { x: 0, y: BY + 100, dolly: -0.15 }, 'io'], [C.s7 - 0.3, { x: 0, y: BY + 100, dolly: -0.13 }],
    [C.s7 + 0.8, { x: 0, y: BY + 170, dolly: -0.32 }, 'io'], [C.s8 - 0.3, { x: 0, y: BY + 170, dolly: -0.3 }],
    [C.s8 + 1.2, { x: 0, y: BY + 140, dolly: -0.12 }, 'o'], [C.end, { x: 0, y: BY + 140, dolly: -0.1 }]];
  const cam = camAt(keys, t);
  // emphasis: zoom punch on key words
  const punch = [C.freeW, C.dispW, C.dictW].reduce((m, w) => m + (w ? Math.exp(-Math.pow((t - w - 0.15) / 0.16, 2)) * 0.06 : 0), 0); cam.dolly += punch;
  stadium(g, cam, t);
  layer(g, cam, 1, g2 => {
    // the board
    g2.save(); g2.translate(0, BY); board(g2, t);
    if (t < C.s3 + 0.5) { // hook + idea: blank grid with cursor, then the sample table + free tools
      if (t < C.s2) { if (Math.floor(t * 2.4) % 2) { g2.fillStyle = LED; g2.fillRect(-380, -220, 30, 50); } ledText(g2, 'NO DATA', 0, 40, 80, seg(t, 0.2, 0.9), { col: '#3A4466' }); }
      else { table(g2, t, seg(t, C.s2 + 0.3, C.s2 + 1.6), { colK: seg(t, C.s2 + 0.2, C.s2 + 0.8), sortK: seg(t, C.freeW + 0.1, C.freeW + 0.9) }); icons(g2, seg(t, C.freeW - 0.2, C.freeW + 0.8)); } }
    else if (t > C.s6 - 0.2 && t < C.s8) { const fill = seg(t, C.dispW, C.dispW + 1.4); if (fill <= 0) { ledText(g2, 'NO DATA', 0, 40, 80, 1, { col: '#3A4466' }); } else { table(g2, t, fill, { colK: 1 }); icons(g2, seg(t, C.dispW + 1.0, C.dispW + 1.8)); } }
    else if (t >= C.s8) { [['1', 'ASK', 'selection screen'], ['2', 'FETCH', 'internal table'], ['3', 'COLUMNS', 'field catalog'], ['4', 'DISPLAY', 'SALV factory']].forEach(([n, a, b], i) => { const k = seg(t, C.rc[i] - 0.1, C.rc[i] + 0.6); if (k <= 0) return;
      ledText(g2, n, -370, -210 + i * 130, 70, k, { col: PINK }); ledText(g2, a, -300, -225 + i * 130, 56, k, { align: 'left' }); g2.save(); g2.globalAlpha = seg(k, 0.5, 1); txt(g2, b, -298, -175 + i * 130, 28, { color: WHITE, wt: 700, fam: 'JBMono' }); g2.restore(); }); }
    else { ledText(g2, 'NO DATA', 0, 40, 80, 1, { col: '#3A4466' }); }
    g2.restore();
    // the column strip (field catalog)
    g2.save(); g2.translate(0, SY); lift(g2, 16); g2.fillStyle = '#1C2340'; rr(g2, -480, -90, 960, 180, 18); g2.fill(); flat(g2); txt(g2, 'COLUMNS', -450, -60, 24, { color: '#8A93B8', wt: 900, ls: 3 });
    COLS.forEach((c, i) => { const a = seg(t, (C.colC ? C.colC[i] : 1e9) - 0.15, (C.colC ? C.colC[i] : 1e9) + 0.35); if (t > C.s6 + 0.3) return; if (a <= 0) { g2.save(); g2.setLineDash([12, 10]); g2.strokeStyle = '#3A4466'; g2.lineWidth = 4; rr(g2, -440 + i * 225, -30, 200, 90, 14); g2.stroke(); g2.restore(); return; }
      g2.save(); g2.translate(-340 + i * 225, 15 - (1 - back(a, 1.8)) * 120); lift(g2, 10); g2.fillStyle = PINK; rr(g2, -100, -45, 200, 90, 14); g2.fill(); flat(g2); txt(g2, c, 0, 2, 36, { color: WHITE, wt: 900, align: 'center' }); g2.restore(); });
    // columns fly up to the board (morph into the header)
    if (t > C.s6 && t < C.s6 + 1.2) COLS.forEach((c, i) => { const k = eio(seg(t, C.s6 + i * 0.08, C.s6 + 0.9 + i * 0.08)); g2.save(); g2.translate(lerp(-340 + i * 225, [-380, -40, 140, 300][i] + 40, k), lerp(15, BY - 200 - SY, k)); g2.scale(lerp(1, 0.6, k), lerp(1, 0.6, k)); g2.globalAlpha = 1 - seg(k, 0.85, 1); g2.fillStyle = PINK; rr(g2, -100, -45, 200, 90, 14); g2.fill(); txt(g2, c, 0, 2, 36, { color: WHITE, wt: 900, align: 'center' }); g2.restore(); });
    g2.restore();
    // the scorer's desk: selection form, then the database drum pouring rows into the scorebook
    g2.save(); g2.translate(0, DY); g2.fillStyle = '#3B2F28'; rr(g2, -520, 260, 1040, 60, 10); g2.fill(); g2.restore();
    const formA = seg(t, C.s3 + 0.6, C.s3 + 1.2), formOut = seg(t, C.s4 + 0.1, C.s4 + 0.8);
    if (formA > 0 && formOut < 1) { g2.save(); g2.translate(lerp(-250, -700, eio(formOut)), DY - 60); g2.rotate(lerp(0.15, -0.03, eo(formA)) - formOut * 0.2); g2.globalAlpha = clamp(formA * 2) * (1 - formOut); lift(g2, 20); g2.fillStyle = PAPER; rr(g2, -240, -170, 480, 340, 14); g2.fill(); flat(g2);
      txt(g2, 'WHICH MATCH?', -210, -125, 28, { color: '#8A7A66', wt: 900, ls: 3 }); [['Match', 'IND vs AUS'], ['Date', '10.12.2026']].forEach(([a, b], i) => { const r = seg(t, C.s3 + 1.1 + i * 0.4, C.s3 + 1.5 + i * 0.4); txt(g2, a, -210, -55 + i * 80, 30, { color: '#8A7A66', wt: 800 }); g2.strokeStyle = '#C8BFAE'; g2.lineWidth = 3; g2.strokeRect(-70, -85 + i * 80, 290, 60);
        g2.save(); g2.beginPath(); g2.rect(-70, -85 + i * 80, 290 * r, 60); g2.clip(); txt(g2, b, -55, -55 + i * 80, 30, { color: INK, wt: 900, fam: 'JBMono' }); g2.restore(); });
      const ex = seg(t, C.s3 + 2.0, C.s3 + 2.4); g2.fillStyle = ex > 0.5 ? '#1F9D55' : '#2A3050'; rr(g2, -210, 110, 200, 48, 24); g2.fill(); txt(g2, 'Execute  F8', -110, 135, 24, { color: WHITE, wt: 900, align: 'center' }); g2.restore(); }
    if (t > C.s4) { const a = seg(t, C.s4 + 0.4, C.s4 + 1.0); g2.save(); g2.translate(-250, DY - 50); g2.globalAlpha = clamp(a * 2) * (1 - seg(t, C.s5 + 0.6, C.s5 + 1.2)); g2.translate(0, (1 - eo(a)) * 80); drum(g2, a); g2.restore();
      const book = seg(t, C.s4 + 0.2, C.s4 + 0.8); g2.save(); g2.translate(230, DY - 10); g2.globalAlpha = clamp(book * 2) * (1 - seg(t, C.s5 + 0.2, C.s5 + 0.8)); lift(g2, 20); g2.fillStyle = PAPER; rr(g2, -230, -250, 460, 500, 12); g2.fill(); flat(g2); g2.fillStyle = PINK; g2.fillRect(-230, -250, 22, 500);
      txt(g2, 'SCOREBOOK', -190, -205, 26, { color: '#8A7A66', wt: 900, ls: 3 }); txt(g2, 'internal table', -190, -170, 22, { color: '#8A7A66', wt: 700, fam: 'JBMono' });
      const pour = seg(t, C.pourW - 0.1, C.pourW + 1.8); ROWS.forEach((r, i) => { const k = clamp(pour * 5.5 - i); if (k <= 0) return; g2.save(); g2.globalAlpha = clamp(k * 2) * (1 - seg(t, C.s5 + 0.2, C.s5 + 0.8)); g2.translate(0, -110 + i * 70);
        txt(g2, r[0], -190, 0, 30, { color: INK, wt: 800 }); txt(g2, r[1], 70, 0, 30, { color: INK, wt: 900, fam: 'JBMono', align: 'right' }); txt(g2, r[2], 150, 0, 30, { color: '#6A6458', wt: 700, fam: 'JBMono', align: 'right' }); txt(g2, r[3], 200, 0, 30, { color: '#6A6458', wt: 700, fam: 'JBMono', align: 'right' }); g2.restore(); });
      g2.restore();
      // rows pouring as a stream of little cards
      if (pour > 0 && pour < 1 && t < C.s5) for (let i = 0; i < 8; i++) { const p = (pour * 6 + i / 8) % 1; const x = lerp(-180, 60, p), y = DY - 150 - Math.sin(p * Math.PI) * 180 + p * 40; g2.save(); g2.globalAlpha = 0.85; g2.translate(x, y); g2.rotate(p * 1.2); g2.fillStyle = LED; rr(g2, -40, -12, 80, 24, 6); g2.fill(); g2.restore(); } }
  });
  // code panels (screen space, above the captions band)
  if (t > C.s4 && t < C.s5) codePanel(g, ['SELECT vbeln, erdat, netwr', '  FROM vbak', '  INTO TABLE @DATA(lt_orders).'], seg(t, C.selW - 0.1, C.selW + 0.6), CX, 1290, 920);
  if (t > C.s6 && t < C.s7) codePanel(g, ['cl_salv_table=>factory(', '  IMPORTING r_salv_table = DATA(lo_alv)', '  CHANGING  t_table = lt_orders ).', 'lo_alv->display( ).'], seg(t, C.s6 + 0.5, C.s6 + 1.2), CX, 1290, 960);
  // tip: dictionary -> column names; edit -> other class
  if (t > C.s7 && t < C.s8) { const a = seg(t, C.dictW - 0.2, C.dictW + 0.5); if (a > 0) { g.save(); g.globalAlpha = clamp(a * 2); g.translate(270, 1270); lift(g, 14); g.fillStyle = '#7A4BD6'; rr(g, -200, -95, 400, 190, 14); g.fill(); flat(g); g.fillStyle = PAPER; g.fillRect(-182, -80, 14, 160);
      txt(g, 'DICTIONARY', 10, -40, 34, { color: WHITE, wt: 900, align: 'center', ls: 2 }); txt(g, 'column names', 10, 10, 28, { color: '#E5DBFF', wt: 800, align: 'center' }); txt(g, 'for free', 10, 50, 28, { color: '#E5DBFF', wt: 800, align: 'center' }); g.restore(); }
    const e = seg(t, C.editW - 0.2, C.editW + 0.5); if (e > 0) { g.save(); g.globalAlpha = clamp(e * 2); g.translate(800, 1270); g.scale(back(e, 1.6), back(e, 1.6)); lift(g, 14); g.fillStyle = PINK; rr(g, -240, -95, 480, 190, 14); g.fill(); flat(g);
      txt(g, 'Users edit cells?', 0, -36, 34, { color: WHITE, wt: 900, align: 'center' }); txt(g, 'CL_GUI_ALV_GRID', 0, 22, 30, { color: WHITE, wt: 800, align: 'center', fam: 'JBMono' }); g.restore(); } }
  keyLight(g, { x: 200, y: 200, r: 1600, warm: 'rgba(220,230,255,0.10)' });
  // 2D text (top band)
  if (t < C.s2) { chip(g, 'INTERVIEW QUESTION', CX, 230);
    if (t < C.most - 0.2) { ledText(g, 'How do you build', CX, 345, 64, seg(t, -1.2, 0.05), { col: WHITE }); ledText(g, 'an ALV report?', CX, 445, 84, seg(t, -1.0, 0.1)); }
    else { txt(g, 'Most freshers say', CX, 320, 44, { color: WHITE, align: 'center', wt: 800 });
      const o = seg(t, C.onlyW - 0.1, C.onlyW + 0.3), off = seg(t, C.onlyW + 0.3, C.onlyW + 1.0);
      g.save(); g.fillStyle = BOARD; rr(g, 50, 395, 980, 120, 14); g.fill(); g.restore(); ledText(g, '“Call one function.”', CX, 455, 60, off < 1 ? 1 : 0, { col: WHITE, off });
      if (o > 0 && off < 1) { g.save(); g.globalAlpha = Math.max(0, 1 - off) * (0.6 + 0.4 * Math.sin(t * 40)); g.fillStyle = 'rgba(255,59,59,0.22)'; rr(g, 50, 395, 980, 120, 14); g.fill(); g.restore(); g.save(); g.translate(930, 395); g.rotate(0.2); g.scale(back(o, 2.5), back(o, 2.5)); chip(g, 'OUT!', 0, 0, RED, WHITE, 40); g.restore(); }
      if (off >= 1) ledText(g, "That's only the last line.", CX, 455, 54, seg(t, C.onlyW + 1.0, C.onlyW + 1.6)); } }
  else if (t < C.s3) { chip(g, 'FIRST, THE SIMPLE IDEA', CX, 230, PINK, WHITE);
    if (t < C.stadW - 0.2) { ledText(g, "SAP's ready-made", CX, 345, 60, seg(t, C.s2 + 0.1, C.s2 + 0.8), { col: WHITE }); ledText(g, 'table screen', CX, 440, 76, seg(t, C.s2 + 0.5, C.s2 + 1.2)); }
    else { ledText(g, 'Like a stadium', CX, 345, 62, seg(t, C.stadW - 0.2, C.stadW + 0.5), { col: WHITE }); ledText(g, 'scoreboard', CX, 440, 80, seg(t, C.stadW + 0.2, C.stadW + 0.9)); } }
  else if (t < C.s7) { const L = [['1', 'Ask what to show', 'SELECTION SCREEN · PARAMETERS'], ['2', 'Fetch rows into a book', 'SELECT … INTO TABLE · internal table'], ['3', 'Decide the columns', 'FIELD CATALOG'], ['4', 'Put it on the big screen', 'CL_SALV_TABLE=>FACTORY · DISPLAY']];
    const st = [C.s3, C.s4, C.s5, C.s6]; let i = 0; while (i < 3 && t >= st[i + 1]) i++; label2(g, L[i][0], L[i][1], L[i][2], seg(t, st[i], st[i] + 0.5)); }
  else if (t < C.s8) { chip(g, 'THE LINE THAT GETS YOU HIRED', CX, 230); ledText(g, 'SALV builds the', CX, 345, 62, seg(t, C.s7 + 0.2, C.s7 + 0.9), { col: WHITE }); ledText(g, 'columns for you', CX, 440, 70, seg(t, C.s7 + 0.6, C.s7 + 1.3)); }
  else { ledText(g, 'ALV report', CX, 330, 84, seg(t, C.s8 + 0.1, C.s8 + 0.8)); ledText(g, 'in 4 steps', CX, 430, 56, seg(t, C.s8 + 0.5, C.s8 + 1.1), { col: WHITE });
    const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; chip(g, 'REUSE_ALV or SALV?', CX, 1330, PINK, WHITE, 40); g.restore(); } }
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.most = K(s, 'most', 0.45); C.onlyW = Math.max(C.most + 1.4, K(s, 'only', 0.85, C.most) - 0.4); return [['pop', s.t0 + 0.2], ['pop', s.t0 + 0.6], ['error', C.onlyW]]; }),
  idea: S(2, s => { C.freeW = K(s, 'free', 0.55); C.stadW = Math.max(C.freeW + 0.8, K(s, 'stadium', 0.8, C.freeW)); return [['tick', C.freeW], ['pop', C.stadW]]; }),
  s1: S(3, s => [['land', s.t0 + 0.8], ['tick', s.t0 + 1.2], ['tick', s.t0 + 1.6], ['pop', s.t0 + 2.1]]),
  s2: S(4, s => { C.pourW = Math.max(s.t0 + 1.0, K(s, 'pulls', 0.5)); C.selW = Math.max(s.t0 + 0.8, K(s, 'select', 0.4) - 0.2); return [['land', s.t0 + 0.5], ['pop', C.pourW]]; }),
  s3: S(5, s => { C.colC = seqCues(s, ['batter', 'runs', 'balls', 'sixes'], 0.2, 0.55); return C.colC.map(c => ['tick', c]); }),
  s4: S(6, s => { C.dispW = Math.max(s.t0 + 1.6, K(s, 'display', 0.7)); return [['pop', C.dispW], ['tick', C.dispW + 1.0]]; }),
  tip: S(7, s => { C.dictW = K(s, 'dictionary', 0.5); C.editW = Math.max(C.dictW + 0.8, K(s, 'edit', 0.8, C.dictW)); return [['pop', C.dictW], ['pop', C.editW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['ask', 'fetch', 'columns', 'display'], 0.05, 0.4); C.ask = K(s, 'reuse', 0.6, C.rc[3]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
