# Product managers panel, round 5 (11 Dec 2026, afternoon)

**What I looked at.** I read the brief, the round 4 synthesis and our round 4 report first. From the round 5 captures I read all three case-study texts in full (desktop, and diffed against phone), Work, Bio, llms.txt and the résumé PDF (md5 `56e34e32…`, the same as the repo copy, so v1.5 is what ships).

Screenshots I viewed:
- Work desktop and phone folds
- Groom Lake and Builder desktop folds
- Builder desktop seg 11
- Builder phone segs 01 and 03

Contact sheets I viewed: the Builder film, trust, risk and hazard clips, the Blackbird film, and agentic-intake. I also built my own 2-second contact sheet of the local `images/mazlan-builder-film.mp4` and pulled frames at 12.5, 14, 22 and 25 s into my scratchpad.

Source checks:
- I read `api/work.mjs` and viewed `images/og/mazlan-builder.png`.
- I grepped `work.html`, `llms.txt` and the `mazlan-risk` prototype (`script.js`) for the open items.

I edited nothing and ran no git.

**One capture caveat.** The first desktop captures of Work and Groom Lake served pre-#136 text: Status "Live", "In a pilot" with no "7-person", and no "in the beta". The phone captures, the later desktop Work capture and `work.html:863` all have the new text. This looks like a cache or propagation lag during capture. Before sending links on Monday, open one in a private window to confirm.

---

## 1. Round over round (our round 4 list)

| # | Round 4 finding | Status | Evidence |
|---|---|---|---|
| 1 | Label the Builder clips; Intro "change" → "request changes"; Make/Request Change lead-in | **Fixed, with one new conflict** | Intro: "The clips on this page are from a working recreation I built in code…". Intro now says "understand an implementation and request changes". A lead-in before the trust clip: "Customers work in Request Change, which ends with the spec going to an engineer." The new line conflicts with the Reflection (§2.1). |
| 2 | Re-cut the Builder preview image | **Fixed** | `og/mazlan-builder.png` is now the hazard card, "Priya Raman · Ideagen", with no 787 and no Wichita. `SITE` is www (`api/work.mjs:8`). |
| 3 | Builder outcomes the same everywhere; Outcome row; Verdantix in Impact; 26→4 basis | **Mostly fixed** | There is now an Outcome row on the sheet. Verdantix wording is identical on card, sheet, Impact, llms and résumé, with the report named. 26→4 now has n=47 and July–October. **Still missing: the baseline period and source for "26".** |
| 4 | Groom Lake sourcing pass (five sentences) | **Partly** | Fixed: "Live with select customers" (facts, llms) and "in the beta" on the card's 7→3. Open: the 41→17 source clause, the Impact heading "Fewer deals lost", the sessions +20% line, the Theory clauses, and the llms Theory. |
| 5 | One Blackbird status everywhere | **Fixed, except the split-flap** | "Paused" in the facts, Outcomes, llms and preview. The résumé says "Prototyped… and piloted". The split-flap still reads PILOT (expected; he edits it in the lab). |
| — | Narrow "wasn't feasible" | **Fixed** | "…due to Mazlan's inconsistent self-assessments." |
| — | The Spec's example attribution | **Fixed** | Credited to "Extend critical safety item capture to Toulouse and Querétaro"; the film at ~15 s shows the same edge case. |
| — | "Citations and links" | **Fixed** | Now "Claims can be traced back to the logic that Mazlan used to make them", which the expandable reasoning steps in the trust clip show. |
| — | Emily applies; full analysis vs "overruled" | **Fixed** | The risk clip ends with Emily (Aerostar) on "Send for review". Trust and hazard show Priya (Ideagen) in Build. The film hands off from "Hi Emily" to Priya picking up CFG-2187, ending "UAT is Emily's to sign off". The dependency map is out; the hazard meter shows the "rougher estimate". |
| — | Résumé (2 designers, ~/benchmark, request changes, award, Swift, Blackbird) | **Fixed** | All present in v1.5. |
| — | llms: Groom Lake prototype link, absolute links, /work/ links | **Fixed** | No prototype link; per-slug www links. |
| — | llms: "opened configuration to customer administrators" | **Not fixed** | Still in llms Experience. The résumé now says "allowed customers to answer their own configuration questions". |
| — | Groom Lake Theory, card vs llms | **Not fixed** | Card: "buyers would come back… outpace the competition". llms: "win those deals back without making loyal users relearn it". |
| — | Film preload | **Fixed** | `work.html:2388`: `'metadata'`, and `'none'` under reduced motion. |
| — | Drop `mazlan-actions` | **Not fixed** | Still in the Blackbird reel's `data-clips` at `:1003`. |
| — | Blackbird "because", "deep, instantly accessible", intake order, film route | **Not fixed** | `:1115–1116`; the agentic-intake sheet still shows "I need to see it" (photo) before Immediate Actions. The Blackbird film at ~17.5 s still draws a route to the muster point. |
| — | Agent-quality line | **Not fixed** | Expected; see §7. |

**Score movement**
- **At risk: 16 of 54 → 6 of 59.** Ten left the list: #8, 26, 38, 42, 43, 44, 50, 53, 54 and 55. Six remain or are new: #1, 6, 18, 39, 40 and the new #57. Of these, four are copy fixes of five minutes each. The other two (#39, #40) need clip work.
- **Visuals that contradict the text: 7 → 2.** Both are in Blackbird: the intake order and the film route. Every Builder contradiction is closed.
- **Verdict: "strong maybe" → yes, apply Monday.** The level read is strong Staff, and Builder now reads as Principal-shaped with sourced outcomes.

---

## 2. New issues from this round's changes

1. **The new truth line contradicts the Reflection.** This is the only one I'd call hiring-relevant.
   - Intro (`work.html:1231`): "The original designs were created in Figma, so I rebuilt what shipped to show it in action."
   - Reflection (`:1328`): "it was the first project where the dev team I worked with was building directly from my prototype instead of referencing a Figma file."
   - A PM reading both will ask which it was. If engineering built from a coded prototype, why are the clips a recreation of Figma designs? This sentence carries the site's honesty, so it can't be ambiguous.
   - Fix: say what happened to the original. For example: "The clips are from a recreation I built in code. The prototype engineering built from, and the Figma files, stay with Ideagen, so I rebuilt what shipped to show it in action." Or, if the coded prototype was early and the final screens were Figma: "…engineering built the first version from my coded prototype; the final designs were in Figma." **S, 5 minutes.**
2. **"787 Programme Quality" is still in the Builder film and the trust clip.**
   - The brief says the Boeing/787 line came out. A named line may have gone, but the programme name is still on screen:
     - in the spec text at ~12–15 s ("787 Programme Quality is the 787 programme team at Wichita");
     - in the failing test at ~20 s ("To: 787 Programme Quality · CC");
     - in the trust clip's "787 Programme Quality — matches an existing team exactly".
   - The source has 8 occurrences in `mazlan-risk/script.js`.
   - With "Wichita" and "Airworthiness Engineer", a real aircraft programme sits beside a fictional customer. It isn't a false claim, but an aerospace-literate interviewer will notice. Fix it at the next re-record (a prototype string change). It can wait.
3. **The 26→4 window starts before the product did.**
   - The window is "from early testing in July to the end of October". Status says "Beta in August" (with engineering staff), and customers went live in early October.
   - So most of the 47 requests were probably internal, and the "26" has no stated period.
   - This isn't wrong, but it's the first thing Ramp and Stripe will probe.
   - Honest fix, sheet Impact only: "…across 47 change requests from early testing in July to the end of October (most before the October launch), against [the six months before / all of 2025]."
4. **Groom Lake's Impact heading overclaims its own metric.**
   - Heading: "Fewer deals lost. Faster work. Customers opting in and staying."
   - The 41→17 metric is UX's share among lost deals, not the number of deals lost. He only has percentages, which is fine, but then the heading can't claim volume.
   - Fix: "Lost less often on UX. Faster work. Customers opting in and staying." Add "(from Sales' closed-lost reasons)" after "flagged as a reason" in Impact.
5. **The résumé's new customer-side claim has no number.** "Allowed customers to answer their own configuration questions" is honest and better than "opened configuration". But it's the only customer-side outcome, and nothing counts it. Be ready with "N customer admins used Ask since October", or "we don't track it yet".
6. **Verdantix attribution and timing.** The sheet and llms add "the capability it describes is Mazlan Builder". That's Brian's reading, which is fine since the settled call credits Ideagen. A PM will ask when the 2026 Green Quadrant was published relative to the October launch. If it came out before October, it assessed a pre-launch capability. Know the date.

---

## 3. Verdict

**Ready to apply Monday.**

This round fixed nearly everything a PM interviewer would have caught in the first ten minutes:
- the shipped/recreation line;
- the Emily/Priya split;
- one Verdantix wording;
- n and window on 26→4;
- one Blackbird status;
- a résumé that finally matches the site.

What's left is one self-contradiction introduced today (§2.1) and three single-line overclaims (§2.4, Blackbird "because", Blackbird "Cut incident reporting"). Together they're about 20 minutes of typing. None of them stops a phone screen. The Figma one could hurt a Builder deep-dive, which is the interview he most wants, so do it first.

Level: **strong Staff**. **Principal** is reachable in the room if he can answer the 26-day baseline question and the agent-quality question crisply (§10).

---

## 4. Per-company reads (our read, from widely known hiring practice)

- **Stripe.** Up. 26→4 with n=47 is now interrogable. They'll still ask for loss counts behind 41→17. The honest line is "Sales gave me shares, not counts", which is acceptable if the page doesn't say "fewer deals lost".
- **Anthropic.** Up. The recreation line plus Make vs Request Change is exactly the candour they probe for. They will spot the Figma/prototype conflict (§2.1), so fix it.
- **Google.** Flat-up. They want the benchmark design for ~3h→~20min: n, participants, baseline tool. That's interview prep, not a page blocker.
- **Microsoft.** Up. The persona split shows real permissioning and partnership across functions.
- **SpaceX.** Up. The hazard gate plus "the agent's confidence never decides" now matches the clips. They'll ask about the Wichita miss rate.
- **Harvey.** Up. Verdantix is named, sourced and consistent. They'll want the publication date.
- **Ramp.** Up most. 26→4 across 47 is the headline they want. The first follow-up is the baseline period.
- **Apple.** Flat. Phone clips are still small, and that's a craft issue rather than a PM one.
- **Linear.** Flat. Length is unchanged; the sign-off helps.
- **Cognition.** Flat-up. Revert rate and spec-edit rate are still unanswered. Have the "what I'd measure" sentence ready.
- **ElevenLabs.** Flat.

---

## 5. Full claims audit (R4 → R5)

| # | Claim | Where | R4 | R5 | Note / honest fix |
|---|---|---|---|---|---|
| 1 | UX-flagged losses 41%→17% | Card, facts, Impact, llms, résumé | At risk | **At risk** | Windows are stated in Impact. The heading "Fewer deals lost" claims volume. Fix the heading and add "(Sales' closed-lost reasons)" → Needs ctx. |
| 2 | SUS 52→70, ~50 people | Card, Impact | Needs ctx | Needs ctx | "Our researcher ran" is good. Add "old UI vs redesign, same tasks". |
| 3 | 7→3 min | Card, Agentic, Impact, llms | At risk | **Needs ctx** | "In the beta" added. Card says "get a record into the system", sheet says "first save or submit", and Impact scopes it to "those who stayed". Use the sheet's words on the card. |
| 4 | 26 orgs in beta | Impact, llms | Needs ctx | Needs ctx | — |
| 5 | 82% stayed a week | Impact, llms | Needs ctx | Needs ctx | — |
| 6 | Sessions/week +20% among stayers | Impact | At risk | **At risk** | No baseline; survivors only. Cut it, or add "vs their own weeks on the old UI". |
| 7 | 49% used AI weekly | Impact | Needs ctx | Needs ctx | — |
| 8 | Groom Lake status | Facts, llms, split-flap | At risk | **Needs ctx** | "Live with select customers"; the split-flap says LIVE. |
| 9 | Filters 27→14 s; CES 2→4; n=10 | Filters, Impact | Needs ctx | Needs ctx | — |
| 10 | Nine minor WCAG items | Praxis, Impact | Needs ctx | Needs ctx | — |
| 11 | Praxis→Nexus | Praxis, Impact, card | Needs ctx | Needs ctx | — |
| 12 | Managers keen, frontline not | Workspaces | Needs ctx | Needs ctx | — |
| 13 | Sales-leader quote | Impact | Solid | Solid | — |
| 14 | 2 min vs 7 | Card, Pilot, Outcomes | Needs ctx | Needs ctx | "7-person" is on the card (fixed). Outcomes `:1178`: "Cut incident reporting from 7 minutes to 2" reads as production. Change it to "Incidents took 2 minutes instead of 7 in the pilot". |
| 15 | 52% more optional fields | Card, Pilot | Needs ctx | Needs ctx | — |
| 16 | 2 media vs 0 | Pilot | Needs ctx | Needs ctx | — |
| 17 | Ease 8.5 vs 5.7 | Card | Needs ctx | Needs ctx | — |
| 18 | Trust 2→3.9; "trusted Mazlan because they could see its reasoning" | Field Agents `:1116` | At risk | **At risk** | Change it to "Workers could see its reasoning:" and let the 2→3.9 stand as correlation. |
| 19 | 5/7, 4/7 | Field Agents | Solid | Solid | — |
| 20 | Every participant improved | Pilot | Solid if verified | Same | — |
| 21 | 133 jobs; 30+ journeys | Card, Map | Solid | Solid | — |
| 22 | 100 workflows | Field Agents | Needs ctx | Needs ctx | — |
| 23 | Competitors investing in mobile | Intro | Needs ctx | Needs ctx | — |
| 24 | "No going back" | Field Agents | Needs ctx | Needs ctx | — |
| 25 | ~3h→~20 min | Card, facts, Impact, llms, résumé | Needs ctx | Needs ctx | The résumé Summary is fixed. Still no n or participant type. |
| 26 | Request→UAT 26→4 days | Card, facts, Impact, llms, résumé | At risk | **Needs ctx** | n=47 and window are consistent everywhere. Missing: the baseline period, and that most requests came before launch (§2.3). |
| 29 | Configuration the largest work by hours | Card, Intro | Needs ctx | Needs ctx | — |
| 30 | Changes took "weeks or months" | Monaco | Needs ctx | Needs ctx | Could cite the 26-day baseline here. |
| 31 | AX patterns adopted, Nexus | Intro, Impact | Solid | Solid | — |
| 32 | MIT Media Lab study | 06 | Needs ctx | Needs ctx | — |
| 33 | Verdantix 2 of 23 | Card, facts, Impact, llms, résumé | Needs ctx | **Solid** | One wording everywhere, report named. |
| 34 | DevonWay ARR $6M→$18M, +35%; "tripled revenue" | Résumé, llms, Bio | Needs ctx | Needs ctx | — |
| 35 | Moved the design team of 9 to Claude Code | Résumé, llms | Needs ctx | Needs ctx | Still not on the site. Have dates and one outcome ready. |
| 36 | Verdantix Specialist→Leader | Résumé, Bio, llms | Solid | Solid | — |
| 37 | Figures match source | — | Needs conf. | Needs conf. | — |
| 38 | "Complete" JTBD set | Map | At risk | **Solid** | Now "the Jobs to be Done". |
| 39 | Photo before first aid | Intake clip | At risk | **At risk** | Unchanged: "I need to see it" comes before Immediate Actions, against the "Safety first" rule. Needs a re-record. |
| 40 | Film draws the cut muster route | Blackbird film ~17.5 s | At risk | **At risk** | The caption now says "prototype", but the Reflection says navigation "had to go". Re-cut, or add a clause: "an early flow we later cut". |
| 41 | "High confidence" chip | Intake clip | Needs ctx | Needs ctx | — |
| 42 | Emily applies changes | Clips, film | At risk | **Solid** | Emily (Aerostar) requests; Priya (Ideagen) applies. |
| 43 | Full analysis on screen vs "overruled" | Film, risk | At risk | **Solid** | Dependency map out; hazard meter is the rougher estimate. |
| 44 | Hedge vs "wasn't feasible" | 06 | At risk | **Solid** | Narrowed to self-assessment. |
| 45 | Post-apply check, MZ-0417 | Trust | Needs ctx | **Solid** | Settled: it shipped, and the Intro labels the recreation. |
| 46 | "What I'll do differently" | Trust | Needs ctx | Needs ctx | — |
| 47 | "Opened configuration to customer administrators" | llms Experience | Needs ctx | Needs ctx | Fixed in the résumé; llms still has the old line. |
| 48 | "Deep, instantly accessible domain knowledge" | Field Agents `:1115` | Needs ctx | Needs ctx | Name the sources (configuration, SOPs, SDS). |
| 49 | Builder preview "a person approving every change" | og | Solid | Solid | — |
| 50 | Blackbird preview | og | At risk | **Solid** | "A plan and native prototype…" |
| 51 | Groom Lake preview | og | Solid | Solid | — |
| 52 | Groom Lake Theory clauses | Card, llms | Needs ctx | Needs ctx | Card and llms still differ. |
| 53 | Builder Intro "change" | Intro | At risk | **Solid** | — |
| 54 | Builder preview image | og | At risk | **Solid** | — |
| 55 | Blackbird status | Facts, Outcomes, llms, résumé, split-flap | At risk | **Needs ctx** | Only the split-flap's PILOT is left. |
| 56 | Director of Solutions Engineering | Card, sheet | Needs ctx | Needs ctx | — |
| 57 | **New:** "original designs were created in Figma" vs "building directly from my prototype instead of referencing a Figma file" | Intro `:1231`, Reflection `:1328` | — | **At risk** | §2.1. |
| 58 | **New:** "allowed customers to answer their own configuration questions" | Résumé | — | Needs ctx | No usage number. |
| 59 | **New:** "the capability it describes is Mazlan Builder" | Impact, llms | — | Needs ctx | Know the report's publication date. |
| 60 | **New:** 26→4 window from July vs "Beta in August" | Facts, Impact | — | Needs ctx | §2.3. |
| 61 | **New:** "787 Programme Quality" on screen | Film, trust clip | — | Needs ctx | §2.2; fix at the next re-record. |

**At risk: 6 of 59**: #1, 6, 18, 39, 40 and 57.
- Four (#1, 6, 18, 57) are copy fixes of five minutes each.
- #39 and #40 need clip work or a one-line caveat.
- After the copy fixes, at most 2 of 59 stay At risk.

---

## 6. Critique per study

**Mazlan Builder: now the best-evidenced study on the site.**
- **Framing:** still the strongest ("never whether an agent could… but when it should be allowed to").
- **Theory → outcome:** two of three outcomes measure expert throughput, and one is outside recognition. The Theory's promise of customer self-service is supported only by the "Ask as on-ramp" story and one admin quote.
  - That's acceptable at Staff.
  - A one-line customer metric would make it Principal: specs raised through Request Change, or admins who used Ask.
- **Trade-offs:** spec-first, "can't wave off the risk", and the "overruled" passage now match the clips. That's the best trade-off writing on the site.
- **Partnership:** the Team row lists Solutions Engineering, but the copy never gives them a line. Low priority.
- **Failure handling:** the Wichita miss → incident report → reviewer chain is shown end to end. What's missing is a rate.
  - If he has no data: "We don't yet track error rates; I'd watch spec edits after review and reverts per 100 applied changes."
  - That belongs in Reflection or the interview, not as a must-do.
- **Fix before Monday:** §2.1 only.

**Groom Lake: solid, with one overclaim.**
- The Theory "losing in the demo" is falsifiable, and 41→17 tests it.
- The Impact heading then claims more than the metric (§2.4).
- "Among those who stayed, sessions per week rose 20%" invites a survivorship question he can't win. Cut it; the 82% and 49% carry the adoption story.
- Align the llms Theory to the card when convenient.

**Blackbird: most honest about limits, least tidy about causality.**
- "A direction, not proof" is exemplary.
- Two lines undo it:
  - "Workers trusted Mazlan because they could see its reasoning" (`:1116`);
  - "Cut incident reporting from 7 minutes to 2" (`:1178`).
- Change both. The intake order and the film's muster route are the remaining visual contradictions. They can wait for a re-record, but if Blackbird leads for Anthropic, do the intake first.

**AI strategy across the three.**
- The through-line holds: agent output always lands in an artefact a person can inspect (spec, filter, form field).
- It's stated in Filters and visible in every clip, which reads as a coherent point of view, not a feature list.

---

## 7. Before Monday (only what could change a hiring decision)

| # | Edit | Effort | Evidence |
|---|---|---|---|
| 1 | Reconcile the Intro recreation line with the Reflection's "instead of referencing a Figma file" | S (5 min) | `work.html:1231` vs `:1328` |
| 2 | Groom Lake Impact heading: "Fewer deals lost" → "Lost less often on UX". Add "(from Sales' closed-lost reasons)" | S (5 min) | `:967`, `:968` |
| 3 | Blackbird: "Workers trusted Mazlan because they could see its reasoning:" → "Workers could see its reasoning:". "Cut incident reporting from 7 minutes to 2 in the pilot" → "In the pilot, incidents took 2 minutes instead of 7" | S (5 min) | `:1116`, `:1178` |
| 4 | 26→4 baseline: add the period behind "26", and "most before the October launch", in Impact | S (once he knows the period) | §2.3 |
| 5 | llms.txt sync: Experience "opened configuration to customer administrators" → the résumé's wording; the Groom Lake Theory → the card's | S (10 min) | `llms.txt` Experience and Groom Lake sections |

That's about 30 minutes. #4 depends on a fact only he has. If he can't get it by Monday, ship without it and have the answer ready.

**Can wait (this month):**
- Cut the sessions +20% line (S).
- Split-flap: Blackbird PILOT → PAUSED (S; he edits it in the lab).
- Re-record: intake order, film muster route, "787 Programme Quality" → a fictional programme (M).
- "Deep, instantly accessible" → named sources (S).
- Drop `mazlan-actions` (S).
- One customer-side Builder metric (needs data).
- An agent-quality line (needs data, or the "what I'd measure" sentence).
- Length.

---

## 8. Ranked editing pass

| Rank | Edit | Effort |
|---|---|---|
| 1 | Figma/prototype reconciliation (§2.1) | S |
| 2 | Groom Lake Impact heading plus source clause | S |
| 3 | Blackbird "because" and "Cut incident reporting" | S |
| 4 | 26-day baseline period; "most before launch" | S |
| 5 | llms Experience and Theory sync | S |
| 6 | Cut "sessions +20%" | S |
| 7 | Card 7→3: "time to first save or submit" | S |
| 8 | Split-flap Blackbird → PAUSED | S |
| 9 | "Deep, instantly accessible domain knowledge" → named sources | S |
| 10 | One customer-side Builder number, or "self-service is next" | S once he has data |
| 11 | Agent-quality sentence (measured, or what he'd measure) | S |
| 12 | Re-record: intake order, muster route, 787 strings | M |
| 13 | Drop `mazlan-actions` | S |
| 14 | 120–150-word "In short" per sheet | M |

---

## 9. Scorecard (PM panel)

| Measure | R3 | R4 | R5 |
|---|---|---|---|
| Claims At risk | 16 of 48 | 16 of 54 | **6 of 59** |
| Visuals contradicting text | 6 | 7 | **2** |
| Verdict | Staff, maybe | Staff, strong maybe | **Strong Staff; apply Monday** |

---

## 10. New interview questions (round 5)

1. Your Intro says the original designs were in Figma; your Reflection says engineering built from your prototype instead of Figma. Which did they build from, and what's in the clips that wasn't in either?
2. Of the 47 change requests, how many came after the October launch, and how many started in Request Change from a customer? What period is the 26-day baseline from?
3. When was Verdantix's 2026 Green Quadrant published relative to the October launch, and did they see Builder hands-on?
4. 41% → 17% is a share of losses. Did the number of lost deals or the win rate move? (Strong answer: "Sales gave me shares; here's what I'd ask them for.")
5. "Allowed customers to answer their own configuration questions": how many customer admins have used Ask since October?
6. How often is a Mazlan spec materially edited after review, or an applied change reverted? If you don't track it, what would you instrument first?
7. Blackbird trust 2→3.9: what instrument, and how do you separate "seeing its reasoning" from novelty in a 7-person, fixed-order pilot?
8. The team of 9 moved to Claude Code: when, over how long, and what changed in their output that you could measure?

For 1 and 2, a sentence on the page beats an answer in the room. For 4, 6 and 7, a crisp "here's what we know and what I'd measure" is a Principal answer.
