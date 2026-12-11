# Recruiter panel, round 4: brianwstudwell.com, 11 Dec 2026

**What I looked at**
- **Documents:** BRIEF.md, the round 3 synthesis and our round 3 report, all read first. Then, in full: llms.txt, the Work page text, Bio, cover and the Mazlan Builder sheet. I grepped Groom Lake and Blackbird for earlier claims, and read the résumé PDF (both pages; `cmp` confirms it is byte-identical to the repo copy).
- **Screenshots:** cover desktop fold, Work desktop and phone folds, seg-work-phone-07, Builder phone fold, seg-mazlan-builder-phone-27, and all four `images/og/*.png` cards.
- **Code:** `api/work.mjs`, `vercel.json`, and the og: and twitter: tags in work.html, bio.html and index.html.
- **Live checks:** read-only `curl` requests with LinkedInBot and Slackbot user agents against the live site, to confirm what an unfurler receives.

The company views below are my reads of widely known recruiting practice, not inside knowledge.

---

## Round-over-round (our round 3 findings and editing pass)

| # | Round 3 finding | Today | Evidence |
|---|---|---|---|
| 1 | Résumé: one metric, no project names, "3-designer", no Swift, award name, no "~"/"benchmark" in Summary | **Not fixed** | `cmp` shows the PDF is identical. The Summary still says "cut configuration tasks from 3 hours to 20 minutes" with no "~" or "benchmark". It still says "Led a 3-designer team". There is no 26→4, 41→17 or 7→2. |
| 2 | WIP notice | **Fixed** | No "Work in progress", "placeholders" or "Go boldly" in either Work capture. work-desktop-fold.png opens straight onto Groom Lake. |
| 3 | Level target muddled | **Fixed** | Bio reads "Staff or Principal roles", and llms.txt says the same in both places (Contact and Who he is). |
| 4 | Builder card: "ounce", "40+ customers", "support requests" | **Fixed** | All three are gone from every capture. The card now has three outcome lines. |
| 5 | Builder Team row drift | **Fixed** | Card, sheet and llms.txt all read "Director of Product, Director of Solutions Engineering, Application Engineers, SMEs". |
| 6 | Link previews / sheet titles | **Fixed (previews); titles deliberately not** | Live `/work/mazlan-builder` with a LinkedInBot user agent returns the right og:title, description, 1200×630 image and alt. The tab title stays "Work · Brian Studwell", which is his call and fine. |
| 7 | Builder facts panel has no Outcome row | **Partly** | The Work card has Outcome now. The sheet's facts panel still ends at STATUS (mazlan-builder-phone-fold.png), while Groom Lake and Blackbird panels have Outcome. |
| 8 | Builder "the clips are the prototype" line, Emily, "went live", Boeing | **Not fixed** | Nothing new in the sheet text. **Boeing's reach grew:** see New issue 1. |
| 9 | Spec example credited to the wrong request; "wasn't feasible"; Wichita link | **Not fixed** | Sheet text is unchanged: the "dust inhalation" attribution, "It wasn't feasible at the time." |
| 10 | Contact at the end of a sheet or the Work page on phone | **Not fixed** | The Work page on phone ends on a decorative glyph tile (seg-work-phone-07.png). Builder ends at Reflection point 3 with only CLOSE at the top (seg-…-phone-27.png). The mailto has no visible address, and the résumé link is only on Bio. |
| 11 | Groom Lake STATUS "Live" | **Not fixed** | Facts panel "Live"; split-flap "LIVE" (work-desktop-fold.png); llms.txt "Status: live". The sheet itself says "The opt-in beta opened in mid-October." |
| 12 | n for 41%→17% and Builder benchmark; "(7-person)" on Blackbird card | **Not fixed** | The Blackbird card still says "In a pilot…". Groom Lake gives a baseline period but no deal count. The Builder Impact section says "participants" but gives no number. |
| 13 | Nexus timing | **Not fixed** | Groom Lake desktop text has "over the following months" at line 291 and "right away" at line 369. |
| 14 | brian.md: absolute URLs, Website line, slug links | **Not fixed** | Still `/work.html` and `/brian-studwell-resume.pdf`, and it still links the Groom Lake prototype, which was removed from the Work page on 11 Dec. |
| 15 | One product name for Blackbird | **Not fixed** | The sheet still uses "NextGen EHS Mobile app" (caption), "new Ideagen EHSQ Enterprise Mobile app" (caption) and "EHSQ-E Mobile" (alt). |
| 16 | JTBD "complete set" | **Not fixed** | Blackbird desktop text, line 101. |
| 17 | Bio "6 years", "then… then", award name | **Not fixed** | He moved in early 2020, so it's nearly 7 years by now. Bio still says "New Product Award" while the résumé and llms.txt say "Product of the Year". |
| 18 | `mazlan-actions` on the Work page | **Not fixed** | It's still in `data-clips` (the line moved to work.html:999). |
| 19 | Blackbird intake ordering and hero route (before Anthropic) | **Not fixed** | Per the brief; the clips are unchanged. |
| 20 | Builder length | **Not fixed** | The scroll height is still 14,829 px, identical to round 3. |
| 21 | Film preload | **Not fixed** | `video.preload = 'auto'` at work.html:2374. |

**Score movement.** Of our ten round 3 editing-pass items, three are done (WIP, level, previews) and one is mostly done (the card-claims pass, plus the Team row). That covers everything that was a one-file site edit. Everything that touches the résumé, the Builder sheet's prose, or the Groom Lake and Blackbird claims is untouched. Net: the first 30 seconds on the site improved. The résumé, which most screens start from, has not moved in three rounds.

---

## New issues

1. **The Builder link-preview image ships the round 3 data problems to every paste.** `images/og/mazlan-builder.png` shows:
   - "787 Programme Quality" in bold (the Boeing-adjacent mock data)
   - "Wichita"
   - the "Emily Whitfield · Ideagen" badge.

   At LinkedIn feed size (about 550 px wide) and Slack's (about 360 px), the UI text is unreadable, so the risk is low until someone clicks through. Still, the card is now the first image of his best case study anyone sees. Fix it with the re-record. If the re-record waits, re-crop the card to the chat column without the sidebar badge, or to a hazard-meter close-up. (S–M)
2. **og:url and og:image point at the bare domain, which 308-redirects to www.** I checked live: `https://brianwstudwell.com/images/og/mazlan-builder.png` returns 308 to www. Slack and LinkedIn follow it, and the tags render. But LinkedIn treats og:url as canonical and rescrapes it, so every preview takes an extra hop and can cache oddly. Fix: `const SITE = 'https://www.brianwstudwell.com'` in `api/work.mjs`, plus the static og:url and og:image tags in index, work, bio and experiments. (S, 10 minutes)
3. **No pasted preview says what level he is.** LinkedIn's feed shows the image, the og:title ("Mazlan Builder: Safely Speeding up Configuration · Brian Studwell") and the domain, usually without the description. The cards' footer line reads only "BRIAN STUDWELL". The cover and Work page never say "Staff" either; the only level signal on a sheet is "Lead Designer". I'm **offering, not prescribing**: "Brian Studwell · Staff Product Designer" in the card footer would let a sourcer pass the link on without opening it. Respecting the settled "Lead Designer" call on records, this is the cheapest place to put the title. (S)
4. **The new Builder outcomes are sound in direction, but two of them aren't backed in the sheet.**
   - **Verdantix** is on the Work card ("Named by…") but appears nowhere in the Builder sheet. The résumé says "highlighted it as", llms.txt says "Named by". Say "highlighted" everywhere (it's the safer verb for an analyst mention), and add one sentence to 08 Impact.
   - **"4 days on average, down from 26"** has no count and no window. Builder has been live only since early October, so this is about 10 weeks of data. One clause fixes it: "across N requests, October–December". Without it, the first HM question is "over how many?"
5. **llms.txt now contradicts itself on team size.** Experience says "Led a 3-designer team". Featured work says "led 2 designers". Recruiting agents and ATS will pull both. (S)
6. **The Groom Lake card has a cropped chat title**: "ine break exposure, Area 3" at the top left. Pixel polish. (S)
7. **Blackbird's status reads two ways.**
   - Facts panel and llms.txt: "paused when Ideagen reorganized".
   - Sheet: "still on the roadmap, but it stalled after several key people… were let go or chose to leave."

   Recruiters will read the reorg paragraph as the answer to "why are you looking?" That's fine, but have the one-line version ready. Make the status line match: "Piloted; on the roadmap, stalled after a reorganization". (S)
8. **Carried, now more visible:** `/work/nonexistent` returns 200. With previews, a mistyped slug now unfurls as a generic Work card. That's low cost but cheap to fix with a 404. (S)

---

## Panel verdict

The site's first 30 seconds are now clean. The WIP notice is gone, the level reads "Staff or Principal" everywhere it's stated, the Builder card leads with real numbers, and every /work/ link unfurls with a proper title and card. What hasn't moved is the résumé, which is still the document most screens start from, plus the Builder sheet's prototype-versus-shipped ambiguity and the cross-surface mismatches (award, team size, Groom Lake "Live"). Those are about four hours of S work. **He is ready to apply as soon as today's list is done: wave 1 goes out on Monday 14 or Tuesday 15 December.**

---

## Today's list (ordered)

1. **Résumé (M, about 90 minutes). Unchanged for three rounds, and it's what ATS and most recruiters read first.**
   - Name the three projects.
   - Groom Lake bullet: "deals lost citing UX fell from 41% to 17% of losses; SUS 52 → 70".
   - Builder bullet: "change request to UAT 26 → 4 days".
   - Blackbird bullet: "7-person pilot: incident capture 7 → 2 min".
   - "Led 2 designers".
   - Summary: "benchmark configuration tasks from ~3 hours to ~20 minutes".
   - Add Swift to Tools.
   - Use one award name.

   *Evidence: `cmp` identical; résumé p.1 Summary and bullet 1.*
2. **Builder truth lines (S, about 45 minutes).** Previews now send people straight to /work/mazlan-builder, so the first thing they see should be accurate.
   - Under Status: "The clips are from my working prototype, which engineering built from. Shipped in October: Ask and Request Change. Prototype only: …".
   - Before the trust and hazard clips: "Below, Make Change as Ideagen engineers use it today; customers work in Request Change."
   - Fix the Spec example to name the Toulouse and Querétaro request.

   *Evidence: sheet text 03 and 07; round 3's verified frames.*
3. **Builder outcome substantiation (S, about 30 minutes).**
   - Add an Outcome row to the sheet's facts panel, matching the card.
   - In 08 Impact, add n and the window for 26→4, and one Verdantix sentence.
   - Use "highlighted" on the card, the sheet and llms.txt, as the résumé does.

   *Evidence: mazlan-builder-phone-fold.png has no Outcome; "Verdantix" doesn't appear in mazlan-builder-desktop.txt.*
4. **Consistency sweep (S, about 30 minutes).**
   - Award name (Bio against the other two).
   - llms.txt "Led a 3-designer team" → "Led 2 designers".
   - Groom Lake "Live" → "Opt-in beta since mid-October" in the facts panel, the split-flap and llms.txt.
   - Remove the Groom Lake prototype link from llms.txt.
   - llms.txt links: make them absolute and use `/work/<slug>`.
   - "(7-person pilot)" on the Blackbird card.
   - Bio "6 years" → "nearly 7".

   *Evidence: the consistency table below.*
5. **Phone path (S, about 30 minutes).**
   - A one-line sign-off as the last line of each sheet and of the Work page: "Hiring for Staff or Principal? bwstudwell@gmail.com · Résumé".
   - The two one-line code fixes: `preload = 'metadata'` (work.html:2374) and the www `SITE` in `api/work.mjs`.

   A recruiter who taps a LinkedIn preview on a phone currently waits about 8 s for the film (round 3's measurement) and then finds no contact at the end.

   *Evidence: seg-work-phone-07, seg-mazlan-builder-phone-27, the curl 308.*

---

## Per company (today · movement since round 3 · the one change)

- **Stripe: yes (unchanged).** The written-culture bar and the leveling rigour both land on the résumé. One change: résumé metrics and project names.
- **Anthropic: maybe, leaning yes (unchanged).** The Builder trust clip and the new outcomes are on-thesis. The Blackbird intake that asks for a photo before first aid is still on screen. One change: fix the intake ordering (or pull that clip) before this loop.
- **Google: maybe (unchanged).** Google's committee-style review rewards denominators. One change: n for 41→17 and 26→4.
- **Microsoft: yes (unchanged).** The Principal title is the most reachable stretch here. One change: put the 9-designer Claude Code move on the site (it's on the résumé and in llms.txt, not on the Work page or Bio).
- **SpaceX: not yet (unchanged).** On-site culture. One change: a relocation stance.
- **Harvey: yes (unchanged, firm).** A legal background plus Builder's audit trail. One change: surface Ravel and LexisNexis somewhere on the Work page.
- **Ramp: yes (up from maybe, leaning yes).** The round 3 blocker was "26 → 4 in the facts panel". It's now the first outcome line on the Work card, and Ramp-style screens prize speed numbers. One change: the n and window for it.
- **Apple: not yet (unchanged).** Location, plus craft-forward stills. One change: an on-site or relocation stance.
- **Linear: maybe (unchanged).** Builder is still 28 phone screens. One change: a short "In short" block at the top of each sheet.
- **Cognition: maybe (unchanged).** Agent-written tests and the path to prod are in the clips, not the copy. One change: a sentence on tests and gates in 03 The Spec.
- **ElevenLabs: maybe (unchanged).** One change: a voice or dictation recovery moment.

---

## Editing pass, ranked

| Rank | Edit | Evidence | Fix | Effort |
|---|---|---|---|---|
| 1 | Résumé rewrite | `cmp` identical; Summary has no "~" | See Today #1 | M |
| 2 | Builder prototype/shipped line + Emily lead-in + Spec example | Sheet 03 and 07 | See Today #2 | S |
| 3 | Builder Outcome row, n/window, Verdantix in the sheet, "highlighted" | Phone fold; sheet 08 | See Today #3 | S |
| 4 | Cross-surface consistency | Table below | See Today #4 | S |
| 5 | End-of-sheet and end-of-Work sign-off on phone | seg-work-phone-07, -phone-27 | One line, email and résumé | S |
| 6 | og URLs to www | curl: 308 | `SITE` constant + 4 static pages | S |
| 7 | Film preload | work.html:2374 | `'metadata'`; `'none'` under reduced motion | S |
| 8 | "Wasn't feasible" narrowed; Wichita tied to the overruled analysis | Sheet 06 and 07 | One sentence each (the hiring managers' wording from round 3) | S |
| 9 | Builder OG card re-crop (no badge, no "787 Programme Quality") | og/mazlan-builder.png | Re-crop now; re-shoot with the re-record | S–M |
| 10 | Optional: title in the card footer | og/*.png | "Brian Studwell · Staff Product Designer". Offered, not prescribed | S |
| 11 | Blackbird status matched; one product name; drop "complete"; JTBD TBC image | Sheet lines 84, 101, 118, 455 | One phrasing everywhere | S |
| 12 | Nexus timing ("right away" vs "following months") | Groom Lake desktop text, lines 291 and 369 | Pick one | S |
| 13 | Groom Lake card crop ("ine break…") | og/groom-lake.png | Shift the crop | S |
| 14 | `/work/<unknown>` → 404; drop `mazlan-actions` | curl 200; work.html:999 | S each | S |
| 15 | Builder re-record (Priya applies, no Boeing, no upsell, stepper advances) | Round 3 verified frames | One session | M |
| 16 | Blackbird intake re-record (first aid first) | agentic-intake | Before any Anthropic loop | M |
| 17 | Cut about 400 words from Builder (Monaco's "ambitious company" paragraph, the "headspace of possibility" opener, the MIT study sentence) | Scroll height 14,829 | Edit | M |
| 18 | Remove caps transforms site-wide | Captions, labels, nav | His own rule | M |

---

## Consistency table (re-checked today)

| Item | Résumé | Site | llms.txt | Status |
|---|---|---|---|---|
| Level target | (not stated) | Bio: Staff or Principal | Staff or Principal, twice | **Fixed** |
| Title vs project role | Staff Product Designer | Bio: Staff; records: Lead Designer | Both, labelled | OK (settled). Cover, Work page and previews show neither |
| Groom Lake team | "Led a 3-designer team" | "Led 2 designers" | Experience: 3-designer; Featured: 2 | **Mismatched, now inside llms.txt too** |
| Ravel award | Product of the Year | Bio: New Product Award | Product of the Year | Mismatched |
| Builder 3h→20m | Bullet "~"; Summary bare | "~", "benchmark", "average" | "about", "benchmark" | Résumé Summary overstates |
| Builder 26→4 days | Absent | Card + sheet Impact | Present | Missing from résumé; no n anywhere |
| Builder Verdantix | "highlighted" | Card "Named by"; **not in the sheet** | "Named by" | Verb drift; missing from the sheet |
| Builder team | "with the Director of Product" | Card = sheet | Same as site | **Fixed** |
| Builder dates/status | Live Oct 2026 | Feb–June; beta Aug, live Oct | Same | Matches |
| Groom Lake status | — | "Live"; sheet: opt-in beta mid-Oct | "live" | Overstated |
| Groom Lake prototype link | — | Removed from Work | Still linked | Mismatched |
| Blackbird status | — | Facts: "paused"; sheet: "still on the roadmap, stalled" | "paused" | Two readings |
| Blackbird pilot n | — | Card: "a pilot"; sheet: 7 | "a pilot" | Caveat missing from card and llms.txt |
| Blackbird name | Unnamed | 3 variants in the sheet | Blackbird | Drift |
| Swift | Bullet only, not Tools | Headline | Tools | Mismatched |
| Years in Rochester | — | Bio "6 years" | — | Nearly 7 |
| Résumé link in llms.txt | — | — | Relative path | Breaks when pasted |

Dates, titles, 11 years, ARR $6M→$18M, 9-designer move, location and contact details match everywhere.

---

## Level and comp read

**Level: strong Staff (unchanged); Builder is Principal-shaped.** The new outcome lines help:
- 26→4 days is a business result, not a usability metric.
- Third-party analyst recognition is the kind of external signal leveling committees like.

What still holds him at Staff on paper:
- no denominators;
- the 9-designer migration missing from the site;
- the shipped-versus-prototype ambiguity in Builder.

The most reachable stretch targets are still Microsoft Principal and Stripe Staff/Senior Staff.

**Comp:** unchanged from round 3. These are public, self-reported ranges, not re-checked today:
- Staff: about $300k–$500k TC.
- Principal or Senior Staff: about $450k–$700k+.
- Labs and late-stage startups can run higher on equity.
- A Rochester address may land in a lower geo band at Google, Microsoft or Stripe. Remote-first companies (Linear, parts of Ramp) are less affected.

---

## Apply now?

**Yes, once today's list is done (about 4 hours).** That's earlier than round 3's estimate, because the WIP, level, card-claims and preview items are already done. Send wave 1 on **Monday 14 or Tuesday 15 December**. Recruiter calendars thin out from about 19 December, and screens booked before then land in the first week of January, which fits an end-of-January start.

**Order:**
1. **Wave 1, 14–15 Dec:** Harvey, Microsoft, Ramp, Stripe. Stripe goes last in the wave because it leans hardest on the résumé, so send it only after the rewrite.
2. **Wave 2, after the Builder truth lines and the Blackbird intake fix:** Anthropic, Cognition.
3. **Wave 3, after an "In short" block and denominators:** Google, Linear, ElevenLabs.
4. **Hold:** Apple and SpaceX until he has a relocation or on-site stance.

Lead every outreach with the /work/mazlan-builder link. It now unfurls as a proper card. Do the www fix first, and ideally the card re-crop, so that card isn't showing "787 Programme Quality" when a hiring manager clicks it full-size.
