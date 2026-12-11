# Engineers panel, round 5

**What we did.** We read the brief, the round 4 synthesis, and our round 4 report. In the repo we read `api/work.mjs`, `vercel.json`, the test file's 7 cases, `llms.txt` in full, the Builder record and sheet (`work.html:1191–1345`), and the film and clip code (`work.html:2376–2436`). We read the live résumé; it is byte-identical to `review5/resume.pdf`. In the prototype (`~/Projects/Personal/mazlan-risk`) we checked `builder.html` and the `engineer.js`/`script.js` strings.

We looked at:
- the fold shots for Builder on phone, Groom Lake on desktop and Work on desktop;
- all four OG cards, fetched live;
- contact sheets we made from the repo MP4s with ffmpeg: the film every 2.4 s and the trust clip every 3 s. Capture contact sheets weren't ready yet.

All scripts are in `/private/tmp/claude-501/s/720696193412/scratchpad/eng5/`:
- **`perf.mjs`**: round 4's method. Real Chrome, cold, cache off. Desktop is 1440×900. Phone is 390×844 at DPR 3, mobile UA, 4× CPU, 150 ms RTT, 1.6/0.75 Mbps. Laptop is 1440×900 with the same throttling. The window is load + 15 s.
- **`phonediag.mjs`**: per-video fetches on the phone.
- **`visit.mjs`**: scrolls 700 px every 1.5 s.
- **`a11y.mjs`, `tags.mjs`, `openkey.mjs`**: contrast, Tab order and focus.
- **curl**: routes with four crawler UAs, plus a ranged GET on 182 href/src/poster URLs from 5 pages and `llms.txt`.

One run per cell unless stated.

**Measurement caveat.** Round 4 summed CDP `encodedDataLength` per data chunk, and I did the same at first. For media that is still streaming, that over-counts. My first phone Builder run reported 16.4 MB, but a 1.6 Mbps line can carry about 5.5 MB in that window. I re-ran the throttled cells counting decoded bytes for unfinished responses. **Throttled transfer figures (round 4's included) are not comparable across rounds.** Desktop figures, LCP and timings are comparable.

---

## 1. Round over round (our round 4 findings)

| # | Round 4 finding | Status | Evidence today |
|---|---|---|---|
| 1 | Builder clips contradict the copy (Emily "Ideagen" applying to "the live module") | **Fixed** | Trust and hazard clips show "Priya Raman · Ideagen" in Make Change. Emily is "Aerostar Structures" in Request Change. Film and trust show Build → Test → UAT ("promoted to Test, then to UAT for Emily Whitfield to sign off"). Aria-labels match (`work.html:1283, 1307, 1317`), as does `builder.html:200–201` |
| §2.4 | "Every claim… comes with citations and links" | **Fixed** | Now "Claims can be traced back to the logic that Mazlan used to make them." The trust clip shows expandable reasoning steps, so the claim is backed |
| T1 | Spec credit, "wasn't feasible", Make/Request lead-in, Intro verb | **Fixed** | Spec credits "Extend critical safety item capture to Toulouse and Querétaro". "…due to Mazlan's inconsistent self-assessments". The lead-in is at `:1306`. Intro says "understand an implementation and request changes" |
| 4 | Film preload | **Partly fixed** | `:2388` is now `'metadata'` (`'none'` under reduced motion), but `:2391` still sets `autoplay = true`, and autoplay overrides the preload hint. Desktop still pulls the whole film: 7,792 KB [8,023]. Reduced motion is genuinely fixed: 1,905 KB on open [5,827], 0 film bytes [3,893]. Phone LCP dropped 8.39 → **2.78 s**, mostly because the film now starts at y = 819 px, below the 844 px fold, under the new Outcome row. On an unthrottled phone the film still downloads 6.1 MB within 8 s of open |
| 2.1 | Apex host in og:url and og:image | **Fixed** | `SITE = 'https://www.brianwstudwell.com'` (`api/work.mjs:8`). All four heads use www. Card PNGs return 200 with 0 redirects |
| 2.4 | OG card shows Emily · Ideagen and 787 | **Fixed** | The card is now the hazard-estimate screen: "Priya Raman · Ideagen", "goes to a second engineer for review", no 787. Groom Lake is re-cropped |
| 2.5 | Claims parity | **Fixed** | One award name (Bio and llms.txt both say "New Product Award"). "Led 2 other designers" is consistent. The prototype link is gone. 26 → 4 "across 47 requests" appears on the card, sheet, résumé and llms.txt. Verdantix is in the Outcome row, Impact and the résumé, with the report named |
| 9 | llms.txt | **Fixed** | Links are absolute www, with three `/work/<slug>` links. All 13 URLs return 200 or 206 |
| 2.6 | Light-mode tags 2.95:1 | **Fixed** | 3.08:1 light, 3.14:1 dark (computed colour against `--ground`; `work.html:652–653`) |
| 2.2 / 2.3 | No canonical; deep-link `<title>` is "Work" | **Not fixed** | 0 `rel=canonical` on 9 routes. `document.title` on `/work/mazlan-builder` is "Work · Brian Studwell" |
| 2 | 404 handling | **Not fixed** | `/work`, `/work/`, `/bio`, `/brian.md`, `/robots.txt`, `/favicon.ico` return text/plain 404s (79 B). `/work/nonexistent` and `/work/Mazlan-Builder` return 200 |
| 3 | Cover MP3s with Sound off | **Not fixed** | `/` makes 47 requests for 1,195 KB; the biggest are MP3s (`cover/boom.js:40`) |
| 5 | Throttled-phone CLS | **Not fixed** | 0.236 on all four Work routes |
| 6 | Focus after closing a deep-linked sheet | **Not fixed** | After Escape, `activeElement` is BODY and the next Tab goes to "Work". Opening from the list and closing returns focus to "Open project" correctly |
| 7 | Small-label contrast | **Not fixed** | "Open project" measures 3.03 (pixel-sampled), light "Problem" 3.41, light Bio "Who am I?" 3.41 |
| N4 | Cover CTA has no focus ring | **Not fixed** | Tab 8 is "Recent Work" with `outline: none` (`vermilion-key.css:10`, no `--signal` fallback) |
| 14 | Phone Close key | **Not fixed** | 59×28 |
| C1 | `mazlan-actions` on the Blackbird wall | **Not fixed** | `work.html:1003` |
| new 4 / N2 | 60 fps, H.264 only | **Not fixed, and heavier** | ffprobe shows 60/1 fps on all six files. Re-recorded clips are larger: spec +37%, risk +29%, hazard +18%, trust +7%, ask +4%. Film −3% |
| new 5 | Dead footer CSS | **Not fixed** | `work.html:77`; `matte-page.css:8, 32, 60–62` |

**Our round 4 "today's list":**
- 1, copy integrity: **done.**
- 2, preload: **partly done.**
- 3, route hygiene: **www done;** title, canonical, 404s and redirects not done.
- 4, claims parity: **done.**
- 5, one-minute fixes: the OG re-cut is done; `mazlan-actions`, the ring fallback and the dead CSS are not.

**Score movement:**

| Row | R4 | R5 | Why |
|---|---|---|---|
| Level | Strong Staff | **Strong Staff, with Builder now a credible Principal-level conversation** | The integrity pass landed in the copy, the clips, the prototype and the preview card |
| Builder LCP, throttled phone | 8.39 s VIDEO | **2.78 s IMG** | The film moved below the fold (the preload change alone did little) |
| Builder transfer on open, desktop | 11.6 MB | 11.4–12.6 MB | Autoplay still fetches the film |
| Reduced-motion Builder, desktop | 5.8 MB | **1.9 MB** | Real fix |
| Phone, case study readable | 3.59–3.95 s | 3.85–4.32 s | Noise, one run each |
| Visuals contradicting text | Builder 4 + card | **0 in clips.** One copy-vs-copy contradiction is new (§2.1) | |
| Contrast failures | 5 + tags | 4; tags now clear 3:1 | |

---

## 2. New issues introduced by the changes

1. **The two Builder sentences about Figma contradict each other (high, S).**
   - `work.html:1231`: "The original designs were created in Figma, so I rebuilt what shipped to show it in action."
   - `work.html:1328`: "it was the first project where the dev team I worked with was building directly from my prototype instead of referencing a Figma file."
   - The résumé and llms.txt add "Moved the entire design team… from a Figma-only workflow to Claude Code."
   - An engineer reading both sentences will ask: was there a coded prototype in June or not, and if there was, why are the clips a recreation? This is the only remaining truth-pass hole, and it sits in the study he leads with. One clause fixes it. If the June prototype existed but isn't presentable, for example: "The originals were Figma designs and an early coded prototype the engineers built from; the clips are a fuller recreation I built later to show what shipped." Use whatever is true.
2. **`preload='metadata'` is a no-op while `autoplay` is set (medium, S).**
   - Browsers treat `autoplay` as overriding the preload hint.
   - Desktop: the film arrives in full (7.79 MB).
   - Unthrottled phone visit: 6.1 MB of film within 8 s of open, although the film sits below the fold and is paused.
   - Throttled phone: it streams in the background, competing with the clips.
   - The code comment at `:2386` ("it streams as it plays rather than fetching the whole film on open") isn't what happens. Fix: drop `video.autoplay = true` (`:2391`), observe the film with the existing `clips` IntersectionObserver (`:2430`) so it plays at 40% in view, and keep `preload='metadata'`.
3. **Every sheet clip now preloads metadata on open (low, S).**
   - `:2426` sets `preload='metadata'` on every scrubbed clip.
   - On the throttled phone, all five Builder clips start fetching at t = 4.2 s and pull 130–200 KB each in the first 25 s (about 0.8 MB). The nearest is 4,800 px below the fold.
   - Fix: set it from the observer with `rootMargin: '1500px'`.
4. **The re-rendered OG cards reuse their old URLs (medium only if links were already shared, S).**
   - `images/og/mazlan-builder.png` has the same name. LinkedIn and Facebook cache card images by URL for days, and `images/` sends `max-age=86400`.
   - Anyone who unfurled the link before today can still see the Emily/787 card.
   - Fix: `?v=2` on `og:image`/`twitter:image` in `api/work.mjs:27` and the four static heads. Re-scrape once in LinkedIn Post Inspector before outreach.
5. **"787 Programme Quality" is still on screen (low).** The Boeing line is gone, but the recipient team still reads "787 Programme Quality":
   - in the film at about 14 s (spec text) and about 22 s (the NC-CSI-11 test card);
   - in the trust clip at about 3–9 s.

   It's a fictional customer with a real airliner's programme name. It can wait, but rename it at the next re-record (e.g. "AS-400 Programme Quality").
6. **The upsell card in the film says "applied to the live Nonconformance module" (about 12 s).** That conflicts with the Build-first model everywhere else. The card itself is settled, and it flashes, so we don't ask to revisit it. Change the string in the prototype the next time it's recorded.

**Verified fine:**
- **Sheet sign-off.** It renders on all three sheets. `mailto:` is correct, and "Resume" resolves through `<base href="/">` to `/brian-studwell-resume.pdf` (200, application/pdf, `download="Brian Studwell Resume.pdf"`). Contrast is 6.86 dark and 7.97 light.
- **Groom Lake status.** It reads "Live with select customers" live; the capture's "Live" predates the deploy, and every route returns HIT with current HTML.
- **Errors.** 0 console or page errors and 0 responses ≥400 across 22 perf runs.
- **Links.** 182 URLs: 177 returned 206 and 5 returned 200.

---

## 3. Verdict

**Ready to apply Monday, after one sentence.** Last round's top two items were Builder integrity and film delivery. The first is fully done, and checked in three places: the copy, the re-recorded clips and the prototype source. Make Change and Request Change, Priya and Emily, Build → Test → UAT, the second-engineer gate, and "traced back to the logic" now agree in the text, the aria-labels, the clips and the preview card. The hazard clip's "I can't apply it, even with your rights" is exactly the gate Autonomy Thresholds describes. That's the strongest engineering-partnership evidence on the site.

What's left is the Figma/prototype contradiction (five minutes) and build hygiene that no hiring manager will reject him over. The film fix is half-right in an instructive way. Name it as such in an interview if asked ("autoplay overrides preload; I moved playback to the observer").

---

## 4. Per-company reads (each one engineer's read, not company policy)

- **Stripe:** The truth pass is what we'd want: claims scoped to what the clips show. The 26 → 4 average still has no baseline n or window. Have a median and the baseline window ready.
- **Anthropic:** "Claims can be traced back to the logic" is backed on screen, and the self-assessment line is honest. Fix the Figma sentence. It's the kind of inconsistency we notice.
- **Google:** LCP is fine on the phone now. The page still has no `<title>` or canonical per slug, and unknown slugs return soft 200s.
- **Microsoft:** Focus still drops to `<body>` after a deep-link Escape. The cover CTA has no ring. "Open project" is 3.03:1.
- **SpaceX:** Build → Test → UAT → Prod is now consistent from the film to the copy. We'd ask why the trust clip's routing-plus-notification change sat below the threshold while a rename didn't. Have that answer ready.
- **Harvey:** n = 47 and the July–October window are now stated. Good. Know the baseline's n.
- **Ramp:** Desktop open is still 11–12.6 MB, and 24 MB over a visit. It's a one-line fix, and it isn't a reason to pass.
- **Apple:** The new preview card is the best of the four. Clips still render at 342×215 on a phone.
- **Linear:** The sign-off is a nice touch. `/work` should not 404.
- **Cognition:** llms.txt is now agent-usable: absolute links and slug URLs.
- **ElevenLabs:** No change for voice; the cover still fetches MP3s with Sound off.

---

## 5. Measurements (one cold run per cell; round 4 in brackets)

| Page | Profile | Content | FCP | LCP (element) | Load | Req | Transfer | CLS |
|---|---|---|---|---|---|---|---|---|
| /work.html | Desktop | 0.27 s [0.85*] | 272 ms | 1.07 s span [1.04–1.11] | 0.49 s | 88 | 3,039 KB [2,764–3,042] | 0 |
| /work.html | Phone | 1.53 s [1.58] | 1.56 s | 2.79 s img [2.80] | 6.04 s | 87 | 2,891 KB† | 0.236 |
| /work/blackbird | Desktop | 0.55 s [0.61] | 312 ms | 0.77 s video [0.86] | 0.78 s | 102 | 9,046 KB [9,048] | 0 |
| /work/blackbird | Phone | 3.90 s [3.89] | 1.59 s | 2.67 s img [2.85] | 13.1 s [13.2] | 100 | 3,553 KB† | 0.236 |
| /work/groom-lake | Desktop | 0.53 s [0.53] | 324 ms | 0.80 s video [0.78] | 0.81 s | 100 | 8,608 KB [8,515] | 0 |
| /work/groom-lake | Phone | 3.89 s [3.59] | 1.61 s | 2.72 s img [2.70] | not reached in window [22.4] | 98 | 3,552 KB† | 0.236 |
| **/work/mazlan-builder** | Desktop (2 runs) | 0.67 / 0.59 s [0.46] | 316–364 ms | 0.91 / 0.85 s VIDEO [0.75] | 0.93 / 0.84 s | 101 | **11,383 / 12,554 KB [11,644]**; film 7,792 KB | 0 |
| **/work/mazlan-builder** | Phone | 4.32 s (3.85 on the first run) [3.95] | 1.61 s | **2.78 s IMG [8.39 VIDEO]** | 18.5 s | 100 | 3,622 KB† | 0.236 |
| /work/mazlan-builder | Phone 430×932 | 4.02 s | 1.62 s | 2.76 s IMG | 18.3 s | 101 | 3,572 KB† | 0.213 |
| /work/mazlan-builder | Laptop throttled | 3.88 s [4.05] | 1.59 s | 10.47 s span.bay__goo [10.56] | 18.7 s [23.1] | 101 | 3,543 KB† | 0.089 |
| /work/mazlan-builder | Desktop, reduced motion | 0.59 s [0.67] | 412 ms | 0.85 s | 0.77 s | 80 [79] | **1,905 KB [5,827]**; film 0 [3,893] | 0 |
| /work/mazlan-builder | Phone, reduced motion | 3.78 s | 1.58 s | 2.67 s | 11.7 s | 78 | 2,347 KB† | 0.252 |
| / | Desktop / phone | — | 364 ms / 1.11 s | 0.45 / 2.33 s [0.49 / 2.41] | 0.71 / 4.76 s | 47 [43] | 1,195 KB [1,194] | 0.015 / 0.004 |
| /bio.html | Desktop / phone | — | 592 ms / 1.62 s | 0.59 / 3.45 s [0.51 / 3.32] | 0.87 / 3.42 s | 32 / 26 | 1,363 / 974 KB; `tatankagram/head.bin` still 842 KB on desktop | 0 |

\* Round 4's first desktop run used the wrong selector.
† Decoded bytes for streaming media; not comparable with round 4's throttled transfer figures (see the method caveat at the top).

**Notes on the table:**
- **Laptop LCP.** The laptop-throttled LCP is the Work headline under the sheet, not the film.
- **Duplicate wall-clip requests.** On open, wall clips `04`, `09`, `15` and `22` are each requested twice. With cache off this may be a test artefact; check with the cache on.

**Builder over a visit (`visit.mjs`, unthrottled):**

| Point in the visit | Desktop today | Desktop round 4 | Phone (first measured this round) |
|---|---|---|---|
| Open, plus 8 s | 11,306 KB | 11,224 KB | 11,454 KB; 6,087 KB of it is film |
| Scrolled to the end | 24,414 KB | 23,095 KB | 25,401 KB |

The re-recorded clips are 2.0–3.0 MB each.

**Previews (curl with the Slackbot, facebookexternalhit, LinkedInBot and Twitterbot UAs):**
- Each slug, with or without a trailing slash or `?utm`, gets its own og:title, description, www og:url and og:image, plus `summary_large_image`.
- Cards are 1200×630 PNGs: site 53,563 B; Groom Lake 157,563 B; Blackbird 174,988 B; Builder 171,193 B. All return 200 with no redirect.
- HEAD returns 200.
- The apex host 308s to www.
- `/work.html` and the slugs are edge HITs.

**Accessibility checks:**

| Check | Result |
|---|---|
| Tags | 3.14 dark / 3.08 light |
| "Problem" | 7.28 dark / 3.41 light |
| "Open project" | 3.03 |
| Phone Close key | 59×28 |
| Builder clip on phone | 342×215 |
| Phone title overflow | 0 px |

---

## 6. Bugs, ranked

1. **Figma vs prototype contradiction (high, copy).** `work.html:1231` against `:1328`. Reproduce: read the Builder Intro, then the second Learnings paragraph.
2. **Autoplay defeats the preload fix (medium).** `work.html:2388–2391`. Reproduce: open `/work/mazlan-builder` on desktop; the film transfers 7,792 KB within 15 s. On an unthrottled phone, 6.1 MB arrives while the film is paused below the fold.
3. **Stale OG image cache (medium, time-sensitive).** `api/work.mjs:27`; `work.html:21` and the same line in the other heads. Same filenames, `max-age=86400`.
4. **Deep-link `<title>` and canonical (medium).** `api/work.mjs:39–41` and `withPreview`. Reproduce: `document.title` on `/work/blackbird`; `grep -c canonical` returns 0.
5. **404s and soft 404s (medium).** `vercel.json` (no redirects or 404.html); `api/work.mjs:48` serves any id. Reproduce: `curl -I /work` gives a 404; `/work/nonexistent` gives a 200.
6. **Cover CTA has no ring (medium).** `vermilion-key.css:10`. Reproduce: Tab 8 times on `/`.
7. **Focus lost after a deep-link close (low–medium).** Reproduce: open `/work/mazlan-builder`, press Escape; focus is on BODY.
8. **Contrast (low–medium).** "Open project" 3.03; light "Problem" and Bio "Who am I?" 3.41.
9. **All clips preload metadata on open (low).** `work.html:2426`.
10. **"787 Programme Quality" in the film and trust clip, and "live module" in the upsell (low; prototype strings).** `mazlan-risk/engineer.js:784` and the spec text.
11. **`mazlan-actions` on the wall (low).** `work.html:1003`.
12. **Cover MP3 prefetch (low).** `cover/boom.js:40`.
13. **Phone CLS 0.236 (low, unattributed).**
14. **Media encoding (low).** 60 fps, H.264 only; the clips grew 4–37%.
15. **Dead footer CSS (low).** `work.html:77`; `matte-page.css:8, 32, 60–62`.
16. **Board still says PILOT (low).** `split-flap-versions.js:348` reads "BLACKBIRD|PILOT"; the status is paused. It's a lab file Brian edits in the lab, so do it there.

## 7. Ranked fixes, with effort

1. Reconcile the Figma and prototype sentences (**S**, 5 min).
2. `?v=2` on the OG images, then re-scrape in LinkedIn Post Inspector (**S**, 15 min).
3. Drop `autoplay` on the film and play it from the IntersectionObserver; lazy-set clip `preload` with a `rootMargin` (**S**, 30 min, with a test).
4. In `withPreview`: per-slug `<title>` and `rel=canonical`; lower-case the id; return 404 for unknown ids. Update `document.title` on open and close (**S**, 45 min).
5. `vercel.json`: redirect `/work`, `/bio` and `/brian.md`, and add a `404.html` (**S**).
6. Cover ring fallback `var(--signal, #e08a3c)`; return focus on a deep-link close; fix contrast on the three labels (**S**).
7. Drop `mazlan-actions`, delete the dead CSS, set the board to PAUSED in the lab (**S**).
8. At the next re-record: rename the 787 team, change "live module" in the upsell, export 30 fps with 1080/720 renditions plus AV1, and add phone crops (**M**).
9. Load cover audio on demand; attribute the CLS (**S–M**).
10. One agent-quality number for Builder, e.g. the rate of the post-apply check's catches, or how often the first-order trace missed a dependent (**M**).

---

## Before Monday (only what could change a hiring decision)

1. **Reconcile `work.html:1231` with `:1328` (S, 5 min).** An engineer interviewer will put the two sentences side by side. Evidence: §2.1.
2. **Cache-bust the OG images and re-scrape (S, 15 min).** Do this before the first outreach that pastes `/work/mazlan-builder`. Otherwise a cached old card (Emily · Ideagen, 787) can still unfurl. Evidence: §2.4.

**Recommended but not blocking (about 1 hour total):**
- the autoplay/observer change (#3);
- per-slug `<title>` (#4);
- `/work` and `/bio` redirects (#5).

These are cheap, and a technical reviewer would notice each, but none would decide an offer.

**Can wait:**
- the 404 page;
- contrast and focus polish;
- CLS;
- cover audio;
- encoding and renditions;
- the 787 and "live module" strings;
- the board;
- an agent-quality number.

Prepare spoken answers for two interview questions: the baseline n behind 26 days, and why routing changes sat below the threshold.
