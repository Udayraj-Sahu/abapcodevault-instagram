// Follow-growth chrome (user decisions 27 Dec 2026, NIGHTLY_RUN FOLLOW GROWTH + BONUS TEASER), screen space.
// Every reel restyles it with its own palette (pass colours + an optional custom draw for the lock / card frame):
//   seriesTag(g, 'CDS & RAP MASTERY · DAY 16', o)      top left, the whole reel
//   bonusPill(g, t, tLock, tOpen, 'SENIOR BONUS', o)   top right from the tease line; shakes open at tOpen
//   followChip(g, y, text, a, o)                       the last chip (reason to follow)
import { clamp, seg, lerp, eo, back, W, rr, txt, lift, flat } from './_depth.js';
const TAU = Math.PI * 2;

export function seriesTag(g, s, o = {}) {
  const { bg = 'rgba(10,10,16,0.72)', fg = '#FFFFFF', dot = '#B7F34A', y = 236, a = 1, fam = 'InterTight' } = o;
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.font = `800 25px ${fam}`; const w = g.measureText(s).width + 70;
  g.fillStyle = bg; rr(g, 44, y - 26, w, 52, 26); g.fill(); g.fillStyle = dot; g.beginPath(); g.arc(72, y, 8, 0, TAU); g.fill();
  txt(g, s, 92, y + 1, 25, { color: fg, wt: 800, fam, ls: 1 }); g.restore();
}

function padlock(g, x, y, s, open, col, body) {   // shackle lifts and swings when it opens
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); g.translate(open * 9, -open * 12); g.rotate(-open * 0.5); g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-9, 0); g.lineTo(-9, -9); g.arc(0, -9, 9, Math.PI, 0); g.lineTo(9, open > 0.2 ? -6 : 0); g.stroke(); g.restore();
  g.fillStyle = body; rr(g, -14, -2, 28, 22, 5); g.fill(); g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(0, 8, 3.5, 0, TAU); g.fill(); g.fillRect(-1.5, 8, 3, 7);
  g.restore();
}

// tLock: tease line starts; tOpen: bonus starts (pill grows into the card, drawn by the reel itself)
export function bonusPill(g, t, tLock, tOpen, label, o = {}) {
  const { bg = '#FFD23F', fg = '#111', lock = '#111', y = 236, fam = 'InterTight' } = o;
  if (t < tLock) return 0; const inK = eo(seg(t, tLock, tLock + 0.45)), op = seg(t, tOpen - 0.5, tOpen), gone = seg(t, tOpen, tOpen + 0.35);
  if (gone >= 1) return 1; g.save(); g.font = `900 24px ${fam}`; const w = g.measureText(label).width + 86, x = W - 44 - w;
  const shake = op > 0 && op < 1 ? Math.sin(t * 70) * 5 * (1 - op) : 0, sc = back(clamp(inK), 2) * (1 + gone * 0.6);
  g.globalAlpha = clamp(inK * 2) * (1 - gone); g.translate(x + w / 2 + shake, y); g.scale(sc, sc); g.translate(-(x + w / 2), -y);
  lift(g, 8, 0.35); g.fillStyle = bg; rr(g, x, y - 27, w, 54, 27); g.fill(); flat(g);
  padlock(g, x + 34, y - 2, 0.9, op, lock, lock); txt(g, label, x + 58, y + 1, 24, { color: fg, wt: 900, fam, ls: 1 });
  g.restore(); return op;
}

export function followChip(g, y, s, a, o = {}) {
  const { bg = '#FFFFFF', fg = '#111', px = 30, fam = 'InterTight', icon = '#111' } = o;
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2); const k = back(clamp(a * 1.4), 1.6); g.font = `900 ${px}px ${fam}`;
  const w = Math.min(1000, g.measureText(s).width + 110); g.translate(W / 2, y); g.scale(k, k);
  lift(g, 10, 0.4); g.fillStyle = bg; rr(g, -w / 2, -40, w, 80, 40); g.fill(); flat(g);
  g.fillStyle = icon; g.beginPath(); g.arc(-w / 2 + 44, 0, 18, 0, TAU); g.fill(); g.strokeStyle = bg; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-w / 2 + 44, -9); g.lineTo(-w / 2 + 44, 9); g.moveTo(-w / 2 + 35, 0); g.lineTo(-w / 2 + 53, 0); g.stroke();
  txt(g, s, 30, 1, px, { color: fg, wt: 900, fam, align: 'center' }); g.restore();
}

// RESOURCE PROMOTION (user decision 1 Jan 2027): one small muted line under the comment-keyword chip
export function bioLine(g, y, a, o = {}) {
  const { color = 'rgba(255,255,255,0.62)', px = 30, fam = 'InterTight', s = 'more free PDFs: link in bio' } = o;
  if (a <= 0) return; g.save(); g.globalAlpha = clamp(a * 2) * 0.95; txt(g, s, W / 2, y, px, { color, wt: 700, fam, align: 'center' }); g.restore();
}
