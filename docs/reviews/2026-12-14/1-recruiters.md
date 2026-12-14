# Recruiters panel, round 6 (14 Dec 2026)

**What I looked at.** I read BRIEF.md first, then the round 5 synthesis and our round 5 report. I read these in full: the three sheet texts (desktop), Work, Bio, cover and llms.txt as captured live, and the résumé PDF (both pages). `cmp` shows the PDF is identical to the repo copy, which is dated 11 Dec 15:00.

Screenshots: the folds of work (desktop and phone), cover (desktop), bio (desktop and phone) and mazlan-builder (desktop and phone), plus seg-mazlan-builder-desktop-06 and -18, seg-mazlan-builder-phone-12, seg-groom-lake-desktop-14, seg-blackbird-phone-02 and seg-work-phone-07.

Contact sheets: mazlan-builder-ask, -film and -trust, blackbird-film, agentic-intake and evacuation-light. The Builder OG card.

Source (read-only): `api/work.mjs`, `vercel.json`, the og, title and canonical tags in the heads, the `data-clips` lines in work.html, and `script.js:776` in the Builder prototype.

The company views are my reads of widely known recruiting practice, not inside knowledge.

---

## Round-over-round (our round 5 list)

| # | Round 5 finding | Today | Evidence |
|---|---|---|---|
| 1 | Builder Intro vs Reflection (Figma vs code) | **Fixed** | The Intro now reads "The originals were Figma designs and an early coded prototype that engineering built from. Both stay with Ideagen…". It agrees with the Reflection's "building directly from my prototype". |
| 2 | llms.txt "opened configuration to customer administrators" | **Fixed** | Now "allowed customers to answer their own configuration questions and request changes in plain language." |
| 3 | "man-hours" / Bio "6 years" | **Fixed** / **settled** | The card reads "By hours spent". "6 years" is correct, per the brief. |
| 4 | Split-flap PILOT | **Settled** | His call on 14 Dec. Not re-flagged. |
| 5 | Sign-off at the end of the Work page on phones | **Not fixed** | seg-work-phone-07 still ends on the glyph tile. |
| 6 | 404 for unknown slugs; `mazlan-actions` | **Fixed** | `api/work.mjs` returns 404 with noindex for unknown ids. `mazlan-actions` is gone from `data-clips` (`work.html:1006`). |
| 7 | Blackbird product name and caption | **Fixed** | The caption reads "Functional focus areas for Blackbird." The alt reads "EHSQ Enterprise Mobile at the centre". |
| 8 | 787 and Wichita in the Builder UI | **Fixed** | The film shows "Larkspur Programme Quality" and "Ashby → Ashby, Toulouse, Querétaro". The trust clip shows "Airworthiness Engineer – Ashby". |
| 9 | Builder length | **Partly** | Scroll height went from 15,121 to 14,989 px, mostly from the cut pull quotes. The desktop text is still about 4,200 words. |
| 10 | Blackbird intake re-record | **Fixed** | agentic-intake: "Immediate Actions" (Minimize Exposure, Decontaminate, Identify, Isolate) appears in frames 5–8, before the camera opens in frame 9. The film matches. |
| 11 | Caps transforms | **Not fixed** | Still a decision for him. |
| — | Route hygiene (this-week list) | **Fixed** | Tab titles read "Groom Lake · Brian Studwell". There are canonicals, and `/work` and `/bio` redirect (`vercel.json`). |
| — | Résumé hyphen breaks (nit) | **Not fixed** | The PDF is unchanged. Text extraction still gives "agentfirst", "usercentered" and "case-lawderived". |
| — | Film weight and autoplay | **Not fixed** | Per the brief; I didn't re-measure. |
| — | Cache-busted og:image | **Not fixed** | `p.image = ${SITE}/images/og/${id}.png`, with no version query. |

**Score movement.** Both round 5 must-dos are fixed, and so is every "while you're in there" item that wasn't settled. Of the 11 editing-pass items: 7 fixed or settled, 1 partly fixed, 3 not fixed, and none of the three would change a hiring decision. **Advancing companies stay at 5** (Stripe, Anthropic, Microsoft, Harvey, Ramp). Anthropic is firmer, because the intake clip that was its one condition is fixed. Google and Cognition both edge up but stay at maybe.

---

## New issues (and known items verified)

1. **The Blackbird reel's evacuation clips still draw the route** (verified, known). evacuation-light, frames 1–3: "West stair · 52 m · about 1 min · then to muster point B", with a drawn path on a floor plan. "evacuation" is still in the reel's `data-clips` (`work.html:1006`). The film had this removed for good reason: the Reflection says "Turn-by-turn guidance to a muster point… we cut those flows… the navigation had to go."
   - A recruiter won't catch it, but an Anthropic or Apple hiring manager could.
   - Fix: drop `evacuation` from `data-clips` (one word, S) or re-record without the route.
2. **On desktop, the sticky CLOSE key sits on top of a clip's fullscreen key** when a video has scrolled to the top (seg-groom-lake-desktop-14: "CLOSE" over the expand icon). It looks like a bug in a screenshot. Cosmetic, S.
3. **The deal figure mixes units on the card and in the sheet facts** ("fell from 41% of losses to 3 of 18"). *Revisit a settled call, lightly:* only the sheet's Impact gives the window ("in the six months before… since"). On the card, a skimmer reads a percentage next to a fraction with no timeframe and stops to do the arithmetic. "fell from 41% of losses to 17% (3 of 18)" keeps his honesty about n and reads in one pass. Low cost, S. Your call.
4. **The prototype's Request Change ending disagrees with the sheet** (`script.js:776`): "copy it from the panel and hand it to a Nonconformance module administrator". The sheet says Request Change "ends with the spec going to an engineer." It isn't in any clip; it only matters if he demos Request Change live.
5. **"Participants trusted Mazlan because they could see its reasoning:"** (Blackbird 04) still claims a cause. The PMs' round 5 fix was to drop "trusted … because". Not a recruiter issue; I'm noting it for the synthesis.

No typos in the new copy. The Bio line ("until prompting LLMs made articulating intent a valuable skill") is good for a recruiter: it turns the English degree into an AI asset in one clause, in his voice.

---

## Panel verdict

The site that's live today is safe to send. Both round 5 must-dos landed. The re-recorded Builder and Blackbird clips now match their copy, with fictional names, first aid before the photo, and the stepper completing. The route work means a pasted `/work/mazlan-builder` link opens with a named tab and a correct canonical. What remains is a résumé re-export, a cache-bust and one reel clip, and none of them should hold back an application going out this week.

---

## Per company (today · movement · the one change)

- **Stripe: yes (unchanged).** One change: have the 26-day baseline's period ready for the screen.
- **Anthropic: yes (firmer).** The intake fix removes our only condition. One change: pull the evacuation clip from the reel before a hiring-manager loop.
- **Google: maybe (edging up).** "3 of 18" gives the after-count. The 41% still has no count behind it. One change: the number of deals behind the 41%, ready for the screen or in the sheet.
- **Microsoft: yes (unchanged).** One change: the move of 9 designers to Claude Code on the site (it's still only on the résumé and in llms.txt; the Groom Lake Reflection covers only the two designers on his team).
- **SpaceX: not yet (unchanged).** One change: an on-site or relocation stance.
- **Harvey: yes (unchanged).** One change: lead the outreach note with Ravel and LexisNexis.
- **Ramp: yes (unchanged).** Nothing blocking.
- **Apple: not yet (unchanged).** One change: an on-site stance.
- **Linear: maybe (unchanged).** Builder is about 130 px shorter. One change: trim Builder by about 400 words (the "ambitious company" paragraph, the "headspace" opener, the MIT sentence).
- **Cognition: maybe, leaning yes (edging up).** The film's "47 of 48 tests pass" and Build → Test → UAT now match the copy. One change: one sentence in 03 The Spec on agent-written tests as a gate.
- **ElevenLabs: maybe (unchanged).** One change: a voice or dictation moment. The Blackbird intake's "Voice · 0:16" bubble already gets close; mention it in the outreach note.

---

## Editing pass, ranked

| Rank | Edit | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Re-export the résumé | PDF dated 11 Dec. Extraction gives "agentfirst" and "usercentered". The Builder bullet lacks "request changes". "41% to 17%" | "…fell from 41% to 17% of losses (3 of 18)"; add "and request changes in plain language"; keep the hyphenated words on one line | S, 15 min |
| 2 | Cache-bust og:image and re-scrape | `api/work.mjs` image URL has no version | `?v=3` on og:image and twitter:image here and in the four static heads; then LinkedIn Post Inspector on `/work/mazlan-builder` | S, 15 min |
| 3 | Evacuation clip in the reel | evacuation-light frames 1–3; `work.html:1006` | Remove `evacuation` from `data-clips` | S, 2 min |
| 4 | CLOSE over the fullscreen key | seg-groom-lake-desktop-14 | Offset the sticky Close, or give the clip controls a top inset | S |
| 5 | Card deal figure (settled; optional) | Work card and sheet facts | "41% of losses to 17% (3 of 18)" | S |
| 6 | Work page sign-off on phones | seg-work-phone-07 | Reuse the sheet's "Hiring? Email • Resume" | S |
| 7 | Builder trim | ~4,200 words | Cut about 400 words | M |
| 8 | Film weight and autoplay | Brief; `work.html` preload code | Play from the IntersectionObserver | S–M |
| 9 | Caps | Mono labels site-wide | Per the product designers' ruling | M |

---

## Consistency table

| Item | Résumé | Site | llms.txt | Status |
|---|---|---|---|---|
| Groom Lake deal figure | "41% to 17% of losses" | "41% of losses to 3 of 18" (the sheet adds the window) | Same as the site | **Same fact (3/18 = 16.7%), different form.** See below. |
| Groom Lake SUS, 7→3, team | Team ✓ | ✓ | ✓ | OK |
| Builder customer capability | "answer their own configuration questions" | "learn… and request changes" | "…and request changes in plain language" | **Résumé undersells slightly**; aligns at re-export |
| Builder 26→4, n=47 | ✓ | ✓ plus July–October | ✓ plus window | OK |
| Builder 3h→20m, Verdantix | ✓ | ✓ | ✓ | OK |
| Builder origin | — | Intro and Reflection agree | — | **Fixed** |
| Blackbird pilot | "incident capture fell from 7 minutes to 2" | "2 minutes instead of 7" | Résumé wording | OK |
| Blackbird status | Prototyped and piloted | Paused (board PILOT, settled) | Paused | OK |
| Blackbird visuals vs text | — | Film fixed; the reel's evacuation clip still routes | — | **Mismatch (visual)** |
| 9-designer move | ✓ | Not on the site | ✓ | Gap, not a conflict |
| Dates, titles, 11 years, ARR, +35%, award, TRI ~250, contact | ✓ | ✓ | ✓ | OK |

**How much "41% to 17%" against "3 of 18" matters: very little.** They are the same number; 3 of 18 is 17%. No recruiter will flag it, and a hiring manager who reads both sees the site giving the n, which helps credibility. The real exposure is the same on every surface: the 41% has no count behind it, and 18 is a small denominator over about 3.5 months. Expect "41% of how many?" at Google and Stripe. Putting "(3 of 18)" on the résumé makes the three surfaces read alike. Do it at the next re-export; it isn't a blocker.

---

## Level and comp read

**Level: strong Staff (unchanged). Builder is a credible Principal conversation.** This round's clip fixes remove the last "are the visuals honest?" drag from Builder and Blackbird. What still holds the paper read at Staff:
- no agent-quality number (edit, revert or override rate);
- no count behind the 41%;
- the 9-designer move isn't on the site;
- length.

The most reachable stretch targets are still Microsoft Principal and Stripe Staff or Senior Staff. Anthropic is plausible at Staff.

**Comp (unchanged; public, self-reported ranges, not re-checked):** Staff about $300k–$500k TC; Principal or Senior Staff about $450k–$700k+. A Rochester address may put him in a lower geo band at Google, Microsoft or Stripe; remote-first companies are less affected. His Northeast hybrid cadence in llms.txt is specific and helps.

---

## Apply now?

**Yes, today's site is safe to send.** If he wants it, do the résumé re-export and the cache-bust (about 30 minutes) before the first LinkedIn post or InMail that pastes a link. Applications through ATS portals don't need to wait for either.

**Order:**
1. **Mon 14 – Tue 15:** Harvey, Ramp, Microsoft, Stripe (as planned), **plus Anthropic.** It moves up because the intake clip was its condition and it's fixed. Pull the evacuation clip before a hiring-manager loop.
2. **Wed 16 – Thu 17:** Cognition, plus Google if he has a referral; Google's pipeline is slow, so queuing it before the holidays costs nothing. Have the 41% count ready.
3. **First week of January:** Linear (after the Builder trim) and ElevenLabs. Google too, if there's no referral.
4. **Hold:** Apple and SpaceX until he has an on-site or relocation stance.

Lead every outreach with `https://www.brianwstudwell.com/work/mazlan-builder`. Recruiter calendars thin out from about 19 December, so screens booked this week land in early January, which fits an end-of-January start.

---

## This week

**Must-do, only what would change a decision (all S):**
1. **Re-export the résumé:** "(3 of 18)" after 17%, "and request changes in plain language" on Builder, and the hyphenated words kept whole. 15 minutes. *Evidence:* the PDF dated 11 Dec and the extraction artefacts. It's the document every ATS and hiring manager reads.
2. **Cache-bust og:image and re-scrape `/work/mazlan-builder` in LinkedIn Post Inspector** before pasting links. 15 minutes. *Evidence:* `api/work.mjs` image URLs are unversioned.
3. **Pull `evacuation` from the Blackbird reel** before any Anthropic or Apple hiring-manager loop. 2 minutes. *Evidence:* evacuation-light frames 1–3 against the Reflection's "the navigation had to go".

**Not site edits, but have them ready:** the count behind 41%; the period behind the 26-day baseline, and how many of the 47 requests came after the October launch; the one-line "why now"; a LinkedIn headline reading "Staff Product Designer" that links to `/work/mazlan-builder`. I couldn't check LinkedIn.

**Can wait:** the CLOSE and fullscreen overlap; the Work page sign-off on phones; the card's deal-figure wording (settled; optional); the Builder trim; film autoplay and weight; caps; the Request Change wording in the prototype (only if demoed); "Participants trusted Mazlan because…"; and from the brief's not-done list, "Finalize Specification" casing in the risk and hazard clips and on the OG card, the poster's date stamp, "This can take several minutes" in the trust clip, the pull-quote border and phone clip legibility.
