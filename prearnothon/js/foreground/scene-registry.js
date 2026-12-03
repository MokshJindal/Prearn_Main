/* Prearnothon — foreground/scene-registry.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ============================================================
   FOREGROUND — scenes, orange O, nav, carousel, timeline …
   ============================================================ */
const SCENES = [
  { id:'hero',     start:0.00, end:0.10 },
  { id:'about',    start:0.10, end:0.22 },
  { id:'tracks',   start:0.22, end:0.44 },
  { id:'timeline', start:0.44, end:0.60 },
  { id:'prizes',   start:0.60, end:0.74 },
  { id:'faqs',     start:0.74, end:0.86 },
  { id:'mega',     start:0.86, end:0.94, fadeOut:0.9 },
  { id:'outro',    start:0.94, end:1.00 },
];
const NAV_TO_SCENE = { tracks:'tracks', prizes:'prizes', faqs:'faqs', contact:'outro' };
const NAV_FOR = { hero:null, about:null, tracks:'tracks', timeline:'tracks', prizes:'prizes', faqs:'faqs', mega:'contact', outro:'contact' };

function jumpToScene(id) {
  const s = SCENES.find(s => s.id === id); if (!s) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  // land where the scene has fully faded in (fade-in covers the first 20% of its range),
  // so the content is already visible on arrival instead of needing extra scrolling
  const landing = s.start + (s.end - s.start) * 0.22;
  window.scrollTo({ top: landing * maxScroll, behavior: 'smooth' });
}
