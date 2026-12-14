# Design hiring managers panel, round 6 (14 Dec 2026)

**What we looked at.** We read all three case-study texts in full (desktop captures; Builder checked on phone), the Work page text, Bio, llms.txt and the résumé (text pulled with PDFKit). Screenshots: the Work desktop fold, the Builder and Groom Lake desktop folds, Builder desktop seg 10, Builder phone seg 12, Blackbird desktop seg 10 and Groom Lake phone seg 20. Contact sheets: Builder film, ask, spec and trust; Blackbird film, `mazlan-intake-light`, `agentic-intake` and `evacuation-light`. In source we grepped `work.html` (the reel's `data-clips`, the film's preload and autoplay, uppercase rules, Role rows) and grepped the prototypes for the Request Change string and "787". We edited nothing, ran no git and started no servers. Each company read below is our read of widely known hiring practice, not inside knowledge.

---

## Round-over-round (our round 5 lists)

| # | Round 5 finding | Status | Evidence |
|---|---|---|---|
| 1 | Builder Intro and Reflection disagree on Figma versus code (the one must-do) | **Fixed** | Intro: "The originals were Figma designs and an early coded prototype that engineering built from. Both stay with Ideagen, so I rebuilt what shipped in code." Reflection: "the dev team… was building directly from my prototype." The two now tell one story. |
| 2 | Groom Lake desktop status showed "Live" | **Fixed** | `groom-lake-desktop-fold.png`: "Live with select customers". |
| 3 | llms.txt Builder bullet | **Fixed** | "allowed customers to answer their own configuration questions and request changes in plain language". |
| 4 | "Sole designer" on the Builder card | **Not fixed** | The Work card Role still reads "Lead Designer" alone. The sheet and llms.txt both say "sole designer on the project". |
| 5 | "Speed came from the spec, not from removing the engineer" sentence | **Not fixed** | Not in 08 Impact. |
| 6 | Groom Lake card Theory (two glued theories) | **Fixed** | It now ends "…it would stop costing us deals. If we applied AI where it saved real work, people would finish that work faster." Each half has a measured outcome (deals, 7 → 3 min). |
| 7 | Builder card Theory over-promises | **Not fixed** | "…we could hand them self-service without handing them risk" and "the work could move to the people who wanted the change." The sheet's 07 says every customer request goes to an engineer. |
| 8 | "Man-hours" | **Fixed** | Card: "By hours spent". |
| 9 | Baseline period behind 26 days; mean or median | **Partly** | "On average" is now explicit (a mean). The baseline's period and how many of the 47 came after the October launch are still missing. |
| 10 | n for the ~3 h → ~20 min benchmark | **Not fixed** | "Our user research team observed participants…" gives no count. |
| 11 | Cut about 400 Builder words (Monaco ¶2, "headspace", MIT, the discourse paragraph) | **Not fixed** | All four passages are still there. The desktop text runs 4,195 words with the facts block. |
| 12 | Groom Lake duplicate pull quotes | **Fixed** | The six repeats are gone. |
| 13 | MIT Media Lab citation | **Not fixed** | It is still in 06. |
| 14 | Builder section rail cut off at 1440×900 | **Fixed** | Seg 10: the side column scrolls and shows 01–09 in full. (The fold still shows only 01–03, which is fine because it follows the reader.) |
| 15 | Blackbird intake asks for a photo before first aid | **Fixed** | `agentic-intake` and `mazlan-intake-light`: Immediate Actions (Minimize Exposure, Decontaminate, Identify, Isolate) come first, then "Once he's at the eyewash, I need to see the pump." The film matches ("Do those first. Then send me a photo"). |
| 16 | Film shows the cut muster route | **Fixed in the film, still on the reel** | The film now shows "I'm safe" and the muster roll call with no route. **But `evacuation` is still in the reel's `data-clips` (`work.html:1006`).** `evacuation-light-sheet` shows a drawn route on an indoor floor plan ("West stair · 52 m · about 1 min · then to muster point B"). See New issue 1. |
| 17 | `mazlan-actions` on the reel | **Fixed** | It is no longer in the `data-clips` list. |
| 18 | Film weight and autoplay | **Not fixed** | `work.html:2398–2402` sets `preload='metadata'` and then `autoplay = true`. |
| 19 | Uppercase CSS | **Not fixed** | Still at `:81, 89, 437, 441, 445, 477, 508, 540, 561`. |
| 20 | Crop and trim the Builder clips; phone legibility | **Not fixed** | Phone seg 12: the risk clip is a 390 px-wide full UI and unreadable. The clips are re-recorded at the same 1512×950. |
| 21 | 787 in the prototype | **Fixed** | The clips show "Larkspur Programme Quality" and Ashby. "787" survives only in the old `mazlan-risk/`, which isn't used. |
| 22 | Prototype's Request Change says "Nothing has been sent anywhere" | **Not fixed** | `Mazlan Builder Extended/script.js:804`. This only matters in a live demo. |
| 23 | Per-slug titles, canonical, a 404, redirects | **Fixed** | Per #142, and the captured tab title is "Mazlan Builder · Brian Studwell". |
| 24 | Bio order ("then Blackbird") | **Not fixed** | "In 2026 I designed Mazlan Builder, then led the Groom Lake redesign, then Blackbird." Blackbird ran alongside Groom Lake. |
| 25 | Agent-quality number; the 9-designer migration on the site | **Not fixed** | The migration is on the résumé and in llms.txt only. |
| 26 | Impact / Outcomes / Impact headings | Not fixed | Harmonise when convenient. |

**Tally: 12 fixed, 3 partly, 11 not fixed, 0 regressed.** Every item on the "Before Monday" list landed. What remains is the Principal-evidence list and the craft list, as expected.

---

## New issues

1. **The Blackbird reel still shows the muster route that the Reflection says was cut.**
   - `evacuation-light` and `evacuation-dark` are in the reel at `work.html:1006`, and `evacuation-light-sheet` shows a route drawn on a floor plan.
   - The Reflection says: "Turn-by-turn guidance to a muster point… required indoor maps… so we cut those flows… the navigation had to go."
   - You fixed this in the film and left it on the wall. A careful reader who sees the reel after reading Reflection gets the same contradiction round 5 removed.
   - Fix: drop `evacuation` from `data-clips` and change "an evacuation alert" in the `data-label` at `:1007`. **S, 2 minutes.**
2. **"41% of losses to 3 of 18" mixes units.**
   - The reader has to do the division, and the percentage has no count while the count has no percentage.
   - The résumé's "41% to 17%" is the same number (3/18 = 16.7%), so the mismatch is cosmetic, not a credibility problem.
   - The site's format is the weaker of the two, because it puts a large-n percentage next to a small n. Use both on the card and the sheet: **"fell from 41% of losses to 17% (3 of 18)"**. That also makes the site and résumé agree word for word. **S, 5 minutes.**
3. **"Participants trusted Mazlan because they could see its reasoning:"** (Blackbird 04) still states a cause the pilot didn't measure. Change it to "Participants could see its reasoning:". The 2/5 → 3.9/5 line that follows carries the trust claim honestly. **S.**
4. **The ask clip's Artifacts list shows "Applied" badges in Emily's (customer) session.** Read quickly, a customer appears to have applied changes, which is what round 4's truth pass removed. It's legible only on close inspection. Re-label it "Applied by Ideagen" or leave it for the next re-record. **Can wait.**
5. **The trust clip shows "Applying your change. This can take several minutes."** It's honest, and it fits Reflection's "thinking the app had stalled on long responses". Keep it, and be ready to say why. **No action.**

---

## Verdict and level read

**Safe to send today. Fix New issue 1 before the first Blackbird link goes out.**

**Level: strong Staff everywhere. Builder is a credible Principal conversation at enterprise-AI companies under about 1,000 people. Unchanged.**
- This round removed risk rather than adding evidence.
- The Builder origin story now holds up, the Groom Lake Theory closes, and the Blackbird intake order is right for safety. Those are correctness fixes. A Principal panel would have docked you for each of them, but none of them adds Principal evidence.
- What still holds the written case at Staff:
  - the "speed came from the spec" sentence
  - one agent-quality number
  - the baseline period behind 26 days
  - the 9-designer migration, which is missing from the site
  - Builder's length

---

## Score movement

| | Round 5 | Round 6 | Why |
|---|---|---|---|
| Level read | Strong Staff; Builder a credible Principal conversation | **Same** | Correctness fixes, no new Principal evidence. |
| Mazlan Builder | 8.5 | **8.5** (→, firmer) | The origin contradiction is gone, and the re-recorded clips are clean and fictional with nothing identifiable left. Not 9 because of the length, the full-UI clips, the missing baseline period and the card Theory, which still promises more self-service than 07 delivers. |
| Groom Lake | 7.5 | **8.0** (↑0.5) | The Theory now has two halves, and each is measured. The duplicate pull quotes, "sessions +20%" and "best-in-class" are gone. The sheet gives the window ("in the six months before… since late August"). It's held back by the mixed units and the lack of a count behind 41%. |
| Blackbird | 7.0 | **7.5** (↑0.5) | The intake now gives first aid before asking for a photo, in the hero clip and the film. That was the visual an EHS or safety reader would have caught first. The film no longer shows the route, `mazlan-actions` is off the reel, and the caption is honest. Remove the evacuation clip and the score is firm. |

---

## Per-company reads (each our read of widely known practice)

- **Anthropic: up slightly.**
  - The reconciled origin story ("Figma designs and an early coded prototype that engineering built from… I rebuilt what shipped") is the candour this reader values.
  - Asking for first aid before the photo shows good judgement about agent behaviour in a safety context. It's a small change, and they would notice it.
- **Cognition: flat to up.**
  - The trust clip's post-apply catch in Build still lands.
  - They'll want to know how often Mazlan's check catches its own mistakes.
- **Stripe: up.**
  - The Groom Lake Theory now reads as a clean pair of hypotheses with an outcome for each.
  - Their writing culture will catch "41% of losses to 3 of 18". Fix the units.
- **Ramp: flat.** "On average" answers half of their question. The baseline window and the customer share of the 47 requests are still open.
- **Harvey: flat.** Verdantix is unchanged and still defensible. The sheet's "the capability it describes is Mazlan Builder" is your attribution, not Verdantix's. Keep it worded exactly that way.
- **Microsoft: flat.** Their admin-Copilot story was already complete.
- **Google: up slightly.** Groom Lake is now presentable for a Google loop, though they'll still ask for scale (users, orgs).
- **Linear: flat.** Length and clip legibility are unchanged. The rail that follows the reader is the kind of detail they credit.
- **SpaceX: up.** The intake order was this reader's objection, and it's fixed. The evacuation reel clip contradicts the copy, and a safety-culture reader would catch it.
- **Apple, ElevenLabs: flat.**

---

## Case-study critique

### Mazlan Builder: Safely Speeding up Configuration. 8.5 → 8.5

- **The logic holds.**
  - Problem: only experts can read Monaco.
  - Theory: an agent can read it for everyone.
  - Decisions: spec-first, risks written into the spec, and two gates (who's asking, and the risk).
  - Outcome: 26 → 4 across 47 requests, ~3 h → ~20 min, and Verdantix.
- **The clips match the copy.**
  - Emily asks; Priya makes the change in Build.
  - "UAT is Emily's to sign off" (the film at 0:19, visible on the fold).
  - The hazard clip sends the high-risk rename to a second engineer.
- **Individual vs team is clean.** Look at "sole designer", "I was overruled, and the compromise was…" and "I pushed for us to produce artifacts beyond the spec". The overruled paragraph is still the best judgement-under-constraint evidence in the portfolio.
- **Metric credibility.**
  - 26 → 4 is a mean across n=47, but it has no baseline window and no customer share.
  - The benchmark has no n.
  - "Allowing customers to teach themselves… is a significant savings" is unquantified. Cut it or put a number on it.
- **Missing.**
  - The spec sentence: "Every customer change still goes through an engineer. The speed came from the spec, not from removing the person." It turns 03's "Going spec-first was slower…" from a cost into a vindicated bet.
  - The card Theory should say "self-service understanding and requests" so the card and 07 agree. The résumé and llms.txt say "turns enterprise configuration from an internal service into a customer capability", which over-reaches the same way. Narrow it to "into something customers can read and request in their own words".
- **Cut (~400–500 words).**
  - Monaco ¶2 ("I'd been with the company for over 2 years…")
  - "Ideagen is an ambitious company…" down to its last two sentences
  - the "headspace of possibility" opener in 06
  - the MIT Media Lab sentence (it's a small, contested study in an otherwise first-hand section)
  - half of Reflection's "immerse myself in the discourse" paragraph

### Groom Lake: Refurbishing a Flagship. 7.5 → 8.0

- **The Theory finally matches the Outcome row.** Deals lost on UX are down, and records are faster (7 → 3 min in the beta).
- **Staff evidence is strong and specific.**
  - the frontline reversal on workspaces ("admins create the workspace for them, and workers simply use it")
  - coaching two reluctant designers into code within a month
  - "I fixed it and shipped it the same afternoon, with no handoff"
  - Praxis feeding into Nexus
- **Metric credibility.**
  - Fix the units (New issue 2).
  - "Among those who stayed, 49% used an AI feature… and the time… fell from 7 minutes to 3" makes it sound as though the 7 → 3 applies only to those who stayed. Section 03 says "In the beta". Pick one scope.
- **Missing.**
  - Scale (users, orgs).
  - The 9-designer Claude Code migration. It belongs in Reflection's coaching paragraph as one sentence: "I later moved the whole design team of 9 onto Claude Code." That's the most Principal-shaped fact you have, and it isn't on the site.

### Blackbird: Putting AI in the Field. 7.0 → 7.5

- **Strategy and trade-offs are the best in the set.** "That put the cost of change on the users best able to absorb it" is the clearest example, along with repositioning the change as a gain for ProcessMAP.
- **Metric hygiene is exemplary.** "With seven people and a fixed order (web first), these results show a direction, not proof."
- **The re-recorded intake is now right on safety.** Mazlan states the hazard rule ("hypochlorite… flush 15 minutes"), gives Immediate Actions, and only then asks for the photo, with the reason: "A photo will show me what's leaking."
- **What holds it back.**
  - the evacuation reel clip (New issue 1)
  - "Participants trusted Mazlan because…" (New issue 3)
  - its length (about 3,500 words)

### The three as a set

The arc reads cleanly: Builder invented the trust patterns, Groom Lake brought them to the web, and Blackbird took them into the field. Every study says so, and the claims now agree across card, sheet, llms.txt and résumé. The only differences are the 41%/17% format and the résumé's "incident capture fell from 7 minutes to 2", which is fine, although "in a 7-person pilot" already qualifies it. Length is still the shared cost: about 3,500–3,700 words each, against a skim of roughly 4 minutes per sheet. The Outcome rows carry that skim well.

---

## Ranked editing pass

| # | Edit | Effort |
|---|---|---|
| 1 | Remove `evacuation` from the Blackbird reel (`work.html:1006`) and its `data-label` | S |
| 2 | "41% of losses to 17% (3 of 18)" on the card, sheet and llms.txt | S |
| 3 | "Sole designer" on the Builder card Role; the Builder card Theory narrowed to "understanding and requests"; the same narrowing on the résumé and llms.txt | S |
| 4 | The "speed came from the spec" sentence in Builder 08 | S |
| 5 | Blackbird "Participants could see its reasoning:"; the Groom Lake 7 → 3 scope; Bio "alongside" Blackbird | S |
| 6 | The 26-day baseline window, the customer share of the 47, and n for the benchmark (if the data exists) | S |
| 7 | The 9-designer migration as one sentence in Groom Lake Reflection | S |
| 8 | Cut 400–500 Builder words (list above) | M |
| 9 | Crop the Builder clips to the decisive panel, trim to about 2 minutes in total, and make phone crops | M |
| 10 | Hygiene: stop the film autoplaying, uppercase reading labels, the prototype's Request Change string, the "Applied" badges in the ask clip | S–M |

---

## Positioning advice (only what changed)

- **Lead with `/work/mazlan-builder` for Anthropic, Cognition, Harvey and Microsoft.** It is now consistent end to end.
- **Groom Lake can now lead for Stripe and Google** once the units are fixed. Its Theory → Outcome logic is the tightest in the set.
- **Use the Blackbird intake fix as an answer, not just a correction.** "In a safety incident the agent's first job is harm reduction, not documentation; I changed the order so first aid comes before evidence." That is judgement about agent behaviour, and it's exactly what agent-native companies probe.
- **Keep the one-line credential as it was in round 5.** Don't strengthen it.

---

## Onsite plan (20 minutes, Builder by default)

- **0–2. Frame.** Builder came first, and its patterns went into the other two. Then the origin story, in the page's own words: "Figma designs and an early coded prototype engineering built from; I rebuilt what shipped."
- **2–5. Monaco and the bet.** "A sprawling configuration only experts can read is exactly what AI reads well."
- **5–8. Spec-first and its cost.** Spec clip, about 0:10–0:25. Say that it was slower and you chose it anyway.
- **8–11. Blast radius.** Risk clip: "You can correct the facts, but you can't wave off the risk."
- **11–15. Autonomy thresholds.** Hazard clip in full (20 s). Then the overruled story, then the trust clip's catch in Build as the backstop.
- **15–18. Impact.** 26 → 4 (a mean, n=47, with the baseline window), ~3 h → ~20 min with its n, Verdantix as worded. Close on "the speed came from the spec."
- **18–20. Reflection.** The AX patterns in Nexus and three product groups. Then what you'd change: earlier end-user testing, and the artifact-version miss.

**Groom Lake alternative (Stripe, Google):**
- Theory (2 min)
- Workspaces and the frontline reversal (4)
- Agentic triage (4)
- Praxis and the coaching story, plus the 9-designer migration (5)
- Filters (2)
- Impact with "17% (3 of 18)" (3)

**Questions to prepare:**
- "What's the baseline window for 26 days, and how many of the 47 requests were customer-originated?"
- "How many losses sit behind the 41%?"
- "How often does Mazlan's post-apply check catch something?"
- "You left Builder in June and it launched in October. Who designed through launch?"
- "Where's the self-service if every customer request goes to an engineer?" Answer: understanding and writing requests are the self-service; making changes waits on the thresholds.
- Don't drive Request Change live until `script.js:804` is fixed.

---

## This week

Must-do (only what could change a hiring decision), in order:

1. **Pull `evacuation` from the Blackbird reel** (`work.html:1006–1007`). **S, 2 minutes.** Evidence: `evacuation-light-sheet` shows the drawn route; Blackbird Reflection says navigation was cut.
2. **"41% of losses to 17% (3 of 18)"** on the card, the sheet's Outcome row, Impact and llms.txt. It makes the units comparable and matches the résumé. **S, 5 minutes.**
3. **The Builder card: "sole designer" in Role, and the Theory narrowed** to "self-service understanding and requests, without handing them risk". Make the same change to the résumé and llms.txt "customer capability" line. **S, 10 minutes.** Evidence: the card contradicts section 07.
4. **The "speed came from the spec" sentence** in Builder 08. **S, 5 minutes.** This is the cheapest Principal signal you have.
5. **Have the 26-day baseline window and the customer share of the 47 ready.** Put them on the page if you have them. **S.**

Can wait (after the first wave of applications):
- Blackbird "because"
- the Groom Lake 7 → 3 scope
- the Bio order
- the 9-designer migration on the site
- an agent-quality number
- cut 400–500 Builder words
- crop the clips and make phone crops
- the film's autoplay
- uppercase reading labels
- the prototype's Request Change string
- the "Applied" badges in the ask clip
- harmonising the Impact/Outcomes headings
- the résumé's "fell" wording

**Files referenced:**
- `/Users/brianstudwell/Projects/Portfolio 2026/work.html` (lines 1006–1007, 1119, 1222, 1323, 2398–2402; uppercase at 81, 89, 437, 441, 445, 477, 508, 540, 561)
- `/Users/brianstudwell/Projects/Portfolio 2026/llms.txt`
- `/Users/brianstudwell/Projects/Personal/Mazlan Builder Extended/script.js:804`
- `/private/tmp/claude-501/s/353375163766/scratchpad/review6/clips/evacuation-light-sheet.png`
- `/private/tmp/claude-501/s/353375163766/scratchpad/review6/clips/agentic-intake-sheet.png`
- `/private/tmp/claude-501/s/353375163766/scratchpad/review6/clips/mazlan-builder-ask-sheet.png`
- `/private/tmp/claude-501/s/353375163766/scratchpad/review6/shots/seg-mazlan-builder-desktop-10.png`
- `/private/tmp/claude-501/s/353375163766/scratchpad/review6/shots/seg-mazlan-builder-phone-12.png`
