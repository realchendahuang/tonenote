package com.tone.ui.genui.compose

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.asBooleanOrNull
import com.tone.ui.genui.core.asDoubleOrNull
import com.tone.ui.genui.core.asStringOrNull
import com.tone.ui.genui.core.isSafeCatalogUrl
import com.tone.ui.genui.core.jsonObj
import com.tone.ui.genui.core.toDisplayString
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive

/**
 * Group 5: Data (6 standard components)
 * KpiCard, DataTable, VirtualDataGrid (LazyColumn), CodeBlock, Markdown, Timeline
 */

private data class TableColumnDef(
    val key: String,
    val label: String,
    val align: String = "left",
    val sortable: Boolean = true,
)

private fun parseColumns(props: JsonObject, rows: List<JsonObject>): List<TableColumnDef> {
    val rawCols = props.arr("columns")
    if (rawCols.isNotEmpty()) {
        return rawCols.mapNotNull { col ->
            when (col) {
                is JsonPrimitive -> TableColumnDef(key = col.content, label = col.content)
                is JsonObject -> {
                    val key = col["key"].asStringOrNull() ?: col["id"].asStringOrNull() ?: return@mapNotNull null
                    val label = col["label"].asStringOrNull() ?: col["header"].asStringOrNull() ?: key
                    val align = col["align"].asStringOrNull() ?: "left"
                    val sortable = col["sortable"].asBooleanOrNull() ?: true
                    TableColumnDef(key = key, label = label, align = align, sortable = sortable)
                }
                else -> null
            }
        }
    }
    val sample = rows.firstOrNull() ?: return emptyList()
    return sample.keys.map { TableColumnDef(key = it, label = it) }
}

private fun sortTableRows(
    rows: List<JsonObject>,
    sortKey: String?,
    ascending: Boolean,
): List<JsonObject> {
    if (sortKey == null) return rows
    return rows.sortedWith { a, b ->
        val va = a[sortKey]
        val vb = b[sortKey]
        val da = va.asDoubleOrNull()
        val db = vb.asDoubleOrNull()
        val cmp = if (da != null && db != null) {
            da.compareTo(db)
        } else {
            (va?.toDisplayString() ?: "").compareTo(vb?.toDisplayString() ?: "", ignoreCase = true)
        }
        if (ascending) cmp else -cmp
    }
}

@Composable
public fun ToneKpiCardView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val label = ctx.props.str("label") ?: ctx.props.str("title") ?: "Metric"
    val value = ctx.props["value"]?.toDisplayString() ?: "—"
    val delta = ctx.props.str("delta") ?: ctx.props.str("change")
    val trend = ctx.props.str("trend") ?: when {
        delta?.startsWith("+") == true -> "up"
        delta?.startsWith("-") == true -> "down"
        else -> "neutral"
    }
    val subtitle = ctx.props.str("subtitle") ?: ctx.props.str("caption")
    val sparkline = ctx.props.dblList("sparkline")

    val deltaColor = when (trend.lowercase()) {
        "up", "positive" -> colors.successInk
        "down", "negative" -> colors.dangerInk
        else -> colors.inkMuted
    }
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
            Text(
                text = label,
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeSm,
                fontWeight = FontWeight.Medium,
            )
            if (!delta.isNullOrBlank()) {
                Text(
                    text = delta,
                    color = deltaColor,
                    fontSize = ToneTokens.Typography.sizeXs,
                    fontFamily = FontFamily.Monospace,
                    fontWeight = FontWeight.SemiBold,
                )
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Bottom,
        ) {
            Text(
                text = value,
                color = colors.ink,
                fontSize = ToneTokens.Typography.size2xl,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.SemiBold,
            )
            if (sparkline.size >= 2) {
                Canvas(modifier = Modifier.width(72.dp).height(24.dp)) {
                    val minV = sparkline.minOrNull() ?: 0.0
                    val maxV = sparkline.maxOrNull() ?: 1.0
                    val span = (maxV - minV).takeIf { it > 1e-9 } ?: 1.0
                    val path = Path()
                    sparkline.forEachIndexed { i, v ->
                        val x = size.width * i.toFloat() / (sparkline.size - 1).toFloat()
                        val y = size.height - ((v - minV) / span).toFloat() * size.height
                        if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
                    }
                    drawPath(
                        path = path,
                        color = deltaColor,
                        style = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round),
                    )
                }
            }
        }
        if (!subtitle.isNullOrBlank()) {
            Text(
                text = subtitle,
                color = colors.inkFaint,
                fontSize = ToneTokens.Typography.sizeXs,
            )
        }
    }
}

@Composable
public fun ToneDataTableView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val rows = ctx.props.arr("rows").mapNotNull { it as? JsonObject }
    val columns = parseColumns(ctx.props, rows)
    val caption = ctx.props.str("caption")
    val emptyText = ctx.props.str("emptyText") ?: "No records"

    var sortKey by remember(ctx.elementKey) { mutableStateOf<String?>(null) }
    var sortAsc by remember(ctx.elementKey) { mutableStateOf(true) }
    val sortedRows = remember(rows, sortKey, sortAsc) { sortTableRows(rows, sortKey, sortAsc) }

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface, shape)
            .border(1.dp, colors.border, shape),
    ) {
        if (!caption.isNullOrBlank()) {
            Text(
                text = caption,
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeXs,
                fontWeight = FontWeight.Medium,
                modifier = Modifier.padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
            )
            HorizontalDivider(thickness = 1.dp, color = colors.border)
        }

        // Header row
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(colors.subtle)
                .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
        ) {
            for (col in columns) {
                val indicator = if (sortKey == col.key) if (sortAsc) " ↑" else " ↓" else ""
                Text(
                    text = "${col.label}$indicator",
                    color = colors.inkMuted,
                    fontSize = ToneTokens.Typography.sizeXs,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .weight(1f)
                        .let { mod ->
                            if (col.sortable) {
                                mod.clickable {
                                    if (sortKey == col.key) sortAsc = !sortAsc else {
                                        sortKey = col.key
                                        sortAsc = true
                                    }
                                    ctx.emit(
                                        "sort",
                                        jsonObj(
                                            "key" to JsonPrimitive(col.key),
                                            "direction" to JsonPrimitive(if (sortAsc) "asc" else "desc"),
                                        ),
                                    )
                                }
                            } else mod
                        },
                )
            }
        }
        HorizontalDivider(thickness = 1.dp, color = colors.border)

        if (sortedRows.isEmpty()) {
            Box(
                modifier = Modifier.fillMaxWidth().padding(ToneTokens.Spacing.space5),
                contentAlignment = Alignment.Center,
            ) {
                Text(text = emptyText, color = colors.inkFaint, fontSize = ToneTokens.Typography.sizeSm)
            }
        } else {
            sortedRows.forEachIndexed { idx, row ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(if (idx % 2 == 1) colors.subtle.copy(alpha = 0.45f) else colors.surface)
                        .clickable {
                            ctx.emit(
                                "rowClick",
                                jsonObj("index" to JsonPrimitive(idx), "row" to row),
                            )
                        }
                        .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
                ) {
                    for (col in columns) {
                        val cellText = row[col.key]?.toDisplayString() ?: ""
                        Text(
                            text = cellText,
                            color = colors.ink,
                            fontSize = ToneTokens.Typography.sizeSm,
                            fontFamily = if (row[col.key].asDoubleOrNull() != null) FontFamily.Monospace else FontFamily.SansSerif,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f),
                        )
                    }
                }
                if (idx < sortedRows.lastIndex) {
                    HorizontalDivider(thickness = 1.dp, color = colors.borderSubtle)
                }
            }
        }
    }
}

/**
 * High-volume virtualized data grid backed by Jetpack Compose `LazyColumn`.
 */
@Composable
public fun ToneVirtualDataGridView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val rows = ctx.props.arr("rows").mapNotNull { it as? JsonObject }
    val columns = parseColumns(ctx.props, rows)
    val searchable = ctx.props.bool("searchable", true)
    val heightDp = (ctx.props.int("height", 320) ?: 320).coerceIn(140, 720).dp

    var query by remember(ctx.elementKey) { mutableStateOf("") }
    var sortKey by remember(ctx.elementKey) { mutableStateOf<String?>(null) }
    var sortAsc by remember(ctx.elementKey) { mutableStateOf(true) }
    var selectedIdx by remember(ctx.elementKey) { mutableStateOf<Int?>(null) }

    val filteredAndSorted = remember(rows, query, sortKey, sortAsc) {
        val filtered = if (query.isBlank()) {
            rows
        } else {
            rows.filter { row ->
                row.values.any { v -> v.toDisplayString().contains(query, ignoreCase = true) }
            }
        }
        sortTableRows(filtered, sortKey, sortAsc)
    }

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface, shape)
            .border(1.dp, colors.border, shape),
    ) {
        if (searchable) {
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                modifier = Modifier.fillMaxWidth().padding(ToneTokens.Spacing.space2),
                singleLine = true,
                placeholder = { Text("Filter ${rows.size} rows...", color = colors.inkFaint) },
                shape = RoundedCornerShape(ToneTokens.Radius.sm),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = colors.input,
                    unfocusedContainerColor = colors.input,
                    focusedBorderColor = colors.borderHover,
                    unfocusedBorderColor = colors.border,
                ),
            )
        }

        // Fixed header row above LazyColumn
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(colors.subtle)
                .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
        ) {
            for (col in columns) {
                val indicator = if (sortKey == col.key) if (sortAsc) " ↑" else " ↓" else ""
                Text(
                    text = "${col.label}$indicator",
                    color = colors.inkMuted,
                    fontSize = ToneTokens.Typography.sizeXs,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .weight(1f)
                        .clickable(enabled = col.sortable) {
                            if (sortKey == col.key) sortAsc = !sortAsc else {
                                sortKey = col.key
                                sortAsc = true
                            }
                            ctx.emit(
                                "sort",
                                jsonObj(
                                    "key" to JsonPrimitive(col.key),
                                    "direction" to JsonPrimitive(if (sortAsc) "asc" else "desc"),
                                ),
                            )
                        },
                )
            }
        }
        HorizontalDivider(thickness = 1.dp, color = colors.border)

        LazyColumn(
            modifier = Modifier.fillMaxWidth().height(heightDp),
        ) {
            itemsIndexed(filteredAndSorted) { idx, row ->
                val isSelected = selectedIdx == idx
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(
                            when {
                                isSelected -> colors.bgSelected
                                idx % 2 == 1 -> colors.subtle.copy(alpha = 0.35f)
                                else -> colors.surface
                            }
                        )
                        .clickable {
                            selectedIdx = idx
                            ctx.emit("rowClick", jsonObj("index" to JsonPrimitive(idx), "row" to row))
                            ctx.emit("select", jsonObj("index" to JsonPrimitive(idx), "row" to row))
                        }
                        .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space2),
                ) {
                    for (col in columns) {
                        Text(
                            text = row[col.key]?.toDisplayString() ?: "",
                            color = colors.ink,
                            fontSize = ToneTokens.Typography.sizeSm,
                            fontFamily = if (row[col.key].asDoubleOrNull() != null) FontFamily.Monospace else FontFamily.SansSerif,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f),
                        )
                    }
                }
                HorizontalDivider(thickness = 1.dp, color = colors.borderSubtle)
            }
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(colors.subtle)
                .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space1_5),
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Text(
                text = "Showing ${filteredAndSorted.size} of ${rows.size} rows",
                color = colors.inkFaint,
                fontSize = ToneTokens.Typography.size2xs,
                fontFamily = FontFamily.Monospace,
            )
            if (selectedIdx != null) {
                Text(
                    text = "Row #${selectedIdx!! + 1} selected",
                    color = colors.inkMuted,
                    fontSize = ToneTokens.Typography.size2xs,
                )
            }
        }
    }
}

@Composable
public fun ToneCodeBlockView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val code = ctx.props.str("code") ?: ctx.props.str("content") ?: ""
    val language = ctx.props.str("language") ?: "text"
    val filename = ctx.props.str("filename") ?: ctx.props.str("title")
    val showLineNumbers = ctx.props.bool("showLineNumbers", true)
    val lines = remember(code) { code.split('\n') }

    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.recessed, shape)
            .border(1.dp, colors.border, shape),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(colors.subtle)
                .padding(horizontal = ToneTokens.Spacing.space3, vertical = ToneTokens.Spacing.space1_5),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(
                text = filename ?: language,
                color = colors.inkMuted,
                fontSize = ToneTokens.Typography.sizeXs,
                fontFamily = FontFamily.Monospace,
                fontWeight = FontWeight.Medium,
            )
            Row(horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2)) {
                if (!filename.isNullOrBlank()) {
                    Text(
                        text = language,
                        color = colors.inkFaint,
                        fontSize = ToneTokens.Typography.size2xs,
                        fontFamily = FontFamily.Monospace,
                    )
                }
                Text(
                    text = "Copy",
                    color = colors.inkSecondary,
                    fontSize = ToneTokens.Typography.sizeXs,
                    fontWeight = FontWeight.Medium,
                    modifier = Modifier.clickable {
                        ctx.emit("copy", jsonObj("code" to JsonPrimitive(code)))
                    },
                )
            }
        }
        HorizontalDivider(thickness = 1.dp, color = colors.border)
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(ToneTokens.Spacing.space3),
            verticalArrangement = Arrangement.spacedBy(2.dp),
        ) {
            lines.forEachIndexed { idx, line ->
                Row(horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3)) {
                    if (showLineNumbers) {
                        Text(
                            text = (idx + 1).toString().padStart(3, ' '),
                            color = colors.inkFaint,
                            fontSize = ToneTokens.Typography.sizeXs,
                            fontFamily = FontFamily.Monospace,
                        )
                    }
                    Text(
                        text = line,
                        color = colors.ink,
                        fontSize = ToneTokens.Typography.sizeSm,
                        fontFamily = FontFamily.Monospace,
                    )
                }
            }
        }
    }
}

@Composable
public fun ToneMarkdownView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val content = ctx.props.str("content") ?: ctx.props.str("markdown") ?: ""
    val lines = remember(content) { content.split('\n') }

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
    ) {
        var idx = 0
        while (idx < lines.size) {
            val raw = lines[idx]
            val trimmed = raw.trim()
            when {
                trimmed.startsWith("```") -> {
                    val codeLines = mutableListOf<String>()
                    idx += 1
                    while (idx < lines.size && !lines[idx].trim().startsWith("```")) {
                        codeLines.add(lines[idx])
                        idx += 1
                    }
                    val shape = RoundedCornerShape(ToneTokens.Radius.sm)
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(shape)
                            .background(colors.recessed, shape)
                            .border(1.dp, colors.border, shape)
                            .padding(ToneTokens.Spacing.space3),
                    ) {
                        Text(
                            text = codeLines.joinToString("\n"),
                            color = colors.ink,
                            fontSize = ToneTokens.Typography.sizeSm,
                            fontFamily = FontFamily.Monospace,
                        )
                    }
                }
                trimmed.startsWith("### ") -> Text(
                    text = trimmed.removePrefix("### "),
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeLg,
                    fontWeight = FontWeight.SemiBold,
                )
                trimmed.startsWith("## ") -> Text(
                    text = trimmed.removePrefix("## "),
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeXl,
                    fontWeight = FontWeight.SemiBold,
                )
                trimmed.startsWith("# ") -> Text(
                    text = trimmed.removePrefix("# "),
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.size2xl,
                    fontWeight = FontWeight.Bold,
                )
                trimmed.startsWith("> ") -> Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(colors.subtle, RoundedCornerShape(ToneTokens.Radius.sm))
                        .padding(ToneTokens.Spacing.space2),
                ) {
                    Box(modifier = Modifier.width(3.dp).height(20.dp).background(colors.borderStrong))
                    Spacer(Modifier.width(ToneTokens.Spacing.space2))
                    Text(
                        text = renderInlineMarkdown(trimmed.removePrefix("> "), colors),
                        color = colors.inkSecondary,
                        fontSize = ToneTokens.Typography.sizeSm,
                        fontStyle = FontStyle.Italic,
                    )
                }
                trimmed.startsWith("- ") || trimmed.startsWith("* ") -> Row(
                    horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2),
                ) {
                    Text(text = "•", color = colors.inkMuted, fontSize = ToneTokens.Typography.sizeBase)
                    Text(
                        text = renderInlineMarkdown(trimmed.substring(2), colors),
                        color = colors.ink,
                        fontSize = ToneTokens.Typography.sizeBase,
                    )
                }
                trimmed.isEmpty() -> Spacer(Modifier.height(ToneTokens.Spacing.space1))
                else -> Text(
                    text = renderInlineMarkdown(raw, colors),
                    color = colors.ink,
                    fontSize = ToneTokens.Typography.sizeBase,
                )
            }
            idx += 1
        }
    }
}

private fun renderInlineMarkdown(text: String, colors: ToneExtendedColors) = buildAnnotatedString {
    var i = 0
    while (i < text.length) {
        when {
            text.startsWith("**", i) -> {
                val end = text.indexOf("**", i + 2)
                if (end > i + 2) {
                    withStyle(SpanStyle(fontWeight = FontWeight.SemiBold)) {
                        append(text.substring(i + 2, end))
                    }
                    i = end + 2
                } else {
                    append(text[i])
                    i += 1
                }
            }
            text[i] == '`' -> {
                val end = text.indexOf('`', i + 1)
                if (end > i + 1) {
                    withStyle(
                        SpanStyle(
                            fontFamily = FontFamily.Monospace,
                            background = colors.recessed,
                            color = colors.ink,
                        )
                    ) {
                        append(" ${text.substring(i + 1, end)} ")
                    }
                    i = end + 1
                } else {
                    append(text[i])
                    i += 1
                }
            }
            text[i] == '[' -> {
                val closeBracket = text.indexOf(']', i + 1)
                val openParen = if (closeBracket != -1 && closeBracket + 1 < text.length && text[closeBracket + 1] == '(') closeBracket + 1 else -1
                val closeParen = if (openParen != -1) text.indexOf(')', openParen + 1) else -1
                if (closeBracket != -1 && openParen != -1 && closeParen != -1) {
                    val label = text.substring(i + 1, closeBracket)
                    val href = text.substring(openParen + 1, closeParen)
                    if (isSafeCatalogUrl(href)) {
                        withStyle(SpanStyle(color = colors.infoInk, textDecoration = TextDecoration.Underline)) {
                            append(label)
                        }
                    } else {
                        append(label)
                    }
                    i = closeParen + 1
                } else {
                    append(text[i])
                    i += 1
                }
            }
            else -> {
                append(text[i])
                i += 1
            }
        }
    }
}

@Composable
public fun ToneTimelineView(ctx: ToneRenderContext) {
    val colors = ToneTheme.colors
    val items = ctx.props.arr("items").mapNotNull { it as? JsonObject }

    Column(modifier = Modifier.fillMaxWidth()) {
        items.forEachIndexed { idx, item ->
            val title = item["title"].asStringOrNull() ?: ""
            val description = item["description"].asStringOrNull()
            val timestamp = item["timestamp"].asStringOrNull() ?: item["time"].asStringOrNull()
            val tone = item["tone"].asStringOrNull() ?: item["status"].asStringOrNull() ?: "neutral"
            val palette = resolveToneSemanticPalette(tone, colors)
            val isLast = idx == items.lastIndex

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space3),
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Box(
                        modifier = Modifier
                            .padding(top = 4.dp)
                            .size(10.dp)
                            .clip(CircleShape)
                            .background(palette.solid, CircleShape),
                    )
                    if (!isLast) {
                        Box(
                            modifier = Modifier
                                .width(1.5.dp)
                                .height(42.dp)
                                .background(colors.border),
                        )
                    }
                }
                Column(
                    modifier = Modifier.weight(1f).padding(bottom = if (isLast) 0.dp else ToneTokens.Spacing.space3),
                    verticalArrangement = Arrangement.spacedBy(2.dp),
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(
                            text = title,
                            color = colors.ink,
                            fontSize = ToneTokens.Typography.sizeBase,
                            fontWeight = FontWeight.Medium,
                        )
                        if (!timestamp.isNullOrBlank()) {
                            Text(
                                text = timestamp,
                                color = colors.inkFaint,
                                fontSize = ToneTokens.Typography.size2xs,
                                fontFamily = FontFamily.Monospace,
                            )
                        }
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
        }
    }
}
