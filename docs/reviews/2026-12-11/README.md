# Committee review, round 4: 11 December 2026

Same committee as rounds 1–3: five panels (recruiters, design hiring managers, peer product designers, product managers, engineers), each with a representative from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs. The company "representatives" are simulated reads based on widely known hiring practice, not inside knowledge.

They reviewed the live site on 11 December, after PRs #127–#131:

- the work-in-progress notice removed
- link previews: Open Graph tags on every page, and a function that gives each case study its own title, description and card
- Mazlan Builder's new card outcomes, Team and Time
- Groom Lake's rewritten Theory and "Embedded AI" tag; "Lead Designer" on all three records
- the Work page's phone and elevation polish; the Groom Lake prototype link off the Work page

No video changed since round 3 (git shows no commits to any clip). This was the first round run on this Mac, and the first with the Mazlan Builder prototype source to hand, so the panels could check prototype-side claims in code, not only in the recordings.

Brian will plan today's work from this report, so each panel ended with a "today's list". The full reports sit beside this file; `0-brief.md` is the brief.

---

## The bottom line

**The outside of the site got clearly better. The inside of the case studies didn't move.**

What landed, and all five panels credit it:

- The work-in-progress notice is gone, and the level target reads "Staff or Principal" everywhere it's stated.
- The Builder card now leads with "Change requests reach UAT in 4 days on average, down from 26". The three unbacked claims ("ounce", "40+", "support requests") are gone. Recruiters moved Ramp from maybe to yes on that line alone.
- Every `/work/<slug>` link now unfurls with its own title, description and card. The engineers called the function "how we'd write it: small, tested, cached".
- The phone Work page is now "the most finished surface on the site" (product designers).

What didn't, and it's the same list as round 3:

- **None of the five Builder sentences from round 3's Tier 1 was made.** No line says the clips are from the prototype; Emily is still "Ideagen" applying changes that the copy says only Ideagen engineers can make; The Spec still credits its example to the wrong request; "wasn't feasible" and the Wichita link are unchanged. About an hour of typing.
- **The résumé is byte-identical for the third round running.** It's what ATS and most recruiters read first.
- **The film still preloads in full.** Phone LCP on /work/mazlan-builder is 8.39 s (round 3: 8.40).

**Two new things make the Builder gap more urgent:**

1. **The link previews broadcast it.** The Mazlan card (`images/og/mazlan-builder.png`) shows "Emily Whitfield · Ideagen" in the rail and "787 Programme Quality" in the chat. That card is now the first image of your best study that anyone sees in LinkedIn or Slack.
2. **The prototype's own history dates what the clips show.** The risk review, post-apply check and hazard estimate were built in the prototype on 10 December, and the AE console (Build → Test → UAT → Prod, dependency map) on 24 November (verified below). The sheet says When "February–June 2026" and Status "live with customers since October", with no label on the clips. The design may well predate the code, but a PM who asks "when was this built?" will get "last month" unless the page has already said what the clips are. This turns round 3's "say what the clips are" from good practice into the single most important sentence on the site.

**Level: strong Staff, from all five panels, unchanged.** Builder is still "Principal-shaped". What holds it at Staff hasn't changed: the prototype-versus-shipped line, method clauses for the numbers, an agent-quality number, the 9-designer Claude Code move (on the résumé, not the site), and the résumé.

**Apply?** The recruiters now say yes once today's list is done (about 4–5 hours), with wave 1 on Monday 14 or Tuesday 15 December: Harvey, Microsoft, Ramp, then Stripe once the résumé is rewritten. Lead every outreach with /work/mazlan-builder, but only after its preview card is re-cut.

---

## Scorecard

| Measure | Round 1 (8 Dec) | Round 2 (9 Dec) | Round 3 (10 Dec) | Round 4 (11 Dec) |
|---|---|---|---|---|
| Level read | Staff | Staff | Strong Staff; Builder "Principal-shaped" | **Same** |
| Advancing today (recruiters) | Stripe, Microsoft, Harvey | Same | Same three; Anthropic, Ramp, Cognition warmer | **Stripe, Microsoft, Harvey, Ramp** (Ramp up) |
| Case-study scores (hiring managers) | GL 7.5 · BB 6.5 · MB 7 | GL 7.5 · BB 7.0 · MB 7 | GL 7.5 · BB 7.0 · MB 8.0 | **Unchanged** (the five Builder sentences would take MB to 8.5) |
| Hiring-manager findings fixed | — | 2 fixed, 2 partly, 22 not, 1 regressed (of 27) | 3 fixed, 1 partly, 24 not (of 28) | **6 fixed, 4 partly, 25 not, 0 regressed (of 35)** |
| Claims rated "At risk" (PMs) | 10 of 37 | 13 of 41 | 16 of 48 | **16 of 54** (4 retired, 4 new) |
| Visuals that contradict the text | 2 | 3 | 6 | **7** (the Builder preview card) |
| Link previews | none | none | none | **per-slug cards on all pages** |
| Contrast failures (small labels) | 5 | 5 | 5 | 5, plus the quieter tags (settled; 3.15 dark, 2.95 light) |
| Throttled phone, case study readable | ~3.4 s | 3.37–3.46 s | 3.50–4.07 s | 3.59–3.95 s (one run each) |
| Throttled phone, Builder LCP | — | 2.73 s | 8.40 s | **8.39 s** |
| Builder transfer on open, desktop | — | 2.36 MB | 10.9 MB | 11.6 MB |
| Résumé changed since previous round | — | yes | no | **no** |

---

## Verified before writing this

Panels overstate, so I checked every claim the synthesis leans on, from the source, the live site and frames pulled from the MP4s:

| Finding | Check | Result |
|---|---|---|
| None of the five Builder sentences was made | `work.html:1245`, `:1301`, `:1308` | **Confirmed.** "…the dust inhalation question" (1245); "It wasn't feasible at the time" (1301); "only Ideagen engineers" (1308). No prototype line anywhere in the sheet text. |
| The upsell is still in the film | Frame at 13.5 s of `mazlan-builder-film.mp4` | **Confirmed.** Full-frame "Agentic Configuration · Premium · Let Builder make this change · Talk to us about Agentic Configuration · Not on your plan today". No clip has changed since round 3 (no commits to `images/` clips). |
| The upsell is built into the prototype's customer flow | `mazlan-risk/script.js:160–166` | **Confirmed.** "…so the flow ends on the offer rather than on a change". A trim of the film is still possible; a clean re-record needs the flow changed first. |
| The clip features were built in Nov–Dec | `git log` in `~/Projects/Personal/mazlan-risk`; `script.js:221, 372` | **Confirmed, with a caveat.** Risk review, post-apply check and hazard estimate committed 10 Dec; the application-engineer flow 24 Nov; the aerospace walkthrough the clips build on dates from 24 Aug. Git dates the code, not the design: some of this may have been designed in Feb–June. The fix is the same either way: label the clips. |
| The Builder preview card shows Emily · Ideagen and 787 | Viewed `images/og/mazlan-builder.png` | **Confirmed.** Rail badge "Emily Whitfield · Ideagen"; chat "the notification to 787 Programme Quality". The card's name line is also set in capitals ("BRIAN STUDWELL"), as on the Groom Lake and Blackbird cards. |
| Preview images go through a redirect | `curl -sI https://brianwstudwell.com/images/og/mazlan-builder.png`; `api/work.mjs:8` | **Confirmed.** 308 to www, then 200. `SITE = 'https://brianwstudwell.com'`. Crawlers follow it; it's one hop and a non-canonical og:url. |
| Previews work per slug | curl with a Slackbot UA on `/`, `/work.html`, each slug, `/bio.html` | **Confirmed.** Each slug gets its own og:title and card, with or without a trailing slash. `/work/nonexistent` returns 200 with the Work card; `/work/`, `/bio`, `/brian.md` are 404s. |
| Verdantix is on the card but not the sheet | Text captures | **Confirmed.** In the Work page, Bio and llms.txt; not in `mazlan-builder-desktop.txt`. The sheet's facts still end at Status. |
| "Every claim… comes with citations and links" | `work.html:1293`; grep in the prototype | **Confirmed.** The sentence is there; "cite"/"citation" has 0 matches in the prototype's `script.js` and `builder.html`. |
| Builder Intro says customer admins "change an implementation" | Desktop capture, seg 00 | **Confirmed.** "It lets Ideagen staff and customer administrators change an implementation…" |
| llms.txt contradicts itself on team size | `llms.txt:27`, `:70` | **Confirmed.** "Led a 3-designer team" and "led 2 designers". |
| Award named two ways | `bio.html:187`, `llms.txt:60` | **Confirmed.** "2016 New Product Award" and "2016 Product of the Year". |
| Nexus timing | `work.html:938`, `:967` | **Now consistent.** "Immediately used… over the following months, the foundation for Nexus" and "adopted by four other products right away and became the foundation for Nexus". The hiring managers and PMs are right; the recruiters' "not fixed" is wrong. |
| "Configuration" overruns its column on phones | Playwright in Chrome at 360, 390, 430 px | **Confirmed.** The Builder tagline's last line ends 7.6, 5.5 and 5.2 px past the record's right edge. Groom Lake and Blackbird fit. |
| Film preload | `work.html:2374` | **Confirmed.** `video.preload = 'auto'`. |
| Blackbird preview overstates | `api/work.mjs:18` | **Confirmed.** "Three mobile safety apps unified into one…", against a status of piloted, then paused. |

Not re-checked: the engineers' timing figures (one run per cell, their caveats kept) and every timestamp the panels cite.

---

## What got better (keep all of it)

- **Link previews.** Per-slug cards, descriptions that describe rather than boast, HEAD handled, edge-cached, with tests. Blackbird's card is the template: a real screen, sharp, on its own blurred hero.
- **The Builder card.** 26 → 4 days, ~3 h → ~20 min, Verdantix: speed, effort and outside recognition. The unbacked claims are gone and the Team row matches the sheet.
- **Groom Lake's Theory.** "We weren't losing deals on capability. We were losing in the demo" is the best single copy change this round. It's falsifiable, and 41% → 17% tests it.
- **The phone Work page.** Two-line taglines, the Menu key at the board's height with matched corners, air under the tags, one elevation for every Matte part, the scrubber's keys matched.
- **The WIP notice gone, one level target, no lost routes.**
- **"Lead Designer"** doesn't read as a step down to the hiring managers: it sits under Role, as a project role. Add "sole designer" to the Builder card so nobody asks whom you led there.

---

## Today's list

All five panels' top fives overlap heavily. Merged and ordered by how much each moves the votes, cheapest first within equal weight. "S" is under an hour.

1. **The Builder truth pass (S, about 1 hour).** All five panels put this first or second.
   - One line under Status or atop the Intro: "The clips are recorded from my working prototype, which engineering built from and which I've extended since. Shipped in October: … Still prototype: …" You know the split; the panels can't.
   - Intro: "change an implementation" → "understand an implementation and request changes" (the card's own wording).
   - A lead-in before the trust and hazard clips: "Below, Make Change as Ideagen engineers use it; customers work in Request Change." Change the hazard aria-label's "so Emily applies it" to match.
   - The Spec (`:1245`): credit the edge case to "Extend critical safety item capture to Toulouse and Querétaro".
   - Narrow "wasn't feasible" (`:1301`) to general confidence in its own answers, as against checking a user's claim against the configuration.
   - Cut or narrow "Every claim and recommendation comes with citations and links" (`:1293`).
   - The Wichita sentence in Autonomy Thresholds: "The Wichita miss in the clip above is the kind of thing the rougher estimate lets through; Mazlan's post-apply check is the backstop until the fuller analysis is built."
2. **Builder outcomes, sourced and the same everywhere (S on the site).**
   - Add an Outcome row to the sheet's facts, matching the card.
   - Put Verdantix in 08 Impact, with the report's name ("Verdantix Green Quadrant: EHS Software 2026"), and use one verb everywhere ("highlighted" is the safer one). Check whether Verdantix named Builder or the platform's natural-language configuration.
   - Give 26 → 4 its basis: "across N requests since the October launch, against the six months before". If you don't have N, "all change requests since launch" is still honest.
   - The hiring managers' Principal sentence: the speed came from the spec, not from removing the engineer, since every customer change still goes through one.
3. **The résumé, and llms.txt with it (M, 1–2 hours).**
   - Name the three projects with one metric each: 41% → 17% of losses, 26 → 4 days, "7-person pilot: 7 → 2 min".
   - "Led 2 designers" (and llms.txt line 27), Swift in Tools, "~" and "benchmark" back in the Summary, "to read and request changes", Blackbird "prototyped and piloted" rather than "integrated".
   - One award name across Bio, résumé and llms.txt.
   - llms.txt: drop the Groom Lake prototype link (line 124), make links absolute and add `/work/<slug>` links.
4. **Fix the previews (S, about 1 hour).**
   - Re-cut `og/mazlan-builder.png` from a frame without the rail badge or 787: the hazard card, or the dependency map (the film's poster).
   - Set the card name in sentence case, as on the site card. Re-crop Groom Lake's card so "Line break exposure" isn't cut to "ine".
   - `SITE` → `https://www.brianwstudwell.com` in `api/work.mjs`, and the same in the four static heads.
   - Blackbird description: "A plan and native prototype to unify three mobile safety apps, with an agent that shows its work."
5. **The claims-match and one-line pass (S, about 45 minutes).**
   - Groom Lake "Live" → "Opt-in beta since mid-October" in the facts, llms.txt and, if you'll allow it, the split-flap.
   - One Blackbird status everywhere: facts, Outcomes, llms.txt, résumé and preview (you said the work is ongoing; the page says paused and stalled).
   - "(7-person pilot)" on the Blackbird card; "in the beta" on Groom Lake's 7 → 3; cut "complete" from the JTBD sentence; "NextGen" out of the film caption.
   - `preload = 'metadata'` at `work.html:2374` (`'none'` under reduced motion), and drop `mazlan-actions` at `:999`.
   - A one-line sign-off at the end of each sheet and the Work page on phones: "Hiring for Staff or Principal? Email · Résumé".

That's about 4–5 hours, all S except the résumé.

### Next (this week, M)

- **Trim the upsell out of the film now** (about a second at 0:13.5; S with ffmpeg). Then change the prototype's customer flow so it doesn't end on the offer, and **re-record the Builder clips once**: Priya applies and Emily is the customer, Build rather than "the live module", a fictional OEM instead of 787, the stepper advances, one theme through the film. The product designers list the prototype string edits with line numbers in `3-product-designers.md`.
- **Crop and trim** the Builder clips for legibility (UI text is about 7–9 px on desktop, about 3 px on phones), and give phones their own crops.
- **Route and preview hygiene:** per-slug `<title>` and `rel=canonical`, a 404 for unknown slugs, redirects for `/work`, `/bio`, `/brian.md` (engineers' list).
- **Caps.** The new cards added capitals; the site still has 9 `text-transform: uppercase` rules in `work.html`. DESIGN.md bans them in headings, labels and card meta; the Matte keys and legends are the open question to rule on.
- **Phone tagline fit:** cap `--title-px` so "Configuration" stays inside its column (`work.html:644`).
- **Blackbird:** the intake re-record (first aid before the photo) before any Anthropic loop; the JTBD "TBC" image.

---

## Where the panels disagree

- **Nexus timing.** The recruiters marked it not fixed; the hiring managers and PMs fixed. The source agrees with the latter (see Verified).
- **The quieter tags.** Settled, and no panel asked to reverse it. The engineers note the light theme measures 2.95:1, under even the 3:1 large-text floor; lifting light to 3:1 costs nothing visible.
- **The Open project arrow on phones.** The product designers read the new glyph (Lucide's arrow-big-up-dash) as Shift or upload, and would use a plain up arrow. Nobody else raised it.
- **The tab title on deep links.** Left as "Work · Brian Studwell" on purpose (a closed sheet's name would linger in the tab). The engineers would set it per slug for search and reset it on close; the recruiters call the current call fine.
- **Which study leads.** Unchanged from round 3: Builder for Anthropic, Cognition, Harvey, Microsoft, Ramp; Groom Lake for Stripe and Google once its deal counts are on the page.

---

## New interview questions this round

1. *(PMs)* The prototype in your clips has parts built in November and December; the project ran February–June. What in the clips existed in June, and what shipped in October?
2. 26 days to 4: how many requests, over what window, from which system? Does it include specs raised through Request Change?
3. Did Verdantix evaluate Builder hands-on, or the platform? What exactly does the report say?
4. Your Groom Lake Theory says buyers would come back. Did win rate or the number of lost deals move, or only the mix of reasons among losses?
5. Builder's Theory is customer self-service. How many customer admins have used it, and how many specs have they raised?
6. Blackbird: paused, stalled or ongoing? Who owns it today?
7. *(Hiring managers)* You ended in June and it launched in October. Who designed the launch?
8. *(Engineers)* The copy says every claim comes with citations. Where are they?

For 1, 4, 6 and 8, a sentence on the page beats a good answer in the room.

---

## Method and limits

- **Capture.** One Playwright capture of the live site in real Chrome on 11 December: 181 screenshots, the text of every page on desktop and phone, and contact sheets for all 42 site videos. Everything is in the session scratchpad, not the repo.
- **Panels.** Five read-only panel agents, each with the round 3 synthesis and its own round 3 report. Each said what it looked at. None reported running git.
- **Engineer measurements.** One cold run per cell. Round 3's scripts lived on the other Mac, so the method was rebuilt from `docs/reviews/2026-12-10/5-engineers.md`; total blocking time isn't comparable across rounds and isn't compared. Not measured: Safari, iOS, Firefox, real unfurls inside Slack or LinkedIn (the markup crawlers receive was checked, not the rendered previews).
- **Prototype.** Read for the first time this round, from `~/Projects/Personal/Mazlan Builder Extended` and `mazlan-risk`. Git dates code, not design work.
- **What I checked.** The table in "Verified before writing this". I didn't re-pull every timestamp the panels cite.
- **The company reads** are simulated from widely known hiring practice.
