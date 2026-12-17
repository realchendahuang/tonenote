import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 6: Charts (11 Native SwiftUI Canvas Components)
// ChartCard, BarChart, LineAreaChart, DonutChart, Sparkline, BreakdownBar,
// ComboChart, HeatmapGrid, MatrixHeatmap, FunnelChart, RadialGauge
// ============================================================================

// MARK: Shared Chart Data Extraction Helpers

private struct ChartDatum: Identifiable {
    let id: Int
    let label: String
    let value: Double
    let secondaryValue: Double?
}

private func parseChartData(from props: [String: JSONValue]) -> [ChartDatum] {
    let raw = props["data"]?.arrayValue ?? props["items"]?.arrayValue ?? props["points"]?.arrayValue ?? []
    let xKey = props["xKey"]?.stringValue ?? "label"
    let yKey = props["yKey"]?.stringValue ?? "value"
    let secondaryKey = props["lineKey"]?.stringValue ?? "secondary"

    return raw.enumerated().compactMap { idx, entry in
        if let num = entry.doubleValue {
            return ChartDatum(id: idx, label: "\(idx + 1)", value: num, secondaryValue: nil)
        }
        guard let obj = entry.objectValue else { return nil }
        let label = obj[xKey]?.displayString
            ?? obj["name"]?.displayString
            ?? obj["label"]?.displayString
            ?? obj["x"]?.displayString
            ?? "\(idx + 1)"
        let value = obj[yKey]?.doubleValue
            ?? obj["value"]?.doubleValue
            ?? obj["y"]?.doubleValue
            ?? obj["bar"]?.doubleValue
            ?? 0
        let secondary = obj[secondaryKey]?.doubleValue
            ?? obj["line"]?.doubleValue
            ?? obj["rate"]?.doubleValue
        return ChartDatum(id: idx, label: label, value: value, secondaryValue: secondary)
    }
}

private func formatCompactNumber(_ v: Double) -> String {
    let absV = abs(v)
    if absV >= 1_000_000 {
        return String(format: "%.1fM", v / 1_000_000)
    }
    if absV >= 1_000 {
        return String(format: "%.1fK", v / 1_000)
    }
    if v.rounded(.towardZero) == v {
        return String(Int64(v))
    }
    return String(format: "%.1f", v)
}

// MARK: 35. ChartCard

struct ToneChartCardView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let title = ctx.string("title") ?? "Chart"
        let subtitle = ctx.string("subtitle") ?? ctx.string("description")
        let metric = ctx.string("metric") ?? ctx.string("value")
        let badge = ctx.string("badge")
        let children = ctx.renderChildren()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            HStack(alignment: .top) {
                VStack(alignment: .leading, spacing: 2) {
                    Text(title)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                    if let subtitle, !subtitle.isEmpty {
                        Text(subtitle)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
                Spacer(minLength: 8)
                if let metric, !metric.isEmpty {
                    Text(metric)
                        .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeLg, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                }
                if let badge, !badge.isEmpty {
                    Text(badge)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                        .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
                        .background(ToneDesignTokens.Colors.subtle, in: Capsule())
                }
            }

            ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                child
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(ToneDesignTokens.Spacing.cardPadding)
        .background(
            ToneDesignTokens.Colors.card,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.lg, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.lg, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
        )
    }
}

// MARK: 36. BarChart

struct ToneBarChartView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let data = parseChartData(from: ctx.props)
        let title = ctx.string("title")
        let horizontal = (ctx.string("orientation") ?? "vertical").lowercased() == "horizontal"
        let chartHeight = CGFloat(ctx.double("height") ?? 180)
        let maxVal = max(0.0001, data.map(\.value).max() ?? 1)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            if data.isEmpty {
                Text("No chart data")
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
            } else if horizontal {
                VStack(spacing: ToneDesignTokens.Spacing.space2) {
                    ForEach(Array(data.enumerated()), id: \.element.id) { idx, item in
                        let ratio = max(0, min(1, item.value / maxVal))
                        HStack(spacing: ToneDesignTokens.Spacing.space2) {
                            Text(item.label)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                                .frame(width: 72, alignment: .trailing)
                                .lineLimit(1)
                            GeometryReader { geo in
                                ZStack(alignment: .leading) {
                                    RoundedRectangle(cornerRadius: 4, style: .continuous)
                                        .fill(ToneDesignTokens.Colors.recessed)
                                    RoundedRectangle(cornerRadius: 4, style: .continuous)
                                        .fill(ToneDesignTokens.Colors.chartColor(at: idx))
                                        .frame(width: max(4, geo.size.width * ratio))
                                }
                            }
                            .frame(height: 16)
                            Text(formatCompactNumber(item.value))
                                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                .frame(width: 44, alignment: .trailing)
                        }
                    }
                }
            } else {
                VStack(spacing: 6) {
                    Canvas { context, size in
                        let count = data.count
                        guard count > 0 else { return }
                        // Hairline horizontal grid lines
                        for step in 0...3 {
                            let y = size.height * CGFloat(step) / 3.0
                            var gridPath = Path()
                            gridPath.move(to: CGPoint(x: 0, y: y))
                            gridPath.addLine(to: CGPoint(x: size.width, y: y))
                            context.stroke(gridPath, with: .color(ToneDesignTokens.Colors.gridLine), lineWidth: 1)
                        }
                        let slotWidth = size.width / CGFloat(count)
                        let barWidth = max(6, min(36, slotWidth * 0.62))
                        for (idx, item) in data.enumerated() {
                            let ratio = max(0, min(1, item.value / maxVal))
                            let barHeight = max(2, size.height * CGFloat(ratio))
                            let x = slotWidth * CGFloat(idx) + (slotWidth - barWidth) / 2
                            let rect = CGRect(x: x, y: size.height - barHeight, width: barWidth, height: barHeight)
                            let path = Path(roundedRect: rect, cornerRadius: 4)
                            context.fill(path, with: .color(ToneDesignTokens.Colors.chartColor(at: idx)))
                        }
                    }
                    .frame(height: max(100, chartHeight))

                    HStack(spacing: 0) {
                        ForEach(data) { item in
                            Text(item.label)
                                .font(ToneDesignTokens.Typography.sans(11))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                .lineLimit(1)
                                .frame(maxWidth: .infinity)
                        }
                    }
                }
            }
        }
    }
}

// MARK: 37. LineAreaChart

struct ToneLineAreaChartView: View {
    let ctx: ToneComponentRenderContext

    private struct Series {
        let name: String
        let values: [Double]
        let color: Color
    }

    private func extractSeries() -> (labels: [String], series: [Series]) {
        if let rawSeries = ctx.array("series"), !rawSeries.isEmpty {
            let labels = (ctx.array("labels") ?? []).map(\.displayString)
            let parsed = rawSeries.enumerated().compactMap { idx, item -> Series? in
                guard let obj = item.objectValue else { return nil }
                let name = obj["name"]?.stringValue ?? obj["label"]?.stringValue ?? "Series \(idx + 1)"
                let vals = (obj["data"]?.arrayValue ?? obj["values"]?.arrayValue ?? []).compactMap(\.doubleValue)
                return Series(name: name, values: vals, color: ToneDesignTokens.Colors.chartColor(at: idx))
            }
            if !parsed.isEmpty {
                let effectiveLabels = labels.isEmpty ? (0..<(parsed.first?.values.count ?? 0)).map { "\($0 + 1)" } : labels
                return (effectiveLabels, parsed)
            }
        }
        let data = parseChartData(from: ctx.props)
        let values = data.map(\.value)
        return (
            data.map(\.label),
            values.isEmpty ? [] : [Series(name: ctx.string("seriesLabel") ?? "Series", values: values, color: ToneDesignTokens.Colors.chart1)]
        )
    }

    var body: some View {
        let (labels, seriesList) = extractSeries()
        let title = ctx.string("title")
        let showArea = ctx.bool("area") ?? true
        let chartHeight = CGFloat(ctx.double("height") ?? 180)
        let allValues = seriesList.flatMap(\.values)
        let minVal = min(0, allValues.min() ?? 0)
        let maxVal = max(minVal + 0.0001, allValues.max() ?? 1)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            if seriesList.isEmpty {
                Text("No chart data")
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
            } else {
                Canvas { context, size in
                    for step in 0...3 {
                        let y = size.height * CGFloat(step) / 3.0
                        var g = Path()
                        g.move(to: CGPoint(x: 0, y: y))
                        g.addLine(to: CGPoint(x: size.width, y: y))
                        context.stroke(g, with: .color(ToneDesignTokens.Colors.gridLine), lineWidth: 1)
                    }

                    let padTop: CGFloat = 8
                    let padBottom: CGFloat = 8
                    let usableH = max(1, size.height - padTop - padBottom)

                    for series in seriesList where series.values.count >= 2 {
                        let count = series.values.count
                        let stepX = size.width / CGFloat(max(1, count - 1))
                        var linePath = Path()
                        var areaPath = Path()

                        for (idx, v) in series.values.enumerated() {
                            let norm = (v - minVal) / (maxVal - minVal)
                            let pt = CGPoint(x: CGFloat(idx) * stepX, y: padTop + usableH * (1 - CGFloat(norm)))
                            if idx == 0 {
                                linePath.move(to: pt)
                                areaPath.move(to: CGPoint(x: pt.x, y: size.height))
                                areaPath.addLine(to: pt)
                            } else {
                                linePath.addLine(to: pt)
                                areaPath.addLine(to: pt)
                            }
                        }

                        if showArea {
                            areaPath.addLine(to: CGPoint(x: size.width, y: size.height))
                            areaPath.closeSubpath()
                            context.fill(
                                areaPath,
                                with: .linearGradient(
                                    Gradient(colors: [series.color.opacity(0.22), series.color.opacity(0.01)]),
                                    startPoint: CGPoint(x: 0, y: 0),
                                    endPoint: CGPoint(x: 0, y: size.height)
                                )
                            )
                        }

                        context.stroke(
                            linePath,
                            with: .color(series.color),
                            style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round)
                        )
                    }
                }
                .frame(height: max(100, chartHeight))

                if !labels.isEmpty {
                    HStack {
                        Text(labels.first ?? "")
                            .font(ToneDesignTokens.Typography.sans(11))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        Spacer(minLength: 0)
                        if labels.count > 2 {
                            Text(labels[labels.count / 2])
                                .font(ToneDesignTokens.Typography.sans(11))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            Spacer(minLength: 0)
                        }
                        if labels.count > 1 {
                            Text(labels.last ?? "")
                                .font(ToneDesignTokens.Typography.sans(11))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        }
                    }
                }

                if seriesList.count > 1 {
                    HStack(spacing: ToneDesignTokens.Spacing.space3) {
                        ForEach(Array(seriesList.enumerated()), id: \.offset) { _, s in
                            HStack(spacing: 5) {
                                Circle().fill(s.color).frame(width: 7, height: 7)
                                Text(s.name)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            }
                        }
                    }
                }
            }
        }
    }
}

// MARK: 38. DonutChart

struct ToneDonutChartView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let data = parseChartData(from: ctx.props).filter { $0.value > 0 }
        let total = max(0.0001, data.reduce(0) { $0 + $1.value })
        let centerLabel = ctx.string("centerLabel") ?? ctx.string("title") ?? "Total"
        let centerValue = ctx.string("centerValue") ?? formatCompactNumber(total)
        let sizeDim = CGFloat(ctx.double("size") ?? 148)

        HStack(alignment: .center, spacing: ToneDesignTokens.Spacing.space4) {
            ZStack {
                Canvas { context, size in
                    let center = CGPoint(x: size.width / 2, y: size.height / 2)
                    let radius = min(size.width, size.height) / 2 - 12
                    let lineWidth: CGFloat = max(12, radius * 0.34)
                    var startAngle = -Double.pi / 2

                    for (idx, item) in data.enumerated() {
                        let sweep = (item.value / total) * Double.pi * 2
                        let endAngle = startAngle + sweep
                        var arc = Path()
                        arc.addArc(
                            center: center,
                            radius: radius,
                            startAngle: .radians(startAngle),
                            endAngle: .radians(endAngle),
                            clockwise: false
                        )
                        context.stroke(
                            arc,
                            with: .color(ToneDesignTokens.Colors.chartColor(at: idx)),
                            style: StrokeStyle(lineWidth: lineWidth, lineCap: .butt)
                        )
                        startAngle = endAngle
                    }
                }
                .frame(width: sizeDim, height: sizeDim)

                VStack(spacing: 1) {
                    Text(centerValue)
                        .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                    Text(centerLabel)
                        .font(ToneDesignTokens.Typography.sans(10))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                }
            }

            VStack(alignment: .leading, spacing: 6) {
                ForEach(Array(data.enumerated()), id: \.element.id) { idx, item in
                    let pct = Int(((item.value / total) * 100).rounded())
                    HStack(spacing: 6) {
                        RoundedRectangle(cornerRadius: 2)
                            .fill(ToneDesignTokens.Colors.chartColor(at: idx))
                            .frame(width: 9, height: 9)
                        Text(item.label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .lineLimit(1)
                        Spacer(minLength: 6)
                        Text("\(pct)%")
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}

// MARK: 39. Sparkline

struct ToneSparklineCanvas: View {
    let values: [Double]
    let strokeColor: Color
    let showArea: Bool

    var body: some View {
        Canvas { context, size in
            guard values.count >= 2 else { return }
            let minV = values.min() ?? 0
            let maxV = max(minV + 0.0001, values.max() ?? 1)
            let pad: CGFloat = 3
            let usableH = max(1, size.height - pad * 2)
            let stepX = size.width / CGFloat(values.count - 1)

            var path = Path()
            var area = Path()
            var lastPoint = CGPoint.zero

            for (idx, val) in values.enumerated() {
                let norm = (val - minV) / (maxV - minV)
                let pt = CGPoint(x: CGFloat(idx) * stepX, y: pad + usableH * (1 - CGFloat(norm)))
                if idx == 0 {
                    path.move(to: pt)
                    area.move(to: CGPoint(x: pt.x, y: size.height))
                    area.addLine(to: pt)
                } else {
                    path.addLine(to: pt)
                    area.addLine(to: pt)
                }
                lastPoint = pt
            }

            if showArea {
                area.addLine(to: CGPoint(x: size.width, y: size.height))
                area.closeSubpath()
                context.fill(area, with: .color(strokeColor.opacity(0.14)))
            }
            context.stroke(
                path,
                with: .color(strokeColor),
                style: StrokeStyle(lineWidth: 1.75, lineCap: .round, lineJoin: .round)
            )
            let dot = Path(ellipseIn: CGRect(x: lastPoint.x - 2.5, y: lastPoint.y - 2.5, width: 5, height: 5))
            context.fill(dot, with: .color(strokeColor))
        }
    }
}

struct ToneSparklineView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let data = parseChartData(from: ctx.props).map(\.value)
        let style = ToneSemanticStyle.resolve(ctx.string("tone") ?? "accent")
        let showArea = ctx.bool("area") ?? true
        let height = CGFloat(ctx.double("height") ?? 32)
        let label = ctx.string("label")

        HStack(spacing: ToneDesignTokens.Spacing.space2) {
            if let label, !label.isEmpty {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
            }
            ToneSparklineCanvas(values: data, strokeColor: style.tint, showArea: showArea)
                .frame(minWidth: 80, maxWidth: .infinity, minHeight: height, maxHeight: height)
        }
    }
}

// MARK: 40. BreakdownBar

struct ToneBreakdownBarView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let data = parseChartData(from: ctx.props).filter { $0.value > 0 }
        let total = max(0.0001, data.reduce(0) { $0 + $1.value })
        let title = ctx.string("title")

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            GeometryReader { geo in
                HStack(spacing: 2) {
                    ForEach(Array(data.enumerated()), id: \.element.id) { idx, item in
                        let width = max(4, (geo.size.width - CGFloat(max(0, data.count - 1)) * 2) * CGFloat(item.value / total))
                        RoundedRectangle(cornerRadius: 3, style: .continuous)
                            .fill(ToneDesignTokens.Colors.chartColor(at: idx))
                            .frame(width: width)
                    }
                }
            }
            .frame(height: 12)
            .clipShape(Capsule())

            HStack(spacing: ToneDesignTokens.Spacing.space3) {
                ForEach(Array(data.enumerated()), id: \.element.id) { idx, item in
                    let pct = Int(((item.value / total) * 100).rounded())
                    HStack(spacing: 4) {
                        Circle()
                            .fill(ToneDesignTokens.Colors.chartColor(at: idx))
                            .frame(width: 7, height: 7)
                        Text("\(item.label) \(pct)%")
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    }
                }
            }
        }
    }
}

// MARK: 41. ComboChart (Bar + Overlay Line)

struct ToneComboChartView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let data = parseChartData(from: ctx.props)
        let title = ctx.string("title")
        let height = CGFloat(ctx.double("height") ?? 190)
        let maxBar = max(0.0001, data.map(\.value).max() ?? 1)
        let lineVals = data.map { $0.secondaryValue ?? $0.value }
        let maxLine = max(0.0001, lineVals.max() ?? 1)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            Canvas { context, size in
                guard !data.isEmpty else { return }
                for step in 0...3 {
                    let y = size.height * CGFloat(step) / 3.0
                    var grid = Path()
                    grid.move(to: CGPoint(x: 0, y: y))
                    grid.addLine(to: CGPoint(x: size.width, y: y))
                    context.stroke(grid, with: .color(ToneDesignTokens.Colors.gridLine), lineWidth: 1)
                }

                let slotW = size.width / CGFloat(data.count)
                let barW = max(6, min(30, slotW * 0.56))
                var linePath = Path()

                for (idx, item) in data.enumerated() {
                    let barH = max(2, size.height * CGFloat(max(0, item.value / maxBar)))
                    let barX = slotW * CGFloat(idx) + (slotW - barW) / 2
                    let rect = CGRect(x: barX, y: size.height - barH, width: barW, height: barH)
                    context.fill(Path(roundedRect: rect, cornerRadius: 3), with: .color(ToneDesignTokens.Colors.chart2.opacity(0.65)))

                    let lv = item.secondaryValue ?? item.value
                    let pt = CGPoint(
                        x: slotW * CGFloat(idx) + slotW / 2,
                        y: max(6, size.height - size.height * CGFloat(max(0, lv / maxLine)))
                    )
                    if idx == 0 {
                        linePath.move(to: pt)
                    } else {
                        linePath.addLine(to: pt)
                    }
                }

                context.stroke(
                    linePath,
                    with: .color(ToneDesignTokens.Colors.chart4),
                    style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round)
                )
            }
            .frame(height: max(110, height))

            HStack(spacing: 0) {
                ForEach(data) { item in
                    Text(item.label)
                        .font(ToneDesignTokens.Typography.sans(11))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        .lineLimit(1)
                        .frame(maxWidth: .infinity)
                }
            }
        }
    }
}

// MARK: 42. HeatmapGrid

struct ToneHeatmapGridView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let values: [Double] = (ctx.array("data") ?? ctx.array("values") ?? []).compactMap { entry in
            if let num = entry.doubleValue { return num }
            return entry.objectValue?["value"]?.doubleValue ?? entry.objectValue?["count"]?.doubleValue
        }
        let columns = max(1, min(52, ctx.int("columns") ?? 7))
        let title = ctx.string("title")
        let maxVal = max(0.0001, values.max() ?? 1)
        let rows = max(1, (values.count + columns - 1) / columns)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            Canvas { context, size in
                guard !values.isEmpty else { return }
                let gap: CGFloat = 3
                let cellW = max(6, (size.width - gap * CGFloat(columns - 1)) / CGFloat(columns))
                let cellH = max(6, (size.height - gap * CGFloat(rows - 1)) / CGFloat(rows))
                for (idx, val) in values.enumerated() {
                    let r = idx / columns
                    let c = idx % columns
                    let intensity = max(0.08, min(1.0, val / maxVal))
                    let rect = CGRect(
                        x: CGFloat(c) * (cellW + gap),
                        y: CGFloat(r) * (cellH + gap),
                        width: cellW,
                        height: cellH
                    )
                    let color = val <= 0
                        ? ToneDesignTokens.Colors.recessed
                        : ToneDesignTokens.Colors.success.opacity(0.2 + intensity * 0.8)
                    context.fill(Path(roundedRect: rect, cornerRadius: 3), with: .color(color))
                }
            }
            .frame(height: CGFloat(rows) * 18 + CGFloat(max(0, rows - 1)) * 3)
        }
    }
}

// MARK: 43. MatrixHeatmap

struct ToneMatrixHeatmapView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let rowLabels = (ctx.array("rows") ?? ctx.array("yLabels") ?? []).map(\.displayString)
        let colLabels = (ctx.array("columns") ?? ctx.array("xLabels") ?? []).map(\.displayString)
        let rawMatrix = ctx.array("matrix") ?? ctx.array("data") ?? []
        let title = ctx.string("title")

        let grid: [[Double]] = rawMatrix.compactMap { rowVal in
            rowVal.arrayValue?.compactMap(\.doubleValue)
        }
        let flatMax = max(0.0001, grid.flatMap { $0 }.max() ?? 1)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            ScrollView(.horizontal, showsIndicators: false) {
                VStack(alignment: .leading, spacing: 3) {
                    if !colLabels.isEmpty {
                        HStack(spacing: 3) {
                            Spacer().frame(width: 56)
                            ForEach(Array(colLabels.enumerated()), id: \.offset) { _, col in
                                Text(col)
                                    .font(ToneDesignTokens.Typography.sans(10, weight: .medium))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                    .frame(width: 44)
                                    .lineLimit(1)
                            }
                        }
                    }

                    ForEach(Array(grid.enumerated()), id: \.offset) { rIdx, rowVals in
                        HStack(spacing: 3) {
                            Text(rIdx < rowLabels.count ? rowLabels[rIdx] : "R\(rIdx + 1)")
                                .font(ToneDesignTokens.Typography.sans(10, weight: .medium))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                .frame(width: 56, alignment: .trailing)
                                .lineLimit(1)
                            ForEach(Array(rowVals.enumerated()), id: \.offset) { _, val in
                                let intensity = max(0.05, min(1.0, val / flatMax))
                                let highIntensity = intensity > 0.55
                                ZStack {
                                    RoundedRectangle(cornerRadius: 4, style: .continuous)
                                        .fill(
                                            highIntensity
                                                ? ToneDesignTokens.Colors.infoSolid
                                                : ToneDesignTokens.Colors.infoSolid.opacity(0.10 + intensity * 0.42)
                                        )
                                    Text(formatCompactNumber(val))
                                        .font(ToneDesignTokens.Typography.mono(10, weight: .medium))
                                        .foregroundStyle(highIntensity ? ToneDesignTokens.Colors.onInfo : ToneDesignTokens.Colors.ink)
                                }
                                .frame(width: 44, height: 28)
                            }
                        }
                    }
                }
            }
        }
    }
}

// MARK: 44. FunnelChart

struct ToneFunnelChartView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let data = parseChartData(from: ctx.props)
        let title = ctx.string("title")
        let topVal = max(0.0001, data.first?.value ?? 1)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let title, !title.isEmpty {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            VStack(spacing: 6) {
                ForEach(Array(data.enumerated()), id: \.element.id) { idx, stage in
                    let ratio = max(0.12, min(1.0, stage.value / topVal))
                    let pct = Int(((stage.value / topVal) * 100).rounded())
                    HStack(spacing: ToneDesignTokens.Spacing.space2) {
                        Text(stage.label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .frame(width: 84, alignment: .trailing)
                            .lineLimit(1)

                        GeometryReader { geo in
                            let w = geo.size.width * ratio
                            HStack {
                                Spacer(minLength: 0)
                                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                                    .fill(ToneDesignTokens.Colors.chartColor(at: idx))
                                    .frame(width: w, height: 24)
                                Spacer(minLength: 0)
                            }
                        }
                        .frame(height: 24)

                        Text("\(formatCompactNumber(stage.value)) (\(pct)%)")
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            .frame(width: 88, alignment: .trailing)
                    }
                }
            }
        }
    }
}

// MARK: 45. RadialGauge

struct ToneRadialGaugeView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let minVal = ctx.double("min") ?? 0
        let maxVal = max(minVal + 0.0001, ctx.double("max") ?? 100)
        let value = min(maxVal, max(minVal, ctx.double("value") ?? 0))
        let fraction = (value - minVal) / (maxVal - minVal)
        let label = ctx.string("label") ?? ctx.string("title")
        let unit = ctx.string("unit") ?? "%"
        let style = ToneSemanticStyle.resolve(ctx.string("tone") ?? "accent")
        let diameter = CGFloat(ctx.double("size") ?? 148)

        VStack(spacing: ToneDesignTokens.Spacing.space1) {
            ZStack {
                Canvas { context, size in
                    let center = CGPoint(x: size.width / 2, y: size.height / 2)
                    let radius = min(size.width, size.height) / 2 - 12
                    let startAngle = Angle.degrees(135)
                    let endAngle = Angle.degrees(405)
                    let sweepEnd = Angle.degrees(135 + 270 * fraction)

                    var track = Path()
                    track.addArc(center: center, radius: radius, startAngle: startAngle, endAngle: endAngle, clockwise: false)
                    context.stroke(
                        track,
                        with: .color(ToneDesignTokens.Colors.recessed),
                        style: StrokeStyle(lineWidth: 12, lineCap: .round)
                    )

                    var fill = Path()
                    fill.addArc(center: center, radius: radius, startAngle: startAngle, endAngle: sweepEnd, clockwise: false)
                    context.stroke(
                        fill,
                        with: .color(style.solid),
                        style: StrokeStyle(lineWidth: 12, lineCap: .round)
                    )
                }
                .frame(width: diameter, height: diameter)

                VStack(spacing: 2) {
                    Text("\(formatCompactNumber(value))\(unit)")
                        .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeLg, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                    if let label, !label.isEmpty {
                        Text(label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
            }
        }
        .frame(maxWidth: .infinity)
    }
}
