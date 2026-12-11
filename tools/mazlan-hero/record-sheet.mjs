// Records the clips in the Mazlan Builder sheet's sections, from the coded prototype (~/Projects/Personal/Mazlan
// Builder Extended, served on port 8084: python3 -m http.server 8084). A drawn pointer, like the Groom Lake sheet clips.
//   node record-sheet.mjs <outdir> [ask|spec …]   → <outdir>/<flow>.mp4, 1512 × 950 at 2x, 60 fps, near lossless
// finish-sheet.sh makes the site's file from a master.
//   ask (Learning the System): from a new chat, Emily asks how the Nonconformance module is configured today and the
//     snapshot fills the panel; she asks where its notifications go, and Mazlan's answer is read down; then she asks
//     how the NCR workflow is set up, Mazlan draws it as a process diagram in the panel, and she opens the diagram
//     full width on the Artefacts page, where it is filed beside the snapshot.
//   risk (Blast Radius): needs the prototype's risk-analysis branch (a worktree of it, ~/Projects/Personal/mazlan-risk,
//     served on port 8085: MZ_RISK_BASE to change). Emily's near-miss change has been written up off camera. She
//     confirms the spec and step 4 runs: Mazlan traces what the change reaches (she opens its reasoning) and writes
//     three risks into the spec. She narrows the first to Mazlan's smaller version, accepts the second, and answers
//     the High one by typing what she knows and the configuration doesn't; it goes into the spec as an assumption,
//     and the finding stays open on it.
//   hazard (Autonomy Thresholds): two renames on the risk-analysis branch, either side of the threshold. Emily confirms
//     each spec and the camera moves in on the hazard estimate as it counts what uses the field (nothing, then 4
//     rules, a notification and 2 saved searches) and fills the meter; then pulls out to the gate it decided: Apply
//     change for the first, Send for review for the second. The second chat is cut to from the first.
//   trust (The Trust Sweet Spot): the Wichita build from the prototype's own script, on the risk-analysis branch
//     (MZ_RISK_BASE, as for risk). Close-ups first, cut from one moment of the session to the next: Mazlan's reasoning
//     opened, a clarifying question answered, a choice between options, the spec being drawn up in the panel, the
//     Apply change approval. The camera then pulls out to the whole screen for the rest: the change applies (the
//     log shows the site matched to one record), Mazlan's check finds the second Wichita site, and it says so, says
//     sorry, and files an incident report, which opens in the panel.
//   spec (The Spec): Emily has just read the snapshot. She types a change in her own words, Mazlan asks its three
//     questions (how wide, which types, who gets told), she takes its suggested answer each time, Mazlan drafts the
//     spec and asks her to review and confirm it, and the clip ends on the spec, read down in the panel under the
//     workflow stepper.
// The engine is record-ai.mjs's (the page's time stepped a frame at a time), plus the pointer: before each click it
// glides to the target, presses, and stays where it clicked. A `pin` step eases a scroller so a message sits at its top
// and holds it there while a reply streams in under it (the prototype's own pin is kept for spec drafting); the next
// `scroll` step takes over from it. A scroll distance of 'end' glides to the bottom.
// Needs Playwright: PW_PATH=<…/node_modules/playwright/index.mjs> if it isn't installed here.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const { chromium } = await import(process.env.PW_PATH || 'playwright');

const [outdir, ...only] = process.argv.slice(2);
const BASE = process.env.MZ_BASE || 'http://127.0.0.1:8084/';
const VW = 1512, VH = 950;
const DRAFT = !!process.env.DRAFT, FPS = DRAFT ? 15 : 60, DPR = DRAFT ? 1 : 2;
// the prototype's demo chrome, and the follow-up chips: she types her questions herself
const HIDE = '.demo-start, #startDemoBtn, .dev-fab, #devFab, .followups, #followups { display: none !important; }';

const OPENER = 'Show me how the Nonconformance module is configured today';
const REQUEST = 'Extend critical safety item capture to Toulouse and Querétaro';
const QUESTION = 'Where do notifications currently go?';
const NEAR_MISS = 'Send near-miss notifications to the site safety lead instead of the shift supervisor, and take the Shift field off the Near Miss form. Nobody fills it in properly.';
const CORRECTION = 'Oh, the heat illness box? We got rid of that two years ago when we stopped operating in California. They’re the only state that required it.';
const CLEAR_INPUT = `(() => { const i = document.querySelector('#chatInput'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); })()`;
const RISK_BASE = process.env.MZ_RISK_BASE || 'http://127.0.0.1:8085/';
const dockAsks = words => `(document.querySelector('.input-dock-q') || {}).textContent?.includes(${JSON.stringify(words)})`;
const WORKFLOW = 'How is the NCR workflow set up?';
const shown = sel => `[...document.querySelectorAll(${JSON.stringify(sel)})].some(e => e.offsetParent)`;
const READY = () => window.MazlanBuilder;
// Free text is ignored inside a running chat, so the typed request is sent the way the prototype sends the same
// words from its chip: the input is cleared and the (hidden) chip's own handler plays Mazlan's change conversation
// The workflow stepper comes in with the request, at the top of the panel where the five-step build shows it (the
// prototype keeps it off this chat, which it treats as a question)
// A question asked in her own words: sent through a (hidden) follow-up chip carrying those words, made if the page
// has none, so the prototype's follow-up handler adds her message and plays its authored reply
const typedFollowup = words => `(() => { const i = document.querySelector('#chatInput'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true }));
  const box = document.getElementById('followups'), w = ${JSON.stringify(words)};
  let chip = [...box.querySelectorAll('.followup')].find(e => e.dataset.prompt === w);
  if (!chip) { chip = document.createElement('button'); chip.className = 'followup'; chip.dataset.prompt = w; box.append(chip); }
  chip.click(); })()`;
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

const WICHITA = 'Add two fields to Nonconformance for critical safety items at Wichita';
const logShows = words => `[...document.querySelectorAll('.apply-event-text')].some(e => e.textContent.includes(${JSON.stringify(words)}))`;
const FULL = { cut: true };
const RENAME_LOW = 'Rename the Additional notes field to Inspector notes';
const RENAME_HIGH = 'Rename the Defect Code field to Defect Category';
const renameShot = (req, gate, last) => [
  { at: 0.0, skip: true, camera: FULL, eval: `window.MazlanBuilder.returnToWelcome(true); window.MazlanBuilder.sendMessage(${JSON.stringify(req)})` },
  { at: 0.0, when: dockAsks('accurately reflect') },
  { at: 0.5, skip: false },
  { at: 1.2, clickText: ['.input-dock .confirm-btn', 'Yes, proceed'] },
  { at: 0.0, when: shown('.spec-hazard') },
  { at: 0.1, camera: { sel: '.spec-hazard', scale: 2.2, len: 1.0 } },
  { at: 0.0, when: shown('.spec-hazard.is-done') },
  { at: 1.8, camera: { len: 1.0 } },
  { at: 1.4, clickText: ['.input-dock .confirm-btn', gate] },
  { at: last ? 2.6 : 1.2, ...(last ? { end: true } : { skip: true }) },
];
const FLOWS = {
  hazard: {
    base: RISK_BASE, url: 'builder.html', theme: 'light', pointer: [760, 700],
    async setup(s) { await s.page.waitForFunction(READY, null, { timeout: 30000 }); await s.wait(800); },
    steps: [...renameShot(RENAME_LOW, 'Apply change', false), ...renameShot(RENAME_HIGH, 'Send for review', true)],
  },
  trust: {
    base: RISK_BASE, url: 'builder.html', theme: 'light', pointer: [760, 700], limit: 70,
    async setup(s) {
      await s.page.waitForFunction(READY, null, { timeout: 30000 });
      await s.wait(800);
    },
    steps: [
      // reasoning
      { at: 0.0, skip: true, eval: `window.MazlanBuilder.sendMessage(${JSON.stringify(WICHITA)})` },
      { at: 0.0, when: `[...document.querySelectorAll('.reasoning-summary')].some(e => e.textContent.includes('Parsed request'))` },
      { at: 0.5, skip: false, camera: { sel: '.msg-agent', text: 'Parsed request', scale: 2, top: 0.16, cut: true } },
      { at: 0.9, clickText: ['.reasoning-toggle', 'Parsed request'] },
      // a clarifying question
      { at: 0.4, when: shown('.input-dock-q') },
      { at: 1.6, camera: { sel: '.input-dock', scale: 1.75, len: 1.0 } },
      { at: 2.4, click: '.send-btn' },
      // a choice
      { at: 0.5, skip: true, camera: FULL, autopilot: dockAsks('Who should MRB Review') },
      { at: 0.0, when: dockAsks('Who should MRB Review') },
      { at: 0.8, skip: false, camera: { sel: '.input-dock', scale: 1.75, cut: true } },
      { at: 1.4, clickText: ['.widget-option', 'Use Airworthiness Engineer'] },
      { at: 0.7, click: '.send-btn' },
      // the artifact
      { at: 0.5, skip: true, camera: FULL, autopilot: dockAsks('Ready to draft') },
      { at: 0.0, when: dockAsks('Ready to draft') },
      { at: 0.8, click: '.input-dock .confirm-btn.primary' },
      { at: 8.4, skip: false, camera: { sel: '#artifactPanel', scale: 1.4, top: 0.03, cut: true } },
      { at: 5.0, skip: true, camera: FULL, autopilot: dockAsks('Apply the configuration') },
      // the approval
      { at: 0.0, when: dockAsks('Apply the configuration') },
      { at: 0.8, skip: false, camera: { sel: '.input-dock', scale: 1.75, cut: true } },
      { at: 1.3, clickText: ['.input-dock .confirm-btn', 'Apply change'] },
      // the whole screen: the mistake, caught, owned and reported
      { at: 0.6, camera: { len: 1.3 } },
      { at: 2.6, skip: true },
      { at: 0.0, when: logShows('in-process nonconformances') },
      { at: 0.0, skip: false },
      { at: 0.0, when: logShows('WIC-01') },
      { at: 2.6, skip: true },
      { at: 0.0, when: `[...document.querySelectorAll('.msg-status.success')].some(e => e.textContent.includes('Change made in Build'))` },
      { at: 0.2, skip: false },
      { at: 0.0, when: shown('.msg-alert') },
      { at: 0.0, pin: ['#chatStream', '.msg-agent:has(.msg-alert)'] },
      { at: 1.0, clickText: ['.reasoning-toggle', 'Checked the change in Build'] },
      { at: 0.0, when: shown('.report-card') },
      { at: 0.0, when: dockAsks('Apply the fix') },
      { at: 4.5, end: true },
    ],
  },
  risk: {
    base: RISK_BASE, url: 'builder.html', theme: 'light', pointer: [760, 640], role: 'request',
    async setup(s) {
      await s.page.waitForFunction(READY, null, { timeout: 30000 });
      await s.page.evaluate(t => window.MazlanBuilder.sendMessage(t), NEAR_MISS);
      await s.page.waitForFunction(() => [...document.querySelectorAll('.confirm-btn')].some(e => e.offsetParent), null, { timeout: 40000 });
      await s.wait(1200);
    },
    steps: [
      { at: 1.0, clickText: ['.confirm-btn', 'Yes, proceed'] },
      { at: 0.5, when: shown('.widget-option') },
      { at: 1.0, clickText: ['.reasoning-toggle', 'Traced what the change touches directly'] },
      { at: 3.4, clickText: ['.widget-option', 'Keep the supervisor'] },
      { at: 0.6, click: '.send-btn' },
      { at: 0.5, when: dockAsks('chart would stop') },
      { at: 3.2, clickText: ['.widget-option', 'Accept the risk'] },
      { at: 0.6, click: '.send-btn' },
      { at: 0.5, when: dockAsks('heat illness') },
      { at: 3.8, click: '#chatInput' },
      { at: 0.3, eval: CLEAR_INPUT, type: ['#chatInput', CORRECTION, 34] },   // she types over the suggested answer
      { at: 0.5, click: '.send-btn' },
      { at: 0.5, when: shown('.confirm-btn') },
      { at: 3.0, scroll: ['.spec-doc', 'end', 3.5] },
      { at: 2.5, end: true },
    ],
  },
  ask: {
    url: 'builder.html', theme: 'light', pointer: [1000, 640], role: 'request',
    async setup(s) {
      await s.page.waitForFunction(READY, null, { timeout: 30000 });
      // her workflow question gets the prototype's diagram reply: Mazlan draws the workflow and files it
      await s.page.evaluate(w => { const f = window.MazlanBuilder.followups; f[w] = f['Draw the workflow as a process diagram']; }, WORKFLOW);
    },
    steps: [
      { at: 0.7, click: '#chatInput' },
      { at: 0.3, type: ['#chatInput', OPENER, 24] },
      { at: 0.5, click: '.send-btn' },
      { at: 0.5, when: `document.querySelectorAll('.followup').length > 0` },
      { at: 1.2, scroll: ['#artifactBody', 700, 4] },
      { at: 1.0, click: '#chatInput' },
      { at: 0.3, type: ['#chatInput', QUESTION, 24] },
      { at: 0.5, click: '.send-btn', instead: typedFollowup(QUESTION) },
      { at: 0.0, pin: ['#chatStream', '.msg-user'] },
      { at: 0.5, when: `document.querySelector('#chatStream').textContent.includes('trace one of these')` },
      { at: 2.0, scroll: ['#chatStream', 'end', 5] },
      { at: 1.2, click: '#chatInput' },
      { at: 0.3, type: ['#chatInput', WORKFLOW, 24] },
      { at: 0.5, click: '.send-btn', instead: typedFollowup(WORKFLOW) },
      { at: 0.0, pin: ['#chatStream', '.msg-user'] },
      { at: 0.5, when: `document.querySelector('#chatStream').textContent.includes('Worth a look before you change anything')` },
      // the panel can show only part of the drawing, so she opens it where it is filed, full width
      { at: 2.6, clickText: ['body *', 'Artifacts'] },
      { at: 1.6, clickText: ['.art-row', 'Workflow, as configured today'] },
      { at: 4.0, end: true },
    ],
  },
  spec: {
    url: 'builder.html', theme: 'light', pointer: [1120, 700], role: 'request',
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

  await page.goto((flow.base || BASE) + flow.url, { waitUntil: 'load' });
  await wait(2500);   // fonts and the page's own entrance, in real time
  // Who's signed in: customers (Emily, Aerostar Structures) work in Request Change; Ideagen engineers (Priya) in Make
  // Change, the prototype's default. The role switch is hidden, so it's pressed in the page.
  if (flow.role) { await page.evaluate(r => document.querySelector(`.role-btn[data-role="${r}"]`).click(), flow.role); await wait(1200); }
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

  let f = 0, k = 0, since = 0, typing = null, gliding = null, moving = null, pinned = null, pressAt = -1;
  // camera: the page zoomed onto one region (a close-up), moved with an eased glide or cut to. skip: frames run
  // on the page's clock but aren't kept, so the film cuts from one moment to a later one. autopilot: while it's
  // on, every question the dock asks is answered with its suggested option, until its condition holds.
  let cam = { s: 1, x: 0, y: 0 }, camMove = null, skip = false, auto = null, autoLast = { q: '', t: 0 }, kept = 0;
  const steps = flow.steps, LIMIT = (flow.limit || 90) * FPS, log = [];
  while (kept < LIMIT && f < LIMIT * 8) {
    const t = f / FPS;
    if (!typing && !gliding && !moving && k < steps.length) {
      const st = steps[k];
      if (t - since >= st.at && (!st.when || await page.evaluate(st.when))) {
        if (st.end) break;
        log.push(`${t.toFixed(2)}s ${Object.keys(st).filter(x => x !== 'at').join('+')}`); console.error(`  ${name} ${log.at(-1)}`);
        if (st.eval) await page.evaluate(st.eval);
        if ('skip' in st) skip = st.skip;
        if (st.autopilot) auto = st.autopilot;
        if (st.camera) {
          const c = st.camera, to = c.sel ? await page.evaluate(([c, VW, VH]) => {
            const b = document.body, was = b.style.transform; b.style.transform = 'none';
            const all = [...document.querySelectorAll(c.sel)].filter(e => e.offsetParent && (!c.text || e.textContent.includes(c.text)));
            const e = c.text ? all.sort((a, b) => a.textContent.length - b.textContent.length)[0] : all.at(-1);
            if (!e) { b.style.transform = was; return null; }
            const r = e.getBoundingClientRect(); b.style.transform = was;
            const s = c.scale, cx = r.x + r.width / 2, cy = c.top != null ? r.y + (VH * (0.5 - c.top)) / s : r.y + r.height / 2;
            const cl = (v, lo) => Math.min(0, Math.max(lo, v));
            return { s, x: cl(VW / 2 - cx * s, VW - VW * s), y: cl(VH / 2 - cy * s, VH - VH * s) };
          }, [c, VW, VH]) : { s: 1, x: 0, y: 0 };
          if (!to) throw new Error(`${name}: camera found nothing at ${c.sel}`);
          if (c.cut) { cam = to; await page.evaluate(c => { document.body.style.transformOrigin = '0 0'; document.body.style.transform = c.s === 1 ? '' : `translate(${c.x}px,${c.y}px) scale(${c.s})`; }, cam); }
          else camMove = { from: { ...cam }, to, t0: t, len: c.len || 1.1 };
        }
        if (st.key) await page.keyboard.press(st.key);
        if (st.click || st.clickText) {
          const c = st.click ? await center(st.click) : await center(...st.clickText);
          if (!c) throw new Error(`${name}: step ${k} found nothing to click`);
          const d = Math.hypot(c[0] - ptr[0], c[1] - ptr[1]);
          moving = { from: ptr.slice(), to: c, t0: t, len: Math.min(0.85, 0.35 + d / 1800), st };
        }
        if (st.type) { await page.focus(st.type[0]); typing = { text: st.type[1], cps: st.type[2], from: t, n: 0 }; }
        if (st.pin) {
          const from = await page.evaluate(sel => document.querySelector(sel).scrollTop, st.pin[0]);
          pinned = { sel: st.pin[0], msg: st.pin[1], from, t0: t, len: 0.6 };
        }
        if (st.scroll) {
          pinned = null;
          const top = await page.evaluate(sel => {   // the element itself, or the nearest one around it or inside it that scrolls
            const e = document.querySelector(sel), can = n => n && n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY);
            let n = e; while (n && !can(n)) n = n.parentElement;
            if (!n) n = [...e.querySelectorAll('*')].find(can);
            if (!n) return null; n.dataset.glide = '1'; return n.scrollTop; }, st.scroll[0]);
          if (top == null) throw new Error(`${name}: nothing to scroll at ${st.scroll[0]}`);
          const dy = st.scroll[1] === 'end' ? await page.evaluate(() => { const n = document.querySelector('[data-glide]'); return n.scrollHeight - n.clientHeight - n.scrollTop; }) : st.scroll[1];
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
    if (moving) {
      const p = Math.min(1, (t - moving.t0) / moving.len), q = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      ptr = [moving.from[0] + (moving.to[0] - moving.from[0]) * q, moving.from[1] + (moving.to[1] - moving.from[1]) * q];
      await page.mouse.move(...ptr);
      // the target may have moved while the pointer travelled (the chat scrolled): follow it there first
      const now = p >= 1 && !moving.st.instead ? (moving.st.click ? await center(moving.st.click) : await center(...moving.st.clickText)) : null;
      if (now && Math.hypot(now[0] - moving.to[0], now[1] - moving.to[1]) > 4) moving = { from: ptr.slice(), to: now, t0: t, len: 0.3, st: moving.st };
      else if (p >= 1) {
        if (moving.st.instead) await page.evaluate(moving.st.instead); else await press(moving.to);
        pressAt = t; moving = null; since = t;
      }
    }
    { const sc = pressAt >= 0 && t - pressAt < 0.16 ? 0.86 : 1; await place(ptr[0], ptr[1], sc * cam.s); }
    if (gliding) {
      const p = Math.min(1, (t - gliding.from) / gliding.len), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      await page.evaluate(y => { document.querySelector('[data-glide]').scrollTop = y; }, gliding.top + gliding.dy * e);
      if (p >= 1) { gliding = null; since = t; }
    }
    if (camMove) {
      const p = Math.min(1, (t - camMove.t0) / camMove.len), q = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      cam = { s: camMove.from.s + (camMove.to.s - camMove.from.s) * q, x: camMove.from.x + (camMove.to.x - camMove.from.x) * q, y: camMove.from.y + (camMove.to.y - camMove.from.y) * q };
      await page.evaluate(c => { document.body.style.transformOrigin = '0 0'; document.body.style.transform = c.s === 1 && !c.x && !c.y ? '' : `translate(${c.x}px,${c.y}px) scale(${c.s})`; }, cam);
      if (p >= 1) camMove = null;
    }
    if (auto && f % 15 === 0) {
      if (await page.evaluate(auto)) auto = null;
      else {
        const q = await page.evaluate(() => { const d = document.querySelector('.input-dock-q'); return d && d.offsetParent ? d.textContent : ''; });
        if (q && (q !== autoLast.q || t - autoLast.t > 4)) {   // a press that didn't take is tried again
          autoLast = { q, t };
          await page.evaluate(() => {
            const c = [...document.querySelectorAll('.input-dock .confirm-btn.primary')].find(e => e.offsetParent);
            (c || document.querySelector('.send-btn')).click();
          });
        }
      }
    }
    if (f > 0) await page.clock.runFor(1000 / FPS);
    await page.evaluate(now => window.__sync(now), 1000 * t);
    if (pinned) {
      const p = Math.min(1, (t - pinned.t0) / pinned.len), q = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      await page.evaluate(([sel, msg, from, q]) => {
        const n = document.querySelector(sel), m = [...n.querySelectorAll(msg)].at(-1);
        const to = Math.min(n.scrollHeight - n.clientHeight, m.getBoundingClientRect().top - n.getBoundingClientRect().top + n.scrollTop - 12);
        n.scrollTop = from + (to - from) * q;
      }, [pinned.sel, pinned.msg, pinned.from, q]);
    }
    f++;
    if (skip) continue;
    const shot = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(shot)) await new Promise(r => ff.stdin.once('drain', r));
    kept++;
    if (kept % (FPS * 5) === 0) console.error(`  ${name} ${(kept / FPS).toFixed(0)}s recorded`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await ctx.close();
  console.error(`${name}: ${(kept / FPS).toFixed(2)}s kept of ${(f / FPS).toFixed(1)}s${k < steps.length - 1 ? ` (stopped at step ${k + 1} of ${steps.length})` : ''}`);
}

fs.mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--hide-scrollbars'] });
for (const [name, flow] of Object.entries(FLOWS)) if (!only.length || only.includes(name)) await record(name, flow, browser);
await browser.close();
