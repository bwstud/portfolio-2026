// Render a round's README.md to a Letter PDF in the site's Söhne fonts.
// Usage: PW_PATH=<…/playwright/index.mjs> MARKED_PATH=<…/marked/lib/marked.esm.js> node topdf.mjs <README.md> <out.pdf> "<footer text>"
// The HTML is written to a file and opened from file:// (from about:blank the local fonts don't load).
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const { chromium } = await import(process.env.PW_PATH || 'playwright');
const { marked } = await import(process.env.MARKED_PATH || 'marked');
const [src, out, footer = 'Committee review'] = process.argv.slice(2);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const F = pathToFileURL(root + '/fonts/').href;
const body = marked.parse(fs.readFileSync(src, 'utf8'));
const title = (fs.readFileSync(src, 'utf8').match(/^# (.+)$/m) || [, footer])[1];
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><style>
@font-face { font-family: Sohne; src: url(${F}soehne-buch.woff2); font-weight: 400; }
@font-face { font-family: Sohne; src: url(${F}soehne-halbfett.woff2); font-weight: 600; }
@font-face { font-family: Breit; src: url(${F}soehne-breit-fett.woff2); font-weight: 700; }
@font-face { font-family: Mono; src: url(${F}soehne-mono-buch.woff2); }
@page { size: Letter; margin: 0.75in 0.7in 0.8in; }
body { font: 10pt/1.5 Sohne, -apple-system, sans-serif; color: #1c1d20; }
h1 { font: 700 22pt/1.15 Breit, sans-serif; margin: 0 0 14pt; letter-spacing: -0.01em; }
h2 { font: 700 13.5pt/1.25 Breit, sans-serif; margin: 22pt 0 8pt; padding-top: 10pt; border-top: 1px solid #d9d9dc; break-after: avoid; }
h3 { font-weight: 600; font-size: 11pt; margin: 14pt 0 6pt; break-after: avoid; }
hr { display: none; }
p, li { orphans: 2; widows: 2; }
ul, ol { padding-left: 1.3em; } li { margin: 2pt 0; }
strong { font-weight: 600; }
code { font: 8.5pt Mono, monospace; background: #f1f1f3; padding: 0 3px; border-radius: 3px; }
blockquote { margin: 8pt 0; padding: 4pt 12pt; border-left: 3px solid #e05544; color: #333; }
table { border-collapse: collapse; width: 100%; margin: 8pt 0 10pt; font-size: 8.5pt; line-height: 1.4; }
th, td { text-align: left; vertical-align: top; padding: 4pt 6pt; border-bottom: 1px solid #e2e2e5; }
th { font-weight: 600; border-bottom: 1.5px solid #1c1d20; }
tr { break-inside: avoid; }
a { color: inherit; }
</style></head><body>${body}</body></html>`;
const tmp = out.replace(/\.pdf$/, '') + '.tmp.html'; fs.writeFileSync(tmp, html);
const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage();
await p.goto(pathToFileURL(path.resolve(tmp)).href, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: out, format: 'Letter', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: `<div style="font: 7.5pt Helvetica, Arial, sans-serif; color:#888; width:100%; padding: 0 0.7in; display:flex; justify-content:space-between"><span>${footer}</span><span><span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
  margin: { top: '0.75in', bottom: '0.8in', left: '0.7in', right: '0.7in' } });
await b.close(); fs.unlinkSync(tmp); console.log('wrote', out);
