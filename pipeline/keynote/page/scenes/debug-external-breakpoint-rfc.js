// Debugging & performance: debug code you can't start, called by RFC from another system (cinematic engine, 11 Dec 2026)
// CREATIVE DIRECTION: "The night-shift security desk". Your SAP system is an office building at night. Another system's
// RFC call is a courier crossing the street and walking in through the revolving door. A session breakpoint is a camera
// in your own room upstairs (the courier never goes there). An external breakpoint is the lobby guard, told to call you
// when YOUR face walks in - but the courier wears another badge: the RFC user from SM59. Fix: tell the guard that badge.
// Art: midnight-blue street, sodium-free cold light, glass lobby, red alarm accent, cream ID badges, blueprint outlines.
// Motion: headlines FLICKER ON like neon tubes word by word; wrong tries are covered by a SECURITY SHUTTER rolling down;
// objects DRAW ON as outlines then fill; emphasis = CCTV FOCUS BRACKETS snap around the key object; labels = ID BADGES on
// a lanyard clip; numbers = a digital COUNTDOWN clock.
import { H_ } from '../reel.js';
import { clamp, seg, lerp, eio, eo, back, W, H, CX, CY, camAt, layer, lift, flat, rr, txt, grain, keyLight, vignette } from './_depth.js';
const { cue, seqCues } = H_;
const NIGHT = '#070A14', NIGHT2 = '#101627', GLASS = '#1B2740', CREAM = '#F3EEE2', RED = '#FF4D4D', ICE = '#9CC7FF', AMB = '#FFC857', INK = '#0D111C', MUTE = '#7D8AA6', GRN = '#3DDC84';
const C = {}, TAU = Math.PI * 2;
const OTHER = -1250, DOOR = -380, GUARD = 160, ROOM = { x: 640, y: -520 }, FL = 520;

// ───────── world ─────────
function sky(g, cam) { g.fillStyle = NIGHT; g.fillRect(0, 0, W, H);
  layer(g, cam, 2.8, g2 => { g2.fillStyle = '#0C1222'; for (let i = -10; i < 11; i++) { const h = 500 + (i * 131 % 600); g2.fillRect(i * 300, FL - h, 220, h); }
    g2.fillStyle = 'rgba(156,199,255,0.35)'; for (let i = -10; i < 11; i++) for (let j = 0; j < 6; j++) if ((i * 5 + j * 7) % 4 === 0) g2.fillRect(i * 300 + 30 + (j % 3) * 60, FL - 200 - j * 70, 26, 34);
    g2.fillStyle = CREAM; g2.globalAlpha = 0.8; g2.beginPath(); g2.arc(900, -1000, 70, 0, TAU); g2.fill(); g2.globalAlpha = 1; }, { dof: 0.35 }); }
function street(g) { g.fillStyle = '#0B0F1A'; g.fillRect(-3200, FL, 6400, 1400); g.fillStyle = 'rgba(255,200,87,0.5)'; for (let x = -3200; x < 3200; x += 220) g.fillRect(x, FL + 200, 120, 10); }
function otherBuilding(g) { const x = OTHER; lift(g, 20); g.fillStyle = '#1A2238'; g.fillRect(x - 260, FL - 1000, 520, 1000); flat(g);
  g.fillStyle = 'rgba(255,200,87,0.6)'; for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) if ((r + c) % 3) g.fillRect(x - 210 + c * 110, FL - 940 + r * 110, 60, 60);
  g.fillStyle = AMB; rr(g, x - 200, FL - 1090, 400, 70, 12); g.fill(); txt(g, 'OTHER SYSTEM', x, FL - 1054, 34, { color: INK, align: 'center', wt: 900, ls: 3 }); }
function office(g, t, draw = 1, alarm = 0, dbg = 0) {
  const x0 = DOOR - 140, x1 = ROOM.x + 300, top = -1000;
  g.save(); g.globalAlpha = draw; lift(g, 26); g.fillStyle = GLASS; g.fillRect(x0, top, x1 - x0, FL - top); flat(g);
  g.strokeStyle = 'rgba(156,199,255,0.25)'; g.lineWidth = 3; for (let y = top; y < FL; y += 180) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
  g.fillStyle = '#121A2E'; g.fillRect(x0 + 20, -320, x1 - x0 - 40, 24);   // upper floor slab
  // revolving door
  g.fillStyle = '#0E1526'; rr(g, DOOR - 110, FL - 330, 220, 330, 100); g.fill(); g.strokeStyle = ICE; g.lineWidth = 4; const a = t * 1.5; for (let i = 0; i < 3; i++) { const c = Math.cos(a + i * 2.09); g.beginPath(); g.moveTo(DOOR, FL - 300); g.lineTo(DOOR + c * 100, FL - 300); g.lineTo(DOOR + c * 100, FL - 20); g.lineTo(DOOR, FL - 20); g.stroke(); }
  // guard desk
  lift(g, 14); g.fillStyle = '#2B3550'; rr(g, GUARD - 200, FL - 180, 400, 180, 14); g.fill(); flat(g); g.fillStyle = alarm > 0 ? `rgba(255,77,77,${0.4 + 0.5 * Math.abs(Math.sin(t * 10))})` : '#1C2440'; g.fillRect(GUARD - 200, FL - 180, 400, 12);
  g.fillStyle = '#3A4A7A'; rr(g, GUARD - 52, FL - 330, 104, 150, 36); g.fill(); g.fillStyle = '#8D5B3C'; g.beginPath(); g.arc(GUARD, FL - 370, 40, 0, TAU); g.fill(); g.fillStyle = '#16203A'; g.fillRect(GUARD - 46, FL - 418, 92, 24); g.fillRect(GUARD - 30, FL - 430, 60, 16);
  // your room upstairs: desk + monitor
  const R = ROOM; g.fillStyle = '#16213A'; g.fillRect(R.x - 260, R.y - 300, 520, 500); g.fillStyle = '#2B3550'; g.fillRect(R.x - 200, R.y + 80, 400, 24);
  lift(g, 10); g.fillStyle = '#0A0F1C'; rr(g, R.x - 160, R.y - 150, 320, 210, 10); g.fill(); flat(g);
  if (dbg > 0) { g.fillStyle = `rgba(61,220,132,${0.25 + 0.5 * dbg})`; rr(g, R.x - 146, R.y - 136, 292, 182, 6); g.fill(); txt(g, 'DEBUGGER', R.x, R.y - 46, 40, { color: CREAM, align: 'center', wt: 900, ls: 3 }); }
  else for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? AMB : 'rgba(156,199,255,0.6)'; g.fillRect(R.x - 130 + (i % 3) * 16, R.y - 124 + i * 26, 70 + (i * 37 % 120), 9); }
  // a CCTV camera in your room (session breakpoint)
  g.fillStyle = '#C9D3E6'; g.save(); g.translate(R.x + 200, R.y - 250); g.rotate(0.5); rr(g, -50, -18, 100, 36, 8); g.fill(); g.restore(); g.fillStyle = RED; g.beginPath(); g.arc(R.x + 236, R.y - 226, 6 + 2 * Math.sin(t * 6), 0, TAU); g.fill();
  g.restore(); }
function courier(g, x, t, walking, badge = 'RFC_USER') { const bob = walking ? Math.abs(Math.sin(t * 8)) * 10 : 0, y = FL - bob;
  g.fillStyle = '#2E3A5C'; g.fillRect(x - 26, y - 140, 20, 140); g.fillRect(x + 6, y - 140, 20, 140);   // legs
  g.fillStyle = AMB; rr(g, x - 50, y - 300, 100, 170, 30); g.fill(); g.fillStyle = '#6B4A35'; g.beginPath(); g.arc(x, y - 340, 38, 0, TAU); g.fill(); g.fillStyle = '#1B1B22'; g.beginPath(); g.arc(x, y - 350, 38, Math.PI, TAU); g.fill();
  lift(g, 8); g.fillStyle = '#C89B6A'; rr(g, x + 30, y - 250, 90, 70, 6); g.fill(); flat(g);   // parcel
  g.fillStyle = CREAM; rr(g, x - 34, y - 270, 68, 46, 6); g.fill(); txt(g, badge.slice(0, 6), x, y - 247, 14, { color: INK, align: 'center', fam: 'JBMono', wt: 900 }); }

// ───────── overlays ─────────
function neon(g, lines, y0, px, k, hot = []) {   // words flicker on like neon tubes
  if (k <= 0) return; g.save(); g.font = `900 ${px}px InterTight`; const hh = px * 1.25, n = lines.join(' ').split(' ').length; let idx = 0;
  lines.forEach((l, li) => { const tot = g.measureText(l).width; let x = CX - tot / 2; const y = y0 + li * hh;
    l.split(' ').forEach(w => { const p = clamp(k * (n + 1) - idx); idx++; const flick = p <= 0 ? 0 : p < 1 ? ((Math.floor(p * 9) % 3 === 1) ? 0.25 : 0.8) : 1;
      const on = hot.includes(w.replace(/[^\w']/g, '').toLowerCase()), col = on ? RED : CREAM;
      if (flick > 0) { g.save(); g.globalAlpha = flick; g.shadowColor = on ? RED : ICE; g.shadowBlur = 26; txt(g, w, x, y, px, { color: col, wt: 900 }); g.shadowBlur = 0; txt(g, w, x, y, px, { color: col, wt: 900 }); g.restore(); }
      else { txt(g, w, x, y, px, { color: 'rgba(243,238,226,0.08)', wt: 900 }); }
      x += g.measureText(w + ' ').width; }); });
  g.restore(); }
function badge(g, x, y, plain, term, a, col = RED) {   // ID badge on a lanyard clip
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a * 3); g.font = '900 40px InterTight'; const w = Math.max(g.measureText(plain).width, term.length * 17) + 80, dy = (1 - eo(a)) * -60;
  g.translate(x, y + dy); g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); g.moveTo(-40, -70); g.lineTo(0, -6); g.lineTo(40, -70); g.stroke(); g.fillStyle = '#AFB8C8'; rr(g, -16, -16, 32, 22, 4); g.fill();
  lift(g, 14, 0.45); g.fillStyle = CREAM; rr(g, -w / 2, 0, w, 126, 14); g.fill(); flat(g); g.fillStyle = col; rr(g, -w / 2, 0, w, 16, { upperLeft: 14, upperRight: 14 }); g.fill();
  txt(g, plain, 0, 58, 40, { color: INK, align: 'center', wt: 900 }); txt(g, term, 0, 100, 24, { color: '#B23A3A', align: 'center', fam: 'JBMono', wt: 800 }); g.restore(); }
function shutter(g, x, y, w, h, k, text) { if (k <= 0) return; const hh = h * eio(k); g.save(); g.beginPath(); g.rect(x, y, w, hh); g.clip();
  g.fillStyle = '#5A6378'; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,0,0,0.25)'; for (let yy = y + hh - h; yy < y + hh; yy += 26) g.fillRect(x, yy, w, 6);
  g.restore(); if (k > 0.8) txt(g, text, x + w / 2, y + h / 2, 44, { color: RED, align: 'center', wt: 900, ls: 3 }); g.fillStyle = '#3B4256'; g.fillRect(x - 10, y + hh - 10, w + 20, 18); }
function brackets(g, x, y, w, h, a) { if (a <= 0) return; const s = 1 + (1 - eo(a)) * 0.5, L = 50; g.save(); g.translate(x + w / 2, y + h / 2); g.scale(s, s); g.strokeStyle = `rgba(255,77,77,${a})`; g.lineWidth = 7;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { g.beginPath(); g.moveTo(sx * w / 2, sy * (h / 2 - L)); g.lineTo(sx * w / 2, sy * h / 2); g.lineTo(sx * (w / 2 - L), sy * h / 2); g.stroke(); }); g.restore(); }
function tryCard(g, y, title, line, a, shut, verdict) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const x = 110, w = 860, h = 190;
  lift(g, 16, 0.5); g.fillStyle = 'rgba(13,17,28,0.92)'; rr(g, x, y, w, h, 22); g.fill(); flat(g); txt(g, title, x + 34, y + 60, 42, { color: CREAM, wt: 900 }); txt(g, line, x + 34, y + 126, 32, { color: MUTE, wt: 700 });
  g.save(); rr(g, x, y, w, h, 22); g.clip(); shutter(g, x, y, w, h, shut, verdict); g.restore(); g.restore(); }
function clock(g, x, y, secs, a) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 3); const s = Math.max(0, Math.round(secs)), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
  const str = `${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; g.fillStyle = '#05070D'; rr(g, x - 230, y - 70, 460, 140, 20); g.fill(); g.strokeStyle = RED; g.lineWidth = 4; rr(g, x - 230, y - 70, 460, 140, 20); g.stroke();
  g.shadowColor = RED; g.shadowBlur = 20; txt(g, str, x, y + 6, 84, { color: RED, align: 'center', fam: 'JBMono', wt: 900 }); g.restore(); }
function menuPath(g, y, k) { if (k <= 0) return; const items = ['Utilities', 'Settings', 'ABAP Editor', 'Debugging', 'User: RFC_SD_IN']; g.save();
  items.forEach((s, i) => { const p = clamp(k * (items.length + 1) - i); if (p <= 0) return; const yy = y + i * 88, xx = 150 + i * 46; g.globalAlpha = clamp(p * 2);
    lift(g, 10, 0.4); g.fillStyle = i === items.length - 1 ? RED : CREAM; rr(g, xx, yy, s.length * 24 + 60, 70, 14); g.fill(); flat(g); txt(g, s, xx + 30, yy + 37, 36, { color: INK, wt: 900, fam: i === 4 ? 'JBMono' : 'InterTight' }); if (i) txt(g, '›', xx - 28, yy + 30, 44, { color: MUTE, wt: 900 }); });
  g.restore(); }

function draw(g, t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const keys = [[0, { x: ROOM.x, y: ROOM.y - 20, dolly: 0.42 }], [C.s2 - 0.1, { x: ROOM.x, y: ROOM.y - 30, dolly: 0.48 }, 'lin'], [C.s2 + 1.6, { x: -420, y: -200, dolly: -0.95 }, 'o'], [C.s3 - 0.3, { x: -500, y: -190, dolly: -0.9 }],
    [C.s3 + 1.0, { x: ROOM.x - 100, y: ROOM.y + 60, dolly: 0.15, rot: 0.012 }, 'io'], [C.s4 - 0.3, { x: ROOM.x - 160, y: ROOM.y + 120, dolly: 0.1, rot: -0.006 }],
    [C.s4 + 1.0, { x: GUARD - 150, y: 120, dolly: 0.12 }, 'io'], [C.s5 - 0.3, { x: GUARD - 260, y: 140, dolly: 0.18 }, 'lin'],
    [C.s5 + 0.8, { x: OTHER + 200, y: -200, dolly: -0.3 }, 'io'], [C.s6 - 0.3, { x: OTHER + 260, y: -220, dolly: -0.25 }],
    [C.s6 + 1.2, { x: GUARD, y: 60, dolly: 0.0 }, 'io'], [C.fixW + 1.2, { x: 260, y: -120, dolly: -0.5 }, 'io'], [C.s7 - 0.3, { x: 280, y: -140, dolly: -0.45 }],
    [C.s7 + 0.9, { x: ROOM.x, y: ROOM.y + 40, dolly: 0.2, rot: -0.02 }, 'io'], [C.s8 - 0.3, { x: ROOM.x - 60, y: ROOM.y + 40, dolly: 0.24, rot: 0.02 }, 'lin'],
    [C.s8 + 1.4, { x: -200, y: -300, dolly: -1.0, rot: 0 }, 'o'], [C.end, { x: -200, y: -320, dolly: -1.06 }]];
  const cam = camAt(keys, t);
  sky(g, cam); keyLight(g, { x: 900, y: 120, r: 1400, warm: 'rgba(156,199,255,0.08)' });
  const caught = t >= C.catchW, alarmK = caught ? 1 : 0, dbg = seg(t, C.catchW + 0.3, C.catchW + 1.0) * (t < C.s8 + 0.5 ? 1 : 0);
  // courier position: crosses the street in the idea shot, walks past the guard in the tries, waits at the badge shot, stopped after the fix
  const cx = t < C.s2 ? OTHER + 200 : t < C.s3 ? lerp(OTHER + 200, DOOR - 260, eio(seg(t, C.s2 + 1.2, C.s3))) : t < C.s5 ? lerp(DOOR, GUARD + 520, seg(t, C.s3 + 0.6, C.s5 - 0.2)) % 2000
    : t < C.s6 ? OTHER + 320 : caught ? GUARD - 300 : lerp(DOOR - 200, GUARD - 300, eio(seg(t, C.fixW, C.catchW)));
  layer(g, cam, 1, g2 => { street(g2); otherBuilding(g2); office(g2, t, 1, alarmK * (t < C.s8 ? 1 : 0), dbg);
    courier(g2, cx, t, !(t >= C.s5 && t < C.s6) && !caught);
    brackets(g2, cx - 140, FL - 420, 280, 420, seg(t, C.badgeW, C.badgeW + 0.5) * (1 - seg(t, C.s6, C.s6 + 0.4)));
    brackets(g2, ROOM.x - 180, ROOM.y - 170, 360, 250, seg(t, C.catchW + 0.3, C.catchW + 0.8) * (1 - seg(t, C.s7, C.s7 + 0.4))); });
  layer(g, cam, 0.55, g2 => { g2.fillStyle = '#05070D'; for (let i = -5; i < 6; i++) g2.fillRect(i * 900 + 300, -1400, 40, 3000); g2.fillStyle = 'rgba(255,77,77,0.25)'; g2.fillRect(-3000, 1150, 6000, 6); }, { dof: 0.7 });
  // ───────── overlays ─────────
  if (t < C.s2) { neon(g, ["You can't start", 'this program.'], 230, 74, 1, ["can't"]); neon(g, ['But you must debug it.'], 440, 56, seg(t, C.butW - 0.1, C.butW + 0.6), ['debug']);
      const b = seg(t, 0.1, 0.7); if (b > 0) { g.save(); g.globalAlpha = b; g.translate(CX, 1240); g.rotate(-0.06); g.strokeStyle = RED; g.lineWidth = 7; rr(g, -270, -50, 540, 100, 14); g.stroke(); txt(g, 'NO F8 · CALLED BY RFC', 0, 2, 38, { color: RED, align: 'center', wt: 900, ls: 2 }); g.restore(); } }
  else if (t < C.s3) { neon(g, ['Another system', 'calls your code'], 230, 68, seg(t, C.s2 + 0.1, C.s2 + 1.0), ['another']);
      badge(g, CX, 1140, 'A call over the network', 'RFC · REMOTE FUNCTION CALL', seg(t, C.rfcW - 0.1, C.rfcW + 0.6)); }
  else if (t < C.s4) { neon(g, ['Try 1: normal', 'breakpoint'], 230, 70, seg(t, C.s3 + 0.1, C.s3 + 0.9), ['1:']);
      tryCard(g, 1080, 'Session breakpoint', 'Watches only your own room', seg(t, C.sessW - 0.2, C.sessW + 0.4), seg(t, C.neverW, C.neverW + 0.8), 'NEVER STOPS'); }
  else if (t < C.s5) { neon(g, ['Try 2: external', 'breakpoint'], 230, 70, seg(t, C.s4 + 0.1, C.s4 + 0.9), ['2:']);
      tryCard(g, 1080, 'External breakpoint', 'Whole building, but only YOUR face', seg(t, C.s4 + 0.6, C.s4 + 1.2), seg(t, C.otherW, C.otherW + 0.8), 'WRONG BADGE'); }
  else if (t < C.s6) { neon(g, ['The call logs in', 'as another user'], 230, 66, seg(t, C.s5 + 0.1, C.s5 + 1.0), ['another']);
      badge(g, CX, 1090, 'Find the RFC user', 'SM59 · LOGON & SECURITY', seg(t, C.badgeW, C.badgeW + 0.7)); }
  else if (t < C.s7) { neon(g, ['Break for', 'THAT user'], 230, 76, seg(t, C.s6 + 0.1, C.s6 + 0.9), ['that']);
      menuPath(g, 520, seg(t, C.s6 + 0.5, C.fixW + 0.3)); const c = seg(t, C.catchW, C.catchW + 0.5); if (c > 0) { g.save(); g.globalAlpha = c; g.fillStyle = GRN; rr(g, CX - 330, 1060, 660, 84, 42); g.fill(); txt(g, 'Debugger opens on YOUR screen', CX, 1103, 38, { color: INK, align: 'center', wt: 900 }); g.restore(); } }
  else if (t < C.s8) { neon(g, ['3 traps', 'seniors know'], 230, 74, seg(t, C.s7 + 0.1, C.s7 + 0.9), ['3']);
      clock(g, CX, 560, 7200 - Math.max(0, t - C.twoW) * 600, seg(t, C.twoW - 0.1, C.twoW + 0.4));
      badge(g, CX, 760, 'Stay logged on', 'OPENS IN THE SESSION THAT SET IT', seg(t, C.logW - 0.1, C.logW + 0.6), ICE);
      badge(g, CX, 960, 'RFC user needs debug rights', 'DEBUG AUTHORIZATION', seg(t, C.authW - 0.1, C.authW + 0.6), AMB); }
  else { neon(g, ['External breakpoint', 'for the RFC user'], 230, 64, seg(t, C.s8 + 0.05, C.s8 + 0.9), ['rfc']);
      const R = [['1', 'Find the user', 'SM59'], ['2', 'Set it for that user', 'UTILITIES › SETTINGS'], ['3', 'Stay logged on', '2 HOURS']];
      R.forEach(([n, a, b], i) => badge(g, CX, 520 + i * 190, n + '  ' + a, b, seg(t, C.rc[i] - 0.1, C.rc[i] + 0.5), [RED, ICE, AMB][i]));
      const q = seg(t, C.ask - 0.1, C.ask + 0.4); if (q > 0) { g.save(); g.globalAlpha = q; g.fillStyle = RED; g.font = '800 34px InterTight'; const s = 'Which T-code shows the RFC user?'; const w = g.measureText(s).width + 64; rr(g, CX - w / 2, 1150, w, 72, 36); g.fill(); txt(g, s, CX, 1187, 34, { color: CREAM, align: 'center', wt: 800 }); g.restore(); } }
  vignette(g, 0.55); grain(g, t, 0.05); g.restore();
}
globalThis.FILM = { draw };

const K = (s, w, f, after) => cue(s, w, f, after ?? s.t0);
const S = (n, fn) => ({ plan(s) { C['s' + n] = s.t0; C.end = s.t1; return fn ? fn(s) || [] : []; }, draw() {} });
export default {
  hook: S(1, s => { C.butW = K(s, 'but', 0.55); return [['error', s.t0 + 0.2], ['pop', C.butW]]; }),
  idea: S(2, s => { C.rfcW = K(s, 'remote', 0.5); return [['tick', s.t0 + 0.5], ['pop', C.rfcW]]; }),
  session: S(3, s => { C.sessW = K(s, 'session', 0.55); C.neverW = Math.max(C.sessW + 0.8, K(s, 'never', 0.8, C.sessW)); return [['pop', C.sessW], ['land', C.neverW + 0.6]]; }),
  external: S(4, s => { C.otherW = K(s, 'else', 0.8); return [['pop', s.t0 + 0.6], ['land', C.otherW + 0.6]]; }),
  badge: S(5, s => { C.badgeW = K(s, 'badge', 0.2); return [['snap', C.badgeW + 0.3], ['pop', K(s, 'user', 0.7, C.badgeW)]]; }),
  fix: S(6, s => { C.fixW = K(s, 'now', 0.55); C.catchW = Math.max(C.fixW + 1.0, K(s, 'trigger', 0.8, C.fixW) + 0.6); return [['tick', s.t0 + 0.8], ['tick', s.t0 + 1.3], ['tick', s.t0 + 1.8], ['notify', C.catchW]]; }),
  traps: S(7, s => { C.twoW = K(s, 'two', 0.25); C.logW = Math.max(C.twoW + 1, K(s, 'logged', 0.55, C.twoW)); C.authW = Math.max(C.logW + 1, K(s, 'authorization', 0.85, C.logW)); return [['digit', C.twoW], ['pop', C.logW], ['pop', C.authW]]; }),
  recap: S(8, s => { C.rc = seqCues(s, ['external', 'user', 'logged'], 0.05, 0.4); C.ask = K(s, 'which', 0.55, C.rc[2]); return [...C.rc.map(c => ['tick', c]), ['pop', C.ask]]; }),
};
