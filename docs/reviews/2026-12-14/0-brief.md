# Committee brief: portfolio review for Brian Studwell (brianwstudwell.com), 14 Dec 2026 (round 6)

## The candidate
- Brian Studwell, Staff Product Designer at Ideagen (enterprise EHSQ software: safety, quality, risk for regulated industries). Earlier: DevonWay, Toyota Research Institute, LexisNexis, Ravel Law. Full résumé at review6/resume.pdf and in review6/text/llms.txt.
- Based in Rochester, NY (6 years). Seeking **Staff or Principal** product design roles, remote or hybrid (Northeast office monthly). Available end of January 2027.
- Goal: get hired at a top tech company (Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition, ElevenLabs or peers) as a highly compensated product designer.
- Cover line: "Agents do the work. People own the outcome. I design the space in between." (unchanged since round 2).
- He was an English major and a writer; he writes long, with idioms. Reviewers should not ask him to flatten his voice, but can say where length costs him.

## The portfolio's state
This is ROUND 6, three days after round 5. Round 5 said "ready to apply on Monday" after one sentence was fixed. He is applying now (Monday 14 / Tuesday 15 December). This round's question: **is the site as it stands today safe to send, and what is the short list for the next week of applications?** Three case studies (project "sheets" that open over the Work page at /work/<slug>): Groom Lake (flagship web app redesign + Praxis agent-first design system), Blackbird (mobile field app combining three apps, with an agent called Mazlan), Mazlan Builder (AI-assisted configuration). Plus Bio, Experiments, a design system page ("Matte"), and `llms.txt` (downloads as brian.md from the nav, for recruiting agents).

## Materials (all paths absolute)
Base: /private/tmp/claude-501/s/353375163766/scratchpad/review6/
- text/*.txt — the full visible text of each page as captured from the live site today, desktop and phone (sheet text = the whole case study).
- shots/ — screenshots from the live site, captured in real Google Chrome (video frames paint). `<page>-<desktop|phone>-fold.png` = first screen. `seg-<page>-<desktop|phone>-NN.png` = the page/case study scrolled in order, one screen at a time (desktop 1440×900, phone 390×844). Sheets: groom-lake, blackbird, mazlan-builder; plus work. Other pages: `*-full.png` full-page.
- clips/ — a contact sheet for EVERY video on the site: `<name>-sheet.png`, one frame every 2.5 s, 4×4 grid, read left-to-right then down, timestamps burned in. `clips/INDEX.txt` gives each clip's length and resolution.
- resume.pdf — the résumé that downloads from Bio.
- Source repo (read-only!): /Users/brianstudwell/Projects/Portfolio 2026 — work.html (all case-study copy, video tags and aria-labels), bio.html, index.html, llms.txt, api/work.mjs, vercel.json, DESIGN.md (his recorded design rules), docs/decided-against.md (ideas he declined), images/ (all posters, clips, images/og/ link-preview cards, images/mazlan-wall/ drift-wall clips, images/blackbird-screens/ reel clips).
- Prototype sources (read-only): Mazlan Builder at /Users/brianstudwell/Projects/Personal/Mazlan Builder Extended; Blackbird (SwiftUI app) at /Users/brianstudwell/Projects/Personal/Blackbird. Use them to judge prototype-side fixes, not only the recordings.
- The live site is https://www.brianwstudwell.com; the captures are what a visitor sees.

## Settled calls (he decided these; critique only if you think one is seriously costing him, and say so explicitly as "revisit a settled call")
- Monaco/app screenshots stay (test data, no customers). The Groom Lake prototype link is gone.
- The inter-team conflict story in Blackbird stays.
- Experiments stay in the nav, to show curiosity with AI tools.
- He accepts some friction (cover toy, split-flap board, the sheet).
- Order of 2026 work and timeline facts are as stated on the page.
- Every research/analytics claim must be bulletproof — flag any claim that isn't.
- Visuals should show shipped work or working prototypes, not process artefacts. Don't recommend adding those.
- Taglines are Title Case on purpose; elsewhere sentence case is the rule.
- The footer was removed on purpose. The nav holds Work, Bio, Experiments, then LinkedIn, Email, Resume and brian.md (DESIGN.md, 12 Dec).
- The "Work in progress" notice was removed on purpose and is not coming back.
- Case-study clips have no captions in Mazlan Builder for now.
- Project roles read "Lead Designer" (job title lines stay "Staff Product Designer").
- Groom Lake's tag is "Embedded AI".
- Link-preview descriptions describe the project rather than lead with a metric.
- Work page tags are deliberately quieter than the project name (about 3:1).
- The Mazlan Builder clips are Brian's code recreation of what shipped; the sheet says so. Don't treat prototype git dates as evidence features are new. The prototype now uses fictional names (Larkspur Programme Quality, the Ashby site) in place of identifiable customer details; that is deliberate.
- The upsell card in the Builder intro film stays (docs/decided-against.md).
- Statuses: Groom Lake is live with select customers; Blackbird is paused. **The split-flap board keeps the word PILOT for Blackbird** (his call, 14 Dec: "Do not change the split board. Keep the word Pilot"; in docs/decided-against.md). Don't flag it again.
- Verdantix referred to Builder's capability but didn't name Builder; the copy credits Ideagen. 26 → 4 days is an average over 47 change requests, July to end of October.
- The Wichita sentence in Autonomy Thresholds stays in meaning (now "Ashby" after the rename).
- The sheet sign-off reads "Hiring? Email • Resume".
- **Groom Lake deal figure** (his words, 14 Dec): "3 losses out of 18 that were flagged as ux-related" in the period after the new UI. The page now says "fell from 41% of losses to 3 of 18". He has not given a count behind the 41%.
- **One product name:** "EHSQ Enterprise" everywhere (he chose it 14 Dec).
- **Pull quotes:** the six that repeated body text were cut; the five that appear only as quotes stay (his call, 14 Dec).
- **Blackbird film:** the drawn muster route was removed because the Reflection says indoor wayfinding was cut; the film now shows the "I'm safe" check-in and the muster roll call.
- The vermilion key's legend stays at the 13px Matte legend (he reverted a larger label on 11 Dec).
- Bio: "6 years" in Rochester is correct.

## Rules for you
- READ-ONLY. Do not edit any file, do not run git, do not start servers. Write only your final report as your reply.
- Look at the screenshots and contact sheets yourself (the Read tool shows images) — at minimum the fold of every page, a real sample of each case study on desktop AND phone, and the contact sheets for anything that changed. Read all three case-study texts in full, the bio, the work page, llms.txt and the résumé.
- Be generous but critical. Specific beats general: quote the line, name the section/screenshot/clip timestamp, say what to change and what to change it to where possible.
- Evidence standard: say what you actually looked at. Don't invent facts about Brian or the companies; when you characterise a company's bar, keep it to widely known hiring practices and be explicit that it's your read. When a clip shows prototype UI, check it against what the copy claims was built and shipped — say plainly where they disagree.

## Round 6: what changed since round 5 (11 Dec afternoon)
Earlier syntheses and your panel's earlier reports are in /Users/brianstudwell/Projects/Portfolio 2026/docs/reviews/2026-12-08/ (round 1), 2026-12-09/ (2), 2026-12-10/ (3), 2026-12-11/ (4) and 2026-12-11-round-5/ (5). README.md in each is the synthesis. Read the round 5 synthesis and your own panel's round 5 report first.

Changes since round 5, per git (PRs #137–#145, plus prototype PRs):
- **Round 5 fixes (#137):** Builder's origin line now reads "The originals were Figma designs and an early coded prototype that engineering built from…"; the Groom Lake Impact heading; Blackbird participants and pilot wording ("incidents took 2 minutes instead of 7"); llms.txt Builder bullet.
- **Web guidance (#138):** Lenis and NumberFlow self-hosted; scrollbar gutter; the sheet's title is its h1 with h2 sections; cover sound pauses with the tab.
- **Critique fixes (#139, #140):** Resume key in the nav; Bio's resume key is the vermilion primary; larger sheet Close key; the sheet's side column follows the reader to the contents (the section index no longer cut off at 900px tall).
- **Copy (#141):** Groom Lake Theory now ends "…it would stop costing us deals. If we applied AI where it saved real work, people would finish that work faster."; "sessions per week rose 20%" cut; Blackbird caption "Functional focus areas for Blackbird."; `mazlan-actions` off the Blackbird reel.
- **Small edits (#142):** unknown /work/<slug> answers 404 (noindex); canonical links on every page; a project's address and open sheet name it in the tab title; /work and /bio redirect; "Skip to content" on Work and Bio; ~44px touch targets on the drift-wall pause and cover keys; Bio text held to ~78 characters a line; Groom Lake "41% of losses to 3 of 18"; "hours" not "man-hours"; "best-in-class" removed; the Blackbird focus-areas map says "EHSQ Enterprise Mobile"; six repeating pull quotes cut.
- **Builder clips (#143):** prototype renamed "787 Programme Quality" → "Larkspur Programme Quality" and Wichita → Ashby; "?:" label fixed; "Artifacts" spelled one way; the stepper completes after a change is made. Re-recorded the ask, spec and trust clips and posters, the intro film (28.8 s, 7.84 MB), the Work page still, and nine drift-wall clips (customer tiles as Emily · Aerostar in Request Change, engineer tiles as Priya · Ideagen).
- **Blackbird (#144):** the app's intake now gives Immediate Actions (first aid) before asking for a photo. Re-recorded `mazlan-intake-light/-dark` and `agentic-intake`; re-cut the intro film (30 s) without the muster route.
- **Bio (#145):** "until prompting LLMs made articulating intent a valuable skill."

**Not done yet** (verify rather than assume): the résumé PDF still says "41% to 17%" (the site says "3 of 18"); og:image URLs aren't cache-busted; the Builder film still autoplays (preload undone); the period behind the 26-day baseline and how many of the 47 requests came after launch aren't on the page; the risk and hazard clips and the Builder og card still show "Finalize Specification" in title case; the Builder film poster shows a recording date; the trust clip says "This can take several minutes"; Blackbird's reel evacuation clips may still show the route; the five remaining pull quotes have a one-sided left border; uppercase mono labels; phone clip legibility; Builder length (~3,700 words).

**What this round should weight:** (1) grade round 5's "Before Monday" and "This week" lists item by item; (2) check the re-recorded clips (Builder ask/spec/trust/film/wall; Blackbird intake clips and film) against the copy and the prototypes; (3) check exact consistency of every claim across card, sheet, llms.txt, résumé and previews (the 41%/3-of-18 mismatch with the résumé is known — say how much it matters); (4) a verdict on whether today's site is safe to send, and the short list for the next week. Be brief where nothing changed.

In addition to your normal deliverable, add at the top:
- **Round-over-round:** for your panel's round 5 findings, mark Fixed / Partly fixed / Not fixed / Regressed, with evidence. Be brief per line.
- **New issues** introduced by the changes.
- **Score movement:** wherever your panel gave a score or verdict in round 5, give today's and say why it moved or didn't.
- **This week:** your panel's must-do edits (only what would change a hiring decision), ordered, with effort (S/M/L) and evidence; then what can wait.
Keep the per-company section, but be brief where nothing changed.
