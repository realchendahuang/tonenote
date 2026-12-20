package com.tone.ui.genui.compose

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.StartOffset
import androidx.compose.animation.core.StartOffsetType
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalInspectionMode
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.asDoubleOrNull
import com.tone.ui.genui.core.asStringOrNull
import com.tone.ui.genui.core.jsonObj
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlin.math.abs
import kotlin.math.roundToInt

/**
 * Group 2: Feedback (10 standard components)
 * Alert, Callout, Banner, Badge, Progress, Meter, Skeleton, Kbd, Avatar, StatusView
 */

private fun badgeGlyph(icon: String?, tone: String?): String = when (icon) {
    "check" -> "✓"
    "link" -> "↗"
    "pause" -> "❚❚"
    "clock" -> "◷"
    "info" -> "ⓘ"
    "cpu" -> "◈"
    "shield" -> "⛨"
    "sliders" -> "≡"
    "warning" -> "△"
    "error" -> "✕"
    "up" -> "↑"
    "down" -> "↓"
    "none" -> ""
    else -> when (tone?.lowercase()) {
        "success" -> "✓"
        "warning" -> "△"
        "destructive", "danger", "error" -> "✕"
        "info" -> "ⓘ"
        "ai" -> "✦"
        else -> ""
    }
}

@Composable
public fun ToneAlertView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val tone = ctx.props.str("tone", "neutral")
    val title = ctx.props.str("title")
    val message = ctx.props.str("message")
    val dismissible = ctx.props.bool("dismissible", false)
    var dismissed by remember(ctx.elementKey) { mutableStateOf(false) }
    if (dismissed) return

    val palette = resolveToneSemanticPalette(tone, colors)
    val shape = RoundedCornerShape(ToneTokens.Radius.md)

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(palette.soft, shape)
            .border(1.dp, palette.border, shape)
            .padding(ToneTokens.Spacing.space3),
        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
        verticalAlignment = Alignment.Top,
    ) {
        val glyph = badgeGlyph(null, tone).ifEmpty { "ⓘ" }
        Text(text = glyph, color = palette.ink, fontSize = ToneTokens.Typography.sizeBase)
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
        ) {
            if (!title.isNullOrBlank()) {
                Text(
                    text = title,
                    color = palette.ink,
                    fontSize = ToneTokens.Typography.sizeBase,
                    fontWeight = FontWeight.SemiBold,
                )
            }
            if (!message.isNullOrBlank()) {
                Text(
                    text = message,
                    color = colors.inkSecondary,
                    fontSize = ToneTokens.Typography.sizeSm,
                )
            }
            if (ctx.childrenIds.isNotEmpty()) {
                ctx.renderChildren()
            }
        }
        if (dismissible) {
            Text(
                text = "✕",
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeSm,
                modifier = Modifier
                    .clickable {
                        dismissed = true
                        ctx.emit("dismiss", jsonObj("dismissed" to JsonPrimitive(true)))
                    }
                    .padding(ToneTokens.Spacing.space1),
            )
        }
    }
}

@Composable
public fun ToneCalloutView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val tone = ctx.props.str("tone", "neutral")
    val title = ctx.props.str("title")
    val message = ctx.props.str("message")
    val cite = ctx.props.str("cite")
    val collapsible = ctx.props.bool("collapsible", false)
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    var localOpen by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", true)) }
    val isOpen = if (!collapsible) true else (controlledOpen ?: localOpen)

    val palette = resolveToneSemanticPalette(tone, colors)
    val shape = RoundedCornerShape(ToneTokens.Radius.md)

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(palette.soft, shape)
            .border(1.dp, palette.border, shape),
    ) {
        Box(
            modifier = Modifier
                .width(3.dp)
                .height(48.dp)
                .background(palette.base),
        )
        Column(
            modifier = Modifier
                .weight(1f)
                .padding(ToneTokens.Spacing.space3),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
        ) {
            if (!title.isNullOrBlank() || collapsible) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .let { mod ->
                            if (collapsible) {
                                mod.clickable {
                                    val next = !isOpen
                                    localOpen = next
                                    ctx.bind("open", JsonPrimitive(next))
                                    ctx.emit("change", jsonObj("open" to JsonPrimitive(next)))
                                }
                            } else mod
                        },
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        text = title ?: "Note",
                        color = palette.ink,
                        fontSize = ToneTokens.Typography.sizeBase,
                        fontWeight = FontWeight.SemiBold,
                    )
                    if (collapsible) {
                        Text(
                            text = if (isOpen) "▾" else "▸",
                            color = colors.inkMuted,
                            fontSize = ToneTokens.Typography.sizeSm,
                        )
                    }
                }
            }
            if (isOpen) {
                if (!message.isNullOrBlank()) {
                    Text(
                        text = message,
                        color = colors.inkSecondary,
                        fontSize = ToneTokens.Typography.sizeSm,
                    )
                }
                if (ctx.childrenIds.isNotEmpty()) {
                    ctx.renderChildren()
                }
                if (!cite.isNullOrBlank()) {
                    Text(
                        text = "— $cite",
                        color = colors.inkFaint,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontStyle = FontStyle.Italic,
                    )
                }
            }
        }
    }
}

@Composable
public fun ToneBannerView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val tone = ctx.props.str("tone", "info")
    val title = ctx.props.str("title")
    val message = ctx.props.str("message")
    val dismissible = ctx.props.bool("dismissible", false)
    var dismissed by remember(ctx.elementKey) { mutableStateOf(false) }
    if (dismissed) return

    val palette = resolveToneSemanticPalette(tone, colors)
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .background(palette.soft)
            .border(1.dp, palette.border)
            .padding(horizontal = ToneTokens.Spacing.space4, vertical = ToneTokens.Spacing.space2),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
    ) {
        Column(modifier = Modifier.weight(1f)) {
            if (!title.isNullOrBlank()) {
                Text(
                    text = title,
                    color = palette.ink,
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontWeight = FontWeight.SemiBold,
                )
            }
            if (!message.isNullOrBlank()) {
                Text(
                    text = message,
                    color = colors.inkSecondary,
                    fontSize = ToneTokens.Typography.sizeXs,
                )
            }
        }
        if (ctx.childrenIds.isNotEmpty()) {
            ctx.renderChildren()
        }
        if (dismissible) {
            Text(
                text = "✕",
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeSm,
                modifier = Modifier
                    .clickable {
                        dismissed = true
                        ctx.emit("dismiss", jsonObj("dismissed" to JsonPrimitive(true)))
                    }
                    .padding(ToneTokens.Spacing.space1),
            )
        }
    }
}

@Composable
public fun ToneBadgeView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label") ?: ctx.props.str("text") ?: ""
    val tone = ctx.props.str("tone", "neutral")
    val icon = ctx.props.str("icon")

    val glyph = badgeGlyph(icon, tone)
    val palette = resolveToneSemanticPalette(tone, colors)
    // Chromeless monochrome default; exception-only subtle hue on warning/destructive/ai/success/info
    val inkColor = when (tone?.lowercase()) {
        "warning", "destructive", "danger", "error", "success", "info", "ai" -> palette.ink
        else -> colors.inkSecondary
    }
    val shape = RoundedCornerShape(ToneTokens.Radius.sm)

    Row(
        modifier = Modifier
            .clip(shape)
            .border(1.dp, colors.border, shape)
            .background(colors.subtle, shape)
            .padding(horizontal = ToneTokens.Spacing.space2, vertical = ToneTokens.Spacing.space0_5),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        if (glyph.isNotEmpty()) {
            Text(text = glyph, color = inkColor, fontSize = ToneTokens.Typography.sizeXs)
        }
        Text(
            text = label,
            color = inkColor,
            fontSize = ToneTokens.Typography.sizeXs,
            fontWeight = FontWeight.Medium,
        )
    }
}

@Composable
public fun ToneProgressView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val value = ctx.props.dbl("value", 0.0) ?: 0.0
    val max = (ctx.props.dbl("max", 100.0) ?: 100.0).coerceAtLeast(1e-6)
    val indeterminate = ctx.props.bool("indeterminate", false)
    val tone = ctx.props.str("tone", "accent")
    val size = ctx.props.str("size", "md")
    val label = ctx.props.str("label")
    val showValue = ctx.props.bool("showValue", false)

    val fraction = (value / max).toFloat().coerceIn(0f, 1f)
    val palette = resolveToneSemanticPalette(tone, colors)
    val heightDp = if (size == "sm") 4.dp else 8.dp
    val shape = RoundedCornerShape(ToneTokens.Radius.pill)

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        if (!label.isNullOrBlank() || showValue) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = label ?: "",
                    color = colors.inkSecondary,
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontWeight = FontWeight.Medium,
                )
                if (showValue && !indeterminate) {
                    Text(
                        text = "${(fraction * 100f).roundToInt()}%",
                        color = colors.inkMuted,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
            }
        }
        if (indeterminate) {
            LinearProgressIndicator(
                modifier = Modifier.fillMaxWidth().height(heightDp).clip(shape),
                color = palette.solid,
                trackColor = colors.recessed,
            )
        } else {
            LinearProgressIndicator(
                progress = { fraction },
                modifier = Modifier.fillMaxWidth().height(heightDp).clip(shape),
                color = palette.solid,
                trackColor = colors.recessed,
            )
        }
    }
}

@Composable
public fun ToneMeterView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val value = ctx.props.dbl("value", 0.0) ?: 0.0
    val min = ctx.props.dbl("min", 0.0) ?: 0.0
    val max = (ctx.props.dbl("max", 100.0) ?: 100.0).coerceAtLeast(min + 1e-6)
    val label = ctx.props.str("label")
    val showValue = ctx.props.bool("showValue", true)
    val rawTone = ctx.props.str("tone", "usage")
    val sizeStep = ctx.props.str("size", "md")
    val segments = ctx.props.int("segments")
    val thresholds = ctx.props.arr("thresholds")

    val ratio = ((value - min) / (max - min)).toFloat().coerceIn(0f, 1f)
    val effectiveTone = when (rawTone) {
        "usage" -> when {
            ratio >= 0.9f -> "danger"
            ratio >= 0.75f -> "warning"
            else -> "success"
        }
        "completion" -> when {
            ratio >= 0.8f -> "success"
            ratio >= 0.4f -> "info"
            else -> "warning"
        }
        else -> rawTone
    }
    val palette = resolveToneSemanticPalette(effectiveTone, colors)
    val barHeight = if (sizeStep == "sm") 6.dp else 10.dp

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
    ) {
        if (!label.isNullOrBlank() || showValue) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = label ?: "",
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontWeight = FontWeight.Medium,
                )
                if (showValue) {
                    Text(
                        text = "${(ratio * 100f).roundToInt()}%",
                        color = palette.ink,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontFamily = FontFamily.Monospace,
                        fontWeight = FontWeight.Medium,
                    )
                }
            }
        }
        if (segments != null && segments in 2..24) {
            val activeCount = (ratio * segments).roundToInt().coerceIn(0, segments)
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                for (i in 0 until segments) {
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(barHeight)
                            .clip(RoundedCornerShape(2.dp))
                            .background(if (i < activeCount) palette.solid else colors.recessed),
                    )
                }
            }
        } else {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(barHeight)
                    .clip(RoundedCornerShape(ToneTokens.Radius.pill))
                    .background(colors.recessed),
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth(ratio)
                        .height(barHeight)
                        .background(palette.solid),
                )
                if (thresholds.isNotEmpty()) {
                    Canvas(modifier = Modifier.fillMaxWidth().height(barHeight)) {
                        for (item in thresholds) {
                            val tVal = (item as? JsonObject)?.get("value").asDoubleOrNull() ?: continue
                            val tFrac = ((tVal - min) / (max - min)).toFloat().coerceIn(0f, 1f)
                            val x = size.width * tFrac
                            drawLine(
                                color = colors.ink,
                                start = Offset(x, 0f),
                                end = Offset(x, size.height),
                                strokeWidth = 2f,
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Modifier.toneShimmer(
    baseColor: Color,
    isDark: Boolean,
    delayMs: Int = 0,
): Modifier {
    if (LocalInspectionMode.current) {
        return this.background(baseColor)
    }
    val isRtl = LocalLayoutDirection.current == LayoutDirection.Rtl
    val highlightAlpha = if (isDark) 0.06f else 0.55f
    val highlightColor = Color.White.copy(alpha = highlightAlpha)
    val transition = rememberInfiniteTransition(label = "toneSkeletonShimmer")
    val progress by transition.animateFloat(
        initialValue = -1f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(
                durationMillis = 1600,
                easing = CubicBezierEasing(0.4f, 0f, 0.2f, 1f),
            ),
            repeatMode = RepeatMode.Restart,
            initialStartOffset = StartOffset(delayMs, StartOffsetType.Delay),
        ),
        label = "toneSkeletonSweep",
    )
    val direction = if (isRtl) -1f else 1f
    return this.drawBehind {
        drawRect(color = baseColor)
        val width = size.width
        if (width > 0f) {
            val startX = progress * width * direction
            drawRect(
                brush = Brush.linearGradient(
                    colors = listOf(Color.Transparent, highlightColor, Color.Transparent),
                    start = Offset(startX, 0f),
                    end = Offset(startX + width, 0f),
                ),
            )
        }
    }
}

@Composable
public fun ToneSkeletonView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val variant = ctx.props.str("variant", "default")
    val rounded = ctx.props.str("rounded", "md")
    val lines = (ctx.props.int("lines", 3) ?: 3).coerceIn(1, 8)

    val shape = when (rounded) {
        "sm" -> RoundedCornerShape(ToneTokens.Radius.sm)
        "lg" -> RoundedCornerShape(ToneTokens.Radius.lg)
        "full" -> RoundedCornerShape(ToneTokens.Radius.pill)
        else -> RoundedCornerShape(ToneTokens.Radius.md)
    }

    when (variant) {
        "circle" -> Box(
            modifier = Modifier
                .size(40.dp)
                .clip(CircleShape)
                .toneShimmer(baseColor = colors.muted, isDark = colors.isDark)
                .clearAndSetSemantics {},
        )
        "pill" -> Box(
            modifier = Modifier
                .width(88.dp)
                .height(24.dp)
                .clip(RoundedCornerShape(ToneTokens.Radius.pill))
                .toneShimmer(baseColor = colors.muted, isDark = colors.isDark)
                .clearAndSetSemantics {},
        )
        "text" -> Column(
            modifier = Modifier
                .fillMaxWidth()
                .clearAndSetSemantics {},
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
        ) {
            for (i in 0 until lines) {
                val widthFrac = if (i == lines - 1 && lines > 1) 0.65f else 1f
                Box(
                    modifier = Modifier
                        .fillMaxWidth(widthFrac)
                        .height(14.dp)
                        .clip(shape)
                        .toneShimmer(
                            baseColor = colors.muted,
                            isDark = colors.isDark,
                            delayMs = minOf(i, 5) * 90,
                        ),
                )
            }
        }
        else -> Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(64.dp)
                .clip(shape)
                .toneShimmer(baseColor = colors.muted, isDark = colors.isDark)
                .clearAndSetSemantics {},
        )
    }
}

@Composable
public fun ToneKbdView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val keys = ctx.props.str("keys") ?: ctx.props.str("label") ?: ""
    val inverted = ctx.props.bool("inverted", false)
    val shape = RoundedCornerShape(ToneTokens.Radius.sm)

    Box(
        modifier = Modifier
            .clip(shape)
            .background(if (inverted) colors.primary else colors.subtle, shape)
            .border(1.dp, if (inverted) colors.primary else colors.borderStrong, shape)
            .padding(horizontal = ToneTokens.Spacing.space1_5, vertical = ToneTokens.Spacing.space0_5),
    ) {
        Text(
            text = keys,
            color = if (inverted) colors.onPrimary else colors.ink,
            fontSize = ToneTokens.Typography.sizeXs,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Medium,
        )
    }
}

@Composable
public fun ToneAvatarView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val name = ctx.props.str("name", "?") ?: "?"
    val seed = ctx.props.str("seed") ?: name
    val sizeStep = ctx.props.str("size", "md")
    val shapeType = ctx.props.str("shape", "circle")
    val status = ctx.props.str("status")
    val showInitials = ctx.props.bool("showInitials", true)

    val dim = when (sizeStep) {
        "xs" -> 24.dp
        "sm" -> 32.dp
        "lg" -> 48.dp
        "xl" -> 64.dp
        else -> 40.dp
    }
    val shape = if (shapeType == "squircle") RoundedCornerShape(ToneTokens.Radius.md) else CircleShape
    val initials = name.trim().split(Regex("\\s+")).take(2).mapNotNull { it.firstOrNull()?.uppercaseChar() }.joinToString("")
    // Polarity-paired WCAG AA (>= 4.5:1) semantic avatar surfaces (never white text on bright chart yellow/gray)
    val avatarPairs = listOf(
        colors.primary to colors.onPrimary,
        colors.successSolid to colors.onSuccess,
        colors.infoSolid to colors.onInfo,
        colors.aiSolid to colors.onAi,
        colors.dangerSolid to colors.onDanger,
        colors.warningSolid to colors.onWarning,
        colors.secondary to colors.onSecondary,
    )
    val (bgColor, fgColor) = avatarPairs[abs(seed.hashCode()) % avatarPairs.size]

    Box(modifier = Modifier.size(dim)) {
        Box(
            modifier = Modifier
                .size(dim)
                .clip(shape)
                .background(bgColor, shape)
                .border(1.dp, colors.border, shape),
            contentAlignment = Alignment.Center,
        ) {
            if (showInitials) {
                Text(
                    text = initials.ifEmpty { "?" },
                    color = fgColor,
                    fontSize = if (sizeStep == "xs") ToneTokens.Typography.size2xs else ToneTokens.Typography.sizeSm,
                    fontWeight = FontWeight.SemiBold,
                )
            }
        }
        if (!status.isNullOrBlank()) {
            val dotColor = when (status.lowercase()) {
                "online" -> colors.successSolid
                "busy" -> colors.dangerSolid
                "away" -> colors.warningSolid
                else -> colors.inkFaint
            }
            Box(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .size(10.dp)
                    .clip(CircleShape)
                    .background(dotColor, CircleShape)
                    .border(1.5.dp, colors.surface, CircleShape),
            )
        }
    }
}

@Composable
public fun ToneStatusView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val status = ctx.props.str("status") ?: ctx.props.str("tone") ?: "empty"
    val title = ctx.props.str("title") ?: status.replaceFirstChar { it.uppercase() }
    val description = ctx.props.str("description") ?: ctx.props.str("message")

    val mappedTone = when (status.lowercase()) {
        "error", "failed", "destructive" -> "danger"
        "success", "ready" -> "success"
        "warning", "offline" -> "warning"
        "loading", "info" -> "info"
        else -> "neutral"
    }
    val palette = resolveToneSemanticPalette(mappedTone, colors)
    val glyph = when (status.lowercase()) {
        "success", "ready" -> "✓"
        "error", "failed" -> "✕"
        "warning", "offline" -> "△"
        "loading" -> "◌"
        else -> "○"
    }
    val shape = RoundedCornerShape(ToneTokens.Radius.lg)

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.subtle, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.space6),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        Box(
            modifier = Modifier
                .size(40.dp)
                .clip(CircleShape)
                .background(palette.soft, CircleShape)
                .border(1.dp, palette.border, CircleShape),
            contentAlignment = Alignment.Center,
        ) {
            Text(text = glyph, color = palette.ink, fontSize = ToneTokens.Typography.sizeLg, fontWeight = FontWeight.Bold)
        }
        Text(
            text = title,
            color = colors.ink,
            fontSize = ToneTokens.Typography.sizeLg,
            fontWeight = FontWeight.SemiBold,
        )
        if (!description.isNullOrBlank()) {
            Text(
                text = description,
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeSm,
            )
        }
        if (ctx.childrenIds.isNotEmpty()) {
            Spacer(Modifier.height(ToneTokens.Spacing.space2))
            ctx.renderChildren()
        }
    }
}
