# Product managers panel, round 4 (11 Dec 2026)

**What I looked at.** I read the brief, the round 3 synthesis and our round 3 report. I read these in full from the round 4 captures: the three case-study texts, Work (with and without the WIP notice), Bio, cover and llms.txt. I read the résumé PDF; its md5 is `4127223b…`, the same as the repo copy, so it is unchanged since round 2. I read `api/work.mjs`, `vercel.json` and the four `images/og/*.png` cards. I ran read-only `curl` GETs of `/work/<slug>` on the live site, and all three return their own og:title, description and image. I grepped `work.html` for the open items.

Screenshots I viewed: the work desktop fold, work desktop seg 04, the work phone fold, the Groom Lake, Blackbird and Builder desktop folds, Builder phone seg 01, and the `mazlan-builder-trust` contact sheet.

New this round, the prototype source (read-only): `Mazlan Builder Extended/` and `mazlan-risk/`. That covers `builder.html`, `script.js` (section headers and dates), `engineer.js`, the 23 Nov work log, and the `v2.0/` snapshot dated 17 Jul. I edited nothing and ran no git.

---

## 1. Round over round (our round 3 findings)

| # | Round 3 finding | Status | Evidence |
|---|---|---|---|
| 1 | Builder shipped vs prototype boundary unstated | **Not fixed** | No label anywhere in the sheet. The source still hard-codes Emily as Ideagen: `builder.html:200–201` reads "Emily Whitfield / Ideagen", but `engineer.js:379` has "Emily Whitfield, Aerostar Structures". |
| 2 | "I was overruled" vs film's full dependency analysis | Not fixed | `work.html` Autonomy Thresholds is unchanged. The fold frame is still the dependency map. |
| 3 | In-chat hedge vs "wasn't feasible" | Not fixed | `work.html:1301` |
| 4 | Method clauses for 41→17, SUS, 7→3, 26→4 | Not fixed | 26→4 got promoted to the card with no basis added (see §2) |
| 5 | Builder card Outcome | **Mostly fixed** | Leads with 26→4; "ounce", "40+" and "support requests" are gone; Verdantix added. But the sheet has **no Outcome row** (the Groom Lake and Blackbird sheets do), and Verdantix appears nowhere in the sheet. |
| 6 | Trust clip: who reads incident reports; trim | Not fixed | Clip file dated 10 Dec, unchanged |
| 7 | Blackbird intake order, film route, `mazlan-actions` | Not fixed | `work.html:999` still lists `mazlan-actions` |
| 8 | "Live" → opt-in beta | Not fixed | Facts say "Status: Live"; the split-flap reads "GROOM LAKE … LIVE" (work desktop fold); llms says "Status: live" |
| 9 | "Deep, instantly accessible domain knowledge" | Not fixed | `work.html:1111` |
| 10 | Lead-in line per Builder clip (phone legibility) | Not fixed | — |
| 11 | Small mismatches | **Partly** | Level target fixed (Bio and both llms lines say "Staff or Principal"). "Without waiting on anyone" is down to 2 uses. Still open: "complete set" (`:1031`), "NextGen" (`:997`), the résumé "~", "read and request changes", the Nexus month. |
| 12 | Length | Not fixed | Builder is still 14,829 px |
| R3-N6 | Card/sheet Team mismatch | **Fixed** | Both read "Director of Product, Director of Solutions Engineering, Application Engineers, SMEs" |
| R3-N7 | Résumé "opened configuration to customer administrators" | Not fixed | PDF unchanged; llms.txt unchanged |
| — | "(7-person study)" on the Blackbird card | Not fixed | Card: "In a pilot, workers recorded…" |

**Score movement**
- **At risk: 16 of 48 → 16 of 54.**
  - Four left the list: "ounce" (cut), "40+" and "support requests" (retired), and the Nexus timing (re-rated on a careful re-read).
  - Four came in: the Blackbird preview description, the Builder Intro's "change", the Builder preview image, and the Blackbird status.
  - The 12 carried over are all wording fixes or re-records.
- **Visuals that contradict the text: 6 → 7.** The Builder link-preview card is new (§2).
- **Verdict: still Staff, "strong maybe."**
  - Builder's Outcome is now the right shape: process time, task time, analyst recognition.
  - Nothing that holds the level at Staff moved: the shipped/prototype line, method clauses, an agent-quality line, and the résumé.

---

## 2. New issues from this round's changes

1. **The prototype source shows that the Builder clips were made after the project.**
   - `script.js` section headers are dated **10 Dec**: "RISK REVIEW … (10 Dec)" `:221`, "WHEN MAZLAN IS WRONG — the post-apply check (10 Dec)" `:372`, "NEAR-MISS ROUTING" `:3697`, "HAZARD ESTIMATE" `:3864`.
   - The AE console in `engineer.html` (Build→Test→UAT→Prod, dependency map, regression suite, Jira) was built on 23–24 Nov (`work-logs/2026-11-23-56991129.md`).
   - The 17 Jul `v2.0/` snapshot has none of these. It has the heat-illness spec, which is the copy's example.
   - The sheet says **When: February–June 2026** and **live since October**.
   - Re-staging work for a portfolio is normal. My read is that a re-staged prototype shown with no label, under "live with customers", is the single most dangerous thing on the site for a PM interviewer. If anyone asks "when was this built?", the honest answer is "last week."
   - Fix: say so first. Something like "Recorded from my working prototype, which I extended in late 2026 to show the full design. Shipped in October: … Still prototype: …"
   - Also: the prototype's customer flow is *designed* to end on the Agentic Configuration offer (`script.js:162–166`: "the flow ends on the offer"). So the film's upsell at 0:13.5 can't be trimmed away. The flow itself has to change before a re-record.
2. **The Builder link-preview image repeats round 3's problems in every unfurl.**
   - `images/og/mazlan-builder.png` shows "Emily Whitfield · Ideagen" at bottom left, "787 Programme Quality" (a Boeing programme) twice, and "Wichita" routing.
   - Every LinkedIn or Slack share now carries the Emily contradiction and a real OEM programme name.
   - Fix: re-cut from a hazard-clip frame (the two-gate card), which carries neither.
3. **The Blackbird preview description overstates.** "Three mobile safety apps unified into one, with an agent that shows its work." The status is "piloted… then paused". The apps weren't unified; a prototype was built. Fix: "A plan and native prototype to unify three mobile safety apps, with an agent that shows its work."
4. **The Builder Intro says customers change things.** "It lets Ideagen staff and customer administrators **change an implementation**…" That contradicts "only Ideagen engineers" in Make Change (`:1308`). The card already gets it right: "learn their own configuration and request changes". Use that wording here too.
5. **Verdantix is on the card, llms and résumé, but not in the sheet**, and it's worded two ways: "Named by … as one of only two" on the card and llms Outcomes, against "highlighted it as" in the résumé and llms Experience. "Named… as one of only two" is the stronger claim, so it needs the report to say exactly that.
6. **Groom Lake's Theory is now two theories.**
   - Card: "…buyers would come back. If we applied AI where it saved real work, we would outpace the competition."
   - llms: "…it would win those deals back without making loyal users relearn it."
   - Neither "buyers would come back" nor "outpace the competition" has a matching outcome (§5).
7. **Blackbird has four statuses.**
   - Facts and llms: "paused".
   - Outcomes: "still on the roadmap, but it stalled".
   - Brian, per the brief: "still ongoing".
   - Résumé: "Integrated with EHSQ Enterprise so safety and quality work carries from the office to the field, including offline", which reads as shipped.
8. **Small:**
   - `og:image` and `og:url` use the apex domain, which 308-redirects to www. Most unfurlers follow it, but point them at www.
   - `/work/nonexistent` still returns 200 with the generic preview.
   - "Director of Solutions Engineering" is in the Team row but never in the copy.

---

## 3. Verdict

The Outcome edit was the right one. Builder's card now leads with a process metric a PM can interrogate. But this round's changes widened the shipped-versus-prototype gap instead of closing it:
- the link previews now broadcast the unlabelled prototype;
- the source shows the clips were built after launch;
- the new lead metric (26→4) still has no n or window.

About two hours of copy will fix most of this. Until then, the honesty that differentiates him is where he's most exposed.

---

## 4. Today's list (ordered)

1. **Label the Builder clips and fix the Intro verb.** **S.**
   - Add one line under Status or at the top of the Intro: "Recorded from my working prototype, extended in late 2026. Shipped in October: ask, spec, risks in the spec, hazard estimate, both gates. Still prototype: the AE console's dependency map and test suite, the post-apply check."
   - Intro: "change an implementation" → "understand an implementation and request changes".
   - Add one lead-in before trust and hazard: "Below, Make Change as Ideagen engineers use it."
   - Evidence: `builder.html:201`; `script.js:221/372/3864` dated 10 Dec; `work.html:1308`.
2. **Re-cut the Builder link-preview image** from the hazard clip. **S.** Evidence: `images/og/mazlan-builder.png` shows Emily · Ideagen and 787 Programme Quality.
3. **Make the three Builder outcomes identical everywhere and give 26→4 a basis.** **S** for the site, **M** for the résumé.
   - Add an Outcome row to the sheet.
   - Put Verdantix in Impact with the report's name.
   - Suggested 26→4 line: "Change requests reach UAT in 4 days on average, down from 26 (Jira, [N] requests since the October launch vs the six months before)." If there's no N: "(all change requests since the October launch vs the prior six months)".
   - Résumé: add 26→4, restore "benchmark" and "~" in the Summary, add "to read and request changes".
   - Evidence: the matrix in §5.
4. **Groom Lake sourcing pass, five sentences.** **S.**
   - 41→17: "share of lost deals where Sales' closed-lost reasons cite UX; percentages from Sales, six months before vs the ~3½ months since late August."
   - "Live" → "Opt-in beta since mid-October (26 orgs)", in the facts, the split-flap and llms.
   - Card: "time to first save or submit, beta users, 7 → 3 min".
   - Cut "sessions +20% among those who stayed", or label it "(users who stayed)".
   - Re-word the Theory's last clause so it predicts something he measured.
5. **One Blackbird status everywhere.** **S.** Facts, Outcomes, llms, résumé bullet and preview description. If work is ongoing, say who owns it and what's next. If not, "paused" everywhere, and the résumé says "Prototyped and piloted…".

Next after these:
- narrow "wasn't feasible" (S);
- the "overruled" sentence tying the Wichita miss to the rougher estimate (S);
- the Judge Analytics award name, and the llms Groom Lake prototype link (S);
- the re-record (M–L, after the prototype flow changes).

---

## 5. Builder outcome consistency matrix

| Claim | Card | Sheet | llms.txt | Résumé | Source stated? |
|---|---|---|---|---|---|
| UAT 26→4 days | "in 4 days on average, down from 26" | Impact: "on average, 26 days to 4" | same as card | **absent** | No n, no window, no system of record |
| Benchmark ~3h→~20m | "~3 hours to ~20 minutes" | "an average of ~3 hours to ~20 minutes", research team observed | "about 3 hours to about 20 minutes" | Bullet: "~3 hours to ~20 minutes". **Summary: "3 hours to 20 minutes", no "benchmark"** | Tasks named; n, participant type and baseline tool not stated |
| Verdantix 1 of 2 of 23 | "Named by … as one of only two" | **absent** | Outcomes "named by"; Experience "highlighted it as" | "highlighted it as" | No report title or link |

---

## 6. Per-company reads (our read, from widely known hiring practice)

- **Stripe.** Up slightly: the card now leads with a process metric. The first question is still "how many deals?" for 41→17, and next "how many requests?" for 26→4.
- **Anthropic.** Flat. They'll go straight to the in-chat hedge, the "I'll do differently" promise, and when the clips were built.
- **Google.** Flat. They want the benchmark design: n, participant type, baseline.
- **Microsoft.** Up slightly: the Team row now shows a cross-functional partnership. Emily is still unresolved.
- **SpaceX.** Flat. Pre-apply "checks are clean" vs the Wichita miss is still the question.
- **Harvey.** Up: Verdantix as third-party validation reads well. They'll want the citation.
- **Ramp.** Up most: 26→4 is now the headline, exactly what they ask for. They'll ask for the basis in the first minute.
- **Apple.** Flat. Phone clips are still unreadable.
- **Linear.** Flat. Same length. Fewer card claims is a plus.
- **Cognition.** Flat. Revert rate and Make Change share are still unanswered.
- **ElevenLabs.** Flat.

---

## 7. Full claims audit (R3 → R4)

| # | Claim | Where | R3 | R4 | Note / honest fix |
|---|---|---|---|---|---|
| 1 | UX-flagged losses 41%→17% | Card, masthead, Impact, llms | At risk | At risk | Unchanged. Percentages only is fine if he says so: "Sales' closed-lost reasons; percentages; 6 mo before vs ~3½ mo since". → Needs context. |
| 2 | SUS 52→70, ~50 people | Card, Impact | Needs ctx | Needs ctx | Already "our researcher ran". Add "designed and run by our UX researcher; old UI vs prototype, same tasks". |
| 3 | "Time to get a record into the system" 7→3 | Card, llms | At risk | At risk | Use the sheet's wording. |
| 4 | 26 orgs in beta | Impact, llms | Needs ctx | Needs ctx | — |
| 5 | 82% stayed a week | Impact, llms | Needs ctx | Needs ctx | — |
| 6 | Sessions +20% among stayers | Impact | At risk | At risk | Cut or label. |
| 7 | 49% used AI weekly | Impact | Needs ctx | Needs ctx | — |
| 8 | Status "Live" | Facts, split-flap, llms | At risk | At risk | "Opt-in beta since mid-October". |
| 9 | Filters 27→14s; CES 2→4; n=10 | Filters, Impact | Needs ctx | Needs ctx | — |
| 10 | Nine minor WCAG items | Praxis, Impact | Needs ctx | Needs ctx | — |
| 11 | Praxis→Nexus timing | Praxis, Impact, card, llms | At risk | **Needs ctx** | On re-read, "right away" attaches to the four products and Nexus is "later" everywhere. The month is still missing. |
| 12 | Managers keen, frontline not | Workspaces | Needs ctx | Needs ctx | — |
| 13 | Sales-leader quote | Impact | Solid | Solid | — |
| 14 | 2 min vs 7 | Card, Pilot | Needs ctx | Needs ctx | Add "(7-person pilot)" on the card. |
| 15 | 52% more optional fields | Card | Needs ctx | Needs ctx | — |
| 16 | 2 media vs 0 | Pilot | Needs ctx | Needs ctx | — |
| 17 | Ease 8.5 vs 5.7 | Card | Needs ctx | Needs ctx | — |
| 18 | Trust 2→3.9 "because" | Field Agents | At risk | At risk | Drop "because". |
| 19 | 5/7, 4/7 | Field Agents | Solid | Solid | — |
| 20 | Every participant improved | Pilot | Solid if verified | Same | — |
| 21 | 133 jobs; 30+ journeys | Card, Map | Solid | Solid | — |
| 22 | 100 workflows | Field Agents | Needs ctx | Needs ctx | — |
| 23 | Competitors investing in mobile | Intro | Needs ctx | Needs ctx | — |
| 24 | "No going back" | Field Agents | Needs ctx | Needs ctx | — |
| 25 | ~3h→~20min | Card, sheet, llms, résumé | At risk | **Needs ctx** | "Ounce" is gone. The résumé Summary still drops "~" and "benchmark". Add n and participant type. |
| 26 | Request→UAT 26→4 days | Card (lead), Impact, llms | At risk | At risk | Now the headline, so more exposed. Needs n, window and source, and whether it covers Request Change specs. The post period is at most two months. |
| 27 | 40+ customers live | — | At risk | **Retired** | Removed. |
| 28 | Support requests declining | — | At risk | **Retired** | Removed. |
| 29 | Config largest work by hours | Card, Intro | Needs ctx | Needs ctx | — |
| 30 | Changes took "weeks or months" | Monaco | Needs ctx | Needs ctx | Link it to the 26-day baseline. |
| 31 | AX patterns adopted across groups and Nexus | Intro, Impact | Solid | Solid | — |
| 32 | MIT Media Lab study | 06 | Needs ctx | Needs ctx | — |
| 33 | Verdantix: 1 of 2 NL tools across 23 | Card, llms, résumé | Solid | **Needs ctx** | Now a card claim with a stronger verb, two wordings, no citation, and absent from the sheet. |
| 34 | DevonWay ARR $6M→$18M, +35%; Bio "tripled revenue" | Résumé, llms, Bio | Needs ctx | Needs ctx | — |
| 35 | Moved team of 9 to Claude Code | Résumé, llms | Needs ctx | Needs ctx | Still not on the site. Résumé/llms say "Led a 3-designer team"; the site says "Led 2 designers". |
| 36 | Verdantix Specialist→Leader | Résumé, Bio, llms | Solid | Solid | — |
| 37 | Figures match source | — | Needs conf. | Needs conf. | — |
| 38 | "Complete" JTBD set | Map | At risk | At risk | Cut "complete". |
| 39 | Photo before first aid | Intake clip | At risk | At risk | Re-record. |
| 40 | Film draws the cut route | Blackbird film | At risk | At risk | Caption or re-cut. |
| 41 | "High confidence" chip | Intake clip | Needs ctx | Needs ctx | — |
| 42 | Emily (customer) applies; change goes live | Trust, hazard, film | At risk | At risk | Confirmed in source (`builder.html:201` vs `engineer.js:379`). |
| 43 | Full impact analysis on screen vs "overruled" | Film, risk | At risk | At risk | The AE console was built 23–24 Nov. |
| 44 | In-chat hedge vs "wasn't feasible" | Risk, 06 | At risk | At risk | — |
| 45 | Post-apply check plus MZ-0417 | Trust | Needs ctx | Needs ctx | Source dates it 10 Dec. Say if it's prototype-only. |
| 46 | "What I'll do differently" promise | Trust | Needs ctx | Needs ctx | Name the mechanism. |
| 47 | "Opened configuration to customer administrators" | Résumé, llms | Needs ctx | Needs ctx | Add "to read and request changes". |
| 48 | "Deep, instantly accessible domain knowledge" | Field Agents | Needs ctx | Needs ctx | Name the sources instead. |
| 49 | **New:** Builder preview, "with a person approving every change" | og description | — | Solid | Matches the two gates. |
| 50 | **New:** Blackbird preview, "unified into one" | og description | — | **At risk** | It was a prototype, then paused. |
| 51 | **New:** Groom Lake preview, "ground-up redesign… agent-first design system" | og description | — | Solid | — |
| 52 | **New:** Groom Lake Theory, "buyers would come back… outpace the competition" | Card, llms (differs) | — | Needs ctx | §8. |
| 53 | **New:** Builder Intro, customer admins "change an implementation" | Sheet Intro | — | **At risk** | "Request changes". |
| 54 | **New:** Builder preview image, Emily · Ideagen and 787 Programme Quality | `og/mazlan-builder.png` | — | **At risk** | Re-cut. |
| 55 | **New:** Blackbird status: paused / stalled / ongoing / résumé "Integrated…" | Facts, Outcomes, llms, résumé | — | **At risk** | One truth. |
| 56 | **New:** Director of Solutions Engineering on the team | Card, sheet | — | Needs ctx | Give them one line in the copy. |

**At risk: 16 of 54**: #1, 3, 6, 8, 18, 26, 38, 39, 40, 42, 43, 44, 50, 53, 54, 55.
- 12 are fixable with copy or one image swap: everything except #26, 39, 40 and 42.
- #26 needs a basis from Jira or Engineering.
- #39 and #40 need re-cuts.
- #42 is fixed by copy now and properly by the re-record.
- Today's list moves 10 of the 16 to Needs context.

---

## 8. Critique per study

**Mazlan Builder.**
- **Problem framing:** still the best on the site ("never whether an agent could… but when it should be allowed to").
- **Theory → outcome:** better, but not closed. The Theory promises "self-service without handing them risk". All three outcomes measure expert throughput or recognition, and none measures customers.
  - Add one customer-side line: "Since October, customer admins raised [N] specs through Request Change". Or say plainly: "Self-service is next. So far the gain is faster expert work and customers learning their own system."
- **Trade-offs:** spec-first and "overruled" are still his best PM moments. The clips undercut them until they're labelled.
- **Partnership:** the Team row grew to four functions, but the copy credits only the Director of Product. One sentence on how Solutions Engineering and the AEs set the threshold would show the method.
- **Failure handling:** strong on screen, unmeasured in copy. Since he may have no accuracy data, the honest version is: "We don't yet track error rates; we'd measure spec edits after review, reverts per 100 applied changes, and incident reports filed."

**Groom Lake.**
- **The rewritten Theory is a real improvement.** "We weren't losing deals on capability. We were losing in the demo" is falsifiable, and 41→17 tests it.
- **Two clauses outrun the evidence:**
  - "Buyers would come back": the metric is the reason mix among losses, not wins. If total losses rose, 17% could hide it. Say "UX would stop costing us deals", which is what he measured.
  - "We would outpace the competition": nothing measures this. Suggest "people would use it", which is backed by 49% weekly AI use and 7→3 min.
- **Align llms.txt to the card.** It still says "without making loyal users relearn it".
- The rest is unchanged from round 3.

**Blackbird.**
- **Status is now the main product-rigor gap.** The pilot honesty ("a direction, not proof") is exemplary.
- But the résumé describes integration as if it shipped, and the preview says "unified into one". A PM will notice the résumé reads bigger than the page.
- Round 3's policy items (first aid before the photo, the "deep knowledge" line, the High-confidence chip) are open.

---

## 9. Ranked editing pass

| # | Edit | Effort |
|---|---|---|
| 1 | Builder clip label, what shipped vs prototype; Intro "request changes"; lead-in before trust/hazard | S |
| 2 | Re-cut the Builder og image from the hazard clip | S |
| 3 | Builder Outcome row in the sheet; Verdantix in Impact with the report name; one wording everywhere | S |
| 4 | 26→4 basis clause (n/window/source, or the honest "all requests since launch vs prior six months") | S (once he has the fact) |
| 5 | Groom Lake: 41→17 method clause, "Live"→opt-in beta (facts, split-flap, llms), card 7→3 wording, sessions line, Theory clauses, llms Theory aligned | S |
| 6 | Blackbird: one status in facts, Outcomes, llms, résumé; preview description re-worded | S |
| 7 | Résumé: 26→4; "~"/"benchmark" in Summary; "read and request changes"; "Led 2 designers"; one award name; Blackbird "prototyped and piloted"; Swift | M |
| 8 | Narrow "wasn't feasible"; the "overruled" sentence tied to the Wichita miss; fix The Spec's example attribution | S |
| 9 | Trust clip: two sentences on who triages incident reports and what changed (spec lists resolved records) | S |
| 10 | Blackbird "deep, instantly accessible…" → named sources; "(7-person pilot)" on the card; cut "complete"; "NextGen" | S |
| 11 | llms: drop the Groom Lake prototype link (or note it), match award name; og URLs to www | S |
| 12 | Change the prototype's customer flow (no upsell ending), then re-record: Priya applies, Emily is the customer, Build not "live", no Boeing, stepper advances | L |
| 13 | Drop `mazlan-actions` (`work.html:999`); `preload='metadata'` (`:2374`) | S |
| 14 | 120–150-word "In short" atop each sheet; trim the ask coda and trust close-ups | M |

---

## 10. New interview questions (round 4)

1. The prototype in your clips has parts dated November and December; the project ran February–June. What in the clips existed in June, and what shipped in October?
2. 26 days to 4: how many requests, over what window, from which system? Does it include specs raised through Request Change? What else changed in the process at the same time?
3. The ~3h→~20min benchmark: were participants AEs or customer admins, how many, and was the baseline Monaco on the same tasks?
4. What exactly does the Verdantix report say about Builder, and did they evaluate it hands-on?
5. Your Theory says buyers would come back. Did win rate or the number of lost deals move, or only the mix of reasons among losses?
6. Builder's Theory is customer self-service. How many customer admins have used Builder, and how many specs have they raised?
7. Blackbird: paused, stalled, or ongoing? Who owns it today, and what would restart it?
8. Your link preview says "a person approving every change." Below the threshold, who is that person, and does the hazard estimate appear in what they approve?

For 1, 5 and 7, a sentence on the page beats a good answer in the room. For 2 and 6, "here's the number and its basis" or "we don't track it yet; here's what I'd measure" are both strong, as long as the page says it first.
