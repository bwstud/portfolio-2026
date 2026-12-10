# Product manager panel, round 3 (10 Dec 2026)

**What I looked at.** I read the round 2 synthesis and our round 2 report. I diffed every round 3 text capture against round 2's (`review2/text` against `review3/text`, plain `diff`, no git). I watched all six Mazlan Builder contact sheets, plus `agentic-intake`. I pulled single frames with ffmpeg into `/private/tmp/claude-501/s/423568886051/scratchpad/pm3/`: Builder film at 4s and 28.5s, ask at 3s, hazard at 5s and 14s, trust at 22s and 27s, risk at 30s, and the Blackbird film at 19s. Screenshots: the Builder desktop fold, seg-mazlan-builder-desktop-11, and phone segs 12–20. I read `work.html` 1140–1260 for the Builder card, video tags and aria-labels. I read the résumé PDF; its md5 is identical to round 2's. I edited nothing and did not fetch the live site.

**What the diff shows changed in text.** Builder: the 06 title; the artifacts paragraph (the "draws the process before and after" line is gone, a dependency-graph line added); "would they use it?"; "and without waiting on anyone". Blackbird: the Intro line, one caption, and the Mazlan paragraph. Work: Email in the nav, footer gone. **Groom Lake, Bio, llms.txt and the cover text are word for word the same as round 2.**

---

## 1. Round over round

| # | Round 2 finding (PM panel) | Status | Evidence |
|---|---|---|---|
| A | Intake clip asks for a photo before first aid | **Not fixed** | `agentic-intake` sheet, 2:30–3:00 tiles: "I need to see it… Before I tell you what this is, I need to see the pump". The flush step is still only in the collapsed reasoning. |
| A2 | `mazlan-actions` still in the Work reel | **Not fixed** | `work.html:945` `data-clips="… gate-pass mazlan-actions …"` |
| B | Hero film draws the cut route; "muster point B" beside "Muster Point A" | **Not fixed** | Frame at 0:19 is unchanged (file dated 9 Dec). |
| 1 | Headline metrics lack n, window, denominator | Not fixed | Text unchanged |
| 2 | Cards claim more than sheets ("Live", "into the system", "ounce", 40+, support requests) | Not fixed | Work capture unchanged. Groom Lake masthead still says "Live". |
| 3 | No agent-quality metric | **Not fixed, but Builder failure handling is now shown** | `mazlan-builder-trust` 0:20–0:30 shows a post-apply check, an apology and incident report MZ-0417. There are still no rates. See §6. |
| 4 | Survivorship ("sessions per week +20% among those who stayed") | Not fixed | Unchanged |
| 5 | Builder Outcome leads with its weakest claims; 26→4 days not on the card | Not fixed | Card unchanged: "ounce", "40+", "support requests declining" |
| 6–7 | Problems not sized; decision rights blurred | Not fixed | "I mediated the discussion, made the call" unchanged |
| 8 | Praxis→Nexus timing told two ways | Not fixed | Praxis section: "over the following months". Impact: "right away". |
| 9 | Causal trust line ("because") | Not fixed | — |
| 10 | MIT Media Lab citation | Not fixed | Still in 06, the section that now carries the failure clip |
| 12 | Length | **Regressed (Builder)** | Builder desktop scroll grew from 11,038 to 14,829px (+34%), all media |
| N1 | Inverted idiom | **Fixed** | "The whole is greater than the sum of its parts." It is still the only Blackbird ask that isn't a question; that's fine now. |
| N2 | "Complete set of Jobs to be Done" | Not fixed | Line 101 |
| N3 | JTBD process image with TBC and squiggle | Not fixed | Alt text and placement unchanged |
| N5 | No policy on immediate safety steps | Not fixed, and slightly worse | New copy: "It possesses deep, instantly accessible domain knowledge." That is a stronger claim, beside a recovery clip in which that knowledge was wrong. |
| N6 | "High confidence" chip | Not fixed | Still on "Report an incident" (intake sheet, last tile) |
| N7 | Product names | **Partly fixed** | The focus-areas caption now says "Ideagen EHSQ Enterprise Mobile app", but the hero caption still says "NextGen EHS Mobile app". That still leaves two names plus Blackbird. |
| N8 | Captions: uppercase CSS, "AI should own its mistakes." | Not fixed | Captions still render in caps ("HIGHLIGHTS FROM THE NEXTGEN…"). `work.html` has 9 `text-transform: uppercase`. |
| N9 | Identical posters, clips held for play | **Fixed per brief** (Blackbird) | Autoplay-once and distinct posters per the change list. I didn't re-verify each poster. |
| — | Builder UI absent from its case study (Tier 1) | **Fixed** | Film plus five clips |
| — | "(7-person study)" on the Blackbird card | Not fixed | "In a pilot, workers recorded…" |
| — | Résumé Summary drops the "~" | Not fixed | "cut configuration tasks from 3 hours to 20 minutes" (PDF unchanged) |
| — | Level target inconsistent | Not fixed | Bio: "Staff, Principal, or Head of Design". llms.txt Contact: "Staff or Principal". |

**Score movement.**
- **At risk: 13 of 41 → 16 of 48.** None of the 13 moved. Three new At-risk items came in with the Builder clips, plus four new Needs-context items. The new Builder copy itself is fine; the new risk comes from what the clips depict.
- **Visuals that contradict the text: 2 → 4.** The two Blackbird ones remain. The new ones: the Builder film and trust clip show more automation and in-chat uncertainty than the copy says shipped.
- **Verdict: still Staff.** The Builder visuals were the biggest gap in the Principal case, and that gap is closed. But they opened a "what shipped?" question that a PM will ask in the first five minutes.

---

## 2. Mazlan Builder, fresh eyes

**The headline.** Builder went from the best-argued, least-shown case study to the best-shown agent product on the site. `risk` and `hazard` are the two cleanest pieces of evidence in the portfolio that the copy describes something real:
- **`risk` matches Blast Radius sentence for sentence.** "Supervisors at 3 sites would stop receiving near-miss notifications". The three decisions: narrow, accept (saved with her name), and correct-the-facts. The heat-illness reply becomes "assumption A1… The finding stays. It's high, so it remains open". And "it can't be accepted here".
- **`hazard` is the clearest two-gate demo I've seen in a portfolio.** "0 rules · 0 notifications · 0 saved searches → Builder can apply it once someone with rights approves", against "4 rules · 1 notification · 2 saved searches → Goes to an Ideagen engineer for review". At 15s it is the right length.

**The problem is the boundary between shipped and prototype.** The masthead says "live with customers since October 2026". The Reflection says the dev team "was building directly from my prototype". The brief says the clips are recorded from the prototype, but **the page never says so**, and no clip says which of its features shipped. A reader will assume everything on screen shipped. Four places where an interviewer will catch a gap:

1. **The film and the trust clip show the agent writing the configuration; the copy says customers can't.**
   - Autonomy Thresholds: "People with rights work in Make Change. As of this writing that's only Ideagen engineers." The Spec: "In time, we expect trained customers to make low-risk changes themselves."
   - The film's second half (frame 28.5s) is an AE, Priya Raman, with "Build · Applied by Mazlan", "Regression suite 48/48", "CFG-2187 Updated in Jira", and UAT "Waiting on Emily". That is coherent with the copy.
   - But in `trust` and `hazard` the protagonist, Emily Whitfield, presses **Apply change** herself. In trust, the incident report says the fields went missing "2 minutes after the change went **live**". That skips the Build → Test → UAT path the film just showed, and the 26-days-to-UAT story.
   - The sidebar labels Emily "Ideagen" (ask-3, hazard-14 crops). Yet the film makes Emily the Aerostar customer who signs off UAT, and `risk` offers her "Send to Ideagen for analysis".
   - So the same named person is a customer in one clip and Ideagen staff in another, and the clips where she applies changes read as customers making changes, which the copy says doesn't happen yet.
   - **Fix (S):** decide who Emily is. If the apply-and-live flow is Make Change for Ideagen staff, say so in the clip's lead-in sentence. If it's the future customer path, say "prototype of the self-service path we're building toward".

2. **The film shows the "robust automated assessment" he says he lost.** Autonomy Thresholds: "I was overruled, and the compromise was to include a rougher estimate of potential hazard based on type of change and first-order relationships."
   - The opening film shows a full dependency map ("Reaches · 6 dependents", "Two dependents need a decision before this can be applied"), a 48-test regression suite, and Mazlan finding a knock-on effect (the vacant Site Quality Manager role at Querétaro) with "its own test".
   - The `risk` clip traces a second-order effect: Shift field → display rule → heat illness checklist.
   - Either some of this shipped (then the "overruled" story needs a line on what changed later), or it's prototype (then it needs a label).
   - It's his best trade-off story, and right now the visuals contradict it. **Fix (S):** one sentence after "I was overruled": "The film shows the fuller analysis in my prototype. What shipped in October was the hazard estimate in the clip below."

3. **`risk` shows the idea he says was cut.** 06: "I wanted Mazlan to say when it was unsure… in the conversation itself… It wasn't feasible at the time." The risk clip (frame at 30s): "That fits what I can see… **But I can't confirm it from the configuration**". That is exactly the in-conversation hedge. **Fix (S):** either "the prototype does this; production didn't yet", or reword the cut idea more narrowly, if what was cut was a general calibrated-uncertainty behaviour rather than this one case.

4. **Post-apply check and incident report: shipped or prototype?** The copy has one line: "When Mazlan discovers it has erred, it tells the user and submits a report." The clip shows a lot more:
   - an automatic check on the live module after apply;
   - a structured report (MZ-0417: What happened / How it was found / Impact "None found" / Cause / Fix), "sent to Ideagen";
   - a behavioural promise: "when a name matches more than one record, I'll list the matches and ask you before".
   
   A PM at Anthropic or Cognition will ask three things. Does that promise persist past the session (a prompt change, a tool change, or nothing)? Who triages the reports, and what is the loop? Is "Impact: none found" computed or asserted? **Fix (S–M):** two sentences on who reads incident reports and what changed as a result. If it's prototype-only, say so.

**Does each clip earn its place?**
- **Film (30s): keep, re-scope.** It is strong as a "whole loop" view. But it opens the sheet on the most automated, least-shipped view (dependency map, regression suite, Jira), and the fold frame (desktop-fold) is the dependency map. Label it as the prototype, or open on the ask → spec half.
- **ask (38s): earns it.** It proves "answers from the live configuration", and "a rule addressed to an empty field sends nothing and logs no failure" is a great, specific insight. Long, though: the Artefacts-page coda (last three tiles) could go, saving about 8s.
- **spec (35s): earns it.** It shows the questions-then-spec flow and "Does the specification accurately reflect your intent?". Its suggested answers ("Suggested" chip on every question) show the agent pre-picking, which sits a little uneasily with "so they weigh alternatives instead of rubber-stamping". An interviewer may ask what the acceptance rate of the suggested option was.
- **risk (34s): best clip on the site for a PM.** Keep as is.
- **trust (30s): keep the failure half, cut the close-ups.** The first 12s of close-ups repeat what spec and ask already showed. The failure is the point. It is also the only clip where the stepper reads "Finalize Specification" while an incident report is open, a small continuity slip.
- **hazard (15s): perfect.**
- **Readability.** On desktop the 1512px recordings play at about 860px, so body text is roughly 55% of native and legible only in the close-ups. On phone the clips draw about 280px wide (phone segs 14 and 18), so nothing in them is readable without full screen. This matters because the claims live in the clip text. Crop to the chat plus spec on phone, or add one short lead-in sentence per clip that states what it proves.

**Copy edits this round.** All four are improvements. "Would they use it?" sharpens the adoption risk. Cutting "draws the process before and after" removes a feature claim. "Without waiting on anyone" is now said twice in 04, and once more in 03 ("without waiting on anyone"). Keep one.

---

## 3. New issues

1. Emily's identity and the apply-to-live path contradict the Make Change gate (above). **At risk.**
2. Film and risk show the fuller impact analysis he says he was overruled on. **At risk.**
3. In-chat uncertainty, shown in `risk`, versus "wasn't feasible". **At risk.**
4. Post-apply check, incident report and the "I'll do differently" promise are unexplained. **Needs context.**
5. Blackbird's new line "It possesses deep, instantly accessible domain knowledge" overclaims beside the soda-ash recovery clip. **Needs context.** Suggest: "It draws on the customer's SOPs and safety data sheets on file."
6. The Builder card says "Team: Me and the Director of Product"; the sheet adds "with Application Engineering on the autonomy rules". Match them.
7. The résumé says Builder "opened configuration to customer administrators". The sheet says customers can request changes only. Say "opened configuration to customer administrators to read and request changes." **Needs context.**
8. Builder grew 34% in scroll length. The sheet now carries about 3 minutes of clip, and nothing up top tells a skimmer what was proven.

---

## 4. Panel verdict

Builder now proves its product reasoning on screen. The risk and hazard clips are the strongest theory-to-artefact evidence in the portfolio, and the trust clip finally shows an agent failing and recovering. But the clips show the prototype's ceiling (agent-applied changes going live, a full dependency analysis, in-chat hedging) under a masthead that says "live with customers", against copy that says some of those things were cut or overruled. So the honesty that is his differentiator is now his most exposed flank. Nothing in the metric layer moved: 16 of 48 claims are At risk. About two hours of labelling and sourcing sentences, none needing new data, would turn this panel from "strong maybe" to "yes" at most of the companies below.

---

## 5. Per-company reads (our read, from widely known hiring practice, not inside knowledge)

- **Stripe.** Unchanged on metrics: the 41%/17% denominators are still the first question. They'd like that `risk` saves the accept decision "with her name and the time".
- **Anthropic.** Up. The trust clip is calibrated humility in the product. They'd probe the "I'll do differently" promise hardest: an agent promising future behaviour it may not retain is a known failure pattern. Also the in-chat hedge versus "not feasible".
- **Google.** Unchanged. They'd want the benchmark study design behind ~3h → ~20 min.
- **Microsoft.** Up. The two gates are now visible, and that is a governance story. Then: "who is Emily, and why can she apply?"
- **SpaceX.** Up slightly. The post-apply verification loop is their language, but they'd ask why the pre-apply check said "checks are clean" and missed a two-record name match.
- **Harvey.** Up. Assumption A1, a user's claim recorded as unverified for a reviewer, is citation discipline.
- **Ramp.** Unchanged. 26 days → 4 is still buried.
- **Apple.** Up for craft. Down for the phone, where every Builder clip is unreadable at about 280px.
- **Linear.** Down slightly. The sheet is 34% longer, and the trust clip's close-ups repeat the earlier clips.
- **Cognition.** Up most. Build → Test → UAT → Prod with "Applied by Mazlan" is their world. They'll ask what fraction of changes went through Make Change, and the revert rate.
- **ElevenLabs.** Unchanged. Voice isn't in Builder. The Blackbird dictation questions stand.

---

## 6. Claims audit (R2 → R3)

"Unch." means the text is identical to round 2.

| # | Claim | Where | R2 | R3 | Note / honest fix |
|---|---|---|---|---|---|
| 1 | UX-flagged losses 41%→17% | Card, masthead, Impact, llms | At risk | At risk | Unch. "Share of lost deals where Sales recorded UX as a reason: 41% in the six months before late August, 17% in the roughly three months since. A small, early sample." Counts if Sales can supply them. |
| 2 | SUS 52→70, ~50 people | Card, Impact | Needs ctx | Needs ctx | "In a study designed and run by our UX researcher…" |
| 3 | "Time to get a record into the system" 7→3 | Card, llms | At risk | At risk | Use the sheet's wording, "first save or submit, beta users". |
| 4 | 26 orgs in beta | Impact | Needs ctx | Needs ctx | — |
| 5 | 82% stayed a week | Impact, llms | Needs ctx | Needs ctx | — |
| 6 | Sessions +20% among stayers | Impact | At risk | At risk | Cut, or label "(survivors only)". |
| 7 | 49% used AI weekly | Impact | Needs ctx | Needs ctx | — |
| 8 | Status "Live" | Masthead, llms, board | At risk | At risk | "Opt-in beta, 26 orgs, since mid-October" |
| 9 | Filters 27→14s; CES 2→4; n=10 | Filters, Impact | Needs ctx | Needs ctx | — |
| 10 | Nine minor WCAG items | Impact | Needs ctx | Needs ctx | — |
| 11 | Praxis→Nexus timing | Praxis, Impact, llms | At risk | At risk | Give the month, once. |
| 12 | Managers enthusiastic, frontline not | Workspaces | Needs ctx | Needs ctx | — |
| 13 | Sales-leader quote | Impact | Solid | Solid | — |
| 14 | 2 min vs 7 | Card, Pilot | Needs ctx | Needs ctx | Add "(7-person study)" on the card. |
| 15 | 52% more optional fields | Card | Needs ctx | Needs ctx | — |
| 16 | 2 media vs 0 | Pilot | Needs ctx | Needs ctx | — |
| 17 | Ease 8.5 vs 5.7 | Card | Needs ctx | Needs ctx | — |
| 18 | Trust 2→3.9 "because" | Field Agents | At risk | At risk | Drop "because". |
| 19 | 5/7, 4/7 | Field Agents | Solid | Solid | — |
| 20 | Every participant improved | Pilot | Solid if verified | Same | — |
| 21 | 133 jobs; 30+ journeys | Card, Map | Solid, wrong slot | Same | — |
| 22 | 100 workflows | Field Agents | Needs ctx | Needs ctx | — |
| 23 | Competitors investing in mobile | Intro | Needs ctx | Needs ctx | — |
| 24 | "No going back" | Field Agents | Needs ctx | Needs ctx | — |
| 25 | ~3h→~20min "without losing an ounce" | Card, llms, résumé | At risk | At risk | Cut "ounce". Add the "~" and "benchmark" to the résumé Summary. |
| 26 | Request→UAT 26 days→4 | Impact | At risk | At risk | "Average across N requests since October", or "across requests in the beta". Put it on the card. |
| 27 | 40+ customers live | Card, llms | At risk | At risk | Not in the sheet. Define it ("40+ customer environments with Builder enabled") or cut. |
| 28 | Support requests declining weekly | Card, llms | At risk | At risk | Cut, or give the number. |
| 29 | Config largest work by hours | Card, Intro | Needs ctx | Needs ctx | — |
| 30 | Change took "weeks or months" | Monaco | Needs ctx | Needs ctx | The 26-day average now supports this. Link the two. |
| 31 | AX patterns adopted across groups and Nexus | Intro, Impact | Solid | Solid | — |
| 32 | MIT Media Lab study | 06 | Needs ctx | Needs ctx | Lead with the cognitive-forcing literature. |
| 33 | Verdantix: 1 of 2 NL config tools of 23 | Résumé, llms | Solid, add | Solid, add | Still not in the sheet. |
| 34 | DevonWay ARR $6M→$18M; +35% | Résumé, llms, Bio | Needs ctx | Needs ctx | — |
| 35 | Moved team of 9 to Claude Code | Résumé, llms | Needs ctx | Needs ctx | Still not on the site. |
| 36 | Verdantix Specialist→Leader | Résumé, Bio | Solid | Solid | — |
| 37 | Figures match source | — | Needs conf. | Needs conf. | — |
| 38 | "Complete" JTBD set | Map | At risk | At risk | Cut "complete". |
| 39 | Photo before first aid | Intake clip | At risk | At risk | Re-record. |
| 40 | Film shows the cut route | Hero film | At risk | At risk | Caption or re-cut. |
| 41 | "High confidence" chip | Intake clip | Needs ctx | Needs ctx | — |
| 42 | **New:** customer-labelled user applies changes that go live | Builder trust, hazard, film | — | **At risk** | Contradicts "only Ideagen engineers". Fix Emily's identity and label the path. |
| 43 | **New:** fuller impact analysis (dependency map, 48-test suite) vs "I was overruled" | Builder film, risk | — | **At risk** | One sentence on what shipped. |
| 44 | **New:** in-chat uncertainty shown vs "wasn't feasible" | Builder risk, 06 | — | **At risk** | Label as prototype or narrow the claim. |
| 45 | **New:** post-apply check plus incident report | Builder trust | — | Needs ctx | Shipped? Who reads the reports? |
| 46 | **New:** "what I'll do differently" learning promise | Builder trust | — | Needs ctx | Say what mechanism makes it true. |
| 47 | **New:** "opened configuration to customer administrators" | Résumé, llms | — | Needs ctx | Add "to read and request changes". |
| 48 | **New:** "deep, instantly accessible domain knowledge" | Blackbird Field Agents | — | Needs ctx | Name the sources instead. |

**Totals: 16 of 48 At risk** (round 2: 13 of 41). Of the 16:
- 11 are fixable with wording or labels alone: #1, 3, 6, 8, 18, 25, 38, 42, 43, 44, plus #11 once he has the month.
- 2 need a re-cut: #39, #40.
- 3 need a fact from Sales or Engineering, or a cut: #26 (a basis), #27, #28.

---

## 7. Product-thinking critique

**Mazlan Builder.**
- **Problem framing: strong.** "The hard question was never whether an agent could change a configuration. It was when it should be allowed to" is still the best framing on the site. It's sized by staff hours, but with no figure. "More of our staff's hours than any other kind of work" would gain a lot from even one rough share, if Finance or PS has it.
- **Theory → outcome.** The Theory is self-service without risk. The outcomes show faster expert work (~3h → 20min, 26 → 4 days) and learning ("customers can now learn… without waiting"). Self-service itself isn't shipped, so say plainly: "Outcome so far: faster requests and customer understanding. Self-service is next." The clips that show Emily applying changes make the gap more visible, not less.
- **Trade-offs: the best on the site, and now undercut.** Spec-first friction, risks in the spec rather than pop-ups, can't dismiss high risk, overruled on the robust assessment. The last is his most valuable PM-facing moment, a real loss handled well, so protect it from the film.
- **Partnership.** The Director of Product is everywhere. Application Engineering appears once, and the AE persona (Priya) appears only in the film. One line on how the threshold was set with AE ("we sorted N past change requests by what went wrong") would show the method.
- **AI strategy and failure handling.** Does the trust clip answer round 2's questions?
  - **Partly.** Detection, disclosure, impact statement, root cause, fix-with-approval and a filed report: that is a complete incident pattern, and better than most AI companies' own products.
  - **Not answered:** how often. There are no error rates, no revert counts, no share of specs edited after review.
  - **Honest fix without accuracy data:** "Since October, Builder has filed N incident reports across M applied changes" (Engineering may have this from the report pipeline itself). Or: "We don't yet track error rates. At launch we'd measure spec edits after review, reverts per 100 applied changes, and incident reports filed."
  - The new failure also tests "the spec is the safeguard". The report says "The spec said 'Wichita', so the review could not show which records that became". That is a gap in the spec's own design. Owning it in copy ("the spec now lists resolved records, not names") would be the strongest learning-from-mistakes line in the portfolio.

**Groom Lake (unchanged).** Round 2's critique stands. Five sentences, all S: the 41%/17% sourcing, "Live" → opt-in beta, the 7→3 wording, cut the sessions line, attribute SUS. Together they move four At-risk claims to Needs context.

**Blackbird.** The Intro fix restores clarity. Everything else from round 2 stands. The new "deep, instantly accessible domain knowledge" pushes the wrong way on the policy question the recovery clip raises.

---

## 8. Ranked editing pass

| # | Edit | Fix | Effort |
|---|---|---|---|
| 1 | Builder shipped vs prototype boundary | One line under the Status row or at the top of the Intro: "The clips are from my working prototype, which engineering built from. Shipped in October: ask, spec, risks in the spec, hazard estimate and both gates. Still prototype: [x]." Then fix Emily's identity across the clips (customer in the film, "Ideagen" in the sidebar). | S (copy) / M (if re-recording) |
| 2 | "I was overruled" versus the film | One sentence naming what shipped. Or open the film on ask → spec. | S |
| 3 | In-chat uncertainty contradiction | Label or narrow the 06 claim. | S |
| 4 | Metric sourcing sentences (#1, 2, 3, 26) | One method clause each, using what he has. | S |
| 5 | Builder card Outcome | Lead with 26 → 4 days; cut "ounce"; define or cut 40+ and support requests; add Verdantix; match the Team row to the sheet. | S |
| 6 | Trust clip | Two sentences on who reads incident reports and what changed (the spec now resolves names). Cut the opening close-ups, about 12s. | S / M |
| 7 | Blackbird intake order and film route | Re-record intake; caption the route as cut; drop `mazlan-actions` (`work.html:945`). | M |
| 8 | "Live" → opt-in beta everywhere | Masthead, llms.txt, split-flap board | S |
| 9 | Blackbird policy line | Replace "deep, instantly accessible domain knowledge" with the sources it cites and what it won't recommend before a substance is confirmed. Explain or swap the "High confidence" chip. | S |
| 10 | Phone readability of Builder clips | Lead-in sentence per clip saying what it proves; phone crops later | S / M |
| 11 | Small surface mismatches | "Complete" JTBD; "NextGen"; résumé "~" and "read and request changes"; one level target; "without waiting on anyone" said three times; Nexus month | S |
| 12 | Length | 120–150-word "In short" at the top of each sheet; trim ask's Artefacts coda | M |

---

## 9. New interview questions (round 3)

1. In your trust clip, Emily applies a change and it goes live two minutes later. Your copy says only Ideagen engineers can make changes. Who is Emily, and which path shipped?
2. Your film shows a dependency map and a 48-test regression suite. You also say you were overruled on automated knock-on analysis. What did engineering build, and what's still your prototype?
3. In `risk`, Mazlan says "I can't confirm it from the configuration". You say in-chat uncertainty wasn't feasible. What exactly was cut?
4. Mazlan promises "when a name matches more than one record, I'll list the matches and ask you". What makes that true next session: a prompt, a tool, an eval?
5. Pre-apply, Mazlan said "the checks are clean". Why didn't they catch a name matching two sites, and did you change the spec format after this?
6. Since October, how many incident reports has Builder filed, how many changes were reverted, and who triages them?
7. Your spec clip suggests an answer to every question. How often did people take the suggestion, and is that rubber-stamping by another name?
8. 26 days to 4: over how many requests, of what types, and does it include requests that went the Request Change route?

For 1–3, fixing the copy beats defending it. For 6, "we don't track it yet, and here's what I'd measure" is a good answer, as long as he says it before he's asked.
