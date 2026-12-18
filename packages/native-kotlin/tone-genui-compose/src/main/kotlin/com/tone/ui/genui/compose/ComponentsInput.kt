package com.tone.ui.genui.compose

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.RangeSlider
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TriStateCheckbox
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.asBooleanOrNull
import com.tone.ui.genui.core.asDoubleOrNull
import com.tone.ui.genui.core.asStringOrNull
import com.tone.ui.genui.core.jsonArr
import com.tone.ui.genui.core.jsonObj
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlin.math.roundToInt

/**
 * Group 3: Input (9 standard components)
 * Form, Button, Input, Textarea, Switch, Checkbox, Slider, Select, SegmentedControl
 */

@Composable
public fun ToneFormView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val title = ctx.props.str("title")
    val description = ctx.props.str("description")
    val submitLabel = ctx.props.str("submitLabel")
    val resetLabel = ctx.props.str("resetLabel")
    val formId = ctx.props.str("formId") ?: ctx.elementKey

    val shape = RoundedCornerShape(ToneTokens.Radius.lg)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface, shape)
            .border(1.dp, colors.border, shape)
            .padding(ToneTokens.Spacing.cardPadding),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.gapField),
    ) {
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

        ctx.renderChildren()

        if (!submitLabel.isNullOrBlank() || !resetLabel.isNullOrBlank()) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2, Alignment.End),
            ) {
                if (!resetLabel.isNullOrBlank()) {
                    OutlinedButton(
                        onClick = { ctx.emit("reset", jsonObj("formId" to JsonPrimitive(formId))) },
                        shape = RoundedCornerShape(ToneTokens.Radius.md),
                        colors = ButtonDefaults.outlinedButtonColors(contentColor = colors.ink),
                    ) {
                        Text(resetLabel)
                    }
                }
                if (!submitLabel.isNullOrBlank()) {
                    Button(
                        onClick = {
                            val result = ctx.runtime.validateForm(ctx.elementKey)
                            if (result.valid) {
                                ctx.emit(
                                    "submit",
                                    jsonObj(
                                        "formId" to JsonPrimitive(formId),
                                        "state" to ctx.runtime.currentState,
                                    ),
                                )
                            }
                        },
                        shape = RoundedCornerShape(ToneTokens.Radius.md),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = colors.primary,
                            contentColor = colors.onPrimary,
                        ),
                    ) {
                        Text(submitLabel)
                    }
                }
            }
        }
    }
}

@Composable
public fun ToneButtonView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label") ?: ctx.props.str("text") ?: "Action"
    val variant = ctx.props.str("variant", "primary")
    val sizeStep = ctx.props.str("size", "md")
    val disabled = ctx.props.bool("disabled", false)
    val loading = ctx.props.bool("loading", false)
    val enabled = !disabled && !loading

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    val contentPadding = when (sizeStep) {
        "xs" -> PaddingValues(horizontal = 10.dp, vertical = 4.dp)
        "sm" -> PaddingValues(horizontal = 12.dp, vertical = 6.dp)
        "lg" -> PaddingValues(horizontal = 20.dp, vertical = 12.dp)
        else -> PaddingValues(horizontal = 16.dp, vertical = 8.dp)
    }

    val onClick: () -> Unit = {
        ctx.emit("press", jsonObj("label" to JsonPrimitive(label)))
    }

    val content: @Composable () -> Unit = {
        if (loading) {
            CircularProgressIndicator(
                modifier = Modifier.size(14.dp),
                strokeWidth = 2.dp,
            )
            Spacer(Modifier.width(ToneTokens.Spacing.space2))
        }
        Text(text = label, fontWeight = FontWeight.Medium)
    }

    when (variant) {
        "secondary" -> OutlinedButton(
            onClick = onClick,
            enabled = enabled,
            shape = shape,
            contentPadding = contentPadding,
            colors = ButtonDefaults.outlinedButtonColors(
                containerColor = colors.secondary,
                contentColor = colors.onSecondary,
            ),
            border = ButtonDefaults.outlinedButtonBorder(enabled).copy(brush = SolidColor(colors.borderStrong)),
        ) { content() }

        "ghost", "link" -> TextButton(
            onClick = onClick,
            enabled = enabled,
            shape = shape,
            contentPadding = contentPadding,
            colors = ButtonDefaults.textButtonColors(
                contentColor = if (variant == "link") colors.infoInk else colors.ink,
            ),
        ) { content() }

        "destructive" -> Button(
            onClick = onClick,
            enabled = enabled,
            shape = shape,
            contentPadding = contentPadding,
            // Polarity discipline: dangerSolid paired with non-inverting onDanger
            colors = ButtonDefaults.buttonColors(
                containerColor = colors.dangerSolid,
                contentColor = colors.onDanger,
            ),
        ) { content() }

        "accent" -> Button(
            onClick = onClick,
            enabled = enabled,
            shape = shape,
            contentPadding = contentPadding,
            colors = ButtonDefaults.buttonColors(
                containerColor = colors.accentSolid,
                contentColor = colors.onAccent,
            ),
        ) { content() }

        else -> Button(
            onClick = onClick,
            enabled = enabled,
            shape = shape,
            contentPadding = contentPadding,
            colors = ButtonDefaults.buttonColors(
                containerColor = colors.primary,
                contentColor = colors.onPrimary,
            ),
        ) { content() }
    }
}

@Composable
public fun ToneInputView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label")
    val valueProp = ctx.props.str("value")
    val placeholder = ctx.props.str("placeholder") ?: ""
    val type = ctx.props.str("type", "text")
    val disabled = ctx.props.bool("disabled", false)
    val clearable = ctx.props.bool("clearable", false)
    val propError = ctx.props.str("error") ?: if (ctx.props.bool("error", false)) "Invalid value" else null
    val effectiveError = ctx.fieldError ?: propError

    var localValue by remember(ctx.elementKey) { mutableStateOf(valueProp ?: "") }
    val currentValue = valueProp ?: localValue

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        if (!label.isNullOrBlank()) {
            Text(
                text = label,
                color = colors.ink,
                fontSize = ToneTokens.Typography.sizeSm,
                fontWeight = FontWeight.Medium,
            )
        }
        OutlinedTextField(
            value = currentValue,
            onValueChange = { next ->
                localValue = next
                ctx.bind("value", JsonPrimitive(next))
                ctx.emit("change", jsonObj("value" to JsonPrimitive(next)))
            },
            modifier = Modifier.fillMaxWidth(),
            enabled = !disabled,
            singleLine = true,
            isError = effectiveError != null,
            placeholder = { Text(placeholder, color = colors.inkFaint) },
            visualTransformation = if (type == "password") PasswordVisualTransformation() else VisualTransformation.None,
            trailingIcon = if (clearable && currentValue.isNotEmpty() && !disabled) {
                {
                    Text(
                        text = "✕",
                        color = colors.inkMuted,
                        modifier = Modifier
                            .clickable {
                                localValue = ""
                                ctx.bind("value", JsonPrimitive(""))
                                ctx.emit("clear", jsonObj("value" to JsonPrimitive("")))
                            }
                            .padding(ToneTokens.Spacing.space2),
                    )
                }
            } else null,
            shape = RoundedCornerShape(ToneTokens.Radius.md),
            colors = OutlinedTextFieldDefaults.colors(
                focusedContainerColor = colors.input,
                unfocusedContainerColor = colors.input,
                focusedBorderColor = colors.borderHover,
                unfocusedBorderColor = colors.borderControl,
                errorBorderColor = colors.dangerSolid,
                focusedTextColor = colors.ink,
                unfocusedTextColor = colors.ink,
            ),
        )
        if (!effectiveError.isNullOrBlank()) {
            Text(
                text = effectiveError,
                color = colors.dangerInk,
                fontSize = ToneTokens.Typography.sizeXs,
            )
        }
    }
}

@Composable
public fun ToneTextareaView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label")
    val valueProp = ctx.props.str("value")
    val placeholder = ctx.props.str("placeholder") ?: ""
    val rows = (ctx.props.int("rows", 4) ?: 4).coerceIn(1, 24)
    val maxLength = ctx.props.int("maxLength")
    val showCount = ctx.props.bool("showCount", false)
    val disabled = ctx.props.bool("disabled", false)
    val propError = ctx.props.str("error") ?: if (ctx.props.bool("error", false)) "Invalid value" else null
    val effectiveError = ctx.fieldError ?: propError

    var localValue by remember(ctx.elementKey) { mutableStateOf(valueProp ?: "") }
    val currentValue = valueProp ?: localValue

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        if (!label.isNullOrBlank() || showCount) {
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
                if (showCount) {
                    val countText = if (maxLength != null) "${currentValue.length}/$maxLength" else "${currentValue.length}"
                    Text(
                        text = countText,
                        color = colors.inkFaint,
                        fontSize = ToneTokens.Typography.sizeXs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
            }
        }
        OutlinedTextField(
            value = currentValue,
            onValueChange = { raw ->
                val clamped = if (maxLength != null && raw.length > maxLength) raw.take(maxLength) else raw
                localValue = clamped
                ctx.bind("value", JsonPrimitive(clamped))
                ctx.emit("change", jsonObj("value" to JsonPrimitive(clamped)))
            },
            modifier = Modifier.fillMaxWidth(),
            enabled = !disabled,
            minLines = rows,
            maxLines = rows.coerceAtLeast(6),
            isError = effectiveError != null,
            placeholder = { Text(placeholder, color = colors.inkFaint) },
            shape = RoundedCornerShape(ToneTokens.Radius.md),
            colors = OutlinedTextFieldDefaults.colors(
                focusedContainerColor = colors.input,
                unfocusedContainerColor = colors.input,
                focusedBorderColor = colors.borderHover,
                unfocusedBorderColor = colors.borderControl,
                errorBorderColor = colors.dangerSolid,
                focusedTextColor = colors.ink,
                unfocusedTextColor = colors.ink,
            ),
        )
        if (!effectiveError.isNullOrBlank()) {
            Text(
                text = effectiveError,
                color = colors.dangerInk,
                fontSize = ToneTokens.Typography.sizeXs,
            )
        }
    }
}

@Composable
public fun ToneSwitchView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label")
    val description = ctx.props.str("description")
    val disabled = ctx.props.bool("disabled", false)
    val tone = ctx.props.str("tone", "primary")
    val checkedProp = ctx.props["checked"]?.asBooleanOrNull()
    var localChecked by remember(ctx.elementKey) { mutableStateOf(checkedProp ?: false) }
    val checked = checkedProp ?: localChecked

    val activeTrack = if (tone == "accent") colors.accentSolid else colors.primary
    val activeThumb = if (tone == "accent") colors.onAccent else colors.onPrimary

    Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Column(modifier = Modifier.weight(1f)) {
                if (!label.isNullOrBlank()) {
                    Text(
                        text = label,
                        color = if (disabled) colors.inkDisabled else colors.ink,
                        fontSize = ToneTokens.Typography.sizeBase,
                        fontWeight = FontWeight.Medium,
                    )
                }
                if (!description.isNullOrBlank()) {
                    Text(
                        text = description,
                        color = colors.inkMuted,
                        fontSize = ToneTokens.Typography.sizeXs,
                    )
                }
            }
            Switch(
                checked = checked,
                onCheckedChange = { next ->
                    localChecked = next
                    ctx.bind("checked", JsonPrimitive(next))
                    ctx.emit("change", jsonObj("checked" to JsonPrimitive(next)))
                },
                enabled = !disabled,
                colors = SwitchDefaults.colors(
                    checkedTrackColor = activeTrack,
                    checkedThumbColor = activeThumb,
                    uncheckedTrackColor = colors.switchTrack,
                    uncheckedThumbColor = colors.surface,
                ),
            )
        }
        if (!ctx.fieldError.isNullOrBlank()) {
            Text(text = ctx.fieldError, color = colors.dangerInk, fontSize = ToneTokens.Typography.sizeXs)
        }
    }
}

@Composable
public fun ToneCheckboxView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label")
    val description = ctx.props.str("description")
    val disabled = ctx.props.bool("disabled", false)
    val required = ctx.props.bool("required", false)

    val rawChecked = ctx.props["checked"]
    val initialToggle = when {
        rawChecked?.asStringOrNull() == "indeterminate" -> ToggleableState.Indeterminate
        rawChecked?.asBooleanOrNull() == true -> ToggleableState.On
        else -> ToggleableState.Off
    }
    var localToggle by remember(ctx.elementKey) { mutableStateOf(initialToggle) }
    val currentState = if (rawChecked != null) initialToggle else localToggle

    Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1)) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clickable(enabled = !disabled) {
                    val nextBool = currentState != ToggleableState.On
                    localToggle = if (nextBool) ToggleableState.On else ToggleableState.Off
                    ctx.bind("checked", JsonPrimitive(nextBool))
                    ctx.emit("change", jsonObj("checked" to JsonPrimitive(nextBool)))
                },
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
        ) {
            TriStateCheckbox(
                state = currentState,
                onClick = if (disabled) null else {
                    {
                        val nextBool = currentState != ToggleableState.On
                        localToggle = if (nextBool) ToggleableState.On else ToggleableState.Off
                        ctx.bind("checked", JsonPrimitive(nextBool))
                        ctx.emit("change", jsonObj("checked" to JsonPrimitive(nextBool)))
                    }
                },
                enabled = !disabled,
            )
            Column(modifier = Modifier.weight(1f)) {
                if (!label.isNullOrBlank()) {
                    Text(
                        text = if (required) "$label *" else label,
                        color = if (disabled) colors.inkDisabled else colors.ink,
                        fontSize = ToneTokens.Typography.sizeBase,
                        fontWeight = FontWeight.Medium,
                    )
                }
                if (!description.isNullOrBlank()) {
                    Text(
                        text = description,
                        color = colors.inkMuted,
                        fontSize = ToneTokens.Typography.sizeXs,
                    )
                }
            }
        }
        if (!ctx.fieldError.isNullOrBlank()) {
            Text(text = ctx.fieldError, color = colors.dangerInk, fontSize = ToneTokens.Typography.sizeXs)
        }
    }
}

@Composable
public fun ToneSliderView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val min = (ctx.props.dbl("min", 0.0) ?: 0.0).toFloat()
    val max = (ctx.props.dbl("max", 100.0) ?: 100.0).toFloat().coerceAtLeast(min + 1f)
    val step = (ctx.props.dbl("step", 1.0) ?: 1.0).toFloat().coerceAtLeast(0.01f)
    val label = ctx.props.str("label")
    val showValue = ctx.props.bool("showValue", true)
    val disabled = ctx.props.bool("disabled", false)
    val tone = ctx.props.str("tone", "primary")
    val marks = ctx.props.arr("marks")

    val activeColor = if (tone == "accent") colors.accentSolid else colors.primary
    val rawVal = ctx.props["value"]
    val isRange = rawVal is JsonArray && rawVal.size == 2
    val stepsCount = (((max - min) / step).roundToInt() - 1).coerceAtLeast(0)

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        if (isRange) {
            val lo = (rawVal[0].asDoubleOrNull()?.toFloat() ?: min).coerceIn(min, max)
            val hi = (rawVal[1].asDoubleOrNull()?.toFloat() ?: max).coerceIn(lo, max)
            var rangeState by remember(ctx.elementKey, lo, hi) { mutableStateOf(lo..hi) }

            if (!label.isNullOrBlank() || showValue) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Text(label ?: "", color = colors.ink, fontSize = ToneTokens.Typography.sizeSm, fontWeight = FontWeight.Medium)
                    if (showValue) {
                        Text(
                            text = "${rangeState.start.roundToInt()} – ${rangeState.endInclusive.roundToInt()}",
                            color = colors.inkMuted,
                            fontSize = ToneTokens.Typography.sizeXs,
                            fontFamily = FontFamily.Monospace,
                        )
                    }
                }
            }
            RangeSlider(
                value = rangeState,
                onValueChange = { next ->
                    rangeState = next
                    val jsonVal = jsonArr(JsonPrimitive(next.start.toDouble()), JsonPrimitive(next.endInclusive.toDouble()))
                    ctx.bind("value", jsonVal)
                    ctx.emit("change", jsonObj("value" to jsonVal))
                },
                valueRange = min..max,
                steps = stepsCount,
                enabled = !disabled,
                colors = SliderDefaults.colors(
                    thumbColor = activeColor,
                    activeTrackColor = activeColor,
                    inactiveTrackColor = colors.recessed,
                ),
            )
        } else {
            val scalar = (rawVal.asDoubleOrNull()?.toFloat() ?: min).coerceIn(min, max)
            var localVal by remember(ctx.elementKey, scalar) { mutableStateOf(scalar) }

            if (!label.isNullOrBlank() || showValue) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    Text(label ?: "", color = colors.ink, fontSize = ToneTokens.Typography.sizeSm, fontWeight = FontWeight.Medium)
                    if (showValue) {
                        Text(
                            text = if (step >= 1f) "${localVal.roundToInt()}" else String.format("%.2f", localVal),
                            color = colors.inkMuted,
                            fontSize = ToneTokens.Typography.sizeXs,
                            fontFamily = FontFamily.Monospace,
                        )
                    }
                }
            }
            Slider(
                value = localVal,
                onValueChange = { next ->
                    localVal = next
                    val jsonVal = JsonPrimitive(next.toDouble())
                    ctx.bind("value", jsonVal)
                    ctx.emit("change", jsonObj("value" to jsonVal))
                },
                valueRange = min..max,
                steps = stepsCount,
                enabled = !disabled,
                colors = SliderDefaults.colors(
                    thumbColor = activeColor,
                    activeTrackColor = activeColor,
                    inactiveTrackColor = colors.recessed,
                ),
            )
        }

        if (marks.isNotEmpty()) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
            ) {
                for (m in marks) {
                    val text = when (m) {
                        is JsonObject -> m["label"].asStringOrNull() ?: m["value"].asDoubleOrNull()?.roundToInt()?.toString() ?: ""
                        else -> m.asDoubleOrNull()?.roundToInt()?.toString() ?: ""
                    }
                    Text(text = text, color = colors.inkFaint, fontSize = ToneTokens.Typography.size2xs)
                }
            }
        }
        if (!ctx.fieldError.isNullOrBlank()) {
            Text(text = ctx.fieldError, color = colors.dangerInk, fontSize = ToneTokens.Typography.sizeXs)
        }
    }
}

@Composable
public fun ToneSelectView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label")
    val valueProp = ctx.props.str("value")
    val placeholder = ctx.props.str("placeholder") ?: "Select an option..."
    val disabled = ctx.props.bool("disabled", false)
    val propError = ctx.props.str("error") ?: if (ctx.props.bool("error", false)) "Selection required" else null
    val effectiveError = ctx.fieldError ?: propError
    val options = ctx.props.arr("options").mapNotNull { it as? JsonObject }

    var localValue by remember(ctx.elementKey) { mutableStateOf(valueProp ?: "") }
    val selectedValue = valueProp ?: localValue
    var expanded by remember(ctx.elementKey) { mutableStateOf(false) }

    val selectedLabel = options.firstOrNull { it["value"].asStringOrNull() == selectedValue }
        ?.get("label").asStringOrNull()
        ?: selectedValue.takeIf { it.isNotEmpty() }

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        if (!label.isNullOrBlank()) {
            Text(
                text = label,
                color = colors.ink,
                fontSize = ToneTokens.Typography.sizeSm,
                fontWeight = FontWeight.Medium,
            )
        }
        Box(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(shape)
                    .background(if (disabled) colors.bgDisabled else colors.input, shape)
                    .border(1.dp, if (effectiveError != null) colors.dangerSolid else colors.borderControl, shape)
                    .clickable(enabled = !disabled) { expanded = true }
                    .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text(
                    text = selectedLabel ?: placeholder,
                    color = if (selectedLabel != null) colors.ink else colors.inkFaint,
                    fontSize = ToneTokens.Typography.sizeBase,
                )
                Text(text = "▾", color = colors.inkMuted)
            }

            DropdownMenu(
                expanded = expanded,
                onDismissRequest = { expanded = false },
                modifier = Modifier.background(colors.popover),
            ) {
                for (opt in options) {
                    val optVal = opt["value"].asStringOrNull() ?: continue
                    val optLabel = opt["label"].asStringOrNull() ?: optVal
                    val optDesc = opt["description"].asStringOrNull()
                    val optDisabled = opt["disabled"].asBooleanOrNull() ?: false
                    DropdownMenuItem(
                        text = {
                            Column {
                                Text(
                                    text = optLabel,
                                    color = if (optDisabled) colors.inkDisabled else colors.ink,
                                    fontWeight = if (optVal == selectedValue) FontWeight.SemiBold else FontWeight.Normal,
                                )
                                if (!optDesc.isNullOrBlank()) {
                                    Text(text = optDesc, color = colors.inkFaint, fontSize = ToneTokens.Typography.sizeXs)
                                }
                            }
                        },
                        enabled = !optDisabled,
                        onClick = {
                            expanded = false
                            localValue = optVal
                            ctx.bind("value", JsonPrimitive(optVal))
                            ctx.emit("change", jsonObj("value" to JsonPrimitive(optVal)))
                        },
                    )
                }
            }
        }
        if (!effectiveError.isNullOrBlank()) {
            Text(text = effectiveError, color = colors.dangerInk, fontSize = ToneTokens.Typography.sizeXs)
        }
    }
}

@Composable
public fun ToneSegmentedControlView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val options = ctx.props.arr("options").mapNotNull { it as? JsonObject }
    val valueProp = ctx.props.str("value")
    val defaultValue = ctx.props.str("defaultValue") ?: options.firstOrNull()?.get("value").asStringOrNull() ?: ""
    val fullWidth = ctx.props.bool("fullWidth", false)

    var localValue by remember(ctx.elementKey) { mutableStateOf(defaultValue) }
    val activeValue = valueProp ?: localValue

    val trackShape = RoundedCornerShape(ToneTokens.Radius.md)
    val itemShape = RoundedCornerShape(ToneTokens.Radius.concentricRadius(ToneTokens.Radius.md, 3.dp))

    Row(
        modifier = Modifier
            .let { if (fullWidth) it.fillMaxWidth() else it }
            .clip(trackShape)
            .background(colors.recessed, trackShape)
            .border(1.dp, colors.border, trackShape)
            .padding(3.dp),
        horizontalArrangement = Arrangement.spacedBy(2.dp),
    ) {
        for (opt in options) {
            val optVal = opt["value"].asStringOrNull() ?: continue
            val optLabel = opt["label"].asStringOrNull() ?: optVal
            val optDisabled = opt["disabled"].asBooleanOrNull() ?: false
            val selected = optVal == activeValue

            Box(
                modifier = Modifier
                    .let { if (fullWidth) it.weight(1f) else it }
                    .clip(itemShape)
                    .background(if (selected) colors.surface else colors.recessed.copy(alpha = 0f), itemShape)
                    .let { if (selected) it.border(1.dp, colors.border, itemShape) else it }
                    .clickable(enabled = !optDisabled) {
                        localValue = optVal
                        ctx.bind("value", JsonPrimitive(optVal))
                        ctx.emit("change", jsonObj("value" to JsonPrimitive(optVal)))
                    }
                    .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space1_5),
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    text = optLabel,
                    color = when {
                        optDisabled -> colors.inkDisabled
                        selected -> colors.ink
                        else -> colors.inkMuted
                    },
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                )
            }
        }
    }
}

@Composable
public fun ToneColorPickerView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label")
    val disabled = ctx.props.bool("disabled", false)
    val valueProp = ctx.props["value"]?.asStringOrNull()
    val defaultValue = ctx.props.str("defaultValue", "#0B7FFF")
    val formatProp = ctx.props["format"]?.asStringOrNull()
    val defaultFormat = ctx.props.str("defaultFormat", "hex")
    val formats = ctx.props["formats"]?.let { el ->
        if (el is kotlinx.serialization.json.JsonArray) {
            el.mapNotNull { it.asStringOrNull()?.lowercase() }
                .filter { it == "hex" || it == "rgb" || it == "oklch" }
                .distinct()
        } else {
            emptyList()
        }
    }.orEmpty().ifEmpty { listOf("hex", "rgb", "oklch") }

    var localValue by remember(ctx.elementKey) { mutableStateOf(valueProp ?: defaultValue) }
    var localFormat by remember(ctx.elementKey) { mutableStateOf(formatProp ?: defaultFormat) }
    val activeValue = valueProp ?: localValue
    val activeFormat = (formatProp ?: localFormat).let { if (it in formats) it else formats.first() }
    val fieldShape = RoundedCornerShape(ToneTokens.Radius.md)
    val pillShape = RoundedCornerShape(ToneTokens.Radius.pill)

    Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2)) {
        if (!label.isNullOrBlank()) {
            Text(
                text = label,
                color = if (disabled) colors.inkDisabled else colors.ink,
                fontSize = ToneTokens.Typography.sizeSm,
                fontWeight = FontWeight.Medium,
            )
        }
        if (formats.size > 1) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(pillShape)
                    .background(colors.recessed, pillShape)
                    .border(1.dp, colors.border, pillShape)
                    .padding(3.dp),
                horizontalArrangement = Arrangement.spacedBy(2.dp),
            ) {
                for (fmt in formats) {
                    val selected = fmt == activeFormat
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .clip(pillShape)
                            .background(if (selected) colors.surface else colors.recessed.copy(alpha = 0f), pillShape)
                            .clickable(enabled = !disabled) {
                                localFormat = fmt
                                ctx.bind("format", JsonPrimitive(fmt))
                                ctx.emit("formatChange", jsonObj("format" to JsonPrimitive(fmt)))
                            }
                            .padding(vertical = ToneTokens.Spacing.space1),
                        contentAlignment = Alignment.Center,
                    ) {
                        Text(
                            text = fmt.uppercase(),
                            color = if (selected) colors.ink else colors.inkMuted,
                            fontSize = ToneTokens.Typography.sizeXs,
                            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                        )
                    }
                }
            }
        }
        OutlinedTextField(
            value = activeValue,
            onValueChange = { next ->
                localValue = next
                ctx.bind("value", JsonPrimitive(next))
                ctx.emit("change", jsonObj("value" to JsonPrimitive(next)))
            },
            enabled = !disabled,
            singleLine = true,
            shape = fieldShape,
            modifier = Modifier.fillMaxWidth(),
        )
        if (!ctx.fieldError.isNullOrBlank()) {
            Text(text = ctx.fieldError, color = colors.dangerInk, fontSize = ToneTokens.Typography.sizeXs)
        }
    }
}
