package com.tone.ui.genui.compose

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.SpringSpec
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

/**
 * Tone UI (TN-BRAND-111 v1.2.0) Jetpack Compose Native Design Tokens.
 *
 * 100% aligned with `packages/core/src/export-native/compose.ts` and
 * `packages/tokens/src/schema/palettes.ts` (Radix Sand Light & Dark warm-neutral surfaces,
 * strict dark monotonic elevation, Pure Ink Monochrome primary, and WCAG AA semantic palettes).
 */
public object ToneTokens {
    public object LightColors {
        public val bg: Color = Color(0xFFF7F7F5)
        public val canvasBase: Color = Color(0xFFF7F7F5)
        public val stage: Color = Color(0xFFEEEE_EAL)
        public val surface: Color = Color(0xFFFFFFFF)
        public val card: Color = Color(0xFFFFFFFF)
        public val sidebar: Color = Color(0xFFF2F2EF)
        public val subtle: Color = Color(0xFFF2F2EF)
        public val input: Color = Color(0xFFFFFFFF)
        public val recessed: Color = Color(0xFFEEEE_EAL)
        public val muted: Color = Color(0x0D1A1A17)
        public val elevated: Color = Color(0xFFFFFFFF)
        public val popover: Color = Color(0xFFFFFFFF)
        public val bgHover: Color = Color(0x0B1A1A17)
        public val bgSelected: Color = Color(0x0F1A1A17)
        public val switchTrack: Color = Color(0xFFC9C8C2)
        public val controlAccent: Color = Color(0xFF1A1A17)
        public val rail: Color = Color(0x111A1A17)
        public val rivet: Color = Color(0x241A1A17)
        public val opticalGridLine: Color = Color(0x171A1A17)

        public val ink: Color = Color(0xFF1A1A17)
        public val inkSecondary: Color = Color(0xFF383733)
        public val inkMuted: Color = Color(0xFF504F4A)
        public val inkFaint: Color = Color(0xFF63625D)
        public val inkDisabled: Color = Color(0xFFA9A8A2)
        public val bgDisabled: Color = Color(0x0B1A1A17)

        public val primary: Color = Color(0xFF1A1A17)
        public val primaryHover: Color = Color(0xFF2E2E2A)
        public val onPrimary: Color = Color(0xFFFDFDFC)
        public val secondary: Color = Color(0xFFF3F3F2)
        public val onSecondary: Color = Color(0xFF1A1A17)

        public val accent: Color = Color(0xFF1A1A17)
        public val accentSolid: Color = Color(0xFF1A1A17)
        public val onAccent: Color = Color(0xFFFDFDFC)
        public val accentHover: Color = Color(0xFF2E2D2A)
        public val accentInk: Color = Color(0xFF1A1A17)
        public val accentSoft: Color = Color(0xFFEEEE_EAL)

        public val border: Color = Color(0xFFE6E6E1)
        public val borderSubtle: Color = Color(0x0E1A1A17)
        public val borderControl: Color = Color(0xFF8A8881)
        public val borderControlSoft: Color = Color(0xFFB6B5AE)
        public val borderStrong: Color = Color(0xFFD2D1CB)
        public val borderHover: Color = Color(0xFF6F6D67)
        public val ring: Color = Color(0x381A1A17)

        // Status: Success
        public val success: Color = Color(0xFF1A7E64)
        public val successSolid: Color = Color(0xFF1A7E64)
        public val successInk: Color = Color(0xFF156F57)
        public val successSoft: Color = Color(0xFFEEF8F3)
        public val successBorder: Color = Color(0xFFCDE8DB)
        public val onSuccess: Color = Color(0xFFFFFFFF)

        // Status: Warning
        public val warning: Color = Color(0xFFB87700)
        public val warningSolid: Color = Color(0xFFFFC53D)
        public val warningInk: Color = Color(0xFF8A4F00)
        public val warningSoft: Color = Color(0xFFFCF8E3)
        public val warningBorder: Color = Color(0xFFEEDFA4)
        public val onWarning: Color = Color(0xFF1A1A17)

        // Status: Danger / Destructive
        public val danger: Color = Color(0xFFCE2D32)
        public val dangerSolid: Color = Color(0xFFCE2D32)
        public val dangerInk: Color = Color(0xFFBF2328)
        public val dangerSoft: Color = Color(0xFFFDF1F2)
        public val dangerBorder: Color = Color(0xFFF4D1D2)
        public val onDanger: Color = Color(0xFFFFFFFF)

        // Status: Info
        public val info: Color = Color(0xFF2563A8)
        public val infoSolid: Color = Color(0xFF006FCA)
        public val infoInk: Color = Color(0xFF1D5796)
        public val infoSoft: Color = Color(0xFFF2F6FB)
        public val infoBorder: Color = Color(0xFFD7E4F2)
        public val onInfo: Color = Color(0xFFFFFFFF)

        // Status: AI
        public val ai: Color = Color(0xFF5B5BD6)
        public val aiSolid: Color = Color(0xFF5B5BD6)
        public val aiInk: Color = Color(0xFF524EC2)
        public val aiSoft: Color = Color(0xFFF4F4FD)
        public val aiBorder: Color = Color(0xFFDCDEF9)
        public val onAi: Color = Color(0xFFFFFFFF)

        // Charts (exact 01-tokens.generated.css)
        public val chart1: Color = Color(0xFF1A1A17)
        public val chart2: Color = Color(0xFF65645F)
        public val chart3: Color = Color(0xFFA1A09A)
        public val chart4: Color = Color(0xFFE54D2E)
        public val chart5: Color = Color(0xFF29A383)
        public val chart6: Color = Color(0xFFFFC53D)
        public val chart7: Color = Color(0xFF5B5BD6)
        public val chart8: Color = Color(0xFF0090FF)

        public val chartSeq1: Color = Color(0xFFFEEBE7)
        public val chartSeq2: Color = Color(0xFFF9C6BC)
        public val chartSeq3: Color = Color(0xFFEC8E7B)
        public val chartSeq4: Color = Color(0xFFE54D2E)
        public val chartSeq5: Color = Color(0xFFD13415)

        public val chartDivNeg: Color = Color(0xFFE5484D)
        public val chartDivMid: Color = Color(0xFFE3E3E0)
        public val chartDivPos: Color = Color(0xFF29A383)

        // Overlay-only Glass
        public val glassBarBg: Color = Color(0xDBF7F7F5)
        public val glassFloatingBg: Color = Color(0xE0FFFFFF)
        public val glassPillBg: Color = Color(0x8FFFFFFF)
        public val glassBorder: Color = Color(0x141A1A17)
        public val glassSpecular: Color = Color(0xEBFFFFFF)
        public val gridLine: Color = Color(0x0C1A1A17)
    }

    public object DarkColors {
        // Strictly monotonic dark elevation: bg (#111110) < recessed (#131312) < subtle (#141413) < surface (#191918) < popover (#1e1e1c) < stage (#222220)
        public val bg: Color = Color(0xFF111110)
        public val canvasBase: Color = Color(0xFF111110)
        public val stage: Color = Color(0xFF222220)
        public val surface: Color = Color(0xFF191918)
        public val card: Color = Color(0xFF191918)
        public val sidebar: Color = Color(0xFF141413)
        public val subtle: Color = Color(0xFF141413)
        public val input: Color = Color(0xFF141413)
        public val recessed: Color = Color(0xFF131312)
        public val muted: Color = Color(0x14F0F0EC)
        public val elevated: Color = Color(0xFF222220)
        public val popover: Color = Color(0xFF1E1E1C)
        public val bgHover: Color = Color(0x11F0F0EC)
        public val bgSelected: Color = Color(0x1AEEEEEC)
        public val switchTrack: Color = Color(0xFF3D3C37)
        public val controlAccent: Color = Color(0xFFEEEEEC)
        public val rail: Color = Color(0x13F0F0EC)
        public val rivet: Color = Color(0x29F0F0EC)
        public val opticalGridLine: Color = Color(0x17F0F0EC)

        public val ink: Color = Color(0xFFF0F0EC)
        public val inkSecondary: Color = Color(0xFFD2D0C9)
        public val inkMuted: Color = Color(0xFFB3B1A9)
        public val inkFaint: Color = Color(0xFF929088)
        public val inkDisabled: Color = Color(0xFF5C5B55)
        public val bgDisabled: Color = Color(0x0BF0F0EC)

        public val primary: Color = Color(0xFFF0F0EC)
        public val primaryHover: Color = Color(0xFFDDDDD8)
        public val onPrimary: Color = Color(0xFF111110)
        public val secondary: Color = Color(0xFF222220)
        public val onSecondary: Color = Color(0xFFF0F0EC)

        public val accent: Color = Color(0xFFEEEEEC)
        public val accentSolid: Color = Color(0xFFEEEEEC)
        public val onAccent: Color = Color(0xFF111110)
        public val accentHover: Color = Color(0xFFFFFFFF)
        public val accentInk: Color = Color(0xFFEEEEEC)
        public val accentSoft: Color = Color(0x1AEEEEEC)

        public val border: Color = Color(0xFF252522)
        public val borderSubtle: Color = Color(0x0FF0F0EC)
        public val borderControl: Color = Color(0xFF6E6C65)
        public val borderControlSoft: Color = Color(0xFF4F4E48)
        public val borderStrong: Color = Color(0xFF43423D)
        public val borderHover: Color = Color(0xFF84827A)
        public val ring: Color = Color(0x47EEEEEC)

        // Status: Success
        public val success: Color = Color(0xFF237F66)
        public val successSolid: Color = Color(0xFF17785E)
        public val successInk: Color = Color(0xFF1FD8A4)
        public val successSoft: Color = Color(0x291B7F65)
        public val successBorder: Color = Color(0x5729A383)
        public val onSuccess: Color = Color(0xFFFFFFFF)

        // Status: Warning
        public val warning: Color = Color(0xFFFFC53D)
        public val warningSolid: Color = Color(0xFFFFC53D)
        public val warningInk: Color = Color(0xFFFFCA16)
        public val warningSoft: Color = Color(0x26FFC53D)
        public val warningBorder: Color = Color(0x52FFC53D)
        public val onWarning: Color = Color(0xFF111110)

        // Status: Danger / Destructive
        public val danger: Color = Color(0xFFCB3C41)
        public val dangerSolid: Color = Color(0xFFC6292E)
        public val dangerInk: Color = Color(0xFFFF9592)
        public val dangerSoft: Color = Color(0x29CF2E33)
        public val dangerBorder: Color = Color(0x57E5484D)
        public val onDanger: Color = Color(0xFFFFFFFF)

        // Status: Info
        public val info: Color = Color(0xFF1273C4)
        public val infoSolid: Color = Color(0xFF0068C0)
        public val infoInk: Color = Color(0xFF70B8FF)
        public val infoSoft: Color = Color(0x290070CC)
        public val infoBorder: Color = Color(0x570090FF)
        public val onInfo: Color = Color(0xFFFFFFFF)

        // Status: AI
        public val ai: Color = Color(0xFF6262D5)
        public val aiSolid: Color = Color(0xFF5858D2)
        public val aiInk: Color = Color(0xFFB1A9FF)
        public val aiSoft: Color = Color(0x295B5BD6)
        public val aiBorder: Color = Color(0x575B5BD6)
        public val onAi: Color = Color(0xFFFFFFFF)

        // Charts
        public val chart1: Color = Color(0xFFF0F0EC)
        public val chart2: Color = Color(0xFFA8A69E)
        public val chart3: Color = Color(0xFF706F6C)
        public val chart4: Color = Color(0xFFE54D2E)
        public val chart5: Color = Color(0xFF29A383)
        public val chart6: Color = Color(0xFFFFC53D)
        public val chart7: Color = Color(0xFF5B5BD6)
        public val chart8: Color = Color(0xFF0090FF)

        public val chartSeq1: Color = Color(0xFF3B1813)
        public val chartSeq2: Color = Color(0xFF6E2920)
        public val chartSeq3: Color = Color(0xFFAC3928)
        public val chartSeq4: Color = Color(0xFFE54D2E)
        public val chartSeq5: Color = Color(0xFFFF977D)

        public val chartDivNeg: Color = Color(0xFFE5484D)
        public val chartDivMid: Color = Color(0xFF2E2D2A)
        public val chartDivPos: Color = Color(0xFF29A383)

        // Overlay-only Glass
        public val glassBarBg: Color = Color(0xD1111110)
        public val glassFloatingBg: Color = Color(0xE61C1C1A)
        public val glassPillBg: Color = Color(0x7A262623)
        public val glassBorder: Color = Color(0x24F0F0EC)
        public val glassSpecular: Color = Color(0x3DFFFFFF)
        public val gridLine: Color = Color(0x0EF0F0EC)
    }

    public object Radius {
        public val sm: Dp = 6.dp
        public val md: Dp = 10.dp
        public val lg: Dp = 16.dp
        public val xl: Dp = 22.dp
        public val pill: Dp = 9999.dp
        public val parentDefault: Dp = 16.dp
        public val parentPaddingDefault: Dp = 6.dp
        public val concentricDefault: Dp = 10.dp

        public fun concentricRadius(
            outer: Dp = parentDefault,
            padding: Dp = parentPaddingDefault,
        ): Dp = maxOf(outer - padding, 2.dp)
    }

    public object Spacing {
        public val space0_5: Dp = 2.dp
        public val space1: Dp = 4.dp
        public val space1_5: Dp = 6.dp
        public val space2: Dp = 8.dp
        public val space3: Dp = 12.dp
        public val space4: Dp = 16.dp
        public val space5: Dp = 20.dp
        public val space6: Dp = 24.dp
        public val space8: Dp = 32.dp
        public val space10: Dp = 40.dp
        public val space12: Dp = 48.dp
        public val space16: Dp = 64.dp
        public val gapInline: Dp = 6.dp
        public val gapField: Dp = 12.dp
        public val gapSection: Dp = 24.dp
        public val cardPadding: Dp = 20.dp
        public val controlHeight: Dp = 36.dp
        public val touchTargetMin: Dp = 44.dp
    }

    public object Elevation {
        public val none: Dp = 0.dp
        public val subtle: Dp = 1.dp
        public val card: Dp = 2.dp
        public val popover: Dp = 6.dp
        public val modal: Dp = 12.dp
    }

    public object Typography {
        public val size2xs = 12.sp
        public val sizeXs = 12.sp
        public val sizeSm = 13.sp
        public val sizeCaption = 14.sp
        public val sizeBase = 15.sp
        public val sizeLg = 17.sp
        public val sizeXl = 19.sp
        public val sizeXlPlus = 21.sp
        public val size2xl = 25.sp
        public val size3xl = 31.sp
        public val trackingTight = (-0.018).em
        public val trackingNormal = 0.em
        public val trackingWide = 0.02.em
    }

    public object Motion {
        public const val durInstantMs: Int = 75
        public const val durPressInMs: Int = 90
        public const val durMicroMs: Int = 110
        public const val durControlMs: Int = 160
        public const val durPressOutMs: Int = 230
        public const val durSurfaceMs: Int = 220
        public const val durSheetMs: Int = 300
        public const val durPageExitMs: Int = 120
        public const val durPageEnterMs: Int = 180

        public val easeOut: CubicBezierEasing = CubicBezierEasing(0.23f, 1f, 0.32f, 1f)
        public val easeExit: CubicBezierEasing = CubicBezierEasing(0.4f, 0f, 1f, 1f)
        public val easeExitSpatial: CubicBezierEasing = CubicBezierEasing(0.55f, 0f, 1f, 0.45f)

        /** Single-source analytical springs (mass-normalized `k / m` for Compose `mass = 1f`). */
        public val springDefault: SpringSpec<Float> = spring(dampingRatio = 0.9f, stiffness = 494.1f)
        public val springSnappy: SpringSpec<Float> = spring(dampingRatio = 0.878f, stiffness = 577.8f)
        public val springTactile: SpringSpec<Float> = spring(dampingRatio = 0.75f, stiffness = 625f)
        public val springFluid: SpringSpec<Float> = spring(dampingRatio = 0.9f, stiffness = 494.1f)
        public val springGentle: SpringSpec<Float> = spring(dampingRatio = 0.95f, stiffness = 320f)
        public val springPressRelease: SpringSpec<Float> = spring(dampingRatio = 0.802f, stiffness = 1028.6f)
    }
}

@Immutable
public data class ToneExtendedColors(
    val isDark: Boolean,
    val bg: Color,
    val stage: Color,
    val surface: Color,
    val card: Color,
    val subtle: Color,
    val input: Color,
    val recessed: Color,
    val muted: Color,
    val elevated: Color,
    val popover: Color,
    val bgHover: Color,
    val bgSelected: Color,
    val switchTrack: Color,
    val rail: Color,
    val ink: Color,
    val inkSecondary: Color,
    val inkMuted: Color,
    val inkFaint: Color,
    val inkDisabled: Color,
    val bgDisabled: Color,
    val primary: Color,
    val onPrimary: Color,
    val secondary: Color,
    val onSecondary: Color,
    val accent: Color,
    val accentSolid: Color,
    val onAccent: Color,
    val accentInk: Color,
    val accentSoft: Color,
    val border: Color,
    val borderSubtle: Color,
    val borderControl: Color,
    val borderStrong: Color,
    val borderHover: Color,
    val ring: Color,
    val success: Color,
    val successSolid: Color,
    val successInk: Color,
    val successSoft: Color,
    val successBorder: Color,
    val onSuccess: Color,
    val warning: Color,
    val warningSolid: Color,
    val warningInk: Color,
    val warningSoft: Color,
    val warningBorder: Color,
    val onWarning: Color,
    val danger: Color,
    val dangerSolid: Color,
    val dangerInk: Color,
    val dangerSoft: Color,
    val dangerBorder: Color,
    val onDanger: Color,
    val info: Color,
    val infoSolid: Color,
    val infoInk: Color,
    val infoSoft: Color,
    val infoBorder: Color,
    val onInfo: Color,
    val ai: Color,
    val aiSolid: Color,
    val aiInk: Color,
    val aiSoft: Color,
    val aiBorder: Color,
    val onAi: Color,
    val chart1: Color,
    val chart2: Color,
    val chart3: Color,
    val chart4: Color,
    val chart5: Color,
    val chart6: Color,
    val chart7: Color,
    val chart8: Color,
    val chartSeq1: Color,
    val chartSeq2: Color,
    val chartSeq3: Color,
    val chartSeq4: Color,
    val chartSeq5: Color,
    val chartDivNeg: Color,
    val chartDivMid: Color,
    val chartDivPos: Color,
    val glassBarBg: Color,
    val glassFloatingBg: Color,
    val glassPillBg: Color,
    val glassBorder: Color,
    val glassSpecular: Color,
    val gridLine: Color,
) {
    public val chartPalette: List<Color>
        get() = listOf(chart1, chart2, chart3, chart4, chart5, chart6, chart7, chart8)

    public val chartSequentialPalette: List<Color>
        get() = listOf(chartSeq1, chartSeq2, chartSeq3, chartSeq4, chartSeq5)
}

public val ToneLightExtendedColors: ToneExtendedColors = ToneExtendedColors(
    isDark = false,
    bg = ToneTokens.LightColors.bg,
    stage = ToneTokens.LightColors.stage,
    surface = ToneTokens.LightColors.surface,
    card = ToneTokens.LightColors.card,
    subtle = ToneTokens.LightColors.subtle,
    input = ToneTokens.LightColors.input,
    recessed = ToneTokens.LightColors.recessed,
    muted = ToneTokens.LightColors.muted,
    elevated = ToneTokens.LightColors.elevated,
    popover = ToneTokens.LightColors.popover,
    bgHover = ToneTokens.LightColors.bgHover,
    bgSelected = ToneTokens.LightColors.bgSelected,
    switchTrack = ToneTokens.LightColors.switchTrack,
    rail = ToneTokens.LightColors.rail,
    ink = ToneTokens.LightColors.ink,
    inkSecondary = ToneTokens.LightColors.inkSecondary,
    inkMuted = ToneTokens.LightColors.inkMuted,
    inkFaint = ToneTokens.LightColors.inkFaint,
    inkDisabled = ToneTokens.LightColors.inkDisabled,
    bgDisabled = ToneTokens.LightColors.bgDisabled,
    primary = ToneTokens.LightColors.primary,
    onPrimary = ToneTokens.LightColors.onPrimary,
    secondary = ToneTokens.LightColors.secondary,
    onSecondary = ToneTokens.LightColors.onSecondary,
    accent = ToneTokens.LightColors.accent,
    accentSolid = ToneTokens.LightColors.accentSolid,
    onAccent = ToneTokens.LightColors.onAccent,
    accentInk = ToneTokens.LightColors.accentInk,
    accentSoft = ToneTokens.LightColors.accentSoft,
    border = ToneTokens.LightColors.border,
    borderSubtle = ToneTokens.LightColors.borderSubtle,
    borderControl = ToneTokens.LightColors.borderControl,
    borderStrong = ToneTokens.LightColors.borderStrong,
    borderHover = ToneTokens.LightColors.borderHover,
    ring = ToneTokens.LightColors.ring,
    success = ToneTokens.LightColors.success,
    successSolid = ToneTokens.LightColors.successSolid,
    successInk = ToneTokens.LightColors.successInk,
    successSoft = ToneTokens.LightColors.successSoft,
    successBorder = ToneTokens.LightColors.successBorder,
    onSuccess = ToneTokens.LightColors.onSuccess,
    warning = ToneTokens.LightColors.warning,
    warningSolid = ToneTokens.LightColors.warningSolid,
    warningInk = ToneTokens.LightColors.warningInk,
    warningSoft = ToneTokens.LightColors.warningSoft,
    warningBorder = ToneTokens.LightColors.warningBorder,
    onWarning = ToneTokens.LightColors.onWarning,
    danger = ToneTokens.LightColors.danger,
    dangerSolid = ToneTokens.LightColors.dangerSolid,
    dangerInk = ToneTokens.LightColors.dangerInk,
    dangerSoft = ToneTokens.LightColors.dangerSoft,
    dangerBorder = ToneTokens.LightColors.dangerBorder,
    onDanger = ToneTokens.LightColors.onDanger,
    info = ToneTokens.LightColors.info,
    infoSolid = ToneTokens.LightColors.infoSolid,
    infoInk = ToneTokens.LightColors.infoInk,
    infoSoft = ToneTokens.LightColors.infoSoft,
    infoBorder = ToneTokens.LightColors.infoBorder,
    onInfo = ToneTokens.LightColors.onInfo,
    ai = ToneTokens.LightColors.ai,
    aiSolid = ToneTokens.LightColors.aiSolid,
    aiInk = ToneTokens.LightColors.aiInk,
    aiSoft = ToneTokens.LightColors.aiSoft,
    aiBorder = ToneTokens.LightColors.aiBorder,
    onAi = ToneTokens.LightColors.onAi,
    chart1 = ToneTokens.LightColors.chart1,
    chart2 = ToneTokens.LightColors.chart2,
    chart3 = ToneTokens.LightColors.chart3,
    chart4 = ToneTokens.LightColors.chart4,
    chart5 = ToneTokens.LightColors.chart5,
    chart6 = ToneTokens.LightColors.chart6,
    chart7 = ToneTokens.LightColors.chart7,
    chart8 = ToneTokens.LightColors.chart8,
    chartSeq1 = ToneTokens.LightColors.chartSeq1,
    chartSeq2 = ToneTokens.LightColors.chartSeq2,
    chartSeq3 = ToneTokens.LightColors.chartSeq3,
    chartSeq4 = ToneTokens.LightColors.chartSeq4,
    chartSeq5 = ToneTokens.LightColors.chartSeq5,
    chartDivNeg = ToneTokens.LightColors.chartDivNeg,
    chartDivMid = ToneTokens.LightColors.chartDivMid,
    chartDivPos = ToneTokens.LightColors.chartDivPos,
    glassBarBg = ToneTokens.LightColors.glassBarBg,
    glassFloatingBg = ToneTokens.LightColors.glassFloatingBg,
    glassPillBg = ToneTokens.LightColors.glassPillBg,
    glassBorder = ToneTokens.LightColors.glassBorder,
    glassSpecular = ToneTokens.LightColors.glassSpecular,
    gridLine = ToneTokens.LightColors.gridLine,
)

public val ToneDarkExtendedColors: ToneExtendedColors = ToneExtendedColors(
    isDark = true,
    bg = ToneTokens.DarkColors.bg,
    stage = ToneTokens.DarkColors.stage,
    surface = ToneTokens.DarkColors.surface,
    card = ToneTokens.DarkColors.card,
    subtle = ToneTokens.DarkColors.subtle,
    input = ToneTokens.DarkColors.input,
    recessed = ToneTokens.DarkColors.recessed,
    muted = ToneTokens.DarkColors.muted,
    elevated = ToneTokens.DarkColors.elevated,
    popover = ToneTokens.DarkColors.popover,
    bgHover = ToneTokens.DarkColors.bgHover,
    bgSelected = ToneTokens.DarkColors.bgSelected,
    switchTrack = ToneTokens.DarkColors.switchTrack,
    rail = ToneTokens.DarkColors.rail,
    ink = ToneTokens.DarkColors.ink,
    inkSecondary = ToneTokens.DarkColors.inkSecondary,
    inkMuted = ToneTokens.DarkColors.inkMuted,
    inkFaint = ToneTokens.DarkColors.inkFaint,
    inkDisabled = ToneTokens.DarkColors.inkDisabled,
    bgDisabled = ToneTokens.DarkColors.bgDisabled,
    primary = ToneTokens.DarkColors.primary,
    onPrimary = ToneTokens.DarkColors.onPrimary,
    secondary = ToneTokens.DarkColors.secondary,
    onSecondary = ToneTokens.DarkColors.onSecondary,
    accent = ToneTokens.DarkColors.accent,
    accentSolid = ToneTokens.DarkColors.accentSolid,
    onAccent = ToneTokens.DarkColors.onAccent,
    accentInk = ToneTokens.DarkColors.accentInk,
    accentSoft = ToneTokens.DarkColors.accentSoft,
    border = ToneTokens.DarkColors.border,
    borderSubtle = ToneTokens.DarkColors.borderSubtle,
    borderControl = ToneTokens.DarkColors.borderControl,
    borderStrong = ToneTokens.DarkColors.borderStrong,
    borderHover = ToneTokens.DarkColors.borderHover,
    ring = ToneTokens.DarkColors.ring,
    success = ToneTokens.DarkColors.success,
    successSolid = ToneTokens.DarkColors.successSolid,
    successInk = ToneTokens.DarkColors.successInk,
    successSoft = ToneTokens.DarkColors.successSoft,
    successBorder = ToneTokens.DarkColors.successBorder,
    onSuccess = ToneTokens.DarkColors.onSuccess,
    warning = ToneTokens.DarkColors.warning,
    warningSolid = ToneTokens.DarkColors.warningSolid,
    warningInk = ToneTokens.DarkColors.warningInk,
    warningSoft = ToneTokens.DarkColors.warningSoft,
    warningBorder = ToneTokens.DarkColors.warningBorder,
    onWarning = ToneTokens.DarkColors.onWarning,
    danger = ToneTokens.DarkColors.danger,
    dangerSolid = ToneTokens.DarkColors.dangerSolid,
    dangerInk = ToneTokens.DarkColors.dangerInk,
    dangerSoft = ToneTokens.DarkColors.dangerSoft,
    dangerBorder = ToneTokens.DarkColors.dangerBorder,
    onDanger = ToneTokens.DarkColors.onDanger,
    info = ToneTokens.DarkColors.info,
    infoSolid = ToneTokens.DarkColors.infoSolid,
    infoInk = ToneTokens.DarkColors.infoInk,
    infoSoft = ToneTokens.DarkColors.infoSoft,
    infoBorder = ToneTokens.DarkColors.infoBorder,
    onInfo = ToneTokens.DarkColors.onInfo,
    ai = ToneTokens.DarkColors.ai,
    aiSolid = ToneTokens.DarkColors.aiSolid,
    aiInk = ToneTokens.DarkColors.aiInk,
    aiSoft = ToneTokens.DarkColors.aiSoft,
    aiBorder = ToneTokens.DarkColors.aiBorder,
    onAi = ToneTokens.DarkColors.onAi,
    chart1 = ToneTokens.DarkColors.chart1,
    chart2 = ToneTokens.DarkColors.chart2,
    chart3 = ToneTokens.DarkColors.chart3,
    chart4 = ToneTokens.DarkColors.chart4,
    chart5 = ToneTokens.DarkColors.chart5,
    chart6 = ToneTokens.DarkColors.chart6,
    chart7 = ToneTokens.DarkColors.chart7,
    chart8 = ToneTokens.DarkColors.chart8,
    chartSeq1 = ToneTokens.DarkColors.chartSeq1,
    chartSeq2 = ToneTokens.DarkColors.chartSeq2,
    chartSeq3 = ToneTokens.DarkColors.chartSeq3,
    chartSeq4 = ToneTokens.DarkColors.chartSeq4,
    chartSeq5 = ToneTokens.DarkColors.chartSeq5,
    chartDivNeg = ToneTokens.DarkColors.chartDivNeg,
    chartDivMid = ToneTokens.DarkColors.chartDivMid,
    chartDivPos = ToneTokens.DarkColors.chartDivPos,
    glassBarBg = ToneTokens.DarkColors.glassBarBg,
    glassFloatingBg = ToneTokens.DarkColors.glassFloatingBg,
    glassPillBg = ToneTokens.DarkColors.glassPillBg,
    glassBorder = ToneTokens.DarkColors.glassBorder,
    glassSpecular = ToneTokens.DarkColors.glassSpecular,
    gridLine = ToneTokens.DarkColors.gridLine,
)

public val LocalToneColors = staticCompositionLocalOf { ToneLightExtendedColors }

public val ToneLightColorScheme = lightColorScheme(
    primary = ToneLightExtendedColors.primary,
    onPrimary = ToneLightExtendedColors.onPrimary,
    secondary = ToneLightExtendedColors.secondary,
    onSecondary = ToneLightExtendedColors.onSecondary,
    tertiary = ToneLightExtendedColors.accent,
    onTertiary = ToneLightExtendedColors.onAccent,
    background = ToneLightExtendedColors.bg,
    onBackground = ToneLightExtendedColors.ink,
    surface = ToneLightExtendedColors.surface,
    onSurface = ToneLightExtendedColors.ink,
    surfaceVariant = ToneLightExtendedColors.subtle,
    onSurfaceVariant = ToneLightExtendedColors.inkMuted,
    outline = ToneLightExtendedColors.border,
    outlineVariant = ToneLightExtendedColors.borderSubtle,
    error = ToneLightExtendedColors.dangerSolid,
    onError = ToneLightExtendedColors.onDanger,
)

public val ToneDarkColorScheme = darkColorScheme(
    primary = ToneDarkExtendedColors.primary,
    onPrimary = ToneDarkExtendedColors.onPrimary,
    secondary = ToneDarkExtendedColors.secondary,
    onSecondary = ToneDarkExtendedColors.onSecondary,
    tertiary = ToneDarkExtendedColors.accent,
    onTertiary = ToneDarkExtendedColors.onAccent,
    background = ToneDarkExtendedColors.bg,
    onBackground = ToneDarkExtendedColors.ink,
    surface = ToneDarkExtendedColors.surface,
    onSurface = ToneDarkExtendedColors.ink,
    surfaceVariant = ToneDarkExtendedColors.subtle,
    onSurfaceVariant = ToneDarkExtendedColors.inkMuted,
    outline = ToneDarkExtendedColors.border,
    outlineVariant = ToneDarkExtendedColors.borderSubtle,
    error = ToneDarkExtendedColors.dangerSolid,
    onError = ToneDarkExtendedColors.onDanger,
)

public val ToneTypography: Typography = Typography(
    displayLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = ToneTokens.Typography.size3xl,
        lineHeight = 34.5.sp,
        letterSpacing = (-0.5).sp,
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = ToneTokens.Typography.size2xl,
        lineHeight = 28.8.sp,
        letterSpacing = (-0.3).sp,
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = ToneTokens.Typography.sizeXl,
        lineHeight = 23.4.sp,
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeLg,
        lineHeight = 21.6.sp,
    ),
    titleSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeBase,
        lineHeight = 21.sp,
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ToneTokens.Typography.sizeLg,
        lineHeight = 24.sp,
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ToneTokens.Typography.sizeBase,
        lineHeight = 22.5.sp,
    ),
    bodySmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = ToneTokens.Typography.sizeCaption,
        lineHeight = 20.3.sp,
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeBase,
        lineHeight = 19.5.sp,
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeSm,
        lineHeight = 16.9.sp,
    ),
    labelSmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = ToneTokens.Typography.sizeXs,
        lineHeight = 15.6.sp,
    ),
)

public val ToneShapes: Shapes = Shapes(
    extraSmall = RoundedCornerShape(ToneTokens.Radius.sm),
    small = RoundedCornerShape(ToneTokens.Radius.sm),
    medium = RoundedCornerShape(ToneTokens.Radius.md),
    large = RoundedCornerShape(ToneTokens.Radius.lg),
    extraLarge = RoundedCornerShape(ToneTokens.Radius.xl),
)

public object ToneTheme {
    public val colors: ToneExtendedColors
        @Composable
        @ReadOnlyComposable
        get() = LocalToneColors.current
}

@Composable
public fun ToneTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    val extendedColors = if (darkTheme) ToneDarkExtendedColors else ToneLightExtendedColors
    CompositionLocalProvider(LocalToneColors provides extendedColors) {
        MaterialTheme(
            colorScheme = if (darkTheme) ToneDarkColorScheme else ToneLightColorScheme,
            typography = ToneTypography,
            shapes = ToneShapes,
            content = content,
        )
    }
}

public data class ToneSemanticPalette(
    val base: Color,
    val solid: Color,
    val ink: Color,
    val soft: Color,
    val border: Color,
    val onSolid: Color,
)

/**
 * Polarity-safe semantic color resolver (never pairs inverting `onPrimary` with colored semantic surfaces).
 */
public fun resolveToneSemanticPalette(
    tone: String?,
    colors: ToneExtendedColors,
): ToneSemanticPalette = when (tone?.lowercase()) {
    "success" -> ToneSemanticPalette(
        base = colors.success,
        solid = colors.successSolid,
        ink = colors.successInk,
        soft = colors.successSoft,
        border = colors.successBorder,
        onSolid = colors.onSuccess,
    )
    "warning" -> ToneSemanticPalette(
        base = colors.warning,
        solid = colors.warningSolid,
        ink = colors.warningInk,
        soft = colors.warningSoft,
        border = colors.warningBorder,
        onSolid = colors.onWarning,
    )
    "danger", "destructive", "error" -> ToneSemanticPalette(
        base = colors.danger,
        solid = colors.dangerSolid,
        ink = colors.dangerInk,
        soft = colors.dangerSoft,
        border = colors.dangerBorder,
        onSolid = colors.onDanger,
    )
    "info" -> ToneSemanticPalette(
        base = colors.info,
        solid = colors.infoSolid,
        ink = colors.infoInk,
        soft = colors.infoSoft,
        border = colors.infoBorder,
        onSolid = colors.onInfo,
    )
    "ai" -> ToneSemanticPalette(
        base = colors.ai,
        solid = colors.aiSolid,
        ink = colors.aiInk,
        soft = colors.aiSoft,
        border = colors.aiBorder,
        onSolid = colors.onAi,
    )
    "accent" -> ToneSemanticPalette(
        base = colors.accent,
        solid = colors.accentSolid,
        ink = colors.accentInk,
        soft = colors.accentSoft,
        border = colors.borderStrong,
        onSolid = colors.onAccent,
    )
    else -> ToneSemanticPalette(
        base = colors.inkMuted,
        solid = colors.primary,
        ink = colors.ink,
        soft = colors.subtle,
        border = colors.border,
        onSolid = colors.onPrimary,
    )
}

/**
 * Overlay-only Tone glass surface (strictly for Dialog, Sheet, Drawer overlays — never ordinary layout cards).
 */
public fun Modifier.toneGlassSurface(
    colors: ToneExtendedColors,
    shape: Shape = RoundedCornerShape(ToneTokens.Radius.xl),
    reduceTransparency: Boolean = false,
): Modifier {
    if (reduceTransparency) {
        return this
            .clip(shape)
            .background(color = colors.popover, shape = shape)
            .border(width = 1.dp, color = colors.borderStrong, shape = shape)
    }
    val borderBrush = Brush.linearGradient(
        colors = listOf(colors.glassSpecular, colors.glassBorder, colors.glassSpecular.copy(alpha = 0.28f)),
    )
    return this
        .clip(shape)
        .background(color = colors.glassFloatingBg, shape = shape)
        .border(width = 1.dp, brush = borderBrush, shape = shape)
}
