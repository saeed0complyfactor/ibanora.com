// Product videos (tools/partials.mjs video): play while in view, pause when scrolled away.
// Reduced motion starts paused; the button is the visitor's own play/pause. Without JS the native controls stay.
import { onView } from './onview.js';

export function init({ reduced }) {
  for (const v of document.querySelectorAll('[data-vid]')) {
    const btn = v.parentElement.querySelector('[data-vid-btn]');
    let wanted = !reduced, inView = false;
    v.removeAttribute('controls');
    if (v.dataset.posterSm && matchMedia('(max-width: 640px)').matches) v.poster = v.dataset.posterSm;
    const sync = () => {
      btn.classList.toggle('is-paused', v.paused);
      btn.setAttribute('aria-pressed', String(v.paused)); // fixed, translated label "Pause video"; pressed = paused
    };
    const run = () => (wanted && inView ? v.play().catch(() => {}) : v.pause());
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    btn.addEventListener('click', () => { wanted = v.paused; run(); });
    onView(v, { enter: () => { inView = true; run(); }, leave: () => { inView = false; run(); } });
    sync();
  }
}
