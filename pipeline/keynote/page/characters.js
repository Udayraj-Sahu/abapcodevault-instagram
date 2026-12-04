// characters.js — the two recurring characters (original designs, 1 Dec): Developer (dark hoodie, lime headphones,
// laptop) and Consultant (navy blazer, glasses, clipboard). Moods: neutral, happy, shock, dead, cry, sad, smug, angry, sweat.
import * as E from './engine.js';
const { TAU, rr } = E;
const ACC = (globalThis.STYLE || {}).accent || '#B7F34A';   // per-reel style pack (5 Dec 2026)
const T = (g, s, x, y, px, o = {}) => { const { wt = 700, color = '#E8EAF0', align = 'center', alpha = 1 } = o; g.save(); g.globalAlpha *= alpha; g.font = E.font(px, wt); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y); g.restore(); };
// ───────── characters (original designs) ─────────
// dev: dark hoodie, lime headphones, laptop. con: navy blazer, white shirt, glasses, clipboard.
export function person(g, x, y, s, kind, t, o = {}) {
  const { look = 0, wave = 0, label = true, alpha = 1, mood = 'neutral' } = o; const happy = o.happy ?? (mood === 'happy' ? 1 : 0);
  const bob = Math.sin(t * 3.2 + (kind === 'dev' ? 0 : 1.3)) * 4 * s;
  g.save(); g.globalAlpha *= alpha; g.translate(x, y + bob); g.scale(s, s);
  // legs
  g.strokeStyle = '#2A3140'; g.lineWidth = 16; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-20, 70); g.lineTo(-22, 150); g.moveTo(20, 70); g.lineTo(22, 150); g.stroke();
  g.fillStyle = '#11141B'; rr(g, -40, 142, 34, 16, 8); g.fill(); rr(g, 6, 142, 34, 16, 8); g.fill();
  // body
  const body = kind === 'dev' ? '#2E3646' : '#1F2D52';
  g.fillStyle = body; rr(g, -58, -40, 116, 120, 34); g.fill();
  if (kind === 'dev') {            // hoodie strings + pocket
    g.strokeStyle = ACC; g.lineWidth = 4; g.beginPath(); g.moveTo(-14, -30); g.lineTo(-14, 10); g.moveTo(14, -30); g.lineTo(14, 10); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.06)'; rr(g, -34, 30, 68, 30, 10); g.fill();
  } else {                         // shirt V + lapels
    g.fillStyle = '#E8ECF4'; g.beginPath(); g.moveTo(-20, -40); g.lineTo(0, 10); g.lineTo(20, -40); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-22, -38); g.lineTo(-6, 30); g.moveTo(22, -38); g.lineTo(6, 30); g.stroke();
  }
  // arms (one waves)
  g.strokeStyle = body; g.lineWidth = 22; g.lineCap = 'round';
  const wv = wave > 0 ? Math.sin(t * 12) * 0.5 * wave : 0;
  g.beginPath(); g.moveTo(-54, -20); g.lineTo(-74, 50); g.stroke();
  g.save(); g.translate(54, -20); g.rotate(-wave * 2.2 + wv); g.beginPath(); g.moveTo(0, 0); g.lineTo(20, 70); g.stroke(); g.restore();
  // prop
  if (kind === 'dev') { g.fillStyle = '#C9CEDA'; rr(g, -44, 36, 88, 52, 6); g.fill(); g.fillStyle = ACC; g.beginPath(); g.arc(0, 62, 7, 0, TAU); g.fill(); }
  else { g.fillStyle = '#C9A86A'; rr(g, -92, 26, 40, 54, 5); g.fill(); g.fillStyle = '#F4F1E8'; rr(g, -88, 34, 32, 40, 3); g.fill(); }
  // head
  g.translate(0, -84);
  g.fillStyle = '#E9D7C5'; g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.fill();
  g.fillStyle = kind === 'dev' ? '#3A2E28' : '#1A1A1E';
  g.beginPath(); if (kind === 'dev') { g.arc(0, -10, 48, Math.PI * 1.05, Math.PI * 1.95); } else { g.arc(0, -14, 47, Math.PI, Math.PI * 2); } g.fill();
  const bl = (Math.floor(t * 0.7 + (kind === 'dev' ? 0 : 0.5)) % 4 === 0 && (t * 0.7 % 1) < 0.08) ? 0.15 : 1;   // blink
  g.fillStyle = '#14161C'; g.strokeStyle = '#14161C'; const ex = look * 6;
  if (mood === 'dead') { g.lineWidth = 4; [-16, 16].forEach(dx => { g.beginPath(); g.moveTo(dx + ex - 7, -3); g.lineTo(dx + ex + 7, 11); g.moveTo(dx + ex + 7, -3); g.lineTo(dx + ex - 7, 11); g.stroke(); }); }
  else if (mood === 'shock') { g.beginPath(); g.arc(-16 + ex, 2, 8, 0, TAU); g.arc(16 + ex, 2, 8, 0, TAU); g.fill(); g.fillStyle = '#E9D7C5'; g.beginPath(); g.arc(-14 + ex, 0, 2.5, 0, TAU); g.arc(18 + ex, 0, 2.5, 0, TAU); g.fill(); g.fillStyle = '#14161C'; }
  else if (mood === 'smug') { g.fillRect(-22 + ex, 3, 12, 4); g.fillRect(10 + ex, 3, 12, 4); }
  else { g.save(); g.scale(1, bl); g.beginPath(); g.arc(-16 + ex, 4 / bl, 5.5, 0, TAU); g.arc(16 + ex, 4 / bl, 5.5, 0, TAU); g.fill(); g.restore(); }
  g.lineWidth = 3.5; g.beginPath();
  if (mood === 'shock') { g.ellipse(ex * 0.5, 24, 9, 12, 0, 0, TAU); g.fill(); }
  else if (mood === 'dead' || mood === 'cry' || mood === 'sad') { g.arc(ex * 0.5, 32, 12, 1.2 * Math.PI, 1.8 * Math.PI); g.stroke(); }
  else if (mood === 'smug') { g.moveTo(-8 + ex, 22); g.quadraticCurveTo(6 + ex, 26, 16 + ex, 14); g.stroke(); }
  else { g.arc(ex * 0.5, 16, 12 + happy * 4, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); }
  if (mood === 'cry') { g.fillStyle = '#7FB8FF'; [-16, 16].forEach(dx => { const k = (t * 1.5 + (dx > 0 ? 0.5 : 0)) % 1; g.beginPath(); g.ellipse(dx + ex, 14 + k * 30, 4, 7, 0, 0, TAU); g.fill(); }); }
  if (mood === 'shock' || mood === 'angry') { g.lineWidth = 4; g.beginPath(); const up = mood === 'shock' ? -8 : 4;
    g.moveTo(-26 + ex, -14 + up); g.lineTo(-8 + ex, -14 - (mood === 'angry' ? -6 : 0)); g.moveTo(26 + ex, -14 + up); g.lineTo(8 + ex, -14 - (mood === 'angry' ? -6 : 0)); g.stroke(); }
  if (mood === 'sweat') { g.fillStyle = '#7FB8FF'; g.beginPath(); g.ellipse(40, -24 + (t * 20 % 20), 6, 10, 0, 0, TAU); g.fill(); }
  if (kind === 'dev') { g.strokeStyle = ACC; g.lineWidth = 7; g.beginPath(); g.arc(0, -4, 52, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    g.fillStyle = ACC; rr(g, -60, -10, 16, 30, 7); g.fill(); rr(g, 44, -10, 16, 30, 7); g.fill(); }
  else { g.strokeStyle = '#14161C'; g.lineWidth = 3; g.beginPath(); g.arc(-16 + ex, 4, 12, 0, TAU); g.moveTo(28 + ex, 4); g.arc(16 + ex, 4, 12, 0, TAU); g.moveTo(-4 + ex, 4); g.lineTo(4 + ex, 4); g.stroke(); }
  g.restore();
  if (label) T(g, kind === 'dev' ? 'Developer' : 'Consultant', x, y + 190 * s + bob, 30 * Math.max(0.8, s), { wt: 700, align: 'center', color: kind === 'dev' ? ACC : '#9FB4E8', alpha });
}
