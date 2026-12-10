// Records the clip for The Spec section of the Mazlan Builder sheet, from the coded prototype (~/Projects/Personal/
// Mazlan Builder Extended, served on port 8084: python3 -m http.server 8084). A drawn pointer, like the Groom Lake
// sheet clips.
//   node record-spec.mjs <outdir>        → <outdir>/spec.mp4, 1512 × 950 at 2x, 60 fps, near lossless
// Emily has just read the Nonconformance snapshot. She types a change in her own words, Mazlan asks its three questions
// (how wide, which types, who gets told), she takes its suggested answer each time, Mazlan drafts the spec and asks
// her to review and confirm it, and the clip ends on the spec, read down in the panel under the workflow stepper. finish-spec.sh makes the site's file from the master.
// The engine is record-ai.mjs's (the page's time stepped a frame at a time), plus the pointer: before each click it
// glides to the target, presses, and stays where it clicked.
// Needs Playwright: PW_PATH=<…/node_modules/playwright/index.mjs> if it isn't installed here.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = await import(process.env.PW_PATH || 'playwright');

const [outdir, ...only] = process.argv.slice(2);
const BASE = process.env.MZ_BASE || 'http://127.0.0.1:8084/';
const VW = 1512, VH = 950;
const DRAFT = !!process.env.DRAFT, FPS = DRAFT ? 15 : 60, DPR = DRAFT ? 1 : 2;
// the prototype's demo chrome, and the follow-up chips: she types the change herself
const HIDE = '.demo-start, #startDemoBtn, .dev-fab, #devFab, .followups, #followups { display: none !important; }';

const OPENER = 'Show me how the Nonconformance module is configured today';
const REQUEST = 'Extend critical safety item capture to Toulouse and Querétaro';
const shown = sel => `[...document.querySelectorAll(${JSON.stringify(sel)})].some(e => e.offsetParent)`;
const READY = () => window.MazlanBuilder;
// Free text is ignored inside a running chat, so the typed request is sent the way the prototype sends the same
// words from its chip: the input is cleared and the (hidden) chip's own handler plays Mazlan's change conversation
// The workflow stepper comes in with the request, at the top of the panel where the five-step build shows it (the
// prototype keeps it off this chat, which it treats as a question)
const SEND_REQUEST = `(() => { const i = document.querySelector('#chatInput'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true }));
  document.querySelectorAll('.no-stepper').forEach(e => e.classList.remove('no-stepper'));
  document.getElementById('artifactStepperHost').append(document.getElementById('stepperRegion'));
  [...document.querySelectorAll('.followup')].find(e => e.textContent.includes(${JSON.stringify(REQUEST.slice(0, 30))})).click(); })()`;
// The change conversation, edited in the page before it plays: it walks the stepper like the five-step build, and it
// ends as the build does, on "review and confirm" with its question, not on the Agentic Configuration offer
const SHAPE_TURNS = (request) => {
  const T = window.MazlanBuilder.followups[request].turns;
  T.pop();
  T[0].step = 2; T[3].step = 3;
  Object.assign(T[4], { text: 'Here\'s the specification — review and confirm. I\'ve saved it as **v1** in the artifacts panel.',
    widget: { type: 'confirm', question: 'Does the specification accurately reflect your intent?', options: [
      { label: 'Yes, proceed', desc: 'Continue to validation', selected: true, submit: 'Yes — the specification looks right. Proceed.' },
      { label: 'No, something needs adjusting', desc: 'I\'ll clarify what\'s off', submit: 'There\'s something to adjust.' } ] } });
};

const FLOWS = {
  spec: {
    url: 'builder.html', theme: 'light', pointer: [1120, 700],
    async setup(s) {
      await s.page.waitForFunction(READY, null, { timeout: 30000 });
      await s.page.evaluate(t => window.MazlanBuilder.sendMessage(t), OPENER); await s.wait(9000);
      await s.page.evaluate(SHAPE_TURNS, REQUEST);
    },
    steps: [
      { at: 0.7, click: '#chatInput' },
      { at: 0.3, type: ['#chatInput', REQUEST, 24] },
      { at: 0.5, click: '.send-btn', instead: SEND_REQUEST },
      { at: 0.5, when: shown('.widget-option') },
      { at: 3.0, clickText: ['.widget-option', 'Toulouse and Querétaro'] },
      { at: 0.6, click: '.send-btn' },
      { at: 0.5, when: shown('.seg-btn') },
      { at: 3.0, clickText: ['.seg-btn', 'In-process only'] },
      { at: 0.6, click: '.send-btn' },
      { at: 0.5, when: `[...document.querySelectorAll('.widget-option')].some(e => e.offsetParent && e.textContent.includes('Airworthiness Engineer for'))` },
      { at: 3.4, clickText: ['.widget-option', 'Airworthiness Engineer for'] },
      { at: 0.6, click: '.send-btn' },
      { at: 0.5, when: shown('.confirm-btn') },
      { at: 1.6, clickText: ['.spec-viewtab', 'Spec'] },
      { at: 1.4, clickText: ['#artifactPanel button', 'Show full specification'] },
      { at: 0.9, scroll: ['#artifactBody', 1300, 5] },
      { at: 1.6, end: true },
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
  const press = async c => { await page.mouse.move(...c); await page.mouse.down(); await page.mouse.up(); };
  const s = { page, wait, async click(sel) { const c = await center(sel); if (!c) throw new Error(`${name}: no ${sel}`); await press(c); } };

  await page.goto(BASE + flow.url, { waitUntil: 'load' });
  await wait(2500);   // fonts and the page's own entrance, in real time
  await flow.setup(s);
  // the drawn pointer: a plain arrow, above everything, moved by the recording
  let ptr = flow.pointer.slice();
  await page.evaluate(([x, y]) => {
    const p = document.createElement('div'); p.id = '__ptr';
    p.style.cssText = `position:fixed;left:0;top:0;width:17px;height:25px;z-index:2147483647;pointer-events:none;transform-origin:1px 1px;transform:translate(${x}px,${y}px)`;
    p.innerHTML = '<svg width="17" height="25" viewBox="0 0 17 25"><path d="M1.5 1.5v19.2l4.6-4.4 3 6.9 3.2-1.4-3-6.8h6.4z" fill="#000" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>';
    document.documentElement.append(p);
  }, ptr);
  const place = (x, y, sc = 1) => page.evaluate(([x, y, sc]) => { document.getElementById('__ptr').style.transform = `translate(${x}px,${y}px) scale(${sc})`; }, [x, y, sc]);
  await page.mouse.move(...ptr);
  await wait(600);

  // from here the page's time is the recording's
  await page.clock.install();
  const out = path.join(outdir, name + '.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '12', '-pix_fmt', 'yuv420p', '-an', out], { stdio: ['pipe', 'inherit', 'inherit'] });

  let f = 0, k = 0, since = 0, typing = null, gliding = null, moving = null, pressAt = -1;
  const steps = flow.steps, LIMIT = 90 * FPS, log = [];
  while (f < LIMIT) {
    const t = f / FPS;
    if (!typing && !gliding && !moving && k < steps.length) {
      const st = steps[k];
      if (t - since >= st.at && (!st.when || await page.evaluate(st.when))) {
        if (st.end) break;
        log.push(`${t.toFixed(2)}s ${Object.keys(st).filter(x => x !== 'at').join('+')}`); console.error(`  ${name} ${log.at(-1)}`);
        if (st.eval) await page.evaluate(st.eval);
        if (st.key) await page.keyboard.press(st.key);
        if (st.click || st.clickText) {
          const c = st.click ? await center(st.click) : await center(...st.clickText);
          if (!c) throw new Error(`${name}: step ${k} found nothing to click`);
          const d = Math.hypot(c[0] - ptr[0], c[1] - ptr[1]);
          moving = { from: ptr.slice(), to: c, t0: t, len: Math.min(0.85, 0.35 + d / 1800), st };
        }
        if (st.type) { await page.focus(st.type[0]); typing = { text: st.type[1], cps: st.type[2], from: t, n: 0 }; }
        if (st.scroll) {
          const top = await page.evaluate(sel => {   // the element itself, or the nearest one around it or inside it that scrolls
            const e = document.querySelector(sel), can = n => n && n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY);
            let n = e; while (n && !can(n)) n = n.parentElement;
            if (!n) n = [...e.querySelectorAll('*')].find(can);
            if (!n) return null; n.dataset.glide = '1'; return n.scrollTop; }, st.scroll[0]);
          if (top == null) throw new Error(`${name}: nothing to scroll at ${st.scroll[0]}`);
          gliding = { top, dy: st.scroll[1], len: st.scroll[2], from: t };
        }
        k++; since = t;
      }
    }
    if (typing) {
      const n = Math.min(typing.text.length, Math.floor((t - typing.from) * typing.cps));
      if (n > typing.n) { await page.keyboard.insertText(typing.text.slice(typing.n, n)); typing.n = n; }
      if (n >= typing.text.length) { typing = null; since = t; }
    }
    if (moving) {
      const p = Math.min(1, (t - moving.t0) / moving.len), q = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      ptr = [moving.from[0] + (moving.to[0] - moving.from[0]) * q, moving.from[1] + (moving.to[1] - moving.from[1]) * q];
      await page.mouse.move(...ptr);
      if (p >= 1) {
        if (moving.st.instead) await page.evaluate(moving.st.instead); else await press(moving.to);
        pressAt = t; moving = null; since = t;
      }
    }
    { const sc = pressAt >= 0 && t - pressAt < 0.16 ? 0.86 : 1; await place(ptr[0], ptr[1], sc); }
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
const browser = await chromium.launch({ args: ['--hide-scrollbars'] });
for (const [name, flow] of Object.entries(FLOWS)) if (!only.length || only.includes(name)) await record(name, flow, browser);
await browser.close();
