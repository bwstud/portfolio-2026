// Capture the live site for a committee review round: folds, full pages, page text, then each sheet scrolled a screen
// at a time (after "Go boldly" dismisses the Work-in-progress notice). Real Chrome, so video frames paint.
// Usage: PW_PATH=<…/node_modules/playwright/index.mjs> node capture.mjs <out-dir>
// Takes 10–15 minutes (the sheets take ~15 s each to reach network idle): run it in the background.
import fs from 'fs';
const { chromium } = await import(process.env.PW_PATH || 'playwright');
const out = process.argv[2]; if (!out) throw new Error('usage: node capture.mjs <out-dir>');
for (const d of ['shots', 'text']) fs.mkdirSync(`${out}/${d}`, { recursive: true });
const base = 'https://www.brianwstudwell.com';
const pages = [['cover', '/'], ['work', '/work.html'], ['groom-lake', '/work/groom-lake'], ['blackbird', '/work/blackbird'],
  ['mazlan-builder', '/work/mazlan-builder'], ['bio', '/bio.html'], ['experiments', '/experiments/'], ['design-system', '/experiments/design-system/']];
const sheets = pages.filter(([n]) => ['work', 'groom-lake', 'blackbird', 'mazlan-builder'].includes(n));
const profiles = [[1440, 900, 'desktop', false], [390, 844, 'phone', true]];
const browser = await chromium.launch({ channel: 'chrome' });

// Pass 1: folds, full pages, text
for (const [w, h, tag, mobile] of profiles) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  for (const [name, path] of pages) {
    const p = await ctx.newPage(); const t0 = Date.now();
    await p.goto(base + path, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => console.log('timeout', name, tag));
    const ms = Date.now() - t0; await p.waitForTimeout(2500);
    await p.screenshot({ path: `${out}/shots/${name}-${tag}-fold.png` });
    const info = await p.evaluate(async () => {
      const sc = document.querySelector('dialog[open] .sheet__scroll, dialog[open] [class*=scroll]') || document.scrollingElement;
      const H = sc.scrollHeight;
      for (let y = 0; y < H; y += innerHeight * 0.8) { sc.scrollTo(0, y); await new Promise(r => setTimeout(r, 250)); }
      sc.scrollTo(0, 0); const dlg = document.querySelector('dialog[open]');
      return { title: document.title, h: H, text: (dlg || document.body).innerText,
        imgs: [...(dlg || document).querySelectorAll('img')].map(i => ({ src: i.currentSrc.split('/').pop(), alt: i.alt })).slice(0, 80) };
    });
    fs.writeFileSync(`${out}/text/${name}-${tag}.txt`, `TITLE: ${info.title}\nLOAD(networkidle): ${ms}ms\nSCROLL HEIGHT: ${info.h}\n\n${info.text}\n\nIMAGES:\n${info.imgs.map(i => i.src + ' | alt: ' + i.alt).join('\n')}`);
    await p.screenshot({ path: `${out}/shots/${name}-${tag}-full.png`, fullPage: true }).catch(() => {});
    console.log(name, tag, ms, info.h); await p.close();
  }
  await ctx.close();
}

// Pass 2: dismiss the notice, then step through each sheet's own scroller
for (const [w, h, tag, mobile] of profiles) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  for (const [name, path] of sheets) {
    const p = await ctx.newPage();
    await p.goto(base + path, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await p.waitForTimeout(1500);
    const btn = p.getByText(/go boldly/i); const wip = await btn.count();
    if (wip) { await btn.first().click().catch(() => {}); await p.waitForTimeout(1200); }
    const segs = await p.evaluate(() => {
      const dlg = [...document.querySelectorAll('dialog[open]')].pop(); let sc = document.scrollingElement;
      if (dlg) { const c = [...dlg.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 50 && /auto|scroll/.test(getComputedStyle(e).overflowY)); if (c) sc = c; }
      window.__sc = sc; return Math.ceil(sc.scrollHeight / (innerHeight * 0.9));
    });
    for (let i = 0; i < Math.min(segs, 30); i++) {
      await p.evaluate(i => window.__sc.scrollTo(0, i * innerHeight * 0.9), i); await p.waitForTimeout(900);
      await p.screenshot({ path: `${out}/shots/seg-${name}-${tag}-${String(i).padStart(2, '0')}.png` });
    }
    if (name === 'work') fs.writeFileSync(`${out}/text/work-${tag}-after-wip.txt`, `WIP notice shown: ${wip > 0}\n\n` + await p.evaluate(() => document.body.innerText));
    console.log(name, tag, 'wip', wip, 'segs', segs); await p.close();
  }
  await ctx.close();
}
await browser.close();
const llms = await fetch(base + '/llms.txt'); fs.writeFileSync(`${out}/text/llms.txt`, await llms.text());
console.log('done');
