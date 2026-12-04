import { H_ } from '../reel.js';
import { sy } from '../moments.js';
import { actor } from '../cast.js';
const { E, T, rich, CW } = H_;
const mk = (title, roles, poses, moods) => ({ plan(s) { return [['pop', s.t0 + 0.2]]; }, draw(g, s, t) {
  rich(g, title, 540, sy(s, 360), 64, { wt: 700, align: 'center', maxw: CW });
  roles.forEach((r, i) => actor(g, 200 + i * 340, sy(s, 900), 1.15, t, r, (globalThis.STYLE || {}).cast_seed || 'a', { pose: poses[i], mood: moods[i], label: r })); } });
export default {
  a: mk('Your *boss* calls at 6 PM', ['boss', 'intern', 'dev'], ['point', 'panic', 'type'], ['angry', 'shock', 'smug']),
  b: mk('The *truck* is waiting', ['driver', 'warehouse', 'customer'], ['cross', 'wave', 'shrug'], ['angry', 'sweat', 'think']),
  c: mk('Finance wants *answers*', ['accountant', 'auditor', 'ceo'], ['facepalm', 'point', 'cheer'], ['sad', 'neutral', 'happy']),
  d: mk('New *vendor* walks in', ['vendor', 'shopkeeper', 'buyer'], ['wave', 'stand', 'type'], ['happy', 'wink', 'think']),
};
