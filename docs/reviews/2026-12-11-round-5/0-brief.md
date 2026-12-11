# Committee brief: portfolio review for Brian Studwell (brianwstudwell.com), 11 Dec 2026, afternoon (round 5)

## The candidate
- Brian Studwell, Staff Product Designer at Ideagen (enterprise EHSQ software: safety, quality, risk for regulated industries). Earlier: DevonWay, Toyota Research Institute, LexisNexis, Ravel Law. Full résumé at review5/resume.pdf and in review5/text/llms.txt.
- Based in Rochester, NY. Seeking **Staff or Principal** product design roles (he decided this on 10 Dec; "Head of Design" is no longer a target), remote or hybrid (Northeast office monthly). Available end of January 2027.
- Goal: get hired at a top tech company (Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition, ElevenLabs or peers) as a highly compensated product designer.
- Cover line: "Agents do the work. People own the outcome. I design the space in between." (unchanged since round 2).
- He was an English major and a writer; he writes long, with idioms ("down to the studs"). Reviewers should not ask him to flatten his voice, but can say where length costs him.

## The portfolio's state
This is ROUND 5, run the same day as round 4, after he worked through round 4's 'today's list'. He intends to start applying on Monday 14 or Tuesday 15 December, so this round's key question is readiness: what, if anything, must still change before he applies, and what can wait. Three case studies (project "sheets" that open over the Work page at /work/<slug>): Groom Lake (flagship web app redesign + Praxis agent-first design system), Blackbird (mobile field app combining three apps, with an agent called Mazlan), Mazlan Builder (AI-assisted configuration). Plus Bio, Experiments (interactive experiments/labs), a design system page ("Matte"), and `llms.txt` (downloads as brian.md from the nav, for recruiting agents).

## Materials (all paths absolute)
Base: /private/tmp/claude-501/s/720696193412/scratchpad/review5/
- text/*.txt — the full visible text of each page as captured from the live site today, desktop and phone (sheet text = the whole case study).
- shots/ — screenshots from the live site, captured in real Google Chrome (video frames paint). `<page>-<desktop|phone>-fold.png` = first screen. `seg-<page>-<desktop|phone>-NN.png` = the page/case study scrolled in order, one screen at a time (desktop 1440×900, phone 390×844). Sheets: groom-lake, blackbird, mazlan-builder; plus work. Other pages: `*-full.png` full-page.
- clips/ — a contact sheet for EVERY video on the site: `<name>-sheet.png`, one frame every 2.5 s, 4×4 grid, read left-to-right then down, timestamps burned in. `clips/INDEX.txt` gives each clip's length and resolution.
- resume.pdf — the résumé that downloads from Bio.
- Source repo (read-only!): /Users/brianstudwell/Projects/Portfolio 2026 — work.html (all case-study copy, video tags and aria-labels), bio.html, index.html, llms.txt, api/work.mjs, vercel.json, DESIGN.md (his recorded design rules), docs/decided-against.md (ideas he declined), images/ (all posters, clips and the new images/og/ link-preview cards).
- The Mazlan Builder prototype source is on this machine (read-only): /Users/brianstudwell/Projects/Personal/Mazlan Builder Extended (and the worktree /Users/brianstudwell/Projects/Personal/mazlan-risk, where the risk review, post-apply check and hazard card were built). Use it to judge prototype-side fixes, not only the recordings.
- The live site is https://www.brianwstudwell.com; the captures are what a visitor sees.

## Settled calls (he decided these; critique only if you think one is seriously costing him, and say so explicitly as "revisit a settled call")
- Monaco/app screenshots stay (test data, no customers). The Groom Lake prototype link is gone from the Work page and llms.txt.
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
- The Mazlan Builder clips are Brian's code recreation of what shipped (the originals were Figma designs); he confirms everything in the clips shipped. The sheet now says so. Don't treat recent prototype git dates as evidence the features are new.
- The upsell card in the Builder intro film stays (his call, 11 Dec: "It only flashes for a moment"; in docs/decided-against.md).
- Statuses (his words, 11 Dec): "Groom Lake is live with select customers. Blackbird is paused".
- Verdantix referred to Builder's capability but didn't name Builder; the copy now credits Ideagen. 26 → 4 days is an average over 47 change requests, July (early testing) to end of October (live).
- The Wichita sentence in Autonomy Thresholds stays as is (his call).
- The sheet sign-off reads "Hiring? Email • Resume" (his wording).
- Phone tagline sizes, the Menu key height and the board's corners are settled craft calls from this session.

## Rules for you
- READ-ONLY. Do not edit any file, do not run git, do not start servers. Write only your final report as your reply.
- Look at the screenshots and contact sheets yourself (the Read tool shows images) — at minimum the fold of every page, a real sample of each case study on desktop AND phone, and the contact sheets for anything that changed. Read all three case-study texts in full, the bio, the work page, llms.txt and the résumé.
- Be generous but critical. Specific beats general: quote the line, name the section/screenshot/clip timestamp, say what to change and what to change it to where possible.
- Evidence standard: say what you actually looked at. Don't invent facts about Brian or the companies; when you characterise a company's bar, keep it to widely known hiring practices and be explicit that it's your read. When a clip shows prototype UI, check it against what the copy claims was built and shipped — say plainly where they disagree.

## Round 5: what changed since round 4 (this morning), and what to do about it
Earlier syntheses and your panel's earlier reports are in /Users/brianstudwell/Projects/Portfolio 2026/docs/reviews/2026-12-08/ (round 1), 2026-12-09/ (round 2), 2026-12-10/ (round 3) and 2026-12-11/ (round 4). README.md in each is the synthesis. Read the round 4 synthesis and your own panel's round 4 report first.

Changes since round 4, per git (PRs #132–#136, plus prototype PR #2):
- **Mazlan Builder personas and clips:** Emily Whitfield is the Aerostar Structures customer in Request Change; Priya Raman (Ideagen) applies in Make Change. The ask, spec, risk, trust and hazard clips were re-recorded; the intro film re-cut (risks in the spec, dependency map out, asterisk fix, no Boeing/787 line; 28.8 s). Changes go to Build, then Test and UAT.
- **Builder truth pass:** the Intro ends "The clips on this page are from a working recreation I built in code. The original designs were created in Figma, so I rebuilt what shipped to show it in action." Intro says "understand an implementation and request changes". A lead-in names Make Change vs Request Change before the trust clip. The Spec credits its edge case to the Toulouse and Querétaro request. "It wasn't feasible at the time due to Mazlan's inconsistent self-assessments." The citations claim became "Claims can be traced back to the logic that Mazlan used to make them." Autonomy Thresholds: above the threshold the spec goes to a second engineer.
- **Builder outcomes:** an Outcome row on the sheet; Verdantix worded "found natural-language configuration at only 2 of 23 vendors, Ideagen among them" on card, sheet, Impact and llms.txt; 26 → 4 "across 47 change requests from early testing in July to the end of October".
- **Résumé v1.5:** project names and one metric each, "~"/"benchmark" in the Summary, 26 → 4 across 47 requests, Verdantix reworded, Blackbird "prototyped and piloted" with the 7-person pilot, "allowed customers to answer their own configuration questions", AALL "2016 New Product Award", Swift.
- **Link previews:** cards re-rendered (Mazlan now the hazard-estimate screen with Priya · Ideagen; name in sentence case; Groom Lake cropped), og:url/og:image on www; Blackbird description "A plan and native prototype to unify three mobile safety apps, with an agent that shows its work."
- **Statuses and small claims:** Groom Lake "Live with select customers", 7 → 3 "in the beta"; Blackbird "paused" throughout, "7-person pilot", film caption "Highlights from the Blackbird prototype."; "a complete set of Jobs to be Done" → "the Jobs to be Done".
- **Build:** the sheet film no longer preloads ('metadata'; 'none' with reduced motion) but still autoplays; phone titles capped so "Configuration" fits; light-mode tags at 3:1; llms.txt links absolute (www) with per-project /work/ links; a "Hiring? Email • Resume" sign-off ends every sheet.

**Not done yet** (verify rather than assume): the split-flap board still says PILOT for Blackbird (Brian edits it in the lab). The drift-wall clips weren't re-shot (may show the old Ideagen badge). Builder film is still ~8 MB and autoplays. Per-slug tab titles/canonical, 404 for unknown slugs, uppercase CSS, crops for clip legibility, the stepper in clips, the JTBD "TBC" image, an agent-quality number.

**What this round should weight:** (1) grade round 4's today's list item by item; (2) check the new claims for soundness and exact consistency across card, sheet, llms.txt, résumé and previews; (3) a clear verdict on readiness to apply Monday, with a short must-do list (if any) and what can wait. Be brief where nothing changed.

In addition to your normal deliverable, add at the top:
- **Round-over-round:** for your panel's round 4 findings, mark Fixed / Partly fixed / Not fixed / Regressed, with evidence. Be brief per line.
- **New issues** introduced by the changes.
- **Score movement:** wherever your panel gave a score or verdict in round 4, give today's and say why it moved or didn't.
- **Before Monday:** your panel's must-do edits (only what would change a hiring decision), ordered, with effort (S/M/L) and evidence; then what can wait.
Keep the per-company section, but be brief where nothing changed.
