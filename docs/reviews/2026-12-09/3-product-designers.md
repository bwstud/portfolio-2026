# Peer product designer panel, round 2 (9 Dec): craft review

**What I looked at.** I read the brief, round 1's synthesis (README.md) and our round-1 report (3-product-designers.md). I looked at all 20 desktop segments of the Blackbird sheet and all 26 phone segments, the latter as a contact sheet with seg-blackbird-phone-00 and -09 at full size, plus the cover fold. I read the whole Blackbird text and checked the other sheets' texts for the round-1 items. In source I read `work.html` lines 930–1135 (the Blackbird bay and sheet) and 455–545 (sheet figure CSS), and DESIGN.md's caption, type and full-screen rules.

I opened every new image directly: the five new clip posters, `mazlan-actions-dark.webp`, the JTBD image and the three before screens. Because posters only show one frame, I pulled 12 evenly spaced frames from each new clip and from the hero film with ffmpeg, into the scratchpad only.

What I didn't do:
- I didn't play any clip with sound.
- I didn't use a real phone.
- I didn't re-measure contrast.
- I didn't re-check Bio, Experiments or the Work-page footer beyond their text and git history.

The phone frames in the captures are blank. I treat that as the known headless-capture artefact, because valid posters exist in the repo. I edited nothing.

---

## Round-over-round

| # | Round-1 finding | Status | Evidence |
|---|---|---|---|
| 1 | Mazlan Builder sheet shows no Builder UI | **Not fixed** | The sheet's image list is still only `mazlan-monaco-1200.webp` (mazlan-builder-desktop.txt:176) |
| 2 | Blackbird poster: Mazlan offline asks for a photo after an eye splash | **Partly fixed** | Gone from the sheet. The new offline clip is honest: "I Can't Read Photos Offline… I'll read it as soon as you're back online". But `mazlan-actions` is still in the Work-page wall's clip list (`work.html:947`), and that poster is unchanged. The same pattern also recurs online (see new issues). |
| 3 | Hero film draws the turn-by-turn route that the Reflection says was cut | **Not fixed** | seg-blackbird-desktop-00 at 0:19 shows a route drawn to a pin. My frame pull shows "West stair · 52 m · about 1 min · then to muster point B". The film file was re-committed (9e202ba) with the route still in it. |
| 4 | Agent moments live only in video; posters aren't the decisive frame | **Not fixed, and worse in Blackbird** | Four of the five new posters are the same Home screen (below). Groom Lake is unchanged. |
| 5 | Blackbird figures sit in the wrong sections | **Fixed** | Each stage now sits inside its section, after the paragraph it illustrates (`work.html:1036, 1048, 1067, 1081, 1109`) |
| 6 | Captions set as sentences in tracked capitals; 10px legends | **Not fixed** | `work.html:459` still has `text-transform: uppercase; letter-spacing: 0.1em` |
| 7 | Sheet contents list clipped at 04; active item lost | **Not fixed** | seg-blackbird-desktop-18: reading Reflection (07), the list ends at a faded "04 Field Agents" |
| 8 | Phone sheets are walls of text; landscape clips illegible | **Partly fixed** | Blackbird phone now has a visual every 3–4 screens, but each phone renders about 88px wide (seg-blackbird-phone-09). Groom Lake is unchanged. |
| 9 | Process-artefact mind map in Blackbird | **Regressed** | The map is still there, now as an SVG (seg-03/04/05), and a second process artefact was added: the JTBD table (seg-02) |
| 10 | Phones about 240px on desktop; show one at 1:1 | **Not fixed** | The device draws about 228px wide in an 863px stage (seg-07/09/13/16). Full screen exists, but the clips are 360×782 source (below). |
| 11 | "Work in progress" modal on arrival | **Not fixed** | work-desktop.txt still opens on "Work in progress… Go boldly" |
| 12 | Footer ASCII toy, mid-flip board, dissolve | **Not fixed** (no related commits since 8 Dec) | git log 9dd01ca..7b57cd4 |
| 13 | Metric and status mismatches across surfaces | **Not fixed** | Work still has "without losing an ounce of capability", "40+ customers live" and "declining week over week" (work-desktop-after-wip.txt:86–88). Groom Lake STATUS still says "Live". |
| 14 | MIT Media Lab citation unhedged | **Not fixed** | mazlan-builder-desktop.txt:118 |
| 15 | Experiments unordered; uncanny first card | **Not fixed** | Wicker Portrait is still first (experiments-desktop.txt) |
| 16 | Duplicate pull quote in Groom Lake | **Not fixed** | "AI assists when called on, and defers otherwise" appears twice |
| 17 | Bio phone: photo before text; WebGL fallback | **Not fixed** (no commits) | — |
| — | Show Blackbird's rationale and alternatives, offline "saved" and "uploaded" states, error recovery | **Fixed, in motion only** | agentic-intake, offline-intake and mazlan-recovery clips (frame pulls) |
| — | Swap the appearance-settings clips in Building to Test | **Fixed** | They're gone from the sheet. The offline clip replaces them. |
| — | Capability screens (NFC, dictation, geotag, muster) | **Partly fixed** | Dictation ("Voice · 0:16") and badge scan are shown. NFC/BLE asset autofill isn't in the sheet. |
| — | Odometer digits read aloud | **Unclear** | The text capture still shows the 0–9 runs. `matte.js:159` hides the reel art, but I couldn't confirm that the digits are hidden. |

**Score movement.**
- Text-contradicting visuals: round 1 counted 2. Today 1 is firm (the hero route), plus 1 soft (the photo is asked for before the safety step in two places), plus the old poster still on the Work page.
- Builder UI frames in its sheet: 0, as before.
- Our panel's read of Blackbird's visual evidence moves up a lot in *content*: the clips now show nearly every pattern the text describes. It moves *down* in *presentation*: posters, size and process artefacts.
- Overall we still read this as solid Staff, unchanged. Blackbird went from "contradicts itself" to "shows the right thing in a way most reviewers won't see".

**The new cover line.** "Agents do the work. People own the outcome. I design the space in between." It's better than round 1's line: shorter, it has rhythm, and it names a defensible position rather than a category. It reads well at the cover's Breit size (cover-desktop-fold). Two cautions:
- Without the old line's "high-stakes, regulated industries", the first screen no longer says where he's done this. One small identity line under it (round 1, Tier 1 #8) would put that back.
- "Agents do the work" is a little more absolute than his own case studies, where the agent drafts and the person submits. Most readers will take it as a slogan, not a claim, so we'd keep it.

---

## New issues introduced by the changes

1. **Four of the five new posters are the same Home screen.** I opened them directly:
   - `agentic-intake.webp`, `offline-intake.webp`, `workflow-walkthrough.webp` and `mazlan-recovery.webp` all show Home, with "Up Next: Pre-shift toolbox talk" and the shift schedule. The files differ in bytes; the offline one has dimmed signal bars.
   - `home-walkthrough.webp` is the sign-in screen.
   - Only the first film plays by itself; every other clip is held for its play key (`work.html:2375–2377`). So a reviewer who doesn't press play sees "Agent-assisted record creation in the field", "AI should own its mistakes" and "Working without a connection" captioned under the same home screen, three times in a row.
   - The agentic-intake clip doesn't even open on Home; its first frame is New.
   - This is the biggest craft problem on the sheet today, and it's cheap to fix.
2. **Safety comes after the photo request, again, online.**
   - In agentic-intake the worker says "there's a guy down here… he's been sprayed… I need to… get him to the eyewash". Mazlan's visible reply is "I need to see it. Before I tell you what this is, I need to see the pump." Immediate Actions arrive only after the photo.
   - Its own collapsed reasoning has already "Applied the hypochlorite handling rules: Water is correct… flush 15 minutes".
   - The hero film repeats the shape: "should I be doing something?" gets "I need to see it."
   - That contradicts rule 1 in the text ("the steps to prevent harm come before anything else").
   - **Fix:** one line before the photo request: "Yes, get him to the eyewash now and flush for 15 minutes. Water is right for hypochlorite. When you can, send me a photo of the pump."
3. **The clips break Brian's own rule from today.** DESIGN.md:302 says "A picture stays sharp at full screen… screenshots ship with enough pixels to fill the full screen view on a high-resolution screen." All five new clips are 360×782, H.264 only. Full screen is the only way to read them, and a 900px-tall retina view upscales them about 2.3×.
4. **A second process artefact.**
   - `blackbird-jtbd-1200.webp` is a screenshot of a requirements document: EPP-M-08, a Field/Detail table and a doc typeface that isn't the site's.
   - Its "Current solution" cell reads "TBC — to confirm before final submission".
   - A grammar-check underline is visible under "at the moment" (seg-blackbird-desktop-02).
   - Brian said not to use process artefacts as visuals. He has added one, and it reads as an unfinished internal doc, a white slab in a dark sheet.
   - It sits directly before the mind map, so "The Map" is now two white process panels and no product.
5. **Phone presentation shrinks the device.** On a 390px phone, the 16:10 stage leaves the device about 88px wide (seg-blackbird-phone-09). That breaks DESIGN.md's "On a phone… don't shrink the whole desktop panel to make it fit" and "Phones get the real thing". On desktop about 74% of each stage is empty black.
6. **The product has four names.**
   - "NextGen EHS Mobile app" (hero caption).
   - "the new Ideagen EHS mobile app" (focus-areas caption).
   - "EHSQ-E Mobile" (the SVG's centre node).
   - "Sign in to EHSQ Enterprise" (the home-walkthrough sign-in), all on top of "Blackbird".
   - **Fix:** pick one name for the app and use it in every caption.
7. **Continuity slips in the prototype.**
   - The sign-in types "maya.okafor", but the profile is "Maya Torres".
   - A "Simulate Scan" link (a prototype debug control) is visible on the Profile screen.
   - Mazlan's in-chat headings are in Title Case ("I Can't Read Photos Offline", "How Do You Want to Fix It?"), which makes the agent sound robotic next to its plain-spoken copy.
   - "Neutralise" is British spelling on an American-English site.
   - Each is small; together they're the kind of thing an Apple or Linear reviewer notices.
8. **Captions don't match, against DESIGN.md:62.**
   - The three device labels ("EHSQ Enterprise", "ProcessMAP", "Workforce Safety") have no full stop.
   - "Blackbird's Home, Profile, and New Screens blend…" has stray capitals that the uppercase CSS hides. They'll show the moment the caps come off.
   - The forms are mixed: noun phrases, gerunds and one opinion ("AI should own its mistakes.").
9. **The Intro's new ask line is inverted.** "The sum is greater than the whole of its parts" reads as a garbled version of "the whole is greater than the sum of its parts". It's his voice and his call, but as the first Breit line in the case study it will read as a slip, not a twist.

---

## Panel verdict

Blackbird's new clips are the best agent-UX evidence in the portfolio. Rationale and alternatives, field provenance ("From your profile"), the manual way out ("Choose another form"), an honest offline mode with saved-and-synced states, and a four-step recovery that strikes through the wrong values and redacts the report: the text now has pictures behind nearly every claim. But almost none of it is visible at a glance. Four identical Home posters, 228px devices on desktop and 88px on phone, 360px sources that blur at full screen, two process artefacts at the top, and a hero that still shows the route that was cut. The rest of round 1's craft list is untouched, as the brief expected: caps captions, the clipped contents list, the modal, Builder's missing UI.

---

## Per-company reads (each is one panelist's read, not a claim about how the company hires)

- **Stripe.** The recovery clip is the right kind of artefact: the mistake, the correction and the audit, all on one surface. They'd still say the claims across surfaces don't match (Work vs. Builder sheet, Groom Lake "Live"), and nothing there changed.
- **Anthropic.** They'd be most moved by mazlan-recovery: "I trusted out-of-date drawings over her description", the old values kept struck through, and the report that tells her what was left out. That's calibrated trust shown, not described. They'd flag the photo-before-safety turn immediately, and they still want Builder's UI.
- **Google.** They'd credit the placement fix and the full-screen viewer. They'd mark down legibility: 8px in-phone text on desktop, an 88px device on phone, and the caps captions still at `work.html:459`.
- **Microsoft.** The workflow-walkthrough (Search, INC-2026-0609, Workflow sheet, Incident review, Submit, "moves on to Investigation results with Dan Hawthorne") is real enterprise craft: assignment rules, due dates, required-field counts. It's exactly their world, and it's hidden behind a Home poster.
- **SpaceX.** Round 1's disqualifier is mostly gone from the sheet, but the pattern lives on: a sprayed worker, and the agent asks for a photo first. They'd also call out the hero's route (still there) as a cut feature presented as the product.
- **Harvey.** Field provenance ("From your description", "From the site drawings", "Unconfirmed", "Inferred") is the citation pattern they asked for. It's in Blackbird, in motion. Put it on a still and it's the interview. Mazlan's citations still aren't shown in Groom Lake or Builder.
- **Ramp.** Five clips total about 3.3 minutes, each behind a play key. They won't press five play buttons. They want the decisive frame on the page.
- **Apple.** The before trio (three real home screens) is a good, honest "before". The device render is nice. Showing a phone at 88px on a phone is the opposite of what they'd do. They'd also catch Maya Okafor/Torres, the Title Case chat headings and the "Simulate Scan" link.
- **Linear.** The contents list still drops 05–07 at 900px; nothing changed. They'd like the stage's scrubber parts and dislike the 74% empty stage.
- **Cognition.** Badge scan feeding identity into the agent, and "what would change it" in the reasoning, are agent-supervision moments they'd probe. Unchanged elsewhere: they still want a Praxis before/after of an agent building from it.
- **ElevenLabs.** Voice is now shown: transcripts with "Voice · 0:16" and a spoken correction in the recovery clip. Misheard dictation, which the Reflection names, still isn't shown.

---

## Blackbird, visual by visual

**1. Hero film** (seg-blackbird-desktop-00; caption "Highlights from the NextGen EHS Mobile app.")
- Still the densest, most realistic product frame on the site. The blurred wall behind the phone is a good stage.
- **Problem:** at 0:19 it shows "West stair · 52 m · about 1 min · then to muster point B" with a route drawn on the floor plan. The Reflection says that flow was cut.
- **Fix:** recut that section to the surviving rough-location map with check-in. Or, cheaper, caption it: "…including turn-by-turn evacuation, which we later cut." Also fix the "I need to see it" turn in its spill sequence (new issue 2).
- On phone the film sits below about one screen of facts (seg-blackbird-phone-00). That's acceptable.

**2. JTBD example** (seg-02; "An example job, as mapped from Workforce Safety.")
- It's a process artefact. It's legible at desktop, but it's a document screenshot with "TBC — to confirm before final submission" and a grammar-check squiggle.
- It argues "we were rigorous", which the sentence "We mapped 133 jobs" already does.
- **Fix:** remove it. If he wants a picture there, use one of the before screens or the shipped screen that answered that job: the evacuation check-in "I'm safe · recorded on this device · queued for the roll call" from the hero. Job and answer in one frame, and it's product.

**3. Focus-areas map** (seg-04/05)
- About 1.5 screens of hand-drawn-style nodes on white, plus a "Capability groups" legend that repeats all 20 nodes, so the information appears twice.
- Its centre node says "EHSQ-E Mobile".
- Still a process artefact, now sharper.
- **Fix:** cut it, or replace it with the real tab bar (Home, Inbox, Scan, New, Search, visible in every clip) plus four capability stills.

**4. Before trio** (seg-06; EHSQ Enterprise, ProcessMAP, Workforce Safety)
- The best addition. These are real, legible, honest befores, and they illustrate the bulleted paragraph directly above them.
- Small things:
  - The Enterprise shot opens on a "Cache loading was interrupted" banner. It's either a gift (the old app's brittleness) or an accident; caption it if intended.
  - The status bars are a mix of Android and iOS.
  - The Workforce shot shows a scannable QR code and a named person. Confirm it's a test account.
- Add full stops to the three labels, or style them as labels rather than captions.

**5. Home walkthrough** (seg-07/08; "Blackbird's Home, Profile, and New Screens blend…")
- The poster is the sign-in screen, the least informative frame.
- The clip itself is good: Home, Training & Certification with expiry chips, the Profile pass with "Add to Apple Wallet", New with "Or start with an assistant", then Forms. It also switches from dark to light partway through, uncaptioned.
- **Fix:** use the Home frame as the poster. Remove "Simulate Scan". Fix the username.

**6. Workflow walkthrough** (seg-09/10; "Completing an incident review.")
- The strongest enterprise clip: the workflow sheet with assignment rules, "3 of 4 filled", required-field chips, and a toast saying "Submitted · Investigation results is with Dan Hawthorne".
- It illustrates "Enterprise's workflow model would be the standard". The caption could say so: "Enterprise's workflow model, on a phone: completing an incident review."
- The poster is Home.
- **Fix:** use the workflow-sheet frame (step 2 of 5) as the poster.

**7. Agentic intake** (seg-11/12; "Agent-assisted record creation in the field.")
- The content matches the text exactly: reasoning activities, "Considered near-miss, didn't pick it", "High confidence", "Choose another form", and a First report where each field says where it came from.
- Problems: the photo-before-safety turn, a Home poster, and 59 seconds long.
- **Fix:** add the safety line first. Make the poster the Recommended Actions and alternatives frame. Consider a still of the provenance-marked First report beside the device, in the stage's empty space.

**8. Recovery** (seg-13/14; "AI should own its mistakes.")
- The single best visual on the site. It plays the four rules in order: "Stop, if you've started", "I Got That Wrong / I'm sorry", the Correct / Talk to a Person options, then "Reported to the Mazlan team" with "Left out: your name, the site, the location".
- The poster is Home.
- **Fix:** use the "Corrected" frame (struck-through values) as the poster. Change the caption to describe rather than editorialise: "Mazlan withdraws wrong advice, corrects the record and reports the mistake."

**9. Offline intake** (seg-16; "Working without a connection.")
- It fixes round 1's contradiction cleanly:
  - An "Offline" capsule.
  - "I'm working from what's on this phone".
  - Immediate Actions *first*.
  - "I Can't Read Photos Offline".
  - "Stored on this phone. It's safe if you close the app or your battery dies."
  - The capsule going "Offline · 2 waiting to send", then "Back online · sending 2", then "Synced", then "What the Photo Shows".
- It shows all three bullets of the Offline list.
- The poster is Home, but with dimmed bars.
- **Fix:** use the "Saved on This Phone" frame as the poster.

**Framing, across all stages.** The 16:10 stage gives the clips the same rhythm as the hero film, which is good. But at 228px wide the in-phone text displays at about 8px.

Three options, best first:
- (a) Make the stage taller (4:5) so the device draws at about 390px, which is 1:1 with iOS points.
- (b) Keep 16:10 and use the empty sides for one or two key-frame stills with a short annotation each.
- (c) On phone, drop the stage below 600px and show the device at about 75% of the width.

In every case, re-export the clips at 2× (720×1564) to satisfy DESIGN.md:302.

---

## Remaining site craft issues (unchanged since round 1)

- **Caps:**
  - Sheet captions, section heads and facts labels (`work.html:393, 397, 401, 459, 491`).
  - The nav and Close key (seg-blackbird-desktop-00: "CLOSE").
  - The cover's "RECENT WORK" (cover-desktop-fold).
  - Brian's standing rule says no caps. The urgent ones are the sentence-length captions.
- **The contents list** in the sheet's side column (`work.html:516–520`). It's still clipped at 04 on Groom Lake and Blackbird.
- **The WIP modal** on Work.
- **Builder:** no product UI.
- **Groom Lake:**
  - The agent moments are video only.
  - The Praxis markdown and PR screenshots are illegible.
  - The pull quote is duplicated.
- **Metric mismatches** on the Work page, and Groom Lake's "Live".
- **The MIT citation.**
- **Experiments order.**
- **The phone Close key** is about 58×28px (seg-blackbird-phone-00); the target is 44px.
- **The Work-page footer toy and the board's re-flip.** There are no commits on either.

---

## Ranked problems

| # | Problem | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Four new posters show the same Home screen, and the clips are held for play, so the decisive moments are invisible by default | md5 differs but the image is identical in `agentic-intake/offline-intake/workflow-walkthrough/mazlan-recovery.webp`; `work.html:2375–2377` | Re-cut each poster to its decisive frame (listed above) | S |
| 2 | Mazlan Builder sheet has no Builder UI | mazlan-builder-desktop.txt:176 | Round 1's list: chat plus spec, a risk with its control, a reasoning trace, the gate | M |
| 3 | Hero film shows the cut route | seg-00 at 0:19; film frames | Recut to rough location, or caption it as cut | S–M |
| 4 | Photo requested before the safety step, online | agentic-intake frames 3–5; hero film | One safety line first, then the photo request | S (re-record) |
| 5 | Two process artefacts lead the Map (JTBD, focus-areas) | seg-02, -04, -05 | Cut both. Use the evacuation check-in still and the tab bar instead. | S |
| 6 | Devices too small: about 228px desktop, about 88px phone | seg-09, phone-09 | Taller stage or 1:1 device; no stage on phone | M |
| 7 | Clip sources are 360px; they blur at full screen | `ffprobe`: 360×782; DESIGN.md:302 | Re-export at 2× | S–M |
| 8 | Caps captions; captions don't match | `work.html:459`; three labels without full stops; "New Screens" | Sentence-case mono; full stops; one form | S |
| 9 | Product named four ways | hero caption, focus caption, SVG, sign-in | One name everywhere | S |
| 10 | Contents list clipped | seg-18 | Auto-scroll the active item into view | S |
| 11 | Old offline frame still in the Work wall | `work.html:947` `mazlan-actions` | Remove it from `data-clips` | S |
| 12 | Prototype continuity slips | maya.okafor vs. Maya Torres; "Simulate Scan"; Title Case chat headings | Fix in the Swift build and re-record | S–M |
| 13 | WIP modal; metric mismatches; MIT citation | as round 1 | as round 1 | S |
| 14 | Intro's ask line reads inverted | blackbird text line 1 of 01 | "The whole is greater than the sum of its parts", or his own twist made unmistakable | S |
| 15 | Experiments order; Bio phone; footer toy; phone Close key | as round 1 | as round 1 | S |

---

## Keep

- **The five new clips' content.** The recovery and offline clips especially are the differentiator: they show trust behaviour, not just claim it. Don't cut them. Fix how they're presented.
- **The before trio**, and its placement right under the bullets it illustrates.
- **The stage-and-scrubber framing on desktop**, which gives the clips one rhythm with the hero film. Just let the phone be bigger in it.
- **Continuity across clips.** INC-2026-0609, P-204, Bay 4, Leo Marsh and Dan Hawthorne recur from intake to workflow to offline, which makes the prototype read as one product.
- **Field provenance labels** ("From your description", "Unconfirmed", "Inferred"). Put one on a still.
- **The new cover line.**
- Everything in round 1's keep list still stands: the bay format, the question-led heads, the honest reflections, and Matte.

Frame grabs I made for this review (scratchpad only): /private/tmp/claude-501/s/423568886051/scratchpad/pd2/agentic-intake-tile.png, /private/tmp/claude-501/s/423568886051/scratchpad/pd2/offline-intake-tile.png, /private/tmp/claude-501/s/423568886051/scratchpad/pd2/mazlan-recovery-tile.png, /private/tmp/claude-501/s/423568886051/scratchpad/pd2/workflow-walkthrough-tile.png, /private/tmp/claude-501/s/423568886051/scratchpad/pd2/home-walkthrough-tile.png, /private/tmp/claude-501/s/423568886051/scratchpad/pd2/film-tile.png, /private/tmp/claude-501/s/423568886051/scratchpad/pd2/bb-phone-all.png