# Committee review, round 6: 14 December 2026

Same committee as rounds 1–5: five panels (recruiters, design hiring managers, peer product designers, product managers, engineers). Each panel has a representative from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs. The company "representatives" are simulated reads based on widely known hiring practice, not inside knowledge.

They reviewed the live site on 14 December, after PRs #137–#145:

- **Round 5 fixes:** the Builder origin line now agrees with the Reflection; the Groom Lake heading; the Blackbird pilot wording; the llms.txt Builder bullet.
- **Web guidance and critique fixes:** self-hosted scripts; the sheet's h1; a Resume key in the nav; a side column that follows the reader.
- **Copy:** a new Groom Lake Theory; "sessions +20%" cut; "41% of losses to 3 of 18"; one product name, EHSQ Enterprise; the six pull quotes that repeated body text cut; "articulating intent" in Bio.
- **Routes:** a 404 for unknown projects, canonical links, tab titles that name the project, `/work` and `/bio` redirects, a Skip to content key, and larger touch targets.
- **Builder clips re-recorded with fictional names** (Larkspur Programme Quality, Ashby): the ask, spec and trust clips, the film, the Work page still, and nine drift-wall tiles.
- **Blackbird intake re-recorded:** first aid now comes before the photo, and the film no longer draws the muster route.

This round asked one question: is the site that's live today safe to send, and what is the short list for the first week of applications? The full reports sit beside this file; `0-brief.md` is the brief.

---

## The bottom line

**Safe to send today, all five panels agree.** Round 5's one must-do, the Figma-versus-prototype contradiction, is fixed, and every panel checked it. The Blackbird intake now gives first aid before it asks for a photo. Every panel singled that out as the right call on agent behaviour in a safety product, and Anthropic and SpaceX moved up because of it. Route hygiene went from the engineers' weakest area to fine.

**The one must-do, raised independently by all five panels:** the Blackbird card on the Work page still plays the `evacuation` reel clip. It draws a route on a floor plan ("West stair · 52 m · about 1 min · then to muster point B"). That is exactly what this round took out of the film, because the Reflection says the navigation was cut. The clip also contradicts itself: the route ends at muster point B, while the roll call underneath reads Muster Point A. A visitor sees it before opening the sheet. The fix is to remove one word from `data-clips` (`work.html:1006`) and "an evacuation alert" from the reel's label, which takes about 2 minutes.

**Level: strong Staff, unchanged. Builder is still a credible Principal conversation.** The panels put it plainly: this round removed risk rather than adding evidence. What still holds the written case at Staff:
- the count behind 41%
- the period behind the 26-day baseline
- an agent-quality number
- the 9-designer move to Claude Code, which is on the résumé but not the site
- length

**Apply order (recruiters):**
- **Monday–Tuesday:** Harvey, Ramp, Microsoft and Stripe, plus Anthropic. Anthropic moves up because the intake fix was its condition.
- **Wednesday–Thursday:** Cognition, and Google if you have a referral.
- **First week of January:** Linear (after a Builder trim) and ElevenLabs.
- **Hold:** Apple and SpaceX until you have an answer on working on-site or relocating.

Lead with `/work/mazlan-builder`.

---

## Scorecard

| Measure | R1 (8 Dec) | R2 (9 Dec) | R3 (10 Dec) | R4 (11 Dec am) | R5 (11 Dec pm) | R6 (14 Dec) |
|---|---|---|---|---|---|---|
| Level read | Staff | Staff | Strong Staff | Same | Strong Staff; Builder a credible Principal conversation | **Same** |
| Advancing (recruiters) | 3 | 3 | 3 | 4 | 5 | **5; Anthropic firmer, Google and Cognition edging up** |
| Case-study scores (hiring managers) | GL 7.5 · BB 6.5 · MB 7 | GL 7.5 · BB 7.0 · MB 7 | GL 7.5 · BB 7.0 · MB 8.0 | Unchanged | GL 7.5 · BB 7.0 · MB 8.5 | **GL 8.0 · BB 7.5 · MB 8.5** |
| Hiring-manager findings, previous round's list | — | — | — | 6 fixed of 35 | 16 fixed, 5 partly, 12 not | **12 fixed, 3 partly, 11 not, 0 regressed (of 26)** |
| Claims "At risk" (PMs) | 10 of 37 | 13 of 41 | 16 of 48 | 16 of 54 | 6 of 59 | **3 of 63** |
| Visuals that contradict the text | 2 | 3 | 6 | 7 | 2 | **1** (the evacuation reel clip), plus 5 old wall tiles |
| Routes | — | — | — | — | soft 200s, no canonical | **404s, canonicals, per-project titles, redirects** |
| Throttled phone, case study readable | ~3.4 s | 3.37–3.46 s | 3.50–4.07 s | 3.59–3.95 s | 3.85–4.32 s | **3.57–3.69 s** (one run each) |
| Throttled phone, Builder LCP | — | 2.73 s | 8.40 s | 8.39 s | 2.78 s | **2.75 s** |
| Builder transfer on open, desktop | — | 2.36 MB | 10.9 MB | 11.6 MB | 11.4–12.6 MB | **13.2 MB** (film 7.65 MB; autoplay unchanged) |
| Résumé changed since the previous round | — | yes | no | no | yes | **no** |

The hiring managers moved Groom Lake up because its Theory now pairs two claims, each with a measured outcome. They moved Blackbird up because the intake order is right for a safety product. Builder holds at 8.5, firmer, because the origin story now reads one way.

---

## Verified before writing this

| Panel claim | How I checked | Result |
|---|---|---|
| The reel's evacuation clip draws a route; B against A | Frame at 1.5 s of `images/blackbird-screens/clips/evacuation-light.mp4`; `work.html:1006` | **Confirmed.** "West stair · 52 m · about 1 min · then to muster point B", a teal route on a floor plan, and "Muster Point A" below. `evacuation` is in `data-clips`. |
| "Participants trusted Mazlan because they could see its reasoning:" | grep `work.html` | **Confirmed**, `:1119`. Round 5's fix changed only "Workers" to "Participants". |
| Heading "Fewer deals lost due to an outdated UX" | grep | **Confirmed**, `:971`. |
| Film autoplay undoes `preload='metadata'` | `work.html:2398–2402` | **Confirmed in code.** The comment above it still says the film "streams as it plays rather than fetching the whole film on open". I didn't re-measure the 7.65 MB. |
| Re-recorded media on unchanged URLs | `curl -I` on `mazlan-builder-film.mp4` | **Confirmed:** `max-age=86400, stale-while-revalidate=604800`, and the same path as before. A browser that opened Builder before today can show the old clips for a day or more. |
| The 404 also carries a canonical | `curl /work/nope` | **Confirmed:** `noindex` and `rel=canonical` → `/work.html`. |
| Film shows agent-written tests and a regression gate the copy doesn't claim | Film frame at 26.5 s; grep `work.html` for "regression" | **Confirmed.** "Tests · NC-CSI-08 to NC-CSI-11", "Regression suite 48/48" and "Promote to Test". The word "regression" isn't in `work.html`. Whether it shipped is yours to say. |
| Old wall tiles still say "Emily Whitfield · Ideagen" | Frames of `images/mazlan-wall/clips/02.hd.mp4` and `14.hd.mp4` | **Confirmed** for 02 and 14. I didn't check 08, 09 or 21 (the designers name them). |
| Side column slices the title | `shots/seg-blackbird-desktop-02.png` | **Confirmed.** "Putting AI" is cut through mid-letter under the fade. |
| JTBD image shows "TBC" | Same screenshot | **Confirmed:** "TBC — to confirm before final submission", plus a grammar squiggle under "at the moment". |
| "High confidence" chip in the Blackbird intake | grep the app | **Confirmed**, `IntakeTriageView.swift:570`. It doesn't gate anything; it's a question to prepare for, not a contradiction. |
| Cover Recent Work key has no focus ring | `vermilion-key.css:10` uses `var(--signal)`; grep `index.html` | **Plausible:** the cover doesn't define `--signal`, so the outline colour is invalid. I didn't look at a screenshot; the engineers did. |
| 41% versus 3 of 18 versus the résumé's 17% | Arithmetic | 3/18 = 16.7%, so the three surfaces agree in substance. All five panels say this is format, not credibility. |

Not re-checked: the engineers' timing and transfer figures, the designers' brightness trace of the film, and every timestamp the panels cite in clips I didn't open.

---

## What got better (keep all of it)

- **The Builder origin story.** "The originals were Figma designs and an early coded prototype that engineering built from…" now agrees with the Reflection. Every panel marks it fixed; the hiring managers call it the candour Anthropic looks for.
- **First aid before the photo.** The order is Immediate Actions, then "Once he's at the eyewash, I need to see the pump." The hiring managers suggest using it as an interview answer: "In a safety incident the agent's first job is harm reduction, not documentation."
- **Fictional names in Builder.** Larkspur and Ashby are consistent across the film, the trust clip, nine wall tiles, the aria-labels and the card. The stepper completes and "?:" is fixed. The designers single out NC-CSI-11 at film 0:22 as the best agent beat on the site.
- **The Groom Lake Theory.** It's now two hypotheses with an outcome each. The PMs call it the best theory-to-outcome pairing on the site.
- **Routes.** Real 404s, canonicals, tab titles that name the project, redirects and tests. The Skip key works, as checked with the keyboard.
- **The provenance tags in `agentic-intake`** ("You said / Your photo / Inferred"). The designers' best visual proof of "every pre-filled field points back".

---

## This week

### Before the next link goes out (about 30 minutes, all S)

1. **Take `evacuation` off the Blackbird reel** (`work.html:1006`), and drop "an evacuation alert" from the label at `:1007`. All five panels. About 2 minutes.
2. **Blackbird `:1119`: "Participants could see its reasoning:"** It's the one causal overclaim left (PMs, hiring managers, recruiters). The 2/5 → 3.9/5 line that follows carries the trust claim honestly. About 2 minutes.
3. **Version the re-recorded media and the preview cards.** Add `?v=2` to the Builder and Blackbird film, clip and poster URLs that changed, and to `og:image` and `twitter:image` (engineers, recruiters). Without it, anyone who opened a link before today can still be served the 787/Wichita clips from cache. About 15 minutes; then re-scrape `/work/mazlan-builder` in LinkedIn's Post Inspector.
4. **The old wall tiles.** Take tiles 02, 08, 09, 14 and 21 out of the Builder wall's list until they're re-recorded (designers). That's a list edit at `work.html:1209`, about 5 minutes.

### A call only you can make

- **"41% of losses to 3 of 18."** Four panels would write "41% of losses to 17% (3 of 18)". It reads in one pass, and it matches the résumé without a re-export.
  - **Against:** you said "not quite 17%". It is 16.7%, which rounds to 17%.
  - **The real exposure is the 41%:** expect "41% of how many?" at Stripe, Google and Ramp. The PMs also note that the 95% interval on 3 of 18 runs from about 6% to 39%.
  - **The heading:** the PMs would change "Fewer deals lost due to an outdated UX" to "Losing less often on UX", so the heading stops promising a count.
- **The film's tests.** The Builder film shows Mazlan writing four tests and a 48/48 regression suite gating promotion (26–28 s). The copy never claims either (engineers).
  - If they shipped, add one clause to Autonomy Thresholds.
  - If not, they're the recreation going past what shipped, and the frames should go at the next re-cut.

### Soon (S–M)

- **Side column (designers):**
  - **What's wrong:** it slices its own title once it scrolls. "Putting AI" is cut in half on every Blackbird screen; Builder opens on an unlabelled role line.
  - **The fix:** keep the title whole. Either clip at a fact boundary, or let the title and facts scroll away above a sticky index.
- **Builder card:**
  - add "sole designer" to Role;
  - narrow the Theory to "self-service understanding and requests", so the card agrees with section 07.
  - Hiring managers.
- **Builder Impact:** the sentence "The speed came from the spec, not from removing the person." The hiring managers call it the cheapest Principal signal you have.
- **Résumé re-export:**
  - "(3 of 18)";
  - "and request changes in plain language";
  - "simulated incidents took 2 minutes instead of 7";
  - hyphenated words kept whole (they extract as "agentfirst" and "usercentered").
  - Recruiters, PMs.
- **Small fixes:**
  - The JTBD image: fill the "TBC" and remove the squiggle.
  - Captions in tracked capitals become sentence case (`work.html:508, 540`).
  - The cover key's focus ring: `var(--signal, #e08a3c)`.
  - Focus returns to the Open project key after closing a sheet opened from its own address.
  - The 404 drops its canonical and says there's no project at that address.

### At the next re-record (M)

- **Builder film:**
  - one theme;
  - end on Path to Prod;
  - re-take the poster without the "14 December 2026" date line.
- **Trust clip:** end in close-up on the alert and MZ-0417, and say "This takes a moment" instead of "several minutes".
- **Risk and hazard:** "Finalize specification" in sentence case; close-ups for risk.
- **Blackbird evacuation:** re-record without the route, and reconcile muster point A/B.
- **Blackbird film:** the muster frame shows "I'm safe" above the user's own row marked "Evacuating".
- **Intake cards:** sentence case, and "lock out" instead of "lockout".
- **`agentic-intake`:** cut from 55 s to about 30 s.
- **Film loading:** drop the film's autoplay and play it from the clips' observer.

### Have ready (not site edits)

- The count behind 41%.
- The period behind the 26-day baseline, and how many of the 47 came after launch.
- When Verdantix published, relative to the October launch.
- What the "High confidence" chip is computed from.
- Which of the post-apply checks and agent-written tests ran in production.
- The 9-designer migration: dates and one outcome.

---

## Where the panels disagree

- **The pull quotes.**
  - The designers' view:
    - The five that are left are well set.
    - But four are your own thesis lines in a `<blockquote>` with a rule, which makes "Mazlan never asks to be believed." read as if someone else said it.
    - Their fix: keep the rule only on the attributed customer quote, and set the other four as unruled statements.
  - Nobody else raised them. Your taste profile also counts a one-sided left border as a tell, which points the same way.
- **Caps.**
  - The designers refine their ruling: keep capitals on legends (keys, facts labels, section kickers, tags, era labels). Move full-sentence captions and Bio's "WHO AM I?" to sentence case.
  - Nobody else ruled.
- **The 41% format.** Four panels prefer "17% (3 of 18)". The recruiters call it optional and say no recruiter would notice. The engineers say an engineer won't read it as a contradiction.
- **Builder length.** The hiring managers and Linear's reader want about 400 words cut (Monaco ¶2, "Ideagen is ambitious", the "headspace" opener, the MIT sentence, half of the "discourse" paragraph). The others list it under "can wait".
- **The Bio measure.** The designers say the measure is right. The roughly 270 px gap beside the text is acceptable, and they'd only close it on the grid if it bothers you.

---

## New interview questions this round

1. "41% of losses": how many losses was that? Who coded the reason, and did they know a new UI was being demoed? (PMs)
2. 3 of 18 has an interval reaching about 39%. What result by Q2 would convince you, and what would tell you it didn't work? (PMs)
3. Your reel shows a route to a muster point, but your Reflection says navigation was cut. What does the shipped direction show a worker? (PMs; moot once the clip is off)
4. Builder says Mazlan's self-assessments were too inconsistent to voice uncertainty, yet Blackbird shows "High confidence". What is that computed from? (PMs)
5. Did Mazlan write tests and run a regression suite in production? (Engineers)
6. Why compare Blackbird with the web tool rather than the old mobile apps? (PMs)
7. You left Builder in June and it launched in October. Who designed through launch? (Hiring managers)
8. Where's the self-service if every customer request goes to an engineer? Answer: understanding and writing requests are the self-service; making changes waits on the thresholds. (Hiring managers)

---

## Method and limits

- **Capture.**
  - Playwright with real Chrome on the live site:
    - 182 screenshots;
    - page text for desktop and phone;
    - contact sheets for all 42 videos.
  - I checked that video frames paint, on `seg-mazlan-builder-desktop-00`.
- **Panels.**
  - Five background agents, read-only, each reading its own round 5 report first.
  - The engineers ran one cold measurement per cell, with round 5's method recreated in the scratchpad.
  - The other panels' findings rest on the capture, the repo and the prototypes' source.
- **Verification.**
  - Every claim this synthesis leans on is in the table above.
  - Where I didn't check something myself, I say so.
- **What this round didn't do.**
  - No real devices.
  - No sound.
  - LinkedIn not checked.
  - The company reads are simulated from widely known practice.
