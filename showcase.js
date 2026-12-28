// Full-screen company loop, opened by the copyright line in the footer (see app.js).
// One corner frame travels from scene to scene: around the logo, open to the full screen, then beside each service.
import './showcase.css';
import { responsiveImage } from './images.js';
import { imageMap, imagePath } from './src/data/image-map.js';

const { shared, services } = imageMap;
const clients = Object.values(shared.clients);
const logo = responsiveImage(imagePath(shared.logo), 'Abound Creation', { sizes: '40vw', loading: 'eager' });

// Frames are [left, top, width, height] as a share of the screen: wide screens, then upright ones.
const FULL = [[0, 0, 1, 1], [0, 0, 1, 1]];
const RIGHT = [[.44, .12, .5, .76], [.08, .1, .84, .52]];
const LEFT = [[.06, .12, .46, .76], [.08, .1, .84, .52]];
const LOGO = [[.3, .28, .4, .44], [.1, .36, .8, .28]];
const EDGE = [[.03, .05, .94, .9], [.05, .03, .9, .94]];

// focus: the part of the picture to keep, in percent. zoom crops in further.
const photos = {
  team: { src: imagePath(services.uniform.hero), focus: [48, 3] },
  tee: { src: imagePath(imageMap.home.services), focus: [50, 35] },
  brand: { src: imagePath(services.branding.hero), focus: [50, 17], zoom: 1.08 },
  goods: { src: imagePath(services.merchandise.hero), focus: [62, 58], zoom: 1.34 },
};

const words = (lines, zh) => `<p class="show-title">${lines.map((line, index) => `<span class="show-line"><span style="--i:${index}">${line}</span></span>`).join('')}</p>${zh ? `<p class="show-zh" lang="zh-Hans">${zh}</p>` : ''}`;

const scenes = [
  { ms: 3400, theme: 'grey', frame: LOGO, place: 'centre', html: `<div class="show-logo">${logo}</div>` },
  { ms: 3000, theme: 'grey', frame: FULL, photo: 'team' },
  { ms: 3800, theme: 'grey', frame: RIGHT, photo: 'team', place: 'left', html: words(['Custom', '<b>uniforms</b>'], '制服定制') },
  { ms: 3600, theme: 'white', frame: LEFT, photo: 'tee', place: 'right', html: words(['T-shirt', '<b>printing</b>'], 'T 恤印刷') },
  { ms: 2800, theme: 'dark', frame: FULL, photo: 'brand' },
  { ms: 3600, theme: 'dark', frame: RIGHT, photo: 'brand', place: 'left', html: words(['Brand', '<b>identity</b>'], '品牌设计') },
  { ms: 3800, theme: 'grey', frame: LEFT, photo: 'goods', place: 'right', html: words(['Custom', '<b>merchandise</b>'], '周边定制') },
  { ms: 4200, theme: 'white', frame: EDGE, place: 'wide', html: words(['Graphic <b>design</b>', 'Photo and <b>video</b>', 'Social <b>media</b>'], '平面设计、摄影与影片、社交媒体') },
  { ms: 5000, theme: 'grey', frame: EDGE, place: 'wide', html: `${words(['Our <b>clients</b>'], '我们的客户')}<ul class="show-clients">${clients.map((slot, index) => `<li style="--i:${index}">${responsiveImage(imagePath(slot), '', { sizes: '22vw', loading: 'eager' })}</li>`).join('')}</ul>` },
  { ms: 5600, theme: 'red', frame: LOGO, place: 'centre', html: `<div class="show-logo is-white">${logo}</div><p class="show-contact">Johor Bahru 新山<br />WhatsApp +60 19-660 9102<br />aboundcreation.com</p>` },
];

export function startShowcase(root, { reducedMotion }) {
  root.classList.toggle('is-still', reducedMotion);
  root.innerHTML = `<div class="show-window">${Object.entries(photos).map(([key, photo]) => `<div class="show-photo" data-photo="${key}">${responsiveImage(photo.src, '', { sizes: '100vw', loading: 'eager' })}</div>`).join('')}</div>
    ${scenes.map(({ html, place }) => `<div class="show-words${place ? ` at-${place}` : ''}">${html || ''}</div>`).join('')}
    <div class="show-frame" aria-hidden="true"><i class="line top"></i><i class="line bottom"></i><i class="line left"></i><i class="line right"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i><i class="dot"></i></div>
    <p class="show-hint">Tap or press Esc to close <span lang="zh-Hans">点一下关闭</span></p>`;
  const view = root.querySelector('.show-window');
  const panels = [...root.querySelectorAll('.show-words')];
  const layers = Object.fromEntries([...root.querySelectorAll('.show-photo')].map(layer => [layer.dataset.photo, layer]));
  const lines = Object.fromEntries(['top', 'bottom', 'left', 'right'].map(side => [side, root.querySelector(`.line.${side}`)]));
  const dots = [...root.querySelectorAll('.dot')];
  let current = -1, timer = 0, hintTimer = 0, stopped = false;

  const box = scene => {
    const [W, H] = [root.clientWidth, root.clientHeight];
    const [x, y, w, h] = scene.frame[W >= H ? 0 : 1];
    return { W, H, x: x * W, y: y * H, w: w * W, h: h * H };
  };
  // Every picture keeps its own shape; it is scaled and moved so it always covers the frame.
  const placePhoto = (key, { W, H, x, y, w, h }) => {
    const layer = layers[key], { focus, zoom = 1 } = photos[key], image = layer.firstElementChild;
    const ratio = image.width && image.getAttribute('width') / image.getAttribute('height');
    const baseWidth = Math.max(W, H * ratio), baseHeight = baseWidth / ratio;
    const scale = Math.max(w / baseWidth, h / baseHeight) * zoom;
    layer.style.width = `${baseWidth}px`;
    layer.style.height = `${baseHeight}px`;
    const left = x - (baseWidth * scale - w) * focus[0] / 100;
    const top = y - (baseHeight * scale - h) * focus[1] / 100;
    layer.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
  };
  const placeFrame = ({ W, H, x, y, w, h }) => {
    view.style.clipPath = `inset(${y}px ${W - x - w}px ${H - y - h}px ${x}px)`;
    // Opened to the full screen, the frame itself stays just inside the edge.
    const inset = Math.min(W, H) * .04;
    const l = Math.max(x, inset), t = Math.max(y, inset), r = Math.min(x + w, W - inset), b = Math.min(y + h, H - inset);
    lines.top.style.transform = `translate(${l}px, ${t}px) scaleX(${(r - l) / W})`;
    lines.bottom.style.transform = `translate(${l}px, ${b}px) scaleX(${(r - l) / W})`;
    lines.left.style.transform = `translate(${l}px, ${t}px) scaleY(${(b - t) / H})`;
    lines.right.style.transform = `translate(${r}px, ${t}px) scaleY(${(b - t) / H})`;
    [[l, t], [r, t], [l, b], [r, b]].forEach(([left, top], index) => { dots[index].style.transform = `translate(${left}px, ${top}px)`; });
  };
  const instantly = change => {
    root.classList.add('is-instant');
    change();
    root.getBoundingClientRect();
    root.classList.remove('is-instant');
  };

  const show = index => {
    const scene = scenes[index], area = box(scene), previous = scenes[current];
    root.dataset.theme = scene.theme;
    // A new picture starts in the frame's old place and travels with it.
    if (scene.photo && previous?.photo !== scene.photo) instantly(() => placePhoto(scene.photo, box(previous || scene)));
    Object.entries(layers).forEach(([key, layer]) => layer.classList.toggle('is-on', key === scene.photo));
    view.classList.toggle('is-empty', !scene.photo);
    if (scene.photo) placePhoto(scene.photo, area);
    placeFrame(area);
    panels.forEach((panel, i) => panel.classList.toggle('is-on', i === index));
    current = index;
  };
  const ready = index => {
    const key = scenes[index].photo;
    const image = key && layers[key].firstElementChild;
    return image ? Promise.race([image.decode().catch(() => {}), new Promise(done => setTimeout(done, 4000))]) : Promise.resolve();
  };
  const play = async index => {
    await ready(index);
    if (stopped) return;
    show(index);
    timer = setTimeout(() => play((index + 1) % scenes.length), scenes[index].ms);
  };
  const resize = () => instantly(() => {
    if (current < 0) return;
    const area = box(scenes[current]);
    placeFrame(area);
    if (scenes[current].photo) placePhoto(scenes[current].photo, area);
  });
  const hint = () => {
    root.classList.add('has-hint');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => root.classList.remove('has-hint'), 2600);
  };

  // Keep a shop or counter screen awake while the loop runs.
  let wakeLock = null;
  const stayAwake = () => {
    if (stopped || document.visibilityState !== 'visible') return;
    navigator.wakeLock?.request('screen').then(lock => { if (stopped) lock.release(); else wakeLock = lock; }).catch(() => {});
  };

  // The four corners start together in the middle of the screen.
  instantly(() => { const { clientWidth: W, clientHeight: H } = root; placeFrame({ W, H, x: W / 2, y: H / 2, w: 0, h: 0 }); });
  window.addEventListener('resize', resize);
  root.addEventListener('pointermove', hint);
  document.addEventListener('visibilitychange', stayAwake);
  stayAwake();
  hint();
  play(0);

  return () => {
    stopped = true;
    clearTimeout(timer);
    clearTimeout(hintTimer);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', stayAwake);
    wakeLock?.release().catch(() => {});
  };
}
