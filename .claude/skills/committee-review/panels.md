# Panel prompts

Five background agents, launched in one message. Replace `<BASE>` with the round's capture folder (absolute), `<PREV>` with the previous round's folder (e.g. `docs/reviews/2026-12-10`), `<N>` with the round number, and `<FOCUS>` with what changed this round (from the brief). Each panel voices one person from each of: Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition, ElevenLabs — "each voicing their own read (be explicit it's a read)".

Every prompt starts:

> You are chairing the <PANEL> panel of a hiring committee reviewing a product designer's portfolio, ROUND <N>. First read the shared brief: <BASE>/BRIEF.md — it lists all materials, rules (read-only, no edits), and the round-<N> instructions (read the previous synthesis <PREV>/README.md and your panel's previous report <PREV>/<file> first; grade each finding Fixed/Partly/Not fixed/Regressed with evidence).

## 1. Recruiters (`1-recruiters.md`)
Panel: one senior design/technical recruiter or sourcer per company, grounded in widely known recruiting practice.
Lens: the first 30 seconds and first 3 minutes; clarity of level, scope, companies, outcomes; contact/résumé/LinkedIn findability; the WIP notice; the cover line; llms.txt/brian.md for AI sourcing; résumé quality and exact consistency with site and llms.txt (re-check every earlier mismatch); location fit; comp/level read; red flags and typos; phone experience; <FOCUS>. Is he ready to apply, and to whom first?
Deliverable (~1,500–2,500 words): round-over-round table first; new issues; panel verdict (3 sentences); per-company advance verdict (yes/maybe/not yet) with movement and the one change that would move them; ranked editing pass with evidence, fix, effort S/M/L; consistency table; level/comp read; "apply now?" with an order.

## 2. Design hiring managers (`2-hiring-managers.md`)
Panel: one design director / head of design who hires Staff and Principal designers, per company.
Lens: Staff/Principal evidence — scope, ambiguity, influence, strategy, judgment, trade-offs, quality, outcomes. Read all three case studies in full; <FOCUS>. Individual vs team contribution, problem/theory/outcome logic, metric credibility, what to cut, what's missing; the three studies as a set; which to present onsite and how to cut it to 20 minutes.
Deliverable (~2,000–3,000 words): round-over-round table; new issues; verdict with level read; per-company reads with movement; case-study critique with a 1–10 score each and movement from last round's scores (give them in the prompt); ranked editing pass with effort; positioning advice; onsite plan.

## 3. Peer product designers (`3-product-designers.md`)
Panel: one Staff/Principal product designer per company.
Lens: craft. Every desktop and phone segment of the study that changed, its contact sheets in <BASE>/clips, and its posters/images straight from the repo. Legibility at the size it plays (desktop and phone), pacing and length, contradictions with the copy, placement, captions (DESIGN.md's rules), the prototype UI's own craft. Then the rest of the site's earlier craft findings, including any all-caps text (Brian's standing rule is no all-caps anywhere).
Deliverable (~2,000–3,000 words): round-over-round table; new issues; verdict; per-company reads; a visual-by-visual critique with timestamps; remaining craft issues; ranked polish pass with effort; what to keep.

## 4. Product managers (`4-product-managers.md`)
Panel: one senior/group PM who interviews designers, per company.
Lens: product thinking and rigor. Re-run the full claims audit across all three studies, Work, Bio, llms.txt and the résumé: every number rated Solid / Needs context / At risk, with last round's rating beside it (give last round's At-risk count in the prompt). Check whether visuals show things the copy says didn't ship. Problem framing, theory→outcome, trade-offs, partnership, AI strategy and failure handling. Brian may be able to get deal counts but has only percentages for 41%→17%; a researcher designed the SUS study; he may not have agent accuracy data — prefer fixes achievable with honest sourcing.
Deliverable (~2,000–3,000 words): round-over-round table; new issues; verdict; per-company reads; full claims audit table; critique per study; ranked editing pass with effort; new interview questions.

## 5. Engineers (`5-engineers.md`)
Add to the opening: "You MAY run read-only measurements against the live site (curl; Playwright with `channel: 'chrome'`, at `<PW_PATH>`), with scripts only inside <SCRATCH>/eng<N>/. Earlier rounds' scripts may be in <SCRATCH>/eng*/ — reuse them so measurements are comparable; if they're gone (another machine), recreate the method from <PREV>/5-engineers.md."
Panel: one staff/senior front-end or design engineer per company.
Lens: (a) engineering-partnership signals in the studies, especially <FOCUS>; does the copy overclaim against the visuals? (b) the build: page weight, requests, largest assets, time to readable content on desktop and throttled phone (390×844 DPR 3, 4× CPU, 150 ms RTT, 1.6/0.75 Mbps) for /work.html and each /work/<slug>; video preload and bytes over a visit; console errors; every href/src; meta/OG; 404s; focus and contrast; llms.txt; and every earlier open bug. Say exactly what was measured; one run per cell is fine if stated.
Deliverable (~1,800–2,800 words): round-over-round table; new defects; verdict; per-company reads (brief); measurements table with method and last round's figures; bugs ranked with reproduction and file:line; ranked fixes with effort.
