# Design rules: Portfolio 2026

Design decisions Brian has made for this site, written as rules to check new work against. Read this before design
work here, along with:

- `CLAUDE.md` for the grid and the tuning-lab rules (typed values, reset buttons, Matte chrome). They are not repeated here.
- `docs/decided-against.md` for ideas he turned down, with what was tried.
- His global taste (`~/.claude/taste/`, the design-taste skill). This file holds what is particular to this project, and
  the project wins where the two differ.

How to read an entry: the rule, then his words in quotes with the date he said them. "(log)" means the work log records
him asking for it but doesn't quote him. Dates come from the logs; several logs span two or three days, so a date can
be a day or two out. A rule about one piece stays with that piece; don't widen it without asking him
("exclusively for this application", 2026-12-04, on the plate voices).

Started 2026-12-05 from the work logs (2026-10-29 to 2026-12-04) and project memory. Add to it through learn-taste, with
his approval. Change a rule in place when he reverses it, and note the date.

## The whole site

- **Restraint.** Each page has one signature object, small plain text around it, and colour used sparingly. "I prefer
  restraint and balance over maximalism." (2026-11-11)
- **No words he didn't ask for.** No added labels, eyebrows, subtitles, column heads, placeholder cards or icons. Offer
  them instead. "Make a rule for yourself to err on the side of not adding extra labels, subtitles, and subtext."
  "That's extra text. It's obviously a notice." (2026-11-17) "The sheet title does the job." (2026-12-04)
- **Don't say the same thing twice across pages.** "Remove my name and tagline. We're showing them on the cover."
  (2026-11-12)
- **Neighbours share edges.** Tops, left edges and widths of things beside each other line up, and a heading lines up
  with what it labels. "The top of the nav should align with the top of the flap board" (2026-11-12) "a title or column
  header should always align vertically with the items beneath it." (2026-11-24) "Make all the buttons the same width."
  (2026-11-11) The 12-column grid in `CLAUDE.md` is the formal version: "I want the whole site to adhere to a 12 column
  layout." (2026-11-15)
- **Equal gaps either side of the rail's divider.** "The distance from the edge of the nav button to the divider should
  be the same as the distance from the divider to the left edge of the project section content and flip board."
  (2026-11-15)
- **Centre by eye.** When shadow or depth makes a label look off-centre, move it. "Can you find a way to move them up so
  they appear optically centered?" (2026-11-10)
- **Trim slack space.** Gutters and gaps are tight. "There's too much space in the grid gutters on the work page…
  Tighten them up" (2026-12-01)
- **Text clears the shadow of what is above it.** "Add enough space between the board and the project title that the
  title isn't under the board's shadow" (2026-12-02)
- **The ground is one continuous material.** Pages are off-black and speckled, sections don't change ground, and content
  sits on the page, not in a coloured container. "I think the page background needs to be matte, too. Let's make it
  off-black" (2026-11-12) A panel that slides over a page takes that page's surface: "I want the surface of the slide-in
  panel to match the work page surface, that dark matte neutral with speckling" (2026-11-20) The cover's ground matches
  it, darker (log, 2026-11-24).
- **Nothing shows in one place and then jumps.** No flash of a stand-in font, an open board that then collapses, or
  content that moves after it appears. A return visit, or a sheet reloaded at its own address, is in its settled state
  from the first frame. On a return visit the board "should just be collapsed" (2026-11-16)
- **Scrollbars may be hidden.** "It is not true that scrollbars should always show." (2026-11-21) Menus never scroll:
  "The menu should never have scroll bars." (2026-11-24)
- **Copy goes in as he wrote it.** Tidy the typography, flag likely errors, don't rewrite, and keep his bracketed notes
  off the page (log, 2026-11-15). The three case studies read as "the same person, the same voice, the same mind"
  (2026-12-02). Figures are concrete before-and-afters.
- **Only licensed fonts ship.** Trial weights are for local previews (2026-11-18).

## Type

- **Roles.** Söhne for text, Söhne Breit for titles, Söhne Mono for captions, legends and pills. "Captions should be
  sohne mono" (2026-11-08) The project sheet's body copy is Söhne; the serif trials and the font switcher were removed
  (log, 2026-12-02).
- **Captions in a case study match.** They share one punctuation style, and each ends with a full stop. "Make them all
  the same" [confirmed 2026-12-07]
- **One fluid scale.** All type comes from the step tokens: body 16, ×1.2 at a 360px window to ×1.333 at 1600px, 10 and
  12 fixed. No literal sizes. Text that was 13 to 15px goes to 16 if it is read and 12 if it is a control or meta line.
  Lettering inside an experiment's own artwork and the split-flap board keep their sizes. (2026-11-20)
- **The same kind of text is the same style on every page**, matched by computed style, not by eye. "Change the text on
  the bio page to match the text styles of the work page" (2026-12-01)
- **Sentence case.** No all-caps headings, labels or card meta (standing rule; applied 2026-11-12, 2026-11-22,
  2026-12-04). Matte's small mono legends are the exception still in use; see Open questions.
- **Taglines are Title Case**, the exception to sentence case: a record's big tagline ("Putting AI in the Field").
  Brian: "Title case for taglines." [confirmed 2026-12-08]

## Matte

- **Matte is the design system.** The look of 1980s and 90s matte black electronics: an opaque speckled body, hard
  edges, no glass and no blur. One system with a dark and a light finish. "I want to create a whole design system based
  on this style." "One system. Add a light matte, yes." "Matte is settled." (2026-11-12 to 14) It is public and live,
  and shows real components: "the design system should be live on the site." (2026-11-11)
- **Seen head on.** Height comes from top light, a rim highlight and a cast shadow, never a tilted or extruded view. The
  raised switch caps "look like they don't share the same perspective as the other elements" (2026-11-18)
- **One elevation, one light.** Keys, cards and the board sit at the same height under the same light (`--m-lift`), not
  on a ladder of heights. "are at the same elevation, and under the same light source" (2026-12-02)
- **Shadows end soft.** A shadow or fade runs to fully transparent with no visible lower edge. "Too heavy. Too sharp."
  (2026-11-25) "It has hard, crisp edges… It needs to fade to fully transparent from top to bottom." (2026-12-01)
- **No hard lip on a key.** "I don't like the dark lip at the bottom of them" (2026-12-02)
- **Accent: copper in dark, vermilion in light.** No neon, and no darkened copper. "Let's change the matte accent color
  back to what it was. The orange. This red-orange should be the accent color in light mode." (2026-12-02)
- **Judge a colour on the surface it will sit on.** "It's good on the page but not on the card" (2026-12-01)
- **Light finish.** Light surfaces are a mid-light grey, never white, so shadow and speckle still read, and parts are
  re-made for light (silver knobs, lighter meters). "Anything white has no shadow, and no depth" (2026-11-13) "It's
  still too heavy. Too dark." (2026-12-01) A light variant changes colour and lighting only: "They should be the same
  as the dark mode properties except for the colors." (2026-11-10)
- **Control surfaces are neutral.** Chrome is greyscale, with the accent as the one signal. "make all the control
  surfaces greyscale." (2026-11-11)
- **The vermilion key is the primary action style.** When a page has a clear primary action, Matte uses this key for
  it (`.m-action`, `VermilionKey.make()`; the rule is also written into `matte.css` and `vermilion-key.css`). "These
  Vermillion buttons are officially our primary action style. When there is a clear primary action on a page, this is
  the kind of button Matte should use." (2026-12-05)
- **A lamp means "you are here" or "this is on".** Nav buttons to pages on this site carry a lamp, lit when current and
  visibly off otherwise. Buttons that leave the site, download or open a menu have none. An index marks the section in
  view with a lamp. State is shown by the lamp, not by changing the label. "Linkedin and brian.md shouldn't get a lamp.
  They go somewhere else. Neither does controls." (2026-11-13)
- **Never a plain menu.** Seams between rows, a lamp per choice on the left, a header in proportion to the rows. "Matte
  shouldn't be allowed to produce such a plain menu" (2026-11-24) No iron filings on menu rows (asked for, then
  withdrawn, 2026-11-24).
- **Iron filings.** The magnetic effect is canon on Matte's physical controls: keys, rockers, pads, faders, the chosen
  segment. "Make the magnetic button style canon in the matte system" (2026-11-13)
  - Quiet at rest, so labels stay legible: "tone down the visual noise until the filings are actually affected by the
    magnet"
  - Only the control under the pointer responds, knobs don't pulse, and a press holds as long as the button is down.
  - It starts before the pointer arrives: "the circle of affected filings grows as the cursor gets closer." (2026-12-02)
  - Not on vermilion keys: "let's just rely on the edge glow and highlight. Remove the magnetic effect." (2026-12-02)
  - Every new Matte control and component gets it by default, without being asked; leaving it off needs a stated
    reason. "All Matte controls should get that effect unless stated otherwise, when we're building new components and
    UI" (2026-12-07, on finding the scrubber's keys had been built without it)
- **Dialogs.** The action is an ordinary Matte key at normal size, and nothing shows a focus ring on open. "The close
  button seems to automatically focus even though I'm not tabbing or moving the cursor over it." (2026-11-28) A notice
  that matters is bold and central with a real button, not a corner popover: "let's be bolder. Make it bigger, put it
  front and center" (2026-11-17)
- **Controls floating over the page have no bar or box behind them.** "I don't want the blurred bar behind the menu
  button at all. Get rid of it." "just have the board floating over the page" Where the top of the page needs a
  transition, it is "a dark gradient that fades from solid to transparent, top to bottom". (2026-12-03)
- **Icons are 18px.** 24 was too large (log, 2026-12-01).

## Motion

- **Entrances play on a timer, in reading order, as one tight sequence.** Not scrubbed by scroll, and each block plays
  when it is actually in view. Scroll-linked reveal "doesn't reveal the three info cards until it's too late."
  "first its name should appear… then the tagline…, then the attr tags…, then the info cards below… in a tight sequence."
  (2026-11-24) Lists and footer links stagger.
- **A page's opening is one move.** Everything on first paint resolves from blurred and invisible to sharp and opaque
  and finishes together. "bring both in from a blurred, invisible state to fully sharp and fully opaque." "The nav needs
  to blur and fade in, too. Stagger the buttons slightly. It should settle as the board does." (2026-11-27) A title
  beside a tagline blurs in, doesn't slide, and lands with it.
- **Motions meant to coincide share a clock**, so they still coincide after retuning. Timings are ratios the lab drives.
  "Ok, this is the ratio I like. Now fix it so it respects modifications made in the lab" (2026-11-13)
- **Things fade in; they don't pop in** (log, 2026-11-20).
- **Ambient pieces keep their own pace.** No pointer lean, no following the cursor, no scroll-coupled speed. "Remove the
  lean from the drift walls." "I don't like this effect. Revert it." (2026-11-24) "Remove the way they follow the
  cursor. They should sit, static, in the center of their frame" (2026-11-17)
- **An incidental hover never stops or silences an ambient piece**, unless he asks for it (global taste, 2026-12-05).
- **Ambient motion never visibly repeats or moves in lockstep.** "We need to introduce more randomness into it."
  (2026-11-09) It is fluid, not jittery: "The sand grains tend to jitter and shake. Can we make their movement more
  fluid?" (2026-11-12)
- **Motion is true to the object and the direction of travel.** "Shouldn't the flaps in the flap board push in, as
  opposed to rising out like they currently do, when we hover over them?" (2026-12-01) Photographic effects are
  simulated properly: real shutter blur, not ghost copies (2026-11-01).
- **One combined move over two staged ones.** "Controlling them separately feels off, somehow." (2026-11-25) Plain
  curves: "make the arrival a normal curve again" (2026-11-15)
- **Hover light follows the pointer exactly**, across the whole face of the thing, every time, and nothing stays lit
  after the pointer leaves. Highlights fade, they don't blink. "It persists even when the cursor is no longer on the
  row. Fix it" (2026-12-01)
- **A lifted object makes everything behind it recede**: dimmed more, and blurred (2026-11-26).
- **Don't cut an interaction off before its payoff.** "the board needs to stay open long enough for the spin to resolve
  and the asciimoji to show." (2026-12-01)
- **Containers that open and close.** Closing, the contents fade and then the frame folds; opening, the frame unfolds
  and the contents fade in as it reaches them (2026-11-25).
- **Scrolling is the browser's**, eased on reading surfaces (Bio, Work, the project sheet, each with a tuner; touch and
  reduced motion scroll natively). No guided or snapping scroll: "Now get rid of the scroll guidance." (2026-11-09)
- **Never hide a performance problem behind a delay.** "I don't like how it waits for the flap board to resolve"
  (2026-11-09) Motion holds a high frame rate, phones included: "We need a strategy for hitting high frame rates at all
  times" (2026-12-03)
- **Disturbances are modest and heal.** "The click pulse is too strong… And the grains should heal after they've been
  pushed away" (2026-11-13)
- **Particles made from a component use its colours.** "The particles should be the greys we use in the component"
  (2026-11-13)

## Phones and window sizes

- **On a phone, rearrange controls so they fit at full size. Don't shrink the whole desktop panel to make it fit.** "It's
  just a little too small to use comfortably, so I'm thinking the fader for volume should be tall." (2026-12-04) Why
  (inferred, kept by him 2026-12-05): a control you can't work comfortably with a thumb isn't doing its job.
- **Phones get the real thing.** "I want the split board to show on mobile, instead of the list we see now."
  (2026-12-01) Signature type is made legible, not scaled down.
- **On a phone a record's title is big enough to break onto two or three lines**, capped so its longest word never runs
  past the record's edge. "I want it big enough that it forces the titles to wrap onto two lines" "Make the titles
  bigger" (choosing "Bigger, Mazlan on 3") [confirmed 2026-12-11; the reason is Claude's reading: big titles give a
  phone page its signature type, and the wrap shows they were set on purpose]
- **Phone behaviour applies at every width below the rail (1100px).** "The menu needs to change at tablet resolutions,
  too" (2026-12-01)
- **Hover effects have a touch equivalent.** "Can we show it on tap? And can we show it when a user drags their finger
  over the button?" (2026-11-14)
- **The phone menu grows from its key** (the "unfold" menu). "I don't like the nav menu on mobile. It's not graceful, or
  interesting." (2026-12-01)
- **Ultrawide windows** (2200px and wider, 2:1 and wider): the cover's sentence and controls are larger; big taglines
  stop growing.

## Navigation

- **The nav is in the same place on every page**, and moving between pages doesn't look like a refresh. "The nav should
  be in a uniform position, no matter where we are." (2026-12-01)
- **Visitor nav holds visitor destinations, plus LinkedIn, Email, Resume and the brian.md download.** Matte, the labs, the theme switch and the cover chooser live in the
  Controls menu, which is hidden from the public and on phones. Navigation lives in the menu, not extra header buttons.
  "Rely on the nav menu for navigation." (2026-12-01) No GitHub link or How I work entry. Email joined the nav on
  2026-12-10 and Resume on 2026-12-11 [confirmed 2026-12-12].
- **Labels are left-justified with no decoration** (no caret, no download arrow) (2026-11-10, 2026-11-11).
- **Names.** The section is "Experiments". Each project has its own address (`/work/groom-lake`).
- **Bio is its own page** (2026-11-12). The How I Work page was removed on 2026-12-08: "Get rid of How I Work
  entirely."

## The cover

- **One centrepiece and nothing else.** The plate, the sentence, the panel and Recent Work. No site utilities. Ash, a
  dark powder with rare white flecks, is the first and default material: "Make Ash the default" [confirmed 2026-12-06;
  it replaced iron filings, and the flat Iron material was removed the same day: "Remove the old Iron material"].
- **The sentence is fully revealed "right as the sand settles to its first shape"**, and the controls and Recent Work
  arrive with its last word (2026-11-16).
- **The plate drifts continuously, with rhythm.** "slow down as the shapes coalesce, then speed up as the sand shifts
  into the next. Make the starting frequency random." (2026-11-12)
- **Hovering Recent Work changes nothing on the plate.** The sand and the sound carry on. "That feels broken, not
  intentional." (2026-12-04; the freeze and the earlier gather are in `docs/decided-against.md`)
- **Every readout of one value moves as one.** The knob's dot, its ring, the scale lights and the number stay in step,
  with evenly spaced marks (2026-11-13).
- **Leaving.** The sand is gone at the press: "I want the grains to instantly wink out of existence when I press the
  button." The panel dissolves in sequence and speeds up sharply with no pop: "I want the dissolve to accelerate rapidly
  when we reach the 'pop' threshold." (2026-11-13) It starts crumbling organically and at random along its top, not in
  arcs (2026-12-05).
- **The dissolve plays to its end.** Every particle is carried up and out of the window before the work page opens;
  nothing freezes or is cut off by the page load. "I want the dissolve to conclude naturally, with all the particles
  moving up and out of the frame before we get to the work page" [confirmed 2026-12-07]
- **The plate stays full.** It looks as full after minutes as in its first seconds; grains never leak away or thin out
  over time. "I need to keep a sense of fullness in the animation even when it runs for a few cycles" [confirmed 2026-12-07]
- **Sound.**
  - The plate's voice is one continuous sound on the frequency being simulated, with restrained harmony. Nothing struck,
    plucked or phrased. "The sound should be continuous, and it should be focused on the frequency the Chladni
    visualization is simulating. We can include some harmonies, but they need to be restrained." (2026-12-04)
  - Voices come from real or generated recordings, not oscillators: "more organic, more natural. Less synthy, less
    artificial, less neon, less harsh. Warmer. Lifelike." (2026-12-04)
  - The same place on the page plays the same sound: "I want the same sound to be played when clicking the same area"
    (2026-11-13)
  - Volume governs the tone and the hiss: "The volume control should not quiet the click sound effects from the plate."
    (2026-12-04)
  - Don't build a variation of an effect that a visitor is unlikely to notice. Propose it, and build the ones whose
    difference can be seen. On a ragged pulse front for gritty sounds: "I'm not sure 3 would be perceptible."
    [confirmed 2026-12-06; the reason is Claude's reading: an unnoticed variation adds complexity with no visible return]
  - These sound rules are for the cover only.
- **Controls look deliberate.** The switch should "look better. More intentional" (2026-11-13). The cover's fader has
  no reset button (2026-12-04).
- **On a phone the panel stays short, so the plate remains the main thing on screen.** Lay controls out in rows before
  stacking them. "the current layout is covering too much of the screen" [confirmed 2026-12-06; the reason is Claude's
  reading: the plate is the cover's subject and the panel is its instrument]
- **On a phone the name and Recent Work lead, and the sentence sits below them in size.** "I want both I'm Brian and
  the recent work button to be bigger. I want the text saying who I am to be slightly smaller." Then: "Let's go even
  bigger with 'I'm Brian'". [confirmed 2026-12-06; the reason is Claude's reading: on a small screen, who he is and the
  way into the work matter more than the supporting sentence]
- **On a phone Recent Work spans the width of the control panel**, so the two share edges. "Try making the recent work
  button the same width as the controls" [confirmed 2026-12-06]
- **A material named for a substance is built as that substance**, with its own particle form and the way it piles.
  It is never another material recoloured. "Ok but I wanted the actual material dust, like fine chalk powder. Not
  filings that are a lighter color" [confirmed 2026-12-06; the reason is Claude's reading: a recolour looks like the
  material it was copied from, so the name becomes untrue]
- **On the panel, a control's legend, the control and its lamp sit together as one group.** They are not spread across
  the cell to line up with neighbouring controls. "Move the on/off switch up snug under the Vol label. Move the lamp up
  under the switch. I want all three pieces near one another." [confirmed 2026-12-06, for the cover's panel only; the
  reason is Claude's reading: parts that belong to one control read as one thing when they are close]
- **A material that simulates a physical substance reads as three-dimensional**: light from the top, depth, shade
  between its parts and grain, not flat uniform tints. "My iron filings feel a little artificial and flat. What they've
  done with depth and grain feels three dimensional and life-like, somehow." [confirmed 2026-12-06, before Brian had
  judged the Filings, Ink and Copper trials against Iron]

## The Work page

- **The tagline is the big type.** It runs the full width above everything else in its record, large enough to wrap to
  two lines. "positioned above everything else and run the full width of the content area at a really big size."
  (2026-12-04)
- **The picture dominates**; words take the narrow column (4 + 8).
- **Problem, What I did and Outcome are three matching cards**: same height, same text size, the same label style
  (2026-11-18). Every project lists the role "Lead Designer", and team counts include him.
- **Each project's hero is a sibling, not a copy.** Same craft and calm pace, a different format. "I don't want to use
  the same exact format." Blackbird's is the field
  [confirmed 2026-12-08], which replaced the ring (2026-11-26): "I don't like the 3d carousel we're using for the
  blackbird project on the work page." The phones lie flat in one offset grid, out of focus; at random intervals one
  rises towards the viewer into focus, holds a second or two, and settles back, so they rise and fall at different
  times. Hovering a phone lifts it or keeps it lifted; clicking enlarges it to fill the picture and dims the rest
  (`bb-field.js`).
- **Hero screens are alive.** Every screen moves, showing a real interaction recorded from the prototype, with no
  cursor, in loops of about 12 seconds, mixing light and dark. "it looks odd to have a bunch of the screens in the wall
  not moving" (2026-11-25) Clips are smooth (60fps where 24 looked "pretty choppy"), sharp when enlarged, and phones
  look like real devices.
- **A record's tags sit a step quieter than its name**, even though that puts them near 3:1 contrast. This is
  deliberate; keep it when an accessibility pass flags it. "Can we make the project attributes (Platform Redesign etc.)
  a little darker than the project name" then "One step darker" [confirmed 2026-12-11]
- **The record's main action is a solid vermilion key.** "We need a higher contrast button style for the 'open project'
  buttons" (2026-12-01)
- **The board.**
  - Selection is a lighter row and its lamp, never an accent colour or a "Viewing" label; choosing doesn't re-spin.
  - Numbers are right-justified. It grows "by adding columns, not height."
  - Modules answer the pointer and can be spun in every state: "When the split-flap board is docked I should still be
    able to click individual modules to spin them." (2026-12-02)
  - Hidden kaomoji are welcome; while one shows, no row is highlighted.
  - Docked, it is one sticky row that follows the project in view and opens on hover. Still on trial; see Open
    questions.
- **The page ends on the bison**, in a Matte frame, with no footer: "Everything in it is accessible from the nav"
  (2026-12-10; Email moved into the nav then, and Resume joined it 2026-12-11). The halftone bands and the blue band are
  retired (2026-11-15, 2026-11-21). The bison's motion is calm: "tone down the way the bison is rocking".

## The project sheet

- **A side sheet over the page** that covers the nav; hovering the sliver of page moves it aside (2026-11-14).
- **Structure.** The film or lead picture opens it beside the tagline, facts sit under the tagline, no tag chips. The
  side column scrolls on its own and is never cut off.
- **Every section has a numbered title** in Söhne Breit, two digits, grey like the numbers, Intro included; the contents
  list is numbered the same way and lamps the section in view (2026-11-25).
- **No image dumps or placeholder prose.** "don't just dump 33 images in there. I need to write the case study."
  (2026-11-28)
- **Visuals open in a full screen view** (2026-12-04).
- **A clip's full-screen key sits outside the picture,** in the toolbar below it with the scrubber and playback
  controls, never laid over the video. "the full screen buttons should appear outside of the vidoe, in a toolbar below
  the container with the scrubber and playback controls" [confirmed 2026-12-09]
- **A picture stays sharp at full screen.** Diagrams and anything with small text ship as SVG; photos and screenshots
  ship with enough pixels to fill the full screen view on a high-resolution screen. "image gets blury when expanded.
  Can you recapture it at a higher resolution or something?" [confirmed 2026-12-09] *Inferred why:* full screen is for
  reading the detail, and blur there defeats it. (The Blackbird focus-areas diagram is an SVG for this reason.)
- **A product film** shows what the product does, the AI above all: "It needs to showcase Groom Lake's AI features, in
  addition to giving a sense of the scope and quality of product work I did." It has rhythm (bursts of hard cuts and
  longer holds, no wipes), shows the product only, large in the frame, on flat backgrounds. "Right now our video feels
  very monotonous" "I don't like how the pictures or slides look in the film. Take them back out." (2026-11-16)
- **A section's clip or picture sits in its body, beside the words it illustrates, not above the section's title.**
  "Move the clip we have for Agentic Workflow to the end of the section" "Take out the design system image we currently
  have above section 04. Place this image in the section body" "Move the clip above the section title into the section
  body" [confirmed 2026-12-05] *Inferred why:* the picture arrives once the words have set it up. Groom Lake's Custom
  Workspaces still has its clip above the title; whether it moves too hasn't been asked.
- **A screenshot shown as evidence of Brian's work keeps his own handle readable** and blurs the rest that is private:
  colleagues' names and photos, private repo names, ticket numbers, internal links. "Blur all the sensitive info."
  "leave my username visible so it's clear this was me" [confirmed 2026-12-05]

## Tuning labs

`CLAUDE.md` has the standing rules. Beyond those:

- **If he dislikes a look, make it tunable** as well as fixing it. "Make the change yourself, but also add a control to
  the tuning lab" (2026-12-01) Anything tuned by eye gets a lab, linked from the Controls menu.
- **The lab's stage is the real component in its real setting**, on the background it ships on. "The background of the
  home page should always be the same as the lab's background" (2026-11-08) "Add the chladni sand background [and] the
  Recent Work button to the lab. I need to coordinate those timings" (2026-11-13)
- **Saved versions drive the site.** Labs save named versions and mark one active; publishing stays a push to the repo.
  Never change the active version unasked, and never write to a `*-versions.js` file while he may be saving.
- **The public copy of a lab can't change the site**: no version list and no way to set the active version there
  (2026-11-20).
- **Each distinct motion gets its own curve.** "I need separate easing curves for the scoot over, slide back and
  arrival" (2026-11-15)
- **Every tunable property has its own light and dark value.** "every property should have a designated light and dark
  mode value" (2026-12-03)
- **Anything time-based has a transport**: play, pause, rewind, restart, Space to play and pause (log, 2026-11-05).
- **Controls are grouped by what they act on**, a selector shows its current choice, and undo works (2026-11-22).

## Experiments

- **Simulate the real thing.** Real materials, proportions and mechanics, checked against reference. The scene looks
  "artificial and plastic" (Knot Dojo, 2026-10-29) "It needs to look like a real specimen." (Taxidermy, 2026-11-03)
  The fix for a fake look is "studio lighting and scanned textures".
- **Art must not look synthetic.** "The graphics look very low-res, simple, and artificial." (Raptor Run, 2026-11-15)
- **The subject gets the craft; its stage stays plain.**
- **Steps happen when they happen.** Nothing is posed in advance for a later step, and an animation ends in the fully
  finished state (Knot Dojo, log, 2026-10-29).
- **The visual is the main thing, centred**, with the controls around it. Full screen means the visual alone, with all
  chrome hidden (2026-11-09).
- **Where he makes something, there is undo, reset and named versions** (log, 2026-11-03).
- **Lessons teach by comparison and play.** "fun and interactive, but educate me as to what the different levels of the
  scale really mean" (2026-11-22)
- **Sources are openly licensed.** "I don't want to ask anyone for permissions right now." (2026-11-03)
- **Playfulness has its places.** The bang gun cursor belongs to the Bio's photo switcher and resume key, small and as
  flat illustration (2026-11-19).

## Tried and dropped

Short reminders. `docs/decided-against.md` has full entries for the newest two.

- Hover on the cover's Recent Work that froze or gathered the plate, or turned the key sand-coloured (2026-12-04)
- The LinkedIn button copying his address (2026-12-03)
- Neon accent in light mode; a darkened copper before it (2026-12-02)
- A blurred or boxed bar behind the phone Menu key or the board (2026-12-03)
- Iron filings on vermilion keys and on menu rows
- Metallic gradient lettering on card labels: "Revert that. It looks bad." (2026-11-25)
- Pointer lean and scroll push on the drift walls; per-tile lift on hover
- Guided or snapping scroll (2026-11-09)
- Synthesised plate voices (2026-12-04)
- The dissolve ending in a pop; coloured particles; a glyph exit from the cover (2026-11-13)
- Cover materials: molten metal, quicksilver, silk, soft glow, light blades, salt
- A glass or blurred cover panel (replaced by Matte)
- Knurled or metal nav buttons, latching nav buttons, centred nav labels
- Gold or amber for the chosen board row; "Viewing" and "Now showing" labels
- Hologram letters that follow the cursor or sweep in
- A quiet corner popover for the work-in-progress notice; its "Notice" label; a big white button
- Halftone bands, the blue footer band and coloured sections between projects
- Photographs, slides and wipes in the product film; the film as the Work page hero
- The same drift-wall format for every project; walls with some still screens; a cursor in the clips
- A serif for the sheet's body copy
- A silhouette-shaped bison wall ("We'll have to revisit it"); a bison drawn from photographs
- Geist Serif for headlines
- Raised push switches drawn in perspective
- The light and dark switch in the visitor nav
- Dumping all of Blackbird's screens into its sheet

## Open questions

Not rules yet. Ask him before leaning on any of these.

- **Capitals in Matte.** Sentence case is the standing rule, but Matte's mono legends and keys print in capitals and he
  hasn't ruled on them.
- **The docked board.** One sticky row was a trial, and what a row press should do is still being rethought.
- **Scroll-stepped section changes in the sheet.** Built as a trial ("Yeah, let's try it"), not judged on the real
  sheets. Section transitions on the Work page are switched off, with the code kept.
- **The plate on wide windows.** It keeps its line spacing and grain density; whether the mirrored repeat stays is his
  to say.
- **Light mode for visitors.** With the switch out of the nav, visitors and phones can't choose it.
- **Card labels.** All three are in the accent; whether only Outcome should be.
- **Eased scrolling on every page**, or only the reading surfaces that have it now.
- **Two-move or one-move lift** on the walls: he prefers one move; the saved version in use was still two.
