# Recruiter panel, round 2: brianwstudwell.com, 9 Dec 2026

**What I looked at.** I read BRIEF.md, the round-1 synthesis and our round-1 report. I read the full text of the Blackbird sheet and the Work page (before and after the notice), plus the cover, Bio, llms.txt and the résumé PDF (both pages). For Groom Lake and Mazlan Builder I grepped the round-1 claims instead of rereading the whole sheets.

Screenshots I opened:
- Cover fold, desktop and phone.
- Work fold, phone.
- Blackbird desktop: fold, 01, 02, 03, 06, 07, 08, 12, 17.
- Blackbird phone: fold, 05, 08, 09, 10, 16.
- Groom Lake desktop fold.

In the repo (read-only) I diffed work.html since 2884074, grepped for og: tags, résumé links, mailto and document.title, and read vercel.json and compose.html.

I pulled frames with ffmpeg from these files (that writes only to the scratchpad):
- `blackbird-film.mp4`, at 12, 16, 19 and 22 seconds.
- `agentic-intake.mp4`, six frames between 4 and 34 seconds.
- `offline-intake.mp4`, six frames between 8 and 42 seconds.

I also opened the three new clip posters. I did not fetch the live site, play anything with sound, or test Safari. The company reads below are my reads of widely known hiring practice. They are not insider facts.

---

## Round-over-round

| # | Round-1 finding | Today | Evidence |
|---|---|---|---|
| 1 | Résumé lacks the site's metrics | **Not fixed** | Only "~3 h → ~20 min" appears. There is no 41%→17%, SUS 52→70, 7→3 min, 26→4 days or Blackbird figures, and no project names. |
| 2 | Mazlan Builder sheet shows no Builder UI | **Not fixed** | The sheet's only image is still `mazlan-monaco-1200.webp` (the old tool). |
| 3 | "Work in progress" modal | **Not fixed** | work-phone-fold.png: it still covers the first bay, and the button still reads "GO BOLDLY". |
| 4 | Level target muddled | **Not fixed** | Bio and llms.txt "Who he is" say "Staff, Principal, or Head of Design". llms.txt Contact says "Staff or Principal". The résumé says Staff. |
| 5a | "without losing an ounce of capability" | **Not fixed** | Still on the Work card. |
| 5b | "Support requests… declining week over week" | **Not fixed** | Still on the Work card and in llms.txt; not in the sheet. |
| 5c | "40+ customers live" not in the sheet | **Not fixed** | Card only. |
| 5d | 41%→17% has no denominator | **Not fixed** | Sheet: "41% of losses in the six months before to 17%", with no n. |
| 5e | Blackbird card drops the 7-person caveat | **Not fixed** | It still reads "In a pilot, workers recorded…". |
| 5f | Nexus "over the following months" | **Not fixed, and now visibly self-contradicting** | Groom Lake line 291 says "over the following months"; line 369 says "adopted… right away and became the foundation for Nexus". |
| 6 | Groom Lake STATUS "Live" vs opt-in beta | **Not fixed** | groom-lake-desktop-fold.png: STATUS "Live". llms.txt: "Status: live". |
| 7 | Résumé, email and identity hard to find | **Not fixed** | The résumé link exists only in bio.html:162. Email is still a bare mailto (work.html:1313). The cover still has no title, company or location. |
| 8 | Ideagen invisible on the first project | **Not fixed** | "Ideagen" appears once in work-desktop-after-wip.txt, in Blackbird. |
| 9 | Sheet rail hides Impact at 1440×900 | **Not fixed** | Blackbird's rail still ends at "04 FIELD AGENTS". In seg-blackbird-desktop-17.png the reader is in 06 Outcomes and no rail item is active. |
| 10 | Phone length | **Partly** | The sheet now rises and swipes closed, with no sideways scroll, which is a real improvement. But Blackbird now runs 26 phone screens (seg 00–25), and there is still no short version or jump-to-Impact. |
| 11 | No Open Graph tags, generic sheet titles | **Not fixed** | 0 og: tags (work.html's one match is alt text). Sheet TITLE is still "Brian Studwell". No `document.title` set. |
| 12 | brian.md relative links | **Not fixed** | `/brian-studwell-resume.pdf`, `/work.html`, and no Website line. |
| 13a | Résumé double period | **Fixed** | Not present in the re-export. |
| 13b | "here for 6 years" | **Not fixed** | bio-desktop.txt:18. |
| 13c | Award named two ways | **Not fixed** | Résumé and llms.txt: "Product of the Year". Bio: "New Product Award". |
| — | Swift missing from the résumé's Tools | **Not fixed** | It is in a bullet only. |
| — | "3-designer team" vs "Led 2 designers" | **Not fixed** | Résumé and llms.txt Experience say "3-designer team". The site and llms.txt Featured say "led 2 designers". |
| — | Bio "then… then" vs "alongside" | **Not fixed** | Bio: "Mazlan Builder, then… Groom Lake, then Blackbird". Blackbird: "I led Blackbird alongside Groom Lake". |
| **B1** | `mazlan-actions-dark`: Mazlan offline, asking for a photo after an eye splash | **Partly fixed** | The old clip is gone. The new offline clip gets it right: it starts with Immediate Actions ("Keep It Coned Off"), says "I Can't Read Photos Offline… I'll read it as soon as you're back online", then shows saved, waiting and synced states. The new online `agentic-intake` clip still has the same ordering problem (details under Problem 4 below). |
| **B2** | The hero film draws a turn-by-turn route the Reflection says was cut | **Not fixed** | The frame at 0:19 shows "52 m · about 1 min · then to muster point B" with a cyan route across the floor plan. The film was only re-rendered to drop the duplicate island. The new caption ("Highlights from the NextGen EHS Mobile app.") doesn't flag it as a concept. |

**Score movement.** Round 1's advancing list was Yes: Stripe, Microsoft, Harvey; Maybe: Anthropic, Google, Ramp, Linear, Cognition, ElevenLabs; Not yet: SpaceX, Apple. **Today it's the same list.** One soft upward nudge each for ElevenLabs and Apple, explained below.

The Blackbird work is real and improves the hiring-manager read. But nothing a recruiter screens on in the first 3 minutes changed: the résumé, the modal, contact, level, the Builder visuals and the claims. Of the 9 must-dos in round 1, 0 are fully done; one sub-item, the double period, is fixed.

---

## New issues introduced by the changes

1. **The new Intro ask line is a garbled idiom.** "The sum is greater than the whole of its parts." The saying is "the whole is greater than the sum of its parts", and as written it doesn't mean anything. It sits in display type directly under the hero film (blackbird-desktop-fold.png). It also replaced the only question that set up the case ("Why build one new app instead of fixing three that exist?"); every other ask on the site is a question. For a candidate who sells precise writing, this is the most visible typo on the site. **Fix:** revert to the question, or write "One app had to be greater than the sum of three."
2. **The Jobs-to-be-Done image shows draft-state text.** In seg-blackbird-desktop-02.png, the "Current solution" row reads "TBC — to confirm before final submission." The editor's dotted grammar underline under "at the moment" is baked into the export. It reads as a screenshot of an unfinished doc. It is also close to the process-artefact category he has ruled out. **Fix:** re-export with that row filled in, or cropped out, and without the underline.
3. **The three Mazlan clips share one poster.** `agentic-intake.webp`, `mazlan-recovery.webp` and `offline-intake.webp` are the same Home screen. With `preload="none"`, Field Agents and Offline show an identical Home frame before anything plays, so a skimmer never sees the reasoning trace, the struck-through correction or the offline message. In the capture these device clips painted black. That is probably the H.264 artefact, but check the posters in Safari. **Fix:** make each poster the clip's key frame:
   - agentic-intake: the record with each field's source marked
   - mazlan-recovery: the struck-through correction
   - offline-intake: "I Can't Read Photos Offline".
4. **The app has four names.** The sheet calls it "Blackbird". The hero caption says "NextGen EHS Mobile app". The focus-areas caption says "the new Ideagen EHS mobile app", and the SVG says "EHSQ-E Mobile". A recruiter can't tell whether these are one product. **Fix:** use Blackbird, and say once that it was the codename.
5. **More full-sentence captions in tracked caps.** The new captions arrive as "AI SHOULD OWN ITS MISTAKES." and "COMPLETING AN INCIDENT REVIEW." The source is sentence case, so CSS is transforming it. His standing no-caps rule says to drop this. It's a small cost to recruiters, but the number of instances grew this round.
6. **On phone, the full-screen key sits on the Workforce Safety screenshot** (seg-blackbird-phone-08.png). His new rule (DESIGN.md, 9 Dec) moves that key below the picture for clips. Images should probably follow the same rule.
7. **Small wording drift.** The film says "Tell the Warden"; the text says "the marshal".

**What the changes got right, for a recruiter:**
- The three old home screens side by side (seg-blackbird-desktop-06.png) make the problem legible in about 5 seconds. It's the best "before" on the site.
- The offline clip is now the single strongest agent-trust artefact in the portfolio.
- The dictated transcript ("uh — okay, there's a guy down here…" with "Voice · 0:16") makes the speech-to-text claim visible.

---

## The new cover line

"Agents do the work. People own the outcome. I design the space in between." As a line it's better than round 1's: memorable, quotable, and closer to the hiring managers' suggested reframe.

For sourcing, it costs something. It drops "regulated", "high-stakes" and "agentic systems". It is now also the meta description on index, work and bio, so search snippets and pasted links (with no OG tags) show no role, no company and no domain. A sourcer who lands on the cover still sees no title, employer or location.

One HM-level risk: "Agents do the work" overstates his own principle. Groom Lake's finding is that AI assists when called on, and Builder's rule is that a person approves every spec. Expect someone to probe it.

**Keep the line. Add the identity line under it:** "Staff Product Designer at Ideagen · agentic AI for safety-critical, regulated software · Rochester, NY, remote or hybrid". Put role and domain in the meta description.

---

## Panel verdict

Blackbird got visibly better, and the offline clip and the three old home screens are the kind of evidence that moves a hiring manager. But the recruiter funnel is exactly where we left it: the résumé still carries one number, the modal still greets every visitor, the Builder sheet still shows no Builder, and contact still depends on finding the Bio. Two hours on the S items below would do more for his screen pass-through than the whole Blackbird round did.

---

## Per company (today, movement vs round 1, the one change)

- **Stripe: yes (unchanged).** Writing and rigour still carry it. One change: put metrics on the résumé, with "How we measured" lines.
- **Anthropic: maybe, leaning yes (unchanged).** The recovery and offline clips are on-thesis: candour, owning mistakes, stating limits. But a safety-minded reviewer will stop on Mazlan withholding guidance from a sprayed worker until it gets a photo. One change: fix that ordering, then add Builder trust-UI stills.
- **Google: maybe (unchanged).** One change: scale lines (users, customers) and decision rights in each facts panel.
- **Microsoft: yes (unchanged).** One change: put the 9-designer Claude Code move on the site; today it lives only on the résumé and in llms.txt.
- **SpaceX: not yet (unchanged).** On-site expectations dominate. One change: a relocation stance, if he'd move.
- **Harvey: yes, location permitting (unchanged).** One change: surface Ravel and LexisNexis on the Work page.
- **Ramp: maybe (unchanged).** One change: a short version with outcomes first on each sheet.
- **Apple: not yet (slightly warmer).** Native-iOS clips in a device frame help the craft read. They are still enterprise UI, and the posters render as one repeated Home screen. One change: a 1:1 still of the best Blackbird screens, and location.
- **Linear: maybe (unchanged).** Blackbird got longer on phone (26 screens). One change: a 150-word "In short" block.
- **Cognition: maybe, leaning not yet (unchanged).** One change: relocation clarity, plus a view on supervising higher-autonomy agents.
- **ElevenLabs: maybe (slightly warmer).** Dictation is now visible in the intake clips. One change: show a misheard-dictation recovery. The Reflection still says it wasn't hardened.

---

## Remaining problems, ranked by cost

1. **Résumé carries one metric** (S).
   - Add a metric clause and project name to each Ideagen bullet, e.g. "(Groom Lake) …deals lost with UX cited fell from 41% to 17% of losses; SUS 52 → 70".
   - Add Swift to Tools.
   - Say "Led 2 designers".
   - Use one award name.
   - Restore "benchmark" and "~" in the summary. It now says "cut configuration tasks from 3 hours to 20 minutes", which is stronger than the bullet and the site.
2. **WIP modal** (S). Remove it, or gate it behind `?review`.
3. **Builder shows no Builder** (M). Add chat with the spec panel, an inline risk, and the Request Change / Make Change gate as 1200px stills.
4. **Blackbird safety ordering, and the route** (S–M).
   - The problem (agentic-intake): the worker says someone was "sprayed… on his arm and I think his face… get him to the eyewash". Mazlan's visible reply is "Before I tell you what this is, I need to see the pump." The first-aid guidance ("flush 15 minutes") appears only inside the collapsed reasoning trace. The hero film repeats the sequence: shots 2–3 in compose.html are "Mazlan asking to see it", then the photo, then immediate actions.
   - Why it costs: this contradicts "Safety first… steps to prevent harm come before anything else" in the same section.
   - Fix: open the reply with "Keep flushing his eyes and arm for 15 minutes", then ask for the photo.
   - Separately, re-cut the film's evacuation shot (18.6–19.8s) to the rough-location view, or caption it as a cut concept.
5. **The Intro ask-line typo** (S). See New issue 1.
6. **Claims not bulletproof** (S).
   - Cut "ounce of capability".
   - Quantify "support requests declining", or cut it.
   - Put "40+ customers" into the sheet with its definition.
   - Give the n behind 41%/17%.
   - Add "(7-person study)" to the Blackbird card.
   - Fix the Nexus timing contradiction in Groom Lake.
   - STATUS: "Live in opt-in beta, 26 organizations, since October".
7. **Level target** (S). "Staff or Principal" in the Bio and llms.txt "Who he is".
8. **Findability** (S). A Résumé link in the nav and the Work footer; show the address as the link text; the cover identity line.
9. **Link previews and sheet titles** (M). og:title, og:description and og:image per /work/<slug>, plus `document.title` on open.
10. **brian.md** (S). Absolute URLs, a Website line, and the /work/<slug> links.
11. **JTBD image draft text** (S). See New issue 2.
12. **Clip posters** (S). See New issue 3.
13. **Sheet rail** (S). Auto-scroll the active item into view so 06 and 07 can be reached.
14. **Name drift** (S): Blackbird vs NextGen vs EHSQ-E Mobile.
15. **Polish** (S). "6 years" → "nearly 7"; remove the caps transform on captions.

---

## Consistency findings (re-checked)

| Item | Résumé | Site | llms.txt | Status |
|---|---|---|---|---|
| Groom Lake team | "Led a 3-designer team" | "Led 2 designers" | Both phrasings | Still mismatched |
| Ravel award | "Product of the Year" | "New Product Award" | "Product of the Year" | Still mismatched |
| Roles sought | Staff | "Staff, Principal, or Head of Design" | Both versions | Still mismatched |
| Groom Lake status | — | "Live" plus opt-in beta in the text | "Status: live" | Still mismatched |
| Builder 3h→20min | Summary drops "benchmark" and "~" | "Benchmark… ~3 hours to ~20 minutes" | "about 3 hours to about 20 minutes" | **New mismatch** (inside the résumé, summary vs bullet) |
| Builder 26→4 days | absent | sheet only | absent | Unchanged |
| Verdantix names Builder | present | absent from site | present | Unchanged |
| 40+ customers / support requests | absent | card only | present | Unchanged |
| Swift | bullet only, not in Tools | headline | in Tools | Unchanged |
| Project sequence | — | Bio "then… then" vs Blackbird "alongside" | — | Unchanged |
| Team of 9 to Claude Code | present | not evidenced | present | Unchanged |
| Accessibility red team | — | "two designers from outside the project" | "An accessibility red team" | Unchanged (llms.txt slightly inflated) |
| Nexus timing | — | "following months" vs "right away" (same sheet) | "later became" | Contradiction inside the site |
| Blackbird name | "unified mobile platform" (unnamed) | Blackbird / NextGen / EHSQ-E Mobile | Blackbird | **New drift** |

Dates, titles, 11 years, ARR $6M→$18M and the location still match everywhere. The résumé's contact line (phone, email, site, LinkedIn) is complete.

---

## Level and comp read

**Level: solid Staff (unchanged).** Blackbird's Common Ground and offline decisions strengthen judgment evidence. The Principal case still rests on things that are off the site: the 9-person shift to Claude Code, Verdantix's mention, the multi-year Miramar → Praxis → Nexus arc, and denominators on business outcomes. Microsoft's Principal title is still reachable.

**Comp (rough, from public self-reported ranges; not checked today):**
- Staff total comp is commonly reported at about $300k–$500k.
- Principal or Senior Staff runs about $450k–$700k+.
- AI labs and late-stage startups can run higher on equity.
- A Rochester address may fall in a lower geographic band at Google, Microsoft or Stripe.

Nothing this round changes the band.

---

## Must do vs nice to have

**Must do before applying (nearly all S):**
1. Fix the résumé: metrics, project names, Swift, the "2 designers" wording, the award name, the summary's ~/benchmark.
2. Remove the WIP modal.
3. Fix the Blackbird intake ordering (first aid before the photo request) and the hero film's route.
4. Fix the Intro ask line.
5. Make every claim bulletproof (Problem 6 above).
6. Use "Staff or Principal" everywhere.
7. Make contact findable: Résumé in the nav and Work footer, the email address visible, the identity line under the cover statement.
8. Use absolute URLs in brian.md.
9. Name Ideagen in the Groom Lake card.
10. Add Builder UI stills (M). This is the one must-do that isn't S.

**Nice to have:**
- OG tags and per-sheet titles.
- A key-frame poster for each clip.
- Re-export the JTBD image.
- One product name.
- A scrollable rail.
- A 150-word "In short" per sheet (Blackbird on phone is now 26 screens).
- A relocation stance.
- Verdantix and the team-of-9 story on the site.
- "Nearly 7 years".
- Drop the caps transform on captions.