// ============================================================================
// Intelligent Metro Train Scheduling — Concise Promotional Bilingual Copy (EN / 中文)
// ============================================================================

export const I18N = {
  en: {
    pageTitle: "Intelligent Metro Train Scheduling",
    brandName: "Intelligent Metro Train Scheduling",
    navStage1: "01 Real-Time Dispatch",
    navStage2: "02 Live Rescheduling",
    navStage3: "03 Plan Synthesis",
    navStudio: "04 Manual Editing",
    navArch: "3-Layer Neural Core",

    heroEyebrow: "Unified 3-Layer Neural Rail Platform",
    heroTitle:
      "Real-Time Dispatch, Live Rescheduling & Full-Day Timetabling — One Platform.",
    heroSub:
      "Powered by a unified 3-layer neural engine and 6.0× C++ interlocking simulator — spanning millisecond train control, live rescheduling, AI plan synthesis, and CAD timetable editing.",
    heroCtaPrimary: "Explore Capabilities ↓",
    heroCtaSecondary: "3-Layer Neural Core",

    heroTab0: "Real-Time Dispatch",
    heroTab1: "Live Rescheduling",
    heroTab2: "Plan Synthesis",
    heroTab3: "Manual Editing",
    heroJumpLabel: "Details ↓",
    heroSlides: [
      {
        badge: "01 / 04",
        caption: "Full-fleet Express/Local overtake control, 99% line capacity & 30-min forecast.",
        href: "#stage1",
      },
      {
        badge: "02 / 04",
        caption: "0.36 s zero-shock surge loop injection & evening extension over frozen trains.",
        href: "#stage2",
      },
      {
        badge: "03 / 04",
        caption: "0.39 s solver-free 324-trip full-day schedule & two-peak fleet staircase.",
        href: "#stage3",
      },
      {
        badge: "04 / 04",
        caption: "Full-day interactive CAD diagram, M1–M5 physics drag & synced Track/Duty Gantt.",
        href: "#studio",
      },
    ],

    kpi1Label: "Junction Conflict Delay",
    kpi2Label: "Zero-Shock Live Hot-Splice",
    kpi3Label: "Solver-Free Full-Day Timetable",
    kpi4Label: "6.0× Native C++ Safety Kernel",

    s1Tag: "01 · Real-Time Dispatch",
    s1Title: "Smooth Express Overtakes & Rapid Outage Recovery",
    s1Sub:
      "Sub-100ms floating-headway control with live outage short-turns, rollout forecasts, and side-by-side human approval.",
    s1Tab0: "Live Headway Overview",
    s1Tab1: "Outage Short-Turn & Forecast",
    s1Tab2: "Human Review (-45.8%)",
    s1P1Title: "Zero Mid-Section Forced Stops",
    s1P1Desc:
      "Converts costly throat halts into brief platform holds so express trains pass at full speed.",
    s1P2Title: "Floating-Headway Outage Recovery",
    s1P2Desc:
      "Unlocks ghost siding waits (-33.8%) and coordinates crossover short-turns with 1s depot dispatch.",
    s1P3Title: "Verify Before One-Click Approval",
    s1P3Desc:
      "Compares baseline vs. AI trajectories and recovery ETA bands transparently before execution.",

    s2Tag: "02 · Live Timetable Amendment",
    s2Title: "Reshape Active Schedules On the Fly — Zero Disruption",
    s2Sub:
      "Locks running trains inside a causal freeze zone and hot-splices crowd-surge loops or service extensions in 0.36 seconds.",
    s2BtnSurge: "14:00 Crowd Surge",
    s2BtnExt: "21:30 → 23:30 Extension",
    legLocked: "Frozen In-Flight",
    legAmendedLocal: "Full-Line Local",
    legInjectedLoop: "Injected Short-Turn / Extended",
    legTrigger: "Trigger Boundary",
    s2P1Title: "Causal In-Flight Freeze",
    s2P1Desc:
      "Running trains keep their committed paths with zero throat collisions at splice time.",
    s2P2Title: "Targeted Tidal Short-Turns",
    s2P2Desc:
      "Concentrates capacity on surge segments instead of wasteful full-line empty runs.",
    s2P3Title: "Seamless Service Extension",
    s2P3Desc:
      "Intercepts pull-in units to sustain 23:30 closing hours while keeping 5 → 5 depot balance.",

    s3Tag: "03 · Planned Timetable Synthesis",
    s3Title: "Full-Day Timetables in 0.39 s — Zero MILP Solvers",
    s3Sub:
      "Synthesizes 312+ daily express, local, and short-turn trips directly inside the true interlocking simulator.",
    s3PlanBimodal: "Express + Local (312 Trips)",
    s3PlanShort: "1:1 Short-Turn (325 Trips)",
    s3ZoomFull: "Full Day",
    s3ZoomAm: "AM Peak Overtakes",
    s3ZoomMid: "Midday",
    s3ZoomPm: "PM Peak & Close",
    legFullLocal: "Full-Line Local",
    legExpress: "Express Overtake",
    legWestLoop: "1:1 Short-Turn",
    legOvertakeDot: "Siding Overtake",
    s3P1Title: "Solver-Free & Interlocking-Exact",
    s3P1Desc: "No commercial LP/MILP licensing or multi-minute solver timeouts.",
    s3P2Title: "Clean Two-Peak Fleet Staircase",
    s3P2Desc: "Zero midday sawtooth depot churn and 100% overnight stock balance (5 → 5).",
    s3P3Title: "Built-In Noise Resilience",
    s3P3Desc: "Embeds optimal dwell margins that absorb everyday passenger fluctuations.",

    s4Tag: "04 · Timetable Studio · Manual Editing",
    s4Title: "Precision CAD Diagram & Matrix Timetable Studio",
    s4Sub:
      "Fine-tune AI schedules or craft custom plans on a full-day interactive CAD canvas synchronized with a 2D station matrix sheet.",
    s4Tab0: "Graphical CAD Editor",
    s4Tab1: "2D Matrix Sheet Editor",
    s4P1Title: "Physics-Aware CAD Manipulation",
    s4P1Desc:
      "Move, offset, trim, or stretch trips with downstream cascade, ripple push, and 5s magnetic snap.",
    s4P2Title: "Synced Track & Vehicle Roster",
    s4P2Desc:
      "Pixel-aligned station track occupancy, smart turnback hooking, and real-time fleet ceiling checks.",
    s4P3Title: "Linked Diagram & 2D Matrix Sheet",
    s4P3Desc:
      "Switch seamlessly between visual train lines and ±5s/15s/60s spreadsheet nudges with AI local polish.",

    archTag: "05 · Unified Technical Core",
    archTitle: "Three Orthogonal Neural Layers Across Every Horizon",
    archSub:
      "Fleet, Routing, and Dwell neural networks share one C++ causal simulator and source-level safety shield.",
    neuralCards: [
      {
        title: "Layer 1 · Fleet & Capacity",
        sub: "Residual MLP + Value & Cadence Heads",
        color: "var(--sig-amber)",
        items: [
          ["01 Dispatch:", "1-second depot standby insertion"],
          ["02 Reschedule:", "In-flight audit & pull-in interception"],
          ["03 Synthesize:", "Two-peak fleet staircase & 5 → 5 lock"],
        ],
      },
      {
        title: "Layer 2 · Routing & Pattern",
        sub: "Graph Policy-Value + Guided MCTS",
        color: "var(--sig-cyan)",
        items: [
          ["01 Dispatch:", "Two-stage crossover outage short-turns"],
          ["02 Reschedule:", "Targeted tidal short-turn injection"],
          ["03 Synthesize:", "Express overtakes & 1:1 loop alternation"],
        ],
      },
      {
        title: "Layer 3 · Headway & Dwell",
        sub: "Pairwise Attention + Advantage Curve A(o, δ)",
        color: "var(--sig-emerald)",
        items: [
          ["01 Dispatch:", "Station holding & ghost-wait unlock"],
          ["02 Reschedule:", "Zero-shock boundary headway smoothing"],
          ["03 Synthesize:", "Line-speed passings & resilience buffers"],
        ],
      },
    ],

    footerTitle: "Intelligent Metro Train Scheduling",
    footerRight:
      "Unified 3-Layer Neural Engine · 6.0× C++ Interlocking Simulator · Timetable Studio",
    footerContactLabel: "Contact:",
  },

  zh: {
    pageTitle: "智慧地铁列车调度与编图系统",
    brandName: "智慧地铁列车调度系统",
    navStage1: "01 实时调度",
    navStage2: "02 实时调图",
    navStage3: "03 生成计划运行图",
    navStudio: "04 手动编辑运行图",
    navArch: "三层神经网络",

    heroEyebrow: "统一三层神经网络智慧调度平台",
    heroTitle: "实时调度、实时调图、智能成图与手动精编 —— 一站式全贯通。",
    heroSub:
      "基于统一三层协同神经网络与 6.0× 原生 C++ 微观联锁内核，全面覆盖毫秒级控车、在线热拼接调图、全日计划成图与 CAD 交互式手动编图。",
    heroCtaPrimary: "浏览四大能力 ↓",
    heroCtaSecondary: "三层神经网络核心",

    heroTab0: "实时调度",
    heroTab1: "实时调图",
    heroTab2: "生成计划运行图",
    heroTab3: "手动编辑运行图",
    heroJumpLabel: "查看详情 ↓",
    heroSlides: [
      {
        badge: "01 / 04",
        caption: "全车队 17 列快慢车越行闭环控车、99% 走廊运能保持与 30 分钟轨迹预测。",
        href: "#stage1",
      },
      {
        badge: "02 / 04",
        caption: "锁定在途安全冻结区，0.36 秒零干扰动态注入大客流小交路与夜间延时。",
        href: "#stage2",
      },
      {
        badge: "03 / 04",
        caption: "0.39 秒无求解器直出 324 列次全日快慢车运行图与双驼峰配车阶梯。",
        href: "#stage3",
      },
      {
        badge: "04 / 04",
        caption: "全日 CAD 交互铺画画布、M1–M5 物理拖拽与股道/车底甘特图联动。",
        href: "#studio",
      },
    ],

    kpi1Label: "关键咽喉冲突延误削减",
    kpi2Label: "在途零干扰动态热拼接",
    kpi3Label: "零求解器全日运行图生成",
    kpi4Label: "6.0× 原生 C++ 安全联锁内核",

    s1Tag: "01 · 实时调度",
    s1Title: "快慢车顺畅越行与重度断道快速恢复",
    s1Sub: "百毫秒级浮动时距闭环控车，支持断道渡线折返、滚动预测与执行前人机双轨比选确认。",
    s1Tab0: "实时调度全局总览",
    s1Tab1: "断道小交路与轨迹预测",
    s1Tab2: "人机比选确认 (-45.8%)",
    s1P1Title: "消除区间机外迫停",
    s1P1Desc: "将高损耗咽喉急停转化为站台短停让越，保障快车全速通过。",
    s1P2Title: "浮动时距断道恢复",
    s1P2Desc: "自动解锁副线无效空等 (-33.8%)，1 列热备车胜过传统 4 列。",
    s1P3Title: "先看后果再一键授权",
    s1P3Desc: "直观对比原方案与智能推荐轨迹及恢复时间带，彻底告别黑盒。",

    s2Tag: "02 · 实时调图",
    s2Title: "突发客流与延时在线改图 —— 在途列车零干扰",
    s2Sub: "因果锁定在途安全冻结区，0.36 秒内动态注入小交路或截留回库车无缝延时。",
    s2BtnSurge: "14:00 散场大客流",
    s2BtnExt: "21:30 → 23:30 夜间延时",
    legLocked: "在途安全冻结",
    legAmendedLocal: "全程慢车",
    legInjectedLoop: "新增小交路 / 延时车次",
    legTrigger: "调令触发时刻",
    s2P1Title: "因果在途安全冻结",
    s2P1Desc: "运行中列车保持既有轨迹，彻底杜绝新旧图切换冲突。",
    s2P2Title: "潮汐区段定向加密",
    s2P2Desc: "精准投放区间小交路环线，避免全线空跑，场均省 178 车公里。",
    s2P3Title: "回库截留无缝延时",
    s2P3Desc: "截留拟回库列车延续运营至 23:30，滞留清零且日终存车 5 → 5 守恒。",

    s3Tag: "03 · 生成计划运行图",
    s3Title: "0.39 秒直出全日运行图 —— 零商业求解器",
    s3Sub: "直接在真实信号联锁容器内生成 312+ 列次快慢混跑与大小交路全天图。",
    s3PlanBimodal: "快慢混跑全图 (312 列次)",
    s3PlanShort: "1:1 小交路全图 (325 列次)",
    s3ZoomFull: "全天总览",
    s3ZoomAm: "早高峰越行",
    s3ZoomMid: "平峰节拍",
    s3ZoomPm: "晚高峰与收车",
    legFullLocal: "全线慢车",
    legExpress: "快车越行",
    legWestLoop: "1:1 小交路",
    legOvertakeDot: "越行让行点",
    s3P1Title: "摆脱商业求解器依赖",
    s3P1Desc: "无需 LP/MILP 求解许可，100% 满足微观联锁与折返股道容量。",
    s3P2Title: "干净双驼峰配车阶梯",
    s3P2Desc: "90.1% 连续折返接续，平峰零锯齿出入库，两端存车精准归位。",
    s3P3Title: "内生抗随机波动基因",
    s3P3Desc: "精准植入站停与越行缓冲裕量，日常平均晚点直降 33.4%。",

    s4Tag: "04 · Timetable Studio · 手动编辑计划运行图",
    s4Title: "CAD 级交互运行图画布与二维时刻表精编工作台",
    s4Sub: "既可对 AI 生成方案精细微调，也可在全日交互画布与二维矩阵表间双向联动自由铺画。",
    s4Tab0: "CAD 图形化运行图编辑",
    s4Tab1: "二维矩阵时刻表编辑",
    s4P1Title: "M1–M5 物理感知拖拽",
    s4P1Desc: "支持平移、等距偏移、裁剪延伸、顺延推挤与 5 秒磁吸对齐。",
    s4P2Title: "股道与车底周转实时联动",
    s4P2Desc: "像素级同步展示车站股道占用甘特图、智能折返勾连与配车上限校验。",
    s4P3Title: "图形与矩阵表双向同步",
    s4P3Desc: "图上拖拽与表内 ±5s/15s/60s 级联微调实时互锁，支持局部窗口 AI 一键消峰。",

    archTag: "05 · 统一技术底座",
    archTitle: "三层正交神经网络，一套底座贯通全时间尺度",
    archSub: "车队运力、交路模式、时距整形三层网络共享同一 C++ 因果仿真器与硬安全护盾。",
    neuralCards: [
      {
        title: "Layer 1 · 车队与运力网络",
        sub: "残差 MLP + 价值与节拍头",
        color: "var(--sig-amber)",
        items: [
          ["01 实时调度：", "秒级热备车协同补空"],
          ["02 实时调图：", "在途盘点与拟回库截留"],
          ["03 时刻表生成：", "双驼峰配车与 5 → 5 存车锁定"],
        ],
      },
      {
        title: "Layer 2 · 交路与模式网络",
        sub: "图策略价值网络 + 引导 MCTS",
        color: "var(--sig-cyan)",
        items: [
          ["01 实时调度：", "受阻两阶段渡线小交路"],
          ["02 实时调图：", "潮汐区间小交路定向加密"],
          ["03 时刻表生成：", "快慢越行与 1:1 大小交路交替"],
        ],
      },
      {
        title: "Layer 3 · 时距与整形网络",
        sub: "配对注意力 + 解析优势曲线 A(o, δ)",
        color: "var(--sig-emerald)",
        items: [
          ["01 实时调度：", "站台防迫停控车与待避解锁"],
          ["02 实时调图：", "冻结边界平滑无损拼接"],
          ["03 时刻表生成：", "快车零减速越行与抗噪缓冲"],
        ],
      },
    ],

    footerTitle: "智慧地铁列车调度与编图系统",
    footerRight: "统一三层神经网络 · 6.0× C++ 微观联锁内核 · Timetable Studio 编图工作台",
    footerContactLabel: "联系邮箱：",
  },
};
