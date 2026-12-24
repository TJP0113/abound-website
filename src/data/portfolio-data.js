// Add projects here. Array order controls the grid, numbering and featured work.
export const portfolioCategories = [
  { key: 'branding', label: 'Branding' },
  { key: 'uniforms', label: 'Uniforms' },
  { key: 'merchandise', label: 'Merchandise' },
  { key: 'graphic', label: 'Graphic' },
  { key: 'photo-videography', label: 'Photo & Videography' },
];
export const portfolioFilters = [{ key: 'all', label: 'All Work' }, ...portfolioCategories];
export const matchesPortfolioCategory = (project, category) => category === 'all' || project.categories.includes(category);

const asset = (folder, slug, purpose, currentSrc, alt) => {
  const filename = `${slug}-${purpose}.webp`;
  return {
    page: `portfolio/${folder}/${slug}`,
    section: purpose === 'cover' ? 'Portfolio grid / Home Featured Work' : 'Project detail',
    filename, currentSrc, plannedSrc: `/images/portfolio/${folder}/${slug}/${filename}`,
    purpose: purpose === 'cover' ? 'Project preview' : 'Project feature visual',
    profile: purpose === 'cover' ? 'thumbnail' : 'projectHero',
    alt,
  };
};

export const portfolioProjects = [
  {
    slug: 'professional-auto-detailing-shop', title: 'Professional Auto Detailing Shop', year: 2026,
    aliases: ['designed-to-wear'],
    categories: ['uniforms'], categoryLabel: 'Uniforms',
    cover: asset('uniforms', 'professional-auto-detailing-shop', 'cover', '/images/portfolio/uniforms/professional-auto-detailing-shop/professional-auto-detailing-shop-cover.webp', 'STICKJOBS black polo uniforms with yellow branding, shown from the front and back'),
    images: [asset('uniforms', 'professional-auto-detailing-shop', 'detail-01', '/images/portfolio/uniforms/professional-auto-detailing-shop/professional-auto-detailing-shop-cover.webp', 'STICKJOBS black polo uniforms with yellow branding, shown from the front and back')],
    services: ['/services/uniform'], client: 'STICKJOBS', location: 'Johor Bahru',
    description: 'Black polo uniforms with yellow STICKJOBS branding, for an auto detailing shop in Johor Bahru.',
    descriptionZh: '为新山汽车美容店 STICKJOBS 设计的黑色 Polo 制服，配黄色品牌标识。',
    story: ['Easy to spot from every side.', '从每个角度都认得出', 'The logo sits on the chest, along the side and across the back. Yellow on black keeps it clear wherever the team is standing.', '标识放在胸前、侧身与背面，黑底黄字，团队站在哪里都看得清楚。'],
    // Existing metadata preserved; optional for new projects, which get generated defaults.
    seo: {
      title: 'STICKJOBS Auto Detailing Uniforms 制服作品 | Abound Creation',
      description: 'Black polo uniforms with yellow branding for STICKJOBS, an auto detailing shop in Johor Bahru. 为新山汽车美容店 STICKJOBS 设计的制服。',
    },
  },
  {
    slug: 'more-than-a-brand', title: 'More Than a Brand', year: null,
    categories: ['branding'], categoryLabel: 'Branding',
    cover: asset('branding', 'more-than-a-brand', 'cover', '/visuals/posting-02.jpg', 'Pink and teal colour swatch cards printed with CMYK and HEX values'),
    images: [asset('branding', 'more-than-a-brand', 'detail-01', '/visuals/posting-02.jpg', 'Pink and teal colour swatch cards printed with CMYK and HEX values')],
    services: ['/services/branding'], client: null, location: null,
    description: 'A brand colour system for print, shown on swatch cards.',
    descriptionZh: '以色卡呈现、用于印刷的品牌色彩系统。',
    story: ['Colour that stays the same.', '颜色处处一致', 'Each card carries its CMYK and HEX values, so print and screen work from the same reference.', '每张色卡都标明 CMYK 与 HEX 数值，印刷与屏幕使用同一个标准。'],
    seo: {
      title: 'More Than a Brand: Colour System 品牌作品 | Abound Creation',
      description: 'A brand colour system shown on swatch cards with CMYK and HEX values, by Abound Creation in Johor Bahru. 以色卡呈现的品牌色彩系统。',
    },
  },
  {
    slug: 'everyday-objects', title: 'Everyday Objects', year: null,
    categories: ['merchandise'], categoryLabel: 'Merchandise',
    cover: asset('merchandise', 'everyday-objects', 'cover', '/visuals/posting-03.jpg', 'Canvas tote bag and small branded goods in a shop display'),
    images: [asset('merchandise', 'everyday-objects', 'detail-01', '/visuals/posting-03.jpg', 'Canvas tote bag and small branded goods in a shop display')],
    services: ['/services/merchandise'], client: null, location: null,
    description: 'A canvas tote bag and small branded goods, shown together in a shop display.',
    descriptionZh: '帆布袋与品牌小物，一起陈列在店内。',
    story: ['Made to be used.', '为日常使用而做', 'A bag that people carry keeps a brand in view long after they leave the shop.', '顾客每天背着的袋子，离开店后仍让人看见品牌。'],
    seo: {
      title: 'Everyday Objects: Branded Merchandise 周边作品 | Abound Creation',
      description: 'A canvas tote bag and small branded goods in a shop display, by Abound Creation in Johor Bahru. 帆布袋与品牌小物周边作品。',
    },
  },
];

// Catch invalid taxonomy and broken project identifiers before rendering/building.
const slugs = new Set();
const categoryKeys = new Set(portfolioCategories.map(category => category.key));
for (const project of portfolioProjects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) throw new Error(`Invalid or duplicate project slug: ${project.slug}`);
  if (!project.categories.length || project.categories.some(key => !categoryKeys.has(key))) throw new Error(`Invalid categories: ${project.slug}`);
  if (!project.cover?.currentSrc || !Array.isArray(project.images)) throw new Error(`Missing project image data: ${project.slug}`);
  slugs.add(project.slug);
}
