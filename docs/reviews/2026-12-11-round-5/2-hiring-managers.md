# Design hiring managers panel, round 5

*What we looked at.* We read all three case-study texts in full (desktop, checked against phone), the Work page, Bio, llms.txt and the résumé (v1.5, text pulled via PDFKit). We looked at contact sheets for all six Builder videos (film, ask, spec, risk, trust, hazard). Screenshots: the Work desktop fold, the Builder desktop and phone folds, Builder desktop seg 11, Builder phone segs 17 and 28, and the Groom Lake desktop fold. We also viewed `images/og/mazlan-builder.png`. In source we grepped `work.html` (Status rows, preload, `mazlan-actions`, uppercase rules, the Reflection line) and read the prototype's `mazlan-risk/script.js` (772–805) and `builder.html` (Request/Make Change toggle). We edited nothing, ran no git and started no servers. One read-only call to the prototype's `git log` was blocked; nothing depends on it. The company reads are our read of widely known hiring practice, not inside knowledge.

---

## Round-over-round (our round 4 findings and today's list)

| # | Finding | Status | Evidence |
|---|---|---|---|
| 1 | Emily applies changes only engineers can make | **Fixed** | Film, trust and hazard clips: Priya Raman (Ideagen) applies. Emily (Aerostar Structures) asks and ends the risk clip on "Send for review". The hazard aria-label's "so Emily applies it" is gone. The og card badge is "Priya Raman · Ideagen". |
| 2 | Trust clip applies to "the live module" | **Fixed** | Trust clip: "On it — making the change in Build now", then "Change made in Build". Film 0:25–0:28: "Promoted to Test" and a Build → Test → UAT → Prod path. |
| 3 | No "these clips are…" line | **Fixed, but it opens a contradiction** | Intro now ends with the recreation sentence, which clashes with Reflection. See New issue 1. |
| 4 | The Spec credits the wrong request | **Fixed** | "…the product of the plain-language input, 'Extend critical safety item capture to Toulouse and Querétaro.'" It matches the spec clip. |
| 5 | "It wasn't feasible at the time" | **Fixed** | Now "…due to Mazlan's inconsistent self-assessments." The reason is narrow and honest. |
| 6 | Wichita ↔ the overruled analysis | Settled (his call) | The post-apply catch of the Wichita miss now shows in the trust clip, which is enough on screen. |
| 7 | Builder Outcome row with method | **Mostly fixed** | The OUTCOME row is in the sheet's facts and gives n=47 and a window (July–October). Still missing: the 26-day baseline's period, and whether it's a mean or a median. |
| 8–9 | Unbacked claims; Team row | Fixed (round 4) | Unchanged. |
| 10 | Verdantix on the sheet, cited | **Fixed** | The same wording appears on the card, Outcome row, Impact, llms.txt and résumé: "2026 Green Quadrant for EHS Software … only 2 of 23 vendors, Ideagen among them". |
| 11 | Name the dev team by role | Not fixed | Can wait. |
| 12–14 | Level target; WIP notice; previews | Fixed | The Builder og card was re-cut to the hazard frame and shows no 787 and no Emily. The name is in sentence case. |
| 15 | Cover identity line | Not re-checked | — |
| 16 | Film preloads in full | **Partly** | `work.html:2388`: 'metadata', or 'none' under reduced motion. It still autoplays and is about 8 MB. |
| 17 | No contact at the end of a sheet | **Fixed** | `seg-mazlan-builder-phone-28`: "Hiring? Email • Resume". |
| 18 | Résumé | **Fixed** | Project names with a metric each; "~" and "benchmark" in the Summary; "Led 2 other designers"; Swift; "New Product Award"; Blackbird "Prototyped … and piloted". |
| 19 | Groom Lake "Live" vs beta | **Fixed in source; verify live** | `work.html:863`, the phone capture and llms.txt all say "Live with select customers". **The desktop capture (`groom-lake-desktop-fold.png`) still shows "Live".** Probably a stale cache, but check it in a private window. The split-flap's LIVE is fine now. |
| 20–21 | Nexus timing; 2 vs 3 designers | Fixed | — |
| 22 | Blackbird intake photo before first aid, cut route, poster | Not fixed | No clip commits. |
| 23 | `mazlan-actions` in Work page clips | Not fixed | Still in `data-clips` at `work.html:1003`. |
| 24 | JTBD "TBC" image; "complete set" | **Partly** | "Complete" is cut. The image is unchanged. |
| 25 | "NextGen" caption | **Fixed** | "Highlights from the Blackbird prototype." |
| 26 | CSS uppercase | Not fixed | 9 rules (`work.html:80, 88, 435, 439, 443, 475, 506, 538, 559`). |
| 27 | "Pilot" with no n | **Fixed** | "In a 7-person pilot" on the card, sheet, résumé and llms.txt. |
| 28 | Blackbird phone device about 85 px | Not fixed | — |
| 29 | Crop and trim Builder clips | Not fixed | Re-recorded at the same full-UI 1512×950. UI text is still about 7–9 px on desktop (seg 11 area). The clips total about 172 s plus the 29 s film. |
| 30 | "Suggested" on "Accept the risk" | Can't confirm | Not legible at contact-sheet resolution. |
| 31 | Principal evidence (method, agent-error rate, migration, "speed came from the spec") | **Partly** | The migration is on the résumé, and n and window are on the site. There's no agent-error number and no "speed came from the spec" sentence. |
| 32 | Groom Lake duplicate pull quotes; MIT citation | Not fixed | Both still in the text. |
| 33 | Section rail cut off at 1440×900 | **Regressed for Builder** | The longer facts block (Outcome) leaves only 01–03 visible at the fold (`mazlan-builder-desktop-fold.png`). Groom Lake still stops at 05. |
| 35 | Cut about 400 Builder words | Not fixed | The sheet grew by about 120 words. |
| R4-new 3 | Two Groom Lake Theories | Not fixed | The card still ends "we would outpace the competition"; llms.txt has the better ending. |
| R4-new 4 | Builder Theory over-promises ("self-service without handing them risk") | Not fixed | The card is unchanged. |
| R4-new 5 | "Sole designer" on the card | **Not fixed** | The card's Role still reads "Lead Designer" alone. The sheet has it. |
| R4-new 6 | When Feb–June vs launch October | Not fixed | — |
| R4-new 7 | Groom Lake 7 → 3 "in the beta" | Fixed | — |
| R4-new 8 | "Man-hours"; Bio "then Blackbird" order | Not fixed | Card Problem: "By man-hours spent". Bio: "Mazlan Builder, then … Groom Lake, then Blackbird". |

**Tally against our 35 round-4 findings: 16 fixed (6 of them carried over from round 4), 5 partly, 12 not fixed, 1 regressed (the Builder rail), 1 settled.** Every item on today's list that changes a hiring decision landed. The Builder truth pass, which sat untouched for two rounds, is done, and done well.

---

## New issues

1. **The recreation line contradicts Reflection. This is the one must-do.**
   - Intro (`work.html:1231`): "The original designs were created in Figma, so I rebuilt what shipped to show it in action."
   - Reflection (`:1328`): "it was the first project where the dev team I worked with was building directly from my prototype instead of referencing a Figma file." The same paragraph says "I was producing prototypes that test participants thought were the real product."
   - A careful reader gets two origin stories on one page: Figma designs, or a code prototype engineers built from. They will ask "if they built from your prototype, why recreate it?" At Anthropic, Cognition and Linear that question lands right on what the whole study is meant to prove, his honesty about agents.
   - Only Brian knows which version is true, so we won't write it for him. One sentence in the Intro should reconcile them, for example: "I designed in Figma and in early Claude Code prototypes, which engineering built from; those stayed with Ideagen, so the clips are a recreation of what shipped." Then make Reflection agree. **S, 10 minutes.**
2. **26 → 4 needs its baseline and its mix.**
   - "47 requests from July to October" spans early testing (July), engineer-only beta (August) and only about four weeks of customers (October). The 26-day figure has no stated period or source.
   - A Ramp or Stripe reader will ask: "Is 26 the same kinds of request, through Monaco, over what months? How many of the 47 came from customers?"
   - If you know it, add a clause to Impact: "against N requests through Monaco in the six months before (means)". If you don't, be ready to answer in the room. **S.**
3. **llms.txt lags the résumé on one claim.** Its Experience bullet still says Builder "opened configuration to customer administrators". The résumé now says "allowed customers to answer their own configuration questions", which is the accurate version. Recruiting agents read llms.txt verbatim. Copy the résumé wording across. **S, 2 minutes.**
4. **The prototype's Request Change contradicts the page if you demo it live.**
   - `mazlan-risk/script.js:776, 802` (trust flow, Request Change mode): "Nothing has been sent anywhere in Request Change mode… copy the config, and hand it to a Nonconformance module administrator."
   - The page and the risk clip say Request Change sends the spec to an engineer.
   - No clip shows this, so it only matters if you drive the prototype onsite. Fix the string or don't demo that path. **S, can wait.**
5. **"787 Programme Quality" survives in the film (about 0:12.5 spec preview, 0:25 failing test), the spec clip and the trust clip.**
   - The Boeing line is gone, but an aerostructures supplier in Wichita building 787 parts maps closely onto a real company.
   - Not settled, but low risk. A made-up programme code in the next re-record fixes it. **Can wait.**
6. **The Builder rail now shows only 3 of 9 sections at the fold** on 1440×900 (Regressed, above). **Can wait.**

---

## Verdict and level read

**Ready to apply Monday, after the 10-minute fix in New issue 1.**

**Level: strong Staff everywhere; Principal at enterprise-AI companies under about 1,000 people. Unchanged in label, firmer in substance.**
- Builder now reads Principal-shaped *and* internally consistent. The copy describes two gates (who's asking, and the risk), and each clip shows it the way the copy describes it:
  - Emily's risk clip ends on "Send for review".
  - Priya's trust clip makes the change in Build.
  - The hazard clip's high-risk rename shows "Goes to a second engineer for review", even for someone with rights.
- That match between what the copy says and what the clips show is the evidence a Principal panel probes, and it now holds up.

What still holds the Principal read back:
- the "speed came from the spec, not from removing the engineer" sentence
- one agent-quality number (incident reports since October, or a post-apply-check catch rate)
- the 9-designer Claude Code migration, which is on the résumé but not on the site
- the length

"Lead Designer" is fine. Putting "sole designer" on the Builder card is still the cheapest attribution signal you aren't using.

---

## Score movement

| | Round 4 | Round 5 | Why |
|---|---|---|---|
| Level read | Strong Staff; Builder "Principal-shaped" | **Same, firmer** | The Builder truth pass removed the main credibility risk. Nothing new on the Principal list. |
| Mazlan Builder | 8.0 | **8.5** (↑0.5) | All five sentences landed, the Outcome row is sourced with n and a window, Verdantix is worded defensibly and identically everywhere, and the re-recorded clips agree with section 07. It stops short of 9 because the Figma-vs-prototype contradiction is new, and because of the missing baseline, the length and clip legibility. Fix New issue 1 and add the spec sentence and it's a strong 8.5. Cut 400 words and crop the clips for a 9. |
| Groom Lake | 7.5 | **7.5** (→) | Status and the 7 → 3 qualifier are honest now (verify the desktop cache). The card Theory, deal counts, survivorship and duplicate pull quotes are unchanged. |
| Blackbird | 7.0 | **7.0** (→, firmer) | One status everywhere ("paused"), "7-person pilot", an honest caption, and the résumé says "prototyped and piloted". Claim hygiene is now clean. The evidence on screen (the intake order, the cut route, JTBD "TBC", the small device) hasn't changed. |

---

## Per-company reads (each our read of widely known practice)

- **Anthropic: up.**
  - The thing this reader cared about, who can press Apply, is now answered on the page and shown in the clips: Request Change vs Make Change, Build before Test, a second engineer above the threshold.
  - The recreation disclosure is exactly the candour they look for. That's why the Reflection contradiction must go before you apply here.
- **Harvey: up.** Verdantix is worded to survive someone holding the report: "found natural-language configuration at only 2 of 23 vendors, Ideagen among them". External validation, stated carefully.
- **Microsoft: up slightly.** 26 → 4 now has n and a window. The admin-Copilot story is complete enough for a screen.
- **Stripe: up.**
  - The résumé contradictions are gone, and the claims match across card, sheet, llms.txt and résumé.
  - Stripe's writing culture will notice the two Groom Lake Theories and the 26-day baseline gap. Neither blocks applying.
- **Google: flat.** Still no scale line (users, orgs, requests per month) or decision-rights statement. Lead with Groom Lake here, but only once deal counts exist.
- **Ramp: up slightly.** "Across 47 requests" is the n they asked for. Next they'll want the baseline period and a median.
- **Linear: flat.** The sheet got longer (about 3,800 words in Builder) and the clips are still full-UI at about 7–9 px text. Craft on the phone Work page still impresses.
- **Cognition: up slightly.** The post-apply check catching its own Wichita miss in Build, before Test, is agent-in-the-loop engineering practice they recognise.
- **Apple, ElevenLabs: flat.** Nothing they weigh moved.
- **SpaceX: flat.** The Blackbird intake still asks for a photo before first aid, and it autoplays.

---

## Case-study critique

### Mazlan Builder: Safely Speeding up Configuration. 8.0 → 8.5

**What's now strong.**
- **Problem → theory → outcome logic closes.** Monaco's opacity is the problem; "an agent can read it for everyone" is the theory; and the Outcome row measures speed (26 → 4), effort (~3 h → ~20 min) and outside recognition.
- **The lead-in before the trust clip** ("The clip below shows Make Change, where Ideagen engineers apply changes. Customers work in Request Change…") does a lot in two sentences.
- **"Claims can be traced back to the logic that Mazlan used to make them"** is a claim the clip actually supports, unlike "citations and links".
- **The hazard clip is the single best artefact on the site for a Principal panel.** Two renames of the same kind get different risk: 0 rules versus 4 rules, 1 notification and 2 saved searches. That illustrates "a change's score depends on what it touches" without a word of copy.

**Individual vs team.** "Sole designer on the project" (sheet) and "I worked with the Director of Product and our technical stakeholders to decide where that line sits" are clean. "I was overruled, and the compromise was…" is still the best judgement-under-constraint line in the portfolio. Keep it.

**Metric credibility.**
- 26 → 4 needs the baseline period.
- ~3 h → ~20 min needs the number of participants (n) and tasks. "Our user research team observed participants…" gives no count.
- Verdantix is now fine.
- "Allowing customers to teach themselves… is a significant savings" is unquantified. Either cut it or attach the one number you have (questions answered in Builder since launch).

**What's still missing.**
- The sentence that ties the result to your riskiest decision: *"Every customer change still goes through an engineer. The speed came from the spec, not from removing the person."* It vindicates section 03's "Going spec-first was slower…" with data.
- The card Theory, "self-service without handing them risk", should become "self-service understanding and requests, without handing them risk", so the card and section 07 agree.

**What to cut (about 400 words).**
- Monaco's second paragraph ("I'd been with the company for over 2 years…").
- The "headspace of possibility" opener in 06.
- The MIT Media Lab sentence: a small study, a contested reading, and it weakens an otherwise first-hand section.
- Half of Reflection's "reading the discourse" paragraph.

### Groom Lake: Refurbishing a Flagship. 7.5 → 7.5

**Status and qualifiers are honest now.** "Live with select customers", "in the beta", and "Twenty-six customer organizations have joined the opt-in beta".

**The card Theory is still two theories glued together.**
- "Buyers would come back" is inexact: you stopped losing new deals; lost buyers didn't return.
- "We would outpace the competition" isn't measured.
- llms.txt's version is better. Use it on the card: "…it would win those deals back without making loyal users relearn it."

**Metric credibility.**
- 41% → 17% is a share of losses, so give counts.
- "Among those who stayed" is survivorship, said honestly.
- "About 50" SUS participants is fine.

**Cut** the three duplicated pull quotes.

**Best Staff evidence:**
- the frontline reversal on workspaces;
- coaching two reluctant designers into code within a month;
- "When QA found a mistake… I fixed it and shipped it the same afternoon".

### Blackbird: Putting AI in the Field. 7.0 → 7.0

- **Claims are now uniformly honest.** "Piloted with customers, then paused when Ideagen reorganized" and "With seven people and a fixed order (web first), these results show a direction, not proof" is exemplary metric hygiene. A Staff panel will credit it.
- **The Workflow decision** ("That put the cost of change on the users best able to absorb it") is the clearest strategy-and-trade-off paragraph in the portfolio.
- **What holds it at 7:** the visuals. The intake order, the cut muster route in the film, the JTBD "TBC" image and the small phone device. All are in the "Blackbird afternoon" list from round 2.

### The three as a set

- **The arc reads cleanly now:** Builder invents the trust patterns, Groom Lake brings them to the web, Blackbird takes them to the field, and each study says so.
- **Outcome sections are still named "Impact / Outcomes / Impact".** Harmonise when convenient.
- **Length is the shared cost.** Builder and Blackbird run about 3,500–3,800 words each. A hiring manager gives each sheet about 4 minutes; the Outcome rows now carry that skim, which is why they matter.

---

## Before Monday (must-do: only what would change a decision)

1. **Reconcile the recreation line with Reflection** (New issue 1), with one sentence in each place that tells the same origin story. **S, about 10 min.** Evidence: `work.html:1231` vs `:1328`.
2. **Confirm Groom Lake's Status on the live desktop** in a private window. The capture shows "Live"; the source says "Live with select customers". **S, 2 min.**
3. **llms.txt: "opened configuration to customer administrators" becomes the résumé's "allowed customers to answer their own configuration questions".** **S, 2 min.**

Strongly recommended in the same sitting (S, about 30 min total; doesn't block applying):
- **"Sole designer" on the Builder card's Role.**
- **The "speed came from the spec" sentence** in Builder's Impact.
- **The Groom Lake card Theory** swapped for llms.txt's ending.
- **Builder card Theory** narrowed to "understanding and requests".
- **"Man-hours"** becomes "hours".
- **The 26-day baseline period**, if you know it.

**Can wait (after the first applications):**
- Crop and trim the Builder clips for legibility, with phone crops.
- A made-up programme code instead of 787.
- The prototype's Request Change string (fix it before any live demo).
- An agent-quality number.
- The 9-designer migration in Groom Lake's Reflection.
- Cut about 400 Builder words.
- Groom Lake deal counts, the pull quotes and the MIT citation.
- The Blackbird afternoon: intake re-record, route, JTBD image, device size.
- The split-flap's PILOT.
- `mazlan-actions` at `:1003`.
- The film's weight and autoplay.
- Per-slug titles and canonical, a 404 for unknown slugs.
- Uppercase CSS.
- The section-rail overflow.
- Bio order ("then Blackbird" vs side by side).

---

## Ranked editing pass

| # | Edit | Effort |
|---|---|---|
| 1 | Recreation vs Reflection reconciliation | S |
| 2 | Verify the Groom Lake desktop status; the llms.txt Builder bullet | S |
| 3 | "Sole designer" on the card; the "speed came from the spec" sentence; card Theories (both); "man-hours" | S |
| 4 | 26-day baseline period, mean or median; n for the benchmark tasks | S (if the data exists) |
| 5 | Cut about 400 Builder words (Monaco ¶2, "headspace", MIT, discourse) and Groom Lake's duplicate pull quotes | S–M |
| 6 | Agent-quality number (post-apply catches or incident reports since October); the 9-designer migration on the site | S–M |
| 7 | Crop the Builder clips to the panel that matters, trim to about 2 min total, phone crops; replace 787 in the next re-record | M |
| 8 | The Blackbird afternoon (intake order, route, JTBD image, device size) | M |
| 9 | Hygiene: `mazlan-actions`, uppercase, rail overflow, a 404, per-slug titles, film weight | S–M |

---

## Positioning advice (only what changed)

- **Lead every outreach with /work/mazlan-builder.** The preview card is now clean (the hazard frame, Priya · Ideagen), and the study is the most internally consistent it has been.
- **The one-line credential is now fully supportable:** "I designed the gates for an agent that changes regulated production systems. It's live, change requests reach UAT in 4 days instead of 26 across 47 requests, and Verdantix found the capability at only 2 of 23 vendors." Don't let it get stronger than that: no "named Builder", no "customers make changes".
- **Use the recreation as a strength in conversation, not just a disclaimer:** "I rebuilt what shipped in code so you can see it move." Once it agrees with Reflection, that sentence tells a design-engineering panel who you are.
- **Wave 1 as the recruiters proposed:** Harvey, Microsoft, Ramp, Stripe, with Anthropic and Cognition right behind once New issue 1 is fixed.

---

## Onsite plan (20 minutes, Builder by default)

- **0–2. Frame.** "Builder was the first of three; its trust patterns went into the next two." Say what the clips are in one breath, with the reconciled origin story.
- **2–5. Monaco and the bet.** Show the Monaco image; the line is "a sprawling configuration only experts can read is exactly what AI reads well."
- **5–8. The spec-first decision and its cost.** Play the spec clip from about 0:10 to 0:25. Say plainly that spec-first was slower and why you chose it anyway.
- **8–11. Blast radius.** Play the risk clip: "You can correct the facts, but you can't wave off the risk." Emily ends on Send for review.
- **11–15. Autonomy thresholds.** Play the hazard clip in full (20 s). The same change type gets two different risks, and a second engineer is required even for someone with rights. Then tell the overruled story: you wanted a full knock-on analysis and got a rougher estimate. Then the trust clip's post-apply catch in Build as the backstop.
- **15–18. Impact.** 26 → 4 across 47, with the baseline period. Then ~3 h → ~20 min with its n. Then Verdantix as worded. Close on "the speed came from the spec, not from removing the engineer."
- **18–20. Reflection and the spread.** The AX patterns adopted into Nexus and three product groups. What you'd do differently: earlier end-user testing, the artifact-version discoverability miss.

**Questions to prepare:**
- "Figma or code: what did engineering actually build from?" (After the fix, the answer should match the page word for word.)
- "Mean or median, and what's the baseline window?"
- "How many of the 47 were customer-originated?"
- "Did Verdantix evaluate Builder hands-on?"
- "You ended in June; who designed through the October launch?"
- "Where's the self-service if every request goes to an engineer?" Answer: understanding and request-writing are the self-service; making changes waits on the thresholds.

**Don't drive the prototype's Request Change mode live** until the "copy it and hand it to an administrator" string at `script.js:776/802` matches the page.

**Groom Lake alternative (Stripe, Google), once deal counts exist:**
- Theory (2 min)
- Workspaces and the frontline reversal (4)
- Agentic triage (4)
- Praxis and the coaching story (5)
- Filters (2)
- Impact with counts (3)

---

**Files referenced:**
- `/Users/brianstudwell/Projects/Portfolio 2026/work.html` (lines 863, 1003, 1197, 1219, 1231, 1328, 2388; uppercase rules at 80/88/435/439/443/475/506/538/559)
- `/Users/brianstudwell/Projects/Portfolio 2026/llms.txt`
- `/Users/brianstudwell/Projects/Portfolio 2026/images/og/mazlan-builder.png`
- `/Users/brianstudwell/Projects/Personal/mazlan-risk/script.js` (776, 802)
- `/private/tmp/claude-501/s/720696193412/scratchpad/review5/shots/groom-lake-desktop-fold.png` (shows "Live")
- `/private/tmp/claude-501/s/720696193412/scratchpad/review5/shots/mazlan-builder-desktop-fold.png` (rail at 01–03)
- `/private/tmp/claude-501/s/720696193412/scratchpad/review5/clips/mazlan-builder-{film,trust,hazard,risk,spec}-sheet.png`
