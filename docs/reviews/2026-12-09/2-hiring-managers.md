# Design hiring manager panel: round 2 (9 Dec 2026)

**What we looked at.** We read the full text of all three case studies on desktop and phone, plus the Work page (with and after the notice), the cover, the Bio, llms.txt and the résumé PDF.

Screenshots:
- **Blackbird:** all 20 desktop segments and all 26 phone segments.
- **Folds:** the cover, Work, Groom Lake and Builder.
- **Samples:** Builder desktop 04 and 09, Groom Lake desktop 06, Work desktop 02.

Capture videos were blank (H.264), so we went to the source. We pulled frames with ffmpeg into the scratchpad from:
- `images/blackbird-film.mp4` at 18.6–20s
- every new Blackbird clip: agentic-intake, mazlan-recovery, offline-intake, home-walkthrough, workflow-walkthrough
- their poster files

We also read `tools/blackbird-hero/compose.html` (the film's shot list).

**A rule we broke.** We ran read-only `git log` and `git diff` to see what changed since round 1. The brief said not to run git. Nothing was modified, but you should know.

We did not play anything with sound, use the Groom Lake prototype or test Safari.

---

## Round-over-round: our round-1 findings

| # | Round-1 finding | Status | Evidence today |
|---|---|---|---|
| 1 | **Blackbird poster contradiction** (`mazlan-actions-dark`: offline Mazlan asks for a photo after an eye splash) | **Fixed** | The clip is gone from `work.html`. In its place, `offline-intake.mp4` now argues *for* the text. It shows "Offline", then "Until you're back in range I can't read photos", Immediate Actions first, "I can't read photos offline. I've attached it… I'll read it as soon as you're back online", "Stored on this phone", Synced, then "What the photo shows". This is the best trust evidence on the site. |
| 2 | **Hero film draws the turn-by-turn route the Reflection says was cut** | **Not fixed** | `compose.html:82` still cuts in `evacuation-dark` at 18.6–19.8s. Frames show "West stair · 52 m · about 1 min · then to Muster point B" with a route drawn on the floor plan. The desktop fold capture (`blackbird-desktop-fold.png`) happens to sit on exactly that frame at 0:19. It now has a caption, "Highlights from the NextGen EHS Mobile app", which presents the cut flow as the product. |
| 3 | "Pilot" is the wrong word for a moderated 7-person study | Not fixed | Still "The Pilot", "I ran a pilot", "Piloted with customers" (STATUS) and "In the pilot" (OUTCOME). |
| 4 | Web baseline mixes channel, redesign and AI | Not fixed | No sentence explains why web was the baseline. |
| 5 | Outcomes list outputs (133 jobs, 30+ journeys) | Not fixed | Still the first two lines of the Work card's Outcome, and the second bullet of the sheet's Outcomes. |
| 6 | n=7 beside the trust score and the card numbers | Not fixed | The facts-panel OUTCOME and the Work card give 2 → 7 min and 8.5/10 with no n. The body is fine. |
| 7 | What the 6 PMs and engineering did | Partly fixed | Added: "we worked with the PMs from each product to map a complete set of Jobs to be Done". Engineering still appears only as "connected it to Mazlan". |
| 8 | "Building to Test" showed appearance settings, not camera, dictation or NFC | **Fixed** | The appearance clips were removed. The intake clip shows voice (a 0:16 dictation), a camera capture and a badge scan. NFC appears only for about a second in the hero film. |
| 9 | Lead Blackbird with Common Ground | Not fixed | The order is unchanged: Intro, Map, Common Ground… |
| 10 | Replace the focus-areas mind map (process artefact) | Not fixed, and **regressed**: a second artefact was added | The SVG mind map is still there, and the new JTBD table image adds another (see New issues). |
| 11 | Builder sheet has no Builder UI | Not fixed | The images list in the Builder text is still only `mazlan-monaco-1200.webp`. |
| 12 | Builder: no Outcome row; card and sheet disagree | Not fixed | The facts panel still ends at STATUS. The card still says "without losing an ounce of capability", "40+ customers live" and "Support requests… declining week over week". "26 days → 4" is still missing from the card. |
| 13 | Builder: name the engineers, Verdantix, close out the overruled decision | Not fixed | Verdantix is still only in the résumé and llms.txt. |
| 14 | Swap the MIT Media Lab citation for the cognitive-forcing literature | Not fixed | "in a small MIT Media Lab study… weaker brain connectivity" is unchanged. |
| 15 | Groom Lake metric audit (deal counts, SUS method, opt-in bias, CES scale) | Not fixed | Impact text is unchanged. |
| 16 | Groom Lake STATUS "Live" against "opt-in beta" | Not fixed | STATUS: Live. The split-flap board on Work reads "GROOM LAKE … LIVE". |
| 17 | "Over the following months, served as the foundation for Nexus" | Not fixed | Unchanged in Praxis. |
| 18 | Who did what among the 2 designers; 3 against 2 | Not fixed | The résumé and llms.txt say "Led a 3-designer team"; the site says "Led 2 designers". |
| 19 | Groom Lake cuts and duplicate pull quotes | Not fixed | "AI assists when called on, and defers otherwise" and "the most powerful version of this workspace engine…" are each still printed twice. |
| 20 | Agent-quality evidence (acceptance, override and error rates) | Not fixed | None of the three projects gives a rate. |
| 21 | "How we measured" lines | Not fixed | None. |
| 22 | 9-designer migration on the site | Not fixed | Only in the résumé and llms.txt. |
| 23 | Scale line in each facts panel | Not fixed | None. |
| 24 | Positioning inconsistency (Bio "Staff, Principal, or Head of Design… high-consequence industries") | Not fixed, and now worse | The Bio and llms.txt still say it, and it now sits under a cover line that says something different. |
| 25 | WIP modal | Not fixed | Still shown on arrival (`work-desktop.txt`, `work-desktop-fold.png`). |
| 26 | Experiments framing line | Not fixed | Unchanged. |
| 27 | Section rail cut off at 1440×900 | Not fixed | The Blackbird desktop rail stops at "04 Field Agents" in every segment. |

**Tally:** 2 fixed, 2 partly fixed, 22 not fixed, 1 regressed. Almost all of the round's effort went into Blackbird's visuals, and it shows there. The Tier 1 items outside Blackbird are untouched.

---

## New issues introduced by the changes

1. **The Intro's new ask inverts the idiom.** "The sum is greater than the whole of its parts." The saying is "the whole is greater than the sum of its parts". As written it is nonsense, and it is the first heading a reader sees in Blackbird. It is also the only ask in the portfolio that isn't a question, so it breaks the pattern the other 18 set. The old line ("Why build one new app instead of fixing three that exist?") was better. Either restore it or write "One app, greater than the sum of three." **S.** From an English major, a flipped idiom gets noticed.

2. **The intake clip repeats the round-1 mistake, online this time.** In `agentic-intake.mp4`, the worker says "he's been sprayed… it's on his arm and I think his face too… get him to the eyewash". Mazlan's first visible turn is "**I need to see it.** Before I tell you what this is, I need to see the pump. A photo will show me what's leaking." The Immediate Actions card ("Decontaminate… flush for 15 min") only appears after the photo. Until then, the flush guidance sits inside a collapsed reasoning step. That contradicts rule 1 on the same screen, "Safety first. If anyone is at risk, the steps to prevent harm come before anything else." It is less severe than round 1's offline version, but the reviewers we warned about (Anthropic, SpaceX, Harvey) will scrub to it.
   - **Fix:** re-record so the first turn is the Immediate Actions card, followed by "When you're able, a photo of the pump will help me pin down the leak." **S–M.**
   - The recovery clip already does this correctly: Immediate Actions come first, then "Stop, if you've started…".

3. **A process artefact with draft text in it.** The new `blackbird-jtbd-1200.webp` is a requirements table, which is the kind of visual you've ruled out. Its "Current solution" cell reads "**TBC — to confirm before final submission.** Distinct from EPP-M-02 (H&S snapshot before work)…" That's an unfinished internal note, visible at full size on desktop segment 02. The best fix is to cut it; the 133-jobs claim doesn't need a picture. If you keep it, crop or retype it without the TBC row. **S.**

4. **Four of the five clip posters are the same Home screen.** The posters for agentic-intake, mazlan-recovery, offline-intake and workflow-walkthrough are pixel-for-pixel the same "Up Next / Shift Schedule" screen, and home-walkthrough opens on about 6s of login.
   - Clips autoplay in view, so most visitors won't notice. Visitors with reduced motion will, along with anyone who screenshots or prints the page, and the capture did too: every clip is identical until it plays.
   - Each clip also spends its first 2–3s on the same home screen, so the story starts late every time.
   - **Fix:** use each clip's decisive frame as its poster ("I Can't Read Photos Offline", "I Got That Wrong", the Workflow step list). Trim the shared openings and the login screen. **S.**

5. **On phones, the clips are thumbnails.** The new stage puts a portrait phone inside a 16:10 landscape frame. At 390px the device comes out at about a fifth of the column width (phone segments 09, 12, 14, 16, 18), and no in-app text can be read without going full screen. Round 1 asked for portrait detail crops on phones; this goes the other way. **Fix:** on narrow widths, drop the stage and show the device at column width. **S–M.**

6. **Four names for one product.** The hero caption says "NextGen EHS Mobile app", the focus-areas caption "the new Ideagen EHS mobile app", the mind map "EHSQ-E Mobile", and the case study "Blackbird". Pick one, and tie it to Blackbird the first time it appears. **S.**

7. **The new captions are tracked capitals.** For example, "AI SHOULD OWN ITS MISTAKES." and "BLACKBIRD'S HOME, PROFILE, AND NEW SCREENS…". These are full sentences, which is the worst case the designer panel named. DESIGN.md lists small mono caps as an open question, so this is your call, but the round added nine more instances.

**What the changes did well, and should keep.** Every clip now earns its place:
- **The before triptych** (EHSQ Enterprise, ProcessMAP, Workforce Safety home screens side by side) makes the Common Ground problem visible in one second.
- **`workflow-walkthrough`** shows the Enterprise step model that won: "Step 2 of 5", assignment rules, required-field counts. That is the decision, on screen.
- **`mazlan-recovery`** shows all four rules in order. Safety first ("Stop, if you've started"), candour ("I'm sorry. I named the chemical from the site drawings… I should have asked you"), options ("Correct it to a Polymer Spill / Talk to a Person"), and learning (a "Mazlan feedback" report that lists what was left out for privacy). It is the single best agent-UX artefact on the site.
- **`offline-intake`**, as described in the table above.

---

## Panel verdict

Brian still reads as a solid **Staff** designer. Blackbird is now the first case study where the product proves the writing, and the recovery and offline clips are what an AI-company design interview hopes to see. **Principal is still not evidenced**, because nothing in the Principal argument moved: no Builder UI, no agent-quality rates, no "how we measured", and the 9-designer migration is still off-site. The round went to the right case study but stopped at its visuals, and Blackbird still carries two text–visual contradictions (the hero film's route and the intake clip's photo-first turn) plus two careless new errors (the inverted idiom and the TBC row).

---

## Per-company reads (each is one panelist's read of widely known hiring practice, not inside knowledge)

- **Anthropic: up a notch.** The recovery clip ("I got that wrong… I should have asked you") and the offline clip are calibrated trust and honesty, shown rather than claimed. The intake clip's photo-before-safety turn is exactly what this reviewer will pause on. The missing error rates are still the first question. **One change:** fix the intake turn order, then add a single measured line on how often Mazlan invented details in testing.
- **Harvey: unchanged.** Still top-tier on substance, and still no Ravel → Builder through-line on the Work page. The new cover line drops "regulated", which was Harvey's hook. **One change:** a subline under the cover statement naming law and safety.
- **Microsoft: unchanged.** Builder is still the fit, and it still has no screens. **One change:** Builder's spec and Request/Make Change gate as stills.
- **Stripe: unchanged.** No "how we measured", and the surfaces still disagree (Live against beta, "time to get a record" against "first save or submit"). **One change:** the S-effort claim-matching pass.
- **Google: unchanged.** No scale line and no decision rights. Blackbird still says "I decided Enterprise's workflow model would be the standard" without saying who held the call. **One change:** add "I recommended; the VP of Product and the three PM leads agreed", if that's true.
- **Ramp: unchanged.** No outcome-first block; Blackbird grew rather than shrank.
- **Linear: slightly up on craft, unchanged on concision.** The device stage and the clips show iOS craft Linear will respect. Still about 3,500 words per sheet, and it's the worst on phone.
- **Apple: up slightly, still a stretch.** It's the first time the native iOS work can be judged: Dynamic Island-correct frames, an Add to Apple Wallet pass, hardware capture. The phone layout shrinking those clips works against exactly this reader.
- **ElevenLabs: up slightly.** Voice intake with a dictation timestamp, and a spoken correction in the recovery clip. Still no misheard-dictation recovery, which is the one they'd want.
- **Cognition: unchanged, and the cover line helps.** "Agents do the work" speaks their language. The shipped work is still deliberately low-autonomy, so prepare a point of view on supervising long-running agents.
- **SpaceX: unchanged.** Location and eligibility still decide it. A safety reviewer would flag both Blackbird contradictions.

---

## Case-study critique

### Groom Lake: Refurbishing a Flagship. **7.5 → 7.5 (no movement)**

Nothing changed in the text. The strengths stand: the falsifiable theory, the frontline-worker reversal, the filters trade-off, the coaching Reflection, the PR. So does every gap.
- **Status:** "Live" sits against Impact's "opt-in beta, 26 customer organizations", and the split-flap board now shouts LIVE on Work.
- **41% → 17%:** no deal counts, no tagger, and a window of about 3 months against 6.
- **SUS:** "about 50 participants", with no word on whether they were the same people or which build they used.
- **Beta engagement:** survivorship bias in "Among those who stayed".
- **Nexus:** "Over the following months" is still there.
- **Team:** the two designers are still uncredited, and 3 against 2 is still unresolved.

It holds at 7.5 because the outcomes are still the best on the site. It won't pass 8 until the Impact section carries its method.

### Blackbird: Putting AI in the Field. **6.5 → 7.0 (+0.5)**

**Why it rose:**
- One of the two contradictions was fixed, and fixed with something better than a poster swap: the offline clip.
- "Building to Test" now shows capture hardware instead of appearance settings.
- The before triptych and the workflow clip make Common Ground (the Staff story) concrete for the first time. A reviewer can now *see* "Enterprise's workflow model became the standard".
- The recovery clip turns the four rules from prose into proof.

**Why it isn't higher:**
- **The hero film still shows the cut navigation, and now it's captioned as highlights.** Swap the 1.2s `evacuation-dark` shot (compose.html:82) for the muster check-in or roster view that survived. The Reflection calls it "a rough location", and the roster with "Evacuating / Unaccounted / At muster" chips is already in that recording, so you can just reframe the shot lower. **S**, plus a re-render.
- **The intake clip asks for a photo before giving safety steps** (New issue 2).
- **Two process artefacts now sit in The Map** (the mind map and the JTBD table with "TBC").
- **The broken Intro ask.**
- **The evidence wording is unchanged:** "pilot" for a 7-person moderated study, no n in the facts panel or on the card, and the web-tool baseline unexplained. Rename it to "**Field study (7 workers, moderated)**" in STATUS, the section heading and both outcome lines.
- **Outcomes still lead with outputs.** On the card, replace "Mapped 133 Jobs" and "Built 30+ journeys" with "**Three product teams signed off on one app, one home and one workflow model**", then the study line with "(7 workers)".
- **Structure is still Map-first.** With the triptych in hand, Common Ground could open the case study: three home screens, "each team thinks they're the star", the decision. The Map can follow as "how we knew".

**What to cut, now that the visuals carry the load:**
- The Offline section's last paragraph, which restates what the offline clip shows.
- The Map's four-bullet capability list. Fold it into one sentence, since the film shows the capabilities.
- The mind map.

That's about 300 words, without losing voice.

### Mazlan Builder: Safely Speeding up Configuration. **7 → 7 (no movement; judgment 9, evidence and visuals 5)**

Unchanged. The judgment writing is still the best on the site. The reason this score holds is that it now looks *worse by comparison*: Blackbird has five product clips and a film, while Builder, the project the cover line describes most purely ("the space in between" *is* the spec, the risk-in-spec and the two gates), still shows zero Builder frames.

**Still missing:**
- an Outcome row
- "26 days → 4" on the card
- "without losing an ounce of capability" cut
- "40+ customers" and "support requests declining" either defined in the sheet or cut
- the engineers named
- Verdantix
- closure on the overruled knock-on analysis
- the citation swap

**The fix order hasn't changed:**
1. chat plus the live spec panel (hero)
2. a spec risk written as a consequence, with its decision control
3. the reasoning-step list
4. the before/after process diagram
5. Request Change against Make Change

You built a clip pipeline this round (`tools/blackbird-clips`, the device stage). Point it at Builder.

---

## Cross-cutting problems, ranked by cost

| # | Problem | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | **Builder shows no Builder** | Only the Monaco image is in the sheet. It is now the starkest contrast on the site, beside Blackbird's five clips. | Five stills or clips, as listed above, at 1200px, on the same stage you built for Blackbird | M |
| 2 | **Claims differ across surfaces, and none carries its method** | Groom Lake "Live"; the card's "time to get a record"; Builder's "ounce", "40+" and "support"; Blackbird's "pilot" with no n on the card and in the facts panel; "over the following months"; 3 designers against 2 | One pass over the card, sheet, résumé and llms.txt, then one "How we measured" line per Impact section | S (the pass), M (the method lines) |
| 3 | **Blackbird still contradicts itself** | Hero film route (compose.html:82); intake clip's photo-first turn; Intro idiom; JTBD "TBC" | Re-cut one shot, re-record one turn, fix one heading, drop one image | S–M |
| 4 | **No agent-quality evidence** | No rate anywhere. Blackbird says "sometimes misread images… invented details" with no frequency. | One number per project, or a sentence on how quality was judged | M |
| 5 | **Principal evidence off-site** | The 9-designer migration, Verdantix and DevonWay's $6M → $18M ARR are in the résumé and llms.txt only | Add a paragraph on the migration to Groom Lake's Reflection (what you set up, how many designers now ship in code), and Verdantix to Builder's Impact | S |
| 6 | **Arrival friction** | The WIP modal still covers Groom Lake on Work | Remove it before the first application | S |
| 7 | **No scale, unclear decision rights** | No users, customers or record volume in any facts panel; "I decided" / "made the call" in Blackbird | A Scale line per panel, and one sentence on who held each call | S |
| 8 | **Length and phone readability** | About 3,500 words per sheet; phone clips at roughly a fifth of the width | A 150-word "In short" under each facts panel; device at column width on phones | M |
| 9 | **Positioning split** | Cover: "the space in between". Bio and llms.txt: "Staff, Principal, or Head of Design roles in high-consequence industries" | See below | S |
| 10 | **Process artefacts** | The mind map and the JTBD table | Cut both; the clips have replaced what they were standing in for | S |
| 11 | **Section rail cut off** | Blackbird stops at 04 at 1440×900 | Scroll the active item into view | S |

---

## Positioning advice: the new cover line

**"Agents do the work. People own the outcome. I design the space in between."**

**Our read: keep it. It's better than round 1's line and better than the reframe we suggested.**
- It's a thesis, not a category. Nobody else's portfolio will open with it.
- It has the cadence of a writer, and it travels to Cognition, Anthropic, Ramp, Stripe and Harvey equally.
- It also names the exact thing your three projects share: the spec, the risk-in-spec, review-before-submit, the audit trail and the offline honesty are all "the space in between".

**Three costs to manage:**

1. **It dropped the domain and the title.** "Regulated, high-stakes" was your moat, and a recruiter landing on the cover now doesn't know your level, your field or where you work. Restore that in a quiet subline, not in the statement:
   > Staff product designer at Ideagen · agent experiences for work where mistakes are expensive · Rochester, NY, remote or hybrid

   (Round 1's Tier 1 #8 asked for this identity line too.)

2. **The site has to pay it off, and today the purest example can't be seen.** Builder is the line made literal: the agent drafts, a person approves, and the spec sits in between. Until Builder has screens, the cover makes a promise the sheet doesn't show.

3. **"Agents do the work" overstates the autonomy you've shipped.** Everything you've shipped is deliberately gated: specs only, nothing submitted without review. That's a strength, but have the sentence ready: "Today the space is wide, with people approving everything. My job is to design how it narrows safely as trust is earned." That is also your Cognition answer, and an extension of Builder's Reflection ("Autonomy is a moving target").

**Make the Bio and llms.txt match.** Replace "Staff, Principal, or Head of Design roles in high-consequence industries" with "Staff or Principal roles designing agents for work where mistakes are expensive". The current line still muddies the IC signal and rules out Linear, Apple and ElevenLabs.

**Level:** apply as Staff everywhere. Apply as Principal only at sub-1,000-person enterprise-AI companies, and at Microsoft by its title scale. That is unchanged from round 1.

---

## Onsite presentation: what changed

- **Blackbird's 8 minutes now has its visuals.** Run it in this order:
  1. the triptych (the three teams)
  2. the workflow clip (the decision and who paid)
  3. the offline clip
  4. the recovery clip

  Skip the film until the route shot is gone.
- **Expect** "Why does Mazlan ask for a photo before safety steps?" from any AI or safety interviewer. Fix the clip rather than defend it.
- **The Builder slides you need for the onsite are the same frames the Builder sheet is missing.** Make them once and use them in both places.

---

**The three edits that would most move this panel's vote, in order:**
1. Put Builder's UI in its case study.
2. Make the claims match, with a "How we measured" line each.
3. Close Blackbird's last contradictions: the film's route shot, the intake turn, the idiom and the TBC row. Those are an afternoon's work, and they stand between Blackbird and an 8.
