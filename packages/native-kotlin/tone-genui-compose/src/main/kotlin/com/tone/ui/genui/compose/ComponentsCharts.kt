package com.tone.ui.genui.compose

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.asDoubleOrNull
import com.tone.ui.genui.core.asIntOrNull
import com.tone.ui.genui.core.asStringOrNull
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonObject
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Group 6: Charts (11 standard components — ALL rendered natively with Compose Canvas!)
 * ChartCard, BarChart, LineAreaChart, DonutChart, Sparkline, BreakdownBar,
 * ComboChart, HeatmapGrid, MatrixHeatmap, FunnelChart, RadialGauge
 */

private fun chartSeriesColor(index: Int, colors: ToneExtendedColors): Color =
    colors.chartPalette[index % colors.chartPalette.size]

private fun sequentialBucketColor(ratio: Float, colors: ToneExtendedColors): Color {
    val seq = colors.chartSequentialPalette
    val idx = (ratio.coerceIn(0f, 1f) * (seq.size - 1)).roundToInt().coerceIn(0, seq.lastIndex)
    return seq[idx]
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ChartLegend(items: List<Pair<String, Color>>) {
    if (items.isEmpty()) return
    val colors = ToneTheme.colors
    FlowRow(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        for ((label, swatch) in items) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
            ) {
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(swatch))
                Text(
                    text = label,
                    color = colors.inkMuted,
                    fontSize = ToneTokens.Typography.size2xs,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
            }
        }
    }
}

// 1. ChartCard
@Composable
public fun ToneChartCardView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title") ?: "Chart"
    val subtitle = ctx.props.str("subtitle") ?: ctx.props.str("description")
    val footnote = ctx.props.str("footnote")
    val badge = ctx.props.str("badge")
    val shape = RoundedCornerShape(ToneTokens.Radius.lg)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.card, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.cardPadding),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Top,
        ) {
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(
                    text = title,
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeLg,
                    fontWeight = FontWeight.SemiBold,
                )
                if (!subtitle.isNullOrBlank()) {
                    Text(text = subtitle, color = colors.inkMuted, fontSize = ToneTokens.Typography.sizeSm)
                }
            }
            if (!badge.isNullOrBlank()) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(ToneTokens.Radius.sm))
                        .background(colors.subtle)
                        .border(1.dp, colors.border, RoundedCornerShape(ToneTokens.Radius.sm))
                        .padding(horizontal = 8.dp, vertical = 2.dp),
                ) {
                    Text(text = badge, color = colors.inkMuted, fontSize = ToneTokens.Typography.size2xs)
                }
            }
        }
        ctx.renderChildren()
        if (!footnote.isNullOrBlank()) {
            Text(text = footnote, color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
        }
    }
}

// 2. BarChart (Vertical or Horizontal)
@Composable
public fun ToneBarChartView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val data = ctx.props.arr("data").mapNotNull { it as? JsonObject }
    val horizontal = ctx.props.str("orientation") == "horizontal"
    val heightDp = (ctx.props.int("height", 200) ?: 200).coerceIn(100, 480).dp

    val points = data.mapIndexed { i, item ->
        val label = item["label"].asStringOrNull() ?: item["name"].asStringOrNull() ?: item["x"].asStringOrNull() ?: "#${i + 1}"
        val value = item["value"].asDoubleOrNull() ?: item["y"].asDoubleOrNull() ?: 0.0
        label to value
    }
    val maxVal = (points.maxOfOrNull { it.second } ?: 1.0).coerceAtLeast(1e-6)

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Canvas(modifier = Modifier.fillMaxWidth().height(heightDp)) {
            if (points.isEmpty()) return@Canvas
            val gridSteps = 4
            if (!horizontal) {
                for (g in 0..gridSteps) {
                    val y = size.height * g / gridSteps.toFloat()
                    drawLine(colors.gridLine, Offset(0f, y), Offset(size.width, y), strokeWidth = 1.dp.toPx())
                }
                val slotW = size.width / points.size.toFloat()
                val barW = (slotW * 0.62f).coerceAtLeast(4f)
                val padX = (slotW - barW) / 2f
                points.forEachIndexed { idx, (_, value) ->
                    val frac = (value / maxVal).toFloat().coerceIn(0f, 1f)
                    val barH = size.height * frac
                    drawRoundRect(
                        color = chartSeriesColor(idx, colors),
                        topLeft = Offset(idx * slotW + padX, size.height - barH),
                        size = Size(barW, barH),
                        cornerRadius = CornerRadius(4.dp.toPx(), 4.dp.toPx()),
                    )
                }
            } else {
                val slotH = size.height / points.size.toFloat()
                val barH = (slotH * 0.62f).coerceAtLeast(4f)
                val padY = (slotH - barH) / 2f
                points.forEachIndexed { idx, (_, value) ->
                    val frac = (value / maxVal).toFloat().coerceIn(0f, 1f)
                    val barW = size.width * frac
                    drawRoundRect(
                        color = chartSeriesColor(idx, colors),
                        topLeft = Offset(0f, idx * slotH + padY),
                        size = Size(barW, barH),
                        cornerRadius = CornerRadius(4.dp.toPx(), 4.dp.toPx()),
                    )
                }
            }
        }
        if (points.isNotEmpty()) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                for ((label, value) in points.take(8)) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(label, color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs, maxLines = 1)
                        Text(
                            text = if (value == value.toLong().toDouble()) value.toLong().toString() else String.format("%.1f", value),
                            color = colors.inkMuted,
                            fontSize = ToneTokens.Typography.size2xs,
                            fontFamily = FontFamily.Monospace,
                        )
                    }
                }
            }
        }
    }
}

// 3. LineAreaChart (Multi-series line + translucent area fill)
@Composable
public fun ToneLineAreaChartView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val heightDp = (ctx.props.int("height", 200) ?: 200).coerceIn(100, 480).dp
    val showArea = ctx.props.bool("area", true)
    val rawSeries = ctx.props.arr("series").mapNotNull { it as? JsonObject }
    val rawData = ctx.props.arr("data")

    val seriesList: List<Pair<String, List<Double>>> = if (rawSeries.isNotEmpty()) {
        rawSeries.mapIndexed { idx, s ->
            val name = s["name"].asStringOrNull() ?: s["label"].asStringOrNull() ?: "Series ${idx + 1}"
            val vals = (s["data"] as? JsonArray ?: s["values"] as? JsonArray)
                ?.mapNotNull { el ->
                    el.asDoubleOrNull() ?: (el as? JsonObject)?.get("value").asDoubleOrNull()
                        ?: (el as? JsonObject)?.get("y").asDoubleOrNull()
                } ?: emptyList()
            name to vals
        }
    } else {
        val vals = rawData.mapNotNull { el ->
            el.asDoubleOrNull() ?: (el as? JsonObject)?.get("value").asDoubleOrNull()
                ?: (el as? JsonObject)?.get("y").asDoubleOrNull()
        }
        listOf((ctx.props.str("label") ?: "Series") to vals)
    }

    val allValues = seriesList.flatMap { it.second }
    val minV = allValues.minOrNull() ?: 0.0
    val maxV = allValues.maxOrNull() ?: 1.0
    val span = (maxV - minV).takeIf { it > 1e-9 } ?: 1.0

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Canvas(modifier = Modifier.fillMaxWidth().height(heightDp)) {
            for (g in 0..4) {
                val y = size.height * g / 4f
                drawLine(colors.gridLine, Offset(0f, y), Offset(size.width, y), strokeWidth = 1.dp.toPx())
            }
            val topPad = 8.dp.toPx()
            val usableH = (size.height - topPad * 2f).coerceAtLeast(1f)

            seriesList.forEachIndexed { sIdx, (_, values) ->
                if (values.size < 2) return@forEachIndexed
                val strokeColor = chartSeriesColor(sIdx, colors)
                val linePath = Path()
                val areaPath = Path()
                val coords = values.mapIndexed { i, v ->
                    val x = size.width * i.toFloat() / (values.size - 1).toFloat()
                    val y = topPad + usableH * (1f - ((v - minV) / span).toFloat())
                    Offset(x, y)
                }
                coords.forEachIndexed { i, pt ->
                    if (i == 0) {
                        linePath.moveTo(pt.x, pt.y)
                        areaPath.moveTo(pt.x, size.height)
                        areaPath.lineTo(pt.x, pt.y)
                    } else {
                        linePath.lineTo(pt.x, pt.y)
                        areaPath.lineTo(pt.x, pt.y)
                    }
                }
                if (showArea) {
                    areaPath.lineTo(coords.last().x, size.height)
                    areaPath.close()
                    drawPath(areaPath, color = strokeColor.copy(alpha = 0.14f))
                }
                drawPath(
                    path = linePath,
                    color = strokeColor,
                    style = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round),
                )
                for (pt in coords) {
                    drawCircle(color = strokeColor, radius = 3.dp.toPx(), center = pt)
                }
            }
        }
        ChartLegend(seriesList.mapIndexed { idx, (name, _) -> name to chartSeriesColor(idx, colors) })
    }
}

// 4. DonutChart
@Composable
public fun ToneDonutChartView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val data = ctx.props.arr("data").mapNotNull { it as? JsonObject }
    val sizeDp = (ctx.props.int("size", 180) ?: 180).coerceIn(100, 320).dp
    val thicknessDp = (ctx.props.int("thickness", 24) ?: 24).coerceIn(8, 56).dp
    val centerLabel = ctx.props.str("centerLabel")

    val slices = data.mapIndexed { i, obj ->
        val label = obj["label"].asStringOrNull() ?: obj["name"].asStringOrNull() ?: "Slice ${i + 1}"
        val value = (obj["value"].asDoubleOrNull() ?: 0.0).coerceAtLeast(0.0)
        label to value
    }
    val total = slices.sumOf { it.second }.coerceAtLeast(1e-6)

    Column(
        modifier = Modifier.fillMaxWidth(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
    ) {
        Box(modifier = Modifier.size(sizeDp), contentAlignment = Alignment.Center) {
            Canvas(modifier = Modifier.size(sizeDp)) {
                val strokePx = thicknessDp.toPx()
                val inset = strokePx / 2f
                val arcSize = Size(size.width - strokePx, size.height - strokePx)
                var startAngle = -90f
                slices.forEachIndexed { idx, (_, value) ->
                    val sweep = ((value / total) * 360.0).toFloat()
                    if (sweep > 0f) {
                        drawArc(
                            color = chartSeriesColor(idx, colors),
                            startAngle = startAngle,
                            sweepAngle = (sweep - 1.5f).coerceAtLeast(0.5f),
                            useCenter = false,
                            topLeft = Offset(inset, inset),
                            size = arcSize,
                            style = Stroke(width = strokePx, cap = StrokeCap.Butt),
                        )
                        startAngle += sweep
                    }
                }
            }
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(
                    text = if (total == total.toLong().toDouble()) total.toLong().toString() else String.format("%.1f", total),
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeXl,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                )
                if (!centerLabel.isNullOrBlank()) {
                    Text(text = centerLabel, color = colors.inkMuted, fontSize = ToneTokens.Typography.size2xs)
                }
            }
        }
        ChartLegend(
            slices.mapIndexed { idx, (label, v) ->
                val pct = ((v / total) * 100.0).roundToInt()
                "$label ($pct%)" to chartSeriesColor(idx, colors)
            }
        )
    }
}

// 5. Sparkline
@Composable
public fun ToneSparklineView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val values = ctx.props.dblList("data").ifEmpty { ctx.props.dblList("values") }
    val heightDp = (ctx.props.int("height", 36) ?: 36).coerceIn(18, 120).dp
    val tone = ctx.props.str("tone", "accent")
    val strokeColor = resolveToneSemanticPalette(tone, colors).base

    Canvas(modifier = Modifier.fillMaxWidth().height(heightDp)) {
        if (values.size < 2) return@Canvas
        val minV = values.minOrNull() ?: 0.0
        val maxV = values.maxOrNull() ?: 1.0
        val span = (maxV - minV).takeIf { it > 1e-9 } ?: 1.0
        val pad = 4.dp.toPx()
        val usableH = (size.height - pad * 2f).coerceAtLeast(1f)
        val path = Path()
        var lastPt = Offset.Zero
        values.forEachIndexed { i, v ->
            val x = size.width * i.toFloat() / (values.size - 1).toFloat()
            val y = pad + usableH * (1f - ((v - minV) / span).toFloat())
            lastPt = Offset(x, y)
            if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
        }
        drawPath(path, color = strokeColor, style = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round))
        drawCircle(color = strokeColor, radius = 3.5.dp.toPx(), center = lastPt)
    }
}

// 6. BreakdownBar
@Composable
public fun ToneBreakdownBarView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val segments = ctx.props.arr("segments").ifEmpty { ctx.props.arr("data") }.mapNotNull { it as? JsonObject }
    val items = segments.mapIndexed { i, s ->
        val label = s["label"].asStringOrNull() ?: s["name"].asStringOrNull() ?: "Part ${i + 1}"
        val value = (s["value"].asDoubleOrNull() ?: 0.0).coerceAtLeast(0.0)
        label to value
    }
    val total = items.sumOf { it.second }.coerceAtLeast(1e-6)
    val barShape = RoundedCornerShape(ToneTokens.Radius.pill)

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Canvas(modifier = Modifier.fillMaxWidth().height(14.dp).clip(barShape)) {
            var cursorX = 0f
            val gap = 2.dp.toPx()
            items.forEachIndexed { idx, (_, value) ->
                val segW = (size.width * (value / total).toFloat() - gap).coerceAtLeast(1f)
                drawRect(
                    color = chartSeriesColor(idx, colors),
                    topLeft = Offset(cursorX, 0f),
                    size = Size(segW, size.height),
                )
                cursorX += segW + gap
            }
        }
        ChartLegend(
            items.mapIndexed { idx, (label, v) ->
                val pct = ((v / total) * 100.0).roundToInt()
                "$label · $pct%" to chartSeriesColor(idx, colors)
            }
        )
    }
}

// 7. ComboChart (Column bars + overlaid trend line)
@Composable
public fun ToneComboChartView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val data = ctx.props.arr("data").mapNotNull { it as? JsonObject }
    val heightDp = (ctx.props.int("height", 220) ?: 220).coerceIn(120, 480).dp
    val barLabel = ctx.props.str("barLabel") ?: "Volume"
    val lineLabel = ctx.props.str("lineLabel") ?: "Trend"

    val bars = data.map { it["bar"].asDoubleOrNull() ?: it["value"].asDoubleOrNull() ?: 0.0 }
    val lineVals = data.map { it["line"].asDoubleOrNull() ?: it["trend"].asDoubleOrNull() ?: 0.0 }
    val maxBar = (bars.maxOrNull() ?: 1.0).coerceAtLeast(1e-6)
    val minLine = lineVals.minOrNull() ?: 0.0
    val maxLine = lineVals.maxOrNull() ?: 1.0
    val lineSpan = (maxLine - minLine).takeIf { it > 1e-9 } ?: 1.0

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Canvas(modifier = Modifier.fillMaxWidth().height(heightDp)) {
            if (bars.isEmpty()) return@Canvas
            for (g in 0..4) {
                val y = size.height * g / 4f
                drawLine(colors.gridLine, Offset(0f, y), Offset(size.width, y), strokeWidth = 1.dp.toPx())
            }
            val slotW = size.width / bars.size.toFloat()
            val barW = (slotW * 0.56f).coerceAtLeast(4f)
            val padX = (slotW - barW) / 2f

            bars.forEachIndexed { i, v ->
                val h = size.height * (v / maxBar).toFloat().coerceIn(0f, 1f)
                drawRoundRect(
                    color = colors.chart2.copy(alpha = 0.65f),
                    topLeft = Offset(i * slotW + padX, size.height - h),
                    size = Size(barW, h),
                    cornerRadius = CornerRadius(3.dp.toPx(), 3.dp.toPx()),
                )
            }

            if (lineVals.size >= 2) {
                val path = Path()
                val padY = 10.dp.toPx()
                val usableH = (size.height - padY * 2f).coerceAtLeast(1f)
                val pts = lineVals.mapIndexed { i, v ->
                    val cx = i * slotW + slotW / 2f
                    val cy = padY + usableH * (1f - ((v - minLine) / lineSpan).toFloat())
                    Offset(cx, cy)
                }
                pts.forEachIndexed { i, pt ->
                    if (i == 0) path.moveTo(pt.x, pt.y) else path.lineTo(pt.x, pt.y)
                }
                drawPath(path, color = colors.chart4, style = Stroke(width = 2.5.dp.toPx(), cap = StrokeCap.Round))
                for (pt in pts) {
                    drawCircle(color = colors.chart4, radius = 3.5.dp.toPx(), center = pt)
                }
            }
        }
        ChartLegend(listOf(barLabel to colors.chart2, lineLabel to colors.chart4))
    }
}

// 8. HeatmapGrid (Calendar / activity intensity grid)
@Composable
public fun ToneHeatmapGridView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val cells = ctx.props.arr("data").mapNotNull { el ->
        el.asDoubleOrNull() ?: (el as? JsonObject)?.get("value").asDoubleOrNull()
            ?: (el as? JsonObject)?.get("count").asDoubleOrNull()
    }
    val columns = (ctx.props.int("columns", 14) ?: 14).coerceIn(1, 53)
    val rows = max(1, (cells.size + columns - 1) / columns)
    val maxVal = (cells.maxOrNull() ?: 1.0).coerceAtLeast(1e-6)
    val gridHeight = (rows * 18).coerceIn(36, 260).dp

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Canvas(modifier = Modifier.fillMaxWidth().height(gridHeight)) {
            val gap = 3.dp.toPx()
            val cellW = ((size.width - gap * (columns - 1)) / columns.toFloat()).coerceAtLeast(4f)
            val cellH = ((size.height - gap * (rows - 1)) / rows.toFloat()).coerceAtLeast(4f)
            cells.forEachIndexed { idx, value ->
                val r = idx / columns
                val c = idx % columns
                val ratio = (value / maxVal).toFloat().coerceIn(0f, 1f)
                val fill = if (value <= 0.0) colors.recessed else sequentialBucketColor(ratio, colors)
                drawRoundRect(
                    color = fill,
                    topLeft = Offset(c * (cellW + gap), r * (cellH + gap)),
                    size = Size(cellW, cellH),
                    cornerRadius = CornerRadius(3.dp.toPx(), 3.dp.toPx()),
                )
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(4.dp, Alignment.End),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("Less", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
            for (swatch in colors.chartSequentialPalette) {
                Box(modifier = Modifier.size(10.dp).clip(RoundedCornerShape(2.dp)).background(swatch))
            }
            Text("More", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
        }
    }
}

// 9. MatrixHeatmap (2D Row x Column matrix)
@Composable
public fun ToneMatrixHeatmapView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val rowLabels = ctx.props.strList("rows")
    val colLabels = ctx.props.strList("columns")
    val rawMatrix = ctx.props.arr("data")

    val matrix: List<List<Double>> = rawMatrix.mapNotNull { rowEl ->
        (rowEl as? JsonArray)?.map { it.asDoubleOrNull() ?: 0.0 }
    }
    val rowCount = max(matrix.size, rowLabels.size).coerceAtLeast(1)
    val colCount = max(matrix.maxOfOrNull { it.size } ?: 0, colLabels.size).coerceAtLeast(1)
    val flat = matrix.flatten()
    val minV = flat.minOrNull() ?: 0.0
    val maxV = flat.maxOrNull() ?: 1.0
    val span = (maxV - minV).takeIf { it > 1e-9 } ?: 1.0
    val matrixHeight = (rowCount * 32).coerceIn(64, 320).dp

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
    ) {
        if (colLabels.isNotEmpty()) {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceEvenly) {
                for (c in colLabels) {
                    Text(c, color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs, maxLines = 1)
                }
            }
        }
        Canvas(modifier = Modifier.fillMaxWidth().height(matrixHeight)) {
            val gap = 3.dp.toPx()
            val cellW = ((size.width - gap * (colCount - 1)) / colCount.toFloat()).coerceAtLeast(6f)
            val cellH = ((size.height - gap * (rowCount - 1)) / rowCount.toFloat()).coerceAtLeast(6f)
            for (r in 0 until rowCount) {
                val rowVals = matrix.getOrNull(r) ?: emptyList()
                for (c in 0 until colCount) {
                    val v = rowVals.getOrNull(c) ?: 0.0
                    val ratio = ((v - minV) / span).toFloat().coerceIn(0f, 1f)
                    drawRoundRect(
                        color = sequentialBucketColor(ratio, colors),
                        topLeft = Offset(c * (cellW + gap), r * (cellH + gap)),
                        size = Size(cellW, cellH),
                        cornerRadius = CornerRadius(4.dp.toPx(), 4.dp.toPx()),
                    )
                }
            }
        }
        if (rowLabels.isNotEmpty()) {
            Text(
                text = "Rows: ${rowLabels.joinToString(" · ")}",
                color = colors.inkFaint,
                fontSize = ToneTokens.Typography.size2xs,
            )
        }
    }
}

// 10. FunnelChart (Proportional tapered stages)
@Composable
public fun ToneFunnelChartView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val stages = ctx.props.arr("stages").ifEmpty { ctx.props.arr("data") }.mapNotNull { it as? JsonObject }
    val parsed = stages.mapIndexed { idx, obj ->
        val label = obj["label"].asStringOrNull() ?: obj["name"].asStringOrNull() ?: "Stage ${idx + 1}"
        val value = (obj["value"].asDoubleOrNull() ?: obj["count"].asDoubleOrNull() ?: 0.0).coerceAtLeast(0.0)
        label to value
    }
    val topVal = (parsed.firstOrNull()?.second ?: 1.0).coerceAtLeast(1e-6)
    val chartHeight = (parsed.size * 42).coerceIn(84, 340).dp

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Canvas(modifier = Modifier.fillMaxWidth().height(chartHeight)) {
            if (parsed.isEmpty()) return@Canvas
            val stageH = size.height / parsed.size.toFloat()
            val gap = 4.dp.toPx()
            val centerX = size.width / 2f

            parsed.forEachIndexed { idx, (_, value) ->
                val topFrac = (value / topVal).toFloat().coerceIn(0.08f, 1f)
                val nextFrac = if (idx < parsed.lastIndex) {
                    (parsed[idx + 1].second / topVal).toFloat().coerceIn(0.08f, 1f)
                } else {
                    (topFrac * 0.85f).coerceAtLeast(0.06f)
                }
                val topHalfW = (size.width * topFrac) / 2f
                val botHalfW = (size.width * nextFrac) / 2f
                val y0 = idx * stageH
                val y1 = y0 + stageH - gap

                val trapezoid = Path().apply {
                    moveTo(centerX - topHalfW, y0)
                    lineTo(centerX + topHalfW, y0)
                    lineTo(centerX + botHalfW, y1)
                    lineTo(centerX - botHalfW, y1)
                    close()
                }
                drawPath(trapezoid, color = chartSeriesColor(idx, colors))
            }
        }
        ChartLegend(
            parsed.mapIndexed { idx, (label, v) ->
                val pct = ((v / topVal) * 100.0).roundToInt()
                "$label: ${v.roundToInt()} ($pct%)" to chartSeriesColor(idx, colors)
            }
        )
    }
}

// 11. RadialGauge (270-degree arc gauge)
@Composable
public fun ToneRadialGaugeView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val value = ctx.props.dbl("value", 0.0) ?: 0.0
    val minVal = ctx.props.dbl("min", 0.0) ?: 0.0
    val maxVal = (ctx.props.dbl("max", 100.0) ?: 100.0).coerceAtLeast(minVal + 1e-6)
    val label = ctx.props.str("label")
    val unit = ctx.props.str("unit") ?: "%"
    val tone = ctx.props.str("tone", "accent")
    val sizeDp = (ctx.props.int("size", 160) ?: 160).coerceIn(100, 280).dp

    val ratio = ((value - minVal) / (maxVal - minVal)).toFloat().coerceIn(0f, 1f)
    val palette = resolveToneSemanticPalette(tone, colors)

    Column(
        modifier = Modifier.fillMaxWidth(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        Box(modifier = Modifier.size(sizeDp), contentAlignment = Alignment.Center) {
            Canvas(modifier = Modifier.size(sizeDp)) {
                val strokeW = 14.dp.toPx()
                val inset = strokeW / 2f
                val arcDim = min(size.width, size.height) - strokeW
                val arcSize = Size(arcDim, arcDim)
                val topLeft = Offset((size.width - arcDim) / 2f, (size.height - arcDim) / 2f)

                drawArc(
                    color = colors.recessed,
                    startAngle = 135f,
                    sweepAngle = 270f,
                    useCenter = false,
                    topLeft = topLeft,
                    size = arcSize,
                    style = Stroke(width = strokeW, cap = StrokeCap.Round),
                )
                drawArc(
                    color = palette.solid,
                    startAngle = 135f,
                    sweepAngle = 270f * ratio,
                    useCenter = false,
                    topLeft = topLeft,
                    size = arcSize,
                    style = Stroke(width = strokeW, cap = StrokeCap.Round),
                )
            }
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(
                    text = "${value.roundToInt()}$unit",
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.size2xl,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                )
                if (!label.isNullOrBlank()) {
                    Text(text = label, color = colors.inkMuted, fontSize = ToneTokens.Typography.sizeXs)
                }
            }
        }
    }
}
