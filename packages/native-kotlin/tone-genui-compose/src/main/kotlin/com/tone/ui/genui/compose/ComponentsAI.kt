package com.tone.ui.genui.compose

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.asBooleanOrNull
import com.tone.ui.genui.core.asDoubleOrNull
import com.tone.ui.genui.core.asIntOrNull
import com.tone.ui.genui.core.asStringOrNull
import com.tone.ui.genui.core.isSafeCatalogUrl
import com.tone.ui.genui.core.jsonObj
import com.tone.ui.genui.core.toDisplayString
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlin.math.roundToInt

/**
 * Group 8: AI (9 standard components)
 * ReasoningPanel, SourcesBar, DiffViewer, ToolTrace, ToolCallCard,
 * AgentPlanCard, TokenMeter, ApprovalCard, ContextTray
 */

// 1. ReasoningPanel
@Composable
public fun ToneReasoningPanelView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title") ?: "Reasoning"
    val content = ctx.props.str("content") ?: ctx.props.str("summary") ?: ""
    val steps = ctx.props.strList("steps")
    val duration = ctx.props.str("duration")
    val streaming = ctx.props.bool("streaming", ctx.isStreaming)
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    var localOpen by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", false)) }
    val isOpen = controlledOpen ?: localOpen

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.aiSoft, shape)
            .border(1.dp, colors.aiBorder, shape),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clickable {
                    val next = !isOpen
                    localOpen = next
                    ctx.bind("open", JsonPrimitive(next))
                    ctx.emit("change", jsonObj("open" to JsonPrimitive(next)))
                }
                .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
            ) {
                Text(text = "✦", color = colors.aiInk, fontSize = ToneTokens.Typography.sizeSm)
                Text(
                    text = if (streaming) "$title…" else title,
                    color = colors.aiInk,
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontWeight = FontWeight.SemiBold,
                )
            }
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
            ) {
                if (!duration.isNullOrBlank()) {
                    Text(
                        text = duration,
                        color = colors.inkFaint,
                        fontSize = ToneTokens.Typography.size2xs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
                Text(text = if (isOpen) "▾" else "▸", color = colors.aiInk)
            }
        }
        AnimatedVisibility(visible = isOpen) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(
                        start = ToneTokens.Spacing.space3,
                        end = ToneTokens.Spacing.space3,
                        bottom = ToneTokens.Spacing.space3,
                    ),
                verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
            ) {
                if (content.isNotBlank()) {
                    Text(text = content, color = colors.inkSecondary, fontSize = ToneTokens.Typography.sizeSm)
                }
                steps.forEachIndexed { idx, step ->
                    Text(
                        text = "${idx + 1}. $step",
                        color = colors.inkSecondary,
                        fontSize = ToneTokens.Typography.sizeXs,
                    )
                }
                if (ctx.childrenIds.isNotEmpty()) {
                    ctx.renderChildren()
                }
            }
        }
    }
}

// 2. SourcesBar
@Composable
public fun ToneSourcesBarView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val sources = ctx.props.arr("sources").ifEmpty { ctx.props.arr("items") }.mapNotNull { it as? JsonObject }

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
    ) {
        if (!title.isNullOrBlank()) {
            Text(
                text = title,
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeXs,
                fontWeight = FontWeight.Medium,
            )
        }
        Row(
            modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
        ) {
            sources.forEachIndexed { idx, src ->
                val label = src["title"].asStringOrNull() ?: src["label"].asStringOrNull() ?: "Source ${idx + 1}"
                val domain = src["domain"].asStringOrNull()
                val rawUrl = src["url"].asStringOrNull() ?: src["href"].asStringOrNull()
                val safeUrl = rawUrl?.takeIf { isSafeCatalogUrl(it) }
                val shape = RoundedCornerShape(ToneTokens.Radius.pill)

                Row(
                    modifier = Modifier
                        .clip(shape)
                        .background(colors.subtle, shape)
                        .border(1.dp, colors.border, shape)
                        .clickable {
                            ctx.emit(
                                "select",
                                jsonObj(
                                    "index" to JsonPrimitive(idx),
                                    "title" to JsonPrimitive(label),
                                    "url" to JsonPrimitive(safeUrl ?: ""),
                                ),
                            )
                        }
                        .padding(horizontal = ToneTokens.Spacing.space2, vertical = ToneTokens.Spacing.space1),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
                ) {
                    Text(
                        text = "[${idx + 1}]",
                        color = colors.aiInk,
                        fontSize = ToneTokens.Typography.size2xs,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.SemiBold,
                    )
                    Text(
                        text = label,
                        color = colors.ink,
                        fontSize = ToneTokens.Typography.sizeXs,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                    if (!domain.isNullOrBlank()) {
                        Text(text = domain, color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
                    }
                }
            }
        }
    }
}

// 3. DiffViewer
@Composable
public fun ToneDiffViewerView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val filename = ctx.props.str("filename") ?: ctx.props.str("path") ?: "diff"
    val rawDiff = ctx.props.str("diff")
    val beforeText = ctx.props.str("before") ?: ctx.props.str("original")
    val afterText = ctx.props.str("after") ?: ctx.props.str("modified")

    val diffLines: List<Pair<Char, String>> = remember(rawDiff, beforeText, afterText) {
        if (!rawDiff.isNullOrBlank()) {
            rawDiff.split('\n').map { line ->
                when {
                    line.startsWith("+") && !line.startsWith("+++") -> '+' to line.drop(1)
                    line.startsWith("-") && !line.startsWith("---") -> '-' to line.drop(1)
                    else -> ' ' to line
                }
            }
        } else {
            val oldLines = beforeText?.split('\n') ?: emptyList()
            val newLines = afterText?.split('\n') ?: emptyList()
            buildList {
                for (l in oldLines) if (!newLines.contains(l)) add('-' to l) else add(' ' to l)
                for (l in newLines) if (!oldLines.contains(l)) add('+' to l)
            }
        }
    }

    val additions = diffLines.count { it.first == '+' }
    val deletions = diffLines.count { it.first == '-' }
    val shape = RoundedCornerShape(ToneTokens.Radius.md)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface, shape)
            .border(1.dp, colors.border, shape),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(colors.subtle)
                .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(
                text = filename,
                color = colors.ink,
                fontSize = ToneTokens.Typography.sizeXs,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Medium,
            )
            Row(horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2)) {
                Text("+$additions", color = colors.successInk, fontSize = ToneTokens.Typography.sizeXs, fontFamily = FontFamily.Monospace)
                Text("-$deletions", color = colors.dangerInk, fontSize = ToneTokens.Typography.sizeXs, fontFamily = FontFamily.Monospace)
            }
        }
        HorizontalDivider(thickness = 1.dp, color = colors.border)
        Column(modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState())) {
            for ((kind, lineText) in diffLines) {
                val bg = when (kind) {
                    '+' -> colors.successSoft
                    '-' -> colors.dangerSoft
                    else -> colors.surface
                }
                val fg = when (kind) {
                    '+' -> colors.successInk
                    '-' -> colors.dangerInk
                    else -> colors.inkSecondary
                }
                Row(
                    modifier = Modifier.fillMaxWidth().background(bg).padding(horizontal = ToneTokens.Spacing.space3, vertical = 2.dp),
                    horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
                ) {
                    Text(
                        text = kind.toString(),
                        color = fg,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Bold,
                    )
                    Text(
                        text = lineText,
                        color = fg,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
            }
        }
    }
}

// 4. ToolTrace
@Composable
public fun ToneToolTraceView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title") ?: "Tool Trace"
    val steps = ctx.props.arr("steps").ifEmpty { ctx.props.arr("calls") }.mapNotNull { it as? JsonObject }
    val shape = RoundedCornerShape(ToneTokens.Radius.md)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.space3),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Text(text = title, color = colors.ink, fontSize = ToneTokens.Typography.sizeSm, fontWeight = FontWeight.SemiBold)
        for (step in steps) {
            val toolName = step["name"].asStringOrNull() ?: step["tool"].asStringOrNull() ?: "tool"
            val status = step["status"].asStringOrNull() ?: "success"
            val durationMs = step["durationMs"].asIntOrNull()
            val summary = step["summary"].asStringOrNull() ?: step["output"]?.toDisplayString()
            val tone = when (status.lowercase()) {
                "error", "failed" -> "danger"
                "running", "pending" -> "ai"
                else -> "success"
            }
            val palette = resolveToneSemanticPalette(tone, colors)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(ToneTokens.Radius.sm))
                    .background(colors.subtle)
                    .padding(horizontal = ToneTokens.Spacing.space2, vertical = ToneTokens.Spacing.space1_5),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
                    ) {
                        Box(modifier = Modifier.size(7.dp).clip(CircleShape).background(palette.solid))
                        Text(
                            text = toolName,
                            color = colors.ink,
                            fontSize = ToneTokens.Typography.sizeXs,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Medium,
                        )
                    }
                    if (!summary.isNullOrBlank()) {
                        Text(
                            text = summary,
                            color = colors.inkMuted,
                            fontSize = ToneTokens.Typography.size2xs,
                            maxLines = 2,
                            overflow = TextOverflow.Ellipsis,
                        )
                    }
                }
                if (durationMs != null) {
                    Text(
                        text = "${durationMs}ms",
                        color = colors.inkFaint,
                        fontSize = ToneTokens.Typography.size2xs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
            }
        }
    }
}

// 5. ToolCallCard
@Composable
public fun ToneToolCallCardView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val toolName = ctx.props.str("name") ?: ctx.props.str("tool") ?: "tool_call"
    val status = ctx.props.str("status", "success") ?: "success"
    val durationMs = ctx.props.int("durationMs")
    val argsText = ctx.props["args"]?.toDisplayString() ?: ctx.props["input"]?.toDisplayString()
    val resultText = ctx.props["result"]?.toDisplayString() ?: ctx.props["output"]?.toDisplayString()
    var expanded by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", true)) }

    val tone = when (status.lowercase()) {
        "error", "failed" -> "danger"
        "running", "pending" -> "ai"
        else -> "success"
    }
    val palette = resolveToneSemanticPalette(tone, colors)
    val shape = RoundedCornerShape(ToneTokens.Radius.md)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.card, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.space3),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().clickable { expanded = !expanded },
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
            ) {
                Box(modifier = Modifier.size(8.dp).clip(CircleShape).background(palette.solid))
                Text(
                    text = toolName,
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                )
                Text(text = status, color = palette.ink, fontSize = ToneTokens.Typography.size2xs)
            }
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
            ) {
                if (durationMs != null) {
                    Text("${durationMs}ms", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs, fontFamily = FontFamily.Monospace)
                }
                if (status.lowercase() == "error" || status.lowercase() == "failed") {
                    Text(
                        text = "Retry",
                        color = colors.infoInk,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontWeight = FontWeight.Medium,
                        modifier = Modifier.clickable {
                            ctx.emit("retry", jsonObj("tool" to JsonPrimitive(toolName)))
                        },
                    )
                }
            }
        }
        AnimatedVisibility(visible = expanded) {
            Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5)) {
                if (!argsText.isNullOrBlank()) {
                    Text("Input", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(ToneTokens.Radius.sm))
                            .background(colors.recessed)
                            .padding(ToneTokens.Spacing.space2),
                    ) {
                        Text(argsText, color = colors.inkSecondary, fontSize = ToneTokens.Typography.sizeXs, fontFamily = FontFamily.Monospace)
                    }
                }
                if (!resultText.isNullOrBlank()) {
                    Text("Output", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(ToneTokens.Radius.sm))
                            .background(colors.recessed)
                            .padding(ToneTokens.Spacing.space2),
                    ) {
                        Text(resultText, color = colors.ink, fontSize = ToneTokens.Typography.sizeXs, fontFamily = FontFamily.Monospace)
                    }
                }
            }
        }
    }
}

// 6. AgentPlanCard
@Composable
public fun ToneAgentPlanCardView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title") ?: "Agent Plan"
    val steps = ctx.props.arr("steps").mapNotNull { it as? JsonObject }
    val doneCount = steps.count {
        val st = it["status"].asStringOrNull()?.lowercase()
        st == "done" || st == "completed"
    }
    val ratio = if (steps.isEmpty()) 0f else doneCount.toFloat() / steps.size.toFloat()
    val shape = RoundedCornerShape(ToneTokens.Radius.lg)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.card, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.space4),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(text = title, color = colors.ink, fontSize = ToneTokens.Typography.sizeBase, fontWeight = FontWeight.SemiBold)
            Text(
                text = "$doneCount/${steps.size}",
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeXs,
                fontFamily = FontFamily.Monospace,
            )
        }
        LinearProgressIndicator(
            progress = { ratio },
            modifier = Modifier.fillMaxWidth().height(5.dp).clip(RoundedCornerShape(ToneTokens.Radius.pill)),
            color = colors.aiSolid,
            trackColor = colors.recessed,
        )
        for (step in steps) {
            val stepTitle = step["title"].asStringOrNull() ?: step["label"].asStringOrNull() ?: ""
            val stepDesc = step["description"].asStringOrNull()
            val status = step["status"].asStringOrNull()?.lowercase() ?: "pending"
            val (glyph, color) = when (status) {
                "done", "completed" -> "✓" to colors.successInk
                "in_progress", "running" -> "◉" to colors.aiInk
                "failed", "error" -> "✕" to colors.dangerInk
                else -> "○" to colors.inkFaint
            }
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
                verticalAlignment = Alignment.Top,
            ) {
                Text(text = glyph, color = color, fontSize = ToneTokens.Typography.sizeSm, fontWeight = FontWeight.Bold)
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = stepTitle,
                        color = if (status == "pending") colors.inkMuted else colors.ink,
                        fontSize = ToneTokens.Typography.sizeSm,
                        fontWeight = if (status == "in_progress" || status == "running") FontWeight.SemiBold else FontWeight.Normal,
                    )
                    if (!stepDesc.isNullOrBlank()) {
                        Text(text = stepDesc, color = colors.inkFaint, fontSize = ToneTokens.Typography.sizeXs)
                    }
                }
            }
        }
    }
}

// 7. TokenMeter
@Composable
public fun ToneTokenMeterView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val used = ctx.props.dbl("used", 0.0) ?: 0.0
    val limit = (ctx.props.dbl("limit", 128000.0) ?: 128000.0).coerceAtLeast(1.0)
    val label = ctx.props.str("label") ?: "Context Window"
    val costUsd = ctx.props.dbl("costUsd")
    val inputTokens = ctx.props.int("inputTokens")
    val outputTokens = ctx.props.int("outputTokens")

    val ratio = (used / limit).toFloat().coerceIn(0f, 1f)
    val tone = when {
        ratio >= 0.9f -> "danger"
        ratio >= 0.75f -> "warning"
        else -> "ai"
    }
    val palette = resolveToneSemanticPalette(tone, colors)
    val shape = RoundedCornerShape(ToneTokens.Radius.md)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.subtle, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.space3),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(text = label, color = colors.ink, fontSize = ToneTokens.Typography.sizeSm, fontWeight = FontWeight.Medium)
            Text(
                text = "${used.roundToInt()} / ${limit.roundToInt()} (${(ratio * 100f).roundToInt()}%)",
                color = palette.ink,
                fontSize = ToneTokens.Typography.sizeXs,
                fontFamily = FontFamily.Monospace,
            )
        }
        LinearProgressIndicator(
            progress = { ratio },
            modifier = Modifier.fillMaxWidth().height(7.dp).clip(RoundedCornerShape(ToneTokens.Radius.pill)),
            color = palette.solid,
            trackColor = colors.recessed,
        )
        if (inputTokens != null || outputTokens != null || costUsd != null) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
            ) {
                if (inputTokens != null) {
                    Text("In: $inputTokens", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs, fontFamily = FontFamily.Monospace)
                }
                if (outputTokens != null) {
                    Text("Out: $outputTokens", color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs, fontFamily = FontFamily.Monospace)
                }
                if (costUsd != null) {
                    Text(
                        text = String.format("$%.4f", costUsd),
                        color = colors.inkMuted,
                        fontSize = ToneTokens.Typography.size2xs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
            }
        }
    }
}

// 8. ApprovalCard (HITL approval gate card)
@Composable
public fun ToneApprovalCardView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title") ?: "Approval Required"
    val actionName = ctx.props.str("actionName") ?: ctx.props.str("action") ?: ""
    val description = ctx.props.str("description") ?: ctx.props.str("reason") ?: ""
    val risk = ctx.props.str("risk", "destructive") ?: "destructive"
    val approveLabel = ctx.props.str("approveLabel") ?: "Approve"
    val rejectLabel = ctx.props.str("rejectLabel") ?: "Reject"
    val paramsPreview = ctx.props["params"]?.toDisplayString()

    val isDestructive = risk.lowercase() == "destructive"
    val palette = resolveToneSemanticPalette(if (isDestructive) "danger" else "warning", colors)
    val shape = RoundedCornerShape(ToneTokens.Radius.lg)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(palette.soft, shape)
            .border(1.dp, palette.border, shape)
            .padding(ToneTokens.Spacing.space4),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(
                text = title,
                color = palette.ink,
                fontSize = ToneTokens.Typography.sizeBase,
                fontWeight = FontWeight.SemiBold,
            )
            Box(
                modifier = Modifier
                    .clip(RoundedCornerShape(ToneTokens.Radius.sm))
                    .background(palette.solid)
                    .padding(horizontal = 8.dp, vertical = 2.dp),
            ) {
                Text(
                    text = risk.uppercase(),
                    color = palette.onSolid,
                    fontSize = ToneTokens.Typography.size2xs,
                    fontWeight = FontWeight.Bold,
                )
            }
        }
        if (actionName.isNotBlank()) {
            Text(
                text = "Action: $actionName",
                color = colors.ink,
                fontSize = ToneTokens.Typography.sizeXs,
                fontFamily = FontFamily.Monospace,
            )
        }
        if (description.isNotBlank()) {
            Text(text = description, color = colors.inkSecondary, fontSize = ToneTokens.Typography.sizeSm)
        }
        if (!paramsPreview.isNullOrBlank()) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(ToneTokens.Radius.sm))
                    .background(colors.surface)
                    .border(1.dp, colors.border, RoundedCornerShape(ToneTokens.Radius.sm))
                    .padding(ToneTokens.Spacing.space2),
            ) {
                Text(
                    text = paramsPreview,
                    color = colors.inkMuted,
                    fontSize = ToneTokens.Typography.sizeXs,
                    fontFamily = FontFamily.Monospace,
                )
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2, Alignment.End),
        ) {
            OutlinedButton(
                onClick = {
                    ctx.emit("reject", jsonObj("action" to JsonPrimitive(actionName), "approved" to JsonPrimitive(false)))
                },
                shape = RoundedCornerShape(ToneTokens.Radius.md),
                colors = ButtonDefaults.outlinedButtonColors(contentColor = colors.ink),
            ) {
                Text(rejectLabel)
            }
            Button(
                onClick = {
                    ctx.emit("approve", jsonObj("action" to JsonPrimitive(actionName), "approved" to JsonPrimitive(true)))
                },
                shape = RoundedCornerShape(ToneTokens.Radius.md),
                colors = ButtonDefaults.buttonColors(
                    containerColor = if (isDestructive) colors.dangerSolid else colors.primary,
                    contentColor = if (isDestructive) colors.onDanger else colors.onPrimary,
                ),
            ) {
                Text(approveLabel)
            }
        }
    }
}

// 9. ContextTray
@OptIn(ExperimentalLayoutApi::class)
@Composable
public fun ToneContextTrayView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val items = ctx.props.arr("items").mapNotNull { it as? JsonObject }

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
    ) {
        if (!title.isNullOrBlank()) {
            Text(
                text = title,
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeXs,
                fontWeight = FontWeight.Medium,
            )
        }
        FlowRow(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
        ) {
            items.forEachIndexed { idx, item ->
                val id = item["id"].asStringOrNull() ?: "ctx-$idx"
                val label = item["label"].asStringOrNull() ?: item["name"].asStringOrNull() ?: id
                val kind = item["kind"].asStringOrNull() ?: item["type"].asStringOrNull()
                val removable = item["removable"].asBooleanOrNull() ?: true
                val shape = RoundedCornerShape(ToneTokens.Radius.pill)

                Row(
                    modifier = Modifier
                        .clip(shape)
                        .background(colors.subtle, shape)
                        .border(1.dp, colors.border, shape)
                        .clickable {
                            ctx.emit("select", jsonObj("id" to JsonPrimitive(id), "label" to JsonPrimitive(label)))
                        }
                        .padding(horizontal = ToneTokens.Spacing.space2, vertical = ToneTokens.Spacing.space1),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
                ) {
                    if (!kind.isNullOrBlank()) {
                        Text(text = kind, color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
                    }
                    Text(text = label, color = colors.ink, fontSize = ToneTokens.Typography.sizeXs, fontWeight = FontWeight.Medium)
                    if (removable) {
                        Text(
                            text = "✕",
                            color = colors.inkFaint,
                            fontSize = ToneTokens.Typography.size2xs,
                            modifier = Modifier.clickable {
                                ctx.emit("remove", jsonObj("id" to JsonPrimitive(id)))
                            },
                        )
                    }
                }
            }
        }
    }
}
