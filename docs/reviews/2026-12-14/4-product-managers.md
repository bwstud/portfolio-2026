# Product managers panel, round 6 (14 Dec 2026)

**What I looked at.** I read the brief, the round 5 synthesis and our round 5 report first. Then I read these in full:
- the Groom Lake, Blackbird and Builder sheet texts (desktop, with key lines grepped against the phone text);
- the Work, Bio and llms.txt texts;
- the résumé PDF. Its md5 is `56e34e32…`, the same file as round 5, so the résumé has not changed.

Screenshots I viewed: the folds for Work (desktop), Groom Lake (phone), Blackbird (desktop) and Builder (desktop), and Blackbird phone seg 01.

Contact sheets I viewed: the Blackbird film, agentic-intake, mazlan-intake-light, evacuation-light and evacuation-dark, the Builder film, and trust.

Source checks:
- I grepped `work.html` for the changed lines and the reel's `data-clips`.
- I read the descriptions in `api/work.mjs`.
- I grepped the Blackbird prototype for the muster route and the "High confidence" chip.

I edited nothing and ran no git.

---

## 1. Round over round (our round 5 list)

| # | Round 5 finding | Status | Evidence |
|---|---|---|---|
| 1 | Make the Builder Intro and Reflection agree on Figma vs code | **Fixed** | Intro: "The originals were Figma designs and an early coded prototype that engineering built from. Both stay with Ideagen…". It now agrees with the Reflection's "building directly from my prototype". |
| 2 | Groom Lake Impact heading overclaims; add a source clause | **Partly** | The heading is now "Fewer deals lost due to an outdated UX." It still claims a count ("fewer"), and "due to" adds causation the data doesn't carry. There is still no "(from Sales' closed-lost reasons)". The metric line changed to "41% of losses… to 3 of 18" (see §2). |
| 3a | Blackbird "trusted Mazlan because they could see its reasoning" | **Not fixed** | `work.html:1119`: "Participants trusted Mazlan because…". Only "Workers" became "Participants". The causal "because" is still there. |
| 3b | "Cut incident reporting from 7 minutes to 2" | **Fixed** | Outcomes: "In the pilot, incidents took 2 minutes instead of 7…" |
| 4 | Period behind the 26-day baseline; "most before launch" | **Not fixed** | Expected: the brief lists it as not done. The window still begins "from early testing in July", before "Beta in August". |
| 5a | llms Experience: "opened configuration to customer administrators" | **Fixed** | Now "allowed customers to answer their own configuration questions and request changes in plain language". |
| 5b | llms Groom Lake Theory → match the card | **Partly** | The card ends "…people would finish that work faster." llms appends "…without making loyal users relearn it." Close, but not identical. |
| — | Cut "sessions per week rose 20%" | **Fixed** | Gone. 7→3 in Impact is now scoped "Among those who stayed". |
| — | Card 7→3 → "time to first save or submit" | **Not fixed** | The card still says "Time to get a record into the system". |
| — | Intake order (photo before first aid) | **Fixed** | `agentic-intake` frames 6–8 show Immediate Actions (Minimize Exposure, Decontaminate, Identify, Isolate) before "I need to see it… Once he's at the eyewash, I need to see the pump". `mazlan-intake-light` and the film (frames 4–5) show the same order. |
| — | Film draws the cut muster route | **Fixed in the film; not fixed on the Work page** | The film's 30 s cut shows "I'm safe" and the Muster Point A roll call, with no route. But `evacuation` is still in the Blackbird reel's `data-clips` (`work.html:1006`), and both evacuation clips show the route. See §2.1. |
| — | "787 Programme Quality" on screen | **Fixed** | Trust and film now read "Larkspur Programme Quality" and Ashby. |
| — | Drop `mazlan-actions` | **Fixed** | No longer in `data-clips`. |
| — | "Deep, instantly accessible domain knowledge" | **Not fixed** | Still in Field Agents. Low stakes. |
| — | Customer-side Builder metric; agent-quality line | **Not fixed** | Expected, because both need data. |
| — | Split-flap PILOT | **Settled** | His call (14 Dec). Not re-flagged. |

**Score movement**
- **At risk: 6 of 59 → 3 of 63.**
  - Five left the list: #6 (line cut), #39 (intake re-recorded), #57 (origin reconciled), and #1's metric line, which is now honest though small-n. #61's 787 strings also moved to Solid.
  - Three remain: #1 (now the heading only), #18 (the "because") and #40 (the route, which moved from the film to the Work-page reel).
  - Four new claims were added, all Needs context.
- **Visuals that contradict the text: 2 → 1.** The only one left is the evacuation reel clip. The "High confidence" chip is a tension rather than a contradiction (see §2.3).
- **Verdict: unchanged. It's safe to send, and the level reads strong Staff.** Nothing that changed this round lowers the read. The three items still At risk are each a single line or a single word in an attribute.

---

## 2. New issues introduced by this round's changes

1. **The muster route survived on the Work page.**
   - Blackbird's Work-page card plays a field of reel clips (`data-reel`, `data-clips="mazlan-intake inspection evacuation …"`). The `evacuation-light` and `evacuation-dark` clips both open on "West stair · 52 m · about 1 min · then to muster point B". They draw a teal route on a floor plan with bays labelled (Surface treatment, Tank 3 wash bay, Line 4 conveyor).
   - The Reflection says turn-by-turn guidance "required indoor maps of customer facilities that we couldn't get, so we cut those flows… the navigation had to go."
   - The route is still in the prototype source (`Blackbird/Models/RadiusData.swift:104,112`).
   - The clip also says "muster point B" in its header but "Muster Point A · 28 of 34" in the roll call.
   - The fix is cheaper than the film was. Take `evacuation` out of `data-clips`, and drop "an evacuation alert" from the reel's `data-label`. That's S, 5 minutes. Re-record later without the route (M).
2. **"41% of losses to 3 of 18" mixes a share with a count, and points a reader at the missing count.**
   - Arithmetically it agrees with the résumé: 3/18 = 16.7%, which the résumé gives as "41% to 17%". So the mismatch is one of format, not substance. On its own it matters little.
   - What matters more is that the format invites "41% of *how many*?", and he has no answer beyond "Sales reported the share".
   - 18 is small. A 95% Wilson interval on 3/18 runs about **6% to 39%**, which reaches nearly up to 41%. A Stripe or Ramp PM will do this maths.
   - Honest fix: put **one format on site, llms and résumé**, written so he can defend every token: "…fell from 41% of losses in the six months before to 17% (3 of 18) since." The résumé already says 41%→17%, so this is a site-only edit and no PDF re-export is needed.
   - Name who flagged the reason: "in Sales' closed-lost reasons".
3. **The "High confidence" chip vs Builder's own account of self-assessment.**
   - The Blackbird intake and film show a green "High confidence" badge on "Report an incident". It's in the prototype at `IntakeTriageView.swift:570`.
   - Builder says in-conversation uncertainty "wasn't feasible at the time due to Mazlan's inconsistent self-assessments", and "the agent's confidence never decides".
   - A PM reading both will ask what the chip is computed from, five months later. It isn't false, because the chip doesn't gate anything. But have the answer ready, or drop the chip at the next re-record.
4. **The résumé is now the stalest artefact.** It wasn't re-exported, so it still says "incident capture fell from 7 minutes to 2". The site now carefully says "in the pilot… took 2 minutes instead of 7", for a *simulated* incident. "Fell" reads as a production change. Fix it at the next export. It isn't urgent.

---

## 3. Verdict

**Yes: safe to send today.** Nothing on the site would fail a phone screen. A PM interviewer will find three soft spots in the first deep-dive:
- the causal "because" in Blackbird;
- the evacuation route on the Work page;
- "Fewer deals lost" sitting on a share with no count behind it.

All three are fixable in about 20 minutes, and none needs data he doesn't have.

The Builder study is now internally consistent end to end: origin line, persona split, clips, gates and outcomes all agree. It remains the best-evidenced study on the site.

**Level: strong Staff.** The Principal conversation is available on Builder. Four things still hold the paper read at Staff:
- the 26-day baseline period;
- any agent-quality number;
- a customer-side Builder number;
- the before-count behind 41%.

---

## 4. Per-company reads (our read, from widely known hiring practice)

- **Stripe.** Flat. They'll compute the 3/18 interval. "Lost less often on UX, 41% → 17% (3 of 18), early" survives; "Fewer deals lost" doesn't.
- **Anthropic.** Up slightly. The reconciled origin line and the first-aid-first intake are the candour and safety ordering they probe. They will notice the "High confidence" chip against the Builder passage.
- **Google.** Flat. They'll want the benchmark design behind ~3h→~20 min: n, participants and baseline tool. That's interview prep.
- **Microsoft.** Flat-up. The three-team workflow negotiation still reads as real partnership.
- **SpaceX.** Up slightly. Safety-first ordering now shows on screen. They would catch the floor-plan route instantly if they open the Blackbird card.
- **Harvey.** Flat. They'll want the Verdantix publication date relative to the October launch.
- **Ramp.** Flat. 26→4 is still the headline, and the baseline period is still the first question.
- **Apple.** Flat. Phone clip legibility is a craft question, not a PM one.
- **Linear.** Flat. Builder runs about 3,700 words of prose. Length is their only objection.
- **Cognition.** Flat. They'll ask about revert rate and spec-edit rate. Have the "what I'd instrument" sentence ready.
- **ElevenLabs.** Flat.

---

## 5. Full claims audit (R5 → R6)

| # | Claim | Where | R5 | R6 | Note / honest fix |
|---|---|---|---|---|---|
| 1 | UX-flagged losses 41% → 3 of 18; heading "Fewer deals lost due to an outdated UX" | Card, facts, Impact, llms; résumé "41%→17%" | At risk | **At risk (heading only)** | The metric line is Needs ctx: windows stated, n=18 visible. The heading claims a count and causation. Use "Losing less often on UX", plus one format: "41% → 17% (3 of 18)". |
| 2 | SUS 52→70, ~50 people | Card, Impact | Needs ctx | Needs ctx | Say "old UI vs redesign, same tasks" if true. |
| 3 | 7→3 min | Card, Agentic, Impact, llms | Needs ctx | Needs ctx | Impact now scopes it "Among those who stayed". The card ("get a record into the system") and Agentic ("In the beta") don't. Use one wording. |
| 4 | 26 orgs in beta | Impact, llms | Needs ctx | Needs ctx | — |
| 5 | 82% stayed a week | Impact, llms | Needs ctx | Needs ctx | — |
| 6 | Sessions/week +20% | Impact | At risk | **Removed** | Cut. |
| 7 | 49% used AI weekly | Impact | Needs ctx | Needs ctx | Survivor base: "among those who stayed". |
| 8 | Groom Lake status | Facts, llms, split-flap | Needs ctx | Needs ctx | The split-flap says LIVE; acceptable. |
| 9 | Filters 27→14 s; CES 2→4; n=10 | Filters, Impact, llms | Needs ctx | Needs ctx | — |
| 10 | Nine minor WCAG items | Praxis, Impact, llms | Needs ctx | Needs ctx | — |
| 11 | Praxis → Nexus; four products | Praxis, Impact, card | Needs ctx | Needs ctx | — |
| 12 | Managers keen, frontline not | Workspaces | Needs ctx | Needs ctx | — |
| 13 | Sales-leader quote | Impact | Solid | Solid | — |
| 14 | 2 min vs 7 | Card, facts, Pilot, Outcomes, llms, résumé | Needs ctx | Needs ctx | Site wording fixed. Two gaps remain: it was a *simulated* incident, and the comparator was "their current web tool", not the old mobile apps, so platform is confounded. Add "simulated" to the card. |
| 15 | 52% more optional fields | Card, Pilot | Needs ctx | Needs ctx | — |
| 16 | 2 media vs 0 | Pilot | Needs ctx | Needs ctx | The web comparator makes 0 nearly by construction. |
| 17 | Ease 8.5 vs 5.7 | Card, Pilot | Needs ctx | Needs ctx | — |
| 18 | Trust 2→3.9; "trusted Mazlan because they could see its reasoning" | Field Agents `:1119`; Outcomes | At risk | **At risk** | Only "Workers" → "Participants" changed. Use "Participants could see its reasoning:". |
| 19 | 5/7, 4/7 | Field Agents | Solid | Solid | — |
| 20 | Every participant improved | Pilot | Solid if verified | Same | — |
| 21 | 133 jobs; 30+ journeys | Card, Map, Outcomes | Solid | Solid | — |
| 22 | 100 workflows | Field Agents | Needs ctx | Needs ctx | — |
| 23 | Competitors investing in mobile | Intro | Needs ctx | Needs ctx | — |
| 24 | "No going back" | Field Agents | Needs ctx | Needs ctx | — |
| 25 | ~3h→~20 min | Card, facts, Impact, llms, résumé | Needs ctx | Needs ctx | Tasks are named. No n or participant type. |
| 26 | Request→UAT 26→4 days, n=47 | Card, facts, Impact, llms, résumé | Needs ctx | Needs ctx | Baseline period still missing. |
| 29 | Configuration the largest work by hours | Card, Intro | Needs ctx | Needs ctx | "man-hours" → "hours" was done. |
| 30 | Changes took "weeks or months" | Monaco | Needs ctx | Needs ctx | Could cite the 26-day baseline. |
| 31 | AX patterns adopted, Nexus | Intro, Impact | Solid | Solid | — |
| 32 | MIT Media Lab study | 06 | Needs ctx | Needs ctx | It was a preprint with a small n. "Small" is said; fine. |
| 33 | Verdantix 2 of 23 | Everywhere | Solid | Solid | — |
| 34 | DevonWay ARR $6M→$18M, +35%; "tripled revenue" | Résumé, llms, Bio | Needs ctx | Needs ctx | — |
| 35 | Moved the team of 9 to Claude Code | Résumé, llms | Needs ctx | Needs ctx | Not on the site. Bio and llms say "managing two designers". Have dates and one outcome ready. |
| 36 | Verdantix Specialist→Leader | Résumé, Bio, llms | Solid | Solid | — |
| 37 | Figures match source | — | Needs conf. | Needs conf. | — |
| 38 | The Jobs to be Done | Map | Solid | Solid | — |
| 39 | First aid before photo | Intake clips, film | At risk | **Solid** | Re-recorded; matches "Safety first". |
| 40 | Muster route shown though cut | Film → Work-page reel (`evacuation-*`) | At risk | **At risk** | Film fixed. The reel still draws the route and floor plan, and says "muster point B" vs "Muster Point A". Drop `evacuation` from `data-clips`. |
| 41 | "High confidence" chip | Intake clip, film | Needs ctx | Needs ctx | Now also in tension with Builder's "inconsistent self-assessments" (§2.3). |
| 42 | Emily requests, Priya applies | Clips, film | Solid | Solid | — |
| 43 | Rougher estimate vs "overruled" | Film, hazard | Solid | Solid | — |
| 44 | "Wasn't feasible" narrowed | 06 | Solid | Solid | — |
| 45 | Post-apply check, MZ-0417 | Trust | Solid | Solid | — |
| 46 | "What I'll do differently" | Trust | Needs ctx | Needs ctx | — |
| 47 | llms "opened configuration…" | llms | Needs ctx | **Solid** | Synced to the résumé. |
| 48 | "Deep, instantly accessible domain knowledge" | Field Agents | Needs ctx | Needs ctx | The preceding sentence names configuration, policies and SOPs. Cut the line. |
| 49 | Builder preview | og | Solid | Solid | — |
| 50 | Blackbird preview | og | Solid | Solid | — |
| 51 | Groom Lake preview | og | Solid | Solid | — |
| 52 | Groom Lake Theory, card vs llms | Card, llms | Needs ctx | Needs ctx | The llms ending still differs. |
| 53 | Builder Intro "request changes" | Intro | Solid | Solid | — |
| 54 | Builder preview image | og | Solid | Solid | The URL isn't cache-busted (engineers' item). |
| 55 | Blackbird status | All | Needs ctx | **Solid (settled)** | PILOT on the split-flap is his call. |
| 56 | Director of Solutions Engineering | Card, sheet | Needs ctx | Needs ctx | — |
| 57 | Figma vs prototype origin | Intro, Reflection | At risk | **Solid** | Reconciled. |
| 58 | "Answer their own configuration questions" | Résumé, llms | Needs ctx | Needs ctx | No usage number. |
| 59 | "The capability it describes is Mazlan Builder" | Impact, llms, résumé | Needs ctx | Needs ctx | Know the publication date. |
| 60 | 26→4 window from July vs "Beta in August" | Facts, Impact | Needs ctx | Needs ctx | — |
| 61 | Programme name on screen | Film, trust | Needs ctx | **Solid** | Larkspur / Ashby. |
| 62 | **New:** "41% of losses to 3 of 18" format; résumé "41%→17%" | Site, llms vs résumé | — | Needs ctx | They agree arithmetically. Use one format: "41% → 17% (3 of 18)". |
| 63 | **New:** "Allowing customers to teach themselves… is a significant savings" | Builder Impact | — | Needs ctx | Unquantified. Soften it to "should save", or tie it to the meeting time the 26 days included. |
| 64 | **New:** Résumé "incident capture fell from 7 minutes to 2" | Résumé | — | Needs ctx | Simulated, in a pilot. Next export: "simulated incidents took 2 minutes instead of 7". |
| 65 | **New:** Pilot comparator was the web tool, not the old mobile apps | Pilot | — | Needs ctx | Say why: the web tool is where most incidents were filed today, if that's true. |

**At risk: 3 of 63**: #1 (heading), #18 and #40. Each is one sentence or one word in an attribute. After this week's edits, none would be left.

---

## 6. Critique per study

**Groom Lake.**
- *Framing:* still sharp. "We weren't losing deals on capability. We were losing in the demo" is falsifiable, and the 41% metric is exactly the right test of it. That's the best theory→outcome pairing on the site.
- *Rigor:* the outcome is now stated honestly in its body: windows, "it's early", "Enterprise sales cycles are long". The heading undoes some of that.
  - Two facts make "due to an outdated UX" a stronger claim than the data:
    - Sales knew a new UI was being demoed, so loss-reason coding is open to expectation bias.
    - The 18 losses since late August mostly began before the new demo.
  - Put the hedge in the heading as well as the body.
- *Trade-offs:* Workspaces (frontline doesn't want it, so admins compose) and Filters (hybrid for muscle memory) are good PM-grade trade-offs.
- *Partnership:* the 3 PMs and 5 engineers are now visible through the PR image and the "same afternoon" QA fix.
- *AI strategy:* "whatever the agent does lands in something a person already knows how to inspect" is the coherent through-line. Keep it.

**Blackbird.**
- Still the most honest about limits: "a direction, not proof" and the cut-flows paragraph.
- The film now matches the Safety-first rule, which turns a liability into evidence.
- Two things remain:
  - the "because";
  - the route on the Work-page reel. A visitor sees it *before* opening the sheet.
- Know why the pilot compared against the web tool. A sharp PM will say a phone with a camera beating a desktop form on "media attached" is close to tautological. The 2 vs 7 minutes and the trust movement are the real findings.

**Mazlan Builder.**
- Internally consistent now: origin, persona gates, clips and outcomes.
- *Theory → outcome:* the Theory promises customer self-service. Two of the three outcomes measure expert throughput, and the third is analyst recognition. "Allowing customers to teach themselves… is a significant savings" asserts the missing link without a number. One line closes the gap: Ask usage by customer admins, or specs raised via Request Change, or "we don't measure that yet".
- *Failure handling:* the Ashby miss → incident report → fix chain is the best failure story on the site. A rate is still missing.
- *Trade-offs:* "overruled… a rougher estimate" is still the strongest trade-off paragraph in the portfolio.

---

## 7. Ranked editing pass

| Rank | Edit | Effort |
|---|---|---|
| 1 | Blackbird `:1119`: "Participants trusted Mazlan because they could see its reasoning:" → "Participants could see its reasoning:" | S (2 min) |
| 2 | Remove `evacuation` from the Blackbird reel's `data-clips` (`:1006`), and "an evacuation alert" from its `data-label` | S (5 min) |
| 3 | Groom Lake heading → "Losing less often on UX. Faster work. Customers opting in and staying." Metric → "fell from 41% of losses in the six months before to 17% (3 of 18) since, in Sales' closed-lost reasons" (Impact). Card, facts and llms → "41% to 17% (3 of 18)". The résumé then matches as is. | S (10 min) |
| 4 | Card 7→3 → "Time from starting a record to first save fell from 7 minutes to 3 in the beta". Card 2-vs-7 → "recorded a simulated incident in 2 minutes instead of 7" | S (5 min) |
| 5 | llms Groom Lake Theory → the card's wording | S (2 min) |
| 6 | Builder 26-day baseline period, plus how many of the 47 came after launch | S (once he knows) |
| 7 | Builder "is a significant savings" → "should save the most" or a number | S |
| 8 | Cut "It possesses deep, instantly accessible domain knowledge." | S |
| 9 | Résumé re-export: Blackbird "simulated incidents took 2 minutes instead of 7" | S–M |
| 10 | Re-record evacuation without the route; reconcile muster point A/B | M |
| 11 | Decide on the "High confidence" chip: explain it, or drop it at the next re-record | S/M |
| 12 | Agent-quality sentence (measured, or what he'd measure) | S |
| 13 | Length: a 120–150-word "In short" per sheet | M |

---

## 8. New interview questions (round 6)

1. "41% of losses": how many losses was that? Who coded the reason, from a picklist or free text, and did they know a new UI was being demoed?
2. 3 of 18 has an interval that reaches about 39%. What result by Q2 would convince you the redesign moved deals, and what would tell you it didn't?
3. Your Blackbird card shows a floor-plan route to a muster point, but your Reflection says navigation was cut. What does the shipped direction actually show a worker?
4. Builder says Mazlan's self-assessments were too inconsistent to voice uncertainty. Blackbird shows a "High confidence" badge. What is that badge computed from, and what does it change for the worker?
5. Why compare Blackbird with the web tool rather than the existing mobile apps? What does that do to the "2 media vs 0" result?
6. How many customer admins have used Ask since October, and how many Request Change specs came from customers rather than staff?
7. The 9-designer move to Claude Code: over what period, and what changed in output that you could measure?

For 1, 3 and 4, a crisp "here's what we know, here's what I'd ask for" is a Principal answer.

---

## 9. This week

**Must-do.** Only what would change a hiring decision, in order:

1. **Blackbird "because" → "Participants could see its reasoning:"**
   - Effort: S, 2 minutes.
   - Evidence: `work.html:1119`. This is the one causal overclaim on the site, carried over from round 5.
2. **Take `evacuation` off the Blackbird reel**
   - Effort: S, 5 minutes.
   - Evidence: `work.html:1006`; `evacuation-light/-dark` sheets, frames 1–4. They show "West stair… then to muster point B", a route on a floor plan, against the Reflection's "the navigation had to go". It's on the Work page, before the sheet.
3. **Groom Lake heading and one 41% format**
   - Effort: S, 10 minutes.
   - Heading → "Losing less often on UX". Everywhere on the site → "41% → 17% (3 of 18)", with "in Sales' closed-lost reasons" in Impact.
   - Evidence: `:971`, `:859`, `:871`, `:972`; llms line 77. This makes the site match the résumé without a PDF re-export, and it stops promising a count he doesn't have.

About 20 minutes in all. Have the answers to questions 1–4 in §8 rehearsed before the first PM or design-lead loop.

**Can wait (this month):**
- Card 7→3 and "simulated" wording; the llms Theory sync (S).
- The 26-day baseline period (S, when known).
- "Significant savings", "deep, instantly accessible" (S).
- Résumé re-export for the Blackbird wording (S–M).
- Re-record evacuation; decide on the "High confidence" chip (M).
- An agent-quality line and a customer-side Builder number (need data).
- Length (M).
