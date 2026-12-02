/* Light-mode cards and flap windows on the work page, as tuned in the Card Lab (experiments/card-lab/).
   The Card Lab saves versions to card-versions.js; the page uses the one named "active". Each setting becomes a CSS
   custom property on the root (--card-*, --flap-*), which work.html reads in light mode only. DEFAULTS is what the
   page shows with no version, and what a version's settings are measured against. */
(() => {
  const DEFAULTS = {
    // the What I did and Outcome cards
    top: '#ffffff',        // the paint at the top
    bottom: '#f6f6f6',     // and at the bottom
    radius: 16,            // corner radius, px
    grain: 0,              // the speckle in the paint, 0 none
    shine: 0.5,            // the light catching the top edge
    outline: 0,            // a hairline round the card
    lip: 1.5,              // the card's edge, seen below it, px
    lipA: 0.15,            // how dark that edge is
    dropY: 2.5,            // its shadow: how far down, px
    dropBlur: 10,          // how soft, px
    dropA: 0.11,           // how dark
    seamDark: 0.07,        // the groove under the title: its dark line
    seamLight: 0.9,        // and the light line beneath it
    // the board's flap windows
    well: '#d9d9dc',       // what shows round a tile in its window
    wellEdge: 0.14,        // the window's outline
    wellShadow: 0.35,      // the shadow the plate casts into the window, as a share of the board's own
  };
  const PX = new Set(['radius', 'lip', 'dropY', 'dropBlur']);
  const NAME = (k) => '--' + (['well', 'wellEdge', 'wellShadow'].includes(k) ? 'flap-' : 'card-') + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
  function apply(root, config) {
    const c = { ...DEFAULTS, ...config };
    for (const k of Object.keys(DEFAULTS)) root.style.setProperty(NAME(k), PX.has(k) ? c[k] + 'px' : String(c[k]));
  }
  function activeConfig() {
    const store = window.CARD_VERSIONS, v = store && store.versions.find((x) => x.id === store.active);
    return { ...DEFAULTS, ...(v ? v.config : {}) };
  }
  window.CardTune = { DEFAULTS, apply, activeConfig, NAME };
  apply(document.documentElement, activeConfig());
})();
