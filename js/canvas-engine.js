// ============================================================================
// High-DPI HTML5 Canvas Marey Train Graph & Active Rolling-Stock Engine
// Full Bilingual Support (EN / 中文) · Clean Light-Paper Rendering (#FFFFFF)
// ============================================================================

const PATTERN_LABELS = {
  en: {
    L: "Full-Line Service",
    E: "Express Service",
    L_west: "West Short-Turn",
    L_east: "East Short-Turn",
  },
  zh: {
    L: "全程车",
    E: "大站直达车",
    L_west: "西段小交路",
    L_east: "东段小交路",
  },
};

function formatClock(sec) {
  const s = Math.max(0, Math.round(sec));
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

function formatHHMM(sec) {
  const s = Math.max(0, Math.round(sec));
  const hh = Math.floor(s / 3600);
  const mm = Math.floor((s % 3600) / 60);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

function setupHiDPICanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, Math.floor(rect.width));
  const h = Math.max(110, Math.floor(rect.height));
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function distToSegmentSq(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return (px - x1) ** 2 + (py - y1) ** 2;
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const cx = x1 + t * dx;
  const cy = y1 + t * dy;
  return (px - cx) ** 2 + (py - cy) ** 2;
}

export class DispatchCanvasController {
  constructor(data, lang = "en") {
    this.data = data;
    this.lang = lang;
    this.stations = data.stations;
    this.totalKm = this.stations[this.stations.length - 1].km;

    this.s2Mode = "surge";
    this.s3Plan = "bimodal";
    this.s3Zoom = "full";

    this.s2Segments = [];
    this.s3Segments = [];

    this.bindStage2Hover();
    this.bindStage3Hover();
  }

  setLanguage(lang) {
    this.lang = lang === "zh" ? "zh" : "en";
    this.renderStage2();
    this.renderStage3();
  }

  patternName(code) {
    const map = PATTERN_LABELS[this.lang] || PATTERN_LABELS.en;
    return map[code] || code;
  }

  // --------------------------------------------------------------------------
  // Stage 02 · Live Timetable Rescheduling (Clean Light Paper)
  // --------------------------------------------------------------------------
  renderStage2(hoverTripId = null) {
    const canvas = document.getElementById("canvas-stage2");
    const fleetCanvas = document.getElementById("canvas-stage2-fleet");
    if (!canvas || !fleetCanvas) return;

    const isZh = this.lang === "zh";
    const { ctx, w, h } = setupHiDPICanvas(canvas);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    const pad = { left: 62, right: 20, top: 28, bottom: 26 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;

    const ds =
      this.s2Mode === "surge" ? this.data.stage2_surge : this.data.stage2_extension;
    const [tMin, tMax] = ds.window;

    const xOf = (t) => pad.left + ((t - tMin) / (tMax - tMin)) * pw;
    const yOf = (staIdx) =>
      pad.top + ((this.totalKm - this.stations[staIdx].km) / this.totalKm) * ph;

    // Shaded Locked Active Zone
    const xTrig = xOf(ds.trigger_s);
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(pad.left, pad.top, Math.max(0, xTrig - pad.left), ph);

    if (this.s2Mode === "surge") {
      const xs0 = xOf(ds.surge_start_s);
      const xs1 = xOf(ds.surge_end_s);
      ctx.fillStyle = "rgba(5, 150, 105, 0.06)";
      ctx.fillRect(xs0, pad.top, Math.max(0, xs1 - xs0), ph);
    } else {
      const xOld = xOf(ds.old_close_s);
      const xNew = xOf(ds.new_close_s);
      ctx.fillStyle = "rgba(217, 119, 6, 0.06)";
      ctx.fillRect(xOld, pad.top, Math.max(0, xNew - xOld), ph);
    }

    // Station horizontal lines & labels
    ctx.font = "600 12.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textBaseline = "middle";
    this.stations.forEach((st, idx) => {
      const y = yOf(idx);
      const isOvertake = st.type === "overtake";
      ctx.strokeStyle = isOvertake ? "#bae6fd" : "#e2e8f0";
      ctx.lineWidth = isOvertake ? 1.2 : 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = isOvertake ? "#0369a1" : "#475569";
      ctx.textAlign = "right";
      ctx.fillText(st.code, pad.left - 8, y);
    });

    // Time vertical grid lines (every 30 min)
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let t = Math.ceil(tMin / 1800) * 1800; t <= tMax; t += 1800) {
      const x = xOf(t);
      ctx.strokeStyle = "#edf2f7";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + ph);
      ctx.stroke();

      ctx.fillStyle = "#475569";
      ctx.fillText(formatHHMM(t), x, pad.top + ph + 7);
    }

    // Draw real train trajectories clipped inside plot box
    this.s2Segments = [];
    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.left, pad.top, pw, ph);
    ctx.clip();

    for (const tr of ds.trips) {
      const isHover = tr.id === hoverTripId;
      let stroke = "#0284c7";
      let width = 1.45;
      let dash = [];

      if (tr.locked) {
        stroke = "rgba(100, 116, 139, 0.62)";
        width = 1.25;
      } else if (tr.p !== "L") {
        stroke = "#059669";
        width = 2.15;
        if (tr.d === 2) dash = [5, 3];
      } else if (this.s2Mode === "extension" && tr.s[0][1] >= ds.old_close_s - 600) {
        stroke = "#059669";
        width = 2.1;
      } else {
        stroke = tr.d === 1 ? "#0284c7" : "rgba(2, 132, 199, 0.72)";
        if (tr.d === 2) dash = [4, 3];
      }

      if (isHover) {
        stroke = "#0f172a";
        width = 3.0;
        dash = [];
      }

      ctx.beginPath();
      let started = false;
      let prevX = 0;
      let prevY = 0;

      for (const [sIdx, arrS, depS] of tr.s) {
        const y = yOf(sIdx);
        const xa = xOf(arrS);
        const xd = xOf(depS);
        if (!started) {
          ctx.moveTo(xa, y);
          started = true;
        } else {
          ctx.lineTo(xa, y);
          this.s2Segments.push({ x1: prevX, y1: prevY, x2: xa, y2: y, tr });
        }
        if (xd > xa + 0.5) {
          ctx.lineTo(xd, y);
          this.s2Segments.push({ x1: xa, y1: y, x2: xd, y2: y, tr });
        }
        prevX = xd;
        prevY = y;
      }

      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.strokeRect(pad.left, pad.top, pw, ph);

    // Trigger vertical marker & localized callouts
    ctx.save();
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xTrig, pad.top);
    ctx.lineTo(xTrig, pad.top + ph);
    ctx.stroke();

    ctx.font = '700 13px -apple-system, "Inter", "PingFang SC", "Noto Sans SC", sans-serif';
    ctx.textAlign = "left";
    ctx.fillStyle = "#b45309";
    const trigText =
      this.s2Mode === "surge"
        ? isZh
          ? "14:00 散场大客流 · 在线换图 (0.36 秒)"
          : "14:00 Crowd Surge · Live Schedule Update (0.36 s)"
        : isZh
          ? "21:30 延时命令触发 · 调用拟回库车底"
          : "21:30 Extension Trigger · Reassign Pull-In Trains";
    ctx.fillText(trigText, xTrig + 8, pad.top + 8);

    ctx.fillStyle = "#475569";
    ctx.fillText(isZh ? "已发车锁定区" : "Locked Active Zone", pad.left + 10, pad.top + 8);

    if (this.s2Mode === "extension") {
      const xOld = xOf(ds.old_close_s);
      const xNew = xOf(ds.new_close_s);
      ctx.strokeStyle = "#dc2626";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(xOld, pad.top);
      ctx.lineTo(xOld, pad.top + ph);
      ctx.stroke();
      ctx.fillStyle = "#b91c1c";
      ctx.fillText(isZh ? "22:30 原末班收车" : "22:30 Original Close", xOld + 5, pad.top + ph - 18);

      ctx.strokeStyle = "#059669";
      ctx.beginPath();
      ctx.moveTo(xNew, pad.top);
      ctx.lineTo(xNew, pad.top + ph);
      ctx.stroke();
      ctx.fillStyle = "#047857";
      ctx.fillText(isZh ? "23:30 延时后收车" : "23:30 Extended Close", xNew - (isZh ? 108 : 132), pad.top + 24);
    }
    ctx.restore();

    this.renderStage2Fleet(fleetCanvas);
  }

  renderStage2Fleet(fleetCanvas) {
    const isZh = this.lang === "zh";
    const { ctx, w, h } = setupHiDPICanvas(fleetCanvas);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    const pad = { left: 62, right: 20, top: 24, bottom: 22 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;

    const fs = this.data.fleet_series;
    const ts = fs.ts_hr;
    const tMin = 6.0;
    const tMax = 24.2;
    const maxFleet = 17;

    const xOf = (hr) => pad.left + ((hr - tMin) / (tMax - tMin)) * pw;
    const yOf = (n) => pad.top + ((maxFleet - n) / maxFleet) * ph;

    ctx.font = '700 13px -apple-system, "Inter", "PingFang SC", "Noto Sans SC", sans-serif';
    ctx.fillStyle = "#334155";
    ctx.textAlign = "left";
    ctx.fillText(
      isZh
        ? "在线运用车数对比（灰虚线：原计划 · 实线：调整后方案 · 日终两端收车数平衡）"
        : "Active In-Service Trains (Dashed: Original Plan · Solid: Updated Schedule · Balanced Overnight Stock)",
      pad.left,
      10
    );

    ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, monospace";
    [0, 8, 16].forEach((val) => {
      const y = yOf(val);
      ctx.strokeStyle = val === 16 ? "#fde68a" : "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.textAlign = "right";
      ctx.fillText(`${val}`, pad.left - 8, y + 3);
    });

    ctx.save();
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ts.forEach((hr, i) => {
      const x = xOf(hr);
      const y = yOf(fs.base[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    const activeArr = this.s2Mode === "surge" ? fs.surge : fs.ext;
    const activeColor = this.s2Mode === "surge" ? "#059669" : "#d97706";
    ctx.save();
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ts.forEach((hr, i) => {
      const x = xOf(hr);
      const y = yOf(activeArr[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#64748b";
    ctx.textAlign = "center";
    for (let hr = 6; hr <= 24; hr += 3) {
      ctx.fillText(`${String(hr).padStart(2, "0")}:00`, xOf(hr), pad.top + ph + 14);
    }
  }

  // --------------------------------------------------------------------------
  // Stage 03 · Planned Timetable Synthesis (Clean Light Paper)
  // --------------------------------------------------------------------------
  renderStage3(hoverTripId = null) {
    const canvas = document.getElementById("canvas-stage3");
    if (!canvas) return;

    const { ctx, w, h } = setupHiDPICanvas(canvas);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    const pad = { left: 62, right: 20, top: 20, bottom: 26 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;

    const ds =
      this.s3Plan === "bimodal" ? this.data.stage3_bimodal : this.data.stage3_shortturn;

    const zoomWindows = {
      full: [6 * 3600 - 300, 23 * 3600 + 300],
      am: [7.25 * 3600, 9.25 * 3600],
      mid: [11.5 * 3600, 14.5 * 3600],
      pm: [17.25 * 3600, 22.85 * 3600],
    };
    const [tMin, tMax] = zoomWindows[this.s3Zoom] || zoomWindows.full;
    const span = tMax - tMin;

    const xOf = (t) => pad.left + ((t - tMin) / span) * pw;
    const yOf = (staIdx) =>
      pad.top + ((this.totalKm - this.stations[staIdx].km) / this.totalKm) * ph;

    ctx.font = "600 12.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textBaseline = "middle";
    this.stations.forEach((st, idx) => {
      const y = yOf(idx);
      const isOvertake = st.type === "overtake";
      ctx.strokeStyle = isOvertake ? "#fde68a" : "#e2e8f0";
      ctx.lineWidth = isOvertake ? 1.3 : 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();

      ctx.fillStyle = isOvertake ? "#b45309" : "#475569";
      ctx.textAlign = "right";
      ctx.fillText(st.code, pad.left - 8, y);
    });

    const stepS = span <= 9000 ? 900 : span <= 22000 ? 1800 : 3600;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let t = Math.ceil(tMin / stepS) * stepS; t <= tMax; t += stepS) {
      const x = xOf(t);
      ctx.strokeStyle = "#edf2f7";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + ph);
      ctx.stroke();
      ctx.fillStyle = "#475569";
      ctx.fillText(formatHHMM(t), x, pad.top + ph + 7);
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.left, pad.top, pw, ph);
    ctx.clip();

    this.s3Segments = [];
    const isZoomed = span <= 12000;
    const overtakeDots = [];

    const orderedTrips = [...ds.trips].sort((a, b) => {
      const rank = (p) => (p === "E" ? 3 : p === "L" ? 1 : 2);
      return rank(a.p) - rank(b.p);
    });

    for (const tr of orderedTrips) {
      const tStart = tr.s[0][1];
      const tEnd = tr.s[tr.s.length - 1][2];
      if (tEnd < tMin || tStart > tMax) continue;

      const isHover = tr.id === hoverTripId;
      let stroke = "rgba(2, 132, 199, 0.58)";
      let width = isZoomed ? 1.55 : 0.95;
      let dash = [];

      if (tr.p === "E") {
        stroke = "#dc2626";
        width = isZoomed ? 2.4 : 1.5;
        if (tr.d === 2 && isZoomed) dash = [6, 3];
      } else if (tr.p !== "L") {
        stroke = "#059669";
        width = isZoomed ? 2.1 : 1.3;
        if (tr.d === 2 && isZoomed) dash = [5, 3];
      } else if (tr.d === 2 && isZoomed) {
        stroke = "rgba(2, 132, 199, 0.45)";
        dash = [4, 3];
      }

      if (isHover) {
        stroke = "#0f172a";
        width = 3.1;
        dash = [];
      }

      ctx.beginPath();
      let started = false;
      let prevX = 0;
      let prevY = 0;

      for (const [sIdx, arrS, depS] of tr.s) {
        const y = yOf(sIdx);
        const xa = xOf(arrS);
        const xd = xOf(depS);
        if (!started) {
          ctx.moveTo(xa, y);
          started = true;
        } else {
          ctx.lineTo(xa, y);
          this.s3Segments.push({ x1: prevX, y1: prevY, x2: xa, y2: y, tr });
        }
        if (xd > xa + 0.5) {
          ctx.lineTo(xd, y);
          this.s3Segments.push({ x1: xa, y1: y, x2: xd, y2: y, tr });
        }
        if ((sIdx === 4 || sIdx === 9) && depS - arrS >= 65) {
          overtakeDots.push([(xa + xd) * 0.5, y]);
        }
        prevX = xd;
        prevY = y;
      }

      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.stroke();
    }

    if (span <= 22000) {
      ctx.setLineDash([]);
      for (const [ox, oy] of overtakeDots) {
        ctx.beginPath();
        ctx.arc(ox, oy, isZoomed ? 4.3 : 3.1, 0, Math.PI * 2);
        ctx.fillStyle = "#f59e0b";
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
    }

    ctx.restore();

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.strokeRect(pad.left, pad.top, pw, ph);
  }

  // --------------------------------------------------------------------------
  // Localized Hover Tooltips (EN / 中文)
  // --------------------------------------------------------------------------
  bindStage2Hover() {
    const canvas = document.getElementById("canvas-stage2");
    const tip = document.getElementById("tooltip-stage2");
    if (!canvas || !tip) return;

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = this.findNearest(this.s2Segments, mx, my);

      if (!hit) {
        tip.style.display = "none";
        this.renderStage2(null);
        return;
      }
      this.renderStage2(hit.id);
      const isZh = this.lang === "zh";
      const stateLabel = hit.locked
        ? `<span style="color:#64748b;font-weight:600">${isZh ? "已发车锁定" : "Locked Active"}</span>`
        : `<span style="color:#059669;font-weight:700">${isZh ? "在线调整 / 新增" : "Updated / Added"}</span>`;
      const dirLabel =
        hit.d === 1
          ? isZh
            ? "上行 (HWS → ZLS)"
            : "Eastbound (HWS → ZLS)"
          : isZh
            ? "下行 (ZLS → HWS)"
            : "Westbound (ZLS → HWS)";

      tip.innerHTML = isZh
        ? `
        <div style="font-weight:700;color:#0f294a;margin-bottom:3px;">车次 ${hit.id} · ${this.patternName(hit.p)}</div>
        <div>状态：${stateLabel}</div>
        <div>运行方向：${dirLabel}</div>
        <div>起止时刻：${formatClock(hit.s[0][1])} → ${formatClock(hit.s[hit.s.length - 1][2])}</div>
      `
        : `
        <div style="font-weight:700;color:#0f294a;margin-bottom:3px;">Trip ${hit.id} · ${this.patternName(hit.p)}</div>
        <div>Status: ${stateLabel}</div>
        <div>Direction: ${dirLabel}</div>
        <div>Time: ${formatClock(hit.s[0][1])} → ${formatClock(hit.s[hit.s.length - 1][2])}</div>
      `;
      tip.style.display = "block";
      tip.style.left = `${Math.min(rect.width - 235, Math.max(12, mx + 14))}px`;
      tip.style.top = `${Math.max(12, my - 74)}px`;
    });

    canvas.addEventListener("mouseleave", () => {
      tip.style.display = "none";
      this.renderStage2(null);
    });
  }

  bindStage3Hover() {
    const canvas = document.getElementById("canvas-stage3");
    const tip = document.getElementById("tooltip-stage3");
    if (!canvas || !tip) return;

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const hit = this.findNearest(this.s3Segments, mx, my);

      if (!hit) {
        tip.style.display = "none";
        this.renderStage3(null);
        return;
      }
      this.renderStage3(hit.id);
      const isZh = this.lang === "zh";
      tip.innerHTML = isZh
        ? `
        <div style="font-weight:700;color:#0f294a;margin-bottom:3px;">车次 ${hit.id} · ${this.patternName(hit.p)}</div>
        <div>担当车底：<span style="color:#0284c7;font-weight:600">${hit.v || "自动接续"}</span></div>
        <div>停站调控：+${hit.w} 秒 · 联锁冲突：<span style="color:#059669;font-weight:700">0</span></div>
        <div>起止时刻：${formatClock(hit.s[0][1])} → ${formatClock(hit.s[hit.s.length - 1][2])}</div>
      `
        : `
        <div style="font-weight:700;color:#0f294a;margin-bottom:3px;">Trip ${hit.id} · ${this.patternName(hit.p)}</div>
        <div>Trainset: <span style="color:#0284c7;font-weight:600">${hit.v || "Auto-Linked"}</span></div>
        <div>Dwell Buffer: +${hit.w} s · Conflicts: <span style="color:#059669;font-weight:700">0</span></div>
        <div>Time: ${formatClock(hit.s[0][1])} → ${formatClock(hit.s[hit.s.length - 1][2])}</div>
      `;
      tip.style.display = "block";
      tip.style.left = `${Math.min(rect.width - 235, Math.max(12, mx + 14))}px`;
      tip.style.top = `${Math.max(12, my - 76)}px`;
    });

    canvas.addEventListener("mouseleave", () => {
      tip.style.display = "none";
      this.renderStage3(null);
    });
  }

  findNearest(segments, mx, my) {
    let best = null;
    let bestSq = 64;
    for (const seg of segments) {
      const dSq = distToSegmentSq(mx, my, seg.x1, seg.y1, seg.x2, seg.y2);
      if (dSq < bestSq) {
        bestSq = dSq;
        best = seg.tr;
      }
    }
    return best;
  }
}
