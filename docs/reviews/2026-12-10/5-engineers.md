# Engineer panel, round 3 (10 Dec 2026)

**What I measured and how.** I read the brief, the round 2 synthesis and our round 2 report. I read the whole Mazlan Builder case study (`work.html:1133–1275`) and the code that sets up the film and clips and decides when they play (`work.html:2300–2352`, `matte.js:230`).

- **Clips.** I looked at all six Builder contact sheets and the Blackbird film sheet. With ffmpeg I pulled and read frames from the repo's MP4s: trust at 20 s and 26 s, film at 5 s, 26 s and 28 s, risk at 6.5 s and 7.5 s, and the account labels in ask, risk, hazard and trust. I also viewed all six Builder posters, ran ffprobe, and parsed the MP4 box order.
- **Screens.** Builder desktop and phone folds, Builder desktop seg 11 and phone segs 07, 08 and 10, Blackbird desktop seg 08, and the Work fold.
- **Live-site scripts.** All in `/private/tmp/claude-501/s/423568886051/scratchpad/eng3/`, run in real headless Chrome (`channel:'chrome'`):
  - round 2's `perf.mjs` unchanged, the same 15 cells;
  - `a11y2.mjs` with a Builder contrast pass added;
  - new `mz.mjs` (Builder bytes on open, then scrolled clip by clip to the end), `bb3.mjs` (when clips play, and the scrubber) and `extra.mjs` (focus, Email chip, viewer, sizes).
  - curl: routes, headers, and a ranged-GET check of all 196 href/src/poster/srcset/data-film URLs.
  - Each cell is one cold run unless stated.
- **Not re-measured:** Bio, Experiments, design-system CLS, Safari, iOS and Firefox, the résumé, and Blackbird on a phone.
- **One rule slip.** I mistakenly typed a read-only `git show HEAD~3:work.html | head -0`. It changed nothing, and I didn't use its output.

---

## 1. Round over round (our round 2 findings)

| # | Round 2 finding | Status | Evidence today |
|---|---|---|---|
| C1 | `mazlan-actions` (photo before first aid) still on the Work wall | **Not fixed** | `work.html:945`: `data-clips="… gate-pass mazlan-actions scan-machine …"` |
| C2 | Hero film draws the cut muster route | **Not fixed** | The film sheet at 20 s reads "West stair · 52 m · about 1 min · then to muster point B" over a route. At 7.5 s: "I need to see it… A photo will fix the location". The caption is unchanged ("Highlights from the NextGen EHS Mobile app.") |
| 1 | No OG/Twitter/canonical tags; every title is "Brian Studwell" | **Not fixed** | 0 `og:`/`twitter:`/`canonical` in work/index/bio. Deep link to /work/mazlan-builder: `document.title` = "Brian Studwell" |
| 2 | Plain-text 404s, trailing slash, soft 404 | **Not fixed** | These all return 404 text/plain (79 B): `/work`, `/work/`, `/work/blackbird/`, `/bio`, `/brian.md`, `/robots.txt`, `/sitemap.xml`, `/favicon.ico`, `/404.html`. `/work/nonexistent` returns 200. `vercel.json` is unchanged |
| 3 | Cover fetches 844 KB of MP3s with Sound off | **Not fixed** | `cover/boom.js:41` is unchanged. / still makes 43 requests for 1,194 KB |
| 4 | Hero film `preload='auto'`, one rendition | **Regressed (scope)** | `work.html:2306` is unchanged, and it now also serves an **8.2 MB** Builder film (§5) |
| 5 | CLS 0.228 on the throttled phone | **Not fixed** | 0.228 on all four Work routes. 0.089 on the throttled laptop |
| 6 | Focus lands in the footer after the WIP notice | **Partly fixed, by side effect** | With the footer gone, Escape then Tab goes to body, then Work (nav). That's 2 stops; it was 11 |
| 7 | Small-label contrast | **Not fixed** | "Open project" 3.04 (both themes). Light theme: Problem 3.41, Bio "Who am I?" 3.41, sheet "Before" 2.71, Bio "Restart" 4.0. All still `text-transform: uppercase` |
| 8 | WIP fires after a deep link is closed | **Not fixed** | /work/mazlan-builder, then Escape: `{url:'/work.html', wip:true}`. Same on the phone after tapping Close |
| 9 | llms.txt: relative links, two level targets | **Not fixed** | Byte-identical to the round 2 capture. `[Work](/work.html)`. Line 10 says "Staff or Principal", line 17 "Staff, Principal, or Head of Design" |
| N1 | Clip viewer drops focus to `<body>` | **Fixed** | Enter on "View full screen", then Escape: focus returns to "View full screen", ring visible (Blackbird and Builder) |
| N2 | Blackbird clips 1×, no AV1 | **Not fixed** | Still 360×782 (clips/INDEX.txt). Builder clips have no AV1 either |
| N4 | Cover CTA has no focus ring | **Not fixed** | Tab 8 on / is "Recent Work", ring NONE. `vermilion-key.css:10` still uses `var(--signal)` with no fallback |
| 14 | Hygiene | **Not fixed** | `max-age=0, must-revalidate` on woff2, nav.js and styles.css. Phone Close key still 59×28 |
| P | No Builder UI on its own case study | **Fixed** | 0 frames, now a film plus 5 clips of the working prototype (§2) |

**Scorecard rows we own:**

| Row | Round 2 | Today | Note |
|---|---|---|---|
| Builder UI frames | 0 | 6 videos | |
| Visuals contradicting text | 1.5 | 2 | Blackbird is unchanged; Builder adds an inconsistency in how changes are applied (§3) |
| Link previews | none | none | |
| Contrast failures | 5 | 5 | |
| Throttled phone, case study readable | 3.37–3.46 s | 3.50–4.07 s | One run each; probably noise plus the film competing for bandwidth |

**Verdict movement.** Round 2: "most of us would want to build with Brian." That's stronger now. Builder is now the best engineering-partnership evidence on the site. Build hygiene still hasn't moved, and one item got worse: the new 8.2 MB auto-preloaded film.

---

## 2. Mazlan Builder, fresh eyes (engineering lens)

**What the clips show:**
- **A credible system.**
  - Ask: a module snapshot with real counts (1,148 fields, 22 levels, 611 rules). It flags that Field Calc and Prompt rules are 43% of the rules (260 of 611), and it notes failure modes: "a rule addressed to an empty field sends nothing and logs no failure".
  - Spec: clarifying questions, each with a suggested answer, then a versioned spec with assumptions and what's out of scope.
  - Risk: dependency tracing.
  - Trust: a post-apply check and an incident report.
  - Hazard: a two-path gate.
- **The risk clip's trace states its own limit:** "Traced direct dependents only — what those depend on in turn isn't checked" (frame at 7.5 s). That exactly matches the copy's "first-order conflicts" and the "I was overruled… rougher estimate" passage. Honest copy plus a visible limit is the strongest signal on the site for this panel.
- **The trust clip is a real incident flow.**
  - The check runs against the live module. It raises test records at WIC-01 and WIC-02, finds the miss, and says "Nothing has been raised there in the 2 minutes since the change went live".
  - It then files MZ-0417 with What happened / How it was found / Impact / Cause / Fix, and asks before applying the fix.
  - Its root cause ("resolved a site name to the first record that matched") is a believable bug.
- **The film's second half** (Priya Raman, Application engineering) shows a dependency map, then "Applied. 47 of 48 tests pass", the failing test traced (NC-CSI-11: the CC recipient is a vacant role), a fix, 48/48, and Build → Test → UAT → Prod.
- **Posters are decisive frames:** the incident report, the red hazard meter, the dependency map.

**Where copy and clips disagree, or overclaim:**
1. **Two different ways of applying a change.** The film stages Build → Test (suite re-run) → UAT ("Customer sign-off") → Prod ("Change window"). The trust clip goes "Apply change" → "submitting the change payload to the configuration API" → "Checked the change on the live module… since the change went live". The copy says Builder "stages it, and applies it once someone with rights approves". An engineer's first question: does a change go through the environments or not? Say which environment the trust clip shows ("Build", if that's true), or re-label its line.
2. **Emily is two people.**
   - In the film she is the customer: "Hi Emily", "UAT is Emily's to sign off", "Customer sign-off".
   - In ask, spec, risk, trust and hazard her account reads "Emily Whitfield · Ideagen" (cropped frames).
   - In hazard she requests a change and applies it herself ("so Emily applies it"). Under the copy, Make Change is "only Ideagen engineers", so her clip label must be Ideagen. Yet the film makes her the customer.
   - Pick one. If she's Ideagen staff, the self-approval also needs a sentence on separation of duties (Stripe and SpaceX will ask).
3. **The film shows more than the copy claims shipped.** The regression suite, the 48 tests and the four-stage path aren't mentioned in the copy. The Status line says "live with customers since October", the clips carry no captions, and the brief says they're from the prototype. Add one line, e.g. "Clips are recorded from my working prototype, which the dev team built from", plus what differs in production.
4. **One claim isn't shown.** "Every claim and recommendation comes with citations and links." I saw "View access details ›" and "Explore the workflow in detail ›" links, but no source citations in any contact sheet.
5. **Small slips inside the prototype.** "This usually takes around 30 seconds" sits beside "This can take several minutes" (trust at 20 s). "Authenticated · session 7b639e5f" implies a real API session. That's fine if it's true; if it's mocked, it's an invitation to a hard question.

**Is the text readable at the size it plays?** I measured the rendered size of each video:
- **Desktop:** 864×543 CSS px, 0.57× the 1512-px source. Body text in the app comes out at roughly 8–9 CSS px: small, but readable on a retina screen.
- **Phone:** 342×215, 0.23× the source. The UI text is about 3 CSS px, unreadable (phone seg 07). The full-screen viewer in portrait doesn't fix that.
- **On phones these clips are decoration.** Suggest close-up crops (the trust clip already opens on close-ups) or a phone-specific rendition.

**Length.** The clips run 15–38 s and loop (`loop` in markup). That's fine on desktop. The trust clip loops back to its close-ups, so the incident report, its payoff, is on screen for only about the last 8 s.

---

## 3. New defects

1. **Builder film: 8.2 MB, `preload='auto'`, served at 342 px on phones.**
   - Desktop: the whole file (8,023 KB) is pulled on open.
   - Throttled phone: LCP is 8.4 s with VIDEO as the element (round 2: 2.7 s); load is 17.7 s (round 2: 6.3 s); 8,233 KB moves in the perf window (round 2: 2,336 KB).
   - With reduced motion the film never plays, yet 3,935 KB of it still downloads.
   - Source: 1600×1000, 2.18 Mbps, 30 s. At 342 CSS px × DPR 3 the phone needs about 1,026 device px.
2. **Phone over-fetch.** On the throttled phone, clips at `preload=metadata` pulled 733 KB (risk), 1,135 KB (trust) and 434 KB (hazard) before they were scrolled to. By the end, risk had moved 3,229 KB against a 2,495 KB file, and trust 3,664 KB against 2,528 KB. That points to overlapping range requests (one run). The total by the end was 24.8 MB.
3. **The apply-model and identity inconsistencies** in §2.
4. **Builder clips are 60 fps H.264 screen recordings** (ffprobe: `r_frame_rate=60/1`). 30 fps would roughly halve their weight with no visible loss for UI, and AV1 would go further.
5. **Dead footer code.**
   - `work.html:62`: `.from-cover .endband, .from-cover .foot-col`.
   - `work.html:267–270`: an empty `@media` block under a stale footer comment.
   - `matte-page.css:132–160`: `.foot*`, `.endband*` and `.endframe` rules with no markup left (0 matches on all four pages).
   - It's harmless, but it's the kind of thing a reviewer notices in view-source.
6. **The start-over key on an ended Blackbird clip** resets it to 0 but leaves it paused (`p=true t=0`), all 5 clips. You then have to press play. The paused frame for `home-walkthrough` is sign-in.

**No route was lost with the footer.** LinkedIn, Email and brian.md are in the nav. The direct links to individual experiments are now reachable only through /experiments/.

---

## 4. Panel verdict

Builder went from zero UI to the most convincing engineering artefact on the site. It shows a first-order dependency trace that states its own limit, risks recorded as decisions, a post-apply check, and an incident report with a believable root cause, and the copy matches it rather than overclaiming. Two things now undercut it: it applies changes two different ways (staged in the film, straight to the live module in the trust clip), and Emily is both the customer and Ideagen staff. The build itself regressed on weight: an 8.2 MB auto-preloaded film moved the throttled phone's LCP from 2.7 s to 8.4 s, and every round 1 hygiene item (OG tags, 404s, contrast, cover ring, WIP after a deep link) is still open.

---

## 5. Per-company reads (each one engineer's read, not company policy)

- **Stripe:** MZ-0417 is an incident write-up we'd accept from an engineer. Fix the self-approval in hazard. The link still pastes as "Brian Studwell" with no preview.
- **Anthropic:** "Traced direct dependents only" is how a model should state its scope. We still want one number: how often Builder's trace missed something in testing.
- **Google:** There are still no per-slug titles or canonical tags. The film's LCP of 8.4 s on a throttled phone would fail Core Web Vitals.
- **Microsoft:** The viewer focus fix landed. The cover ring and five contrast failures are unchanged. The Email chip reads "Email" with a visible ring: good.
- **SpaceX:** Build → Test → UAT → Prod is the right shape. Then the trust clip skips it. Which one is true? The Blackbird film's route is still there.
- **Harvey:** The assumption recorded for a reviewer ("we stopped operating in California") is the right audit pattern.
- **Ramp:** 19.6 MB of Builder media, 60 fps for static UI. Cost-awareness shows in the product, not yet in the site.
- **Apple:** The clips are unreadable at 342 px on a phone. Crop them for small screens.
- **Linear:** WIP after a deep link is still the first friction.
- **Cognition:** The agent's tool steps ("Raised a test in-process nonconformance at WIC-01…") are exactly the trace we look for. brian.md is still relative-linked.
- **ElevenLabs:** Nothing new for voice in Builder (the mic icon is there but isn't exercised).

---

## 6. Measurements

**Method:** `perf.mjs` unchanged from rounds 1 and 2.
- Desktop: 1440×900, unthrottled.
- Phone: 390×844 at DPR 3 with mobile UA, 4× CPU throttle, 150 ms RTT, 1.6/0.75 Mbps.
- Laptop: 1440×900 with the same throttling.
- Transfer is CDP `encodedDataLength` from navigation to load plus 15 s.
- "Content" is the sheet open with its title visible and opacity above 0.9, or the Work headline visible.
- One run each; round 2 values in brackets.

| Page | Profile | Content | FCP | LCP | Load | Req | Transfer | TBT50 | CLS |
|---|---|---|---|---|---|---|---|---|---|
| /work.html | Desktop | 0.56 s; repeat 0.25 [0.69] | 840 ms; repeat 204 | 3.19 s; repeat 0.82 [1.56] | 1.02 s | 86 [86] | 2,276 KB [2,275] | 0 | 0 |
| /work.html | Phone | 1.73 s [1.46] | 1.74 s | 2.99 s [2.72] | 6.56 s [6.26] | 88 | 2,337 KB [2,336] | 235 | 0.228 |
| /work/blackbird | Desktop | 1.08 s; repeat 0.41 [2.78; repeats 0.43] | 640 ms | 1.98 s | 1.32 s | 100 [102] | 8,282 KB [8,422] | 24 | 0 |
| /work/blackbird | Phone | 4.07 s [3.46] | 1.78 s | 3.11 s [2.69] | 13.5 s [13.1] | 103 | 2,609 KB [2,606] | 456 | 0.228 |
| /work/groom-lake | Desktop | 1.05 s; repeat 0.47 [0.41] | 564 ms | 1.20 s | 1.23 s | 98 | 8,353 KB [7,821] | 20 | 0 |
| /work/groom-lake | Phone | 3.50 s [3.38] | 1.53 s | 2.70 s | 18.2 s [18.1] | 108 | 2,750 KB [2,750] | 376 | 0.228 |
| **/work/mazlan-builder** | Desktop | 1.04 s; repeat 0.35 [0.45] | 556 ms | 1.19 s [0.91] | 1.25 s [0.48] | **99 [87]** | **10,948 KB [2,358]** | 10 | 0 |
| **/work/mazlan-builder** | Phone | 3.61 s [3.37] | 1.60 s | **8.40 s [2.73]** | **17.7 s [6.28]** | 108 [88] | **8,233 KB [2,336]** | 388 | 0.228 |
| /work/mazlan-builder | Laptop throttled | 3.67 s [3.85] | 1.54 s | 10.4 s [6.9] | 17.8 s [6.67] | 109 | 8,343 KB [2,392] | 306 | 0.089 |
| / | Desktop / Phone | — | 560 ms / 1.05 s | — | 1.0 s / 4.69 s | 43 | 1,194 KB | 35 / 50 | 0.015 / 0.004 |

**Notes on the table.**
- **Desktop first runs were slow.** The first desktop batch had a TTFB of 429–465 ms (round 2: 97–206 ms). Repeat runs (3 s window) came back at TTFB 95–165 ms, with content 0.25–0.47 s, matching round 2. I read the first batch as edge variance, not a regression.
- **Builder's desktop transfer** increase is the film (8,023 KB, the whole file) plus about 260 KB of clip metadata.

**Builder sheet, bytes over a visit** (`mz.mjs`; MP4 totals include about 1 MB of drift-wall clips):

| Point in the visit | Desktop, unthrottled | Phone, throttled |
|---|---|---|
| Open, plus 8 s (desktop) or 20 s (phone) | 10,965 KB total; film 8,023 KB | 11,770 KB total; film 6,102 KB; risk, trust and hazard 2.3 MB before being viewed |
| Scrolled to the end, each clip given 4 s (desktop) or 12 s (phone) | 21,502 KB | 24,797 KB; film never completes (6.1 of 8.0 MB) |
| Reduced motion, desktop | 6,052 KB, of which 3,935 KB is a film that never plays | — |

- Each clip downloads fully once it starts playing. There's no lazy load until preload=metadata.
- The phone byte rate exceeded the 1.6 Mbps cap, so CDP probably isn't throttling range requests fully. Read the phone figures as bytes requested, not as timings.

**When the clips play** (`bb3.mjs`, desktop):
- **Blackbird.** All 5 clips are paused at t=0, and play within 2.5 s of scrolling in (threshold 0.4). Seeked to the end, each finishes `ended=true` and stays ended when scrolled away and back. A pause from the scrubber sets `held=1` and stays paused after scrolling back. Clicking the track mid-play continues from there without a fight.
- **Reduced motion.** The film and all clips stay paused at 0.
- **Builder.** The clips play on view and loop. With reduced motion they're all paused.

**Other checks:**
- **Errors.** 0 console or page errors and 0 responses ≥400 across 15 perf runs plus `mz`, `bb3`, `extra` and `a11y2`.
- **Links.** Of 196 URLs, 195 return 200/206 (including all 12 new Builder MP4s and posters). LinkedIn returns 999 (a bot block).
- **Media.**
  - All the MP4s I parsed have their index at the front (ftyp, moov, free, mdat).
  - Builder clips: 1512×950, H.264 High, 60 fps, 1.95–2.59 MB; 19.6 MB across all six files.
  - Cache headers: `/images` is `max-age=86400, swr=604800`. Fonts, JS and CSS are `max-age=0`.
- **Email chip.** `<a href="mailto:bwstudwell@gmail.com">`, accessible name "Email". It's a Tab stop after LinkedIn, with a 2 px ring in rgb(224,138,60), 156×34 in the desktop rail. On the phone it sits in the menu (358×52). It's set in capitals by CSS, and the address isn't visible anywhere on Work.
- **Builder contrast.** Lowest small label is 6.86 in dark and 7.97 in light. Uppercase still used on Close, the sheet name, `<dt>`, the index and the `<h3>` numbers.
- **Work page, phone.** The work.html document is 280 KB, 87.6 KB with brotli.

---

## 7. Bugs, ranked

1. **Builder film weight and preload (high, new).**
   - Where: `work.html:2306`, `video.preload = 'auto'`.
   - Reproduce: open /work/mazlan-builder on a throttled phone. LCP is 8.4 s, and 3.9 MB loads even with reduced motion.
   - Fix: `preload='none'` until visible, or `'metadata'` and none under reduced motion. Add a 1080-px and a 720-px rendition with AV1 plus H.264, chosen by `<source media>`. Blackbird's film needs the same.
2. **Builder apply model and Emily's identity (high, content integrity).**
   - Where: the trust clip at 20–26 s against the film at 22–28 s; account labels in ask, risk, hazard and trust.
   - Fix: re-label the trust clip's environment, make Emily one person, and add a line on approval separation.
3. **Blackbird hero film route and the photo-first beat; `mazlan-actions` on the wall (high).** `work.html:945`, `tools/blackbird-hero/compose.html` (round 2 pointer: about line 82).
4. **No link previews or per-slug titles (high).** `work.html:12–13`. `vercel.json` rewrites `/work/:project` onto one `<head>`. Also set `document.title` in `fill()`.
5. **404 handling (medium).** `vercel.json` has no `cleanUrls`/`trailingSlash`, no 404.html, and no /brian.md redirect.
6. **Phone clip over-fetch (medium, new).** Clips at `preload=metadata` (`work.html:2344`) pull 0.4–1.1 MB each before they're viewed, and two are fetched 1.3–1.4× their size. Fix: `preload='none'`, set to metadata by the IntersectionObserver with a `rootMargin`.
7. **Cover CTA has no ring (medium).** `vermilion-key.css:10`. Use `var(--signal, #e08a3c)`.
8. **WIP after a deep link (medium).** `work.html:2694–2709`. Skip it when arriving on `/work/<slug>`, or remove the notice.
9. **Builder clips unreadable on the phone (medium).** 342 px wide, 0.23× the source.
10. **Contrast on 5 labels (low–medium).** Unchanged.
11. **Cover audio prefetch (low–medium).** `cover/boom.js:41`.
12. **CLS 0.228 on the throttled phone (low).** Still unattributed.
13. **llms.txt (low).** Relative links, no `/work/<slug>` links, two level targets.
14. **Dead footer CSS (low).** `work.html:62` and `267–270`; `matte-page.css:132–160`.
15. **Start-over leaves an ended clip paused (low).** In `matte.js`'s scrubber, start play from the zero key.
16. **Hygiene (low).** `immutable` caching on fonts, JS and CSS; robots.txt, sitemap and favicon.ico; the 59×28 Close key.

---

## 8. The editing and polish pass, ranked (this panel)

1. **Make Builder's clips agree with each other and with the copy (S).** One Emily. Name the trust clip's environment. One sentence that the clips are recorded from the working prototype and what production differs in. Either drop "Every claim… comes with citations" or show one.
2. **Film delivery (S–M).** `preload='none'` plus an observer, a 1080-px rendition (720 px on phones), AV1, and no fetch under reduced motion. Same for Blackbird. This is the single biggest build win.
3. **Blackbird's two visuals (S–M).** Drop `mazlan-actions` from `work.html:945` (S). Re-cut the film's route and photo-first beats (M).
4. **vercel.json and heads (S–M).** `cleanUrls`, a trailing-slash rule, 404.html, a /brian.md redirect, and per-slug `<title>`, og:image and canonical.
5. **Re-export the Builder clips at 30 fps (S).** About half the bytes for no visible cost. Add phone crops of the key moments: the trace's "direct dependents only", the incident report and the hazard meter (M).
6. **Show the incident report longer (S).** Trim the trust clip's close-ups, or hold its last frame.
7. **Focus and WIP (S).** Add the `--signal` fallback and skip the WIP notice on deep links.
8. **Contrast and caps (S).** Raise the five labels above 4.5 and remove `text-transform: uppercase` (sheet labels, chips including Email, captions).
9. **Delete the dead footer CSS (S).**
10. **llms.txt (S).** Absolute URLs, `/work/<slug>` links, one level target.
11. **One agent-quality number for Builder (M).** For example, how often the first-order trace missed a dependent in testing. The clip's honest limit makes the question obvious, so have the answer on the page.
12. **Caching, robots, sitemap, favicon (S).**
