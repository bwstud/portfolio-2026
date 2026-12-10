# Recruiter panel, round 3: brianwstudwell.com, 10 Dec 2026

**What I looked at.** I read BRIEF.md, the round-2 synthesis and our round-2 report. I read these in full: the Mazlan Builder sheet text, the Work page (before and after the notice), the Bio, the cover, llms.txt and the résumé PDF (both pages). For Groom Lake and Blackbird I grepped the round-1 and round-2 claims rather than rereading them.

Screenshots I opened:
- Folds: cover desktop, Work desktop and phone, Bio phone, Experiments desktop, Groom Lake phone, Builder desktop and phone.
- Builder desktop segments 01, 04, 05, 09, 12. Builder phone segments 06, 07, 08, 12, 16, 21, 27.
- Blackbird desktop 02. Work desktop 00 and Work phone 07.

Contact sheets: all six Builder clips, plus agentic-intake and blackbird-film.

With ffmpeg, writing only to the scratchpad, I pulled frames from:
- the hazard clip at 9s (the user badge)
- the film at 20s
- the trust clip at 0.5s and 26s
- all six Builder posters.

In the repo I grepped work.html, bio.html, index.html and vercel.json for mailto, the résumé link, og: tags, titles, data-clips and the WIP dialog. I didn't fetch the live site, play sound, or test Safari or iOS. The company reads are my reads of widely known hiring practice, not inside knowledge.

---

## Round-over-round

| # | Finding (R1/R2) | Today | Evidence |
|---|---|---|---|
| 1 | Résumé carries one metric, no project names | **Not fixed** | The PDF is unchanged. Its only figure is "~3 hours to ~20 minutes", and Groom Lake, Blackbird and Builder aren't named. |
| 2 | Builder sheet shows no Builder UI | **Fixed** | There's a 30s film and five clips. The posters are decisive end frames (the mistake alert, the high hazard meter, the review gate). |
| 3 | WIP modal | **Not fixed, now inaccurate** | work-desktop-fold.png and work-phone-fold.png. It still says "a few sections hold placeholders". Every case study now has visuals, so it undersells finished work. "GO BOLDLY" is still in caps. |
| 4 | Level target muddled | **Not fixed** | Bio and llms.txt "Who he is": "Staff, Principal, or Head of Design". llms.txt Contact: "Staff or Principal". |
| 5a–c | "Ounce of capability", "support requests declining", "40+ customers" (Builder card only) | **Not fixed** | work-desktop-after-wip.txt lines 87–89. None of the three is in the sheet. |
| 5d | 41%→17% has no n | **Not fixed** | |
| 5e | Blackbird card drops the 7-person caveat | **Not fixed** | It still reads "In a pilot, workers recorded…". |
| 5f | Nexus timing contradiction | **Not fixed** | groom-lake-desktop.txt:291 says "over the following months"; :369 says "right away". |
| 6 | Groom Lake STATUS "Live" | **Not fixed** | groom-lake-phone-fold.png and the split-flap "LIVE". |
| 7 | Contact and résumé findability | **Partly** | Email is now in the persistent rail on desktop, which is better. But it's still a bare mailto with no visible address (work.html:709). The résumé is still only on Bio (bio.html:163). See New issue 3 for phone. |
| 8 | Ideagen not named on the Groom Lake card | **Not fixed** | The card says "our flagship EHSQ platform". |
| 9 | Blackbird rail hides 05–07 at 1440×900 | **Not fixed** | seg-blackbird-desktop-02.png: the rail ends at "04 FIELD AGENTS". Builder's nine items do fit. |
| 10 | Phone length | **Not fixed** | Builder runs 28 phone screens, Blackbird 26, Groom Lake 25, and there's no "In short" block. |
| 11 | OG tags, sheet titles | **Not fixed** | 0 og: tags. Every sheet's TITLE is "Brian Studwell". |
| 12 | brian.md relative links | **Not fixed** | `/brian-studwell-resume.pdf`, `/work.html`, and still no Website line. |
| 13 | "6 years", award named two ways, Swift, "3-designer" vs "Led 2", "then… then" | **All not fixed** | bio-desktop.txt:19 and :27; résumé p.1–2; llms.txt. |
| B1 | Intake asks for a photo before first aid | **Not fixed** | In the agentic-intake sheet, "I need to see it… Before I tell you what this is, I need to see the pump" comes before Immediate Actions. |
| B2 | Hero film draws the cut route | **Not fixed** | blackbird-film-sheet frame 8: "52 m · about 1 min · then to muster point B". |
| R2-1 | Inverted idiom in the Blackbird Intro | **Fixed** | "The whole is greater than the sum of its parts." |
| R2-2 | JTBD image with "TBC — to confirm before final submission" | **Not fixed** | seg-blackbird-desktop-02.png. The grammar underline is still under "at the moment". |
| R2-3 | Blackbird posters identical; clips held for play | **Fixed** | Per the brief and the capture, clips now autoplay on scroll and rest on distinct posters. |
| R2-4 | App has four names | **Not fixed, and a variant was added** | The caption now says "the new Ideagen EHSQ Enterprise Mobile app". "NextGen EHS Mobile app" and "EHSQ-E Mobile" are still there. |
| R2-5 | Captions in tracked caps | **Not fixed** | "AI SHOULD OWN ITS MISTAKES." and the focus-areas caption. |
| R2-6 | `mazlan-actions` still on the Work page | **Not fixed** | work.html:945 data-clips. |

**Score movement.** Of round 1's 9 must-dos, 1 is now done (Builder UI). From round 2, 2 are done (the Intro line and the posters). Recruiter-facing items: 0 of 8 fixed.

**Advancing list:** Harvey moves from "yes, location permitting" to a firm yes. Anthropic, Ramp and Cognition get warmer. Nothing drops. The reason is all Builder: a recruiter can now see what he makes in 30 seconds. The screen-stage blockers are where they were (the résumé, the modal, level, claims, contact).

---

## Mazlan Builder, fresh eyes

**Does the film change how fast a recruiter gets it? Yes, by a lot.** In 30s (mazlan-builder-film-sheet) a non-designer sees:
1. "Hi Emily, how can I help with your configuration?"
2. A module snapshot ("1,148 fields across 22 levels")
3. A suggested-answer choice
4. A spec with chips ("2 existing fields, wider scope · 3 sites · New recipient")
5. A dependency map
6. A change set
7. "47 of 48 tests pass" with the failing one explained
8. Build → Test → UAT → Prod

That sequence is the cover line made visible. The dependency map at 0:19 (film20.png) is the best single frame on the site for "this person designs agent systems for serious software". It's legible even on the phone fold (mazlan-builder-phone-fold.png).

**Clip by clip:**
- **Ask (38s), in Learning the System.** It proves the claim: snapshot, "Where do notifications currently go?", the process diagram, the Artifacts page. It's long for what it shows, and the 0–5s of empty-chat typing is dead time. Trim to about 25s.
- **Spec (35s), in The Spec.** It proves versioning, one-question-at-a-time requirements, and "Does the specification accurately reflect your intent?". It's a full-screen recording at about 860px inline (seg-mazlan-builder-desktop-04/05), so the spec text is roughly 7px. Readable only in full screen.
- **Risk (34s), in Blast Radius.** It's the strongest proof of the three decisions: the narrower option, "Accept the risk" saved with her name, and the California assumption with the risk left open. It's also the least readable, with dense full-screen spec text. Use close-ups like the trust clip's, or a 1:1 still of the open high-risk card.
- **Trust (30s), in The Trust Sweet Spot.** The close-ups are the best-crafted clip, and "I made a mistake in the change I just applied" plus the incident report MZ-0417 is on-thesis for every AI-lab reader. **But see the contradiction below.**
- **Hazard (15s), in Autonomy Thresholds.** It's the right length and the right proof. The low meter applies, the high meter goes to an engineer, and it honestly shows the "rougher estimate" compromise he says he was overruled into.

**Where the clips and the copy disagree (bulletproof-claims rule):**
1. **What is live?**
   - The Spec says "in its first version… the agent wouldn't be allowed to change anything. Its only output was a specification".
   - The hazard and trust clips show Mazlan applying changes, and the film shows "Applied by Mazlan".
   - Autonomy Thresholds reconciles this (Make Change is for Ideagen engineers) only four sections later.
   - A recruiter who watches the film and then reads Status ("live with customers since October 2026") will assume customers' agents push changes.
   - **Fix (S):** one sentence before the first applying clip: "Below, Make Change as Ideagen engineers use it today; customers work in Request Change."
2. **"Went live" contradicts the pipeline.**
   - The trust clip (trust26.png) says "Nothing has been raised there in the 2 minutes since the change went live" and "Checked the change on the live module".
   - The film says changes go to Build, then Test, with UAT sign-off before Prod.
   - So an agent change hitting production with no test gate undercuts Blast Radius.
   - **Fix:** re-record with "since the change landed in Build", or say this is the Test environment.
   - In the same frame, the stepper still shows "5 Finalize Specification" incomplete after the change was applied.
3. **Who is Emily?**
   - Her badge reads "Emily Whitfield / Ideagen" (hz-user.png), and she applies a change in the hazard clip, which matches "only Ideagen engineers".
   - In the risk clip she says "we stopped operating in California", and the sheet quotes that as a customer. The film makes UAT "Emily's to sign off".
   - Pick one: a customer admin who requests, or an engineer who applies. Or label the switch.
4. **Real company name in the mock data.** Spec text in the film, frame 6: "787 Programme Quality is a Boeing address". Under the settled test-data call, I'd swap in a fictional OEM so no one asks whether this is a real supplier's configuration.
5. **The film and clips show more than the copy claims.** The copy never mentions regression tests or agent-written tests ("one of the four I just wrote"), or the Build/Test/UAT/Prod path. Either add a sentence to The Spec's AE paragraph, or expect an HM to ask "did you design that, and is it shipped?"

**Structure:**
- The Builder facts panel has **no Outcome row**. Groom Lake and Blackbird both have one, so the strongest numbers on the sheet (~3h → ~20 min; request-to-UAT 26 → 4 days) aren't at the fold. That's the single cheapest fix on the sheet.
- The Spec (03) comes before Learning the System (04), but the copy calls asking "the on-ramp". So the spec clip opens on a snapshot the reader hasn't seen made. Swapping 03 and 04 is optional (M).
- Length: about 3,300 words of prose, 28 phone screens. Candidates to cut:
  - the "Ideagen is an ambitious company…" paragraph in Monaco
  - the second half of Reflection bullet 3
  - the MIT Media Lab sentence. It's a small, contested preprint; he does say "small", but it's an easy HM poke and the argument works without it.

---

## New issues

1. **Builder clip/copy contradictions.** These are the four above: live vs spec-only, "went live", Emily, Boeing.
2. **The WIP notice is now false advertising against himself.** It says "placeholders" while the case studies are complete.
3. **Footer removal left the phone with dead ends.**
   - On phone, the nav is behind the hamburger (work-phone-fold.png).
   - The Work page ends on the Builder bay (seg-work-phone-07.png) with no contact.
   - Every sheet ends at Reflection with no "Email me / next project" (seg-mazlan-builder-phone-27.png).
   - Desktop is fine, since the rail is persistent. On phone, contact is harder to find than in round 2.
   - **Fix (S):** a one-line sign-off at the end of each sheet and the Work page: "Hiring for Staff or Principal? bwstudwell@gmail.com · Résumé". That isn't a footer; it's the last line of the story.
4. **Builder Team field drift.** The card says "Me and the Director of Product"; the sheet and llms.txt add "with Application Engineering on the autonomy rules".
5. **Spelling drift.** The aria-label says "Artefacts page"; the copy and the UI say "artifacts". The prototype's "Programme", "behaviour" and "apologises" are defensible for a UK company, but they read as inconsistent next to US copy.
6. **Caps.** The new rail entries ("06 THE TRUST SWEET SPOT"), the field labels and the keys are all tracked caps, against his own no-caps rule. It's a low recruiter cost, but it's site-wide CSS (M).

---

## Panel verdict

Mazlan Builder went from the site's weakest proof to its fastest read: the 30-second film does what the résumé still doesn't, and makes "agent systems for regulated software" obvious to a non-designer. But nothing a recruiter screens on in the first three minutes has moved in three rounds. The résumé, the WIP modal, the level target, the unbacked claims and the phone contact path are all still open, and two Blackbird safety items are still on screen. He's one focused day from apply-ready. He's not apply-ready today.

---

## Per company (today · movement vs round 2 · the one change)

- **Stripe: yes (unchanged).** Put metrics and project names on the résumé.
- **Anthropic: maybe, leaning yes (warmer).** The trust clip's self-report is on-thesis. But the Blackbird intake still withholds first aid, and the trust clip's "went live" will be read as a safety gap. Fix the intake ordering.
- **Google: maybe (unchanged).** Scale lines (users, customers, n) in each facts panel.
- **Microsoft: yes (unchanged).** Put the 9-designer Claude Code migration on the site.
- **SpaceX: not yet (unchanged).** A relocation stance.
- **Harvey: yes (firmer).** Risks written into the spec, acceptance saved with a name, and corrections logged as reviewable assumptions: that's a legal-grade audit trail. Surface Ravel and LexisNexis on the Work page.
- **Ramp: maybe, leaning yes (warmer).** The film shows speed, and 26 → 4 days is a Ramp-shaped number. Put it in Builder's facts panel.
- **Apple: not yet (unchanged).** Craft-forward stills and location.
- **Linear: maybe (unchanged).** Builder is now 28 phone screens. A 150-word "In short".
- **Cognition: maybe (warmer).** Agent-written tests, a path to prod and catching its own error are close to their world. Explain the test and gate design in the copy.
- **ElevenLabs: maybe (unchanged).** Show a misheard-dictation recovery.

---

## The editing pass, ranked

1. **Résumé (S).** It's unchanged for three rounds and it's what ATS and recruiters actually read.
   - Name the projects.
   - Add to the Groom Lake bullet: "deals lost citing UX fell from 41% to 17% of losses; SUS 52 → 70".
   - Add to the Builder bullet: "request-to-UAT 26 → 4 days".
   - Add to the Blackbird bullet: "7-person pilot: incident capture 7 → 2 min".
   - "Led 2 designers"; Swift in Tools; one award name.
   - Put "~" and "benchmark" back in the Summary.
2. **Remove the WIP modal (S).**
3. **Builder truth pass (S):**
   - the one sentence on what's live
   - "went live" → "in Build", or re-record
   - one identity for Emily
   - swap out Boeing
   - an Outcome row in the facts panel
   - one sentence on tests and the path to prod.
4. **Blackbird safety (M):** re-record the intake so first aid comes first, re-cut the film's route beat, and drop `mazlan-actions` (work.html:945).
5. **Claims pass (S):**
   - cut "ounce"
   - quantify "support requests" or cut it
   - define "40+ customers" in the sheet
   - n for 41/17 and for Builder's benchmark ("Our user research team observed participants": how many?)
   - "(7-person pilot)" on the Blackbird card
   - Nexus timing
   - Groom Lake STATUS → "Opt-in beta, live since October".
6. **Contact (S):**
   - an end-of-sheet and end-of-Work sign-off line with email and résumé
   - a Résumé key in the nav
   - show the address, or copy it on click
   - the cover identity line: "Staff Product Designer at Ideagen · agentic AI for regulated software · Rochester, NY, remote or hybrid".
7. **Level (S):** "Staff or Principal" in the Bio and llms.txt.
8. **JTBD image (S):** cut it, or re-export without the TBC and the underline. Drop "complete".
9. **brian.md (S):** absolute URLs, a Website line, /work/<slug> links.
10. **Trim Builder (M):** clip the ask clip's dead start; close-ups for the risk clip; cut about 300 words (see above).
11. **Link previews and sheet titles (M).**
12. **One product name (S).** "Blackbird (codename) for the new Ideagen EHSQ Enterprise Mobile app", once.
13. **Polish (S–M):**
    - "nearly 7 years"
    - "then… then" → "alongside"
    - Builder card Team row
    - "Artefacts"
    - the Blackbird rail scroll
    - remove the caps transforms site-wide.

---

## Consistency findings (re-checked today)

| Item | Résumé | Site | llms.txt | Status |
|---|---|---|---|---|
| Groom Lake team | "Led a 3-designer team" | "Led 2 designers" | both | Mismatched |
| Ravel award | Product of the Year | New Product Award (Bio) | Product of the Year | Mismatched |
| Roles sought | Staff | Staff/Principal/Head of Design | both | Mismatched |
| Groom Lake status | — | "Live" | "Status: live" | Overstated vs opt-in beta |
| Builder 3h→20min | Summary has no ~ or benchmark; bullet has both | ~ + benchmark | "about" | Internal résumé mismatch |
| Builder 26→4 days | absent | sheet only | absent | Missing where it matters |
| Builder team | — | card: Director only; sheet: + App Engineering | + App Engineering | **New drift** |
| Builder status | "Live since Oct 2026" | "Beta Aug, live Oct" | same | Matches |
| Verdantix names Builder | present | absent | present | Missing on site |
| 40+ customers / support requests | absent | card only | present | Unbacked |
| Swift | bullet only | headline | Tools | Mismatched |
| Sequence | — | Bio "then… then" vs "alongside" | — | Mismatched |
| 9-designer move | present | absent | present | Missing on site |
| Blackbird name | unnamed | 4 variants | Blackbird | Drift grew |
| Résumé link in llms.txt | — | — | relative path | Breaks when pasted |

Dates, titles, 11 years, ARR $6M→$18M, location and the résumé's contact line still match everywhere.

---

## Level and comp read

**Level: solid Staff, and a little closer to Principal.** Builder now shows system-level judgment on screen: risk lives in the spec, the gates, and an honest "I was overruled". Patterns adopted across Audit, Risk and Productivity is a Principal-shaped claim. The Principal case still needs these on the site:
- the 9-designer migration
- Verdantix
- denominators
- one cross-org decision he owned end to end.

Microsoft's Principal title and Senior Staff at Stripe are the most reachable stretch targets.

**Comp:** unchanged from round 2, from public self-reported ranges that I didn't re-check today:
- Staff is about $300k–$500k TC.
- Principal or Senior Staff is about $450k–$700k+.
- Labs and late-stage startups can run higher on equity.
- A Rochester address may land in a lower geographic band at Google, Microsoft or Stripe.

---

## Apply now?

**Not this week. Apply after one editing day, aiming for the week of 15 December.** Screens would then land in early January, which fits his end-of-January start. The day is items 1–3 and 5–7 above, all S, about 5–6 hours. The Blackbird re-record (item 4) can follow, but do it before any Anthropic loop.

**Suggested order:**
1. **Wave 1 (strongest fit, fewest blockers):** Harvey, Microsoft, Stripe.
2. **Wave 2 (after the Blackbird intake fix):** Anthropic, Ramp, Cognition.
3. **Wave 3 (after "In short" blocks and scale lines):** Linear, Google, ElevenLabs.
4. **Hold:** Apple and SpaceX until he has a relocation or on-site stance.

Lead every outreach with the Builder film's link (/work/mazlan-builder). It's now his best 30 seconds.
