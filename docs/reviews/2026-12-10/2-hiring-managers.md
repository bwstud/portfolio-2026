# Design hiring manager panel, round 3 (10 Dec 2026)

## What we looked at

- **Text.** All three case studies in full (desktop text; phone checked against it), the Work page with and without the notice, the cover, the Bio, llms.txt and the résumé PDF.
- **Mazlan Builder screenshots.** All 19 desktop and all 28 phone segments, plus the fold.
- **Other screenshots.** All 20 Blackbird desktop segments and a run of its phone segments. All 18 Groom Lake desktop segments.
- **Contact sheets.** Every Builder sheet (film, ask, spec, risk, trust, hazard), plus `agentic-intake` and `blackbird-film`.
- **Frames and posters.** We pulled frames into the scratchpad with ffmpeg: `mazlan-builder-trust` at 24s, `-film` at 20s and 28s, `-hazard` at 12s, a crop of the user badge, and every Builder and Blackbird poster.
- **Source.** We read the Builder markup in `work.html` (1133–1270), the clip-playback code (2341–2352), `data-clips` (945) and `tools/blackbird-hero/compose.html:82`.
- **Not done.** We didn't play anything with sound, run git, use the Groom Lake prototype or test Safari. We edited nothing.

---

## Round-over-round

| # | Finding (round 2, or round 1 Tier 1) | Status | Evidence |
|---|---|---|---|
| 1 | Builder shows no Builder | **Fixed** | A 30s film plus five clips (ask, spec, risk, trust, hazard), with decisive frames as posters. This was the biggest single gap on the site. |
| 2 | Builder: no Outcome row; card disagrees with sheet | Not fixed | The facts panel still ends at STATUS. The card still says "without losing an ounce of capability", "40+ customers live" and "Support requests… declining", none of which is in the sheet. "26 days → 4" is still missing from the card. |
| 3 | Builder: Verdantix, engineers named, overruled decision closed | Not fixed | Verdantix appears only in the résumé. The overruled knock-on analysis still ends at "will have to evolve in turn". |
| 4 | MIT Media Lab citation swap | Not fixed | Unchanged. |
| 5 | Blackbird hero film draws the cut route | Not fixed | `compose.html:82` still cuts in `evacuation-dark`. The film sheet at about 17.5–20s shows "West stair · 52 m · about 1 min · then to Muster point B". |
| 6 | Intake clip asks for a photo before first aid | Not fixed, and **more visible** | The sheet's frames 9–12 show "I need to see it" before the Immediate Actions. Clips now autoplay, so every visitor sees it. |
| 7 | `mazlan-actions` on the Work page | Not fixed | Still in `data-clips` at `work.html:945`. |
| 8 | Inverted Intro idiom | **Fixed** | Now "The whole is greater than the sum of its parts." It's correct, though still the only statement among the asks, and a stock phrase. |
| 9 | JTBD image with "TBC — to confirm before final submission"; "complete set" | Not fixed | Visible in desktop segment 02; "a complete set of Jobs to be Done" is still in the copy. |
| 10 | Focus-areas mind map (a process artefact) | Not fixed | Still in The Map. |
| 11 | Blackbird posters all the same Home screen | **Fixed** | The posters are now Step 2 of 5, Recommended Actions, "I Got That Wrong", "I Can't Read Photos Offline" and Home. |
| 12 | Four names for one app | Partly | The focus-areas caption now says "the new Ideagen EHSQ Enterprise Mobile app". The hero caption still says "NextGen EHS Mobile app", and the SVG says "EHSQ-E Mobile". |
| 13 | Caption fixes ("AI should own its mistakes.", "Home, Profile, and New Screens") | Not fixed | Both unchanged, and still shown in tracked capitals by `work.html:456`. |
| 14 | Device too small on phones (about 85px) | Not fixed | Phone segments: the device is about a fifth of the column. |
| 15 | "Pilot" for a 7-person moderated study; no n on the card or facts panel | Not fixed | STATUS, OUTCOME and the card are unchanged. |
| 16 | Groom Lake "Live" against "opt-in beta" | Not fixed | STATUS: Live. |
| 17 | Nexus timing told two ways | Not fixed | Praxis still says "over the following months"; Impact still says "right away". |
| 18 | 2 designers against 3 | Not fixed | The site says "Led 2 designers"; the résumé says "Led a 3-designer team". |
| 19 | Groom Lake duplicate pull quotes | Not fixed | Three pull quotes still repeat body sentences. |
| 20 | "How we measured" lines | Not fixed | No case study has one. |
| 21 | Agent-quality rates | Not fixed | No case study gives a rate. |
| 22 | 9-designer migration on the site | Not fixed | Still only in the résumé and llms.txt. |
| 23 | Scale line and decision rights | Not fixed | No scale line in any facts panel; decision rights are still unstated. |
| 24 | One level target | Not fixed | The Bio says "Staff, Principal, or Head of Design roles in high-consequence industries". llms.txt line 10 says "Staff or Principal", but line 17 repeats the Bio, so llms.txt now contradicts itself. |
| 25 | WIP modal | Not fixed | `work-desktop.txt`. |
| 26 | Identity line under the cover | Not fixed | The cover text is only the statement. |
| 27 | Section rail cut off at 1440×900 | Not fixed | Blackbird stops at 04. Builder's nine items fit. |
| 28 | Résumé (Swift, "~", "Led 2") | Not fixed | Swift is missing from Tools; the Summary still says "3 hours to 20 minutes" without "~". |

**Tally:** 3 fixed, 1 partly fixed, 24 not fixed, and none regressed. One unfixed item, the intake clip, got worse in effect, because autoplay now puts it in front of everyone. That's the expected shape for a Builder round, and #1 was the right item to spend it on.

---

## Mazlan Builder, with fresh eyes

| Clip | Length | What it proves | Readable at play size? | Verdict |
|---|---|---|---|---|
| **Film** (opens the sheet) | 30s | It's the whole thesis in one pass: the snapshot, plain-language asks with suggested answers, the spec, a dependency map ("Two dependents need a decision before this can be applied"), "Make the change in Build", 47 of 48 tests passing, Mazlan tracing the failing test to a vacant role, a 48/48 rerun, Build → Test → UAT → Prod, and the Jira update. | **Yes.** It's shot in close crops (fold capture, 0:19). | **Keep. It's the best artefact in the portfolio.** |
| **Ask** (Learning the System) | 38s | It answers from the live configuration ("Last modified 11 August 2026… by Marc Lefevre"), lists eight notification rules, and gives a real insight: "a rule addressed to an empty field sends nothing and logs no failure". Then a process diagram, filed in Artifacts. | **No.** It's full-window at about 57% on desktop (UI text about 7–8px) and about 15% on a phone. About 15s is static scrolling. | Keep the content, cut it to about 15s, and crop to the panel. |
| **Spec** (The Spec) | 35s | Three clarifying questions, the requirements filling in, a stepper, a form preview, versioning ("v1 — latest"), and "Does the specification accurately reflect your intent?" This is spec-first on screen. | **No.** Same problem. | Keep it; crop to the confirm moment and the spec body. |
| **Risk** (Blast Radius) | 34s | All three decisions, exactly as written. She narrows the first risk to Mazlan's smaller version. She accepts the second, saved with her name. She corrects the third with "we stopped operating in California", which becomes "A1… for a reviewer to confirm", and the risk stays "Open". Then "Send for review". | **No.** The risk cards are the payload and they sit at about 8px. | **The strongest copy-to-clip match on the site.** Crop it so the cards are readable. |
| **Trust** (The Trust Sweet Spot) | 30s | Close-ups of the reasoning steps, a clarifying question, a choice, the spec stepper and Apply. Then "I made a mistake in the change I just applied", an apology, "no records were affected", incident report MZ-0417 and "Apply the fix?". | **Yes** for the close-ups; the full-screen tail is small. | Keep. It's the Builder twin of `mazlan-recovery`. |
| **Hazard** (Autonomy Thresholds) | 15s | Two renames. 0 rules, 0 notifications and 0 saved searches gives a low meter and "Builder can apply it". 4 rules, 1 notification and 2 saved searches gives a high meter and "Goes to an Ideagen engineer… I can't apply it, even with your rights." | **Mostly.** The zoomed beats are readable. | **Keep. The tightest clip on the site:** one variable, two outcomes. |

**Do the clips prove the judgment the copy claims?**

- **Spec-first:** yes.
- **Blast radius:** yes. This is the clearest proof.
- **Autonomy thresholds:** yes, for the risk gate.
- **The trust sweet spot:** yes, for "own mistakes" and "show the work".

**Where the clips and the copy disagree:**

1. **Who is allowed to apply a change.**
   - **What the copy says.** "People with rights work in Make Change. As of this writing that's only Ideagen engineers. Everyone else works in Request Change… whatever the risk." The Spec section also says the first version "wouldn't be allowed to change anything".
   - **What the clips show.** In the trust and hazard clips, Emily Whitfield presses "Apply change" and Mazlan is "submitting the change payload to the configuration API". Her badge says "Ideagen" (frame at 12s). Yet in the risk clip she speaks as the customer ("we stopped operating in California"). In the film, UAT is "Waiting on Emily" and Priya Raman of Application Engineering makes the change.
   - **Why it matters.** Emily is a customer in one clip and Ideagen staff with apply rights in two others. A careful reviewer at Anthropic, Harvey or Stripe will conclude either that customers can apply changes, which contradicts the copy and supports the résumé's "opened configuration to customer administrators", or that the persona is muddled.
2. **Where a change goes.** The film runs Build → Test → UAT → Prod with a change window. The trust clip applies to "the live module", saying "Nothing has been raised there in the 2 minutes since the change went live". Those are two release models, and the second skips the "strict SQA procedures" the copy leads with.
3. **"Offer choices… instead of rubber-stamping."** Every choice comes pre-selected with a "Suggested" chip, and Emily takes the suggestion each time in the spec clip. In the risk clip the suggestion for the dashboard risk is "Accept the risk". An agent recommending that you accept a risk works against "you can't wave off the risk".
4. **"Not 'Risk: high.'"** The risk cards are headed "Medium risk" and "High risk". The consequence is the body text, so it's defensible, but rephrase it: "a specific consequence first, and its level second".
5. **Capabilities the copy never mentions.** The film shows a regression suite, Jira, environment promotion, and "One addition you didn't ask for" (the Querétaro CC fallback). Either explain them (shipped? prototype?) or expect "did that addition go back into the spec for approval?" in the interview.
6. **Shipped or prototype?** The brief says these were recorded from your working prototype, and the copy says engineers built from that prototype. Nothing on the page says which of the hazard meter, the incident report, Make Change and the regression suite are live. Under your own "bulletproof" rule, add one sentence.

**An opportunity you're leaving on the table.** The trust clip's miss is that Mazlan matched "Wichita" to one site record when there are two, right after "the checks are clean". That is exactly the class of error your overruled knock-on analysis would have caught. Say so in Autonomy Thresholds: "The Wichita miss in the clip above is the kind of thing the rougher estimate lets through; Mazlan's post-apply check is the backstop until the fuller analysis is built." It turns a loss into evidence of judgment, and it's the most Principal sentence you could add.

---

## New issues from this round's changes

1. **The persona and gate contradiction** (above). **S** if fixed with a role chip per clip, or a lead-in sentence. **M** to re-record trust and hazard as Priya (Make Change) and keep Emily in Request Change.
2. **The trust clip's release path** goes straight to live, against the film's Build → Test → UAT path. **M** (re-record the tail), or **S** with a sentence if both paths are real.
3. **Unreadable full-window clips.** Ask, spec and risk play at about 860px wide on desktop. Their payload text is 7–8px. The film and the trust close-ups show you already know the fix: crop. **M**.
4. **Runtime.** About 3 minutes of Builder clips (30 + 38 + 35 + 34 + 30 + 15s), with ask and spec padded by static scrolling. Aim for about 2 minutes. **S–M**.
5. **Autoplay makes Blackbird's contradictions unmissable.** The photo-first intake and the route shot now play for everyone. And the intake poster now shows the "High confidence" chip, while Builder says "The agent's confidence never decides…". The two studies now argue against each other on screen. **S** (swap the poster), then the re-record from round 2.
6. **Spelling drift.** "Artefacts" in the ask clip's aria-label against "Artifacts" in the UI and copy. The Aerostar data's "Programme" and "behaviour" are fine as a UK customer. **S**.
7. **The Builder card's team** reads "Me and the Director of Product"; the sheet adds "with Application Engineering on the autonomy rules". **S**.

---

## Panel verdict

Brian is a **strong Staff designer, and Builder is now a Principal-shaped case study**. The film, risk and hazard clips put spec-first design, risks written as consequences and risk-gated autonomy on screen, and few portfolios at any level manage that. The level read stays **Staff (strong), Principal at enterprise-AI companies under about 1,000 people**, because the Principal argument still lacks measured outcomes with method, agent-quality evidence and the 9-designer migration. A careful AI-company reviewer will also catch the new gate contradiction: Emily applies changes that the copy says only Ideagen engineers can make.

---

## Per-company reads

Each is one panelist's read of widely known hiring practice, not inside knowledge.

- **Anthropic: up.** "I made a mistake in the change I just applied" plus an incident report, and the hazard clip's "I can't apply it, even with your rights", are calibrated autonomy, shown rather than claimed. Who-can-apply is exactly what this reader will probe. **One change:** fix the gate contradiction, then add one measured line on Mazlan error rates.
- **Harvey: up.** Assumption A1 ("for a reviewer to confirm") and the risk acknowledgment saved with a name are the audit-trail habits legal AI needs. The cover still doesn't say "regulated". **One change:** the identity subline.
- **Microsoft: up most.** Builder is the Copilot-for-admin story, now on screen. **One change:** the Outcome row with a method.
- **Stripe: slightly up.** The craft and the change-set and regression view will land. Claims still disagree across surfaces: Live against beta, "ounce", "40+". **One change:** the S-effort claim-matching pass.
- **Google: unchanged.** Still no scale line or decision rights. **One change:** a Scale line per facts panel.
- **Ramp: slightly up.** "26 days to 4" is a Ramp-shaped number, and it's buried in Impact paragraph 1 and missing from the card. **One change:** lead the card with it.
- **Linear: up on craft, down on length.** The Builder UI is quiet and dense and well made, and the hazard clip is Linear-grade restraint. The sheet is 3,700 words with 3 minutes of clips. **One change:** an "In short" block, and cut ask and spec in half.
- **Apple: unchanged.** Builder doesn't move this reader; Blackbird's phone sizing still hides the iOS work.
- **ElevenLabs: unchanged.** No voice in Builder (the mic is present but unused).
- **Cognition: up.** The film's "Applied by Mazlan" in Build, with a test suite and Mazlan debugging its own failure, is the long-running-agent supervision answer they want. **One change:** a paragraph on how the thresholds would move as trust is earned.
- **SpaceX: unchanged.** The Blackbird safety-order issue now autoplays.

---

## Case-study critique

### Mazlan Builder: Safely Speeding up Configuration. **7 → 8.0 (+1.0)**

**Why it rose.** It went from zero product frames to the best visual evidence on the site. The chain of problem → theory → decision → proof is now complete for three of the four argued sections. The ask clip's "logs no failure" insight shows the "learning" thesis rather than asserting it. Judgment, about a 9: friction accepted on purpose, the "can't wave off the risk" rule, the overruled decision told honestly.

**Why it isn't higher:**
- **The gate contradiction and the two release paths.**
- **Outcomes still lack a method.** For "~3 hours → ~20 minutes": how many tasks and participants, whether they were AEs or customers, and the Monaco baseline. "26 → 4 days" is over about 2 months since October, with no n. "40+ customers" and "support requests" are on the card only.
- **Influence is claimed but not shown.** "AX patterns adopted… Audit, Risk, and Productivity groups" has no artefact behind it.
- **The individual contribution is clear** ("sole designer"). The engineers who built from the prototype are still unnamed by role.

**What to cut (about 400 words):**
- Monaco's paragraph 2 ("I'd been with the company for over 2 years…").
- The first paragraph of The Trust Sweet Spot ("When I start a project, I'm usually in the headspace of possibility…").
- The six-bullet list in The Trust Sweet Spot, which the trust clip now shows. Keep the four themes and fold the six bullets into two sentences.
- The Reflection's paragraph about reading discourse.

### Groom Lake: Refurbishing a Flagship. **7.5 → 7.5 (no movement)**

The text is unchanged. It still has the best outcomes on the site and the best influence story (coaching two designers into code, the PR). Every round 1 and round 2 gap stands: Live against beta, the 41% → 17% with no deal counts, SUS with no method, survivorship in "Among those who stayed", the Nexus timing, 2 against 3 designers, three duplicated pull quotes. It now looks *thinner* beside Builder, because none of its clips make an argument as pointed as the hazard clip. It won't pass 8 until Impact carries its method.

### Blackbird: Putting AI in the Field. **7.0 → 7.0 (no net movement)**

**Up:** the idiom is fixed, the posters are now decisive frames, and the clips autoplay, so `mazlan-recovery` and `offline-intake` finally get seen.

**Down:** the same autoplay now shows everyone the photo-first intake and the route the copy says was cut. The intake poster headlines "High confidence". The JTBD "TBC" row, the mind map, "pilot" and the phone device size are all unchanged.

The round 2 "Blackbird afternoon" list still stands between it and an 8.

### The three as a set

- **Structure.** They're consistent: facts panel, numbered rail, a question per section, Reflection last. **Drift:**
  - Builder lacks the OUTCOME row the other two have.
  - Outcome sections are named "Impact", "Outcomes" and "Impact".
  - Builder has 9 sections against 7 and 7.
  - Some section heads are statements rather than questions: Monaco ("The configuration of yesteryear."), Groom Lake and Builder Impact, Blackbird Intro.
  - Captions: Groom Lake and Blackbird have them, and Builder has none.
- **Length.** In prose words: Builder about 3,700, Groom Lake about 3,250, Blackbird about 3,050. Builder, the one with the most visuals, is now the longest. Its words should shrink most, because its clips do the most work.
- **Which should lead.** For AI-company applications (Anthropic, Cognition, Harvey, Microsoft, Ramp), **Builder should lead**. It's the cover line made literal, it's shipped, and it now has the strongest visuals.
  - **This revisits a settled call** if card order is part of "Order of 2026 work". If it is, keep the order and lead with Builder in the cover letter and the onsite.
  - For Stripe and Google, Groom Lake's outcomes still lead better once they carry their method.

---

## The editing pass, ranked

| # | Edit | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | **Close the Builder gate contradiction** | Trust and hazard clips show Emily (badge "Ideagen", customer voice elsewhere) pressing Apply. The copy says only Ideagen engineers Make Change. | Make Priya (Application Engineering) the one who applies in trust and hazard, or add a role line above each clip ("Emily, customer administrator · Request Change"). Fix "even with your rights". | S–M |
| 2 | **Builder Outcome row and "How we measured"** | Facts panel ends at STATUS. | Add: "OUTCOME: Request-to-UAT time fell from 26 days to 4; benchmark tasks from ~3 h to ~20 min (n=__, research team, Monaco vs Builder)." Put the same on the card. Cut "ounce"; define or cut "40+" and "support requests". | S |
| 3 | **Fix Blackbird's autoplaying contradictions** | Intake frames 9–12; film at about 17.5–20s; `work.html:945` | Re-record the intake turn with first aid first; re-cut the route shot; drop `mazlan-actions`; change the intake poster to Immediate Actions instead of "High confidence". | S–M |
| 4 | **Crop the Builder clips to their payload** | Ask, spec and risk are full-window at 7–8px text. | Use the film and trust treatment: zoom into the risk cards, the confirm prompt and the snapshot insight. Ask 38s → about 15s, spec 35s → about 20s. | M |
| 5 | **Write the overruled analysis's payoff** | Autonomy Thresholds ends at "will have to evolve in turn". | Tie it to the Wichita miss (draft above). Say what was built later, or what you'd build. | S |
| 6 | **Make all surfaces agree** | Live/beta, Nexus timing, 2 against 3 designers, n=7, "pilot", "complete set", Bio and llms.txt level | One pass over the card, sheet, résumé and llms.txt. | S |
| 7 | **Remove the WIP modal; add the cover identity line** | `work-desktop.txt`; `cover-desktop.txt` | Remove it. Add: "Staff product designer at Ideagen · agents for work where mistakes are expensive · Rochester, NY". | S |
| 8 | **Shipped against prototype, in one sentence per study** | Builder clips are from the prototype; the film's regression suite and Jira aren't mentioned in the copy. | "Recorded from my working prototype, which engineering built from; the shipped beta has X, not yet Y." | S |
| 9 | **Fix "Suggested" rubber-stamping** | Every choice is pre-selected; Mazlan suggests "Accept the risk". | In one clip, pick the non-suggested option. Never suggest accepting a risk. Or soften the copy's claim. | S (copy) / M (re-record) |
| 10 | **Cut about 400 words from Builder and about 300 from Blackbird** | See the critique above. | Cut the paragraphs listed above. | S |
| 11 | **Put Principal evidence on the site** | The 9-designer migration and Verdantix are off-site. | One paragraph in the Groom Lake Reflection; Verdantix in Builder Impact. | S |
| 12 | **Show one piece of evidence that the AX patterns spread** | The Intro claims Audit, Risk and Productivity use them. | One still of the pattern in another product, or name the products. | M |
| 13 | **Normalise the set** | Impact/Outcomes naming, section heads that are statements, captions in two of three, tracked caps at `work.html:456` | Make the naming and caption conventions match across all three. Drop `text-transform: uppercase` on captions. | S |
| 14 | **Size the Blackbird phone device** | About a fifth of the column on a phone | Show the device at column width under 600px. | S–M |
| 15 | **Citation swap; Groom Lake pull-quote duplicates** | Unchanged | Swap to the cognitive-forcing literature as the primary source, and cut the three duplicated pull quotes. | S |

---

## Positioning advice

- **Keep the cover line.** Builder now pays it off visibly: "Agents do the work" is the film's "Applied by Mazlan". "People own the outcome" is UAT "Waiting on Emily". "The space in between" is the spec, the risk cards and the hazard gate.
- **Add the identity subline.** This is the last S item standing between the cover and a recruiter.
- **Pick one level target everywhere:** "Staff or Principal roles designing agents for work where mistakes are expensive." Delete "Head of Design" from the Bio and from llms.txt line 17.
- **Frame Builder as the headline credential.** "I designed the gates for an agent that changes regulated production systems, and it's live" is rare and true. Don't let the clips overclaim beyond that.

---

## Onsite: present Mazlan Builder in 20 minutes

Builder is the study to present. It's sole-designer, so the attribution is clean. It's shipped. It has a decision you lost and can defend. And its clips answer the follow-up questions before they're asked.

| Min | Beat | Visual |
|---|---|---|
| 0–2 | The cover line, then the problem: experts-only Monaco, 26 days from request to UAT, staff hours | Monaco collage |
| 2–4 | The theory, and the hard question: "never whether an agent could, but when it should be allowed to" | Film, first 10s |
| 4–6 | Spec-first: why slower was right | Spec clip, cropped to the confirm prompt |
| 6–7 | Learning as the on-ramp | Ask clip, the "logs no failure" beat only |
| 7–11 | Blast radius: the three decisions | Risk clip, in full. This is the centrepiece. |
| 11–14 | Calibrated trust, and a mistake owned | Trust clip, the error and incident report |
| 14–17 | Two gates; what you were overruled on; the Wichita link | Hazard clip, then the end of the film (Build → Test → UAT) |
| 17–19 | Impact, with its method; what you'd measure next (override rate, post-apply catches) | One slide |
| 19–20 | Reflection: the slope of trust, and how the thresholds should move | Text |

**What to cut from the talk:** Monaco's history, the four-themes research list, the reading-the-discourse Reflection, and the dependency-graph and flowchart artefacts.

**Hold in reserve:** Groom Lake's coaching story and Blackbird's Common Ground, for "tell me about influence or conflict". Show Blackbird's recovery clip only after the intake re-record.

**Prepare answers for:**
- "Who can press Apply today?"
- "Why does the trust clip go straight to live?"
- "Did the unrequested Querétaro addition go back into the spec?"
- "What's n for ~3 h → ~20 min?"
- "How often is Mazlan wrong?"

The fix beats the defence for the first two.

**The three edits that would most move this panel's vote:** #1 (the gate contradiction), #2 (the Builder Outcome row with its method) and #3 (Blackbird's autoplaying contradictions). Together they're about a day's work. They would put Builder at 8.5, Blackbird at 8, and make the Principal read credible at more of these companies.
