// Cheat sheet PDF for the SAP Name Decoder episodes (user decision 18 Dec 2026).
// Usage: node core/render/cheatsheet.mjs <sheet.json> <out.pdf>
// sheet.json: { "episode": 1, "title": "...", "subtitle": "...", "sections": [ { "heading": "...", "rows": [["VA01", "V Vertrieb · A Auftrag · 0 · 1", "Create sales order"], ...] } ],
//               "pattern": "one line the reader can reuse", "quiz": ["VA22", "VA13"], "keyword": "DECODE" }
// One A4 page, our own design: navy + amber, Inter + JetBrains Mono from page/fonts. Nothing is uploaded anywhere.
import { chromium } from 'playwright-core';
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { EXE, ARGS } from './browser.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [, , inFile, outFile] = process.argv;
if (!inFile || !outFile) { console.error('usage: node core/render/cheatsheet.mjs sheet.json out.pdf'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(inFile, 'utf8'));
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const font = f => 'file://' + path.join(ROOT, 'page/fonts', f);
const decode = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');   // **V**ertrieb -> bold letters
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(${font('Inter-Regular.otf')});font-weight:400}
@font-face{font-family:Inter;src:url(${font('Inter-SemiBold.otf')});font-weight:600}
@font-face{font-family:Inter;src:url(${font('Inter-Bold.otf')});font-weight:800}
@font-face{font-family:JB;src:url(${font('JetBrainsMono-Bold.ttf')});font-weight:700}
@page{size:A4;margin:10mm 0 12mm} *{box-sizing:border-box} body{margin:0;font-family:Inter;color:#14202E;background:#fff}
.page{width:210mm;padding:6mm 15mm 0}
.top{display:flex;justify-content:space-between;align-items:center;font:700 9pt JB;letter-spacing:.12em;color:#B7791F}
.brand{color:#14202E}
h1{font:800 26pt Inter;margin:6mm 0 1mm;letter-spacing:-.01em} .sub{font:400 11pt Inter;color:#4A5A6B;margin:0 0 6mm}
h2{font:800 11pt Inter;margin:5mm 0 2mm;padding:2mm 3mm;background:#14202E;color:#fff;border-radius:2mm;letter-spacing:.04em}
tr{break-inside:avoid} h2{break-after:avoid} .keep{break-inside:avoid} table{width:100%;border-collapse:collapse;font-size:10pt} td{padding:2.2mm 3mm;border-bottom:.3mm solid #E3E8EE;vertical-align:top}
td.code{font:700 11pt JB;color:#14202E;width:26mm;white-space:nowrap} td.root{color:#4A5A6B} td.root b{color:#B7791F;font-weight:800} td.mean{font-weight:600;width:52mm}
.pattern{margin-top:6mm;padding:4mm 5mm;border-left:2mm solid #F5A524;background:#FFF7E6;border-radius:2mm;font:600 11pt Inter}
.quiz{margin-top:4mm;padding:4mm 5mm;background:#EEF6F1;border-radius:2mm;font:600 10.5pt Inter} .quiz span{font:700 11pt JB;margin-right:4mm;color:#1E7B4F}
.foot{margin-top:8mm;padding-top:4mm;border-top:.3mm solid #E3E8EE;display:flex;justify-content:space-between;font:400 8.5pt Inter;color:#7A8896}
</style></head><body><div class="page">
<div class="top"><span class="brand">@ABAPCODEVAULT</span><span>SAP NAME DECODER · ${esc(S.label || ('EP ' + S.episode))}</span></div>
<h1>${esc(S.title)}</h1><p class="sub">${esc(S.subtitle || '')}</p>
${(S.sections || []).map(sec => `${sec.note ? '' : ''}<div class="keep"><h2>${esc(sec.heading)}</h2>${sec.note ? `<p class="sub" style="margin:0 0 2mm">${decode(sec.note)}</p>` : ''}<table>${sec.rows.map(r => `<tr><td class="code">${esc(r[0])}</td><td class="root">${decode(r[1])}</td><td class="mean">${esc(r[2] || '')}</td></tr>`).join('')}</table></div>`).join('')}
${S.pattern ? `<div class="pattern">${decode(S.pattern)}</div>` : ''}
${S.quiz && S.quiz.length ? `<div class="quiz keep">Decode these yourself: ${S.quiz.map(q => `<span>${esc(q)}</span>`).join('')}${S.answers ? `<div style="margin-top:3mm;font:400 8.5pt Inter;color:#5B6B7A">Answers: ${esc(S.answers)}</div>` : ''}</div>` : ''}
<div class="foot"><span>Free cheat sheet · @abapcodevault on Instagram</span><span>German roots shown where SAP's naming follows them</span></div>
</div></body></html>`;
const tmp = path.join(path.dirname(path.resolve(outFile)), '.cheatsheet.html'); fs.writeFileSync(tmp, html);
const browser = await chromium.launch({ executablePath: EXE, args: ARGS });
const page = await browser.newPage(); await page.goto('file://' + tmp); await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: outFile, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close(); fs.unlinkSync(tmp); console.log('cheat sheet ->', outFile);
