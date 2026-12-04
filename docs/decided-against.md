# Decided against

Ideas Brian considered for the portfolio and chose not to do. Check here before proposing or building something, and
add to it when he turns an idea down. Newest first. Each entry says what the idea was, what was tried, and why it was
dropped, where a reason was given.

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
