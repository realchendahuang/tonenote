import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 2: Feedback (10 Components)
// Alert, Callout, Banner, Badge, Progress, Meter, Skeleton, Kbd, Avatar, StatusView
// ============================================================================

// MARK: 7. Alert

struct ToneAlertView: View {
    let ctx: ToneComponentRenderContext
    @State private var dismissed = false

    var body: some View {
        if dismissed {
            EmptyView()
        } else {
            let style = ToneSemanticStyle.resolve(ctx.string("tone"))
            let title = ctx.string("title")
            let message = ctx.string("message")
            let dismissible = ctx.bool("dismissible") ?? false
            let children = ctx.renderChildren()

            HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
                Image(systemName: style.defaultIcon)
                    .font(.system(size: 14, weight: .medium))
                    .foregroundStyle(style.ink)
                    .padding(.top, 2)

                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1) {
                    if let title, !title.isEmpty {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    }
                    if let message, !message.isEmpty {
                        Text(message)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                        child
                    }
                }

                Spacer(minLength: 0)

                if dismissible {
                    Button {
                        dismissed = true
                        ctx.emit("dismiss")
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            .padding(4)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Dismiss alert")
                }
            }
            .padding(ToneDesignTokens.Spacing.space3)
            .background(style.soft, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(style.border, lineWidth: 1)
            )
        }
    }
}

// MARK: 8. Callout

struct ToneCalloutView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        guard ctx.bool("collapsible") == true else { return true }
        if ctx.isBound("open") { return ctx.bool("open") ?? true }
        if let localOpen { return localOpen }
        return ctx.bool("open") ?? ctx.bool("defaultOpen") ?? true
    }

    var body: some View {
        let style = ToneSemanticStyle.resolve(ctx.string("tone"))
        let title = ctx.string("title")
        let message = ctx.string("message")
        let cite = ctx.string("cite")
        let collapsible = ctx.bool("collapsible") ?? false
        let children = ctx.renderChildren()

        HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space3) {
            RoundedRectangle(cornerRadius: 2, style: .continuous)
                .fill(style.tint)
                .frame(width: 3)

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
                if title != nil || collapsible {
                    Button {
                        guard collapsible else { return }
                        let next = !isOpen
                        withAnimation(ToneDesignTokens.Motion.springSnappy) {
                            localOpen = next
                            ctx.setBound("open", to: .bool(next))
                        }
                        ctx.emit("change", payload: ["open": .bool(next)])
                    } label: {
                        HStack(spacing: ToneDesignTokens.Spacing.space1_5) {
                            Image(systemName: style.defaultIcon)
                                .font(.system(size: 13, weight: .medium))
                                .foregroundStyle(style.ink)
                            Text(title ?? "Note")
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                                .foregroundStyle(ToneDesignTokens.Colors.ink)
                            Spacer(minLength: 0)
                            if collapsible {
                                Image(systemName: "chevron.right")
                                    .font(.system(size: 11, weight: .semibold))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                    .rotationEffect(.degrees(isOpen ? 90 : 0))
                            }
                        }
                    }
                    .buttonStyle(.plain)
                    .disabled(!collapsible)
                }

                if isOpen {
                    if let message, !message.isEmpty {
                        Text(message)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                        child
                    }
                    if let cite, !cite.isEmpty {
                        Text("— \(cite)")
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                            .padding(.top, 2)
                    }
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(ToneDesignTokens.Spacing.space3)
        .background(style.soft, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                .strokeBorder(style.border, lineWidth: 1)
        )
    }
}

// MARK: 9. Banner

struct ToneBannerView: View {
    let ctx: ToneComponentRenderContext
    @State private var dismissed = false

    var body: some View {
        if dismissed {
            EmptyView()
        } else {
            let style = ToneSemanticStyle.resolve(ctx.string("tone"))
            let title = ctx.string("title")
            let message = ctx.string("message")
            let dismissible = ctx.bool("dismissible") ?? false
            let children = ctx.renderChildren()

            HStack(alignment: .center, spacing: ToneDesignTokens.Spacing.space2) {
                Image(systemName: style.defaultIcon)
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(style.ink)

                VStack(alignment: .leading, spacing: 2) {
                    if let title, !title.isEmpty {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    }
                    if let message, !message.isEmpty {
                        Text(message)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    }
                }

                Spacer(minLength: 0)

                ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                    child
                }

                if dismissible {
                    Button {
                        dismissed = true
                        ctx.emit("dismiss")
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            .padding(4)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Dismiss banner")
                }
            }
            .padding(.horizontal, ToneDesignTokens.Spacing.space4)
            .padding(.vertical, ToneDesignTokens.Spacing.space2)
            .frame(maxWidth: .infinity)
            .background(style.soft)
            .overlay(alignment: .bottom) {
                Rectangle().fill(style.border).frame(height: 1)
            }
        }
    }
}

// MARK: 10. Badge (Chromeless Iconic Inline Indicator or Pure Neutral Metadata Chip)

struct ToneBadgeView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let label = ctx.string("label") ?? ctx.string("text") ?? ""
        let tone = (ctx.string("tone") ?? "neutral").lowercased()
        let style = ToneSemanticStyle.resolve(tone)
        let iconOverride = ctx.string("icon")
        let symbolName: String? = {
            if iconOverride == "none" { return nil }
            if let resolved = ToneIconResolver.systemName(for: iconOverride) { return resolved }
            return tone == "neutral" ? nil : style.defaultIcon
        }()

        HStack(spacing: 4) {
            if let symbolName {
                Image(systemName: symbolName)
                    .font(.system(size: 11, weight: .medium))
                    .foregroundStyle(tone == "neutral" ? ToneDesignTokens.Colors.inkMuted : style.ink)
            }
            Text(label)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                .foregroundStyle(tone == "warning" || tone == "destructive" || tone == "danger" ? style.ink : ToneDesignTokens.Colors.inkSecondary)
        }
        .padding(.horizontal, 8)
        .padding(.vertical, 3)
        .background(
            ToneDesignTokens.Colors.subtle,
            in: Capsule()
        )
        .overlay(
            Capsule().strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
        )
    }
}

// MARK: 11. Progress

struct ToneProgressView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let value = max(0, ctx.double("value") ?? 0)
        let maxValue = max(0.0001, ctx.double("max") ?? 100)
        let fraction = min(1.0, value / maxValue)
        let indeterminate = ctx.bool("indeterminate") ?? false
        let style = ToneSemanticStyle.resolve(ctx.string("tone") ?? "accent")
        let size = ctx.string("size") ?? "sm"
        let barHeight: CGFloat = size == "md" ? 8 : 5
        let label = ctx.string("label")
        let showValue = ctx.bool("showValue") ?? false

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            if label != nil || showValue {
                HStack {
                    if let label, !label.isEmpty {
                        Text(label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    }
                    Spacer(minLength: 0)
                    if showValue && !indeterminate {
                        Text("\(Int((fraction * 100).rounded()))%")
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
            }

            if indeterminate {
                ProgressView()
                    .progressViewStyle(.linear)
                    .tint(style.solid)
            } else {
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Capsule()
                            .fill(ToneDesignTokens.Colors.recessed)
                        Capsule()
                            .fill(style.solid)
                            .frame(width: max(0, geo.size.width * fraction))
                    }
                }
                .frame(height: barHeight)
            }
        }
    }
}

// MARK: 12. Meter

struct ToneMeterView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let minVal = ctx.double("min") ?? 0
        let maxVal = max(minVal + 0.0001, ctx.double("max") ?? 100)
        let rawVal = ctx.double("value") ?? minVal
        let fraction = min(1.0, max(0.0, (rawVal - minVal) / (maxVal - minVal)))
        let label = ctx.string("label")
        let showValue = ctx.bool("showValue") ?? false
        let toneKey = (ctx.string("tone") ?? "neutral").lowercased()
        let segments = ctx.int("segments")
        let size = ctx.string("size") ?? "md"
        let barHeight: CGFloat = size == "sm" ? 6 : 10

        let fillColor: Color = {
            if toneKey == "usage" {
                if fraction >= 0.85 { return ToneDesignTokens.Colors.danger }
                if fraction >= 0.65 { return ToneDesignTokens.Colors.warningSolid }
                return ToneDesignTokens.Colors.success
            }
            if toneKey == "completion" {
                return fraction >= 0.9 ? ToneDesignTokens.Colors.success : ToneDesignTokens.Colors.primary
            }
            return ToneSemanticStyle.resolve(toneKey).solid
        }()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            if label != nil || showValue {
                HStack {
                    if let label, !label.isEmpty {
                        Text(label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                    }
                    Spacer(minLength: 0)
                    if showValue {
                        Text("\(Int((fraction * 100).rounded()))%")
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
            }

            if let segCount = segments, segCount >= 2 {
                let clampedSegs = min(24, segCount)
                let filledSegs = Int((fraction * Double(clampedSegs)).rounded())
                HStack(spacing: 3) {
                    ForEach(0..<clampedSegs, id: \.self) { idx in
                        RoundedRectangle(cornerRadius: 2, style: .continuous)
                            .fill(idx < filledSegs ? fillColor : ToneDesignTokens.Colors.recessed)
                            .frame(height: barHeight)
                    }
                }
            } else {
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Capsule().fill(ToneDesignTokens.Colors.recessed)
                        Capsule()
                            .fill(fillColor)
                            .frame(width: max(0, geo.size.width * fraction))
                    }
                }
                .frame(height: barHeight)
            }
        }
    }
}

// MARK: 13. Skeleton

private struct ToneShimmerModifier<S: Shape>: ViewModifier {
    let shape: S
    let delay: Double

    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.colorScheme) private var colorScheme
    @Environment(\.layoutDirection) private var layoutDirection
    @State private var isAnimating = false

    func body(content: Content) -> some View {
        if reduceMotion {
            content
                .clipShape(shape)
                .accessibilityHidden(true)
        } else {
            let highlightOpacity: Double = colorScheme == .dark ? 0.06 : 0.55
            let direction: CGFloat = layoutDirection == .rightToLeft ? -1 : 1

            content
                .overlay {
                    GeometryReader { geo in
                        let width = max(geo.size.width, 1)
                        LinearGradient(
                            stops: [
                                .init(color: .clear, location: 0.0),
                                .init(color: Color.white.opacity(highlightOpacity), location: 0.5),
                                .init(color: .clear, location: 1.0),
                            ],
                            startPoint: .leading,
                            endPoint: .trailing
                        )
                        .frame(width: width)
                        .offset(x: (isAnimating ? 1 : -1) * width * direction)
                    }
                    .allowsHitTesting(false)
                }
                .clipShape(shape)
                .onAppear {
                    guard !isAnimating else { return }
                    withAnimation(
                        .timingCurve(0.4, 0, 0.2, 1, duration: 1.6)
                            .delay(delay)
                            .repeatForever(autoreverses: false)
                    ) {
                        isAnimating = true
                    }
                }
                .onDisappear {
                    isAnimating = false
                }
                .accessibilityHidden(true)
        }
    }
}

private extension View {
    func toneShimmer<S: Shape>(in shape: S, delay: Double = 0) -> some View {
        modifier(ToneShimmerModifier(shape: shape, delay: delay))
    }
}

struct ToneSkeletonView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let variant = ctx.string("variant") ?? "default"
        let rounded = ctx.string("rounded") ?? "md"
        let lines = max(1, min(8, ctx.int("lines") ?? 3))
        let radius: CGFloat = {
            switch rounded {
            case "sm": return ToneDesignTokens.Radius.sm
            case "lg": return ToneDesignTokens.Radius.lg
            case "full": return ToneDesignTokens.Radius.pill
            default: return ToneDesignTokens.Radius.md
            }
        }()

        Group {
            switch variant {
            case "circle":
                Circle()
                    .fill(ToneDesignTokens.Colors.recessed)
                    .frame(width: 40, height: 40)
                    .toneShimmer(in: Circle())
            case "pill":
                Capsule()
                    .fill(ToneDesignTokens.Colors.recessed)
                    .frame(width: 88, height: 24)
                    .toneShimmer(in: Capsule())
            case "text":
                VStack(alignment: .leading, spacing: 8) {
                    ForEach(0..<lines, id: \.self) { idx in
                        let delay = Double(min(idx, 5)) * 0.09
                        let bar = Group {
                            if rounded == "full" {
                                Capsule()
                                    .fill(ToneDesignTokens.Colors.recessed)
                                    .toneShimmer(in: Capsule(), delay: delay)
                            } else {
                                let barShape = RoundedRectangle(cornerRadius: radius, style: .continuous)
                                barShape
                                    .fill(ToneDesignTokens.Colors.recessed)
                                    .toneShimmer(in: barShape, delay: delay)
                            }
                        }
                        bar
                            .frame(maxWidth: idx == lines - 1 && lines > 1 ? 180 : .infinity)
                            .frame(height: 12)
                    }
                }
            default:
                if rounded == "full" {
                    Capsule()
                        .fill(ToneDesignTokens.Colors.recessed)
                        .frame(maxWidth: .infinity)
                        .frame(height: 64)
                        .toneShimmer(in: Capsule())
                } else {
                    let blockShape = RoundedRectangle(cornerRadius: radius, style: .continuous)
                    blockShape
                        .fill(ToneDesignTokens.Colors.recessed)
                        .frame(maxWidth: .infinity)
                        .frame(height: 64)
                        .toneShimmer(in: blockShape)
                }
            }
        }
        .accessibilityHidden(true)
    }
}

// MARK: 14. Kbd

struct ToneKbdView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let keys = ctx.string("keys") ?? ""
        let inverted = ctx.bool("inverted") ?? false

        Text(keys)
            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
            .foregroundStyle(inverted ? ToneDesignTokens.Colors.onPrimary : ToneDesignTokens.Colors.inkSecondary)
            .padding(.horizontal, 6)
            .padding(.vertical, 2)
            .background(
                inverted ? ToneDesignTokens.Colors.primary.opacity(0.88) : ToneDesignTokens.Colors.subtle,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
            )
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                    .strokeBorder(inverted ? ToneDesignTokens.Colors.borderStrong : ToneDesignTokens.Colors.border, lineWidth: 1)
            )
    }
}

// MARK: 15. Avatar

struct ToneAvatarView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let name = ctx.string("name") ?? "?"
        let src = ctx.string("src")
        let sizeKey = ctx.string("size") ?? "md"
        let shapeKey = ctx.string("shape") ?? "circle"
        let status = ctx.string("status")
        let dimension: CGFloat = {
            switch sizeKey {
            case "xs": return 24
            case "sm": return 30
            case "lg": return 44
            case "xl": return 56
            default: return 36
            }
        }()
        let initials = extractInitials(from: name)
        let cornerRadius: CGFloat = shapeKey == "squircle" ? dimension * 0.28 : dimension / 2

        ZStack(alignment: .bottomTrailing) {
            Group {
                if let src, !src.isEmpty, isSafeCatalogUrl(src), let url = URL(string: src),
                   (url.scheme == "http" || url.scheme == "https") {
                    AsyncImage(url: url) { phase in
                        if case .success(let image) = phase {
                            image.resizable().scaledToFill()
                        } else {
                            avatarInitialsFallback(initials: initials, dimension: dimension)
                        }
                    }
                } else {
                    avatarInitialsFallback(initials: initials, dimension: dimension)
                }
            }
            .frame(width: dimension, height: dimension)
            .clipShape(RoundedRectangle(cornerRadius: cornerRadius, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
                    .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
            )

            if let status {
                let statusColor: Color = {
                    switch status.lowercased() {
                    case "online": return ToneDesignTokens.Colors.success
                    case "busy": return ToneDesignTokens.Colors.danger
                    case "away": return ToneDesignTokens.Colors.warningSolid
                    default: return ToneDesignTokens.Colors.inkFaint
                    }
                }()
                Circle()
                    .fill(statusColor)
                    .frame(width: max(8, dimension * 0.26), height: max(8, dimension * 0.26))
                    .overlay(Circle().strokeBorder(ToneDesignTokens.Colors.surface, lineWidth: 1.5))
            }
        }
        .accessibilityLabel(name)
    }

    private func avatarInitialsFallback(initials: String, dimension: CGFloat) -> some View {
        ZStack {
            ToneDesignTokens.Colors.stage
            Text(initials)
                .font(ToneDesignTokens.Typography.sans(max(10, dimension * 0.36), weight: .semibold))
                .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
        }
    }

    private func extractInitials(from name: String) -> String {
        let words = name.split(whereSeparator: { $0.isWhitespace })
        if words.count >= 2 {
            return "\(words[0].prefix(1))\(words[1].prefix(1))".uppercased()
        }
        return String(name.prefix(2)).uppercased()
    }
}

// MARK: 16. StatusView

struct ToneStatusView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let status = (ctx.string("status") ?? ctx.string("tone") ?? "empty").lowercased()
        let title = ctx.string("title") ?? status.capitalized
        let description = ctx.string("description") ?? ctx.string("message")
        let actionLabel = ctx.string("actionLabel")
        let style = ToneSemanticStyle.resolve(status == "empty" ? "neutral" : status)
        let children = ctx.renderChildren()

        let iconName: String = {
            if let explicit = ToneIconResolver.systemName(for: ctx.string("icon")) {
                return explicit
            }
            switch status {
            case "loading": return "hourglass"
            case "success": return "checkmark.circle"
            case "error", "destructive": return "xmark.circle"
            case "warning": return "exclamationmark.triangle"
            default: return "tray"
            }
        }()

        VStack(spacing: ToneDesignTokens.Spacing.space3) {
            if status == "loading" {
                ProgressView()
                    .controlSize(.regular)
            } else {
                ZStack {
                    RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                        .fill(style.soft)
                        .frame(width: 44, height: 44)
                    Image(systemName: iconName)
                        .font(.system(size: 18, weight: .medium))
                        .foregroundStyle(style.ink)
                }
            }

            VStack(spacing: ToneDesignTokens.Spacing.space1) {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                if let description, !description.isEmpty {
                    Text(description)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        .multilineTextAlignment(.center)
                }
            }

            if let actionLabel, !actionLabel.isEmpty {
                Button(actionLabel) {
                    ctx.emit("action")
                }
                .buttonStyle(.plain)
                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                .foregroundStyle(ToneDesignTokens.Colors.onPrimary)
                .padding(.horizontal, ToneDesignTokens.Spacing.space4)
                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                .background(
                    ToneDesignTokens.Colors.primary,
                    in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                )
            }

            ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                child
            }
        }
        .frame(maxWidth: .infinity)
        .padding(ToneDesignTokens.Spacing.space6)
        .background(
            ToneDesignTokens.Colors.subtle,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.lg, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.lg, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.border, lineWidth: 1)
        )
    }
}
