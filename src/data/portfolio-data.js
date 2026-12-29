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
    // Up to three photos arrange themselves on the portfolio page; the first is the largest.
    // detail-02 and detail-03 are temporary crops of the cover until the client's photos arrive.
    images: [
      asset('uniforms', 'professional-auto-detailing-shop', 'detail-01', '/images/portfolio/uniforms/professional-auto-detailing-shop/professional-auto-detailing-shop-cover.webp', 'STICKJOBS black polo uniforms with yellow branding, shown from the front and back'),
      asset('uniforms', 'professional-auto-detailing-shop', 'detail-02', '/images/portfolio/uniforms/professional-auto-detailing-shop/professional-auto-detailing-shop-detail-02.webp', 'Yellow STICKJOBS logo on the chest of a black polo'),
      asset('uniforms', 'professional-auto-detailing-shop', 'detail-03', '/images/portfolio/uniforms/professional-auto-detailing-shop/professional-auto-detailing-shop-detail-03.webp', 'STICKJOBS lettering across the back of a black polo'),
    ],
    services: ['/services/uniform'], client: 'STICKJOBS', location: 'Johor Bahru',
    description: 'Black polo uniforms with yellow STICKJOBS branding, for an auto detailing shop in Johor Bahru.',
    descriptionZh: '为新山汽车美容店 STICKJOBS 设计的黑色 Polo 制服，配黄色品牌标识。',
    story: ['Logo on the front, side and back.', '标识放在前、侧、后三面', 'The STICKJOBS logo sits on the chest, along the side and across the back, in yellow on a black polo.', 'STICKJOBS 的标识放在胸前、侧身与背面，黑色 Polo 衫配黄色字。'],
    // Existing metadata preserved; optional for new projects, which get generated defaults.
    seo: {
      title: 'STICKJOBS Auto Detailing Uniforms 制服作品 | Abound Creation',
      description: 'Black polo uniforms with yellow branding for STICKJOBS, an auto detailing shop in Johor Bahru. 为新山汽车美容店 STICKJOBS 设计的制服。',
    },
  },
  {
    slug: 'johindah-malim-polo-uniforms', title: 'Johindah Malim Polo Uniforms', year: null,
    categories: ['uniforms'], categoryLabel: 'Uniforms',
    cover: asset('uniforms', 'johindah-malim-polo-uniforms', 'cover', '/images/portfolio/uniforms/johindah-malim-polo-uniforms/johindah-malim-polo-uniforms-cover.webp', 'Person wearing a black polo with the Johindah Malim logo in gold on the chest'),
    images: [
      asset('uniforms', 'johindah-malim-polo-uniforms', 'cover', '/images/portfolio/uniforms/johindah-malim-polo-uniforms/johindah-malim-polo-uniforms-cover.webp', 'Person wearing a black polo with the Johindah Malim logo in gold on the chest'),
      { ...asset('uniforms', 'johindah-malim-polo-uniforms', 'detail-01', '/images/portfolio/uniforms/johindah-malim-polo-uniforms/johindah-malim-polo-uniforms-detail-01.webp', 'Front and back of a black Johindah Malim polo with a gold logo on the chest'), pageFocus: '45% 50%' },
    ],
    services: ['/services/uniform'], client: 'Johindah Malim', location: null,
    description: 'Black polo uniforms for Johindah Malim, with the logo in gold on the chest and white lettering on the sleeve.',
    descriptionZh: '为 Johindah Malim 定制的黑色 Polo 制服，胸前是金色标志，袖子上有白色字样。',
    story: ['Gold on black, down to the buttons.', '黑底金标，连纽扣也配色', 'The gold logo stands out on the black fabric. Light buttons pick up the same warm tone, and the back is left plain.', '金色标志在黑色布料上很清楚，浅色纽扣呼应同一个暖色调，背面保持简洁。'],
    seo: {
      title: 'Johindah Malim Polo Uniforms 制服作品 | Abound Creation',
      description: 'Black polo uniforms with a gold chest logo, made for Johindah Malim by Abound Creation in Johor Bahru. 为 Johindah Malim 定制的黑色 Polo 制服。',
    },
  },
  {
    slug: 'more-than-a-brand', title: 'More Than a Brand', year: null,
    // Placeholder image, not studio work. Remove `sample` once real work replaces it.
    sample: true,
    categories: ['branding'], categoryLabel: 'Branding',
    cover: asset('branding', 'more-than-a-brand', 'cover', '/visuals/posting-02.jpg', 'Pink and teal colour swatch cards printed with CMYK and HEX values'),
    images: [asset('branding', 'more-than-a-brand', 'detail-01', '/visuals/posting-02.jpg', 'Pink and teal colour swatch cards printed with CMYK and HEX values')],
    services: ['/services/branding'], client: null, location: null,
    description: 'Sample image showing colour swatch cards. Not a client project.',
    descriptionZh: '示范图片：印刷色卡，并非客户作品。',
    story: ['Colour values on every card.', '每张色卡都有色值', 'Each card carries its CMYK and HEX values, so print and screen work from the same reference.', '每张色卡都标明 CMYK 与 HEX 数值，印刷与屏幕使用同一个标准。'],
    seo: {
      title: 'Colour Swatch Sample Image 色卡示范图片 | Abound Creation',
      description: 'Sample image of colour swatch cards with CMYK and HEX values. Not a client project. 色卡示范图片，并非客户作品。',
    },
  },
  {
    slug: 'everyday-objects', title: 'Everyday Objects', year: null,
    sample: true,
    categories: ['merchandise'], categoryLabel: 'Merchandise',
    cover: asset('merchandise', 'everyday-objects', 'cover', '/visuals/posting-03.jpg', 'Canvas tote bag and small branded goods in a shop display'),
    images: [asset('merchandise', 'everyday-objects', 'detail-01', '/visuals/posting-03.jpg', 'Canvas tote bag and small branded goods in a shop display')],
    services: ['/services/merchandise'], client: null, location: null,
    description: 'Sample image showing a canvas tote bag and small goods. Not a client project.',
    descriptionZh: '示范图片：帆布袋与小物，并非客户作品。',
    story: ['A tote bag and small goods.', '帆布袋与小物', 'A canvas tote bag with green artwork, shown alongside smaller packaged goods.', '帆布袋上有绿色图案，旁边陈列着其他包装小物。'],
    seo: {
      title: 'Tote Bag & Merchandise Sample Image 周边示范图片 | Abound Creation',
      description: 'Sample image of a canvas tote bag and small goods in a shop display. Not a client project. 帆布袋与小物示范图片，并非客户作品。',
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
