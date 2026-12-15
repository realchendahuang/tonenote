import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 1: Layout (6 Components)
// Card, Stack, Text, Label, Separator, Collapsible
// ============================================================================

// MARK: 1. Card (Opaque Surface — Never Glass)

struct ToneCardView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let title = ctx.string("title")
        let description = ctx.string("description")
        let variant = ctx.string("variant") ?? "default"
        let radiusKey = ctx.string("radius") ?? "lg"
        let cornerRadius: CGFloat = radiusKey == "md" ? ToneDesignTokens.Radius.md : ToneDesignTokens.Radius.lg
        let bgColor: Color = variant == "subtle" ? ToneDesignTokens.Colors.subtle : ToneDesignTokens.Colors.card
        let renderedChildren = ctx.renderChildren()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            if title != nil || description != nil {
                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1) {
                    if let title, !title.isEmpty {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeLg, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    }
                    if let description, !description.isEmpty {
                        Text(description)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
            }

            if !renderedChildren.isEmpty {
                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                    ForEach(Array(renderedChildren.enumerated()), id: \.offset) { _, child in
                        child
                    }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(ToneDesignTokens.Spacing.cardPadding)
        .background(bgColor, in: RoundedRectangle(cornerRadius: cornerRadius, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
        )
    }
}

// MARK: 2. Stack

struct ToneStackView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let direction = ctx.string("direction") ?? "vertical"
        let gapKey = ctx.string("gap") ?? "md"
        let alignKey = ctx.string("align") ?? (direction == "horizontal" ? "center" : "stretch")
        let justifyKey = ctx.string("justify") ?? "start"
        let spacing: CGFloat = {
            switch gapKey {
            case "xs": return ToneDesignTokens.Spacing.space1_5
            case "sm": return ToneDesignTokens.Spacing.space2
            case "lg": return ToneDesignTokens.Spacing.space5
            default: return ToneDesignTokens.Spacing.space3
            }
        }()
        let renderedChildren = ctx.renderChildren()

        if direction == "horizontal" {
            let vAlign: VerticalAlignment = {
                switch alignKey {
                case "start": return .top
                case "end": return .bottom
                default: return .center
                }
            }()
            HStack(alignment: vAlign, spacing: spacing) {
                if justifyKey == "end" {
                    Spacer(minLength: 0)
                }
                ForEach(Array(renderedChildren.enumerated()), id: \.offset) { idx, child in
                    child
                    if justifyKey == "between" && idx < renderedChildren.count - 1 {
                        Spacer(minLength: 0)
                    }
                }
                if justifyKey == "start" {
                    Spacer(minLength: 0)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        } else {
            let hAlign: HorizontalAlignment = {
                switch alignKey {
                case "center": return .center
                case "end": return .trailing
                default: return .leading
                }
            }()
            VStack(alignment: hAlign, spacing: spacing) {
                ForEach(Array(renderedChildren.enumerated()), id: \.offset) { _, child in
                    child
                }
            }
            .frame(
                maxWidth: alignKey == "stretch" ? .infinity : nil,
                alignment: hAlign == .center ? .center : (hAlign == .trailing ? .trailing : .leading)
            )
        }
    }
}

// MARK: 3. Text

struct ToneTextView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let content = ctx.string("content") ?? ctx.string("text") ?? ""
        let variant = ctx.string("variant") ?? "body"

        switch variant {
        case "heading":
            Text(content)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeLg, weight: .semibold))
                .foregroundStyle(ToneDesignTokens.Colors.ink)
                .fixedSize(horizontal: false, vertical: true)
        case "caption":
            Text(content)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                .fixedSize(horizontal: false, vertical: true)
        case "muted":
            Text(content)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                .fixedSize(horizontal: false, vertical: true)
        case "mono":
            Text(content)
                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeSm))
                .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                .fixedSize(horizontal: false, vertical: true)
        default:
            Text(content)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                .foregroundStyle(ToneDesignTokens.Colors.ink)
                .fixedSize(horizontal: false, vertical: true)
        }
    }
}

// MARK: 4. Label

struct ToneLabelView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let text = ctx.string("text") ?? ""
        let required = ctx.bool("required") ?? false
        let optionalLabel = ctx.string("optionalLabel")
        let disabled = ctx.bool("disabled") ?? false

        HStack(spacing: 4) {
            Text(text)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
            if required {
                Text("*")
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
            if let optionalLabel, !optionalLabel.isEmpty {
                Text(optionalLabel)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
            }
        }
    }
}

// MARK: 5. Separator

struct ToneSeparatorView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let orientation = ctx.string("orientation") ?? "horizontal"
        let label = ctx.string("label")

        if orientation == "vertical" {
            Rectangle()
                .fill(ToneDesignTokens.Colors.border)
                .frame(width: 1)
                .frame(minHeight: 16)
        } else if let label, !label.isEmpty {
            HStack(spacing: ToneDesignTokens.Spacing.space2) {
                Rectangle()
                    .fill(ToneDesignTokens.Colors.border)
                    .frame(height: 1)
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    .fixedSize()
                Rectangle()
                    .fill(ToneDesignTokens.Colors.border)
                    .frame(height: 1)
            }
        } else {
            Rectangle()
                .fill(ToneDesignTokens.Colors.border)
                .frame(height: 1)
        }
    }
}

// MARK: 6. Collapsible

struct ToneCollapsibleView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        if ctx.isBound("open") {
            return ctx.bool("open") ?? false
        }
        if let localOpen {
            return localOpen
        }
        return ctx.bool("open") ?? ctx.bool("defaultOpen") ?? false
    }

    var body: some View {
        let trigger = ctx.string("trigger") ?? "Details"
        let children = ctx.renderChildren()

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
                    Text(trigger)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                        .foregroundStyle(ToneDesignTokens.Colors.ink)
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.right")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        .rotationEffect(.degrees(isOpen ? 90 : 0))
                }
                .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)

            if isOpen && !children.isEmpty {
                Rectangle()
                    .fill(ToneDesignTokens.Colors.borderSubtle)
                    .frame(height: 1)
                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
                    ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                        child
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
}
