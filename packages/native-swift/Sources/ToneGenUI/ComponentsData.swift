import SwiftUI
import ToneGenUICore
#if canImport(AppKit)
import AppKit
#elseif canImport(UIKit)
import UIKit
#endif

// ============================================================================
// Group 5: Data (6 Components)
// KpiCard, DataTable, VirtualDataGrid (LazyVStack), CodeBlock, Markdown, Timeline
// ============================================================================

// MARK: 29. KpiCard

struct ToneKpiCardView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let label = ctx.string("label") ?? ctx.string("title") ?? "Metric"
        let value = ctx.string("value") ?? "—"
        let delta = ctx.string("delta") ?? ctx.string("change")
        let trend = (ctx.string("trend") ?? "").lowercased()
        let caption = ctx.string("caption") ?? ctx.string("description")
        let sparklineValues: [Double] = (ctx.array("sparkline") ?? ctx.array("trendData") ?? [])
            .compactMap(\.doubleValue)

        let trendStyle: ToneSemanticStyle = {
            if trend == "up" || (delta?.hasPrefix("+") == true) {
                return ToneSemanticStyle.resolve("success")
            }
            if trend == "down" || (delta?.hasPrefix("-") == true) {
                return ToneSemanticStyle.resolve("destructive")
            }
            return ToneSemanticStyle.resolve("neutral")
        }()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            HStack(alignment: .center) {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                Spacer(minLength: 0)
                if let delta, !delta.isEmpty {
                    HStack(spacing: 3) {
                        if trend == "up" || delta.hasPrefix("+") {
                            Image(systemName: "arrow.up.right")
                                .font(.system(size: 10, weight: .semibold))
                        } else if trend == "down" || delta.hasPrefix("-") {
                            Image(systemName: "arrow.down.right")
                                .font(.system(size: 10, weight: .semibold))
                        }
                        Text(delta)
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    }
                    .foregroundStyle(trendStyle.ink)
                    .padding(.horizontal, 7)
                    .padding(.vertical, 2)
                    .background(trendStyle.soft, in: Capsule())
                }
            }

            HStack(alignment: .lastTextBaseline, spacing: ToneDesignTokens.Spacing.space3) {
                Text(value)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.size2xl, weight: .semibold))
                    .monospacedDigit()
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Spacer(minLength: 0)
                if sparklineValues.count >= 2 {
                    ToneSparklineCanvas(
                        values: sparklineValues,
                        strokeColor: trendStyle.tint,
                        showArea: true
                    )
                    .frame(width: 72, height: 24)
                }
            }

            if let caption, !caption.isEmpty {
                Text(caption)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(ToneDesignTokens.Spacing.space4)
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

// MARK: 30. DataTable

struct ToneTableColumnDef: Identifiable {
    let id: String
    let key: String
    let label: String
    let align: String
    let sortable: Bool
}

struct ToneDataTableView: View {
    let ctx: ToneComponentRenderContext
    @State private var sortKey: String?
    @State private var sortAscending: Bool = true

    private var columns: [ToneTableColumnDef] {
        if let rawCols = ctx.array("columns") {
            let parsed = rawCols.compactMap { item -> ToneTableColumnDef? in
                if let str = item.stringValue {
                    return ToneTableColumnDef(id: str, key: str, label: str, align: "left", sortable: true)
                }
                guard let obj = item.objectValue else { return nil }
                let key = obj["key"]?.stringValue ?? obj["accessorKey"]?.stringValue ?? obj["id"]?.stringValue ?? ""
                guard !key.isEmpty else { return nil }
                let label = obj["label"]?.stringValue ?? obj["header"]?.stringValue ?? key
                let align = obj["align"]?.stringValue ?? "left"
                let sortable = obj["sortable"]?.boolValue ?? true
                return ToneTableColumnDef(id: key, key: key, label: label, align: align, sortable: sortable)
            }
            if !parsed.isEmpty { return parsed }
        }
        // Infer columns from first row if omitted.
        if let firstRow = (ctx.array("rows") ?? ctx.array("data"))?.first?.objectValue {
            return firstRow.keys.sorted().map {
                ToneTableColumnDef(id: $0, key: $0, label: $0, align: "left", sortable: true)
            }
        }
        return []
    }

    private var sortedRows: [[String: JSONValue]] {
        let raw = (ctx.array("rows") ?? ctx.array("data") ?? []).compactMap(\.objectValue)
        guard let sortKey else { return raw }
        return raw.sorted { a, b in
            let va = a[sortKey] ?? .null
            let vb = b[sortKey] ?? .null
            let less: Bool
            if let na = va.doubleValue, let nb = vb.doubleValue {
                less = na < nb
            } else {
                less = va.displayString.localizedCaseInsensitiveCompare(vb.displayString) == .orderedAscending
            }
            return sortAscending ? less : !less
        }
    }

    var body: some View {
        let cols = columns
        let rows = sortedRows
        let caption = ctx.string("caption") ?? ctx.string("title")
        let emptyMessage = ctx.string("emptyMessage") ?? "No records"

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let caption, !caption.isEmpty {
                Text(caption)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
            }

            ScrollView(.horizontal, showsIndicators: true) {
                VStack(spacing: 0) {
                    // Header row
                    HStack(spacing: 0) {
                        ForEach(cols) { col in
                            Button {
                                guard col.sortable else { return }
                                if sortKey == col.key {
                                    sortAscending.toggle()
                                } else {
                                    sortKey = col.key
                                    sortAscending = true
                                }
                                ctx.emit(
                                    "sort",
                                    payload: [
                                        "key": .string(col.key),
                                        "direction": .string(sortAscending ? "asc" : "desc"),
                                    ]
                                )
                            } label: {
                                HStack(spacing: 4) {
                                    if col.align == "right" { Spacer(minLength: 0) }
                                    Text(col.label)
                                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                    if sortKey == col.key {
                                        Image(systemName: sortAscending ? "chevron.up" : "chevron.down")
                                            .font(.system(size: 9, weight: .semibold))
                                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                                    }
                                    if col.align != "right" { Spacer(minLength: 0) }
                                }
                                .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                                .frame(minWidth: 110)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .background(ToneDesignTokens.Colors.subtle)

                    Rectangle().fill(ToneDesignTokens.Colors.border).frame(height: 1)

                    if rows.isEmpty {
                        Text(emptyMessage)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                            .frame(maxWidth: .infinity)
                            .padding(ToneDesignTokens.Spacing.space5)
                    } else {
                        ForEach(Array(rows.enumerated()), id: \.offset) { idx, row in
                            Button {
                                ctx.emit("rowPress", payload: ["index": .number(Double(idx)), "row": .object(row)])
                            } label: {
                                HStack(spacing: 0) {
                                    ForEach(cols) { col in
                                        let cellText = row[col.key]?.displayString ?? "—"
                                        Text(cellText)
                                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                                            .monospacedDigit()
                                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                                            .lineLimit(2)
                                            .frame(
                                                minWidth: 110,
                                                alignment: col.align == "right" ? .trailing : (col.align == "center" ? .center : .leading)
                                            )
                                            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                                            .padding(.vertical, 9)
                                    }
                                }
                                .background(idx.isMultiple(of: 2) ? ToneDesignTokens.Colors.surface : ToneDesignTokens.Colors.subtle.opacity(0.45))
                                .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)

                            if idx < rows.count - 1 {
                                Rectangle().fill(ToneDesignTokens.Colors.borderSubtle).frame(height: 1)
                            }
                        }
                    }
                }
            }
            .background(
                ToneDesignTokens.Colors.surface,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
            )
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
            )
        }
    }
}

// MARK: 31. VirtualDataGrid (Virtualized LazyVStack with Sticky Header & Search Filter)

struct ToneVirtualDataGridView: View {
    let ctx: ToneComponentRenderContext
    @State private var searchQuery: String = ""
    @State private var selectedIndex: Int?

    private var columns: [ToneTableColumnDef] {
        if let rawCols = ctx.array("columns") {
            let parsed = rawCols.compactMap { item -> ToneTableColumnDef? in
                if let str = item.stringValue {
                    return ToneTableColumnDef(id: str, key: str, label: str, align: "left", sortable: true)
                }
                guard let obj = item.objectValue else { return nil }
                let key = obj["key"]?.stringValue ?? obj["accessorKey"]?.stringValue ?? obj["id"]?.stringValue ?? ""
                guard !key.isEmpty else { return nil }
                return ToneTableColumnDef(
                    id: key,
                    key: key,
                    label: obj["label"]?.stringValue ?? obj["header"]?.stringValue ?? key,
                    align: obj["align"]?.stringValue ?? "left",
                    sortable: obj["sortable"]?.boolValue ?? true
                )
            }
            if !parsed.isEmpty { return parsed }
        }
        if let first = (ctx.array("rows") ?? ctx.array("data"))?.first?.objectValue {
            return first.keys.sorted().map {
                ToneTableColumnDef(id: $0, key: $0, label: $0, align: "left", sortable: true)
            }
        }
        return []
    }

    private var filteredRows: [(index: Int, row: [String: JSONValue])] {
        let all = (ctx.array("rows") ?? ctx.array("data") ?? []).compactMap(\.objectValue)
        let query = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if query.isEmpty {
            return all.enumerated().map { ($0.offset, $0.element) }
        }
        return all.enumerated().compactMap { idx, row in
            let matches = row.values.contains { $0.displayString.lowercased().contains(query) }
            return matches ? (idx, row) : nil
        }
    }

    var body: some View {
        let cols = columns
        let rows = filteredRows
        let height = CGFloat(ctx.double("height") ?? 280)
        let searchable = ctx.bool("searchable") ?? true
        let title = ctx.string("title")

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if title != nil || searchable {
                HStack(spacing: ToneDesignTokens.Spacing.space2) {
                    if let title, !title.isEmpty {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    }
                    Spacer(minLength: 0)
                    Text("\(rows.count) rows")
                        .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                        .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                    if searchable {
                        HStack(spacing: 4) {
                            Image(systemName: "magnifyingglass")
                                .font(.system(size: 11))
                                .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                            TextField("Filter...", text: $searchQuery)
                                .textFieldStyle(.plain)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                .frame(width: 120)
                        }
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(
                            ToneDesignTokens.Colors.input,
                            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                                .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
                        )
                    }
                }
            }

            ScrollView([.vertical, .horizontal], showsIndicators: true) {
                LazyVStack(alignment: .leading, spacing: 0, pinnedViews: [.sectionHeaders]) {
                    Section {
                        ForEach(rows, id: \.index) { item in
                            let isSelected = selectedIndex == item.index
                            Button {
                                selectedIndex = item.index
                                ctx.emit(
                                    "rowPress",
                                    payload: ["index": .number(Double(item.index)), "row": .object(item.row)]
                                )
                                ctx.emit(
                                    "select",
                                    payload: ["index": .number(Double(item.index)), "row": .object(item.row)]
                                )
                            } label: {
                                HStack(spacing: 0) {
                                    ForEach(cols) { col in
                                        Text(item.row[col.key]?.displayString ?? "—")
                                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                                            .monospacedDigit()
                                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                                            .lineLimit(1)
                                            .frame(
                                                minWidth: 110,
                                                alignment: col.align == "right" ? .trailing : .leading
                                            )
                                            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                                            .padding(.vertical, 8)
                                    }
                                }
                                .background(
                                    isSelected
                                        ? ToneDesignTokens.Colors.bgSelected
                                        : (item.index.isMultiple(of: 2) ? ToneDesignTokens.Colors.surface : ToneDesignTokens.Colors.subtle.opacity(0.45))
                                )
                            }
                            .buttonStyle(.plain)

                            Rectangle().fill(ToneDesignTokens.Colors.borderSubtle).frame(height: 1)
                        }
                    } header: {
                        VStack(spacing: 0) {
                            HStack(spacing: 0) {
                                ForEach(cols) { col in
                                    Text(col.label)
                                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                        .frame(
                                            minWidth: 110,
                                            alignment: col.align == "right" ? .trailing : .leading
                                        )
                                        .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                                        .padding(.vertical, 8)
                                }
                            }
                            .background(ToneDesignTokens.Colors.subtle)
                            Rectangle().fill(ToneDesignTokens.Colors.border).frame(height: 1)
                        }
                    }
                }
            }
            .frame(maxHeight: max(120, height))
            .background(
                ToneDesignTokens.Colors.surface,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
            )
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
            )
        }
    }
}

// MARK: 32. CodeBlock

struct ToneCodeBlockView: View {
    let ctx: ToneComponentRenderContext
    @State private var copied = false

    var body: some View {
        let code = ctx.string("code") ?? ctx.string("content") ?? ""
        let language = ctx.string("language") ?? "text"
        let filename = ctx.string("filename") ?? ctx.string("title")
        let showLineNumbers = ctx.bool("showLineNumbers") ?? true
        let lines = code.split(separator: "\n", omittingEmptySubsequences: false).map(String.init)

        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: ToneDesignTokens.Spacing.space2) {
                Text(filename ?? language.uppercased())
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                if filename != nil {
                    Text(language)
                        .font(ToneDesignTokens.Typography.mono(11))
                        .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                }
                Spacer(minLength: 0)
                Button {
                    copyToPasteboard(code)
                    copied = true
                    ctx.emit("copy", payload: ["code": .string(code)])
                } label: {
                    HStack(spacing: 4) {
                        Image(systemName: copied ? "checkmark" : "doc.on.doc")
                            .font(.system(size: 11))
                        Text(copied ? "Copied" : "Copy")
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    }
                    .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3)
                    .background(ToneDesignTokens.Colors.surface, in: Capsule())
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
            .padding(.vertical, ToneDesignTokens.Spacing.space2)
            .background(ToneDesignTokens.Colors.recessed)

            Rectangle().fill(ToneDesignTokens.Colors.border).frame(height: 1)

            ScrollView(.horizontal, showsIndicators: true) {
                VStack(alignment: .leading, spacing: 2) {
                    ForEach(Array(lines.enumerated()), id: \.offset) { idx, line in
                        HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space3) {
                            if showLineNumbers {
                                Text("\(idx + 1)")
                                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                                    .frame(minWidth: 24, alignment: .trailing)
                            }
                            Text(line.isEmpty ? " " : line)
                                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeSm))
                                .foregroundStyle(ToneDesignTokens.Colors.ink)
                                .textSelection(.enabled)
                        }
                    }
                }
                .padding(ToneDesignTokens.Spacing.space3)
            }
        }
        .background(
            ToneDesignTokens.Colors.subtle,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
        )
    }

    private func copyToPasteboard(_ text: String) {
        #if canImport(AppKit)
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(text, forType: .string)
        #elseif canImport(UIKit)
        UIPasteboard.general.string = text
        #endif
    }
}

// MARK: 33. Markdown

struct ToneMarkdownView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let content = ctx.string("content") ?? ctx.string("markdown") ?? ""
        ToneMarkdownContentView(markdown: content)
    }
}

struct ToneMarkdownContentView: View {
    let markdown: String

    private enum Block: Identifiable {
        case heading(id: Int, level: Int, text: String)
        case paragraph(id: Int, text: String)
        case bullet(id: Int, text: String)
        case quote(id: Int, text: String)
        case code(id: Int, text: String)

        var id: Int {
            switch self {
            case .heading(let id, _, _),
                 .paragraph(let id, _),
                 .bullet(let id, _),
                 .quote(let id, _),
                 .code(let id, _):
                return id
            }
        }
    }

    private var blocks: [Block] {
        var result: [Block] = []
        var inCode = false
        var codeLines: [String] = []
        var nextId = 0

        for rawLine in markdown.split(separator: "\n", omittingEmptySubsequences: false) {
            let line = String(rawLine)
            let trimmed = line.trimmingCharacters(in: .whitespaces)
            if trimmed.hasPrefix("```") {
                if inCode {
                    result.append(.code(id: nextId, text: codeLines.joined(separator: "\n")))
                    nextId += 1
                    codeLines = []
                    inCode = false
                } else {
                    inCode = true
                }
                continue
            }
            if inCode {
                codeLines.append(line)
                continue
            }
            if trimmed.isEmpty { continue }

            if trimmed.hasPrefix("### ") {
                result.append(.heading(id: nextId, level: 3, text: String(trimmed.dropFirst(4))))
            } else if trimmed.hasPrefix("## ") {
                result.append(.heading(id: nextId, level: 2, text: String(trimmed.dropFirst(3))))
            } else if trimmed.hasPrefix("# ") {
                result.append(.heading(id: nextId, level: 1, text: String(trimmed.dropFirst(2))))
            } else if trimmed.hasPrefix("- ") || trimmed.hasPrefix("* ") {
                result.append(.bullet(id: nextId, text: String(trimmed.dropFirst(2))))
            } else if trimmed.hasPrefix("> ") {
                result.append(.quote(id: nextId, text: String(trimmed.dropFirst(2))))
            } else {
                result.append(.paragraph(id: nextId, text: trimmed))
            }
            nextId += 1
        }
        if inCode && !codeLines.isEmpty {
            result.append(.code(id: nextId, text: codeLines.joined(separator: "\n")))
        }
        return result
    }

    var body: some View {
        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            ForEach(blocks) { block in
                switch block {
                case .heading(_, let level, let text):
                    let size: CGFloat = level == 1 ? ToneDesignTokens.Typography.sizeXl : (level == 2 ? ToneDesignTokens.Typography.sizeLg : ToneDesignTokens.Typography.sizeBase)
                    renderInline(text)
                        .font(ToneDesignTokens.Typography.sans(size, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                case .paragraph(_, let text):
                    renderInline(text)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                        .fixedSize(horizontal: false, vertical: true)
                case .bullet(_, let text):
                    HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
                        Text("•")
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        renderInline(text)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                case .quote(_, let text):
                    HStack(spacing: ToneDesignTokens.Spacing.space2) {
                        RoundedRectangle(cornerRadius: 1.5)
                            .fill(ToneDesignTokens.Colors.borderStrong)
                            .frame(width: 3)
                        renderInline(text)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .padding(.vertical, 2)
                case .code(_, let text):
                    ScrollView(.horizontal, showsIndicators: false) {
                        Text(text)
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                            .padding(ToneDesignTokens.Spacing.space2)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(
                        ToneDesignTokens.Colors.subtle,
                        in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                    )
                    .overlay(
                        RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                            .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
                    )
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func renderInline(_ text: String) -> Text {
        if let attributed = try? AttributedString(
            markdown: text,
            options: AttributedString.MarkdownParsingOptions(interpretedSyntax: .inlineOnlyPreservingWhitespace)
        ) {
            return Text(attributed)
        }
        return Text(text)
    }
}

// MARK: 34. Timeline

struct ToneTimelineView: View {
    let ctx: ToneComponentRenderContext

    struct TimelineEntry: Identifiable {
        let id: Int
        let title: String
        let description: String?
        let timestamp: String?
        let tone: String
    }

    private var entries: [TimelineEntry] {
        guard let arr = ctx.array("items") else { return [] }
        return arr.enumerated().compactMap { idx, item in
            guard let obj = item.objectValue else { return nil }
            let title = obj["title"]?.stringValue ?? obj["label"]?.stringValue ?? "Event \(idx + 1)"
            return TimelineEntry(
                id: idx,
                title: title,
                description: obj["description"]?.stringValue ?? obj["detail"]?.stringValue,
                timestamp: obj["timestamp"]?.stringValue ?? obj["time"]?.stringValue ?? obj["date"]?.stringValue,
                tone: obj["tone"]?.stringValue ?? obj["status"]?.stringValue ?? "neutral"
            )
        }
    }

    var body: some View {
        let list = entries
        VStack(alignment: .leading, spacing: 0) {
            ForEach(Array(list.enumerated()), id: \.element.id) { idx, entry in
                let isLast = idx == list.count - 1
                let style = ToneSemanticStyle.resolve(entry.tone)
                HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space3) {
                    VStack(spacing: 0) {
                        Circle()
                            .fill(style.tint)
                            .frame(width: 9, height: 9)
                            .padding(.top, 5)
                        if !isLast {
                            Rectangle()
                                .fill(ToneDesignTokens.Colors.border)
                                .frame(width: 1.5)
                                .frame(minHeight: 28)
                                .padding(.vertical, 3)
                        }
                    }

                    VStack(alignment: .leading, spacing: 2) {
                        HStack(alignment: .firstTextBaseline) {
                            Text(entry.title)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                                .foregroundStyle(ToneDesignTokens.Colors.ink)
                            Spacer(minLength: 8)
                            if let ts = entry.timestamp, !ts.isEmpty {
                                Text(ts)
                                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                            }
                        }
                        if let desc = entry.description, !desc.isEmpty {
                            Text(desc)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                    .padding(.bottom, isLast ? 0 : ToneDesignTokens.Spacing.space3)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}
