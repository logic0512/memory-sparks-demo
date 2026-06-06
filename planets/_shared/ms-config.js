/**
 * Memory Sparks · 8 颗星配置
 * 故事 + 配色全部来自官方设计系统 design-system.html，禁止编造
 */
window.MS_PLANETS = {
  beizi: {
    orbit: '01',
    name: '被子星',
    keyword: '悲伤',
    accent: '#5a88b0',
    story: '被子星上到处都是被子。每户人家门前，都挂着一张自己的被子。<br><br>每当有人伤心难过，被子就会慢慢变湿。人们把被子晾在门口，让阳光和风一点点带走水分——等被子重新变干，伤心也不会一直留在身体里了。',
    emptyHint: '把这件事挂出来晾晒',
    addTitle: '挂出来晾晒',
    img: '../../assets/planets/beizi.png',
    video: '../../assets/planets/videos/beizi.webm',  // 介绍卡圆球用抠像视频（无声循环）
    // 声音设计（§0.6）：三层
    //   背景层 = 温柔暖风（午后晾晒）
    //   hang   = 挂被子那一刻一记（衣物落下）
    //   drip   = 单颗水滴，被子湿→晾干期间「渐疏」播放（由 index.html 按晾干时间线排）
    sound: {
      src: '../../assets/sounds/beizi-ambience.flac',
      volume: 0.32, fadeIn: 2.6, fadeOut: 1.0, xfade: 3.0,
      oneShots: {
        hang: { src: '../../assets/sounds/beizi-hang.mp3', volume: 0.5 },
        // 单颗水滴：每颗水珠「落地」那一下触发一记（由 index.html 挂在下落动画上）
        drip: { src: '../../assets/sounds/beizi-drip.mp3', volume: 0.4 },
      },
      // 「添加」由挂被子声代表，跳过合成反馈；删除/更新仍给极轻合成音
    },
    palette: {
      bg:     'rgba(255,255,255,0.58)',
      border: 'rgba(90,136,176,0.22)',
      text:   'rgba(30,55,80,0.92)',
      mute:   'rgba(30,55,80,0.55)',
      shadow: 'rgba(42,80,120,0.16)',
      fabBg:  'rgba(255,255,255,0.7)',
      fabBorder: 'rgba(90,136,176,0.48)',
      fabIcon: 'rgba(30,55,80,0.85)',
    },
  },
  hiking: {
    orbit: '02',
    name: '行星',
    keyword: 'hike',
    accent: '#b4dc82',
    story: '行星上充满了不断延伸的山脊、森林、溪流和小径。这里的人没有任何交通工具，也没有固定的住处。<br><br>每当有人带回一张路上的照片，照片里的风景就会慢慢长出来，变成一片可以进入的山林。走得越远，星球上的路就越多。',
    emptyHint: '带回一张路上的照片',
    addTitle: '带回照片',
    img: '../../assets/planets/hiking.png',
    video: '../../assets/planets/videos/hiking.webm',
    // 声音设计（§0.6）：纯背景层（无交互音）= 风穿叶为主 + 远处溪流
    // 混音比例来自混音台（用户 2026-06-02）：风 0.15 / 溪 0.06(lp3950) 已烘进文件，volume=masterVol
    sound: {
      src: '../../assets/sounds/hiking-ambience.flac',
      volume: 0.5, fadeIn: 1.2, fadeOut: 1.2, xfade: 3.0,
    },
    // iframe 真实版（深绿玻璃卡，适配森林场景），不是 design-system 的浅白
    palette: {
      bg:     'rgba(8,25,12,0.55)',
      border: 'rgba(180,220,130,0.22)',
      text:   'rgba(230,250,215,0.95)',
      mute:   'rgba(230,250,215,0.60)',
      shadow: 'rgba(0,0,0,0.42)',
      fabBg:  'rgba(8,25,12,0.7)',
      fabBorder: 'rgba(180,220,130,0.48)',
      fabIcon: 'rgba(230,250,215,0.90)',
    },
  },
  healing: {
    orbit: '03',
    name: '治愈星',
    keyword: '治愈',
    accent: '#a06848',
    story: '治愈星像是一个被档案环绕的封闭星球，在这里的人们从来不会生病。<br><br>那些美好的时刻会自动变成环绕在星球上的微光，不断治愈他们。置身其中，四面八方都是美好的事物。',
    emptyHint: '放进来一个美好的时刻',
    addTitle: '放进美好时刻',
    img: '../../assets/planets/healing.png',
    video: '../../assets/planets/videos/healing.webm',
    // 声音设计（§0.6）：纯背景层（无交互音）= 空灵合成器 pad「绽放」（被微光环绕）
    sound: {
      // FLAC 无损 + 已烘进自交叉淡化 → 无缝循环，修掉 mp3 在接缝处「断一下」的问题
      src: '../../assets/sounds/healing-ambience.flac',
      volume: 0.28, fadeIn: 1.0, fadeOut: 1.4, xfade: 4.0,
    },
    palette: {
      // 介绍卡固定中性浅奶米（取 SCENE_PALETTE 3 层 base 平均），跟 gentle/companion/inspire 都协调
      // 注：text 用 rgba 而不是 rgb，避免 ms-mount.js 的 _toRgbaLow 正则把 rgb(96,70,56) 错处理成 rgb(96,70,0)
      bg:     'rgba(248,240,230,0.82)',
      border: 'rgba(120,90,70,0.24)',
      text:   'rgba(96,70,56,1)',
      mute:   'rgba(96,70,56,0.55)',
      shadow: 'rgba(112,78,66,0.22)',
      fabBg:  'rgba(248,240,230,0.82)',
      fabBorder: 'rgba(120,90,70,0.32)',
      fabIcon: 'rgba(96,70,56,0.92)',
    },
  },
  flower: {
    orbit: '04',
    name: '花星',
    keyword: '爱',
    accent: '#c03870',
    story: '花星是一颗花园一样的星球。这里的土地会听见人的心意。<br><br>当一个人开始爱另一个人，脚边就会长出花。爱情会开出热烈的花，友情会开出明亮的花，亲情会开出安静而长久的花。人们投入的时间越多，花园就越茂盛。',
    emptyHint: '把爱意种下去',
    addTitle: '种下爱意',
    img: '../../assets/planets/flower.png',
    video: '../../assets/planets/videos/flower.webm',
    // 声音设计（§0.6）：野外开阔草地的柔风（Soft Wind），音量压得很低；种花一刻一记植物生长音
    sound: {
      src: '../../assets/sounds/flower-ambience.flac',
      volume: 0.02, fadeIn: 1.2, fadeOut: 1.2, xfade: 3.0,
      oneShots: { bloom: { src: '../../assets/sounds/flower-bloom.mp3', volume: 0.7 } },
    },
    palette: {
      bg:     'rgba(255,248,252,0.68)',
      border: 'rgba(192,56,112,0.22)',
      text:   'rgba(88,10,38,0.92)',
      mute:   'rgba(88,10,38,0.55)',
      shadow: 'rgba(140,20,60,0.15)',
      fabBg:  'rgba(255,248,252,0.78)',
      fabBorder: 'rgba(192,56,112,0.48)',
      fabIcon: 'rgba(88,10,38,0.85)',
    },
  },
  sea: {
    orbit: '05',
    name: '海星',
    keyword: '烦恼',
    accent: '#198ed0',
    story: '在海星上，每个人都有一片属于自己的海。<br><br>只要他们把烦恼写在沙滩上，潮水就会慢慢涨上来，把那些烦恼带走。第二天醒来，沙滩又会变得干干净净，像什么都可以重新开始。',
    emptyHint: '写下烦恼，看海水把它带走',
    addTitle: '写下烦恼',
    img: '../../assets/planets/sea.png',
    video: '../../assets/planets/videos/sea.webm',
    // 声音设计（§0.6）：两层结构
    //   背景层 = 海的体量声/白噪音（无拍打），持续循环
    //   交互层 = 写下烦恼、海水冲洗沙滩那一刻叠加一记冲沙（playWash 触发）
    sound: {
      // 背景层 = 用户自备音乐（托斯卡纳艳阳下，2026-06-04 换入，经测试页确认）；交互层保留海浪冲沙
      src: '../../assets/sounds/sea-ambience.flac',  // 背景层：托斯卡纳艳阳下（无缝循环）
      volume: 0.4,    // 背景音量（测试页默认值）
      fadeIn: 2.6,    // 进星球淡入秒数
      fadeOut: 1.0,   // 退出淡出秒数
      xfade: 3.0,     // 循环交叉淡化秒数
      // 交互层：海浪冲沙（候选2），写下烦恼/海水涌起那一刻触发 —— 保留（不影响音乐）
      wash: { src: '../../assets/sounds/sea-wash-2.mp3', volume: 0.34, rate: 1, trim: 0.15, fadeIn: 0.2, fadeOut: 0.65 },
    },
    palette: {
      bg:     'rgba(251,245,230,0.76)',
      border: 'rgba(25,142,208,0.22)',
      text:   'rgba(10,45,75,0.92)',
      mute:   'rgba(10,45,75,0.55)',
      shadow: 'rgba(10,50,80,0.18)',
      fabBg:  'rgba(251,245,230,0.78)',
      fabBorder: 'rgba(25,142,208,0.48)',
      fabIcon: 'rgba(10,45,75,0.85)',
    },
  },
  starry: {
    orbit: '06',
    name: '繁星',
    keyword: '成就',
    accent: '#f0d870',
    story: '繁星的天空很低，星球周围有很多的星星。人们每每抬头就能看见自己的星星。<br><br>每当有人愿意分享自己的收获、成长或小小的成就，星球旁边就会多出一颗新的星星。那些星星不分大小，都围绕着星球旋转，提醒人们：走过的路，也会发光。',
    emptyHint: '记下一个闪光时刻',
    addTitle: '记下闪光时刻',
    img: '../../assets/planets/starry.png',
    video: '../../assets/planets/videos/starry.webm',
    // 声音设计（§0.6）：夏夜篝火望星空 = 篝火噼啪(极淡) + 夜风；新星落位一记小风铃叮响
    // 混音来自调音台（用户 2026-06-02）：篝火 0.07 + 夜风(lp4800) 0.26 已烘进文件，volume=masterVol
    sound: {
      src: '../../assets/sounds/starry-ambience.flac',
      volume: 0.5, fadeIn: 1.5, fadeOut: 1.4, xfade: 3.0,
      oneShots: { twinkle: { src: '../../assets/sounds/starry-twinkle.mp3', volume: 0.55 } },
    },
    palette: {
      bg:     'rgba(5,12,28,0.55)',
      border: 'rgba(240,216,112,0.18)',
      text:   'rgba(215,205,180,0.95)',
      mute:   'rgba(215,205,180,0.55)',
      shadow: 'rgba(0,0,0,0.48)',
      fabBg:  'rgba(5,12,28,0.7)',
      fabBorder: 'rgba(240,216,112,0.50)',
      fabIcon: 'rgba(240,216,112,0.95)',
    },
  },
  cloud: {
    orbit: '07',
    name: '云星',
    keyword: '自由',
    accent: '#7888c0',
    story: '云星上的重力很轻，这里的人基本都生活在天空当中。<br><br>天空的云朵是他们那些自由的念头生成的，人们在云层中穿梭，在云中休憩。每一朵云，都是某个人在某个瞬间感受到的轻盈。',
    emptyHint: '把这个念头放进云里',
    addTitle: '放进云里',
    img: '../../assets/planets/cloud.png',
    video: '../../assets/planets/videos/cloud.webm',
    // 声音设计（§0.6）：安静飘浮、几乎无声的高空软气息；新云飘入一记极轻羽毛软音
    sound: {
      src: '../../assets/sounds/cloud-ambience.flac',
      volume: 0.34, fadeIn: 2.0, fadeOut: 1.6, xfade: 4.0,
      oneShots: { drift: { src: '../../assets/sounds/cloud-drift.mp3', volume: 0.4 } },
    },
    // iframe 真实版（浅紫雾玻璃，更通透），不是 design-system 的米白
    palette: {
      bg:     'rgba(245,240,252,0.48)',
      border: 'rgba(120,130,200,0.32)',
      text:   'rgba(40,30,80,0.92)',
      mute:   'rgba(40,30,80,0.55)',
      shadow: 'rgba(50,40,100,0.15)',
      fabBg:  'rgba(245,240,252,0.7)',
      fabBorder: 'rgba(120,130,200,0.48)',
      fabIcon: 'rgba(40,30,80,0.85)',
    },
  },
  tree: {
    orbit: '08',
    name: '树星',
    keyword: '孤独',
    accent: '#9db898',
    story: '树星离别的星星都很远，星球上只有一棵树。它安静地站在那里，把风、夜色和独处的时间都变成自己的养分。<br><br>每当有人写下一个人吃饭、散步、生活或熬过某段日子的时刻，文字就会流进树干，长成新的年轮。后来人们才明白，孤独也能把自己养大。',
    emptyHint: '写下这段独处',
    addTitle: '写下独处',
    img: '../../assets/planets/tree.png',
    video: '../../assets/planets/videos/tree.webm',
    // 声音设计（§0.6）：宇宙静谧体现孤独 = 纯空旷深空气流（月风，无旋律）；文字长成新叶一记树枝生长音
    sound: {
      src: '../../assets/sounds/tree-ambience.flac',
      volume: 0.42, fadeIn: 2.4, fadeOut: 1.6, xfade: 4.0,
      oneShots: { grow: { src: '../../assets/sounds/tree-growth.mp3', volume: 0.6 } },
    },
    palette: {
      bg:     'rgba(2,12,4,0.58)',
      border: 'rgba(157,184,152,0.18)',
      text:   'rgba(185,205,180,0.95)',
      mute:   'rgba(185,205,180,0.55)',
      shadow: 'rgba(0,0,0,0.52)',
      fabBg:  'rgba(2,12,4,0.7)',
      fabBorder: 'rgba(157,184,152,0.48)',
      fabIcon: 'rgba(185,205,180,0.92)',
    },
  },
};
