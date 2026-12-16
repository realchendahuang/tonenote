"use strict";

/**
 * Tone UI MiniProgram Canvas 2D Chart Engine (11 Standard Charts).
 * Uses canonical Tone UI Light & Dark token palettes aligned with
 * `packages/tokens/src/schema/palettes.ts` and `01-tokens.generated.css`.
 * Works with WeChat `<canvas type="2d">` via `wx.createSelectorQuery()` AND pure Node mock contexts.
 */

const TONE_CHART_TYPES = Object.freeze([
  "ChartCard",
  "BarChart",
  "LineAreaChart",
  "DonutChart",
  "Sparkline",
  "BreakdownBar",
  "ComboChart",
  "HeatmapGrid",
  "MatrixHeatmap",
  "FunnelChart",
  "RadialGauge",
]);

const TONE_CANVAS_THEMES = Object.freeze({
  light: Object.freeze({
    bg: "#ffffff",
    surface: "#fafaf9",
    recessed: "#f3f3f0",
    ink: "#1a1a17",
    inkSecondary: "#383733",
    inkMuted: "#504f4a",
    inkFaint: "#63625d",
    inkOnSolid: "#ffffff",
    border: "#e8e8e3",
    gridLine: "rgba(26, 26, 23, 0.08)",
    series: Object.freeze([
      "#1a1a17",
      "#65645f",
      "#a1a09a",
      "#e54d2e",
      "#29a383",
      "#ffc53d",
      "#5b5bd6",
      "#0090ff",
    ]),
    seq: Object.freeze(["#feebe7", "#f9c6bc", "#ec8e7b", "#e54d2e", "#d13415"]),
    status: Object.freeze({
      success: "#1a7e64",
      warning: "#b87700",
      danger: "#ce2d32",
      destructive: "#ce2d32",
      info: "#2563a8",
      ai: "#5b5bd6",
      neutral: "#65645f",
      accent: "#1a1a17",
    }),
  }),
  dark: Object.freeze({
    bg: "#191918",
    surface: "#111110",
    recessed: "#131312",
    ink: "#f0f0ec",
    inkSecondary: "#d2d0c9",
    inkMuted: "#b3b1a9",
    inkFaint: "#929088",
    inkOnSolid: "#111110",
    border: "#252522",
    gridLine: "rgba(240, 240, 236, 0.09)",
    series: Object.freeze([
      "#f0f0ec",
      "#a8a69e",
      "#706f6c",
      "#e54d2e",
      "#29a383",
      "#ffc53d",
      "#5b5bd6",
      "#0090ff",
    ]),
    seq: Object.freeze(["#3b1813", "#6e2920", "#ac3928", "#e54d2e", "#ff977d"]),
    status: Object.freeze({
      success: "#1fd8a4",
      warning: "#ffc53d",
      danger: "#ff9592",
      destructive: "#ff9592",
      info: "#70b8ff",
      ai: "#b1a9ff",
      neutral: "#a8a69e",
      accent: "#eeeeec",
    }),
  }),
});

function getToneChartPalette(theme = "light", overrides = null) {
  const base = theme === "dark" ? TONE_CANVAS_THEMES.dark : TONE_CANVAS_THEMES.light;
  if (!overrides || typeof overrides !== "object") return base;
  return {
    ...base,
    ...overrides,
    series: Array.isArray(overrides.series) ? overrides.series : base.series,
    seq: Array.isArray(overrides.seq) ? overrides.seq : base.seq,
    status: overrides.status ? { ...base.status, ...overrides.status } : base.status,
  };
}

function resolveColorToken(colorVar, palette, seriesIndex = 0) {
  if (typeof colorVar === "string" && colorVar.trim()) {
    const token = colorVar.trim();
    const chartMatch = token.match(/^--tone-chart-([1-8])$/);
    if (chartMatch) {
      return palette.series[Number(chartMatch[1]) - 1];
    }
    const statusMatch = token.match(
      /^--tone-(success|warning|danger|destructive|info|ai|accent|neutral)$/
    );
    if (statusMatch && palette.status[statusMatch[1]]) {
      return palette.status[statusMatch[1]];
    }
    if (palette.status[token]) {
      return palette.status[token];
    }
    if (token.startsWith("#") || token.startsWith("rgb")) {
      return token;
    }
  }
  return palette.series[seriesIndex % palette.series.length];
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  if (typeof ctx.quadraticCurveTo === "function") {
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
  } else {
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
  }
  ctx.closePath();
}

function drawEmptyNotice(ctx, width, height, text, palette) {
  ctx.save();
  ctx.fillStyle = palette.inkFaint;
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text || "暂无数据", width / 2, height / 2);
  ctx.restore();
}

function formatCompactTick(val) {
  const abs = Math.abs(val);
  if (abs >= 1e6) return `${(val / 1e6).toFixed(1)}M`;
  if (abs >= 1e3) return `${(val / 1e3).toFixed(1)}k`;
  return Number.isInteger(val) ? String(val) : val.toFixed(1);
}

/* ==========================================================================
 * 1. BarChart (Vertical / Horizontal / Grouped / Stacked / 100% Normalized)
 * ========================================================================== */

function drawBarChart(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const height = opts.height || props.height || 220;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const labels = Array.isArray(props.labels) ? props.labels : [];
  const series = Array.isArray(props.series) ? props.series : [];
  if (labels.length === 0 || series.length === 0) {
    drawEmptyNotice(ctx, width, height, props.emptyLabel, palette);
    return { type: "BarChart", drawn: false, barCount: 0 };
  }

  const isHorizontal = props.orientation === "horizontal";
  const stacked = Boolean(props.stacked || props.normalized);
  const normalized = Boolean(props.normalized);
  const pad = isHorizontal
    ? { top: 14, right: 20, bottom: 24, left: 64 }
    : { top: 16, right: 14, bottom: 32, left: 42 };
  const plotW = Math.max(40, width - pad.left - pad.right);
  const plotH = Math.max(40, height - pad.top - pad.bottom);

  let maxVal = 0;
  for (let i = 0; i < labels.length; i += 1) {
    if (stacked) {
      let sum = 0;
      for (const s of series) sum += Math.max(0, Number(s.data?.[i] ?? 0));
      if (sum > maxVal) maxVal = sum;
    } else {
      for (const s of series) {
        const v = Math.max(0, Number(s.data?.[i] ?? 0));
        if (v > maxVal) maxVal = v;
      }
    }
  }
  const scaleMax = normalized ? 100 : maxVal > 0 ? maxVal * 1.12 : 1;

  // Gridlines & ticks
  const ticks = 4;
  ctx.save();
  ctx.font = "10px sans-serif";
  if (props.showGrid !== false) {
    ctx.strokeStyle = palette.gridLine;
    ctx.lineWidth = 1;
    for (let t = 0; t <= ticks; t += 1) {
      const ratio = t / ticks;
      ctx.beginPath();
      if (isHorizontal) {
        const x = pad.left + ratio * plotW;
        ctx.moveTo(x, pad.top);
        ctx.lineTo(x, pad.top + plotH);
        ctx.stroke();
        ctx.fillStyle = palette.inkFaint;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(
          normalized ? `${Math.round(ratio * 100)}%` : formatCompactTick(ratio * scaleMax),
          x,
          pad.top + plotH + 6
        );
      } else {
        const y = pad.top + plotH - ratio * plotH;
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + plotW, y);
        ctx.stroke();
        ctx.fillStyle = palette.inkFaint;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillText(
          normalized ? `${Math.round(ratio * 100)}%` : formatCompactTick(ratio * scaleMax),
          pad.left - 6,
          y
        );
      }
    }
  }

  let barCount = 0;
  const radius = typeof props.barRadius === "number" ? props.barRadius : 4;
  const catStep = (isHorizontal ? plotH : plotW) / labels.length;

  for (let i = 0; i < labels.length; i += 1) {
    const totalForCat =
      series.reduce((acc, s) => acc + Math.max(0, Number(s.data?.[i] ?? 0)), 0) || 1;
    let stackOffset = 0;

    // Category label
    ctx.fillStyle = palette.inkMuted;
    if (isHorizontal) {
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(labels[i]).slice(0, 10), pad.left - 8, pad.top + (i + 0.5) * catStep);
    } else {
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(
        String(labels[i]).slice(0, 8),
        pad.left + (i + 0.5) * catStep,
        pad.top + plotH + 8
      );
    }

    for (let si = 0; si < series.length; si += 1) {
      const rawV = Math.max(0, Number(series[si].data?.[i] ?? 0));
      const v = normalized ? (rawV / totalForCat) * 100 : rawV;
      const frac = Math.min(1, v / scaleMax);
      const color = resolveColorToken(series[si].colorVar, palette, si);
      ctx.fillStyle = color;

      if (isHorizontal) {
        const groupThick = catStep * 0.64;
        const barThick = stacked ? groupThick : groupThick / series.length;
        const y = stacked
          ? pad.top + i * catStep + (catStep - groupThick) / 2
          : pad.top + i * catStep + (catStep - groupThick) / 2 + si * barThick;
        const barLen = Math.max(1, frac * plotW);
        const x = pad.left + (stacked ? (stackOffset / scaleMax) * plotW : 0);
        drawRoundedRectPath(ctx, x, y, barLen, Math.max(2, barThick - 1), radius);
        ctx.fill();
        if (props.showValues && rawV > 0) {
          ctx.fillStyle = palette.inkSecondary;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(formatCompactTick(rawV), x + barLen + 4, y + barThick / 2);
        }
      } else {
        const groupW = catStep * 0.64;
        const barW = stacked ? groupW : groupW / series.length;
        const x = stacked
          ? pad.left + i * catStep + (catStep - groupW) / 2
          : pad.left + i * catStep + (catStep - groupW) / 2 + si * barW;
        const barH = Math.max(1, frac * plotH);
        const yBase = pad.top + plotH - (stacked ? (stackOffset / scaleMax) * plotH : 0);
        const y = yBase - barH;
        drawRoundedRectPath(ctx, x, y, Math.max(2, barW - 1.5), barH, radius);
        ctx.fill();
        if (props.showValues && rawV > 0) {
          ctx.fillStyle = palette.inkSecondary;
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(formatCompactTick(rawV), x + barW / 2, y - 3);
        }
      }
      if (stacked) stackOffset += v;
      barCount += 1;
    }
  }

  // Reference lines
  if (Array.isArray(props.referenceLines)) {
    for (const ref of props.referenceLines) {
      if (typeof ref.value !== "number") continue;
      const ratio = Math.max(0, Math.min(1, ref.value / scaleMax));
      ctx.save();
      ctx.strokeStyle = resolveColorToken(ref.colorVar || "warning", palette, 3);
      if (typeof ctx.setLineDash === "function") ctx.setLineDash([4, 3]);
      ctx.beginPath();
      if (isHorizontal) {
        const x = pad.left + ratio * plotW;
        ctx.moveTo(x, pad.top);
        ctx.lineTo(x, pad.top + plotH);
      } else {
        const y = pad.top + plotH - ratio * plotH;
        ctx.moveTo(pad.left, y);
        ctx.lineTo(pad.left + plotW, y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.restore();
  return { type: "BarChart", drawn: true, barCount };
}

/* ==========================================================================
 * 2. LineAreaChart (Smooth / Linear / Step + Multi-Series + Area Fill)
 * ========================================================================== */

function tracePolyline(ctx, points, curve) {
  if (points.length === 0) return;
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    if (curve === "step") {
      ctx.lineTo(curr.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
    } else if (curve === "smooth" && typeof ctx.quadraticCurveTo === "function") {
      const midX = (prev.x + curr.x) / 2;
      const midY = (prev.y + curr.y) / 2;
      ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
      if (i === points.length - 1) ctx.lineTo(curr.x, curr.y);
    } else {
      ctx.lineTo(curr.x, curr.y);
    }
  }
}

function drawLineAreaChart(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const height = opts.height || props.height || 220;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const labels = Array.isArray(props.labels) ? props.labels : [];
  const series = Array.isArray(props.series) ? props.series : [];
  if (labels.length === 0 || series.length === 0) {
    drawEmptyNotice(ctx, width, height, props.emptyLabel, palette);
    return { type: "LineAreaChart", drawn: false, pointCount: 0 };
  }

  const pad = { top: 16, right: 16, bottom: 30, left: 42 };
  const plotW = Math.max(40, width - pad.left - pad.right);
  const plotH = Math.max(40, height - pad.top - pad.bottom);
  const curve = props.curve || "smooth";
  const stacked = Boolean(props.stacked);

  let maxVal = 0;
  const cumulative = labels.map(() => 0);
  const resolvedSeries = series.map((s) => {
    const vals = labels.map((_, i) => {
      const v = Number(s.data?.[i] ?? 0);
      const safe = Number.isFinite(v) ? v : 0;
      if (stacked) {
        cumulative[i] += Math.max(0, safe);
        if (cumulative[i] > maxVal) maxVal = cumulative[i];
        return cumulative[i];
      }
      if (safe > maxVal) maxVal = safe;
      return safe;
    });
    return { ...s, vals };
  });

  const scaleMax = maxVal > 0 ? maxVal * 1.12 : 1;

  ctx.save();
  ctx.font = "10px sans-serif";
  if (props.showGrid !== false) {
    ctx.strokeStyle = palette.gridLine;
    ctx.lineWidth = 1;
    for (let t = 0; t <= 4; t += 1) {
      const ratio = t / 4;
      const y = pad.top + plotH - ratio * plotH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();
      ctx.fillStyle = palette.inkFaint;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(formatCompactTick(ratio * scaleMax), pad.left - 6, y);
    }
  }

  const xStep = labels.length > 1 ? plotW / (labels.length - 1) : 0;
  ctx.fillStyle = palette.inkMuted;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const labelStride = Math.max(1, Math.ceil(labels.length / 6));
  for (let i = 0; i < labels.length; i += labelStride) {
    const x = pad.left + i * xStep;
    ctx.fillText(String(labels[i]).slice(0, 8), x, pad.top + plotH + 8);
  }

  let pointCount = 0;
  for (let si = 0; si < resolvedSeries.length; si += 1) {
    const s = resolvedSeries[si];
    const color = resolveColorToken(s.colorVar, palette, si);
    const pts = s.vals.map((v, i) => ({
      x: pad.left + (labels.length > 1 ? i * xStep : plotW / 2),
      y: pad.top + plotH - Math.max(0, Math.min(1, v / scaleMax)) * plotH,
    }));

    if (s.area || stacked) {
      ctx.save();
      ctx.beginPath();
      tracePolyline(ctx, pts, curve);
      ctx.lineTo(pts[pts.length - 1].x, pad.top + plotH);
      ctx.lineTo(pts[0].x, pad.top + plotH);
      ctx.closePath();
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    tracePolyline(ctx, pts, curve);
    ctx.stroke();

    ctx.fillStyle = color;
    for (const pt of pts) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      pointCount += 1;
    }
  }

  ctx.restore();
  return { type: "LineAreaChart", drawn: true, pointCount };
}

/* ==========================================================================
 * 3. DonutChart
 * ========================================================================== */

function drawDonutChart(ctx, props, opts = {}) {
  const size = opts.width || props.size || 180;
  const height = opts.height || size;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, size, height);

  const segments = Array.isArray(props.segments) ? props.segments : [];
  const total = segments.reduce((acc, s) => acc + Math.max(0, Number(s.value || 0)), 0);
  if (segments.length === 0 || total <= 0) {
    drawEmptyNotice(ctx, size, height, props.emptyLabel, palette);
    return { type: "DonutChart", drawn: false, segmentCount: 0 };
  }

  const cx = size / 2;
  const cy = height / 2;
  const thickness = typeof props.thickness === "number" ? props.thickness : 22;
  const radius = Math.max(20, Math.min(size, height) / 2 - thickness / 2 - 6);
  const gapAngle = segments.length > 1 ? 0.03 : 0;

  ctx.save();
  let startAngle = -Math.PI / 2;
  let drawnSegments = 0;

  for (let i = 0; i < segments.length; i += 1) {
    const val = Math.max(0, Number(segments[i].value || 0));
    if (val <= 0) continue;
    const sweep = (val / total) * Math.PI * 2;
    const endAngle = startAngle + Math.max(0.02, sweep - gapAngle);
    ctx.beginPath();
    ctx.strokeStyle = resolveColorToken(segments[i].colorVar, palette, i);
    ctx.lineWidth = thickness;
    ctx.lineCap = "butt";
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.stroke();
    startAngle += sweep;
    drawnSegments += 1;
  }

  // Center readout
  ctx.fillStyle = palette.ink;
  ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const centerValue =
    props.centerValue !== undefined && props.centerValue !== ""
      ? String(props.centerValue)
      : formatCompactTick(total);
  ctx.fillText(centerValue, cx, props.centerLabel ? cy - 7 : cy);

  if (props.centerLabel) {
    ctx.fillStyle = palette.inkMuted;
    ctx.font = "11px sans-serif";
    ctx.fillText(String(props.centerLabel), cx, cy + 11);
  }

  ctx.restore();
  return { type: "DonutChart", drawn: true, segmentCount: drawnSegments };
}

/* ==========================================================================
 * 4. Sparkline (Line / Area / Mini Bars + End Dot + Reference Baseline)
 * ========================================================================== */

function drawSparkline(ctx, props, opts = {}) {
  const width = opts.width || props.width || 140;
  const height = opts.height || props.height || 44;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const data = Array.isArray(props.data) ? props.data.map(Number).filter(Number.isFinite) : [];
  if (data.length === 0) {
    return { type: "Sparkline", drawn: false, pointCount: 0 };
  }

  const pad = 5;
  const plotW = Math.max(10, width - pad * 2);
  const plotH = Math.max(10, height - pad * 2);
  const minVal = Math.min(
    ...data,
    typeof props.referenceValue === "number" ? props.referenceValue : data[0]
  );
  const maxVal = Math.max(
    ...data,
    typeof props.referenceValue === "number" ? props.referenceValue : data[0]
  );
  const span = maxVal - minVal || 1;
  const color = resolveColorToken(props.colorVar, palette, 0);

  ctx.save();

  if (typeof props.referenceValue === "number" && Number.isFinite(props.referenceValue)) {
    const ry = pad + plotH - ((props.referenceValue - minVal) / span) * plotH;
    ctx.save();
    ctx.strokeStyle = palette.gridLine;
    if (typeof ctx.setLineDash === "function") ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(pad, ry);
    ctx.lineTo(pad + plotW, ry);
    ctx.stroke();
    ctx.restore();
  }

  if (props.variant === "bars") {
    const barStep = plotW / data.length;
    const barW = Math.max(2, barStep * 0.68);
    ctx.fillStyle = color;
    for (let i = 0; i < data.length; i += 1) {
      const h = Math.max(2, ((data[i] - minVal) / span) * plotH);
      ctx.fillRect(pad + i * barStep + (barStep - barW) / 2, pad + plotH - h, barW, h);
    }
    ctx.restore();
    return { type: "Sparkline", drawn: true, pointCount: data.length };
  }

  const xStep = data.length > 1 ? plotW / (data.length - 1) : 0;
  const pts = data.map((v, i) => ({
    x: pad + (data.length > 1 ? i * xStep : plotW / 2),
    y: pad + plotH - ((v - minVal) / span) * plotH,
  }));

  if (props.variant === "area") {
    ctx.save();
    ctx.beginPath();
    tracePolyline(ctx, pts, "linear");
    ctx.lineTo(pts[pts.length - 1].x, pad + plotH);
    ctx.lineTo(pts[0].x, pad + plotH);
    ctx.closePath();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.75;
  tracePolyline(ctx, pts, "linear");
  ctx.stroke();

  if (props.showEndDot !== false && pts.length > 0) {
    const last = pts[pts.length - 1];
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(last.x, last.y, 2.75, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  return { type: "Sparkline", drawn: true, pointCount: data.length };
}

/* ==========================================================================
 * 5. BreakdownBar
 * ========================================================================== */

function drawBreakdownBar(ctx, props, opts = {}) {
  const width = opts.width || 300;
  const height = opts.height || props.height || 14;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const segments = Array.isArray(props.segments) ? props.segments : [];
  if (segments.length === 0) {
    return { type: "BreakdownBar", drawn: false, segmentCount: 0 };
  }

  const sum = segments.reduce((acc, s) => acc + Math.max(0, Number(s.value || 0)), 0);
  const total =
    typeof props.total === "number" && props.total > sum ? props.total : Math.max(sum, 1);
  const radius = Math.min(height / 2, 6);

  ctx.save();
  // Recessed base track
  drawRoundedRectPath(ctx, 0, 0, width, height, radius);
  ctx.fillStyle = palette.recessed;
  ctx.fill();

  let cursor = 0;
  let drawn = 0;
  const gap = segments.length > 1 ? 1.5 : 0;

  for (let i = 0; i < segments.length; i += 1) {
    const val = Math.max(0, Number(segments[i].value || 0));
    if (val <= 0) continue;
    const segW = Math.max(2, (val / total) * width - gap);
    ctx.fillStyle = resolveColorToken(segments[i].colorVar, palette, i);
    drawRoundedRectPath(
      ctx,
      cursor,
      0,
      Math.min(segW, width - cursor),
      height,
      Math.min(radius, 3)
    );
    ctx.fill();
    cursor += segW + gap;
    drawn += 1;
  }

  ctx.restore();
  return { type: "BreakdownBar", drawn: true, segmentCount: drawn };
}

/* ==========================================================================
 * 6. ComboChart (Dual-Axis Bars + Overlaid Line)
 * ========================================================================== */

function drawComboChart(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const height = opts.height || props.height || 230;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const labels = Array.isArray(props.labels) ? props.labels : [];
  const barSeries = Array.isArray(props.barSeries) ? props.barSeries : [];
  const lineSeries = Array.isArray(props.lineSeries) ? props.lineSeries : [];
  if (labels.length === 0 || (barSeries.length === 0 && lineSeries.length === 0)) {
    drawEmptyNotice(ctx, width, height, props.emptyLabel, palette);
    return { type: "ComboChart", drawn: false, barCount: 0, linePoints: 0 };
  }

  const pad = { top: 18, right: 40, bottom: 32, left: 42 };
  const plotW = Math.max(40, width - pad.left - pad.right);
  const plotH = Math.max(40, height - pad.top - pad.bottom);

  let maxBar = 0;
  for (let i = 0; i < labels.length; i += 1) {
    let sum = 0;
    for (const s of barSeries) {
      const v = Math.max(0, Number(s.data?.[i] ?? 0));
      if (props.stacked) sum += v;
      else if (v > maxBar) maxBar = v;
    }
    if (props.stacked && sum > maxBar) maxBar = sum;
  }
  let maxLine = 0;
  for (const s of lineSeries) {
    for (let i = 0; i < labels.length; i += 1) {
      const v = Number(s.data?.[i] ?? 0);
      if (Number.isFinite(v) && v > maxLine) maxLine = v;
    }
  }
  const leftMax = maxBar > 0 ? maxBar * 1.15 : 1;
  const rightMax = maxLine > 0 ? maxLine * 1.15 : 1;

  ctx.save();
  ctx.font = "10px sans-serif";
  if (props.showGrid !== false) {
    ctx.strokeStyle = palette.gridLine;
    ctx.lineWidth = 1;
    for (let t = 0; t <= 4; t += 1) {
      const ratio = t / 4;
      const y = pad.top + plotH - ratio * plotH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();
      ctx.fillStyle = palette.inkFaint;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(formatCompactTick(ratio * leftMax), pad.left - 5, y);
      if (lineSeries.length > 0) {
        ctx.textAlign = "left";
        ctx.fillText(formatCompactTick(ratio * rightMax), pad.left + plotW + 5, y);
      }
    }
  }

  const catStep = plotW / labels.length;
  let barCount = 0;
  for (let i = 0; i < labels.length; i += 1) {
    ctx.fillStyle = palette.inkMuted;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(
      String(labels[i]).slice(0, 8),
      pad.left + (i + 0.5) * catStep,
      pad.top + plotH + 8
    );

    const groupW = catStep * 0.58;
    let stackBase = 0;
    for (let si = 0; si < barSeries.length; si += 1) {
      const v = Math.max(0, Number(barSeries[si].data?.[i] ?? 0));
      const barH = Math.max(1, (v / leftMax) * plotH);
      const barW = props.stacked ? groupW : groupW / Math.max(1, barSeries.length);
      const x = props.stacked
        ? pad.left + i * catStep + (catStep - groupW) / 2
        : pad.left + i * catStep + (catStep - groupW) / 2 + si * barW;
      const y = pad.top + plotH - (props.stacked ? (stackBase / leftMax) * plotH : 0) - barH;
      ctx.fillStyle = resolveColorToken(barSeries[si].colorVar, palette, si);
      drawRoundedRectPath(ctx, x, y, Math.max(2, barW - 1.5), barH, 3);
      ctx.fill();
      if (props.stacked) stackBase += v;
      barCount += 1;
    }
  }

  let linePoints = 0;
  for (let li = 0; li < lineSeries.length; li += 1) {
    const s = lineSeries[li];
    const color = resolveColorToken(s.colorVar, palette, barSeries.length + li + 2);
    const pts = labels.map((_, i) => {
      const v = Math.max(0, Number(s.data?.[i] ?? 0));
      return {
        x: pad.left + (i + 0.5) * catStep,
        y: pad.top + plotH - Math.min(1, v / rightMax) * plotH,
      };
    });
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    tracePolyline(ctx, pts, "smooth");
    ctx.stroke();

    ctx.fillStyle = color;
    for (const pt of pts) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.75, 0, Math.PI * 2);
      ctx.fill();
      linePoints += 1;
    }
  }

  ctx.restore();
  return { type: "ComboChart", drawn: true, barCount, linePoints };
}

/* ==========================================================================
 * 7. HeatmapGrid (Calendar / Activity Matrix on Tone Sequential Scale)
 * ========================================================================== */

function drawHeatmapGrid(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const height = opts.height || props.height || 150;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const data = Array.isArray(props.data) ? props.data : [];
  if (data.length === 0) {
    drawEmptyNotice(ctx, width, height, props.emptyLabel, palette);
    return { type: "HeatmapGrid", drawn: false, cellCount: 0 };
  }

  const cols = Math.max(1, Number(props.columns || 7));
  const rows = Math.max(1, Math.ceil(data.length / cols));
  const pad = 10;
  const gap = 4;
  const cellW = Math.max(6, (width - pad * 2 - gap * (cols - 1)) / cols);
  const cellH = Math.max(6, (height - pad * 2 - gap * (rows - 1)) / rows);
  const maxVal = Math.max(...data.map((d) => Math.max(0, Number(d.value || 0))), 1);

  ctx.save();
  for (let i = 0; i < data.length; i += 1) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const val = Math.max(0, Number(data[i].value || 0));
    const bucket = val <= 0 ? -1 : Math.min(4, Math.floor((val / maxVal) * 4.99));
    ctx.fillStyle = bucket < 0 ? palette.recessed : palette.seq[bucket];
    const x = pad + col * (cellW + gap);
    const y = pad + row * (cellH + gap);
    drawRoundedRectPath(ctx, x, y, cellW, cellH, 3);
    ctx.fill();
  }
  ctx.restore();
  return { type: "HeatmapGrid", drawn: true, cellCount: data.length };
}

/* ==========================================================================
 * 8. MatrixHeatmap (Labeled 2D Matrix xLabels × yLabels)
 * ========================================================================== */

function drawMatrixHeatmap(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const height = opts.height || props.height || 220;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  const xLabels = Array.isArray(props.xLabels) ? props.xLabels : [];
  const yLabels = Array.isArray(props.yLabels) ? props.yLabels : [];
  const cells = Array.isArray(props.cells) ? props.cells : [];
  if (xLabels.length === 0 || yLabels.length === 0 || cells.length === 0) {
    drawEmptyNotice(ctx, width, height, props.emptyLabel, palette);
    return { type: "MatrixHeatmap", drawn: false, cellCount: 0 };
  }

  const pad = { top: 24, right: 10, bottom: 10, left: 56 };
  const plotW = Math.max(40, width - pad.left - pad.right);
  const plotH = Math.max(40, height - pad.top - pad.bottom);
  const gap = 3;
  const cellW = Math.max(8, (plotW - gap * (xLabels.length - 1)) / xLabels.length);
  const cellH = Math.max(8, (plotH - gap * (yLabels.length - 1)) / yLabels.length);

  const values = cells.map((c) => Number(c.value || 0)).filter(Number.isFinite);
  const minVal = typeof props.minValue === "number" ? props.minValue : Math.min(...values, 0);
  const maxVal = typeof props.maxValue === "number" ? props.maxValue : Math.max(...values, 1);
  const span = maxVal - minVal || 1;

  ctx.save();
  ctx.font = "10px sans-serif";
  ctx.fillStyle = palette.inkMuted;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  for (let xi = 0; xi < xLabels.length; xi += 1) {
    ctx.fillText(
      String(xLabels[xi]).slice(0, 8),
      pad.left + xi * (cellW + gap) + cellW / 2,
      pad.top - 5
    );
  }
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let yi = 0; yi < yLabels.length; yi += 1) {
    ctx.fillText(
      String(yLabels[yi]).slice(0, 9),
      pad.left - 6,
      pad.top + yi * (cellH + gap) + cellH / 2
    );
  }

  let drawnCells = 0;
  for (const cell of cells) {
    const xi = typeof cell.x === "number" ? cell.x : xLabels.indexOf(String(cell.x));
    const yi = typeof cell.y === "number" ? cell.y : yLabels.indexOf(String(cell.y));
    if (xi < 0 || yi < 0 || xi >= xLabels.length || yi >= yLabels.length) continue;
    const val = Number(cell.value || 0);
    const norm = Math.max(0, Math.min(1, (val - minVal) / span));
    const bucket = Math.min(4, Math.floor(norm * 4.99));
    const x = pad.left + xi * (cellW + gap);
    const y = pad.top + yi * (cellH + gap);

    ctx.fillStyle = palette.seq[bucket];
    drawRoundedRectPath(ctx, x, y, cellW, cellH, 4);
    ctx.fill();

    if (props.showValues !== false) {
      ctx.fillStyle = bucket >= 3 ? "#ffffff" : palette.ink;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(formatCompactTick(val), x + cellW / 2, y + cellH / 2);
    }
    drawnCells += 1;
  }

  ctx.restore();
  return { type: "MatrixHeatmap", drawn: true, cellCount: drawnCells };
}

/* ==========================================================================
 * 9. FunnelChart
 * ========================================================================== */

function drawFunnelChart(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const stages = Array.isArray(props.stages) ? props.stages : [];
  const height = opts.height || props.height || Math.max(160, stages.length * 42 + 24);
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  if (stages.length === 0) {
    drawEmptyNotice(ctx, width, height, props.emptyLabel, palette);
    return { type: "FunnelChart", drawn: false, stageCount: 0 };
  }

  const pad = { top: 12, right: 64, bottom: 12, left: 76 };
  const plotW = Math.max(60, width - pad.left - pad.right);
  const plotH = Math.max(40, height - pad.top - pad.bottom);
  const rowStep = plotH / stages.length;
  const barH = Math.max(14, rowStep * 0.68);
  const topVal = Math.max(1, Number(stages[0].value || 0));

  ctx.save();
  ctx.font = "11px sans-serif";
  for (let i = 0; i < stages.length; i += 1) {
    const st = stages[i];
    const val = Math.max(0, Number(st.value || 0));
    const ratio = Math.min(1, val / topVal);
    const barW = Math.max(6, ratio * plotW);
    const y = pad.top + i * rowStep + (rowStep - barH) / 2;
    const x = pad.left + (plotW - barW) / 2;

    // Stage label (left)
    ctx.fillStyle = palette.inkSecondary;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(String(st.label || `S${i + 1}`).slice(0, 10), pad.left - 8, y + barH / 2);

    // Optional comparison ghost bar
    if (typeof st.compareValue === "number" && st.compareValue > 0) {
      const cmpW = Math.max(4, Math.min(1, st.compareValue / topVal) * plotW);
      ctx.fillStyle = palette.recessed;
      drawRoundedRectPath(ctx, pad.left + (plotW - cmpW) / 2, y - 2, cmpW, barH + 4, 4);
      ctx.fill();
    }

    // Main funnel bar
    ctx.fillStyle = resolveColorToken(st.colorVar, palette, i);
    drawRoundedRectPath(ctx, x, y, barW, barH, 5);
    ctx.fill();

    // Right conversion rate / value readout
    const rateText =
      props.showOverallRates !== false
        ? `${formatCompactTick(val)} (${Math.round(ratio * 100)}%)`
        : formatCompactTick(val);
    ctx.fillStyle = palette.inkMuted;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(rateText, pad.left + plotW + 8, y + barH / 2);
  }

  ctx.restore();
  return { type: "FunnelChart", drawn: true, stageCount: stages.length };
}

/* ==========================================================================
 * 10. RadialGauge (Semi-circle 180° or Full 270° Arc + Thresholds)
 * ========================================================================== */

function drawRadialGauge(ctx, props, opts = {}) {
  const size = opts.width || props.size || 180;
  const isSemi = props.variant !== "full";
  const height = opts.height || (isSemi ? Math.round(size * 0.66) : size);
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, size, height);

  const min = Number.isFinite(Number(props.min)) ? Number(props.min) : 0;
  const max =
    Number.isFinite(Number(props.max)) && Number(props.max) > min ? Number(props.max) : min + 100;
  const value = Math.max(
    min,
    Math.min(max, Number.isFinite(Number(props.value)) ? Number(props.value) : min)
  );
  const ratio = (value - min) / (max - min);
  const thickness = typeof props.thickness === "number" ? props.thickness : 16;

  const cx = size / 2;
  const cy = isSemi ? height - 22 : size / 2;
  const radius = Math.max(
    24,
    (isSemi ? Math.min(size / 2, height - 16) : size / 2) - thickness / 2 - 8
  );

  const startAngle = isSemi ? Math.PI : Math.PI * 0.75;
  const totalSweep = isSemi ? Math.PI : Math.PI * 1.5;
  const endAngle = startAngle + totalSweep;
  const valueAngle = startAngle + totalSweep * ratio;

  let activeColor = resolveColorToken(props.colorVar, palette, 0);
  if (Array.isArray(props.thresholds)) {
    for (const th of props.thresholds) {
      if (typeof th.value === "number" && value >= th.value && th.tone) {
        activeColor = resolveColorToken(th.tone, palette, 3);
      }
    }
  }

  ctx.save();
  // Track arc
  ctx.beginPath();
  ctx.strokeStyle = palette.recessed;
  ctx.lineWidth = thickness;
  ctx.lineCap = "round";
  ctx.arc(cx, cy, radius, startAngle, endAngle);
  ctx.stroke();

  // Active value arc
  if (ratio > 0) {
    ctx.beginPath();
    ctx.strokeStyle = activeColor;
    ctx.lineWidth = thickness;
    ctx.lineCap = "round";
    ctx.arc(cx, cy, radius, startAngle, valueAngle);
    ctx.stroke();
  }

  // Value readout
  ctx.fillStyle = palette.ink;
  ctx.font = "bold 20px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(formatCompactTick(value), cx, isSemi ? cy - 22 : cy - 4);

  if (props.label) {
    ctx.fillStyle = palette.inkMuted;
    ctx.font = "11px sans-serif";
    ctx.fillText(String(props.label), cx, isSemi ? cy - 2 : cy + 16);
  }

  if (props.showBounds !== false && isSemi) {
    ctx.fillStyle = palette.inkFaint;
    ctx.font = "10px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(formatCompactTick(min), cx - radius - thickness / 2, cy + 12);
    ctx.textAlign = "right";
    ctx.fillText(formatCompactTick(max), cx + radius + thickness / 2, cy + 12);
  }

  ctx.restore();
  return { type: "RadialGauge", drawn: true, ratio };
}

/* ==========================================================================
 * 11. ChartCard (Canvas Header / Embedded Preview Renderer)
 * ========================================================================== */

function drawChartCard(ctx, props, opts = {}) {
  const width = opts.width || 320;
  const height = opts.height || 140;
  const palette = getToneChartPalette(opts.theme, opts.paletteOverrides);
  ctx.clearRect(0, 0, width, height);

  ctx.save();
  drawRoundedRectPath(ctx, 0.5, 0.5, width - 1, height - 1, 14);
  ctx.fillStyle = palette.bg;
  ctx.fill();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = palette.ink;
  ctx.font = "bold 14px sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(String(props.title || "Chart"), 14, 14);

  if (props.subtitle) {
    ctx.fillStyle = palette.inkMuted;
    ctx.font = "11px sans-serif";
    ctx.fillText(String(props.subtitle), 14, 34);
  }

  if (props.metric !== undefined && props.metric !== "") {
    ctx.fillStyle = palette.ink;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(String(props.metric), 14, 56);
  }

  if (props.delta) {
    const toneKey =
      props.deltaTone === "danger" || props.deltaTone === "destructive"
        ? "danger"
        : props.deltaTone === "success"
          ? "success"
          : "neutral";
    ctx.fillStyle = palette.status[toneKey];
    ctx.font = "12px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(String(props.delta), width - 14, 16);
  }

  if (Array.isArray(props.sparkline) && props.sparkline.length > 1) {
    ctx.save();
    ctx.translate(14, height - 48);
    drawSparkline(
      ctx,
      { data: props.sparkline, variant: "area" },
      {
        width: width - 28,
        height: 36,
        theme: opts.theme,
      }
    );
    ctx.restore();
  }

  ctx.restore();
  return { type: "ChartCard", drawn: true };
}

/* ==========================================================================
 * Unified Dispatcher & WeChat MiniProgram Canvas 2D Bridge
 * ========================================================================== */

const CHART_DRAWERS = Object.freeze({
  ChartCard: drawChartCard,
  BarChart: drawBarChart,
  LineAreaChart: drawLineAreaChart,
  DonutChart: drawDonutChart,
  Sparkline: drawSparkline,
  BreakdownBar: drawBreakdownBar,
  ComboChart: drawComboChart,
  HeatmapGrid: drawHeatmapGrid,
  MatrixHeatmap: drawMatrixHeatmap,
  FunnelChart: drawFunnelChart,
  RadialGauge: drawRadialGauge,
});

function drawToneChart(ctx, chartType, props = {}, opts = {}) {
  const drawer = Object.prototype.hasOwnProperty.call(CHART_DRAWERS, chartType)
    ? CHART_DRAWERS[chartType]
    : null;
  if (!drawer) {
    throw new Error(`Unsupported Tone Canvas chart type: "${String(chartType)}".`);
  }
  return drawer(ctx, props, opts);
}

function detectMiniProgramTheme(explicitTheme) {
  if (explicitTheme === "dark" || explicitTheme === "light") return explicitTheme;
  if (typeof globalThis !== "undefined" && globalThis.wx) {
    const wxApi = globalThis.wx;
    try {
      if (typeof wxApi.getAppBaseInfo === "function") {
        const info = wxApi.getAppBaseInfo();
        if (info && info.theme === "dark") return "dark";
      } else if (typeof wxApi.getSystemInfoSync === "function") {
        const info = wxApi.getSystemInfoSync();
        if (info && info.theme === "dark") return "dark";
      }
    } catch {
      // Fallback to light
    }
  }
  return "light";
}

function getMiniProgramDpr() {
  if (typeof globalThis !== "undefined" && globalThis.wx) {
    const wxApi = globalThis.wx;
    try {
      if (typeof wxApi.getWindowInfo === "function") {
        const win = wxApi.getWindowInfo();
        if (win && typeof win.pixelRatio === "number") return win.pixelRatio;
      } else if (typeof wxApi.getSystemInfoSync === "function") {
        const info = wxApi.getSystemInfoSync();
        if (info && typeof info.pixelRatio === "number") return info.pixelRatio;
      }
    } catch {
      // Fallback to 2
    }
  }
  return 2;
}

/**
 * Production WeChat Mini Program Canvas 2D helper (`wx.createSelectorQuery`).
 */
function renderChartToWxCanvas(componentInstance, selector, chartType, props, opts = {}) {
  return new Promise((resolve) => {
    const wxApi = typeof globalThis !== "undefined" ? globalThis.wx : null;
    if (!wxApi || typeof wxApi.createSelectorQuery !== "function") {
      resolve({ ok: false, reason: "wx.createSelectorQuery unavailable" });
      return;
    }
    const query = componentInstance
      ? wxApi.createSelectorQuery().in(componentInstance)
      : wxApi.createSelectorQuery();
    query
      .select(selector)
      .fields({ node: true, size: true })
      .exec((res) => {
        const entry = Array.isArray(res) ? res[0] : null;
        if (!entry || !entry.node) {
          resolve({ ok: false, reason: "Canvas node not found" });
          return;
        }
        const canvas = entry.node;
        const width = entry.width || opts.width || 300;
        const height = entry.height || opts.height || 200;
        const dpr = getMiniProgramDpr();
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        const ctx = canvas.getContext("2d");
        if (typeof ctx.scale === "function") {
          ctx.scale(dpr, dpr);
        }
        const theme = detectMiniProgramTheme(opts.theme);
        const summary = drawToneChart(ctx, chartType, props, {
          ...opts,
          width,
          height,
          theme,
        });
        resolve({ ok: true, width, height, dpr, theme, summary });
      });
  });
}

/**
 * Pure-Node recording Canvas 2D Context mock for deterministic headless unit tests.
 */
function createMockCanvas2DContext(width = 320, height = 220) {
  const ops = [];
  const state = {
    fillStyle: "#000000",
    strokeStyle: "#000000",
    lineWidth: 1,
    lineCap: "butt",
    font: "12px sans-serif",
    textAlign: "left",
    textBaseline: "alphabetic",
    globalAlpha: 1,
  };
  const stack = [];

  const record = (op, args = {}) => {
    ops.push({
      op,
      ...args,
      fillStyle: state.fillStyle,
      strokeStyle: state.strokeStyle,
      lineWidth: state.lineWidth,
      globalAlpha: state.globalAlpha,
    });
  };

  return {
    width,
    height,
    ops,
    get fillStyle() {
      return state.fillStyle;
    },
    set fillStyle(v) {
      state.fillStyle = v;
    },
    get strokeStyle() {
      return state.strokeStyle;
    },
    set strokeStyle(v) {
      state.strokeStyle = v;
    },
    get lineWidth() {
      return state.lineWidth;
    },
    set lineWidth(v) {
      state.lineWidth = v;
    },
    get lineCap() {
      return state.lineCap;
    },
    set lineCap(v) {
      state.lineCap = v;
    },
    get font() {
      return state.font;
    },
    set font(v) {
      state.font = v;
    },
    get textAlign() {
      return state.textAlign;
    },
    set textAlign(v) {
      state.textAlign = v;
    },
    get textBaseline() {
      return state.textBaseline;
    },
    set textBaseline(v) {
      state.textBaseline = v;
    },
    get globalAlpha() {
      return state.globalAlpha;
    },
    set globalAlpha(v) {
      state.globalAlpha = v;
    },
    save() {
      stack.push({ ...state });
      record("save");
    },
    restore() {
      const prev = stack.pop();
      if (prev) Object.assign(state, prev);
      record("restore");
    },
    clearRect(x, y, w, h) {
      record("clearRect", { x, y, w, h });
    },
    fillRect(x, y, w, h) {
      record("fillRect", { x, y, w, h });
    },
    strokeRect(x, y, w, h) {
      record("strokeRect", { x, y, w, h });
    },
    beginPath() {
      record("beginPath");
    },
    closePath() {
      record("closePath");
    },
    moveTo(x, y) {
      record("moveTo", { x, y });
    },
    lineTo(x, y) {
      record("lineTo", { x, y });
    },
    quadraticCurveTo(cpx, cpy, x, y) {
      record("quadraticCurveTo", { cpx, cpy, x, y });
    },
    bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y) {
      record("bezierCurveTo", { cp1x, cp1y, cp2x, cp2y, x, y });
    },
    arc(x, y, r, startAngle, endAngle) {
      record("arc", { x, y, r, startAngle, endAngle });
    },
    fill() {
      record("fill");
    },
    stroke() {
      record("stroke");
    },
    fillText(text, x, y) {
      record("fillText", { text: String(text), x, y });
    },
    setLineDash(segments) {
      record("setLineDash", { segments: [...segments] });
    },
    translate(x, y) {
      record("translate", { x, y });
    },
    scale(x, y) {
      record("scale", { x, y });
    },
  };
}

module.exports = {
  TONE_CHART_TYPES,
  TONE_CANVAS_THEMES,
  getToneChartPalette,
  resolveColorToken,
  drawBarChart,
  drawLineAreaChart,
  drawDonutChart,
  drawSparkline,
  drawBreakdownBar,
  drawComboChart,
  drawHeatmapGrid,
  drawMatrixHeatmap,
  drawFunnelChart,
  drawRadialGauge,
  drawChartCard,
  drawToneChart,
  renderChartToWxCanvas,
  createMockCanvas2DContext,
};
