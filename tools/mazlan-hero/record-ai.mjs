// Records the moments of the Mazlan Builder intro film from the coded prototype (~/Projects/Personal/Mazlan Builder
// Extended, served on port 8084: python3 -m http.server 8084). No cursor.
//   node record-ai.mjs <outdir> [ask|change|spec|eng …]
// Writes <outdir>/<flow>.mp4: the whole 1600 × 1000 window at 2x (3200 × 2000), 60 fps, near lossless. compose.html
// frames and cuts these masters; cut-ai.sh makes its clips from them.
// The engine is the Groom Lake film's (tools/groom-hero/record-ai.mjs): the page's time is stepped a frame at a time,
// so every timer, transition and typed letter lands on an even 60 fps however long a screenshot takes. Each flow is set
// up in real time (load, play the story up to the moment), then a list of steps runs on the recording's clock: a step
// waits for its time (`at`, seconds after the previous step) and, if given, a condition in the page (`when`), then
// acts. Clicks are real mouse events at the element's centre, so hover and press states show. A `scroll` step glides a
// panel down (or up) by so many pixels, or until a heading with the given text is near its top, over so many seconds, the way a hand on a wheel would.
// Needs Playwright: PW_PATH=<…/node_modules/playwright/index.mjs> if it isn't installed here.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = await import(process.env.PW_PATH || 'playwright');

const [outdir, ...only] = process.argv.slice(2);
const BASE = process.env.MZ_BASE || 'http://127.0.0.1:8084/';
const VW = 1600, VH = 1000;
// DRAFT=1 checks a flow quickly: 15 fps at 1x, same timings
const DRAFT = !!process.env.DRAFT, FPS = DRAFT ? 15 : 60, DPR = DRAFT ? 1 : 2;
// the prototype's demo chrome
const HIDE = '.demo-start, #startDemoBtn, .dev-fab, #devFab { display: none !important; }';

const OPENER = 'Show me how the Nonconformance module is configured today';
const shown = sel => `[...document.querySelectorAll(${JSON.stringify(sel)})].some(e => e.offsetParent)`;
const READY = () => window.MazlanBuilder;

// Builder's story up to a point, in real time, off camera: 0 the snapshot shown, 1 the first question, 2 the second,
// 3 the third, 4 the specification written (the wall clips' own story, tools/wall-clips/mz.mjs)
async function story(s, step) {
  await s.page.waitForFunction(READY, null, { timeout: 30000 });
  await s.page.evaluate(t => window.MazlanBuilder.sendMessage(t), OPENER); await s.wait(9000);
  if (step < 1) return;
  await s.page.click('.followup >> nth=1'); await s.wait(9000);
  for (let i = 1; i < step; i++) { await s.page.click('.send-btn'); await s.wait(i === 3 ? 26000 : 8000); }
}

const FLOWS = {
  // Learning the system: Emily asks how a module is set up today; Mazlan reads it, says what it's doing, and the
  // module snapshot fills the panel beside the chat
  ask: {
    url: 'builder.html', theme: 'light', role: 'request',
    async setup(s) { await s.page.waitForFunction(READY, null, { timeout: 30000 }); },
    steps: [
      { at: 0.6, type: ['#chatInput', OPENER, 26] },
      { at: 0.5, key: 'Enter' },
      { at: 0.5, when: shown('.followup') },
      { at: 2.5, end: true },
    ],
  },
  // A change in plain words, and choices: the request, Mazlan's reading of what it drags with it, its question with a
  // suggested answer, and the requirements filling in beside the chat as Emily answers
  change: {
    url: 'builder.html', theme: 'dark', role: 'request',
    async setup(s) { await story(s, 0); },
    steps: [
      { at: 0.6, clickText: ['.followup', 'Extend critical safety'] },
      { at: 0.5, when: shown('.widget-option') },
      { at: 2.4, clickText: ['.widget-option', 'Toulouse and Querétaro'] },
      { at: 0.7, click: '.send-btn' },
      { at: 0.5, when: shown('.seg-btn') },
      { at: 2.2, click: '.seg-btn' },
      { at: 0.7, click: '.send-btn' },
      { at: 0.5, when: shown('.widget-option') },
      { at: 2.0, end: true },
    ],
  },
  // The spec: the form as it will look, the new question answered, then the specification itself, read down, with
  // the risks Mazlan's check wrote into it beside the requirements they affect, each decided (off camera, Emily
  // confirms the spec and takes Mazlan's suggested answer to each risk)
  spec: {
    url: 'builder.html', theme: 'light', role: 'request',
    async setup(s) {
      await story(s, 4);
      const pick = async (sel, text) => s.page.evaluate(([sel, text]) =>
        [...document.querySelectorAll(sel)].filter(e => e.offsetParent && e.textContent.includes(text)).at(-1).click(), [sel, text]);
      const dock = text => s.page.waitForFunction(t => [...document.querySelectorAll('.widget-option, .confirm-btn')]
        .some(e => e.offsetParent && e.textContent.includes(t)), text, { timeout: 40000 });
      await dock('Yes, proceed'); await pick('.confirm-btn', 'Yes, proceed');
      await dock('Also notify the Toulouse'); await s.wait(800);
      await pick('.widget-option', 'Also notify the Toulouse'); await s.wait(400); await s.page.click('.send-btn');
      await dock('Accept the risk'); await s.wait(800);
      await pick('.widget-option', 'Accept the risk'); await s.wait(400); await s.page.click('.send-btn');
      await s.wait(9000);
      // the panel back where the film picks it up: the full spec folded, the form preview showing, at the top, and
      // the workflow stepper (which sits over the panel once the build is under way) out of it, as the shots frame it
      await s.page.addStyleTag({ content: '.artifact-stepper-host { display: none !important; }' });
      await pick('#artifactPanel button', 'Hide full specification'); await s.wait(400);
      await pick('.spec-viewtab', 'Preview'); await s.wait(600);
      await s.page.evaluate(() => { const b = document.querySelector('#artifactBody'); if (b) b.scrollTop = 0; });
      await s.wait(600);
    },
    steps: [
      { at: 0.8, clickText: ['.rp-pill', 'Yes'] },
      { at: 1.2, clickText: ['.spec-viewtab', 'Spec'] },
      { at: 1.4, clickText: ['#artifactPanel button', 'Show full specification'] },
      { at: 0.8, scroll: ['#artifactBody', 'Requirements', 1.8] },
      { at: 0.7, scroll: ['#artifactBody', ['.spec-risk[data-level="high"]', 70], 1.3] },
      { at: 1.8, end: true },
    ],
  },
  // The engineer: Priya picks up the request with its spec attached; Mazlan traces what the change reaches and draws
  // the dependency map, she settles the one open question, makes the change in Build, Mazlan's own tests catch a real
  // problem it then fixes, and the change goes to Test, where it waits on Emily's sign-off
  eng: {
    url: 'engineer.html', theme: 'dark',
    async setup(s) { await s.wait(500); },
    steps: [
      { at: 0.8, click: '.eng-pick[data-ticket="CFG-2187"]' },
      { at: 0.5, when: shown('.widget-option') },
      { at: 2.4, click: '.send-btn' },
      { at: 0.5, when: shown('.confirm-btn.primary') },
      { at: 2.2, click: '.confirm-btn.primary' },
      { at: 0.5, when: shown('.widget-option') },
      { at: 2.6, click: '.send-btn' },
      { at: 0.5, when: shown('.confirm-btn.primary') },
      { at: 1.8, click: '.confirm-btn.primary' },
      { at: 0.5, when: shown('.followup') },
      { at: 3.0, end: true },
    ],
  },
};

// ---- Recording -----------------------------------------------------------------------------------------------------
const wait = ms => new Promise(r => setTimeout(r, ms));
// moves every CSS transition and animation (and element.animate) to the recording's clock
const SYNC = `window.__sync = now => {
  for (const a of document.getAnimations()) {
    if (a.__born == null) a.__born = now - (a.currentTime || 0);
    const end = a.effect && a.effect.getComputedTiming().endTime, t = now - a.__born;
    if (Number.isFinite(end) && t >= end) { try { a.finish(); } catch (e) {} continue; }
    if (a.playState !== 'paused') a.pause();
    a.currentTime = t;
  }
};`;

async function record(name, flow, browser) {
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DPR });
  await ctx.addInitScript(([theme, css, sync]) => {
    localStorage.setItem('wb-theme', theme);
    document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = css; document.head.append(st); });
    (0, eval)(sync);
  }, [flow.theme, HIDE, SYNC]);
  const page = await ctx.newPage();
  page.on('pageerror', e => console.error('  page error:', e.message));
  const center = async (sel, text) => page.evaluate(([sel, text]) => {
    // with text, the smallest visible element that holds it (the chip, not the panel around it)
    const all = [...document.querySelectorAll(sel)].filter(b => b.offsetParent && (!text || b.textContent.includes(text)));
    const e = text ? all.sort((a, b) => a.textContent.length - b.textContent.length)[0] : all[0];
    if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];
  }, [sel, text]);
  const press = async c => { await page.mouse.move(...c); await page.mouse.down(); await page.mouse.up(); await page.mouse.move(VW - 2, VH - 2); };
  const s = { page, wait, async click(sel) { const c = await center(sel); if (!c) throw new Error(`${name}: no ${sel}`); await press(c); } };

  await page.goto(BASE + flow.url, { waitUntil: 'load' });
  await wait(2500);   // fonts and the page's own entrance, in real time
  // Builder's flows are Emily's, at the customer, so they play in Request Change (the prototype's default is Make Change,
  // where Ideagen engineers work). The role switch is hidden, so it's pressed in the page.
  if (flow.role) { await page.evaluate(r => document.querySelector(`.role-btn[data-role="${r}"]`).click(), flow.role); await wait(1200); }
  await flow.setup(s);
  await page.mouse.move(VW - 2, VH - 2);
  await wait(600);

  // from here the page's time is the recording's
  await page.clock.install();
  const out = path.join(outdir, name + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', '-an', out], { stdio: ['pipe', 'inherit', 'inherit'] });

  let f = 0, k = 0, since = 0, typing = null, gliding = null;
  const steps = flow.steps, LIMIT = 90 * FPS, log = [];
  while (f < LIMIT) {
    const t = f / FPS;
    if (!typing && !gliding && k < steps.length) {
      const st = steps[k];
      if (t - since >= st.at && (!st.when || await page.evaluate(st.when))) {
        if (st.end) break;
        log.push(`${t.toFixed(2)}s ${Object.keys(st).filter(x => x !== 'at').join('+')}`); console.error(`  ${name} ${log.at(-1)}`);
        if (st.eval) await page.evaluate(st.eval);
        if (st.key) await page.keyboard.press(st.key);
        if (st.click || st.clickText) {
          const c = st.click ? await center(st.click) : await center(...st.clickText);
          if (!c) throw new Error(`${name}: step ${k} found nothing to click`);
          await press(c);
        }
        if (st.type) { await page.focus(st.type[0]); typing = { text: st.type[1], cps: st.type[2], from: t, n: 0 }; }
        if (st.scroll) {
          const top = await page.evaluate(sel => {   // the element itself, or the nearest one around it or inside it that scrolls
            const e = document.querySelector(sel), can = n => n && n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY);
            let n = e; while (n && !can(n)) n = n.parentElement;
            if (!n) n = [...e.querySelectorAll('*')].find(can);
            if (!n) return null; n.dataset.glide = '1'; return n.scrollTop; }, st.scroll[0]);
          if (top == null) throw new Error(`${name}: nothing to scroll at ${st.scroll[0]}`);
          // a distance in px; a heading's text, to glide until that heading sits near the top of the scroller; or
          // [selector, margin], to glide until that element sits so many px below the top
          const dy = typeof st.scroll[1] === 'number' ? st.scroll[1] : await page.evaluate(to => {
            const n = document.querySelector('[data-glide]');
            const h = Array.isArray(to) ? n.querySelector(to[0]) : [...n.querySelectorAll('h1, h2, h3')].find(e => e.textContent.trim() === to);
            return h.getBoundingClientRect().top - n.getBoundingClientRect().top - (Array.isArray(to) ? to[1] : 20); }, st.scroll[1]);
          gliding = { top, dy, len: st.scroll[2], from: t };
        }
        k++; since = t;
      }
    }
    if (typing) {
      const n = Math.min(typing.text.length, Math.floor((t - typing.from) * typing.cps));
      if (n > typing.n) { await page.keyboard.insertText(typing.text.slice(typing.n, n)); typing.n = n; }
      if (n >= typing.text.length) { typing = null; since = t; }
    }
    if (gliding) {
      const p = Math.min(1, (t - gliding.from) / gliding.len), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      await page.evaluate(y => { document.querySelector('[data-glide]').scrollTop = y; }, gliding.top + gliding.dy * e);
      if (p >= 1) { gliding = null; since = t; }
    }
    if (f > 0) await page.clock.runFor(1000 / FPS);
    await page.evaluate(now => window.__sync(now), 1000 * t);
    const shot = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(shot)) await new Promise(r => ff.stdin.once('drain', r));
    f++;
    if (f % (FPS * 5) === 0) console.error(`  ${name} ${(f / FPS).toFixed(0)}s recorded`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await ctx.close();
  console.error(`${name}: ${(f / FPS).toFixed(2)}s${k < steps.length - 1 ? ` (stopped at step ${k + 1} of ${steps.length})` : ''}`);
}

fs.mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--hide-scrollbars'] });
for (const [name, flow] of Object.entries(FLOWS)) if (!only.length || only.includes(name)) await record(name, flow, browser);
await browser.close();
