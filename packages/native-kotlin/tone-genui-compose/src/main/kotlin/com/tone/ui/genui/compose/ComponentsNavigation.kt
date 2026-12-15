package com.tone.ui.genui.compose

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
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
import com.tone.ui.genui.core.asBooleanOrNull
import com.tone.ui.genui.core.asStringOrNull
import com.tone.ui.genui.core.isSafeCatalogUrl
import com.tone.ui.genui.core.jsonArr
import com.tone.ui.genui.core.jsonObj
import com.tone.ui.genui.core.toDisplayString
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive

/**
 * Group 4: Navigation (3 standard components)
 * Tabs (with declarative `slot` child panel routing!), Accordion, Breadcrumb
 */

@Composable
public fun ToneTabsView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val items = ctx.props.arr("items").mapNotNull { it as? JsonObject }
    val valueProp = ctx.props.str("value")
    val defaultValue = ctx.props.str("defaultValue") ?: items.firstOrNull()?.get("value").asStringOrNull() ?: ""
    val orientation = ctx.props.str("orientation", "horizontal")

    var localTab by remember(ctx.elementKey) { mutableStateOf(defaultValue) }
    val activeTab = valueProp ?: localTab

    val tabBar: @Composable () -> Unit = {
        val barContent: @Composable () -> Unit = {
            for (item in items) {
                val tabVal = item["value"].asStringOrNull() ?: continue
                val label = item["label"].asStringOrNull() ?: tabVal
                val badge = item["badge"]?.toDisplayString()?.takeIf { it.isNotBlank() }
                val disabled = item["disabled"].asBooleanOrNull() ?: false
                val selected = tabVal == activeTab

                Column(
                    modifier = Modifier
                        .clickable(enabled = !disabled) {
                            localTab = tabVal
                            ctx.bind("value", JsonPrimitive(tabVal))
                            ctx.emit("change", jsonObj("value" to JsonPrimitive(tabVal)))
                        }
                        .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
                    ) {
                        Text(
                            text = label,
                            color = when {
                                disabled -> colors.inkDisabled
                                selected -> colors.ink
                                else -> colors.inkMuted
                            },
                            fontSize = ToneTokens.Typography.sizeSm,
                            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                        )
                        if (badge != null) {
                            Box(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(ToneTokens.Radius.pill))
                                    .background(colors.recessed)
                                    .padding(horizontal = 6.dp, vertical = 1.dp),
                            ) {
                                Text(
                                    text = badge,
                                    color = colors.inkMuted,
                                    fontSize = ToneTokens.Typography.size2xs,
                                )
                            }
                        }
                    }
                    if (selected) {
                        Box(
                            modifier = Modifier
                                .padding(top = 6.dp)
                                .height(2.dp)
                                .fillMaxWidth()
                                .background(colors.primary),
                        )
                    }
                }
            }
        }

        if (orientation == "vertical") {
            Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1)) { barContent() }
        } else {
            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
                ) {
                    barContent()
                }
                HorizontalDivider(thickness = 1.dp, color = colors.border)
            }
        }
    }

    val panelContent: @Composable () -> Unit = {
        val activeItem = items.firstOrNull { it["value"].asStringOrNull() == activeTab }
        val inlineContent = activeItem?.get("content").asStringOrNull()

        val hasSlottedChildren = ctx.childrenIds.any { childId ->
            ctx.runtime.currentSpec.elements[childId]?.slot != null
        }

        Column(
            modifier = Modifier.fillMaxWidth().padding(top = ToneTokens.Spacing.space3),
            verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
        ) {
            if (hasSlottedChildren) {
                // Declarative `slot` panel routing: renders children whose `slot == activeTab`
                ctx.renderChildrenForSlot(activeTab)
            } else if (ctx.childrenIds.isNotEmpty()) {
                ctx.renderChildren()
            }
            if (!inlineContent.isNullOrBlank()) {
                Text(
                    text = inlineContent,
                    color = colors.inkSecondary,
                    fontSize = ToneTokens.Typography.sizeBase,
                )
            }
        }
    }

    if (orientation == "vertical") {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space4),
        ) {
            tabBar()
            Box(modifier = Modifier.weight(1f)) { panelContent() }
        }
    } else {
        Column(modifier = Modifier.fillMaxWidth()) {
            tabBar()
            panelContent()
        }
    }
}

@Composable
public fun ToneAccordionView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val items = ctx.props.arr("items").mapNotNull { it as? JsonObject }
    val type = ctx.props.str("type", "single")
    val controlledValues = (ctx.props["value"] as? JsonArray)?.mapNotNull { it.asStringOrNull() }?.toSet()
    val defaultValues = (ctx.props["defaultValue"] as? JsonArray)?.mapNotNull { it.asStringOrNull() }?.toSet() ?: emptySet()

    var localOpenIds by remember(ctx.elementKey) { mutableStateOf(defaultValues) }
    val openIds = controlledValues ?: localOpenIds

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface, shape)
            .border(1.dp, colors.border, shape),
    ) {
        items.forEachIndexed { idx, item ->
            val id = item["id"].asStringOrNull() ?: "item-$idx"
            val title = item["title"].asStringOrNull() ?: id
            val meta = item["meta"].asStringOrNull()
            val content = item["content"].asStringOrNull() ?: ""
            val disabled = item["disabled"].asBooleanOrNull() ?: false
            val expanded = openIds.contains(id)

            Column(modifier = Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable(enabled = !disabled) {
                            val next = if (expanded) {
                                openIds - id
                            } else if (type == "multiple") {
                                openIds + id
                            } else {
                                setOf(id)
                            }
                            localOpenIds = next
                            val nextArr = jsonArr(*next.map { JsonPrimitive(it) }.toTypedArray())
                            ctx.bind("value", nextArr)
                            ctx.emit("change", jsonObj("value" to nextArr))
                        }
                        .padding(horizontal = ToneTokens.Spacing.space4, vertical = ToneTokens.Spacing.space3),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = title,
                            color = if (disabled) colors.inkDisabled else colors.ink,
                            fontSize = ToneTokens.Typography.sizeBase,
                            fontWeight = FontWeight.Medium,
                        )
                        if (!meta.isNullOrBlank()) {
                            Text(text = meta, color = colors.inkFaint, fontSize = ToneTokens.Typography.sizeXs)
                        }
                    }
                    Text(
                        text = if (expanded) "▾" else "▸",
                        color = colors.inkMuted,
                        fontSize = ToneTokens.Typography.sizeBase,
                    )
                }
                AnimatedVisibility(visible = expanded) {
                    Text(
                        text = content,
                        color = colors.inkSecondary,
                        fontSize = ToneTokens.Typography.sizeSm,
                        modifier = Modifier.padding(
                            start = ToneTokens.Spacing.space4,
                            end = ToneTokens.Spacing.space4,
                            bottom = ToneTokens.Spacing.space3,
                        ),
                    )
                }
                if (idx < items.lastIndex) {
                    HorizontalDivider(thickness = 1.dp, color = colors.borderSubtle)
                }
            }
        }
    }
}

@Composable
public fun ToneBreadcrumbView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val rawItems = ctx.props.arr("items").mapNotNull { it as? JsonObject }
    val maxItems = ctx.props.int("maxItems")

    val displayItems: List<JsonObject?> = if (maxItems != null && maxItems >= 3 && rawItems.size > maxItems) {
        buildList {
            add(rawItems.first())
            add(null) // ellipsis placeholder
            addAll(rawItems.takeLast(maxItems - 2))
        }
    } else {
        rawItems
    }

    Row(
        modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1_5),
    ) {
        displayItems.forEachIndexed { idx, item ->
            val isLast = idx == displayItems.lastIndex
            if (item == null) {
                Text(text = "…", color = colors.inkFaint, fontSize = ToneTokens.Typography.sizeSm)
            } else {
                val label = item["label"].asStringOrNull() ?: ""
                val rawHref = item["href"].asStringOrNull()
                val safeHref = rawHref?.takeIf { isSafeCatalogUrl(it) }
                Text(
                    text = label,
                    color = if (isLast) colors.ink else colors.inkMuted,
                    fontSize = ToneTokens.Typography.sizeSm,
                    fontWeight = if (isLast) FontWeight.SemiBold else FontWeight.Normal,
                    modifier = if (!isLast && safeHref != null) {
                        Modifier.clickable {
                            ctx.emit(
                                "navigate",
                                jsonObj(
                                    "to" to JsonPrimitive(safeHref),
                                    "label" to JsonPrimitive(label),
                                ),
                            )
                        }
                    } else Modifier,
                )
            }
            if (!isLast) {
                Text(text = "/", color = colors.inkFaint, fontSize = ToneTokens.Typography.sizeSm)
            }
        }
    }
}
