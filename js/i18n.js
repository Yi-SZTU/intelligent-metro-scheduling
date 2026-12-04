// ============================================================================
// Intelligent Metro Train Scheduling — Clear Rail-Industry Bilingual Copy
// ============================================================================

export const I18N = {
  en: {
    pageTitle: "Intelligent Metro Train Scheduling",
    brandName: "Intelligent Metro Train Scheduling",
    navStage1: "01 Real-Time Dispatch",
    navStage2: "02 Live Rescheduling",
    navStage3: "03 Plan Synthesis",
    navStudio: "04 Manual Editing",
    navArch: "Hierarchical Core",

    heroEyebrow: "Unified Hierarchical Neural Scheduling Engine",
    heroTitle:
      "Real-Time Dispatch, Live Rescheduling, and Full-Day Timetabling in One System",
    heroSub:
      "Built on a shared hierarchical neural architecture and a Native Dense Rail Simulation Kernel with integrated microscopic signaling constraints — covering real-time train regulation, live schedule updates, automatic plan generation, and CAD diagram editing.",
    heroCtaPrimary: "Explore Capabilities ↓",
    heroCtaSecondary: "Hierarchical Neural Core",

    heroTab0: "Real-Time Dispatch",
    heroTab1: "Live Rescheduling",
    heroTab2: "Plan Synthesis",
    heroTab3: "Manual Editing",
    heroJumpLabel: "Details ↓",
    zoomHint: "Click to enlarge",
    lightboxClose: "Close (Esc)",
    canvasHint: "Hover any train line to inspect trip details",

    heroSlides: [
      {
        badge: "01 / 04",
        caption:
          "28-min outage recovery: crossover short-turns, standby release & 96% capacity.",
        href: "#stage1",
      },
      {
        badge: "02 / 04",
        caption:
          "0.36 s live update: locks active trains to add short-turns or extend service.",
        href: "#stage2",
      },
      {
        badge: "03 / 04",
        caption:
          "0.39 s full-day synthesis: 324+ daily trips & fleet plan with no MILP solver.",
        href: "#stage3",
      },
      {
        badge: "04 / 04",
        caption:
          "Interactive CAD diagram editor synced with track & vehicle Gantt charts.",
        href: "#studio",
      },
    ],

    kpi1Val: "-45.8%",
    kpi1Label: "Junction Conflict Delay",
    kpi2Val: "0.36 s",
    kpi2Label: "Seamless Live Schedule Switch",
    kpi3Val: "0.39 s",
    kpi3Label: "Full-Day Timetable Generation",
    kpi4Val: "0 Deadlocks",
    kpi4Label: "Native Dense Rail Simulation Kernel",

    s1Tag: "01 · Real-Time Dispatch",
    s1Title: "Pretrained Neural Dwell-Time Control & Outage Recovery",
    s1Sub:
      "Pretrained neural networks regulate station dwell times in 4.7 ms per step, paired with adaptive punctuality/headway objectives, crossover short-turns, standby insertion, and 30-minute trajectory forecasts.",
    s1Tab0: "Outage Recovery Overview",
    s1Tab1: "Crossover Short-Turn Diagram",
    s1Tab2: "Side-by-Side Dispatcher Review",
    s1M1Val: "4.7 ms",
    s1M1Label: "Single-Step Dispatch Latency",
    s1M2Val: "-45.8%",
    s1M2Label: "Junction Conflict Delay",
    s1M3Val: "-33.8%",
    s1M3Label: "Outage Excess Station Wait",
    s1M4Val: "30 min",
    s1M4Label: "Online Trajectory Preview",
    s1P1Badge: "01 · Neural Dwell Control",
    s1P1Title: "Pretrained Neural Station Dwell-Time Control",
    s1P1Desc:
      "Adjusts station dwell times in milliseconds via a pretrained neural policy, smoothing headways and replacing mid-section signal stops with brief platform holds (-45.8% conflict delay).",
    s1P2Badge: "02 · Outage Recovery",
    s1P2Title: "Coordinated Short-Turns & Standby Trains",
    s1P2Desc:
      "Releases unproductive station waits (-33.8% excess wait) during track closures while coordinating crossover short-turns and terminal standby train insertions.",
    s1P3Badge: "03 · Trajectory Preview",
    s1P3Title: "Preview Trajectories Before Execution",
    s1P3Desc:
      "Computes baseline vs. recommended train paths in milliseconds (95.7 ms parallel rollout) side by side for one-click confirmation.",
    s1P4Badge: "04 · Adaptive Objective",
    s1P4Title: "Adaptive Dispatch Objective",
    s1P4Desc:
      "Preserves strict timetable punctuality (0.0 s extra drift) during routine minor delays, and switches automatically to even-headway capacity recovery during severe outages.",

    s2Tag: "02 · Live Timetable Rescheduling",
    s2Title: "Update Running Schedules Without Disrupting Active Trains",
    s2Sub:
      "Automatically locks already-dispatched train paths and generates crowd-surge short-turns or extended closing services in 0.36 seconds.",
    s2BtnSurge: "14:00 Crowd Surge",
    s2BtnExt: "21:30 → 23:30 Extension",
    legLocked: "Locked Active Trains",
    legAmendedLocal: "Full-Line Service",
    legInjectedLoop: "Added Short-Turn / Extended",
    legTrigger: "Adjustment Time",
    s2P1Stat: "0 Conflicts",
    s2P1Title: "Lock Active Train Paths",
    s2P1Desc:
      "Trains already in service keep their cleared routes, preventing signal conflicts when switching to the updated schedule.",
    s2P2Stat: "-178 km",
    s2P2Title: "Targeted Short-Turn Loops",
    s2P2Desc:
      "Adds turnaround capacity specifically on crowded sections instead of running half-empty trains end to end.",
    s2P3Stat: "23:30",
    s2P3Title: "Evening Closing Extension",
    s2P3Desc:
      "Reassigns evening depot pull-in trains to extend closing hours while keeping overnight terminal train counts balanced.",

    s3Tag: "03 · Planned Timetable Synthesis",
    s3Title: "Generate Full-Day Timetables in 0.39 s Without Commercial Solvers",
    s3Sub:
      "Generates 312+ daily full-line and short-turn trips directly under real station track, turnback, and signaling rules.",
    s3PlanBimodal: "Peak-Valley Plan (312 Trips)",
    s3PlanShort: "1:1 Short-Turn (325 Trips)",
    s3ZoomFull: "Full Day",
    s3ZoomAm: "AM Peak",
    s3ZoomMid: "Midday",
    s3ZoomPm: "PM Peak & Close",
    legFullLocal: "Full-Line Service",
    legExpress: "Express Service",
    legWestLoop: "1:1 Short-Turn",
    legOvertakeDot: "Dwell Regulation",
    s3P1Stat: "0 Violations",
    s3P1Title: "No LP/MILP Solver Required",
    s3P1Desc:
      "Eliminates expensive commercial solver licenses and multi-minute runtimes while respecting exact track and turnback limits.",
    s3P2Stat: "90.1%",
    s3P2Title: "Smooth Peak-to-Off-Peak Fleet Transitions",
    s3P2Desc:
      "90.1% of trips connect directly via terminal turnbacks, avoiding repetitive midday depot pull-ins and balancing overnight stock.",
    s3P3Stat: "-33.4%",
    s3P3Title: "Pretrained Neural Dwell Buffers",
    s3P3Desc:
      "Allocates station dwell-time margins via a pretrained neural policy so everyday passenger fluctuations cut average delay by 33.4%.",

    s4Tag: "04 · Timetable Studio · Manual Editing",
    s4Title: "Interactive CAD Train Diagram & Matrix Timetable Editor",
    s4Sub:
      "Adjust AI-generated plans or build custom timetables from scratch with linked diagram, track Gantt, and station sheet views.",
    s4Tab0: "Graphical Diagram Editor",
    s4Tab1: "2D Station Timetable Sheet",
    s4P1Badge: "01 · Graphical CAD",
    s4P1Title: "Multi-Mode Linked Line Dragging",
    s4P1Desc:
      "Drag single trips, cascade downstream departures, or snap to 5-second headway grids with Move, Offset, Trim, and Extend tools.",
    s4P2Badge: "02 · Track & Duty Gantt",
    s4P2Title: "Synchronized Track & Vehicle Roster",
    s4P2Desc:
      "Updates station track occupancy, turnback connections, and active train counts in real time as train lines are edited.",
    s4P3Badge: "03 · Dual-View Sync",
    s4P3Title: "Two-Way Diagram & Sheet Editing",
    s4P3Desc:
      "Nudge arrival and departure times by ±5s/15s/60s in the spreadsheet or resolve local headway conflicts automatically.",

    archTag: "05 · Hierarchical Neural Architecture",
    archTitle:
      "One Hierarchical Neural Engine Across Dispatch, Rescheduling, and Planning",
    archSub:
      "Three hierarchical neural tiers coordinate fleet size, service routing, and station dwell-time control over a Native Dense Rail Simulation Kernel that enforces microscopic signaling constraints.",
    neuralCards: [
      {
        title: "Tier 1 · Fleet & Headway",
        sub: "Residual MLP + Value & Cadence Heads",
        color: "var(--sig-amber)",
        items: [
          ["01 Dispatch:", "On-demand terminal standby train release"],
          ["02 Reschedule:", "Active fleet count & depot pull-in reassignment"],
          ["03 Plan:", "Peak/off-peak fleet sizing & overnight depot balance"],
        ],
      },
      {
        title: "Tier 2 · Service Routing & Turnbacks",
        sub: "Graph Policy-Value + Guided Tree Search",
        color: "var(--sig-cyan)",
        items: [
          ["01 Dispatch:", "Two-stage crossover short-turns around outages"],
          ["02 Reschedule:", "Targeted short-turn loops for crowded sections"],
          ["03 Plan:", "Multi-routing service mix & terminal turnbacks"],
        ],
      },
      {
        title: "Tier 3 · Pretrained Neural Dwell Control",
        sub: "Pairwise Attention + Dwell Advantage Curve",
        color: "var(--sig-emerald)",
        items: [
          ["01 Dispatch:", "Millisecond station dwell-time control & anti-bunching"],
          ["02 Reschedule:", "Smooth dwell & headway transition at schedule switch"],
          ["03 Plan:", "Station dwell-time optimization & delay buffers"],
        ],
      },
    ],

    footerTitle: "Intelligent Metro Train Scheduling",
    footerRight:
      "Hierarchical Neural Engine · Native Dense Rail Simulation Kernel · Timetable Studio",
    footerContactLabel: "Contact:",
  },

  zh: {
    pageTitle: "智慧地铁列车调度与编图系统",
    brandName: "智慧地铁列车调度系统",
    navStage1: "01 实时调度",
    navStage2: "02 实时调图",
    navStage3: "03 生成计划运行图",
    navStudio: "04 手动编辑运行图",
    navArch: "分层协同网络",

    heroEyebrow: "基于分层协同神经网络的智能行车调度与编图",
    heroTitle: "实时控车、在线调图与全日运行图编制一体化平台",
    heroSub:
      "依托分层协同神经网络与内嵌微观信号联锁约束的原生稠密行车仿真内核，统一覆盖日常与故障实时控车、运行图在线调整、全日计划运行图自动生成及图形化手动编图。",
    heroCtaPrimary: "查看核心功能 ↓",
    heroCtaSecondary: "分层协同神经网络",

    heroTab0: "实时调度",
    heroTab1: "实时调图",
    heroTab2: "生成计划运行图",
    heroTab3: "手动编辑运行图",
    heroJumpLabel: "查看详情 ↓",
    zoomHint: "点击放大预览",
    lightboxClose: "关闭 (Esc)",
    canvasHint: "移动鼠标至运行线可查看单车时刻详情",

    heroSlides: [
      {
        badge: "01 / 04",
        caption: "28 分钟区间中断恢复：组织渡线小交路折返与热备车上线补空，走廊运能保持 96%。",
        href: "#stage1",
      },
      {
        badge: "02 / 04",
        caption: "0.36 秒在线调整运行图：自动锁定已发列车路径，按需加开区间小交路或延长末班运营。",
        href: "#stage2",
      },
      {
        badge: "03 / 04",
        caption: "0.39 秒生成 324 列次全日计划运行图与车底周转方案，无需外部商业求解器。",
        href: "#stage3",
      },
      {
        badge: "04 / 04",
        caption: "交互式运行图铺画画布，与车站股道占用、车底交路甘特图及二维时刻表实时联动。",
        href: "#studio",
      },
    ],

    kpi1Val: "-45.8%",
    kpi1Label: "咽喉区冲突延误降低",
    kpi2Val: "0.36 秒",
    kpi2Label: "在线运行图平滑切换",
    kpi3Val: "0.39 秒",
    kpi3Label: "全日计划运行图生成",
    kpi4Val: "0 死锁",
    kpi4Label: "原生稠密行车仿真内核",

    s1Tag: "01 · 实时调度",
    s1Title: "预训练神经网络停站时间控制与故障恢复",
    s1Sub:
      "由预训练神经网络实时控制各站停站时间（单步决策 4.7 ms），结合轻重扰动自适应目标、渡线折返、热备车补空及未来 30 分钟运行线预测比选。",
    s1Tab0: "区间中断恢复总览",
    s1Tab1: "渡线小交路运行图",
    s1Tab2: "调度方案对比确认",
    s1M1Val: "4.7 ms",
    s1M1Label: "单步实时决策耗时",
    s1M2Val: "-45.8%",
    s1M2Label: "咽喉区冲突延误",
    s1M3Val: "-33.8%",
    s1M3Label: "故障期无效停站等待",
    s1M4Val: "30 分钟",
    s1M4Label: "在线运行线滚动预演",
    s1P1Badge: "01 · 神经网络停站控制",
    s1P1Title: "预训练神经网络停站时间控制",
    s1P1Desc: "依托预训练神经网络毫秒级微调各站停站时间，平抑列车追踪间隔波动，用提前站台短停消除区间与咽喉信号机前临停（冲突延误降低 45.8%）。",
    s1P2Badge: "02 · 断道恢复",
    s1P2Title: "渡线小交路与热备车协同",
    s1P2Desc: "区间封锁时自动解除受阻车次无效停站锁死（减少 33.8% 额外停站等待），协同组织渡线小交路折返与车场热备车上线补空。",
    s1P3Badge: "03 · 推演预览",
    s1P3Title: "执行前直观预览推演结果",
    s1P3Desc: "95.7 ms 并行推演原计划与推荐方案的未来运行线及预计恢复时间，方便调度员核对后一键下发。",
    s1P4Badge: "04 · 自适应目标",
    s1P4Title: "轻重扰动自适应调度目标",
    s1P4Desc: "日常波动与短时延误下严格按图守点（0.0 秒额外准点偏差）；遭遇区间封锁或连带晚点时，自动切换为均匀行车间隔与运能恢复目标。",

    s2Tag: "02 · 实时调图",
    s2Title: "突发大客流与延时运营的在线运行图调整",
    s2Sub:
      "自动锁定线上已发列车的既有路径，在 0.36 秒内生成大客流加开小交路或夜间延长运营方案。",
    s2BtnSurge: "14:00 散场大客流",
    s2BtnExt: "21:30 → 23:30 夜间延时",
    legLocked: "已发车锁定线",
    legAmendedLocal: "全程车",
    legInjectedLoop: "新增加开 / 延时车次",
    legTrigger: "调图生效时刻",
    s2P1Stat: "0 冲突",
    s2P1Title: "在途列车路径锁定",
    s2P1Desc: "已上线列车维持原定进路不变，确保新旧运行图切换时刻不产生咽喉进路冲突。",
    s2P2Stat: "省 178 车公里",
    s2P2Title: "客流区段定向加开小交路",
    s2P2Desc: "针对散场或潮汐高断面区段精准加开折返小交路，避免全线长交路空跑浪费运力。",
    s2P3Stat: "延至 23:30",
    s2P3Title: "夜间延长运营自动接续",
    s2P3Desc: "直接调用晚间拟回库车底顺延末班服务至 23:30，并保持两端车场收车数平衡。",

    s3Tag: "03 · 生成计划运行图",
    s3Title: "0.39 秒生成全日计划运行图，无需商业求解器",
    s3Sub:
      "严格遵循车站配线、折返能力与信号联锁规则，直接生成 312 列次以上全日计划运行图与车底接续方案。",
    s3PlanBimodal: "早晚双高峰方案 (312 列次)",
    s3PlanShort: "1:1 大小交路方案 (325 列次)",
    s3ZoomFull: "全天总览",
    s3ZoomAm: "早高峰",
    s3ZoomMid: "平峰时段",
    s3ZoomPm: "晚高峰与收车",
    legFullLocal: "全程车",
    legExpress: "大站直达车",
    legWestLoop: "1:1 区间小交路",
    legOvertakeDot: "停站调控点",
    s3P1Stat: "0 违约",
    s3P1Title: "无需外部商业求解器",
    s3P1Desc: "无需购买 Gurobi、CPLEX 等商业求解许可，生成结果直接满足信号联锁与折返间隔要求。",
    s3P2Stat: "90.1%",
    s3P2Title: "匹配早晚高峰的连贯车底周转",
    s3P2Desc: "90.1% 车次在终点站连续折返接续，减少平峰车底频繁出入库，日终两端车场存车自动平衡。",
    s3P3Stat: "-33.4%",
    s3P3Title: "预训练神经网络停站裕量分配",
    s3P3Desc: "由预训练神经网络在关键客流站合理分配停站时间裕量，日常客流波动下的平均晚点降低 33.4%。",

    s4Tag: "04 · Timetable Studio · 手动编辑运行图",
    s4Title: "图形化运行图铺画与二维时刻表联动编辑",
    s4Sub:
      "支持对自动生成的运行图做精细微调，也可在运行图画布、股道甘特图与二维时刻表之间联动手工编图。",
    s4Tab0: "图形化运行图编辑",
    s4Tab1: "二维车站时刻表编辑",
    s4P1Badge: "01 · 图形化铺画",
    s4P1Title: "多种联动拖拽铺画模式",
    s4P1Desc:
      "提供平移、等距复制、裁剪延伸等工具，支持单车微调、后续车次顺延及 5 秒间隔磁吸对齐。",
    s4P2Badge: "02 · 股道与交路校验",
    s4P2Title: "车站股道与车底交路实时联动",
    s4P2Desc:
      "拖改运行线的同时，实时更新车站股道占用甘特图、折返接续关系与在线运用车数曲线。",
    s4P3Badge: "03 · 图表双向联动",
    s4P3Title: "运行图与时刻表双向同步",
    s4P3Desc:
      "既可在图上直观拉线，也可在表格内按 ±5 秒 / 15 秒 / 60 秒批量调整到发时刻，并支持局部冲突自动疏解。",

    archTag: "05 · 分层协同神经网络架构",
    archTitle: "同一套分层协同神经网络，驱动实时控车、在线调图与全日排图",
    archSub:
      "配车规模、运行交路与预训练停站时间控制三级神经网络协同决策，统一运行在内嵌微观信号联锁约束的原生稠密行车仿真内核之上。",
    neuralCards: [
      {
        title: "第一级 · 配车与发车间隔网络",
        sub: "残差多层感知机 + 运力与间隔评估",
        color: "var(--sig-amber)",
        items: [
          ["01 实时调度：", "车场热备车按需上线补空"],
          ["02 实时调图：", "在线运用车盘点与拟回库车次调用"],
          ["03 计划成图：", "早晚高峰配车规模与两端收车平衡"],
        ],
      },
      {
        title: "第二级 · 运行交路与折返网络",
        sub: "图策略价值网络 + 蒙特卡洛树搜索",
        color: "var(--sig-cyan)",
        items: [
          ["01 实时调度：", "区间中断下的两阶段渡线小交路折返"],
          ["02 实时调图：", "高客流区段定向加开折返小交路"],
          ["03 计划成图：", "大小交路开行比例与终点站折返接续"],
        ],
      },
      {
        title: "第三级 · 预训练停站时间控制网络",
        sub: "列车配对注意力网络 + 停站优势评估",
        color: "var(--sig-emerald)",
        items: [
          ["01 实时调度：", "预训练神经网络毫秒级停站时间控制与防串车"],
          ["02 实时调图：", "换图时刻前后各站停站时间与间隔平滑过渡"],
          ["03 计划成图：", "各站计划停站时间与抗干扰裕量协同分配"],
        ],
      },
    ],

    footerTitle: "智慧地铁列车调度与编图系统",
    footerRight: "分层协同神经网络 · 原生稠密行车仿真内核 · Timetable Studio 编图工作台",
    footerContactLabel: "联系邮箱：",
  },
};
