# Design hiring managers panel, round 4 (11 Dec 2026)

## What we read and looked at

- **Text.** We read all three case studies in full, on desktop and checked against phone. We also read the Work page (with and without the notice), the cover, the Bio, llms.txt and the résumé PDF, which is unchanged.
- **Source.** We read the Builder card and sheet markup in `work.html` (1195–1235), `data-clips` (lines 837, 999, 1202), the film preload (2374), and `api/work.mjs` with `vercel.json`. We viewed all four cards in `images/og/`. We grepped the prototype source (`Mazlan Builder Extended` and `mazlan-risk`, last changed 10 Dec, 17:20).
- **Screenshots.** Work desktop and phone folds and `seg-work-desktop-03`. The Builder desktop fold and phone segments 02 and 27. Groom Lake desktop 14 and phone 01. Blackbird desktop 02.
- **Live checks.** A read-only `curl` of the og tags on `/work/mazlan-builder` and `/work/groom-lake`, of the og image URL, and of `/work/nonexistent`.
- **Not done.** We didn't re-watch the Builder contact sheets, because no clip changed since round 3 (the prototype source has no commits after 10 Dec). We edited nothing and ran no git commands.

---

## Round-over-round (our round 3 findings)

| # | Finding | Status | Evidence |
|---|---|---|---|
| 1 | Emily applies changes the copy says only Ideagen engineers can make | Not fixed | The hazard clip's aria-label still ends "so Emily applies it" (`work.html:1310`). The og card's badge reads "Emily Whitfield · Ideagen" (see New issue 1). |
| 2 | The trust clip applies straight to "the live module" | Not fixed | Clip unchanged. |
| 3 | No "these clips are from the prototype" line | Not fixed | The Status row still reads only "Beta in August, live with customers since October 2026". |
| 4 | The Spec's example credited to the wrong request | Not fixed | Still "dust inhalation question". The clip shows Toulouse and Querétaro. |
| 5 | "It wasn't feasible at the time" | Not fixed | Unchanged, still the last line of section 06. |
| 6 | Wichita ↔ the overruled analysis | Not fixed | Section 07 still ends "will have to evolve in turn". |
| 7 | Builder Outcome row with a method | **Partly** | The card now has three outcomes (`work.html:1211`). The sheet's facts template (1213–1220) still ends at STATUS, and no outcome gives n, period or method. |
| 8 | "Ounce", "40+ customers", "support requests" | **Fixed** | All three are gone from the card. |
| 9 | Card Team doesn't match the sheet | **Fixed** | Both now read "Director of Product, Director of Solutions Engineering, Application Engineers, SMEs". |
| 10 | Verdantix on the site | **Partly** | It's on the card, in llms.txt and on the résumé, but not in the sheet's Impact, and there's no citation anywhere. |
| 11 | Name the engineers who built it by role | Not fixed | The Team row lists the people who use Builder, not the dev team that "was building directly from my prototype". |
| 12 | One level target | **Fixed** | The Bio and both lines of llms.txt say "Staff or Principal". |
| 13 | The WIP notice | **Fixed** | `work-desktop-after-wip.txt`: "WIP notice shown: false". |
| 14 | Link previews | **Fixed** | Per-slug og tags are served live, with 1200×630 cards. Two nits are under New issue 2. |
| 15 | An identity line on the cover | **Partly** | The cover now opens "I'm Brian." but still gives no role or domain. |
| 16 | The film preloads in full | Not fixed | `work.html:2374`: `video.preload = 'auto'`. |
| 17 | No contact at the end of a sheet on phones | Not fixed | `seg-mazlan-builder-phone-27` ends on Reflection item 3. |
| 18 | The résumé | Not fixed | Byte-identical. The same page says "Managed 2 designers" and "Led a 3-designer team". There's no Swift. The Summary says "3 hours to 20 minutes" without the "~". |
| 19 | Groom Lake "Live" against "opt-in beta" | Not fixed | The sheet's STATUS, the split-flap's "LIVE" and llms.txt's "Status: live" all still say it. |
| 20 | Nexus timing told two ways | **Fixed** | Impact now reads "adopted by four other products right away and became the foundation for Nexus", which agrees with Praxis's "over the following months". |
| 21 | 2 against 3 designers | Not fixed | The résumé and llms.txt's Experience bullet still say "Led a 3-designer team". |
| 22 | Blackbird intake photo before first aid, the cut route in the film, the "High confidence" poster | Not fixed | Clips unchanged. |
| 23 | `mazlan-actions` in the Work page's clips | Not fixed | `work.html:999`. |
| 24 | JTBD "TBC", "complete set" | Not fixed | `seg-blackbird-desktop-02`. The image also has a spell-checker squiggle under "at the moment" baked into it. |
| 25 | Four names for the app | Partly (no change) | The hero caption still says "NextGen EHS Mobile app". |
| 26 | Caption fixes and CSS uppercase | Not fixed | Still 9 `text-transform: uppercase` rules. |
| 27 | "Pilot" with no n on the card | Not fixed | The card still says "In a pilot…". |
| 28 | Blackbird phone device about 85 px wide | Not fixed | — |
| 29 | Crop and trim the Builder clips | Not fixed | — |
| 30 | "Suggested" on every choice, including "Accept the risk" | Not fixed | — |
| 31 | Principal evidence: how-we-measured, an agent-error rate, the 9-designer migration, a scale line | Not fixed | The migration is still only on the résumé and in llms.txt. |
| 32 | Groom Lake duplicate pull quotes; the MIT Media Lab citation | Not fixed | — |
| 33 | Section rail cut off at 1440×900 | Not fixed, **and wider** | `seg-groom-lake-desktop-14`: Groom Lake's rail now stops at 05 FILTERS, so 06 and 07 don't show. Blackbird's stops at 05. |
| 34 | "Artefacts" against "Artifacts" | Not fixed | One occurrence left in `work.html`. |
| 35 | Cut about 400 words from Builder | Not fixed | — |

**Tally: 6 fixed, 4 partly, 25 not fixed, 0 regressed (of 35).**

The six fixes are all on the Work page card and in the outward-facing metadata. That was the right thing to do first, because it's what recruiters see. But **none of the five Builder sentences from round 3's Tier 1 was made.** They were the cheapest high-value items on our list, about an hour of typing between them.

---

## New issues introduced by the changes

1. **The Builder link-preview card carries both unresolved round 3 problems to every share** (`images/og/mazlan-builder.png`).
   - The chat reads "when should the notification to **787 Programme Quality** fire?" A 787 is a Boeing aircraft, and the prototype's `script.js:174` still says outright that it's "a Boeing" address.
   - The bottom-left badge reads "**Emily Whitfield · Ideagen**".
   - On LinkedIn this is the first frame a hiring manager sees. Crop the card to the requirements panel, or use the dependency-map poster frame, which has neither. **S.**
2. **Preview plumbing.**
   - The og images point to `https://brianwstudwell.com/images/og/…`, which answers with a **308** redirect to www. Most unfurlers follow it, but a cold LinkedIn or Slack fetch is where redirects bite. Set `SITE` in `api/work.mjs` to the www host. **S.**
   - `/work/nonexistent` still returns 200.
   - The Groom Lake card cuts its chat title at the left edge ("ine break exposure, Area 3"). **S.**
3. **Groom Lake now has two Theories.**
   - The card's ends "we would outpace the competition", which no outcome measures.
   - llms.txt's ends "win those deals back without making loyal users relearn it", which is better and is borne out by Filters.
   - Pick one; see the critique. **S.**
4. **Builder's Theory promises more than shipped.** "We could hand them self-service without handing them risk." The copy says every customer works in Request Change "whatever the risk". What customers got was self-service *learning* and self-written *requests*. Narrow the Theory, or add a measure of customer-originated requests. **S.**
5. **The card dropped Builder's best attribution fact.** The card says "Lead Designer"; only the sheet says "sole designer on the project". "Sole designer" is the cleanest individual-contribution signal in the portfolio, so put it on the card. **S.**
6. **Builder's When reads "February–June 2026", with launch in October.** That invites the question: "Who designed it through beta and launch?" Change it to "February–June 2026 (design), launched October", or say what you did through the launch. **S.**
7. **The Groom Lake card's "Time to get a record into the system fell from 7 minutes to 3" drops "in the beta" and "among those who stayed".** Blackbird's pilot also has a 7-minute baseline ("their current web tool"). Two separate 7s in two studies invite "is that the same 7?" Qualify the Groom Lake line, and name the baseline in Blackbird. **S.**
8. **Small ones.**
   - "By **man-hours** spent" on the Builder card; the sheet says "staff's hours".
   - The Bio says "Mazlan Builder, then … Groom Lake, then Blackbird", but Blackbird says the two ran side by side from August.
   - The résumé's Blackbird bullet ("Integrated with EHSQ Enterprise … including offline") reads as shipped, while the site says it was "paused".
   - All **S**.

---

## Score movement

| | Round 3 | Round 4 | Why |
|---|---|---|---|
| Level read | Strong Staff; Builder "Principal-shaped" | **Same** | Nothing on the Principal list (method, agent-error rate, the migration on the site, the five Builder sentences) moved. |
| Mazlan Builder | 8.0 | **8.0** | The card is much better: 26 → 4 leads, Verdantix is in, the unbacked claims are out. But the sheet, which is what we score, is unchanged, and the og card now broadcasts the persona problem. The five sentences would take it to 8.5. |
| Groom Lake | 7.5 | **7.5** | The new Theory is the best single copy change this round. Every evidence gap still stands: Live against beta, no deal counts, the SUS method, survivorship. |
| Blackbird | 7.0 | **7.0** | "I led Blackbird alongside Groom Lake for the next four months" is a real scope signal. Nothing on screen changed. |

---

## Verdict

**Strong Staff, and Principal at enterprise-AI companies under about 1,000 people. Unchanged.**

**"Lead Designer" doesn't read as a step down to this panel.** The résumé, the Bio and llms.txt all say "Staff Product Designer". "Lead Designer" sits under ROLE, so it reads as a project role, not a rung. "Led 2 designers" next to it on Groom Lake reinforces that.

The one place it costs anything is Builder. There "Lead Designer" with no "sole designer" on the card makes a reader wonder whom you led. Fix the card (New issue 5) and leave the label alone.

---

## Today's list (in order)

1. **The five Builder sentences. S, about 1 hour.** All five are unchanged in the sheet text. The trust and hazard clips contradict section 07 for every reader who watches.
   - The line: "The clips are from my working prototype, which engineering built from. Shipped in October: … Still prototype: …"
   - A lead-in before the trust and hazard clips: "Below, Make Change as Ideagen engineers use it; customers work in Request Change." Also change the hazard aria-label's "so Emily applies it".
   - The Spec example: credit it to "Extend critical safety item capture to Toulouse and Querétaro".
   - "Wasn't feasible": narrow it to "general confidence in its own answers. Checking a user's claim against the configuration, as in the risk clip below, did make it."
   - Wichita: "The Wichita miss in the clip above is the kind of thing the rougher estimate lets through. Mazlan's post-apply check is the backstop until the fuller analysis is built."
2. **The Builder sheet's Outcome row, with its source and method. S.**
   - **Evidence.** The facts template, `work.html:1213–1220`, has no Outcome. Verdantix appears on the card only.
   - **What to add.** Put the card's three lines into the sheet. Add one method line to Impact, e.g. "26 → 4 days: mean over N requests, Oct–Dec, against the 12 months before; ~3 h → ~20 min: N benchmark tasks, research team." Name the report: "Verdantix, Green Quadrant: EHS Software 2026". Settle on one verb: the card says "Named by", the résumé "highlighted".
   - **Before anyone asks, check whether Verdantix named Builder or the platform's natural-language configuration.** The wording has to survive a reader who has the report.
3. **The résumé, and llms.txt with it. M, 1–2 hours.**
   - **Evidence.** Byte-identical for three rounds. "Managed 2 designers" and "Led a 3-designer team" sit on the same page.
   - **The résumé.** Name the three projects. Give one metric each: 41% → 17%, 26 → 4 days, and "7-person study: 7 → 2 min". Change to "Led 2 designers", add Swift, and put the "~" back in the Summary. Use one name for the award (Bio "New Product Award", résumé and llms "Product of the Year"). Make Blackbird "prototyped and piloted", not "integrated".
   - **llms.txt.** Make the same "Led 2" and award fixes, and remove the Groom Lake prototype link, which contradicts your 11 Dec removal.
4. **Clean the Builder link-preview card and its URL. S.** New issues 1 and 2. That card is now the most-shared image of your work, and it shows the Boeing marker and the "Emily · Ideagen" badge.
5. **The claims-match pass. S, about 45 minutes.**
   - Groom Lake STATUS "Live" becomes "Opt-in beta, live since October", on the sheet, in llms.txt and, if you'll allow it, on the split-flap.
   - Add "in the beta" to the Groom Lake card's 7 → 3.
   - Blackbird's card "In a pilot" becomes "In a 7-person study".
   - Use one Groom Lake Theory.
   - Narrow Builder's Theory.
   - Change "man-hours" to "hours".
   - While you're in `work.html`, change `preload = 'auto'` to `'metadata'` at line 2374 and drop `mazlan-actions` at line 999. Both are one line.

That's about 4–5 hours, all S except the résumé.

---

## Per-company reads (each one panelist's read of widely known practice)

- **Anthropic: flat.** Verdantix helps a little. But "who can press Apply" is still open, and the og card now puts "Emily · Ideagen" in the preview. Today's item 1 is the whole ask.
- **Harvey: slightly up.** An independent analyst naming the tool is the kind of external validation a legal-AI buyer trusts. It needs a citation.
- **Microsoft: up.** 26 → 4 now leads the card, which is the admin-Copilot outcome this reader wanted. Next ask: the method line.
- **Stripe: flat.** The Builder card's claims now agree across surfaces. But Stripe's process reads the résumé closely, and it still says "3-designer team" next to "2 designers", and Groom Lake still says "Live".
- **Google: flat.** "Lead Designer" is neutral here. Still no scale line or decision rights.
- **Ramp: up.** "Change requests reach UAT in 4 days on average, down from 26" leading the card is exactly round 3's ask. Next: "on average" over how many requests? A median would be stronger.
- **Linear: slightly up on craft.** The phone Work page reads well: 12.5vw titles, the board and Menu key at one height (`work-phone-fold`). It's flat on length: Builder is still about 3,700 words.
- **Apple, ElevenLabs, Cognition: flat.** Nothing they weigh changed.
- **SpaceX: flat.** The photo-before-first-aid intake still autoplays.

---

## Case-study critique

### Groom Lake: Refurbishing a Flagship. 7.5 → 7.5

**The rewritten Theory is the best change this round, and it's half done.**

"We weren't losing deals on capability. We were losing in the demo." This is a diagnosis, not an aspiration. It is falsifiable, and Impact tests it directly: "We set out to stop losing deals in the demo … 41% of losses … to 17%." That is now the tightest Problem → Theory → Outcome loop on the site.

Three things to fix:

1. **"Buyers would come back" is inexact.** Lost buyers didn't come back; you stopped losing new ones. Write "we'd stop losing deals in the room".
2. **"If we applied AI where it saved real work, we would outpace the competition" is unmeasured and generic.** Tie it to what you measured: "If we put AI where it saved real work, people would get records in faster", which pays off in 7 → 3. llms.txt's ending, "without making loyal users relearn it", is better still, because Filters proves it.
3. **"Look and feel as impressive" could read as cosmetic to a Staff panel.** The Intro's second objective carries the substance (the agentic layer), so let the Theory keep both halves.

**Metric credibility.** The 41% → 17% is a *share of losses*. It can fall because other loss reasons rose, and sales reps choose the reason codes. Give counts ("n of N lost deals, Sept–Nov against the prior six months") and you remove the obvious follow-up. Survivorship ("Among those who stayed") and "about 50" SUS participants are unchanged.

**What to cut.** The three duplicated pull quotes.

### Blackbird: Putting AI in the Field. 7.0 → 7.0

**Up.** "I led Blackbird alongside Groom Lake for the next four months, through Groom Lake's design and then its build" turns a timeline question into a scope claim. It's two flagship efforts at once, and that is Staff-shaped.

**Unchanged.**
- The intake still asks for a photo before first aid, and it autoplays for every visitor.
- The film still shows the cut muster route.
- The JTBD image still says "TBC", and has a spell-check squiggle baked in.
- The card still says "pilot" with no n.
- The phone device is still small.

The round 2 "Blackbird afternoon" list still stands between it and an 8.

### Mazlan Builder: Safely Speeding up Configuration. 8.0 → 8.0

**The new facts are sound, as far as the page goes.**
- The card's three outcomes are the right three: speed, effort and external validation.
- The Team row now names the Solutions Engineering partnership.
- February–June makes the 2026 order coherent: Builder, then Groom Lake ("patterns I'd first designed for Mazlan Builder"), then Blackbird.

**But the sheet itself didn't move.** All five round 3 fixes are absent, there's no Outcome in the sheet's facts, and Verdantix isn't in Impact.

**The Principal sentence you're missing.** The 26 → 4 days was achieved *while every customer change still went through an engineer*. So the speed came from the spec, not from removing the human. That vindicates your spec-first call in section 03 ("Going spec-first was slower…") with data. Say it in Impact, in one sentence. It's the most persuasive line available to you, and it also answers New issue 4.

**What to cut.** About 400 words, as in round 3: Monaco's second paragraph, the "headspace of possibility" opener, the six bullets the trust clip shows, and the "reading the discourse" paragraph.

### The three as a set

- **Structure is unchanged.** Builder still lacks the Outcome row in its sheet, and the outcome sections are still called "Impact", "Outcomes" and "Impact". Builder is the longest study and also the one with the most visual proof.
- **Which to send first.** For AI companies, Builder leads. For Stripe and Google, Groom Lake leads once its deal counts are on the page.

---

## Ranked editing pass

| # | Edit | Effort |
|---|---|---|
| 1 | The five Builder sentences (Today 1) | S |
| 2 | Builder sheet Outcome row, method line, Verdantix citation, the "speed came from the spec" sentence | S |
| 3 | Résumé and llms.txt (Today 3) | M |
| 4 | og card crop; www image host; 404 for unknown slugs | S |
| 5 | Claims-match pass (Today 5), plus preload and `mazlan-actions` | S |
| 6 | Groom Lake Theory tightened and synced; deal counts with 41% → 17% | S |
| 7 | "Sole designer" on the Builder card; "(design), launched October" | S |
| 8 | Contact line at the end of each sheet | S |
| 9 | Cut about 400 Builder words; cut Groom Lake's three duplicate pull quotes; swap the MIT citation | S |
| 10 | Principal evidence on the site: the 9-designer migration in Groom Lake's Reflection; one agent-error figure (Builder incident reports since October) | S–M |
| 11 | Blackbird: swap the intake poster now; re-record the intake and re-cut the route later; replace the JTBD image | S, then M |
| 12 | Re-record the Builder clips in one pass: Priya applies; Build, not live; a fictional OEM; no upsell; the stepper advances; crop; trim to about 2 min | M–L |
| 13 | Uppercase CSS, captions, section-rail overflow (now Groom Lake too) | S–M |

---

## Positioning advice (only what changed)

- **The level target is settled and consistent. Leave it.**
- **Keep "Lead Designer".** Add "sole designer" to Builder's card.
- **Lead outreach with /work/mazlan-builder, but only once today's items 1 and 4 are done.** Until then, the preview card shows the persona contradiction to every reader.
- **The Builder headline credential is now complete:** "I designed the gates for an agent that changes regulated production systems. It's live, change requests reach UAT in 4 days instead of 26, and an analyst named it." Don't let the clips overclaim past that.

---

## Onsite (changes to round 3's 20-minute Builder plan only)

- **Minutes 17–19 (Impact).** The slide now carries three lines: 26 → 4 days with n and period, ~3 h → ~20 min with n, and Verdantix with the report's name. Add the line "the speed came from the spec, not from removing the engineer". It ties the result back to minute 4's spec-first decision, which is the narrative arc a Principal panel looks for.
- **Minutes 0–2.** Open with "Builder was the first of three; its patterns went into the next two." The new dates make that true and short.
- **New questions to prepare for:**
  - "Did Verdantix evaluate Builder, or the platform?"
  - "Mean or median, and over how many requests?"
  - "You ended in June and it launched in October. Who designed the launch?"
  - "Your Theory says self-service, but every customer request goes to an engineer. Where's the self-service?" A good answer: learning and request-writing are the self-service, and making changes waits on the thresholds.
- **Groom Lake alternative (Stripe, Google).** Theory, 2 min. Workspaces and the frontline reversal, 4. Agentic triage, 4. Praxis and the coaching story, 5. Filters, 2. Impact with deal counts, 3. Present it only once the counts exist.
