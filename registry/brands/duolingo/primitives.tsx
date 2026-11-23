import * as React from "react";
import {
  AlertCircle,
  Award,
  BookOpen,
  Check,
  Flame,
  Gem,
  Headphones,
  Heart,
  Layers,
  Loader2,
  Play,
  Shield,
  Sliders,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  Zap,
} from "lucide-react";

type Locale = "zh" | "en";

export type DuoTone =
  | "green"
  | "blue"
  | "orange"
  | "yellow"
  | "purple"
  | "red"
  | "outline";

/**
 * Clean-room geometric Songbird & Sparkle crest (ZERO copyrighted Duolingo owl artwork).
 */
export function DuoSparkMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Tactile rounded badge backing with Tree Frog bottom lip */}
      <rect x="2" y="4" width="40" height="38" rx="13" fill="#58a700" />
      <rect x="2" y="2" width="40" height="36" rx="13" fill="#58cc02" />
      {/* Glossy top-left feather sheen */}
      <rect x="7" y="6" width="16" height="4.5" rx="2.25" fill="#89e219" />
      {/* Clean geometric wing-crest & 4-point learning spark */}
      <path
        d="M12.5 23.5C12.5 17.5 17.2 13 23.2 13C27.2 13 30.4 15.1 31.8 18.2L26.2 19.8C25.2 22.8 22.4 25 19 25H12.5V23.5Z"
        fill="#ffffff"
      />
      <path
        d="M28 21.5L30.2 26.2L35 28.4L30.2 30.6L28 35.3L25.8 30.6L21 28.4L25.8 26.2L28 21.5Z"
        fill="#ffc800"
      />
      <circle cx="17.5" cy="28.5" r="2.5" fill="#d7ffb8" />
    </svg>
  );
}

/**
 * Chunky 2.25px rounded icon wrapper over lucide-react matching Duolingo's tactile boldness.
 */
export type DuoIconSize = "xs" | "sm" | "md" | "lg";

const DUO_ICON_SPECS: Record<DuoIconSize, { px: number; stroke: number }> = {
  xs: { px: 15, stroke: 2.4 },
  sm: { px: 18, stroke: 2.25 },
  md: { px: 22, stroke: 2.25 },
  lg: { px: 28, stroke: 2.15 },
};

export function DuoIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DuoIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DUO_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Six clean-room faceted gamified emblems (flame, heart, gem, crown, shield, chest).
 */
export type DuoEmblemKind = "flame" | "heart" | "gem" | "crown" | "shield" | "chest";

export function DuoEmblem({
  kind,
  className = "h-7 w-7",
}: {
  kind: DuoEmblemKind;
  className?: string;
}) {
  if (kind === "flame") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
          d="M19.2 4C19.2 4 28 11.2 28 19.8C28 25.6 23.6 30.5 18 30.5C12.4 30.5 8 25.6 8 19.8C8 15.8 10.4 12.2 13 10.2C12.8 13.1 14.3 15 15.8 15.6C15.5 11.2 17.3 6.8 19.2 4Z"
          fill="#ff9600"
        />
        <path
          d="M18.4 15.2C18.4 15.2 23 19 23 23.4C23 26.5 20.8 29 18 29C15.2 29 13 26.5 13 23.4C13 21.3 14.2 19.5 15.6 18.4C15.5 19.9 16.3 20.9 17.1 21.2C16.9 18.8 17.6 16.7 18.4 15.2Z"
          fill="#ffc800"
        />
      </svg>
    );
  }
  if (kind === "heart") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
          d="M18 30.5C18 30.5 5.5 22.8 5.5 13.8C5.5 9.3 8.9 6 13.1 6C15.5 6 17.3 7.2 18 8.9C18.7 7.2 20.5 6 22.9 6C27.1 6 30.5 9.3 30.5 13.8C30.5 22.8 18 30.5 18 30.5Z"
          fill="#ff4b4b"
        />
        <ellipse
          cx="12.2"
          cy="12"
          rx="2.8"
          ry="1.6"
          transform="rotate(-30 12.2 12)"
          fill="#ff9a9a"
        />
      </svg>
    );
  }
  if (kind === "gem") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <polygon points="18,4 29,12.5 24.5,31 11.5,31 7,12.5" fill="#1cb0f6" />
        <polygon points="18,4 29,12.5 18,16 7,12.5" fill="#6bd4ff" />
        <polygon points="18,16 29,12.5 24.5,31 18,31" fill="#1899d6" />
        <polygon points="18,10.5 22.5,14 18,22 13.5,14" fill="#ddf4ff" opacity="0.7" />
      </svg>
    );
  }
  if (kind === "crown") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
          d="M5.5 25L4 11L12.5 16.5L18 8L23.5 16.5L32 11L30.5 25H5.5Z"
          fill="#ffc800"
        />
        <rect x="6" y="25" width="24" height="4.5" rx="2.25" fill="#d9a300" />
        <circle cx="18" cy="18.5" r="2.6" fill="#fff6cc" />
      </svg>
    );
  }
  if (kind === "shield") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <path
          d="M18 4L29 8.5V17.5C29 24.8 24.1 29.8 18 32C11.9 29.8 7 24.8 7 17.5V8.5L18 4Z"
          fill="#1cb0f6"
        />
        <path
          d="M18 6.8L26.2 10.2V17.4C26.2 23 22.5 27.1 18 29V6.8Z"
          fill="#1899d6"
        />
        <path
          d="M13 18.2L16.5 21.5L23.2 14.4"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="5" y="13" width="26" height="17" rx="4" fill="#d9a300" />
      <path d="M5 14C5 10.1 8.1 7 12 7H24C27.9 7 31 10.1 31 14V16H5V14Z" fill="#ffc800" />
      <rect x="5" y="15" width="26" height="3" fill="#ff9600" />
      <rect x="14.5" y="13" width="7" height="8" rx="2" fill="#fff6cc" />
      <circle cx="18" cy="17" r="1.5" fill="#b85d00" />
    </svg>
  );
}

const DUO_BTN_STYLE: Record<DuoTone, React.CSSProperties> = {
  green: {
    backgroundColor: "var(--duo-green)",
    borderBottomColor: "var(--duo-green-lip)",
    color: "var(--duo-on-green)",
  },
  blue: {
    backgroundColor: "var(--duo-blue)",
    borderBottomColor: "var(--duo-blue-lip)",
    color: "var(--duo-on-blue)",
  },
  orange: {
    backgroundColor: "var(--duo-orange)",
    borderBottomColor: "var(--duo-orange-lip)",
    color: "var(--duo-on-orange)",
  },
  yellow: {
    backgroundColor: "var(--duo-yellow)",
    borderBottomColor: "var(--duo-yellow-lip)",
    color: "var(--duo-on-yellow)",
  },
  purple: {
    backgroundColor: "var(--duo-purple)",
    borderBottomColor: "var(--duo-purple-lip)",
    color: "var(--duo-on-purple)",
  },
  red: {
    backgroundColor: "var(--duo-red-fill)",
    borderBottomColor: "var(--duo-red-lip)",
    color: "var(--duo-on-red)",
  },
  outline: {
    backgroundColor: "var(--duo-outline-bg)",
    borderTop: "2px solid var(--duo-outline-border)",
    borderLeft: "2px solid var(--duo-outline-border)",
    borderRight: "2px solid var(--duo-outline-border)",
    borderBottomColor: "var(--duo-outline-lip)",
    color: "var(--duo-blue-ink)",
  },
};

export interface DuoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: DuoTone;
  size?: "sm" | "md" | "lg";
  forcedPressed?: boolean;
  loading?: boolean;
}

/**
 * Signature 4px Bottom-Lip 3D Push Button.
 * On :active, collapses border-bottom-width to 0px and translates down 4px with zero layout shift.
 */
export function DuoButton({
  tone = "green",
  size = "md",
  forcedPressed = false,
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: DuoButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "min-h-[40px] px-4 py-2 text-xs gap-1.5"
      : size === "lg"
        ? "min-h-[52px] px-6 py-3 text-[15px] gap-2.5"
        : "min-h-[46px] px-5 py-2.5 text-sm gap-2";

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      data-pressed={forcedPressed ? "true" : undefined}
      style={{
        ...DUO_BTN_STYLE[tone],
        ...style,
      }}
      className={[
        "duo-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export interface DuoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  hint?: string;
}

export function DuoInput({
  label,
  error,
  hint,
  id,
  className = "",
  style,
  ...props
}: DuoInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-xs font-extrabold tracking-wide text-[var(--duo-ink-secondary)] uppercase"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--duo-bg-subtle)",
          borderColor: error ? "var(--duo-red)" : "var(--duo-border)",
          color: "var(--duo-ink)",
          fontFamily: "var(--duo-font-sans)",
          ...style,
        }}
        className={[
          "h-12 w-full rounded-2xl border-2 px-4 text-[15px] font-bold transition-colors",
          "placeholder:font-semibold placeholder:text-[var(--duo-ink-muted)]",
          "focus:border-[var(--duo-blue)] focus:outline-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <div
          id={errorId}
          role="alert"
          style={{ color: "var(--duo-red-ink)" }}
          className="flex items-start gap-1.5 text-xs font-extrabold leading-snug"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <p id={hintId} className="text-xs font-semibold text-[var(--duo-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DuoSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`duo-skeleton rounded-full ${className}`} />;
}

/**
 * Crisp 2px bordered card (optionally carrying a 4px tactile bottom lip).
 */
export function DuoCard({
  lifted = false,
  className = "",
  style,
  children,
}: {
  lifted?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={style}
      className={`${lifted ? "duo-card-lifted" : "duo-card"} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Chunky glossy-sheen XP & lesson progress bar.
 */
export function DuoProgressBar({
  percent,
  tone = "green",
  height = 16,
  className = "",
}: {
  percent: number;
  tone?: "green" | "yellow" | "blue" | "orange" | "purple";
  height?: number;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const fillMap = {
    green: "var(--duo-green)",
    yellow: "var(--duo-yellow)",
    blue: "var(--duo-blue)",
    orange: "var(--duo-orange)",
    purple: "var(--duo-purple)",
  };

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ height }}
      className={`duo-progress-track w-full ${className}`}
    >
      <div
        style={{
          width: `${clamped === 0 ? 0 : Math.max(8, clamped)}%`,
          backgroundColor: fillMap[tone],
        }}
        className="duo-progress-fill"
      />
    </div>
  );
}

/**
 * Gamified stat pill (streak flame, gems, hearts, XP).
 */
export function DuoStatPill({
  kind,
  value,
  label,
  className = "",
}: {
  kind: DuoEmblemKind;
  value: string | number;
  label?: string;
  className?: string;
}) {
  const colorMap: Record<DuoEmblemKind, string> = {
    flame: "var(--duo-orange-ink)",
    heart: "var(--duo-red-ink)",
    gem: "var(--duo-blue-ink)",
    crown: "var(--duo-yellow-ink)",
    shield: "var(--duo-blue-ink)",
    chest: "var(--duo-yellow-ink)",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-sm font-extrabold ${className}`}
    >
      <DuoEmblem kind={kind} className="h-6 w-6 shrink-0" />
      <span
        style={{ color: colorMap[kind], fontFamily: "var(--duo-font-mono)" }}
        className="tabular-nums"
      >
        {value}
      </span>
      {label ? (
        <span className="text-xs font-bold text-[var(--duo-ink-muted)]">{label}</span>
      ) : null}
    </span>
  );
}

/**
 * Chunky Duolingo-style toggle switch with crisp 2px border & tactile blue/green fill.
 */
export function DuoToggle({
  checked,
  onChange,
  label,
  description,
  tone = "blue",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  tone?: "blue" | "green";
}) {
  const activeBg = tone === "green" ? "var(--duo-green)" : "var(--duo-blue)";
  const activeBorder = tone === "green" ? "var(--duo-green-lip)" : "var(--duo-blue-lip)";

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-extrabold text-[var(--duo-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs font-semibold text-[var(--duo-ink-muted)]">
            {description}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? activeBg : "var(--duo-border)",
          borderColor: checked ? activeBorder : "var(--duo-border-strong)",
        }}
        className="relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border-2 p-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
      >
        <span
          style={{
            transform: checked ? "translateX(22px)" : "translateX(0px)",
            transition: "transform 220ms var(--duo-ease-bounce)",
          }}
          className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--duo-white)] shadow-xs"
        >
          {checked ? (
            <Check size={12} strokeWidth={3.2} style={{ color: activeBg }} />
          ) : null}
        </span>
      </button>
    </div>
  );
}

export function DuolingoPrimitivesDemo({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  const [labTone, setLabTone] = React.useState<DuoTone>("green");
  const [holdPressed, setHoldPressed] = React.useState(false);
  const [pressCount, setPressCount] = React.useState(0);
  const [xpPercent, setXpPercent] = React.useState(62);
  const [soundOn, setSoundOn] = React.useState(true);
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceEnd, setRaceEnd] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const toneMeta: Record<
    DuoTone,
    { zh: string; en: string; faceHex: string; lipHex: string }
  > = {
    green: { zh: "羽叶绿", en: "Feather Green", faceHex: "#58CC02", lipHex: "#58A700" },
    blue: { zh: "金刚鹦鹉蓝", en: "Macaw Blue", faceHex: "#1CB0F6", lipHex: "#1899D6" },
    orange: { zh: "狐狸橙", en: "Fox Orange", faceHex: "#FF9600", lipHex: "#CC7800" },
    yellow: { zh: "蜜蜂黄", en: "Bee Yellow", faceHex: "#FFC800", lipHex: "#D9A300" },
    purple: { zh: "甲虫紫", en: "Beetle Purple", faceHex: "#CE82FF", lipHex: "#A560D4" },
    red: { zh: "红雀红", en: "Cardinal Red", faceHex: "#FF4B4B", lipHex: "#D93636" },
    outline: { zh: "白底轮廓", en: "Snow Outline", faceHex: "#FFFFFF", lipHex: "#E5E5E5" },
  };

  const swatches = [
    { name: isZh ? "羽叶绿" : "Feather", hex: "#58CC02", lip: "#58A700" },
    { name: isZh ? "鹦鹉蓝" : "Macaw", hex: "#1CB0F6", lip: "#1899D6" },
    { name: isZh ? "狐狸橙" : "Fox", hex: "#FF9600", lip: "#CC7800" },
    { name: isZh ? "蜜蜂黄" : "Bee", hex: "#FFC800", lip: "#D9A300" },
    { name: isZh ? "甲虫紫" : "Beetle", hex: "#CE82FF", lip: "#A560D4" },
    { name: isZh ? "红雀红" : "Cardinal", hex: "#FF4B4B", lip: "#D93636" },
  ];

  const emblems: { kind: DuoEmblemKind; label: string }[] = [
    { kind: "flame", label: isZh ? "连胜火焰" : "Streak" },
    { kind: "heart", label: isZh ? "红心生命" : "Hearts" },
    { kind: "gem", label: isZh ? "蓝宝石" : "Gems" },
    { kind: "crown", label: isZh ? "大师皇冠" : "Mastery" },
    { kind: "shield", label: isZh ? "冻结护盾" : "Freeze" },
    { kind: "chest", label: isZh ? "任务宝箱" : "Quest Chest" },
  ];

  const iconTiles = [
    { icon: Flame, label: isZh ? "连胜" : "Streak", color: "var(--duo-orange-ink)" },
    { icon: Heart, label: isZh ? "生命" : "Lives", color: "var(--duo-red-ink)" },
    { icon: Gem, label: isZh ? "宝石" : "Gems", color: "var(--duo-blue-ink)" },
    { icon: Trophy, label: isZh ? "联赛" : "League", color: "var(--duo-yellow-ink)" },
    { icon: BookOpen, label: isZh ? "指南" : "Guide", color: "var(--duo-green-ink)" },
    { icon: Headphones, label: isZh ? "听力" : "Listen", color: "var(--duo-purple-ink)" },
    { icon: Volume2, label: isZh ? "朗读" : "Audio", color: "var(--duo-blue-ink)" },
    { icon: Shield, label: isZh ? "护盾" : "Shield", color: "var(--duo-green-ink)" },
  ];

  const activeMeta = toneMeta[labTone];

  return (
    <div className="duo-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Intro Header */}
        <DuoCard lifted className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <DuoSparkMark className="h-10 w-10 shrink-0" />
                <span
                  style={{
                    backgroundColor: "var(--duo-green-soft)",
                    color: "var(--duo-green-ink)",
                    fontFamily: "var(--duo-font-mono)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-extrabold"
                >
                  <DuoIcon icon={Layers} size="xs" />
                  TN-BRAND-018 · DUOLINGO
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--duo-font-display)" }}
                className="text-2xl font-bold tracking-[-0.015em] text-[var(--duo-ink)] sm:text-3xl"
              >
                {isZh ? "Duolingo 游戏化原语与 3D 按键实验室" : "Duolingo Gamified Primitives & 3D Lip Lab"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed font-semibold text-[var(--duo-ink-secondary)]">
                {isZh
                  ? "以「愉悦极简主义」为内核：干净高留白画布（浅色 #FFFFFF / 暗色正宗蓝灰 #131F24）搭配标志性 4px 实体底唇按压按钮、高光 XP 进度条与高饱和动物色板。"
                  : "Playful Minimalism in action: crisp whitespace (#FFFFFF light / authentic #131F24 Slate-Teal dark) anchored by 4px bottom-lip 3D push buttons, glossy XP sheen bars, and vibrant animal-named hues."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] px-2.5 py-1.5">
              <DuoStatPill kind="flame" value={18} />
              <DuoStatPill kind="gem" value={1420} />
              <DuoStatPill kind="heart" value={5} />
            </div>
          </div>

          {/* 6 Animal-Named Palette Swatches (showing Face + 4px Bottom Lip) */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map((sw) => (
              <div
                key={sw.hex}
                className="min-w-0 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-2.5"
              >
                <div
                  style={{
                    backgroundColor: sw.hex,
                    borderBottom: `4px solid ${sw.lip}`,
                  }}
                  className="h-9 w-full rounded-xl"
                />
                <div className="mt-2 truncate text-xs font-extrabold text-[var(--duo-ink)]">
                  {sw.name}
                </div>
                <div
                  style={{ fontFamily: "var(--duo-font-mono)" }}
                  className="text-[10px] font-bold text-[var(--duo-ink-muted)]"
                >
                  {sw.hex}
                </div>
              </div>
            ))}
          </div>
        </DuoCard>

        {/* Section 1: Interactive 4px Bottom-Lip 3D Push Button & Glossy Progress Lab */}
        <DuoCard lifted className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span
                style={{
                  backgroundColor: "var(--duo-blue-soft)",
                  color: "var(--duo-blue-ink)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
              >
                <DuoIcon icon={Sliders} size="xs" />
                {isZh ? "01 · 4px 底唇物理按键实验室" : "01 · 4PX BOTTOM-LIP PUSH LAB"}
              </span>
              <h2
                style={{ fontFamily: "var(--duo-font-display)" }}
                className="mt-2 text-xl font-bold text-[var(--duo-ink)]"
              >
                {isZh ? "按压感受 4px 物理下陷与高光进度条" : "Inspect 4px Depression & Glossy Sheen XP Bar"}
              </h2>
            </div>

            <span
              style={{
                backgroundColor: "var(--duo-yellow-soft)",
                color: "var(--duo-yellow-ink)",
                fontFamily: "var(--duo-font-mono)",
              }}
              className="rounded-xl px-3 py-1 text-xs font-extrabold tabular-nums"
            >
              {isZh ? `按压计数 ${pressCount}` : `PRESSES ${pressCount}`}
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            {/* Live Interactive Stage */}
            <div className="min-w-0 space-y-5 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-col items-center justify-center gap-4 py-3">
                <DuoButton
                  tone={labTone}
                  size="lg"
                  forcedPressed={holdPressed}
                  onClick={() => {
                    setPressCount((c) => c + 1);
                    setXpPercent((p) => (p >= 100 ? 20 : Math.min(100, p + 15)));
                  }}
                  className="w-full max-w-[260px]"
                >
                  <DuoIcon icon={Sparkles} size="sm" />
                  {isZh ? "按下赚取 +15 XP" : "PUSH FOR +15 XP"}
                </DuoButton>

                <button
                  type="button"
                  onClick={() => setHoldPressed((v) => !v)}
                  className="cursor-pointer rounded-xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] px-3 py-1.5 text-xs font-extrabold text-[var(--duo-ink-secondary)] transition-colors hover:border-[var(--duo-blue)]"
                >
                  {holdPressed
                    ? isZh
                      ? "释放按压态（恢复 4px 底唇）"
                      : "Release Pressed State (Restore 4px Lip)"
                    : isZh
                      ? "冻结查看 :active 下陷态"
                      : "Freeze :active Depressed State"}
                </button>
              </div>

              {/* Live CSS Physics Inspector */}
              <div
                style={{ fontFamily: "var(--duo-font-mono)" }}
                className="rounded-xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] p-3 text-[11px] leading-relaxed text-[var(--duo-ink-secondary)]"
              >
                <div className="font-bold text-[var(--duo-ink)]">
                  {holdPressed ? ":active (depressed 4px)" : "rest (4px 3D bottom lip)"}
                </div>
                <div className="mt-1 break-all">
                  {holdPressed
                    ? `border-bottom-width: 0px; transform: translateY(4px); margin-bottom: 4px;`
                    : `background: ${activeMeta.faceHex}; border-bottom: 4px solid ${activeMeta.lipHex};`}
                </div>
              </div>

              {/* Glossy Sheen XP Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-[var(--duo-ink)]">
                    {isZh ? "高光条 XP 进度条" : "Glossy-Sheen XP Progress"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--duo-font-mono)", color: "var(--duo-green-ink)" }}
                    className="tabular-nums"
                  >
                    {xpPercent}%
                  </span>
                </div>
                <DuoProgressBar
                  percent={xpPercent}
                  tone={labTone === "outline" || labTone === "red" ? "green" : labTone}
                />
              </div>
            </div>

            {/* Right Controls */}
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--duo-ink-muted)]">
                  {isZh ? "选择动物色板按键" : "SELECT ANIMAL PALETTE TONE"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(toneMeta) as DuoTone[]).map((tone) => (
                    <DuoButton
                      key={tone}
                      size="sm"
                      tone={labTone === tone ? tone : "outline"}
                      onClick={() => setLabTone(tone)}
                    >
                      {isZh ? toneMeta[tone].zh : toneMeta[tone].en}
                    </DuoButton>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--duo-ink-muted)]">
                  {isZh ? "快捷进度步进" : "QUICK PROGRESS STEP"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[25, 50, 75, 100].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setXpPercent(v)}
                      style={{
                        borderColor: xpPercent === v ? "var(--duo-blue)" : "var(--duo-border)",
                        backgroundColor:
                          xpPercent === v ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                        color: xpPercent === v ? "var(--duo-blue-ink)" : "var(--duo-ink)",
                        fontFamily: "var(--duo-font-mono)",
                      }}
                      className="duo-tile px-3.5 py-1.5 text-xs font-extrabold tabular-nums"
                    >
                      {v}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-4">
                <DuoToggle
                  checked={soundOn}
                  onChange={setSoundOn}
                  tone="green"
                  label={isZh ? "清脆按键音效" : "Crisp Arcade Sound Effects"}
                  description={
                    isZh
                      ? "每次答对或点击 3D 按钮时播放正向提示音"
                      : "Play rewarding chime on correct answers & 3D clicks"
                  }
                />
              </div>
            </div>
          </div>
        </DuoCard>

        {/* Section 2: Gamified Emblems & 2.25px Chunky Icons */}
        <DuoCard lifted className="p-5 sm:p-6">
          <div className="mb-4">
            <span
              style={{
                backgroundColor: "var(--duo-orange-soft)",
                color: "var(--duo-orange-ink)",
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
            >
              <DuoIcon icon={Award} size="xs" />
              {isZh ? "02 · 2.25px 粗润图标与游戏化徽章套件" : "02 · 2.25PX CHUNKY ICONS & GAMIFIED BADGES"}
            </span>
            <h2
              style={{ fontFamily: "var(--duo-font-display)" }}
              className="mt-2 text-xl font-bold text-[var(--duo-ink)]"
            >
              {isZh ? "清晰几何切面徽章与圆头图标" : "Clean-Room Faceted Emblems & Bold Icons"}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-4">
              <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[var(--duo-ink-muted)]">
                {isZh ? "净室游戏化切面徽章" : "CLEAN-ROOM GAMIFIED EMBLEMS"}
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {emblems.map((em) => (
                  <div
                    key={em.kind}
                    className="duo-tile flex flex-col items-center gap-1.5 px-2 py-3 text-center"
                  >
                    <DuoEmblem kind={em.kind} className="h-9 w-9" />
                    <span className="text-xs font-extrabold text-[var(--duo-ink)]">
                      {em.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-4">
              <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-[var(--duo-ink-muted)]">
                {isZh ? "LUCIDE 2.25PX 粗圆描边" : "LUCIDE 2.25PX ROUNDED STROKE"}
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {iconTiles.map((it) => (
                  <div
                    key={it.label}
                    className="duo-tile flex flex-col items-center gap-1.5 py-3"
                  >
                    <span style={{ color: it.color }}>
                      <DuoIcon icon={it.icon} size="md" />
                    </span>
                    <span className="text-[11px] font-extrabold text-[var(--duo-ink)]">
                      {it.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DuoCard>

        {/* Section 3: Bouncy Celebration Motion Lab */}
        <DuoCard lifted className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span
                style={{
                  backgroundColor: "var(--duo-purple-soft)",
                  color: "var(--duo-purple-ink)",
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
              >
                <DuoIcon icon={Zap} size="xs" />
                {isZh ? "03 · 弹性庆祝动效赛道" : "03 · BOUNCY CELEBRATION MOTION LAB"}
              </span>
              <h2
                style={{ fontFamily: "var(--duo-font-display)" }}
                className="mt-2 text-xl font-bold text-[var(--duo-ink)]"
              >
                {isZh ? "正反馈弹性过冲 vs 平淡匀速移动" : "Celebratory Overshoot vs Lifeless Linear"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <DuoButton
                size="sm"
                tone={slowMo ? "yellow" : "outline"}
                onClick={() => setSlowMo((v) => !v)}
              >
                {isZh ? "慢动作 2.2x" : "Slow-Mo 2.2x"}
              </DuoButton>
              <DuoButton
                size="sm"
                tone="green"
                onClick={() => {
                  setRaceEnd((v) => !v);
                  setRaceRun((n) => n + 1);
                }}
              >
                <DuoIcon icon={Play} size="xs" />
                {isZh ? "触发回弹" : "BOUNCE"}
              </DuoButton>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span style={{ color: "var(--duo-green-ink)" }}>
                  {isZh
                    ? "✓ 庆祝过冲弹簧 · 380ms cubic-bezier(0.34, 1.56, 0.64, 1)"
                    : "✓ Celebration Spring · 380ms cubic-bezier(0.34, 1.56, 0.64, 1)"}
                </span>
                <span
                  style={{ fontFamily: "var(--duo-font-mono)" }}
                  className="text-[11px] text-[var(--duo-ink-muted)]"
                >
                  #{raceRun}
                </span>
              </div>
              <div className="relative h-12 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] p-1.5">
                <div
                  style={{
                    transform: raceEnd ? "translateX(calc(100% + 14px))" : "translateX(0)",
                    transitionDuration: `${slowMo ? 860 : 380}ms`,
                    transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                    backgroundColor: "var(--duo-green)",
                    borderBottom: "3px solid var(--duo-green-lip)",
                  }}
                  className="flex h-full w-[44%] items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold text-white transition-transform"
                >
                  <DuoIcon icon={Star} size="xs" />
                  +15 XP
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-extrabold text-[var(--duo-ink-muted)]">
                {isZh ? "✕ 无弹性线性位移 · 380ms linear" : "✕ Flat Linear Transition · 380ms linear"}
              </div>
              <div className="relative h-12 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] p-1.5 opacity-80">
                <div
                  style={{
                    transform: raceEnd ? "translateX(calc(100% + 14px))" : "translateX(0)",
                    transitionDuration: `${slowMo ? 860 : 380}ms`,
                    transitionTimingFunction: "linear",
                    backgroundColor: "var(--duo-surface-muted)",
                    color: "var(--duo-ink-muted)",
                  }}
                  className="flex h-full w-[44%] items-center justify-center rounded-xl text-xs font-extrabold transition-transform"
                >
                  LINEAR
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--duo-green-soft)",
                borderColor: "var(--duo-green)",
              }}
              className="min-w-0 rounded-2xl border-2 p-4"
            >
              <div className="font-extrabold text-[var(--duo-green-ink)]">
                {isZh ? "✓ 游戏化设计原则 (DO)" : "✓ DUOLINGO CRAFT (DO)"}
              </div>
              <p className="mt-1 leading-relaxed font-semibold text-[var(--duo-ink)]">
                {isZh
                  ? "使用实色 4px 底唇按钮与 2px 清晰描边卡片；暗色模式保持正宗蓝灰 (#131F24 / #202F36) 并为进度条加上顶部反光高光带。"
                  : "Build tactile 4px solid bottom-lip buttons and crisp 2px bordered cards; keep Dark Mode in authentic Slate-Teal (#131F24 / #202F36) and give progress bars a top white sheen stripe."}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "var(--duo-red-soft)",
                borderColor: "var(--duo-red)",
              }}
              className="min-w-0 rounded-2xl border-2 p-4"
            >
              <div className="font-extrabold text-[var(--duo-red-ink)]">
                {isZh ? "✕ 禁止劣质套路 (DON'T)" : "✕ ANTI-SLOP REDLINES (DON'T)"}
              </div>
              <p className="mt-1 leading-relaxed font-semibold text-[var(--duo-ink)]">
                {isZh
                  ? "禁止用发灰模糊投影替代 4px 物理底唇，禁止把白字压在蜜蜂黄 (#FFC800) 上，禁止照搬受版权保护的猫头鹰商标。"
                  : "Never substitute fuzzy drop shadows for 4px solid lips, never place white ink on Bee Yellow (#FFC800), and never copy copyrighted owl mascot logos."}
              </p>
            </div>
          </div>
        </DuoCard>
      </div>
    </div>
  );
}

export default DuolingoPrimitivesDemo;
