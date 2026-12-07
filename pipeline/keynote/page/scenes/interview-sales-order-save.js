// Interview reel (8 Dec 2026, VIRAL_PLAN 11.1): "what happens when you save a sales order (VA01)?"
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-sales-order-save', candidate: 'Neha, fresher',
  hookText: 'Interviewer: you hit *Save* in VA01', question: '“What happens when\nyou *save* a sales order?”',
  wrongTitle: 'Most freshers say *one* thing', wrongAnswer: 'It gets a number. Done!', wrongCue: 'number', realCue: 'five', realLine: 'one of them can block the order',
  stepsTitle: 'Saving VA01 in *5 checks*',
  steps: [['PR00', 'Pricing', 'Condition records · price + tax'], ['CO09', 'Availability', 'Stock checked · date confirmed'],
    ['VKM1', 'Credit check', 'Over the limit? Order blocked'], ['V.02', 'Incompletion', 'Missing data? Flagged incomplete'], ['VA03', 'Number + flow', 'Order number · document flow starts']],
  stepCues: ['pricing', 'availability', 'credit', 'incompletion', 'number'],
  hire: { cues: ['open', 'priced', 'blocked'], chip: 'Saved is not the same as OK', title: 'VA03 · Order 12345 · Status overview', tag: 'Nothing ships until credit is released',
    rows: [[0, 'Order 12345', 'OR', 'Saved', true], [1, 'Pricing', 'PR00', 'Complete'], [1, 'Delivery date', 'CO09', 'Confirmed'], [1, 'Credit status', 'VKM1', 'Blocked', 'bad']] },
  dev: { tag: 'Developers build the links', pins: [[0, 'Pricing routine', 'routines'], [2, 'Save exit', 'exit'], [4, 'Confirmation form', 'form']] },
});
