// Interview reel (8 Dec 2026, VIRAL_PLAN 11.1): "explain Record to Report".
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-record-to-report', candidate: 'Aditi, fresher',
  hookText: 'Interviewer: explain *Record to Report*', question: '“Explain\n*Record to Report.*”',
  wrongTitle: 'Most freshers say *two* steps', wrongAnswer: 'Post entries → balance sheet. Done!', wrongCue: 'two', realCue: 'five', realLine: 'three of them happen at month-end',
  stepsTitle: 'Record to Report in *5 stops*',
  steps: [['FB50', 'Journal entry', 'Every posting · debit = credit'], ['FBS1', 'Accruals', 'Costs booked in the right month'],
    ['AFAB', 'Depreciation', 'Assets lose value · posted monthly'], ['OB52', 'Close the period', 'Last month locked · no more postings'], ['F.01', 'Financial statements', 'Balance sheet + profit and loss']],
  stepCues: ['journal', 'accruals', 'depreciation', 'close', 'statements'],
  hire: { cues: ['balance', 'liabilities', 'zero'], chip: 'Debit = credit, every time', title: 'F.01 · Balance sheet · Period 12', tag: 'Assets = liabilities + equity',
    rows: [[0, 'Assets', 'A', '₹4.20 Cr'], [0, 'Liabilities', 'L', '₹2.60 Cr'], [0, 'Equity', 'E', '₹1.60 Cr'], [1, 'Difference', 'A − L − E', '₹0', true]] },
  dev: { tag: 'Developers build the links', pins: [[0, 'Excel upload', 'upload'], [2, 'Batch jobs', 'jobs'], [4, 'Custom report', 'report']] },
});
