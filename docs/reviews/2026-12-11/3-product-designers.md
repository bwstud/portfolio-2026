# Peer product designer panel, round 4 (11 Dec): craft review

**What I looked at.** I read the brief, the round 3 synthesis and our round 3 report. I viewed these at full size:
- **Work page, desktop:** `work-desktop-fold` and `seg-work-desktop-01` through `-04`.
- **Work page, phone:** all eight `seg-work-phone-*` as two strips, `work-phone-fold`, and `work-phone-full` as a tiled sheet, with crops of the Mazlan title and the Open project key.
- **All four link-preview cards:** `images/og/site.png`, `groom-lake.png`, `blackbird.png` and `mazlan-builder.png`.
- **Sheets on phone:** Builder segments 00, 01, 07 and 11, and Blackbird segments 00, 06, 11 and 15.
- **Other pages:** `cover-desktop-fold` and `bio-desktop-fold`.
- **Clips:** the Builder film contact sheet. With ffmpeg I pulled frames at 13.5 s and 4.2 s of the film, 26 s of the trust clip and 31.5 s of the spec clip, into `/private/tmp/claude-501/s/609546476190/scratchpad/pd4/`.

In source I read:
- `work.html`: the uppercase rules, `--title-px: 12.5vw` at line 644, preload, the Builder copy at lines 1245, 1301 and 1308, and the facts templates.
- `api/work.mjs`, `vercel.json` and the og meta tags on every page.
- DESIGN.md: type, Work page, Motion and Open questions.
- In the prototype worktree `/Users/brianstudwell/Projects/Personal/mazlan-risk` I grepped `builder.html`, `script.js` and `engineer.js` for the strings at issue.

**What I didn't do.**
- No sound and no real device, so I couldn't see the docked board's fold animation; I only saw stills.
- I didn't re-open the other four Builder contact sheets. The MP4s in `images/` are dated 10 Dec, and the frames I pulled match round 3 exactly.
- I edited nothing and ran no git.

---

## Round-over-round (our round 3 findings)

| # | Round 3 finding | Status | Evidence |
|---|---|---|---|
| 1 | The Spec's worked example credited to the wrong request | **Not fixed** | `work.html:1245` still says "…product of the plain-language input, 'Add an alert to the regional safety lead…'"; `spec-31.5.png` still shows the rule in the Toulouse/Querétaro spec |
| 2 | Live vs. prototype apply path unmarked | **Not fixed** | No "these clips are from the prototype" line anywhere in `mazlan-builder-desktop.txt`; Status is still "live with customers since October 2026" |
| 3 | Emily is two people | **Not fixed** | `trust-26.png`: "Emily Whitfield · Ideagen"; the org string sits at `mazlan-risk/builder.html:201` |
| 4 | Trust clip goes straight to "the live module" | **Not fixed** | `trust-26.png`: "Checked the change on the live module", "2 minutes since the change went live" (`script.js:421, 430`) |
| 5 | Builder on phone draws the whole desktop window | **Not fixed** | `seg-mazlan-builder-phone-07/-11`: the recordings play at about 340px wide, with UI text at about 3px |
| 6 | Desktop legibility (0.57×, 7–8px) | **Not fixed** | Same files, no crops |
| 7 | Snapshot shown three times; the spec clip opens on it | **Not fixed** | The spec clip still runs 34.9 s (INDEX.txt) |
| 8 | Film flips light to dark; unmarked Emily → Priya hand-off | **Not fixed** | `film-4.2.png` and the film sheet: row 1 is light at frames 1–2 and dark from frame 3. Still no `data-film-caption` on the Builder film (only `work.html:838, 997` have one) |
| 9 | Prototype copy ("30 seconds" vs "several minutes", stuck stepper, Artifacts/Artefacts, Title Case) | **Not fixed** | `trust-26.png` step 5 "Finalize Specification" (`builder.html:424`); rail "Artifacts" vs page "Artefacts" (`builder.html:468`); `script.js:792` vs `:2461` |
| 10 | Films and clips behave differently across studies (loop vs. play once, captions) | **Not fixed** | `muted loop` still on the Builder and Groom Lake clips (`work.html:1277, 1300, 1310`); Blackbird's have none |
| — | Upsell at 0:13.5 in the film (caught in the round 3 synthesis) | **Not fixed** | `film-13.5.png`: "Premium · Let Builder make this change · Talk to us about Agentic Configuration · Not on your plan today" (`script.js:3566`). It now also breaks the settled call "no upsells or side offers" |
| — | Pointer resting on reading lines | **Not fixed** | `trust-26.png`: the arrow sits on "module" in the line being read |
| 11 | All caps across the site | **Not fixed; spread further** | The new og cards add "BRIAN STUDWELL"; Work tags (`.bay__meta`, `work.html:80`), facts labels, "CLOSE", "01 INTRO", captions, "WHO AM I?", "DOWNLOAD RESUME", "RECENT WORK" are all still in caps |
| 12 | Blackbird leftovers | **Mostly not fixed** | `NextGen` (`work.html:997`); `mazlan-actions` (`:999`); devices about 90px on phone (`seg-blackbird-phone-15`); caps caption with a "MOBILE APP." widow (`-06`). JTBD "TBC" not re-checked |
| 13 | Work card claims | **Fixed** | "Ounce", "40+" and "support requests" are gone; the card now reads 26 → 4 days, ~3 h → ~20 min, Verdantix |
| 14 | WIP modal | **Fixed** | Gone from `work-desktop.txt` |
| 15 | Builder sheet has no Outcome row | **Not fixed** | `work.html:1214–1220`: the facts end at Status. Groom Lake (`:860`) and Blackbird (`:1020`) both have one |
| 16 | Groom Lake "Live" | **Not fixed** | `work.html:859` "Live"; the desktop board reads "GROOM LAKE … LIVE" (`work-desktop-fold`) |
| 17 | Preload on the films | **Not fixed** | `work.html:2374` `video.preload = 'auto'` |

**Score movement.**
- Level stays **Staff**, with Builder "Principal-shaped". It doesn't move because nothing in the case-study media or the copy that contradicts it changed. This round was chrome and wrappers.
- Visuals that contradict the text: still 4 in Builder plus Blackbird's 2. The upsell makes it 5 in Builder, and it now breaks a settled call as well.
- Work page craft rose a notch: the phone record is clearly better. Link previews went from none to good.

---

## New issues introduced this round

1. **The project og cards print the name in all caps** ("● BRIAN STUDWELL", bottom left of `groom-lake.png`, `blackbird.png` and `mazlan-builder.png`). That's the first all-caps in a surface built this week, and it's the one strangers see first. The site card sets the name in Söhne Breit, sentence case, top left. So the four cards carry two signature treatments.
2. **The Groom Lake og card crops a word.** The chat header in its screenshot reads "ine break exposure, Area 3": the "L" of "Line" is cut at the left edge of the panel. On a card, this reads as a mistake.
3. **The Mazlan og card shows the contradictions on the share surface.**
   - "Emily Whitfield · Ideagen" sits in the rail.
   - "787 Programme Quality" shows in the chat, which the round 3 synthesis tied to a Boeing address.
   - The stepper reads "Finalize Specification", and the rail says "Artifacts".
   - It also has the "Mazlan can make mistakes. Please check responses" footer.
   - It's dark mode, while every sheet clip is light.
4. **On phones, "Configuration" is wider than the column.** At `--title-px: 12.5vw` (`work.html:644`), the third line of Mazlan's tagline ends about 4–5 css px past the card edge in `work-phone-full` (text edge about 757 vs. card edge 748 at 2×). The left margin is 16px; the right is about 11px. The title is mid-blur in that capture, so the edge is soft; treat this as a read. But 12.5vw is proportional, so if it's right it holds at every phone width.
5. **Open project's new phone icon is Lucide's arrow-big-up-dash.** That's the Shift-key / upload glyph (crop of `work-phone-fold`). An upward arrow fits his "motion true to the direction of travel" rule, since the sheet rises on phones. But this particular glyph reads as "upload" or "Shift". A plain up arrow, or a panel-rising glyph, keeps the meaning without the borrowed one.
6. **Open project's placement changes by record.** It sits beside the name for Groom Lake and Blackbird, but drops below "Mazlan Builder" on both phone (`seg-work-phone-05`) and desktop (`seg-work-desktop-02`). DESIGN.md allows the wrap, but in a three-record list the eye reads it as inconsistent. Pick one: under the name on phones, always.
7. **The entrance slides through the rail hairline.** In `seg-work-desktop-02`, Builder's Open project key and its tags are caught about 8px *left* of the rail divider while they enter. DESIGN.md says a title "blurs in, doesn't slide". A blur-in, or an x-offset that starts inside the column, keeps it off the rail.
8. **Card and sheet labels disagree.** The card says TIME and the sheet says WHEN. The card leads with an Outcome the sheet's facts don't have. The Verdantix claim is on the card and in llms.txt but nowhere in the sheet text. A card claim should be one click from its proof.

---

## Verdict

The Work page is now the most finished surface on the site.
- On phones the records read in a clear order: tagline, name and key, tags, picture, then Problem, Theory and the facts.
- The Menu key matches the board's height.
- One elevation makes the nav, board, cards and keys look like one object.
- The scrubber's keys and well finally share a height.

The link previews are well judged. They show real product, with the tagline as the hook and no metric. But round 3's craft debt sits entirely inside the case studies, and none of it moved. The upsell, Emily-as-Ideagen, "the live module", the stuck stepper and the light/dark flip are all still in the clips. The Mazlan og card now puts two of them in every Slack unfurl. Today's highest-value work is copy plus a handful of one-line prototype string changes, not more chrome.

---

## Today's list (top 5, in order)

1. **Builder copy fixes, about 45 min (S).** Evidence: `work.html:1245, 1301, 1308`; `trust-26.png`.
   - One line under Status: "The clips are from my working prototype, which engineering built from. Customers work in Request Change; Make Change, shown applying below, is used by Ideagen engineers."
   - Rewrite the example sentence to name "Extend critical safety item capture to Toulouse and Querétaro".
   - Narrow "It wasn't feasible at the time" to general self-reported confidence, as against checking a user's claim against the configuration.
   - Add a Builder Outcome row to the sheet facts, and the Verdantix line to 08 Impact.
2. **Cut the upsell out of the film, about 30 min (S).** Evidence: `film-13.5.png`, about a second on screen. Trim it with ffmpeg and rebuild the poster if needed. It breaks his own settled call, and a 1 s trim doesn't need a re-record.
3. **Caps pass on what he has already ruled on, 1–2 h (S–M).** Evidence: `work.html:80, 435, 439, 443, 472, 503, 535, 556`; `bio.html:68`; `index.html:98, 118, 176`; the og cards.
   - DESIGN.md explicitly bans all-caps "headings, labels or card meta". That covers Work tags, facts labels, "01 INTRO" heads, captions and "WHO AM I?".
   - Set them in sentence-case mono, with emphasis by colour, as the tags already do.
   - Leave Matte keys and legends (WORK, CLOSE, OPEN PROJECT, RECENT WORK) for him to rule on; that's an open question in DESIGN.md. But ask him today, because the rule as written forbids them.
4. **Re-export the og cards, about 1 h (S).** Evidence: the issues above.
   - Name in sentence case, matching `site.png`.
   - Re-crop Groom Lake so no word is cut.
   - For Mazlan, use the light dependency map (already the film's poster) or a light spec frame, without "Ideagen" under Emily and without 787. Today's frame previews the contradictions.
5. **Phone Work page polish, about 1 h (S).**
   - Fit the tagline to the column: `min(12.5vw, …)`, or 12vw, or fitting per title.
   - Swap the Open project glyph for a plain arrow-up.
   - Put Open project under the name on every phone record.
   - Make the entrance blur in instead of sliding across the rail.
   - While in the file: `preload = 'metadata'` at `work.html:2374` (one line; the engineers' LCP finding).

**Next after today (M–L): the prototype string pass, then one re-record.** These are all one-line edits in `/Users/brianstudwell/Projects/Personal/mazlan-risk`:
- `builder.html:201` `rail-user-org` "Ideagen" → "Aerostar Structures"
- `script.js:421, 430` "live module" → "Build"
- `builder.html:424` → "Finalize specification", and advance the stepper on save
- `builder.html:468` "Artefacts" → match the rail
- `script.js:792` vs. `:2461`: one duration
- gate `script.js:3566` off
- `engineer.js:401, 727` "787 Programme Quality" → a fictional programme

Then re-record the film in one theme, plus the trust clip. After that come the desktop crops and the phone portrait cuts.

---

## Per-company reads (each panelist's own read)

- **Stripe:** The og system is tidy, and the Work page's one-elevation pass reads as care. They'd still stop at the trust clip's "live module" against the film's Build → Prod pipeline. Unchanged from round 3.
- **Anthropic:** They'd like that the card no longer leads with "ounce of capability". They'd press on the copy saying in-chat uncertainty "wasn't feasible" while the risk clip shows Mazlan hedging.
- **Google:** The phone record order is right now. The 12.5vw type is confident, but it should fit its column. Same view as before on legibility at 0.57× and 0.23×.
- **Microsoft:** The dependency map is the strongest frame, and it's the film's poster. They'd want it as the Mazlan og image too.
- **SpaceX:** The upsell card in a film about safe, gated change reads as a sales demo. Cut it. They'd ask again which apply path is real.
- **Harvey:** The Verdantix line is a strong, citable claim. Put the citation in the sheet, not only on the card.
- **Ramp:** Previews and quieter tags are good editing. They'd still trim the ask clip from 38 s to about 25 s.
- **Apple:** They'd notice the Shift-key glyph on Open project, the cropped "ine" on the Groom Lake card, and caps on the og name. Small things, but this reader keys on exactly those.
- **Linear:** The docked board at the Menu key's height, and the scrubber's matched keys, are the kind of systemic consistency they value. They'd want Open project in the same place in every record.
- **Cognition:** Unchanged. They want one beat where the agent's plan is wrong and the human corrects it, held on a still.
- **ElevenLabs:** Nothing in their lane changed.

---

## Visual-by-visual: what changed

- **`work-phone-fold`:**
  - The tagline at 12.5vw wraps cleanly to two lines.
  - The board and Menu key share a height, with matched corners.
  - "Groom Lake" and Open project share a baseline row, and the tags sit with real air under them.
  - The first screen now holds tagline, key and picture. That's a clear improvement on round 3's crowded phone record.
  - Weak spots: the Shift-key glyph. The board shows no status on phones, so "LIVE" disappears, which is fine but worth knowing.
- **`seg-work-phone-00` to `-07`:** Problem, Theory and facts read at a comfortable 16px with good hairline rhythm, and the What I did and Outcome cards are one elevation. Weak spots:
  - "Configuration" overruns the column.
  - Builder's key drops under its name.
  - The page ends in the ASCII box (`-07`, `work-phone-full`) with no contact line, which recruiters flagged in round 3.
- **`work-desktop-fold`, `seg-work-desktop-01` to `-04`:**
  - The one elevation reads: nav keys, board plate, cards and the Open project key all cast the same shadow.
  - Tags are quieter (settled).
  - Captured mid-flip and mid-blur, which is normal. But in `-02` the slide-in crosses the rail.
  - The Groom Lake board still says LIVE against a sheet that elsewhere means opt-in beta.
- **Phone sheet scrubber (`seg-mazlan-builder-phone-01, -07, -11`; `seg-blackbird-phone-15`):**
  - Pause, restart, the time well and full screen now share one height and corner. That's fixed and good.
  - The progress line inside the well is a hairline, hard to see at a glance. A 2px track would do.
  - The clips above it are still unreadable at about 340px (Builder) and about 90px (Blackbird).
- **`og/site.png`:**
  - The cover line in Söhne Breit, with the third line greyed. Calm, legible as a thumbnail, on brand.
  - The block sits low with the name small up top, which leaves the middle third empty. Raising the line, or setting the name larger, would balance it in small Slack and iMessage thumbnails.
- **`og/blackbird.png`:** The best of the four. A real device, sharp, on the blurred field: a sibling of the Work page hero. "Mazlan set up your home for the shutdown · Undo" is the thesis in one frame.
- **`og/groom-lake.png`:** It shows embedded AI (intake drafted from a description, "possible isolation failure"), which is right for the new "Embedded AI" tag. Weak spots: the cropped "ine", the caps name, and the screenshot's top edge sits about 20px below the title's cap height (the columns share no top or bottom line).
- **`og/mazlan-builder.png`:** A good choice of moment (guided questions with Suggested answers, and the requirements filling live). The wrong frame for the reasons in new issue 3.
- **Builder film and clips:** Unchanged; see the table. `film-13.5.png` is the single worst frame on the site for his stated values.

---

## Remaining craft issues (unchanged, still open)

- **Builder:**
  - legibility on desktop, and the phone cut
  - risk and ask clips with no close-ups
  - trust clip zooms out at the payoff
  - snapshot shown three times
  - stuck stepper
  - "Mazlan can make mistakes" boilerplate
  - no film caption
- **Blackbird:**
  - photo before first aid (intake clip, about 0:22–0:27)
  - hero route
  - `mazlan-actions` on the wall
  - "NextGen"
  - devices at about 90px on phones
  - captions in caps, without matching punctuation
  - JTBD "TBC" image (not re-checked)
  - Title Case chat headings
- **Site:**
  - looping vs. play-once across the three studies
  - film preload
  - Experiments order (Wicker Portrait still first)
  - duplicate "AI assists when called on" (still ×2)
  - llms.txt still links the Groom Lake prototype (line 124), and the award is named two ways (Bio "New Product Award", llms.txt line 60 "Product of the Year")
- **Bio:** "Download resume" has a download arrow, against DESIGN.md's "no download arrow" (line 192). Ask him whether that rule still stands.
- **DESIGN.md is stale:** "Pages end on a plain footer and then the bison" no longer describes the site.

---

## Ranked polish pass

| # | Edit | Evidence | Effort |
|---|---|---|---|
| 1 | Builder copy: prototype line, example sentence, "wasn't feasible", Outcome row, Verdantix in 08 | `work.html:1245, 1301, 1214–1220` | S |
| 2 | Trim the upsell from the film | `film-13.5.png` | S |
| 3 | Caps pass on banned categories; ask about Matte keys | CSS lines above | S–M |
| 4 | Re-export og cards (name case, GL crop, light Mazlan frame) | `images/og/*` | S |
| 5 | Phone tagline fit, Open project glyph and placement, entrance blur | `work.html:644`; crops | S |
| 6 | Film preload → metadata | `work.html:2374` | S |
| 7 | Card and sheet label match (Time/When); Groom Lake status | `work.html:859`; seg-03 vs. sheet | S |
| 8 | Prototype string pass (7 one-liners) | `mazlan-risk` lines above | S |
| 9 | Re-record film (one theme) and trust (Priya applies, Build, zoom-in at the payoff); add a film caption | film and trust sheets | M |
| 10 | Desktop crops and close-ups for risk and ask; trim spec start and ask length | round 3 | M |
| 11 | Portrait cuts for phones (Builder and Blackbird) | phone segments | M–L |
| 12 | Blackbird leftovers; one playback rule | as before | S each |
| 13 | A contact line at the end of the Work page and each sheet on phones | `work-phone-full` | S |

---

## What to keep

- **The phone record.** 12.5vw two-line taglines, the key beside the name, air under the tags, picture after. Don't retune it beyond fitting the long word.
- **One elevation.** It makes the Matte parts read as one instrument.
- **The Menu key at the board's height, and the scrubber's matched keys.**
- **Quieter tags,** and the vermilion key as the only loud thing in a record.
- **Blackbird's og card as the template:** a real screen, sharp, on its own blurred hero.
- **Per-project previews served by a function,** with descriptions that describe rather than boast.
- **The new card outcomes:** concrete, time-bound and plausible.
- **Everything in round 3's keep list:** risk and hazard clip content, the dependency-map poster, clip placement, the close-up technique, MZ-0417.
