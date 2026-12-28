import aiWorksRaw from './aiWorks.generated.json';

export type CategoryId =
  | 'all'
  | 'illustration'
  | 'ai-film'
  | 'motion-ui'
  | 'branding'
  | 'typography'
  | 'visual-design'
  | 'editorial';

export interface CategoryItem {
  id: CategoryId;
  label: string;
  labelZh: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  titleZh: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  client: string;
  duration?: string;
  image: string;
  video?: string;
  gallery?: string[];
  fit?: 'cover' | 'contain';
  accentLabel: string;
  description: string;
  outcome: string;
  tools: string[];
  tags: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  roleEn?: string;
  org: string;
  orgEn?: string;
  description: string;
  certificateImage?: string;
}

export const PROFILE = {
  name: 'CHEN',
  fullName: '陈日涛 / Ritao Chen',
  roleEn: 'Designer & AI Visual Creator',
  roleZh: '设计师 · AI 影像创作',
  location: 'Milan / Shanghai / Remote',
  availability: 'Available for select projects · 2026',
  email: 'chenritao0902@gmail.com',
  backgroundZh:
    '你好，我是陈日涛（CHEN），目前在米兰理工大学读设计学本科。平时很喜欢折腾各种新的 AI 生图、生视频模型（Midjourney、ComfyUI、PixVerse、Genmo、X-tasy 都会混着用），摸清楚每个模型的脾气后再反复调提示词、筛素材，把脑洞真的做成完整作品。到现在已经独立做出来 3 部完整的 AI 短剧剧集，从角色/道具设定、关键帧、图生视频、内嵌 UI 动效到最后剪辑出片都自己走了一遍。设计底子也比较扎实，做过不少品牌、海报、插画和 50 多件字体设计，拿过 2024 米兰设计周字体设计全国三等奖，也参与过清华美院的元宇宙科普项目。英语托福 100（C1），平时看海外内容和远程沟通都很顺手，工作日都可以实习。',
  backgroundEn:
    'Hi, I am Ritao Chen (CHEN), an undergraduate design student at Politecnico di Milano. I enjoy testing new AI image and video models (Midjourney, ComfyUI, PixVerse, Genmo, X-tasy), figuring out how each one behaves, iterating on prompts, and turning ideas into finished work. So far I have produced 3 complete AI short-drama series end to end—covering character/prop assets, keyframes, image-to-video generation, in-scene UI motion, and final cuts. With a strong visual design background across branding, posters, illustration, and 50+ type designs, I won the National 3rd Prize in Typography at Milan Design Week 2024 and contributed to a metaverse project at Tsinghua University. Fluent in English (TOEFL iBT 100 / CEFR C1), comfortable with remote collaboration, and available on weekdays.',
  tagline:
    '专注视觉设计、动态界面与 AI 影像叙事。将传统平面构图、电影光影与生成式工作流结合，创造克制而有记忆点的视觉作品。',
  statement:
    '我习惯用建筑般的秩序组织信息，用电影般的克制讲述情绪。无论是品牌视觉系统还是 AI 生成短片，作品本身始终是唯一主角。',
  subStatement:
    '目前专注于探索 AI 视频工作流（分镜、角色一致性、影调控制）与极简网页/平面设计的结合，协助品牌与独立团队完成从概念视觉到成片交付的全流程创作。',
  stats: [
    { number: '100', label: 'Selected Works' },
    { number: '53', label: 'Type Design Works' },
    { number: '06', label: 'Illustration Series' },
  ],
  socials: [
    { label: 'Behance', href: '#contact' },
    { label: 'Instagram', href: '#contact' },
    { label: 'Xiaohongshu', href: '#contact' },
    { label: 'X / Twitter', href: '#contact' },
  ],
};

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All', labelZh: '全部作品' },
  { id: 'illustration', label: 'Illustration', labelZh: '插画' },
  { id: 'branding', label: 'Branding', labelZh: '品牌与包装' },
  { id: 'typography', label: 'Typography', labelZh: '字体设计' },
  { id: 'editorial', label: 'Posters & Editorial', labelZh: '海报与版式' },
  { id: 'ai-film', label: 'AI Film', labelZh: 'AI 影像' },
  { id: 'motion-ui', label: 'Motion & UI', labelZh: '动态与界面' },
  { id: 'visual-design', label: 'Visual Design', labelZh: '视觉与资产' },
];

interface RawAiWork {
  id: string;
  title: string;
  titleZh: string;
  category: Exclude<CategoryId, 'all'>;
  year: string;
  image: string;
  pages: number;
  gallery?: string[];
  width: number;
  height: number;
  sizeMB: number;
  sourceName: string;
}

const CATEGORY_LABEL_MAP: Record<Exclude<CategoryId, 'all'>, string> = {
  illustration: 'Illustration',
  'ai-film': 'AI Film',
  'motion-ui': 'Motion & UI',
  branding: 'Branding',
  typography: 'Typography',
  'visual-design': 'Visual Design',
  editorial: 'Editorial',
};

const ACCENT_LABEL_MAP: Record<Exclude<CategoryId, 'all'>, string> = {
  illustration: 'Illus',
  'ai-film': 'AI Film',
  'motion-ui': 'Motion',
  branding: 'Brand',
  typography: 'Type',
  'visual-design': 'Visual',
  editorial: 'Editorial',
};

const AI_ILLUSTRATOR_PROJECTS: ProjectItem[] = (aiWorksRaw as RawAiWork[]).map(
  (w, i) => {
    const seq = String(15 + i).padStart(2, '0');
    const pageInfo = w.pages > 1 ? `共 ${w.pages} 页画板，` : '';
    return {
      id: w.id,
      index: seq,
      title: w.title,
      titleZh: w.titleZh,
      category: w.category,
      categoryLabel: CATEGORY_LABEL_MAP[w.category],
      year: w.year,
      role: w.category === 'typography' ? 'Type Designer' : 'Graphic & Brand Designer',
      client: w.titleZh.includes('POLIMI') ? 'Politecnico di Milano' : 'Personal / Archive',
      image: w.image,
      gallery: w.gallery,
      fit: 'contain',
      accentLabel: ACCENT_LABEL_MAP[w.category],
      description: `源自本地 Adobe Illustrator 工程文件（${w.sourceName}，${pageInfo}${w.sizeMB} MB）。当前展示首页高清预览图，原源文件完整保留在本地。`,
      outcome:
        w.pages > 1
          ? `包含 ${w.pages} 个完整设计画板，适合进一步展开为案例详情页。`
          : '矢量源文件可无损缩放应用于印刷、品牌与数字界面。',
      tools: ['Adobe Illustrator', 'Vector Design'],
      tags: [CATEGORY_LABEL_MAP[w.category], 'Illustrator', '矢量'],
    };
  }
);

/**
 * 所有收录作品均已核查，包含 14 件视觉/视频作品 + 70 件个人 Adobe Illustrator 工程预览。
 */
const CORE_PROJECTS: ProjectItem[] = [
  {
    id: 'graphic-dragon-2024',
    index: 'P01',
    title: 'Year of the Dragon — Poster Series',
    titleZh: '2024 龙年新春 · 海报系列',
    category: 'editorial',
    categoryLabel: 'Posters & Editorial',
    year: '2024',
    role: 'Poster & Typography',
    client: 'Holiday Series',
    image: '/works/graphic/dragon-01.jpg',
    gallery: [
      '/works/graphic/dragon-01.jpg',
      '/works/graphic/dragon-02.jpg',
      '/works/graphic/dragon-03.jpg',
      '/works/graphic/dragon-04.jpg',
      '/works/graphic/dragon-05.jpg',
      '/works/graphic/dragon-06.jpg',
    ],
    fit: 'contain',
    accentLabel: 'Poster',
    description: '',
    outcome: '',
    tools: ['Illustrator', 'Poster Design'],
    tags: ['海报', '龙年', '字体'],
  },
  {
    id: 'type-geo-experiment',
    index: 'T01',
    title: 'Geometric Shape Typography',
    titleZh: '几何构成 · 图形字体实验',
    category: 'typography',
    categoryLabel: 'Typography',
    year: '2025',
    role: 'Experimental Type',
    client: 'Personal Study',
    image: '/works/graphic/geo-type-01.png',
    gallery: [
      '/works/graphic/geo-type-01.png',
      '/works/graphic/geo-type-02.png',
    ],
    fit: 'contain',
    accentLabel: 'Type',
    description: '',
    outcome: '',
    tools: ['Processing', 'Experimental Type'],
    tags: ['几何', '字体实验', '生成艺术'],
  },
  {
    id: 'graphic-beats-series',
    index: 'G01',
    title: 'BEATS — Brand Brochure',
    titleZh: 'BEATS 耳机 · 折页视觉全套',
    category: 'branding',
    categoryLabel: 'Branding',
    year: '2024',
    role: 'Brand & Layout Design',
    client: 'BEATS Concept',
    image: '/works/graphic/beats-01.jpg',
    gallery: [
      '/works/graphic/beats-01.jpg',
      '/works/graphic/beats-02.jpg',
      '/works/graphic/beats-03.jpg',
      '/works/graphic/beats-04.jpg',
      '/works/graphic/beats-05.jpg',
      '/works/graphic/beats-06.jpg',
    ],
    fit: 'contain',
    accentLabel: 'Brand',
    description: '',
    outcome: '',
    tools: ['Layout', 'Brand Design'],
    tags: ['BEATS', '折页', '品牌视觉'],
  },
  {
    id: 'graphic-kajia-catalog',
    index: 'G02',
    title: 'KAJIA — Furniture Catalog',
    titleZh: 'KAJIA · 极简家居画册',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2024',
    role: 'Editorial Design',
    client: 'KAJIA Concept',
    image: '/works/graphic/kajia-01.jpg',
    gallery: [
      '/works/graphic/kajia-01.jpg',
      '/works/graphic/kajia-02.jpg',
      '/works/graphic/kajia-03.jpg',
    ],
    fit: 'contain',
    accentLabel: 'Editorial',
    description: '',
    outcome: '',
    tools: ['InDesign', 'Grid System'],
    tags: ['画册', '家居', '极简'],
  },
  {
    id: 'graphic-poster-photo-exh',
    index: 'G03',
    title: 'In Between — Photo Exhibition',
    titleZh: '艺术摄影展 · 于此之间',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2023',
    role: 'Poster & Typography',
    client: 'Aura Art Space',
    image: '/works/graphic/poster-photo-exhibition.jpg',
    gallery: [
      '/works/graphic/poster-photo-exhibition.jpg',
      '/works/graphic/poster-photo-exhibition-02.jpg',
      '/works/graphic/poster-photo-exhibition-03.jpg',
    ],
    fit: 'contain',
    accentLabel: 'Editorial',
    description: '',
    outcome: '',
    tools: ['Typography', 'Poster Design'],
    tags: ['海报', '展览', '排版'],
  },
  {
    id: 'graphic-book-emotion',
    index: 'G04',
    title: 'Value Your Emotions — Book Cover',
    titleZh: '把你的情绪变得有价值 · 书籍封面',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2024',
    role: 'Book Cover Design',
    client: 'Publication Concept',
    image: '/works/graphic/book-emotion.jpg',
    fit: 'contain',
    accentLabel: 'Editorial',
    description: '',
    outcome: '',
    tools: ['Editorial', 'Typography'],
    tags: ['书籍封面', '排版'],
  },
  {
    id: 'graphic-book-maya',
    index: 'G04',
    title: 'Lost Civilization — Book Cover',
    titleZh: '石像·神庙与失落的文明 · 书籍封面',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2024',
    role: 'Book Cover Design',
    client: 'Publication Concept',
    image: '/works/graphic/book-maya.jpg',
    fit: 'contain',
    accentLabel: 'Editorial',
    description: '',
    outcome: '',
    tools: ['Editorial', 'Typography'],
    tags: ['书籍封面', '排版'],
  },
  {
    id: 'graphic-poster-ceramic',
    index: 'G05',
    title: 'Ceramic Art Exhibition',
    titleZh: '瓷韵天成 · 陶瓷艺术展海报',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2022',
    role: 'Poster Design',
    client: 'Shenzhen Museum Concept',
    image: '/works/graphic/poster-ceramic.jpg',
    fit: 'contain',
    accentLabel: 'Editorial',
    description: '',
    outcome: '',
    tools: ['Poster Design', 'Editorial'],
    tags: ['海报', '陶瓷', '展览'],
  },
  {
    id: 'graphic-poster-pingshan',
    index: 'G06',
    title: 'Art Salon — Pingshan',
    titleZh: '跨界与艺术 · 书话坪山沙龙海报',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2023',
    role: 'Poster & Illustration',
    client: 'Pingshan Library Concept',
    image: '/works/graphic/poster-pingshan.jpg',
    fit: 'contain',
    accentLabel: 'Editorial',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['海报', '沙龙', '插画'],
  },
  {
    id: 'graphic-ecom-sneaker',
    index: 'G07',
    title: 'Spring / Summer Sneaker Banner',
    titleZh: '春夏新款 · 球鞋电商主视觉',
    category: 'visual-design',
    categoryLabel: 'Visual Design',
    year: '2024',
    role: 'E-commerce Visual',
    client: 'Campaign Concept',
    image: '/works/graphic/ecom-sneaker.jpg',
    fit: 'contain',
    accentLabel: 'Visual',
    description: '',
    outcome: '',
    tools: ['Visual Design', 'Typography'],
    tags: ['电商', '主视觉', '海报'],
  },
  {
    id: 'illus-wahaha-banana',
    index: 'I01',
    title: 'Wahaha — Banana',
    titleZh: '娃哈哈 · 香蕉味插画海报',
    category: 'illustration',
    categoryLabel: 'Illustration',
    year: '2024',
    role: 'Illustration',
    client: 'Wahaha Series',
    image: '/works/illustration/wahaha-banana.jpg',
    fit: 'contain',
    accentLabel: 'Illus',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['插画', '娃哈哈', '香蕉味'],
  },
  {
    id: 'illus-wahaha-coconut',
    index: 'I02',
    title: 'Wahaha — Coconut',
    titleZh: '娃哈哈 · 椰子味插画海报',
    category: 'illustration',
    categoryLabel: 'Illustration',
    year: '2024',
    role: 'Illustration',
    client: 'Wahaha Series',
    image: '/works/illustration/wahaha-coconut.jpg',
    fit: 'contain',
    accentLabel: 'Illus',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['插画', '娃哈哈', '椰子味'],
  },
  {
    id: 'illus-wahaha-pineapple',
    index: 'I03',
    title: 'Wahaha — Pineapple',
    titleZh: '娃哈哈 · 菠萝味插画海报',
    category: 'illustration',
    categoryLabel: 'Illustration',
    year: '2024',
    role: 'Illustration',
    client: 'Wahaha Series',
    image: '/works/illustration/wahaha-pineapple.jpg',
    fit: 'contain',
    accentLabel: 'Illus',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['插画', '娃哈哈', '菠萝味'],
  },
  {
    id: 'illus-wahaha-apple',
    index: 'I04',
    title: 'Wahaha — Apple',
    titleZh: '娃哈哈 · 苹果味插画海报',
    category: 'illustration',
    categoryLabel: 'Illustration',
    year: '2024',
    role: 'Illustration',
    client: 'Wahaha Series',
    image: '/works/illustration/wahaha-apple.jpg',
    fit: 'contain',
    accentLabel: 'Illus',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['插画', '娃哈哈', '苹果味'],
  },
  {
    id: 'illus-wahaha-grape',
    index: 'I05',
    title: 'Wahaha — Grape',
    titleZh: '娃哈哈 · 葡萄味插画海报',
    category: 'illustration',
    categoryLabel: 'Illustration',
    year: '2024',
    role: 'Illustration',
    client: 'Wahaha Series',
    image: '/works/illustration/wahaha-grape.jpg',
    fit: 'contain',
    accentLabel: 'Illus',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['插画', '娃哈哈', '葡萄味'],
  },
  {
    id: 'illus-wahaha-orange',
    index: 'I06',
    title: 'Wahaha — Orange',
    titleZh: '娃哈哈 · 橙子味插画海报',
    category: 'illustration',
    categoryLabel: 'Illustration',
    year: '2024',
    role: 'Illustration',
    client: 'Wahaha Series',
    image: '/works/illustration/wahaha-orange.jpg',
    fit: 'contain',
    accentLabel: 'Illus',
    description: '',
    outcome: '',
    tools: ['Illustration', 'Poster Design'],
    tags: ['插画', '娃哈哈', '橙子味'],
  },
  {
    id: 'polimi-composition',
    index: '01',
    title: 'Composition Study',
    titleZh: 'POLIMI · 摄影构图与三分法网格',
    category: 'editorial',
    categoryLabel: 'Editorial',
    year: '2025',
    role: 'Photography & Layout',
    client: 'Politecnico di Milano',
    image: '/works/polimi-composition.png',
    fit: 'contain',
    accentLabel: 'POLIMI',
    description:
      '米兰理工大学（POLIMI）视觉课程构图研究作业。精选 9 幅建筑、自然与街头摄影，严格以三分法辅助网格分析视线焦点、水平线张力与空间纵深。',
    outcome: '构建了一套可用于后续 AI 分镜构图与景别控制的参考图库。',
    tools: ['Adobe Illustrator', 'Lightroom', 'Grid System'],
    tags: ['POLIMI', '摄影构图', '三分法'],
  },
  {
    id: 'ep09-drama-sfw',
    index: '02',
    title: 'Episode 09 — Clean Cut',
    titleZh: 'AI 短剧 EP09 · 剧情向无成人剪辑版',
    category: 'ai-film',
    categoryLabel: 'AI Film',
    year: '2026',
    role: 'Director & AI Workflow',
    client: 'AI Short Drama',
    duration: '02:23',
    image: '/works/poster-ep09-drama.jpg',
    video: '/works/videos/ep09-drama-sfw.mp4',
    fit: 'cover',
    accentLabel: 'AI Film',
    description:
      '完整剧情向 AI 短剧单集剪辑版本（非成人版），展现统一角色设定、走廊纵深构图、暖色壁灯氛围以及连贯的多镜头情绪衔接。',
    outcome: '验证了 AI 短剧从剧本分镜到完整成片交付的可复用流程。',
    tools: ['X-tasy', 'AI Video Pipeline', 'FFmpeg'],
    tags: ['AI 短剧', '完整成片', '剧情向'],
  },
  {
    id: 'td-tea-poster',
    index: '03',
    title: 'Tea-Community Poster',
    titleZh: '无限生成 · TouchDesigner 动态海报',
    category: 'motion-ui',
    categoryLabel: 'Motion & UI',
    year: '2023',
    role: 'Creative Coding & Motion',
    client: 'Experimental Poster',
    duration: '00:12',
    image: '/works/poster-td-poster.jpg',
    video: '/works/videos/td-tea-poster.mp4',
    fit: 'contain',
    accentLabel: 'Motion',
    description:
      '基于 TouchDesigner 实时渲染输出的动态海报实验，融合衬线英文标题、霓虹绿渐变字体与黑色高对比版式，探索生成式排版动态表现。',
    outcome: '已转码为轻量 H.264 网页预览片段，可直接在线播放。',
    tools: ['TouchDesigner', 'FFmpeg', 'Typography'],
    tags: ['动态海报', 'TouchDesigner', '生成式'],
  },
  {
    id: 'ui-app-launch',
    index: '04',
    title: 'System Launch UI',
    titleZh: '短剧内嵌 · 移动端启动页动效',
    category: 'motion-ui',
    categoryLabel: 'Motion & UI',
    year: '2026',
    role: 'UI & Motion Design',
    client: 'AI Short Drama',
    duration: '00:05',
    image: '/works/poster-ui-launch.png',
    video: '/works/videos/ui-app-launch.mp4',
    fit: 'contain',
    accentLabel: 'UI Motion',
    description:
      '为 AI 短剧剧情打造的手机端系统启动界面动效，结合王冠主视觉、霓虹蓝能量环与清晰的层级排版，直接合成进正片镜头。',
    outcome: '形成可批量替换文案与图标的短剧 UI 动效模板。',
    tools: ['UI Design', 'Motion Graphics', 'Compositing'],
    tags: ['UI 动效', '启动页', '手机界面'],
  },
  {
    id: 'ui-target-map',
    index: '05',
    title: 'Target Map UI',
    titleZh: '短剧内嵌 · 城市目标地图光点动效',
    category: 'motion-ui',
    categoryLabel: 'Motion & UI',
    year: '2026',
    role: 'UI & Motion Design',
    client: 'AI Short Drama',
    duration: '00:05',
    image: '/works/poster-ui-map.png',
    video: '/works/videos/ui-target-map.mp4',
    fit: 'contain',
    accentLabel: 'UI Motion',
    description:
      '以暗夜城市俯视图为基础设计的交互式目标定位界面动效，通过金色路径光点与弹窗特写强化剧情推进节奏。',
    outcome: '输出 5 秒无缝剧情插入镜头，提升短剧信息可视化质感。',
    tools: ['UI Design', 'Map Visualization', 'Motion'],
    tags: ['地图可视化', '动效', 'HUD'],
  },
  {
    id: 'genmo-window',
    index: '06',
    title: 'Through This Window',
    titleZh: '窗景光影 · Genmo 电影感片段',
    category: 'ai-film',
    categoryLabel: 'AI Film',
    year: '2024',
    role: 'AI Video Experiment',
    client: 'Motion Study',
    image: '/works/poster-genmo-window.jpg',
    video: '/works/videos/genmo-window.mp4',
    fit: 'cover',
    accentLabel: 'AI Film',
    description:
      '探索玻璃反射、浅景深散景灯带与缓慢推镜的 AI 视频实验片段，呈现低饱和冷灰电影影调。',
    outcome: '沉淀玻璃材质与逆光氛围的视频提示词参数。',
    tools: ['Genmo', 'Color Study', 'Prompt Engineering'],
    tags: ['光影实验', '散景', '冷灰影调'],
  },
  {
    id: 'pixverse-interior',
    index: '07',
    title: 'Interior Light Study',
    titleZh: '极简室内 · PixVerse 空间光影',
    category: 'ai-film',
    categoryLabel: 'AI Film',
    year: '2024',
    role: 'AI Video Experiment',
    client: 'Space Study',
    image: '/works/poster-pixverse-interior.jpg',
    video: '/works/videos/pixverse-interior.mp4',
    fit: 'cover',
    accentLabel: 'AI Film',
    description:
      '暖木调极简卧室空间与紫暮窗光的动态氛围测试，关注室内灯光与自然暮色的色彩过渡。',
    outcome: '作为室内空镜运镜与布光基准测试样本。',
    tools: ['PixVerse', 'Lighting Study'],
    tags: ['室内空间', '暮光', '空镜'],
  },
  {
    id: 'pixverse-portrait',
    index: '08',
    title: 'Close-Up Expression',
    titleZh: '近景神态 · PixVerse 情绪测试',
    category: 'ai-film',
    categoryLabel: 'AI Film',
    year: '2024',
    role: 'AI Video Experiment',
    client: 'Portrait Study',
    image: '/works/poster-pixverse-portrait.jpg',
    video: '/works/videos/pixverse-portrait.mp4',
    fit: 'cover',
    accentLabel: 'AI Film',
    description:
      '特写镜头下的人物眉眼微动与皮肤受光连续性测试，验证早期图生视频模型在特写情绪表达上的稳定性。',
    outcome: '为后续更复杂的角色近景对白镜头积累对比参考。',
    tools: ['PixVerse', 'Portrait Lighting'],
    tags: ['人像特写', '微表情', '光影'],
  },
  {
    id: 'character-lu-tao',
    index: '09',
    title: 'Character Sheet — Lu Tao',
    titleZh: 'AI 短剧男主三视图与表情设定',
    category: 'visual-design',
    categoryLabel: 'Visual Design',
    year: '2026',
    role: 'Character & AI Direction',
    client: 'AI Short Drama',
    image: '/works/character-lu-tao.png',
    fit: 'contain',
    accentLabel: 'Character',
    description:
      '为 AI 短剧角色建立的一致性设定板，包含正/侧/背全身三视图、侧脸特写、多情绪表情参考与面料细节放大，用于锁定跨镜头角色稳定性。',
    outcome: '直接支撑多镜头批量生成中的服装、五官与光影一致性。',
    tools: ['X-tasy', 'AI Character Design', 'Workflow'],
    tags: ['角色一致性', '三视图', '设定板'],
  },
  {
    id: 'character-chen-shiyi',
    index: '10',
    title: 'Character Sheet — Chen Shiyi',
    titleZh: 'AI 短剧女主三视图与神态设定',
    category: 'visual-design',
    categoryLabel: 'Visual Design',
    year: '2026',
    role: 'Character & AI Direction',
    client: 'AI Short Drama',
    image: '/works/character-chen-shiyi.png',
    fit: 'contain',
    accentLabel: 'Character',
    description:
      'AI 短剧女主角视觉资产设定板，系统定义发型轮廓、丝绸服化道比例与细腻微表情（慵懒含笑、微怔、嗔怪），确保表演情绪连贯。',
    outcome: '作为核心参考图接入分镜抽卡与图生视频工作流。',
    tools: ['X-tasy', 'AI Character Design', 'Art Direction'],
    tags: ['角色资产', '微表情', '设定板'],
  },
  {
    id: 'prop-golden-crown',
    index: '11',
    title: 'Golden Crown Prop',
    titleZh: '曜金王冠 · 概念道具视觉',
    category: 'visual-design',
    categoryLabel: 'Visual Design',
    year: '2026',
    role: 'AI Visual Concept',
    client: 'X-tasy Studio',
    image: '/works/prop-golden-crown.png',
    fit: 'cover',
    accentLabel: 'Prop Art',
    description:
      '暗背景高对比概念道具渲染，通过暖金金属高光与冷蓝能量光环的冷暖碰撞，强化戏剧符号感与视觉冲击力。',
    outcome: '用于短剧启动页与核心 UI 动效主视觉图标。',
    tools: ['X-tasy', 'Lighting Study', 'Concept Art'],
    tags: ['道具概念', '冷暖光影', '暗调'],
  },
  {
    id: 'study-silk-drapery',
    index: '12',
    title: 'Silk Drapery Study',
    titleZh: '丝绸褶皱与织物材质研究',
    category: 'visual-design',
    categoryLabel: 'Visual Design',
    year: '2026',
    role: 'Material & Color Study',
    client: 'X-tasy Studio',
    image: '/works/study-silk-drapery.png',
    fit: 'contain',
    accentLabel: 'Material',
    description:
      '以纯净白底呈现象牙白丝绸与深灰靠枕的柔和褶皱与高光过渡，用于统一室内场景中的布艺资产与低饱和色彩基调。',
    outcome: '沉淀高一致性室内软装与织物参考素材。',
    tools: ['X-tasy', 'Material Study', 'Color Grading'],
    tags: ['材质研究', '极简', '白底'],
  },
  {
    id: 'scene-morning-light',
    index: '13',
    title: 'Morning Light Frame',
    titleZh: '晨光床头 · 场景道具静帧',
    category: 'ai-film',
    categoryLabel: 'AI Film',
    year: '2026',
    role: 'Scene & Lighting Design',
    client: 'AI Short Drama',
    image: '/works/scene-morning-light.png',
    fit: 'cover',
    accentLabel: 'Still Frame',
    description:
      '室内叙事道具空镜静帧，借由斜射窗格晨光、暖色床头壁灯与深胡桃木桌面反射营造安静而富有张力的电影开场氛围。',
    outcome: '作为剧情转场关键空镜与影调基准帧。',
    tools: ['X-tasy', 'Scene Design', 'Cinematic Lighting'],
    tags: ['电影空镜', '光影', '叙事'],
  },
  {
    id: 'ai-3d-kyoho',
    index: '14',
    title: 'Kyoho Grape Macro',
    titleZh: '巨峰葡萄 · Midjourney 微距质感实验',
    category: 'visual-design',
    categoryLabel: 'Visual Design',
    year: '2024',
    role: 'AI Visual Experiment',
    client: 'Course Material',
    image: '/works/ai-3d-kyoho.png',
    fit: 'cover',
    accentLabel: 'AI Visual',
    description:
      '高饱和微距果蔬材质实验，聚焦水珠折射、果皮磨砂感与玻璃器皿边缘高光控制，用于课程包装视觉前期探索。',
    outcome: '验证了生成式视觉在电商与包装概念提案阶段的效率。',
    tools: ['Midjourney', 'Material Prompt'],
    tags: ['微距', '材质', 'Midjourney'],
  },
];

export const PROJECTS: ProjectItem[] = [
  ...CORE_PROJECTS,
  ...AI_ILLUSTRATOR_PROJECTS,
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: '独立设计师 & AI 影像创作者',
    roleEn: 'Independent Designer & AI Visual Creator',
    org: 'CHEN Studio (Freelance)',
    orgEn: 'CHEN Studio (Freelance)',
    description:
      '独立做出来了 3 部完整的 AI 短剧剧集。平时会长期试玩各种新的 AI 生图、生视频模型，自己拆解分镜、做角色/道具设定图和关键帧、反复调提示词抽卡筛选、做视频生成和内嵌 UI 动效，最后剪辑转码出片。同时也会接品牌全案、海报版式和插画项目。',
  },
  {
    period: '2024.07',
    role: '《数字星空下的创新科普》项目组员 · 元宇宙人才区块计划',
    roleEn: 'Project Member — Metaverse Talents Block Project',
    org: '清华大学美术学院艺术科技创新基地（编号 YKTB2024139）',
    orgEn: 'Tsinghua University Art & Technology Innozone (ID: YKTB2024139)',
    description:
      '跟着团队一起完成了《数字星空下的创新科普》相关内容和视觉制作。',
    certificateImage: '/works/certificates/tsinghua-metaverse-2024.jpg',
  },
];

export const AWARDS: ExperienceItem[] = [
  {
    period: '2024.06',
    role: '米兰设计周 · 字体设计 全国三等奖（《画栋》）',
    roleEn: 'Milan Design Week — Typography, National 3rd Prize',
    org: '中国高校设计学科师生优秀作品展',
    orgEn: 'China Collegiate Design Exhibition',
    description:
      '《画栋——字体设计》拿到全国决赛三等奖（非命题赛场 · 图片类）。',
    certificateImage: '/works/certificates/milan-design-week-2024.jpg',
  },
];

export const EDUCATION: ExperienceItem[] = [
  {
    period: '2025 — Present',
    role: '设计学 · 本科（Politecnico di Milano）',
    roleEn: 'B.Sc. in Design (Politecnico di Milano)',
    org: '米兰理工大学（POLIMI）',
    orgEn: 'Politecnico di Milano (POLIMI)',
    description:
      '在米兰读设计本科，平时练得最多的是构图、图形转译、视觉叙事和配色判断。',
  },
];

export const LANGUAGES: ExperienceItem[] = [
  {
    period: '2026.05',
    role: 'TOEFL iBT — 100 / 120（5.0 / 6 · CEFR C1）',
    roleEn: 'TOEFL iBT — 100 / 120 (5.0 / 6 · CEFR C1)',
    org: '',
    orgEn: '',
    description: '',
    certificateImage: '/works/certificates/toefl-c1-redacted.jpg',
  },
  {
    period: 'Native',
    role: '中文（母语）',
    roleEn: 'Chinese (Native)',
    org: '母语水平',
    orgEn: 'Native proficiency',
    description: '',
  },
];

export const CAPABILITIES = [
  {
    title: 'AI 模型与内容制作',
    items: [
      '独立做完 3 部完整 AI 短剧剧集',
      '新模型实测、提示词迭代与抽卡筛选',
      '角色 / 场景 / 道具一致性把控',
      'Midjourney / ComfyUI / X-tasy',
      'PixVerse / Genmo / 图生视频',
    ],
  },
  {
    title: '审美与视觉设计',
    items: [
      '构图、色彩与光影影调判断',
      '品牌全案、海报、画册与插画',
      '原创字体设计（52+ 件作品）',
      '短剧内嵌 UI 与动态海报设计',
      '海外参考复现、改编与再创作',
    ],
  },
  {
    title: '工具与协作',
    items: [
      'Illustrator / Photoshop / Lightroom',
      'TouchDesigner / Processing',
      'FFmpeg 剪辑转码与抽帧验收',
      '英文阅读与远程协作（TOEFL 100）',
      '工作日均可实习，上手快、爱自学',
    ],
  },
];
