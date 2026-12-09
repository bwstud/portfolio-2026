# Engineer panel report: brianwstudwell.com (8 Dec 2026)

**What I looked at:** I read all three case-study texts in full, plus the Work, Bio, cover and llms.txt texts and the résumé PDF. I viewed screenshots: the Work fold, the Groom Lake phone fold, and samples from Groom Lake, Mazlan Builder and Blackbird on desktop and phone. I read the source of work.html, vercel.json, .vercelignore and cover/boom.js, and parts of drift-wall.js. I ran curl and Playwright measurements against the live site using real Chrome (`channel: 'chrome'`). All scripts are in /private/tmp/claude-501/s/423568886051/scratchpad/eng/. Every measurement below is one cold-cache run per cell from one machine, with no repeats, so treat small differences as noise.

---

## 1. Panel verdict

Most of us would want to build with Brian. The Mazlan Builder material reads like someone who has argued with engineers about where autonomy should stop: the spec as the safeguard, "the agent's confidence never decides whether a change is written", and risk scored by what a change touches. He even admits he lost the argument for a fuller blast-radius analysis. The site holds up better as a build than most designer portfolios: zero console errors across 16 page loads, all 175 linked URLs return 200, the sheet dialog handles keyboard and history correctly, reduced motion is handled, and the video wall uses AV1 with an H.264 fallback. What costs him is mostly at the edges: no link previews when shared, plain-text 404s on obvious URLs, about 11 MB of film and audio that don't need to load up front, and case studies that claim evals and guardrails without showing a single one.

---

## 2. Per-company reads (each is one engineer's read, not company policy)

**Stripe.** Stripe engineers prize precise writing and API-grade rigour. The Builder spec ("Records raised before this change and edited after it must not fire a notification") is the kind of edge case they would love to get in a handoff. I'd ask him to show one full spec artefact, because it is the most Stripe-legible thing he made. The missing link previews would bother a team that cares about polish down to the pixel.

**Anthropic.** This candidate has thought about calibrated trust, cognitive forcing, offline honesty ("Mazlan wouldn't interpret images at all") and audit trails of AI-filled fields. That lines up with how we think about human oversight. What's missing is evals: "post-hoc evaluations help the agent" (Praxis) is a claim with no rubric, no failure taxonomy and no numbers. In testing Mazlan "invented details of an event"; tell me how often, and how you measured it.

**Google.** The case studies have strong systems thinking (133 jobs, the shared-pattern vs. product-specific split), but a Google design-loop engineer will look for scale and measurement discipline. The small-n caveat in the Blackbird pilot ("a direction, not proof") earns trust. On the build side, a Google reviewer would want per-page titles and metadata; every case-study URL currently has the title "Brian Studwell".

**Microsoft.** The enterprise, regulated-industry and accessibility story maps well: a WCAG red team, federal-contract framing, and accessibility rules in CLAUDE.md. On his own site, small mono labels mostly pass contrast, but the "Open project" key measures about 3.0:1 and light-theme labels about 3.4:1. A Microsoft accessibility-minded engineer would notice the gap between what he preaches and what he ships.

**SpaceX.** Speed of execution and "shipped to production himself" are what count here: PRs merged, a QA fix shipped the same afternoon, a 7-week Swift prototype. The question will be whether he can work under hard engineering constraints rather than prototype around them. The offline/vision-model decision is the best evidence that he can. The marketing-site polish matters less to this reader than hard evidence the shipped software works.

**Harvey.** This is the closest domain fit: regulated professional users, AI that has to show its work, Ravel and LexisNexis history, and a spec that leaves an audit trail. Harvey engineers would want citations and grounding mechanics: Builder "answers from the customer's live configuration", but it isn't shown how (tool calls, retrieval, freshness). That is the conversation to prepare for.

**Ramp.** Ramp cares about velocity with measurable outcomes. The "26 days to 4" request-to-UAT number and "~3 hours to ~20 minutes" will land. The engineer would ask what the agent costs per change and what its latency is. The "users thought the app had stalled on long responses" finding is mentioned and never resolved in the design.

**Apple.** Craft and motion are clearly a strength: section reveals, the split-flap board, the reduced-motion paths. Apple-minded engineers would flag that the Close key on the phone sheet is 59×28 CSS px, under the 44 pt guideline. They'd also flag that a 5.3 MB hero film is served to phones at the same size as to desktops. A native Swift prototype is a real plus here; showing a frame of the iOS Praxis components would help.

**Linear.** Linear will like the writing quality and opinionated decisions, and will be impatient with the length. They would also notice the friction stack: a cover toy, then a modal "Work in progress" notice, then a sheet. A Linear engineer opening /work/blackbird from Slack gets a bare link with no preview, and after closing the case study gets the WIP modal.

**Cognition.** This is the most agent-native reader. PRAXIS-FOR-AGENTS.md "generated from the components themselves so it can't drift" and tokens built from `src/` are exactly the right instincts. They'd push on how drift was detected in practice: he admits "screens drifted from it and from each other" and proposes a "script supervisor". That is a good reflection, but it shows no eval harness. llms.txt existing at all is a plus with this reader.

**ElevenLabs.** Voice comes up repeatedly: dictation in PPE, "type or speak" filters, the Mazlan voice intake film. Reflection mentions "misheard dictation" as unhardened. An ElevenLabs engineer would want the error-recovery design for speech specifically: confidence display, correction affordances and latency.

---

## 3. Measurements

**Method.** Real Google Chrome via Playwright, headless, new context per run, HTTP cache disabled through CDP. Transfer is the sum of CDP `encodedDataLength` over a window: navigation, then the load event, then 15 s more. The three profiles:
- **Desktop:** 1440×900, unthrottled, my connection.
- **Phone:** 390×844 at DPR 3, mobile UA and touch, CPU throttled 4×, network at 150 ms RTT, 1.6 Mbps down and 750 kbps up (Lighthouse "slow 4G" values).
- **Laptop (throttled):** 1440×900 with the same CPU and network throttling.

The metrics:
- **"Content":** time from navigation start until the first case-study headline is visible (Work page), or until the sheet dialog is open with its title populated and opacity above 0.9 (sheet routes).
- **"Long tasks":** the sum of long-task time over 50 ms during the window. This is not Lighthouse TBT.
- **LCP:** distorted on Work routes because the headline is a text animation (`span.bay__goo`), so use "Content" as the meaningful number.
- **WIP notice:** on first visit it covers the Work page.

| Page | Profile | Content | FCP | Load event | Requests | Transfer (15 s window) | Largest item | Long tasks | CLS |
|---|---|---|---|---|---|---|---|---|---|
| / (cover) | Desktop | n/a | 212 ms | 440 ms | 43 | 1,190 KB | 13 MP3s = 844 KB | 26 ms | 0 |
| / | Phone | n/a | 1.03 s | 4.67 s | 43 | 1,190 KB | same | 18 ms | 0.069 |
| /work.html | Desktop | 0.26 s | 200 ms | 359 ms | 86 | 2,272 KB | wall clips 1,176 KB (AV1) | 0 | 0 |
| /work.html | Phone | 1.48 s | 1.51 s | 6.27 s | 88 | 2,333 KB | wall clips 1,209 KB | 136 ms | 0.228 |
| /work.html | Laptop throttled | 1.42 s | 1.45 s | 6.07 s | 88 | 2,306 KB | — | 344 ms | 0.089 |
| /work/groom-lake | Desktop | 0.45 s | 292 ms | 683 ms | 98 | 7,821 KB | groom-lake-hero.mp4 5,186 KB | 9 ms | 0 |
| /work/groom-lake | Phone | 3.39 s | 1.52 s | 17.5 s | 108 | 5,219 KB | hero 2,505 KB (still streaming) | 311 ms | 0.228 |
| /work/groom-lake | Laptop throttled | 3.45 s | 1.50 s | 17.3 s | 108 | 2,686 KB | — | 260 ms | 0.089 |
| /work/blackbird | Desktop | 0.35 s | 204 ms | 497 ms | 93 | 8,136 KB | blackbird-film.mp4 5,729 KB | 4 ms | 0 |
| /work/blackbird | Phone | 3.40 s | 1.53 s | 10.4 s | 95 | 2,468 KB | (film not among largest in window) | 363 ms | 0.228 |
| /work/blackbird | Laptop throttled | 3.51 s | 1.57 s | 10.4 s | 95 | 2,440 KB | — | 344 ms | 0.089 |
| /work/mazlan-builder | Desktop | 0.33 s | 208 ms | 370 ms | 87 | 2,355 KB | wall clips | 0 | 0 |
| /work/mazlan-builder | Phone | 3.41 s | 1.57 s | 6.27 s | 88 | 2,333 KB | — | 292 ms | 0.228 |
| /bio.html | Desktop | n/a | 336 ms | 412 ms | 30 | 1,363 KB | tatankagram/head.bin 842 KB (iframe toy) | 46 ms | 0 |
| /bio.html | Phone | n/a | 1.62 s | 3.22 s | 24 | 974 KB | bio-corn-maze-1200.webp 287 KB | 118 ms | 0 |
| /experiments/ | Desktop | n/a | 212 ms | 379 ms | 35 | 2,571 KB | bison-lab/bison.png 757 KB (a thumbnail) | 16 ms | 0 |
| /experiments/ | Phone | n/a | — | — | 25 | 1,653 KB | same; LCP 5.6 s | — | — |
| /experiments/design-system/ | Desktop | n/a | 432 ms | 627 ms | 30 | 465 KB | 7 fonts, 266 KB | 206 ms | **0.232** |

**Takeaways:**
- **Time to readable content.** On a throttled phone or laptop, a case-study link shows its content at about 3.4 s, roughly 2 s later than the Work page itself (about 1.4 s). I did not trace the cause; the sheet opens after the page's arrival scripts.
- **Network idle.** The 14–16 s network idle in the capture comes from the hero films: one rendition each, 5.2–5.7 MB, preloaded. They also push the throttled load event to 17 s.
- **Errors.** No console errors or page errors in any run, and no responses of 400 or above on any measured page.
- **CLS on phone.** 0.228 on every Work route under throttling only; unthrottled phone runs measured 0. I could not attribute it.
- **CLS on the design-system page.** 0.232 unthrottled, attributed to `section#colour` and its list items shifting about 38 px at 499 ms, likely a font swap.

**Other checks:**
- **Links:** 175 unique href/src URLs from /, /work.html (including all three sheets' markup), /bio.html, /experiments/ and /experiments/design-system/. All returned 200, including arXiv, MIT Media Lab, LinkedIn and the Groom Lake prototype. The live résumé PDF is byte-identical to review/resume.pdf.
- **HTTP routes:** /work, /bio, /brian.md, /work/groom-lake/ (with a trailing slash), /robots.txt, /sitemap.xml and /favicon.ico all return 404 with Vercel's plain-text page. /work/anything returns 200 and quietly shows the Work page.
- **Meta tags:** none of the five pages has Open Graph, Twitter or canonical tags. Every /work/<slug> has the title "Brian Studwell" and the generic description, and opening a sheet does not change `document.title` (measured).
- **Sheet keyboard and history:** all pass.
  - Enter on "Open project" opens the sheet and pushes /work/groom-lake.
  - 30 Tab presses all stayed inside the sheet, and every stop showed a 2 px solid orange outline, offset 3 px.
  - Escape closes the sheet, the URL returns to /work.html, and focus returns to the opener button.
  - Back closes, Forward reopens, and the Close key and a click beside the sheet both close it.
  - A deep link reached from another site, then Escape, then Back, returns to the referring site; history is not polluted.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, the hero film did not autoplay (paused at t = 0). The code checks the setting in about 20 places across work.html, nav.js, section-reveal.js and smooth-scroll.js.
- **A11y structure:** `lang="en"`; header, nav, main and footer landmarks; a hidden h1 ("Recent work") with an h2 per project; in the sheet, an h2 title and h3 per section. All 327 images have an alt attribute (324 decorative wall tiles have empty alt; content images have descriptive alt). Sheet videos carry descriptive aria-labels and have play/pause scrubbers. No skip link.
- **Contrast** (computed text colour against the nearest opaque ancestor, with alpha and opacity composited; background gradients ignored, so indicative only):
  - Dark theme: small mono labels measure 5.6–15:1 and pass, except the "Open project" key at 3.04:1.
  - Light theme: "Open project" 3.04, "Problem"/"Theory" labels 3.41, Bio section labels 3.41, the sheet's "Before" switch label 2.71, and Bio "Restart" 4.0. All fail AA for 10–12 px text.
  - All of these labels use `text-transform: uppercase`.

**Coordinator's question: black Groom Lake video frames.** These are a capture artefact, not what a visitor sees.
- All six Groom Lake posters exist and return 200: workspaces, workspaces-before, workspaces-build, agentic, filters and hero, at 31–68 KB webp each. I viewed agentic-poster.webp; it shows real UI.
- In real Chrome I scrolled each sheet clip into view, screenshotted it and measured its luminance in three conditions: normal, reduced motion, and `play()` forced to reject (simulating blocked autoplay or data saver). The clips painted their posters in all three (mean luminance 23–39, peak 134–174).
- The four non-hero clips stay paused at t = 0 even in normal Chrome. They are click-to-play behind the scrubber's Play key, so the poster is what every visitor sees first.
- In Playwright's bundled Chromium, the build the capture used, the posters were never even requested and the same clips painted near-black (peak luminance 17–18). That explains seg-groom-lake-desktop-02, -07 and -13.
- The clips are H.264 (avc1), which every major browser decodes.
- Not tested: Safari or iOS Low Power Mode, and Firefox. With `preload="none"` plus a poster, Safari normally shows the poster, but I didn't verify it.

---

## 4. Bugs and defects, ranked by severity

1. **No link previews; one title for every case study (high, for a job search).** None of the pages has `og:*`, `twitter:*` or `<link rel=canonical>`. The head of /work/groom-lake is identical to /work.html (`<title>Brian Studwell</title>`, the generic description). Going by the tags, a link pasted into Slack or LinkedIn should show only "Brian Studwell" plus the tagline, with no image and nothing project-specific. I did not paste one into Slack to confirm. The cause is that vercel.json rewrites `/work/:project` to the single work.html. The fix needs per-slug HTML stubs or edge middleware that inject the right head, and `document.title` should be set in `show()`/`fill()` (around work.html:2111).
2. **Obvious URLs give plain-text 404s (medium).** Reproduce: open https://www.brianwstudwell.com/work/groom-lake/ with the trailing slash; also /work, /bio and /brian.md (the name the nav downloads it as). The JS route regex accepts the trailing slash (work.html:2234, `/^\/work\/([^/]+)\/?$/`) but the Vercel rewrite does not. There is no custom 404.html. Fix in vercel.json: `"cleanUrls": true` and `"trailingSlash": false`, or add a `/work/:project/` rewrite, and add a 404.html.
3. **Cover downloads 844 KB of audio nobody has asked for (medium).** cover/boom.js:41 fetches all 13 MP3s at load ("fetched up front so the first click isn't late"), while the Sound switch defaults to off (index.html:265, `aria-checked="false"`). That is 71% of the cover's transfer, and on a phone it competes with the work.html prefetch. Fetch them on first Sound-on, or on first pointerdown.
4. **The hero films have one rendition and preload in full (medium).** groom-lake-hero.mp4 is 5.3 MB and blackbird-film.mp4 is 5.7 MB, created with `preload = 'auto'` (work.html, around 2165). They account for the 14–16 s network idle and the 17 s throttled load event. The drift wall already proves the better pattern (drift-wall.js:69: AV1 at about half the size, with an H.264 fallback, and .hd variants). Apply it here: a phone-sized rendition and `preload="metadata"`.
5. **Layout shift (medium-low).** The design-system page shows CLS 0.232 unthrottled on desktop (`section#colour` and list items shift about 38 px at 0.5 s, likely from loading 7 fonts). All Work routes measured 0.228 on the throttled phone profile; that is not reproducible unthrottled and I could not attribute it.
6. **Focus lands in the footer after dismissing the notice (low-medium).** Reproduce on /work.html: press Escape on "Work in progress", then press Tab. Focus goes to the footer (LinkedIn, Email, Plain text for agents, then seven experiment links) and takes 11 stops to reach the nav. The notice script is work.html:2527–2542. On `close`, focus `main`, the h1 or the first nav chip.
7. **Contrast failures on small labels (low-medium).** "Open project" measures 3.04:1 in both themes. In light theme, the Problem/Theory labels measure 3.41, Bio labels 3.41 and the sheet's "Before" label 2.71. These sit uneasily beside the case study's accessibility claims.
8. **The WIP modal fires after a deep-linked case study is closed (low; design call).** Reproduce: open /work/blackbird in a fresh session and press Escape; the notice opens. This is intentional per the code comment at about line 2534, but the recruiter who was sent the link gets a modal on the way out. Consider skipping it when the visitor arrived by deep link.
9. **llms.txt / brian.md links break after download (low).** The nav downloads llms.txt as brian.md, but its links are root-relative (`/work.html`, `/brian-studwell-resume.pdf`, `/experiments/`), so they go nowhere once the file is saved locally or pasted into an agent. Use absolute URLs and add the case-study deep links (/work/groom-lake and the others). Otherwise it is a strong file: availability, location, structured roles and outcomes, and the right MIME type (text/plain; charset=utf-8).
10. **Résumé PDF nits (low).** Only LinkedIn is a clickable link annotation; the email and site are plain text. "individual contributor.." has a double period. Tools omits Swift, although Swift is in llms.txt and is central to Blackbird.
11. **Heavy assets on secondary pages (low).** The Bio page's Tatankagram iframe pulled head.bin (842 KB, 62% of the desktop Bio transfer) despite `loading="lazy"`, because it sits within the lazy-load distance at 1440×900. On the Experiments index, bison.png is a 757 KB thumbnail.
12. **Hygiene (low).**
    - **Caching:** JS, CSS and fonts are served with `max-age=0, must-revalidate`, so repeat visits revalidate about 36 files; fonts could be `immutable`.
    - **Lenis:** loaded from jsDelivr with no SRI.
    - **Crawler files:** no robots.txt or sitemap.xml; /favicon.ico is a 404 (the PNG icon links work).
    - **Soft 404:** /work/<anything> returns 200.
    - **Tap target:** the phone Close key is 59×28 px, which passes WCAG 2.5.8 at 24 px but is under the 44 pt guideline.
    - **Split-flap labels:** their aria-labels are hand-uppercased strings ("GROOM LAKE, status live"), which some screen readers spell out letter by letter.

---

## 5. Engineering-partnership read of the case studies

**What reassures us:**
- **Mazlan Builder is the strongest engineering document.** In the spec-first v1 the agent can't change anything. Risks live next to requirements as concrete consequences ("Supervisors at 3 sites would stop receiving near-miss notifications," not "Risk: high"). Users can correct facts but can't wave off a high-risk finding. There are two gates, rights and risk, and "a change's score depends on what it touches." He states plainly that he was overruled on the robust knock-on analysis and lists the compromise. Engineers trust designers who report lost arguments.
- **Failure design is explicit.** Blackbird's four error rules (safety first, candor, options, learn), the offline decision to stop interpreting images rather than degrade silently, and every pre-filled field pointing back to its source.
- **Handoff is collapsed rather than improved.** Praxis lives in code, so engineers build from the same components. There is a merged PR screenshot with an engineer's approval, the same-afternoon QA fix, and PRAXIS-FOR-AGENTS.md generated from components with tokens built from src/. This is credible design engineering, not a coded mock.
- **Honest sample sizes.** "With seven people and a fixed order (web first), these results show a direction, not proof."
- **The site itself shows the same instincts.** The dialog semantics, history handling and reduced-motion work are correct, and the AV1/H.264 capability split and the `<base href="/">` trick for nested routes show feasibility sense.

**What worries us:**
- **"Guardrails, rule sets, and post-hoc evaluations" (Praxis) is unshown.** There is no example rule, no eval metric and no before/after drift rate. For agent-first credibility this is the single biggest gap. One screenshot of a rule and one number would do it.
- **Mazlan's error rates are unquantified.** "In the worst cases, invented details of an event": how often, on what test set, and did the rate change after "show its work"? "Learn from it: … sent to the Mazlan team" needs a mechanism.
- **Latency is acknowledged but not designed for.** Builder users "thinking the app had stalled on long responses" appears once, in Reflection. There is no streaming, progress or time-budget pattern shown. Every AI engineer on this panel will ask.
- **Grounding mechanics are thin.** "Answers from the customer's live configuration" implies tool calls or retrieval over a module definition, but nothing says how freshness, permissions or citations work, beyond "citations and links."
- **What became of the prototype code?** Is the Swift prototype throwaway or a base for the real app? Engineers will want to know whether "Claude built it in 7 weeks" produced code anyone could maintain.
- **Mazlan Builder shows almost none of the shipped product.** The only image is the Monaco "before" collage. There is no spec panel, risk card or Make/Request Change gate, which are the artefacts engineers would most want to see. (The WIP notice may cover this.)
- **Claim consistency** (the brief asks for bulletproof claims):
  - The Work card says "Time to get a record into the system fell from 7 minutes to 3"; the sheet defines it as "start to first save or submit". The card overstates it slightly.
  - The Work card for Builder lists "40+ customers live" and "support requests declining week over week", neither of which appears in the case study.
  - The Builder Team line differs between the card ("Me and the Director of Product") and the sheet ("…with Application Engineering on the autonomy rules").

---

## 6. Ranked fixes (S = under 2 h, M = half a day to a day, L = more than a day)

1. **Per-project heads and preview images (M).** Generate `work/groom-lake.html` and the other two as stubs with their own title, description, og:image (1200×630) and canonical, or use edge middleware. Set `document.title` when the sheet opens. This changes what every shared link looks like.
2. **Routing hygiene in vercel.json (S).** `cleanUrls`, `trailingSlash: false` or a `/work/:project/` rewrite, a custom 404.html linking to Work, a redirect from /brian.md to /llms.txt, plus robots.txt and sitemap.xml.
3. **Make the hero films lighter (M).** AV1 plus H.264 at 720p for phones, `preload="metadata"`, poster first. Reuse the drift-wall pattern.
4. **Defer cover audio until Sound is turned on (S).** cover/boom.js:41.
5. **Add one eval artefact and one latency pattern to the case studies (M, content).** A Praxis rule and its check result; Mazlan's hallucination or misread rate from testing; the long-response state in Builder. This is the biggest credibility gain with AI-company engineers.
6. **Show the Builder spec and risk UI (M, content).** One screenshot of the spec with an inline risk and decision, one of the Request/Make Change gate.
7. **Focus management after the WIP notice, and skip the notice after a deep link (S).** work.html:2527–2542.
8. **Contrast on small labels (S).** Raise "Open project" and the light-theme mono labels to at least 4.5:1. Drop `text-transform: uppercase` while there, per his own standing rule against all caps; the brief lists small mono labels as an open question.
9. **Absolute URLs and case-study deep links in llms.txt (S).**
10. **Résumé (S).** Link the email and site, fix the "..", add Swift.
11. **Reconcile the Work-card and sheet claims (S).** The 7→3 metric wording, "40+ customers", the Team line.
12. **Asset trims and caching (S).** Make bison.png a webp thumbnail; load the Bio iframe on intersection; give fonts immutable cache headers; add SRI to Lenis or self-host it.
13. **Find the throttled-phone CLS and the design-system CLS (M).** Font `size-adjust` or metric overrides on the swap, then re-measure with the throttled profile.
