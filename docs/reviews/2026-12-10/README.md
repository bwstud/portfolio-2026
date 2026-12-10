# Committee review, round 3: 10 December 2026

The committee is the same as in rounds 1 and 2: five panels (recruiters, design hiring managers, peer product designers, product managers, engineers). Each has a representative from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs.

They reviewed the live site as it stood on 10 December, after PRs #121–#126:

- the Mazlan Builder film and its five clips
- the Blackbird autoplay and new posters
- the Intro headline fix
- the footer coming out and Email going into the nav

This was the first round captured in real Chrome, so the screenshots show video frames. Each panel also had a contact sheet for every video on the site, one frame every 2.5 s.

Brian has said he is moving from building to refining and editing, so each panel ended with a ranked editing pass. Each panel graded its round 2 findings. The full reports sit beside this file, and `0-brief.md` is the brief. The company "representatives" are simulated reads based on widely known hiring practice, not inside knowledge.

---

## The bottom line

**Mazlan Builder went from the emptiest case study to the best evidence on the site.** All five panels say so:

- **Hiring managers** moved it from 7 to 8.0, the highest score any case study has had. They called the film "the best artefact in the portfolio".
- **Product managers** said the risk clip "matches Blast Radius sentence for sentence", and that the hazard clip is "the clearest two-gate demo I've seen in a portfolio".
- **Engineers** called the trust clip's MZ-0417 "an incident write-up we'd accept from an engineer". They also noted that the risk clip states its own limit ("Traced direct dependents only"), which matches the copy's "I was overruled" passage.
- **Recruiters** said the film makes "agent systems for regulated software" obvious to a non-designer in 30 seconds. They now want every outreach to lead with /work/mazlan-builder.

**The new problem: the clips show the prototype, and the page doesn't say so.** The Status line says "live with customers since October 2026", there are no captions, and nothing marks what shipped. So readers will assume everything on screen shipped, and in four places that contradicts your own copy:

1. **Emily is two people.** Her badge reads "Emily Whitfield · Ideagen" in the trust and hazard clips, where she presses Apply change. The film makes her the customer: UAT is "Waiting on Emily". The copy says Make Change is "only Ideagen engineers" (`work.html:1254`). All five panels caught this one.
2. **Two ways a change gets applied.** The film runs Build → Test → UAT → Prod. In the trust clip, the change goes straight to "the live module", "2 minutes since the change went live". Three panels flagged it, and SpaceX and Stripe readers will ask "which one is true?"
3. **The Spec's worked example is attributed to the wrong request.** The copy says the edge case "Records raised before this change and edited after it must not fire a notification" came from a dust-inhalation alert request (`work.html:1191`). The clip directly below shows that same rule in the Toulouse and Querétaro spec.
4. **The cut idea is on screen.** The Trust Sweet Spot says in-chat uncertainty "wasn't feasible at the time" (`work.html:1247`). In the risk clip Mazlan says "But I can't confirm it from the configuration". That is a check of a user's claim, not calibrated uncertainty, so it may be defensible, but narrow the sentence so nobody has to ask.

None of these needs new data. A sentence or two each would fix them; the re-record can come later.

**The build went backwards on weight.** The Builder film is 8.2 MB and preloads in full (`work.html:2306`, `preload = 'auto'`). On a throttled phone, opening /work/mazlan-builder now has an LCP of 8.4 s, up from 2.7 s, and moves 8.2 MB, up from 2.3 MB. With reduced motion, 3.9 MB of a film that never plays still downloads.

**Outside Builder, nothing a recruiter screens on has moved in three rounds:**

- the résumé (byte-identical since round 2)
- the "Work in progress" notice, which now says "placeholders" about finished work
- two level targets
- the unbacked card claims ("ounce", "40+", "support requests")
- no link previews
- Blackbird's two safety contradictions, which autoplay now puts in front of every visitor

**Level: strong Staff, from all five panels.** Every panel now calls Builder "Principal-shaped". What still holds the level at Staff is presentation and proof:

- measured outcomes with their method
- an agent-quality number
- the 9-designer move to Claude Code, which is on the résumé but not the site
- the contradictions above

**Apply now?** The recruiters say not this week, but after one editing day: about 5–6 hours of S items, aiming for the week of 15 December. Screens would then land in early January, which fits an end-of-January start.

---

## Scorecard

| Measure | Round 1 (8 Dec) | Round 2 (9 Dec) | Round 3 (10 Dec) |
|---|---|---|---|
| Level read | Staff | Staff | **Strong Staff**; Builder "Principal-shaped" |
| Advancing today (recruiters) | Yes: Stripe, Microsoft, Harvey | Same | Same three yeses, Harvey now firm; **Anthropic, Ramp, Cognition warmer**; none dropped |
| Case-study scores (hiring managers) | GL 7.5 · BB 6.5 · MB 7 | GL 7.5 · BB 7.0 · MB 7 | GL 7.5 · BB 7.0 · **MB 8.0** |
| Hiring-manager findings fixed | — | 2 fixed, 2 partly, 22 not, 1 regressed (of 27) | 3 fixed, 1 partly, 24 not, 0 regressed (of 28) |
| Claims rated "At risk" (PMs) | 10 of 37 | 13 of 41 | **16 of 48** (all 13 still open; 3 new, from what the Builder clips show) |
| Builder UI in its own sheet | 0 | 0 | **film + 5 clips** |
| Visuals that contradict the text | 2 | 3 places, one problem | Blackbird's 2, plus 4 in Builder (above) |
| Link previews | none | none | none |
| Contrast failures (small labels) | 5 | 5 | 5 |
| Throttled phone, case study readable | ~3.4 s | 3.37–3.46 s | 3.50–4.07 s (one run each) |
| Throttled phone, Builder LCP | — | 2.73 s | **8.40 s** (the film) |
| Builder transfer on open, desktop | — | 2.36 MB | **10.9 MB** |
| Builder scroll height, desktop | — | 11,038 px | 14,829 px (+34%) |

---

## Verified before writing this

I checked these myself, from frames pulled out of the MP4s in the repo and from the source:

| Finding | Check | Result |
|---|---|---|
| Emily is "Ideagen" in the trust clip; "went live" | Frame at 26 s of `mazlan-builder-trust.mp4` | **Confirmed.** Sidebar: "Emily Whitfield · Ideagen". Chat: "Checked the change on the live module" and "the 2 minutes since the change went live". The incident report says "A change applied for Emily Whitfield". The stepper still shows 5 "Finalize Specification" as not done, beside the incident report. |
| The film makes Emily the customer | Frame at 28.5 s of `mazlan-builder-film.mp4` | **Confirmed.** "Change set — CFG-2187 · Ready for UAT · Aerostar Structures", "UAT · Waiting on Emily", "From here it's hers. When she signs off in UAT, Prod goes in the next change window". Priya Raman is the user. |
| Only Ideagen engineers can make changes | `work.html:1254` | **Confirmed.** "People with rights work in Make Change. As of this writing that's only Ideagen engineers." |
| The edge-case example is attributed to the wrong request | `work.html:1191`; frame at 31.5 s of the spec clip | **Confirmed.** The rule appears in the Toulouse and Querétaro spec. The copy credits it to "Add an alert to the regional safety lead… dust inhalation question". The stepper is also stuck on 3 "Generating specification" after v1 is saved. |
| In-chat hedge versus "wasn't feasible" | `work.html:1247`; frame at 30 s of the risk clip | **Confirmed.** "That fits what I can see… But I can't confirm it from the configuration", then assumption A1. |
| A real company name in the mock data | Frame at 14.5 s of the film | **Confirmed.** "…because 787 Programme Quality is a Boeing address". It's also in the spec clip at 31.5 s. |
| **The upsell is back, in the film** (no panel caught this) | Frame at 13.5 s of the film | **Confirmed.** A "Premium · Let Builder make this change · Talk to us about Agentic Configuration · Not on your plan today" card is on screen for about a second. You had it cut from The Spec clip because it was distracting. |
| The film preloads in full | `work.html:2306` | **Confirmed.** `video.preload = 'auto'`, applied to every project film. |
| Builder has no Outcome row | Text capture | **Confirmed.** Groom Lake's facts panel has Outcome; Builder's ends at Status. |
| Builder and Groom Lake clips loop; Blackbird's play once | `work.html` video tags | **Confirmed.** `muted loop` is still on the Builder and Groom Lake clips. Blackbird's clips have no `loop`. |
| Capitals are still set by CSS | `grep text-transform: uppercase` | **Confirmed.** About 10 rules in `work.html`, covering facts labels, section heads, captions, the table head and the viewer. DESIGN.md's sentence-case rule allows only Matte's small mono legends, as an open question. |

Where the engineers' and PMs' measurements were one run per cell, I've kept their caveats.

---

## What got better (keep all of it)

- **The Builder film.** The poster is the dependency map, which the recruiters called "the best single frame on the site for 'this person designs agent systems for serious software'". The cover line is now literal: "Agents do the work" is "Applied by Mazlan"; "People own the outcome" is "Waiting on Emily".
- **The risk clip.** All three decisions are on screen: narrow, accept "saved with your name", and a correction turned into assumption A1, which "remains open". It is the strongest copy-to-clip match on the site, and Harvey's reader called it a legal-grade audit trail.
- **The hazard clip (15 s).** It has one variable and two outcomes (0 rules: Builder can apply it; 4 rules: goes to an Ideagen engineer), and it sits under "I was overruled". Two panels called that the smartest placement on the site.
- **The trust clip's failure.** "I made a mistake in the change I just applied", an apology, impact "None found", root cause, a fix awaiting approval. It is the Builder twin of Blackbird's `mazlan-recovery`.
- **The ask clip's insight:** "a rule addressed to an empty field sends nothing and logs no failure". It shows the learning thesis instead of claiming it.
- **Blackbird posters** are now decisive frames, and the clips autoplay once and rest. The engineers confirmed reduced motion and the scrubber's pause are respected.
- **The Intro headline** is fixed.
- **The full-screen viewer** now returns focus to its button on Escape (round 2's focus bug, fixed).
- **No route was lost with the footer.** LinkedIn, Email and brian.md are in the nav, and focus after the notice now takes 2 stops instead of 11.

---

## The editing pass

Ranked by how much each moves the panels' votes, cheapest first within each tier. "S" is under an hour.

### Tier 1: the editing day before you apply (all S, about 5–6 hours)

1. **Say what the Builder clips are.** Add one line under Status or at the top of the Intro: "The clips are from my working prototype, which engineering built from. Shipped in October: … Still prototype: …". This one sentence fixes most of the At-risk items the clips added. All five panels asked for it.
2. **Settle Emily and the apply path, in copy for now.**
   - Add a lead-in before the trust and hazard clips: "Below, Make Change as Ideagen engineers use it today; customers work in Request Change."
   - Give the trust clip's environment ("in Build").
   - Re-recording with Priya applying and Emily as the customer is the real fix. That's M, and it can wait; see Tier 2.
3. **Fix The Spec's example sentence** so it names the request the clip shows ("Extend critical safety item capture to Toulouse and Querétaro").
4. **Narrow the "wasn't feasible" sentence** to what was actually cut, e.g. general confidence in its own answers, as against checking a user's claim against the configuration.
5. **Tie the Wichita miss to the overruled analysis.** The hiring managers' line: "The Wichita miss in the clip above is the kind of thing the rougher estimate lets through; Mazlan's post-apply check is the backstop until the fuller analysis is built." They called it "the most Principal sentence you could add".
6. **Give Builder an Outcome row** and lead the card with "request to UAT, 26 days → 4". Cut "without losing an ounce of capability". Define "40+ customers live" or cut it, and give a number for "support requests" or cut that too. Match the card's Team row to the sheet's ("with Application Engineering on the autonomy rules").
7. **The résumé.** It has been unchanged for three rounds, and it's what ATS reads.
   - Name the three projects, with one metric each: 41% → 17% of losses, 26 → 4 days, and "7-person pilot: 7 → 2 min".
   - Change "Led a 3-designer team" to "Led 2 designers", as the site has it.
   - Put Swift in Tools, and use one name for the award.
   - Put the "~" and "benchmark" back in the Summary.
   - Add "to read and request changes" after "opened configuration to customer administrators".
8. **Remove the "Work in progress" notice.** It now undersells finished work, and it fires again after a deep link is closed.
9. **One level target:** "Staff or Principal", in the Bio and in both places in llms.txt (lines 10 and 17 disagree).
10. **Contact at the end of each sheet on a phone.** With the footer gone, a phone visitor who reaches the end of a sheet or the Work page has no contact in view (the recruiters' new issue 3). A one-line sign-off works, e.g. "Hiring for Staff or Principal? bwstudwell@gmail.com · Résumé". It's the last line of the story, not a footer.
11. **Stop preloading the films.** Change `preload = 'auto'` to `'metadata'`, and to `'none'` under reduced motion (`work.html:2306`). It's one line, and it takes most of the 8.4 s LCP away.
12. **Drop `mazlan-actions` from the Work page's `data-clips`** (`work.html:945`). It's carried over from round 1 and takes a minute.
13. **Make the claims match across surfaces.**
    - Groom Lake's "Live" becomes "Opt-in beta, live since October".
    - Give Nexus one month.
    - Put "(7-person study)" on the Blackbird card.
    - Cut "complete" from "complete set of Jobs to be Done".
    - Use one product name: "NextGen EHS Mobile app" is still in the hero caption.

### Tier 2: the re-record and recut week (M)

- **Re-record the Builder clips once, in the prototype**, fixing everything in one pass:
  - Priya applies and Emily requests.
  - "live module" becomes Build.
  - Swap out Boeing for a fictional OEM.
  - Remove the upsell card from the film at 0:13.5.
  - Make the stepper advance.
  - Fix "30 seconds" against "several minutes", and Artefacts against Artifacts.
  - Use one theme through the film (it flips light to dark at 0:04).
- **Crop for legibility.** On desktop the 1512 px recordings play at 0.57×, so the UI text is about 7–9 px. On a phone they play at 0.23×, about 3 px, which breaks DESIGN.md's phone rule.
  - Use the close-up technique from the trust and hazard clips in risk and ask.
  - Reverse the trust clip so the payoff is close up: context first, then the red alert and the incident report.
  - Add phone crops through `<source media>`.
- **Trim.** Builder carries about 3 minutes of clips.
  - Ask: 38 s → about 20 s, cutting the unreadable notification list and the Artefacts coda.
  - Spec: start at 0:02.5, so it doesn't open on the ask clip's snapshot.
  - Trust: cut the opening close-ups, which repeat spec and ask, so the incident report stays on screen longer.
- **Make playback consistent.** Blackbird plays once and rests; the others loop. Most panels prefer play-once for product clips.
- **Re-export the films and clips.** Builder clips are 60 fps screen recordings: 30 fps roughly halves them. Add a 1080 px / 720 px film rendition, and AV1 alongside H.264.
- **Blackbird's re-record, still open from round 2.** First aid before the photo in `agentic-intake`, and re-cut the film's muster route. Do this before any Anthropic loop.
- **Caption the Builder film**, at least, so the Emily-to-Priya hand-off reads. Groom Lake and Blackbird both have film captions.

### Tier 3: carried over from rounds 1–2 (S–M each)

- **Link previews and per-slug titles.** Every sheet pastes as "Brian Studwell" with no image.
- **404 handling.** `/work/`, `/bio` and `/brian.md` are plain-text 404s, and `/work/nonexistent` returns 200. llms.txt still uses relative links.
- **The cover's "Recent work" focus ring.** Use `var(--signal, #e08a3c)` at `vermilion-key.css:10`. Also fix the five small labels below 4.5:1, and the cover MP3 prefetch.
- **Remove `text-transform: uppercase` site-wide.** That covers captions, facts labels, section heads, nav chips including Email, "Close" and "Go boldly". This is your standing rule; the split-flap board is the one place to ask about.
- **The Blackbird JTBD image** still shows "TBC — to confirm before final submission".
- **Smaller Blackbird items.**
  - The contents rail ends at 04 at 1440×900.
  - The phone device is about 85 px wide.
- **Delete the dead footer CSS.** It's at `work.html:62`, `work.html:267–270` and `matte-page.css:132–160`.
- **Cut about 400 words from Builder.** It's now the longest study (about 3,700 words), and its clips do the most work. The hiring managers' list:
  - Monaco's second paragraph
  - the "headspace of possibility" opener
  - the six-bullet list in 06, which the trust clip now shows
  - the "reading discourse" Reflection paragraph

---

## Where the panels disagree

- **Which study leads.** Hiring managers would put Builder first for Anthropic, Cognition, Harvey, Microsoft and Ramp, and Groom Lake first for Stripe and Google once its Impact carries a method. They flagged this as **revisiting a settled call** if card order is part of "order of 2026 work". If it is, keep the order and lead with Builder in the cover letter and the onsite.
- **Captions on Builder clips.** The product designers would revisit the no-captions call for the film and the trust clip only. The other panels didn't raise it.
- **"Suggested" on every choice.** Hiring managers and PMs think suggesting "Accept the risk" works against "you can't wave off the risk". Product designers praised "Suggested" tags as better than pre-selecting. The middle ground: never suggest accepting a risk, and pick a non-suggested option once on camera.
- **Readability on desktop.** Engineers measured 8–9 CSS px and called it "small but readable on retina". Product designers and hiring managers called it unreadable outside the close-ups. On phones, everyone agrees it's unreadable.

---

## New interview questions this round

From the PM panel, plus one each from engineers and hiring managers:

1. In the trust clip, Emily applies a change and it goes live two minutes later. Your copy says only Ideagen engineers can make changes. Who is Emily, and which path shipped?
2. The film shows a dependency map and a 48-test regression suite. You also say you were overruled on automated knock-on analysis. What did engineering build, and what's still your prototype?
3. In the risk clip, Mazlan says "I can't confirm it from the configuration". You say in-chat uncertainty wasn't feasible. What exactly was cut?
4. Mazlan promises "when a name matches more than one record, I'll list the matches and ask you". What makes that true next session: a prompt, a tool, an eval?
5. Before applying, the checks were clean. Why didn't they catch a name that matched two sites, and did you change the spec format afterwards? A strong answer is "the spec now lists resolved records, not names", if it's true.
6. Since October, how many incident reports has Builder filed, how many changes were reverted, and who triages them? "We don't track it yet, and here's what I'd measure" is a good answer if you say it first.
7. Every question has a suggested answer. How often did people take it, and is that rubber-stamping by another name?
8. 26 days → 4: over how many requests, of what types, and does it include requests that went through Request Change?
9. *(Engineers)* In the hazard clip, Emily requests and approves her own change. Where is the separation of duties?
10. *(Hiring managers)* The Querétaro CC fallback was "one addition you didn't ask for". Did it go back into the spec for approval?

For 1–3, fixing the copy beats defending it.

---

## Onsite: present Builder in 20 minutes

The hiring managers' plan, in short:

| Minutes | Beat | Visual |
|---|---|---|
| 0–2 | Problem: Monaco, 26 days from request to UAT | — |
| 2–4 | The hard question: when the agent should be allowed to change things | First 10 s of the film |
| 4–7 | Spec-first, and learning as the on-ramp | Spec clip, ask clip's "logs no failure" beat |
| 7–11 | Blast radius: the three decisions (the centrepiece) | Risk clip, in full |
| 11–14 | A mistake owned | Trust clip |
| 14–17 | Two gates, what you were overruled on, and the Wichita link | Hazard clip, then the end of the film |
| 17–20 | Impact with its method; what you'd measure next; Reflection | One slide |

Hold Groom Lake's coaching story and Blackbird's Common Ground in reserve for influence and conflict questions. Show Blackbird's recovery clip only after the intake re-record.

---

## Method and limits

- **Capture.** One Playwright capture of the live site in real Chrome on 10 December: 181 screenshots, the text of every page on desktop and phone, and contact sheets for all 42 site videos (`ffmpeg`, one frame every 2.5 s). Everything is in the session scratchpad, not the repo.
- **Panels.** Five panel agents, each read-only, with the round 2 synthesis and their own round 2 report as context. Each said what it looked at. Two panel agents ran one read-only git command against the brief's rule, and said so; nothing changed.
- **Engineer measurements.** One cold run per cell, with round 2's `perf.mjs` unchanged. The throttled-phone byte counts for range requests exceeded the throttle cap, so read those as bytes requested, not timings. Not re-measured: Bio, Experiments, Safari, iOS, Firefox.
- **What I checked.** The frames and lines in "Verified before writing this". I didn't re-pull every timestamp the panels cite.
- **The prototype source** isn't on this Mac, so prototype-side fixes (Boeing, the stepper, the upsell) are described from the recordings, not from its code.
- **The company reads** are simulated from widely known hiring practice.
