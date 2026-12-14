# Engineers panel, round 6 (14 Dec 2026)

**What I did.** I read the brief, the round 5 synthesis and our round 5 report. In the repo I read `git diff 4f455b6..HEAD` for `work.html`, `bio.html`, `index.html`, `llms.txt`, `vercel.json` and `api/work.mjs`. I ran `tests/work-preview.test.mjs`: 8 of 8 pass. I checked the live résumé, which is byte-identical to the repo PDF.

I made my own contact sheets with ffmpeg from the repo MP4s, because the capture's clips/ folder didn't exist yet:
- Builder film every 2 s
- trust clip every 2 s
- ask and spec clips every 2.5 s
- Blackbird film every 2 s
- `agentic-intake`, `mazlan-intake-light` and `evacuation-light`

I also looked at the Builder film poster, the Builder OG card, and the captured folds for the Builder sheet (desktop and phone) and Work (phone). In the prototype I grepped `Mazlan Builder Extended/script.js` for the strings still pending.

All my scripts are in `/private/tmp/claude-501/s/353375163766/scratchpad/eng6/`:
- **`perf.mjs`**: round 5's method. Real Chrome, cold, cache off. Desktop is 1440×900. Phone is 390×844 at DPR 3 with a mobile UA, 4× CPU, 150 ms RTT and 1.6/0.75 Mbps. Laptop is 1440×900 with the same throttling. The window is load + 15 s. Transfer counts encoded bytes for finished responses and decoded bytes for media still streaming.
- **`visit.mjs`**: scrolls 700 px every 1.5 s, unthrottled.
- **`a11y.mjs` and `skip.mjs`**: Tab order, focus, titles, target sizes.
- **curl**: routes, heads and cache headers, plus a ranged GET on 271 href/src/poster/srcset URLs from 5 pages and llms.txt.

One cold run per cell. "Content" means the sheet `<dialog>` is open, the h1 has text, the first paragraph has height, and both fonts pass `document.fonts.check`.

---

## 1. Round over round (our round 5 bugs list)

| # | Round 5 finding | Status | Evidence today |
|---|---|---|---|
| 1 | Builder Intro vs Reflection on Figma | **Fixed** | `work.html:1234`: "The originals were Figma designs and an early coded prototype that engineering built from." `:1329`: "building directly from my prototype instead of referencing a Figma file." The two now agree. |
| 2 | `autoplay` defeats `preload='metadata'` | **Not fixed** | `work.html:2398` sets metadata, then `:2402` sets `video.autoplay = true`. The comment at `:2396` still says "it streams as it plays rather than fetching the whole film on open". Desktop open pulled 7,654 KB of film [7,792]. On an unthrottled phone the film is **playing** (`paused:false`) at top = 819 px with an 844 px viewport, so 25 px of it is showing, and 6,197 KB of film arrived within 8 s. |
| 3 | OG images not cache-busted | **Not fixed** | `og:image` is still `…/images/og/mazlan-builder.png` with no `?v=` (`api/work.mjs:30`). The card is the same 171,193 B as round 5, so it wasn't re-rendered either. It only matters if links were unfurled before 11 Dec. |
| 4 | Deep-link `<title>` and canonical | **Fixed** | The server sends `<title>Mazlan Builder · Brian Studwell</title>` (and the same for each slug) and `rel=canonical` = the www slug URL. The client sets the title on open and restores "Work · Brian Studwell" on close (`:2336`, `:2706`). Canonicals are on `/`, `/work.html` and `/bio.html`. Gap: `/experiments/` and `/experiments/design-system/` have none. |
| 5 | 404s and soft 404s | **Partly fixed** | `/work/nonexistent` and `/work/Mazlan-Builder` now return **404** with noindex, and `/work` and `/bio` return **308** to the .html pages. Still bare `text/plain` 79 B 404s: `/work/` (trailing slash), `/brian.md`, `/robots.txt`, `/favicon.ico`, `/sitemap.xml`. There is no `404.html`. |
| 6 | Cover CTA has no focus ring | **Not fixed** | Tab 8 on `/` is "RECENT WORK" with `outline: none`. My screenshot (`eng6/cover-cta-focus.png`) shows no visible ring. The cause: `vermilion-key.css:10` uses `var(--signal)`, which the cover doesn't define. |
| 7 | Focus lost after closing a deep-linked sheet | **Not fixed** | On `/work/mazlan-builder`, Escape leaves `activeElement` as BODY. Closing a sheet opened from the list returns focus to "Open project" correctly. |
| 8 | Small-label contrast | **Not fixed (not re-measured in full)** | The "Open project" legend computes to 3.68:1 (rgba(245,243,237,.9) on #E05544, 13 px caps). That's under 4.5 for small text; round 5's pixel sample was 3.03. The legend size is a settled call, so this is low. |
| 9 | Every clip preloads metadata on open | **Not fixed** | `work.html:2436`. The phone Builder run streams spec, ask and risk at 161–193 KB each in the first window. |
| 10 | 787 / Wichita in the prototype; "live module" in the upsell | **787 and Wichita fixed; upsell settled** | The film and trust clip show "Larkspur Programme Quality", "ASH-01 Ashby Main" and "ASH-02 Ashby East Campus". `script.js:3568` still says "applied to the live Nonconformance module" (the card is settled). |
| 11 | `mazlan-actions` on the Blackbird wall | **Fixed** | Gone from `data-clips` at `work.html:1006`. |
| 12 | Cover MP3s fetched with Sound off | **Not fixed** | `/` makes 43 requests for 1,194 KB. The two biggest are MP3s (178 KB and 137 KB), from `cover/boom.js:41`. |
| 13 | Throttled-phone CLS 0.236 | **Not fixed** | 0.236 on every Work route; 0.252 with reduced motion. |
| 14 | 60 fps, H.264 only | **Not fixed** | ffprobe: every Builder clip, both films and `agentic-intake` are 60/1 fps. moov is at the front (faststart is fine). |
| 15 | Phone Close key 59×28 | **Partly fixed** | Now 78×36. |
| — | Touch targets (#142) | **Fixed** | The cover hops measure 29×32 but have a `::after` with `inset: -8px -4px` (`index.html:186`), so the target is about 37×48. The wall pause is 30×30 with `inset: -7px`, so 44×44 (`drift-wall.css:73`). |
| — | Skip link (#142) | **Fixed, works** | Work: Tab 1 is "Skip to content" with a ring. Enter → `#main`, and the next Tab lands on the project list. Bio: Enter → `#top`, and the next Tab lands on the first photo. |

**Round 5 "Before Monday" list:**
- 1, Figma sentence: **done.**
- 2, OG `?v=2`: **not done.**

**Round 5 "Recommended":**
- film observer: **not done;**
- per-slug title: **done;**
- `/work` and `/bio` redirects: **done.**

**Score movement:**

| Row | R5 | R6 | Why |
|---|---|---|---|
| Level | Strong Staff; Builder a credible Principal conversation | **Unchanged** | The one integrity hole is closed. Nothing new raises the paper read. |
| Visuals contradicting the copy | 0 in Builder clips | **1** (Blackbird reel, N1) | It was there in round 5 but not caught. The film fix made it visible. |
| Route hygiene | 0 canonicals, soft 200s, `/work` 404 | **Canonicals, per-slug titles, real 404s, redirects** | #142 |
| Builder open, desktop | 11.4–12.6 MB | **13.2 MB** (film 7.65 MB) | Autoplay is unchanged. The rest is clip streaming variance. |
| Builder over a visit | 24.4 MB desktop / 25.4 MB phone | **25.3 / 27.7 MB** | Same cause |

---

## 2. New issues introduced (or exposed) by the changes

**N1. The Blackbird reel still shows the turn-by-turn route the Reflection says was cut (medium, S).**
- `evacuation-light.mp4` is still in the reel (`work.html:1006` `data-clips="… evacuation …"`). Frames 0–10 s show "West stair · 52 m · about 1 min · then to muster point B. Do not use the lifts." over a drawn route on a floor plan.
- The Reflection says: "Turn-by-turn guidance to a muster point … required indoor maps … so we cut those flows."
- The same clip also contradicts itself: the route ends at muster point **B**, and the roll call underneath says **Muster Point A**.
- You fixed exactly this in the film (#144), so a reader who watches both will notice.
- Fix: drop `evacuation` from `data-clips` (1 minute), or re-record it without the route card (M).

**N2. Re-recorded media reuse their old URLs (low–medium, S).**
- Affected: `mazlan-builder-film.mp4`, `-ask`, `-spec`, `-trust`, their posters, `blackbird-film.mp4`, the intake clips and nine wall clips.
- `/images/*` sends `max-age=86400, stale-while-revalidate=604800`.
- Anyone who opened Builder before today's deploy, including recruiters you've already contacted, can get the **787/Wichita** clips from their browser cache until it expires, plus one stale serve after that.
- Groom Lake already does this right (`groom-lake-hero.mp4?v=3`). Add `?v=2` to the re-recorded `src`/`poster`/`data-film` values, and to `og:image` while you're there.

**N3. The Builder film poster and film carry today's date (low, S at the next re-record).** The poster reads "Accepted by Emily Whitfield · 14 December 2026, 11:56 AM". That is two months after the "live since October" claim, and it tells a careful reader the footage was recorded the day he applied. The sheet already says it's a recreation, so this isn't dishonest, but it reads as test residue. Freeze the prototype clock to a date in the build window, or drop the date.

**N4. The film shows engineering the copy never claims (medium for the Anthropic and Cognition loops; copy S).** This is how the film reads; I haven't confirmed it against the prototype logic.
- At 26–28 s the film shows "Applied. 47 of 48 tests pass. The one that fails is one of the four I just wrote", a 48/48 regression suite, and "Tests · NC-CSI-08 to NC-CSI-11" in the change set.
- The copy never says Mazlan writes tests or that a regression suite gates promotion.
- Blast Radius says Brian was overruled on "a robust automated assessment of potential knock-on effects", and "the compromise was … a rougher estimate … based on type of change and first-order relationships."
- An engineer will ask: did agent-written tests and the post-apply check ship, or are they the recreation going beyond what shipped?
- If they shipped, add one clause to Autonomy Thresholds ("…makes it in Build, runs the module's regression suite plus tests it writes for the change, and only then promotes"). If they didn't, cut those frames at the next re-cut. The trust clip's "Own mistakes … submits a report" *is* backed by the copy (`:1305`).

**N5. The unknown-slug 404 sends mixed signals (low, S).**
- The 404 response carries both `noindex` and `rel=canonical` → `/work.html`, which is contradictory.
- The client then `replaceState`s to `/work.html`, so the visitor sees the Work list with no "that project doesn't exist" message.
- Drop the canonical in the 404 branch of `withPreview`, and consider lower-casing the id: `/work/Mazlan-Builder` 404s today, and humans type links.

**N6. The trust clip still says "Applying your change. This can take several minutes."** (`script.js:2475`). This was known. It can wait.

**Verified fine:**
- **Builder clips.** The stepper ends with all five steps ticked after Apply. "Critical safety item affected?" has no stray colon. Fictional names are consistent across the film, trust clip, aria-labels and card.
- **Blackbird intake.** Both `mazlan-intake` and `agentic-intake` give Immediate Actions (Minimize Exposure, Decontaminate, Identify the Worker, Isolate P-204) *before* "I need to see it". The film shows "I'm safe" and the Muster Point A roll call, with no route.
- **Links.** All 271 URLs return 200 or 206, except LinkedIn's bot-block 999.
- **Errors.** 0 console errors, 0 page errors and 0 responses ≥ 400 across 15 perf runs and the a11y runs.

---

## 3. Verdict

**Safe to send today.** The one thing we called blocking in round 5 (the Figma/prototype contradiction) is fixed, and fixed well. Route hygiene went from our weakest area to fine.

What remains:
- **One visual that contradicts the copy:** the evacuation reel clip (N1). It's one word to remove.
- **One partnership question to prepare:** agent-written tests (N4).
- **Hygiene that no hiring manager rejects anyone for:** film autoplay, cache-busting, the cover focus ring.

The résumé's "41% to 17%" against the site's "41% of losses to 3 of 18" is **arithmetically consistent** (3/18 = 16.7%), so an engineer won't read it as a contradiction. The weakness is that the page mixes a rate with a count and gives no n behind the 41%. Align the résumé at its next export; it doesn't block sending.

---

## 4. Per-company reads (each one engineer's read, not company policy)

- **Stripe:** Route work done right: real 404s, canonicals, per-slug titles, with tests. The 26 → 4 baseline period is still interview prep.
- **Anthropic:** The Builder origin story now reads one way. Expect "did Mazlan write tests in production?" (N4). Answer it in a clause on the page.
- **Google:** Canonical and noindex together on the 404 page is a small smell. LCP on a throttled phone is 2.7 s across the board. Good.
- **Microsoft:** The skip link works. Focus still drops to BODY after a deep-link Escape, and the cover CTA has no ring. Those two are what an accessibility-minded reviewer finds first.
- **SpaceX:** Build → Test → UAT → Prod and the 47/48 gate look rigorous. Be ready to say exactly which checks were real.
- **Harvey:** "3 of 18" is honest about a small n. Have the count behind the 41%.
- **Ramp:** 13 MB to open one case study on desktop, 25 MB over a visit. The fix is a one-line change plus an observer. Not a reason to pass.
- **Apple:** Clips are 342×215 on a phone, and the film text is unreadable there. Known, and it can wait.
- **Linear:** `/work` redirects now. `/work/` with a trailing slash still gives a plain-text 404. Small.
- **Cognition:** llms.txt is clean, with absolute links and slug URLs. Agent-written tests would interest us; claim them if they're real.
- **ElevenLabs:** The cover still fetches MP3s with Sound off; it's 315 KB, so it's harmless.

---

## 5. Measurements (one cold run per cell; round 5 in brackets)

| Page | Profile | Content | FCP | LCP (element) | Load | Req | Transfer | CLS |
|---|---|---|---|---|---|---|---|---|
| /work.html | Desktop | 0.43 s [0.27] | 436 ms | 1.34 s span [1.07] | 0.77 s | 88 | 3,038 KB [3,039] | 0 |
| /work.html | Phone | 1.58 s [1.53] | 1.63 s | 2.69 s img [2.79] | 6.01 s | 89 | 3,109 KB† | 0.236 |
| /work/blackbird | Desktop | 0.48 s [0.55] | 352 ms | 0.74 s video [0.77] | 0.71 s | 102 | 11,098 KB [9,046]; film 5,665 KB | 0 |
| /work/blackbird | Phone | 3.57 s [3.90] | 1.61 s | 2.73 s img [2.67] | 13.1 s | 104 | 5,337 KB† | 0.236 |
| /work/groom-lake | Desktop | 0.53 s [0.53] | 716 ms | 0.87 s video [0.80] | 0.82 s | 100 | 11,650 KB [8,608]; film 5,186 KB | 0.031 |
| /work/groom-lake | Phone | 3.64 s [3.89] | 1.61 s | 2.76 s img [2.72] | 22.5 s | 110 | 7,172 KB† | 0.236 |
| **/work/mazlan-builder** | Desktop | 0.55 s [0.59–0.67] | 468 ms | 0.80 s VIDEO [0.85–0.91] | 0.97 s | 101 | **13,158 KB [11,383–12,554]; film 7,654 KB** | 0 |
| **/work/mazlan-builder** | Phone | 3.69 s [3.85–4.32] | 1.62 s | 2.75 s img [2.78] | 18.6 s | 110 | 6,414 KB†; film 1,730 KB streaming | 0.236 |
| /work/mazlan-builder | Laptop throttled | 4.06 s [3.88] | 1.56 s | 10.4 s span.bay__goo [10.47] | 17.8 s | 111 | 6,258 KB† | 0.089 |
| /work/mazlan-builder | Desktop, reduced motion | 0.57 s | 388 ms | 0.68 s | 0.81 s | 80 [80] | 3,672 KB [1,905]‡; film 0 | 0 |
| /work/mazlan-builder | Phone, reduced motion | 3.65 s [3.78] | 1.62 s | 2.72 s | 11.7 s | 78 | 2,345 KB [2,347] | 0.252 |
| / | Desktop / phone | 0.25 / 1.12 s | 264 ms / 1.13 s | 0.37 / 2.32 s [0.45 / 2.33] | 0.41 / 4.72 s | 43 [47] | 1,194 KB [1,195] | 0.015 / 0.004 |
| /bio.html | Desktop / phone | 0.31 / 1.47 s | 396 ms / 1.55 s | 0.40 / 3.50 s [0.59 / 3.45] | 0.45 / 3.49 s | 36 / 30 | 1,394 / 1,005 KB; `tatankagram/head.bin` still 842 KB on desktop | 0 |

† Throttled transfer includes decoded bytes for media still streaming, so it isn't comparable across rounds; the round 5 caveat still applies.
‡ No code change on this path. Chrome fetched 600–700 KB per clip for `preload='metadata'` on this run (risk 711 KB, trust 639 KB). That's buffering variance, and it's the cost of `:2436`.

**Builder over a visit (`visit.mjs`, unthrottled, 700 px every 1.5 s):**

| Point in the visit | Desktop | Phone |
|---|---|---|
| Open + 8 s | 10,189 KB [11,306]; film 6,197 KB | 11,745 KB [11,454]; film 6,197 KB, playing at top 819 px |
| End of sheet | **25,302 KB [24,414]** | **27,659 KB [25,401]** |

46 MP4 requests on desktop and 54 on phone. The repeated URLs are range requests: Chrome makes several per media file. That's not a bug.

**Routes (curl):**

| Route | Result |
|---|---|
| `/work`, `/bio`, `/tinkering` | 308 |
| `/work/{groom-lake,blackbird,mazlan-builder}`, with or without a trailing slash or `?utm` | 200, with their own title, canonical, OG tags and `summary_large_image` |
| `/work/nonexistent`, `/work/Mazlan-Builder` | 404 text/html, noindex, canonical → `/work.html` |
| `/work/`, `/brian.md`, `/robots.txt`, `/favicon.ico`, `/sitemap.xml` | 404 text/plain, 79 B |
| apex host | 308 → www |
| `llms.txt` | 200, `max-age=0, must-revalidate`; the nav `download="brian.md"` works |

**Accessibility and touch:**

| Check | Result |
|---|---|
| Skip link | Works on Work and Bio |
| Deep-link Escape | Focus goes to BODY |
| Sheet opened from the list, then closed | Focus returns to "Open project", with a ring |
| Cover "Recent Work" | No ring |
| Phone Close key | 78×36 |
| Phone clip / film | 342×215 / 342×214 |
| Phone horizontal overflow | 0 |
| Scrubber keys | 38×38 |

---

## 6. Bugs, ranked

1. **Evacuation reel clip shows the cut route, and B against A (medium).** `work.html:1006`; `images/blackbird-screens/clips/evacuation-{light,dark}.mp4`. Reproduce: play `evacuation-light.mp4` from 0 to 10 s.
2. **Film autoplay defeats preload (medium).** `work.html:2398–2402`. Reproduce: open `/work/mazlan-builder` on desktop; 7.65 MB of film within 15 s. On a phone it plays with 25 px showing.
3. **Re-recorded media and OG cards on unversioned URLs (low–medium, time-sensitive).** The `work.html` `src`/`poster`/`data-film` values for the Builder and Blackbird media; `api/work.mjs:30` (`p.image`); the static heads. Reproduce: `curl -I` returns `max-age=86400, stale-while-revalidate=604800` with the same path.
4. **Cover CTA has no focus ring (medium for the Microsoft and Apple loops).** `vermilion-key.css:10`. Reproduce: Tab 8 times on `/`.
5. **Focus lost after a deep-link close (low–medium).** Reproduce: open `/work/mazlan-builder`, press Escape; `document.activeElement` is BODY.
6. **Agent-written tests in the film aren't in the copy (medium, copy).** Film at 26–28 s, against Blast Radius ("I was overruled…").
7. **The 404 page carries both canonical and noindex, with no message; slugs are case-sensitive (low).** `api/work.mjs:44` (the `!p` branch).
8. **`/work/` and the static 404s are plain text; no `404.html` (low).** `vercel.json`.
9. **All clips preload metadata on open (low).** `work.html:2436`.
10. **No canonical on `/experiments/` or `/experiments/design-system/` (low).**
11. **Dated poster and film; "several minutes" in the trust clip (low; prototype).**
12. **Cover MP3 prefetch (low).** `cover/boom.js:41`.
13. **Phone CLS 0.236 (low, unattributed).**
14. **Encoding: 60 fps, H.264 only (low).**
15. **Contrast of "Open project" at 3.68:1 and the light "Problem" label (low; the legend size is settled).**

## 7. Ranked fixes, with effort

1. Remove `evacuation` from the Blackbird `data-clips` (**S**, 1 min). Re-record it without the route later (**M**).
2. Add `?v=2` to every re-recorded `src`/`poster`/`data-film` and to `og:image`/`twitter:image` (**S**, 15 min).
3. Drop `video.autoplay`; let the existing `clips` IntersectionObserver play the film at 40% in view. Set clip `preload` from an observer with `rootMargin: '1500px'` (**S**, 30 min).
4. Add one clause on agent-written tests and the regression gate if they shipped; otherwise trim those film frames (**S** copy / **M** re-cut).
5. Cover ring fallback `var(--signal, #e08a3c)`. On a deep-link close, focus the matching "Open project" key (**S**, 20 min).
6. 404 branch: drop the canonical and show a one-line "No project at that address". Lower-case the id; add a `404.html` (**S**).
7. Add canonicals to the Experiments pages (**S**).
8. At the next re-record: freeze the prototype date, remove "several minutes", export 30 fps plus AV1, add phone crops (**M**).
9. Load cover audio on demand; attribute the CLS (**S–M**).

---

## This week

**Must do (each could change a hiring decision):**
1. **Take `evacuation` off the Blackbird reel (S, 1 min).** It shows the navigation the Reflection says was cut, with the wrong muster point. You fixed this exact thing in the film; the reel undoes it. Evidence: N1.
2. **Decide what the film's "four tests I just wrote" claims (S).** If it shipped, add one clause in Autonomy Thresholds. If not, plan the re-cut. An Anthropic or Cognition engineer will ask. Evidence: N4.
3. **Version the re-recorded media and OG URLs (S, 15 min).** Do this before the next outreach to anyone who already opened a link. Otherwise they may see the 787/Wichita clips you just replaced. Evidence: N2.

**Recommended (about an hour in all, none decisive):** the film observer (#3), the cover ring and the deep-link focus (#5), the 404 cleanup (#6).

**Can wait:**
- the résumé's "41% to 17%" → "to 3 of 18" at its next export;
- encoding and renditions;
- the poster date and "several minutes";
- cover audio;
- CLS;
- contrast polish;
- the Experiments canonicals.

**Interview prep:**
- the count behind the 41%;
- the 26-day baseline period;
- which of the post-apply checks and agent-written tests ran in production.
