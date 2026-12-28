import { imageMap, imagePath, serviceImageKeys } from './src/data/image-map.js';
import { outlineIcon } from './icons.js';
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
    intro: ['Corporate uniforms and T-shirt printing. Polos, T-shirts, shirts, aprons, jackets and jerseys, printed or embroidered with your logo.', '企业制服与 T 恤印刷。Polo 衫、T 恤、衬衫、围裙、外套与球衣，印刷或刺绣你的标志。'],
    sections: [
      ['Uniform Types', '制服类型', 'cards', 'Choose the garment that suits how your team works.', '按团队的工作方式选择合适的服装。', [['Corporate & Workwear', '企业与工作服', 'Corporate uniforms, shirts, polos and aprons.', '企业制服、衬衫、Polo 衫与围裙。'], ['Everyday & Events', '日常与活动', 'Everyday T-shirts, event wear and jackets.', '日常 T 恤、活动服与外套。'], ['Sport & Teamwear', '运动与团队', 'Jerseys, sportswear and team uniforms.', '球衣、运动服与团队服。']]],
      ['Materials and Customisation', '面料与定制', 'materials', 'We help you choose the right feel, fit and finish.', '协助你选择合适的手感、版型与品牌制作方式。', [['Fabric', '面料', 'Cotton, blends and performance fabrics selected for comfort and use.', '根据舒适度与用途，选择棉、混纺或功能面料。'], ['Fit', '版型', 'Regular, relaxed or custom cuts for your team.', '为团队选择常规、宽松或定制裁剪。'], ['Logo Printing & Embroidery', '标志印刷与刺绣', 'A suitable branding method for your artwork and garments.', '根据图案与服装，搭配适合的品牌制作工艺。']]],
      ['Our Process', '我们的流程', 'process', 'Three steps, from your first message to finished uniforms. Our studio is in Taman Johor Jaya, Johor Bahru.', '制服订制共三个步骤，从第一次沟通到成品。工作室位于新山 Taman Johor Jaya。', [['Brief & Select', '沟通需求与选款'], ['Design & Confirm', '确认设计、面料与尺码'], ['Produce & Deliver', '制作与交付']]],
    ],
  },
  merchandise: {
    intro: ['Corporate gifts and tote bag printing. Bags, caps, drinkware, office items and gift sets with your brand on them.', '企业礼品与帆布袋印刷。帆布袋、帽子、杯具、办公用品与礼品套装，印上你的品牌。'],
    sections: [
      ['Product Categories', '产品类别', 'cards', 'Practical items for customers, staff and events.', '适合顾客、员工与活动的实用品牌周边。', [['Apparel & Bags', '服饰、帽子与帆布袋'], ['Drinkware & Lifestyle', '杯具、水瓶与生活用品'], ['Office & Event Essentials', '办公用品与活动周边']]],
      ['Customisation Options', '定制选择', 'feature', 'From a small logo on one item to a full gift set with packaging.', '从单件产品上的小标志，到连同包装的完整礼品套装。', [['Brand Artwork & Placement', '品牌图案与位置'], ['Printing, Engraving & Embroidery', '印刷、雕刻与刺绣'], ['Packaging & Gift Sets', '包装与礼品套装']]],
      ['Gifts for Teams, Clients and Events', '企业礼品与活动周边', 'uses', 'Common reasons businesses order merchandise.', '企业定制周边的常见用途。', [['Team & Welcome Packs', '员工与迎新礼品'], ['Client Gifts', '客户礼品'], ['Events & Campaigns', '活动与推广周边']]],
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
  'branding': ['Branding and logo design in Johor Bahru (JB)', '新山品牌与标志设计'],
  'uniform': ['Custom uniforms in Johor Bahru (JB)', '新山制服定制'],
  'merchandise': ['Custom merchandise in Johor Bahru (JB)', '新山周边定制'],
  'marketing-services': ['Social media and marketing in Johor Bahru (JB)', '新山社交媒体与营销'],
  'graphic': ['Graphic design in Johor Bahru (JB)', '新山平面设计'],
  'photo-videography': ['Photography and video in Johor Bahru (JB)', '新山摄影与影片'],
};

// Alt text describes the picture that is actually shown, keyed by its file.
const imageAlt = {
  '/visuals/cover.jpg': 'Red Abound Creation banner with a fine line pattern',
  '/visuals/poster.jpg': 'Red Abound Creation poster with brand materials photographed from above',
  '/visuals/business-card.jpg': 'Gloved hand holding a red Abound Creation business card',
  '/visuals/uniform.jpg': 'Row of black shirts on hangers',
  '/visuals/posting-02.jpg': 'Pink and teal colour swatch cards printed with CMYK and HEX values',
  '/visuals/posting-03.jpg': 'Canvas tote bag and small branded goods in a shop display',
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
  uniform: {
    expertise: [
      ['Garment', '服装', 'Corporate, everyday and active teamwear.', '企业、日常与运动团队服装。'],
      ['Fabric', '面料', 'Comfort and care matched to working conditions.', '根据工作环境考虑舒适度与护理。'],
      ['Fit', '版型', 'Team sizing, movement and brand appearance.', '兼顾团队尺码、活动与品牌形象。'],
      ['Printing', '加工', 'Screen print, DTF, sublimation, embroidery and patches.', '丝印、DTF、热升华、刺绣与布章。'],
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

export function renderServiceOverview(service, { nav, footer, cta, responsiveImage, arrow, project }) {
  const story = stories[service.slug];
  const bi = (en, zh) => `<span lang="en">${en}</span><span class="sc-zh" lang="zh-Hans">${zh}</span>`;
  const notes = professionalNotes[service.slug];
  const expertise = `<aside class="sc-expertise" aria-labelledby="service-expertise"><p id="service-expertise" class="sc-expertise-title">Our expertise <span lang="zh-Hans">专业考量</span></p><dl>${notes.expertise.map(([en,zh,detail,cn])=>`<div><dt>${outlineIcon(en)}<span>${bi(en,zh)}</span></dt><dd>${bi(detail,cn)}</dd></div>`).join('')}</dl></aside>`;
  const slots = imageMap.services[serviceImageKeys[service.slug]];
  const assets = slots.categories || slots.gallery || [];
  const image = (asset, caption, size = '(max-width: 700px) 90vw, 28vw') => `<figure class="sc-image">${responsiveImage(imagePath(asset), asset.alt || imageAlt[imagePath(asset)] || `${service.title} by Abound Creation`, { sizes: size })}${caption ? `<figcaption>${bi(...caption)}</figcaption>` : ''}</figure>`;
  const sections = story.sections.map(([title,zh,layout,en,cn,items]) => {
    const header = `<header class="sc-heading"><h2>${title}</h2><p class="sc-subtitle" lang="zh-Hans">${zh}</p><p>${bi(en,cn)}</p></header>`;
    let content;
    if (layout === 'cards') content = `<div class="sc-cards">${items.map((p,i)=>`<article>${image(assets[i])}<h3>${bi(p[0],p[1])}</h3>${p[2] ? `<p>${bi(p[2],p[3])}</p>` : ''}</article>`).join('')}</div>`;
    else if (layout === 'gallery' || layout === 'photo-gallery') content = `<div class="sc-gallery">${assets.map((asset,i)=>image(asset,items[i],layout==='photo-gallery'?'(max-width: 700px) 90vw, 44vw':undefined)).join('')}</div>`;
    else if (layout === 'feature') content = `<div class="sc-feature">${image(slots.customization,null,'(max-width: 900px) 90vw, 45vw')}<ul>${items.map(p=>`<li>${bi(...p)}</li>`).join('')}</ul></div>`;
    else if (layout === 'process') content = `<ol class="sc-process">${items.map((p,i)=>`<li><span class="sc-number">0${i+1}</span><h3>${bi(...p)}</h3></li>`).join('')}</ol>`;
    else if (layout === 'materials') content = `<div class="sc-materials">${items.map(p=>`<article><h3>${bi(p[0],p[1])}</h3><p>${bi(p[2],p[3])}</p></article>`).join('')}</div>`;
    else if (layout === 'photo-types') content = `<div class="sc-photo-types">${image(slots.types,null,'(max-width: 900px) 90vw, 50vw')}<ul>${items.map(p=>`<li>${bi(...p)}</li>`).join('')}</ul></div>`;
    else content = `<ul class="sc-items">${items.map(p=>`<li><h3>${bi(...p)}</h3></li>`).join('')}</ul>`;
    const composition = layout === 'direction' || layout === 'list' ? ` sc-${layout}` : '';
    return `<section class="sc-section sc-section--${layout}"><div class="page-container${composition}">${header}${content}</div></section>`;
  }).join('');
  const closing = cta().replace('<section class="closing-cta">', '<section class="closing-cta"><div class="page-container">').replace('</section>', '</div></section>');
  return `${nav()}<main id="top" tabindex="-1" class="inner-page service-detail-page service-concise sc-page-${service.slug}"><section class="service-intro"><div class="page-container service-detail-split"><div class="service-detail-text"><h1>${headings[service.slug][0]}</h1><p class="sc-hero-zh" lang="zh-Hans">${headings[service.slug][1]}</p><p class="sc-hero-copy">${bi(...story.intro)}</p>${expertise}<a class="button button-dark" href="https://wa.me/60196609102" target="_blank" rel="noreferrer">WhatsApp us ${arrow}</a>${project ? `<a class="text-link sc-project-link" href="/portfolio/${project.slug}">See our ${project.categoryLabel.toLowerCase().replace(/s$/, '')} work ${arrow}</a>` : ''}</div><figure class="service-detail-image">${responsiveImage(imagePath(slots.hero),service.alt,{sizes:'(max-width: 900px) 90vw, 45vw',loading:'eager',priority:'high'})}</figure></div></section>${sections}${closing}</main>${footer()}`;
}
