/* Prearnothon — foreground/o-keyframes.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- O keyframes ---------- */
const ORBIT = { cx:.5, cy:.55, rx:.38, ry:.30, t0:0.62, t1:0.74 };
const O_KEYS = [
  { t:0.00, slot:'hero', s:'fit', o:1 },
  { t:0.07, slot:'hero', s:'fit', o:1 },
  { t:0.13, x:.80, y:.50, s:2.4, o:.85, ease:'back', arc:.16 },
  { t:0.22, x:.88, y:.55, s:3.0, o:.30 },
  { t:0.25, slot:'hub', s:1.05, o:1 },
  { t:0.44, slot:'hub', s:1.05, o:1 },
  { t:0.46, tl:0, s:.35, o:1 },
  { t:0.58, tl:1, s:.35, o:1 },
  { t:0.62, x:.50, y:.50, s:3.6, o:.18 },
  { t:0.74, x:.50, y:.50, s:3.6, o:.18 },
  { t:0.78, x:.08, y:.88, s:.3, o:.85 },
  { t:0.86, x:.08, y:.88, s:.3, o:.85 },
  { t:0.91, slot:'mega', s:'fit', o:1 },
  { t:0.94, slot:'mega', s:'fit', o:1 },
  { t:0.97, slot:'outro', s:'fit', o:1 },
  { t:1.00, slot:'outro', s:'fit', o:1 },
];
