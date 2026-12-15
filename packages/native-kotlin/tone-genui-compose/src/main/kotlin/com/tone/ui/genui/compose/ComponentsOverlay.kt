package com.tone.ui.genui.compose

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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import com.tone.ui.genui.core.jsonObj
import kotlinx.serialization.json.JsonPrimitive

/**
 * Group 7: Overlay (4 standard components — authorized overlay-only glass surfaces)
 * Dialog, Sheet, Drawer, ConfirmDialog
 */

@Composable
public fun ToneDialogView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val description = ctx.props.str("description")
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    val reduceTransparency = ctx.props.bool("reduceTransparency", false)
    val inlineMode = ctx.props.bool("inline", false)

    var localOpen by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", false)) }
    val isOpen = controlledOpen ?: localOpen
    if (!isOpen) return

    val close: () -> Unit = {
        localOpen = false
        ctx.bind("open", JsonPrimitive(false))
        ctx.emit("close", jsonObj("open" to JsonPrimitive(false)))
    }

    val panel: @Composable () -> Unit = {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .toneGlassSurface(
                    colors = colors,
                    shape = RoundedCornerShape(ToneTokens.Radius.xl),
                    reduceTransparency = reduceTransparency,
                )
                .padding(ToneTokens.Spacing.space5),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = title ?: "Dialog",
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeLg,
                    fontWeight = FontWeight.SemiBold,
                )
                Text(
                    text = "✕",
                    color = colors.inkMuted,
                    modifier = Modifier.clickable(onClick = close).padding(ToneTokens.Spacing.space1),
                )
            }
            if (!description.isNullOrBlank()) {
                Text(text = description, color = colors.inkMuted, fontSize = ToneTokens.Typography.sizeSm)
            }
            ctx.renderChildren()
        }
    }

    if (inlineMode) {
        panel()
    } else {
        Dialog(onDismissRequest = close) { panel() }
    }
}

@Composable
public fun ToneSheetView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val description = ctx.props.str("description")
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    val reduceTransparency = ctx.props.bool("reduceTransparency", false)
    val inlineMode = ctx.props.bool("inline", false)

    var localOpen by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", false)) }
    val isOpen = controlledOpen ?: localOpen
    if (!isOpen) return

    val close: () -> Unit = {
        localOpen = false
        ctx.bind("open", JsonPrimitive(false))
        ctx.emit("close", jsonObj("open" to JsonPrimitive(false)))
    }

    val sheetBody: @Composable () -> Unit = {
        val shape = RoundedCornerShape(topStart = ToneTokens.Radius.xl, topEnd = ToneTokens.Radius.xl)
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .toneGlassSurface(colors = colors, shape = shape, reduceTransparency = reduceTransparency)
                .padding(ToneTokens.Spacing.space5),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
        ) {
            Box(
                modifier = Modifier
                    .align(Alignment.CenterHorizontally)
                    .width(36.dp)
                    .height(4.dp)
                    .clip(RoundedCornerShape(ToneTokens.Radius.pill))
                    .background(colors.borderStrong),
            )
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    if (!title.isNullOrBlank()) {
                        Text(
                            text = title,
                            color = colors.ink,
                            fontSize = ToneTokens.Typography.sizeLg,
                            fontWeight = FontWeight.SemiBold,
                        )
                    }
                    if (!description.isNullOrBlank()) {
                        Text(text = description, color = colors.inkMuted, fontSize = ToneTokens.Typography.sizeSm)
                    }
                }
                Text(
                    text = "✕",
                    color = colors.inkMuted,
                    modifier = Modifier.clickable(onClick = close).padding(ToneTokens.Spacing.space1),
                )
            }
            HorizontalDivider(thickness = 1.dp, color = colors.borderSubtle)
            ctx.renderChildren()
        }
    }

    if (inlineMode) {
        sheetBody()
    } else {
        Dialog(onDismissRequest = close) { sheetBody() }
    }
}

@Composable
public fun ToneDrawerView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val description = ctx.props.str("description")
    val side = ctx.props.str("side", "right")
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    val reduceTransparency = ctx.props.bool("reduceTransparency", false)
    val inlineMode = ctx.props.bool("inline", false)

    var localOpen by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", false)) }
    val isOpen = controlledOpen ?: localOpen
    if (!isOpen) return

    val close: () -> Unit = {
        localOpen = false
        ctx.bind("open", JsonPrimitive(false))
        ctx.emit("close", jsonObj("open" to JsonPrimitive(false), "side" to JsonPrimitive(side ?: "right")))
    }

    val drawerBody: @Composable () -> Unit = {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .toneGlassSurface(
                    colors = colors,
                    shape = RoundedCornerShape(ToneTokens.Radius.lg),
                    reduceTransparency = reduceTransparency,
                )
                .padding(ToneTokens.Spacing.space5),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = title ?: "Drawer",
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeLg,
                    fontWeight = FontWeight.SemiBold,
                )
                Text(
                    text = "✕",
                    color = colors.inkMuted,
                    modifier = Modifier.clickable(onClick = close).padding(ToneTokens.Spacing.space1),
                )
            }
            if (!description.isNullOrBlank()) {
                Text(text = description, color = colors.inkMuted, fontSize = ToneTokens.Typography.sizeSm)
            }
            HorizontalDivider(thickness = 1.dp, color = colors.borderSubtle)
            ctx.renderChildren()
        }
    }

    if (inlineMode) {
        drawerBody()
    } else {
        Dialog(onDismissRequest = close) { drawerBody() }
    }
}

@Composable
public fun ToneConfirmDialogView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title") ?: "Confirm Action"
    val message = ctx.props.str("message") ?: ctx.props.str("description") ?: ""
    val confirmLabel = ctx.props.str("confirmLabel") ?: "Confirm"
    val cancelLabel = ctx.props.str("cancelLabel") ?: "Cancel"
    val tone = ctx.props.str("tone") ?: if (ctx.props.bool("destructive", false)) "destructive" else "primary"
    val controlledOpen = ctx.props["open"]?.let { ctx.props.bool("open") }
    val inlineMode = ctx.props.bool("inline", false)

    var localOpen by remember(ctx.elementKey) { mutableStateOf(ctx.props.bool("defaultOpen", false)) }
    val isOpen = controlledOpen ?: localOpen
    if (!isOpen) return

    val isDestructive = tone == "destructive" || tone == "danger"
    val closeWithCancel: () -> Unit = {
        localOpen = false
        ctx.bind("open", JsonPrimitive(false))
        ctx.emit("cancel", jsonObj("confirmed" to JsonPrimitive(false)))
    }
    val confirmAction: () -> Unit = {
        localOpen = false
        ctx.bind("open", JsonPrimitive(false))
        ctx.emit("confirm", jsonObj("confirmed" to JsonPrimitive(true)))
    }

    val panel: @Composable () -> Unit = {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .toneGlassSurface(colors = colors, shape = RoundedCornerShape(ToneTokens.Radius.xl))
                .padding(ToneTokens.Spacing.space5),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
        ) {
            Text(
                text = title,
                color = if (isDestructive) colors.dangerInk else colors.ink,
                fontSize = ToneTokens.Typography.sizeLg,
                fontWeight = FontWeight.SemiBold,
            )
            if (message.isNotBlank()) {
                Text(text = message, color = colors.inkSecondary, fontSize = ToneTokens.Typography.sizeSm)
            }
            Spacer(Modifier.height(ToneTokens.Spacing.space1))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2, Alignment.End),
            ) {
                OutlinedButton(
                    onClick = closeWithCancel,
                    shape = RoundedCornerShape(ToneTokens.Radius.md),
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = colors.ink),
                ) {
                    Text(cancelLabel)
                }
                Button(
                    onClick = confirmAction,
                    shape = RoundedCornerShape(ToneTokens.Radius.md),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = if (isDestructive) colors.dangerSolid else colors.primary,
                        contentColor = if (isDestructive) colors.onDanger else colors.onPrimary,
                    ),
                ) {
                    Text(confirmLabel)
                }
            }
        }
    }

    if (inlineMode) {
        panel()
    } else {
        Dialog(onDismissRequest = closeWithCancel) { panel() }
    }
}
