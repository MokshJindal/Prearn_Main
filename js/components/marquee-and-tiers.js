/* Prearnothon — components/marquee-and-tiers.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- misc updaters ---------- */
function updateMarquee(scroll) {
  const s = sceneOf('mega'); if (!s || !s.vis) return;
  marqEl.style.transform = `translate3d(${-((scroll * 6200) % marqGW).toFixed(1)}px,0,0)`;
}
