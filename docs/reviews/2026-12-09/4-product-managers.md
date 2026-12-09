# Product manager panel, round 2 (9 Dec 2026)

**What I looked at.** I read the round-1 synthesis and our round-1 report (`docs/reviews/2026-12-08/README.md`, `4-product-managers.md`), and all of today's captured text: the three sheets, the Work page, the cover, the Bio and llms.txt. I read the résumé PDF too. I diffed today's captures against round 1's (`scratchpad/review/text/` against `review2/text/`) with a plain file diff; I did not run git. That diff is the basis for every "Not fixed" below. The only text changes are in Blackbird (the Intro's ask line, one sentence in The Map, and the captions), the cover line, the meta descriptions and the llms.txt summary. The Groom Lake, Mazlan Builder, Work page and Bio text is word for word the same as round 1's.

Screenshots I looked at: the cover, Work, Groom Lake and Blackbird desktop folds; the Blackbird and Builder phone folds; seg-blackbird-desktop-02, -03, -06 and -11; seg-blackbird-phone-17; seg-work-desktop-02 and -03. I also looked at the poster images in the repo, the film frame at 0:19 captured today (`film-19.png`), and contact sheets I pulled with ffmpeg from the new clips (agentic-intake, mazlan-recovery, offline-intake). Those are in `/private/tmp/claude-501/s/423568886051/scratchpad/pm2/`. I edited no project file and did not fetch the live site.

---

## 1. Round over round

| # | Round-1 finding (PM panel) | Status | Evidence |
|---|---|---|---|
| A | **Blackbird contradiction 1:** the `mazlan-actions` poster shows Mazlan offline asking for a photo after an eye splash | **Partly fixed** | The sheet's offline story is now correct. The new `offline-intake` clip says "I Can't Read Photos Offline… I'll read it as soon as you're back online", then shows the saved, waiting and synced states. But `mazlan-actions` (both the light and dark posters are unchanged) is still in the Work card's phone reel (`work.html:947`, `data-clips="… mazlan-actions …"`). The same problem also moved online: in the new `agentic-intake` clip a worker says "he's been sprayed… face too… need to get him to the eyewash", and Mazlan's first visible reply is "I need to see it… A photo will show me what's leaking." The immediate actions (decontaminate, flush 15 minutes) appear only after the photo. The flush rule is in the collapsed reasoning trace, not on screen. That breaks the sheet's own rule 1, "Safety first". |
| B | **Blackbird contradiction 2:** the hero film draws a turn-by-turn route that the Reflection says was cut | **Not fixed** | The film was re-encoded today, and its frame at 0:19 still draws a route on the floor plan with "52 m · about 1 min · then to muster point B". The card below it says "Muster Point A", so the frame also disagrees with itself. The new caption ("Highlights from the NextGen EHS Mobile app.") doesn't mark it as a concept. |
| 1 | Headline metrics lack n, a time window and a denominator | Not fixed | Text unchanged |
| 2 | The cards claim more than the sheets ("into the system", "ounce of capability", "Live", card-only metrics) | Not fixed | Work card and masthead unchanged. The split-flap board still reads "GROOM LAKE … LIVE" and "MAZLAN BUILDER … LIVE" (seg-work-desktop-03, work-desktop-fold). |
| 3 | No agent-quality metric | Not fixed, but failure handling is now *shown* | The new `mazlan-recovery` clip is the best failure-handling evidence in the portfolio (see section 6). There is still no rate of anything. |
| 4 | Survivorship bias in the beta metrics | Not fixed | "Among those who stayed, sessions per week rose 20%" is unchanged |
| 5 | Builder has no Outcome row in its masthead; 26 days to 4 and Verdantix are not on its card | Not fixed | mazlan-builder-phone-fold shows no Outcome row. The card is unchanged (seg-work-desktop-03). |
| 6 | Problems aren't sized | Not fixed | — |
| 7 | Decision rights are blurred | Not fixed | "I mediated the discussion, made the call" and "I decided that Enterprise's workflow model would be the standard" are both still there |
| 8 | Calendar strain: Praxis to Nexus "over the following months" | Not fixed | Unchanged. llms.txt still says "later became". |
| 9 | Causal trust line | Not fixed | "Workers trusted Mazlan because they could see its reasoning" is verbatim |
| 10 | Weak over-reliance citation | Not fixed | The MIT Media Lab line is unchanged |
| 11 | Figures shifted between drafts; keep a sources sheet | Unknown | Nothing on the site shows it either way |
| 12 | Length hides the decisions | Not fixed | Blackbird is longer: the desktop scroll height went from 12,282 to 15,422px, almost all of it media |
| — | PM partnership invisible (Groom Lake and Blackbird) | **Partly fixed (Blackbird only)** | The Map now says "we worked with the PMs from each product to map a complete set of Jobs to be Done". Groom Lake is unchanged. |
| — | Blackbird card leads with outputs (133 jobs, 30+ journeys) | Not fixed | Card unchanged |
| — | Add "(7-person study)" wherever pilot numbers appear | Not fixed | The Work card and masthead still say only "In a pilot" / "In the pilot" |
| — | Résumé drops the ~ on 3 h to 20 min | Partly fixed | The Ideagen bullet has "~3 hours to ~20 minutes", but the Summary still says "from 3 hours to 20 minutes" |
| — | 9-person Claude Code move absent from the site | Not fixed | It is still only on the résumé and in llms.txt |

**Score movement.**
- **Claims rated At risk:** 10 of 37 in round 1. Today all 10 are still At risk, and 3 new At-risk items came in with the Blackbird changes, so it is **13 of 41**.
- **Visuals that contradict the text:** 2 in round 1. Today it is still 2, but they have shifted. One is new (photo before first aid, online), one is unchanged (the film's route), and the old offline poster lingers in the Work reel.
- **Panel verdict:** unchanged in substance. The product thinking is still the best we see. The evidence layer hasn't moved, because this round's work was visual.

**The new cover line** ("Agents do the work. People own the outcome. I design the space in between.") is a better three-second read than round 1's. It names the accountability boundary, which is exactly what his best work is about, and it is close to the hiring managers' suggested reframe. Two cautions:
1. **"Agents do the work" overstates his own evidence.** In Builder the agent "wouldn't be allowed to change anything"; its only output was a spec. In Groom Lake, "AI assists when called on, and defers otherwise", and 49% of beta users touched AI in a given week. A sharp PM will quote his case studies back at him. In the interview, the line should open on the question "when should the agent *not* do the work?", because that is his real answer.
2. **The domain signal is gone from the cover.** Round 1's "high-stakes, regulated industries" was the differentiator every panel praised. It now survives only in the Bio. Keep the line, and add a quiet second line or an identity line under it, for example "Staff Product Designer · enterprise safety and compliance software", which also covers synthesis Tier 1 #8.

---

## 2. New issues introduced by the changes

1. **The Intro's ask line inverts the idiom.** "The sum is greater than the whole of its parts" (`work.html:971`) is backwards: the saying is "the whole is greater than the sum of its parts". As written it says nothing. It is also the only ask in the Blackbird sheet that isn't a question; every other section has one. The old line ("Why build one new app instead of fixing three that exist?") was the better PM question, because it is the build-or-fix trade-off the section should answer. Restore it, or use "The whole is greater than the sum of its parts." Effort: S.
2. **A new "complete" claim.** "…to map a **complete** set of Jobs to be Done" sits just above a JTBD image whose "Current solution" row reads "TBC — to confirm before final submission". The Reflection then says "we relied heavily on our own knowledge and customer proxies… Some journeys didn't survive contact with reality." Cut "complete", or say "a full inventory of jobs, which we later tested with users". Effort: S.
3. **The JTBD image is a working document, with an editor's squiggle on it.** "at the moment" carries a blue dotted grammar underline (seg-blackbird-desktop-02). It is also the kind of process artefact his own rule says the visuals shouldn't be. Either re-export it clean (no squiggle, no "TBC"), or treat it as an exception to his rule on purpose. Effort: S.
4. **First aid comes after the photo request** in the new intake clip (finding A above). In a safety product this is the most expensive visual on the site. Re-cut the clip so the first visible turn is "Get him to the eyewash now, flush for 15 minutes", followed by "When you can, a photo will help me identify the substance." Effort: M.
5. **The recovery clip shows Mazlan giving a wrong chemical-handling instruction** ("Neutralise Before Absorbing: spread soda ash…", taken from out-of-date drawings). It is a brave and honest example, and the retraction is well designed. But it makes round 1's question 7 ("where do immediate safety steps come from, and who's liable?") unavoidable. Add one sentence of policy: what sources immediate actions may cite (the customer's SOPs and safety data sheets on file), and what Mazlan won't recommend before a substance is confirmed. No new data is needed. Effort: S.
6. **A "High confidence" chip** appears on "Report an incident" in the intake clip. Builder's text argues against confidence scores ("Scores are easy to ignore or doubt") and says "the agent's confidence never decides". Explain what the label means and what produces it, or swap it for the cited reason. Effort: S.
7. **"NextGen EHS Mobile app"** (the hero caption) is a third name for the product. Elsewhere it is "Blackbird" and "the new Ideagen EHS mobile app". Pick one. Effort: S.
8. **Caption wording.** "Blackbird's Home, Profile, and New Screens" is in Title Case, against his sentence-case rule. "AI should own its mistakes." is a principle, not a description of what the clip shows. Try "Mazlan withdraws bad spill advice, corrects the record and reports its mistake." Also, the CSS uppercases every caption (`work.html:459, 491`), against his standing no-caps rule. Effort: S.
9. **All new clip posters are the same Home screen** (agentic-intake, mazlan-recovery and offline-intake posters are identical), and the clips have `preload="none"`. A reader who scrolls past without playing sees no trust UI at all. Use a telling frame as each poster, such as the provenance chips, the withdrawn advice or the "Saved on This Phone" state. Effort: S.
10. **Check the before screenshots for real data.** The ProcessMAP home shows module names such as "Recebimento – ON MI" and "zzDUP-SM I-054 Rev 1", and the Workforce Safety home shows a named person with a photo and an ID. The settled call says these are test data. Just confirm it holds for these new images.

---

## 3. Panel verdict

The product judgement is still the best we see in a design portfolio, and Blackbird's new clips moved failure handling from description to demonstration. The recovery flow (withdraw, explain, offer a person, report without the worker's name, site or location) is what an AI-company PM wants to watch. But none of round 1's metric fixes shipped. Two new safety-ordering and wording problems arrived with the visuals, so the claims audit is slightly worse than yesterday (13 of 41 At risk, against 10 of 37). The fastest path to "strong yes" is still about two hours of honest sourcing language, and none of it needs data he doesn't have.

---

## 4. Per-company reads

Each read is our view, based on widely known product and hiring culture, not inside knowledge.

- **Stripe:** unchanged. They will still go straight to the 41%/17% denominators. A sentence giving the window and source, with "counts are small", would satisfy most Stripe readers more than silence does.
- **Anthropic:** up slightly. The recovery clip shows calibrated humility in the product itself, which they value. The "High confidence" chip and the photo-before-first-aid ordering would be their first two questions. The evaluation gap is unchanged.
- **Google:** unchanged. Study design and launch metrics still unstated.
- **Microsoft:** unchanged. Governance questions (who can switch on Make Change) remain.
- **SpaceX:** mixed. The offline clip (no photo interpretation, queued sync, then "Mazlan reads the photo" on reconnect) is exactly the honest-degradation story they like. The intake clip's ordering after an injury would worry them more than anything else on the site.
- **Harvey:** up slightly. Per-field provenance ("Your photo · Unconfirmed", "Suggested by Mazlan", "From your answer") is the citation pattern they care about. They will still ask how often details were invented.
- **Ramp:** unchanged. 26 days to 4 is still buried, not on the card.
- **Apple:** up. At last there are portrait phone frames on the film's stage, and the before/after of three home screens. The redaction shown in the report ("Left out: your name, the site, the location") answers part of round 1's privacy question.
- **Linear:** down slightly. Blackbird got longer, and the Intro's first line is now a muddled idiom.
- **Cognition:** unchanged. The autonomy gates are still the hook.
- **ElevenLabs:** up slightly. Voice-first intake is now shown, with transcripts and "Voice · 0:16". The recovery clip is a correction, though not a mishearing. Misheard dictation is still listed as not hardened.

---

## 5. Claims audit

Ratings: Solid / Needs context / At risk. The R1 column is round 1's rating. "Unch." means the text is unchanged.

| # | Claim | Where | R1 | R2 | Note and honest fix |
|---|---|---|---|---|---|
| 1 | UX-flagged losses 41% to 17% | Card, masthead, Impact, llms | At risk | **At risk** | Unch. With percentages only: "Share of lost deals where Sales recorded UX as a reason: 41% in the six months before late August, 17% in the roughly three months since. It's a small, early sample, and we can't yet say whether win rate moved." That moves it to Needs context with no new data; add counts if he gets them. |
| 2 | SUS 52 to 70, about 50 people | Card, Impact | Needs ctx | Needs ctx | Unch. He didn't design the study, so attribute it and add only what the researcher can confirm: "In a study designed and run by our UX researcher (about 50 participants, old UI against the redesigned prototype)…" Don't add more design detail than he can stand behind. |
| 3 | "Time to get a record into the system" 7 to 3 | Work card, llms | At risk | **At risk** | Unch. Copy the sheet's wording: "first save or submit, beta users". |
| 4 | 26 customer orgs in the beta | Impact | Needs ctx | Needs ctx | Unch. |
| 5 | 82% stayed at least a week | Impact, llms | Needs ctx | Needs ctx | Unch. |
| 6 | Sessions per week +20% among those who stayed | Impact | At risk | **At risk** | Unch. Cut it, or label it "(survivors only)". |
| 7 | 49% used AI in a week | Impact | Needs ctx | Needs ctx | Unch. Present it as support for "AI assists when called on". |
| 8 | Status "Live" | Masthead, llms, split-flap | At risk | **At risk** | Unch. The board repeats "LIVE". Use "Opt-in beta, 26 orgs, since mid-October". |
| 9 | Filters 27 s to 14 s; CES 2 to 4; n=10 | Filters, Impact, llms | Needs ctx | Needs ctx | Unch. Ask the researcher for the scale and whether these are means or medians. |
| 10 | Nine minor WCAG items | Praxis, Impact, llms | Needs ctx | Needs ctx | Unch. |
| 11 | Praxis to Nexus "over the following months" | Praxis, Impact, llms | At risk | **At risk** | Unch. Give the month. |
| 12 | Managers enthusiastic, frontline workers not | Workspaces | Needs ctx | Needs ctx | Unch. |
| 13 | Sales-leader quote; "dozens or hundreds of workflows" | Impact, Agentic | Solid | Solid | — |
| 14 | 2 minutes against 7 | Card, masthead, Pilot, Outcomes | Needs ctx | Needs ctx | Unch. Add "(7-person moderated study)" on the card and masthead. Note that Groom Lake also has a 7-minute baseline for a different measure. |
| 15 | 52% more optional fields | Card, Pilot | Needs ctx | Needs ctx | Unch. |
| 16 | 2 media files against 0 | Pilot | Needs ctx | Needs ctx | Unch. |
| 17 | Ease of use 8.5 against 5.7 | Card, Pilot | Needs ctx | Needs ctx | Unch. |
| 18 | Trust 2 to 3.9, "trusted Mazlan *because*…" | Field Agents, Outcomes | At risk | **At risk** | Unch. "Participants pointed to the reasoning in debriefs", or drop "because". |
| 19 | 5 of 7 confident; 4 of 7 would work this way | Field Agents | Solid | Solid | — |
| 20 | Every participant improved on every measure | Pilot | Solid if verified | Solid if verified | — |
| 21 | 133 jobs; 30+ journeys; sign-off | Card, Map | Solid, wrong slot | Solid, wrong slot | Unch. on the card. |
| 22 | "There are 100 workflows in the system" | Field Agents | Needs ctx | Needs ctx | Unch. |
| 23 | "Competitors were investing heavily in mobile" | Intro | Needs ctx | Needs ctx | Unch. |
| 24 | "No going back" (facility manager) | Field Agents | Needs ctx | Needs ctx | Unch. |
| 25 | ~3 h to ~20 min, "without losing an ounce" | Card, Impact, llms, résumé | At risk | **At risk** | Unch. Cut "ounce". Add the ~ to the résumé Summary. Add "including spec review", if true. |
| 26 | Request to UAT, 26 days to 4 | Impact | At risk | **At risk** | Unch. Not on the card. |
| 27 | 40+ customers live | Card, llms | At risk | **At risk** | Unch. Not in the sheet. |
| 28 | Support requests declining week over week | Card, llms | At risk | **At risk** | Unch. |
| 29 | Configuration the largest work by staff hours | Card, Intro | Needs ctx | Needs ctx | Unch. |
| 30 | Simple change "could take weeks or months" | Monaco | Needs ctx | Needs ctx | Unch. |
| 31 | AX patterns adopted across groups and Nexus | Intro, Impact | Solid | Solid | — |
| 32 | MIT Media Lab study | 06 | Needs ctx | Needs ctx | Unch. |
| 33 | Verdantix: one of two NL config tools among 23 vendors | Résumé, llms | Solid, add | Solid, add | Still not in the case study. |
| 34 | DevonWay ARR $6M to $18M; engagement +35% | Résumé, llms, Bio ("tripled") | Needs ctx | Needs ctx | Unch. |
| 35 | Moved the design team of 9 to Claude Code | Résumé, llms | Needs ctx | Needs ctx | Unch. Not on the site. |
| 36 | Verdantix Specialist to Leader | Résumé, llms, Bio | Solid | Solid | — |
| 37 | Figures consistent with the source | Process | Needs conf. | Needs conf. | — |
| **38** | **New:** "a *complete* set of Jobs to be Done" | The Map | — | **At risk** | The TBC in the image and the Reflection's admissions undercut it. Cut "complete". |
| **39** | **New:** the intake clip asks for a photo before first aid after an injury | Field Agents clip | — | **At risk** | Contradicts "Safety first". Re-cut. |
| **40** | **New to this audit:** the hero film shows the cut turn-by-turn route ("then to muster point B" beside "Muster Point A") | Hero film | (synthesis) | **At risk** | Caption it as a cut concept, or re-cut that beat to the rough-location view. |
| **41** | **New:** "High confidence" label on the workflow pick | Field Agents clip | — | Needs ctx | Say what it is, or replace it with the cited reason. |

Not rated as claims, but checked: the redaction shown in the recovery report matches the text ("sensitive data kept private to the customer"), and the offline clip matches the Offline text exactly. Both are now Solid as depicted behaviour.

**Totals:** 13 of 41 At risk (round 1: 10 of 37). Nine of the 13 can be fixed with wording alone. Two need a re-cut (#39, #40). Two need a fact he either has or can get from Sales (#11, the Nexus month; #28, a number for support requests).

---

## 6. Product-thinking critique by case study

**Blackbird (the only record that changed).**
- **Problem framing got weaker at the top.** The old ask posed a real decision: build one app or fix three. The new line is a slogan, and an inverted one. The section beneath still argues build-not-fix, so restore the question.
- **Partnership got better.** "We worked with the PMs from each product" finally puts the 6 PMs in the story. Next, one clause on what the VP held against what he held ("The VP and I set the vision; I recommended the workflow standard and the three PM leads agreed", if that's what happened) would end the decision-rights question. It needs no data.
- **Theory to outcome.** The Theory is "better data from frontline workers". The new clips make the mechanism visible: per-field provenance, "Unconfirmed" on photo-derived facts, "From your answer" after a correction. That is now the strongest theory-to-evidence link in the portfolio, stronger than the pilot numbers. Say so in the text: "every field shows where it came from" plus the clip is the proof of "better data".
- **AI strategy and failure handling.** The recovery clip is a genuine upgrade. It shows retraction ("Don't Use the Soda Ash… Stop, if you've started"), a causal explanation ("I trusted out-of-date drawings over the worker's description"), a choice of human escalation (the shift supervisor by radio, or Ideagen support), struck-through old values kept in the record, and a redacted report. That covers all four of his rules on screen.
  - It also shows that **"immediate safety steps" can be confidently wrong.** So the absent piece is no longer a metric; it is a *policy*: where immediate actions come from, and when Mazlan must hedge.
  - The honest fix, with no accuracy data: one sentence of policy, plus one sentence on how quality was judged. He ran the 7-person pilot himself, so if his notes allow it: "In the 7 pilot sessions, Mazlan misread an image k times and invented a detail j times. Workers caught each one from the provenance marks." If the notes don't support counts: "We didn't measure error rates in the pilot. In a launch we'd track the share of AI-filled fields edited, how often workers switch to the manual picker, and retractions per 100 records."
- **Trade-offs.** The cuts (offline vision, turn-by-turn) are still good judgement. The film undoes one of them.

**Groom Lake (unchanged).** Round 1's critique stands in full: sizing, prioritisation evidence, PM partnership, and no measure of triage quality. The cheapest high-value edits:
- the 41%/17% sourcing sentence;
- "Live" changed to the beta wording, on the masthead, the board and llms.txt;
- the card's 7-to-3 wording matched to the sheet;
- the sessions line cut;
- SUS attributed to the researcher.

Together these move four At-risk items to Needs context in under an hour.

**Mazlan Builder (unchanged).** It still has the best product reasoning, and still no Outcome row in its masthead. The card still leads with its three weakest claims while its best one (26 days to 4) sits in the sheet. Swap them:
- Outcome: "Request-to-UAT time fell from an average of 26 days to 4; benchmark tasks from ~3 h to ~20 min."
- Then add Verdantix, with the report date.
- Then either define "40+ customers live" or cut it.

The self-service Theory is still untested (customers can only request changes). One honest sentence, "self-service is the next step; today customers request changes and engineers approve them", protects the Theory from an obvious objection.

---

## 7. Ranked problems

| # | Problem | Fix | Effort |
|---|---|---|---|
| 1 | The intake clip puts the photo request before first aid for an injured person; the Work reel still carries the offline photo-request poster | Re-cut so safety steps come first; remove `mazlan-actions` from `data-clips` at `work.html:947` | M |
| 2 | The hero film's cut route (and the A/B muster mismatch) | Caption: "Turn-by-turn routing shown here was later cut (see Reflection)", or re-cut that beat | S / M |
| 3 | The headline metrics' sourcing (41%/17%, SUS, ~3 h, 26 days) | One method clause each, using only what he has: windows, who recorded the reason, who designed the study, "small, early sample" | S |
| 4 | Cards and masthead claim more than the sheets ("Live", "into the system", "ounce", 40+, support requests, no "7-person" on the pilot) | Match the sheet word for word; cut what can't be sourced | S |
| 5 | Builder card and masthead | Add an Outcome row; lead with 26 days to 4; add Verdantix | S |
| 6 | The Intro's inverted idiom, and "complete" JTBD | Restore the question; cut "complete" | S |
| 7 | No policy on immediate safety steps; unexplained "High confidence" | Two sentences in Field Agents | S |
| 8 | No agent-quality measure | Counts from his own pilot notes if they exist, otherwise "what we'd measure and why" | S–M |
| 9 | Causal trust line; MIT citation | Soften; lead with the cognitive-forcing literature (check the paper first) | S |
| 10 | Decision rights in Blackbird | "I recommended; the VP and PM leads agreed", if true | S |
| 11 | Praxis to Nexus date; the 9-designer move off-site | Give the month; add one sentence to Groom Lake's Reflection | S |
| 12 | Caption hygiene ("NextGen", Title Case, CSS uppercase, identical posters) | One product name; sentence case; remove the `text-transform`; telling poster frames | S |
| 13 | Length (Blackbird +25% scroll) | A 150-word "In short" block on top; no flattening of his voice | M |

---

## 8. New interview questions (add these to round 1's 20)

1. In your intake clip, Mazlan asks for a photo before telling the worker to get the injured man to the eyewash. Why that order, and would you ship it?
2. In the recovery clip, Mazlan recommends soda ash on the strength of out-of-date drawings. What is it allowed to recommend before a substance is confirmed, and whose SOP does it cite?
3. What does "High confidence" mean in Blackbird, how is it produced, and how does it square with your Builder position on confidence scores?
4. You say the JTBD set was complete. How did you know, and what did the PMs contribute against what came from SMEs and proxies?
5. Your cover says "Agents do the work." In which of your three projects did the agent *not* do the work, and why was that right?
6. In the pilot, how many times did Mazlan misread or invent something, and did any error get past a worker?
7. The film shows routing to a muster point that you say was cut. What replaced it, and what would you need (indoor maps? beacons?) to bring it back?
8. Is "NextGen" the product's name? What did the three teams call it, and does naming come up when you merge three products?
