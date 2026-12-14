# Peer product designers panel, round 6 (14 Dec)

**What I looked at:**
- The brief, the round 5 synthesis, our round 5 report, and the Builder and Blackbird sheet texts in full. I skimmed Groom Lake for captions and the 41% line, and read the Work page and Bio text, the résumé PDF and llms.txt line 77.
- Contact sheets for the Builder film, ask, spec, trust and risk clips, mazlan-intake-light, agentic-intake, blackbird-film and evacuation-light.
- From the repo, with ffmpeg:
  - the Builder film at 1 fps, plus a brightness trace
  - full-resolution frames at film 0:12 and trust 0:00 and 0:30
  - all six Builder posters
  - two frames from each of the 21 drift-wall `.hd` clips
  - the Builder og card
- Screens: tiles of every desktop and phone segment of Builder and Blackbird, plus all Work phone segments. Full size: `seg-mazlan-builder-desktop-08`, `seg-blackbird-desktop-02` and `-12`, and the Bio desktop fold.
- Source: the `sheet__pull` CSS (`work.html:457`), every `text-transform: uppercase` rule, the skip key (`work.html:766`, `bio.html:130`, `matte-page.css:218`), `vercel.json`, `data-clips` (`work.html:1006`, `:1209`) and DESIGN.md's Type and Open questions sections.
- Prototypes: grepped the Blackbird Swift and Builder JS for the strings below.

I edited nothing and ran no git. I had no sound and no real device. These are reads, not inside knowledge of any company.

---

## Round-over-round (our round 5 findings)

| # | Round 5 finding | Status | Evidence |
|---|---|---|---|
| BM1 | Desktop served stale HTML | **Fixed** | `groom-lake-desktop.txt:21` reads "Live with select customers". The Blackbird status matches on both captures. |
| BM2 | Section index cut off in the sheet's side column | **Fixed, with a side effect** | `seg-mazlan-builder-desktop-08`: all nine sections are visible and 05 is lit. But the column now scrolls its own top away. On Builder an unlabelled "Lead Designer, sole designer on the project" floats at the top. On Blackbird, "Putting AI" is sliced in half under the fade (`seg-blackbird-desktop-02`, `-12`). See new issue 1. |
| 3 | "?:" label | **Fixed** | Film 0:12 at full resolution: "Critical safety item affected? \*". |
| 3 | Stepper never completes; "Finalize Specification" in Title Case | **Fixed in trust** | Trust 0:30: all five steps ticked, "Finalize specification" in sentence case. **Not fixed** in risk, hazard and the og card ("Finalize Specification"; `v2.0/index.html:281`). |
| 3 | Artifacts vs. Artefacts | **Fixed in ask; leftover on the wall** | Ask 0:30–0:40: rail and page both say "Artifacts". Wall tile 09 (not re-recorded) still shows the "Artefacts" page. |
| 3 | "This can take several minutes" | **Not fixed** | Trust 0:20: "Applying your change. This can take several minutes." |
| 3 | 787 programme name | **Fixed** | "Larkspur Programme Quality" at film 0:22 and in the spec poster. |
| 3 | Date on the film poster | **Not fixed (re-dated)** | The poster now reads "Accepted by Emily Whitfield · 14 December 2026, 11:56 AM". It said 11 Dec before. Today it looks live; by next week it reads "recorded last week". |
| 4 | Film switches theme three times | **Not fixed** | Brightness at 1 fps: light 0–5 s, dark 6–11, light 12–17, dark 18–28. Same three switches. |
| 4 | Film ends zoomed out | **Not fixed** | Path to Prod is in close-up at 0:23–0:25, then it ends on the dimmed full window (0:26–0:28). |
| 5 | Risk clip close-ups | **Not fixed** | Risk not re-recorded (39.5 s, full window throughout). |
| 6 | Trust payoff plays zoomed out | **Not fixed** | Re-recorded at 31.9 s. Close-ups run 0:00–0:17.5. The alert, apology, MZ-0417 and "Apply the fix?" still play at full window (0:25–0:31), about 7 px on the sheet. |
| 7 | Ask trim and spec close-up | **Not fixed** | Ask is 40.0 s (was 41.2), still full window with the long rules scroll at 0:17–0:27. Spec is 36.9 s and still never closes up on the edge case the copy quotes. |
| 8 | Caps on reading surfaces | **Not fixed** | The 9 rules in `work.html` (81, 89, 437, 441, 445, 477, 508, 540, 561) and `bio.html:72` are unchanged. My refined ruling is below. |
| 9 | Open project glyph; key placement; Time vs. When | **Not fixed** | `seg-work-phone-00/05`: the glyph is still a rotated arrow-big-dash, and Builder's key still drops under its name. Card says TIME, sheet says WHEN. |
| 10 | Hiring line at the end of the Work page on phones | **Not fixed** | `seg-work-phone-07` still ends on the ASCII box. |
| 11 | Hazard crop edge letters; pointer on reading lines | **Not fixed** | Not re-recorded. |
| 12 | Phone cuts | **Not fixed** | Builder phone clips are about 340 px wide with text at 3–5 px. Blackbird's devices are fine on phones but about 225 px wide on desktop (`seg-blackbird-desktop-12`). |
| — | Blackbird: photo before first aid | **Fixed** | mazlan-intake-light 0:12.5: four Immediate Actions, then "Once he's at the eyewash, I need to see the pump." The film at 0:07.5 says "Do those first. Then send me a photo." This was the one contradiction left in Blackbird. |
| — | `mazlan-actions` on the reel | **Fixed** | Gone from `data-clips` (`work.html:1006`). |
| — | Blackbird film's drawn muster route | **Fixed in the film, Not fixed on the reel** | The film now shows Tell the Warden, I'm safe and the muster roll (0:17.5). The `evacuation` clip is still in the reel's `data-clips` and still draws "West stair · 52 m · about 1 min · then to muster point B" with a teal route line (evacuation-light 0:00–0:05). That contradicts the Reflection's "the navigation had to go". |
| — | Persona split on the wall | **Partly fixed** | The nine re-recorded tiles show "Emily Whitfield · Aerostar Structures". Five tiles that weren't re-recorded (02, 08, 09, 14, 21) still show "Emily Whitfield · Ideagen" beside them on the same wall. |
| — | Pull quotes cut to five | **Done** | `work.html:1033, 1132, 1253, 1279, 1314`. Style is ruled on below. |

**Score movement:**
- **Visuals that contradict the copy:** from 2 to 1. The Blackbird intake is fixed; the reel's evacuation route is still live.
- **Builder prototype nits:** from 4 to 3: "several minutes", the poster date, and "Finalize Specification" in the clips not re-recorded.
- **Wall consistency:** a new small regression in kind. Mixed personas and "Artefacts" now sit side by side, because only nine of 21 tiles were re-recorded.
- **Level:** unchanged. Staff, with Builder a credible Principal conversation.
- **Craft of the clips:** unchanged. The fixes were string fixes, not re-cuts.

## New issues introduced this round

1. **The follow-the-reader side column clips its own top.** On Blackbird the display title is sliced mid-cap-height ("Putting AI" half-hidden above "in the Field") on every scrolled screen from `seg-blackbird-desktop-02` on. On Builder the title and the ROLE label are gone, so the column opens on an orphan value line. It reads as a rendering bug, on the most-viewed surface. Fix: either scroll the column only far enough to keep the active index item in view and clip at a fact boundary, or let the title and facts scroll away as one block above a sticky index. Effort S–M.
2. **Mixed personas on the Builder wall** (Work page, `data-clips="all"`, 21 tiles). Re-recorded tiles say Emily · Aerostar; tiles 02, 08, 09, 14 and 21 say Emily · Ideagen; 09 also says "Artefacts". The tiles are small and tilted, so it's unlikely anyone reads it. But it's the same contradiction #143 fixed inside the sheet. Fix: drop those five from `data-clips` until re-recorded. S.
3. **The evacuation reel tile contradicts the copy and itself.** The route says "then to muster point B"; the roll below it says "Muster Point A" (evacuation-light 0:00 vs 0:07.5). Fix: drop `evacuation` from the reel. That's one word. S.
4. **The Blackbird film's muster frame contradicts itself.** At film 0:17.5, "I'm safe · recorded on this device" sits directly above Alex Carter's own row tagged "Evacuating". And "You · Bay 14" doesn't match the incident's "Surface treatment · level 3" earlier in the same film. If "Evacuating" means en route, it should read "Safe · en route" after the I'm safe tap. Low visibility; next re-record.
5. **Intake copy nits, now on screen in the re-recorded clips:**
   - Card titles are Title Case ("Minimize Exposure", "Decontaminate Involved Personnel", "Identify the Worker", "Isolate Faulty Equipment"), against the sentence case the rest of the app uses.
   - "Isolate and lockout P-204." uses the noun where the verb "lock out" belongs (`IntakeTriageData.swift:698`).
   - In the light intake, Maya has already named Leo, yet the card says "Identify the Worker · Collect worker details from involved persons". It fits agentic-intake, where the worker is unknown, but not this clip.

---

## Verdict

**Safe to send today, from a craft standpoint.** Nothing that changed this round made the site worse where a hiring manager looks first. The two fixes that mattered most landed:

- Blackbird's intake now puts first aid before the photo, in the reel, the sheet clip and the film.
- Builder's prototype strings now pass a close look in the clips that were re-recorded (Larkspur, "?", the stepper, Artifacts).

What's left is the same legibility and pacing work as round 5, plus one new layout glitch (the clipped side column) and two "leftover tile" contradictions on the Work page. All three of those are quick.

## This week (only what a craft reviewer would hold against him), ordered

1. **Side column: stop slicing the title** (new issue 1). It's on every desktop screen of every sheet. S–M, 30–60 min.
2. **Drop `evacuation` from the Blackbird reel and the five old tiles from the Builder wall** (new issues 2–3). Both are list edits in `work.html:1006` and `:1209`. S, 10 min. That takes contradictions between the visuals and the copy to zero.
3. **Trust clip: end in close-up** on the alert, MZ-0417 and "Apply the fix?" (0:25–0:31). This is Builder's thesis about owning mistakes, and it plays at about 7 px. M, one re-record. While in there: "This can take several minutes" → "This takes a moment".
4. **Film: one theme, end on Path to Prod** (cut at 0:25). Re-take the poster without the date line, or with the version line scrolled out. M.
5. **Captions in tracked capitals with full stops** → sentence case (`work.html:508, 540`). See the ruling below. S, 15 min.

Can wait: risk, ask and spec close-ups; intake card copy; Open project glyph and placement; Time vs. When; the Work page's Hiring line; phone portrait cuts.

---

## Per-company reads (each panelist's own read)

- **Stripe:** The prototype string pass is the kind of finish they notice. They'd still ask to read "Supervisors at 3 sites would stop receiving…" (risk, about 7 px), and they'd flag the sliced title as an unfinished state.
- **Anthropic:** The intake fix is exactly right: safety steps first, then "Once he's at the eyewash, I need to see the pump". That's the "safety first" rule from the copy, now on screen. The trust payoff is still zoomed out, so the clip that best matches their values is the least legible.
- **Google:** Phone legibility is unchanged and is still their one standing note. They'd accept it for a screen, not for an onsite deck.
- **Microsoft:** The index now follows the reader, which is what they asked for. They'd want the title kept intact above it.
- **SpaceX:** The stepper now completes, and that's the state-honesty fix they wanted. They'd catch "I'm safe" over "Evacuating" in the Blackbird film.
- **Harvey:** The poster date moved from 11 to 14 Dec. A skeptic still screenshots it. Re-take without it.
- **Ramp:** Pacing didn't move. Ask is 40 s with a 10-second scroll (0:17–0:27); cut it to about 25.
- **Apple:** The "?:" and Artefacts fixes are good. Remaining: the sliced title, Title Case intake cards, "lockout", and a spec-poster seam where a half-line peeks under "Hide full specification".
- **Linear:** Consistency: the persona mix on the wall, TIME vs. WHEN, and Open project placement. All small, all visible on the first page.
- **Cognition:** NC-CSI-11 (film 0:22) is still the best agent beat on the site and is fully legible. Keep it.
- **ElevenLabs:** Nothing in their lane changed.

---

## Visual by visual (timestamps from my frame pulls and the contact sheets)

**Builder film (28.8 s, 1600×1000, about 864 px on desktop).**
- 0:00–0:05, light: "Hi Emily", typing the ask.
- 0:06–0:11, dark: the snapshot headline, then the Toulouse/Querétaro choice with "Suggested". Readable.
- 0:12: the preview form, light. "affected? \*" is now correct.
- 0:13: the upsell (settled).
- 0:14–0:17, light: the spec with Medium and High risk. About 6 px as played.
- 0:18, dark: Priya picks up CFG-2187.
- 0:19–0:21: the change set and "Make the change in Build". Good.
- 0:22–0:23: NC-CSI-11, Expected vs. Actual, with "Larkspur Programme Quality". The best frame on the site.
- 0:24–0:25: Path to Prod close-up.
- 0:26–0:28: dims out on the full window.

Pacing is right; the theme flips and the tail are the only notes.

**Film poster.** The light spec, with Medium and High risk inline. Two notes:
- "Accepted by Emily Whitfield · 14 December 2026, 11:56 AM" is a recording date.
- Directly under "Hide full specification", the bottom of a scrolled line shows through ("…the Larkspur programme team."). It's a sticky-header seam in the prototype's spec panel.

**Ask (40.0 s), all full window:**
- 0:00–0:05: home, then the cube.
- 0:07–0:15: the snapshot.
- 0:17–0:27: a scroll through the notification rules.
- 0:30–0:35: the process diagram.
- 0:37–0:40: the Artifacts page, now spelled one way.

Legible only as texture. Trim it and close up on "a rule addressed to an empty field sends nothing".

**Spec (36.9 s), all full window:**
- 0:00–0:02.5: on the snapshot.
- 0:05–0:20: three guided questions, each with a Suggested answer.
- 0:22.5: the cube.
- 0:25: the preview, then the spec read down to its assumptions and out-of-scope.

The copy's quoted edge case passes at about 0:32 and is never held.

**Risk (39.5 s, unchanged).** Content matches the copy's three decisions (narrow at 0:10–0:20, accept at 0:22–0:27, California at 0:30–0:35, send at 0:37). There are no close-ups. Still the most valuable re-cut.

**Trust (31.9 s):**
- 0:00–0:07.5: close-ups of the reasoning steps and the field-type choice.
- 0:10: the fallback-routing question.
- 0:12.5–0:15: the stepper and preview.
- 0:17.5: Apply change.
- 0:20: "This can take several minutes".
- 0:25–0:31: the alert, apology, MZ-0417 and "Apply the fix?", all full window.

The story is excellent; the camera is backwards.

**Hazard (20 s, unchanged).** Still the template. Remaining nits: cut-off letters at the crop's left edge (0:02.5–0:10), and "Finalize Specification" in the stepper. The latter also shows on the og card.

**Builder wall (21 tiles, 10–16 s each).** The re-recorded tiles (01, 04–06, 12, 13, 16, 18, 19) are clean: Emily · Aerostar, Priya · Ideagen, Larkspur, and the dependency map. Tiles 02, 08, 09, 14 and 21 are leftovers (see new issue 2). The upsell card appears on two tiles (06 light, 12 dark); that's settled.

**mazlan-intake-light (14.9 s, on the reel):**
- 0:00–0:05: typing "Chlorine leak at Bay 4, Leo got splashed in the eyes".
- 0:07.5: "Applied the hypochlorite handling rules".
- 0:10–0:12.5: four Immediate Actions, then "I need to see it".

It ends before the photo, which is right for a reel loop.

**agentic-intake (55.3 s, in 04 Field Agents):**
- 0:00–0:05: home, then voice.
- 0:07.5–0:12.5: the beacon location, live activity and SDS reasoning.
- 0:15–0:20: Immediate Actions, then "I need to see it".
- 0:22.5–0:25: attach a photo, the camera.
- 0:30: "Checked PPE in frame".
- 0:35–0:40: the incident summary, with "You said / Your photo / Inferred" provenance tags. That's the copy's "every pre-filled field points back" made visible, and it's excellent.
- 0:42.5: scan a badge.
- 0:45: Recommended Actions ("Notify Dan Hawthorne", "Suspend PTW-2026-0588"), then Report an incident with "High confidence".

The order now matches the copy exactly. Two notes:
- At 55 s it's the longest clip on the site.
- On desktop the device plays about 225 px wide, so the provenance tags (the payoff) are about 5 px.

A 30-second cut from 0:15 to 0:45 would lose nothing.

**Blackbird film (30 s):**
- 0:00: the home screen.
- 0:02.5: "Hi Alex", voice.
- 0:05–0:12.5: immediate steps, then "Do those first. Then send me a photo".
- 0:15: the incident summary with provenance.
- 0:17.5: Report an incident, then Tell the Warden, I'm safe and Muster Point A, "28 of 34 accounted for". This is new issue 4.
- 0:22.5–0:30: Sandy asks Mazlan to build a home screen for the Clarifier 2 shutdown, ending on the composed home.

It ends where DESIGN.md wants it. There's a cross-fade ghost at 0:25, where "Choosing components from your library" double-exposes over the previous line.

**Blackbird stills.** The JTBD image (`seg-blackbird-desktop-02`) shows two process artefacts at full legibility on desktop:
- the "Current solution" cell begins "TBC — to confirm before final submission"
- a word-processor grammar squiggle under "at the moment"

It's a working document, not a shipped screen. Re-export with the cell filled and the squiggle gone. S.

**Pull quotes (five).**
- **Style:** 2 px `var(--fg)` left rule, Söhne Breit at step-2, balanced, with a mono footer for the one attributed quote (`work.html:457–460`).
- **What works:** Typographically it's sound. The Breit display face against Söhne body is the right contrast, `text-wrap: balance` keeps the lines tidy, and the rule isn't heavy.
- **The real issue:** voice, not the border. Four of the five are Brian's own thesis lines ("The spec is the safeguard.", "Mazlan never asks to be believed.", and two more). One is a customer quotation with marks and attribution. All five share the `<blockquote>` and the same rule, so "Mazlan never asks to be believed." reads as if someone else said it.
- **Fix:** Keep the rule and blockquote only for the attributed customer line. Set the author's lines as unruled Breit statements at the same size, with a `--space-6` gap above, in a `<p class="sheet__thesis">`. That also answers anyone who reads a lone left rule as a template default. S, 15 min.

**Skip to content.**
- **Code:** Present on Work (`#main`) and Bio (`#top`). It's a Matte chip that drops in at the top left on `:focus-visible`, with reduced motion respected (`matte-page.css:218–223`).
- **Inside sheets:** The modal `<dialog>` makes the nav inert while a sheet is open, so the sheet's own first stop is Close. That's correct; no skip key is needed there.
- **Not verified:** The capture has no focus-state screenshot, so I couldn't check it visually.
- **One check:** Both targets are a `main` without `tabindex="-1"`. Chrome and Safari move the sequential-focus start correctly anyway, but a quick Tab test in Safari is worth 2 minutes.

**Bio measure.**
- **The measure is right:** About 72–76 characters a line at 1440 (fold: "I'm a Staff Product Designer with 11 years of experience. I lead product").
- **The cost:** The text column now ends at about 757 px while "A Little History" runs to about 970 and the photo panel starts at about 1030. That leaves a roughly 270 px empty band beside the copy.
- **My read:** It's acceptable, and it keeps the photo where it was. If it bothers him, end the title on the text's column or let the photo panel start one column earlier, as long as it stays on the 12-column grid.

**Tab titles.** Consistent: "Work · Brian Studwell", "Mazlan Builder · Brian Studwell" and so on, with the cover as "Brian Studwell". One nit: the page is titled "Design System" while the system is called Matte. That's fine.

**Work page (phone).** Unchanged and good, apart from the two items above (the glyph, and TIME vs. WHEN).

The Groom Lake card's Outcome reads "fell from 41% of losses to 3 of 18". That mixes a rate with a count, and the reader has to do the division. "From 41% to 17% of losses (3 of 18)" reads cleanly and matches the résumé's "41% to 17%" word for word. 3/18 is 16.7%, so the two already agree; only the form differs. S. Low risk either way; it's a craft note, not a claims note.

---

## Ruling on all-caps (refined)

His standing rule is sentence case, and he's open to small mono legends in capitals. Splitting by function, not component:

- **Keep capitals:**
  - Matte keys (nav, CLOSE, OPEN PROJECT, DOWNLOAD RESUME)
  - facts labels (ROLE, TEAM, WHEN)
  - section kickers ("05 BLAST RADIUS")
  - the sheet eyebrow
  - Work tags
  - table heads
  - the scrubber
  - Bio's era labels ("THE PRESENT", "2005–2014")

  These are one-to-four-word legends, the hardware-label idiom Matte is built on. Record this in DESIGN.md's Open questions as decided.
- **Move to sentence case:**
  - **Figcaptions** (`work.html:508, 540`). They are full sentences ending in full stops. A tracked-caps sentence is the contradiction. The worst case is Groom Lake's two-sentence "AN EXAMPLE OF GUIDANCE EMBEDDED IN THE MARKDOWN. PRAXIS TELLS AGENTS…", which is a paragraph in capitals. Keep them mono and muted, drop the tracking to about 0.02em.
  - **Bio's "WHO AM I?"** It's a question, i.e. a sentence, not a legend. "Who am I?" in the signal colour reads warmer, and the other era labels can stay as they are.

## Remaining craft issues (open, not new)

- **Builder:**
  - ask, spec and risk at full window
  - trust payoff zoomed out
  - film theme and tail
  - poster date
  - "several minutes"
  - "Finalize Specification" in risk, hazard and the og card
  - hazard crop edges
  - phone clips are texture
  - loop vs. play-once differs across studies
- **Blackbird:**
  - the evacuation route on the reel
  - JTBD "TBC" and the squiggle
  - the muster frame's Safe vs. Evacuating
  - intake card Title Case and "lockout"
  - agentic-intake length (55 s)
  - desktop device width (about 225 px)
- **Site:**
  - sliced side-column title
  - wall leftovers
  - Open project glyph and placement
  - Time vs. When
  - Work page ends without the Hiring line on phones
  - caption caps
  - "Safely Speeding up Configuration": by the Title Case convention he's chosen, the particle in a phrasal verb is capitalized ("Speeding Up"); the og card repeats it

## Ranked polish pass

| # | Edit | Evidence | Effort |
|---|---|---|---|
| 1 | Side column: keep the title whole; clip at a fact boundary or let facts scroll above a sticky index | `seg-blackbird-desktop-02`, `seg-mazlan-builder-desktop-08` | S–M |
| 2 | Remove `evacuation` from the reel; remove wall tiles 02, 08, 09, 14, 21 | `work.html:1006, 1209`; evacuation-light 0:00; wall frames | S |
| 3 | Captions to sentence case; Bio "Who am I?" | `work.html:508, 540`; `bio.html:72` | S |
| 4 | Pull quotes: rule only on the attributed customer quote; thesis lines unruled | `work.html:457, 1033, 1253, 1279, 1314` | S |
| 5 | JTBD image: fill "TBC", remove the squiggle, re-export | `seg-blackbird-desktop-02` | S |
| 6 | Trust re-cut: wide early, close-up on alert, MZ-0417 and "Apply the fix?"; "takes a moment" | trust 0:20, 0:25–0:31 | M |
| 7 | Film: one theme, end at 0:25; re-take the poster without the date or the seam | brightness trace; poster | M |
| 8 | "Finalize specification" in risk and hazard (re-record) and the og card | `v2.0/index.html:281`; og card | S + re-record |
| 9 | Risk close-ups (0:05, 0:25, 0:35); ask trimmed to about 25 s; spec held on the edge case | contact sheets | M |
| 10 | Intake strings: sentence-case card titles, "lock out", drop "Identify the Worker" when named; muster "Safe · en route" | `IntakeTriageData.swift:683–698`; film 0:17.5 | S + re-record |
| 11 | agentic-intake cut to about 30 s (0:15–0:45) | sheet | S |
| 12 | Open project glyph and placement; Time → When; Hiring line on the Work page; "Speeding Up" | `seg-work-phone-00/05/07` | S |
| 13 | Groom Lake "41% to 17% (3 of 18)" on the card, sheet and llms | `work-phone.txt`; résumé | S |
| 14 | Phone portrait cuts | phone segments | L |

## What to keep

- **The Blackbird intake order,** everywhere it appears: Immediate Actions, then "Once he's at the eyewash, I need to see the pump". Also agentic-intake's provenance tags ("You said / Your photo / Inferred"), the best visual proof of "every pre-filled field points back".
- **The hazard clip,** still the model for every re-cut.
- **Film 0:19–0:25:** the change set, NC-CSI-11 and Path to Prod.
- **Trust's story beats,** and the stepper now completing.
- **The section index that follows the reader:** right idea, needs only the top-edge fix.
- **The re-recorded wall tiles:** one persona system, Larkspur, and the dependency map.
- **Sentence-case tab titles** that name the open project.
- **The Bio measure.**
- **The Skip key as a Matte chip** that drops in on focus, with reduced motion respected.
- **The pull quotes' type:** Breit, balanced. Only the rule's scope should change.
