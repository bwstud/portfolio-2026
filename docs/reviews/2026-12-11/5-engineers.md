# Engineer panel, round 4 (11 Dec 2026)

## What I did

**Read.** The brief, round 3's synthesis, and our round 3 report. In the repo: `api/work.mjs`, `vercel.json`, `tests/work-preview.test.mjs`, the heads of all four pages, `llms.txt`, and the Builder sheet in full (`work.html:1195–1330`). I also read the résumé PDF and confirmed it is byte-identical to the live copy.

**Looked at.** All four OG cards, the Work desktop fold, the Builder phone fold, and the trust-clip contact sheet.

**Prototype source.** I searched `/Users/brianstudwell/Projects/Personal/mazlan-risk` and `Mazlan Builder Extended`. Their `script.js` files are identical.

**Live measurements.** All scripts are in `/private/tmp/claude-501/s/609546476190/scratchpad/eng4/`.
- **`perf.mjs`**, rebuilt from round 3's method. Real Chrome (`channel:'chrome'`), headless, cold context, cache off.
  - Profiles: desktop 1440×900 unthrottled; phone 390×844, DPR 3, mobile UA, 4× CPU, 150 ms RTT, 1.6/0.75 Mbps; laptop 1440×900 with the same throttling.
  - Transfer: CDP `encodedDataLength` from navigation to load + 15 s.
  - "Content": the sheet is open with `#sheet-title` in view at effective opacity > 0.9, or the Work headline is in view. On desktop that is `.bay__goo`, because `h1.top__name` never shows there.
  - One run per cell.
  - **Where my method differs from round 3:** TBT counts long tasks from FCP to the end of the window, so it isn't comparable to earlier rounds. I don't compare it.
- **`a11y.mjs` and `tags.mjs`:** contrast, Tab through the cover, deep-link close and focus, phone sizes.
- **`visit.mjs`:** Builder bytes over a scrolled visit on desktop. 700 px every 1.5 s, which is faster than round 3's 4 s per clip.
- **curl:** every route with the Slackbot, facebookexternalhit, LinkedInBot and Twitterbot user agents, with and without a trailing slash, plus HEAD, the apex host and edge cases. All 190 href/src/poster/srcset/film URLs got a ranged GET.

**Not measured:** Builder on a phone over a full visit (round 3's over-fetch), the Blackbird scrubber, Safari, iOS, Firefox, and real unfurls in Slack or LinkedIn. I checked the markup the crawlers get, not rendered previews.

---

## 1. Round over round

| # | Round 3 finding | Status | Evidence today |
|---|---|---|---|
| 1 | No OG/Twitter tags; every title "Brian Studwell" | **Mostly fixed** | All four crawler UAs get a per-slug `og:title`, description, `og:image` (1200×630 PNG, 52–176 KB, all 200) and `twitter:card=summary_large_image` on all three slugs, with or without a trailing slash, and with `?utm`. Still missing: canonical tags, and the browser tab title on a deep link (§2) |
| 2 | Plain-text 404s, soft 404 | **Partly fixed** | `/work/<slug>/` now returns 200. Still plain-text 404s (79 B): `/work`, `/work/`, `/bio`, `/brian.md`. `/work/nonexistent` returns 200 with the generic Work card. No 404.html, robots, sitemap or favicon.ico |
| 3 | Cover fetches 844 KB of MP3s with Sound off | **Not fixed** | `/` makes 43 requests for 1,194 KB, same as round 3; the two biggest are MP3s |
| 4 / new 1 | Film `preload='auto'`, 8.2 MB Builder film | **Not fixed** | `work.html:2374`: `video.preload = 'auto'`. Phone LCP 8.39 s on VIDEO (round 3: 8.40). Desktop pulls all 8,023 KB of the film. Under reduced motion, 3,893 KB of a film that never plays still downloads |
| 5 | CLS on throttled phone | **Not fixed** | 0.236 on all four Work routes (round 3: 0.228) |
| 6 / 8 | WIP notice: focus, and firing after a deep link | **Fixed** (notice removed) | No popover after Escape. But Escape from a deep-linked sheet now leaves focus on `<body>`; the next Tab goes to "Work" in the nav |
| 7 | Small-label contrast | **Not fixed** | "Open project" 3.04 (both themes); light theme: "Problem" 3.41, Bio "Who am I?" 3.41, "Restart" 4.0. New tags measured in §2 |
| 9 | llms.txt | **Partly fixed** | Level target unified (lines 10 and 17). Links still relative (`/work.html`, `/brian-studwell-resume.pdf`), no `/work/<slug>` links, and line 27 "Led a 3-designer team" contradicts line 70 "led 2 designers" |
| N2 | Clips 1×, no AV1 | **Not fixed** | All six Builder files still H.264 at 60/1 fps (ffprobe) |
| N4 | Cover CTA has no ring | **Not fixed** | Tab 8 on `/` is "Recent Work", outline `none`. `vermilion-key.css:10` still `var(--signal)` with no fallback; `index.html` doesn't load `matte-page.css`, where `--signal` is defined |
| 14 | Hygiene | **Not fixed** | Phone Close key 59×28; HTML, JS and CSS at `max-age=0` |
| C1 | `mazlan-actions` on the wall | **Not fixed** | Now at `work.html:999` |
| new 3 | Apply model and Emily's identity | **Not fixed, and confirmed in the source** | `builder.html:201`: `rail-user-org` = "Ideagen". `engineer.js:379`: "Emily Whitfield, Aerostar Structures". `script.js:374` and `:3970` apply to "the live module", but `engineer.js:677` goes Build → Test → UAT → Prod |
| new 4 | 60 fps screen recordings | **Not fixed** | ffprobe 60/1 on all six, film included |
| new 5 | Dead footer CSS | **Not fixed** | `work.html:77` (`.from-cover .endband, .from-cover .foot-col`); `matte-page.css:8, 32, 60–62` (`.foot-col`); 0 matching elements |
| §2.4 | "Every claim… comes with citations and links" | **Not fixed; the source confirms the overclaim** | 0 matches for "cite"/"citation" in Builder's `script.js` and `builder.html`. The two links that appear are `href="#" data-noop` (`script.js:3681, 3689`). Copy at `work.html:~1293` |

**Round 3 Tier 1 items in our lens:**

| Item | Status |
|---|---|
| Prototype line | Not done |
| Emily lead-in | Not done |
| Spec example | Not done (`work.html:1245` still credits "dust inhalation") |
| "Wasn't feasible" | Not done (`:1301`) |
| Wichita link | Not done |
| Outcome row | **Partly.** Card leads with 26 → 4; "ounce", "40+" and "support requests" are gone; Team matches. The sheet's facts (`:1215–1221`) still have no Outcome, and Verdantix appears nowhere in the sheet |
| Preload | Not done |
| `mazlan-actions` | Not done |
| WIP notice | Done |
| One level target | Done |
| Résumé | Not done (byte-identical; no 26 → 4, no Swift) |

**Scorecard rows we own:**

| Row | Round 3 | Today |
|---|---|---|
| Link previews | none | **4 cards, per slug** |
| Builder LCP, throttled phone | 8.40 s | 8.39 s |
| Builder transfer on open, desktop | 10.9 MB | 11.6 MB |
| Phone, case study readable | 3.50–4.07 s | 3.59–3.95 s |
| Contrast failures | 5 | 5, plus the tags under the settled call |
| Visuals contradicting text | 2 (Builder 4) | unchanged; now also in the Builder OG card |

**Verdict movement.** Round 3's verdict was "most of us would want to build with Brian", with Builder the best engineering artefact on the site, held back by its contradictions and build weight. That stands. The link-preview function is small, safe, cached and has tests, which is a real engineering-partnership signal. But nothing in Builder's integrity list or the film delivery moved, and those were our top two.

---

## 2. New defects (from this round's changes)

1. **The preview URLs use the redirecting host.** `api/work.mjs:8` sets `SITE = 'https://brianwstudwell.com'`, and every static head's `og:url` and `og:image` use the same apex host. But the apex 308s to `www` (`curl -sI https://brianwstudwell.com/work/mazlan-builder` → 308 to www).
   - So every card image costs a redirect (curl followed it: 1 hop, 200).
   - And `og:url` names a URL that isn't the one served. Facebook-style scrapers treat `og:url` as canonical and re-fetch it. Whether that triggers a redirect warning I didn't verify (I had no access to their debuggers).
   - Fix: point `SITE` and the four heads at `https://www.brianwstudwell.com`, or make the apex primary in Vercel. **S.**
2. **No canonical, and duplicate 200s.**
   - These all serve the same page with 200: `/work/mazlan-builder`, `/work/mazlan-builder/`, `/api/work?project=mazlan-builder`, and any `?query`.
   - `/work/Mazlan-Builder` returns 200 with the generic card, and the client silently drops to `/work.html` without opening the sheet.
   - `/work/__proto__` and `/work/nonexistent` return 200 with the Work card, so these are soft 404s. `Object.hasOwn` guards the lookup correctly.
   - Fix: have `withPreview` add `<link rel="canonical">`, lower-case the id, and have `GET` return 404 (or a 308 to `/work.html`) for unknown ids. **S.**
3. **The tab and search title on deep links is still "Work · Brian Studwell".** Measured with `document.title` on `/work/mazlan-builder`. The comment at `api/work.mjs:40` says this is on purpose, but Google ranks and labels results by `<title>`, so all three studies index as "Work". Set `<title>` in `withPreview`, and have the sheet's open and close set and reset `document.title`. **S.**
4. **The Builder OG card repeats the Emily contradiction.** The card's rail reads "Emily Whitfield · Ideagen", and the chat shows "787 Programme Quality" (the string the prototype calls "a Boeing address", `script.js:3464`). Every recruiter paste now carries it. Crop the rail out of the card, or re-render it after the re-record. **S.**
5. **The claims don't match across surfaces.**
   - Verdantix: on the card, Bio, llms.txt (lines 28 and 100) and the résumé, but not in the case study, and with no source line anywhere.
   - "4 days on average, down from 26": on the card, sheet and llms.txt, not on the résumé.
   - The average comes from at most about 9 weeks live (Status says "live… since October"). Give n and the window, e.g. "over N requests, Oct–Dec".
   - The award name still differs: Bio says "New Product Award"; llms.txt line 60 and the résumé say "Product of the Year".
   - llms.txt line 124 still links the Groom Lake prototype that the Work page removed. Line 71 still says Groom Lake's status is "live", where round 3 asked for "opt-in beta".
6. **The quieter tags (settled call; flagged only because of the number).** `.bay__meta` (`work.html:649`), 12 px mono caps, measures **3.15:1 in dark** and **2.95:1 in light**. The light theme falls under even the 3:1 large-text floor. Not seriously costing him, but if the light theme matters, lift it to 3:1.

**What's good:**
- The function is ~60 lines with no dependencies.
- It escapes values (`esc`) and guards prototype keys.
- HEAD is handled.
- It's edge-cached (`s-maxage=3600`; repeat requests HIT at 77–108 ms TTFB), with brotli (88.6 KB).
- `includeFiles` bundles `work.html`.
- It ships with `node --test` cases.

That's how an engineer would build it. Say so in an interview.

---

## 3. Verdict

Builder is still the best engineering-partnership evidence on the site. The new link-preview work is clean and tested, and it works for every crawler I tried. But this round spent its effort on previews and Work-page craft, and **none of the five Builder integrity fixes or the one-line film preload landed**. The source now shows the contradictions are in the prototype itself, not only the edit: Emily is "Ideagen" in `builder.html:201` and "Aerostar Structures" in `engineer.js:379`. The phone LCP is still 8.4 s, and the new previews add two small new issues: the apex host and no canonical. **Strong Staff**, unchanged. Today's list is almost all copy, plus single-line build fixes.

---

## 4. Today's list (this panel, ordered)

1. **Builder copy integrity pass (S, ~60 min).**
   - One line under Status: "Clips are from my working prototype, which engineering built from; shipped in October: …; still prototype: …".
   - A lead-in before trust and hazard: "Below, Make Change as Ideagen engineers use it today."
   - `:1245`: credit the edge case to "Extend critical safety item capture to Toulouse and Querétaro".
   - `:1301`: narrow "wasn't feasible" to general self-assessed confidence.
   - `:~1293`: cut "Every claim and recommendation comes with citations and links". The source has none; its links are `data-noop`.
   - Evidence: §1 rows "new 3" and §2.4.
2. **Film preload (S, 10 min).** `work.html:2374`: change `'auto'` to `'metadata'`, and to `'none'` under `prefers-reduced-motion`. Evidence: phone LCP 8.39 s on VIDEO; 3.9 MB under reduced motion.
3. **Preview and route hygiene in `api/work.mjs` and `vercel.json` (S, ~45 min, add test cases).**
   - `SITE` → www, and the same in the four heads.
   - Per-slug `<title>` and `rel=canonical`.
   - Lower-case the id; 404 for unknown ids.
   - In `vercel.json`: redirect `/work` and `/work/` to `/work.html`, `/bio` to `/bio.html`, and `/brian.md` to `/llms.txt`.
   - Evidence: §2.1–2.3; plain-text 404s.
4. **Make the claims agree across surfaces (S, ~45 min).**
   - llms.txt line 27: "Led 2 designers".
   - Remove line 124 (the prototype link).
   - Line 71: "opt-in beta".
   - Absolute URLs plus `/work/<slug>` links.
   - One award name.
   - Add n and the window to 26 → 4.
   - Put a source on Verdantix ("Verdantix Green Quadrant: EHS Software 2026") and put it in the sheet's Impact.
   - Add 26 → 4 to the résumé.
   - Evidence: §2.5.
5. **One-minute fixes (S, ~20 min).**
   - Drop `mazlan-actions` from `work.html:999`.
   - `vermilion-key.css:10`: `var(--signal, #e08a3c)`.
   - Crop the rail out of `images/og/mazlan-builder.png`.
   - Delete the footer CSS at `work.html:77` and `matte-page.css:8, 32, 60–62`.

Next (M, not today): re-record the Builder clips once with one Emily, Build as the environment, no Boeing and no upsell. Re-export at 30 fps with 1080 and 720 renditions plus AV1. Add phone crops; clips still render at 342×214 on a phone.

---

## 5. Per-company reads (each one engineer's read, not company policy)

- **Stripe:** The preview function is how we'd write it: small, tested, cached. Two of my engineers would still open the trust clip and ask who Emily is. Fix the copy first.
- **Anthropic:** The "Traced direct dependents only" honesty still lands. A sentence on the page claiming citations the prototype doesn't have is the opposite signal, so cut it today.
- **Google:** Per-slug OG is in, but `<title>` and canonical aren't, so search sees three "Work" pages. An 8.4 s LCP fails Core Web Vitals.
- **Microsoft:** The cover ring and four contrast fails are unchanged. Focus drops to `<body>` after closing a deep-linked sheet.
- **SpaceX:** The source has both Build → Test → UAT → Prod and "apply to the live module". The page needs to say which shipped.
- **Harvey:** "26 → 4 days on average": over how many requests? Add the sample before an interviewer asks.
- **Ramp:** 11.6 MB on open and 23 MB over a visit. Fixing the preload is one line.
- **Apple:** The cards are well composed. The Builder clips are still unreadable at 342 px on a phone.
- **Linear:** With the WIP notice gone, the first friction is gone. Ship the route fixes so `/work` doesn't 404.
- **Cognition:** brian.md still has relative links and no slug URLs. An agent can't follow them.
- **ElevenLabs:** Nothing new for voice.

---

## 6. Measurements (one cold run per cell; round 3 in brackets)

| Page | Profile | Content | FCP | LCP (element) | Load | Req | Transfer | CLS |
|---|---|---|---|---|---|---|---|---|
| /work.html | Desktop | 0.85 / 0.87 s* [0.56] | 248–472 ms | 1.04–1.11 s (span) [3.19] | 0.60 s | 84–86 [86] | 2,764–3,042 KB [2,276] | 0 |
| /work.html | Phone | 1.58 s [1.73] | 1.61 s | 2.80 s img [2.99] | 6.09 s [6.56] | 87 | 3,027 KB [2,337] | 0.236 |
| /work/blackbird | Desktop | 0.61 s [1.08] | 352 ms | 0.86 s | 0.83 s | 100 [100] | 9,048 KB [8,282] | 0 |
| /work/blackbird | Phone | 3.89 s [4.07] | 1.65 s | 2.85 s [3.11] | 13.2 s [13.5] | 102 | 3,313 KB [2,609] | 0.236 |
| /work/groom-lake | Desktop | 0.53 s [1.05] | 360 ms | 0.78 s | 0.75 s | 98 | 8,515 KB [8,353] | 0 |
| /work/groom-lake | Phone | 3.59 s [3.50] | 1.60 s | 2.70 s | 22.4 s [18.2] | 108 | 4,142 KB [2,750] | 0.236 |
| **/work/mazlan-builder** | Desktop | 0.46 s [1.04] | 248 ms | 0.75 s video | 0.70 s | 99 [99] | **11,644 KB [10,948]**; film 8,023 KB | 0 |
| **/work/mazlan-builder** | Phone | 3.95 s [3.61] | 1.62 s | **8.39 s VIDEO [8.40]** | 18.5 s [17.7] | 107 | **8,370 KB [8,233]**; film 4,605 KB | 0.236 |
| /work/mazlan-builder | Laptop throttled | 4.05 s [3.67] | 1.61 s | 10.56 s [10.4] | 23.1 s [17.8] | 111 | 9,769 KB [8,343] | 0.089 |
| /work/mazlan-builder | Desktop, reduced motion | 0.67 s | 548 ms | 0.93 s | 0.97 s | 79 | 5,827 KB [6,052]; film 3,893 KB [3,935] | 0 |
| / | Desktop / phone | — | 328 ms / 1.18 s | 0.49 / 2.41 s | 0.66 / 4.81 s | 43 [43] | 1,194 KB [1,194] | 0.015 / 0.004 |
| /bio.html | Desktop / phone | — | 508 ms / 1.64 s | 0.51 / 3.32 s | 0.62 / 3.30 s | 30 / 24 | 1,363 / 974 KB | 0 |

\* The first /work.html desktop run used `h1.top__name`, which never shows on desktop. I re-ran it twice (3 s window) with `.bay__goo` as the fallback.

**Notes on the table:**
- **Work page transfer is up about 0.5–0.7 MB.** Wall-clip MP4s make up 1.66–1.95 MB of it. One run per cell, so I can't tell whether that's a change in what plays or timing.
- **Groom Lake phone load of 22.4 s** is wall clips still arriving. Treat it as one run, not a regression.
- **Bio desktop pulls `experiments/tatankagram/head.bin` (842 KB).** That's worth a look: it's an experiment asset on the résumé page.

**Builder over a visit (desktop, unthrottled):**

| Point in the visit | Today | Round 3 |
|---|---|---|
| Open, plus 8 s | 11,224 KB | 10,965 |
| Scrolled to the end | 23,095 KB | 21,502 |

At the end, all six Builder MP4s had downloaded in full: film 8,023, trust 2,529, risk 2,272, hazard 2,090, ask 1,945 and spec 1,456 KB.

**Previews (curl, four crawler UAs):**

| Route | og:title |
|---|---|
| `/` | "Brian Studwell" |
| `/work.html` | "Work · Brian Studwell" |
| `/bio.html` | "Bio · Brian Studwell" |
| `/experiments/` | "Experiments · Brian Studwell" |
| Each slug, with or without trailing slash or `?utm` | that project's own title |

- All `og:image` values are absolute URLs on the apex host, reached through one 308. They are PNGs at 1200×630 and 53,563 / 167,448 / 174,619 / 176,171 B.
- `twitter:card` is `summary_large_image` on every page.
- HEAD returns 200 on all of them.
- `/work/mazlan-builder//` 308s, and `/work/mazlan-builder/extra` returns a 404.

**Other checks:**
- **Errors:** 0 console or page errors and 0 responses ≥400 across all 16 perf runs.
- **Links:** 190 URLs; 188 returned 206 and 2 returned 200; none broken.
- **Phone:** Close key 59×28; Builder clip renders at 342×214.

---

## 7. Bugs, ranked

1. **Builder clips contradict the copy (high).**
   - The trust and hazard clips show Emily as "Ideagen" applying to "the live module". The film shows her as the customer, with changes going through Build → Test → UAT.
   - Copy at `work.html:1308` says "only Ideagen engineers". Also `:1245` (Spec example), `:1301` ("wasn't feasible") and `:~1293` (citations).
   - Source: `builder.html:201`, `engineer.js:379`, `script.js:374/3970/3681`.
2. **Film preload (high).** `work.html:2374`. Reproduce: open /work/mazlan-builder on the phone profile; LCP 8.39 s on VIDEO.
3. **Deep-link title and canonical (medium).** `api/work.mjs:40–46`. Reproduce: `document.title` on /work/blackbird is "Work · Brian Studwell", and there's no `rel=canonical`.
4. **Apex host in og:url and og:image (medium).** `api/work.mjs:8`; `work.html:20–28` and the same lines in the other heads. Reproduce: `curl -sI https://brianwstudwell.com/images/og/blackbird.png` returns a 308.
5. **404 handling (medium).** `vercel.json`. Reproduce: `/work`, `/work/`, `/bio` and `/brian.md` return text/plain 404s; `/work/nonexistent` and `/work/Mazlan-Builder` return 200.
6. **Cover CTA has no focus ring (medium).** `vermilion-key.css:10`. Reproduce: Tab 8 times on `/`.
7. **Focus lost after closing a deep-linked sheet (low–medium).** Reproduce: open /work/mazlan-builder, press Escape; `activeElement` is BODY.
8. **Contrast (low–medium).** "Open project" 3.04; light theme "Problem" 3.41 and "Who am I?" 3.41; Restart 4.0; tags 3.15 dark / 2.95 light (`:649`, settled).
9. **`mazlan-actions` on the wall (low effort, content).** `work.html:999`.
10. **Cover MP3 prefetch (low).** `cover/boom.js`; 43 requests, 1,194 KB.
11. **CLS 0.236 on the throttled phone (low).** Still unattributed.
12. **llms.txt inconsistencies (low).** Lines 27/70, 71, 124, plus relative links.
13. **Dead footer CSS (low).** `work.html:77`; `matte-page.css:8, 32, 60–62`.
14. **Media encoding (low).** 60 fps, H.264 only, one rendition.

## 8. Ranked fixes, with effort

1. Builder copy integrity pass (**S**)
2. `preload` change at `:2374` (**S**)
3. `api/work.mjs`: www host, `<title>`, canonical, 404 for unknown ids, with tests (**S**)
4. `vercel.json` redirects and a 404.html (**S**)
5. Claims parity across card, sheet, llms.txt and résumé, with n/window for 26 → 4 and a source line for Verdantix (**S**)
6. Cover ring fallback; drop `mazlan-actions`; delete the dead CSS; crop the OG card's rail (**S**)
7. Return focus after closing a deep-linked sheet (**S**)
8. Contrast and caps on the five labels (**S**)
9. Builder re-record with one Emily, Build as the environment, no Boeing, no upsell (**M**)
10. 30 fps, AV1, 1080/720 renditions, and phone crops (**M**)
11. Cover audio on demand; attribute the CLS (**S–M**)
12. One agent-quality number for Builder, e.g. how often the first-order trace missed a dependent (**M**)
