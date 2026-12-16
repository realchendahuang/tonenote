import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

// ============================================================================
// Tone UI (TN-BRAND-111 v1.2.1) — SwiftUI Native Design Tokens & Overlay Glass
// Aligned 1:1 with `packages/core/src/export-native/swiftui.ts` & `ToneTokens.swift`
// Warm-Neutral Radix Sand Light & Dark Adaptive sRGB Palette + Concentric Radii
// ============================================================================

public enum ToneDesignTokens {
    private typealias RGBA = (r: Double, g: Double, b: Double, a: Double)

    private static func adaptive(light: RGBA, dark: RGBA) -> Color {
        #if canImport(UIKit)
        return Color(UIColor { traits in
            let c = traits.userInterfaceStyle == .dark ? dark : light
            return UIColor(red: c.r, green: c.g, blue: c.b, alpha: c.a)
        })
        #elseif canImport(AppKit)
        return Color(NSColor(name: nil) { appearance in
            let isDark = appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
            let c = isDark ? dark : light
            return NSColor(srgbRed: c.r, green: c.g, blue: c.b, alpha: c.a)
        })
        #else
        return Color(.sRGB, red: light.r, green: light.g, blue: light.b, opacity: light.a)
        #endif
    }

    public enum Colors {
        // ── Architectural Neutral Surfaces (Radix Sand Light & Dark) ───────
        /// Light: #fafaf9 · Dark: #111110
        public static let bg: Color = adaptive(light: (0.9804, 0.9804, 0.9765, 1), dark: (0.0667, 0.0667, 0.0627, 1))
        /// Light: #f3f3f0 · Dark: #222220
        public static let stage: Color = adaptive(light: (0.9529, 0.9529, 0.9412, 1), dark: (0.1333, 0.1333, 0.1255, 1))
        /// Light: #ffffff · Dark: #191918
        public static let surface: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 1), dark: (0.0980, 0.0980, 0.0941, 1))
        /// Light: #ffffff · Dark: #191918
        public static let card: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 1), dark: (0.0980, 0.0980, 0.0941, 1))
        /// Light: #f7f7f5 · Dark: #141413
        public static let subtle: Color = adaptive(light: (0.9686, 0.9686, 0.9608, 1), dark: (0.0784, 0.0784, 0.0745, 1))
        /// Light: #ffffff · Dark: #141413
        public static let input: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 1), dark: (0.0784, 0.0784, 0.0745, 1))
        /// Light: #f3f3f0 · Dark: #131312
        public static let recessed: Color = adaptive(light: (0.9529, 0.9529, 0.9412, 1), dark: (0.0745, 0.0745, 0.0706, 1))
        /// Light: rgba(26, 26, 23, 0.05) · Dark: rgba(240, 240, 236, 0.08)
        public static let muted: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.05), dark: (0.9412, 0.9412, 0.9255, 0.08))
        /// Light: #ffffff · Dark: #222220
        public static let elevated: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 1), dark: (0.1333, 0.1333, 0.1255, 1))
        /// Light: #ffffff · Dark: #1e1e1c
        public static let popover: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 1), dark: (0.1176, 0.1176, 0.1098, 1))
        /// Light: rgba(26, 26, 23, 0.045) · Dark: rgba(240, 240, 236, 0.065)
        public static let bgHover: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.045), dark: (0.9412, 0.9412, 0.9255, 0.065))
        /// Light: rgba(26, 26, 23, 0.06) · Dark: rgba(238, 238, 236, 0.1)
        public static let bgSelected: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.06), dark: (0.9333, 0.9333, 0.9255, 0.10))
        /// Light: #c9c8c2 · Dark: #3d3c37
        public static let switchTrack: Color = adaptive(light: (0.7882, 0.7843, 0.7608, 1), dark: (0.2392, 0.2353, 0.2157, 1))
        /// Light: #1a1a17 · Dark: #eeeeec
        public static let controlAccent: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.9333, 0.9333, 0.9255, 1))

        // ── Ink Ladder ─────────────────────────────────────────────────────
        /// Light: #1a1a17 · Dark: #f0f0ec
        public static let ink: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.9412, 0.9412, 0.9255, 1))
        /// Light: #383733 · Dark: #d2d0c9
        public static let inkSecondary: Color = adaptive(light: (0.2196, 0.2157, 0.2000, 1), dark: (0.8235, 0.8157, 0.7882, 1))
        /// Light: #504f4a · Dark: #b3b1a9
        public static let inkMuted: Color = adaptive(light: (0.3137, 0.3098, 0.2902, 1), dark: (0.7020, 0.6941, 0.6627, 1))
        /// Light: #63625d · Dark: #929088
        public static let inkFaint: Color = adaptive(light: (0.3882, 0.3843, 0.3647, 1), dark: (0.5725, 0.5647, 0.5333, 1))
        /// Light: #a9a8a2 · Dark: #5c5b55
        public static let inkDisabled: Color = adaptive(light: (0.6627, 0.6588, 0.6353, 1), dark: (0.3608, 0.3569, 0.3333, 1))

        // ── Primary / Secondary / Pure Ink Monochrome Accent ───────────────
        /// Light: #1a1a17 · Dark: #f0f0ec
        public static let primary: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.9412, 0.9412, 0.9255, 1))
        /// Light: #fdfdfc · Dark: #111110 (inverting foreground for primary only)
        public static let onPrimary: Color = adaptive(light: (0.9922, 0.9922, 0.9882, 1), dark: (0.0667, 0.0667, 0.0627, 1))
        /// Light: #f3f3f2 · Dark: #222220
        public static let secondary: Color = adaptive(light: (0.9529, 0.9529, 0.9490, 1), dark: (0.1333, 0.1333, 0.1255, 1))
        /// Light: #1a1a17 · Dark: #f0f0ec
        public static let onSecondary: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.9412, 0.9412, 0.9255, 1))
        /// Light: #1a1a17 · Dark: #eeeeec
        public static let accent: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.9333, 0.9333, 0.9255, 1))
        /// Light: #fdfdfc · Dark: #111110
        public static let onAccent: Color = adaptive(light: (0.9922, 0.9922, 0.9882, 1), dark: (0.0667, 0.0667, 0.0627, 1))
        /// Light: #eeeeea · Dark: rgba(238, 238, 236, 0.1)
        public static let accentSoft: Color = adaptive(light: (0.9333, 0.9333, 0.9176, 1), dark: (0.9333, 0.9333, 0.9255, 0.10))

        // ── Borders & Focus Rings ──────────────────────────────────────────
        /// Light: #e8e8e3 · Dark: #252522
        public static let border: Color = adaptive(light: (0.9098, 0.9098, 0.8902, 1), dark: (0.1451, 0.1451, 0.1333, 1))
        /// Light: rgba(26, 26, 23, 0.055) · Dark: rgba(240, 240, 236, 0.06)
        public static let borderSubtle: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.055), dark: (0.9412, 0.9412, 0.9255, 0.06))
        /// Light: #8a8881 · Dark: #6e6c65 (WCAG 1.4.11 >= 3.0:1 across all 6 grounds)
        public static let borderControl: Color = adaptive(light: (0.5412, 0.5333, 0.5059, 1), dark: (0.4314, 0.4235, 0.3961, 1))
        /// Light: #d2d1cb · Dark: #43423d
        public static let borderStrong: Color = adaptive(light: (0.8235, 0.8196, 0.7961, 1), dark: (0.2627, 0.2588, 0.2392, 1))
        /// Light: rgba(26, 26, 23, 0.22) · Dark: rgba(238, 238, 236, 0.28)
        public static let ring: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.22), dark: (0.9333, 0.9333, 0.9255, 0.28))

        // ── Five Semantic Status Groups (WCAG 2.1 AA, Non-Inverting onSolid) ─
        public static let success: Color = adaptive(light: (0.1020, 0.4941, 0.3922, 1), dark: (0.1373, 0.4980, 0.4000, 1))
        public static let successSolid: Color = adaptive(light: (0.1020, 0.4941, 0.3922, 1), dark: (0.0902, 0.4706, 0.3686, 1))
        public static let successInk: Color = adaptive(light: (0.0824, 0.4353, 0.3412, 1), dark: (0.1216, 0.8471, 0.6431, 1))
        public static let successSoft: Color = adaptive(light: (0.9333, 0.9725, 0.9529, 1), dark: (0.1059, 0.4980, 0.3961, 0.16))
        public static let successBorder: Color = adaptive(light: (0.8039, 0.9098, 0.8588, 1), dark: (0.1608, 0.6392, 0.5137, 0.34))
        public static let onSuccess: Color = Color(.sRGB, red: 1, green: 1, blue: 1, opacity: 1)

        public static let warning: Color = adaptive(light: (0.7216, 0.4667, 0.0000, 1), dark: (1.0000, 0.7725, 0.2392, 1))
        public static let warningSolid: Color = Color(.sRGB, red: 1.0000, green: 0.7725, blue: 0.2392, opacity: 1)
        public static let warningInk: Color = adaptive(light: (0.5412, 0.3098, 0.0000, 1), dark: (1.0000, 0.7922, 0.0863, 1))
        public static let warningSoft: Color = adaptive(light: (0.9882, 0.9725, 0.8902, 1), dark: (1.0000, 0.7725, 0.2392, 0.15))
        public static let warningBorder: Color = adaptive(light: (0.9333, 0.8745, 0.6431, 1), dark: (1.0000, 0.7725, 0.2392, 0.32))
        public static let onWarning: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.0667, 0.0667, 0.0627, 1))

        public static let danger: Color = adaptive(light: (0.8078, 0.1765, 0.1961, 1), dark: (0.7961, 0.2353, 0.2549, 1))
        public static let dangerSolid: Color = adaptive(light: (0.8078, 0.1765, 0.1961, 1), dark: (0.7765, 0.1608, 0.1804, 1))
        public static let dangerInk: Color = adaptive(light: (0.7490, 0.1373, 0.1569, 1), dark: (1.0000, 0.5843, 0.5725, 1))
        public static let dangerSoft: Color = adaptive(light: (0.9922, 0.9451, 0.9490, 1), dark: (0.8118, 0.1804, 0.2000, 0.16))
        public static let dangerBorder: Color = adaptive(light: (0.9569, 0.8196, 0.8235, 1), dark: (0.8980, 0.2824, 0.3020, 0.34))
        public static let onDanger: Color = Color(.sRGB, red: 1, green: 1, blue: 1, opacity: 1)

        public static let info: Color = adaptive(light: (0.1451, 0.3882, 0.6588, 1), dark: (0.0706, 0.4510, 0.7686, 1))
        public static let infoSolid: Color = adaptive(light: (0.0000, 0.4353, 0.7922, 1), dark: (0.0000, 0.4078, 0.7529, 1))
        public static let infoInk: Color = adaptive(light: (0.1137, 0.3412, 0.5882, 1), dark: (0.4392, 0.7216, 1.0000, 1))
        public static let infoSoft: Color = adaptive(light: (0.9490, 0.9647, 0.9843, 1), dark: (0.0000, 0.4392, 0.8000, 0.16))
        public static let infoBorder: Color = adaptive(light: (0.8431, 0.8941, 0.9490, 1), dark: (0.0000, 0.5647, 1.0000, 0.34))
        public static let onInfo: Color = Color(.sRGB, red: 1, green: 1, blue: 1, opacity: 1)

        public static let ai: Color = adaptive(light: (0.3569, 0.3569, 0.8392, 1), dark: (0.3843, 0.3843, 0.8353, 1))
        public static let aiSolid: Color = adaptive(light: (0.3569, 0.3569, 0.8392, 1), dark: (0.3451, 0.3451, 0.8235, 1))
        public static let aiInk: Color = adaptive(light: (0.3216, 0.3059, 0.7608, 1), dark: (0.6941, 0.6627, 1.0000, 1))
        public static let aiSoft: Color = adaptive(light: (0.9569, 0.9569, 0.9922, 1), dark: (0.3569, 0.3569, 0.8392, 0.16))
        public static let aiBorder: Color = adaptive(light: (0.8627, 0.8706, 0.9765, 1), dark: (0.3569, 0.3569, 0.8392, 0.34))
        public static let onAi: Color = Color(.sRGB, red: 1, green: 1, blue: 1, opacity: 1)

        // ── 8-Series Chart Palette ─────────────────────────────────────────
        public static let chart1: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 1), dark: (0.9412, 0.9412, 0.9255, 1))
        public static let chart2: Color = adaptive(light: (0.3961, 0.3922, 0.3725, 1), dark: (0.6588, 0.6510, 0.6196, 1))
        public static let chart3: Color = adaptive(light: (0.6314, 0.6275, 0.6039, 1), dark: (0.4392, 0.4353, 0.4235, 1))
        public static let chart4: Color = Color(.sRGB, red: 0.8980, green: 0.3020, blue: 0.1804, opacity: 1)
        public static let chart5: Color = Color(.sRGB, red: 0.1608, green: 0.6392, blue: 0.5137, opacity: 1)
        public static let chart6: Color = Color(.sRGB, red: 1.0000, green: 0.7725, blue: 0.2392, opacity: 1)
        public static let chart7: Color = Color(.sRGB, red: 0.3569, green: 0.3569, blue: 0.8392, opacity: 1)
        public static let chart8: Color = Color(.sRGB, red: 0.0000, green: 0.5647, blue: 1.0000, opacity: 1)

        public static let chartSeries: [Color] = [
            chart1, chart5, chart8, chart7, chart4, chart6, chart2, chart3,
        ]

        public static func chartColor(at index: Int) -> Color {
            chartSeries[abs(index) % chartSeries.count]
        }

        // ── 3-Primitive Overlay Glass Tokens ───────────────────────────────
        public static let glassBarBg: Color = adaptive(light: (0.9804, 0.9804, 0.9765, 0.86), dark: (0.0667, 0.0667, 0.0627, 0.82))
        public static let glassBarBorder: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.068), dark: (0.9412, 0.9412, 0.9255, 0.075))
        public static let glassFloatingBg: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 0.88), dark: (0.1098, 0.1098, 0.1020, 0.90))
        public static let glassFloatingBorder: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.08), dark: (0.9412, 0.9412, 0.9255, 0.14))
        public static let glassPillBg: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 0.56), dark: (0.1490, 0.1490, 0.1373, 0.48))
        public static let glassPillBorder: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.055), dark: (0.9412, 0.9412, 0.9255, 0.15))
        public static let glassSpecular: Color = adaptive(light: (1.0000, 1.0000, 1.0000, 0.92), dark: (1.0000, 1.0000, 1.0000, 0.24))
        public static let gridLine: Color = adaptive(light: (0.1020, 0.1020, 0.0902, 0.045), dark: (0.9412, 0.9412, 0.9255, 0.055))
    }

    public enum Radius {
        public static let sm: CGFloat = 6
        public static let md: CGFloat = 10
        public static let lg: CGFloat = 16
        public static let xl: CGFloat = 22
        public static let pill: CGFloat = 9999

        public static func concentricRadius(outer: CGFloat = lg, padding: CGFloat = 6) -> CGFloat {
            max(outer - padding, 2)
        }
    }

    public enum Spacing {
        public static let space1: CGFloat = 4
        public static let space1_5: CGFloat = 6
        public static let space2: CGFloat = 8
        public static let space3: CGFloat = 12
        public static let space4: CGFloat = 16
        public static let space5: CGFloat = 20
        public static let space6: CGFloat = 24
        public static let gapInline: CGFloat = 6
        public static let gapField: CGFloat = 12
        public static let gapSection: CGFloat = 24
        public static let cardPadding: CGFloat = 20
        public static let controlHeight: CGFloat = 36
    }

    public enum Typography {
        public static let sizeXs: CGFloat = 12
        public static let sizeSm: CGFloat = 13
        public static let sizeCaption: CGFloat = 14
        public static let sizeBase: CGFloat = 15
        public static let sizeLg: CGFloat = 17
        public static let sizeXl: CGFloat = 19
        public static let size2xl: CGFloat = 25

        public static func sans(_ size: CGFloat = sizeBase, weight: Font.Weight = .regular) -> Font {
            .system(size: size, weight: weight, design: .default)
        }

        public static func mono(_ size: CGFloat = sizeSm, weight: Font.Weight = .regular) -> Font {
            .system(size: size, weight: weight, design: .monospaced)
        }
    }

    public enum Motion {
        public static let durInstant: Double = 0.075
        public static let durPressIn: Double = 0.090
        public static let durMicro: Double = 0.110
        public static let durControl: Double = 0.160
        public static let durPressOut: Double = 0.230
        public static let durSurface: Double = 0.220
        public static let durSheet: Double = 0.300
        public static let durPageExit: Double = 0.120
        public static let durPageEnter: Double = 0.180

        public static let easeOut: Animation = .timingCurve(0.23, 1, 0.32, 1, duration: durControl)
        public static let easeExit: Animation = .timingCurve(0.4, 0, 1, 1, duration: durPageExit)
        public static let easeExitSpatial: Animation = .timingCurve(0.55, 0, 1, 0.45, duration: durSurface)

        /// Single-source analytical springs aligned with `packages/tokens/src/schema/motion.ts`.
        public static let springDefault: Animation = .spring(response: 0.283, dampingFraction: 0.9)
        public static let springSnappy: Animation = .spring(response: 0.261, dampingFraction: 0.878)
        public static let springTactile: Animation = .spring(response: 0.251, dampingFraction: 0.75)
        public static let springFluid: Animation = .spring(response: 0.283, dampingFraction: 0.9)
        public static let springGentle: Animation = .spring(response: 0.351, dampingFraction: 0.95)
        public static let springPressRelease: Animation = .spring(response: 0.196, dampingFraction: 0.802)
    }
}

// MARK: - Semantic Tone Palette Helper (Enforces Polarity Discipline)

public struct ToneSemanticStyle: Sendable {
    public let tint: Color
    public let solid: Color
    public let ink: Color
    public let soft: Color
    public let border: Color
    public let onSolid: Color
    public let defaultIcon: String

    public static func resolve(_ tone: String?) -> ToneSemanticStyle {
        switch (tone ?? "neutral").lowercased() {
        case "success":
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.success,
                solid: ToneDesignTokens.Colors.successSolid,
                ink: ToneDesignTokens.Colors.successInk,
                soft: ToneDesignTokens.Colors.successSoft,
                border: ToneDesignTokens.Colors.successBorder,
                onSolid: ToneDesignTokens.Colors.onSuccess,
                defaultIcon: "checkmark.circle"
            )
        case "warning":
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.warning,
                solid: ToneDesignTokens.Colors.warningSolid,
                ink: ToneDesignTokens.Colors.warningInk,
                soft: ToneDesignTokens.Colors.warningSoft,
                border: ToneDesignTokens.Colors.warningBorder,
                onSolid: ToneDesignTokens.Colors.onWarning,
                defaultIcon: "exclamationmark.triangle"
            )
        case "destructive", "danger", "error":
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.danger,
                solid: ToneDesignTokens.Colors.dangerSolid,
                ink: ToneDesignTokens.Colors.dangerInk,
                soft: ToneDesignTokens.Colors.dangerSoft,
                border: ToneDesignTokens.Colors.dangerBorder,
                onSolid: ToneDesignTokens.Colors.onDanger,
                defaultIcon: "xmark.circle"
            )
        case "info":
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.info,
                solid: ToneDesignTokens.Colors.infoSolid,
                ink: ToneDesignTokens.Colors.infoInk,
                soft: ToneDesignTokens.Colors.infoSoft,
                border: ToneDesignTokens.Colors.infoBorder,
                onSolid: ToneDesignTokens.Colors.onInfo,
                defaultIcon: "info.circle"
            )
        case "ai":
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.ai,
                solid: ToneDesignTokens.Colors.aiSolid,
                ink: ToneDesignTokens.Colors.aiInk,
                soft: ToneDesignTokens.Colors.aiSoft,
                border: ToneDesignTokens.Colors.aiBorder,
                onSolid: ToneDesignTokens.Colors.onAi,
                defaultIcon: "sparkles"
            )
        case "accent", "primary":
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.accent,
                solid: ToneDesignTokens.Colors.accent,
                ink: ToneDesignTokens.Colors.ink,
                soft: ToneDesignTokens.Colors.accentSoft,
                border: ToneDesignTokens.Colors.borderStrong,
                onSolid: ToneDesignTokens.Colors.onAccent,
                defaultIcon: "circle.fill"
            )
        default:
            return ToneSemanticStyle(
                tint: ToneDesignTokens.Colors.inkSecondary,
                solid: ToneDesignTokens.Colors.primary,
                ink: ToneDesignTokens.Colors.ink,
                soft: ToneDesignTokens.Colors.subtle,
                border: ToneDesignTokens.Colors.border,
                onSolid: ToneDesignTokens.Colors.onPrimary,
                defaultIcon: "info.circle"
            )
        }
    }
}

// MARK: - 3-Primitive Overlay-Only Glass Modifier (Bar / Floating / Pill)

/// Tone UI 3-primitive overlay glass hierarchy.
/// Strictly reserved for floating overlays (Dialog/Sheet/Drawer), sticky bars, and active pills —
/// never applied to ordinary layout Cards. Respects `accessibilityReduceTransparency`.
public enum ToneOverlayGlassTier: String, CaseIterable, Sendable {
    case bar
    case floating
    case pill

    public var fillColor: Color {
        switch self {
        case .bar: return ToneDesignTokens.Colors.glassBarBg
        case .floating: return ToneDesignTokens.Colors.glassFloatingBg
        case .pill: return ToneDesignTokens.Colors.glassPillBg
        }
    }

    public var borderColor: Color {
        switch self {
        case .bar: return ToneDesignTokens.Colors.glassBarBorder
        case .floating: return ToneDesignTokens.Colors.glassFloatingBorder
        case .pill: return ToneDesignTokens.Colors.glassPillBorder
        }
    }
}

public struct ToneOverlayGlassModifier<S: InsettableShape>: ViewModifier {
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency

    public let tier: ToneOverlayGlassTier
    public let shape: S

    public init(tier: ToneOverlayGlassTier, shape: S) {
        self.tier = tier
        self.shape = shape
    }

    public func body(content: Content) -> some View {
        if reduceTransparency {
            content
                .background(ToneDesignTokens.Colors.popover, in: shape)
                .overlay(shape.strokeBorder(ToneDesignTokens.Colors.borderStrong, lineWidth: 1))
        } else {
            let material: Material = {
                switch tier {
                case .bar: return .thickMaterial
                case .floating: return .regularMaterial
                case .pill: return .ultraThinMaterial
                }
            }()
            content
                .background(material, in: shape)
                .background(tier.fillColor, in: shape)
                .overlay(
                    shape.strokeBorder(
                        LinearGradient(
                            colors: [
                                ToneDesignTokens.Colors.glassSpecular,
                                tier.borderColor,
                                ToneDesignTokens.Colors.glassSpecular.opacity(0.3),
                            ],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        ),
                        lineWidth: 1
                    )
                )
        }
    }
}

public extension View {
    /// Applies Tone UI 3-tier overlay glass (`bar`, `floating`, `pill`) with automatic
    /// `accessibilityReduceTransparency` opaque fallback.
    func toneOverlayGlass<S: InsettableShape>(
        tier: ToneOverlayGlassTier = .floating,
        in shape: S = RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.xl, style: .continuous)
    ) -> some View {
        modifier(ToneOverlayGlassModifier(tier: tier, shape: shape))
    }
}

// MARK: - SF Symbol Resolver

public enum ToneIconResolver {
    public static func systemName(for key: String?) -> String? {
        guard let key = key?.lowercased(), !key.isEmpty, key != "none" else { return nil }
        switch key {
        case "check", "success": return "checkmark"
        case "link": return "link"
        case "pause": return "pause"
        case "clock": return "clock"
        case "info": return "info.circle"
        case "cpu": return "cpu"
        case "shield": return "checkmark.shield"
        case "sliders": return "slider.horizontal.3"
        case "warning": return "exclamationmark.triangle"
        case "error", "destructive", "danger": return "xmark.circle"
        case "up": return "arrow.up.right"
        case "down": return "arrow.down.right"
        case "sparkles", "ai": return "sparkles"
        case "search": return "magnifyingglass"
        case "trash": return "trash"
        case "settings": return "gearshape"
        case "terminal": return "terminal"
        case "copy": return "doc.on.doc"
        case "file", "doc": return "doc.text"
        case "folder": return "folder"
        case "globe", "web": return "globe"
        case "lock": return "lock"
        case "bell": return "bell"
        case "refresh": return "arrow.clockwise"
        default: return key
        }
    }
}
