# Screenshots tools/og/cards.html into 1200 x 630 PNGs. Needs the lab server running (node tools/lab-server.mjs).
# The server only serves files that ship, so the card page is written into a page on its origin, where the site's
# stylesheets, fonts and posters load as they do on the site.
# python3 tools/og/render.py <base url> <out dir> [card ...]   e.g. http://localhost:8790 images/og
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

base, out = sys.argv[1], Path(sys.argv[2])
cards = sys.argv[3:] or ['site', 'groom-lake', 'blackbird', 'mazlan-builder']
page = (Path(__file__).parent / 'cards.html').read_text()
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    pg = b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
    # a card's own picture can sit in tools/og (it isn't deployed, so the server won't serve it): read it from disk
    pg.route('**/tools/og/*', lambda route: route.fulfill(path=str(Path(__file__).parent / route.request.url.split('/tools/og/')[1].split('?')[0])))
    for card in cards:
        pg.goto(f'{base}/llms.txt?card={card}')
        pg.set_content(page, wait_until='networkidle')
        pg.evaluate('document.fonts.ready')
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(out / f'{card}.png'))
        print(card, (out / f'{card}.png').stat().st_size // 1024, 'KB')
    b.close()
