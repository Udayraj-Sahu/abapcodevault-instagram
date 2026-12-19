// Interview: FOR ALL ENTRIES vs JOIN (cinematic engine, 20 Dec 2026)
// CREATIVE DIRECTION: "The railway reservation counter". A night railway station concourse (ember-dark, yellow-black
// station signboards, a split-flap departure board, cream paper tickets). JOIN = the back office prints ONE combined
// chart from two registers (EKKO headers + EKPO items) in one trip: the database does the matching. FOR ALL ENTRIES =
// you hand YOUR list of numbers through the counter window and the clerk fetches the rows for each entry, in batches.
// Hand in a blank form and the clerk prints the whole register (empty driver table = WHERE ignored, every row read).
// Two identical tickets fuse into one (duplicates removed: select the key fields).
// One concourse the camera travels along: departure board + interviewer's desk (hook / wrong) -> back office vs counter
// window (term) -> 1 register merge + JOIN card -> 2 Excel list + FAE card -> 3 blank form, endless printout -> 4 two
// tickets fuse -> hire line on the board.
// Motion: headline = SPLIT-FLAP letters flip into place; wrong = a rubber CANCELLED stamp thumps onto the answer ticket and
// it TEARS in half; entrance = tickets are EJECTED from a printer slot; emphasis = a yellow station-sign UNDERLINE slides in
// under the key token; labels = yellow RAILWAY SIGNBOARDS (black text); numbers = split-flap DIGITS flip to the value.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue } = H_;
const EMB = '#1E1210', EMB2 = '#2A1915', YEL = '#F5C518', ORG = '#FF8A3D', TIX = '#F3E7CF', FLAP = '#141414', INK = '#17120F', RED = '#E5484D', GRN = '#3FCF8E', STEEL = '#45403C';
const C = {}, TAU = Math.PI * 2;
const FL = 440, OFF = 1350, J1 = 2650, F2 = 3950, E3 = 5250, D4 = 6500, HIRE = 7750;
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'rl';
const FL_CH = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

// ───────── world ─────────
function concourse(g) { g.fillStyle = EMB; g.fillRect(-3400, -2500, 14000, FL + 2500); g.fillStyle = EMB2; for (let x = -3400; x < 10600; x += 600) { g.fillRect(x, -2500, 60, FL + 2500); }
  g.strokeStyle = 'rgba(255,138,61,0.10)'; g.lineWidth = 8; for (let x = -3400; x < 10600; x += 600) { g.beginPath(); g.arc(x + 300, -1500, 300, Math.PI, TAU); g.stroke(); }
  g.fillStyle = '#120B0A'; g.fillRect(-3400, FL, 14000, 1400); g.fillStyle = YEL; g.fillRect(-3400, FL + 40, 14000, 14); }
function flapBoard(g, x, y, rows, t, t0, w = 1000) {   // split-flap departure board; each character flips through letters before settling
  lift(g, 16, 0.45); g.fillStyle = '#0B0B0B'; rr(g, x - w / 2, y - 60, w, 60 + rows.length * 96 + 40, 14); g.fill(); flat(g);
  rows.forEach((r, i) => { const n = Math.floor((w - 60) / 38); [...r.padEnd(n).slice(0, n)].forEach((ch, j) => { const cx = x - w / 2 + 30 + j * 38 + 17, cy = y + 10 + i * 96, k = seg(t, t0 + i * 0.25 + j * 0.02, t0 + i * 0.25 + j * 0.02 + 0.35);
      g.fillStyle = FLAP; rr(g, cx - 16, cy - 36, 32, 72, 4); g.fill(); g.fillStyle = '#000'; g.fillRect(cx - 16, cy - 1, 32, 2);
      const show = k >= 1 ? ch : FL_CH[(Math.floor(k * 14) + j * 7 + i * 3) % FL_CH.length]; txt(g, show, cx, cy + 2, 44, { color: k >= 1 && /[0-9]/.test(ch) ? ORG : '#F2EEE4', align: 'center', wt: 800, fam: 'JBMono' }); }); }); }
function ticket(g, x, y, lines, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.globalAlpha = o.a ?? 1; const w = o.w || 460, h = 40 + lines.length * 48; lift(g, 10, 0.4); g.fillStyle = TIX; rr(g, -w / 2, -h / 2, w, h, 6); g.fill(); flat(g);
  g.fillStyle = EMB; [-h / 2, h / 2].forEach(yy => { for (let xx = -w / 2 + 16; xx < w / 2; xx += 28) { g.beginPath(); g.arc(xx, yy, 6, 0, TAU); g.fill(); } });
  g.fillStyle = ORG; g.fillRect(-w / 2, -h / 2, 14, h); lines.forEach((l, i) => txt(g, l, -w / 2 + 34, -h / 2 + 44 + i * 48, o.px || 32, { color: INK, wt: 900, fam: o.mono ? 'JBMono' : 'InterTight' })); g.restore(); }
function torn(g, x, y, lines, k, stampK) {   // CANCELLED stamp thumps, then the ticket tears in half and the halves fall apart
  if (k <= 0) { ticket(g, x, y, lines, { w: 520, rot: -0.03 }); } else { [-1, 1].forEach(sd => { g.save(); g.translate(x + sd * k * 120, y + ei2(k) * 500); g.rotate(sd * k * 0.5); g.beginPath();
      if (sd < 0) { g.moveTo(-400, -200); g.lineTo(0, -200); for (let i = 0; i <= 8; i++) g.lineTo((i % 2 ? 14 : -10), -200 + i * 50); g.lineTo(-400, 200); } else { g.moveTo(400, -200); g.lineTo(0, -200); for (let i = 0; i <= 8; i++) g.lineTo((i % 2 ? 14 : -10), -200 + i * 50); g.lineTo(400, 200); }
      g.clip(); ticket(g, 0, 0, lines, { w: 520, rot: -0.03 }); g.restore(); }); }
  if (stampK > 0 && k < 0.5) { g.save(); g.translate(x, y); g.rotate(-0.2); const s = lerp(1.8, 1, eo(clamp(stampK * 2))); g.scale(s, s); g.globalAlpha = clamp(stampK * 3) * (1 - k * 2); g.strokeStyle = RED; g.lineWidth = 8; rr(g, -200, -46, 400, 92, 8); g.stroke(); txt(g, 'CANCELLED', 0, 2, 54, { color: RED, align: 'center', wt: 900 }); g.restore(); } }
const ei2 = x => clamp(x) * clamp(x);
function register(g, x, y, name, sub, col) { lift(g, 12, 0.45); g.fillStyle = col; rr(g, x - 150, y - 200, 300, 400, 10); g.fill(); flat(g); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x - 150, y - 200, 34, 400);
  txt(g, name, x + 16, y - 120, 46, { color: '#fff', align: 'center', wt: 900, fam: 'JBMono' }); txt(g, sub, x + 16, y - 66, 26, { color: '#FBE9D8', align: 'center', wt: 800 }); }
function printer(g, x, y) { lift(g, 12, 0.45); g.fillStyle = STEEL; rr(g, x - 200, y - 120, 400, 160, 16); g.fill(); flat(g); g.fillStyle = '#111'; g.fillRect(x - 150, y + 30, 300, 14); g.fillStyle = GRN; g.beginPath(); g.arc(x + 160, y - 80, 10, 0, TAU); g.fill(); }
function window_(g, x, y) { lift(g, 14, 0.45); g.fillStyle = '#5A2E1C'; rr(g, x - 300, y - 420, 600, 520, 18); g.fill(); flat(g); g.fillStyle = '#251512'; rr(g, x - 240, y - 360, 480, 300, 140); g.fill(); g.fillStyle = 'rgba(160,200,230,0.18)'; rr(g, x - 240, y - 360, 480, 300, 140); g.fill();
  g.fillStyle = '#3A1F14'; g.fillRect(x - 320, y + 60, 640, 40); g.fillStyle = YEL; rr(g, x - 200, y - 470, 400, 70, 8); g.fill(); txt(g, 'RESERVATION', x, y - 434, 34, { color: INK, align: 'center', wt: 900, ls: 3 }); }
const KW = /^(SELECT|FROM|INNER|JOIN|AS|ON|FIELDS|INTO|TABLE|FOR|ALL|ENTRIES|IN|WHERE|IF|IS|NOT|INITIAL\.|ENDIF\.)$/;
function codeCard(g, x, y, title, lines, o = {}) { const w = o.w || 920, h = 100 + lines.length * 54; g.save(); g.translate(x, y); g.globalAlpha = o.a ?? 1; lift(g, 14, 0.45); g.fillStyle = '#120C0B'; rr(g, -w / 2, -h / 2, w, h, 12); g.fill(); flat(g);
  g.fillStyle = YEL; rr(g, -w / 2, -h / 2, w, 58, { upperLeft: 12, upperRight: 12 }); g.fill(); txt(g, title, -w / 2 + 26, -h / 2 + 30, 26, { color: INK, wt: 900, ls: 2 });
  lines.forEach((l, i) => { const yy = -h / 2 + 96 + i * 54; let xx = -w / 2 + 28; g.font = `700 ${o.px || 28}px JBMono`;
    l.split(/(\s+)/).forEach(tk => { const col = tk.startsWith('@') ? ORG : KW.test(tk) ? YEL : '#F2EEE4'; txt(g, tk, xx, yy, o.px || 28, { color: col, fam: 'JBMono', wt: 700 }); xx += g.measureText(tk).width; });
    const u = o.under ? o.under(i) : 0; if (u > 0) { const lead = g.measureText(l.match(/^\s*/)[0]).width, tw = g.measureText(l.trim()).width; g.fillStyle = YEL; g.fillRect(-w / 2 + 28 + lead, yy + 24, tw * eo(u), 8); g.fillStyle = '#111'; for (let s = 0; s < tw * eo(u); s += 32) g.fillRect(-w / 2 + 28 + lead + s, yy + 24, 14, 8); } });
  g.restore(); }

// ───────── screen kit ─────────
function headline(g, lines, y0, size, t, t0, hot = []) {   // split-flap: every character flips through letters, then settles
  g.save(); g.font = `900 ${size}px InterTight`; const lh = size * 1.2, bw = Math.min(1010, Math.max(...lines.map(l => g.measureText(l).width)) + 100), bh = lines.length * lh + 46, x0 = CX - bw / 2;
  g.fillStyle = 'rgba(11,11,11,0.94)'; rr(g, x0, y0, bw, bh, 12); g.fill(); g.fillStyle = 'rgba(0,0,0,0.6)'; lines.forEach((l, i) => g.fillRect(x0 + 20, y0 + 23 + lh * (i + 0.5) - 1, bw - 40, 2));
  let n = 0; lines.forEach((l, i) => { let x = CX - g.measureText(l).width / 2; const yy = y0 + 23 + lh * (i + 0.5);
    l.split(' ').forEach(w => { const on = hot.includes(w.replace(/[^\w]/g, '').toLowerCase()); [...(w + ' ')].forEach(ch => { const k = seg(t, t0 + n * 0.018, t0 + n * 0.018 + 0.22); n++; const cw = g.measureText(ch).width;
        const show = k >= 1 || ch === ' ' ? ch : k <= 0 ? ' ' : FL_CH[(Math.floor(k * 12) + n * 5) % FL_CH.length]; g.save(); g.translate(x + cw / 2, yy); g.scale(1, k >= 1 ? 1 : 0.6 + 0.4 * Math.abs(Math.cos(k * 12))); txt(g, show, 0, 0, size, { color: on ? ORG : '#F2EEE4', align: 'center', wt: 900 }); g.restore(); x += cw; }); }); }); g.restore(); }
function sign(g, x, y, plain, term, a, rot = 0) {   // yellow railway signboard
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.6), 1.2); g.scale(1, k); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 16) + 90;
  lift(g, 10, 0.4); g.fillStyle = YEL; rr(g, -w / 2, -58, w, 116, 8); g.fill(); flat(g); g.strokeStyle = INK; g.lineWidth = 4; rr(g, -w / 2 + 8, -50, w - 16, 100, 6); g.stroke();
  txt(g, plain, 0, -16, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 28, 26, { color: '#5A3A00', align: 'center', wt: 800, fam: 'JBMono' }); g.restore(); }
function bubble(g, x, y, s, a, w = 780, tail = 1) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const k = back(clamp(a * 1.5), 1.3); g.translate(x, y); g.scale(k, k); lift(g, 12, 0.4); g.fillStyle = '#FFFFFF'; rr(g, -w / 2, -60, w, 120, 26); g.fill();
  g.beginPath(); g.moveTo(tail * (w / 2 - 80), 52); g.lineTo(tail * (w / 2 - 30), 120); g.lineTo(tail * (w / 2 - 150), 56); g.fill(); flat(g); txt(g, s, 0, 2, 36, { color: INK, align: 'center', wt: 900 }); g.restore(); }
function chip(g, y, s, a, bg, fg = INK, px = 32) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); g.font = `900 ${px}px InterTight`; const w = g.measureText(s).width + 64; g.fillStyle = bg; rr(g, CX - w / 2, y - 37, w, 74, 37); g.fill(); txt(g, s, CX, y, px, { color: fg, align: 'center', wt: 900 }); g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: -520, dolly: 0.08 }], [C.s2 - 0.2, { x: 0, y: -500, dolly: 0.0 }, 'lin'],
    [C.s2 + 0.8, { x: 120, y: -160, dolly: -0.12, rot: -0.012 }, 'o'], [C.s3 - 0.2, { x: 140, y: -160, dolly: -0.1, rot: -0.012 }, 'lin'],
    [C.s3 + 1.1, { x: OFF - 60, y: -260, dolly: -0.55, rot: 0 }, 'io'], [C.s4 - 0.2, { x: OFF - 60, y: -260, dolly: -0.52 }, 'lin'],
    [C.s4 + 1.0, { x: J1, y: -320, dolly: -0.1 }, 'io'], [C.s5 - 0.2, { x: J1, y: -320, dolly: -0.06 }, 'lin'],
    [C.s5 + 1.0, { x: F2 - 100, y: -380, dolly: -0.1, rot: 0.01 }, 'i'], [C.s6 - 0.2, { x: F2 - 100, y: -380, dolly: -0.07, rot: 0.01 }, 'lin'],
    [C.s6 + 1.0, { x: E3, y: -280, dolly: -0.2, rot: 0 }, 'o'], [C.s7 - 0.2, { x: E3, y: -260, dolly: -0.26 }, 'lin'],
    [C.s7 + 1.0, { x: D4, y: -260, dolly: 0.05 }, 'io'], [C.s8 - 0.2, { x: D4, y: -260, dolly: 0.09 }, 'lin'],
    [C.s8 + 1.4, { x: HIRE, y: -700, dolly: -0.2 }, 'io'], [C.s9 - 0.2, { x: HIRE, y: -700, dolly: -0.17 }, 'lin'],
    [C.s9 + 1.8, { x: 3800, y: -600, dolly: -1.0 }, 'io'], [C.end, { x: 3800, y: -620, dolly: -1.05 }]];
  const cam = camAt(keys, t);
  g.fillStyle = EMB; g.fillRect(0, 0, W, H); keyLight(g, { x: 240, y: 200, r: 1500, warm: 'rgba(255,170,100,0.14)' });
  layer(g, cam, 1.9, g2 => { g2.fillStyle = '#140C0A'; g2.fillRect(-4400, -3000, 16000, 3600); g2.fillStyle = 'rgba(255,138,61,0.10)'; for (let x = -4400; x < 11600; x += 500) g2.fillRect(x, -1400, 260, 40); }, { dof: 0.4 });   // far platform lights
  layer(g, cam, 1, g2 => { concourse(g2);
    // departure board + interviewer's desk
    flapBoard(g2, 0, -1000, ['FOR ALL ENTRIES', 'VS  JOIN'], t, -1, 760);
    lift(g2, 10, 0.4); g2.fillStyle = '#4A2A1C'; g2.fillRect(-520, 140, 560, 34); flat(g2); g2.fillStyle = '#33201A'; g2.fillRect(-500, 174, 28, FL - 174); g2.fillRect(10, 174, 28, FL - 174);
    if (t > C.s2 - 0.3 && t < C.s4) torn(g2, 330, -330, ['JOIN.', 'Always faster.'], t > C.tearW ? seg(t, C.tearW, C.tearW + 0.8) : 0, t > C.stampW ? seg(t, C.stampW, C.stampW + 0.5) : 0);
    // back office (JOIN) vs counter window (FAE): the term
    { const jk = t > C.dbW ? seg(t, C.dbW, C.dbW + 1.2) : 0; register(g2, OFF - 620 + jk * 120, -60, 'EKKO', 'PO headers', '#7A3B26'); register(g2, OFF - 260 - jk * 120, -60, 'EKPO', 'PO items', '#3D5A6A');
      if (jk >= 1) ticket(g2, OFF - 440, -420, ['one chart, one trip'], { w: 460, px: 30, a: seg(t, C.dbW + 1.2, C.dbW + 1.6) });
      txt(g2, 'BACK OFFICE: the database matches', OFF - 440, -640, 32, { color: YEL, align: 'center', wt: 900 });
      window_(g2, OFF + 470, -40); const lk = t > C.listW ? seg(t, C.listW, C.listW + 1.0) : 0; ticket(g2, lerp(OFF + 1000, OFF + 470, eo(lk)), -230, ['4500017', '4500023', '4500031'], { w: 300, mono: true, px: 30, a: lk > 0 ? 1 : 0, rot: 0.04 });
      txt(g2, 'COUNTER: your list, row by row', OFF + 470, -640, 32, { color: YEL, align: 'center', wt: 900 }); }
    // 1 JOIN
    register(g2, J1 - 300, 160, 'EKKO', 'headers', '#7A3B26'); register(g2, J1 + 40, 160, 'EKPO', 'items', '#3D5A6A'); printer(g2, J1 + 420, 240);
    { const pk = t > C.oneW ? seg(t, C.oneW, C.oneW + 1.0) : 0; if (pk > 0) ticket(g2, J1 + 420, 240 - eo(pk) * 230, ['4500017 / 10 / 5,000', '4500017 / 20 / 1,200'], { w: 420, px: 24, mono: true }); }
    codeCard(g2, J1, -560, '1 · BOTH TABLES IN THE DATABASE: JOIN', ['SELECT FROM ekko AS h', '  INNER JOIN ekpo AS i ON i~ebeln = h~ebeln', '  FIELDS h~ebeln, i~ebelp, i~netwr', '  INTO TABLE @DATA(lt_po).'], { w: 940, px: 27, under: i => i === 1 && t > C.oneW ? seg(t, C.oneW, C.oneW + 0.5) : 0 });
    // 2 FAE: Excel list -> counter
    { lift(g2, 10, 0.4); g2.fillStyle = '#1D6B3A'; rr(g2, F2 - 520, 0, 260, 320, 10); g2.fill(); flat(g2); g2.fillStyle = '#fff'; for (let i = 0; i < 5; i++) g2.fillRect(F2 - 500, 30 + i * 56, 220, 40); txt(g2, 'XLSX', F2 - 390, 300, 30, { color: '#fff', align: 'center', wt: 900 });
      const fk = t > C.memW ? seg(t, C.memW, C.memW + 1.2) : 0; for (let i = 0; i < 3; i++) ticket(g2, lerp(F2 - 390, F2 + 250 + i * 40, eo(clamp(fk * 1.4 - i * 0.2))), 120 + i * 20 - Math.sin(clamp(fk * 1.4 - i * 0.2) * Math.PI) * 120, ['45000' + [17, 23, 31][i]], { w: 260, mono: true, px: 30, a: fk > 0 ? 1 : 0 });
      txt(g2, 'lt_upload  (only in memory)', F2 - 390, -60, 28, { color: ORG, align: 'center', wt: 900, fam: 'JBMono' }); }
    codeCard(g2, F2, -640, '2 · LIST ONLY IN MEMORY: FOR ALL ENTRIES', ['SELECT FROM ekpo', '  FIELDS ebeln, ebelp, netwr', '  FOR ALL ENTRIES IN @lt_upload', '  WHERE ebeln = @lt_upload-ebeln', '  INTO TABLE @DATA(lt_items).'], { w: 920, under: i => i === 2 && t > C.memW ? seg(t, C.memW + 0.3, C.memW + 0.8) : 0 });
    // 3 empty list: blank form -> endless printout
    { window_(g2, E3 - 250, 40); ticket(g2, E3 - 250, -150, ['( empty )'], { w: 300, px: 30, a: t > C.s7 ? 1 : 0 }); printer(g2, E3 + 330, 80);
      const ek = t > C.emptyW ? seg(t, C.emptyW, C.emptyW + 2.2) : 0; if (ek > 0) { g2.fillStyle = TIX; const len = ek * 900; g2.fillRect(E3 + 210, 124, 240, len); g2.fillStyle = 'rgba(23,18,15,0.35)'; for (let y = 140; y < 124 + len; y += 30) g2.fillRect(E3 + 230, y, 200, 8);
        g2.save(); g2.globalAlpha = clamp(ek * 3); txt(g2, 'WHERE ignored: every row of EKPO', E3 + 330, -220, 36, { color: RED, align: 'center', wt: 900 }); g2.restore(); }
      codeCard(g2, E3, -760, '3 · NEVER EMPTY', ['IF lt_upload IS NOT INITIAL.', '  SELECT ... FOR ALL ENTRIES IN @lt_upload', 'ENDIF.'], { w: 900, px: 27, a: t > C.checkW ? seg(t, C.checkW, C.checkW + 0.5) : 0, under: i => i === 0 && t > C.checkW ? seg(t, C.checkW + 0.4, C.checkW + 0.9) : 0 }); }
    // 4 duplicates: two equal tickets fuse
    { const dk = t > C.dupW ? seg(t, C.dupW, C.dupW + 1.0) : 0, fix = t > C.keyW ? seg(t, C.keyW, C.keyW + 0.6) : 0;
      if (fix <= 0) { ticket(g2, D4 - 250 * (1 - eo(dk)), -260, ['4500017 · 100.00'], { w: 440, mono: true, px: 30 }); ticket(g2, D4 + 250 * (1 - eo(dk)), -150 + 110 * eo(dk) - 110 * eo(dk) - (dk >= 1 ? 110 : 0) * 0, ['4500017 · 100.00'], { w: 440, mono: true, px: 30, a: 1 - seg(dk, 0.8, 1) }); }
      else { ticket(g2, D4, -300, ['4500017 · 10 · 100.00'], { w: 520, mono: true, px: 28 }); ticket(g2, D4, -170, ['4500017 · 20 · 100.00'], { w: 520, mono: true, px: 28, a: fix }); }
      chalk(g2, D4, 40, fix > 0 ? 'total 200.00' : dk >= 1 ? 'total 100.00  (should be 200)' : 'total ...', fix > 0 ? GRN : dk >= 1 ? RED : '#F2EEE4');
      sign(g2, D4, 220, 'Add the key field', 'FIELDS ebeln, ebelp, netwr', fix, 0.01); }
    // hire board
    flapBoard(g2, HIRE, -980, ['DB TABLES   ->  JOIN / CDS', 'LIST IN MEMORY -> FAE', 'NEVER EMPTY  FULL KEYS'], t, C.s8 + 0.6, 1060);
    // interviewer (asker) and fresher
    actor(g2, -260, FL - 170, 1.3, t, 'boss', SEED(), { pose: t < C.s2 ? 'cross' : t < C.s3 ? 'point' : 'cross', mood: t > C.s9 ? 'happy' : t > C.s2 && t < C.s3 ? 'smug' : 'neutral', look: 1 });
    actor(g2, 380, FL - 170, 1.3, t, 'intern', SEED() + 'f', { pose: t < C.stampW ? 'point' : t < C.s4 ? 'shrug' : t > C.s9 ? 'cheer' : 'stand', mood: t > C.whenW && t < C.s4 ? 'sweat' : t > C.s9 ? 'happy' : 'neutral', look: -1 });
  });
  layer(g, cam, 0.58, g2 => { g2.fillStyle = 'rgba(245,197,24,0.75)'; [[-700, 1220], [2000, 1260], [4600, 1230], [7100, 1250]].forEach(([x, y]) => { g2.fillRect(x - 24, y, 48, 600); g2.fillRect(x - 160, y, 320, 40); }); }, { dof: 0.7 });   // foreground pillars, blurred
  // ───── screen layer ─────
  if (t < C.s2) headline(g, ['Interviewer asks:', 'FOR ALL ENTRIES', 'or JOIN?'], 230, 76, t, -2, ['entries', 'join']);
  else if (t < C.s3) { headline(g, ['"So when would you', 'use FOR ALL ENTRIES?"'], 240, 66, t, C.s2, ['when']); bubble(g, CX - 120, 640, 'So when would you use it?', seg(t, C.whenW - 0.2, C.whenW + 0.3), 680, -1);
    sign(g, CX, 1500, 'Most freshers: JOIN, always faster', 'the wrong answer', seg(t, C.sayW, C.sayW + 0.5), -0.015); }
  else if (t < C.s4) { headline(g, ['Who does', 'the matching?'], 240, 78, t, C.s3, ['matching']); sign(g, CX, 1500, 'Database matches two tables', 'JOIN', seg(t, C.dbW + 0.4, C.dbW + 0.8), 0.01); if (t > C.listW) sign(g, CX, 1500, 'Rows for each entry of your list', 'FOR ALL ENTRIES', seg(t, C.listW + 0.2, C.listW + 0.6), -0.01); }
  else if (t < C.s5) headline(g, ['1 · Both in the', 'database? JOIN'], 240, 76, t, C.s4, ['join']);
  else if (t < C.s6) headline(g, ['2 · List only', 'in memory? FAE'], 240, 76, t, C.s5, ['memory']);
  else if (t < C.s7) headline(g, ['3 · Empty list', '= whole table'], 240, 78, t, C.s6, ['empty', 'whole']);
  else if (t < C.s8) headline(g, ['4 · Duplicates', 'disappear'], 240, 80, t, C.s7, ['disappear']);
  else if (t < C.s9) { headline(g, ['The line that', 'gets you hired'], 240, 76, t, C.s8, ['hired']); sign(g, CX, 1500, 'On HANA: prefer JOIN or a CDS view', 'FAE only for lists in memory', seg(t, C.hanaW, C.hanaW + 0.5), 0.01); }
  else { headline(g, ['FAE with an', 'empty list?'], 240, 78, t, C.s9, ['empty']);
    chip(g, 1180, 'Comment what it reads', seg(t, C.cmW - 0.1, C.cmW + 0.4), ORG, INK, 34);
    chip(g, 1290, 'Send this to someone with an SAP interview', seg(t, C.sendW - 0.1, C.sendW + 0.4), TIX, INK, 28); }
  vignette(g, 0.5); grain(g, t, 0.045); g.restore();
}
function chalk(g, x, y, s, col) { g.fillStyle = '#0B0B0B'; rr(g, x - 330, y - 46, 660, 92, 10); g.fill(); txt(g, s, x, y, 36, { color: col, align: 'center', wt: 900, fam: 'JBMono' }); }
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.05]]),
  wrong: S(2, s => { C.sayW = K(s, 'join', 0.25); C.stampW = Math.max(C.sayW + 1.0, K(s, 'faster', 0.35, C.sayW)) + 0.3; C.whenW = Math.max(C.stampW + 0.8, K(s, 'when', 0.6, C.stampW)); C.tearW = Math.max(C.whenW + 1.0, K(s, 'silence', 0.92, C.whenW)); return [['bump', C.stampW], ['pop', C.whenW], ['error', C.tearW]]; }),
  term: S(3, s => { C.dbW = K(s, 'database', 0.3); C.listW = Math.max(C.dbW + 2.0, K(s, 'list', 0.6, C.dbW)); return [['land', C.dbW + 1.2], ['tick', C.listW]]; }),
  join: S(4, s => { C.oneW = K(s, 'trip', 0.55); return [['tick', s.t0 + 0.3], ['snap', C.oneW]]; }),
  fae: S(5, s => { C.memW = K(s, 'memory', 0.35); return [['tick', s.t0 + 0.3], ['snap', C.memW + 0.4]]; }),
  empty: S(6, s => { C.emptyW = K(s, 'ignores', 0.45); C.checkW = Math.max(C.emptyW + 1.0, K(s, 'check', 0.2) < C.emptyW ? C.emptyW + 2.0 : K(s, 'check', 0.2)); return [['tick', s.t0 + 0.3], ['error', C.emptyW + 0.3], ['snap', C.checkW]]; }),
  dup: S(7, s => { C.dupW = K(s, 'duplicate', 0.25); C.keyW = Math.max(C.dupW + 2.0, K(s, 'key', 0.6, C.dupW)); return [['error', C.dupW + 1.0], ['tick', C.keyW]]; }),
  hire: S(8, s => { C.hanaW = K(s, 'hana', 0.35); return [['land', s.t0 + 0.6], ['snap', C.hanaW]]; }),
  recap: S(9, s => { C.cmW = K(s, 'comment', 0.45); C.sendW = Math.max(C.cmW + 0.8, K(s, 'send', 0.75, C.cmW)); return [['pop', C.cmW], ['pop', C.sendW]]; }),
};
