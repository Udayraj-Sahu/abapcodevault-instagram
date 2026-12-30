// CDS & RAP Mastery Day 19: DCL, security without AUTHORITY-CHECK (cinematic engine, 31 Dec 2026)
// CREATIVE DIRECTION: "The office tower lift with key-card floors". Each report that runs its own AUTHORITY-CHECK is a
// guard at a floor door (50 guards, one chair empty -> the intern walks into the export floor). Access control (DCL)
// puts ONE rule in the lift itself: it stops only at the floors your key card (PFCG role) opens.
// One vertical world: LOBBY (y 0) -> FLOOR 1 OR -> FLOOR 2 RE -> FLOOR 3 ZEX export -> MACHINE ROOM (controller = DCL).
// Motion: headline = LIFT DOORS part from the centre and reveal the line; wrong = the '50 AUTHORITY-CHECKs' sticky note is
// SQUASHED between closing doors; entrance = guard chairs RISE out of the floor slab; emphasis = a cyan KEY-CARD SCAN line;
// labels = steel FLOOR-BUTTON plates; numbers = a SEVEN-SEGMENT floor display.
import { H_ } from '../reel.js';
import { actor } from '../cast.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
import { seriesTag, bonusPill, followChip } from './_series.js';
const { cue } = H_;
const NIGHT = '#070B1E', NAVY = '#12204A', GLASS = '#1A2D5E', CYAN = '#4FD8FF', ICE = '#E9F4FF', RED = '#FF5A6E', GRN = '#7CF29A', STEEL = '#9AA6B8', STEEL2 = '#6C7789', INK = '#0A0F22', AMB = '#FFC56B';
const C = {}, TAU = Math.PI * 2;
const FH = 560, FY = i => -i * FH;   // floor i surface y (0 = lobby)
const FLOORS = [null, ['OR', 'domestic orders'], ['RE', 'returns'], ['ZEX', 'export orders']];
const SEED = () => (globalThis.STYLE || {}).cast_seed || 'lift';
const at = (w, d = 0.5) => (t => (t > (w ?? 99) ? seg(t, w, w + d) : 0));

function tower(g, t) {
  g.fillStyle = '#0C1430'; g.fillRect(-620, FY(5) - 200, 1240, FH * 5 + 400);   // tower body
  for (let i = 0; i <= 4; i++) {   // floor slabs
    const y = FY(i); g.fillStyle = '#1E2C55'; g.fillRect(-620, y, 1240, 26); g.fillStyle = 'rgba(79,216,255,0.35)'; g.fillRect(-620, y + 26, 1240, 3);
  }
  g.fillStyle = 'rgba(79,216,255,0.07)'; g.fillRect(-150, FY(4.6), 300, FH * 4.6 + 26);   // glass shaft
  g.strokeStyle = 'rgba(79,216,255,0.4)'; g.lineWidth = 3; g.strokeRect(-150, FY(4.6), 300, FH * 4.6 + 26);
  for (let i = 1; i <= 3; i++) { const [c, n] = FLOORS[i], y = FY(i), hot = i === 3;   // floor sign on the left
    g.save(); lift(g, 8, 0.4); g.fillStyle = hot ? 'rgba(255,90,110,0.16)' : 'rgba(79,216,255,0.08)'; rr(g, -590, y - 470, 400, 440, 14); g.fill(); flat(g);
    txt(g, c, -390, y - 330, 96, { color: hot ? RED : CYAN, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, n, -390, y - 230, 34, { color: ICE, align: 'center', wt: 800 });
    for (let k = 0; k < 3; k++) { g.fillStyle = hot ? 'rgba(255,90,110,0.35)' : 'rgba(233,244,255,0.18)'; rr(g, -560 + k * 120, y - 150, 100, 70, 6); g.fill(); }   // order files
    g.restore(); }
  // machine room on the roof
  const mr = FY(4); g.fillStyle = '#141E42'; g.fillRect(-620, mr - FH, 1240, FH);
  g.save(); lift(g, 12, 0.45); g.fillStyle = '#26365F'; rr(g, -260, mr - 470, 520, 430, 16); g.fill(); flat(g);
  txt(g, 'LIFT CONTROLLER', 0, mr - 420, 30, { color: CYAN, align: 'center', wt: 900, ls: 4 }); g.restore();
  for (let k = 0; k < 9; k++) { const on = (Math.floor(t * 4) + k) % 3 === 0; g.fillStyle = on ? GRN : '#2D3D66'; g.beginPath(); g.arc(-200 + k * 50, mr - 80, 10, 0, TAU); g.fill(); }
}
function guard(g, x, y, i, present, rise, t) {   // guard chair + desk lamp, rises out of the slab; empty chair = forgotten check
  if (rise <= 0) return; const k = back(clamp(rise * 1.5), 1.6); g.save(); g.translate(x, y + (1 - k) * 160); g.globalAlpha = clamp(rise * 3);
  g.fillStyle = '#3A4A78'; rr(g, -50, -120, 100, 20, 6); g.fill(); g.fillRect(-46, -100, 10, 100); g.fillRect(36, -100, 10, 100); g.fillRect(-50, -220, 14, 110);   // chair
  g.fillStyle = '#2A3866'; rr(g, 60, -150, 150, 18, 4); g.fill(); g.fillRect(126, -132, 14, 132);   // small desk
  g.fillStyle = present ? AMB : '#555E7A'; g.beginPath(); g.moveTo(150, -150); g.lineTo(170, -200); g.lineTo(200, -200); g.lineTo(190, -150); g.fill();
  if (present) { g.fillStyle = 'rgba(255,197,107,0.18)'; g.beginPath(); g.moveTo(175, -150); g.lineTo(120, -60); g.lineTo(240, -60); g.fill(); }
  g.restore();
  if (present) actor(g, x, y - 150, 1.05, t, 'staff', SEED() + 'g' + i, { pose: 'cross', mood: 'neutral', look: -1 });
  else { txt(g, 'AUTHORITY-CHECK', x + 60, y - 260, 26, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'forgotten', x + 60, y - 226, 26, { color: RED, align: 'center', wt: 800 }); }
}
function car(g, y, open, t, who) {   // the lift car (the CDS view), doors open 0..1
  g.save(); lift(g, 14, 0.5); g.fillStyle = '#C9D2DF'; rr(g, -130, y - 430, 260, 430, 10); g.fill(); flat(g);
  g.fillStyle = '#0E1838'; g.fillRect(-120, y - 420, 240, 410);
  if (who) actor(g, 0, y - 150, 1.05, t, 'intern', SEED() + 'int', { pose: who === 'cheer' ? 'cheer' : 'stand', mood: who === 'cheer' ? 'happy' : 'smug', look: -1 });
  const d = 120 * eio(clamp(open)); g.fillStyle = STEEL; g.fillRect(-120, y - 420, 120 - d, 410); g.fillRect(d, y - 420, 120 - d, 410);
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(-120, y - 420, 30, 410);
  txt(g, 'ZI_SalesOrder', 0, y - 455, 28, { color: CYAN, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
function reader(g, x, y, a, t, ok) {   // key-card reader inside the lift = the DCL role
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); const k = back(clamp(a * 1.4), 1.6); g.scale(k, k);
  lift(g, 10, 0.45); g.fillStyle = '#1B2A55'; rr(g, -70, -110, 140, 220, 16); g.fill(); flat(g); g.strokeStyle = CYAN; g.lineWidth = 3; rr(g, -70, -110, 140, 220, 16); g.stroke();
  const sy = -80 + ((t * 120) % 160); g.fillStyle = 'rgba(79,216,255,0.7)'; g.fillRect(-56, sy, 112, 4);
  g.fillStyle = ok ? GRN : CYAN; g.beginPath(); g.arc(0, 70, 14, 0, TAU); g.fill(); txt(g, 'DCL', 0, -20, 34, { color: ICE, align: 'center', wt: 900, fam: 'JBMono' }); g.restore();
}
// ───── screen-space pieces ─────
function doors(g, lines, y0, size, t, t0, hot = []) {   // headline: lift doors part from the centre, line by line
  const lh = size * 1.25;
  lines.forEach((l, i) => { const s = t - (t0 + i * 0.3); if (s < 0) return; const k = eio(clamp(s / 0.5)), y = y0 + i * lh;
    g.save(); g.font = `900 ${size}px InterTight`; const w = g.measureText(l).width + 70;
    g.fillStyle = 'rgba(7,11,30,0.85)'; rr(g, CX - w / 2, y - lh / 2, w, lh - 6, 10); g.fill();
    g.save(); g.beginPath(); g.rect(CX - (w / 2) * k, y - lh / 2, w * k, lh); g.clip();
    let x = CX - (w - 70) / 2; l.split(' ').forEach(wd => { const on = hot.includes(wd.replace(/[^\w]/g, '').toLowerCase()); txt(g, wd, x, y, size, { color: on ? CYAN : ICE, wt: 900 }); x += g.measureText(wd + ' ').width; });
    g.restore();
    if (k < 1) { const half = (w / 2) * (1 - k), gr = g.createLinearGradient(0, y - lh / 2, 0, y + lh / 2); gr.addColorStop(0, '#B9C3D2'); gr.addColorStop(1, '#7B8698'); g.fillStyle = gr;
      g.fillRect(CX - w / 2, y - lh / 2, half, lh - 6); g.fillRect(CX + w / 2 - half, y - lh / 2, half, lh - 6); g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(CX - w / 2 + half - 3, y - lh / 2, 3, lh - 6); g.fillRect(CX + w / 2 - half, y - lh / 2, 3, lh - 6); }
    g.restore(); });
}
function bigLine(g, s, t) {   // FIRST SECOND: one big centred line, 0-2 s
  const a = 1 - seg(t, 1.85, 2.15); if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(7,11,30,0.86)'; rr(g, 50, 790, 980, 310, 22); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
  s.split(' | ').forEach((l, i) => txt(g, l, CX, 885 + i * 125, 104, { color: i ? RED : ICE, align: 'center', wt: 900 })); g.restore();
}
function plate(g, x, y, plain, term, a, lit) {   // steel floor-button plate label
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.translate(x, y); const k = eo(clamp(a * 1.5)); g.translate(0, (1 - k) * 40);
  g.font = '900 36px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 15) + 150;
  lift(g, 10, 0.45); const gr = g.createLinearGradient(0, -64, 0, 64); gr.addColorStop(0, '#C5CEDB'); gr.addColorStop(1, '#8B96A8'); g.fillStyle = gr; rr(g, -w / 2, -64, w, 128, 18); g.fill(); flat(g);
  g.fillStyle = seg(a, 0.3, 0.6) > 0.5 || lit ? CYAN : '#56627A'; g.beginPath(); g.arc(-w / 2 + 52, 0, 24, 0, TAU); g.fill(); g.strokeStyle = '#4A5568'; g.lineWidth = 4; g.stroke();
  txt(g, plain, 26, -18, 36, { color: INK, align: 'center', wt: 900 }); txt(g, term, 26, 30, 23, { color: '#123A66', align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
}
function seg7(g, x, y, s, col, a, label) {   // seven-segment floor display
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); g.fillStyle = '#05070F'; rr(g, x - 230, y - 70, 460, 140, 14); g.fill(); g.strokeStyle = '#2D3D66'; g.lineWidth = 4; g.stroke();
  g.save(); g.shadowColor = col; g.shadowBlur = 18; txt(g, s, x - 110, y + 2, 84, { color: col, align: 'center', wt: 800, fam: 'JBMono' }); g.restore();
  txt(g, label, x + 20, y, 30, { color: ICE, wt: 800 }); g.restore();
}
function scan(g, x, y, w, k) {   // key-card scan line across a token
  if (k <= 0) return; g.save(); const p = clamp(k * 1.6), xx = x - w / 2 + w * p; g.fillStyle = 'rgba(79,216,255,0.22)'; g.fillRect(x - w / 2, y - 24, (xx - (x - w / 2)), 48);
  g.fillStyle = CYAN; g.shadowColor = CYAN; g.shadowBlur = 16; g.fillRect(xx - 2, y - 30, 4, 60); g.restore();
}
function sticky(g, a, squash) {   // the wrong way: '50 AUTHORITY-CHECKs' sticky note, squashed between closing doors
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3) * (1 - seg(squash, 0.75, 1)); const sx = 1 - 0.85 * eio(clamp(squash * 1.4));
  g.translate(CX, 1060 + seg(squash, 0.7, 1) * 300); g.rotate(-0.04); g.scale(sx, 1);
  lift(g, 10, 0.4); g.fillStyle = '#FFE36B'; rr(g, -330, -110, 660, 220, 6); g.fill(); flat(g);
  txt(g, '50 x AUTHORITY-CHECK', 0, -30, 46, { color: INK, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'one in every report', 0, 40, 36, { color: '#5A4A10', align: 'center', wt: 800 }); g.restore();
  if (squash > 0 && squash < 1) { const d = 540 * (1 - eio(clamp(squash * 1.4))); g.fillStyle = STEEL; g.fillRect(0, 900, CX - d, 330); g.fillRect(CX + d, 900, W, 330); }
}
const KW = /^(define|view|entity|as|select|from|role|grant|on|where|aspect|key|\{|\})$/;
function code(g, a, t) {   // controller screen: the view annotation + the DCL role
  if (a <= 0) return; const V = ['@AccessControl.authorizationCheck: #CHECK', 'define view entity ZI_SalesOrder ...'];
  const L = ['@MappingRole: true', 'define role ZI_SalesOrder {', '  grant select on ZI_SalesOrder', '    where ( SalesOrderType ) =', '      aspect pfcg_auth( V_VBAK_AAT,', '               AUART, ACTVT = \'03\' );', '}'];
  g.save(); g.globalAlpha = clamp(a * 2); lift(g, 18, 0.5); g.fillStyle = '#0B1433'; rr(g, 40, 520, 1000, 670, 16); g.fill(); flat(g); g.strokeStyle = 'rgba(79,216,255,0.5)'; g.lineWidth = 3; rr(g, 40, 520, 1000, 670, 16); g.stroke();
  txt(g, 'IN THE VIEW', 70, 565, 24, { color: CYAN, wt: 900, ls: 3 });
  V.forEach((l, i) => txt(g, l, 70, 620 + i * 50, 27, { color: i ? '#8FA0C8' : '#FFB3C0', wt: 700, fam: 'JBMono' }));
  const k1 = at(C.chkW, 0.7)(t) * (1 - at(C.chkW + 1.4)(t)); scan(g, 470, 620, 760, k1);
  txt(g, 'ACCESS CONTROL (DCL)', 70, 760, 24, { color: CYAN, wt: 900, ls: 3 });
  L.forEach((l, i) => { const la = at((C.roleW ?? 99) + i * 0.35, 0.4)(t); if (la <= 0) return; let x = 70; const y = 815 + i * 56;
    l.split(/(\s+)/).forEach(tk => { if (!tk) return; g.font = '700 28px JBMono'; const tw = g.measureText(tk).width;
      const col = tk.startsWith('@') ? '#FFB3C0' : tk.startsWith("'") ? GRN : KW.test(tk) ? CYAN : /pfcg_auth|V_VBAK_AAT|AUART|ACTVT/.test(tk) ? AMB : ICE;
      g.save(); g.globalAlpha *= clamp(la * 2); txt(g, tk, x, y, 28, { color: col, fam: 'JBMono', wt: 700 }); g.restore(); x += tw; }); });
  scan(g, 520, 815 + 4 * 56, 820, at(C.objW, 0.8)(t) * (1 - at(C.objW + 2.2)(t)));
  g.restore();
}
function bonusCard(g, t) {
  const k = at(C.s7, 0.6)(t); if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); const s = back(clamp(k), 1.4); g.translate(CX, 900); g.scale(s, s); g.translate(-CX, -900);
  lift(g, 20, 0.5); g.fillStyle = CYAN; rr(g, 50, 540, 980, 740, 22); g.fill(); flat(g); g.fillStyle = '#0B1433'; rr(g, 64, 554, 952, 712, 16); g.fill();
  txt(g, 'SENIOR BONUS', CX, 610, 32, { color: CYAN, align: 'center', wt: 900, ls: 4 }); txt(g, 'No matching role = 0 rows', CX, 680, 46, { color: ICE, align: 'center', wt: 900 });
  const a1 = at(C.zeroW, 0.5)(t), a2 = at(C.privW, 0.5)(t);
  if (a1 > 0) { g.save(); g.globalAlpha = clamp(a1 * 2); g.fillStyle = '#05070F'; rr(g, 140, 730, 800, 230, 12); g.fill();
    ['SalesOrder', 'Type', 'NetAmount'].forEach((h, i) => txt(g, h, 180 + i * 260, 770, 28, { color: '#8FA0C8', wt: 800, fam: 'JBMono' }));
    txt(g, '0 rows', CX, 860, 56, { color: AMB, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'no error · no dump · just empty', CX, 925, 30, { color: ICE, align: 'center', wt: 800 }); g.restore(); }
  if (a2 > 0) { g.save(); g.globalAlpha = clamp(a2 * 2); g.fillStyle = 'rgba(255,90,110,0.14)'; rr(g, 120, 1000, 840, 220, 14); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; g.stroke();
    txt(g, 'WITH PRIVILEGED ACCESS', CX, 1060, 36, { color: RED, align: 'center', wt: 900, fam: 'JBMono' }); txt(g, 'skips the rule: the service lift', CX, 1120, 32, { color: ICE, align: 'center', wt: 800 });
    txt(g, 'trusted code only', CX, 1170, 30, { color: AMB, align: 'center', wt: 800 }); g.restore(); }
  g.restore();
}

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: 0, y: FY(2) - 300, dolly: -0.35, rot: 0.01 }], [C.s2, { x: 0, y: FY(3) - 160, dolly: -0.25, rot: 0 }, 'o'], [C.s3 - 0.1, { x: 0, y: FY(3) - 190, dolly: -0.22, rot: 0.003 }, 'lin'],
    [C.s3 + 1.1, { x: 200, y: FY(0) - 240, dolly: -0.1, rot: -0.007 }, 'io'], [C.s4 - 0.1, { x: 210, y: FY(0) - 230, dolly: -0.08 }, 'lin'],
    [C.s4 + 1.4, { x: 120, y: FY(1) - 200, dolly: -0.32 }, 'io'], [(C.missW ?? C.s4 + 4) - 0.6, { x: 120, y: FY(2) - 200, dolly: -0.32 }, 'io'], [C.missW ?? C.s4 + 4, { x: 120, y: FY(3) - 200, dolly: -0.3, rot: 0.004 }, 'io'], [C.s5 - 0.1, { x: 110, y: FY(3) - 210, dolly: -0.28 }, 'lin'],
    [C.s5 + 1.4, { x: -60, y: FY(1) - 230, dolly: -0.18, rot: 0.007 }, 'i'], [C.s6 - 0.1, { x: -60, y: FY(1) - 230, dolly: -0.15, rot: 0 }, 'lin'], [C.s6 + 1.0, { x: 0, y: FY(4) - 300, dolly: -0.2 }, 'io'], [C.s7 - 0.2, { x: 0, y: FY(4) - 300, dolly: -0.12 }, 'lin'],
    [C.s7 + 1.2, { x: 0, y: FY(1) - 230, dolly: -0.3 }, 'io'], [C.s8 - 0.1, { x: 0, y: FY(1) - 230, dolly: -0.3 }, 'lin'], [C.end, { x: 0, y: FY(2) - 100, dolly: -1.3, rot: 0 }, 'io']];
  const cam = camAt(keys, t);
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, NIGHT); sky.addColorStop(1, NAVY); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  keyLight(g, { x: 260, y: 240, r: 1400, warm: 'rgba(79,216,255,0.10)' });
  layer(g, cam, 2.4, g2 => { for (let x = -4000; x < 4000; x += 260) { const h = 900 + ((x * 7919) % 900 + 900) % 900; g2.fillStyle = '#0A1230'; g2.fillRect(x, 600 - h, 200, h + 2600);
    for (let wy = 600 - h + 50; wy < 3000; wy += 90) for (let wx = x + 24; wx < x + 180; wx += 54) { g2.fillStyle = ((wx * 13 + wy * 7) % 6 === 0) ? 'rgba(79,216,255,0.35)' : 'rgba(233,244,255,0.05)'; g2.fillRect(wx, wy, 26, 40); } } }, { dof: 0.4 });
  layer(g, cam, 1, g2 => { tower(g2, t);
    // guards on each floor door (break), chair on floor 3 empty
    const gr = at(C.guardW, 0.8)(t) * (1 - at((C.s5 ?? 99) + 1.0, 0.8)(t));
    [1, 2, 3].forEach(i => guard(g2, 360, FY(i), i, i !== 3, gr * clamp(1 - (i - 1) * 0.0), t));
    // lift car: hook at floor 3 open with intern; ask: down in lobby; bonus: empty car at floor 1
    let cy = FY(3), open = 1, who = 'smug';
    if (t < C.s3) { cy = lerp(FY(2), FY(3), eo(seg(t, 0, 0.9))); open = seg(t, 0.7, 1.4); }
    else if (t < C.s4) { cy = lerp(FY(3), FY(0), eio(seg(t, C.s3, C.s3 + 1.1))); open = seg(t, C.s3 + 1.1, C.s3 + 1.6); who = 'stand'; }
    else if (t < C.s5) { cy = lerp(FY(0), FY(3), eio(seg(t, (C.missW ?? 99) - 1.4, C.missW ?? 99))); open = seg(t, (C.missW ?? 99), (C.missW ?? 99) + 0.5); who = t > (C.missW ?? 99) ? 'smug' : 'stand'; }
    else if (t < C.s7) { cy = FY(1); open = at(C.cardW, 0.6)(t); who = 'cheer'; }
    else { cy = lerp(FY(1), FY(1), 0); open = at(C.zeroW, 0.5)(t); who = null; }
    car(g2, cy, open, t, who);
    reader(g2, -200, cy - 230, at(C.cardW - 0.2, 0.6)(t), t, t > C.cardW + 0.6);
    if (t > C.s3 - 0.1 && t < C.s4 + 1.2) { const k = seg(t, C.s3 + 0.9, C.s3 + 1.5);
      actor(g2, -420, FY(0) - 150, 1.2, t, 'intern', SEED() + 'fr', { pose: 'shrug', mood: 'think', look: 1, talk: t > C.s3 && t < C.s3 + 2.4, alpha: clamp(k * 2 + 0.3) });
      actor(g2, 420, FY(0) - 150, 1.2, t, 'boss', SEED() + 'fm', { pose: t > C.s3 + 2.6 ? 'point' : 'cross', mood: 'smug', look: -1, alpha: k }); }
  });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = 'rgba(79,216,255,0.06)'; for (let y = -3000; y < 1000; y += 420) g2.fillRect(-1600, y, 3200, 8); }, { dof: 0.9 });   // near glass mullions, blurred
  // ───── screen layer ─────
  bigLine(g, 'The intern sees | every order.', t);
  if (t < 2.0) {}
  else if (t < C.s3) doors(g, ['Bonus at the end:', 'the empty-list trap'], 360, 66, t, Math.max(2.0, C.s2), ['empty']);
  else if (t < C.s4) { doors(g, ['Why can the intern', 'see every order?'], 360, 70, t, C.s3, ['every']); plate(g, CX, 1230, 'Each floor = one order type', 'lift = CDS view ZI_SalesOrder', at(C.liftW)(t)); }
  else if (t < C.s5) { doors(g, ['Every report', 'guards itself'], 360, 72, t, C.s4, ['guards']);
    seg7(g, CX, 1220, String(Math.round(lerp(0, 50, seg(t, C.guardW, C.guardW + 1.4)))), t > C.missW ? RED : CYAN, at(C.guardW)(t), t > C.missW ? 'guards · 1 forgot' : 'guards'); }
  else if (t < C.s6) { doors(g, ['Put the rule', 'in the lift'], 360, 76, t, C.s5, ['lift']); sticky(g, 1 - at(C.s5 + 2.6, 0.3)(t), seg(t, C.s5 + 0.3, C.s5 + 1.5));
    plate(g, CX, 1120, 'Rows each user may read', 'access control  ·  written in DCL', at(C.acW)(t));
    plate(g, CX, 1270, 'Your key card', 'the user\'s role in PFCG', at(C.cardW)(t)); }
  else if (t < C.s7) { code(g, at(C.s6 - 0.2)(t), t); seg7(g, CX, 1262, t > C.autoW ? '1' : '50', t > C.autoW ? GRN : RED, at(C.roleW)(t), t > C.autoW ? 'rule, every SELECT' : 'checks to write'); }
  else if (t < C.s8) bonusCard(g, t);
  else { g.save(); g.globalAlpha = 0.72 * seg(t, C.s8, C.s8 + 0.6); g.fillStyle = NIGHT; g.fillRect(0, 560, W, 760); g.restore(); doors(g, ['One rule in the view,', 'every report safe'], 360, 66, t, C.s8, ['one', 'safe']);
    plate(g, CX, 980, 'Comment CDS', 'free CDS preview in your DMs', at(C.cmW - 0.1)(t), true);
    followChip(g, 1220, 'Day 19 of CDS & RAP Mastery · Day 20 tomorrow 10 AM', at(C.flW - 0.1)(t), { bg: ICE, fg: INK, icon: CYAN, px: 27 }); }
  seriesTag(g, 'CDS & RAP MASTERY · DAY 19', { bg: 'rgba(7,11,30,0.85)', fg: ICE, dot: CYAN, a: seg(t, 2.0, 2.4) });
  bonusPill(g, t, Math.max(2.05, C.s2), C.s7, 'SENIOR BONUS', { bg: CYAN, fg: INK, lock: INK });
  vignette(g, 0.5); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => [['land', s.t0 + 0.02]]),
  tease: S(2, s => [['pop', Math.max(2.05, s.t0 + 0.1)]]),
  ask: S(3, s => { C.liftW = Math.max(s.t0 + 2.2, K(s, 'lift', 0.6)); return [['pop', s.t0 + 0.2], ['tick', C.liftW]]; }),
  break: S(4, s => { C.guardW = Math.max(s.t0 + 1.4, K(s, 'guard', 0.4)); C.missW = Math.max(C.guardW + 2.0, K(s, 'forgets', 0.7, C.guardW)); return [['land', C.guardW], ['error', C.missW]]; }),
  term: S(5, s => { C.acW = Math.max(s.t0 + 1.8, K(s, 'access', 0.5)); C.cardW = Math.max(C.acW + 1.2, K(s, 'key', 0.8, C.acW)); return [['snap', s.t0 + 0.9], ['land', C.acW], ['tick', C.cardW]]; }),
  fix: S(6, s => { C.chkW = Math.max(s.t0 + 0.6, K(s, 'check', 0.15)); C.roleW = Math.max(C.chkW + 1.2, K(s, 'define', 0.3, C.chkW)); C.objW = Math.max(C.roleW + 2.4, K(s, 'object', 0.55, C.roleW)); C.autoW = Math.max(C.objW + 1.5, K(s, 'every', 0.85, C.objW)); return [['tick', C.chkW], ['land', C.roleW], ['tick', C.objW], ['snap', C.autoW]]; }),
  bonus: S(7, s => { C.zeroW = Math.min(s.t0 + 2.0, Math.max(s.t0 + 1.0, K(s, 'rows', 0.3))); C.privW = Math.max(C.zeroW + 1.6, K(s, 'privileged', 0.65, C.zeroW)); return [['land', s.t0 + 0.1], ['error', C.zeroW], ['tick', C.privW]]; }),
  recap: S(8, s => { C.cmW = K(s, 'comment', 0.4); C.flW = Math.max(C.cmW + 1.0, K(s, 'day', 0.7, C.cmW)); return [['pop', C.cmW], ['pop', C.flW]]; }),
};
