// Interview follow-up 2 to the o2c-recap-interview breakout: "what's a three-way match?"
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-three-way-match', candidate: 'Sneha, fresher', split: 2,
  hookText: 'Interviewer: what\'s a *three-way match?*', question: '“What\'s a\n*three-way match?*”',
  wrongTitle: 'Most freshers check *one* document', wrongAnswer: 'Check the invoice. Done!', wrongCue: 'one', realCue: 'three', realLine: 'and all three must agree',
  stepsTitle: 'The match: *3 documents*',
  steps: [['ME21N', 'Purchase order', '2,000 PC × ₹360 = ₹7,20,000'], ['MIGO', 'Goods receipt', 'Only 1,800 PC arrived'], ['MIRO', 'Vendor invoice', 'Bills all 2,000 PC']],
  stepCues: ['order', 'receipt', 'invoice'],
  hire: { cues: ['compares', 'match', 'block'], chip: 'Quantity check fails', title: 'MIRO · Enter Incoming Invoice', tag: 'Unpaid until it matches',
    rows: [[0, 'PO quantity', '2,000 PC', 'Ordered'], [0, 'Received (GR)', '1,800 PC', 'Received'], [0, 'Invoiced', '2,000 PC', 'Mismatch', 'bad'], [0, 'Payment block', 'R', 'Blocked', 'bad']] },
  dev: { tag: 'Developers build the checks', pins: [[0, 'Tolerance check', 'tolerance'], [1, 'Buyer alert', 'alerts'], [2, 'Blocked report', 'report']] },
});
