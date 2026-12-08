// Follower request (8 Dec 2026): outbound IDoc. "Interviewer asks" format, pair of interview-idoc-inbound.
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-idoc-outbound', candidate: 'Arjun, fresher',
  hookText: 'Interviewer: how does an *IDoc go out?*', question: '“How does an IDoc\n*leave SAP?*”',
  wrongTitle: 'Most freshers say *“SAP sends it”*', wrongAnswer: 'SAP just sends it. Done!', wrongCue: 'sends', realCue: 'five', realLine: 'and it can get stuck at any stop',
  stepsTitle: 'Outbound IDoc in *5 stops*',
  steps: [['ME21N', 'PO saved', 'Output type NEU · medium EDI'], ['NAST', 'Output record', 'Message control finds the vendor'],
    ['WE20', 'Partner profile', 'Message type ORDERS · basic type · port'], ['ME10', 'Process code', 'Function module fills segments · status 30'], ['03', 'Sent', 'Passed to port → middleware → vendor']],
  stepCues: ['saves', 'output', 'partner', 'process', 'three'],
  hire: { cues: ['open', 'thirty', 'job'], chip: 'Status 30 = waiting, not sent', title: 'WE02 · Outbound IDocs · ORDERS05', tag: 'Collect → job RSEOUT00 sends',
    rows: [[0, 'IDoc 8801', 'outbound', '03 Sent', true], [0, 'IDoc 8802', 'outbound', '30 Ready'], [0, 'IDoc 8803', 'outbound', '02 Port error', 'bad'], [0, 'IDoc 8804', 'outbound', '03 Sent', true]] },
  dev: { tag: 'Developers own this', pins: [[0, 'Output routine', 'routines'], [3, 'User exit', 'exit'], [4, 'Fix 02s', 'fixing']] },
});
