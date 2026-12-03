/* Prearnothon — components/carousel.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- carousel ---------- */
const mqFlatCarousel = matchMedia('(max-width:599px)');
let lastCarouselSig = '';

function syncCarouselMode() {
  if (!stageEl) return;
  const flat = reduced || mqFlatCarousel.matches;
  stageEl.classList.toggle('flat', flat);
  if (flat) {
    ringEl.style.transform = '';
    cardEls.forEach(c => { c.style.opacity = ''; c.style.transform = ''; c.classList.remove('is-active'); });
    lastCarouselSig = '';
  }
}

function initCarousel() {
  stageEl = $('#stage3d'); countEl = $('#count');
  cardEls = $$('.c3', ringEl).map(c => c.firstElementChild);
  const N = 7;
  syncCarouselMode();
  mqFlatCarousel.addEventListener?.('change', syncCarouselMode);

  let lastX = 0;
  stageEl.addEventListener('pointerdown', e => { if (reduced || mqFlatCarousel.matches) return; dragging = true; lastX = e.clientX; try { stageEl.setPointerCapture(e.pointerId); } catch (_) {} });
  stageEl.addEventListener('pointermove', e => { if (!dragging) return; dragOff += (e.clientX - lastX) * 0.35; lastX = e.clientX; });
  const end = () => { dragging = false; };
  stageEl.addEventListener('pointerup', end); stageEl.addEventListener('pointercancel', end); stageEl.addEventListener('lostpointercapture', end);

  stageEl.addEventListener('scroll', () => {
    if (!stageEl.classList.contains('flat')) return;
    const stepW = (cardEls[0]?.parentElement?.offsetWidth || 280) + 14;
    const idx = clamp(Math.round(stageEl.scrollLeft / stepW), 0, N - 1);
    if (idx !== carouselActive) {
      carouselActive = idx;
      countEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    }
  }, { passive: true });

  const stepScroll = dir => {
    if (stageEl.classList.contains('flat')) {
      const stepW = (cardEls[0]?.parentElement?.offsetWidth || 280) + 14;
      stageEl.scrollBy({ left: dir * stepW, behavior: 'smooth' });
      return;
    }
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    window.scrollBy({ top: dir * maxScroll * (0.22 / N), behavior: 'smooth' });
  };
  $('#prev').addEventListener('click', () => stepScroll(-1));
  $('#next').addEventListener('click', () => stepScroll(1));
  window.addEventListener('keydown', e => {
    const tr = sceneOf('tracks');
    if (!tr || !tr.live) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepScroll(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepScroll(1); }
  });
}
function updateCarousel(scroll) {
  const tr = sceneOf('tracks'); if (!tr || !tr.vis || reduced || mqFlatCarousel.matches) return;
  const N = 7, step = 360 / N;
  if (!dragging) dragOff += (0 - dragOff) * 0.06;
  const rot = -(tr.p * 360) + dragOff;
  const rx = (mouseY * -5).toFixed(2);
  const ry = (rot + mouseX * 7).toFixed(2);
  const sig = rx + '|' + ry;
  if (sig === lastCarouselSig) return;
  lastCarouselSig = sig;

  ringEl.style.transform = `translateZ(calc(var(--R) * -1)) rotateX(${rx}deg) rotateY(${ry}deg)`;
  const idx = ((Math.round(-rot / step) % N) + N) % N;
  cardEls.forEach((c, i) => {
    const d = (((i * step + rot) % 360) + 540) % 360 - 180;
    const ad = Math.abs(d);
    const act = i === idx;
    c.style.opacity = act ? '1' : lerp(0.58, 0.30, clamp(ad / 180)).toFixed(2);
    c.style.transform = act ? 'scale(1.06)' : 'scale(1)';
    if (act !== c.classList.contains('is-active')) c.classList.toggle('is-active', act);
  });
  if (idx !== carouselActive) {
    carouselActive = idx;
    countEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  }
}
