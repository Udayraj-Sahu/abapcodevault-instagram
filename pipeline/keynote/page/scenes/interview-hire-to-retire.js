// Interview reel (8 Dec 2026, VIRAL_PLAN 11.1): "explain Hire to Retire".
import { makeInterview } from './_interview.js';
export default makeInterview({
  slug: 'interview-hire-to-retire', candidate: 'Vikram, fresher',
  hookText: 'Interviewer: explain *Hire to Retire*', question: '“Explain\n*Hire to Retire.*”',
  wrongTitle: 'Most freshers say *two* steps', wrongAnswer: 'Hire them → pay salary. Done!', wrongCue: 'two', realCue: 'five', realLine: 'payroll reads every one of them',
  stepsTitle: 'Hire to Retire in *5 stops*',
  steps: [['PA40', 'Hiring action', 'Personnel number · infotypes created'], ['PA30', 'Master data', 'Basic pay IT0008 · bank IT0009'],
    ['PA61', 'Time', 'Leave + attendance recorded'], ['PC00_M40_CALC', 'Payroll run', 'Gross → net · PF and tax deducted'], ['PA40', 'Leaving action', 'Separation · full and final']],
  stepCues: ['hiring', 'master', 'time', 'payroll', 'leaving'],
  hire: { cues: ['payslip', 'gross', 'net'], chip: 'Payroll reads the infotypes', title: 'Payslip · Personnel no. 00012045 · Dec', tag: 'Gross − deductions = net',
    rows: [[0, 'Gross pay', '/101', '₹60,000'], [1, 'PF (employee)', 'PF', '− ₹4,800'], [1, 'Income tax', 'TDS', '− ₹3,200'], [0, 'Net pay', '/560', '₹52,000', true]] },
  dev: { tag: 'Developers build the links', pins: [[0, 'Joiner upload', 'upload'], [3, 'Payslip', 'form'], [4, 'F&F', 'settlement']] },
});
