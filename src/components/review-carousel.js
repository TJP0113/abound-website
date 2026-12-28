// Phones show one review at a time and move on every 3 seconds; wider screens show two.
// Controls appear only when there are more reviews than fit.
export function initReviewCarousel(root, motionPreference) {
  const slides = [...root.querySelectorAll('[data-review-slide]')];
  if (slides.length < 2) return;
  const controls = root.querySelector('[data-review-controls]');
  const pause = root.querySelector('[data-review-pause]');
  const status = root.querySelector('[data-review-status]');
  const wide = window.matchMedia('(min-width: 701px)');
  let index = 0;
  let timer;
  let paused = false;
  let hovered = false;
  let focused = false;

  const perView = () => wide.matches ? 2 : 1;
  const schedule = () => {
    window.clearTimeout(timer);
    pause.hidden = motionPreference.matches;
    if (slides.length > perView() && !paused && !hovered && !focused && !document.hidden && !motionPreference.matches) {
      timer = window.setTimeout(() => show(index + 1), 3000);
    }
  };
  const show = (next, manual = false) => {
    index = (next + slides.length) % slides.length;
    controls.hidden = slides.length <= perView();
    slides.forEach((slide, i) => {
      const position = (i - index + slides.length) % slides.length;
      const active = position < perView();
      slide.style.gridColumn = active ? position + 1 : 1;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    if (manual) status.textContent = `Review ${index + 1} of ${slides.length}`;
    schedule();
  };
  root.querySelector('[data-review-previous]').addEventListener('click', () => show(index - 1, true));
  root.querySelector('[data-review-next]').addEventListener('click', () => show(index + 1, true));
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', paused ? 'Play reviews' : 'Pause reviews');
    schedule();
  });
  // Touch leaves no "mouseleave", so only a real mouse pauses on hover.
  root.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { hovered = true; schedule(); } });
  root.addEventListener('pointerleave', () => { hovered = false; schedule(); });
  root.addEventListener('focusin', event => { focused = event.target.matches(':focus-visible'); schedule(); });
  root.addEventListener('focusout', event => { focused = root.contains(event.relatedTarget) && focused; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  motionPreference.addEventListener('change', schedule);
  wide.addEventListener('change', () => show(0));
  root.classList.add('is-ready');
  show(0);
}
