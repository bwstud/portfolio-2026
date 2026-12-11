# Committee review, round 5: 11 December 2026 (afternoon)

Same committee as rounds 1–4: five panels (recruiters, design hiring managers, peer product designers, product managers, engineers), each with a representative from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs. The company "representatives" are simulated reads based on widely known hiring practice, not inside knowledge.

They reviewed the live site later on 11 December, after PRs #132–#136:

- the Builder truth pass: a line saying the clips are a recreation built in code; "understand an implementation and request changes"; a Make Change / Request Change lead-in; The Spec credited to the right request; "wasn't feasible" narrowed; "Claims can be traced back to the logic…"
- re-recorded Builder clips: Emily (Aerostar) asks, Priya (Ideagen) applies in Build, a second engineer above the threshold
- an Outcome row on the Builder sheet, Verdantix in Impact, and 26 → 4 "across 47 requests from July to October"
- résumé v1.5: named projects with a metric each, the award, team size, Swift, Blackbird "prototyped and piloted"
- link previews re-cut (the hazard frame for Builder, sentence case, Groom Lake re-cropped) and moved to www
- llms.txt cleaned up (absolute links, per-project links, no prototype link)
- the film's preload lowered; a "Hiring? Email • Resume" line at the end of each sheet
- statuses: Groom Lake "Live with select customers", Blackbird paused everywhere but the split-flap, "7-person pilot"

This round was weighted towards one question: is Brian ready to apply on Monday 14 December? Each panel ended with a "Before Monday" list limited to what would change a hiring decision. The full reports sit beside this file; `0-brief.md` is the brief.

---

## The bottom line

**Ready to apply on Monday. All five panels say so, each after one sentence is fixed.**

Round 4's list landed almost in full. The truth pass that sat untouched for two rounds is done, and the panels checked it in the copy, the re-recorded clips, the prototype source and the preview card: they now agree. Every panel singles out the hazard clip as the best piece of evidence on the site. The résumé is rewritten. The claims match across card, sheet, résumé, llms.txt and previews, with two small exceptions below.

**The one must-do, raised independently by all five panels:** the new recreation line contradicts the Reflection on the same page.

- Intro (`work.html:1231`): "The original designs were created in Figma, so I rebuilt what shipped to show it in action."
- Reflection (`:1328`): "it was the first project where the dev team I worked with was building directly from my prototype instead of referencing a Figma file."

A reader gets two origin stories and will ask which is true, and why a coded prototype needed recreating. Only you know the answer; one clause in the Intro fixes it, for example "The originals were Figma designs and an early coded prototype that engineering built from. Both stay with Ideagen, so I rebuilt what shipped in code to show it in action." About 5–10 minutes.

**Level: strong Staff, from all five panels.** Builder now reads as a credible Principal-level conversation, because what the copy says and what the clips show finally match. What still holds the paper read at Staff: an agent-quality number, deal counts behind 41% → 17%, the period behind the 26-day baseline, the 9-designer Claude Code move (on the résumé, not the site), and length.

**Apply order (recruiters):** Monday 14: Harvey, Ramp, Microsoft, Stripe. Wednesday–Thursday: Anthropic, Cognition. First week of January: Google, Linear, ElevenLabs. Hold Apple and SpaceX until you have an on-site or relocation answer. Lead every outreach with `/work/mazlan-builder`.

---

## Scorecard

| Measure | Round 1 (8 Dec) | Round 2 (9 Dec) | Round 3 (10 Dec) | Round 4 (11 Dec am) | Round 5 (11 Dec pm) |
|---|---|---|---|---|---|
| Level read | Staff | Staff | Strong Staff; Builder "Principal-shaped" | Same | **Strong Staff; Builder a credible Principal conversation** |
| Advancing (recruiters) | Stripe, Microsoft, Harvey | Same | Same three | + Ramp | **+ Anthropic** (5) |
| Case-study scores (hiring managers) | GL 7.5 · BB 6.5 · MB 7 | GL 7.5 · BB 7.0 · MB 7 | GL 7.5 · BB 7.0 · MB 8.0 | Unchanged | **GL 7.5 · BB 7.0 · MB 8.5** |
| Hiring-manager findings (of their round 4 list of 35) | — | — | — | 6 fixed, 4 partly, 25 not | **16 fixed, 5 partly, 12 not, 1 regressed, 1 settled** |
| Claims rated "At risk" (PMs) | 10 of 37 | 13 of 41 | 16 of 48 | 16 of 54 | **6 of 59** (4 are 5-minute copy fixes) |
| Visuals that contradict the text | 2 | 3 | 6 | 7 | **2** (both in Blackbird) |
| Link previews | none | none | none | per-slug cards | **re-cut, www, no redirect** |
| Contrast failures (small labels) | 5 | 5 | 5 | 5 + tags | **4; tags now 3.14 dark, 3.08 light** |
| Throttled phone, case study readable | ~3.4 s | 3.37–3.46 s | 3.50–4.07 s | 3.59–3.95 s | 3.85–4.32 s (one run each; noise) |
| Throttled phone, Builder LCP | — | 2.73 s | 8.40 s | 8.39 s | **2.78 s** |
| Builder transfer on open, desktop | — | 2.36 MB | 10.9 MB | 11.6 MB | 11.4–12.6 MB (autoplay, see below) |
| Résumé changed since previous round | — | yes | no | no | **yes (v1.5)** |

The phone LCP gain comes mostly from the Outcome row pushing the film below the fold, not from the preload change (engineers). The engineers also found that round 4's throttled transfer figures over-counted streaming media, so throttled transfer isn't compared across rounds.

---

## Verified before writing this

| Finding | Check | Result |
|---|---|---|
| Intro and Reflection contradict on Figma versus code | grep `work.html` | **Confirmed.** `:1231` "The original designs were created in Figma…"; `:1328` "…building directly from my prototype instead of referencing a Figma file." |
| llms.txt still says "opened configuration to customer administrators" | grep `llms.txt` | **Confirmed**, line 29. The résumé says "allowed customers to answer their own configuration questions". |
| `preload='metadata'` is undone by autoplay | `work.html:2388–2391` | **Confirmed in code.** `preload` is set, then `video.autoplay = true` unless reduced motion. The engineers measured 7.79 MB of film on desktop open; I didn't re-measure. The code comment at `:2386` says it streams as it plays, which isn't what happens. |
| Groom Lake desktop capture showed "Live" | `curl` of the live Work page | **Stale capture, not a site problem.** Live HTML reads "Live with select customers". The desktop captures were taken before PR #136 reached the CDN. Four panels flagged it; no action needed. |
| The Builder section index is cut off at 1440×900 | Viewed `mazlan-builder-desktop-fold.png` | **Confirmed.** The new Outcome row pushes the index down to 01 Intro, 02 Monaco and a fading 03 The Spec. |
| The film switches theme three times | Mean luminance of frames at 2, 8, 14 and 22 s | **Confirmed.** 238, 14, 236, 16: light, dark, light, dark. |
| Groom Lake Impact heading, "because", "Cut incident reporting", sessions +20% | grep `work.html` | **Confirmed.** `:967` "Fewer deals lost…"; `:970` "sessions per week rose 20%"; `:1116` "Workers trusted Mazlan because they could see its reasoning:"; `:1178` "Cut incident reporting from 7 minutes to 2 in the pilot". |
| "man-hours" and "6 years" | grep | **Confirmed.** `work.html:1197` "By man-hours spent"; `bio.html:183` "I've been here for 6 years". |
| Prototype's Request Change says nothing is sent | grep `mazlan-risk/script.js` | **Confirmed**, line 802: "Nothing has been sent anywhere in Request Change mode… hand it to a Nonconformance module administrator." Only matters if you demo that path live. |
| "787" still in the prototype | grep | **Confirmed**, 22 occurrences in `script.js`. On screen in the film and trust clip; low risk. |
| `mazlan-actions` still on the Blackbird wall | grep | **Confirmed**, `work.html:1003`. |
| OG images keep their old URLs | `curl` with a Slackbot UA | **Confirmed.** `og:image` is `…/images/og/mazlan-builder.png`, the same name as before the re-cut. Whether LinkedIn still holds the old card depends on whether anyone shared the link before today. |
| Unknown slugs return 200 | `curl /work/nonexistent` | **Confirmed**, 200. |

Not re-checked: the engineers' timing and transfer figures, the poster date stamp and the "?:" label the product designers describe, and every clip timestamp the panels cite.

---

## What got better (keep all of it)

- **The Builder truth pass.** The recreation line, the Make Change / Request Change lead-in, Emily asking and Priya applying in Build, the second-engineer gate, "Claims can be traced back to the logic…". The hiring managers call the match between copy and clips "the evidence a Principal panel probes, and it now holds up".
- **The hazard clip.** All five panels name it: 20 s, two renames with different blast radii, close-ups at the decisions, "I can't apply it, even with your rights". The product designers want the other clips re-cut on its model.
- **Builder outcomes.** One Verdantix wording everywhere, worded to survive someone holding the report. n = 47 and a window on 26 → 4. The PMs moved Verdantix to Solid.
- **The résumé.** Named projects, one honest metric each, hedges in the right places, ATS-friendly.
- **Link previews.** The Builder card is now the thesis in one glance: the red High meter and "Goes to a second engineer for review".
- **Blackbird's claim hygiene.** One status, a 7-person pilot, "a direction, not proof". The PMs call the last "exemplary".
- **The sign-off.** "Quiet, sentence case, in the right place" (product designers).

---

## Before Monday

Only what a panel said could change a hiring decision. All S.

1. **Reconcile the Intro and Reflection on Figma versus code** (`work.html:1231`, `:1328`). All five panels. 5–10 minutes, and only you can write it.
2. **llms.txt Experience bullet:** "opened configuration to customer administrators" → the résumé's "allowed customers to answer their own configuration questions and request changes in plain language". Recruiters, hiring managers, PMs. 2 minutes.
3. **Cache-bust the preview images** (`?v=2` on `og:image` and `twitter:image` in `api/work.mjs` and the four static heads), then re-scrape `/work/mazlan-builder` in LinkedIn Post Inspector before the first outreach. Engineers. 15 minutes. Skip if nobody unfurled a link before today.
4. **Three one-line overclaims** (PMs; the other panels didn't raise them):
   - Groom Lake Impact heading `:967`: "Fewer deals lost" → "Lost less often on UX", plus "(from Sales' closed-lost reasons)".
   - Blackbird `:1116`: "Workers trusted Mazlan because they could see its reasoning:" → "Workers could see its reasoning:".
   - Blackbird `:1178`: "Cut incident reporting from 7 minutes to 2 in the pilot" → "In the pilot, incidents took 2 minutes instead of 7".

About 30–40 minutes in all.

**While you're in there (a minute each):** "man-hours" → "hours" (`:1197`); Bio "6 years" → "nearly 7" (if true); "sole designer" on the Builder card's Role (the sheet already has it).

**Not site edits, but have them ready:** the period and source behind the 26-day baseline, and how many of the 47 requests came after the October launch; when the Verdantix report was published relative to launch; a one-line "why now".

### This week (S–M)

- **The film:** drop `autoplay` and play it from the clips' IntersectionObserver, keeping `preload='metadata'`; set the other clips' preload from the observer with a `rootMargin` (engineers, about 30 minutes).
- **The sheet's section index:** keep the active section in view in the side column, or shorten the side Outcome to one line (product designers).
- **Route hygiene:** per-slug `<title>` and canonical, 404 for unknown slugs, redirects for `/work` and `/bio` (engineers).
- **Groom Lake card Theory:** use llms.txt's ending ("win those deals back without making loyal users relearn it"); narrow Builder's card Theory to "self-service understanding and requests" (hiring managers).
- **The "speed came from the spec" sentence** in Builder's Impact (hiring managers' Principal line).
- **Split-flap:** Blackbird PILOT → PAUSED, in the lab.
- `mazlan-actions` off the wall; cut "sessions per week rose 20%".

### Next re-record (M)

- Prototype strings: "787 Programme Quality" → a made-up programme, "Critical safety item affected?:", "Finalize specification" with the stepper advancing, Artifacts/Artefacts, the Request Change message at `script.js:802`, the poster's date stamp.
- The film in one theme, ending on Path to Prod; close-ups for the risk, ask and spec clips; the trust clip ending in close-up on the alert.
- The Blackbird intake (first aid before the photo) before any Anthropic hiring-manager loop.
- Phone crops; 30 fps exports.

---

## Where the panels disagree

- **How much is "Before Monday".** Recruiters and engineers: two items. Hiring managers: three. PMs: five, including the three overclaims. Product designers: the section index, which nobody else called blocking. I've kept the PM lines in the Monday list because each is a single sentence and a PM interviewer would catch them; the index is in "this week".
- **Caps.** The product designers ruled: keep capitals on Matte keys and instrument legends (printed legends on hardware), move reading surfaces (facts labels, section kickers, tags, captions) to sentence case. Nobody else ruled. Your call; it can wait until after Monday.
- **The film's weight.** Engineers rank it second; the recruiters and hiring managers list it under "can wait". No panel says it would decide an offer.
- **The 26-day baseline.** Every panel wants its period. The PMs and hiring managers would add it to the page if you know it; the recruiters say interview prep is enough.

---

## New interview questions this round

1. Your Intro says the originals were Figma designs; your Reflection says engineering built from your prototype. Which was it? (After the fix, your answer should match the page word for word.)
2. What period is the 26-day baseline from, mean or median, and how many of the 47 requests came from customers after launch?
3. When was the 2026 Green Quadrant published relative to the October launch, and did Verdantix see Builder hands-on?
4. "Allowed customers to answer their own configuration questions": how many customer admins have used Ask since October?
5. How often is a Mazlan spec materially edited after review, or an applied change reverted? If you don't track it, what would you instrument first?
6. Why did the trust clip's routing-and-notification change sit below the threshold while a rename didn't? (Engineers.)
7. You ended in June and it launched in October. Who designed through launch?

For 1 and 2, a sentence on the page beats an answer in the room.

---

## Method and limits

- **Capture.** One Playwright capture of the live site in real Chrome: 183 screenshots, the text of every page on desktop and phone, and contact sheets for all 42 site videos. Some desktop captures were taken before PR #136 reached the CDN; the panels noticed and graded from the phone captures and the source. Everything is in the session scratchpad, not the repo.
- **Panels.** Five read-only panel agents, each with the round 4 synthesis and its own round 4 report. Each said what it looked at. One hiring-manager call to the prototype's `git log` was blocked; nothing depended on it.
- **Engineer measurements.** One cold run per cell. Throttled transfer now counts decoded bytes for streaming media, so it isn't comparable with round 4. Not measured: Safari, iOS, Firefox, real unfurls inside Slack or LinkedIn.
- **What I checked.** The table in "Verified before writing this".
- **The company reads** are simulated from widely known hiring practice.
