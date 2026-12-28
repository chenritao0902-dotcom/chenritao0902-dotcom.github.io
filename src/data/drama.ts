import dramaAssetsRaw from './dramaAssets.generated.json';
import type { ProjectItem } from './portfolio';

export type DramaSeriesId = 'all' | 'goddess' | 'qiaoniang' | 'apocalypse';

export type DramaSubDirId =
  | 'all'
  | 'asset-sheets'
  | 'keyframes'
  | 'ui-motion'
  | 'episodes';

export interface DramaSeriesMeta {
  id: DramaSeriesId;
  label: string;
  labelEn: string;
}

export interface DramaSubDir {
  id: DramaSubDirId;
  label: string;
  labelEn: string;
  desc: string;
}

export interface DramaEntry extends ProjectItem {
  series: Exclude<DramaSeriesId, 'all'>;
  subDir: Exclude<DramaSubDirId, 'all'>;
  folderCode: string;
}

export const DRAMA_SERIES: DramaSeriesMeta[] = [
  { id: 'all', label: '全部剧集', labelEn: 'All Series' },
  { id: 'goddess', label: '女神攻略系统', labelEn: 'Goddess System' },
  { id: 'qiaoniang', label: '巧娘', labelEn: 'Qiaoniang' },
  {
    id: 'apocalypse',
    label: '末日来袭我和我的18岁女室友',
    labelEn: 'Apocalypse Roommate',
  },
];

export const DRAMA_SUBDIRS: DramaSubDir[] = [
  {
    id: 'all',
    label: '全部',
    labelEn: 'All',
    desc: '按剧集与次目录（资产图、关键帧、界面动效、剧情成片）浏览全部经核查的非成人 AI 短剧内容。',
  },
  {
    id: 'asset-sheets',
    label: '资产图',
    labelEn: 'Asset Sheets',
    desc: '角色三视图、服装/负伤变体、道具设定与手机 UI 道具图，用于锁定跨镜头一致性。',
  },
  {
    id: 'keyframes',
    label: '关键帧',
    labelEn: 'Keyframes',
    desc: '正片关键剧情帧与光影空镜基准帧，呈现景别构图、人物调度与冷暖色调控制。',
  },
  {
    id: 'ui-motion',
    label: '界面与动效',
    labelEn: 'UI & Motion',
    desc: '为短剧剧情定制并合成进正片的移动端系统 UI 界面与 5 秒动效镜头。',
  },
  {
    id: 'episodes',
    label: '剧情成片',
    labelEn: 'Episodes',
    desc: '非成人剧情向完整剪辑成片，验证从分镜设定到成片交付的全流程工作流。',
  },
];

const CORE_DRAMA_ENTRIES: DramaEntry[] = [
  {
    id: 'drama-asset-lu-tao',
    index: 'A01',
    series: 'goddess',
    subDir: 'asset-sheets',
    folderCode: '女神攻略系统 / CHAR',
    title: 'Lu Tao — Turnaround Sheet',
    titleZh: '男主 · 陆涛三视图与表情设定板',
    category: 'visual-design',
    categoryLabel: '资产图 · 角色',
    year: '2026',
    role: 'Character & AI Direction',
    client: 'AI Short Drama',
    image: '/works/character-lu-tao.png',
    fit: 'contain',
    accentLabel: '资产图',
    description:
      '包含正/侧/背全身三视图、侧脸特写、多情绪表情参考与面料细节放大，用于锁死跨镜头人物五官、发型与服装一致性。',
    outcome: '作为核心角色参考图贯穿多集批量抽卡与视频生成流程。',
    tools: ['X-tasy', 'Character Sheet', 'Consistency'],
    tags: ['女神攻略系统', '资产图', '三视图'],
  },
  {
    id: 'drama-asset-chen-shiyi',
    index: 'A02',
    series: 'goddess',
    subDir: 'asset-sheets',
    folderCode: '女神攻略系统 / CHAR',
    title: 'Chen Shiyi — Turnaround Sheet',
    titleZh: '女主 · 陈诗怡三视图与神态设定板',
    category: 'visual-design',
    categoryLabel: '资产图 · 角色',
    year: '2026',
    role: 'Character & AI Direction',
    client: 'AI Short Drama',
    image: '/works/character-chen-shiyi.png',
    fit: 'contain',
    accentLabel: '资产图',
    description:
      '定义女主发型轮廓、丝绸服化道比例及细腻微表情（慵懒含笑、微怔、嗔怪），确保近景表演情绪连贯稳定。',
    outcome: '显著降低多镜头抽卡重绘率与面部漂移。',
    tools: ['X-tasy', 'Character Sheet', 'Art Direction'],
    tags: ['女神攻略系统', '资产图', '微表情'],
  },
  {
    id: 'drama-asset-crown',
    index: 'A03',
    series: 'goddess',
    subDir: 'asset-sheets',
    folderCode: '女神攻略系统 / PROP',
    title: 'Golden Crown — Key Prop',
    titleZh: '核心道具 · 曜金王冠概念图',
    category: 'visual-design',
    categoryLabel: '资产图 · 道具',
    year: '2026',
    role: 'Prop Concept Art',
    client: 'AI Short Drama',
    image: '/works/prop-golden-crown.png',
    fit: 'cover',
    accentLabel: '资产图',
    description:
      '暗背景高对比概念道具图，以暖金高光与冷蓝能量光环强化剧集标志性符号，同时复用于手机启动页 UI。',
    outcome: '形成剧集统一的视觉符号资产。',
    tools: ['X-tasy', 'Concept Art', 'Lighting'],
    tags: ['女神攻略系统', '资产图', '道具'],
  },
  {
    id: 'drama-asset-silk',
    index: 'A04',
    series: 'goddess',
    subDir: 'asset-sheets',
    folderCode: '女神攻略系统 / MAT',
    title: 'Silk Drapery — Material Ref',
    titleZh: '材质参考 · 丝绸褶皱与床品软装',
    category: 'visual-design',
    categoryLabel: '资产图 · 材质',
    year: '2026',
    role: 'Material & Color Study',
    client: 'AI Short Drama',
    image: '/works/study-silk-drapery.png',
    fit: 'contain',
    accentLabel: '资产图',
    description:
      '白底低饱和度丝绸织物与靠枕材质研究，用于统一室内戏场景的布艺质感与高光过渡。',
    outcome: '确保不同室内镜头之间的面料质感与色温一致。',
    tools: ['X-tasy', 'Material Study', 'Color Palette'],
    tags: ['女神攻略系统', '资产图', '材质'],
  },
  {
    id: 'drama-kf-morning',
    index: 'K01',
    series: 'goddess',
    subDir: 'keyframes',
    folderCode: '女神攻略系统 / ENV',
    title: 'KF01 — Morning Light Desk',
    titleZh: '关键帧 01 · 晨光床头叙事空镜',
    category: 'ai-film',
    categoryLabel: '关键帧 · 空镜',
    year: '2026',
    role: 'Scene & Lighting Design',
    client: 'AI Short Drama',
    image: '/works/scene-morning-light.png',
    fit: 'cover',
    accentLabel: '关键帧',
    description:
      '斜射窗格晨光与暖色床头壁灯形成柔和冷暖对比，用于开场/转场情绪铺垫与道具特写镜头基准帧。',
    outcome: '确立全剧室内晨景戏份的光影基准。',
    tools: ['X-tasy', 'Lighting Reference', 'Scene'],
    tags: ['女神攻略系统', '关键帧', '空镜'],
  },
  {
    id: 'drama-kf-corridor',
    index: 'K02',
    series: 'goddess',
    subDir: 'keyframes',
    folderCode: '女神攻略系统 / EP09',
    title: 'KF02 — Corridor Two-Shot',
    titleZh: '关键帧 02 · 走廊双人对峙景别',
    category: 'ai-film',
    categoryLabel: '关键帧 · 剧情',
    year: '2026',
    role: 'Framing & Continuity',
    client: 'AI Short Drama EP09',
    image: '/works/drama/ep09-kf-01.jpg',
    fit: 'cover',
    accentLabel: '关键帧',
    description:
      '利用建筑走廊透视引导线与两侧暖色壁灯，在双人全景中建立清晰的视线关系与角色情绪张力。',
    outcome: '来自 EP09 无成人版正片抽帧验收。',
    tools: ['X-tasy', 'Storyboard', 'Framing'],
    tags: ['女神攻略系统', '关键帧', 'EP09'],
  },
  {
    id: 'drama-kf-office',
    index: 'K03',
    series: 'goddess',
    subDir: 'keyframes',
    folderCode: '女神攻略系统 / EP09',
    title: 'KF03 — Office Contract Scene',
    titleZh: '关键帧 03 · 日光办公桌对手戏',
    category: 'ai-film',
    categoryLabel: '关键帧 · 剧情',
    year: '2026',
    role: 'Framing & Lighting',
    client: 'AI Short Drama EP09',
    image: '/works/drama/ep09-kf-02.jpg',
    fit: 'cover',
    accentLabel: '关键帧',
    description:
      '百叶窗自然光、桌面台灯与城市天际线三层空间景深，结合人物推眼镜与递交合同的动作定格。',
    outcome: '精准呈现复杂双人互动与道具手部细节。',
    tools: ['X-tasy', 'Keyframing', 'Composition'],
    tags: ['女神攻略系统', '关键帧', 'EP09'],
  },
  {
    id: 'drama-kf-sunset',
    index: 'K04',
    series: 'goddess',
    subDir: 'keyframes',
    folderCode: '女神攻略系统 / EP09',
    title: 'KF04 — Golden Hour Arrival',
    titleZh: '关键帧 04 · 落日幕墙外景调度',
    category: 'ai-film',
    categoryLabel: '关键帧 · 外景',
    year: '2026',
    role: 'Scene & Color Script',
    client: 'AI Short Drama EP09',
    image: '/works/drama/ep09-kf-03.jpg',
    fit: 'cover',
    accentLabel: '关键帧',
    description:
      '黄金时刻逆光晚霞与玻璃幕墙反射结合，完成黑色车身、人物高低站位与叙事道具的电影感构图。',
    outcome: '强化剧集结尾段落的情绪高潮与画面层次。',
    tools: ['X-tasy', 'Color Script', 'Exterior'],
    tags: ['女神攻略系统', '关键帧', '外景'],
  },
  {
    id: 'drama-ui-launch',
    index: 'U01',
    series: 'goddess',
    subDir: 'ui-motion',
    folderCode: '女神攻略系统 / UI_05S',
    title: 'System Launch Screen',
    titleZh: '内嵌界面 · 移动端启动页 5s 动效',
    category: 'motion-ui',
    categoryLabel: '界面与动效',
    year: '2026',
    role: 'UI & Motion Design',
    client: 'AI Short Drama EP03',
    duration: '00:05',
    image: '/works/poster-ui-launch.png',
    video: '/works/videos/ui-app-launch.mp4',
    fit: 'contain',
    accentLabel: '动效',
    description:
      '结合曜金王冠道具资产打造的手机系统启动动效镜头，直接嵌入正片剧情推进节点。',
    outcome: '输出 5 秒无缝合成视频片段，支持线上直接播放预览。',
    tools: ['UI Design', 'Motion Graphics', 'Compositing'],
    tags: ['女神攻略系统', '界面动效', '5s'],
  },
  {
    id: 'drama-ui-map',
    index: 'U02',
    series: 'goddess',
    subDir: 'ui-motion',
    folderCode: '女神攻略系统 / UI_05S',
    title: 'Target Map HUD',
    titleZh: '内嵌界面 · 城市目标地图光点动效',
    category: 'motion-ui',
    categoryLabel: '界面与动效',
    year: '2026',
    role: 'UI & Motion Design',
    client: 'AI Short Drama EP03',
    duration: '00:05',
    image: '/works/poster-ui-map.png',
    video: '/works/videos/ui-target-map.mp4',
    fit: 'contain',
    accentLabel: '动效',
    description:
      '暗夜城市俯视路径光点与目标定位弹窗动效，以清晰的信息可视化手法衔接场景转场。',
    outcome: '提升短剧整体视觉精致度与世界观统一感。',
    tools: ['UI Design', 'HUD Motion', 'Compositing'],
    tags: ['女神攻略系统', '界面动效', 'HUD'],
  },
  {
    id: 'drama-ep09-full',
    index: 'E09',
    series: 'goddess',
    subDir: 'episodes',
    folderCode: '女神攻略系统 / EP09',
    title: 'Episode 09 — Clean Cut',
    titleZh: 'EP09 · 剧情向无成人剪辑版成片',
    category: 'ai-film',
    categoryLabel: '剧情成片',
    year: '2026',
    role: 'Director & AI Workflow',
    client: 'AI Short Drama',
    duration: '02:23',
    image: '/works/poster-ep09-drama.jpg',
    video: '/works/videos/ep09-drama-sfw.mp4',
    fit: 'cover',
    accentLabel: '成片',
    description:
      '完整剧情向 AI 短剧单集剪辑版本（143 秒非成人版），展现统一角色、场景调度、节奏剪辑与转码交付流程。',
    outcome: '验证 AI 短剧从资产设定到单集交付的工业化管线。',
    tools: ['X-tasy', 'AI Video Pipeline', 'FFmpeg'],
    tags: ['女神攻略系统', '剧情成片', 'EP09'],
  },
];

export const DRAMA_ENTRIES: DramaEntry[] = [
  ...CORE_DRAMA_ENTRIES,
  ...(dramaAssetsRaw as DramaEntry[]),
];
