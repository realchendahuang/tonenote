import {
  AlertCircle,
  Check,
  Grid2x2,
  Palette,
  Sliders,
  Sparkles,
  Ticket,
  User,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MemBadge,
  MemBrandMark,
  MemButton,
  MemCard,
  MemIcon,
  MemInput,
  MemSquiggleDivider,
  MemToggle,
  MemZebraRibbon,
  type MemPattern,
  type MemTone,
} from "../primitives";

type Locale = "zh" | "en";
type PassTier = "day" | "creator" | "vip";

const COPY = {
  zh: {
    authBadge: "展览通行证核验",
    authTitle: "激活你的波普造物节门票",
    nameLabel: "观众昵称",
    nameDefault: "小林 · POP CREATOR",
    codeLabel: "票面核验码",
    codeDefault: "MILAN-1981-86",
    tierLabel: "选择通行证等级",
    tiers: {
      day: { label: "单日波普票", tone: "yellow" as MemTone, seat: "HALL A–C" },
      creator: { label: "创作者通票", tone: "teal" as MemTone, seat: "ALL LABS" },
      vip: { label: "工作室 VIP", tone: "royal" as MemTone, seat: "FRONT ROW" },
    },
    claimBtn: "生成我的波普电子票",
    claimingBtn: "正在核验电子票...",
    activatedMsg: "电子票已激活 · 扫码即可入场集章",
    errShortName: "观众昵称至少需要 2 个字符。",
    errBadCode: "票面核验码需至少 6 位且含连字符（如 MILAN-1981-86）。",
    errBanner: "激活前请先修正下方标红信息。",
    quickFixBtn: "一键填入有效票号",
    customBadge: "纹理与波普主题定制器",
    customTitle: "调配你的专属孟菲斯配色台",
    patternLabel: "实时背景图案",
    patterns: {
      terrazzo: "水磨石",
      polka: "双色波点",
      zebra: "斑马斜纹",
      grid: "米兰方格",
    },
    accentLabel: "海报主色带",
    accents: {
      yellow: "金丝雀黄",
      coral: "珊瑚波普",
      teal: "薄荷青",
      royal: "皇家蓝",
      tangerine: "橘子橙",
    },
    toggles: {
      squiggle: { label: "动态波浪分隔线", desc: "让标题下方波浪轻快流动" },
      confetti: { label: "高能水磨石角标", desc: "在通行证与贴纸板叠加彩色几何屑" },
      alerts: { label: "开场前 15 分钟提醒", desc: "合成器现场与工坊开讲前弹窗提示" },
      sound: { label: "盖章清脆反馈", desc: "收集展位贴纸时触发波普弹跳反馈" },
    },
    previewLabel: "实时通行证条纹预览",
  },
  en: {
    authBadge: "Festival Ticket Pass Auth",
    authTitle: "Activate Your ZIGZAG '86 Pass",
    nameLabel: "Pass Holder Name",
    nameDefault: "ALEX · POP CREATOR",
    codeLabel: "Ticket Serial Code",
    codeDefault: "MILAN-1981-86",
    tierLabel: "Select Pass Tier",
    tiers: {
      day: { label: "Day Pop", tone: "yellow" as MemTone, seat: "HALL A–C" },
      creator: { label: "Creator Pass", tone: "teal" as MemTone, seat: "ALL LABS" },
      vip: { label: "Studio VIP", tone: "royal" as MemTone, seat: "FRONT ROW" },
    },
    claimBtn: "Activate Ticket Pass",
    claimingBtn: "Verifying pass...",
    activatedMsg: "Pass Activated · Ready for Gate & Booth Stamps",
    errShortName: "Pass holder name must be at least 2 characters.",
    errBadCode: "Enter a serial code of at least 6 chars with a dash (e.g. MILAN-1981-86).",
    errBanner: "Please resolve the highlighted ticket fields first.",
    quickFixBtn: "Fill Valid Pass",
    customBadge: "Pattern-Theme Customizer",
    customTitle: "Mix Your Memphis Graphic Kit",
    patternLabel: "Live Poster Pattern",
    patterns: {
      terrazzo: "Terrazzo",
      polka: "Polka",
      zebra: "Zebra",
      grid: "Grid",
    },
    accentLabel: "Accent Ribbon Hue",
    accents: {
      yellow: "Canary",
      coral: "Coral",
      teal: "Teal",
      royal: "Royal",
      tangerine: "Tangerine",
    },
    toggles: {
      squiggle: {
        label: "Animated Squiggle Dividers",
        desc: "Keep sinusoidal waves gently drifting",
      },
      confetti: {
        label: "Terrazzo Confetti Trims",
        desc: "Layer geometric flecks on pass headers",
      },
      alerts: {
        label: "15-Min Stage Reminders",
        desc: "Ping before synth sets and print workshops",
      },
      sound: { label: "Pop-Bounce Stamp Cues", desc: "Play snappy rebound when collecting badges" },
    },
    previewLabel: "Live Theme Ribbon Preview",
  },
};

const PATTERN_CLASS: Record<Exclude<MemPattern, "squiggle">, string> = {
  terrazzo: "mem-pattern-terrazzo",
  polka: "mem-pattern-polka",
  zebra: "mem-pattern-zebra",
  grid: "mem-pattern-grid",
};

const ACCENT_HEX: Record<
  "yellow" | "coral" | "teal" | "royal" | "tangerine",
  { bg: string; ink: string }
> = {
  yellow: { bg: "var(--mem-yellow)", ink: "var(--mem-on-yellow)" },
  coral: { bg: "var(--mem-coral)", ink: "var(--mem-on-coral)" },
  teal: { bg: "var(--mem-teal)", ink: "var(--mem-on-teal)" },
  royal: { bg: "var(--mem-royal-fill)", ink: "var(--mem-on-royal)" },
  tangerine: { bg: "var(--mem-tangerine)", ink: "var(--mem-on-tangerine)" },
};

export default function MemphisPopAuthAndSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];

  const [holder, setHolder] = React.useState(t.nameDefault);
  const [code, setCode] = React.useState(t.codeDefault);
  const [tier, setTier] = React.useState<PassTier>("creator");
  const [activated, setActivated] = React.useState(false);
  const [claiming, setClaiming] = React.useState(false);
  const [errors, setErrors] = React.useState<{ holder?: string; code?: string }>({});

  const [pattern, setPattern] = React.useState<Exclude<MemPattern, "squiggle">>("terrazzo");
  const [accent, setAccent] = React.useState<"yellow" | "coral" | "teal" | "royal" | "tangerine">(
    "yellow"
  );
  const [animSquiggle, setAnimSquiggle] = React.useState(true);
  const [confettiMode, setConfettiMode] = React.useState(true);
  const [stageAlerts, setStageAlerts] = React.useState(true);
  const [stampBounce, setStampBounce] = React.useState(true);

  React.useEffect(() => {
    setHolder(COPY[locale].nameDefault);
    setErrors({});
  }, [locale]);

  const activeTier = t.tiers[tier];

  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { holder?: string; code?: string } = {};
    if (holder.trim().length < 2) {
      nextErr.holder = t.errShortName;
    }
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode.length < 6 || !cleanCode.includes("-")) {
      nextErr.code = t.errBadCode;
    }
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      setActivated(false);
      return;
    }
    setErrors({});
    setClaiming(true);
    window.setTimeout(() => {
      setClaiming(false);
      setActivated(true);
    }, 280);
  };

  const applySampleTicket = () => {
    setHolder(t.nameDefault);
    setCode(t.codeDefault);
    setErrors({});
  };

  return (
    <div className="mem-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Perforated Festival Ticket Pass Auth */}
          <div className="min-w-0 lg:col-span-5">
            <MemCard tone="paper" className="h-full space-y-5 p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <MemBrandMark className="h-9 w-9 shrink-0" />
                <MemBadge tone="yellow">
                  <MemIcon icon={Ticket} size="xs" />
                  {t.authBadge}
                </MemBadge>
              </div>

              <h1
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="text-2xl font-extrabold text-[var(--mem-ink)]"
              >
                {t.authTitle}
              </h1>

              {/* Live Perforated Ticket Stub Preview */}
              <div
                style={{
                  borderColor: "var(--mem-border)",
                  boxShadow: "4px 4px 0 var(--mem-shadow-ink)",
                }}
                className={`overflow-hidden rounded-2xl border-2 bg-[var(--mem-surface-alt)] ${
                  confettiMode ? PATTERN_CLASS[pattern] : ""
                }`}
              >
                <div
                  style={{
                    backgroundColor: ACCENT_HEX[accent].bg,
                    color: ACCENT_HEX[accent].ink,
                    borderColor: "var(--mem-border)",
                  }}
                  className="flex items-center justify-between gap-2 border-b-2 px-4 py-2 text-xs font-extrabold"
                >
                  <span>ZIGZAG '86</span>
                  <span className="font-mono">{activeTier.seat}</span>
                </div>
                <div className="m-3 rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-extrabold text-[var(--mem-ink)]">
                        {holder || t.nameDefault}
                      </div>
                      <div className="font-mono text-[11px] font-bold text-[var(--mem-ink-muted)]">
                        {code}
                      </div>
                    </div>
                    <MemBadge tone={activeTier.tone} className="shrink-0">
                      {activeTier.label}
                    </MemBadge>
                  </div>
                </div>
                <MemZebraRibbon className="h-3 w-full border-b-0" />
              </div>

              {/* Ticket Auth Form */}
              <form onSubmit={handleActivate} noValidate className="space-y-4">
                {errors.holder || errors.code ? (
                  <div
                    role="alert"
                    style={{
                      backgroundColor: "var(--mem-coral-soft)",
                      borderColor: "var(--mem-coral)",
                      color: "var(--mem-coral-ink)",
                    }}
                    className="mem-pop-in flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 text-xs font-extrabold"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MemIcon icon={AlertCircle} size="xs" />
                      <span>{t.errBanner}</span>
                    </span>
                    <button
                      type="button"
                      onClick={applySampleTicket}
                      className="cursor-pointer underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mem-royal)]"
                    >
                      {t.quickFixBtn}
                    </button>
                  </div>
                ) : null}

                <MemInput
                  type="text"
                  label={t.nameLabel}
                  icon={<MemIcon icon={User} size="xs" />}
                  value={holder}
                  error={errors.holder}
                  onChange={(e) => {
                    setHolder(e.target.value);
                    setActivated(false);
                    if (errors.holder) setErrors((p) => ({ ...p, holder: undefined }));
                  }}
                />

                <MemInput
                  type="text"
                  label={t.codeLabel}
                  icon={<MemIcon icon={Zap} size="xs" />}
                  value={code}
                  error={errors.code}
                  className="font-mono"
                  onChange={(e) => {
                    setCode(e.target.value);
                    setActivated(false);
                    if (errors.code) setErrors((p) => ({ ...p, code: undefined }));
                  }}
                />

                <div className="space-y-2">
                  <div className="text-xs font-extrabold text-[var(--mem-ink-secondary)]">
                    {t.tierLabel}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["day", "creator", "vip"] as PassTier[]).map((k) => (
                      <MemButton
                        key={k}
                        size="sm"
                        tone={tier === k ? t.tiers[k].tone : "paper"}
                        onClick={() => setTier(k)}
                      >
                        {t.tiers[k].label}
                      </MemButton>
                    ))}
                  </div>
                </div>

                <MemButton
                  type="submit"
                  size="lg"
                  tone="royal"
                  loading={claiming}
                  className="w-full"
                >
                  <MemIcon icon={Sparkles} size="sm" />
                  {claiming ? t.claimingBtn : t.claimBtn}
                </MemButton>

                {activated ? (
                  <div
                    role="status"
                    style={{
                      backgroundColor: "var(--mem-teal)",
                      color: "var(--mem-on-teal)",
                      borderColor: "var(--mem-border)",
                    }}
                    className="mem-pop-in flex items-center gap-2 rounded-xl border-2 px-3.5 py-2.5 text-xs font-extrabold"
                  >
                    <Check size={15} strokeWidth={3} className="shrink-0" />
                    <span>{t.activatedMsg}</span>
                  </div>
                ) : null}
              </form>
            </MemCard>
          </div>

          {/* Right: Live Pattern-Theme Customizer */}
          <div className="min-w-0 lg:col-span-7">
            <MemCard tone="paper" ribbon className="space-y-5 p-5 sm:p-6">
              <div className="space-y-2">
                <MemBadge tone="coral">
                  <MemIcon icon={Sliders} size="xs" />
                  {t.customBadge}
                </MemBadge>
                <h2
                  style={{ fontFamily: "var(--mem-font-display)" }}
                  className="text-xl font-extrabold text-[var(--mem-ink)] sm:text-2xl"
                >
                  {t.customTitle}
                </h2>
              </div>

              <MemSquiggleDivider color={ACCENT_HEX[accent].bg} animated={animSquiggle} />

              {/* Pattern Selector */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--mem-ink-secondary)]">
                  <MemIcon icon={Grid2x2} size="xs" />
                  {t.patternLabel}
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(["terrazzo", "polka", "zebra", "grid"] as const).map((p) => (
                    <MemButton
                      key={p}
                      size="sm"
                      tone={pattern === p ? "teal" : "paper"}
                      onClick={() => setPattern(p)}
                      className="min-w-0"
                    >
                      {t.patterns[p]}
                    </MemButton>
                  ))}
                </div>
              </div>

              {/* Accent Hue Picker */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--mem-ink-secondary)]">
                  <MemIcon icon={Palette} size="xs" />
                  {t.accentLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["yellow", "coral", "teal", "royal", "tangerine"] as const).map((hue) => (
                    <MemButton
                      key={hue}
                      size="sm"
                      tone={accent === hue ? hue : "paper"}
                      onClick={() => setAccent(hue)}
                    >
                      {t.accents[hue]}
                    </MemButton>
                  ))}
                </div>
              </div>

              {/* Live Pattern Strip Preview */}
              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-[var(--mem-ink-muted)]">
                  {t.previewLabel}
                </div>
                <div
                  className={`flex items-center justify-between gap-3 rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] p-3 ${PATTERN_CLASS[pattern]}`}
                >
                  <MemBadge tone={accent}>
                    <MemIcon icon={Sparkles} size="xs" />
                    {t.patterns[pattern]} × {t.accents[accent]}
                  </MemBadge>
                  <MemBadge tone="paper" className="font-mono text-[10px]">
                    MILAN &apos;86
                  </MemBadge>
                </div>
              </div>

              {/* Chunky Toggles */}
              <div className="space-y-3.5 rounded-2xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] p-4">
                <MemToggle
                  checked={animSquiggle}
                  onChange={setAnimSquiggle}
                  tone="teal"
                  label={t.toggles.squiggle.label}
                  description={t.toggles.squiggle.desc}
                />
                <MemToggle
                  checked={confettiMode}
                  onChange={setConfettiMode}
                  tone="yellow"
                  label={t.toggles.confetti.label}
                  description={t.toggles.confetti.desc}
                />
                <MemToggle
                  checked={stageAlerts}
                  onChange={setStageAlerts}
                  tone="coral"
                  label={t.toggles.alerts.label}
                  description={t.toggles.alerts.desc}
                />
                <MemToggle
                  checked={stampBounce}
                  onChange={setStampBounce}
                  tone="royal"
                  label={t.toggles.sound.label}
                  description={t.toggles.sound.desc}
                />
              </div>
            </MemCard>
          </div>
        </div>
      </div>
    </div>
  );
}
