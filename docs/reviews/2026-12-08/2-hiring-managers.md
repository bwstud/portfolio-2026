# Design hiring manager panel: Brian Studwell portfolio, round 1 (8 Dec 2026)

**What the panel looked at:** the full text of all three case-study sheets (desktop and phone captures), the Work page before and after the WIP notice, Bio, Experiments, llms.txt and the résumé PDF. We looked at screenshots for the cover, Work, Bio and Experiments folds, plus a sample of each sheet: Groom Lake desktop 00/01/03/06/09/13 and phone fold/02/20; Blackbird desktop fold/04/07/09/12 and phone 00/12; Mazlan Builder desktop fold/01/03/07/11 and phone 10. We also checked `work.html` for each sheet's media list and opened one Blackbird video poster directly. We did not play any videos or the Groom Lake prototype. Blank video frames are treated as capture artefacts.

---

## 1. Panel verdict

Brian reads as a solid **Staff** designer. His judgment is real and shows in the writing: the spec-as-safeguard, "you can correct the facts, but you can't wave off the risk", choosing which teams pay the cost of change in Blackbird, and honest caveats on small samples. He has unusually credible build skills (production PRs, a Swift prototype, an agent-first design system). **Principal is not yet evidenced** at big-tech calibration. Scope is one pillar of a mid-sized company, he directly leads 2 designers, and his strongest org-wide proof (moving a 9-person team to Claude Code, Praxis becoming Nexus, Verdantix recognising Builder) is either off-site or one sentence long. Expect Staff offers at AI-native and enterprise-AI companies. Expect a likely down-level to senior/staff at Google, Apple and Microsoft unless he makes scale and org influence explicit. The fixes that would move us most are cheap: say what Builder looks like, how often the agent was wrong, and how each number was measured.

---

## 2. Per-company reads

*Each is one panelist's read, based on what's widely known about the company's product and design culture. None of it is insider knowledge. Work arrangements are our impressions and should be checked per role.*

**Stripe.** A good fit on substance. Stripe is known for a writing culture and for rigour on regulated money movement, and Brian writes well and designs for auditability ("an auditor can trace any configuration back to the request behind it"). What impresses: the spec as a single document carrying intent from requester to engineer, which is very Stripe. What worries: Stripe interviewers will press hard on "41% of losses to 17%". There's no count of deals, the window is about 3 months against 6, and sales reasons are self-reported. There's also no developer-facing work. **One change:** a short "How we measured" note under every Impact section (n, method, window, baseline). Rigour is the Stripe currency.

**Anthropic.** The strongest thematic fit on the list. "Calibrated trust, not more trust", candour about mistakes, offline Mazlan "tells the worker plainly that its suggestions are limited", and a designer who lives in Claude Code all line up with how Anthropic talks about its products. What worries: by 2026, show-your-reasoning, citations and approve-before-submit are table stakes, and nowhere does he report **how often Mazlan was wrong**: no routing accuracy, override rate or hallucination rate. The MIT Media Lab citation (a small, debated preprint about brain connectivity) is a weak basis for an over-reliance argument. **One change:** add agent-quality evidence (acceptance, override and error rates from the pilot and beta), and cite the over-reliance literature he's alluding to with "cognitive forcing" (Buçinca et al.) instead of the EEG study.

**Google.** A moderate fit, most plausibly Workspace or Cloud enterprise AI. Google's structured process rewards clear scope and rigour. Right now there's no scale anywhere: no user counts, customer counts, records per year or revenue. "Twenty-six customer organizations" in a beta is the only population figure. Without those numbers, the hiring committee will level him off team size, which is 2 reports. **One change:** a scale line in each sheet's facts panel (users, customers, record volume) and an explicit statement of his decision rights versus the PM's.

**Microsoft.** Probably the **strongest big-company fit**. Mazlan Builder is essentially natural-language low-code configuration with governance, which maps directly to Power Platform and Copilot Studio problems, and Microsoft's enterprise-compliance customers are his customers. What impresses: the two-gate autonomy model ("The agent's confidence never decides whether a change is written"). What worries: Praxis is a small system next to Fluent, and Microsoft will want proof he can move a large org, not just a pillar. **One change:** frame Builder in governance language (permissions, audit, risk tiers) and bring the 9-designer Claude Code migration onto the site with evidence.

**SpaceX.** A surprising domain fit, but a logistics stretch. His EHSQ work is quality and manufacturing software: non-conformances, root cause, corrective action. Add TRI's fleet-data tools and you have someone who has built dense operator tools for engineers. What worries: our read is that SpaceX design roles are few, mostly on-site, and subject to US export-control eligibility. Rochester remote or hybrid is likely a blocker, and agentic positioning matters less there than speed and density. **One change:** only pursue it if he would relocate. If so, lead with the expert-tool density story (Monaco, Create New, filters) rather than AI.

**Harvey.** **Top-tier fit.** Legal AI is high-stakes, needs citations and runs agentic workflows, and he was the sole designer at Ravel Law (an AALL award) and then at LexisNexis, where he designed early chat-assistant concepts in 2018. The portfolio buries all of that in the Bio. What impresses: "Every claim and recommendation comes with citations and links" is Harvey's core UX problem. What worries: the legal work is 7+ years old and invisible on Work, and Harvey's visual craft bar is high. **One change:** tailor the cover line or an intro paragraph for Harvey to connect Ravel → Builder: "I've designed AI that cites its work for attorneys and for safety auditors."

**Ramp.** A good fit on problem shape: policy, approvals, audit trails and "who gets to say yes" are expense-management problems. What impresses: the PR shipped the same afternoon and the "designer who ships" story match Ramp's well-known velocity culture. What worries: Ramp is outcome-obsessed and fast-reading, and 3,000–3,700-word case studies with the outcome at the bottom will lose them. Our impression is the company is office-centric in NYC. **One change:** an outcome-first, 150-word top block per sheet: problem, decision, result.

**Apple.** A stretch. What impresses: the native Swift prototype with NFC, BLE and dictation, attention to gloved hands and PPE, and the craft in the experiments. What worries: enterprise visual language, dense dashboards, and long prose instead of polished interaction detail. Our read is that Apple design is largely on-site. **One change:** a Blackbird section that is visual-first, showing hardware-aware interactions in motion (tap a tag, dictate, photograph) rather than the appearance-settings clips now shown under "Building to Test".

**Linear.** A moderate fit. Linear is known for remote-friendly work, which helps, and the site's craft will resonate with a craft-obsessed team. The Praxis PR "Open Praxis toolbar menus from 90% scale instead of from zero" is exactly the detail Linear cares about. What worries: Linear prizes concision and taste, and about 10,500 words across three sheets signals the opposite. The EHS screens read as competent enterprise, not distinctive. **One change:** a 1,200-word cut of one case study, led by visuals, plus one "detail I sweated" moment per project.

**Cognition.** A thematic but not cultural fit. He thinks hard about autonomy, plans and showing work, and codes with agents daily. Everything he's shipped, though, is deliberately low-autonomy and human-gated, and Cognition's product pushes the other way: long-running autonomous work, supervised asynchronously. Our impression is a small, intense, largely in-person team. What worries: no point of view on supervising an agent that works for an hour while you're away. **One change:** extend "Autonomy is a moving target" into a concrete proposal for how the interface changes as trust rises: review queues, after-the-fact audit, rollback.

**ElevenLabs.** A moderate fit. Voice shows up in Blackbird (dictation in PPE), and the experiments are full of audio work (Spectrogram, Cymascope, Oscilloscope, Web Audio throughout), which this panelist liked. What worries: he admits he didn't harden "misheard dictation", which is the one voice problem ElevenLabs would most want to see solved, and there's no conversational-voice design. **One change:** a short section or experiment on voice-first incident intake that shows how misheard words are confirmed and corrected.

---

## 3. Case-study critique

### Groom Lake: Refurbishing a Flagship. **7.5/10**

**Story.** The flagship redesign lost deals in the demo. He redesigned the surface, put AI into record creation, workspaces and filters, built Praxis in code, coached two Figma designers into code, and shipped alongside engineering. Problem, theory and outcome connect well: "We weren't losing deals on capability. We were losing them in the demo" is a falsifiable theory, and the Impact section answers it directly.

**Strengths.**
- The best outcome set in the portfolio.
- The frontline-worker reversal in Custom Workspaces ("the most powerful version of this workspace engine wasn't the one most people needed") is real judgment.
- The filters trade-off (users "hated that it was different") is mature.
- The Reflection on coaching resistant designers is the strongest people-leadership writing on the site.
- The PR screenshot and the same-afternoon fix make "designer who ships" concrete.

**Metric audit.**
- *41% → 17% of losses with UX flagged.* Give the count of deals behind each percentage. Say who tagged the reasons (Sales in a CRM, or win/loss interviews). The window is late August onward (about 3 months) against the prior 6, and the sales cycle is long. Confounds include new AI messaging and the 2025–26 Verdantix Leader status. He partly caveats this ("it's early"), which is good. Also say whether total losses fell, not only the UX share.
- *SUS 52 → 70, "about 50 participants".* Give the exact n. Was it the same people on old and new, or different groups? Prototype or beta?
- *7 → 3 minutes to first save.* What was the baseline: the same users on the old UI, or a pre-beta average? Does it mix Mazlan and non-Mazlan paths?
- *82% stayed at least a week.* This is an opt-in, self-selected population, so say so.
- *Filters, n=10, CES 2 → 4.* Name the scale (1–5 or 1–7) and say whether the times are means or medians.
- *Status "Live"* in the facts panel against Impact's "opt-in beta". Pick one. "Live as an opt-in beta, 26 customers" is honest and still strong.
- *"Over the following months, served as the foundation for Nexus".* The project ended in October and today is 8 December. Change it to "was chosen as the foundation for Nexus", and add one clause on who chose it and his part in that.

**Individual vs team.** Clear for him, invisible for the two designers after the Praxis section. Add one sentence: "I set the layout system and intent taxonomy; [designer A] took workspace components; [designer B] took record guides." The résumé says "Led a 3-designer team" while the site says "Led 2 designers". Align them, for example "a team of 3, including me".

**Cuts.**
- Intro paragraph 3 can lose "Momentum had been building for over a year…" down to "With revenue on the line, I was asked to lead the redesign."
- Impact repeats the filters and accessibility results from earlier sections. Keep them in one place.
- The trust-pattern explanation ("explains why it chose a workflow… lists the alternatives") is told here, in Blackbird and in Builder. Tell it once, fully, in Builder, and link to it.

**Restructure.** Move a three-line "Results" block directly under the facts panel. The Impact section can then be about what the numbers mean and what's still unknown.

### Blackbird: Putting AI in the Field. **6.5/10**

**Story.** Three acquired mobile apps become one, built around capture at the moment of the event, with an agent that shows its work. Piloted, then paused by a reorganisation. **This is the best Staff/Principal evidence in the portfolio, but the case study undersells it.** The Common Ground decision is a textbook senior trade-off: "That put the cost of change on the users best able to absorb it. It also protected the most revenue". So is positioning the change "as a functional gain for ProcessMAP users rather than a demotion". Most designers can't show that.

**Gaps.**
- **The poster frame contradicts the text.** The "Mazlan recommending next actions" clip (`mazlan-actions-dark.webp`, shown until it plays) has an **Offline** banner. The worker types "Chlorine leak at Bay 4, Leo got splashed in the eyes", and Mazlan's first reply is "I need to see it… A photo will fix the location." That contradicts two of his own stated rules: "offline, Mazlan wouldn't interpret images at all" and "Safety first. If anyone is at risk, the steps to prevent harm come before anything else." A careful reviewer at Anthropic or Harvey will catch it. Swap the poster, or re-record so the first response is eye-flush guidance.
- **"Pilot" is the wrong word.** "Participants recorded a simulated incident… while I watched" describes a moderated comparative study with 7 people. Call it that. "Pilot" implies real use in production and invites a credibility check.
- **The baseline is the web tool, not one of the three mobile apps.** So the 7 → 2 minutes mixes channel, redesign and AI. Say why web was the baseline, or report against a current mobile app.
- **Outcomes list outputs.** "Mapped 133 Jobs to be Done" and "Built 30+ user journeys" sit on the Work card under OUTCOME. Move them to What I did. The real outcome is "three product teams signed off on one app, one home and one workflow model", which is an alignment outcome and the rarest kind.
- The trust score (2/5 → 3.9/5) comes from 7 people. Put "(n=7)" beside it wherever it appears, including on the card.
- The team line is "2 designers, 6 PMs, Director of Mobile Engineering". After the facts panel, the PMs and engineering barely appear. Say who connected the prototype to the live Mazlan and what the 6 PMs owned.
- "Building to Test" shows **appearance settings in dark and light** while the text argues the prototype had to exist because "a Figma prototype couldn't open the camera, take dictation, or read an NFC tag". Show those instead.

**Keep:** the n=7 caveat ("these results show a direction, not proof… every participant improved on every measure"), which is exactly the right register. The Reflection's cut muster-navigation flow is a good "survived contact with reality" story.

**Restructure.** Lead with Common Ground, since that's the Staff story. Then Field Agents, then Building to Test, then Outcomes. Fold The Map's capability list into one paragraph. The Map's hand-drawn focus-area diagram is the one process-style visual on the site. Replace it with shipped screens if there's room.

### Mazlan Builder: Safely Speeding up Configuration. **7/10** (judgment 9, evidence and visuals 5)

**Story.** The strongest thinking on the site, and the most differentiated AI story: a 0-1 product, the origin of the patterns that later spread across the organisation, and live with customers.
- "The hard question was never whether an agent could change a configuration. It was when it should be allowed to."
- Risks written as consequences ("Supervisors at 3 sites would stop receiving near-miss notifications," not "Risk: high").
- "You can correct the facts, but you can't wave off the risk."
- Two autonomy gates, and "I was overruled" with the compromise stated.

These are what a Staff/Principal AI design interview probes for.

**Gaps.**
- **The case study shows no picture of the product.** From `work.html` and the captures, the only image in the sheet is the Monaco "before" collage. The Work card has a wall of Builder screens, but the sheet has no spec panel, no risk-in-spec, no reasoning steps, no Request vs Make Change. That's the single most damaging gap on the site. Add at least four: the spec with an inline risk, the reasoning-step list, the before/after workflow diagram, and the approval gate.
- **No Outcome row** in the sheet's facts panel. Groom Lake and Blackbird both have one.
- **The card and the sheet disagree.** The card claims "40+ customers live", "Support requests… declining week over week" and "without losing an ounce of capability". None of these appear in the sheet, and the last is unsupported (the 2 Dec claims audit already flagged it). The sheet's best business metric, **"26 days to 4" from request to UAT**, is missing from the card. Swap them. Give the support-request figure as a number with a window, or cut it.
- *~3 hours → ~20 minutes.* Say who ran it (AEs or customer admins), how many tasks and participants, and whether the 20 minutes includes engineer review.
- *26 → 4 days.* How many requests since October? Were only low-risk changes routed through Builder?
- **Engineering is invisible.** "Me and the Director of Product" doesn't explain a product live with customers. Name the build team. It strengthens rather than dilutes his claim.
- **Verdantix** called it one of two natural-language configuration tools across 23 vendors. It's on the résumé but not here. Add it to Impact.
- **The overruled decision needs closure.** Did the rougher hazard estimate miss anything after launch? Either answer is a strong interview story.
- The MIT study: see the Anthropic read above.

**Cuts and restructure.** Nine sections is a lot. Merge Learning the System into The Spec ("Ask first, then change"). Merge When Mazlan Is Wrong with Autonomy Thresholds ("Calibrated trust and who says yes"). Trim the Reflection's third bullet by half.

---

## 4. Cross-cutting problems, ranked by cost

| # | Problem | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | **No agent-quality evidence.** At AI-forward companies this is the first question. | None of the three reports routing accuracy, AI-filled fields edited or rejected, override rate, or hallucination frequency. Blackbird admits Mazlan "invented details" but gives no rate. | Add 2–3 agent metrics per project ("Mazlan's workflow pick was accepted X% of the time; users edited Y% of AI-filled fields"). If they don't exist, say how quality was evaluated. | M |
| 2 | **Metrics are not yet bulletproof and differ across surfaces.** | See the audits above: deal counts, SUS method, opt-in bias, n=7 off the card, the "ounce of capability" clause, "40+" and support claims only on the card, Live vs beta. | One "How we measured" footnote per Impact section, then make the card, sheet, résumé and llms.txt match line for line. | S |
| 3 | **Builder sheet shows no Builder UI.** | Only the Monaco image appears in the sheet body. | Four product screens or clips, as listed above. | M |
| 4 | **Length and skimmability.** | About 3,100–3,700 words per sheet, roughly 10,500 in total. Outcomes sit at the bottom. On phone, the first full screen is the facts panel. | Keep his voice. Add a 150-word "In short" under each facts panel, and cut 25–30% by telling the trust pattern once and merging sections. | M |
| 5 | **Strongest leadership proof lives off-site.** | The 9-person team moved to Claude Code, Verdantix's Builder mention, and DevonWay's $6M → $18M ARR are on the résumé only. The site shows coaching just 2 designers. | Add the 9-designer migration as a section in Groom Lake's Praxis or Reflection (skills framework, shared context layer, adoption evidence), and the Verdantix line to Builder. | S |
| 6 | **Scale is missing.** | No user, customer or volume figures anywhere. | A Scale line in each facts panel. | S |
| 7 | **Team contributions blurred.** | Designers vanish after the facts panels. Résumé says 3 designers, site says 2. Builder's engineers are unnamed. | One "who did what" sentence per project. | S |
| 8 | **Visual contradicts copy.** | Blackbird offline poster (see above). Appearance-settings clips under "Building to Test". | Swap the poster and clips. | S |
| 9 | **Positioning inconsistencies.** | Bio says "Staff, Principal, or Head of Design roles in high-consequence industries". llms.txt and the résumé say Staff or Principal. "High-consequence industries" rules out Linear, ElevenLabs, Apple and Cognition. | Use one target everywhere. Recast as "products where mistakes are expensive" (see §5). | S |
| 10 | **Arrival friction.** | The WIP modal ("Go boldly") is the first thing on Work. Sheets took about 14–16 s to reach network idle in the capture, which is one machine and not a perceived-load measurement. | Remove the WIP notice before any real application. Check that the first visible frame of each sheet is fast. | S |
| 11 | **Experiments outnumber case studies 27 to 3.** | The Experiments page and the Featured list in the footer. | They stay (settled), but add one framing line on Experiments ("how I learn a tool before I bring it to work"), and point 2–3 at relevant work: Matte tuning labs, the audio labs for ElevenLabs. | S |

On small uppercase mono labels (ROLE, TEAM, OPEN PROJECT): no hiring manager on the panel would mark this down either way. Brian has listed it as an open question, so it's his call on taste.

---

## 5. Positioning advice

**The line works but is getting crowded.** "Human-in-the-loop agentic systems for high-stakes, regulated industries" is credible because all three projects back it. By 2026–27 many enterprise designers will claim "human-in-the-loop". What only Brian can say is narrower and sharper: **he designs where an agent is allowed to act, and what a person has to see before it does.** "Designing how much an agent is allowed to do, in software where mistakes are expensive" travels from EHS to money, law, code and voice without dropping the regulated credibility.

**Tiers (panel consensus):**
- **Tier 1, strongest fit:** Harvey, Microsoft (Power Platform, Copilot, enterprise AI), Anthropic (enterprise and agent product surfaces), Stripe and Ramp (where work-arrangement terms allow). Peers: enterprise-AI companies in compliance, legal, finance, healthcare and industrial software.
- **Tier 2, good with tailoring:** Google (Workspace/Cloud AI, likely at Staff), Linear (remote-friendly, needs concision), ElevenLabs (agents platform, needs voice work), Cognition (needs a higher-autonomy point of view).
- **Tier 3, stretch:** Apple (craft register and on-site expectations), SpaceX (on-site and eligibility, though the domain fits).

**Narrative to tell, in three beats:**
1. "I learned where AI can't be trusted by designing for places where a wrong answer means an injury or a lawsuit." Ravel → TRI → EHSQ is the through-line; mention it.
2. "In 2026 I built a system for that judgment." Builder invented the patterns (spec, blast radius, autonomy gates), Groom Lake scaled them into the flagship and a company design system, and Blackbird took them where there's no network and no desk.
3. "And I changed how design works." Nine designers moved into code, an agent-first design system, PRs in production.

Beat 3 is what argues for Principal. Right now it's the thinnest on the site.

**Level.** Apply as Staff everywhere. Apply as Principal only at sub-1,000-person enterprise-AI companies, and drop "Head of Design" from the Bio unless he's actively pursuing it. It muddles the IC signal.

---

## 6. Onsite portfolio presentation (45–60 min)

**Structure (about 40 min of content, 15–20 min of questions):**
1. **Thesis, 3 min.** One slide: the reframed positioning line and the three beats.
2. **Mazlan Builder deep dive, 15 min.** Lead with this, not Groom Lake. It's the 0-1 work, the origin of the patterns, and the clearest evidence of judgment. Show the real spec, a risk written as a consequence, the two gates, and the decision he lost. End with 26 → 4 days and the patterns adopted across the organisation.
3. **Groom Lake, 12 min.** Scale and outcomes. Go straight to the deals metric and give the method before anyone asks. A 90-second live demo of the public prototype, with a recorded backup. The PR. The coaching story.
4. **Blackbird, 8 min.** Only Common Ground and the offline decision. "I decided Enterprise's workflow would be the standard, and here's who paid for it."
5. **Tailored close, 3–5 min.** "What I'd look at first in your product": one concrete autonomy or trust problem in their surface (Harvey: citation review; Ramp: policy approvals; Anthropic: agent permissioning; Linear: agents in issues).

**Format:** slides, not the site. One claim per slide, with a real screen. Don't read the prose: his writing is the leave-behind, not the script.

**Prepare answers for:**
- n and method for every metric.
- What exactly he did versus the Director of Product, the VP of Product and the engineers.
- How agent quality was measured.
- A time he was wrong (the cut muster navigation, the missed artifact versions).
- A disagreement he lost (the hazard estimate).
- How he'd design for higher autonomy.
- Why Blackbird stalled and what he'd do differently.
- Running two flagship projects in parallel (July–October), and roughly how his time split.
- Why he's leaving, and his availability at the end of January. Answer the reorg question briefly and neutrally.

**Bring:** a printed or PDF spec from Builder, the PR, and the Praxis markdown file. These are physical proof that the build claims are true.

---

The three edits that would most change this panel's vote, in order:
1. Put Builder's product UI in its case study.
2. Add agent-quality numbers and a "How we measured" note to each Impact section.
3. Bring the 9-designer migration and the Verdantix recognition onto the site.
