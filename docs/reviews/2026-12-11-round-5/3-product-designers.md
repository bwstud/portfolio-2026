# Peer product designers panel, round 5

**What I looked at.** I read the brief, the round 4 synthesis and our round 4 report, then the Builder sheet text in full (desktop and phone).

- **Contact sheets:** all six Builder sheets (film, ask, spec, risk, trust, hazard).
- **Frames pulled with ffmpeg** into `/private/tmp/claude-501/s/720696193412/scratchpad/pd5/`:
  - the film at 1 s intervals, with background brightness sampled over time
  - full-resolution frames at film 0:13 and 0:22.5, trust 0:31 and spec 0:36
  - all six Builder posters, tiled
- **Link-preview cards:** all four in `images/og/`.
- **Builder sheet screens:** all 19 desktop and all 29 phone segments, tiled, with `seg-…-desktop-08` and `seg-…-phone-19` at full size.
- **Work page:** all 8 phone segments, the desktop fold and a crop of the Open project key.
- **Page folds:** desktop and phone folds of every page.
- **Source:** the Builder markup and aria-labels in `work.html:1205–1320`, the uppercase rules, the sheet side-column CSS (`work.html:613–624`), preload at `:2388`, and DESIGN.md's Type and Open questions sections.
- **Prototype:** I grepped `mazlan-risk` for the strings at issue.

**What I didn't do.** I edited nothing and ran no git. I had no sound and no real device.

**A capture caveat:** the desktop text capture shows older strings ("STATUS Live" on Groom Lake; "In a pilot" on the Blackbird card), while the phone capture and `work.html:863, :1012` show the new ones. See Before Monday, item 1.

---

## Round-over-round (our round 4 findings)

| # | Round 4 finding | Status | Evidence |
|---|---|---|---|
| 1 | Spec example credited to the wrong request | **Fixed** | The sheet now credits "Extend critical safety item capture to Toulouse and Querétaro"; the edge-case line is in the spec clip at 0:35. |
| 2 | Prototype vs. shipped unmarked | **Fixed** | Intro: "The clips on this page are from a working recreation I built in code…" |
| 3 | Emily is two people | **Fixed** | Spec, ask and risk show "Emily Whitfield · Aerostar Structures"; trust and hazard show "Priya Raman · Ideagen" (trust 0:31; risk poster). |
| 4 | Trust clip says "the live module" | **Fixed** | Trust 0:31: "The change is still in Build. Nothing has been promoted." |
| 5 | Phone draws the whole desktop window | **Not fixed** | `seg-mazlan-builder-phone-19`: even the trust close-up plays at about 340 px, with UI text at about 5 px. |
| 6 | Desktop legibility (0.57×) | **Partly fixed** | The hazard clip and the first half of the trust clip are now close-ups and readable. Ask, spec and risk are still full-window, with text at about 7 px (`seg-…-desktop-08`: 864 px of 1512). |
| 7 | Snapshot shown three times; spec opens on it | **Partly fixed** | The spec clip now leaves the snapshot by 0:02.5 (round 4: several seconds). Ask still runs 41.2 s, about 3 s *longer* than before. |
| 8 | Film flips light to dark; hand-off unmarked | **Regressed** | Background luma: light 0–5 s, dark 6–11 s, light 12–17 s, dark 18–29 s. That's three theme switches in 29 s, up from one. The Emily → Priya hand-off is only marked in the UI, at 0:18 ("Pick up CFG-2187"). |
| 9 | Prototype copy nits | **Not fixed** | Stepper "Finalize Specification" (Title Case) is still unchecked after the change is applied (trust 0:31; `builder.html:424`). Rail says "Artifacts", page says "Artefacts" (ask 0:37.5; `builder.html:468`). "This can take several minutes" (trust 0:20). |
| 10 | Loop vs. play-once differs across studies | **Not fixed** | `muted loop` on the Builder clips; Blackbird's play once. |
| — | Upsell at 0:13 | **Settled** | Still at 0:12–0:13. It's his call and is recorded in decided-against, so I'm not counting it. |
| — | Pointer resting on reading lines | **Partly fixed** | Trust 0:31 parks the pointer in the header; hazard 0:02.5 still rests it under "Show full specification". |
| 11 | All caps | **Not fixed** | The 9 `text-transform: uppercase` rules in `work.html` (80, 88, 435, 439, 443, 475, 506, 538, 559), plus `bio.html:68`. My ruling is below. |
| 12 | Blackbird leftovers | **Partly fixed** | "NextGen" is gone; the caption reads "Highlights from the Blackbird prototype." `mazlan-actions` is still in `data-clips` (around `work.html:1001`). Devices on phones are still about 90 px. |
| 15 | Builder Outcome row | **Fixed** | `mazlan-builder-desktop.txt`: OUTCOME row, matching the card. It has a side effect: see new issue 1. |
| 16 | Groom Lake "Live" | **Fixed in source** | `work.html:863` "Live with select customers"; the phone capture agrees. The desktop capture still showed "Live". |
| 17 | Film preload | **Fixed** | `work.html:2388`: `'metadata'`, or `'none'` under reduced motion. |
| New 1 | og cards set the name in caps | **Fixed** | "• Brian Studwell", sentence case, on all three project cards. |
| New 2 | Groom Lake og cuts a word ("ine") | **Fixed** | The crop now starts inside the chat column; no word is cut at the left edge. |
| New 3 | Mazlan og card shows the contradictions | **Fixed** | Now the hazard screen, with Priya · Ideagen and "Goes to a second engineer for review". The stepper still reads "Finalize Specification". |
| New 4 | "Configuration" overruns on phones | **Fixed** | `seg-work-phone-04`: it fits the column (it's a settled call). |
| New 5 | Open project glyph reads as Shift/upload | **Not fixed** | Crop of `seg-work-phone-00`: it's the same arrow-big-dash, rotated −90° (`work.html:649`). |
| New 6 | Open project placement varies | **Not fixed** | It drops under "Mazlan Builder" (`seg-work-phone-05`) but sits beside Groom Lake. |
| New 8 | Card says Time, sheet says When | **Not fixed** | The card says TIME (`work-phone.txt`); the sheet says WHEN. |
| 13 | Contact line at the end | **Partly fixed** | Every sheet ends "Hiring? Email • Resume". The Work page on phones still ends on the ASCII box (`seg-work-phone-07`). |

**Score movement.**
- **Visuals that contradict the copy:** Builder goes from 5 to 0. Leftover prototype nits: 4 (stepper, Artefacts, "affected?:", 787). Blackbird stays at 1: photo before first aid.
- **Level:** Staff, with Builder now reading more clearly Principal-shaped. Every Builder clip now agrees with the sentence beside it, which is what was holding that read back.
- **Craft of the clips themselves:** up one notch. The hazard clip is the model now.
- **Work page:** unchanged and good.
- **Link previews:** from good to very good.

---

## New issues introduced this round

1. **The Outcome row pushed the section index off the desktop sheet.** At 1440×900 the sticky side column shows the title, the seven facts and only "01 Intro / 02 Monaco / 03 The spec", fading out (`seg-mazlan-builder-desktop-08`). A reader in 05 Blast Radius can't see where they are.
   - The column scrolls on its own, with the scrollbar hidden (`work.html:616–620`), so it isn't obvious that the index is there.
   - Groom Lake and Blackbird lose 04 and 05 the same way (desktop folds).
   - Fix: on desktop, keep the current item in view (scroll the side column to the active `aria-current` link), or put the index above the facts.
2. **The film now changes theme three times** (light, dark, light, dark), at 0:05, 0:12 and 0:18. The light stretch (0:12–0:17) is the spec preview, so it reads as a cut to another product, then back. The poster is also light (the spec close-up), so on play the first thing you see after the poster is the light ask, then dark.
3. **"Critical safety item affected?:"** shows a question mark followed by a colon. It's at film 0:13, in full close-up at 1600 px, which is the most legible frame in the film. It also appears in spec 0:25 and trust 0:12.5. It's a one-character prototype fix, but a reader at this level spots it.
4. **The film poster carries a date: "Accepted by Emily Whitfield · 11 December 2026, 2:24 PM".** That's today, the recording date, on the first frame of the study. It's about 6 px as played, so nobody reads it at a glance. But a reviewer who zooms in gets "recorded this week". The Intro line covers it honestly; a date inside the project window would simply be quieter.
5. **The hazard close-ups catch fragments of the chat column at the crop's left edge** ("d", "g", "eak", "you", at 0:02.5–0:05 and 0:10). A wider inset, or a mask on the panel, would clean it up.

---

## Verdict

**Ready to apply Monday from a craft standpoint.** Round 4's case was that the clips contradicted the copy, and this round closed that. Every Builder clip now agrees with the sentence beside it:

- Emily asks and Priya applies.
- The change lands in Build, not on a live module.
- The spec's edge case is the one the copy quotes.
- Above the threshold it goes to a second engineer.
- The Intro says what the clips are.

The hazard clip is the best piece of motion on the site: 20 s, two renames, close-ups at the decisions, and it lands Autonomy Thresholds on its own.

What's left is legibility and polish, not truth. Three clips (ask, spec, risk) still play full-window at about 7 px. On phones, all Builder video is texture. A Staff/Principal reviewer will note it, and it won't decide a screen.

---

## Before Monday (only what could change a decision)

1. **Confirm the desktop is serving today's HTML (S, 10 min).** The desktop capture showed "STATUS Live" (Groom Lake) and "In a pilot" (Blackbird card), against the source and the phone capture. The likely cause is a cache or the deploy timing during capture, but a claims reviewer on a laptop would see the old wording. Hard-reload both pages on a desktop browser and check `curl -s https://www.brianwstudwell.com/work/groom-lake | grep "select customers"`.
2. **Keep the active section visible in the desktop sheet's side column (S, 30–45 min).** See new issue 1. This is navigation on your lead study at the most common laptop height. If you'd rather not touch layout, trim the side Outcome to one line ("26 → 4 days to UAT; ~3 h → ~20 min; Verdantix 2 of 23"). The full sentence is already in 08 Impact.

That's all. Everything below can wait until after the first applications go out.

**Can wait (this week or next):**
- Film: one theme throughout, and end on the Path to Prod close-up rather than the zoomed-out frame (M).
- Close-ups for risk, ask and spec (M).
- Prototype string pass: "?:", "Finalize specification" with the stepper advancing, Artifacts/Artefacts, "several minutes", the 787 programme name and the poster date (S, then re-export).
- Caps pass on reading surfaces (S–M).
- Phone portrait cuts (L).
- Open project glyph and placement (S).
- Time/When label (S).

---

## Per-company reads (each panelist's own read)

- **Stripe:** The Make Change and Request Change lead-in plus the Build → Test → UAT → Prod path (film 0:24) is what they wanted. Next they'd ask for the risk clip in close-up, because "Supervisors at 3 sites would stop receiving…" is the sentence they'd quote, and it's at 7 px.
- **Anthropic:** The trust clip now tells one coherent story: Mazlan errs, says so, explains that nothing was promoted, files MZ-0417 and asks before fixing. The payoff still plays zoomed out (0:27–0:33); a close-up on the red alert would land it.
- **Google:** Legibility on phones is the one thing they'd keep raising. On desktop, two of six clips now meet the bar.
- **Microsoft:** The Verdantix line in the facts and in Impact, sourced, is what they asked for. The facts column is now too tall for its index (new issue 1).
- **SpaceX:** The gating story now matches the pictures; the hazard clip's "I can't apply it, even with your rights" is the line. They'd note the stepper never reaches step 5 after an apply.
- **Harvey:** Citation hygiene is fixed ("Claims can be traced back to the logic…"). In a legal-adjacent reader's eye, the poster date of 11 Dec is the one thing a skeptic would screenshot.
- **Ramp:** Pacing. Ask is now the longest clip at 41 s; cut 0:17.5–0:27.5, the scroll through the notification answer, and close up on "a rule addressed to an empty field sends nothing". That's the same failure the film catches at 0:22 (NC-CSI-11), so the two clips would rhyme.
- **Apple:** They'd notice the "?:", the three theme switches and the cut-off letters at the edge of the hazard close-ups. All small, all visible.
- **Linear:** The personas are now one system across five clips, one aria-label vocabulary and one og card. They'd still want Open project in the same place on every record, and Time/When to match.
- **Cognition:** NC-CSI-11 (film 0:22) is the beat they asked for in round 3: the agent's own test finds a real problem, and the human-facing message is plain. Hold it a second longer.
- **ElevenLabs:** Nothing in their lane changed.

---

## Visual by visual: the Builder sheet

**Film (28.8 s, top of the sheet; about 864 px wide on desktop).**
- **0:00–0:05:** "Hi Emily", typing the ask, light. Readable at about 11 px.
- **0:06–0:11:** dark close-ups of the snapshot answer and the Toulouse/Querétaro choice ("Suggested"). This stretch reads well.
- **0:12–0:13:** the upsell (settled), then the preview form, light, with the "?:" label.
- **0:14–0:17:** the spec with Medium and High risk inline, light, about 6 px. The risks register as coloured chips, not words.
- **0:18:** dark. Priya picks up CFG-2187; the hand-off is only in the UI.
- **0:19–0:21:** the change set close-up and "Make the change in Build". Good.
- **0:22–0:23:** NC-CSI-11, Expected vs. Actual. The best frame in the film, fully legible. "787 Programme Quality" is on screen here.
- **0:24–0:25:** Path to Prod (Build, then Test, then UAT, then Prod). Good.
- **0:26–0:29:** ends on the full window, about 6 px.

Pacing is right at 29 s. Fix the theme, and end on 0:25.

**Ask (41.2 s, in 04).** All full-window, so it reads as texture at 0.57×.
- 0:00–0:05: home, then the cube loading.
- 0:07–0:15: the snapshot fills.
- 0:17–0:27: a long scroll through the notification rules.
- 0:30–0:35: the process diagram, the clip's most legible moment.
- 0:37–0:41: the Artefacts page, with the title and the rail spelled differently.

It's the longest clip with the least payoff. Trim it to about 25 s and close up on the "empty field sends nothing" line.

**Spec (37.5 s, in 03).**
- 0:00–0:02.5: on the snapshot (acceptable as continuity).
- 0:05–0:20: three guided questions with Suggested answers while the requirements fill in. That's the AX pattern, and it's good to watch even when you can't read it.
- 0:22.5: the cube drafting.
- 0:25: the preview form.
- 0:30–0:37: the spec read down to its edge cases.

The copy quotes the edge case ("must not fire a notification"). Close up on that line at about 0:35 so the copy and the picture meet.

**Risk (39.5 s, in 05).** It matches the copy's three decisions exactly:
- 0:10–0:20: narrow the first risk.
- 0:22–0:27: accept the second, saved with her name.
- 0:30–0:32: the California correction typed in.
- 0:35: assumption A1, with the risk left open.
- 0:37: Send for review.

It's the content most worth reading and the least readable clip: no close-ups at all. Of everything that can wait, this is the most valuable re-cut. Close-ups at 0:05 (the three risks), 0:25 ("saved with your name") and 0:35 ("stays open").

**Trust (33.8 s, in 06).**
- 0:00–0:07.5: close-ups of the reasoning steps, the field-type choice and the 787 team match. These are legible on desktop.
- 0:10–0:15: the stepper and preview close-up.
- 0:17.5: Apply change.
- 0:20–0:25: full window, "Applying your change. This can take several minutes".
- 0:27–0:33: the alert "I made a mistake in the change I just applied", the apology, "Nothing has been promoted" and MZ-0417, all at about 7 px.

The clip zooms *out* at its payoff. Swap the order: show the full window early, then end in close-up on the alert and the "Apply the fix?" card. The stepper's step 5 stays unchecked (0:31).

**Hazard (20 s, in 07).**
- Low: 0:02.5–0:05, "0 rules · 0 notifications · 0 saved searches" and "Builder can apply it once someone with rights approves".
- High: 0:10–0:12.5, "4 rules · 1 notification · 2 saved searches".
- 0:15: "I can't apply it, even with your rights", then Send for review.

It's legible, short and matches the copy word for word. The only nits are the cut-off letters at the left edge and the pointer parked on a line being read at 0:02.5.

**Posters.** The posters are well chosen as stills; they just show the four nits, from the film's top-of-sheet date stamp to the trust and risk steppers:
- **Film:** the light spec with risks, but the date stamp and a light-to-dark jump on play.
- **Ask:** the Artefacts page, which carries the spelling mismatch.
- **Spec:** the assumptions.
- **Risk:** the Send for review card.
- **Trust:** MZ-0417. Good, but its stepper still shows step 5 open.
- **Hazard:** the high meter. Good.

**Phone (29 segments).** The copy reads well at 16 px. The lead-in "The clip below shows Make Change…" sits right above its clip (`-19`), which is good placement. Every clip is about 340 px wide with UI text at 3–5 px. The scrubber's well is clean, and the sheet ends cleanly on "Hiring? Email • Resume" (`-28`).

**Captions.** None in Builder (settled). Groom Lake's and Blackbird's film captions both end with a full stop, per DESIGN.md's rule. They still print in caps (`work.html:506, 538`).

**Link previews.**
- **Mazlan:** now the right frame. The red High meter plus "Goes to a second engineer for review" is the thesis in one glance.
- **Groom Lake:** the crop is clean.
- **Blackbird:** still the template.
- **Site card:** unchanged. The middle third is a little empty.

The project cards set the name in mono and the site card in Söhne Breit. That reads as a byline on one and a title on the other, which is defensible; I'd leave it.

**Work page, phone.**
- The 12.5vw-capped titles fit; "Configuration" is inside the column (`-04`).
- The Menu key and board share a height and corners.
- Open project is still the arrow-big-dash glyph (rotated), and Builder's key still drops below its name (`-05`).
- The page ends on the ASCII box, with no Hiring line, unlike the sheets.

---

## Ruling on all-caps (the Matte question)

Brian's rule is sentence case. I'd split it by *surface*, not by component:

- **Keep caps on Matte keys and instrument legends.** That's nav keys, CLOSE, OPEN PROJECT, RECENT WORK, DOWNLOAD RESUME, the Matte faders and tabs, the cover's SOUND/VOL/FREQ and the split-flap board. They imitate printed legends on hardware, the convention the whole system is drawn from ("printed legends", on the design system page). At 10–12 px with 0.1em tracking they read as labels on a device, not as shouting. Record this in DESIGN.md as the exception, so it stops being an open question.
- **Take reading surfaces to sentence case.** That covers:
  - facts labels (ROLE, TEAM…) at `work.html:80` and `:439`
  - section kickers ("05 BLAST RADIUS") at `:443`, and the sheet eyebrow ("MAZLAN BUILDER") at `:435`
  - the Work tags ("PLATFORM REDESIGN") at `:80`
  - figcaptions at `:506` and `:538`
  - table heads at `:475`
  - the scrubber overlay at `:559`
  - Bio's "WHO AM I?" at `bio.html:68`

  Drop the tracking to about 0.02em when you lowercase, or the mono looks gappy. Those labels sit inside reading text, which is exactly where his rule bans caps ("headings, labels or card meta"). About an hour; it can wait until after Monday.

---

## Remaining craft issues (unchanged, still open)

- **Builder:**
  - legibility of ask, spec and risk on desktop
  - every clip on phones
  - the trust payoff zoomed out
  - the stepper
  - Artefacts/Artifacts
  - "?:"
  - the 787 programme name (on screen at film 0:22 and trust 0:07.5; a fictional programme would end the Boeing question)
  - "Mazlan can make mistakes" boilerplate on every frame
  - loop vs. play-once
- **Blackbird:**
  - photo before first aid in the intake clip
  - `mazlan-actions` on the wall
  - devices at about 90 px on phones
  - the split-flap still says PILOT against "paused" (Brian is editing it in the lab)
  - JTBD "TBC" not re-checked
- **Site:**
  - Open project glyph and placement
  - Time vs. When
  - no Hiring line at the end of the Work page on phones
  - Download resume's arrow against DESIGN.md's "no download arrow" (ask him)
  - DESIGN.md still says pages end on a footer

---

## Ranked polish pass

| # | Edit | Evidence | Effort |
|---|---|---|---|
| 1 | Confirm desktop serves today's HTML | desktop vs. phone text captures | S |
| 2 | Keep the active section visible in the sheet side column (or shorten the side Outcome) | `seg-mazlan-builder-desktop-08`; `work.html:616–621` | S |
| 3 | Prototype strings: "?:", "Finalize specification" with the stepper advancing on apply, Artifacts everywhere, "several minutes" → "a moment", a fictional programme for "787", a project-window date on the film poster | film 0:13, trust 0:31, ask 0:37.5, film poster; `builder.html:424, 468`; `engineer.js:401, 727` | S (then re-record) |
| 4 | Re-cut the film in one theme; end on Path to Prod (0:25) | luma sample; film sheet | M |
| 5 | Risk clip close-ups at 0:05, 0:25, 0:35 | risk sheet | M |
| 6 | Trust: end in close-up on the alert and "Apply the fix?" | trust 0:27–0:33 | M |
| 7 | Ask trimmed to about 25 s, with a close-up on "empty field sends nothing"; spec close-up on the edge case at 0:35 | ask and spec sheets | M |
| 8 | Caps on reading surfaces; record the Matte exception | CSS lines above | S–M |
| 9 | Open project: plain arrow-up, always under the name on phones; Time → When | `work.html:649`; `seg-work-phone-05` | S |
| 10 | Hiring line at the end of the Work page on phones | `seg-work-phone-07` | S |
| 11 | Hazard close-ups: inset the crop to drop the cut-off letters; move the pointer off reading lines | hazard 0:02.5–0:10 | S |
| 12 | Phone portrait cuts for Builder and Blackbird | phone segments | L |

---

## What to keep

- **The hazard clip, exactly as is.** It's the template for re-cutting the others: short, two cases, close-ups at the decisions, and the copy's wording on screen.
- **The trust clip's story.** Mazlan errs, owns it, nothing was promoted, MZ-0417, and it asks before fixing. Only the framing of the payoff should change.
- **Film frames 0:19–0:25:** the change set, NC-CSI-11, and Path to Prod.
- **The persona split** (Emily · Aerostar asks; Priya · Ideagen applies) and the lead-in line before the trust clip. It's clear, and it's what made the copy and the clips agree.
- **The Intro's recreation sentence.** It's plain and honest, and it ends the "when was this built?" question.
- **The new Mazlan og card,** and the sentence-case byline on all three project cards.
- **The phone Work record:** capped titles, the Menu key at the board's height, one elevation.
- **The sheet sign-off "Hiring? Email • Resume":** quiet, sentence case, in the right place.
- **Film preload at `metadata`.**
