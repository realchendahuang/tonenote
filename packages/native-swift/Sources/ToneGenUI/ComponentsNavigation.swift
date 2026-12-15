import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 4: Navigation (3 Components)
// Tabs (with declarative `slot` child panel routing), Accordion, Breadcrumb
// ============================================================================

// MARK: 26. Tabs (Supports Declarative `slot` Child Panel Routing + Inline `content`)

struct ToneTabsView: View {
    let ctx: ToneComponentRenderContext
    @State private var localValue: String?

    struct TabItem: Identifiable {
        let id: String
        let value: String
        let label: String
        let badge: String?
        let content: String?
        let disabled: Bool
    }

    private var items: [TabItem] {
        guard let arr = ctx.array("items") else { return [] }
        return arr.compactMap { item in
            guard let obj = item.objectValue,
                  let val = obj["value"]?.stringValue,
                  let lbl = obj["label"]?.stringValue else { return nil }
            let badgeText = obj["badge"].flatMap { $0.isNull ? nil : $0.displayString }
            return TabItem(
                id: val,
                value: val,
                label: lbl,
                badge: badgeText,
                content: obj["content"]?.stringValue,
                disabled: obj["disabled"]?.boolValue ?? false
            )
        }
    }

    var body: some View {
        let tabItems = items
        let activeValue: String = {
            if ctx.isBound("value") {
                return ctx.string("value") ?? tabItems.first?.value ?? ""
            }
            return localValue ?? ctx.string("value") ?? ctx.string("defaultValue") ?? tabItems.first?.value ?? ""
        }()

        let activeItem = tabItems.first(where: { $0.value == activeValue }) ?? tabItems.first
        let slottedChildren = ctx.renderChildren(forSlot: activeValue)
        let defaultChildren = ctx.hasSlottedChildren() ? [] : ctx.renderDefaultSlotChildren()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 4) {
                    ForEach(tabItems) { tab in
                        let isActive = tab.value == activeValue
                        Button {
                            withAnimation(ToneDesignTokens.Motion.springSnappy) {
                                localValue = tab.value
                                ctx.setBound("value", to: .string(tab.value))
                            }
                            ctx.emit("change", payload: ["value": .string(tab.value)])
                        } label: {
                            HStack(spacing: 5) {
                                Text(tab.label)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: isActive ? .semibold : .medium))
                                    .foregroundStyle(isActive ? ToneDesignTokens.Colors.ink : ToneDesignTokens.Colors.inkMuted)
                                if let badge = tab.badge, !badge.isEmpty {
                                    Text(badge)
                                        .font(ToneDesignTokens.Typography.mono(11, weight: .medium))
                                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                        .padding(.horizontal, 5)
                                        .padding(.vertical, 1)
                                        .background(ToneDesignTokens.Colors.recessed, in: Capsule())
                                }
                            }
                            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                            .padding(.vertical, 7)
                            .background(
                                isActive ? ToneDesignTokens.Colors.surface : Color.clear,
                                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                            )
                            .overlay(
                                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                                    .strokeBorder(isActive ? ToneDesignTokens.Colors.border : .clear, lineWidth: 1)
                            )
                        }
                        .buttonStyle(.plain)
                        .disabled(tab.disabled)
                        .opacity(tab.disabled ? 0.45 : 1.0)
                    }
                }
                .padding(3)
                .background(
                    ToneDesignTokens.Colors.recessed,
                    in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                )
            }

            // Panel body: declarative `slot` child panels take precedence, then inline `content`, then unslotted children.
            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
                if !slottedChildren.isEmpty {
                    ForEach(Array(slottedChildren.enumerated()), id: \.offset) { _, panel in
                        panel
                    }
                }
                if let inlineContent = activeItem?.content, !inlineContent.isEmpty {
                    Text(inlineContent)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                        .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
                if !defaultChildren.isEmpty {
                    ForEach(Array(defaultChildren.enumerated()), id: \.offset) { _, child in
                        child
                    }
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}

// MARK: 27. Accordion

struct ToneAccordionView: View {
    let ctx: ToneComponentRenderContext
    @State private var localOpenIds: Set<String>?

    struct AccordionItem: Identifiable {
        let id: String
        let title: String
        let meta: String?
        let content: String
        let disabled: Bool
    }

    private var items: [AccordionItem] {
        guard let arr = ctx.array("items") else { return [] }
        return arr.compactMap { item in
            guard let obj = item.objectValue,
                  let id = obj["id"]?.stringValue,
                  let title = obj["title"]?.stringValue else { return nil }
            return AccordionItem(
                id: id,
                title: title,
                meta: obj["meta"]?.stringValue,
                content: obj["content"]?.stringValue ?? "",
                disabled: obj["disabled"]?.boolValue ?? false
            )
        }
    }

    private var openIds: Set<String> {
        if ctx.isBound("value"), let arr = ctx.array("value") {
            return Set(arr.compactMap(\.stringValue))
        }
        if let localOpenIds { return localOpenIds }
        if let arr = ctx.array("value") ?? ctx.array("defaultValue") {
            return Set(arr.compactMap(\.stringValue))
        }
        return []
    }

    var body: some View {
        let mode = (ctx.string("type") ?? "single").lowercased()
        let sections = items
        let currentOpen = openIds

        VStack(spacing: 0) {
            ForEach(Array(sections.enumerated()), id: \.element.id) { idx, section in
                let isExpanded = currentOpen.contains(section.id)
                VStack(alignment: .leading, spacing: 0) {
                    Button {
                        var next = currentOpen
                        if isExpanded {
                            next.remove(section.id)
                        } else {
                            if mode == "single" {
                                next = [section.id]
                            } else {
                                next.insert(section.id)
                            }
                        }
                        let sortedNext = next.sorted()
                        withAnimation(ToneDesignTokens.Motion.springSnappy) {
                            localOpenIds = next
                            ctx.setBound("value", to: .array(sortedNext.map { .string($0) }))
                        }
                        ctx.emit("change", payload: ["value": .array(sortedNext.map { .string($0) })])
                    } label: {
                        HStack(spacing: ToneDesignTokens.Spacing.space2) {
                            Text(section.title)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                                .foregroundStyle(section.disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
                            Spacer(minLength: 0)
                            if let meta = section.meta, !meta.isEmpty {
                                Text(meta)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                            }
                            Image(systemName: "chevron.down")
                                .font(.system(size: 11, weight: .semibold))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                                .rotationEffect(.degrees(isExpanded ? 180 : 0))
                        }
                        .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                        .padding(.vertical, ToneDesignTokens.Spacing.space3)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .disabled(section.disabled)

                    if isExpanded {
                        Text(section.content)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                            .padding(.bottom, ToneDesignTokens.Spacing.space3)
                    }
                }
                if idx < sections.count - 1 {
                    Rectangle().fill(ToneDesignTokens.Colors.border).frame(height: 1)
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

// MARK: 28. Breadcrumb

struct ToneBreadcrumbView: View {
    let ctx: ToneComponentRenderContext

    struct Crumb: Identifiable {
        let id: Int
        let label: String
        let href: String?
        let isEllipsis: Bool
    }

    private var visibleCrumbs: [Crumb] {
        guard let arr = ctx.array("items") else { return [] }
        let all: [Crumb] = arr.enumerated().compactMap { idx, item in
            guard let obj = item.objectValue, let label = obj["label"]?.stringValue else { return nil }
            let rawHref = obj["href"]?.stringValue
            let safeHref = rawHref.flatMap { isSafeCatalogUrl($0) ? $0 : nil }
            return Crumb(id: idx, label: label, href: safeHref, isEllipsis: false)
        }
        if let maxItems = ctx.int("maxItems"), maxItems >= 3, all.count > maxItems {
            let first = all[0]
            let tailCount = max(1, maxItems - 2)
            let tail = all.suffix(tailCount)
            return [first, Crumb(id: -1, label: "…", href: nil, isEllipsis: true)] + tail
        }
        return all
    }

    var body: some View {
        let crumbs = visibleCrumbs
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: ToneDesignTokens.Spacing.space1_5) {
                ForEach(Array(crumbs.enumerated()), id: \.element.id) { idx, crumb in
                    let isLast = idx == crumbs.count - 1
                    if crumb.isEllipsis {
                        Text("…")
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                    } else if isLast {
                        Text(crumb.label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    } else {
                        Button {
                            ctx.emit(
                                "navigate",
                                payload: [
                                    "to": .string(crumb.href ?? crumb.label),
                                    "label": .string(crumb.label),
                                ]
                            )
                        } label: {
                            Text(crumb.label)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm))
                                .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                        }
                        .buttonStyle(.plain)
                    }
                    if !isLast {
                        Image(systemName: "chevron.right")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                    }
                }
            }
        }
    }
}
