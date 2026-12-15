# Decided against

Ideas Brian considered for the portfolio and chose not to do. Check here before proposing or building something, and
add to it when he turns an idea down. Newest first. Each entry says what the idea was, what was tried, and why it was
dropped, where a reason was given.

## A finger-hold routed into the buttons

- **Date:** 2026-12-15
- **The idea (Brian's):** a shallow relief in the top of every Matte button, the red ones included, as though an area had
  been routed out "to afford a comfortable finger-hold". After the buttons on arrowdynamics.dev.
- **What was built:** a recess with round ends (a circle on a square key, a long slot on a wide one) inside a 3px flat rim,
  lit from the top, in both finishes. It was cut into the nav keys, the phone Menu key, the cover's small keys, the Matte
  keys, pads, push switches and chosen segments, and the vermilion keys in a deeper red. The iron filings stood up out of
  it. A Relief Lab tuned its shape, shade and light.
- **Outcome:** not used. It never left its branch, and the buttons keep their flat tops and the magnetic effect. The code is
  in `experiments/alternatives/relief/` (kept, not deployed): `relief.patch` holds the changes to the site's files, made
  against 49f2283, beside `relief.js`, `relief-versions.js` and the lab.
- **Why (Brian's):** "I don't like the combination of this look with the magnetic effect."

## Blackbird's split-flap status: PILOT to PAUSED

- **Date:** 2026-12-14
- **The idea:** round 5 of the committee review proposed changing Blackbird's status on the Work page's split-flap
  board from PILOT to PAUSED, to match the sheet's account of where the project stands.
- **Outcome:** kept as PILOT. Not tried.
- **Why (Brian's):** "Do not change the split board. Keep the word Pilot."

## Taking the upsell card out of the Mazlan Builder film

- **Date:** 2026-12-11
- **The idea:** round 4 of the committee review flagged the Premium "Let Builder make this change" (Agentic
  Configuration) card in the Mazlan Builder intro film (the spec-gate shot, about 0:13.5) as an upsell, and proposed
  cutting it.
- **Outcome:** kept. Not tried.
- **Why (Brian's):** "The upsell card can stay in the film. It only flashes for a moment."

## The work-in-progress notice

- **Date:** 2026-12-10
- **The idea:** a Matte notice, "Work in progress", in the middle of the Work page as the first record arrived,
  saying some case studies were unfinished, with a "Go boldly" key. Once a visit. It had been on the site since
  2026-11-17.
- **Outcome:** taken off the Work page (markup and script). The Card Lab's specimen of the notice stays.
- **Why (Brian's):** asked for plainly: "Remove the work in progress disclaimer that pops up." No reason given.

## A distortion wave on Open project

- **Date:** 2026-12-10
- **The idea:** after Distortion waves (libraries.dev/waves, MIT), a wave of light in white, gold and pale yellow,
  running right to left as Open project is pressed, ahead of the project sheet sliding in, with no delay. Tried in two
  sizes:
  - **On the key alone:** the key cut into 3px upright strips that swelled and shifted like a lens as a band of light
    crossed it (`key-wave.js`, with a tuner in the Button Lab). At 160 × 36 px it looked nothing like the demo, whose
    wave is wider than the whole key: no blur, no colour split, and a hard column of light that burned to white on
    vermilion.
  - **Across the page:** a curved front, centred on the key's height, ran ahead of the sheet. Under it the live page
    was bent as if through thick glass (magnified, softened, colours split); a wake of blur trailed back to the sheet;
    a soft light with fine sparks rode on the front; and the sheet's leading edge kept a gold glow, fading over about
    2.6 s (`page-wave.js`, backdrop filters over the live page, the bend Chromium only, with an Opening wave bench in
    the Button Lab running the real Work page in a frame).
- **Outcome:** neither went on the site. Both were taken out of the Work page and the Button Lab, and moved to
  `experiments/alternatives/key-wave/` and `experiments/alternatives/opening-wave/` (kept, not deployed).
- **Why (Brian's):** the key version: "Our version doesn't look nearly as good as the demo." The page version: "I don't
  like it." Then: "Take the key wave out too."

## A How I Work page

- **Date:** 2026-12-08
- **The idea:** a reading page of its own, `how-i-work.html`, laid out like Bio, on how Brian works.
- **What was built:** the page, from 2026-11-12, with the site's nav and a "Copy to come" placeholder. Its nav entry
  was taken out on 2026-11-24; the page still shipped.
- **Outcome:** deleted on 2026-12-08, address and all. A redirect to Bio was added, then removed the same day: nothing
  linked to the page, so no one would arrive there needing one.
- **Why:** no reason given ("Get rid of How I Work entirely"). It came up while checking what a recruiting agent would
  see: a deployed placeholder reads as an unfinished site.

## The Ink material on the cover

- **Date:** 2026-12-08
- **The idea:** an Ink material in the cover's Materials menu: Propagande's ink shader (MIT), rewritten in GLSL over the
  plate's figure, read in their own gradient ("themeblue": paper, grey-green, teal, deep teal, near black).
- **What was built:** the `ink` entry in `cover/materials.js`, a trial from 2026-12-06.
- **Outcome:** removed from the menu on 2026-12-08. The shader stays, because Copper reads the same ink in Matte's
  colours.
- **Why:** no reason given ("Remove the "Ink" option from the materials on the cover page").

## Blackbird's ring of phones

- **Date:** 2026-12-08
- **The idea:** Blackbird's hero on the Work page as a three.js ring of 18 phones turning slowly, head on, with
  reflections on a dark floor; the phones facing the camera played their clips, and one could be picked up.
- **What was built:** `bb-reel.js` / `bb-reel.css`, live from PR #56 (2026-11-26), chosen then over four other
  arrangements ("Let's say Ring is the format we go with").
- **Outcome:** replaced on 2026-12-08 by the field (`bb-field.js` / `.css`): phones flat in one offset grid, out of
  focus, rising one by one into focus and settling back. The ring's files were deleted the same day.
- **Why (Brian's):** "I don't like the 3d carousel we're using for the blackbird project on the work page."

## The cover stops and goes silent while Recent Work is hovered

- **Date:** 2026-12-04
- **The idea:** on the cover, moving the pointer onto the Recent Work key (or tabbing to it) held the plate still and
  cut the sound until the pointer left.
- **What was built:** in `index.html`, live on the site until now.
  - The sound cut came first (2026-11-14, 296773d): the tone and any boom still ringing went silent under the pointer
    and came back on leaving, if the Sound switch was on.
  - The freeze followed (2026-11-28, f17b26e): the grains stopped, a field kept its last frame and the pitch held.
    Leaving put every clock forward by the time held, so the plate carried on from where it stopped.
  - Before the freeze there was a "gather" version, where every grain rushed in under the key.
- **Outcome:** switched off on 2026-12-04.
- **Why (Brian's):** when the page loads, people might move straight to the button and not give the animation time to
  reach its first shape. "That feels broken, not intentional."
- **Current behaviour:** hovering or focusing the key changes nothing on the plate. The sand and the sound carry on,
  and the key still lights. The old code is kept behind `HOVER` in `index.html` (`'none'` now; `'freeze'` or
  `'gather'` bring the earlier versions back).

## LinkedIn button copies the address instead of opening LinkedIn

- **Date:** 2026-12-03
- **The idea (Brian's):** a click on the LinkedIn nav button copies `https://www.linkedin.com/in/bwstudwell` to the
  clipboard, so the visitor doesn't leave the portfolio.
- **What was built:** a block at the end of `nav.js`, applied to every `a[href*="linkedin.com/in/"]` (the nav button
  on Work, Bio, How I work and Experiments, and the footer link on Work and Experiments).
  - A plain click called `navigator.clipboard.writeText(a.href)` and stopped the navigation.
  - For 1.6 seconds the label read "Copied" and the icon became Lucide's tick (the tick alone on the folded rail),
    with a hidden `role="status"` line for screen readers. The tooltip became "Copy my LinkedIn address".
  - The link stayed a link: a modifier-key click, a middle click or "Open in new tab" still opened LinkedIn, and a
    plain click did too where the clipboard couldn't be written.
  - Tested in headless Chrome on the Work page nav button: the clipboard held the address and the button went back.
- **Outcome:** reverted the same day, before it was committed. Brian asked for the revert after seeing it described;
  he gave no reason.
- **The drawback raised at the time (Claude's):** a visitor who expects LinkedIn to open gets a copied address
  instead, and has to paste it somewhere to reach the profile.
- **Current behaviour:** LinkedIn opens in a new tab (`target="_blank"`), so the portfolio stays open behind it.
