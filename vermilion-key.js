/* The vermilion key, Matte's primary action (the rule is at the top of vermilion-key.css), and its settings.
   vermilion-key.css draws the key from --vk-* properties; this sets them, from the
   version the Button Lab has put on the site (vermilion-key-versions.js). A version holds two whole sets, one for
   the dark finish and one for the light, and nothing is shared between them.

   VermilionKey.make(text)      a key (.m-action): the button, its lit edge and halo, the arrow, the spot kept on the pointer
   VermilionKey.activeConfig()  { dark, light }, the version on the site, every property filled in
   VermilionKey.apply(config)   write a config to the page (the lab calls it as the faders move)
   VermilionKey.normalize(c)    a saved config, with anything missing taken from the defaults */
(() => {
  // [key, the property it sets, unit]
  const PROPS = [
    ['face', 'face', ''], ['faceHover', 'face-hover', ''], ['facePress', 'face-press', ''],
    ['legend', 'legend', ''], ['shine', 'shine', ''], ['under', 'under', ''],
    ['lip', 'lip', 'px'], ['lipColor', 'lip-color', ''], ['travel', 'travel', 'px'],
    ['lineRest', 'line-rest', ''], ['lineRestW', 'line-rest-w', 'px'], ['lineLitW', 'line-lit-w', 'px'],
    ['spot', 'spot', 'px'], ['halo', 'halo', ''], ['haloBlur', 'halo-blur', 'px'], ['haloW', 'halo-w', 'px'],
    ['c1', 'c1', ''], ['c2', 'c2', ''], ['c3', 'c3', ''], ['c4', 'c4', ''],
    ['fadeIn', 'in', 'ms'], ['fadeOut', 'out', 'ms'],
  ];
  const DARK = {
    face: '#e05544', faceHover: '#ea6656', facePress: '#cf4a3a',
    legend: 0.9,          // the legend at rest; under the pointer it is white
    shine: 0.11,          // the lit line along the top edge
    under: 0.18,          // the shade along the inside of the bottom edge
    lip: 2, lipColor: '#a8382b',   // the key's wall, seen below its face
    travel: 1,            // how far it sinks when pressed
    lineRest: 0.45, lineRestW: 1, lineLitW: 2,
    spot: 48, halo: 0.9, haloBlur: 6, haloW: 3,
    c1: '#ffd59a', c2: '#f0a052', c3: '#ffb39c', c4: '#ffe2cf',
    fadeIn: 160, fadeOut: 500,
  };
  const LIGHT = { ...DARK, shine: 0.495 };   // on paper the lit edge is far brighter (Matte's light gloss)
  const DEFAULTS = { dark: DARK, light: LIGHT };

  const fill = (set, base) => { const out = { ...base }; if (set && typeof set === 'object') for (const [k] of PROPS) if (set[k] != null && typeof set[k] === typeof base[k]) out[k] = set[k]; return out; };
  const normalize = (config) => ({ dark: fill(config && config.dark, DARK), light: fill(config && config.light, LIGHT) });
  function activeConfig() {
    const store = window.VERMILION_KEY_VERSIONS, v = store && Array.isArray(store.versions) && store.versions.find((x) => x.id === store.active);
    return normalize(v && v.config);
  }
  const block = (set) => PROPS.map(([k, name, unit]) => `--vk-${name}:${set[k]}${unit}`).join(';');
  let sheet = null;
  function apply(config) {
    if (!sheet) { sheet = document.createElement('style'); sheet.id = 'vermilion-key-vars'; document.head.append(sheet); }
    // .vk-dark and .vk-light put a finish on part of a page, whatever the page's theme (the lab's benches)
    sheet.textContent = `:root,.vk-dark{${block(config.dark)}}:root[data-theme="light"],.vk-light{${block(config.light)}}`;
  }
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 9a1 1 0 0 0 1-1V5.061a1 1 0 0 1 1.811-.75l6.836 6.836a1.207 1.207 0 0 1 0 1.707l-6.836 6.835a1 1 0 0 1-1.811-.75V16a1 1 0 0 0-1-1H9a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"/><path d="M4 9v6"/></svg>';
  function make(text) {
    const key = document.createElement('button'), label = document.createElement('span'), halo = document.createElement('span');
    key.className = 'bay__open m-action'; key.type = 'button';   // .m-action is its Matte name; .bay__open is what the Work page places it by
    label.className = 'glow'; label.textContent = text;
    halo.className = 'glow__halo'; halo.setAttribute('aria-hidden', 'true'); label.prepend(halo);
    label.insertAdjacentHTML('beforeend', ARROW);
    key.append(label);
    // the lit edge's spot, kept on the pointer (the CSS for .glow)
    key.addEventListener('pointermove', (e) => {
      const r = label.getBoundingClientRect();
      label.style.setProperty('--glow-x', Math.round(e.clientX - r.left) + 'px');
      label.style.setProperty('--glow-y', Math.round(e.clientY - r.top) + 'px');
    }, { passive: true });
    return key;
  }
  window.VermilionKey = { PROPS, DEFAULTS, normalize, activeConfig, apply, make };
  apply(activeConfig());
})();
