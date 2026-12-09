# Engineer panel, round 2 (9 Dec 2026)

**What I measured and read.** I read the brief, the round-1 synthesis, our round-1 report, the Blackbird desktop text in full, llms.txt and the résumé. I looked at these screenshots: Blackbird desktop segments 06 and 08, phone fold, phone 09 and 12. In the repo (read-only) I read `work.html` (Blackbird markup, viewer, sheet drag, WIP notice, film creation), `vercel.json`, `.vercelignore`, `cover/boom.js`, `index.html` and `vermilion-key.css`.

From the repo's Blackbird media I extracted frames with ffmpeg: hero film at 16–22 s, offline-intake at 12/22/32/42 s, mazlan-recovery at 10/20/30/40 s. I also viewed the `mazlan-actions-dark` and `offline-intake` posters.

Live-site measurements use round 1's scripts unchanged (`perf.mjs`, `a11y.mjs`, `a11y2.mjs` with a Blackbird pass added), plus new `bb.mjs`, `bb2.mjs` and `wip.mjs`. All are in /private/tmp/claude-501/s/423568886051/scratchpad/eng2/. Browser was real Chrome (`channel: 'chrome'`), headless. Each cell is one cold-cache run unless stated. I also ran curl for routes, headers and a 184-URL link check.

Not re-measured this round: Bio, Experiments, the design-system page CLS, Safari/iOS and Firefox.

---

## 1. Round-over-round (our round-1 findings)

| # | Round-1 finding | Status | Evidence today |
|---|---|---|---|
| C1 | `mazlan-actions-dark` poster: Mazlan offline asks for a photo after an eye-splash | **Partly fixed** | Gone from the Blackbird sheet. The Field Agents and Offline clips were replaced by `agentic-intake`, `mazlan-recovery` and `offline-intake`. But `work.html:947` still lists `mazlan-actions` in the Work-page phone wall's `data-clips`. On /work.html, both `mazlan-actions-dark.webp` and `-light.webp` were requested and are in the DOM (bb2.mjs). The poster is unchanged: Offline banner, "I need to see it… A photo will fix the location". |
| C2 | Hero film draws a turn-by-turn route the Reflection says was cut | **Not fixed** | `blackbird-film.mp4` frame at 19 s: "52 m · about 1 min · then to muster point B" with a route drawn on the floor plan. The new caption ("Highlights from the NextGen EHS Mobile app.", `work.html:945`) doesn't flag it as a cut concept. The Reflection still says "the navigation had to go." |
| 1 | No OG/Twitter/canonical; every case study titled "Brian Studwell" | **Not fixed** | grep finds no `og:`/`twitter:`/`canonical`. `document.title` is still "Brian Studwell" after the sheet opens, in both themes (a11y2). Meta descriptions now carry the new line. |
| 2 | Plain-text 404s: trailing slash, /work, /bio, /brian.md | **Not fixed** | curl: `/work`, `/work/`, `/work/blackbird/`, `/work/groom-lake/`, `/bio`, `/brian.md`, `/robots.txt`, `/sitemap.xml` and `/favicon.ico` all return 404 text/plain (79 bytes). `/work/nonexistent` returns 200 (soft 404). `vercel.json` is unchanged. `/how-i-work(.html)` is now 404 too. No live page links to it (checked). |
| 3 | Cover fetches 844 KB of MP3s with Sound off | **Not fixed** | `cover/boom.js:41` is unchanged. The cover still makes 43 requests, 1,193 KB, and the largest items are MP3s. |
| 4 | Hero films: one rendition, `preload='auto'` | **Not fixed** | `work.html:2334` still has `preload = 'auto'`. The Blackbird film is 5,860,512 bytes, H.264 1600×1000, 30 s. Phones play it at 342×214 CSS px (bb.mjs). |
| 5 | CLS: 0.228 on throttled phone across Work routes; 0.232 on the design-system page | **Not fixed** (phone); design system not re-measured | Throttled phone: 0.228 on all four Work routes. Throttled laptop: 0.089. |
| 6 | Focus lands in the footer after dismissing the WIP notice | **Not fixed** | Escape, then Tab, goes LinkedIn → Email → Plain text for agents → 7 experiment links. It takes 11 stops to reach the nav (wip.mjs). |
| 7 | Small-label contrast | **Not fixed** | Same numbers as round 1: "Open project" 3.04 (both themes); light theme Problem/Theory 3.41, Bio labels 3.41, sheet "Before" 2.71, Bio "Restart" 4.0. Every one is `text-transform: uppercase`. The new Blackbird captions ("Completing an incident review.") are uppercase mono too, but measure ≥ 6.86. |
| 8 | WIP modal fires after closing a deep-linked case study | **Not fixed** | Arrive from example.com at /work/blackbird, press Escape: `wip: true`. Same on the phone after tapping Close (a11y2). |
| 9 | llms.txt / brian.md relative links; no deep links | **Not fixed** | The live file matches the capture. Links are `/`, `/work.html`, `/experiments/`, `/brian-studwell-resume.pdf`, with no `/work/<slug>`. It still says "Staff or Principal" (line 10) and "Staff, Principal, or Head of Design" (line 17). The summary line was updated to the new cover line. |
| 10 | Résumé: double period, Swift missing from Tools, only one link | **Partly fixed** | Live PDF is byte-identical to review/resume.pdf. "contributor.." is fixed. Swift appears in a bullet ("native Swift app") but not in Tools. A raw count shows 2 `/URI` annotations against 1 in round 1; I didn't decode which targets. |
| 11 | Heavy secondary-page assets (Bio iframe, 757 KB bison.png) | Not re-measured | — |
| 12 | Hygiene: caching, Lenis SRI, crawler files, soft 404, 59×28 Close, uppercase split-flap aria-labels | **Not fixed** (those checked) | Fonts/JS/CSS still `max-age=0, must-revalidate` (Geist-Variable.woff2, nav.js, styles.css). The phone Close key is still 59×28 CSS px. No robots or sitemap. Soft 404 as above. |
| P | Partnership gaps: evals, error rates, latency, grounding, Builder UI | **Partly fixed** (Blackbird only) | The new clips show the error rules and the offline limit *executing in the Swift prototype* (§5). Still no rate for "invented details". Builder's record still has 0 UI frames: its only images are `mazlan-builder-1200.webp` (Work card) and `mazlan-monaco-1200.webp`. |

**Scorecard rows we own:**
- **Visuals contradicting text:** 2 → 1.5. The sheet is clean, the film is not, and the wall still has the bad poster.
- **Link previews:** none → none.
- **Contrast failures:** 5 → 5.
- **Throttled phone, case study readable:** about 3.4 s → 3.46 s (Blackbird), 3.38 s (Groom Lake), 3.37 s (Builder).

**Verdict movement.** Round 1 said "most of us would want to build with Brian." That holds, and is slightly stronger on Blackbird's partnership evidence. Build hygiene hasn't moved at all.

**The new cover line.** "Agents do the work. People own the outcome. I design the space in between." This panel likes it. It's an engineering-legible split of responsibility, and the new Blackbird clips literally demonstrate it: Mazlan drafts, the worker corrects, the record shows the strike-through. It's consistent across `index.html:10`, `work.html:13`, `bio.html:10` and `llms.txt:3`.

---

## 2. New defects introduced by the changes

1. **The full-screen viewer drops focus to `<body>` when a clip is closed.** I measured this three ways: Escape from the stage, Escape after Tab to Pause, and Enter on Close. All three left `activeElement` on body. Stills return focus correctly to their "View full screen" key. The likely cause is that a clip's expand key lives in the scrubber bar, and the bar is moved into the viewer (`work.html:~2161`) and back (`viewDone`, `~2180`). Fix: store the opener in `view()` and `focus({preventScroll:true})` it at the end of `viewDone()`.
2. **The new sheet clips are 1× renditions, H.264 only.** All five are 360×782 (`home-walkthrough`, `workflow-walkthrough`, `agentic-intake`, `mazlan-recovery`, `offline-intake`).
   - In the phone viewer a clip fills 320×695 CSS px, so each source pixel covers 2.67 device pixels. They'll look soft beside the 1206-px "before" stills.
   - They have no AV1 sibling, although the wall clips do (`*.av1.mp4`).
   - Total is 3.27 MB, but they only fetch metadata until played: about 143 KB of clip traffic on the Blackbird load, my estimate from Media bytes minus film and wall.
3. **On a phone, the inline device frames are tiny.** Clips render at 83×181 CSS px inside a 342-px stage (bb.mjs, matches seg-blackbird-phone-09/12). You need the full-screen viewer to read anything. That works, but the inline view reads as an empty black bezel in captures.
4. **The cover's only CTA has no focus ring.** Tab to "Recent Work" on `/`: computed `outline: none`, `box-shadow: none`, `:focus-visible` true, and no ring visible in the screenshot. The cause is that `vermilion-key.css:10` uses `outline: 2px solid var(--signal)`, but `--signal` is defined only in `matte-page.css:4`, which `index.html` doesn't load. The declaration is invalid, so the outline falls back to none. I didn't check this in round 1, so it may predate the changes. Fix: `var(--signal, #e08a3c)`, or define `--signal` in index.html.
5. **Blackbird phone load event is later:** 13.1 s against 10.4 s in round 1 (one run each). The new posters (about 128 KB of webp) and `blackbird-intake-960.webp` now load before `load`. Content time is unchanged (3.46 s against 3.40 s).

**What works on the new phone sheet (all measured with real touch events through CDP):**
- A 60 px slow drag on the grab bar springs back.
- A fast 285 px flick closes the sheet and returns the URL to /work.html.
- The grab band is 390×76 at the top and doesn't steal the Close key (`elementFromPoint` at Close's centre is Close).
- In the viewer, a 200 px swipe down on a picture closes it. The viewer pushes a history entry, and Back closes the viewer while leaving the sheet open.
- `.sheet__scroll` scrollWidth equals clientWidth (390), so there is no sideways scroll.
- With reduced motion, the viewer runs 0 animations and the clip stays paused (`paused=true`). The hero film is paused at t = 0.
- Keyboard: Enter opens the viewer, Escape closes only the viewer (the sheet stays open), and the URL doesn't change on desktop.
- Posters paint in real Chrome normally, with reduced motion and with `play()` rejected: mean luminance 31–40, peak 187–249. The black phones in the capture are the known bundled-Chromium artefact.

---

## 3. Panel verdict

Blackbird got the change this panel most wanted. The prototype now *shows* the failure design working: "I Can't Read Photos Offline… I'll read it as soon as you're back online", a sync state, a reconcile after reconnect, and a recovery that withdraws unsafe advice first, apologises, offers a person and strikes through the wrong fields. That is better engineering-partnership evidence than any paragraph. But nothing on the build side has moved: no link previews, the same plain-text 404s, the same 5.9 MB preloaded film, the same contrast numbers and the same WIP focus trap. On top of that, one of round 1's two Blackbird contradictions is still in the hero film, and the other survives on the Work page's phone wall. Fix those two visuals and spend half a day on vercel.json, the per-slug heads and the film, and this site reads like one an engineer built.

---

## 4. Per-company reads (each is one engineer's read, not company policy)

- **Stripe.** The recovery clip's struck-through-and-replaced fields, with "From your answer" on each, are exactly the audit-trail detail we want. We still can't share the link: it pastes as "Brian Studwell" with no preview.
- **Anthropic.** The offline clip resolves our biggest round-1 worry about the honest limit. We still want a number: "in the worst cases, invented details". How often, on how many test cases?
- **Google.** No per-page titles or canonical yet. The new clips are good, but the 1× renditions look soft at phone DPR.
- **Microsoft.** Contrast is unchanged (3.04 / 3.41 / 2.71). There are two new focus defects: clip viewer to body, and no ring on the cover CTA. Accessibility claims in the copy need the site to match.
- **SpaceX.** Showing the shipped prototype behaving under no signal is the evidence we asked for. The hero film still shows a feature you say you cut. In a safety product, that's the first thing we'd ask about.
- **Harvey.** "Talk to a person: they'll get this conversation, my mistake included" and "Removing names, site and location" are concrete escalation and privacy mechanics. Good. Grounding (how Mazlan reads "site drawings") is still implied, not shown.
- **Ramp.** Nothing new on cost or latency. The "2.4s / 1.8s" timing chips in the clips are a nice touch; say whether they're real.
- **Apple.** The swipe-to-close sheet and the swipe-down viewer feel right: spring-back under the threshold, flick to dismiss, history-aware. The Close key is still 59×28, and the inline phone frame at 83 px wide is too small to read.
- **Linear.** The friction stack is unchanged: WIP modal after a deep link, then focus in the footer.
- **Cognition.** The clips double as evidence the Swift prototype was real and was driven by the live agent. llms.txt still has relative links and no case-study deep links, so an agent reading brian.md can't follow anything.
- **ElevenLabs.** The offline clip opens with a 0:09 voice message ("Voice · 0:09"). Show the misheard-dictation correction path and it would land here.

---

## 5. Measurements (method as round 1; round-1 value in brackets)

**Method:** `perf.mjs` unchanged. Real Chrome, headless, new context, CDP cache disabled.
- Desktop is 1440×900 unthrottled.
- Phone is 390×844 at DPR 3 with mobile UA, 4× CPU throttle, 150 ms RTT and 1.6/0.75 Mbps.
- Laptop is 1440×900 with the same throttling.
- "Content" means the first headline is visible (Work page), or the sheet is open with its title and opacity above 0.9 (sheet routes).
- Transfer is CDP `encodedDataLength` from navigation through the load event plus 15 s.
- "TBT50" is the sum of long-task time over 50 ms.

| Page | Profile | Content | FCP | Load | Req | Transfer | TBT50 | CLS |
|---|---|---|---|---|---|---|---|---|
| / | Desktop | — | 220 ms [212] | 454 [440] | 43 [43] | 1,193 KB [1,190] | 0 [26] | 0.015 [0] |
| / | Phone | — | 1.00 s [1.03] | 4.64 s [4.67] | 43 | 1,193 KB | 2 [18] | 0.004 [0.069] |
| /work.html | Desktop | 0.69 s; repeats 0.36, 0.38 [0.26] | 656 ms; repeats 368, 380 [200] | 1.14 s; 0.74, 0.49 [0.36] | 86 [86] | 2,275 KB [2,272] | 13 [0] | 0 [0] |
| /work.html | Phone | 1.46 s [1.48] | 1.50 s | 6.26 s [6.27] | 88 | 2,336 KB [2,333] | 154 [136] | 0.228 [0.228] |
| /work.html | Laptop throttled | 1.53 s [1.42] | 1.54 s | 6.20 s [6.07] | 88 | 2,308 KB [2,306] | 205 [344] | 0.089 [0.089] |
| /work/blackbird | Desktop | 2.78 s, then 0.43, 0.44 on repeats [0.35] | 276 ms | 3.08 s, then 0.54, 0.54 [0.50] | 102 [93] | 8,422 KB [8,136] | 20 [4] | 0.08, then 0, 0 [0] |
| /work/blackbird | Phone | 3.46 s [3.40] | 1.56 s | 13.1 s [10.4] | 103 [95] | 2,606 KB [2,468] | 284 [363] | 0.228 |
| /work/blackbird | Laptop throttled | 3.67 s [3.51] | 1.57 s | 17.5 s [10.4] | 110 [95] | 7,858 KB* [2,440] | 307 [344] | 0.089 |
| /work/groom-lake | Desktop | 0.41 s [0.45] | 256 ms | 735 ms [683] | 98 | 7,821 KB [7,821] | 5 [9] | 0 |
| /work/groom-lake | Phone | 3.38 s [3.39] | 1.50 s | 18.1 s [17.5] | 108 | 2,750 KB [5,219] | 250 [311] | 0.228 |
| /work/groom-lake | Laptop throttled | 3.61 s [3.45] | 1.56 s | 17.4 s [17.3] | 108 | 2,689 KB [2,686] | 460 [260] | 0.089 |
| /work/mazlan-builder | Desktop | 0.45 s [0.33] | 308 ms | 484 ms [370] | 87 | 2,358 KB [2,355] | 0 | 0 |
| /work/mazlan-builder | Phone | 3.37 s [3.41] | 1.54 s | 6.28 s [6.27] | 88 | 2,336 KB | 176 [292] | 0.228 |
| /work/mazlan-builder | Laptop throttled | 3.85 s | 1.56 s | 6.67 s | 89 | 2,392 KB | 203 | 0.089 |

Notes on the table:
- **First runs.** The first desktop Blackbird and Work runs were the first of the batch, and both were slow. The two repeats (5 s and 3 s windows, so their transfer isn't comparable) are back at round-1 levels. I treat the 2.78 s and CLS 0.08 as a cold-edge outlier, not a regression.
- **The \* on throttled-laptop Blackbird.** In this run the 5.7 MB film arrived inside the window (4,895 KB). That's more than the 1.6 Mbps throttle should allow in about 32 s, so the film's range requests may not be fully throttled by CDP. Don't read the 7.9 MB as a site change.
- **Groom Lake phone transfer.** It fell (2,750 against 5,219 KB) because the film streamed less within the window, not because anything changed. The file is the same 5,186 KB.

**Other measurements:**
- **Errors.** 0 console or page errors and 0 responses of 400 or above across all 15 perf runs and the bb, a11y and a11y2 runs.
- **Links.** 184 unique href/src/poster/srcset/data-film URLs from /, /work.html (all sheet templates), /bio.html, /experiments/ and /experiments/design-system/. 183 returned 200/206. LinkedIn returned 999 (bot block on curl; round 1 got 200 by another method). All 21 Blackbird URLs, including the new clips, posters, before shots, JTBD 1200/1818 and intake 480/960, return 200, with `max-age=86400, swr=604800`.
- **New Blackbird media.**

| Asset | Size | Details |
|---|---|---|
| `blackbird-film.mp4` | 5.86 MB | 1600×1000, 30 s, `preload='auto'` |
| `agentic-intake.mp4` | 886 KB | 58.6 s |
| `mazlan-recovery.mp4` | 779 KB | 46 s |
| `offline-intake.mp4` | 688 KB | 46 s |
| `workflow-walkthrough.mp4` | 502 KB | 25 s |
| `home-walkthrough.mp4` | 418 KB | 22 s |

  - The five clips are all 360×782 H.264 High, with markup `preload="none"` that JS raises to `metadata` (`work.html:2372/2380`).
  - Posters are 19–31 KB webp each.
  - The three before stills are 1206×2622 at 60–158 KB.
  - The clips stay paused at t = 0 until played, and the posters paint (see §2).

---

## 6. Bugs, ranked

1. **Hero film shows the cut muster route (high, content-integrity).** Reproduce: open /work/blackbird and watch to about 0:19, or extract the frame at 19 s from `images/blackbird-film.mp4`. Re-cut the film without the evacuation route segment, or caption that moment as a cut concept (`work.html:945`).
2. **Contradicting `mazlan-actions` poster still on the Work page (high).** `work.html:947` `data-clips` includes `mazlan-actions`. Remove it, or replace it with the new `offline-intake` frame.
3. **No link previews or per-slug titles (high).** `work.html:12–13`; the `vercel.json` rewrite serves one head for every slug.
4. **Plain-text 404s, trailing slash and soft 404 (medium).** `vercel.json` has no `cleanUrls`/`trailingSlash` and there is no `404.html`. /brian.md returns 404 even though the nav calls the file "BRIAN.MD".
5. **Clip viewer loses focus on close (medium, new).** Reproduce: on /work/blackbird, focus a clip's "View full screen", press Enter, then Escape; `document.activeElement` is body. See `work.html` `view()` / `viewDone()`, around lines 2152–2184.
6. **No focus ring on the cover CTA (medium, new or pre-existing).** Tab 8 times on /. The cause is `vermilion-key.css:10` relying on `--signal`, which `index.html` never defines.
7. **WIP notice: focus lands in the footer, and it fires after a deep link (medium).** `work.html:2720–2737`. The `show` function waits for the sheet to close, then opens.
8. **Hero film weight and preload (medium).** `work.html:2334`. 5.9 MB, served at 342 px on phones.
9. **Cover audio prefetch, 844 KB (medium).** `cover/boom.js:41`.
10. **Contrast on 5 small labels (low-medium).** Unchanged values; see the table.
11. **1× sheet clips with no AV1 (low, new).** Soft in the phone viewer.
12. **CLS 0.228 on the throttled phone (low).** Still unattributed.
13. **llms.txt (low).** Relative links, no deep links, two different level targets.
14. **Hygiene (low).** Font and JS caching, no robots or sitemap, /favicon.ico 404, Close key 59×28.

---

## 7. Ranked fixes

1. **Blackbird visual integrity (S–M).** Drop `mazlan-actions` from the wall (S), and re-cut or caption the film's route segment (M).
2. **vercel.json (S).** Add `cleanUrls`, `trailingSlash: false` or a `/work/:project/` rewrite, a 404.html linking to Work, a `/brian.md` → `/llms.txt` redirect, robots.txt and sitemap.xml.
3. **Per-slug heads with og:image and canonical (M).** Also set `document.title` in `fill()`.
4. **Focus fixes (S).** Restore the opener in `viewDone()`. Give `--signal` a fallback on the cover. Focus `main` or the first nav chip when the WIP notice closes, and skip the notice after a deep link.
5. **Hero films (M).** 720p AV1 plus H.264, `preload="metadata"`, poster first; the drift-wall pattern already exists.
6. **Cover audio on first Sound-on (S).**
7. **Re-export the five Blackbird clips at 2× (720×1564) with AV1 siblings (S–M).** Consider a larger inline device on phones, or a "tap to view" hint over the 83-px frame.
8. **Contrast, and drop `text-transform: uppercase` on labels and captions (S).**
9. **llms.txt (S).** Absolute URLs, /work/<slug> links, one level target.
10. **Content, for this panel's AI readers (M).** One number for Mazlan's misread or invented-detail rate in testing. One Builder spec/risk still. Say whether the "2.4s / 1.8s" chips in the clips are real latencies.
11. **Caching (S).** `immutable` on fonts and versioned assets.
