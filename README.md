# Intelligent Metro Train Scheduling · 智慧地铁列车调度系统

**Live Product Showcase / 在线产品演示主页:** **[https://yi-sztu.github.io/intelligent-metro-scheduling/](https://yi-sztu.github.io/intelligent-metro-scheduling/)**

Built on a shared **Hierarchical Neural Architecture** and a **Native Dense Rail Simulation Kernel** with integrated **microscopic signaling constraints**, **Intelligent Metro Train Scheduling** brings real-time train regulation, online schedule rescheduling, full-day timetable synthesis, and interactive CAD diagram editing into one unified urban rail system.

依托**分层协同神经网络**与内嵌**微观信号联锁约束**的**原生稠密行车仿真内核**，本系统将地铁日常与故障**实时调度**、突发事件**实时调图**、无商业求解器依赖的**全日计划运行图自动生成**以及图形化**手动编辑运行图**整合于同一工作台，所有调度与编图方案均直接满足车站配线、区段占用、道岔进路锁闭与折返泊位约束。

[![Intelligent Metro Train Scheduling — Real-Time Dispatch Overview](./assets/hero-01-dispatch.webp)](https://yi-sztu.github.io/intelligent-metro-scheduling/)

---

## Core Capabilities · 四大核心功能

### 01 · Real-Time Dispatch (`实时调度`)
- **Pretrained Neural Dwell-Time Control (`预训练神经网络停站时间控制`, `4.7 ms`)**: Adjusts station dwell times in `4.7 ms` per step via a pretrained neural policy, smoothing headways, preventing bunching, and replacing mid-section signal stops with brief platform holds (`-45.8%` junction conflict delay).
- **Adaptive Dispatch Objective (`轻重扰动自适应调度目标`)**: Preserves strict timetable punctuality (`0.0 s` extra schedule drift) during routine minor delays, and switches automatically to even-headway capacity recovery during severe track blockages.
- **Outage Recovery & 30-Min Trajectory Preview (`故障折返与 30 分钟运行线预演`)**: Releases unproductive station waits (`-33.8%` excess wait), coordinates crossover short-turns with terminal standby train releases, and runs `95.7 ms` parallel 30-minute rollouts for one-click dispatcher confirmation.

![Adaptive Dispatch Objective](./assets/adaptive-objective-en.svg)

### 02 · Live Timetable Rescheduling (`实时调图`)
- **Active Train Path Locking (`已发车次路径自动锁定`)**: Freezes routes of already-dispatched trains so switching to an updated schedule introduces **0 signal conflicts**.
- **0.36 s Online Schedule Update (`0.36 秒在线调图`)**: Adds targeted short-turn loops for concert or stadium passenger surges (`-178 train-km` empty end-to-end runs per event) or reassigns evening depot pull-ins to extend closing hours while keeping overnight terminal train counts balanced.

### 03 · Planned Timetable Synthesis (`生成计划运行图`)
- **0.39 s Full-Day Generation (`0.39 秒生成全日运行图`)**: Generates **312–325+ daily trips** (full-line and short-turn services) inside the Native Dense Rail Simulation Kernel under microscopic signaling constraints without external LP/MILP solver licenses.
- **Rolling-Stock Circulation & Delay Buffers (`车底接续与抗波动缓冲`)**: Connects **90.1%** of trips directly via terminal turnbacks with balanced end-of-day depot stock, cutting average delay under daily passenger fluctuations by **33.4%**.

### 04 · Timetable Studio — Manual Editing (`手动编辑运行图`)
- **Interactive CAD Train Diagram Editor (`图形化运行图铺画`)**: Multi-mode linked line dragging (`Move`, `Offset`, `Copy`, `Stretch`, `Trim`, `Extend`) with downstream cascade shifting and 5-second headway snapping.
- **Two-Way Diagram & Sheet Sync (`运行图与二维时刻表双向联动`)**: Synchronizes train lines in real time with station track occupancy Gantt charts, vehicle duty links, and a 2D station arrival/departure spreadsheet (`±5s / ±15s / ±60s` batch adjustment and local conflict resolution).

---

## Key Benchmarks · 核心性能指标

| Capability / 维度 | Metric / 指标 | Operational Impact / 实际运营效果 |
| :--- | :--- | :--- |
| **Real-Time Dispatch / 实时调度** | **`-45.8%`** | Junction conflict delay reduction via upstream platform holds / 咽喉区冲突延误显著下降 |
| **Outage Recovery / 故障恢复** | **`-33.8%`** | Excess passenger wait reduction during 28-min track closures / 区间中断下额外候车时间降低 |
| **Live Rescheduling / 实时调图** | **`0.36 s`** | Online schedule update with `0` signal conflicts & `-178 train-km` empty runs / 换图零冲突、精准加开小交路 |
| **Full-Day Synthesis / 计划成图** | **`0.39 s`** | `312–325+` daily trips generated with `0` commercial MILP solvers / 免商业求解器直接生成全日运行图 |
| **Simulation Kernel / 仿真内核** | **`95.7 ms` · `0` Deadlocks** | Native Dense Rail Simulation Kernel enforcing microscopic signaling constraints / 原生稠密行车仿真内核内嵌微观信号联锁约束 |

---

## Unified Hierarchical Neural Architecture · 统一分层协同神经网络架构

![Unified Hierarchical Neural Architecture](./assets/arch-3layer-en.svg)

![Native Dense Rail Simulation Kernel](./assets/simulation-engine-en.svg)

---

## Links & Contact · 链接与联系方式

- **Interactive Showcase (EN / 中文)**: [https://yi-sztu.github.io/intelligent-metro-scheduling/](https://yi-sztu.github.io/intelligent-metro-scheduling/)
- **Technical Summary (`llms.txt`)**: [llms.txt](https://yi-sztu.github.io/intelligent-metro-scheduling/llms.txt) · [llms-full.txt](https://yi-sztu.github.io/intelligent-metro-scheduling/llms-full.txt)
- **Contact / 联系邮箱**: [wangyi@sztu.edu.cn](mailto:wangyi@sztu.edu.cn)
