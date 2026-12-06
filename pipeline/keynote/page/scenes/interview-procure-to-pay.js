// Interview follow-up 1 to the o2c-recap-interview breakout: "explain Procure to Pay".
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-procure-to-pay', candidate: 'Rohan, fresher',
  hookText: 'Interviewer: explain *Procure to Pay*', question: '“Explain\n*Procure to Pay.*”',
  wrongTitle: 'Most freshers say *two* steps', wrongAnswer: 'Purchase order → payment. Done!', wrongCue: 'two', realCue: 'five', realLine: 'two of them hit the books',
  stepsTitle: 'Procure to Pay in *5 stops*',
  steps: [['ME51N', 'Requisition', 'Internal request · no vendor, no money'], ['ME21N', 'Purchase order', 'Vendor + price · approval if big'],
    ['MIGO 101', 'Goods receipt', 'Stock up · Dr inventory / Cr GR/IR'], ['MIRO', 'Vendor invoice', 'PO + receipt + invoice must match'], ['F110', 'Payment run', 'Dr vendor / Cr bank · item cleared']],
  stepCues: ['requisition', 'order', 'goods', 'invoice', 'payment'],
  hire: { cues: ['open', 'history', 'payment'], chip: 'Everything hangs on the PO', title: 'ME23N · PO 4500017321 · PO history', tag: 'Order → payment, one tab',
    rows: [[0, 'Purchase order', '4500017321', 'Released', true], [1, 'Goods receipt', '5000081234', '2,000 PC'], [1, 'Invoice receipt', '5105600771', '₹7,20,000'], [2, 'Payment', '2000004512', 'Cleared', true]] },
  dev: { tag: 'Developers build the links', pins: [[1, 'PO form', 'form'], [3, 'Invoice IDoc', 'arrive'], [4, 'Bank file', 'bank']] },
});
