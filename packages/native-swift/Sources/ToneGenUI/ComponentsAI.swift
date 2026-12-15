import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 8: AI (9 Components)
// ReasoningPanel, SourcesBar, DiffViewer, ToolTrace, ToolCallCard,
// AgentPlanCard, TokenMeter, ApprovalCard, ContextTray
// ============================================================================

// MARK: 50. ReasoningPanel

struct ToneReasoningPanelView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        if ctx.isBound("open") { return ctx.bool("open") ?? false }
        if let localOpen { return localOpen }
        return ctx.bool("open") ?? ctx.bool("defaultOpen") ?? false
    }

    var body: some View {
        let title = ctx.string("title") ?? "Reasoning"
        let duration = ctx.string("duration") ?? ctx.double("durationMs").map { "\(Int($0))ms" }
        let streaming = ctx.bool("streaming") ?? ctx.bool("isStreaming") ?? false
        let content = ctx.string("content") ?? ctx.string("summary") ?? ""
        let steps = (ctx.array("steps") ?? []).map(\.displayString)

        VStack(alignment: .leading, spacing: 0) {
            Button {
                let next = !isOpen
                withAnimation(ToneDesignTokens.Motion.springSnappy) {
                    localOpen = next
                    ctx.setBound("open", to: .bool(next))
                }
                ctx.emit("change", payload: ["open": .bool(next)])
            } label: {
                HStack(spacing: ToneDesignTokens.Spacing.space2) {
                    Image(systemName: "sparkles")
                        .font(.system(size: 12, weight: .medium))
                        .foregroundStyle(ToneDesignTokens.Colors.aiInk)
                    Text(streaming ? "\(title)…" : title)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                    if let duration, !duration.isEmpty {
                        Text(duration)
                            .font(ToneDesignTokens.Typography.mono(11))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                    }
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.right")
                        .font(.system(size: 10, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        .rotationEffect(.degrees(isOpen ? 90 : 0))
                }
                .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)

            if isOpen {
                Rectangle().fill(ToneDesignTokens.Colors.aiBorder).frame(height: 1)
                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
                    if !content.isEmpty {
                        Text(content)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    ForEach(Array(steps.enumerated()), id: \.offset) { idx, step in
                        HStack(alignment: .top, spacing: 6) {
                            Text("\(idx + 1).")
                                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                                .foregroundStyle(ToneDesignTokens.Colors.aiInk)
                            Text(step)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                }
                .padding(ToneDesignTokens.Spacing.space3)
            }
        }
        .background(
            ToneDesignTokens.Colors.aiSoft,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.aiBorder, lineWidth: 1)
        )
    }
}

// MARK: 51. SourcesBar

struct ToneSourcesBarView: View {
    let ctx: ToneComponentRenderContext

    struct SourceItem: Identifiable {
        let id: Int
        let title: String
        let url: String?
        let domain: String?
    }

    private var sources: [SourceItem] {
        guard let arr = ctx.array("sources") ?? ctx.array("items") else { return [] }
        return arr.enumerated().compactMap { idx, item in
            guard let obj = item.objectValue else { return nil }
            let title = obj["title"]?.stringValue ?? obj["label"]?.stringValue ?? "Source \(idx + 1)"
            let rawUrl = obj["url"]?.stringValue ?? obj["href"]?.stringValue
            let safeUrl = rawUrl.flatMap { isSafeCatalogUrl($0) ? $0 : nil }
            let domain = obj["domain"]?.stringValue ?? safeUrl.flatMap { URL(string: $0)?.host }
            return SourceItem(id: idx, title: title, url: safeUrl, domain: domain)
        }
    }

    var body: some View {
        let label = ctx.string("label") ?? "Sources"
        let items = sources

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            Text(label)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: ToneDesignTokens.Spacing.space2) {
                    ForEach(items) { source in
                        Button {
                            ctx.emit(
                                "select",
                                payload: [
                                    "index": .number(Double(source.id)),
                                    "title": .string(source.title),
                                    "url": source.url.map { .string($0) } ?? .null,
                                ]
                            )
                        } label: {
                            HStack(spacing: 6) {
                                Text("\(source.id + 1)")
                                    .font(ToneDesignTokens.Typography.mono(10, weight: .semibold))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                    .frame(width: 16, height: 16)
                                    .background(ToneDesignTokens.Colors.recessed, in: Circle())
                                VStack(alignment: .leading, spacing: 0) {
                                    Text(source.title)
                                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                                        .lineLimit(1)
                                    if let domain = source.domain, !domain.isEmpty {
                                        Text(domain)
                                            .font(ToneDesignTokens.Typography.sans(10))
                                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                                            .lineLimit(1)
                                    }
                                }
                            }
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(
                                ToneDesignTokens.Colors.surface,
                                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                                    .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }
}

// MARK: 52. DiffViewer

struct ToneDiffViewerView: View {
    let ctx: ToneComponentRenderContext

    struct DiffLine: Identifiable {
        let id: Int
        let prefix: String
        let text: String
        let kind: Kind

        enum Kind {
            case added, removed, context
        }
    }

    private var lines: [DiffLine] {
        if let unified = ctx.string("diff") ?? ctx.string("patch"), !unified.isEmpty {
            return unified.split(separator: "\n", omittingEmptySubsequences: false).enumerated().map { idx, raw in
                let s = String(raw)
                if s.hasPrefix("+") && !s.hasPrefix("+++") {
                    return DiffLine(id: idx, prefix: "+", text: String(s.dropFirst()), kind: .added)
                }
                if s.hasPrefix("-") && !s.hasPrefix("---") {
                    return DiffLine(id: idx, prefix: "-", text: String(s.dropFirst()), kind: .removed)
                }
                return DiffLine(id: idx, prefix: " ", text: s, kind: .context)
            }
        }
        let before = (ctx.string("before") ?? "").split(separator: "\n", omittingEmptySubsequences: false).map(String.init)
        let after = (ctx.string("after") ?? "").split(separator: "\n", omittingEmptySubsequences: false).map(String.init)
        var out: [DiffLine] = []
        var idx = 0
        for b in before where !after.contains(b) {
            out.append(DiffLine(id: idx, prefix: "-", text: b, kind: .removed))
            idx += 1
        }
        for a in after {
            let isNew = !before.contains(a)
            out.append(DiffLine(id: idx, prefix: isNew ? "+" : " ", text: a, kind: isNew ? .added : .context))
            idx += 1
        }
        return out
    }

    var body: some View {
        let filename = ctx.string("filename") ?? ctx.string("title") ?? "Diff"
        let diffLines = lines
        let addedCount = diffLines.filter { $0.kind == .added }.count
        let removedCount = diffLines.filter { $0.kind == .removed }.count

        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: ToneDesignTokens.Spacing.space2) {
                Image(systemName: "doc.text.magnifyingglass")
                    .font(.system(size: 12))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                Text(filename)
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Spacer(minLength: 0)
                Text("+\(addedCount)")
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.successInk)
                Text("-\(removedCount)")
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
            .padding(.vertical, ToneDesignTokens.Spacing.space2)
            .background(ToneDesignTokens.Colors.recessed)

            Rectangle().fill(ToneDesignTokens.Colors.border).frame(height: 1)

            ScrollView(.horizontal, showsIndicators: true) {
                VStack(alignment: .leading, spacing: 0) {
                    ForEach(diffLines) { line in
                        let bg: Color = {
                            switch line.kind {
                            case .added: return ToneDesignTokens.Colors.successSoft
                            case .removed: return ToneDesignTokens.Colors.dangerSoft
                            case .context: return Color.clear
                            }
                        }()
                        let fg: Color = {
                            switch line.kind {
                            case .added: return ToneDesignTokens.Colors.successInk
                            case .removed: return ToneDesignTokens.Colors.dangerInk
                            case .context: return ToneDesignTokens.Colors.inkSecondary
                            }
                        }()
                        HStack(spacing: 8) {
                            Text(line.prefix)
                                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .bold))
                                .foregroundStyle(fg)
                                .frame(width: 12)
                            Text(line.text.isEmpty ? " " : line.text)
                                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                                .foregroundStyle(ToneDesignTokens.Colors.ink)
                        }
                        .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                        .padding(.vertical, 2)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(bg)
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

// MARK: 53. ToolTrace

struct ToneToolTraceView: View {
    let ctx: ToneComponentRenderContext

    struct TraceItem: Identifiable {
        let id: Int
        let name: String
        let status: String
        let duration: String?
        let summary: String?
    }

    private var traces: [TraceItem] {
        guard let arr = ctx.array("items") ?? ctx.array("steps") ?? ctx.array("calls") else { return [] }
        return arr.enumerated().compactMap { idx, item in
            guard let obj = item.objectValue else { return nil }
            let name = obj["name"]?.stringValue ?? obj["tool"]?.stringValue ?? "Tool \(idx + 1)"
            let status = obj["status"]?.stringValue ?? "completed"
            let dur = obj["duration"]?.stringValue ?? obj["durationMs"]?.doubleValue.map { "\(Int($0))ms" }
            let summary = obj["summary"]?.stringValue ?? obj["output"]?.displayString
            return TraceItem(id: idx, name: name, status: status, duration: dur, summary: summary)
        }
    }

    var body: some View {
        let title = ctx.string("title") ?? "Tool Trace"
        let items = traces

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            HStack {
                Image(systemName: "terminal")
                    .font(.system(size: 12, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Spacer(minLength: 0)
                Text("\(items.count) calls")
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
            }

            VStack(spacing: 6) {
                ForEach(items) { item in
                    let tone = toolStatusTone(item.status)
                    let style = ToneSemanticStyle.resolve(tone)
                    HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
                        Image(systemName: toolStatusSymbol(item.status))
                            .font(.system(size: 12, weight: .semibold))
                            .foregroundStyle(style.ink)
                            .padding(.top, 2)
                        VStack(alignment: .leading, spacing: 2) {
                            HStack {
                                Text(item.name)
                                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                                Spacer(minLength: 4)
                                if let duration = item.duration, !duration.isEmpty {
                                    Text(duration)
                                        .font(ToneDesignTokens.Typography.mono(11))
                                        .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                                }
                            }
                            if let summary = item.summary, !summary.isEmpty {
                                Text(summary)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                    .lineLimit(2)
                            }
                        }
                    }
                    .padding(ToneDesignTokens.Spacing.space2)
                    .background(
                        ToneDesignTokens.Colors.subtle,
                        in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                    )
                }
            }
        }
        .padding(ToneDesignTokens.Spacing.space3)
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

private func toolStatusTone(_ status: String) -> String {
    switch status.lowercased() {
    case "success", "completed", "done": return "success"
    case "error", "failed": return "destructive"
    case "running", "pending", "streaming": return "ai"
    case "warning", "blocked": return "warning"
    default: return "neutral"
    }
}

private func toolStatusSymbol(_ status: String) -> String {
    switch status.lowercased() {
    case "success", "completed", "done": return "checkmark.circle.fill"
    case "error", "failed": return "xmark.circle.fill"
    case "running", "streaming": return "arrow.trianglehead.2.clockwise"
    case "pending": return "clock"
    default: return "circle"
    }
}

// MARK: 54. ToolCallCard

struct ToneToolCallCardView: View {
    let ctx: ToneComponentRenderContext
    @State private var expanded = false

    var body: some View {
        let name = ctx.string("name") ?? ctx.string("tool") ?? "tool_call"
        let status = ctx.string("status") ?? "completed"
        let duration = ctx.string("duration") ?? ctx.double("durationMs").map { "\(Int($0))ms" }
        let inputText = ctx.props["input"].map(\.displayString) ?? ctx.props["args"].map(\.displayString)
        let outputText = ctx.props["output"].map(\.displayString) ?? ctx.props["result"].map(\.displayString)
        let style = ToneSemanticStyle.resolve(toolStatusTone(status))

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            HStack(spacing: ToneDesignTokens.Spacing.space2) {
                Image(systemName: toolStatusSymbol(status))
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(style.ink)
                Text(name)
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Text(status)
                    .font(ToneDesignTokens.Typography.sans(11, weight: .medium))
                    .foregroundStyle(style.ink)
                    .padding(.horizontal, 7)
                    .padding(.vertical, 2)
                    .background(style.soft, in: Capsule())
                Spacer(minLength: 0)
                if let duration, !duration.isEmpty {
                    Text(duration)
                        .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                        .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                }
                Button {
                    withAnimation(ToneDesignTokens.Motion.springSnappy) {
                        expanded.toggle()
                    }
                } label: {
                    Image(systemName: expanded ? "chevron.up" : "chevron.down")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                }
                .buttonStyle(.plain)
            }

            if expanded || (inputText == nil && outputText != nil) {
                if let inputText, !inputText.isEmpty {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Arguments")
                            .font(ToneDesignTokens.Typography.sans(10, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                        Text(inputText)
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .padding(8)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(ToneDesignTokens.Colors.subtle, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm))
                    }
                }
                if let outputText, !outputText.isEmpty {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("Output")
                            .font(ToneDesignTokens.Typography.sans(10, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                        Text(outputText)
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                            .padding(8)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(ToneDesignTokens.Colors.subtle, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm))
                    }
                }
            }

            if status.lowercased() == "failed" || status.lowercased() == "error" {
                Button("Retry") {
                    ctx.emit("retry", payload: ["name": .string(name)])
                }
                .buttonStyle(.plain)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                .foregroundStyle(ToneDesignTokens.Colors.ink)
                .padding(.horizontal, 10)
                .padding(.vertical, 5)
                .background(ToneDesignTokens.Colors.secondary, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm))
            }
        }
        .padding(ToneDesignTokens.Spacing.space3)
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

// MARK: 55. AgentPlanCard

struct ToneAgentPlanCardView: View {
    let ctx: ToneComponentRenderContext

    struct PlanStep: Identifiable {
        let id: Int
        let title: String
        let status: String
        let detail: String?
    }

    private var steps: [PlanStep] {
        guard let arr = ctx.array("steps") ?? ctx.array("items") else { return [] }
        return arr.enumerated().compactMap { idx, item in
            if let s = item.stringValue {
                return PlanStep(id: idx, title: s, status: "pending", detail: nil)
            }
            guard let obj = item.objectValue else { return nil }
            let title = obj["title"]?.stringValue ?? obj["label"]?.stringValue ?? "Step \(idx + 1)"
            let status = obj["status"]?.stringValue ?? "pending"
            return PlanStep(id: idx, title: title, status: status, detail: obj["detail"]?.stringValue ?? obj["description"]?.stringValue)
        }
    }

    var body: some View {
        let title = ctx.string("title") ?? "Execution Plan"
        let planSteps = steps
        let completedCount = planSteps.filter {
            let s = $0.status.lowercased()
            return s == "done" || s == "completed" || s == "success"
        }.count
        let progress = planSteps.isEmpty ? 0.0 : Double(completedCount) / Double(planSteps.count)

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            HStack {
                Image(systemName: "checklist")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.aiInk)
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Spacer(minLength: 0)
                Text("\(completedCount)/\(planSteps.count)")
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
            }

            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Capsule().fill(ToneDesignTokens.Colors.recessed)
                    Capsule()
                        .fill(ToneDesignTokens.Colors.ai)
                        .frame(width: max(0, geo.size.width * progress))
                }
            }
            .frame(height: 5)

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
                ForEach(planSteps) { step in
                    let style = ToneSemanticStyle.resolve(toolStatusTone(step.status))
                    HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
                        Image(systemName: toolStatusSymbol(step.status))
                            .font(.system(size: 13, weight: .medium))
                            .foregroundStyle(style.ink)
                            .padding(.top, 1)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(step.title)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: step.status == "running" ? .semibold : .regular))
                                .foregroundStyle(ToneDesignTokens.Colors.ink)
                            if let detail = step.detail, !detail.isEmpty {
                                Text(detail)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            }
                        }
                        Spacer(minLength: 0)
                    }
                }
            }
        }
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

// MARK: 56. TokenMeter

struct ToneTokenMeterView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let promptTokens = max(0, ctx.double("promptTokens") ?? ctx.double("inputTokens") ?? 0)
        let completionTokens = max(0, ctx.double("completionTokens") ?? ctx.double("outputTokens") ?? 0)
        let cachedTokens = max(0, ctx.double("cachedTokens") ?? 0)
        let explicitUsed = ctx.double("used")
        let totalUsed = explicitUsed ?? (promptTokens + completionTokens)
        let limit = max(1, ctx.double("limit") ?? ctx.double("maxTokens") ?? ctx.double("contextWindow") ?? 128_000)
        let label = ctx.string("label") ?? "Token Budget"
        let ratio = min(1.0, totalUsed / limit)

        let barColor: Color = {
            if ratio >= 0.9 { return ToneDesignTokens.Colors.danger }
            if ratio >= 0.75 { return ToneDesignTokens.Colors.warningSolid }
            return ToneDesignTokens.Colors.ai
        }()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            HStack {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                Spacer(minLength: 0)
                Text("\(Int(totalUsed)) / \(Int(limit)) (\(Int((ratio * 100).rounded()))%)")
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
            }

            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Capsule().fill(ToneDesignTokens.Colors.recessed)
                    Capsule()
                        .fill(barColor)
                        .frame(width: max(0, geo.size.width * ratio))
                }
            }
            .frame(height: 7)

            if promptTokens > 0 || completionTokens > 0 || cachedTokens > 0 {
                HStack(spacing: ToneDesignTokens.Spacing.space3) {
                    if promptTokens > 0 {
                        Text("In: \(Int(promptTokens))")
                            .font(ToneDesignTokens.Typography.mono(11))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                    if completionTokens > 0 {
                        Text("Out: \(Int(completionTokens))")
                            .font(ToneDesignTokens.Typography.mono(11))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                    if cachedTokens > 0 {
                        Text("Cached: \(Int(cachedTokens))")
                            .font(ToneDesignTokens.Typography.mono(11))
                            .foregroundStyle(ToneDesignTokens.Colors.successInk)
                    }
                }
            }
        }
        .padding(ToneDesignTokens.Spacing.space3)
        .background(
            ToneDesignTokens.Colors.subtle,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
        )
    }
}

// MARK: 57. ApprovalCard

struct ToneApprovalCardView: View {
    let ctx: ToneComponentRenderContext
    @State private var decision: String?

    var body: some View {
        let title = ctx.string("title") ?? "Approval Required"
        let description = ctx.string("description") ?? ctx.string("summary")
        let actionName = ctx.string("actionName") ?? ctx.string("action")
        let risk = (ctx.string("risk") ?? "destructive").lowercased()
        let approveLabel = ctx.string("approveLabel") ?? "Approve"
        let rejectLabel = ctx.string("rejectLabel") ?? "Reject"
        let style = ToneSemanticStyle.resolve(risk == "destructive" ? "destructive" : (risk == "write" ? "warning" : "info"))

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            HStack(spacing: ToneDesignTokens.Spacing.space2) {
                Image(systemName: "checkmark.shield")
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(style.ink)
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Spacer(minLength: 0)
                Text(risk.uppercased())
                    .font(ToneDesignTokens.Typography.mono(10, weight: .semibold))
                    .foregroundStyle(style.ink)
                    .padding(.horizontal, 7)
                    .padding(.vertical, 2)
                    .background(style.soft, in: Capsule())
                    .overlay(Capsule().strokeBorder(style.border, lineWidth: 1))
            }

            if let actionName, !actionName.isEmpty {
                Text(actionName)
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(ToneDesignTokens.Colors.subtle, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm))
            }

            if let description, !description.isEmpty {
                Text(description)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                    .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if let decision {
                let resolvedStyle = ToneSemanticStyle.resolve(decision == "approved" ? "success" : "destructive")
                HStack(spacing: 6) {
                    Image(systemName: decision == "approved" ? "checkmark.circle.fill" : "xmark.circle.fill")
                        .foregroundStyle(resolvedStyle.ink)
                    Text(decision == "approved" ? "Approved" : "Rejected")
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                        .foregroundStyle(resolvedStyle.ink)
                }
            } else {
                HStack(spacing: ToneDesignTokens.Spacing.space2) {
                    Button {
                        decision = "rejected"
                        ctx.emit("reject", payload: ["approved": .bool(false)])
                    } label: {
                        Text(rejectLabel)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.onSecondary)
                            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                            .padding(.vertical, 7)
                            .background(
                                ToneDesignTokens.Colors.secondary,
                                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                                    .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
                            )
                    }
                    .buttonStyle(.plain)

                    Button {
                        decision = "approved"
                        ctx.emit("approve", payload: ["approved": .bool(true)])
                    } label: {
                        Text(approveLabel)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(risk == "destructive" ? ToneDesignTokens.Colors.onDanger : ToneDesignTokens.Colors.onPrimary)
                            .padding(.horizontal, ToneDesignTokens.Spacing.space4)
                            .padding(.vertical, 7)
                            .background(
                                risk == "destructive" ? ToneDesignTokens.Colors.danger : ToneDesignTokens.Colors.primary,
                                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                            )
                    }
                    .buttonStyle(.plain)
                }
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
                .strokeBorder(style.border, lineWidth: 1.25)
        )
    }
}

// MARK: 58. ContextTray

struct ToneContextTrayView: View {
    let ctx: ToneComponentRenderContext
    @State private var removedIds: Set<String> = []

    struct ContextChip: Identifiable {
        let id: String
        let label: String
        let kind: String
        let tokens: Int?
        let removable: Bool
    }

    private var chips: [ContextChip] {
        guard let arr = ctx.array("items") ?? ctx.array("attachments") else { return [] }
        return arr.enumerated().compactMap { idx, item in
            guard let obj = item.objectValue else { return nil }
            let id = obj["id"]?.stringValue ?? "ctx-\(idx)"
            guard !removedIds.contains(id) else { return nil }
            let label = obj["label"]?.stringValue ?? obj["name"]?.stringValue ?? "Context \(idx + 1)"
            let kind = obj["kind"]?.stringValue ?? obj["type"]?.stringValue ?? "file"
            return ContextChip(
                id: id,
                label: label,
                kind: kind,
                tokens: obj["tokens"]?.intValue,
                removable: obj["removable"]?.boolValue ?? true
            )
        }
    }

    var body: some View {
        let label = ctx.string("label") ?? "Context"
        let items = chips

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            HStack {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                Spacer(minLength: 0)
                Text("\(items.count) attached")
                    .font(ToneDesignTokens.Typography.mono(11))
                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
            }

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: ToneDesignTokens.Spacing.space1_5) {
                    ForEach(items) { chip in
                        HStack(spacing: 5) {
                            Image(systemName: ToneIconResolver.systemName(for: chip.kind) ?? "doc.text")
                                .font(.system(size: 11))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            Button {
                                ctx.emit("select", payload: ["id": .string(chip.id), "label": .string(chip.label)])
                            } label: {
                                Text(chip.label)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                                    .lineLimit(1)
                            }
                            .buttonStyle(.plain)
                            if let tokens = chip.tokens {
                                Text("\(tokens)t")
                                    .font(ToneDesignTokens.Typography.mono(10))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                            }
                            if chip.removable {
                                Button {
                                    removedIds.insert(chip.id)
                                    ctx.emit("remove", payload: ["id": .string(chip.id)])
                                } label: {
                                    Image(systemName: "xmark")
                                        .font(.system(size: 9, weight: .semibold))
                                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                }
                                .buttonStyle(.plain)
                                .accessibilityLabel("Remove \(chip.label)")
                            }
                        }
                        .padding(.horizontal, 9)
                        .padding(.vertical, 5)
                        .background(
                            ToneDesignTokens.Colors.subtle,
                            in: Capsule()
                        )
                        .overlay(
                            Capsule().strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
                        )
                    }
                }
            }
        }
    }
}
