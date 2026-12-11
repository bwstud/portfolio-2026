# Recruiters panel, round 5

**What I looked at.** BRIEF.md; the round 4 synthesis and our round 4 report, read first. In full: the three sheet texts, Work (desktop, phone, after-wip), Bio, cover and llms.txt; the résumé PDF (both pages; `cmp` shows it is identical to the repo copy). Screenshots: work-desktop-fold, cover-phone-fold, mazlan-builder-phone-fold, seg-mazlan-builder-phone-28, seg-groom-lake-phone-25 and seg-work-phone-07. All three `images/og/*.png` cards. Contact sheets: mazlan-builder-film, -trust and -ask. Source, read-only: `api/work.mjs`, `vercel.json`, the og tags in four heads, and the sign-off and preload code in work.html (`:2379`, `:2388`).

**Capture caveat.** The desktop captures of Work and Groom Lake were taken at 15:37–15:38, before PR #136 reached the CDN. They still show "Live", "In a pilot" and no "in the beta". The phone and after-wip captures (15:40 onward) and the source show the new wording, so I graded from those. These are not regressions.

The company views below are my reads of widely known recruiting practice, not inside knowledge.

---

## Round-over-round (our round 4 list and new issues)

| # | Round 4 finding | Today | Evidence |
|---|---|---|---|
| 1 | Résumé rewrite | **Fixed** | Projects are named, each with a metric: 41%→17%, 26→4 "across 47 requests" and "7-person pilot… 7 minutes to 2". "Led 2 other designers"; "~3 hours to ~20 minutes" and "benchmark" in the Summary; Swift in Tools; "2016 New Product Award". |
| 2 | Builder shipped-vs-prototype line, Make/Request lead-in, Spec example | **Fixed**, with a new contradiction (New issue 1) | Intro: "The clips on this page are from a working recreation I built in code…" The trust lead-in names Make Change and Request Change. The Spec credits its edge case to "Extend critical safety item capture to Toulouse and Querétaro." |
| 3 | Outcome row, n and window, Verdantix in the sheet | **Fixed** | The phone fold shows an OUTCOME row with "across 47 requests from July to October". 08 Impact names Verdantix and "assessed 23 vendors". One wording is used across card, sheet, résumé and llms.txt. |
| 4 | Cross-surface consistency sweep | **Mostly fixed** | Award, team size, Groom Lake "Live with select customers", the prototype link removed from llms.txt, absolute and per-slug links, and "7-person" on the card are all done. Bio still says "I've been here for 6 years" (`bio.html:183`). |
| 5 | Sign-off on sheets and on the Work page (phone) | **Partly** | "Hiring? Email • Resume" ends all three sheets (seg-mazlan-builder-phone-28, seg-groom-lake-phone-25). The Work page on phone still ends on the glyph tile (seg-work-phone-07). |
| 6 | og URLs to www | **Fixed** | `SITE = 'https://www.brianwstudwell.com'`; the four static heads use www. |
| 7 | Film preload | **Fixed** | `'metadata'`, or `'none'` under reduced motion (`:2388`). The film is still 7.98 MB and autoplays. |
| 8 | "Wasn't feasible" narrowed | **Fixed** | Now reads "…due to Mazlan's inconsistent self-assessments." The Wichita sentence is settled. |
| 9 | Builder OG card | **Fixed** | Defect Code hazard estimate, "Priya Raman · Ideagen", "Goes to a second engineer for review". No 787 and no Emily. |
| 10 | Title in the card footer (offered) | Not taken | Footer reads "Brian Studwell" only. Fine. |
| 11 | Blackbird status, product name, "complete", TBC image | **Partly** | "Paused" now on facts, sheet and llms.txt, and "stalled" is gone. "Complete" is gone. Names still drift: the caption says "Ideagen EHSQ Enterprise Mobile app" and the alt says "EHSQ-E Mobile". The split-flap still says PILOT (`work.html:808`). |
| 12 | Nexus timing | **Fixed** (it already was) | Round 4 synthesis. Our round 4 "not fixed" was wrong. |
| 13 | Groom Lake card crop | **Fixed** | "Hypochlorite spray at line break, Area 3" reads whole. |
| 14 | 404 for unknown slugs; `mazlan-actions` | **Not fixed** | `withPreview` returns the page for unknown ids, and `data-clips` still lists `mazlan-actions` (`:1003`). |
| 15 | Builder re-record | **Partly** | Emily is the Aerostar customer in Request Change and Priya applies in Make Change, through Build, Test and UAT. "787 Programme Quality" and "Wichita" are still visible in the UI text of the film (frames 6 and 10) and the trust clip (frames 4–5). The text is illegible at page size. |
| 16 | Blackbird intake re-record | **Not fixed** | Per the brief. |
| 17 | Cut about 400 words from Builder | **Not fixed** | Scroll height went from 14,829 to 15,121. |
| 18 | Caps transforms | **Not fixed** | The mono uppercase labels remain. |
| R4-new 8 | `/work/nonexistent` returns 200 | **Not fixed** | See #14. |

**Score movement.** Of the 18 editing-pass items, 10 are fixed (counting Nexus), 4 partly, 3 not fixed, and the offered card title wasn't taken. Every item that changes a hiring decision is done. The rest is polish and video work. Advancing companies go from 4 to 5: Anthropic moves to yes (wave 2).

---

## New issues

1. **Builder's Intro and Reflection now contradict each other on Figma versus code.**
   - Intro (`work.html:1231`): "The original designs were created in Figma, so I rebuilt what shipped."
   - Reflection (`:1328`): "it was the first project where the dev team I worked with was building directly from my prototype instead of referencing a Figma file," and "I was producing prototypes that test participants thought were the real product."

   A careful hiring manager reads both on one page and asks: "If engineering built from your code prototype, why is this a recreation, and why do you say the originals were Figma?" You know which is true; make the two sentences agree. If both are true (designs in Figma, a coded prototype that couldn't leave Ideagen's environment), say so in the Intro: "My original prototype ran inside Ideagen's environment and the designs lived in Figma, so I rebuilt what shipped in code to show it in action." **S, 10 minutes. This is the one must-do.**
2. **llms.txt's Builder Experience bullet overclaims against the résumé and sheet.** It says "…and opened configuration to customer administrators." The résumé says "allowed customers to answer their own configuration questions", and the sheet says customers request changes while engineers apply them. A sourcing agent will quote the llms.txt line. Use the résumé wording, plus "and request changes in plain language." **S, 2 minutes.**
3. **"By man-hours spent"** is on the Work card (`:1197`), while llms.txt says "By hours spent". Use one, preferably "hours"; some screeners notice gendered terms. **S.**
4. **The split-flap still flips to PILOT for Blackbird**, while every other surface says paused. A recruiter reads PILOT as "current", and that is the first status they see. It's in the lab, and it can wait. **S.**
5. **The 26-day baseline has no window.** The 4-day figure now has one (July to October, 47 requests), but "26 days" doesn't say what period it averages. A Google- or Stripe-style screen will ask. Have the answer ready; it doesn't need to go on the site. **Interview prep.**

No typos found in the new copy. The new Builder card claims match across card, sheet, résumé, llms.txt and preview (table below).

---

## Panel verdict

Round 4's list landed almost in full. The résumé is finally rewritten and it's good: named projects, one honest metric each, hedges in the right places. The Builder sheet now says what its clips are, who applies changes and how the outcomes were counted. The link previews show a clean, on-message screen. One sentence pair in Builder (Intro against Reflection) now contradicts itself, and llms.txt overclaims in one line; both are ten-minute fixes. **He is ready to apply on Monday 14 December once those two are fixed.**

---

## Per company (today · movement · the one change)

- **Stripe: yes (firmer; now in wave 1).** The rewritten résumé was our condition: precise, hedged and metric-per-project, which suits a written culture. One change: the 26-day baseline window, ready for the screen.
- **Anthropic: yes (up from maybe, leaning yes).** The truth pass removes the "are these clips real?" risk, and the Builder trust, risk and second-engineer gates are exactly on-thesis. The Blackbird intake that asks for a photo before first aid is unchanged. One change: fix or pull that clip before the hiring-manager loop. It doesn't need to hold up the application.
- **Google: maybe (unchanged).** 26→4 now has its n, but 41%→17% still has no deal count. One change: the number of lost deals behind each percentage.
- **Microsoft: yes (unchanged).** One change: the 9-designer Claude Code move on the Work page or Bio (it's on the résumé and in llms.txt only).
- **SpaceX: not yet (unchanged).** One change: an on-site or relocation stance.
- **Harvey: yes (unchanged, firm).** One change: surface Ravel and LexisNexis on the Work page or in the outreach note.
- **Ramp: yes (firmer).** The "across 47 requests" clause was our round 4 ask, and it's done. One change: none blocking.
- **Apple: not yet (unchanged).** One change: a location or on-site stance.
- **Linear: maybe (unchanged).** Builder got longer (15,121 px). One change: a short "In short" block or a trimmed Builder.
- **Cognition: maybe, leaning yes (up).** Make Change versus Request Change, Build→Test→UAT, and "47 of 48 tests pass" in the film now match the copy. One change: one sentence in 03 The Spec on agent-written tests and gates.
- **ElevenLabs: maybe (unchanged).** One change: a voice or dictation moment.

---

## Before Monday

**Must do (only what would change a hiring decision):**

1. **Make the Builder Intro and Reflection agree on Figma versus the code prototype** (`work.html:1231` and `:1328`). S, 10 minutes. *Evidence: New issue 1.*
2. **In llms.txt's Builder Experience bullet, change "opened configuration to customer administrators"** to the résumé wording plus "and request changes in plain language." S, 2 minutes. *Evidence: New issue 2.*

That's all. Everything else can wait.

**While you're in there (1 minute each):**
- Bio "6 years" → "nearly 7".
- "man-hours" → "hours".

**Can wait (this month or after wave 1):**
- Split-flap PILOT → PAUSED.
- Sign-off at the end of the Work page on phones.
- 404 for unknown slugs; drop `mazlan-actions`.
- One Blackbird product name.
- The JTBD "TBC" image.
- 787 and Wichita out of the Builder UI text at the next re-record.
- Film weight (8 MB, autoplaying on cellular).
- Builder trim.
- Caps.
- The Blackbird intake re-record, before any Anthropic hiring-manager loop.

**Not site edits, but do them before Monday:**
- Have a one-line "why now" ready ("Blackbird was paused in a reorganization; I'm looking for Staff or Principal work in high-consequence AI").
- Have the 26-day baseline window ready.
- Check that your LinkedIn headline says "Staff Product Designer" and links to brianwstudwell.com/work/mazlan-builder.

---

## Editing pass, ranked

| Rank | Edit | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Builder Intro vs Reflection (Figma vs code) | `:1231` vs `:1328` | One Intro sentence that is true for both | S |
| 2 | llms.txt Builder "opened configuration" | llms.txt Experience, Ideagen bullet 2 | The résumé wording plus "request changes" | S |
| 3 | Bio "6 years"; "man-hours" | `bio.html:183`; `work.html:1197` | "nearly 7"; "hours" | S |
| 4 | Split-flap PILOT | `work.html:808` | PAUSED | S |
| 5 | Work page phone sign-off | seg-work-phone-07 | Reuse the sheet sign-off | S |
| 6 | 404 for unknown slugs; `mazlan-actions` | `api/work.mjs`; `:1003` | Return 404; drop the clip | S |
| 7 | Blackbird product name and TBC image | `:1055–1056` alt and caption | One name | S |
| 8 | 787 and Wichita in Builder clip UI | film frames 6 and 10; trust frames 4–5 | At the next re-record | M |
| 9 | Builder length | 15,121 px | Cut about 400 words (the "ambitious company" paragraph, the "headspace" opener, the MIT sentence) | M |
| 10 | Blackbird intake re-record | agentic-intake | First aid before the photo | M |
| 11 | Caps transforms | mono labels site-wide | Per DESIGN.md | M |

---

## Consistency table (re-checked line by line)

| Item | Résumé v1.5 | Site | llms.txt | Status |
|---|---|---|---|---|
| Level target | (not stated; fine) | Bio: Staff or Principal | Staff or Principal, twice | OK |
| Groom Lake team | Led 2 other designers | Led 2 designers | Led 2 other / led 2 | **Fixed** |
| Groom Lake status | — | Facts: Live with select customers; board LIVE | live with select customers | **Fixed** (the board is fine) |
| Groom Lake 7→3 | — | Card: "in the beta"; sheet: beta context | "in the beta" | **Fixed** |
| Groom Lake 41→17 | ✓ | ✓ | ✓ | OK (no deal count anywhere) |
| Groom Lake prototype link | — | Removed | Removed | **Fixed** |
| Ravel award | 2016 New Product Award | Bio: same | Same | **Fixed** |
| Builder 3h→20m | "~", benchmark | "~", benchmark | "about", benchmark | **Fixed** |
| Builder 26→4 | across 47 requests | Card: 47; facts: July–October; Impact: early testing in July to end of October | Same | **Fixed** |
| Builder Verdantix | 2 of 23 EHS vendors, Ideagen among them | Same, plus "the capability it describes is Mazlan Builder" | Same | **Fixed** |
| Builder customer capability | "answer their own configuration questions" | "learn… and request changes" | Experience: "**opened configuration to customer administrators**" | **Mismatch (llms.txt)** |
| Builder status | Live since Oct 2026 | Beta Aug, live Oct | Same | OK |
| Builder origin of clips | — | Intro "designs in Figma" vs Reflection "built from my prototype" | — | **Contradiction (on the site)** |
| Blackbird status | "Prototyped… and piloted" | Facts and sheet: paused; board PILOT | Paused | OK except the board |
| Blackbird pilot n | 7-person | Card and facts: 7-person | 7-person | **Fixed** |
| Blackbird name | Blackbird | Caption and alt vary | Blackbird | Minor drift |
| Swift | Tools ✓ | Sheet | Tools ✓ | **Fixed** |
| Years in Rochester | — | "6 years" | — | Not fixed (nearly 7) |
| "Hours" | — | Card: "man-hours" | "hours" | Minor |
| Links in llms.txt | — | — | Absolute www, per slug, résumé absolute | **Fixed** |
| Previews | — | www og:url and og:image; clean Builder card | — | **Fixed** |

Dates, titles, 11 years, ARR $6M→$18M, engagement +35%, the 9-designer move, TRI ~250, location, phone and email match everywhere.

**Résumé quality (v1.5).** Strong. It fits on two pages with page 2 about half empty, has a clean single-column layout that ATS can parse, and every project is named with a metric. Two nits, neither urgent:
- The Builder bullet runs to five lines; "Live with customers since Oct 2026" could start its own sentence.
- Line-end hyphens ("agent-first", "user-centered", "case-law-derived") extract as "agentfirst" and similar in some parsers. Re-export with those words kept on one line if it's cheap.

---

## Level and comp read

**Level: strong Staff (unchanged); Builder is Principal-shaped, and now more credible.** The truth pass removed the main credibility drag: clips labelled, gates explained, outcomes with n and window. What still holds the paper read at Staff:
- no agent-quality number (error or override rate);
- no deal counts behind 41%→17%;
- the 9-designer migration is off the site;
- Builder's length.

The most reachable stretch targets are still Microsoft Principal and Stripe Staff/Senior Staff, with Anthropic now plausible at Staff.

**Comp (unchanged; public, self-reported ranges, not re-checked):**
- Staff: about $300k–$500k TC.
- Principal or Senior Staff: about $450k–$700k+.
- A Rochester address may land in a lower geo band at Google, Microsoft or Stripe. Remote-first companies are less affected.

---

## Apply now?

**Yes: Monday 14 December, after the two 10-minute fixes.** Recruiter calendars thin out from about 19 December, and screens booked this week land in the first week of January, which fits an end-of-January start.

**Order:**
1. **Monday 14:** Harvey, Ramp, Microsoft, Stripe. Stripe no longer waits, because the résumé is done.
2. **Wednesday 16 – Thursday 17:** Anthropic, Cognition. Fix or pull the Blackbird intake clip before an Anthropic hiring-manager loop, not before applying.
3. **First week of January:** Google (with deal counts), Linear (after a Builder trim), ElevenLabs.
4. **Hold:** Apple and SpaceX until he has an on-site or relocation stance.

Lead every outreach with `https://www.brianwstudwell.com/work/mazlan-builder`. Its card now shows the right screen, the right persona and the second-engineer gate.
