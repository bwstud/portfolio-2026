---
name: committee-review
description: Re-run the hiring-committee review of brianwstudwell.com (five panels — recruiters, design hiring managers, peer product designers, PMs, engineers — each voicing Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition and ElevenLabs), compare against earlier rounds, and write a synthesis plus PDF in docs/reviews/<date>/. Use when Brian asks to "re-run the review", "run the committee", "re-run the analysis" or similar after changing the portfolio.
---

# Committee review of the portfolio

Brian's goal, in his words (round 1, 8 Dec 2026): "form a committee of best-in-class recruiters, hiring managers, product designers, product managers, and engineers … representatives in each category from Stripe, Anthropic, Google, Microsoft, SpaceX, Harvey, Ramp, Apple, Linear, Cognition, and ElevenLabs … Give them ample time. Have them be thorough. Be generous, but critical … synthesize the findings into a report that will guide me as I finish the portfolio and prepare to apply." The goal is a highly paid Staff/Principal product design role at a top company.

Every round lives in `docs/reviews/YYYY-MM-DD/`: `0-brief.md`, `1-recruiters.md` … `5-engineers.md`, `README.md` (the synthesis) and a PDF of the README. Read the latest round's README first: it is the baseline this round is graded against.

## Steps

1. **Start of session.** Follow the project CLAUDE.md: `git pull`, read the newest work logs. Then `git log --oneline <last round's review commit>..HEAD` and `git diff --stat` to list what changed since the last round. Copy any missing project logs to `~/.claude/work-logs/`.

2. **Tools** (check once per machine; install into the session scratchpad, never into the repo):
   - Playwright with real Chrome: `npm i --prefix <scratch> playwright marked`, then `PW_PATH=<scratch>/node_modules/playwright/index.mjs` and `MARKED_PATH=<scratch>/node_modules/marked/lib/marked.esm.js`. Google Chrome must be installed: bundled Chromium can't paint H.264, so videos come out black.
   - ffmpeg and ffprobe (`which ffmpeg`; on Brian's work Mac they were at `~/.local/bin/`). Set `FFMPEG`/`FFPROBE` if they aren't on PATH.

3. **Capture** into `<scratch>/review<N>/` (run in the background; it takes 10–15 min):
   - `node .claude/skills/committee-review/scripts/capture.mjs <scratch>/review<N>` → `shots/`, `text/` (including `llms.txt`).
   - `sh .claude/skills/committee-review/scripts/contact-sheets.sh "$PWD" <scratch>/review<N>` → `clips/*-sheet.png` and `clips/INDEX.txt`.
   - Copy the résumé: `cp brian-studwell-resume.pdf <scratch>/review<N>/resume.pdf`.
   - Check one sheet segment with a video in it, to confirm frames painted.

4. **Brief.** Start from the last round's `0-brief.md`. Update the date, round number and paths, and the "what changed since round N−1" section, from git. List anything Brian says he hasn't done yet, and say what this round should weight. Keep the settled calls, adding any new ones from DESIGN.md, `docs/decided-against.md` or the logs. Keep the rules: read-only, look at the images, quote and name the screenshot or timestamp, and say what was looked at. Save it as `<scratch>/review<N>/BRIEF.md`.

5. **Panels.** Launch all five as background agents in one message, from the templates in `panels.md`. The engineers can start before the capture finishes; the other four need its screenshots. Don't poll them: each one notifies when it's done.

6. **Save the reports.** Run `python3 -I scripts/extract-report.py <agent output file> docs/reviews/<date>/<n>-<panel>.md` for each panel, and copy BRIEF.md to `0-brief.md`.

7. **Verify before writing.** Panels overstate. In earlier rounds they claimed clips autoplayed when they were held, posters were "pixel-identical" when they weren't, and miscounted the At-risk claims. Check every claim the synthesis leans on yourself:
   - pull frames with `ffmpeg -ss <t> -i images/<clip>.mp4 -frames:v 1` and look at them
   - grep `work.html` for the lines cited
   - re-count the totals
   
   Look at the films too: in round 3 a Premium upsell card in the Builder film was caught only by this step. Put the checks in a "Verified before writing this" table, and correct or soften any panel claim that doesn't hold.

8. **Synthesis** (`README.md`). Match the last round's structure:
   - Bottom line
   - Scorecard, with a column per round
   - Verified before writing this
   - What got better
   - The editing pass or action plan, tiered, with S/M/L effort
   - Where the panels disagree
   - New interview questions
   - Method and limits
   
   Write in plain sentences, in Brian's register: no all-caps, and each statement says what was measured and what wasn't.

9. **PDF.** `node scripts/topdf.mjs docs/reviews/<date>/README.md docs/reviews/<date>/committee-review-round-<N>.pdf "Committee review, round <N> · <d Month yyyy>"`. Then check pages with `swift scripts/pages.swift <pdf> <scratch>/pdf 1 2 4` and look at the PNGs.

10. **Log and commit.**
    - Update this session's work log in both places (format per CLAUDE.md).
    - Commit the review markdown and the log, and push.
    - Ask before committing the PDFs. Rounds 2 and 3's PDFs were left uncommitted pending Brian's answer.
    - Pushing from the work Mac needed `GH_TOKEN=$(gh auth token -u bwstud) git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push`, because the active gh account there is refused. On the other machine, try a plain `git push` first.

## Known gaps

- The Mazlan Builder prototype is at `~/Projects/Personal/Mazlan Builder Extended` (per the Mazlan sessions' logs); it was not on the Mac that ran rounds 1–3. Fixes on the prototype side can only be judged from the recordings unless it's present.
- The engineers' round 1–3 measurement scripts lived in the work Mac's scratchpad and aren't kept. The method is written out in each round's `5-engineers.md` (the profiles, the "content readable" definition, CDP transfer), so recreate it from there to keep the figures comparable.
