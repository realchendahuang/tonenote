import SwiftUI
import ToneGenUICore

// ============================================================================
// Group 3: Input (9 Components)
// Form, Button, Input, Textarea, Switch, Checkbox, Slider, Select, SegmentedControl
// ============================================================================

// MARK: 17. Form

struct ToneFormView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let title = ctx.string("title")
        let description = ctx.string("description")
        let submitLabel = ctx.string("submitLabel")
        let resetLabel = ctx.string("resetLabel")
        let children = ctx.renderChildren()

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            if let title, !title.isEmpty {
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
            }

            VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.gapField) {
                ForEach(Array(children.enumerated()), id: \.offset) { _, child in
                    child
                }
            }

            if submitLabel != nil || resetLabel != nil {
                HStack(spacing: ToneDesignTokens.Spacing.space2) {
                    if let submitLabel, !submitLabel.isEmpty {
                        Button {
                            if ctx.runtime.validateForm(elementKey: ctx.elementKey) {
                                ctx.emit("submit", payload: ["formElementKey": .string(ctx.elementKey)])
                            }
                        } label: {
                            Text(submitLabel)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                                .foregroundStyle(ToneDesignTokens.Colors.onPrimary)
                                .padding(.horizontal, ToneDesignTokens.Spacing.space4)
                                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                                .background(
                                    ToneDesignTokens.Colors.primary,
                                    in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                                )
                        }
                        .buttonStyle(.plain)
                    }

                    if let resetLabel, !resetLabel.isEmpty {
                        Button {
                            ctx.runtime.clearFieldErrors()
                            ctx.runtime.resetState()
                            ctx.emit("reset")
                        } label: {
                            Text(resetLabel)
                                .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                                .foregroundStyle(ToneDesignTokens.Colors.ink)
                                .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                                .background(
                                    ToneDesignTokens.Colors.secondary,
                                    in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                                )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.top, ToneDesignTokens.Spacing.space1)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// MARK: 18. Button

struct ToneButtonView: View {
    let ctx: ToneComponentRenderContext

    var body: some View {
        let label = ctx.string("label") ?? "Action"
        let variant = (ctx.string("variant") ?? "primary").lowercased()
        let size = (ctx.string("size") ?? "md").lowercased()
        let disabled = (ctx.bool("disabled") ?? false) || (ctx.bool("loading") ?? false)
        let loading = ctx.bool("loading") ?? false

        let hPad: CGFloat = size == "xs" ? 8 : (size == "sm" ? 10 : (size == "lg" ? 18 : 14))
        let vPad: CGFloat = size == "xs" ? 4 : (size == "sm" ? 6 : (size == "lg" ? 11 : 8))
        let fontSize: CGFloat = size == "xs" ? 12 : (size == "sm" ? 13 : (size == "lg" ? 15 : 14))

        let (bg, fg, border): (Color, Color, Color) = {
            switch variant {
            case "secondary":
                return (ToneDesignTokens.Colors.secondary, ToneDesignTokens.Colors.onSecondary, ToneDesignTokens.Colors.border)
            case "ghost":
                return (.clear, ToneDesignTokens.Colors.ink, .clear)
            case "destructive", "danger":
                // Polarity discipline: non-inverting onDanger over danger solid
                return (ToneDesignTokens.Colors.danger, ToneDesignTokens.Colors.onDanger, ToneDesignTokens.Colors.danger)
            case "link":
                return (.clear, ToneDesignTokens.Colors.infoInk, .clear)
            case "accent":
                return (ToneDesignTokens.Colors.accent, ToneDesignTokens.Colors.onAccent, ToneDesignTokens.Colors.accent)
            default:
                return (ToneDesignTokens.Colors.primary, ToneDesignTokens.Colors.onPrimary, ToneDesignTokens.Colors.primary)
            }
        }()

        Button {
            ctx.emit("press")
        } label: {
            HStack(spacing: ToneDesignTokens.Spacing.space1_5) {
                if loading {
                    ProgressView()
                        .controlSize(.small)
                }
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(fontSize, weight: .medium))
                    .underline(variant == "link")
            }
            .foregroundStyle(fg)
            .padding(.horizontal, hPad)
            .padding(.vertical, vPad)
            .background(bg, in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(border, lineWidth: border == .clear ? 0 : 1)
            )
            .opacity(disabled ? 0.5 : 1.0)
        }
        .buttonStyle(.plain)
        .disabled(disabled)
    }
}

// MARK: 19. Input

struct ToneInputView: View {
    let ctx: ToneComponentRenderContext
    @State private var localText: String = ""
    @State private var hasInitialized = false

    private var effectiveError: String? {
        if let err = ctx.fieldError, !err.isEmpty { return err }
        if let propErr = ctx.props["error"]?.stringValue, !propErr.isEmpty { return propErr }
        return nil
    }

    private var hasErrorFlag: Bool {
        effectiveError != nil || ctx.props["error"]?.boolValue == true
    }

    var body: some View {
        let label = ctx.string("label")
        let placeholder = ctx.string("placeholder") ?? ""
        let inputType = (ctx.string("type") ?? "text").lowercased()
        let disabled = ctx.bool("disabled") ?? false
        let clearable = ctx.bool("clearable") ?? false

        let binding = Binding<String>(
            get: {
                if ctx.isBound("value") {
                    return ctx.string("value") ?? ""
                }
                return hasInitialized ? localText : (ctx.string("value") ?? localText)
            },
            set: { next in
                hasInitialized = true
                localText = next
                ctx.setBound("value", to: .string(next))
                ctx.emit("change", payload: ["value": .string(next)])
            }
        )

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            if let label, !label.isEmpty {
                HStack(spacing: 3) {
                    Text(label)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                        .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
                    if ctx.element.validate?.required?.enabled == true {
                        Text("*")
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                            .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
                    }
                }
            }

            HStack(spacing: ToneDesignTokens.Spacing.space1_5) {
                if inputType == "password" {
                    SecureField(placeholder, text: binding)
                        .textFieldStyle(.plain)
                } else {
                    TextField(placeholder, text: binding)
                        .textFieldStyle(.plain)
                }

                if clearable && !binding.wrappedValue.isEmpty && !disabled {
                    Button {
                        binding.wrappedValue = ""
                        ctx.emit("clear", payload: ["value": .string("")])
                    } label: {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 13))
                            .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Clear input")
                }
            }
            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
            .foregroundStyle(ToneDesignTokens.Colors.ink)
            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
            .padding(.vertical, ToneDesignTokens.Spacing.space2)
            .background(
                ToneDesignTokens.Colors.input,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
            )
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(
                        hasErrorFlag ? ToneDesignTokens.Colors.danger : ToneDesignTokens.Colors.borderStrong,
                        lineWidth: 1
                    )
            )
            .disabled(disabled)
            .opacity(disabled ? 0.6 : 1.0)

            if let err = effectiveError {
                Text(err)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
        }
    }
}

// MARK: 20. Textarea

struct ToneTextareaView: View {
    let ctx: ToneComponentRenderContext
    @State private var localText: String = ""
    @State private var hasInitialized = false

    private var effectiveError: String? {
        if let err = ctx.fieldError, !err.isEmpty { return err }
        if let propErr = ctx.props["error"]?.stringValue, !propErr.isEmpty { return propErr }
        return nil
    }

    var body: some View {
        let label = ctx.string("label")
        let placeholder = ctx.string("placeholder") ?? ""
        let rows = max(2, min(16, ctx.int("rows") ?? 4))
        let maxLength = ctx.int("maxLength")
        let showCount = ctx.bool("showCount") ?? false
        let disabled = ctx.bool("disabled") ?? false

        let binding = Binding<String>(
            get: {
                if ctx.isBound("value") {
                    return ctx.string("value") ?? ""
                }
                return hasInitialized ? localText : (ctx.string("value") ?? localText)
            },
            set: { next in
                let clamped = maxLength.map { String(next.prefix($0)) } ?? next
                hasInitialized = true
                localText = clamped
                ctx.setBound("value", to: .string(clamped))
                ctx.emit("change", payload: ["value": .string(clamped)])
            }
        )

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            if let label, !label.isEmpty {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                    .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
            }

            ZStack(alignment: .topLeading) {
                if binding.wrappedValue.isEmpty && !placeholder.isEmpty {
                    Text(placeholder)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                        .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                        .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                        .padding(.vertical, ToneDesignTokens.Spacing.space2)
                        .allowsHitTesting(false)
                }

                TextEditor(text: binding)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                    .scrollContentBackground(.hidden)
                    .padding(ToneDesignTokens.Spacing.space2)
                    .frame(minHeight: CGFloat(rows) * 22 + 12)
                    .disabled(disabled)
            }
            .background(
                ToneDesignTokens.Colors.input,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
            )
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(
                        effectiveError != nil ? ToneDesignTokens.Colors.danger : ToneDesignTokens.Colors.borderStrong,
                        lineWidth: 1
                    )
            )

            HStack {
                if let err = effectiveError {
                    Text(err)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                        .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
                }
                Spacer(minLength: 0)
                if showCount {
                    let countText = maxLength.map { "\(binding.wrappedValue.count)/\($0)" } ?? "\(binding.wrappedValue.count)"
                    Text(countText)
                        .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs))
                        .foregroundStyle(ToneDesignTokens.Colors.inkFaint)
                }
            }
        }
    }
}

// MARK: 21. Switch

struct ToneSwitchView: View {
    let ctx: ToneComponentRenderContext
    @State private var localChecked: Bool?

    var body: some View {
        let label = ctx.string("label") ?? ""
        let description = ctx.string("description")
        let disabled = ctx.bool("disabled") ?? false

        let binding = Binding<Bool>(
            get: {
                if ctx.isBound("checked") {
                    return ctx.bool("checked") ?? false
                }
                return localChecked ?? ctx.bool("checked") ?? false
            },
            set: { next in
                localChecked = next
                ctx.setBound("checked", to: .bool(next))
                ctx.emit("change", payload: ["checked": .bool(next)])
            }
        )

        HStack(alignment: .center, spacing: ToneDesignTokens.Spacing.space3) {
            if !label.isEmpty || description != nil {
                VStack(alignment: .leading, spacing: 2) {
                    if !label.isEmpty {
                        Text(label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                            .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
                    }
                    if let description, !description.isEmpty {
                        Text(description)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
                Spacer(minLength: 0)
            }

            Toggle("", isOn: binding)
                .labelsHidden()
                .toggleStyle(.switch)
                .tint(ToneDesignTokens.Colors.controlAccent)
                .disabled(disabled)
        }
    }
}

// MARK: 22. Checkbox

struct ToneCheckboxView: View {
    let ctx: ToneComponentRenderContext
    @State private var localChecked: Bool?

    private var isIndeterminate: Bool {
        ctx.props["checked"]?.stringValue == "indeterminate"
    }

    private var isChecked: Bool {
        if ctx.isBound("checked") {
            return ctx.bool("checked") ?? false
        }
        return localChecked ?? ctx.bool("checked") ?? false
    }

    var body: some View {
        let label = ctx.string("label")
        let description = ctx.string("description")
        let disabled = ctx.bool("disabled") ?? false

        VStack(alignment: .leading, spacing: 4) {
            Button {
                let next = !isChecked
                localChecked = next
                ctx.setBound("checked", to: .bool(next))
                ctx.emit("change", payload: ["checked": .bool(next)])
            } label: {
                HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
                    ZStack {
                        RoundedRectangle(cornerRadius: 5, style: .continuous)
                            .fill((isChecked || isIndeterminate) ? ToneDesignTokens.Colors.primary : ToneDesignTokens.Colors.input)
                            .frame(width: 18, height: 18)
                        RoundedRectangle(cornerRadius: 5, style: .continuous)
                            .strokeBorder(
                                (isChecked || isIndeterminate) ? ToneDesignTokens.Colors.primary : ToneDesignTokens.Colors.borderControl,
                                lineWidth: 1.25
                            )
                            .frame(width: 18, height: 18)
                        if isIndeterminate {
                            Image(systemName: "minus")
                                .font(.system(size: 10, weight: .bold))
                                .foregroundStyle(ToneDesignTokens.Colors.onPrimary)
                        } else if isChecked {
                            Image(systemName: "checkmark")
                                .font(.system(size: 10, weight: .bold))
                                .foregroundStyle(ToneDesignTokens.Colors.onPrimary)
                        }
                    }
                    .padding(.top, 1)

                    if label != nil || description != nil {
                        VStack(alignment: .leading, spacing: 2) {
                            if let label, !label.isEmpty {
                                Text(label)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                                    .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
                            }
                            if let description, !description.isEmpty {
                                Text(description)
                                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                            }
                        }
                    }
                    Spacer(minLength: 0)
                }
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .disabled(disabled)
            .opacity(disabled ? 0.55 : 1.0)

            if let err = ctx.fieldError {
                Text(err)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
        }
    }
}

// MARK: 23. Slider

struct ToneSliderView: View {
    let ctx: ToneComponentRenderContext
    @State private var localValue: Double?

    var body: some View {
        let minVal = ctx.double("min") ?? 0
        let maxVal = max(minVal + 0.01, ctx.double("max") ?? 100)
        let step = max(0.01, ctx.double("step") ?? 1)
        let label = ctx.string("label")
        let showValue = ctx.bool("showValue") ?? true
        let disabled = ctx.bool("disabled") ?? false

        let binding = Binding<Double>(
            get: {
                let raw: Double
                if ctx.isBound("value") {
                    raw = ctx.double("value") ?? minVal
                } else {
                    raw = localValue ?? ctx.double("value") ?? minVal
                }
                return min(maxVal, max(minVal, raw))
            },
            set: { next in
                localValue = next
                ctx.setBound("value", to: .number(next))
                ctx.emit("change", payload: ["value": .number(next)])
            }
        )

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            if label != nil || showValue {
                HStack {
                    if let label, !label.isEmpty {
                        Text(label)
                            .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.ink)
                    }
                    Spacer(minLength: 0)
                    if showValue {
                        Text(JSONValue.number(binding.wrappedValue).displayString)
                            .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: .medium))
                            .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                    }
                }
            }

            Slider(value: binding, in: minVal...maxVal, step: step)
                .tint(ToneDesignTokens.Colors.controlAccent)
                .disabled(disabled)

            if let err = ctx.fieldError {
                Text(err)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
        }
    }
}

// MARK: 24. Select

struct ToneSelectView: View {
    let ctx: ToneComponentRenderContext
    @State private var localValue: String?

    struct SelectOption: Identifiable {
        let id: String
        let value: String
        let label: String
        let disabled: Bool
    }

    private var options: [SelectOption] {
        guard let arr = ctx.array("options") else { return [] }
        return arr.compactMap { item in
            guard let obj = item.objectValue,
                  let val = obj["value"]?.stringValue,
                  let lbl = obj["label"]?.stringValue else { return nil }
            return SelectOption(
                id: val,
                value: val,
                label: lbl,
                disabled: obj["disabled"]?.boolValue ?? false
            )
        }
    }

    var body: some View {
        let label = ctx.string("label")
        let placeholder = ctx.string("placeholder") ?? "Select..."
        let disabled = ctx.bool("disabled") ?? false
        let opts = options

        let selectedValue: String = {
            if ctx.isBound("value") {
                return ctx.string("value") ?? ""
            }
            return localValue ?? ctx.string("value") ?? ""
        }()

        let selectedLabel = opts.first(where: { $0.value == selectedValue })?.label

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space1_5) {
            if let label, !label.isEmpty {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                    .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
            }

            Menu {
                ForEach(opts) { option in
                    Button {
                        localValue = option.value
                        ctx.setBound("value", to: .string(option.value))
                        ctx.emit("change", payload: ["value": .string(option.value)])
                    } label: {
                        HStack {
                            Text(option.label)
                            if option.value == selectedValue {
                                Image(systemName: "checkmark")
                            }
                        }
                    }
                    .disabled(option.disabled)
                }
            } label: {
                HStack {
                    Text(selectedLabel ?? placeholder)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeBase))
                        .foregroundStyle(selectedLabel != nil ? ToneDesignTokens.Colors.ink : ToneDesignTokens.Colors.inkFaint)
                    Spacer(minLength: 0)
                    Image(systemName: "chevron.up.chevron.down")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
                }
                .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                .padding(.vertical, ToneDesignTokens.Spacing.space2)
                .background(
                    ToneDesignTokens.Colors.input,
                    in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                        .strokeBorder(
                            ctx.fieldError != nil ? ToneDesignTokens.Colors.danger : ToneDesignTokens.Colors.borderStrong,
                            lineWidth: 1
                        )
                )
            }
            .buttonStyle(.plain)
            .disabled(disabled)
            .opacity(disabled ? 0.55 : 1.0)

            if let err = ctx.fieldError {
                Text(err)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
        }
    }
}

// MARK: 25. SegmentedControl

struct ToneSegmentedControlView: View {
    let ctx: ToneComponentRenderContext
    @State private var localValue: String?

    struct SegmentOption: Identifiable {
        let id: String
        let value: String
        let label: String
        let disabled: Bool
    }

    private var options: [SegmentOption] {
        guard let arr = ctx.array("options") else { return [] }
        return arr.compactMap { item in
            guard let obj = item.objectValue,
                  let val = obj["value"]?.stringValue,
                  let lbl = obj["label"]?.stringValue else { return nil }
            return SegmentOption(id: val, value: val, label: lbl, disabled: obj["disabled"]?.boolValue ?? false)
        }
    }

    var body: some View {
        let opts = options
        let fullWidth = ctx.bool("fullWidth") ?? false
        let currentValue: String = {
            if ctx.isBound("value") {
                return ctx.string("value") ?? opts.first?.value ?? ""
            }
            return localValue ?? ctx.string("value") ?? ctx.string("defaultValue") ?? opts.first?.value ?? ""
        }()

        HStack(spacing: 3) {
            ForEach(opts) { option in
                let isSelected = option.value == currentValue
                Button {
                    withAnimation(ToneDesignTokens.Motion.springSnappy) {
                        localValue = option.value
                        ctx.setBound("value", to: .string(option.value))
                    }
                    ctx.emit("change", payload: ["value": .string(option.value)])
                } label: {
                    Text(option.label)
                        .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs, weight: isSelected ? .semibold : .medium))
                        .foregroundStyle(isSelected ? ToneDesignTokens.Colors.ink : ToneDesignTokens.Colors.inkMuted)
                        .frame(maxWidth: fullWidth ? .infinity : nil)
                        .padding(.horizontal, ToneDesignTokens.Spacing.space3)
                        .padding(.vertical, 6)
                        .background(
                            isSelected ? ToneDesignTokens.Colors.surface : Color.clear,
                            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                                .strokeBorder(isSelected ? ToneDesignTokens.Colors.border : .clear, lineWidth: 1)
                        )
                }
                .buttonStyle(.plain)
                .disabled(option.disabled)
                .opacity(option.disabled ? 0.45 : 1.0)
            }
        }
        .padding(3)
        .background(
            ToneDesignTokens.Colors.recessed,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
        )
    }
}

// MARK: 26. ColorPicker

struct ToneColorPickerView: View {
    let ctx: ToneComponentRenderContext
    @State private var localValue: String?
    @State private var localFormat: String?

    private static let defaultSwatches: [String] = [
        "#1A1A17", "#6E6E68", "#0B7FFF", "#16A34A", "#F76B15", "#DC2626", "#7C3AED",
    ]

    private var availableFormats: [String] {
        let valid = Set(["hex", "rgb", "oklch"])
        if let arr = ctx.props["formats"]?.arrayValue {
            let parsed = arr.compactMap { $0.stringValue?.lowercased() }.filter { valid.contains($0) }
            if !parsed.isEmpty { return parsed }
        }
        return ["hex", "rgb", "oklch"]
    }

    private var activeFormat: String {
        let raw = ctx.isBound("format")
            ? (ctx.string("format") ?? "hex")
            : (localFormat ?? ctx.string("defaultFormat") ?? ctx.string("format") ?? "hex")
        let lower = raw.lowercased()
        return availableFormats.contains(lower) ? lower : (availableFormats.first ?? "hex")
    }

    private var currentValue: String {
        if ctx.isBound("value") {
            return ctx.string("value") ?? ctx.string("defaultValue") ?? "#0B7FFF"
        }
        return localValue ?? ctx.string("value") ?? ctx.string("defaultValue") ?? "#0B7FFF"
    }

    private var swatchValues: [String] {
        guard let arr = ctx.props["swatches"]?.arrayValue else {
            return Self.defaultSwatches
        }
        return arr.compactMap { item -> String? in
            if let str = item.stringValue { return str }
            return item.objectValue?["value"]?.stringValue
        }
    }

    private func commitColor(_ next: String) {
        localValue = next
        ctx.setBound("value", to: .string(next))
        ctx.emit("change", payload: ["value": .string(next)])
    }

    var body: some View {
        let label = ctx.string("label")
        let disabled = ctx.bool("disabled") ?? false
        let formats = availableFormats
        let swatches = swatchValues
        let textBinding = Binding<String>(
            get: { currentValue },
            set: { commitColor($0) }
        )

        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space2) {
            if let label, !label.isEmpty {
                Text(label)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .medium))
                    .foregroundStyle(disabled ? ToneDesignTokens.Colors.inkDisabled : ToneDesignTokens.Colors.ink)
            }

            if formats.count > 1 {
                HStack(spacing: 3) {
                    ForEach(formats, id: \.self) { fmt in
                        let selected = fmt == activeFormat
                        Button {
                            withAnimation(ToneDesignTokens.Motion.springSnappy) {
                                localFormat = fmt
                                ctx.setBound("format", to: .string(fmt))
                            }
                            ctx.emit("formatChange", payload: ["format": .string(fmt)])
                        } label: {
                            Text(fmt.uppercased())
                                .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeXs, weight: selected ? .semibold : .medium))
                                .foregroundStyle(selected ? ToneDesignTokens.Colors.ink : ToneDesignTokens.Colors.inkMuted)
                                .frame(maxWidth: .infinity)
                                .padding(.vertical, 5)
                                .background(
                                    selected ? ToneDesignTokens.Colors.surface : Color.clear,
                                    in: Capsule()
                                )
                        }
                        .buttonStyle(.plain)
                        .disabled(disabled)
                    }
                }
                .padding(3)
                .background(ToneDesignTokens.Colors.recessed, in: Capsule())
            }

            HStack(spacing: ToneDesignTokens.Spacing.space2) {
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                    .fill(ToneDesignTokens.Colors.accent)
                    .frame(width: 22, height: 22)
                    .overlay(
                        RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                            .strokeBorder(ToneDesignTokens.Colors.borderStrong, lineWidth: 1)
                    )

                TextField("#0B7FFF", text: textBinding)
                    .font(ToneDesignTokens.Typography.mono(ToneDesignTokens.Typography.sizeSm))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                    .disabled(disabled)
            }
            .padding(.horizontal, ToneDesignTokens.Spacing.space3)
            .padding(.vertical, 8)
            .background(
                ToneDesignTokens.Colors.input,
                in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
            )
            .overlay(
                RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                    .strokeBorder(ToneDesignTokens.Colors.borderControl, lineWidth: 1)
            )

            if !swatches.isEmpty {
                HStack(spacing: 6) {
                    ForEach(swatches.prefix(10), id: \.self) { swatch in
                        Button {
                            commitColor(swatch)
                        } label: {
                            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                                .fill(ToneDesignTokens.Colors.surface)
                                .frame(width: 22, height: 22)
                                .overlay(
                                    RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.sm, style: .continuous)
                                        .strokeBorder(
                                            swatch.lowercased() == currentValue.lowercased()
                                                ? ToneDesignTokens.Colors.ink
                                                : ToneDesignTokens.Colors.borderStrong,
                                            lineWidth: swatch.lowercased() == currentValue.lowercased() ? 1.5 : 1
                                        )
                                )
                        }
                        .buttonStyle(.plain)
                        .disabled(disabled)
                        .accessibilityLabel(swatch)
                    }
                }
            }

            if let err = ctx.fieldError, !err.isEmpty {
                Text(err)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.dangerInk)
            }
        }
    }
}
