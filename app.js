import { renderPage } from './render.js';
import { initReviewCarousel } from './src/components/review-carousel.js';
import { matchesPortfolioCategory } from './src/data/portfolio-data.js';

// Keep the prerendered DOM intact; only render in development or on fallback pages.
const app = document.querySelector('#app');
if (!app.dataset.prerendered) app.innerHTML = renderPage(window.location.pathname);



const servicesDropdown = document.querySelector('.services-dropdown');
const desktopServices = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
const reducedServicesMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let servicesCloseTimer;
let servicesAnimation;
let servicesHovered = false;
const servicesPanel = servicesDropdown.querySelector('.services-dropdown-panel');
const cancelServicesClose = () => {
  window.clearTimeout(servicesCloseTimer);
  servicesAnimation?.cancel();
  servicesAnimation = null;
};
const openServices = () => {
  cancelServicesClose();
  if (servicesDropdown.open) return;
  servicesDropdown.open = true;
  if (desktopServices.matches && !reducedServicesMotion.matches) {
    servicesAnimation = servicesPanel.animate([
      { opacity: 0, transform: 'translateY(-4px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 160, easing: 'ease-out' });
  }
};
const closeServices = (animate = false) => {
  cancelServicesClose();
  if (!servicesDropdown.open) return;
  if (animate && desktopServices.matches && !reducedServicesMotion.matches) {
    servicesAnimation = servicesPanel.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-4px)' },
    ], { duration: 140, easing: 'ease-in' });
    servicesAnimation.onfinish = () => {
      servicesDropdown.open = false;
      servicesAnimation = null;
    };
  } else servicesDropdown.open = false;
};
const scheduleServicesClose = () => {
  window.clearTimeout(servicesCloseTimer);
  servicesCloseTimer = window.setTimeout(() => {
    if (!servicesHovered && !servicesDropdown.contains(document.activeElement)) closeServices(true);
  }, 150);
};
servicesDropdown.addEventListener('pointerenter', event => {
  if (!desktopServices.matches || event.pointerType === 'touch') return;
  servicesHovered = true;
  openServices();
});
servicesDropdown.addEventListener('pointerleave', () => {
  servicesHovered = false;
  if (desktopServices.matches) scheduleServicesClose();
});
servicesDropdown.addEventListener('focusin', () => {
  if (desktopServices.matches) openServices();
});
servicesDropdown.addEventListener('focusout', () => {
  if (desktopServices.matches) scheduleServicesClose();
});
servicesDropdown.querySelector('summary').addEventListener('click', event => {
  // Hover already opened it; retain native keyboard and touch activation.
  if (desktopServices.matches && event.detail > 0 && event.pointerType !== 'touch') {
    event.preventDefault();
    openServices();
  }
});
desktopServices.addEventListener('change', () => {
  servicesHovered = false;
  closeServices();
});
document.addEventListener('click', event => {
  if (!servicesDropdown.contains(event.target)) closeServices();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && servicesDropdown.open) {
    event.preventDefault();
    servicesDropdown.querySelector('summary').focus();
    closeServices();
  }
});

const menuToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
let headerFrame = false;
const updateHeader = () => {
  header.classList.toggle('is-compressed', window.scrollY > 8);
  headerFrame = false;
};
window.addEventListener('scroll', () => {
  if (!headerFrame) { headerFrame = true; requestAnimationFrame(updateHeader); }
}, { passive: true });
updateHeader();
const setMenu = open => {
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
};
menuToggle?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented || !document.body.classList.contains('menu-open')) return;
  setMenu(false);
  menuToggle.focus();
});
// Leaving the mobile layout must not keep the page locked.
window.matchMedia('(max-width: 700px)').addEventListener('change', event => {
  if (!event.matches) setMenu(false);
});

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

// iOS only applies :active press feedback when a touch listener exists.
document.addEventListener('touchstart', () => {}, { passive: true });

// Moving between pages: the clicked project's photo grows into the cover on the next page.
const linkedPhoto = link => link.querySelector('.project-image img, .photo:first-child img');
let clickedPhoto = null;
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="/portfolio/"]');
  clickedPhoto = link && linkedPhoto(link);
});
window.addEventListener('pageswap', event => {
  if (!event.viewTransition || !clickedPhoto) return;
  document.querySelector('.case-cover .case-image')?.style.setProperty('view-transition-name', 'none');
  clickedPhoto.style.viewTransitionName = 'project-photo';
});
window.addEventListener('pageshow', () => {
  if (clickedPhoto) clickedPhoto.style.viewTransitionName = '';
  document.querySelector('.case-cover .case-image')?.style.removeProperty('view-transition-name');
  clickedPhoto = null;
});
// Fetch the large cover as soon as someone reaches for a project, so it is ready on arrival.
document.querySelectorAll('a[href^="/portfolio/"]').forEach(link => {
  const photo = linkedPhoto(link);
  if (!photo?.srcset) return;
  const preload = () => { const cover = new Image(); cover.sizes = '100vw'; cover.srcset = photo.srcset; };
  ['pointerenter', 'touchstart', 'focus'].forEach(name => link.addEventListener(name, preload, { once: true, passive: true }));
});

// Split the page title into lines for its entrance (CSS only). It plays on arrival at the site;
// between pages the page transition does that job.
const cameFromSite = 'onpagereveal' in window && document.referrer.startsWith(`${location.origin}/`);
if (!cameFromSite) document.querySelectorAll('main h1').forEach(heading => {
  heading.innerHTML = heading.innerHTML.split(/<br\s*\/?\s*>/i).map((line, index) =>
    `<span class="title-line"><span style="--line-delay:${index * 100}ms">${line}</span></span>`
  ).join('');
});

let filterRun = 0;
document.querySelectorAll('.filters button').forEach(button => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    document.querySelectorAll('.filters button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const list = [...document.querySelectorAll('.project')];
    const apply = () => list.forEach(project => {
      project.hidden = !matchesPortfolioCategory({ categories: project.dataset.categories.split(' ') }, button.dataset.filter);
    });
    if (!document.startViewTransition || motionPreference.matches) { apply(); return; }
    // Name each project for the length of the move, so the remaining ones glide to their new place.
    const run = ++filterRun;
    list.forEach((project, index) => { project.style.viewTransitionName = `project-${index}`; });
    document.startViewTransition(apply).finished.catch(() => {}).finally(() => {
      if (run === filterRun) list.forEach(project => { project.style.viewTransitionName = ''; });
    });
  });
});

document.querySelectorAll('[data-review-carousel]').forEach(root => initReviewCarousel(root, motionPreference));

// Featured work: one button moves the row on; swiping and keyboard focus scroll it natively.
document.querySelectorAll('[data-scroller]').forEach(root => {
  const track = root.querySelector('[data-scroller-track]');
  const next = root.querySelector('[data-scroller-next]');
  const max = () => track.scrollWidth - track.clientWidth;
  const update = () => {
    next.hidden = max() < 8;
    const atEnd = track.scrollLeft > max() - 8;
    next.classList.toggle('is-end', atEnd);
    next.setAttribute('aria-label', atEnd ? 'Back to the first project' : 'Show more projects');
  };
  next.addEventListener('click', () => {
    const step = track.firstElementChild.getBoundingClientRect().width;
    track.scrollTo({ left: next.classList.contains('is-end') ? 0 : track.scrollLeft + step, behavior: motionPreference.matches ? 'auto' : 'smooth' });
  });
  track.addEventListener('scroll', update, { passive: true });
  // Mouse users can drag the row; touch already scrolls natively.
  let startX = 0, startLeft = 0, pointer = null, dragged = false, glide = 0, trail = [];
  const stopGlide = () => { cancelAnimationFrame(glide); track.classList.remove('is-gliding'); };
  ['pointerdown', 'wheel', 'keydown'].forEach(name => root.addEventListener(name, stopGlide, { capture: true, passive: true }));
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    pointer = event.pointerId; startX = event.clientX; startLeft = track.scrollLeft; dragged = false; trail = [];
  });
  track.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer) return;
    const distance = event.clientX - startX;
    if (!dragged && Math.abs(distance) < 6) return;
    if (!dragged) { dragged = true; track.classList.add('is-dragging'); track.setPointerCapture(pointer); }
    track.scrollLeft = startLeft - distance;
    trail = [...trail.filter(point => event.timeStamp - point.time < 100), { time: event.timeStamp, x: event.clientX }];
  });
  // After letting go, carry the speed on and settle on the nearest project.
  const coast = now => {
    const [first, last] = [trail[0], trail.at(-1)];
    const speed = first && last.time > first.time && now - last.time < 80 ? (first.x - last.x) / (last.time - first.time) : 0;
    const from = track.scrollLeft;
    const aim = from + speed * 260;
    const base = track.firstElementChild.offsetLeft;
    const stops = [...track.children].map(card => Math.min(card.offsetLeft - base, max()));
    const to = stops.reduce((best, stop) => Math.abs(stop - aim) < Math.abs(best - aim) ? stop : best);
    if (motionPreference.matches) { track.scrollLeft = to; return; }
    const duration = Math.min(700, 320 + Math.abs(to - from) * .5);
    let start = 0;
    track.classList.add('is-gliding');
    const step = time => {
      start ||= time;
      const progress = Math.min((time - start) / duration, 1);
      track.scrollLeft = from + (to - from) * (1 - (1 - progress) ** 3);
      if (progress < 1) glide = requestAnimationFrame(step); else stopGlide();
    };
    glide = requestAnimationFrame(step);
  };
  const endDrag = event => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    track.classList.remove('is-dragging');
    if (dragged) coast(event.timeStamp);
  };
  ['pointerup', 'pointercancel'].forEach(name => window.addEventListener(name, endDrag));
  // Letting go after a drag must not open the project.
  track.addEventListener('click', event => {
    if (!dragged) return;
    dragged = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  window.addEventListener('resize', update);
  update();
});

// Client logos drift sideways in a seamless loop, however many there are, and can be swiped by hand.
document.querySelectorAll('.client-logos').forEach(track => {
  const originals = [...track.children];
  let frame = 0, last = 0, position = 0, holdUntil = 0, visible = false, hovered = false;
  const loopWidth = () => track.children[originals.length].offsetLeft - originals[0].offsetLeft;
  const addCopy = () => originals.forEach(item => {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelector('img').alt = '';
    track.append(copy);
  });
  // One spare set, plus as many as a wide screen needs to stay filled.
  const addCopies = () => {
    if (track.children.length === originals.length) addCopy();
    while (track.scrollWidth < loopWidth() + track.clientWidth + 8) addCopy();
  };
  const step = now => {
    const elapsed = Math.min(now - last, 50);
    last = now;
    const loop = loopWidth();
    // A swipe or its momentum moved the row: follow it, then resume after a rest.
    if (Math.abs(track.scrollLeft - position) > 2) { position = track.scrollLeft; holdUntil = Math.max(holdUntil, now + 1500); }
    if (now > holdUntil && !hovered) {
      position += elapsed * .035;
      if (position >= loop) position -= loop;
      track.scrollLeft = position;
    }
    frame = requestAnimationFrame(step);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (motionPreference.matches || !visible) return;
    addCopies();
    position = track.scrollLeft;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };
  track.addEventListener('touchstart', () => { holdUntil = Infinity; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(name => track.addEventListener(name, () => { holdUntil = performance.now() + 2500; }, { passive: true }));
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(track);
  track.addEventListener('pointerenter', event => { hovered = event.pointerType === 'mouse'; });
  track.addEventListener('pointerleave', () => { hovered = false; });
  window.addEventListener('resize', update);
  motionPreference.addEventListener('change', update);
});

// About page: each topic brings up its own picture.
document.querySelectorAll('[data-connect]').forEach(root => {
  const items = [...root.querySelectorAll('li')];
  const photos = [...root.querySelectorAll('img')];
  const select = index => items.forEach((item, i) => {
    item.classList.toggle('is-active', i === index);
    item.querySelector('button').setAttribute('aria-pressed', String(i === index));
    photos[i].classList.toggle('is-active', i === index);
  });
  items.forEach((item, index) => {
    item.addEventListener('click', () => select(index));
    item.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') select(index); });
  });
});

// Keep native details semantics; animate measured answer height in both directions.
document.querySelectorAll('.faq details').forEach(details => {
  const summary = details.querySelector('summary');
  const answer = details.querySelector('p');
  const panel = document.createElement('div');
  panel.className = 'faq-answer';
  answer.before(panel);
  panel.append(answer);
  let animation;
  let expanded = details.open;
  summary.addEventListener('click', event => {
    event.preventDefault();
    expanded = !expanded;
    const from = panel.getBoundingClientRect().height;
    animation?.cancel();
    details.open = true;
    details.classList.toggle('is-closing', !expanded);
    if (motionPreference.matches || !panel.animate) {
      details.open = expanded;
      details.classList.remove('is-closing');
      return;
    }
    animation = panel.animate([
      { height: `${from}px`, opacity: from ? 1 : 0 },
      { height: `${expanded ? panel.scrollHeight : 0}px`, opacity: expanded ? 1 : 0 }
    ], { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)' });
    animation.onfinish = () => {
      details.open = expanded;
      details.classList.remove('is-closing');
      animation = null;
    };
  });
});

// Phone WhatsApp button: hidden while the page's own WhatsApp button or the footer is on screen.
const mobileWhatsapp = document.querySelector('.mobile-whatsapp');
if (mobileWhatsapp && 'IntersectionObserver' in window) {
  const onScreen = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? onScreen.add(entry.target) : onScreen.delete(entry.target));
    mobileWhatsapp.classList.toggle('is-visible', onScreen.size === 0);
  });
  document.querySelectorAll('main .btn[href*="wa.me"], .site-footer').forEach(element => observer.observe(element));
}

// Hidden in the copyright line: the logo in full screen, for shop and meeting screens.
// An animated version is kept on the claude/showcase-loop branch until the portfolio photos are ready.
document.querySelector('.show-trigger')?.addEventListener('click', event => {
  const trigger = event.currentTarget;
  if (document.querySelector('.show')) return;
  const root = document.createElement('div');
  root.className = 'show';
  root.tabIndex = -1;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Abound Creation logo in full screen');
  root.innerHTML = '<img src="/abound-logo.png" width="1425" height="525" alt="Abound Creation" /><p class="show-hint">Tap or press Esc to close <span lang="zh-Hans">点一下关闭</span></p>';
  document.body.append(root);
  let closed = false, hintTimer = 0, wakeLock = null;
  const hint = () => {
    root.classList.add('has-hint');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => root.classList.remove('has-hint'), 2600);
  };
  // Keep a shop or counter screen awake while the logo is up.
  const stayAwake = () => {
    if (closed || document.visibilityState !== 'visible') return;
    navigator.wakeLock?.request('screen').then(lock => { if (closed) lock.release(); else wakeLock = lock; }).catch(() => {});
  };
  const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  const close = () => {
    if (closed) return;
    closed = true;
    clearTimeout(hintTimer);
    wakeLock?.release().catch(() => {});
    document.removeEventListener('visibilitychange', stayAwake);
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(name => document.removeEventListener(name, onFullscreen));
    document.removeEventListener('keydown', onKey);
    if (fullscreenElement()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    root.remove();
    app.inert = false;
    document.documentElement.style.overflow = '';
    trigger.focus({ preventScroll: true });
  };
  const onFullscreen = () => { if (!fullscreenElement()) close(); };
  const onKey = keyEvent => { if (keyEvent.key === 'Escape') close(); };
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(name => document.addEventListener(name, onFullscreen));
  document.addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', stayAwake);
  root.addEventListener('pointermove', hint);
  root.addEventListener('click', close);
  app.inert = true;
  document.documentElement.style.overflow = 'hidden';
  root.focus({ preventScroll: true });
  // Must be asked for during the click. Phones that refuse it still get the logo over the whole page.
  (root.requestFullscreen || root.webkitRequestFullscreen)?.call(root)?.catch?.(() => {});
  stayAwake();
  hint();
});
