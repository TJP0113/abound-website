import { portfolioProjects, portfolioFilters, matchesPortfolioCategory } from './src/data/portfolio-data.js';
import { getFeaturedReviews, googleReviewProfile } from './src/data/google-reviews.js';
import { imageMap, imagePath, serviceImageKeys, imageAlt, imageFocus } from './src/data/image-map.js';
import { responsiveImage } from './images.js';
import { renderServiceOverview } from './service-overviews.js';

const projects = portfolioProjects.map(project => ({
  ...project,
  detail: project.description || '',
  image: imagePath(project.cover),
  alt: project.cover.alt,
}));

const services = [
  {
    title: 'Branding', slug: 'branding', titleZh: '品牌设计', descriptionZh: '从标志、色彩、字体到使用规范，让品牌在每个地方都一致。', image: imagePath(imageMap.services[serviceImageKeys['branding']].hero),
    description: 'Logo, colours, typography and usage guidelines, so your brand looks the same everywhere.',
  },
  {
    title: 'Uniform', slug: 'uniform', titleZh: '制服定制', descriptionZh: 'Polo 衫、衬衫、T 恤、围裙、外套与球衣，可印刷或刺绣你的标志。', image: imagePath(imageMap.services[serviceImageKeys['uniform']].hero),
    description: 'Polos, shirts, T-shirts, aprons, jackets and jerseys, printed or embroidered with your logo.',
  },
  {
    title: 'Graphic', slug: 'graphic', titleZh: '平面设计', descriptionZh: '海报、社交帖文、企业物料、包装、标识与活动视觉。', image: imagePath(imageMap.services[serviceImageKeys['graphic']].hero),
    description: 'Posters, social media posts, business materials, packaging, signage and event graphics.',
  },
  {
    title: 'Merchandise', slug: 'merchandise', titleZh: '周边定制', descriptionZh: '帆布袋、帽子、杯具、办公用品与企业礼品，印上你的品牌。', image: imagePath(imageMap.services[serviceImageKeys['merchandise']].hero),
    description: 'Tote bags, caps, drinkware, office items and corporate gifts with your brand on them.',
  },
  {
    title: 'Photo & Videography', slug: 'photo-videography', titleZh: '摄影与影片', descriptionZh: '产品、美食、团队与活动摄影，以及社交媒体短视频。', image: imagePath(imageMap.services[serviceImageKeys['photo-videography']].hero),
    description: 'Product, food, team and event photography, plus short videos for social media.',
  },
  {
    title: 'Marketing Services', slug: 'marketing-services', titleZh: '营销服务', descriptionZh: '内容规划、社交设计、文案、短视频与广告素材。', image: imagePath(imageMap.services[serviceImageKeys['marketing-services']].hero),
    description: 'Content planning, social media design, copywriting, short videos and ad creative.',
  },
];

const categoryZh = { all: '全部', branding: '品牌', uniforms: '制服', merchandise: '周边', graphic: '平面', 'photo-videography': '摄影与影片' };

const clientLogos = [
  [imagePath(imageMap.shared.clients['trustinsure']), 'Trustinsure'],
  [imagePath(imageMap.shared.clients['ct-and-co']), 'C.T & Co Chartered Accountants'],
  [imagePath(imageMap.shared.clients['reka-furniture']), 'Reka Furniture'],
  [imagePath(imageMap.shared.clients['top-point-interior-design']), 'Top Point Interior Design'],
  [imagePath(imageMap.shared.clients['johindah-malim']), 'Johindah Malim'],
  [imagePath(imageMap.shared.clients['everwyn-realty-management']), 'Everwyn Realty Management'],
  [imagePath(imageMap.shared.clients['stickjobs']), 'Stickjobs'],
];

const gutters = '2 * clamp(22px, 5.1vw, 82px)';
const columnSizes = (share, phone = 'calc(100vw - 56px)') => `(max-width: 700px) ${phone}, calc((100vw - ${gutters}) * ${share})`;

const link = (label, href, extra = '') => `<a href="${href}" ${extra}>${label}</a>`;
const arrowIcon = '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const arrow = '<span class="link-arrow" aria-hidden="true">' + arrowIcon + '</span>';
const flatArrow = direction => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${direction === 'left' ? 'M20 12H4m6-6-6 6 6 6' : 'M4 12h16m-6-6 6 6-6 6'}"/></svg>`;

// WhatsApp opens with a first line about the page the customer is on; they can edit it before sending.
const enquiries = {
  '/services/branding': ['branding and logo design', '品牌与标志设计'],
  '/services/uniform': ['custom uniforms', '制服定制'],
  '/services/graphic': ['graphic design', '平面设计'],
  '/services/merchandise': ['custom merchandise', '周边定制'],
  '/services/photo-videography': ['photography and video', '摄影与影片'],
  '/services/marketing-services': ['social media and marketing', '社交媒体与营销'],
};
const withEnquiry = (html, servicePath) => {
  const [en, cn] = enquiries[servicePath] || ['your services', '你们的服务'];
  const text = encodeURIComponent(`Hi Abound Creation, I would like to ask about ${en}.\n你好，我想询问${cn}。`);
  return html.replace(/href="(https:\/\/wa\.me\/\d+)"/g, `href="$1?text=${text}"`);
};

export function renderPage(pathname) {
const path = pathname.replace(/\/$/, '') || '/';
const isHome = path === '/';
const isAbout = path === '/about';
const isServices = path === '/services';
const isServiceDetail = path.startsWith('/services/');
const isPortfolio = path === '/portfolio' || path === '/work' || path.startsWith('/portfolio/') || path.startsWith('/work/');
const isContact = path === '/contact';

function nav() {
  const items = [
    ['Home', '/', isHome],
    ['About', '/about', isAbout],
    ['Services', '/services', isServices || isServiceDetail],
    ['Portfolio', '/portfolio', isPortfolio],
    ['Contact', '/contact', isContact],
  ];
  const links = items.map(([label, href, active]) =>
    label === 'Services' ? `<details class="services-dropdown"><summary class="${active ? 'active' : ''}">Services <svg class="dropdown-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></summary><div class="services-dropdown-panel">${link('All services', '/services', isServices ? 'class="active" aria-current="page"' : '')}${services.map(service => link(service.title, `/services/${service.slug}`, path === `/services/${service.slug}` ? 'class="active" aria-current="page"' : '')).join('')}</div></details>` : link(label, href, `class="${active ? 'active' : ''}" ${active ? 'aria-current="page"' : ''}`),
  ).join('');
  return `
    <a class="skip-link" href="#top">Skip to content</a>
    <header class="site-header">
      <a class="wordmark" href="/" aria-label="Abound Creation home">
        ${responsiveImage(imagePath(imageMap.shared.logo), 'Abound Creation', { sizes: '142px', loading: 'eager' })}
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
        <span>Menu</span><i aria-hidden="true"></i>
      </button>
      <nav class="site-nav" id="site-nav" aria-label="Main navigation">
        ${links}
        <a class="nav-whatsapp" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us ${arrow}</a>
      </nav>
      <a class="header-cta" href="https://wa.me/60196609102" target="_blank" rel="noreferrer" aria-label="WhatsApp us (opens in a new tab)">WhatsApp us ${arrow}</a>
    </header>`;
}

function workingHours() {
  return `<section class="working-hours" aria-label="Working hours"><h2>Working Hours</h2><dl><div><dt>MON–FRI</dt><dd>9:00 AM–6:00 PM</dd></div><div><dt>SAT–SUN</dt><dd>OFF</dd></div></dl></section>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-mark" href="/" aria-label="Abound Creation home">${responsiveImage(imagePath(imageMap.shared.logo), 'Abound Creation', { sizes: '(max-width: 700px) 105px, (max-width: 900px) 118px, (max-width: 1100px) 26vw, (max-width: 1946px) 15vw, 292px' })}</a>
        </div>

        <nav class="footer-nav" aria-label="Footer navigation">
          <h2>Navigation</h2>
          ${link('Home', '/')}
          ${link('About', '/about')}
          ${link('Portfolio', '/portfolio')}
          ${link('Contact', '/contact')}
        </nav>
        <nav class="footer-nav footer-services" aria-label="Footer services">
          <h2>Services</h2>
          ${link('All services', '/services')}
          ${services.map(service => link(service.title, `/services/${service.slug}`)).join('')}
        </nav>
        <div class="footer-reach">
        <section class="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contact</h2>
          <a href="mailto:aboundcreation@gmail.com" aria-label="Email Abound Creation at aboundcreation@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/></svg><span>aboundcreation@gmail.com</span></a>
          <a href="https://wa.me/60196609102" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with +60 19-660 9102 (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2-2-5Z"/></svg><span>+60 19-660 9102</span></a>
          <a href="https://wa.me/60137766128" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with +60 13-776 6128 (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2-2-5Z"/></svg><span>+60 13-776 6128</span></a>
          <a class="footer-address" href="https://maps.google.com/?q=4+Jalan+Seroja+41+Taman+Johor+Jaya+Johor+Bahru" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg><span><span class="address-line">4, Jalan Seroja 41, Taman Johor Jaya,</span><span class="address-line">81100 Johor Bahru, Johor, Malaysia</span></span></a>
        </section>
        <div class="footer-socials">
          <h2>Socials</h2>
          <a href="https://www.instagram.com/aboundcreation" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="icon-fill" cx="17.5" cy="6.8" r="1"/></svg><span>Instagram ${arrow}</span></a>
          <a href="https://www.facebook.com/p/Abound-Creation-61576845867548/" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.1 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8v3.1h2.7v8h3.4Z"/></svg><span>Facebook ${arrow}</span></a>
          ${workingHours()}
        </div>
        </div>
      </div>
      <div class="footer-bottom">
        <button class="show-trigger" type="button" aria-label="© 2026 Abound Creation. All rights reserved. Show the logo in full screen">© 2026 Abound Creation. All rights reserved.</button>
        <span>Johor, Malaysia</span>
        <a href="#top">Back to top <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-7 7 7-7 7 7"/></svg></a>
      </div>
    </footer>
    <a class="mobile-whatsapp" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us <span lang="zh-Hans">联系我们</span> ${arrow}</a>`;
}

const whatsapp = `<a class="btn" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us ${arrow}</a>`;
const zh = text => `<span class="zh" lang="zh-Hans">${text}</span>`;
const textLink = (label, href, extra = '') => `<a class="tlink" href="${href}" ${extra}>${label} ${arrow}</a>`;

// Every picture keeps its own focus point, so one file can fill any frame.
function photo(src, { alt = imageAlt[src] || '', focus = imageFocus[src], ...options } = {}) {
  return responsiveImage(src, alt, { ...options, style: focus ? `object-position:${focus}` : '' });
}

// Section title: Chinese label, then the English heading, hung on a red-tipped rule.
const title = (label, heading, { tag = 'h2', id = '' } = {}) => `<div class="title"><p class="label" lang="zh-Hans">${label}</p><${tag}${id ? ` id="${id}"` : ''}>${heading}</${tag}></div>`;
const titleRow = (label, heading, en = '', cn = '') => `<div class="title-row">${title(label, heading)}${en ? `<p>${en}</p><p lang="zh-Hans">${cn}</p>` : ''}</div>`;
const section = (body, className = '', attributes = '') => `<section class="sec ${className}" ${attributes}>${body}</section>`;

// Equal columns of short facts. `ordered` is only for real step-by-step sequences.
function columns(items, { ordered = false } = {}) {
  const tag = ordered ? 'ol' : 'ul';
  return `<${tag} class="cols cols-${items.length}">${items.map(([en, cn, copy, copyZh], index) => `<li>${ordered ? `<span class="step" aria-hidden="true">${index + 1}</span>` : ''}<h3>${en}${zh(cn)}</h3>${copy ? `<p>${copy}</p><p lang="zh-Hans">${copyZh}</p>` : ''}</li>`).join('')}</${tag}>`;
}

function pageHero(label, heading, en, cn, extra = '', after = '') {
  return `<section class="sec grey page-hero"><div class="page-hero-grid">${title(label, heading, { tag: 'h1' })}<div class="page-hero-copy"><p>${en}</p><p lang="zh-Hans">${cn}</p>${extra}</div></div>${after}</section>`;
}

// Framed grid of links to the services; the featured cell is dark until another is pointed at.
const serviceCell = service => ({ href: `/services/${service.slug}`, name: service.title, nameZh: service.titleZh, featured: service.slug === 'uniform' });
const serviceCells = cells => `<div class="service-cells frame">${cells.map(cell => `<a href="${cell.href}"${cell.featured ? ' class="is-featured"' : ''}><h3>${cell.name}${zh(cell.nameZh)}</h3>${arrow}</a>`).join('')}</div>`;

// Five other services plus the overview, so the grid stays full in both six and two columns.
function otherServices(current) {
  const others = services.filter(service => service !== current).map(service => ({ ...serviceCell(service), featured: false }));
  return section(title('其他服务', 'Our other <b>services</b>') + serviceCells([...others, { href: '/services', name: 'All services', nameZh: '所有服务' }]), 'follows other-services');
}

function closing() {
  return `<section class="sec grey closing"><div class="title"><h2>Let’s make your<br /><b>brand add up</b></h2><p class="closing-zh" lang="zh-Hans">让你的品牌更完整</p></div>${whatsapp}</section>`;
}

const projectMeta = project => `<span>${project.categoryLabel} <span lang="zh-Hans">${project.categories.map(key => categoryZh[key]).join('、')}</span></span>${project.sample ? '<span>Sample image <span lang="zh-Hans">示范图片</span></span>' : ''}`;
// Home shows client work only; sample images stay on the portfolio page.
const realProjects = projects.filter(project => !project.sample);
const projectName = project => project.client || project.title;

function projectCard(project, { heading = 'h3', sizes }) {
  return `<a class="project-card" href="/portfolio/${project.slug}"><div class="project-image">${photo(project.image, { alt: project.alt, sizes })}</div><${heading}>${projectName(project)}</${heading}><p>${projectMeta(project)}</p></a>`;
}

// One, two or three photos each get their own arrangement; the first photo is always the largest.
function projectPhotos(project, eager = false) {
  const photos = project.images.slice(0, 3);
  const shares = { 1: [.5], 2: [.29, .21], 3: [.35, .15, .15] }[photos.length];
  return `<div class="photos photos-${photos.length}">${photos.map((entry, index) => `<span class="photo">${photo(imagePath(entry), { alt: entry.alt || project.alt, focus: entry.focus || imageFocus[imagePath(entry)], sizes: columnSizes(shares[index], index && photos.length === 3 ? '45vw' : undefined), loading: eager && index === 0 ? 'eager' : 'lazy', priority: eager && index === 0 ? 'high' : 'auto' })}</span>`).join('')}</div>`;
}

function homeReviews() {
  const reviews = getFeaturedReviews();
  return section(`<div class="reviews-intro">${title('客户评价', 'What our<br /><b>clients say</b>', { id: 'reviews-title' })}
      <div class="round-controls" data-review-controls hidden><button type="button" data-review-previous aria-label="Previous review">${flatArrow('left')}</button><button type="button" data-review-next aria-label="Next review">${flatArrow('right')}</button><button type="button" data-review-pause aria-pressed="false" aria-label="Pause reviews"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="icon-pause" d="M9 6v12M15 6v12"/><path class="icon-play" d="M8 5.5v13l10-6.5z"/></svg></button></div>
    </div>
    <div class="reviews-list">${reviews.map((review, index) => `<figure class="review${index ? '' : ' is-active'}" data-review-slide>
      <div class="stars" role="img" aria-label="${review.rating} out of 5 stars"><span aria-hidden="true">${'★'.repeat(review.rating)}</span></div>
      <blockquote><p>${review.excerpt || review.text}</p></blockquote><figcaption>${review.name}, Google Reviews</figcaption></figure>`).join('')}</div>
    <span class="visually-hidden" data-review-status role="status"></span>
    <p class="reviews-all">${textLink('Read all Google Reviews', googleReviewProfile.url, 'target="_blank" rel="noopener noreferrer"')}</p>`, 'grey reviews', 'aria-labelledby="reviews-title" data-review-carousel');
}

const approachSteps = [
  ['Listen closely', '用心聆听', 'We start with your goals, your people and what makes your brand distinct.', '先了解你的目标、团队与品牌的独特之处。'],
  ['Find the idea', '找到核心想法', 'We uncover the central thought that gives every design decision direction.', '找出核心概念，让每个设计决定都有方向。'],
  ['Design the system', '建立设计系统', 'We build a consistent visual language across identity, uniforms and more.', '为品牌识别、制服等建立统一的视觉语言。'],
  ['Carry it through', '落实到每个细节', 'We bring the design to life across the touchpoints your audience meets.', '把设计落实到顾客接触品牌的每个场景。'],
];

const questions = [
  ['What does one-stop brand design include?', '一站式品牌设计包括什么？', 'Branding, uniforms, graphic design, merchandise, photography, video and marketing. One studio keeps the design consistent across all of them.', '包括品牌、制服、平面设计、周边、摄影、影片与营销，由同一间工作室保持设计一致。'],
  ['Can I request just one service?', '可以只选一项服务吗？', 'Yes. Choose one service or combine several. We’ll set the scope around your project.', '可以。你可以只选一项，也可以组合多项，我们会按项目安排范围。'],
  ['How do we get started?', '如何开始？', 'Message us on WhatsApp at +60 19-660 9102 with what you need. We’ll ask a few questions, then suggest the next step.', '通过 WhatsApp +60 19-660 9102 告诉我们你的需求，我们会先了解情况，再建议下一步。'],
  ['What is the minimum order for custom clothing?', '定制衣服最少要订多少件？', 'Uniforms, T-shirts and other custom clothing start from 5 pieces.', '制服、T 恤等衣服定制 5 件起订。'],
  ['How much does custom clothing cost?', '定制衣服多少钱？', 'The price depends on the quantity. Tell us how many pieces you need on WhatsApp and we’ll quote for your order.', '价钱视数量而定。通过 WhatsApp 告诉我们需要多少件，我们会为你报价。'],
  ['How long does production take?', '制作需要多久？', 'Custom clothing usually takes 2 to 4 weeks (10 to 20 working days). Merchandise usually takes 2 weeks (10 working days). Weekends are not counted.', '衣服定制一般需要 2 至 4 个星期（10 至 20 个工作日），周边一般需要 2 个星期（10 个工作日），不包括周末。'],
  ['Do you work with businesses outside Johor?', '你们服务柔佛以外的客户吗？', 'Yes. We’re based in Johor, Malaysia and can work with clients in other locations.', '可以。我们位于马来西亚柔佛，也能与其他地区的客户合作。'],
];

function home() {
  return `
    ${nav()}
    <main id="top" tabindex="-1">
      <section class="home-hero">
        <div class="home-hero-copy">
          <h1>Branding, <br /><b>uniforms</b> <br />and merchandise <br />in Johor Bahru</h1>
          <p lang="zh-Hans">新山品牌设计、制服与周边定制</p>
          ${whatsapp}
        </div>
        <div class="home-hero-photo">${photo(imagePath(imageMap.home.hero), { focus: '', sizes: '(max-width: 700px) 100vw, 78vw', loading: 'eager', priority: 'high' })}</div>
      </section>

      ${section(`${titleRow('关于我们', 'Your one-stop<br /><b>brand design</b><br />studio', 'We are a branding and creative studio in Johor Bahru (JB), Malaysia. We design your logo and brand identity, then carry it onto uniforms, merchandise, print, photos and marketing, so everything your customers see matches.', '我们是马来西亚新山（JB）的设计公司。从标志与品牌识别开始，延伸到制服、周边、印刷、摄影与营销，让顾客看到的每一处都一致。')}
        <p class="more">${textLink('About us', '/about')}</p>
        ${columns(approachSteps.map(step => step.slice(0, 2)), { ordered: true })}`, 'grey home-about')}

      ${section(`<div class="services-intro"><div>${title('我们做什么', 'Everything<br />your brand needs<br />to <b>show up</b>')}<p class="lead">Order one service or combine several. One studio looks after them all.${zh('可单选一项，也可组合多项，由同一间工作室负责。')}</p>${textLink('View all services', '/services')}</div>
          <div class="services-photo">${photo(imagePath(imageMap.home.services), { sizes: columnSizes(.41) })}</div></div>
        ${serviceCells(services.map(serviceCell))}`)}

      ${section(`<div class="title-row">${title('精选作品', 'One idea,<br /><b>many expressions</b>', { id: 'work-title' })}${textLink('View all projects', '/portfolio')}</div>
        <div class="work-scroller${realProjects.length < 3 ? ' is-pair' : ''}" data-scroller><div class="work-track" data-scroller-track>${realProjects.map(project => projectCard(project, { sizes: columnSizes(.5, '78vw') })).join('')}</div>
        <button class="work-next" type="button" aria-label="Show more projects" data-scroller-next hidden>${flatArrow('right')}</button></div>`, 'follows', 'aria-labelledby="work-title"')}

      ${section(`${titleRow('我们的客户', 'Our <b>clients</b>', 'We’re proud to work alongside people building something meaningful.', '很荣幸与用心经营事业的客户同行。')}
        <ul class="client-logos">${clientLogos.map(([src, name]) => `<li>${responsiveImage(src, name, { sizes: '(max-width: 700px) 124px, 170px' })}</li>`).join('')}</ul>`, 'follows')}

      ${homeReviews()}

      ${section(`${title('常见问题', 'A few things<br />you might <b>wonder</b>')}
        <div class="faq">${questions.map(([en, cn, answer, answerZh], index) => `<details${index ? '' : ' open'}><summary><span>${en}</span><span lang="zh-Hans">${cn}</span><i aria-hidden="true"></i></summary><p>${answer}${zh(answerZh)}</p></details>`).join('')}</div>`)}

      ${closing()}
    </main>
    ${footer()}`;
}

function about() {
  const connections = [
    ['Identity', '品牌识别：如何呈现与沟通', 'How the brand looks and communicates.', imageMap.about.connect.identity],
    ['Apparel', '服装：团队如何穿出品牌形象', 'How the team wears the brand.', imageMap.about.connect.apparel],
    ['Physical', '实体应用：周边与印刷物料', 'How the brand exists through merchandise and print.', imageMap.about.connect.physical],
    ['Content', '内容：持续保持一致', 'How the brand shows up consistently over time.', imageMap.about.connect.content],
  ];
  const principles = [
    ['从意义出发', 'We look for the idea, purpose and context before deciding how something should look.', '先理解想法、目的与背景，再决定视觉呈现。'],
    ['设计彼此的连接', 'Identity, apparel, graphics and content should feel like parts of the same brand.', '识别、服装、平面与内容，都应属于同一个品牌。'],
    ['经得起真实使用', 'Good design should hold up beyond the screen, in production, daily use and real environments.', '好设计要走出屏幕，经得起制作、日常使用与真实环境。'],
  ];
  return `
    ${nav()}<main id="top" tabindex="-1">
      <section class="sec grey about-hero"><h1>We see the <br /><b>whole picture</b></h1><div class="about-hero-copy"><p>Abound Creation is a design studio in Johor Bahru. We design logos, uniforms, merchandise and content for businesses.</p><p lang="zh-Hans">Abound Creation 是新山的设计工作室，为企业设计标志、制服、周边与内容。</p></div></section>
      <div class="about-photo">${photo(imagePath(imageMap.about.hero), { focus: '50% 27%', sizes: '(max-width: 700px) 92vw, 80vw', loading: 'eager', priority: 'high' })}</div>
      <section class="about-split"><div class="about-split-photo">${photo(imagePath(imageMap.about.belief), { focus: '50% 20%', sizes: '(max-width: 700px) 100vw, 50vw' })}</div><div class="about-split-copy">${title('品牌一致', 'Consistency<br />makes a brand<br /><b>feel complete</b>')}<p>A brand is experienced through more than a logo. It appears in what people see, wear, hold and interact with. We design these parts together, so they all look like one brand.</p><p lang="zh-Hans">品牌不只存在于 Logo，也在人们看见的、穿着的、拿在手上的体验里。我们把这些部分放在一起设计，让它们看起来都属于同一个品牌。</p></div></section>
      ${section(`${title('我们连接什么', 'What we <b>connect</b>')}<div class="connect" data-connect>
        <ul>${connections.map(([name, cn, en], index) => `<li${index === 1 ? ' class="is-active"' : ''}><h3><button type="button" aria-pressed="${index === 1}">${name}</button></h3><p>${en}${zh(cn)}</p></li>`).join('')}</ul>
        <div class="connect-photos">${connections.map(([, , , slot], index) => photo(imagePath(slot), { sizes: columnSizes(.4) }).replace('<img ', `<img ${index === 1 ? 'class="is-active" ' : ''}`)).join('')}</div></div>`)}
      ${section(`${title('合作方式', 'How we <b>work</b>')}<ol class="stairs">${approachSteps.map(([en, cn, copy, copyZh], index) => `<li><span class="step" aria-hidden="true">${index + 1}</span><h3>${en}${zh(cn)}</h3><p>${copy}</p><p lang="zh-Hans">${copyZh}</p></li>`).join('')}</ol>`, 'grey about-work')}
      ${section(`${title('我们的理念', '<span>Start with <b>meaning</b></span> <span>Design the <b>connections</b></span> <span>Make it work <b>in life</b></span>').replace('class="title"', 'class="title statement"')}<ul class="principles">${principles.map(([name, en, cn]) => `<li><h3 lang="zh-Hans">${name}</h3><p>${en}</p><p lang="zh-Hans">${cn}</p></li>`).join('')}</ul>`)}
      ${closing()}
    </main>${footer()}`;
}

function serviceDetailPage(service) {
  const project = projects.find(item => !item.sample && item.services.includes(`/services/${service.slug}`));
  return `${nav()}<main id="top" tabindex="-1">${renderServiceOverview(service, { pageHero, photo, title, titleRow, section, columns, columnSizes, whatsapp, textLink, zh, project })}${otherServices(service)}${closing()}</main>${footer()}`;
}

function servicesPage() {
  return `
    ${nav()}<main id="top" tabindex="-1">
      ${pageHero('我们的服务', 'Brand design <br />services in <br /><b>Johor Bahru</b>', 'Choose one service, or bring several together under one brand.', '可单选一项服务，也可组合多项，统一呈现你的品牌。')}
      ${section(`<h2 class="visually-hidden">All services</h2><div class="cards">${services.map((service, index) => `<a class="card frame" href="/services/${service.slug}"><div class="card-image">${photo(service.image, { sizes: columnSizes(.31), loading: index < 3 ? 'eager' : 'lazy', priority: index === 0 ? 'high' : 'auto' })}</div><h3>${service.title}${zh(service.titleZh)}</h3><p>${service.description}</p><p lang="zh-Hans">${service.descriptionZh}</p></a>`).join('')}</div>`)}
      ${closing()}
    </main>${footer()}`;
}

function portfolio() {
  const filters = portfolioFilters.filter(({ key }) => projects.some(project => matchesPortfolioCategory(project, key)));
  return `
    ${nav()}<main id="top" tabindex="-1">
      ${pageHero('我们的作品', 'Ideas, carried <br /><b>all the way</b> <br />through', 'Uniform work from our Johor Bahru studio, with sample images for branding and merchandise.', '来自新山工作室的制服作品，品牌与周边暂用示范图片。')}
      ${section(`<div class="filters" role="group" aria-label="Filter projects">${filters.map(({ key, label }) => `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${key === 'all' ? 'All' : label} <span lang="zh-Hans">${categoryZh[key]}</span></button>`).join('')}</div>
        <div class="project-grid">${projects.map((project, index) => `<article class="project" data-categories="${project.categories.join(' ')}"><a href="/portfolio/${project.slug}"><div class="project-head"><h2>${projectName(project)}</h2><p>${projectMeta(project)}</p>${arrow}</div>${projectPhotos(project, index === 0)}</a></article>`).join('')}</div>`, 'project-list')}
      ${closing()}
    </main>${footer()}`;
}

const serviceLinkLabel = href => `Our ${services.find(service => `/services/${service.slug}` === href).title.toLowerCase()} service`;

function projectPage(project) {
  const facts = [['Client', '客户', project.client], ['Service', '服务', project.categoryLabel], ['Location', '地点', project.location], ['Year', '年份', project.year]].filter(fact => fact[2]);
  const [first, ...rest] = project.images;
  const figure = (entry, options) => `<figure class="case-image">${photo(imagePath(entry), { alt: entry.alt || project.alt, focus: entry.pageFocus || entry.focus || imageFocus[imagePath(entry)], ...options })}</figure>`;
  const story = project.story || [project.title, categoryZh[project.categories[0]], project.description, project.descriptionZh || ''];
  return `
    ${nav()}<main id="top" tabindex="-1">
      ${pageHero(`${categoryZh[project.categories[0]]}作品${project.sample ? '（示范图片）' : ''}`, project.title, `${project.sample ? '<b>Sample image.</b> ' : ''}${project.detail}`, project.descriptionZh || '', '', `<dl class="facts">${facts.map(([en, cn, value]) => `<div><dt>${en} <span lang="zh-Hans">${cn}</span></dt><dd>${value}</dd></div>`).join('')}</dl>`)}
      <div class="case-cover">${figure(first, { sizes: '100vw', loading: 'eager', priority: 'high' })}</div>
      ${section(`${titleRow('设计想法', story[0].replace(/\.$/, ''), story[2], story[3])}
        ${rest.length ? `<div class="case-more case-more-${Math.min(rest.length, 2)}">${rest.map(entry => figure(entry, { sizes: columnSizes(rest.length > 1 ? .5 : 1) })).join('')}</div>` : ''}
        <p class="more">${project.services.map(href => textLink(serviceLinkLabel(href), href)).join('')}${textLink('Back to all work', '/portfolio')}</p>`)}
      ${section(`${title('其他作品', 'Explore another<br /><b>project</b>')}<div class="project-pair">${projects.filter(item => item.slug !== project.slug).slice(0, 2).map(item => projectCard(item, { sizes: columnSizes(.5) })).join('')}</div>`, 'follows')}
      ${closing()}
    </main>${footer()}`;
}

function contact() {
  const channels = [
    ['WhatsApp', '+60 19-660 9102', 'https://wa.me/60196609102'], ['WhatsApp', '+60 13-776 6128', 'https://wa.me/60137766128'],
    ['Email', 'aboundcreation@gmail.com', 'mailto:aboundcreation@gmail.com'],
    ['Social', 'Instagram', 'https://www.instagram.com/aboundcreation'], ['Social', 'Facebook', 'https://www.facebook.com/p/Abound-Creation-61576845867548/'],
  ];
  return `
    ${nav()}<main id="top" tabindex="-1">
      ${pageHero('联系我们', 'Talk to our <br />studio in <br /><b>Johor Bahru</b>', 'Our studio is in Taman Johor Jaya. Tell us what you need, how many and by when.', '工作室在 Taman Johor Jaya。告诉我们你需要什么、数量多少、什么时候要。', whatsapp)}
      ${section(`<div class="contact-grid"><div>${title('直接联系', 'Reach us<br /><b>directly</b>')}
          <ul class="channels">${channels.map(([kind, label, href]) => `<li><a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noreferrer"' : ''}><span>${kind}</span>${label}${arrow}</a></li>`).join('')}</ul>
          <div class="hours"><h3>Working hours ${zh('营业时间')}</h3><dl><div><dt>MON–FRI</dt><dd>9:00 AM–6:00 PM</dd></div><div><dt>SAT–SUN</dt><dd>OFF</dd></div></dl></div></div>
        <div class="contact-map"><iframe title="Abound Creation location — 4, Jalan Seroja 41, Johor Bahru" src="https://maps.google.com/maps?q=4%2C%20Jalan%20Seroja%2041%2C%20Taman%20Johor%20Jaya%2C%2081100%20Johor%20Bahru%2C%20Johor%2C%20Malaysia&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <p>4, Jalan Seroja 41, Taman Johor Jaya, 81100 Johor Bahru, Johor, Malaysia</p>${textLink('Open in Google Maps', 'https://maps.google.com/?q=4+Jalan+Seroja+41+Taman+Johor+Jaya+Johor+Bahru', 'target="_blank" rel="noreferrer"')}</div></div>`)}
    </main>${footer()}`;
}

function notFound() {
  return `${nav()}<main id="top" tabindex="-1">${pageHero('找不到这个页面', 'Page not found.', 'The page you are looking for does not exist.', '你要找的页面不存在。', `<a class="btn" href="/">Back to home <span lang="zh-Hans">返回首页</span> ${arrow}</a>`)}</main>${footer()}`;
}
const currentProject = projects.find(project => path === `/portfolio/${project.slug}` || path === `/work/${project.slug}`);
const currentService = services.find(service => path === `/services/${service.slug}`);
let content;
if (isAbout) content = about();
else if (isServiceDetail && currentService) content = serviceDetailPage(currentService);
else if (isServices) content = servicesPage();
else if (isContact) content = contact();
else if (isPortfolio && (path.includes('/portfolio/') || path.includes('/work/'))) content = currentProject ? projectPage(currentProject) : notFound();
else if (path === '/portfolio' || path === '/work') content = portfolio();
else if (isHome) content = home();
else content = notFound();

return withEnquiry(content, currentProject ? currentProject.services[0] : path);
}
