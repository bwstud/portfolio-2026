# Committee review, round 1: 8 December 2026

Five panels reviewed brianwstudwell.com as it stood on 8 December: recruiters, design hiring managers, peer product designers, product managers and engineers. Each panel had a representative from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs. Their full reports sit beside this file (`1-recruiters.md` … `5-engineers.md`), and `0-brief.md` is the brief every panel got, so later rounds can be run the same way.

The company "representatives" are simulated reads. They are based on widely known hiring practices and product culture, not on anyone's inside knowledge. Treat them as informed perspectives, not as signals from those companies.

---

## The bottom line

**Every panel reads you as a solid Staff product designer, with thinking that is ahead of most of the market on agent UX.** "The agent's confidence never decides whether a change is written", risks written as consequences, "you can correct the facts, but you can't wave off the risk", two autonomy gates, honest offline behaviour, and reporting the argument you lost: all five panels singled these out. The PM panel called it "the most product-literate design portfolio most of us have reviewed this year". The engineers found a site that builds cleanly: no console errors in 16 page loads, all 175 links resolve, and the sheet's keyboard, focus and history handling is correct.

**What holds you back is evidence, not ability.** There are four themes, in order of cost:

1. **The portfolio shows less product than it describes.** Mazlan Builder, your most differentiated and shipped AI work, has no Builder UI in its case study. The agent-trust moments in Groom Lake exist only as video. Two Blackbird visuals contradict the text beside them.
2. **The metrics aren't bulletproof yet**, by your own standard. Headline numbers lack sample sizes, time windows and denominators. The Work cards claim things the sheets don't. And no project reports how often the agent was right or wrong.
3. **Your strongest evidence for Staff-plus is off the site.** That includes moving a team of 9 to Claude Code, Verdantix naming Builder, DevonWay's ARR growing from $6M to $18M, and the Ravel and LexisNexis legal-AI history. These live on the résumé or in the Bio, or are mentioned once.
4. **Friction at the door.** The "Work in progress" modal, no link previews when a URL is shared, a level target that differs between pages, and a résumé missing the site's best numbers.

Nearly all of it is fixable in days, not weeks. The hiring managers' summary: "The fixes that would move us most are cheap: say what Builder looks like, how often the agent was wrong, and how each number was measured."

**Level.** Apply as Staff everywhere. Principal is plausible at Microsoft, where the title sits roughly at Staff level, and at smaller enterprise-AI companies. To make a Principal case anywhere else you need beat 3 of the narrative below ("I changed how design works") on the site with evidence. Drop "Head of Design" from the Bio and llms.txt unless you are actively pursuing it, because it muddies the IC signal.

---

## Verified before writing this

I checked the findings that would be most damaging if wrong, against the repo or the live site:

| Finding | Check | Result |
|---|---|---|
| A Blackbird poster shows Mazlan **offline**, asking for a photo after "Leo got splashed in the eyes" | Opened `images/blackbird-screens/clips/mazlan-actions-dark.webp` (shown at `work.html:971`) | **Confirmed.** Offline banner; "I need to see it… A photo will fix the location". This contradicts "offline, Mazlan wouldn't interpret images" and "Safety first". (The designers named the intake clip; that poster is fine. It's the actions clip beside it.) |
| The Blackbird hero film shows turn-by-turn routing that the Reflection says was cut | Viewed the capture at 0:19 | **Confirmed.** A route is drawn across the floor plan to the muster point. |
| The Mazlan Builder sheet has no Builder UI | Listed image sources in its section of `work.html` | **Confirmed.** The sheet's templates (`work.html:1070–1161`) hold one image, `mazlan-monaco-1200.webp` (the before). `mazlan-builder-1200.webp` is the Work card's picture (`:1062`), outside the sheet. |
| No Open Graph or Twitter tags | grep across index, work and bio | **Confirmed.** Only `name="description"` tags exist. |
| The Work card says more than the sheet on 7 → 3 minutes | `work.html:743` against `:802` | **Confirmed.** Card: "Time to get a record into the system"; sheet: "time from starting a record to its first save or submit". |
| Blackbird figures changed between drafts | `docs/2026-12-02-case-study-proposals.md:296` against `work.html:1010` | **Confirmed.** On 2 December the doc quoted "3 minutes, compared with 9" and "31% faster"; the page now says 7 → 2. Confirm against the research source. |
| llms.txt uses relative links and contradicts itself | Read llms.txt | **Confirmed.** All links are root-relative. "Led a 3-designer team" (Experience) against "led 2 designers" (Featured work). "Staff or Principal" against "Staff, Principal, or Head of Design". |
| The black Groom Lake videos | The engineers re-tested in real Chrome | **Not a real problem.** The posters load and paint, including with autoplay blocked and with reduced motion. The black frames came from the capture browser. Safari and iOS Low Power Mode weren't tested. |

---

## What to keep, no matter what

Every panel raised these unprompted:

- **The Work page's bay format.** Tagline, name, Problem/Theory, specs, What I did, Outcome. "The most efficient first read we see in portfolios." It scans in about 10 seconds.
- **The positioning line.** It is specific and current, and all three projects back it.
- **The agent-UX positions, word for word.** Spec-first, blast radius, risks as consequences, two gates, confidence never decides, honest offline behaviour. "Most portfolios at this level stop at 'we added a chat panel.'"
- **Honest caveats.** "With seven people and a fixed order… a direction, not proof." "I was overruled." Every panel said these *raise* credibility.
- **The designer-who-ships evidence.** The merged PR, the QA fix shipped the same afternoon, the Swift prototype in 7 weeks, and PRAXIS-FOR-AGENTS.md generated from the components. The Cognition and Anthropic reads were especially strong on that last one.
- **Blackbird's Common Ground trade-off** ("put the cost of change on the users best able to absorb it… protected the most revenue") and the conflict story. The hiring managers called this "the best Staff/Principal evidence in the portfolio" but said the case study undersells it.
- **The before stills** (Create New, Select Filters, Monaco) and the before/after control.
- **Your voice.** No panel asked you to flatten it. Several asked for a short version *on top of* it, not in place of it.
- **The craft.** The Matte system, the cover synth and the reduced-motion care. The panels' only ask was that the craft frame the work rather than compete with it.

---

## The action plan

Effort: S = under 2 hours, M = half a day to a day, L = more. The panels that raised each item are in brackets (R recruiters, H hiring managers, D designers, P PMs, E engineers).

### Tier 1: before you send a single application

1. **Fix the Blackbird visuals that contradict the text.** [H D] S–M
   - Re-shoot or re-pick the `mazlan-actions-dark` poster so the first agent turn after an injury is the first-aid step, and the offline limit is stated plainly ("I can't read photos offline; I'll attach it and check when you reconnect").
   - Either caption the hero film's route as a cut concept, or swap in the rough-location view that survived.
   - In a safety product, the SpaceX and Anthropic reads would treat this as disqualifying until it's fixed.
2. **Put Mazlan Builder's UI in its case study.** [all five] M
   - In order of value: chat plus the live spec panel (hero); a spec with an inline risk and its decision control; a reasoning trace; the before/after process diagram; the Request Change / Make Change gate; a spec version diff.
   - Use flat, legible stills at 1200px, with video only as a supplement. This was the single most-cited gap.
3. **Make every claim match on every surface.** [all five] S
   - Groom Lake STATUS: change "Live" to "Live in opt-in beta, 26 organizations, since October".
   - Groom Lake card: change "time to get a record into the system" to "time to a record's first save or submit".
   - Builder card: cut "without losing an ounce of capability". Quantify "support requests declining week over week" or cut it. Move "40+ customers live" into the sheet with a definition, or cut it from the card.
   - Put "26 days → 4" on the Builder card; it's the best business metric in the portfolio. Add an Outcome row to the Builder sheet's facts panel.
   - Praxis → Nexus "over the following months": the project ended in October, so give the actual month.
   - Add "(7-person study)" wherever the Blackbird pilot numbers appear.
   - Then make llms.txt and the résumé say the same, line for line.
4. **Add a "How we measured" line to each Impact section.** [H P R] M (needs your source data)
   - **41% → 17%:** the number of lost deals behind each percentage, who tagged the reason, the windows (about 3 months after against 6 before), and whether total losses or win rate moved.
   - **SUS 52 → 70:** exact n, same people or different, old UI against prototype or against beta.
   - **~3 h → ~20 min:** who did the tasks, how many people, and whether the 20 minutes includes review.
   - **26 → 4 days:** how many requests, and whether the mix is comparable.
   - **Filters:** CES scale, and means or medians.
   - Beta engagement figures are survivorship-biased ("among those who stayed"). Compare the same users before and after, or cut the sessions line.
   - Present "49% used an AI feature weekly" as a finding that supports your "AI assists when called on" principle.
   - Also confirm the current Blackbird figures against the research report (see the verification table).
5. **Remove the "Work in progress" modal**, or gate it behind `?review`. [R D E H] S
   - It covers your strongest screen and costs every recruiter a click.
   - It also fires when someone closes a deep-linked case study.
   - It leaves focus in the footer (11 Tab stops to reach the nav, `work.html:2527–2542`).
6. **Update the résumé.** [R E] S
   - Add one metric clause to each Ideagen bullet, and name the projects so a hiring manager can map résumé to site.
   - Add Swift. Fix "individual contributor..". Make the email and site clickable.
   - Use "Led 2 designers" or "a team of 3, including me", consistently.
   - Use one award name for Ravel (the résumé says "Product of the Year", the Bio "New Product Award").
7. **Use one level target everywhere: "Staff or Principal".** Bio, llms.txt and résumé. [R H] S
8. **Make contact findable.** [R] S
   - Add a Résumé link to the nav and the Work footer.
   - Show the email address as visible text, not only a mailto link.
   - Add one identity line under the cover statement: "Staff Product Designer at Ideagen · Rochester, NY · remote or hybrid".
   - Name Ideagen in the Groom Lake summary on the Work page; today it appears once on the page, in Blackbird.
9. **Link previews and per-project titles.** [E R] M
   - Every /work/<slug> currently shares as "Brian Studwell" with no image.
   - Generate a static stub per project with its own title, description, og:image (1200×630) and canonical, and set `document.title` when a sheet opens.
   - Recruiters and hiring managers paste your links into Slack, Greenhouse and LinkedIn.
10. **brian.md / llms.txt.** [R E] S
    - Use absolute URLs and add a Website line.
    - Add the /work/<slug> deep links.
    - Redirect /brian.md to /llms.txt.

### Tier 2: the changes that move you from "advance" to "strong yes"

11. **Agent-quality evidence, one or two numbers per project.** [H P E D] M
    - Routing or workflow-pick acceptance rate, the share of AI-filled fields people edited, how often they chose the manual picker, how often Mazlan invented details in testing.
    - If a number doesn't exist, say how quality was judged.
    - Show one Praxis guardrail rule and its check result.
    - Show how Builder handles long responses (Reflection admits users thought it had stalled).
    - The AI-company panelists all said this is the first question they'd ask.
12. **Bring your leadership evidence onto the site.** [H R P] S–M
    - The 9-person move to Claude Code: what you did and what changed.
    - Verdantix naming Builder (into Builder's Impact, with the report date).
    - Who chose Praxis as the foundation for Nexus, and your part in it.
    - This is what argues for Principal.
13. **A 150-word "In short" block under each sheet's facts panel**: problem, decision, result. [H R P D] S each
    - This is how you keep your voice and still serve Ramp-, Linear- and recruiter-speed readers.
    - Then cut 20–30% where things repeat: the trust pattern is explained in all three studies, so tell it fully once, in Builder, and link to it. Impact repeats the filters and accessibility results.
14. **Show the trust UI as stills.** [D H] M
    - Groom Lake: the triage panel showing why a workflow was chosen and the alternatives set aside, a record with AI-filled fields marked, the audit-trail entry.
    - Blackbird: Mazlan's rationale panel on mobile, the "saved on this device" and "uploaded" states, one phone frame at 1:1 size so reviewers can judge iOS craft.
    - Harvey's read: "that one frame is the interview".
15. **Blackbird restructure and swaps.** [H D] M
    - Lead with Common Ground; it's the Staff story.
    - Call the "pilot" a moderated 7-person comparative study.
    - Swap "Building to Test"'s appearance-settings clips for camera, dictation and NFC interactions, the things the text says Figma couldn't do.
    - Move the figures below their section's question (they sit above the next section's number, `work.html:968, 997`).
    - Move "Mapped 133 jobs / 30+ journeys" from Outcome to What I did; the outcome is that three teams signed off.
    - Two panels saw the focus-areas mind map as the kind of process artefact you've ruled out. Replace it with the real IA plus four capability screens.
16. **Size the problems.** [P H] S
    - One clause each: deals or ARR at stake in Groom Lake, PS hours in Builder, Enterprise's share of mobile revenue in Blackbird.
    - Add a scale line (users, customers, record volume) to each facts panel. Google's read is that without it, a hiring committee will level you off your 2 direct reports.
17. **Decision rights and team credit.** [P H] S
    - Blackbird says "I decided Enterprise's workflow model would be the standard". Make clear who held the call ("I recommended; the VP and PM leads agreed", if that's what happened).
    - Add one "who did what" sentence for your 2 designers in Groom Lake.
    - Name Builder's engineering team. Credit strengthens your claim rather than diluting it.
18. **The citation.** [P H D] S
    - The MIT Media Lab study is a small EEG preprint and a thin basis for an over-reliance claim. Lead with the cognitive-forcing literature (Buçinca et al., "To Trust or to Think", CSCW 2021) and keep MIT as a cautious second mention.
    - The panels named this paper from memory; check it before citing it.
19. **The sheet's section rail.** [R D] S
    - At 1440×900 it cuts off at 05 (Groom Lake) and 04 (Blackbird), so Impact can't be seen and the active dot scrolls out of view (`work.html:516–520`).
    - Auto-scroll the active item into view, or collapse the facts once the reader scrolls past the intro.

### Tier 3: polish and performance

20. **Hero films.** [E] M
    - 5.2–5.7 MB each, one rendition, preloaded in full. They cause the 14–16s network idle and a 17s throttled load event.
    - Reuse the drift wall's pattern: AV1 plus H.264 at 720p for phones, `preload="metadata"`.
21. **Cover audio.** 844 KB of MP3s fetch on load while Sound defaults to off (`cover/boom.js:41`). Fetch them on first Sound-on. [E] S
22. **Routing.** [E] S
    - `/work/groom-lake/` (trailing slash), /work, /bio and /brian.md give Vercel's plain-text 404.
    - Add `cleanUrls` and `trailingSlash` to vercel.json, a custom 404.html, robots.txt and sitemap.xml.
23. **Contrast.** [E D] S
    - "Open project" measures 3.04:1 in both themes.
    - Light-theme Problem/Theory and Bio labels measure 3.41, the sheet's "Before" label 2.71.
    - That sits awkwardly beside a case study that claims WCAG work.
24. **Small uppercase mono labels.** [D E R] S
    - The panels split. The designers suggest keeping caps only on hardware-style legends (SOUND, VOL, HZ), at 11–12px, and moving everything you read to sentence case. The worst cases are full-sentence captions in tracked capitals, and nav and button labels.
    - Your standing rule (no caps outside acronyms) settles it more simply: drop `text-transform: uppercase` across the board.
    - DESIGN.md lists this as an open question, so it's your call.
25. **Work page scroll.** [D] S
    - Shorten the split-flap re-flip so it lands quickly.
    - Reveal taglines once rather than on every pass.
    - End the page on Contact: the ASCII footer toy is about 1.5 screens after the contact links.
    - The two-tone "What I did / Outcome" labels look like a glitch when frozen.
26. **Phone.** [D] M
    - Sheets run about 23–26 screens, mostly text.
    - Swap landscape clips for portrait detail crops of the key interaction.
    - On Bio, put the text first and the photo device second.
    - Give the WebGL piece a static fallback.
    - The phone Close key is 59×28px; aim for 44.
27. **Experiments.** [D H] S
    - Lead with three craft labs that connect to the work, each with one line on what it taught you, and group the rest.
    - Several readers found the woven-cane face uncanny as the first card.
    - Add one framing line ("how I learn a tool before I bring it to work").
28. **Smaller items.**
    - Duplicate pull quotes in Groom Lake.
    - Odometer digits read aloud by screen readers: `aria-hidden` the reels.
    - Design-system page CLS 0.232 (font swap).
    - Bio's "here for 6 years" should be nearly 7.
    - A 757 KB thumbnail on Experiments.
    - Fonts served uncached.
    - Lenis from a CDN with no SRI.

---

## Where you fit

| Tier | Companies | Why | The one change that moves them most |
|---|---|---|---|
| **Strongest** | **Harvey** | Ravel and LexisNexis, plus Builder's citations and audit trail, is their exact problem | Surface the legal-AI through-line on Work; show what a Mazlan citation looks like |
| | **Microsoft** | Builder is natural-language low-code with governance (Power Platform, Copilot Studio); Principal is plausible by their title scale | Frame Builder in governance terms; put the 9-designer migration on the site |
| | **Anthropic** | Calibrated trust, owning mistakes, living in Claude Code | Agent-quality numbers; Builder trust UI as stills; a better over-reliance citation |
| | **Stripe** | Writing culture, auditability, the spec as a contract | "How we measured" under every Impact |
| | **Ramp** | Policy, approval and audit problems; ships PRs himself | Outcome-first short version; Builder's cost and latency |
| **Good, with tailoring** | **Google** | Workspace or Cloud enterprise AI, likely at Staff | Scale numbers and decision rights |
| | **Linear** | Remote-friendly; the craft will land | Concision: one case study at about 1,200 words, plus a "detail I sweated" per project |
| | **ElevenLabs** | Remote-first; audio curiosity in the experiments | Show voice error recovery (misheard dictation) |
| | **Cognition** | Autonomy gates map onto agent permissions | A view on supervising agents with *higher* autonomy |
| **Stretch** | **Apple** | Craft is there, but the enterprise visual register and on-site expectations | Blackbird shown visual-first, at full fidelity |
| | **SpaceX** | Quality and manufacturing domain fits | Only if you'd relocate (largely on-site; export-control eligibility) |

**Location.** Several panels flagged that Harvey, Ramp and Cognition are widely seen as office-centric, and that Apple and SpaceX are largely on-site. Your "Northeast office monthly" works best at Stripe, Linear, ElevenLabs, Microsoft and some Anthropic roles. Check each posting.

**Comp read.** The recruiters noted they did not check these figures today. Staff product design total comp at these companies is commonly reported at roughly $300k–$500k, and Principal or Senior Staff at roughly $450k–$700k+. AI labs and late-stage startups can run higher on equity, and a Rochester address may land in a lower geographic band at Google, Microsoft or Stripe. What raises the band is the Tier 2 work above: the multi-year arc, influence beyond your own team, outside validation, and attributable outcomes with denominators.

---

## The narrative to tell

The hiring managers' suggested reframe of the positioning line, sharper than "human-in-the-loop" (which many enterprise designers will claim by 2027):

> **Designing how much an agent is allowed to do, in software where mistakes are expensive.**

It carries from EHS into money, law, code and voice without losing the regulated credibility. Three beats:

1. "I learned where AI can't be trusted by designing for places where a wrong answer means an injury or a lawsuit" (Ravel → TRI → EHSQ).
2. "In 2026 I built a system for that judgment." Builder invented the patterns, Groom Lake scaled them into the flagship and a company design system, and Blackbird took them where there's no network and no desk.
3. "And I changed how design works": nine designers moved into code, an agent-first design system, PRs in production. **This beat argues for Principal, and it's the thinnest on the site today.**

**The onsite presentation** (hiring managers): slides, not the site. Open with Builder (15 minutes), then Groom Lake (12, with a 90-second prototype demo and a recorded backup), then Blackbird (8, Common Ground and the offline decision only). Close tailored to their product: what you'd look at first in their agent-trust problem. Bring a real Builder spec, the PR and the Praxis markdown file.

---

## Questions to be ready for

The ones raised by three or more panels:

1. How many lost deals sit behind 41% and 17%? Who assigned the reason? Did the win rate move?
2. How often was the agent wrong (routing, invented details), and how did you measure it?
3. The SUS study design. The ~3h → ~20min benchmark: who did the tasks, how many people, and does it include review?
4. Is Groom Lake generally available or in beta? What's 4-week retention?
5. Who held the decision on Blackbird's workflow standard? What did ProcessMAP give up?
6. You were overruled on knock-on analysis. Were you right, and has anything since shown it?
7. What evidence would move a class of change from Request Change to Make Change?
8. Where do Mazlan's "immediate safety steps" come from, and who is liable if they're wrong?
9. How did you split your time between Groom Lake and Blackbird, running at the same time with the same team?
10. What did you personally do to move 9 designers to Claude Code?
11. Why are you leaving, and why did Blackbird pause? Have a brief, neutral one-liner. The Blackbird Outcomes mention the reorganization, and your availability starts at the end of January.

The PM panel's full list (20 questions) is in `4-product-managers.md`.

---

## Where the panels disagreed

- **Length.** Recruiters, Linear and Ramp want it much shorter. PMs, Stripe and Anthropic would read every word. Resolution: a short version on top and the long version below, not a rewrite.
- **The site's craft.** Designers and engineers enjoyed it; recruiters were neutral. Everyone agreed the craft shouldn't sit *between* a reviewer and the work: the modal, the footer toy, the mid-scroll board noise.
- **Caps.** The designers would keep hardware legends in caps. The engineers and recruiters noted that your own rule says otherwise. No panel would mark you down either way.
- **Which case study to lead with.** The Work page leads with Groom Lake, which has the best outcomes. Hiring managers would open the onsite with Builder, the best judgment and the origin of the patterns. Both can be true: the Work page's order and the presentation's order don't have to match.

---

## Scorecard for later rounds

Re-run with the same brief (`0-brief.md`) and compare.

| Measure | Round 1 (8 Dec) |
|---|---|
| Level read | Staff (all five panels); Principal not yet evidenced |
| Companies advancing today (recruiters) | Yes: Stripe, Microsoft, Harvey (location permitting). Maybe: Anthropic, Google, Ramp, Linear, Cognition, ElevenLabs. Not yet: SpaceX, Apple |
| Case-study scores (hiring managers) | Groom Lake 7.5 · Blackbird 6.5 · Builder 7 (judgment 9, evidence and visuals 5) |
| Claims rated "At risk" (PMs) | 10 of 37 audited |
| Builder UI frames in its sheet | 0 |
| Visuals that contradict the text | 2 |
| Link previews | none |
| Contrast failures (small labels) | 5 measured |
| Throttled phone, case study readable | about 3.4s (one run) |
| Hero film size | 5.2–5.7 MB, one rendition |

---

## Method and limits

- **What was captured.** The live site on 8 December: 8 pages at 1440×900 and 390×844, about 170 screenshots, the full text of every page, the résumé and llms.txt. The panels also had the repo (read-only), DESIGN.md, decided-against and your settled decisions. They were told to flag any reopening of a settled call as such.
- **Performance.** The engineers' figures are one cold-cache run per cell, from one machine, in real Chrome with Lighthouse "slow 4G" throttling and 4× CPU. Treat small differences as noise. Safari, iOS Low Power Mode and Firefox were not tested.
- **Gaps in the reviews.** The designer panel couldn't open the résumé PDF, so the résumé findings come from the recruiter, PM and engineer panels. No panel played the videos with sound, used the Groom Lake prototype, or pasted a link into Slack: the link-preview finding comes from reading the tags.
- **Unchecked figures.** The comp ranges and the companies' work arrangements are the panels' reads of public reporting and weren't checked today.
