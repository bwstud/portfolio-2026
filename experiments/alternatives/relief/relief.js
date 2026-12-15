/* The finger-hold routed into the top of every Matte button, as tuned in the Relief Lab (experiments/relief-lab/).
   matte.css and vermilion-key.css draw it from the --dish-* properties and carry the starting values, so a page without
   this script still has it. This lays the version the lab has put on the site (relief-versions.js) over them. Load both
   in the head, so a tuned version is there at first paint.
   A version holds two whole sets, one for the dark finish and one for the light. Nothing is shared between them.

   Relief.activeConfig()       { dark, light }, the version on the site, every property filled in
   Relief.normalize(config)    a saved config, with anything missing taken from the defaults
   Relief.apply(config, doc)   write a config to a page (the lab does this to the pages in its frames) */
(() => {
  // [key, the property it sets, unit]
  const PROPS = [
    ['depth', 'depth', ''], ['land', 'land', 'px'], ['radius', 'radius', 'px'],
    ['top', 'top', ''], ['floor', 'floor', ''],
    ['edge', 'edge', ''], ['edgeY', 'edge-y', 'px'], ['edgeBlur', 'edge-blur', 'px'],
    ['lip', 'lip', ''], ['lipW', 'lip-w', 'px'],
    ['red', 'red', ''], ['redTop', 'red-top', ''], ['redFloor', 'red-floor', ''], ['redEdge', 'red-edge', ''], ['redLip', 'red-lip', ''],
  ];
  // the same values as matte.css's Dish
  const DARK = { depth: 1, land: 3, radius: 24, top: 0.42, floor: 0.1, edge: 0.26, edgeY: 1, edgeBlur: 2, lip: 0.045, lipW: 1,
    red: '#460800', redTop: 0.34, redFloor: 0.06, redEdge: 0.3, redLip: 0.16 };
  const LIGHT = { ...DARK, top: 0.13, floor: 0.03, edge: 0.08, lip: 0.2 };
  const DEFAULTS = { dark: DARK, light: LIGHT };
  const fill = (set, base) => { const out = { ...base }; for (const [k] of PROPS) if (set && typeof set[k] === typeof base[k]) out[k] = set[k]; return out; };
  const normalize = (config) => ({ dark: fill(config && config.dark, DARK), light: fill(config && config.light, LIGHT) });
  function activeConfig() {
    const store = window.RELIEF_VERSIONS, v = store && Array.isArray(store.versions) && store.versions.find((x) => x.id === store.active);
    return normalize(v && v.config);
  }
  const block = (set) => PROPS.map(([k, name, unit]) => `--dish-${name}:${set[k]}${unit}`).join(';');
  function apply(config, doc = document) {
    let sheet = doc.getElementById('relief-vars');
    if (!sheet) { sheet = doc.createElement('style'); sheet.id = 'relief-vars'; doc.head.append(sheet); }
    // one step weightier than matte.css's own, so it holds wherever the two sit in the head
    sheet.textContent = `:root:root,:root .matte--dark{${block(config.dark)}}:root:root[data-theme="light"],:root .matte--light{${block(config.light)}}`;
  }
  window.Relief = { PROPS, DEFAULTS, normalize, activeConfig, apply };
  apply(activeConfig());
})();
