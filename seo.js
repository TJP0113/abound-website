import { portfolioProjects } from './src/data/portfolio-data.js';
import { socialImage } from './images.js';

export const SITE_URL = 'https://www.aboundcreation.com';

// These routes are the only indexable pages. Keep aliases out of the sitemap.
const teamPhoto = '/images/portfolio/uniforms/professional-auto-detailing-shop/professional-auto-detailing-shop-cover.webp';
export const pages = [
  ['/', 'Branding, Uniforms & Merchandise in Johor Bahru | Abound Creation', 'Branding and creative studio in Johor Bahru (JB) for logos, custom uniforms, merchandise, print, photography and marketing. 新山品牌设计、制服与周边定制。WhatsApp us to start.', teamPhoto],
  ['/about', 'About Our Johor Bahru Design Studio 关于我们 | Abound Creation', 'Abound Creation is a design studio in Johor Bahru for logos, uniforms, merchandise and content. 位于新山的设计工作室，设计标志、制服、周边与内容。', '/visuals/poster.jpg'],
  ['/portfolio', 'Our Work: Custom Uniforms in Johor Bahru 作品 | Abound Creation', 'See custom uniform work by Abound Creation, a design studio in Johor Bahru (JB), with branding and merchandise samples. 查看新山制服作品，以及品牌与周边示范图片。', '/visuals/posting-02.jpg'],
  ['/contact', 'Contact Us in Johor Bahru 联系我们 | Abound Creation', 'WhatsApp +60 19-660 9102 or find us at 4, Jalan Seroja 41, Taman Johor Jaya, Johor Bahru. Open Monday to Friday, 9am to 6pm. 新山设计工作室联系方式。', '/visuals/business-card.jpg'],
  ['/services', 'Design Services in Johor Bahru 新山设计服务 | Abound Creation', 'Branding, custom uniforms, graphic design, merchandise, photography and marketing from one Johor Bahru studio. 品牌、制服、平面、周边、摄影与营销服务。', '/visuals/cover.jpg'],
  ['/services/branding', 'Branding & Logo Design Johor Bahru 新山品牌设计 | Abound Creation', 'Branding and creative studio in Johor Bahru (JB): logo design, colours, typography and brand guidelines. 新山标志设计与品牌识别，从标志、色彩、字体到使用规范。', '/visuals/business-card.jpg'],
  ['/services/uniform', 'Custom Uniforms Johor Bahru (JB) 新山制服定制 | Abound Creation', 'Corporate uniforms, T-shirt printing and logo embroidery in JB. Polos, shirts, aprons, jackets and jerseys. 新山制服定制、T 恤印刷与标志刺绣。', teamPhoto],
  ['/services/graphic', 'Graphic Design Johor Bahru 新山平面设计 | Abound Creation', 'Posters, social media posts, packaging, business materials, signage and event graphics from a JB design studio. 新山平面设计：海报、社交帖文、包装、企业物料与活动视觉。', '/visuals/posting-02.jpg'],
  ['/services/merchandise', 'Custom Merchandise Johor Bahru (JB) 新山周边定制 | Abound Creation', 'Corporate gifts and tote bag printing in JB. Bags, caps, drinkware, office items and gift sets with your logo. 新山周边与企业礼品定制：帆布袋、帽子、杯具、办公用品与礼品套装。', '/visuals/posting-03.jpg'],
  ['/services/photo-videography', 'Photography & Video Johor Bahru 新山摄影 | Abound Creation', 'Product, food, team and event photography in Johor Bahru (JB), plus short videos for social media. 新山产品、美食、团队与活动摄影，以及社交短视频拍摄。', '/visuals/cover.jpg'],
  ['/services/marketing-services', 'Social Media & Marketing Johor Bahru 新山营销 | Abound Creation', 'Content planning, social media design, copywriting, short videos and ad creative in Johor Bahru (JB). 新山社交媒体内容规划、设计、文案、短视频与广告素材。', '/visuals/poster.jpg'],
].map(([path, title, description, visual]) => ({ path, title, description, image: socialImage(visual) })).concat(portfolioProjects.map(project => ({
  path: `/portfolio/${project.slug}`,
  title: project.seo?.title || `${project.title} | Abound Creation`,
  description: project.seo?.description || project.description || `Explore ${project.title}, an Abound Creation project.`,
  image: socialImage(project.cover.currentSrc),
})));

export const redirects = {
  ...Object.fromEntries(portfolioProjects.flatMap(project => (project.aliases || []).flatMap(alias => [
    [`/portfolio/${alias}`, `/portfolio/${project.slug}`],
    [`/portfolio/${alias}/index.html`, `/portfolio/${project.slug}`],
    [`/work/${alias}`, `/portfolio/${project.slug}`],
  ]))),
  ...Object.fromEntries(portfolioProjects.map(project => [`/work/${project.slug}`, `/portfolio/${project.slug}`])),
  '/work': '/portfolio',
};

export function redirectFor(path) {
  const clean = path.replace(/\/$/, '') || '/';
  if (redirects[clean]) return redirects[clean];
  if (path !== clean && pages.some(page => page.path === clean)) return clean;
  if (path === '/index.html') return '/';
  if (path.endsWith('/index.html')) {
    const route = path.slice(0, -11);
    if (pages.some(page => page.path === route)) return route;
  }
  return null;
}

export const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export function businessSchema() {
  // Facts already displayed in the site's footer/contact page. No invented
  // reviews, coordinates, price ranges, awards or business categories.
  return {
    '@type': ['LocalBusiness', 'Organization'],
    '@id': `${SITE_URL}/#business`,
    name: 'Abound Creation',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/abound-logo.png`,
    image: SITE_URL + socialImage(teamPhoto),
    description: 'Branding and creative studio in Johor Bahru (JB) for branding, custom uniforms, graphic design, merchandise, photography and marketing.',
    email: 'aboundcreation@gmail.com',
    telephone: '+60 19-660 9102',
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+60 19-660 9102' },
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+60 13-776 6128' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '4, Jalan Seroja 41, Taman Johor Jaya',
      postalCode: '81100',
      addressLocality: 'Johor Bahru',
      addressRegion: 'Johor',
      addressCountry: 'MY',
    },
    hasMap: 'https://maps.google.com/?q=4+Jalan+Seroja+41+Taman+Johor+Jaya+Johor+Bahru',
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00', closes: '18:00',
    }],
    sameAs: [
      'https://www.instagram.com/aboundcreation',
      'https://www.facebook.com/p/Abound-Creation-61576845867548/',
    ],
  };
}

const serviceNames = {
  branding: 'Branding and logo design', uniform: 'Custom uniforms', graphic: 'Graphic design',
  merchandise: 'Custom merchandise', 'photo-videography': 'Photography and video', 'marketing-services': 'Social media and marketing',
};
const sectionNames = { about: 'About', services: 'Services', portfolio: 'Portfolio', contact: 'Contact' };

// One linked graph per page: the business, the website (its name in Google),
// the breadcrumb trail, and the service on service pages.
export function pageSchema(page) {
  const business = businessSchema();
  const graph = [business, {
    '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'Abound Creation',
    publisher: { '@id': business['@id'] }, inLanguage: ['en', 'zh-Hans'],
  }];
  const [section, slug] = page.path.split('/').filter(Boolean);
  if (section) {
    const trail = [['Home', '/'], [sectionNames[section], `/${section}`]];
    if (slug) trail.push([serviceNames[slug] || portfolioProjects.find(project => project.slug === slug).title, page.path]);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name, item: SITE_URL + path })),
    });
  }
  if (section === 'services' && slug) graph.push({
    '@type': 'Service', '@id': `${SITE_URL}${page.path}#service`, name: serviceNames[slug], description: page.description,
    url: SITE_URL + page.path, provider: { '@id': business['@id'] }, areaServed: { '@type': 'City', name: 'Johor Bahru' },
  });
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function seoHead(page) {
  if (!page) return '<title>Page Not Found | Abound Creation</title>\n<meta name="robots" content="noindex, follow" />';
  const url = SITE_URL + page.path;
  const title = escapeHtml(page.title), description = escapeHtml(page.description);
  const image = SITE_URL + page.image;
  const schema = JSON.stringify(pageSchema(page)).replace(/</g, '\\u003c');
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Abound Creation" />
    <meta property="og:locale" content="en_MY" />
    <meta property="og:locale:alternate" content="zh_CN" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml('Abound Creation — ' + page.title.split(' | ')[0])}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${escapeHtml('Abound Creation — ' + page.title.split(' | ')[0])}" />
    <script type="application/ld+json">${schema}</script>`;
}

export function sitemapXml() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(page => `  <url><loc>${SITE_URL}${page.path}</loc></url>`).join('\n')}\n</urlset>\n`;
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

export function pageHtml(template, pathname, body) {
  const page = pages.find(item => item.path === pathname);
  return template.replace('<!-- seo-head -->', seoHead(page))
    .replace('<div id="app"></div>', `<div id="app" data-prerendered="true">${body}</div>`);
}
