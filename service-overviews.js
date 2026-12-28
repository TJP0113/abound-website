import { imageMap, imagePath, serviceImageKeys, imageAlt } from './src/data/image-map.js';
// Concise bilingual service stories; imagery remains replaceable demo content.
const stories = {
  branding: {
    intro: ['We are a branding and creative studio. From the logo to the guidelines, we give your brand one look.', '从标志到使用规范，为品牌建立统一的形象。'],
    sections: [
      ['Brand Foundation', '品牌基础', 'direction', 'We agree on what your brand stands for and how it should look before we draw the logo.', '设计标志之前，先确定品牌的理念与视觉方向。', [['Brand Direction', '品牌方向'], ['Moodboard & Concept', '情绪板与概念']]],
      ['Brand Identity & Applications', '品牌识别与应用', 'gallery', 'The same logo, colours and type on packaging, print, uniforms and screens.', '包装、印刷、制服与屏幕，都使用同一套标志、色彩与字体。', [['Logo, Colour & Typography', '标识、色彩与字体'], ['Packaging & Printed Materials', '包装与印刷物料'], ['Uniforms & Digital Touchpoints', '制服与数字平台']]],
      ['What You Receive', '你会收到什么', 'list', 'Logo files, finished designs and a guide your team can follow.', '标志档案、完成的设计，以及团队能照着用的规范。', [['Logo & Identity Assets', '标识与品牌视觉素材'], ['Selected Brand Applications', '约定的品牌应用设计'], ['Brand Usage Guidelines', '品牌使用规范']]],
    ],
  },
  uniform: {
    intro: ['When your team walks in, people should know which company they are from. Corporate uniforms and T-shirt printing, with your logo printed or embroidered, from 5 pieces.', '让团队一出现，就看得出是同一家公司。企业制服与 T 恤印刷，印刷或刺绣你的标志，5 件起订。'],
    closing: ['Tell us what your<br /><b>team needs</b>', '告诉我们款式和大概件数，其他的在 WhatsApp 跟你谈'],
    sections: [
      ['Uniform Types', '制服类型', 'cards', 'Start with where your team works: at a counter, on site, at an event or on the field.', '先看团队在哪里工作：门市、工地、活动现场，还是球场。', [['Corporate & Workwear', '企业与工作服', 'Polos and shirts for meeting customers, aprons for the counter and kitchen.', '见顾客穿 Polo 衫或衬衫，柜台与厨房配围裙。'], ['Everyday & Events', '日常与活动', 'T-shirts for daily wear and events, jackets for outdoor work and air-conditioned offices.', '日常与活动穿 T 恤，户外或冷气房加外套。'], ['Sport & Teamwear', '运动与团队', 'Jerseys and sportswear in your team’s own colours and design.', '球衣与运动服，用自己队伍的颜色与设计。']]],
      ['Materials and Customisation', '面料与定制', 'materials', 'The right choice depends on your logo, the garment and how many you need. Here is where we start.', '怎么选，要看你的标志、服装和件数。我们会从这几点开始考虑。', [['Fabric', '面料', 'Microfiber, cotton, Lycra and more. Microfiber is light and dries fast, cotton is soft, and Lycra stretches as you move.', 'Microfiber、棉（Cotton）、Lycra 等多种面料。Microfiber 轻薄快干，棉质柔软，Lycra 有弹性、活动方便。'], ['Fit', '版型', 'Regular looks neat at the counter. Relaxed gives more room to lift, bend and move.', '常规版型看起来整齐，适合门市；宽松版型活动方便，适合需要搬动的工作。'], ['Printing', '印刷', 'Screen print, DTF, sublimation and more. You are free to choose the one that suits your quantity.', '丝印、DTF 与热升华等多种印刷方式，可以按数量自由选择。'], ['Embroidery', '刺绣', 'Best for small logos on polos and jackets. It has a raised, textured look and washes well.', '适合 Polo 衫和外套上的小标志，有立体质感，也耐洗。']]],
      ['Our Process', '我们的流程', 'process', 'You talk to our studio in Taman Johor Jaya, Johor Bahru, from the first message to the finished uniforms. Orders start from 5 pieces, and the price depends on the quantity. Production usually takes 2 to 4 weeks (10 to 20 working days, weekends not counted).', '从第一次沟通到成品，都由我们新山 Taman Johor Jaya 的工作室跟进。5 件起订，价钱视数量而定。制作一般需要 2 至 4 个星期（10 至 20 个工作日，不包括周末）。', [['Brief & Select', '沟通需求与选款'], ['Design & Confirm', '确认设计、面料与尺码'], ['Produce & Deliver', '制作与交付']]],
    ],
  },
  merchandise: {
    intro: ['Corporate gifts and tote bag printing. Bags, caps, drinkware, office items and gift sets with your brand on them.', '企业礼品与帆布袋印刷。帆布袋、帽子、杯具、办公用品与礼品套装，印上你的品牌。'],
    sections: [
      ['Product Categories', '产品类别', 'cards', 'Practical items for customers, staff and events.', '适合顾客、员工与活动的实用品牌周边。', [['Apparel & Bags', '服饰、帽子与帆布袋'], ['Drinkware & Lifestyle', '杯具、水瓶与生活用品'], ['Office & Event Essentials', '办公用品与活动周边']]],
      ['Customisation Options', '定制选择', 'feature', 'From a small logo on one item to a full gift set with packaging.', '从单件产品上的小标志，到连同包装的完整礼品套装。', [['Brand Artwork & Placement', '品牌图案与位置'], ['Printing, Engraving & Embroidery', '印刷、雕刻与刺绣'], ['Packaging & Gift Sets', '包装与礼品套装']]],
      ['Gifts for Teams, Clients and Events', '企业礼品与活动周边', 'uses', 'Common reasons businesses order merchandise. Production usually takes 2 weeks (10 working days, weekends not counted).', '企业定制周边的常见用途。制作一般需要 2 个星期（10 个工作日，不包括周末）。', [['Team & Welcome Packs', '员工与迎新礼品'], ['Client Gifts', '客户礼品'], ['Events & Campaigns', '活动与推广周边']]],
    ],
  },
  'marketing-services': {
    intro: ['Content planning, social media design, copywriting, short videos and ad creative.', '内容规划、社交设计、文案、短视频与广告素材。'],
    sections: [
      ['What We Do', '我们提供什么', 'list', 'We plan the content, then design, write and film it.', '先规划内容，再完成设计、文案与拍摄。', [['Content Planning', '内容规划'], ['Social Design, Copy & Short Video', '社交设计、文案与短视频'], ['Campaign & Advertising Creative', '活动与广告创意素材']]],
      ['Content Direction', '内容方向', 'pillars', 'Three kinds of posts that help people know you, trust you and ask.', '三类内容，让人认识你、信任你，并主动询问。', [['Brand & Expertise', '品牌与专业度'], ['Products & Services', '产品与服务'], ['Stories & Social Proof', '故事与客户信任']]],
      ['Workflow', '合作流程', 'process', 'Three steps, from planning to finished files.', '从规划到交付素材，共三个步骤。', [['Understand & Plan', '了解品牌与规划内容'], ['Create & Review', '内容制作与确认'], ['Prepare & Handover', '整理素材与交付']]],
    ],
  },
  graphic: {
    intro: ['Posters, social media posts, packaging, business materials and signage.', '新山设计公司，为你设计海报、社交帖文、包装、企业物料与标识。'],
    sections: [
      ['Design Categories', '设计类别', 'categories', 'Design for the materials your business uses every day.', '为企业日常使用的物料做设计。', [['Marketing & Social', '营销与社交视觉'], ['Corporate & Print', '企业资料与印刷设计'], ['Packaging', '包装设计'], ['Events & Environmental Graphics', '活动与空间视觉']]],
      ['Selected Applications', '应用展示', 'gallery', 'From a business card to event signage.', '从一张名片到活动现场的标识。', [['Posters & Social Content', '海报与社交内容'], ['Business Materials & Packaging', '企业物料与包装'], ['Signage & Event Graphics', '标识与活动视觉']]],
    ],
  },
  'photo-videography': {
    intro: ['Photos and short videos of your products, food, people and events.', '拍摄你的产品、美食、团队与活动，以及短视频。'],
    sections: [
      ['Photography Types', '摄影类型', 'photo-types', 'Three kinds of shoots for business use.', '三类商业拍摄。', [['Brand & Product', '品牌、产品与美食摄影'], ['Corporate & People', '企业、团队与人物摄影'], ['Events & Social Content', '活动、社交内容与短视频']]],
      ['Shoot Process', '拍摄流程', 'process', 'Three steps, from planning to finished files.', '从规划到交付，共三个步骤。', [['Plan', '确认方向、场景与拍摄内容'], ['Shoot', '摄影与短视频拍摄'], ['Edit & Deliver', '后期处理与素材交付']]],
      ['Visual Gallery', '影像展示', 'photo-gallery', 'Imagery ready for your website, social channels and marketing.', '适用于网站、社交平台与营销的影像素材。', []],
    ],
  },
};

// Page headings carry the words customers search for, in both languages.
const headings = {
  'branding': ['<b>Branding</b> and logo design in Johor Bahru (JB)', '新山品牌与标志设计'],
  'uniform': ['Custom <b>uniforms</b> in Johor Bahru (JB)', '新山制服定制'],
  'merchandise': ['Custom <b>merchandise</b> in Johor Bahru (JB)', '新山周边定制'],
  'marketing-services': ['Social media and <b>marketing</b> in Johor Bahru (JB)', '新山社交媒体与营销'],
  'graphic': ['<b>Graphic design</b> in Johor Bahru (JB)', '新山平面设计'],
  'photo-videography': ['<b>Photography</b> and video in Johor Bahru (JB)', '新山摄影与影片'],
};

const professionalNotes = {
  branding: {
    expertise: [
      ['Strategy', '策略', 'Positioning gives design a clear purpose.', '品牌定位为设计建立明确目标。'],
      ['Identity', '识别', 'Logo, colour and type create recognition.', '标识、色彩与字体建立辨识度。'],
      ['Application', '应用', 'The same look in print, on products and on screen.', '印刷、产品与屏幕上的形象一致。'],
      ['Guidelines', '规范', 'Clear usage rules help teams stay consistent.', '清晰使用规范帮助团队保持一致。'],
    ],
  },
  merchandise: {
    expertise: [
      ['Product', '产品', 'Useful pieces for recipients and occasions.', '为收礼对象与场合选择实用产品。'],
      ['Material', '材质', 'Consider feel, repeated use and brand positioning.', '考虑质感、日常使用与品牌定位。'],
      ['Printing', '加工', 'Print, engraving or embroidery to suit the surface.', '按产品表面选择印刷、雕刻或刺绣。'],
      ['Packaging', '包装', 'Coordinated individual packs and gift sets.', '搭配单品包装与礼品套装。'],
    ],
  },
  'marketing-services': {
    expertise: [
      ['Strategy', '策略', 'Audience and objectives shape the plan.', '以目标顾客与沟通目标制定规划。'],
      ['Content', '内容', 'Education, stories and proof build trust.', '通过知识、故事与案例建立信任。'],
      ['Creative', '创意', 'Design, copy and video create recognition.', '以设计、文案与影像建立认知。'],
      ['Campaign', '活动', 'Focused messages and calls to action support enquiries.', '通过明确讯息与行动提示推动询问。'],
    ],
  },
  graphic: {
    expertise: [
      ['Digital', '数字', 'Readable posts and consistent campaign visuals.', '清晰帖文与一致的推广视觉。'],
      ['Print', '印刷', 'Hierarchy, size and production-ready artwork.', '考虑信息层级、尺寸与印刷稿件。'],
      ['Corporate', '企业', 'Clear presentations and business materials.', '清晰专业的简报与企业物料。'],
      ['Packaging', '包装', 'Clear product information in your brand’s style.', '以品牌风格清楚呈现产品信息。'],
      ['Event', '活动', 'Matching signage and graphics for your venue.', '为活动现场设计统一的标识与视觉。'],
    ],
  },
  'photo-videography': {
    expertise: [
      ['Planning', '规划', 'Purpose, shot list and visual direction.', '确认用途、拍摄清单与视觉方向。'],
      ['Shooting', '拍摄', 'Brand, product, people and event coverage.', '品牌、产品、人物与活动拍摄。'],
      ['Editing', '后期', 'Consistent colour, retouching and video edits.', '统一调色、修图与影片剪辑。'],
      ['Delivery', '交付', 'Assets prepared for agreed channels and uses.', '按约定渠道与用途整理素材。'],
    ],
  },
};

// The last word of a section title carries the weight.
const weighted = heading => heading.replace(/^(.*\s)?(\S+)$/, (_, start = '', last) => `${start}<b>${last}</b>`);

// Each service can end with its own invitation; the others use the site-wide one.
export const serviceClosing = slug => stories[slug].closing;

export function renderServiceOverview(service, { pageHero, photo, title, titleRow, section, columns, columnSizes, whatsapp, textLink, zh, project }) {
  const story = stories[service.slug];
  const [heading, headingZh] = headings[service.slug];
  const notes = professionalNotes[service.slug];
  const slots = imageMap.services[serviceImageKeys[service.slug]];
  const assets = slots.categories || slots.gallery || [];
  const picture = (asset, sizes) => photo(imagePath(asset), { ...(asset.focus && { focus: asset.focus }), sizes });
  const cards = items => `<div class="cards">${assets.map((asset, index) => { const item = items[index]; return `<article class="card frame"><div class="card-image">${picture(asset, columnSizes(.31))}</div>${item ? `<h3>${item[0]}${zh(item[1])}</h3>${item[2] ? `<p>${item[2]}</p><p lang="zh-Hans">${item[3]}</p>` : ''}` : ''}</article>`; }).join('')}</div>`;
  const split = (asset, items) => `<div class="split"><div class="split-photo">${picture(asset, columnSizes(.5))}</div>${columns(items)}</div>`;
  const body = (layout, items) => {
    if (['cards', 'gallery', 'photo-gallery'].includes(layout)) return cards(items);
    if (layout === 'feature') return split(slots.customization, items);
    if (layout === 'photo-types') return split(slots.types, items);
    return columns(items, { ordered: layout === 'process' });
  };
  const sections = story.sections.map(([name, nameZh, layout, en, cn, items]) => ({ grey: layout === 'materials', html: titleRow(nameZh, weighted(name), en, cn) + body(layout, items) }));
  if (notes) sections.splice(1, 0, { grey: true, html: title('专业考量', 'Our <b>expertise</b>') + columns(notes.expertise) });
  const link = project ? textLink(`See our ${project.categoryLabel.toLowerCase().replace(/s$/, '')} work`, `/portfolio/${project.slug}`) : '';
  return pageHero(headingZh, heading, ...story.intro, `<div class="hero-actions">${whatsapp}${link}</div>`)
    + `<div class="wide-photo">${photo(imagePath(slots.hero), { alt: imageAlt[imagePath(slots.hero)], sizes: '100vw', loading: 'eager', priority: 'high' })}</div>`
    // Neighbouring white sections share one gap instead of stacking two.
    + sections.map(({ grey, html }, index) => section(html, grey ? 'grey' : index && !sections[index - 1].grey ? 'follows' : '')).join('');
}
