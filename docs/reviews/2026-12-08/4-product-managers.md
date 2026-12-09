# Product manager panel: Brian Studwell portfolio review

**What I read:** all three case-study texts in full (desktop captures), the Work page before and after the notice, the Bio, llms.txt and the résumé PDF. I also read the 2 Dec proposals doc in the repo, including its claims audit. Screenshots I looked at: work-desktop-fold, seg-work-phone-02, groom-lake-desktop-fold, seg-groom-lake-desktop-06 and -14, seg-blackbird-desktop-10, seg-blackbird-phone-16, seg-mazlan-builder-desktop-05 and -11, and seg-mazlan-builder-phone-05. I did not fetch the live site, and I edited nothing.

## 1. Panel verdict

This is the most product-literate design portfolio most of us have reviewed this year. Each record frames a real business problem (lost deals, three overlapping mobile apps, configuration as the biggest cost in staff hours), states a bet and makes trade-offs he can defend, and Mazlan Builder is a model write-up of autonomy design for agents. The weak point is metric rigour. The numbers on the headline cards are the ones least qualified on the page: no sample size, no time window, a share of losses with no count behind it, and outcomes measured only on the users who stayed. A skeptical PM will reach those before the good judgement. Most of us would want to work with him: he is a designer who makes decisions, ships PRs and is honest about failure. Tighten roughly a dozen claims and the portfolio clears the bar at most of these companies.

## 2. Per-company reads

Each read below is our view, based on each company's widely known product and hiring culture, not inside knowledge.

**Stripe.** Stripe is known for a writing culture, and this is a portfolio a Stripe PM would read to the end. That reader will also go straight to the denominators. "41% of losses to 17%" with no deal counts and only about three months after the change will draw the question "out of how many, and did the total number of losses change?" PRAXIS-FOR-AGENTS.md, generated from the components so it can't drift, is the kind of platform and docs thinking Stripe rewards. It should be raised to a headline, not left inside a section.

**Anthropic.** Mazlan Builder is the strongest case for this reader. It aims for "calibrated trust, not more trust", says "the agent's confidence never decides whether a change is written", treats the spec as the safeguard, and says plainly that he was overruled on knock-on analysis. That is the human-in-the-loop thinking this company cares about. The gap is evaluation. None of the three projects gives a quality metric for the agent: routing accuracy, the share of AI-filled fields people corrected, or how often people chose the manual picker. The MIT Media Lab citation is also thin: a small preprint measuring EEG connectivity, used to support a claim about over-reliance. They would want to work with him.

**Google.** A Google PM would value the structure but ask about statistical power. Seven participants in a fixed order (stated honestly), "about 50" for SUS with no design given, and an opt-in beta measured only on people who stayed are all directional evidence. They would ask whether he defined a launch metric up front (a HEART-style framework, for example) or found the numbers afterwards. The "Theory" lines read as hypotheses, which helps, but they don't say which metric would have disproved them.

**Microsoft.** This is a natural fit: regulated enterprise software, admin-run workspaces, an audit trail that marks AI-filled fields, and Copilot-style triage. A Microsoft PM would push on governance, meaning who can switch on the "Make Change" mode and how tenant admins set autonomy thresholds. They would also ask what "nine minor WCAG items" means against a stated conformance level (2.2 AA?), because federal procurement wants a conformance report, not a count.

**SpaceX.** They would respond to a Swift prototype built in 7 weeks that reads BLE beacons and NFC tags, and to the offline decision not to interpret images without a network. They would worry about "Mazlan recommends immediate safety steps": in a hazardous-materials or injury event, where does that guidance come from (the customer's SOPs only?), and who carries the liability if it is wrong? They would want shorter text and a firmer answer on why Blackbird stalled.

**Harvey.** Ravel and LexisNexis plus Mazlan Builder's citations and reasoning steps put him close to Harvey's problem: professional users, high stakes, an audit trail. A Harvey PM would ask how often Mazlan invented details, not just that it sometimes did ("in the worst cases, invented details of an event"). They would also ask how "every claim and recommendation comes with citations" was checked. A strong fit if he can talk about error rates.

**Ramp.** Ramp cares about time saved and the dollars behind it. "26 days to 4" and "~3 hours to ~20 minutes" are the right kind of numbers, but the PM would ask how many requests, which kinds, and what that is worth in Professional Services hours or margin. "Support requests declining week over week" with no number would be challenged immediately. Pushing PRs himself goes down very well there.

**Apple.** An Apple PM would care less about the metrics and more about whether the mobile experience feels native and protects privacy. The on-device vision-model trade-off is a good story for them. "The exchange is documented… and sent to the Mazlan team" would draw a question about consent and data residency in regulated customers. Expect them to probe whether "every participant improved on every measure" came from a moderator who was also the designer.

**Linear.** Linear's read would be: strong taste, does the building himself, makes the call. The friction is length. At 3,000+ words per record, the decision in each is buried. "6 PMs" on Blackbird also signals a process-heavy environment, so they would ask how he works when there is no PM and no researcher. The line "my brain is still single-threaded" would land well.

**Cognition.** The autonomy-thresholds section ("two gates", scoring a change by what it touches as well as by its type, high-risk findings that can't be waved off) maps directly onto how autonomous coding agents decide what they may do on their own. A Cognition PM would ask what evidence would let Builder move a class of change from Request Change to Make Change, and how he would measure that. His own Claude Code practice is a plus.

**ElevenLabs.** Dictation in gloves and PPE is mentioned, but "misheard dictation" is listed as not hardened. That is the first thing this reader would probe. They would want detail on voice-first error recovery, such as confirming a transcribed value before it fills a regulated field. He is credible as an AI-native builder, though thin on voice specifically.

## 3. Metrics and claims audit

**Groom Lake**

| Claim | Where | What's missing | Skeptic's question | Rewrite or addition | Rating |
|---|---|---|---|---|---|
| "Deals lost with UX flagged as a reason fell from 41% of losses to 17%" | Card, masthead, Impact | Counts behind both percentages; after-period runs only from late August (about 3 months) against 6 months before; who tags the reason (reps in the CRM?); whether total losses or win rate moved | "17% of how many losses? Did reps just stop picking 'UX' once there was a new demo?" | "Across N lost deals in the 6 months before, 41% cited UX; across M since late August, 17%." Add win rate, or the absolute change in UX-tagged losses, if you have it. Say the reason codes come from win/loss review. | At risk |
| "SUS up 18 points, from 52 to 70" (~50 participants) | Card, Impact | Design: old app against prototype, same or different people, same tasks? "About 50" is vague. 70 is only just above the commonly cited average of 68 | "Within-subjects or between? Old UI against a prototype?" | "SUS from 52 to 70 (n=48, same tasks, old UI against prototype, [month])." Say plainly that it moved from below to above the usual benchmark; claiming that is more credible than implying 70 is excellent. | Needs context |
| "Time to get a record into the system fell from 7 minutes to 3" | Work card | The card wording overstates the sheet. The sheet says "time from starting a record to its first save *or submit*", measured on beta users who stayed. A draft save is not a record in the system | "Is a first draft save the same as a completed record?" | Make the card match the sheet: "Time to a record's first save fell from 7 minutes to 3 (beta users)." Give the baseline source: the same users on the old UI? | At risk |
| 26 customer orgs in the opt-in beta | Impact | Out of how many customers | "26 of what?" | "26 of [N] customer organizations." | Needs context |
| "82% of users stayed on the new UI for at least a week" | Impact, llms | Opt-in users, so self-selected; one week is a low bar; no denominator | "82% of how many, and what about at 4 weeks?" | Give n and a longer retention point if one exists. | Needs context |
| "Among those who stayed, sessions per week rose 20%" | Impact | Survivorship bias; baseline unstated | "Compared with whom? Users who stay will always look better." | Compare the same users' old-UI sessions in the weeks before they opted in, or cut the line. | At risk |
| "49% used an AI feature in a given week" | Impact | Which features count; denominator is the users who stayed | "So half never touch the AI?" | Present it as a finding: "about half used AI weekly; the rest used the manual paths, which we kept on purpose." That supports his "AI assists when called on" principle. | Needs context |
| Status "Live" | Masthead, llms | The text only describes an opt-in beta from mid-October and never mentions general availability | "Is it live or in beta?" | "Opt-in beta since October, [N] orgs" or "Generally available [month]." Make it agree with the text. | At risk |
| Filters 27s to 14s; CES 2 to 4; n=10 | Filters, Impact | Mean or median, CES scale (1–5? 1–7?), old against new on the same tasks? | "Which tasks, and what scale?" | "Median time to a target result, 10 participants, the same 5 tasks on the old and new filters; CES on a 1–5 scale." | Needs context |
| "Nine minor WCAG items" | Praxis, Impact | Against what level, how many screens, what "minor" means | "Is it AA-conformant?" | "Two outside reviewers checked [N] screens against WCAG 2.2 AA and found nine minor issues, none blocking." | Needs context |
| Praxis adopted by four products "immediately" and became the foundation for Nexus "over the following months" | Praxis, Impact, card | The project ran July–October and it is now December, so "following months" is at most two (flagged in the 2 Dec audit and still there); the four products aren't named | "Which four, and when was Nexus decided?" | "…adopted by four other products ([names or types]) and chosen as the foundation for Nexus in [month]." | At risk |
| Managers enthusiastic, frontline workers not (researcher sessions) | Workspaces | n and roles | "How many sessions?" | "In [N] sessions…" | Needs context |
| Sales-leader quote; "dozens or hundreds of workflows" | Impact, Agentic | No gaps | None | Keep | Solid |

**Blackbird**

| Claim | Where | What's missing | Skeptic's question | Rewrite or addition | Rating |
|---|---|---|---|---|---|
| 2 minutes against 7 | Card, masthead, Pilot | Mean or median; "a *similar* scenario", not the same one; which web tool (the old UI, or the new Groom Lake UI, which also took about 7 minutes before its change and 3 after)? | "Was the baseline the old web UI? And how does mobile compare with the new web UI's 3 minutes?" | "Mean 2 min against 7 in the current (legacy) web form, same incident type, n=7." | Needs context |
| "52% more optional fields" | Card, Pilot | Relative or percentage points; the base | "From 20% to 30%, or from 40% to 92%?" | "Completed X% of optional fields against Y%." | Needs context |
| 2 media files against 0 | Pilot | Could the web tool attach media easily from a desk? | "Is 0 a design result or a channel artefact?" | Add a clause: "the web form had no camera to hand", or similar. | Needs context |
| Ease of use 8.5/10 against 5.7 | Card, Pilot | Same question; the familiar tool rated first, under the same moderator | "Who asked, and in what order?" | Already caveated (fixed order). Add that the same question was asked after each tool. | Needs context |
| Trust in AI 2/5 to 3.9/5 | Field Agents, Outcomes | n=7 averages; who asked; and the line "workers trusted Mazlan *because* they could see its reasoning" is a causal claim the data can't support | "How do you know the trust came from the reasoning?" | "…rose from 2 to 3.9 (n=7). In debriefs, [k] of 7 pointed to the rationale as the reason." | At risk (the causal line) |
| 5 of 7 confident; 4 of 7 would work this way | Field Agents | Fine as counts | "What did the 3 who wouldn't say?" | Add one sentence on the dissenters. It makes the rest more believable. | Solid |
| "Every participant improved on every measure" | Pilot | Must hold for the media measure too (all seven at 0 on web?) | None, if true | Check against the raw data | Solid if verified |
| 133 jobs; 30+ journeys; two rounds; all three teams signed off | Card Outcome, Map | Counts are fine, but they are outputs, not outcomes | "What did signing off unlock?" | Move to "What I did". Lead the card with the pilot. | Solid as fact, wrong slot |
| "There are 100 workflows in the system" | Field Agents | Stated as universal | Is that one customer's number? | "Can be 100 or more" | Needs context |
| "Competitors were investing heavily in mobile" | Intro | No example | "Who?" | Name one, or a Verdantix observation | Needs context |
| "There's no going back" (facility manager) | Field Agents | A manager, quoted right after the argument that frontline workers were the skeptics | "What did a frontline worker say?" | Add or swap in a frontline quote | Needs context |

**Mazlan Builder**

| Claim | Where | What's missing | Skeptic's question | Rewrite or addition | Rating |
|---|---|---|---|---|---|
| "~3 hours to ~20 minutes… without losing an ounce of capability" | Card, Impact, résumé (where the ~ is dropped) | Who did the tasks (AEs in Monaco against AEs in Builder? customers?), n, the task list (partly given), whether the 20 minutes includes review. "An ounce of capability" isn't shown anywhere (flagged 2 Dec, still on the card and in llms) | "Same people, same tasks, same QA, both ways?" | "[N] application engineers did 4 benchmark tasks in Monaco and in Builder: median ~3 h against ~20 min, including spec review." Cut "ounce". Keep the ~ on the résumé. | At risk |
| Request to UAT, 26 days to 4 | Impact | n, the period, and the mix of requests (are simple ones going through Builder first?) | "Are the 4-day requests easier ones?" | "Across [N] requests since October, median 4 days against 26 for [comparable period/type]." Put it on the card. It is the best business metric in the portfolio and it is missing from there. | At risk (strong once sourced) |
| "40+ customers live with the service" | Card and llms only | Not in the sheet; "live" could mean switched on or actually used | "Live means what? How many are active weekly?" | Add it to the Impact section with a definition | At risk |
| "Support requests… declining week over week since release" | Card and llms only | No figures; about 9 weeks of data; seasonality | "Declining from what to what?" | Give a number ("down X% since October") or cut it | At risk |
| Configuration was the largest kind of work by staff hours | Card Problem, Intro | Source; size | "How many hours, or what share of PS cost?" | "…about [X]% of Professional Services hours (time tracking, 2025)." | Needs context |
| A simple change "could take weeks or months" | Monaco | Typical case or worst case | — | Keep "could", or use the 26-day median | Needs context |
| AX patterns used in Audit, Risk and Productivity, and in Nexus | Intro, Impact | Fine | — | — | Solid |
| MIT Media Lab study | Section 06 | A small preprint measuring EEG connectivity, not over-reliance | "Is that evidence for your claim?" | Lead with the over-reliance literature, e.g. Buçinca et al., "To Trust or to Think" (CSCW 2021) on cognitive forcing functions, and keep MIT as a second, cautious mention | Needs context |
| Verdantix named it one of two natural-language config tools among 23 vendors | Résumé and llms only | Missing from the case study; the report date against a product that went live in October | "Did they assess the beta?" | Put it in Impact with the report date. Outside validation is the strongest kind there is. | Solid, add it |

**Bio and résumé**

| Claim | What's missing | Fix | Rating |
|---|---|---|---|
| DevonWay "tripled revenue"; ARR $6M to $18M "over three years after the Miramar rollout"; engagement +35% | Rollout date; three years after rollout may run past the September 2023 acquisition; how "engagement" is defined; attribution | "The company grew ARR from $6M to $18M from [year] to [year]"; define engagement | Needs context |
| Moved the design team of 9 to Claude Code (résumé) | Not on the site at all; the site describes only his 2 designers | Add a sentence to the Groom Lake reflection, or cut it from the résumé | Needs context |
| Verdantix Specialist to Leader | Fine, as the company's result | — | Solid |
| Process check | The 2 Dec audit records different Blackbird figures ("3 minutes, compared with 9", "31% faster", trust going to "high confidence"). Today's page says 2 against 7 and 3.9/5 | Confirm every current figure against the research report and keep the sources to hand for interviews | Needs confirmation |

## 4. Product-thinking critique by case study

**Groom Lake.** The problem is well framed: losing deals in the demo, with a Theory ("we weren't losing deals on capability. We were losing them in the demo") that the Impact section then tests. That is the right shape. Three things are missing.

1. **Sizing.** How many deals, and how much ARR, were lost? One clause ("roughly [N] deals a quarter cited the UI") turns a design project into a revenue project.
2. **Prioritisation evidence.** "I chose filters as a top candidate… one of the app's most-used parts" needs the usage figure, and he should name what he deliberately did not redesign. The best trade-off in the record, deciding that frontline workers get workspaces their admins build for them, is good research-led cutting. Present it as a decision, not as an anecdote.
3. **PM partnership is nearly invisible.** The team lists 3 PMs, but they appear only once ("worked with our Product and Sales teams"). Say what the PMs owned (the beta's design and success metrics? the sales enablement?) and where he and they disagreed.

On AI strategy, the triage pattern is sound: it defers when not called on, marks the fields it fills, records them in the audit trail, and keeps the manual picker one click away. But he never says how the triage is judged. Give the routing acceptance rate, and the share of AI-filled fields people edited.

**Blackbird.** This has the best strategic reasoning in the portfolio. Deciding the home screen by asking "front and center or a dedicated space?", and the workflow decision ("put the cost of change on the users best able to absorb it… protected the most revenue"), are real PM-grade trade-offs. Two cautions.

- **Decision rights.** "I decided that Enterprise's workflow model would be the standard" will make some PMs stiffen: did the VP of Product hold the decision? Present it as "I recommended, and the VP and three PM leads agreed", unless he really did hold the call. Either way, be ready to say who had the right to decide.
- **The case rests on revenue and customer rankings with no figures.** Even relative figures would do ("Enterprise was about [X]% of EHS mobile revenue").

The conflict story (a settled call) works: it shows mediation, absorbing other people's frustration, and turning a demotion into a gain. It is one of the best partnership stories here. The outcomes are mostly outputs, and the project is paused. That is honest, but the card should lead with the pilot and the decisions it produced, not "Mapped 133 Jobs". The cuts are good evidence of judgement: turn-by-turn wayfinding cut for lack of indoor maps, and offline image interpretation cut. The open question in the AI strategy is the "recommends immediate safety steps" behaviour. It needs a sentence on where that guidance comes from and how it is limited.

**Mazlan Builder.** This is the most rigorous product thinking of the three. It has a clear value chain (only experts can read the configuration, an agent can read it for everyone, so the work moves to the people who want the change), a deliberately slower spec-first design with the cost of that choice stated, risks written as specific consequences ("Supervisors at 3 sites would stop receiving…"), "you can correct the facts, but you can't wave off the risk", two gates, and an honest account of being overruled with the compromise that followed. Its gaps:

- **No Outcome line in the masthead.** seg-mazlan-builder-desktop-11 confirms it. The other two records have one.
- **The best business metric (26 days to 4) isn't on the card.** The weakest metrics (40+ customers, support requests going down) are, and they don't appear in the sheet.
- **The self-service Theory isn't tested yet.** Customers can only request changes, so "self-service without handing them risk" isn't fully proven. Say so, and say what metric would show it.
- **Engineering is missing from the team line.** It reads "Me and the Director of Product", yet the dev team built from his prototype. Credit them.

## 5. Ranked problems

| # | Problem | Fix | Effort |
|---|---|---|---|
| 1 | The headline metrics lack n, time window and denominator (41% to 17%, SUS, 3 h to 20 min, 26 days to 4) | Add one method clause to each, in the sheet and the card | M (needs the source data) |
| 2 | The cards claim more than the sheets: "time to get a record into the system", "without losing an ounce of capability", "Live", and card-only metrics (40+ customers, support requests) | Make every card claim match the sheet word for word; cut or source the card-only ones | S |
| 3 | No agent-quality metric anywhere (routing accuracy, override rate, error rate) | Add one per project, or state what is tracked and why | M |
| 4 | Survivorship in the Groom Lake beta metrics | Use same-user comparisons or cut the sessions line | S |
| 5 | Mazlan Builder has no Outcome in the masthead; 26 days to 4 and Verdantix are not on its card | Add both | S |
| 6 | Problems aren't sized (deals or ARR at stake, PS hours, mobile revenue split) | One clause each | S–M |
| 7 | Decision rights are blurred ("I decided", "I made the call") | Say who held the decision; keep it as an "I" sentence | S |
| 8 | Calendar strains: Praxis to Nexus "over the following months"; two concurrent projects with the same team | Give the Nexus date; one line on how the time was split | S |
| 9 | Causal language about trust ("trusted Mazlan because…") | Soften, or back it with debrief counts | S |
| 10 | Weak citation for over-reliance | Lead with the cognitive-forcing literature | S |
| 11 | Numbers have shifted between drafts (2 Dec doc against today) | Confirm against the source; keep a private sources sheet | S |
| 12 | Length hides the decisions from PMs who skim | Put a bolded "Decision" line in each section, without flattening his voice | M |

## 6. Questions he must be ready to answer

1. How many lost deals sit behind 41% and 17%? Who assigns the loss reason? What happened to the overall win rate?
2. Sales demoed the redesign from late August, before engineering started building in September. Were customers shown things that weren't built yet, and how was that handled?
3. Explain the SUS study: participants, design, tasks, and which build.
4. Is Groom Lake generally available or still an opt-in beta? How many of the customer base have opted in? What is the 4-week retention?
5. What share of Mazlan's workflow recommendations do users accept? How often do they edit AI-filled fields or switch to the manual picker?
6. How often did Mazlan invent details in the pilot, and how did you measure that?
7. Where do "immediate safety steps" come from, and who is liable if they are wrong?
8. For the ~3 h to ~20 min benchmark: who did the tasks, how many people, and does the time include review?
9. For 26 days to 4: how many requests, and is the mix comparable?
10. What evidence would move a class of change from Request Change to Make Change?
11. You were overruled on knock-on analysis. Do you still think you were right, and has anything since proved it either way?
12. In the Blackbird workflow decision, who had the right to decide: you, the VP or the PMs? What did ProcessMAP's PM actually give up?
13. Blackbird stalled when key people left. What would you have done differently to make it survive a reorganization?
14. You ran Groom Lake and Blackbird at the same time, with the same two designers. How did you split your time, and what slipped?
15. What did your 3 PMs own on Groom Lake, and where did you disagree?
16. "The audit trail marks AI-filled fields" and "the exchange is sent to the Mazlan team": how do customer consent and data residency work?
17. What did the 3 of 7 pilot participants who wouldn't work this way say?
18. How did the Verdantix assessment evaluate Builder before it went live with customers?
19. What did you personally do to move a 9-person team to Claude Code, given the site describes only two designers?
20. How would you work somewhere with no researcher and no PM?
