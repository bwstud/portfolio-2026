# Peer product designer panel: craft review of brianwstudwell.com

**What I looked at:** the brief; folds of every page on desktop and phone; desktop segments of Work (00–05), Groom Lake (00–03, 05–09, 11, 13–15, 17), Blackbird (00, 02–04, 06–10, 12, 14) and Mazlan Builder (00–02, 04, 06, 12); phone segments of Work (00–03, 06), Groom Lake (00–03, 05, 09, 14), Blackbird (00, 01, 06) and Mazlan Builder (00, 14); full-page shots of Bio and Experiments. I cropped and enlarged two Blackbird phone frames. I read the full text of all three sheets, the Work page and the start of llms.txt, Experiments and Design System. In source I read work.html (the sheet templates and CSS), the uppercase rules in matte.css, matte-page.css, index.html and bio.html, and DESIGN.md's sentence-case rule and Open questions. **I could not read resume.pdf**: no PDF renderer or text extractor is installed, so the résumé is not reviewed here. I edited nothing.

---

## 1. Panel verdict

The site is a confident, coherent piece of craft: a single "matte black electronics" idea runs from the cover synth to the split-flap board, the nav keys and the sheet. Brian clearly sweats detail (reduced-motion branches all through work.html, typed-value rules for every lab control, a documented design system that renders from the site's own stylesheets). The work's thinking is Staff-level and, on agent UX, ahead of most portfolios we see: specs as the safeguard, a risk you can correct but not wave off, autonomy gated by blast radius, honest offline behaviour. But the portfolio **shows far less product than it describes.** The Mazlan Builder sheet contains no Mazlan Builder UI at all. The key agent moments in Groom Lake are only in videos. The two Blackbird frames we enlarged contradict the text beside them. The site's own chrome (10–12px tracked mono capitals, a TOC you can't fully see, a heavy ASCII toy in the footer) competes with the work instead of framing it.

---

## 2. Per-company reads

Each of these is one panelist's read, based on the company's widely known design sensibility. They are not claims about how any company actually hires.

**Stripe.** The sheet reads like a well-made document: a facts rail, numbered sections, every claim with a number. That is close to Stripe's habit of making the writing part of the product. They'd praise the risk copy ("Supervisors at 3 sites would stop receiving near-miss notifications," not "Risk: high"), which is exactly the kind of microcopy-as-safety they care about. They'd push on two things. First, legibility of the actual UI: the Praxis-for-agents editor screenshot is about 7px code at 1440 (seg-groom-lake-desktop-09). Second, metric hygiene: the Work page and the sheet quote different Builder outcomes ("40+ customers live" on Work and absent from the sheet; "26 days to 4" in the sheet and absent from Work).

**Anthropic.** This is the panelist most likely to love the substance. The Mazlan Builder trust list (show the work, plan together, offer choices, edit a live artifact, gate consequential actions, own mistakes) and "the agent's confidence never decides whether a change is written" are mature human-in-the-loop positions, not table stakes. They'd push hard on evidence that the patterns exist as shipped UI: there is not one frame of a reasoning trace, a spec with an inline risk, or the Request Change / Make Change gate. They'd also flag the "MIT Media Lab study" line. It is a small study, and it should be cited with its sample size and as a preprint, or cut, given Brian's own "bulletproof" rule.

**Google.** They'd read the Matte system and the Design System page (18 sections, a tune bar, tokens with stated contrast targets) as real systems thinking, and they'd value the reduced-motion handling. They'd push on accessibility of the portfolio itself: 10px uppercase legends (`--m-text-legend: var(--step--2)`, 0.625rem) on the cover, the tune bar and nav keys; sheet captions set as whole sentences in tracked mono capitals; TOC items faded toward transparency by a mask. That is a lot of small text that fails the spirit of a "Material-grade" type scale, even where raw contrast passes.

**Microsoft.** They'd respond most to the enterprise realism: forms, workflows, roles and audit trails, and moving from Figma to code across a team with real hesitations. The coaching story in the Groom Lake reflection is good leadership evidence. They'd push on before/after. The Create New "before" (a 100+ item alphabetical dialog) and the filters "before" are strong, legible stills, but the "after" for both is video only, so on a slow connection, a locked-down corporate browser, or a quick skim, the after is a black rectangle. Give every video a designed poster frame of the decisive moment.

**SpaceX.** They'd like the field realism (PPE, gloves, no signal, muster points), "Equipment identifies itself," and the bluntness of "Mazlan wouldn't interpret images at all" offline. They'd be the most likely to catch the safety contradiction in the Blackbird intake frame (section 4) and to treat it as disqualifying until fixed. In a safety product, the first agent turn after "Leo got splashed in the eyes" has to be the first-aid step. They'd also say Rocket Chess is the one experiment that speaks their language, but none of the 30 cards tells you what was learned.

**Harvey.** Regulated, professional-user, AI-drafts-and-human-signs-off: this is Harvey's exact problem space, and Ravel/Lexis history helps. They'd praise "the user stays the author of the record" and audit-trail marking of AI-filled fields. They'd push on showing citations and provenance in the UI. The text says "every claim and recommendation comes with citations and links," but no screen shows what a Mazlan citation looks like. For Harvey that one frame is the interview.

**Ramp.** They'd like the outcome-first Work page and the speed claims (7 min → 3, 3 h → 20 min). They'd push on density and time-to-signal: the sheets are 11–14k px tall at desktop and about 25 phone screens each. The outcome card does its job, but after the fold the pictures are spaced out with gaps of 2–4 screens of prose. Ramp-style reviewers skim; give them a picture every screen in the sections that matter (Agentic Workflow, Blast Radius, Field Agents).

**Apple.** They'd admire the physicality: knurled knob, fader, lit lamp, split-flap. The cover synth is genuinely well rendered (cover-desktop-fold), and the dark theme is warm rather than pure black. They'd push on restraint and type. Söhne Breit at very heavy weight for every tagline, plus mono caps, plus orange accents, plus a sticky split-flap board scrambling as you scroll (seg-work-desktop-01/02 shows mid-flip glyph noise), adds up to a lot of voices. They'd also note that the Blackbird phone frames are drawn at roughly 240px wide on a 1440 screen. That is too small to judge iOS craft, which is the whole point of a Swift prototype.

**Linear.** They'd love that the sheet is a real application surface (sticky facts rail, section TOC with an active lamp, close key) and that the Work page is fast (about 0.8s to network idle in the capture). They'd push on that TOC. At 1440×900 on Groom Lake and Blackbird, the list is cut off at 05 / 04 by a fade mask, and when you read 06 Impact or 07 Reflection the active dot is off-screen (seg-groom-lake-desktop-14, -17). It is a small bug, but exactly the kind a Linear reviewer notices first.

**Cognition.** They'd be the most excited by PRAXIS-FOR-AGENTS.md: a design system whose primary reader is an agent, generated from components so it can't drift, with tokens taken from src/. That is a novel, defensible idea. They'd push to show it working: one before/after of an agent building a screen from the old docs versus from Praxis. They'd also want the PR screenshot cropped to the diff and the agent-facing guidance, not GitHub chrome.

**ElevenLabs.** They'd enjoy the sound: the cover tone generator, Music of the Spheres, Chladni, Oscilloscope, Spectrogram. That is clear audio curiosity. They'd note that voice is mentioned in the work ("Type or speak," "Workers can talk instead of type," "misheard dictation") but never shown: no dictation state, no transcript-correction pattern. For an agent-with-voice company, a single frame of how Mazlan handles a misheard phrase would be worth more than all five audio toys.

---

## 3. Site craft critique, by page

**Cover** (cover-desktop-fold, cover-phone-fold)
- Strong. The positioning line is set large and clear, and the synth is a memorable, well-made object. On phone it reflows sensibly: the fader turns horizontal and the CTA goes full-width.
- The legends (SOUND, ON, VOL, FREQ, HZ) are 10px tracked caps, and "RECENT WORK" is caps. **Fix:** see the caps recommendation below. Make the CTA "Recent work" in Söhne mono at 13px, sentence case.
- "I'm Brian." in gold, the subhead in near-white and the CTA in vermilion is three accent colours on one screen. Consider dropping the gold and letting weight carry the name.

**Work page** (seg-work-desktop-00…05, seg-work-phone-00…06)
- The bay layout is excellent: tagline, then name and Open project, then Problem/Theory, then specs, then a drifting wall of screens, then What I did and Outcome. It scans in about 10 seconds. Keep it.
- The WIP modal covers the strongest screen on arrival (work-desktop-fold). **Fix:** turn it into a one-line dismissible banner under the board, or drop it once two sheets are done. A modal costs a click from every recruiter.
- The split-flap board is sticky and re-flips per section; mid-scroll it shows glyph noise (seg-work-desktop-01, -02). The section reveal also catches taglines mid-dissolve ("Putting AI in the Field" rendered as blobs) and the wall blurred. These may be capture timing, but a fast scroller sees the same states. **Fix:** shorten the flip so it lands quickly; skip the dissolve when the user is scrolling fast, or reveal on first view only.
- The drifting wall is atmosphere, not evidence: dozens of tilted screens with nothing legible (seg-work-desktop-00, -03). It works as a hero, but pair it with one flat, legible key frame per project, perhaps on hover or as the bay's second picture.
- The "WHAT I DID" / "OUTCOME" labels render two-toned (the first letters white, the rest orange) in stills (seg-work-phone-03, -06). It looks like a glitch. If it's a sheen animation, end it on a solid colour.
- Footer: the full-width ASCII particle toy (seg-work-desktop-04, -05) is about 1.5 screens of noise right after the contact links. **Fix:** cut it from Work, or move it to Experiments. The page should end on Contact.
- Phone: good. The board collapses to a pill with a menu key, the hero picture sits above Problem, and the type is comfortable (16–17px).

**Project sheet** (Groom Lake, Blackbird, Mazlan Builder; desktop and phone)
- The 4 + 8 layout with a sticky facts rail is a good reading tool, and the body type (Söhne at about 20px on desktop, about 60–65 characters per line) is very readable.
- **TOC bug:** the rail is height-capped with an independent hidden scrollbar and a fade mask (`work.html` lines 516–520). On 1440×900, items past 05 (Groom Lake) or 04 (Blackbird) are invisible, and the active lamp scrolls out of view. **Fix:** auto-scroll the rail to keep the active item visible, or collapse the facts block (which holds a long Outcome sentence) once the reader has scrolled past the intro.
- The facts rail repeats the Outcome that also leads the Impact section. Fine, but keep the wording identical across Work, sheet and brian.md.
- Section heads: "01 INTRO" (mono caps, grey), then a Breit question, then body. The questions are excellent signposts. The mono caps head adds little; see the caps recommendation.
- Captions are full sentences set in tracked mono capitals ("AN EXAMPLE OF GUIDANCE EMBEDDED IN THE MARKDOWN. PRAXIS TELLS AGENTS…", seg-groom-lake-desktop-09). This is the worst caps instance on the site: a two-line sentence in spaced capitals is slow to read. **Fix now:** sentence-case mono captions at 13px, no tracking.
- Pull quotes repeat a sentence that sits in the paragraph right beside them ("AI assists when called on, and defers otherwise." appears twice within about 100px, seg-groom-lake-desktop-06). **Fix:** pull from a different paragraph, or use the slot for a picture.
- Video players: the scrubber, odometer timecode and knurled end-knobs are lovely Matte parts. On phone they become a compact reel (seg-groom-lake-phone-01). The screen-reader text exposes the odometer digits as "0 1 2 3 4 5 6 7 8 9" runs (they appear in the text capture), so hide the reel digits with `aria-hidden` and expose one timecode label.
- Phone: the sheets are about 23–26 screens of mostly text (seg-groom-lake-phone-02…05, -09 are pure text). Landscape web-app videos at 342px wide are illegible. **Fix:** on phone, swap each landscape clip for a cropped portrait detail of the key interaction (the Mazlan panel, the filter chips).

**Bio** (bio-desktop-fold, bio-desktop-full, bio-phone-fold)
- Warm and human, and the photo "device" with four buttons is on-system. Download résumé is clear.
- On phone, the photo device takes the whole first screen; the first sentence of text is below the fold. **Fix:** put "Who am I?" first on phone, then the photo.
- The bottom WebGL piece shows a huge empty panel with "This needs WebGL 2…" in the capture. That is headless, but real visitors on locked-down machines will see the same. **Fix:** a static poster fallback, or cut it.
- Copy: "Staff, Principal, or Head of Design roles in high-consequence industries" is narrower than the target list (Linear, ElevenLabs and Ramp aren't "high-consequence"). That is a positioning call for him; flagging it only.

**Experiments** (experiments-desktop-fold, experiments-desktop-full, experiments-phone-fold)
- The cards are beautifully made and consistent (a 3-up on the grid, Breit title, one-line description, mono tech line). The range signals real curiosity and fluency with three.js, WebGL and Web Audio.
- Risks: (a) it is 30 items with no ordering by relevance, and the first card is a woven-cane human face, which some reviewers will find uncanny as a first impression; (b) none of them demonstrates AI/agent UX, which is what he's selling; (c) the tech lines are 11px mono at low contrast.
- **Fix:** lead with three that show interaction-design craft and connect to the work (Split-Flap Lab, Matte, one tuning lab). Group the rest under a smaller "Toys" heading. Add a single sentence per lead card on what it taught him. That turns "time sink" into "deliberate practice."

**Design system: Matte** (design-system-desktop-fold, design-system-phone-fold)
- Impressive and honest: DRAFT chips, an "Open issues" section, a live tune bar, tokens with contrast notes. This page is the best evidence on the site that he thinks in systems.
- It is 28,851px tall. The sticky tune bar overlaps body copy at the fold (desktop) and is entirely legends in caps. **Fix:** add a three-sentence "why this exists and what I'd do differently at product scale" opener. Make the tune bar collapsible. Link from it to Praxis so reviewers connect personal system to product system.

**Small mono labels: our recommendation on the open question**
Brian's rule is sentence case, and DESIGN.md lists Matte's capitals as unresolved. **Our recommendation is to split by role:**
1. **Printed legends on physical-metaphor controls** (knob and fader labels, key caps such as SOUND, VOL, FREQ, HZ, the tune bar): keep them in capitals if he wants them. They imitate silk-screened hardware, and they are one or two words. Raise them from 10px to at least 11–12px.
2. **Everything that is reading, not hardware**: sheet captions, section heads ("01 Intro"), facts labels (Role, Team, When), Work-page meta ("Platform redesign"), nav keys (Work, Bio, Experiments, brian.md), buttons ("Open project", "Try the prototype", "Download résumé", "Close"), and the footer heads. Move these to sentence-case mono with tracking reduced to about 0.02em.

In source that means: `work.html` lines 65, 73, 372, 376, 380, 409, 436, 454, 475; `matte-page.css` lines 121 and 167; `bio.html` line 54; and the `.m-key` and `.m-tabs` rules in matte.css if he applies the split to keys. Captions are the urgent one.

**Accessibility issues visible**
- The 10px legend size across the system.
- Tracked caps captions.
- TOC items faded by a mask to near-invisible.
- The odometer digits read aloud.
- A sticky, animated board on every scroll. It is good that reduced-motion is handled, but the default should settle faster.
- The tech lines on Experiments cards at about 11px.

---

## 4. Work craft critique, by case study

### Groom Lake
**Strongest:** the before stills. The old Create New dialog (seg-groom-lake-desktop-05, -06) and the old Select Filters dialog (seg-groom-lake-desktop-11) are legible, real and instantly persuasive. The before/after compare on the landing page (BEFORE/AFTER toggle plus drag lines, `work.html` line 2126) is the right mechanism. The hero clip (a Praxis chart-palette panel, seg-groom-lake-desktop-00) is crisp.

**Weak or missing:**
- Every "after" that carries the agentic story is a video: workspaces, generating components, agentic triage, filtering. In the capture all four render as black frames (a known H.264 artefact, but posters exist and still didn't render here). Make sure each poster is the *decisive frame*. For triage, that is the panel with "why this workflow," the alternatives set aside, and the AI-filled field marks. Also add one still beside each video, so the argument survives without playback.
- The text describes the trust UI precisely ("explains why it chose a workflow… lists the alternatives… every field Mazlan fills in is marked… audit trail records which fields came from AI") and none of it is shown as a still. **Show:** one annotated still of the triage panel and one of a record with AI-filled fields marked, plus the audit-trail entry.
- The Praxis-for-agents editor screenshot is too small to read and is mostly table rows. **Show instead:** a tight crop of the "Reach for these first" guidance at legible size, or a side-by-side of the markdown rule and the component it produces.
- The PR screenshot is mostly GitHub chrome. Crop it to the title, the What/Why note and the approval.
- Impact and Reflection have no visuals. One small chart (SUS 52 → 70; UX-flagged losses 41% → 17%) would carry Impact. Label it with its n (about 50 for SUS) and the time windows he already states.
- STATUS reads "Live," while the body says an opt-in beta opened mid-October with 26 organisations. "Live in opt-in beta" is more accurate and still strong.

### Blackbird
**Strongest:** the hero film frame (evacuation alert, floor map, "I'm safe · recorded on this device · queued for the roll call," muster count; seg-blackbird-desktop-00) is the best single product frame on the site. It is dense, realistic and on-system. The dark/light Home pair (seg-blackbird-desktop-10) shows Praxis on iOS credibly.

**Problems a peer reviewer will catch (we enlarged both frames):**
1. **The intake frame contradicts the case study.** The Mazlan conversation (the poster of `mazlan-intake-dark`, seg-blackbird-desktop-07) shows an **"Offline"** banner. The user writes "Chlorine leak at Bay 4, Leo got splashed in the eyes," and Mazlan replies "I need to see it… A photo will fix the location and tell me what's leaking." The text says offline Mazlan "wouldn't interpret images at all," and that rule one is "Safety first. If anyone is at risk, the steps to prevent harm come before anything else." The visible first response asks for a photo, not for eye irrigation. Even if the safety step is hidden in the collapsed "Worked out what to do before anything gets written down" row, the still reads as the agent breaking both of its own rules. **Fix:** re-shoot or re-pick the poster frame. Lead with the first-aid step ("Flush Leo's eyes with water for 15 minutes; call…"). Then show the offline limitation stated plainly ("I can't read photos offline; I'll attach it and check when you reconnect").
2. **The hero shows turn-by-turn indoor routing to the muster point**: a drawn route on a floor plan. The Reflection says turn-by-turn guidance "required indoor maps… we cut those flows. Workers can still check in at a muster point and appear on a map at a rough location." **Fix:** either caption the hero as a concept that was cut, or swap in the rough-location version that survived.
3. **Placement:** both phone pairs render *above* the next section's number (the intake pair sits just before "04 Field Agents"; the Home pair sits just before "05 Building to Test"). So the Mazlan screens read as part of Common Ground, and the Home screens as part of Field Agents. In `work.html` the figure is the first child of its template (lines 968, 997). Move each figure below its section's question, next to the paragraph it illustrates: Home goes beside "Home" in Common Ground, and intake goes beside the Rationale/Alternatives list.
4. **Phone frames are about 240px wide on desktop**, and the type inside is about 6–8px. For a Swift prototype, show at least one frame at 1:1 device size (390pt wide) so reviewers can judge iOS craft.
5. The **focus-areas diagram** (seg-blackbird-desktop-03, -04) is a hand-drawn-style mind map on a bright white panel: about 1.5 screens, tiny handwriting font, and it reads as the process artefact the settled calls say to avoid. Its centre node also says "EHSQ-E Mobile" while the caption says "the new Ideagen EHS mobile app." **Fix:** replace it with the real IA (the tab bar: Home, Inbox, Scan, New, Search) plus a row of four capability screens: NFC/BLE autofill, dictation, geotagged evidence, muster check-in. Those four bullets are the most visual ideas in the case study and none of them is shown.
6. **Missing entirely:** the offline "saved on this device" and "uploaded" states, the four error-recovery behaviours, and Mazlan's rationale/alternatives panel on mobile. Those are the novel AX; show them.

### Mazlan Builder
**Strongest:** the writing. Blast Radius, "you can correct the facts, but you can't wave off the risk," two gates, and "confidence never decides whether a change is written" form the most original agent-UX thinking in the portfolio. The Monaco "before" collage (seg-mazlan-builder-desktop-01) does its job.

**Critical gap:** the sheet contains **one image, and it is the before** (`work.html` lines 1078–1161: only `mazlan-monaco-1200.webp`). There is no hero and no UI from Builder itself; the Work bay has a wall and a still, but neither appears in the sheet. Since Builder is live with customers since October, there should be plenty of shipped UI. **Show, in order of value:**
1. The chat plus live spec panel side by side (the hero).
2. A spec with an inline risk sentence and its decision control: narrow / accept / send to team.
3. A reasoning trace with named activities ("Reading module definition and mapping fields to establish a baseline").
4. A before/after process diagram the agent drew.
5. The Request Change / Make Change gate.
6. A spec version diff.
7. The "Mazlan made a mistake" report.

Each should be a flat, legible still at 1200px, with video only as a supplement.

**Claims to tighten (Brian's bulletproof rule):**
- The MIT Media Lab line: add the sample size and state that it is a preprint, or cut it.
- "Without losing an ounce of capability" (Work page): what was measured?
- "~3 hours to ~20 minutes": add n and who ran the benchmark (it does say the user research team observed; add the count).
- "Support requests… declining week over week" (Work page only): give the number or cut it.
- Align the Work-page and sheet outcomes ("40+ customers live" versus "26 days to 4").

---

## 5. Ranked problems

| # | Problem | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Mazlan Builder sheet shows no Builder UI | `work.html` 1078–1161: only the Monaco image; seg-mazlan-builder-desktop-00 has no hero | Add 5–7 shipped stills (list above), hero first | M |
| 2 | Blackbird intake frame contradicts "safety first" and "offline: no images" | crop of seg-blackbird-desktop-07: Offline banner, "Leo got splashed in the eyes," Mazlan asks for a photo | Re-pick or re-shoot the poster: first-aid step first, honest offline line | S–M |
| 3 | Blackbird hero shows cut turn-by-turn routing | seg-blackbird-desktop-00 versus Reflection ("we cut those flows") | Swap to the rough-location view, or caption it as a cut concept | S |
| 4 | Core agent moments live only in video; still fallbacks are missing or not decisive | Groom Lake triage, filters, workspaces render black in the capture (seg-groom-lake-desktop-02, -07, -13) | Designed poster of the decisive frame plus an adjacent annotated still | M |
| 5 | Blackbird figures sit in the wrong sections | seg-blackbird-desktop-07, -10; `work.html` 968, 997 | Move each figure below its section's question, next to its paragraph | S |
| 6 | Caps captions and labels hurt reading; 10px legends | `work.html` 436/454 and others; `--m-text-legend` 10px | Sentence-case mono for reading text; keep caps only on hardware legends at 11–12px | S |
| 7 | Sheet TOC clipped; active item lost at 900px height | seg-groom-lake-desktop-14, -17; `work.html` 516–520 | Auto-scroll the active item into view, or collapse the facts on scroll | S |
| 8 | Phone sheets are walls of text; landscape clips illegible | seg-groom-lake-phone-02…05, -09; seg-blackbird-phone-01 | Portrait detail crops on phone; one picture every 2–3 screens | M |
| 9 | Process-artefact diagram in Blackbird | seg-blackbird-desktop-03/04 | Replace with real IA plus four capability screens | M |
| 10 | Illegible screenshots (Praxis md, PR, 240px phones) | seg-groom-lake-desktop-09, -11; seg-blackbird-desktop-10 | Crop tighter; one 1:1 phone frame | S |
| 11 | WIP modal on arrival | work-desktop-fold | Inline banner, or remove | S |
| 12 | Footer ASCII toy, mid-flip board and dissolve states compete with the work | seg-work-desktop-01, -02, -04, -05 | Cut the footer toy on Work; faster flip; reveal once | S |
| 13 | Metric and status inconsistencies across surfaces | Work versus sheet for Builder; Groom Lake "Live" versus opt-in beta | One source of truth for outcomes, mirrored in brian.md | S |
| 14 | Unhedged research citation | "MIT Media Lab study" | Add n and preprint status, or cut | S |
| 15 | Experiments unordered; none shows AX | experiments-desktop-full | Lead with three craft labs plus one "what I learned" line each; group the toys | S |
| 16 | Duplicate pull quotes | seg-groom-lake-desktop-06 | Pull from elsewhere, or use the slot for a picture | S |
| 17 | Bio phone: photo before text; empty WebGL panel | bio-phone-fold, bio-desktop-full | Text first on phone; static fallback | S |

---

## 6. Keep no matter what

- **The bay format on Work**: tagline, name, Problem/Theory, specs, What I did, Outcome. It is the most efficient first read we see in portfolios.
- **The question-led section heads** in the sheets ("What should the system do when a worker doesn't know where to start?", "Who gets to say yes?").
- **The before stills** of Create New, Select Filters and Monaco, and the before/after compare control.
- **The Blackbird hero frame's density and realism.** Fix what it shows, not how it looks.
- **The agent-UX positions**, word for word: spec-first, risks as specific consequences, "correct the facts but not wave off the risk," two gates, confidence never decides, honest offline. This is the differentiator; most portfolios at this level stop at "we added a chat panel."
- **PRAXIS-FOR-AGENTS.md as a concept**, and the "pushed PRs myself, fixed QA's bug the same afternoon" evidence.
- **The honest reflections and the limits he states** ("seven people and a fixed order… a direction, not proof").
- **The Matte system, the cover synth and the reduced-motion care.** Craft and curiosity are clearly real. Just let them frame the work rather than share the stage with it.
