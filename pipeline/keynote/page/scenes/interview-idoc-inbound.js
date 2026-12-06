// Interview follow-up 3 to the o2c-recap-interview breakout: "how does an IDoc get into SAP?"
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-idoc-inbound', candidate: 'Kabir, fresher',
  hookText: 'Interviewer: how does an *IDoc* get in?', question: '“How does an IDoc\n*get into SAP?*”',
  wrongTitle: 'Most freshers say *“just a file”*', wrongAnswer: 'It\'s just a file. Done!', wrongCue: 'file', realCue: 'five', realLine: 'and each stop can fail',
  stepsTitle: 'An IDoc in *5 stops*',
  steps: [['EDI', 'Customer sends', 'Order file via EDI / middleware'], ['Port', 'Lands in SAP', 'Sender + message type ORDERS'],
    ['WE20', 'Partner profile', 'Who sent it · which process code'], ['ORDE', 'Process code', 'Function module reads each segment'], ['53', 'Posted', 'Sales order created']],
  stepCues: ['sends', 'lands', 'partner', 'function', 'status'],
  hire: { cues: ['open', 'records', 'posted'], chip: 'Status records tell the story', title: 'WE02 · IDoc list · ORDERS05', tag: '51 = error · 53 = posted',
    rows: [[0, 'IDoc 4711', 'inbound', '53 Posted', true], [0, 'IDoc 4712', 'inbound', '51 Error', 'bad'], [0, 'IDoc 4713', 'inbound', '64 Ready'], [0, 'IDoc 4714', 'inbound', '53 Posted', true]] },
  dev: { tag: 'Developers own this', pins: [[1, 'Custom segment', 'segments'], [3, 'User exit', 'exit'], [4, 'Fix 51s', 'fixing']] },
});
