package com.tone.ui.genui.compose

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Text
import androidx.compose.material3.VerticalDivider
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
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.jsonObj
import kotlinx.serialization.json.JsonPrimitive

/**
 * Group 1: Layout (6 standard components)
 * Card, Stack, Text, Label, Separator, Collapsible
 */

@Composable
public fun ToneCardView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val description = ctx.props.str("description")
    val variant = ctx.props.str("variant", "default")
    val radiusStep = ctx.props.str("radius", "lg")
    val interactive = ctx.props.bool("interactive", false)

    val cornerRadius = when (radiusStep) {
        "sm" -> ToneTokens.Radius.sm
        "md" -> ToneTokens.Radius.md
        "xl" -> ToneTokens.Radius.xl
        else -> ToneTokens.Radius.lg
    }
    val shape = RoundedCornerShape(cornerRadius)
    // Strictly opaque card surfaces (never glass on ordinary layout cards)
    val surfaceColor = if (variant == "subtle") colors.subtle else colors.card
    val borderColor = if (interactive) colors.borderStrong else colors.border

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(surfaceColor, shape)
            .border(1.dp, borderColor, shape)
            .padding(ToneTokens.Spacing.cardPadding),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
    ) {
        if (!title.isNullOrBlank() || !description.isNullOrBlank()) {
            Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1)) {
                if (!title.isNullOrBlank()) {
                    Text(
                        text = title,
                        color = colors.ink,
                        fontSize = ToneTokens.Typography.sizeLg,
                        fontWeight = FontWeight.SemiBold,
                    )
                }
                if (!description.isNullOrBlank()) {
                    Text(
                        text = description,
                        color = colors.inkMuted,
                        fontSize = ToneTokens.Typography.sizeSm,
                    )
                }
            }
        }
        if (ctx.childrenIds.isNotEmpty()) {
            Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3)) {
                ctx.renderChildren()
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
public fun ToneStackView(ctx: ToneRenderContext) {
    val direction = ctx.props.str("direction", "vertical")
    val gapStep = ctx.props.str("gap", "md")
    val align = ctx.props.str("align", "stretch")
    val justify = ctx.props.str("justify", "start")
    val wrap = ctx.props.bool("wrap", false)

    val spacing = when (gapStep) {
        "xs" -> ToneTokens.Spacing.space1
        "sm" -> ToneTokens.Spacing.space2
        "lg" -> ToneTokens.Spacing.space5
        else -> ToneTokens.Spacing.space3
    }

    if (direction == "horizontal") {
        val hArrangement = when (justify) {
            "between" -> Arrangement.SpaceBetween
            "end" -> Arrangement.End
            "center" -> Arrangement.Center
            else -> Arrangement.spacedBy(spacing)
        }
        val vAlignment = when (align) {
            "center" -> Alignment.CenterVertically
            "end" -> Alignment.Bottom
            else -> Alignment.Top
        }
        if (wrap) {
            FlowRow(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(spacing),
                verticalArrangement = Arrangement.spacedBy(spacing),
            ) {
                ctx.renderChildren()
            }
        } else {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = hArrangement,
                verticalAlignment = vAlignment,
            ) {
                ctx.renderChildren()
            }
        }
    } else {
        val hAlignment = when (align) {
            "center" -> Alignment.CenterHorizontally
            "end" -> Alignment.End
            else -> Alignment.Start
        }
        Column(
            modifier = Modifier.fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(spacing),
            horizontalAlignment = hAlignment,
        ) {
            ctx.renderChildren()
        }
    }
}

@Composable
public fun ToneTextView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val content = ctx.props.str("content") ?: ctx.props.str("text") ?: ""
    val variant = ctx.props.str("variant", "body")
    val asTag = ctx.props.str("as")

    val fontSize = when {
        asTag == "h2" -> ToneTokens.Typography.size2xl
        asTag == "h3" || variant == "heading" -> ToneTokens.Typography.sizeXl
        variant == "caption" -> ToneTokens.Typography.sizeSm
        variant == "mono" -> ToneTokens.Typography.sizeSm
        else -> ToneTokens.Typography.sizeBase
    }
    val fontWeight = when {
        asTag == "h2" || asTag == "h3" || variant == "heading" -> FontWeight.SemiBold
        else -> FontWeight.Normal
    }
    val textColor = when (variant) {
        "muted", "caption" -> colors.inkMuted
        else -> colors.ink
    }
    val fontFamily = if (variant == "mono") FontFamily.Monospace else FontFamily.SansSerif

    Text(
        text = content,
        color = textColor,
        fontSize = fontSize,
        fontWeight = fontWeight,
        fontFamily = fontFamily,
    )
}

@Composable
public fun ToneLabelView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val text = ctx.props.str("text") ?: ctx.props.str("label") ?: ""
    val required = ctx.props.bool("required", false)
    val optionalLabel = ctx.props.str("optionalLabel")
    val disabled = ctx.props.bool("disabled", false)

    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        Text(
            text = text,
            color = if (disabled) colors.inkDisabled else colors.ink,
            fontSize = ToneTokens.Typography.sizeSm,
            fontWeight = FontWeight.Medium,
        )
        if (required) {
            Text(
                text = "*",
                color = colors.dangerInk,
                fontSize = ToneTokens.Typography.sizeSm,
                fontWeight = FontWeight.Bold,
            )
        }
        if (!optionalLabel.isNullOrBlank()) {
            Text(
                text = optionalLabel,
                color = colors.inkFaint,
                fontSize = ToneTokens.Typography.sizeXs,
            )
        }
    }
}

@Composable
public fun ToneSeparatorView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val orientation = ctx.props.str("orientation", "horizontal")
    val label = ctx.props.str("label")

    if (orientation == "vertical") {
        VerticalDivider(
            modifier = Modifier.height(20.dp),
            thickness = 1.dp,
            color = colors.border,
        )
    } else if (!label.isNullOrBlank()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
        ) {
            HorizontalDivider(modifier = Modifier.weight(1f), thickness = 1.dp, color = colors.border)
            Text(
                text = label,
                color = colors.inkFaint,
                fontSize = ToneTokens.Typography.sizeXs,
                fontWeight = FontWeight.Medium,
            )
            HorizontalDivider(modifier = Modifier.weight(1f), thickness = 1.dp, color = colors.border)
        }
    } else {
        HorizontalDivider(
            modifier = Modifier.fillMaxWidth(),
            thickness = 1.dp,
            color = colors.border,
        )
    }
}

@Composable
public fun ToneCollapsibleView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val trigger = ctx.props.str("trigger") ?: ctx.props.str("title") ?: "Details"
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    val defaultOpen = ctx.props.bool("defaultOpen", false)
    var localOpen by remember(ctx.elementKey) { mutableStateOf(defaultOpen) }
    val isOpen = controlledOpen ?: localOpen

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .border(1.dp, colors.border, shape)
            .background(colors.surface, shape),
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
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Text(
                text = trigger,
                color = colors.ink,
                fontSize = ToneTokens.Typography.sizeBase,
                fontWeight = FontWeight.Medium,
            )
            Text(
                text = if (isOpen) "▾" else "▸",
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeBase,
            )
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
                verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
            ) {
                HorizontalDivider(thickness = 1.dp, color = colors.borderSubtle)
                Spacer(Modifier.height(ToneTokens.Spacing.space1))
                ctx.renderChildren()
            }
        }
    }
}
