# Committee brief: portfolio review for Brian Studwell (brianwstudwell.com), 11 Dec 2026 (round 4)

## The candidate
- Brian Studwell, Staff Product Designer at Ideagen (enterprise EHSQ software: safety, quality, risk for regulated industries). Earlier: DevonWay, Toyota Research Institute, LexisNexis, Ravel Law. Full résumé at review4/resume.pdf and in review4/text/llms.txt.
- Based in Rochester, NY. Seeking **Staff or Principal** product design roles (he decided this on 10 Dec; "Head of Design" is no longer a target), remote or hybrid (Northeast office monthly). Available end of January 2027.
- Goal: get hired at a top tech company (Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition, ElevenLabs or peers) as a highly compensated product designer.
- Cover line: "Agents do the work. People own the outcome. I design the space in between." (unchanged since round 2).
- He was an English major and a writer; he writes long, with idioms ("down to the studs"). Reviewers should not ask him to flatten his voice, but can say where length costs him.

## The portfolio's state
This is ROUND 4. Brian is in the refining and editing phase and will use this round to plan today's work, so the ranked editing pass is the most important part of every report. Three case studies (project "sheets" that open over the Work page at /work/<slug>): Groom Lake (flagship web app redesign + Praxis agent-first design system), Blackbird (mobile field app combining three apps, with an agent called Mazlan), Mazlan Builder (AI-assisted configuration). Plus Bio, Experiments (interactive experiments/labs), a design system page ("Matte"), and `llms.txt` (downloads as brian.md from the nav, for recruiting agents).

## Materials (all paths absolute)
Base: /private/tmp/claude-501/s/609546476190/scratchpad/review4/
- text/*.txt — the full visible text of each page as captured from the live site today, desktop and phone (sheet text = the whole case study).
- shots/ — screenshots from the live site, captured in real Google Chrome (video frames paint). `<page>-<desktop|phone>-fold.png` = first screen. `seg-<page>-<desktop|phone>-NN.png` = the page/case study scrolled in order, one screen at a time (desktop 1440×900, phone 390×844). Sheets: groom-lake, blackbird, mazlan-builder; plus work. Other pages: `*-full.png` full-page.
- clips/ — a contact sheet for EVERY video on the site: `<name>-sheet.png`, one frame every 2.5 s, 4×4 grid, read left-to-right then down, timestamps burned in. `clips/INDEX.txt` gives each clip's length and resolution.
- resume.pdf — the résumé that downloads from Bio.
- Source repo (read-only!): /Users/brianstudwell/Projects/Portfolio 2026 — work.html (all case-study copy, video tags and aria-labels), bio.html, index.html, llms.txt, api/work.mjs, vercel.json, DESIGN.md (his recorded design rules), docs/decided-against.md (ideas he declined), images/ (all posters, clips and the new images/og/ link-preview cards).
- **New this round:** the Mazlan Builder prototype source is on this machine (read-only): /Users/brianstudwell/Projects/Personal/Mazlan Builder Extended (and the worktree /Users/brianstudwell/Projects/Personal/mazlan-risk, where the risk review, post-apply check and hazard card were built). Use it to judge prototype-side fixes, not only the recordings.
- The live site is https://www.brianwstudwell.com; the captures are what a visitor sees.

## Settled calls (he decided these; critique only if you think one is seriously costing him, and say so explicitly as "revisit a settled call")
- Monaco/app screenshots stay (test data, no customers). The Groom Lake prototype link was removed from the Work page record on 11 Dec (llms.txt may still link it; note any inconsistency).
- The inter-team conflict story in Blackbird stays.
- Experiments stay in the nav, to show curiosity with AI tools.
- He accepts some friction (cover toy, split-flap board, the sheet).
- Order of 2026 work and timeline facts are as stated on the page.
- Every research/analytics claim must be bulletproof — flag any claim that isn't.
- Visuals should show shipped work or working prototypes, not process artefacts (journey maps, sticky notes). Don't recommend adding those.
- Taglines are Title Case on purpose; elsewhere sentence case is the rule.
- The footer was removed on purpose (everything in it is in the nav; Email sits next to LinkedIn).
- The "Work in progress" notice was removed on purpose (10 Dec) and is not coming back.
- Case-study clips have no captions in Mazlan Builder for now; captions may come later.
- Project roles on the records read "Lead Designer" (job title lines stay "Staff Product Designer").
- Groom Lake's tag is "Embedded AI" (replacing "Pervasive AI").
- Link-preview descriptions describe the project rather than lead with a metric (his call).
- Work page tags are deliberately quieter than the project name (about 3:1 contrast; he was told it is below AA 4.5:1). Flag only if you think it costs him seriously.
- Demo clips stay on the story (no upsells or side offers) and show the process stepper.

## Rules for you
- READ-ONLY. Do not edit any file, do not run git, do not start servers. Write only your final report as your reply.
- Look at the screenshots and contact sheets yourself (the Read tool shows images) — at minimum the fold of every page, a real sample of each case study on desktop AND phone, and the contact sheets for anything that changed. Read all three case-study texts in full, the bio, the work page, llms.txt and the résumé.
- Be generous but critical. Specific beats general: quote the line, name the section/screenshot/clip timestamp, say what to change and what to change it to where possible.
- Evidence standard: say what you actually looked at. Don't invent facts about Brian or the companies; when you characterise a company's bar, keep it to widely known hiring practices and be explicit that it's your read. When a clip shows prototype UI, check it against what the copy claims was built and shipped — say plainly where they disagree.

## Round 4: what changed since round 3 (10 Dec), and what to do about it
Earlier syntheses and your panel's earlier reports are in /Users/brianstudwell/Projects/Portfolio 2026/docs/reviews/2026-12-08/ (round 1), 2026-12-09/ (round 2) and 2026-12-10/ (round 3). README.md in each is the synthesis; 1-recruiters.md … 5-engineers.md are the panel reports. Read the round 3 synthesis and your own panel's round 3 report first.

Changes since round 3, per git (PRs #127–#131):
- **Work-in-progress notice removed** from the Work page.
- **Link previews:** Open Graph and Twitter tags on every page; `/work/<slug>` now goes through a Vercel function (`api/work.mjs`, routed in `vercel.json`) that gives each case study its own og:title, description and 1200×630 card (`images/og/*.png`). The Work page's title is now "Work · Brian Studwell".
- **Mazlan Builder card and sheet facts:** Outcome now "Change requests reach UAT in 4 days on average, down from 26 / Benchmark configuration tasks fell from ~3 hours to ~20 minutes / Named by Verdantix's 2026 Green Quadrant as one of only two natural-language configuration tools across 23 EHS vendors" ("ounce of capability", "40+ customers", "support requests" gone). Team "Director of Product, Director of Solutions Engineering, Application Engineers, SMEs". Time "February–June 2026".
- **Blackbird:** Time "August–November 2026"; Intro now "In August 2026…".
- **Groom Lake:** Theory rewritten ("We weren't losing deals on capability. We were losing in the demo…"); tag "Embedded AI"; the "Try the prototype" key removed from its Work page record.
- **Roles:** all three records/sheets say "Lead Designer".
- **Bio:** "Staff or Principal roles". llms.txt brought in line (roles, dates, Mazlan team/outcomes, Groom Lake's 26 beta organizations).
- **Work page craft:** all Matte parts at one elevation; on phones, titles at 12.5vw (two lines; Mazlan's three), the Menu key as tall as the docked board, the docked board's fold animation, more space under taglines, Open project's arrow points up; quieter tags; the phone video scrubber matched to its keys.

**Not done yet** (verify rather than assume): the résumé PDF is unchanged since round 2 (byte-identical per git). None of round 3's Builder clip fixes were made: no "these clips are from the prototype" line, the Emily / apply-path contradictions, The Spec's misattributed example, the "wasn't feasible" sentence, the Wichita link, the re-record (Boeing, upsell at 0:13.5, stepper), crops for legibility, trims. Film `preload = 'auto'` is still at `work.html:2374`. Captions, 404 handling, uppercase CSS, the JTBD "TBC" image and the Blackbird status question ("paused" vs Brian saying "the work is still ongoing") are open. Two facts are known inconsistent: the Judge Analytics award (Bio "2016 New Product Award", llms.txt "2016 Product of the Year"); llms.txt still links the Groom Lake prototype.

**What this round should weight:** Brian will plan today's work from this report. Weight toward (1) grading round 3's Tier 1 editing-day list item by item, (2) checking that the new outcome claims and link previews are sound (do the previews render, are the card claims sourced and consistent across card, sheet, llms.txt and résumé), and (3) a short, ordered list of what to do **today**, with effort. Be brief where nothing changed.

In addition to your normal deliverable, add at the top:
- **Round-over-round:** for your panel's round 3 findings, mark Fixed / Partly fixed / Not fixed / Regressed, with evidence. Be brief per line.
- **New issues** introduced by the changes.
- **Score movement:** wherever your panel gave a score or verdict in round 3, give today's and say why it moved or didn't.
- **Today's list:** your panel's top 5 edits for today, ordered, each with effort (S/M/L) and the evidence behind it.
Keep the per-company section, but be brief where nothing changed.
