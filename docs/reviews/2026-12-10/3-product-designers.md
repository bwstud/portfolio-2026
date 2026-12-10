# Peer product designer panel, round 3 (10 Dec): craft review

**What I looked at.** I read the brief, the round 2 synthesis and our round 2 report, and the full Mazlan Builder sheet text. I looked at these desktop segments of the Mazlan Builder sheet at full size: 00–07, 09, 12, 13 and 15. I did not open 08, 10, 11, 14, 16, 17 or 18 individually. I saw all 28 phone segments as two tiled contact sheets, plus phone-01 at full size. I looked at all six Mazlan Builder contact sheets (film, ask, spec, risk, trust, hazard) and all six Builder posters straight from `images/`. To check readability and claims, I pulled about a dozen full-resolution frames with ffmpeg into `/private/tmp/claude-501/s/423568886051/scratchpad/pd3/`.

On Blackbird I re-checked all five clip posters from the repo, the agentic-intake contact sheet, and seg-blackbird-desktop-02 and -11. In source I read `work.html` (the Builder sheet, the clip markup, the clip observer at about lines 2328–2353, and the uppercase rules) and DESIGN.md's caption rules.

**What I didn't do.**
- No sound, no real phone, no contrast measurement.
- I didn't re-open Groom Lake's clips or segments. Groom Lake items below are checked from text and source only.
- I estimated px sizes from the 1440×900 screenshots; I didn't measure them in DOM.
- I ran one `git log --oneline` by mistake, against the brief's no-git rule. It is read-only and changed nothing. I edited no files.

---

## Round-over-round (our round 2 findings and open round 1 Tier 1 items)

| # | Finding | Status | Evidence |
|---|---|---|---|
| 1 | Blackbird posters all the same Home screen | **Fixed** | The five posters are now Home, Workflow "Step 2 of 5", Recommended Actions with "Choose another form", "I Got That Wrong", and "Offline · 2 waiting to send / Saved on This Phone" |
| 2 | Clips held for play | **Fixed, but inconsistent** | Every clip now autoplays at 40% visibility (`work.html:2350`). Blackbird clips have no `loop`, so they play once and rest at the end. Groom Lake and Builder clips keep `muted loop`, so `ended` never fires and they loop forever. The three studies now behave differently. |
| 3 | Mazlan Builder shows no Builder UI | **Fixed** | A 30 s film plus five clips (spec, ask, risk, trust, hazard), about 3 min in all, each poster a decisive frame |
| 4 | Photo asked for before first aid (intake clip, hero film) | **Not fixed** | agentic-intake sheet, about 0:22–0:27: "I need to see it… Before I tell you what this is, I need to see the pump" comes before Immediate Actions |
| 5 | Hero film shows the turn-by-turn route that was cut | **Not fixed** (not re-pulled; the brief lists no film change) | The caption is still "Highlights from the NextGen EHS Mobile app." (`work.html:943`) |
| 6 | Old `mazlan-actions` clip still on the Work page wall | **Not fixed** | `work.html:945` `data-clips` still lists `mazlan-actions` |
| 7 | JTBD document and focus-areas map lead The Map | **Not fixed** | seg-blackbird-desktop-02: "TBC — to confirm before final submission" and the dotted grammar underline under "at the moment" are still there |
| 8 | Devices about 228px on desktop, 88px on phone; 360×782 sources | **Not fixed** | seg-11 shows the device at about 228px; clips/INDEX.txt still lists 360×782 |
| 9 | Intro line inverted | **Fixed** | "The whole is greater than the sum of its parts." (`work.html:969`) |
| 10 | Product named four ways | **Partly fixed** | The focus caption is now "Ideagen EHSQ Enterprise Mobile app", but the hero caption still says "NextGen EHS Mobile app" |
| 11 | Captions in tracked capitals | **Not fixed** | `work.html:456, 488` `text-transform: uppercase`. seg-02 shows "AN EXAMPLE JOB, AS MAPPED FROM WORKFORCE SAFETY." |
| 12 | Captions don't match (missing full stops, "New Screens") | **Not fixed** | `work.html:1015–1037` |
| 13 | Prototype continuity (Title Case chat headings, "Simulate Scan", Okafor/Torres) | **Not fixed** (headings checked) | The posters show "I Got That Wrong", "How Do You Want to Fix It?", "Saved on This Phone" |
| 14 | Contents list clipped | **Fixed on Builder, not on Blackbird** | Builder shows all of 01–09 (seg-00). Blackbird still ends at a faded "04 Field Agents" (seg-11) |
| 15 | WIP modal | **Not fixed** | work-desktop.txt opens on "Work in progress… GO BOLDLY" |
| 16 | Metric and status mismatches | **Not fixed** | The Work card still has "without losing an ounce of capability", "40+ customers live", "declining week over week" (work-desktop-after-wip.txt:87–89) |
| 17 | MIT Media Lab citation unhedged | **Not fixed** | mazlan-builder-desktop.txt:303 |
| 18 | Duplicate Groom Lake pull quote | **Not fixed** | "AI assists when called on" appears 2 times |
| 19 | Experiments order | **Not fixed** | Wicker Portrait is still first |
| 20 | Caps across the site | **Not fixed** | Nav "WORK BIO EXPERIMENTS LINKEDIN EMAIL BRIAN.MD", "CLOSE", "GO BOLDLY", the cover's "RECENT WORK", every sheet's facts labels and "01 INTRO" heads (`work.html:65, 73, 390, 394, 398, 427, 509`; `index.html:84, 162`; `bio.html:54`) |

**Score movement.**
- Builder UI frames in its sheet went from 0 to 6 clips. That's the biggest single move in three rounds.
- Visuals contradicting the text: round 2 had 1 firm, 1 soft, and the old poster. Today all three Blackbird ones are still open, and Builder adds 3 new ones (below).
- Level: still **Staff**, but the Principal case is now visibly closer. Builder now *shows* judgment gates, recorded risk decisions and self-reported error, which is Principal-shaped evidence. What holds it at Staff is presentation: legibility, contradictions, caps, and claims that don't match across surfaces.

---

## New issues introduced this round

1. **The Spec's worked example contradicts its own clip.** The copy says the edge case "Records raised before this change and edited after it must not fire a notification" came from "Add an alert to the regional safety lead… dust inhalation question". The spec clip shows that exact edge case at about 0:31 (frame `spec-31.5.png`), but in a spec for "Extend critical safety item capture to Toulouse and Querétaro". A careful reader sees the clip disprove the sentence above it.
   - **Fix:** rewrite the example to the clip's request: "…That rule came from the plain-language request 'Extend critical safety item capture to Toulouse and Querétaro.'"
2. **What shipped versus what the clips show.**
   - The copy says that in v1 "the agent wouldn't be allowed to change anything", and that "we built towards a day when AI would be allowed to make the change itself".
   - Yet the trust and hazard clips show Emily pressing **Apply change**, and the film shows "Build · Applied by Mazlan".
   - Autonomy Thresholds then says Mazlan "applies it once someone with rights approves". So a reader can't tell whether apply-on-approval is live (Status: "live with customers since October 2026") or prototype.
   - **Fix:** one sentence in 07, such as: "What's live today is Request Change; the apply path in these clips is the prototype for Make Change, used by Ideagen engineers."
3. **Emily's role changes from clip to clip.**
   - Her account badge reads "Emily Whitfield · Ideagen" in every clip.
   - In the hazard clip Mazlan says "I can't apply it, even with your rights", so she has rights.
   - In the film, "UAT · Waiting on Emily · Customer sign-off", so she's the customer.
   - The copy says only Ideagen engineers have Make Change.
   - **Fix:** in the Swift-less web prototype this is a data edit. Give Emily her customer org (e.g. "Aerostar Structures"), and keep Priya Raman as the Ideagen engineer who applies changes.
4. **The trust clip applies straight to the live module; the film runs Build → Test → UAT → Prod.**
   - The trust clip's 0:25 frame reads "Checked the change on the live module… in the 2 minutes since the change went live".
   - Two pipelines for one product. For a reviewer from SpaceX or Stripe, "an admin applies to production from chat" is exactly what the case study says Builder prevents.
   - **Fix:** re-word the prototype copy to "Checked the change in Build" and "since it reached Build", or label the trust clip a Build environment.
5. **Builder's phone presentation shrinks the whole desktop window.** On a 390px phone, each 1512px recording draws about 345px wide (seg-mazlan-builder-phone-01, -07, -11). In-app body text lands at about 3px. That breaks DESIGN.md's "On a phone… don't shrink the whole desktop panel to make it fit", the same rule we cited for Blackbird.
6. **Desktop legibility.**
   - The 1512×950 recordings play at about 863px, a 0.57× scale. The chat body, the spec panel and the sidebar render at roughly 7–8px (seg-04, -09).
   - Only the trust and hazard clips' close-ups (seg-12: about 15px) are readable without full screen.
   - The risk clip is the densest and has no close-up at all.
7. **The snapshot appears three times, and out of order.** "Show me how the Nonconformance module is configured today" opens the film (0:00–0:05), is the first frame of the *spec* clip (seg-04 shows it at 0:01), and is the subject of the *ask* clip one section later. So The Spec section opens on Learning the System's content.
   - **Fix:** trim the spec clip to start on the typed request (about 0:02.5).
8. **Unmarked jumps in the film.** It switches from light to dark mode at about 0:04, and from Emily to Priya at about 0:20, with no cue. All five sheet clips are light, so the film looks like a different product. Without a caption, nobody will catch the hand-off, which is the film's whole point ("One document carries intent from the person who noticed the problem to the person who fixes it").
9. **Copy inside the prototype contradicts itself.**
   - "This usually takes around 30 seconds" sits beside "Applying your change. This can take several minutes." (trust 0:21).
   - The panel stepper stays on "3 Generating specification" after v1 is saved (spec 0:29–0:31), and the stepper persists above the Incident Report.
   - The sidebar says "Artifacts", but the page title says "Artefacts".
   - Title Case leaks in: "Finalize Specification", "Add and Remove Fields", "Modify Roles and Permissions", "Specification: Extend Critical Safety Item Capture…".
   - Straight quotes appear in '"Critical safety item affected?"'.
10. **The three studies' films are inconsistent.** Groom Lake and Blackbird films carry `data-film-caption`; Builder's has none (`work.html:1149`). Blackbird clips have captions; Builder's don't. Blackbird plays once; the others loop.

---

## Panel verdict

Mazlan Builder went from the portfolio's emptiest case study to its most convincing piece of agent-UX evidence. Its clips show a spec built from guided questions, risks written as consequences with recorded decisions, a correction kept as a reviewable assumption, a hazard meter that routes a rename to an engineer, and Mazlan catching its own scoping error, apologising and filing MZ-0417. But at the size they play, the clips are unreadable except in the close-ups, and three of them now contradict the copy (the edge-case example, live versus prototype apply, and Emily's role), which is exactly the kind of inconsistency this audience screens for. Fix those contradictions, recut for legibility, and finish the site-wide caps pass, and Builder becomes the case study that carries a Principal conversation.

---

## Per-company reads (each one panelist's read, not a claim about how the company hires)

- **Stripe:** The risk clip is the artefact they'd want: three risks, three different decision types, each saved with a name and a version (v5, Compare). They'd flag the trust clip applying to "the live module" against the film's Build/Test/UAT pipeline as an audit-trail inconsistency. Work-card claims are unchanged.
- **Anthropic:** MZ-0417 ("I made a mistake in the change I just applied… when a name matches more than one record, I'll list the matches and ask you") is calibrated trust shown, not described. They'd press on the Blackbird photo-before-first-aid turn, which is still there, and on the unhedged MIT citation.
- **Google:** Placement is right: each clip sits after the paragraph it illustrates. Legibility at 0.57× and 0.23× is wrong. They'd ask for close-ups or crops, and for the caps captions to go.
- **Microsoft:** The dependency map (CFG-2187, "Reaches · 6 dependents", "Missing", "Out of date" legend) and the Jira hand-off are real enterprise craft. Both live only in the film, unexplained in the copy.
- **SpaceX:** The hazard clip is the strongest single argument. A rename touching 4 rules goes red with "Goes to an Ideagen engineer for review". Then they'd see an admin hit Apply change on the live module in the trust clip. Reconcile those.
- **Harvey:** The copy says "Every claim and recommendation comes with citations and links." No Builder clip shows a citation. Show one link from a claim to the module definition.
- **Ramp:** About 3 minutes of looping video in one sheet, at 15–38 s each. Autoplay fixes the play-button problem, but the ask clip spends about 10 s on dense notification text nobody can read at that size. Cut it to the snapshot and the diagram.
- **Apple:** The drawn pointer is calm and well placed. The light-to-dark switch in the film, the unreadable phone cut, and Title Case in the UI ("Finalize Specification") are polish misses. And the site-wide all-caps mono is against his own rule.
- **Linear:** The Builder contents list now fits and tracks; Blackbird's still clips at 04. They'd like the three-pane layout and the stepper, and dislike the stepper stalling at step 3.
- **Cognition:** "Plan together" is shown well: clarifying questions with Suggested answers, and "Checked what you told me against the configuration". They'd want one beat where the agent's plan is wrong and the human corrects it. The heat-illness assumption is close, so put it on a still.
- **ElevenLabs:** No voice in Builder, which is fine. The mic glyph in every composer is never used, also fine. Unchanged otherwise.

---

## Mazlan Builder, clip by clip (timestamps from the 2.5 s contact sheets)

**Film (30 s, 1600×1000; poster: dependency map, good).**
- 0:00 light Home, "Hi Emily", typing.
- 0:02.5 snapshot (light).
- 0:05 switches to dark, with a close-up on the snapshot reply.
- 0:07.5 "Which sites should capture critical safety items?" with Suggested.
- 0:10 requirements.
- 0:12.5 spec summary close-up with chips ("2 existing fields, wider scope · 3 sites · New recipient").
- 0:15 full spec.
- 0:17.5 dependency map.
- 0:20 change set, "Make the change in Build".
- 0:22.5 "Applied. 47 of 48 tests pass", with NC-CSI-11 expected/actual.
- 0:25 regression 48/48 and path to Prod.
- 0:27.5 Jira "Ready for UAT", Priya Raman.

The film is dense, real and well-paced; the close-ups land. Problems:
- The theme flip.
- The unmarked Emily-to-Priya hand-off.
- Its best content (tests, environments, Jira) is never named in the copy.
- On phone it draws at 345px.

**Fix:**
- Record it all in one theme.
- Add a film caption like Groom Lake and Blackbird have: "Emily asks for a change; Priya, an Ideagen engineer, applies it through Build and Test."
- Add one sentence to The Spec about the regression suite and UAT.

**Spec (34.9 s; placed after the edge-case paragraph in 03).**
- 0:00 snapshot (the ask clip's content).
- 0:02.5 "Extend critical safety item capture to Toulouse and Querétaro".
- 0:05–0:20 three guided questions with Suggested chips; the requirements panel fills live.
- 0:22.5 a live form Preview (Yes/No/Unsure), a lovely touch.
- 0:25–0:32.5 the spec: summary, worked example, edge cases, assumptions, out of scope.

It proves "Mazlan asks the questions one of our Solutions Engineers would ask" and "summary, numbered requirements… edge cases and a worked example". Problems:
- The copy's example is attributed to the wrong request (new issue 1).
- The opening repeats the ask clip.
- The stepper stalls at step 3.

**Fix:** trim the first 2.5 s and rewrite the example sentence.

**Ask (38.2 s; end of 04, after the aviation quote; placement good).**
- 0:00 Home with "Understand your configuration / Spec a configuration change / Learn how configuration works" and four assistants.
- 0:05 snapshot: "1,148 fields across 22 levels, a 5-step workflow, and 611 configured rules", plus a warning that Field Calc and Prompt rules are 43% of the total.
- 0:15–0:25 "Where do notifications currently go?", a long rule list.
- 0:27.5 "How is the NCR workflow set up?"
- 0:30 process diagram.
- 0:35 the Artefacts library, with Reference/Applied/Draft tags.
- 0:37.5 the artefact opened.

It proves the on-ramp and "visual aids". Problems:
- About 10 s of unreadable notification text.
- It's the longest clip.
- "Artefacts" versus "Artifacts".

**Fix:** cut 0:15–0:25 or close in on it, and aim for about 25 s.

**Risk (33.9 s; end of 05, after the three decisions; placement excellent).**
- 0:02.5–0:05 "Traced what the change touches" with expanded steps (shows "plain, human-readable steps").
- 0:07.5 risk 1, "Supervisors at 3 sites would stop receiving…", with options Keep supervisor (Suggested) / Accept / Send to Ideagen.
- 0:10–0:12.5 risk 2 accepted, "saved with your name".
- 0:15–0:17.5 risk 3 high, red.
- 0:20 "Oh, the heat illness box?…" typed.
- 0:22.5–0:25 assumption A1, "it remains open".
- 0:27.5–0:32.5 Send for review.

This is the clip that matches its copy most exactly; the copy's example strings appear on screen. But it's the most text-heavy and has **no close-ups**, so at 7px the amber and red cards are the only thing that reads.

**Fix:** add two close-ups, on the risk-1 option card and the A1 assumption with "1 still open", in the style of the trust clip.

**Trust (30.5 s; after the six bullets in 06; placement good).**
- 0:00–0:05 close-ups: reasoning expanded ("Interpreted request as an add_field change type… Flagged Criticality basis control type as ambiguous — asking before assuming").
- 0:05 field-type choice.
- 0:07.5 "Use Airworthiness Engineer – Wichita" (Suggested).
- 0:10 fallback routing.
- 0:12.5–0:15 spec preview.
- 0:17.5 Apply change.
- 0:20–0:22.5 full screen, applying (cube).
- 0:25–0:30 the "I made a mistake in the change I just applied" alert, the apology, and Incident report MZ-0417 (What happened / How it was found / Impact / Cause / Fix), then "Apply the fix… / Not now".

The best clip on the site after Blackbird's recovery. It plays the four themes in order. The close-ups are the right idea, and seg-12 shows them readable at about 15px. Craft problems:
- The close-up crops cut text mid-word at the frame edge ("…ation drafted from captured dimensions", sidebar fragments "calation", "ations", visible at 0:07.5–0:15). They look accidental; crop to whole panes.
- The pull back to full screen at 0:20 drops you to 7px right as the payoff (the mistake) arrives. Reverse the logic: full screen for context early, then close in on the red alert and the incident report.
- "Live module" (new issue 4); "30 seconds" versus "several minutes".

**Hazard (15.4 s; after the "I was overruled" paragraph in 07; placement excellent, because it shows the compromise).**
- 0:00 the Additional notes rename.
- 0:02.5 close-up: 0 rules / 0 notifications / 0 saved searches, low meter, "Builder can apply it once someone with rights approves".
- 0:05 "Change applied".
- 0:07.5 a dimmed crossfade frame.
- 0:10 close-up: 4 rules, 1 notification, 2 saved searches, red, "Goes to an Ideagen engineer for review".
- 0:12.5 "Sent."

The right length, clear contrast, and a story in two beats. It proves "a change's score depends on what it touches". Problem: the "with your rights" persona issue.

**Drawn pointer.** A consistent macOS arrow. It parks near its targets before clicks and mostly stays out of text. In a few frames it sits on the content being read (over "MRB Chair" at spec 0:00, and over "Hide full specification" at 0:29). Move it off reading lines during holds.

**No captions (settled; we'd revisit a little).** Brian can keep the no-captions choice for most clips. But it costs him in two places:
- The film's hand-off, and which clips show shipped versus prototype behaviour, can't be told from the picture.
- The set doesn't match: Groom Lake and Blackbird are captioned, Builder isn't.

Minimum: a caption on the film, plus one on the trust clip ("Mazlan catches its own scoping error and reports it."). Set both in sentence-case mono, not caps.

**The prototype UI's craft.**
- **Strong:**
  - The three-pane hierarchy (history / conversation / live artefact).
  - The five-step stepper.
  - Summary chips that compress a spec into three facts.
  - Risk cards with consequence-first headlines and "Needs a decision".
  - "Suggested" tags on options rather than pre-selection.
  - Reasoning disclosures with durations.
  - Versioning with Compare.
  - Assumptions labelled A1 with an author.
  - A typed dependency-map legend.
  - Persistent continuity across clips (Nonconformance, Wichita / Toulouse / Querétaro, 787 Programme Quality).
  - That is senior work.
- **Weaker:**
  - Grey-on-white chat text is low contrast and dense.
  - The chosen option is echoed again as typed composer text ("Toulouse and Querétaro, alongside Wichita."), which is redundant.
  - The stepper doesn't advance.
  - Title Case inconsistencies.
  - A generic spinning-cube loader.
  - A boilerplate "Mazlan can make mistakes. Please check responses" footer, which undercuts the stronger "Mazlan never asks to be believed".

---

## Remaining site craft issues

- **All caps, everywhere.** This breaks Brian's standing rule. Remove every `text-transform: uppercase` at `work.html:65, 73, 390, 394, 398, 427, 456, 488, 509`, `index.html:84, 104?, 162` and `bio.html:54`, plus the `toUpperCase()` at `work.html:1593` (the board; it's arguably a split-flap convention, so ask him). That covers the nav, "CLOSE", "GO BOLDLY", "RECENT WORK", facts labels, "01 INTRO" section heads and the Blackbird and Groom Lake captions. Check the stray capitals ("New Screens") before they're exposed.
- **Blackbird:** the photo-before-first-aid turn, the hero route, `mazlan-actions` on the wall, the JTBD "TBC" image, 228px and 88px devices, 360px sources, "NextGen", Title Case chat headings, and the contents list clipped at 04.
- **Site:** the WIP modal; Work-card claims ("ounce", "40+", "week over week", absent from the sheet); the MIT citation; the duplicate pull quote; Experiments order; the phone Close key at about 58×28px.
- **Builder's Work card** says "live in October", but the sheet says "Beta in August, live with customers since October 2026". It's consistent, just shorter. But "40+ customers live" appears nowhere in the sheet.

---

## The editing pass, ranked

| # | Edit | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Fix the three Builder clip-versus-copy contradictions | Spec edge case; Apply/live; Emily's role | Rewrite the example sentence; one sentence on what's live versus prototype; give Emily a customer org and change "live module" to Build in the prototype data, then re-record the affected clips | S copy + M re-record |
| 2 | Blackbird first aid before the photo | agentic-intake 0:22–0:27 | Re-record: "Get him to the eyewash now, flush 15 minutes…" first | S–M |
| 3 | All-caps removal, site-wide | the lines above | Sentence-case mono; emphasis by weight and colour | S |
| 4 | Builder legibility on desktop | 7–8px UI at 0.57× | Crop recordings to the chat and artefact panes (drop the sidebar, about +25% scale); add close-ups to risk and ask; reverse the trust clip's zoom order | M |
| 5 | Builder and Blackbird on phone | 345px and 88px | Portrait crops (chat or panel only) via `<source media>`; DESIGN.md's phone rule | M |
| 6 | Trim and de-duplicate | Snapshot ×3; ask clip 38 s | Spec starts at 0:02.5; ask cut to about 25 s | S |
| 7 | One film theme, a film caption, a trust caption | Film 0:04 flip, 0:20 hand-off | Re-render the film dark or light throughout; two sentence-case captions | S–M |
| 8 | Consistent playback across the studies | `loop` on GL/Builder, none on Blackbird | Pick one (play once and rest is the better choice for 30 s product clips) | S |
| 9 | Prototype copy polish | "30 seconds"/"several minutes"; stepper stuck; Artifacts/Artefacts; Title Case; straight quotes | Fix in the prototype, re-record with #1 | S |
| 10 | Blackbird leftovers | hero route, `mazlan-actions`, JTBD "TBC", "NextGen", Title Case headings, contents list at 04 | As in round 2 | S each |
| 11 | Claims across surfaces | Work card; MIT; Groom Lake "Live" | As in round 1 | S |
| 12 | Show one citation in Builder | "Every claim… comes with citations and links" isn't shown | A close-up of a linked claim to the module definition | S–M |
| 13 | WIP modal, Experiments order, duplicate quote, phone Close key | as before | as before | S |

---

## What to keep

- **All six Builder clips' content.** Risk and trust especially; don't cut them, recut them.
- **The decisive-frame posters** on both Builder and Blackbird, a clean fix of last round's top issue.
- **Placement.** Every Builder clip sits right after the paragraph it proves, and the hazard clip under "I was overruled" is the smartest placement on the site.
- **The close-up technique** in trust and hazard. Extend it to risk and ask.
- **The UI patterns:** consequence-first risk cards, Suggested options, assumptions with authors, versioning with Compare, and the dependency map's legend.
- **Continuity:** the same module, sites and people across all six clips.
- **The Builder contents list now fitting**, the Blackbird Intro line, and everything in rounds 1–2's keep lists.

Frames I pulled for this review are in `/private/tmp/claude-501/s/423568886051/scratchpad/pd3/`: `posters.png`, `spec-pair.png`, `trust-21.png`, `trust-27.png`, `film-20.png`, `film-29.5.png`, `bbposters.png`, `phoneA.png`, `phoneB.png`.
