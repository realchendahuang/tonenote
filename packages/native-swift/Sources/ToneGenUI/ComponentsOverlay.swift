import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 7: Overlay (4 Components — Overlay-Only Tone Glass `.floating`)
// Dialog, Sheet, Drawer, ConfirmDialog
// ============================================================================

// MARK: 46. Dialog

struct ToneDialogView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        if ctx.isBound("open") { return ctx.bool("open") ?? true }
        return localOpen ?? ctx.bool("open") ?? ctx.bool("defaultOpen") ?? true
    }

    var body: some View {
        if !isOpen {
            EmptyView()
        } else {
            let title = ctx.string("title") ?? "Dialog"
            let description = ctx.string("description")
            let dismissible = ctx.bool("dismissible") ?? true
            let children = ctx.renderChildren()

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                HStack(alignment: .top) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeLg, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                        if let description, !description.isEmpty {
                            Text(description)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        }
                    }
                    Spacer(minLength: 8)
                    if dismissible {
                        Button {
                            localOpen = false
                            ctx.setBound("open", to: .bool(false))
                            ctx.emit("change", payload: ["open": .bool(false)])
                            ctx.emit("close")
                        } label: {
                            Image(systemName: "xmark")
                                .font(.system(size: 12, weight: .semibold))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                .padding(6)
                                .background(ToneDesignTokens.Colors.muted, in: Circle())
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel("Close dialog")
                    }
                }

                if !children.isEmpty {
                    VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                        ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                            child
                        }
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(ToneDesignTokens.Spacing.space5)
            .toneOverlayGlass(
                tier: .floating,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.xl, style: .continuous)
            )
            .shadow(color: Color.black.opacity(0.14), radius: 18, x: 0, y: 8)
        }
    }
}

// MARK: 47. Sheet

struct ToneSheetView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        if ctx.isBound("open") { return ctx.bool("open") ?? true }
        return localOpen ?? ctx.bool("open") ?? ctx.bool("defaultOpen") ?? true
    }

    var body: some View {
        if !isOpen {
            EmptyView()
        } else {
            let title = ctx.string("title") ?? "Sheet"
            let description = ctx.string("description")
            let children = ctx.renderChildren()

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                HStack {
                    Spacer()
                    Capsule()
                        .fill(ToneDesignTokens.Colors.borderStrong)
                        .frame(width: 36, height: 4)
                    Spacer()
                }
                .padding(.top, 2)

                HStack(alignment: .center) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                        if let description, !description.isEmpty {
                            Text(description)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        }
                    }
                    Spacer(minLength: 8)
                    Button {
                        localOpen = false
                        ctx.setBound("open", to: .bool(false))
                        ctx.emit("change", payload: ["open": .bool(false)])
                        ctx.emit("close")
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            .padding(6)
                            .background(ToneDesignTokens.Colors.muted, in: Circle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Close sheet")
                }

                Rectangle().fill(ToneDesignTokens.Colors.borderSubtle).frame(height: 1)

                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                    ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                        child
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(ToneDesignTokens.Spacing.space4)
            .toneOverlayGlass(
                tier: .floating,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.xl, style: .continuous)
            )
            .shadow(color: Color.black.opacity(0.12), radius: 14, x: 0, y: 6)
        }
    }
}

// MARK: 48. Drawer

struct ToneDrawerView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        if ctx.isBound("open") { return ctx.bool("open") ?? true }
        return localOpen ?? ctx.bool("open") ?? ctx.bool("defaultOpen") ?? true
    }

    var body: some View {
        if !isOpen {
            EmptyView()
        } else {
            let title = ctx.string("title") ?? "Drawer"
            let side = (ctx.string("side") ?? "right").lowercased()
            let description = ctx.string("description")
            let children = ctx.renderChildren()

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                HStack(alignment: .center) {
                    HStack(spacing: 6) {
                        Image(systemName: side == "left" ? "sidebar.left" : (side == "bottom" ? "dock.rectangle" : "sidebar.right"))
                            .font(.system(size: 13, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    }
                    Spacer(minLength: 8)
                    Button {
                        localOpen = false
                        ctx.setBound("open", to: .bool(false))
                        ctx.emit("change", payload: ["open": .bool(false)])
                        ctx.emit("close")
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            .padding(6)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Close drawer")
                }

                if let description, !description.isEmpty {
                    Text(description)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                }

                Rectangle().fill(ToneDesignTokens.Colors.borderSubtle).frame(height: 1)

                VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                    ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                        child
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(ToneDesignTokens.Spacing.space4)
            .toneOverlayGlass(
                tier: .floating,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.lg, style: .continuous)
            )
        }
    }
}

// MARK: 49. ConfirmDialog

struct ToneConfirmDialogView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpen: Bool?

    private var isOpen: Bool {
        if ctx.isBound("open") { return ctx.bool("open") ?? true }
        return localOpen ?? ctx.bool("open") ?? ctx.bool("defaultOpen") ?? true
    }

    var body: some View {
        if !isOpen {
            EmptyView()
        } else {
            let title = ctx.string("title") ?? "Confirm Action"
            let description = ctx.string("description") ?? ctx.string("message")
            let tone = (ctx.string("tone") ?? "neutral").lowercased()
            let confirmLabel = ctx.string("confirmLabel") ?? "Confirm"
            let cancelLabel = ctx.string("cancelLabel") ?? "Cancel"
            let style = ToneSemanticStyle.resolve(tone)
            let isDestructive = tone == "destructive" || tone == "danger"
            let children = ctx.renderChildren()

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
                    Image(systemName: style.defaultIcon)
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundStyle(style.ink)
                        .padding(.top, 2)
                    VStack(alignment: .leading, spacing: 4) {
                        Text(title)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                        if let description, !description.isEmpty {
                            Text(description)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                                .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                }

                ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                    child
                }

                HStack(spacing: ToneDesignTokens.Spacing.space2) {
                    Spacer(minLength: 0)
                    Button {
                        localOpen = false
                        ctx.setBound("open", to: .bool(false))
                        ctx.emit("change", payload: ["open": .bool(false)])
                        ctx.emit("cancel")
                    } label: {
                        Text(cancelLabel)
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
                        localOpen = false
                        ctx.setBound("open", to: .bool(false))
                        ctx.emit("change", payload: ["open": .bool(false)])
                        ctx.emit("confirm")
                    } label: {
                        Text(confirmLabel)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(isDestructive ? ToneDesignTokens.Colors.onDanger : ToneDesignTokens.Colors.onPrimary)
                            .padding(.horizontal, ToneDesignTokens.Spacing.space4)
                            .padding(.vertical, 7)
                            .background(
                                isDestructive ? ToneDesignTokens.Colors.danger : ToneDesignTokens.Colors.primary,
                                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                            )
                    }
                    .buttonStyle(.plain)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(ToneDesignTokens.Spacing.space5)
            .toneOverlayGlass(
                tier: .floating,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.xl, style: .continuous)
            )
            .shadow(color: Color.black.opacity(0.14), radius: 18, x: 0, y: 8)
        }
    }
}
