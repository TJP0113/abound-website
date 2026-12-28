import { portfolioProjects, portfolioFilters } from './src/data/portfolio-data.js';
import { getFeaturedReviews, googleReviewProfile } from './src/data/google-reviews.js';
import { imageMap, imagePath, serviceImageKeys } from './src/data/image-map.js';
import { responsiveImage } from './images.js';
import { outlineIcon } from './icons.js';
import { renderServiceOverview } from './service-overviews.js';
import { bilingualDetails as serviceDetails, serviceIntroductions } from './service-bilingual.js';

const projects = portfolioProjects.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, '0'),
  category: project.categoryLabel.toUpperCase(),
  detail: project.description || '',
  image: imagePath(project.cover),
  alt: project.cover.alt,
}));

const bannerSlides = [
  { image: imagePath(imageMap.home.heroes[0]), alt: 'Red Abound Creation banner with a fine line pattern', position: 'left center' },
  { image: imagePath(imageMap.home.heroes[1]), alt: 'Row of black shirts on hangers', position: 'center 32%' },
  { image: imagePath(imageMap.home.heroes[2]), alt: 'Canvas tote bag and small branded goods in a shop display', position: 'center 30%' },
];

const services = [
  {
    number: '01', title: 'Branding', slug: 'branding', titleZh: '品牌设计', descriptionZh: '从标志、色彩、字体到使用规范，让品牌在每个地方都一致。', image: imagePath(imageMap.services[serviceImageKeys['branding']].hero), alt: 'Red Abound Creation banner with a fine line pattern',
    description: 'Logo, colours, typography and usage guidelines, so your brand looks the same everywhere.',
    headline: 'Build a brand people recognize and remember.',
    detail: 'We shape the foundations of your brand, then bring them together in a visual identity with a consistent voice. From the first idea to the details customers see every day, each decision is made to feel distinct and connected.',
    offerings: ['Brand discovery and direction', 'Logo and visual identity systems', 'Colour, typography and graphic language', 'Brand guidelines and applications'],
  },
  {
    number: '02', title: 'Uniform', slug: 'uniform', titleZh: '制服定制', descriptionZh: 'Polo 衫、衬衫、T 恤、围裙、外套与球衣，可印刷或刺绣你的标志。', image: imagePath(imageMap.services[serviceImageKeys['uniform']].hero), alt: 'Row of black shirts on hangers',
    description: 'Polos, shirts, T-shirts, aprons, jackets and jerseys, printed or embroidered with your logo.',
    headline: 'Uniforms that bring your team together.',
    detail: 'We design custom uniforms and teamwear that balance comfort, function and brand expression. From silhouette and colour to logos and finishing details, the result feels right for the people who wear it and the work they do.',
    offerings: ['Uniform and teamwear concepts', 'Custom apparel graphics and placement', 'Colour and material direction', 'Production-ready design coordination'],
  },
  {
    number: '03', title: 'Graphic', slug: 'graphic', titleZh: '平面设计', descriptionZh: '海报、社交帖文、企业物料、包装、标识与活动视觉。', image: imagePath(imageMap.services[serviceImageKeys['graphic']].hero), alt: 'Pink and teal colour swatch cards printed with CMYK and HEX values',
    description: 'Posters, social media posts, business materials, packaging, signage and event graphics.',
    headline: 'Make every message feel unmistakably yours.',
    detail: 'We translate your brand into useful, well-crafted graphic pieces. A consistent visual language helps everything from a campaign to a printed piece feel like part of the same story.',
    offerings: ['Campaign and promotional graphics', 'Print and marketing collateral', 'Packaging and layout design', 'Digital graphics and branded templates'],
  },
  {
    number: '04', title: 'Merchandise', slug: 'merchandise', titleZh: '周边定制', descriptionZh: '帆布袋、帽子、杯具、办公用品与企业礼品，印上你的品牌。', image: imagePath(imageMap.services[serviceImageKeys['merchandise']].hero), alt: 'Canvas tote bag and small branded goods in a shop display',
    description: 'Tote bags, caps, drinkware, office items and corporate gifts with your brand on them.',
    headline: 'Bring your brand into people’s everyday.',
    detail: 'We create merchandise that feels considered, useful and worth keeping. Each item is selected and designed to carry your identity naturally, whether it is for a team, an event or a customer community.',
    offerings: ['Merchandise concept and curation', 'Branded gifts and event items', 'Product graphics and packaging', 'Coordinated merchandise collections'],
  },
  {
    number: '05', title: 'Photo & Videography', slug: 'photo-videography', titleZh: '摄影与影片', descriptionZh: '产品、美食、团队与活动摄影，以及社交媒体短视频。', image: imagePath(imageMap.services[serviceImageKeys['photo-videography']].hero), alt: 'Red Abound Creation poster with brand materials photographed from above',
    description: 'Product, food, team and event photography, plus short videos for social media.',
    headline: 'Show your brand as it really feels.',
    detail: 'We plan and create visual content that expresses your brand with clarity and character. From the creative direction to the final images, every frame supports the story you want people to remember.',
    offerings: ['Creative direction and shoot planning', 'Brand and product photography', 'Short-form video and campaign content', 'Image selection and visual consistency'],
  },
  {
    number: '06', title: 'Marketing Services', slug: 'marketing-services', titleZh: '营销服务', descriptionZh: '内容规划、社交设计、文案、短视频与广告素材。', image: imagePath(imageMap.services[serviceImageKeys['marketing-services']].hero), alt: 'Gloved hand holding a red Abound Creation business card',
    description: 'Content planning, social media design, copywriting, short videos and ad creative.',
    headline: 'Turn a clear brand into a consistent presence.',
    detail: 'We help shape how your brand shows up in its marketing. Together, we can build a clear campaign direction and create the visual materials that carry it across your chosen channels, with every piece working from the same brand story.',
    offerings: ['Campaign concept and visual direction', 'Marketing communication design', 'Social and digital campaign assets', 'Launch and promotional materials'],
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

const fullImageSizes = 'calc(100vw - clamp(22px, 5.1vw, 82px) - clamp(22px, 5.1vw, 82px))';
const cardImageSizes = `(max-width: 700px) ${fullImageSizes}, calc((100vw - clamp(22px, 5.1vw, 82px) - clamp(22px, 5.1vw, 82px) - clamp(20px, 3vw, 46px)) / 2)`;
const serviceImageSizes = `(max-width: 900px) ${fullImageSizes}, calc((100vw - clamp(22px, 5.1vw, 82px) - clamp(22px, 5.1vw, 82px) - clamp(32px, 5vw, 80px)) / 2)`;

const link = (label, href, extra = '') => `<a href="${href}" ${extra}>${label}</a>`;
const arrowIcon = '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const arrow = '<span class="link-arrow" aria-hidden="true">' + arrowIcon + '</span>';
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
        <a class="nav-whatsapp motion-cta specular-cta" href="https://wa.me/60196609102" target="_blank" rel="noreferrer"><span class="specular-label">WhatsApp us</span> ${arrow}</a>
      </nav>
      <a class="header-cta motion-cta specular-cta" href="https://wa.me/60196609102" target="_blank" rel="noreferrer" aria-label="WhatsApp us (opens in a new tab)"><span class="specular-label">WhatsApp us</span> ${arrow}</a>
    </header>`;
}

function workingHours() {
  return `<section class="working-hours" aria-label="Working hours"><h2>Working Hours <span lang="zh-Hans">营业时间</span></h2><dl><div><dt>MON–FRI</dt><dd>9:00 AM–6:00 PM</dd></div><div><dt>SAT–SUN</dt><dd>OFF</dd></div></dl></section>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="footer-mark" href="/" aria-label="Abound Creation home">${responsiveImage(imagePath(imageMap.shared.logo), 'Abound Creation', { sizes: '(max-width: 700px) 105px, 118px' })}</a>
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
        <span>© 2026 Abound Creation. All rights reserved.</span>
        <span>Johor, Malaysia</span>
        <a href="#top">Back to top <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-7 7 7-7 7 7"/></svg></a>
      </div>
    </footer>
    <a class="mobile-whatsapp" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us <span lang="zh-Hans">联系我们</span> ${arrow}</a>`;
}

function projectCard(project, index = 0, aboveFold = false) {
  const href = `/portfolio/${project.slug}`;
  return `
    <a class="project-card project-card-${index + 1}" href="${href}" data-categories="${project.categories.join(' ')}">
      <div class="project-image">${responsiveImage(project.image, project.alt, { sizes: cardImageSizes, loading: aboveFold && index < 2 ? 'eager' : 'lazy', priority: aboveFold && index === 0 ? 'high' : 'auto' })}</div>
      <div class="project-caption">
        <div><h3>${project.title}</h3><p>${project.category} · <span lang="zh-Hans">${project.categories.map(key => categoryZh[key]).join('、')}</span>${project.sample ? ' · Sample image <span lang="zh-Hans">示范图片</span>' : ''}</p></div>
        <span class="project-arrow" aria-label="View project">${arrow}</span>
      </div>
    </a>`;
}

function serviceRows() {
  return services.map(service => `
    <a class="service-row" href="/services/${service.slug}">
      <h3>${service.title}<span class="zh" lang="zh-Hans">${service.titleZh}</span></h3>
      <p>${service.description}<span class="zh" lang="zh-Hans">${service.descriptionZh}</span></p>
      <span class="service-arrow" aria-hidden="true">${arrowIcon}</span>
    </a>`).join('');
}

function clientLogoRow(duplicate = false) {
  return `
    <div class="client-logo-group" ${duplicate ? 'aria-hidden="true"' : ''}>
      ${clientLogos.map(([src, name], index) => `<div class="client-logo client-logo--${index + 1}">${responsiveImage(src, duplicate ? '' : name, { sizes: '(max-width: 680px) 136px, 170px' })}</div>`).join('')}
    </div>`;
}

function cta() {
  return `
    <section class="closing-cta">
      <div class="closing-content">
        <div class="closing-title"><h2>Let’s make your<br /><em class="brand-gradient">brand add up.</em></h2><p class="zh zh-title" lang="zh-Hans">让你的品牌更完整</p></div>
        <div><p>Tell us what you’re building. We’ll help bring every part of it together.<span class="zh" lang="zh-Hans">告诉我们你的计划，我们会协助把每个部分连接起来。</span></p><a class="button button-dark" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us ${arrow}</a></div>
      </div>
    </section>`;
}

function homeReviews() {
  const featuredReviews = getFeaturedReviews();
  return `<section class="home-reviews" aria-labelledby="home-reviews-title">
    <div class="home-reviews-intro">
      <h2 id="home-reviews-title">What our<br />clients <em>say.</em></h2>
      <p lang="zh-Hans">来自客户的真实反馈。</p>
      <span class="home-reviews-selection">Selected Google Reviews · Excerpt</span>
    </div>
    <div class="home-reviews-content" data-review-carousel role="region" aria-roledescription="carousel" aria-label="Selected client reviews">
      <div class="home-reviews-list">${featuredReviews.map((review, index) => `<figure class="home-review${index === 0 ? ' is-active' : ''}" data-review-slide data-review-id="${review.id}" role="group" aria-roledescription="slide" aria-label="${index + 1} of ${featuredReviews.length}"${index ? ' hidden inert aria-hidden="true"' : ''}>
        <div class="home-review-rating" role="img" aria-label="${review.rating} out of 5 stars"><span aria-hidden="true">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span></div>
        <blockquote><p>${review.excerpt || review.text}</p></blockquote>
        <figcaption><span class="home-review-author"><span class="home-review-avatar" aria-hidden="true"><span class="home-review-initials">${review.name.trim().split(/\s+/).filter(Boolean).map(part => Array.from(part)[0]).filter((_, i, parts) => i === 0 || i === parts.length - 1).join('').toUpperCase()}</span>${review.avatar ? `<img src="${review.avatar}" alt="" width="40" height="40" loading="lazy" decoding="async" />` : ''}</span><span class="home-review-name">${review.name}</span></span></figcaption>
      </figure>`).join('')}</div>
      <div class="home-review-navigation"><span data-review-counter aria-hidden="true">01 / ${String(featuredReviews.length).padStart(2, '0')}</span><div data-review-controls hidden><button type="button" data-review-previous aria-label="Previous review">←</button><button type="button" data-review-next aria-label="Next review">→</button></div></div>
      <span class="visually-hidden" data-review-status role="status" aria-live="polite" aria-atomic="true"></span>
      <a class="text-link home-reviews-all" href="${googleReviewProfile.url}" target="_blank" rel="noopener noreferrer">Read all Google Reviews ${arrow}</a>
    </div>
  </section>`;
}

function home() {
  return `
    ${nav()}
    <main id="top" tabindex="-1">
      <section class="hero hero-banner-only">
        <section class="hero-slideshow" aria-label="Featured Abound Creation work">
          <div class="banner-track">
            ${bannerSlides.map((slide, index) => `
              <div class="banner-slide ${index === 0 ? 'is-active' : ''}" aria-hidden="${index !== 0}" data-banner-slide>
                ${responsiveImage(slide.image, slide.alt, { sizes: '100vw', style: `object-position:${slide.position}`, loading: index === 0 ? 'eager' : 'lazy', priority: index === 0 ? 'high' : 'auto' })}
                <span class="banner-shade"></span>
              </div>`).join('')}
          </div>
          <div class="hero-overlay">
            <h1>Branding, uniforms and merchandise in Johor Bahru.</h1>
            <p class="zh" lang="zh-Hans">新山品牌设计、制服与周边定制</p>
            <p>One studio for your logo, teamwear, print, photography and marketing.</p>
            <div class="hero-actions"><a class="button button-light" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us ${arrow}</a><a class="hero-secondary" href="/portfolio">View our work</a></div>
          </div>
          <div class="banner-controls">
            <span class="banner-count"><span data-banner-current>01</span> <i>/</i> 0${bannerSlides.length}</span>
            <div class="banner-dots" role="group" aria-label="Choose a banner">
              ${bannerSlides.map((_, index) => `<button type="button" aria-label="Show banner ${index + 1}" aria-pressed="${index === 0}" class="${index === 0 ? 'is-active' : ''}" data-banner-dot="${index}"></button>`).join('')}
            </div>
            <button class="banner-pause" type="button" aria-label="Pause slideshow" aria-pressed="false" data-banner-pause>PAUSE</button>
            <button class="banner-next" type="button" aria-label="Show next banner" data-banner-next>${arrowIcon}</button>
          </div>
        </section>
      </section>

      <section class="intro-statement has-texture texture-left" style="--atmosphere-texture:url('${imagePath(imageMap.home.texture)}')">
        <div><h2>Your one-stop<br /><em class="brand-gradient">brand design studio.</em></h2><p class="zh zh-title" lang="zh-Hans">你的一站式品牌设计工作室</p></div>
        <div><p>We are a branding and creative studio in Johor Bahru (JB), Malaysia. We design your logo and brand identity, then carry it onto uniforms, merchandise, print, photos and marketing, so everything your customers see matches.</p><p class="zh" lang="zh-Hans">我们是马来西亚新山（JB）的设计公司。从标志与品牌识别开始，延伸到制服、周边、印刷、摄影与营销，让顾客看到的每一处都一致。</p><a class="button button-dark intro-about-link" href="/about">About Us ${arrow}</a></div>
      </section>

      <section class="selected-work section-pad">
        <div class="section-heading">
          <div><span class="eyebrow">SELECTED WORK</span><h2>One idea.<br /><em class="brand-gradient">Many expressions.</em></h2><p class="zh zh-title" lang="zh-Hans">精选作品：一个想法，多种呈现</p></div>
          <a class="text-link" href="/portfolio">View all projects ${arrow}</a>
        </div>
        <div class="project-grid project-grid-featured">${projects.slice(0, 2).map((project, index) => projectCard(project, index)).join('')}</div>
      </section>

      <section class="services-preview">
        <div class="services-heading">
          <div><span class="eyebrow">WHAT WE DO</span><h2>Everything your<br />brand needs to <em class="brand-gradient">show up.</em></h2><p class="zh zh-title" lang="zh-Hans">品牌所需的服务，都在这里</p></div>
          <p>Order one service or combine several. One studio looks after them all.<span class="zh" lang="zh-Hans">可单选一项，也可组合多项，由同一间工作室负责。</span></p>
        </div>
        <div class="service-list">${serviceRows()}</div>
        <a class="text-link" href="/services">View all services ${arrow}</a>
      </section>

      <section class="clients-section" aria-labelledby="clients-title">
        <div class="clients-heading">
          <h2 id="clients-title">Our clients.<span class="zh zh-title" lang="zh-Hans">我们的客户</span></h2>
          <p>We’re proud to work alongside people building something meaningful.<span class="zh" lang="zh-Hans">很荣幸与用心经营事业的客户同行。</span></p>
        </div>
        <div class="clients-marquee" role="group" aria-label="Client logos moving from right to left">
          <div class="clients-track">${clientLogoRow()}${clientLogoRow(true)}</div>
        </div>
      </section>

      <section class="qa-section section-pad" aria-labelledby="qa-title">
        <div class="qa-heading">
          <div><h2 id="qa-title">A few things<br />you might <em class="brand-gradient">wonder.</em></h2><p class="zh zh-title" lang="zh-Hans">常见问题</p></div>
          <p>Some quick answers about working with Abound Creation.<span class="zh" lang="zh-Hans">关于与我们合作的简单解答。</span></p>
        </div>
        <div class="qa-list">
          <details open>
            <summary><span>What does one-stop brand design include?<span class="zh" lang="zh-Hans">一站式品牌设计包括什么？</span></span><i aria-hidden="true"></i></summary>
            <p>Branding, uniforms, graphic design, merchandise, photography, video and marketing. One studio keeps the design consistent across all of them.<span class="zh" lang="zh-Hans">包括品牌、制服、平面设计、周边、摄影、影片与营销，由同一间工作室保持设计一致。</span></p>
          </details>
          <details>
            <summary><span>Can I request just one service?<span class="zh" lang="zh-Hans">可以只选一项服务吗？</span></span><i aria-hidden="true"></i></summary>
            <p>Yes. Choose one service or combine several. We’ll set the scope around your project.<span class="zh" lang="zh-Hans">可以。你可以只选一项，也可以组合多项，我们会按项目安排范围。</span></p>
          </details>
          <details>
            <summary><span>How do we get started?<span class="zh" lang="zh-Hans">如何开始？</span></span><i aria-hidden="true"></i></summary>
            <p>Message us on WhatsApp at +60 19-660 9102 with what you need. We’ll ask a few questions, then suggest the next step.<span class="zh" lang="zh-Hans">通过 WhatsApp +60 19-660 9102 告诉我们你的需求，我们会先了解情况，再建议下一步。</span></p>
          </details>
          <details>
            <summary><span>Do you work with businesses outside Johor?<span class="zh" lang="zh-Hans">你们服务柔佛以外的客户吗？</span></span><i aria-hidden="true"></i></summary>
            <p>Yes. We’re based in Johor, Malaysia and can work with clients in other locations.<span class="zh" lang="zh-Hans">可以。我们位于马来西亚柔佛，也能与其他地区的客户合作。</span></p>
          </details>
        </div>
      </section>

      <div class="approach-cta-particle-wrap" data-shared-particles>
        <section class="approach">
          <div class="approach-top"><h2 class="section-label">How we work<span class="zh zh-title" lang="zh-Hans">我们的合作方式</span></h2><a class="text-link" href="/about">Our approach ${arrow}</a></div>
          <div class="approach-steps">
            <article class="approach-step"><span class="approach-icon"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 9.5h26v17H20l-8 6v-6H7z"/><path d="M13 16h14M13 21h9"/></svg></span><span class="approach-number">01</span><h3>Listen closely.<span class="zh" lang="zh-Hans">用心聆听</span></h3><p>We start with your goals, your people and what makes your brand distinct.<span class="zh" lang="zh-Hans">先了解你的目标、团队与品牌的独特之处。</span></p></article>
            <article class="approach-step"><span class="approach-icon"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5v9M20 26v9M5 20h9M26 20h9M9.4 9.4l6.3 6.3m8.6 8.6 6.3 6.3m0-21.2-6.3 6.3m-8.6 8.6-6.3 6.3"/><circle cx="20" cy="20" r="4"/></svg></span><span class="approach-number">02</span><h3>Find the idea.<span class="zh" lang="zh-Hans">找到核心想法</span></h3><p>We uncover the central thought that gives every design decision direction.<span class="zh" lang="zh-Hans">找出核心概念，让每个设计决定都有方向。</span></p></article>
            <article class="approach-step"><span class="approach-icon"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="7" width="11" height="11"/><rect x="22" y="7" width="11" height="11"/><rect x="7" y="22" width="11" height="11"/><rect x="22" y="22" width="11" height="11"/></svg></span><span class="approach-number">03</span><h3>Design the system.<span class="zh" lang="zh-Hans">建立设计系统</span></h3><p>We build a consistent visual language across identity, uniforms and more.<span class="zh" lang="zh-Hans">为品牌识别、制服等建立统一的视觉语言。</span></p></article>
            <article class="approach-step"><span class="approach-icon"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="18" cy="22" r="11"/><path d="M18 16v7l5 3M23 9h10v10M33 9 23 19"/></svg></span><span class="approach-number">04</span><h3>Carry it through.<span class="zh" lang="zh-Hans">落实到每个细节</span></h3><p>We bring the design to life across the touchpoints your audience meets.<span class="zh" lang="zh-Hans">把设计落实到顾客接触品牌的每个场景。</span></p></article>
          </div>
        </section>
        ${homeReviews()}
        ${cta().replace('closing-cta', 'closing-cta home-closing')}
      </div>
    </main>
    ${footer()}`;
}

function pageIntro(kicker, title, description = '') {
  return `<section class="page-intro"><span class="eyebrow">${kicker}</span><h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</section>`;
}

function about() {
  const connections = [
    ['Identity', '品牌识别', 'How the brand looks and communicates.', '品牌如何呈现与沟通。', 'identity'],
    ['Apparel', '服装', 'How the team wears the brand.', '团队如何穿出品牌形象。', 'garment'],
    ['Physical', '实体应用', 'How the brand exists through merchandise and print.', '品牌如何通过周边与印刷物料融入现实。', 'cube'],
    ['Content', '内容', 'How the brand shows up consistently over time.', '品牌如何通过持续内容保持一致。', 'content'],
  ];
  const principles = [
    ['01', 'Start with meaning.', 'We look for the idea, purpose and context before deciding how something should look.', 'target', '从意义出发', '先理解想法、目的与背景，再决定视觉呈现。'],
    ['02', 'Design the connections.', 'Identity, apparel, graphics and content should feel like parts of the same brand.', 'nodes', '设计彼此的连接', '识别、服装、平面与内容，都应属于同一个品牌。'],
    ['03', 'Make it work in life.', 'Good design should hold up beyond the screen — in production, daily use and real environments.', 'check', '经得起真实使用', '好设计要走出屏幕，经得起制作、日常使用与真实环境。'],
  ];
  const closing = cta().replace('<section class="closing-cta">', '<section class="closing-cta"><div class="page-container"><p class="about-closing-line">One idea. Many expressions. One connected brand.<span class="zh" lang="zh-Hans">一个想法，多种呈现，连成一个品牌。</span></p>').replace('</section>', '</div></section>');
  return `
    ${nav()}<main id="top" tabindex="-1" class="inner-page about-page">
      <section class="about-hero has-photo-overlay photo-overlay-right photo-overlay-brand" style="--atmosphere-photo:url('${imagePath(imageMap.about.heroOverlay)}')"><div class="page-container"><span class="eyebrow">ABOUT ABOUND CREATION</span><h1>We see the<br /><em class="brand-gradient">whole picture.</em></h1><p>Abound Creation is a design studio in Johor Bahru. We design logos, uniforms, merchandise and content for businesses.</p><p class="about-zh" lang="zh-Hans">Abound Creation 是新山的设计工作室，为企业设计标志、制服、周边与内容。</p></div></section>
      <section class="about-belief"><div class="page-container about-belief-grid"><div class="about-feature-image">${responsiveImage(imagePath(imageMap.about.belief), 'Red Abound Creation poster with brand materials photographed from above', { sizes: '(max-width: 900px) 90vw, 45vw', loading: 'eager', priority: 'high' })}</div><div><h2>Consistency makes<br />a brand <em class="brand-gradient">feel complete.</em></h2><p>A brand is experienced through more than a logo.<br />It appears in what people see, wear, hold and interact with.</p><p>We design these parts together, so they all look like one brand.</p><p class="about-zh" lang="zh-Hans">品牌不只存在于 Logo。<br />它存在于人们看见的、穿着的、拿在手上的，以及每一次与品牌接触的体验里。</p><p class="about-zh" lang="zh-Hans">我们把这些部分放在一起设计，让它们看起来都属于同一个品牌。</p></div></div></section>
      <section class="about-connect"><div class="page-container"><h2 class="section-label">What we connect<span class="zh zh-title" lang="zh-Hans">我们连接什么</span></h2><div class="about-connect-grid">${connections.map(([title,zh,en,cn,icon])=>`<article>${outlineIcon(icon)}<h3>${title}</h3><span class="about-zh" lang="zh-Hans">${zh}</span><p>${en}</p><p class="about-zh" lang="zh-Hans">${cn}</p></article>`).join('')}</div></div></section>
      <section class="about-principles"><div class="page-container about-principles-grid"><h2 class="section-label">Our point of view<span class="zh zh-title" lang="zh-Hans">我们的理念</span></h2><div class="principle-list">${principles.map(([,title,copy,icon,titleZh,copyZh])=>`<article><h3>${outlineIcon(icon)}<span>${title}<span class="zh" lang="zh-Hans">${titleZh}</span></span></h3><p>${copy}<span class="zh" lang="zh-Hans">${copyZh}</span></p></article>`).join('')}</div></div></section>
      ${closing}
    </main>${footer()}`;
}

const serviceLayouts = {
  branding: ['modules', 'split', 'gallery', 'feature', 'checklist'],
  uniform: ['gallery', 'modules', 'split', 'checklist', 'split', 'feature', 'modules'],
  merchandise: ['gallery', 'split', 'modules', 'feature', 'checklist'],
  graphic: ['feature', 'modules', 'checklist', 'gallery', 'split', 'modules'],
  'photo-videography': ['gallery', 'split', 'feature', 'modules', 'gallery', 'split', 'checklist'],
  'marketing-services': ['modules', 'checklist', 'gallery', 'split', 'feature', 'modules'],
};

function serviceTopic(service, topic, index) {
  let [title, subtitle, description, points, visual, chineseDescription, chinesePoints] = topic;
  let audience = '';
  if (service.slug === 'branding' && index === 4) {
    audience = `<p lang="en">For ${points.join(', ').toLowerCase()}.</p><p class="bilingual-chinese" lang="zh-Hans">适合${chinesePoints.join('、')}。</p>`;
    title = 'What You Receive';
    subtitle = '最终你会得到';
    points = ['Brand Direction & Concept', 'Logo Design & Variations', 'Brand Colour Palette', 'Typography & Graphic System', 'Brand Applications', 'Brand Guidelines'];
    chinesePoints = ['品牌方向与概念', '标识设计与变化版本', '品牌标准色', '字体与图形系统', '品牌应用', '品牌使用规范'];
  }
  const layout = serviceLayouts[service.slug][index] || 'split';
  const intro = `<div class="topic-intro"><span class="eyebrow">${service.title} / ${String(index + 1).padStart(2, '0')}</span><h2 id="topic-${index}">${title}</h2><p class="service-topic-subtitle" lang="zh-Hans">${subtitle}</p><p lang="en">${description}</p><p class="bilingual-chinese" lang="zh-Hans">${chineseDescription}</p></div>`;
  const list = `<ul class="topic-deliverables">${points.map((point, pointIndex) => `<li><span class="deliverable-number" aria-hidden="true">${layout === 'checklist' ? '✓' : String(pointIndex + 1).padStart(2, '0')}</span><div><span lang="en">${point}</span><span class="bilingual-point" lang="zh-Hans">${chinesePoints[pointIndex]}</span></div></li>`).join('')}</ul>`;
  const image = `<figure class="service-topic-image">${responsiveImage(`/visuals/${visual}.jpg`, `Abound Creation ${service.title} visual placeholder`, { sizes: layout === 'feature' ? '90vw' : serviceImageSizes })}</figure>`;
  let body;
  if (layout === 'modules' || layout === 'checklist') body = `${intro.replace('</div>', `${audience}</div>`)}${list}`;
  else if (layout === 'gallery') {
    const visuals = [visual, ...(serviceDetails[service.slug].filter(row => row[4] !== visual).map(row => row[4]))].slice(0, 3);
    while (visuals.length < 3) visuals.push(visual);
    body = `${intro}<div class="topic-gallery">${visuals.map((asset, visualIndex) => `<figure>${responsiveImage(`/visuals/${asset}.jpg`, `${service.title} visual placeholder ${visualIndex + 1}`, { sizes: '(max-width: 680px) 80vw, 30vw' })}</figure>`).join('')}</div>${list}`;
  } else if (layout === 'feature') body = `${intro}${image}${list}`;
  else body = `<div class="service-topic-copy">${intro}${list}</div>${image}`;
  return `<section class="service-topic topic-${layout} section-pad" aria-labelledby="topic-${index}">${body}</section>`;
}

function serviceDetailPage(service) {
  const project = projects.find(item => !item.sample && item.services.includes(`/services/${service.slug}`));
  return renderServiceOverview(service, { nav, footer, cta, responsiveImage, arrow, project });
}

function servicesPage() {
  return `
    ${nav()}<main id="top" tabindex="-1" class="inner-page services-page">
      <section class="page-intro"><h1>Brand design services<br /><em class="brand-gradient">in Johor Bahru.</em></h1><p>Choose one service, or bring several together under one brand.<span class="zh" lang="zh-Hans">可单选一项服务，也可组合多项，统一呈现你的品牌。</span></p></section>
      <section class="services-overview section-pad"><h2 class="visually-hidden">All services</h2><div class="services-overview-grid">${services.map((service, index) => `
        <a class="service-card" href="/services/${service.slug}">
          <div class="project-image">${responsiveImage(service.image, service.alt, { sizes: '(max-width: 680px) 88vw, (max-width: 1100px) 44vw, 29vw', loading: index < 3 ? 'eager' : 'lazy', priority: index === 0 ? 'high' : 'auto' })}</div>
          <h3>${service.title}<span class="zh" lang="zh-Hans">${service.titleZh}</span></h3>
          <p>${service.description}<span class="zh" lang="zh-Hans">${service.descriptionZh}</span></p>
        </a>`).join('')}</div></section>
      ${cta()}
    </main>${footer()}`;
}

function portfolio() {
  return `
    ${nav()}<main id="top" tabindex="-1" class="inner-page">
      ${pageIntro('OUR WORK · JOHOR BAHRU', 'Ideas, carried<br /><em class="brand-gradient">all the way through.</em>', 'Uniform work from our Johor Bahru studio, with sample images for branding and merchandise.<span class="zh" lang="zh-Hans">来自新山工作室的制服作品，品牌与周边暂用示范图片。</span>')}
      <section class="portfolio-page section-pad"><h2 class="visually-hidden">Selected projects</h2><div class="portfolio-filter" aria-label="Filter projects">
        ${portfolioFilters.map(({ key, label }) => `<button type="button" class="${key === 'all' ? 'is-selected' : ''}" data-filter="${key}" aria-pressed="${key === 'all'}">${label} <span lang="zh-Hans">${categoryZh[key]}</span></button>`).join('')}
      </div><div class="project-grid">${projects.map((project, index) => projectCard(project, index, true)).join('')}</div><p class="portfolio-empty" role="status" hidden>No projects in this category yet. <span lang="zh-Hans">此类别暂无作品。</span></p></section>
      ${cta()}
    </main>${footer()}`;
}

const serviceLinkLabel = href => `Our ${services.find(service => `/services/${service.slug}` === href).title.toLowerCase()} service`;

function projectPage(project) {
  return `
    ${nav()}<main id="top" tabindex="-1" class="case-page">
      <section class="case-intro"><span class="eyebrow">${[project.category, project.sample && 'SAMPLE IMAGE 示范图片', project.client, project.year, project.location].filter(Boolean).join(' · ')}</span><h1>${project.title}<em>.</em></h1><p>${project.detail}${project.descriptionZh ? `<span class="zh" lang="zh-Hans">${project.descriptionZh}</span>` : ''}</p></section>
      ${project.images.map((entry, index) => `<figure class="case-image">${responsiveImage(imagePath(entry), entry.alt || project.alt, { sizes: fullImageSizes, loading: index === 0 ? 'eager' : 'lazy', priority: index === 0 ? 'high' : 'auto' })}</figure>`).join('')}
      <section class="case-description section-pad"><span class="eyebrow">THE IDEA</span><div>${project.story ? `<h2>${project.story[0]}</h2><p class="zh zh-title" lang="zh-Hans">${project.story[1]}</p><p>${project.story[2]}<span class="zh" lang="zh-Hans">${project.story[3]}</span></p>` : `<h2>${project.title}</h2><p>${project.detail}</p>`}<p class="case-links">${project.services.map(href => `<a class="text-link" href="${href}">${serviceLinkLabel(href)} ${arrow}</a>`).join('')}<a class="text-link" href="/portfolio">Back to all work ${arrow}</a></p></div></section>
      <section class="next-project section-pad"><h2 class="section-label">Explore another project<span class="zh zh-title" lang="zh-Hans">浏览其他作品</span></h2><div class="project-grid">${projects.filter(item => item.slug !== project.slug).slice(0, 2).map((project, index) => projectCard(project, index)).join('')}</div></section>
      ${cta()}
    </main>${footer()}`;
}

function contact() {
  return `
    ${nav()}<main id="top" tabindex="-1" class="inner-page contact-page">
      <section class="page-intro contact-intro">
        <div class="contact-intro-copy"><span class="eyebrow">CONTACT · 联系我们</span><h1>Talk to our studio<br /><em class="brand-gradient">in Johor Bahru.</em></h1><p>Our studio is in Taman Johor Jaya. Tell us what you need, how many and by when.</p><p class="zh" lang="zh-Hans">工作室在 Taman Johor Jaya。告诉我们你需要什么、数量多少、什么时候要。</p><a class="button button-dark" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us ${arrow}</a></div>
        <div class="contact-location">
          <iframe title="Abound Creation location — 4, Jalan Seroja 41, Johor Bahru" src="https://maps.google.com/maps?q=4%2C%20Jalan%20Seroja%2041%2C%20Taman%20Johor%20Jaya%2C%2081100%20Johor%20Bahru%2C%20Johor%2C%20Malaysia&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <div class="contact-location-caption"><p>4, Jalan Seroja 41,<br />Taman Johor Jaya, 81100 Johor Bahru,<br />Johor, Malaysia</p><a class="text-link" href="https://maps.google.com/?q=4+Jalan+Seroja+41+Taman+Johor+Jaya+Johor+Bahru" target="_blank" rel="noreferrer">Open in Google Maps ${arrow}</a></div>
        </div>
      </section>
      <section class="contact-details section-pad" aria-labelledby="contact-details-title">
        <h2 id="contact-details-title" class="section-label">Reach us directly<span class="zh zh-title" lang="zh-Hans">直接联系</span></h2>
        <div class="contact-aside"><div class="contact-links"><a href="mailto:aboundcreation@gmail.com">aboundcreation@gmail.com ${arrow}</a><a href="tel:+60196609102">+60 19-660 9102 ${arrow}</a><a href="tel:+60137766128">+60 13-776 6128 ${arrow}</a><a href="https://www.instagram.com/aboundcreation" target="_blank" rel="noreferrer">Instagram ${arrow}</a></div>${workingHours()}</div>
      </section>
    </main>${footer()}`;
}

function notFound() {
  return `${nav()}<main id="top" tabindex="-1" class="inner-page">${pageIntro('404 · PAGE NOT FOUND', 'Page not found.', 'The page you are looking for does not exist.<span class="zh" lang="zh-Hans">找不到这个页面。</span>')}<section class="section-pad"><a class="button button-dark" href="/">Back to home · 返回首页 ${arrow}</a></section></main>${footer()}`;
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

return content;
}
