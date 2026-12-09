# Committee review, round 2: 9 December 2026

This is the same committee as round 1: five panels (recruiters, design hiring managers, peer product designers, product managers, engineers), each with a representative from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs. They reviewed the live site as it stood on the afternoon of 9 December, after PRs #116–#120: the Blackbird visuals, the new cover line, the phone sheet, and the résumé re-export.

Each panel read round 1 first (`../2026-12-08/`) and graded its own findings as fixed, partly fixed, not fixed or regressed. The full panel reports are beside this file, and `0-brief.md` is the round 2 brief. The company "representatives" are simulated reads based on widely known hiring practice, not inside knowledge.

---

## The bottom line

**Blackbird went from "contradicts itself" to "shows the right thing, in a way most reviewers won't see".** The new clips are now the best agent-UX evidence on the site:

- `mazlan-recovery` was called "the single best agent-UX artefact on the site" by two panels. It plays your four rules in order: "Stop, if you've started", "I got that wrong… I should have asked you", Correct / Talk to a person, then a report with "Left out: your name, the site, the location".
- `offline-intake` fixes round 1's worst problem with something better than a poster swap. Mazlan gives immediate actions first, says "I can't read photos offline", and shows the saved, waiting and synced states.
- The before trio of the three old home screens makes Common Ground legible in about five seconds.
- `workflow-walkthrough` puts the winning decision, Enterprise's workflow model, on screen.

**Four things keep that from landing:**

1. The safety problem moved rather than disappeared. It now shows in three places: the online intake clip, the hero film, and the Work page's phone field.
2. The posters and the phone sizes hide most of the clips.
3. Two process-document images now lead The Map.
4. The new opening line is an inverted idiom.

**Outside Blackbird almost nothing moved.** That was expected, since this round was Blackbird's. But it means every Tier 1 item from round 1 except the résumé's double period is still open, and the recruiters' screen pass-through is exactly where it was.

**Level: still solid Staff, from all five panels.** The Principal case needs Builder's UI, agent-quality evidence, "How we measured" lines, and the 9-designer move on the site, and none of those has changed yet.

**The new cover line** ("Agents do the work. People own the outcome. I design the space in between.") is a clear win with every panel. Hiring managers rated it better than both round 1's line and their own suggested reframe; engineers called it "an engineering-legible split of responsibility". Two cautions, from four panels:

- It dropped your domain and title, so add a quiet identity line under it (round 1, Tier 1 #8).
- "Agents do the work" is more absolute than what you shipped, where people approve everything. Have the answer ready: "Today the space is wide, and people approve everything. My job is to design how it narrows safely as trust is earned."

---

## Scorecard

| Measure | Round 1 (8 Dec) | Round 2 (9 Dec) |
|---|---|---|
| Level read | Staff | Staff (unchanged) |
| Advancing today (recruiters) | Yes: Stripe, Microsoft, Harvey · Maybe: 6 · Not yet: SpaceX, Apple | Same list; Apple and ElevenLabs slightly warmer |
| Case-study scores (hiring managers) | Groom Lake 7.5 · Blackbird 6.5 · Builder 7 | Groom Lake 7.5 · **Blackbird 7.0** · Builder 7 |
| Hiring-manager findings fixed | — | 2 fixed, 2 partly, 22 not fixed, 1 regressed (of 27) |
| Claims rated "At risk" (PMs) | 10 of 37 | **13 of 41** (all 10 still open, plus 3 new from Blackbird) |
| Visuals that contradict the text | 2 | 3 places, one problem (see below) |
| Builder UI frames in its sheet | 0 | 0 |
| Link previews | none | none |
| Contrast failures (small labels) | 5 | 5, plus 2 new focus defects |
| Throttled phone, case study readable | about 3.4s | 3.37–3.46s |
| Blackbird scroll height, desktop | 12,282px | 15,422px |

---

## Verified before writing this

| Finding | Check | Result |
|---|---|---|
| Round 1's offline photo poster is fixed | `work.html` and the new clip | **Fixed in the sheet.** `mazlan-actions-dark` is gone from the case study, and `offline-intake` behaves as the text says. |
| …but the old clip still appears on the Work page | `work.html:947` | **Confirmed.** `mazlan-actions` is still in the Blackbird phone field's `data-clips`, so a visitor can see it rise on the Work page. |
| The hero film still shows the cut route | Frame at 0:19 of `images/blackbird-film.mp4` | **Confirmed.** "52 m · about 1 min · then to muster point B" with a route on the floor plan; the Reflection says "the navigation had to go" (`work.html:1129`). The new caption, "Highlights from the NextGen EHS Mobile app.", presents it as the product. |
| The intake clip asks for a photo before first aid | Frames at 6–24s of `agentic-intake.mp4` | **Confirmed.** The worker dictates "he's been sprayed… his arm and I think his face… get him to the eyewash". The flush step ("flush 15 minutes") is inside the reasoning, which then collapses. The visible reply is "Before I tell you what this is, I need to see the pump", then the camera opens. |
| The Intro line is inverted | `work.html:971` | **Confirmed.** "The sum is greater than the whole of its parts." It's also the only Blackbird ask that isn't a question. |
| Clips are held for play, so posters are what people see | `work.html:2369–2372` | **Confirmed.** Only the first film plays by itself. (The hiring managers said the clips autoplay; that was wrong.) |
| Four posters show the same Home screen | md5 and a visual check | **They look alike, but they are different files.** The hiring managers' "pixel-for-pixel" was an overstatement. |
| The clips are below your own sharpness rule | ffprobe; DESIGN.md:302 | **Confirmed.** 360×782, H.264 only, against "A picture stays sharp at full screen" (confirmed 2026-12-09). |
| The cover's "Recent work" key has no focus ring | `vermilion-key.css:10`, `index.html` | **Confirmed.** The outline uses `var(--signal)`, which is defined only in `matte-page.css`, and the cover doesn't load that. It probably predates this round. |

---

## What got better (keep all of it)

- **The five clips' content.** Rationale and alternatives, "Choose another form", field provenance ("From your description", "Unconfirmed", "Inferred"), honest offline behaviour, and recovery with the wrong values struck through. Harvey's read: field provenance "is the citation pattern they asked for".
- **The before trio**, placed right under the bullets it illustrates.
- **Figures now sit in their sections**, after the paragraph they illustrate (a round 1 fix).
- **"Building to Test"** shows dictation ("Voice · 0:16"), camera and badge scan instead of appearance settings.
- **The phone sheet.** Engineers measured it with real touch events: spring-back under the threshold, a flick to dismiss, Back closing the viewer, no sideways scroll, reduced motion respected.
- **Continuity.** INC-2026-0609, P-204, Bay 4 and Dan Hawthorne recur from clip to clip, so the prototype reads as one product.
- **The PMs are finally in the Blackbird story** ("we worked with the PMs from each product").
- **The cover line.**

---

## New issues introduced this round

1. **The safety order, in three places.** [all five panels]
   - The intake clip asks for a photo first; give the first-aid step before the photo request.
   - The hero film's spill sequence has the same shape ("should I be doing something?" gets "I need to see it").
   - The old `mazlan-actions` clip is still on the Work page.
   - Fix: re-record the intake turn so Mazlan's first line is something like "Get him to the eyewash now and flush for 15 minutes. Water is right for hypochlorite. When you can, send me a photo of the pump." Re-cut the film beat, and drop `mazlan-actions` from `work.html:947`.
2. **The Intro line.** [all five] Restore "Why build one new app instead of fixing three that exist?", or write your own twist so it's unmistakably deliberate ("One app, greater than the sum of three").
3. **Posters.** [D H P R] Clips wait for play, so make each poster its decisive frame:
   - intake: the record with each field's source marked;
   - recovery: the struck-through correction;
   - offline: "Saved on this phone" or "I can't read photos offline";
   - workflow: "Step 2 of 5";
   - home walkthrough: Home, not sign-in.
4. **Two process documents lead The Map.** [D H P R]
   - The JTBD image is a requirements table, and it includes "TBC — to confirm before final submission" and a grammar-check squiggle. Sitting above the focus-areas mind map, The Map now opens on two white document panels and no product.
   - That conflicts with your own rule that visuals show shipped work.
   - Cut both, or at least re-export the JTBD image clean. The PMs add that "a *complete* set of Jobs to be Done" now sits above that TBC and the Reflection's admission that some journeys didn't survive, so cut "complete".
5. **Device size.** [D H E] The device draws about 228px wide on desktop and 83–88px on a phone, so the in-app text is unreadable without going full screen. About 74% of each desktop stage is empty. Fix: a taller stage or a 1:1 device on desktop, and no stage below 600px.
6. **Clip resolution.** [D E] Re-export at 2× (720×1564), with AV1 alongside H.264 as the drift wall does.
7. **Four names for the app.** [R H D P] "Blackbird", "NextGen EHS Mobile app" (hero caption), "the new Ideagen EHS mobile app" (focus-areas caption) and "EHSQ-E Mobile" (SVG), plus a "Sign in to EHSQ Enterprise" screen. Pick one, and say once that Blackbird was the codename.
8. **Policy questions the clips now raise.** [P]
   - The recovery clip shows Mazlan confidently giving wrong spill advice, from out-of-date drawings. Add one sentence on what immediate actions may cite (the customer's SOPs and safety data sheets on file), and what Mazlan won't recommend before a substance is confirmed.
   - A "High confidence" chip sits against Builder's argument against confidence scores. Explain what it is, or swap it for the cited reason.
9. **Captions.** [D P R E]
   - The three device labels lack full stops (DESIGN.md:62).
   - "Blackbird's Home, Profile, and New Screens" has stray capitals.
   - "AI should own its mistakes." is a principle, not a description. Suggested: "Mazlan withdraws wrong advice, corrects the record and reports the mistake."
   - Nine more captions arrive as tracked capitals through `work.html:459`, against your no-caps rule.
10. **Prototype continuity slips.** [D] "maya.okafor" signs in, but the profile says "Maya Torres". A "Simulate Scan" debug link shows on Profile. Mazlan's in-chat headings are in Title Case. "Neutralise" uses British spelling.
11. **Two new focus defects.** [E]
    - Closing a clip's full-screen view drops focus to `<body>` (`work.html` `view()`/`viewDone()`, about 2152–2184). Restore the opener.
    - The cover CTA has no focus ring (`var(--signal, #e08a3c)` fixes it).
12. **Check the new before screenshots for real data.** [P] ProcessMAP shows module names such as "Recebimento – ON MI", and Workforce Safety shows a named person with a photo and a scannable QR code. Your settled call is that these are test data; just confirm it holds for these.

---

## The action plan, re-ranked

### The Blackbird afternoon (all S, two re-records)

The hiring managers said these "stand between Blackbird and an 8":

1. Re-record the intake turn so first aid comes first.
2. Re-cut the film's route beat (`tools/blackbird-hero/compose.html:82`, 18.6–19.8s) to the rough-location or roster view, or caption it as a cut concept.
3. Remove `mazlan-actions` from the Work page field (`work.html:947`).
4. Fix the Intro line.
5. Set the five posters to their decisive frames.
6. Cut the JTBD image (or clean it) and the word "complete". Consider cutting the mind map too.
7. Use one product name.
8. Fix captions: full stops, the stray capitals, describe rather than editorialise.

### Round 1's Tier 1, still open (before applying)

These are unchanged from `../2026-12-08/README.md`, and they're where the recruiters said "two hours would do more for screen pass-through than the whole Blackbird round":

- **Builder UI in its case study** (M). Use the clip pipeline and device stage you just built. Builder is the purest example of the new cover line: the spec *is* the space in between.
- **Make claims match on every surface** (S):
  - Groom Lake: "Live" → opt-in beta (the split-flap board says LIVE too), and the card's "into the system" wording.
  - Builder card: drop "ounce", fix or cut "40+" and "support requests", add 26 → 4 days and an Outcome row.
  - Blackbird: "(7-person study)" on the card and in the facts panel.
  - Groom Lake: the Nexus timing. "Over the following months" is still there, and the sheet tells it two ways (Praxis: "over the following months, served as the foundation for Nexus"; Impact: "adopted by four other products right away and became the foundation for Nexus"). The recruiters called this a contradiction. Strictly, "right away" refers to the four products, but give Nexus its month in both places.
- **"How we measured" lines** (S–M). The PM panel drafted versions that need only what you have. For 41% → 17%: "Share of lost deals where Sales recorded UX as a reason: 41% in the six months before late August, 17% in the roughly three months since. It's a small, early sample." For SUS, attribute it to your researcher.
- **Remove the WIP modal** (S). It also traps focus in the footer and fires after a deep-linked case study is closed.
- **Résumé** (S): metrics and project names on each Ideagen bullet; Swift in Tools; "Led 2 designers"; one award name; put the "~" and "benchmark" back in the Summary's 3h → 20min.
- **One level target** (S): "Staff or Principal" in the Bio and llms.txt. The hiring managers suggest "Staff or Principal roles designing agents for work where mistakes are expensive."
- **Findability** (S): a Résumé link in the nav and Work footer; the visible email address; the identity line under the cover; Ideagen named on the Groom Lake card.
- **Link previews and per-project titles** (M).
- **brian.md** (S): absolute URLs, a Website line, /work/<slug> links, a /brian.md redirect.

### Tier 2 and 3

Unchanged from round 1: agent-quality evidence, the 9-designer migration and Verdantix on the site, "In short" blocks, scale lines, decision rights, the citation swap, the section rail, film weight, cover audio, routing, contrast, caps.

One addition, from the PMs, on agent quality when you have no rates. You ran the 7-person study yourself, so if your notes allow it, count misreads and invented details ("Mazlan misread an image k times and invented a detail j times; workers caught each one from the provenance marks"). If they don't, state what you'd measure at launch.

---

## New interview questions this round (PM panel)

1. In the intake clip, Mazlan asks for a photo before sending the injured man to the eyewash. Why that order, and would you ship it?
2. In the recovery clip, Mazlan recommends soda ash on the strength of out-of-date drawings. What is it allowed to recommend before a substance is confirmed, and whose SOP does it cite?
3. What does "High confidence" mean, and how does it square with your Builder position on confidence scores?
4. You say the JTBD set was complete. How did you know?
5. Your cover says "Agents do the work." In which project did the agent *not* do the work, and why was that right?
6. The film shows routing you say was cut. What replaced it, and what would bring it back?
7. Is "NextGen" the product's name?

The fix is better than the defence for 1, 3, 4 and 6.

---

## Method and limits

- **Capture.** The live site on 9 December, after PR #120: 8 pages at 1440×900 and 390×844, 176 screenshots, the text of every page, llms.txt and the résumé. Panels also pulled frames from the clips with ffmpeg, because the capture browser doesn't paint H.264.
- **Performance.** The engineers re-ran round 1's scripts in real Chrome: one cold run per cell, with two repeats where a first run looked like an outlier. Safari, iOS and Firefox were not tested, and Bio, Experiments and the design-system page weren't re-measured.
- **Rule breaks.** The hiring-manager panel ran read-only `git log` and `git diff` against the brief's no-git rule; nothing was changed. No panel played clips with sound or pasted a link into Slack.
- **One panel claim corrected.** The hiring managers said the clips autoplay. They don't; I checked the code (see the verification table).
