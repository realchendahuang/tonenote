import {
  AlertCircle,
  ArrowUp,
  Check,
  Code2,
  Globe,
  Image as ImageIcon,
  Languages,
  Mic,
  Paperclip,
  PenLine,
  PhoneCall,
  Sparkles,
  Square,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric twin-arc voice orb mark for the Doubao companion pack.
 */
export function DoubaoOrbMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle
        cx="14"
        cy="14"
        r="11.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeOpacity="0.92"
      />
      <path
        d="M8.8 12.2C10.4 9.9 13.1 9.1 16 9.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M19.2 15.8C17.6 18.1 14.9 18.9 12 18.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="2.4" fill="currentColor" />
    </svg>
  );
}

export type DbSkillId = "writing" | "image" | "coding" | "search" | "translate" | "voice-notes";

export interface DbSkillSpec {
  id: DbSkillId;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: { zh: string; en: string };
  placeholder: { zh: string; en: string };
  caption: { zh: string; en: string };
}

export const DB_SKILLS: DbSkillSpec[] = [
  {
    id: "writing",
    icon: PenLine,
    label: { zh: "帮我写作", en: "Writing" },
    placeholder: {
      zh: "输入主题、读者或语气要求，豆包帮你起草、润色与扩写…",
      en: "Share a topic, audience, or tone to draft and polish with Doubao…",
    },
    caption: { zh: "公众号长文、邮件润色、活动文案", en: "Essays, emails & campaign copy" },
  },
  {
    id: "image",
    icon: ImageIcon,
    label: { zh: "图像生成", en: "Image Gen" },
    placeholder: {
      zh: "描述画面主体、光线与风格，例如：春日午后窗边的手冲咖啡水彩插画…",
      en: "Describe subject, light, and style, e.g. sunlit pour-over coffee watercolor…",
    },
    caption: { zh: "胶片人像、海报配图、中文排版生图", en: "Editorial stills, posters & art" },
  },
  {
    id: "coding",
    icon: Code2,
    label: { zh: "编程助手", en: "Coding" },
    placeholder: {
      zh: "粘贴代码片段或报错日志，帮你定位问题、补全单测与解释原理…",
      en: "Paste code or stack traces to debug, refactor, or generate tests…",
    },
    caption: { zh: "多语言调试、架构拆解、单测生成", en: "Debugging, refactors & unit tests" },
  },
  {
    id: "search",
    icon: Globe,
    label: { zh: "AI 搜索", en: "AI Search" },
    placeholder: {
      zh: "输入想了解的最新资讯、对比或旅行攻略，豆包帮你边搜边总结…",
      en: "Ask for up-to-date news, comparisons, or travel guides with live synthesis…",
    },
    caption: { zh: "全网信源汇总、对比表格与引用", en: "Live web synthesis & comparisons" },
  },
  {
    id: "translate",
    icon: Languages,
    label: { zh: "翻译", en: "Translate" },
    placeholder: {
      zh: "粘贴任意段落，支持地道口语、学术论文与商务邮件多语互译…",
      en: "Paste any text for natural colloquial, academic, or business translation…",
    },
    caption: { zh: "中英日韩对照、保留专业术语", en: "Nuanced bilingual & domain fidelity" },
  },
  {
    id: "voice-notes",
    icon: Mic,
    label: { zh: "录音纪要", en: "Voice Notes" },
    placeholder: {
      zh: "上传会议录音或直接说话，自动区分发言人并提炼待办清单…",
      en: "Upload meeting audio or speak live for speaker-diarized action items…",
    },
    caption: { zh: "发言人区分、核心结论与待办拆解", en: "Speaker diarization & action items" },
  },
];

export type DbIconSize = "xs" | "sm" | "md" | "lg";

const ICON_PX: Record<DbIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const ICON_STROKE: Record<DbIconSize, number> = {
  xs: 1.8,
  sm: 1.7,
  md: 1.7,
  lg: 1.6,
};

export function DbIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DbIconSize;
  className?: string;
}) {
  return (
    <Icon
      size={ICON_PX[size]}
      strokeWidth={ICON_STROKE[size]}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function DbSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`db-spinner shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.8" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DbSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      className={`db-skeleton ${className}`}
      style={{ borderRadius: "var(--db-radius-sm)" }}
      aria-hidden="true"
    />
  );
}

export type DbButtonVariant = "primary" | "ink" | "soft" | "outline" | "ghost" | "danger";

export function DbButton({
  variant = "primary",
  size = "md",
  pill = false,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: DbButtonVariant;
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[12.5px] gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[14.5px] gap-2"
        : "h-9 px-4 text-[13.5px] gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--db-primary)",
          color: "var(--db-primary-fg)",
          border: "1px solid transparent",
        }
      : variant === "ink"
        ? {
            backgroundColor: "var(--db-cta-bg)",
            color: "var(--db-cta-fg)",
            border: "1px solid transparent",
          }
        : variant === "soft"
          ? {
              backgroundColor: "var(--db-primary-soft)",
              color: "var(--db-primary-text)",
              border: "1px solid var(--db-primary-border)",
            }
          : variant === "outline"
            ? {
                backgroundColor: "var(--db-bg-elevated)",
                color: "var(--db-ink)",
                border: "1px solid var(--db-border)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--db-danger-soft)",
                  color: "var(--db-danger-ink)",
                  border: "1px solid var(--db-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--db-ink-secondary)",
                  border: "1px solid transparent",
                };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`db-control inline-flex items-center justify-center font-medium select-none focus-visible:outline-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      style={{
        fontFamily: "var(--db-font-sans)",
        borderRadius: pill ? "var(--db-radius-pill)" : "var(--db-radius-md)",
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {loading ? <DbSpinner size={size === "sm" ? 13 : 14} /> : null}
      {children}
    </button>
  );
}

/**
 * Signature Doubao multi-skill pill toggle.
 */
export function DbSkillPill({
  active,
  onClick,
  icon,
  children,
  className = "",
}: {
  active: boolean;
  onClick: () => void;
  icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`db-control inline-flex h-8.5 cursor-pointer items-center gap-1.5 px-3.5 text-[13px] font-medium focus-visible:outline-none ${className}`}
      style={{
        fontFamily: "var(--db-font-sans)",
        borderRadius: "var(--db-radius-pill)",
        backgroundColor: active ? "var(--db-primary-soft)" : "var(--db-bg-elevated)",
        border: `1px solid ${active ? "var(--db-primary-border)" : "var(--db-border)"}`,
        color: active ? "var(--db-primary-text)" : "var(--db-ink)",
      }}
    >
      {icon ? (
        <span style={{ color: active ? "var(--db-primary-text)" : "var(--db-ink-secondary)" }}>
          <DbIcon icon={icon} size="xs" />
        </span>
      ) : null}
      <span>{children}</span>
    </button>
  );
}

/**
 * Friendly 5-bar voice waveform indicator for Doubao voice-call state.
 */
export function DbVoiceWaveform({
  active = true,
  className = "",
}: {
  active?: boolean;
  className?: string;
}) {
  const heights = [10, 16, 13, 18, 9];
  const delays = ["0ms", "160ms", "320ms", "120ms", "260ms"];

  return (
    <span
      className={`inline-flex h-4 items-center gap-[3px] ${className}`}
      aria-hidden="true"
    >
      {heights.map((h, i) => (
        <span
          key={i}
          className={active ? "db-voice-bar" : ""}
          style={{
            width: "2.5px",
            height: `${active ? h : Math.max(6, Math.round(h * 0.48))}px`,
            borderRadius: "var(--db-radius-pill)",
            backgroundColor: "currentColor",
            animationDelay: active ? delays[i] : undefined,
          }}
        />
      ))}
    </span>
  );
}

/**
 * Signature Doubao circular blue Send / Stop button.
 */
export function DbSendButton({
  streaming = false,
  disabled = false,
  label,
  onClick,
}: {
  streaming?: boolean;
  disabled?: boolean;
  label: string;
  onClick?: () => void;
}) {
  const isDisabled = disabled && !streaming;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={isDisabled}
      onClick={onClick}
      className={`db-control inline-flex h-8.5 w-8.5 shrink-0 items-center justify-center focus-visible:outline-none ${
        isDisabled ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:opacity-90"
      }`}
      style={{
        borderRadius: "var(--db-radius-pill)",
        backgroundColor: "var(--db-primary)",
        color: "var(--db-primary-fg)",
      }}
    >
      {streaming ? (
        <Square size={11} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ) : (
        <ArrowUp size={16} strokeWidth={2.1} aria-hidden="true" />
      )}
    </button>
  );
}

export function DbTextField({
  id,
  label,
  hint,
  error,
  prefix,
  suffix,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}) {
  const hasError = Boolean(error);
  const describedBy = hasError ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[13px] font-medium"
          style={{ color: "var(--db-ink)" }}
        >
          {label}
        </label>
      ) : null}
      <div
        className={`db-composer-ring flex items-center gap-2 px-3.5 ${
          hasError ? "db-input-error" : ""
        }`}
        style={{
          borderRadius: "var(--db-radius-md)",
          backgroundColor: "var(--db-bg-surface)",
          border: `1px solid ${hasError ? "var(--db-danger)" : "var(--db-border)"}`,
        }}
      >
        {prefix ? (
          <span
            className="shrink-0 text-[13.5px] font-medium"
            style={{ color: "var(--db-ink)" }}
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={`h-10.5 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none ${className}`}
          style={{
            fontFamily: "var(--db-font-sans)",
            color: "var(--db-ink)",
          }}
          {...rest}
        />
        {suffix ? <div className="shrink-0">{suffix}</div> : null}
      </div>
      {hasError ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-[12px]"
          style={{ color: "var(--db-danger-ink)" }}
        >
          <DbIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12px]" style={{ color: "var(--db-ink-muted)" }}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type DbBadgeTone = "neutral" | "brand" | "success" | "warning" | "danger";

export function DbBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: DbBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "brand"
      ? {
          backgroundColor: "var(--db-primary-soft)",
          color: "var(--db-primary-text)",
          border: "1px solid var(--db-primary-border)",
        }
      : tone === "success"
        ? {
            backgroundColor: "var(--db-success-soft)",
            color: "var(--db-success-ink)",
            border: "1px solid transparent",
          }
        : tone === "warning"
          ? {
              backgroundColor: "var(--db-warning-soft)",
              color: "var(--db-warning-ink)",
              border: "1px solid transparent",
            }
          : tone === "danger"
            ? {
                backgroundColor: "var(--db-danger-soft)",
                color: "var(--db-danger-ink)",
                border: "1px solid var(--db-border-danger)",
              }
            : {
                backgroundColor: "var(--db-bg-subtle)",
                color: "var(--db-ink-secondary)",
                border: "1px solid var(--db-border-subtle)",
              };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11.5px] font-medium ${className}`}
      style={{
        borderRadius: "var(--db-radius-pill)",
        ...toneStyle,
      }}
    >
      {children}
    </span>
  );
}

export function DbSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 space-y-0.5">
        <div className="text-[13.5px] font-medium" style={{ color: "var(--db-ink)" }}>
          {label}
        </div>
        {description ? (
          <div className="text-[12.5px] leading-[1.5]" style={{ color: "var(--db-ink-muted)" }}>
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`db-control relative mt-0.5 inline-flex h-6 w-10.5 shrink-0 items-center p-0.5 focus-visible:outline-none ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
        style={{
          borderRadius: "var(--db-radius-pill)",
          backgroundColor: checked ? "var(--db-primary)" : "var(--db-border-strong)",
        }}
      >
        <span
          className="block h-5 w-5 transition-transform duration-150"
          style={{
            borderRadius: "var(--db-radius-pill)",
            backgroundColor: "var(--db-primary-fg)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
        />
      </button>
    </div>
  );
}

export function DbCard({
  elevated = false,
  className = "",
  style,
  children,
}: {
  elevated?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`p-5 ${className}`}
      style={{
        backgroundColor: elevated ? "var(--db-bg-elevated)" : "var(--db-bg-surface)",
        border: "1px solid var(--db-border)",
        borderRadius: "var(--db-radius-lg)",
        boxShadow: elevated ? "var(--db-shadow-card)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Showcase (Rendered in ToneNote "原语 / Primitives" tab)
 * ========================================================================== */
export default function DoubaoPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeSkill, setActiveSkill] = React.useState<DbSkillId>("writing");
  const [voiceActive, setVoiceActive] = React.useState(true);
  const [streaming, setStreaming] = React.useState(false);
  const [loadingBtn, setLoadingBtn] = React.useState(false);
  const [voiceAutoRead, setVoiceAutoRead] = React.useState(true);
  const [phoneVal, setPhoneVal] = React.useState("13910");
  const [nickVal, setNickVal] = React.useState(isZh ? "我的周末创作助手" : "Weekend Writing Buddy");

  const phoneError =
    phoneVal.length > 0 && phoneVal.length < 11
      ? isZh
        ? "请输入完整的 11 位中国大陆手机号"
        : "Enter a valid 11-digit mobile number"
      : undefined;

  const triggerLoading = () => {
    setLoadingBtn(true);
    window.setTimeout(() => setLoadingBtn(false), 1100);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--db-bg-canvas)",
        color: "var(--db-ink)",
        fontFamily: "var(--db-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-6"
          style={{ borderColor: "var(--db-border)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10.5 w-10.5 items-center justify-center"
              style={{
                borderRadius: "var(--db-radius-md)",
                backgroundColor: "var(--db-primary-soft)",
                color: "var(--db-primary-text)",
                border: "1px solid var(--db-primary-border)",
              }}
            >
              <DoubaoOrbMark className="h-6 w-6" />
            </div>
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
              >
                {isZh ? "豆包 Doubao 核心原语" : "Doubao Core Primitives"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--db-ink-muted)" }}>
                {isZh
                  ? "亲和中性灰阶梯、#0057FF 技能激活态、语音声波与 12px 圆角登录主按钮"
                  : "Soft consumer-AI surface ladder, #0057FF skill pills, voice waveform, and 12px login CTA"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DbBadge tone="brand">Plus Jakarta · Inter</DbBadge>
            <DbBadge tone="neutral">12px–20px Radius</DbBadge>
            <DbBadge tone="success">{isZh ? "语音多模态就绪" : "Voice Ready"}</DbBadge>
          </div>
        </header>

        {/* 1. Surface & Brand Swatches */}
        <section className="space-y-3">
          <h2 className="text-[14px] font-semibold" style={{ color: "var(--db-ink)" }}>
            {isZh ? "表面层级与品牌色阶" : "Surface Ladder & Brand Palette"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: "Canvas", cssVar: "--db-bg-canvas", hex: "#FFFFFF / #141518" },
              { name: "Sidebar", cssVar: "--db-bg-sidebar", hex: "#F5F6F8 / #1C1E22" },
              { name: "Surface", cssVar: "--db-bg-surface", hex: "#F2F4F7 / #24272D" },
              { name: "Skill Tint", cssVar: "--db-primary-soft", hex: "#EDF3FF / #1D2B4A" },
              { name: "Doubao Blue", cssVar: "--db-primary", hex: "#0057FF / #3B7BFF" },
              { name: "Login Ink", cssVar: "--db-cta-bg", hex: "#000000 / #F3F5F8" },
            ].map((item) => (
              <div
                key={item.name}
                className="overflow-hidden border"
                style={{
                  borderColor: "var(--db-border)",
                  borderRadius: "var(--db-radius-md)",
                  backgroundColor: "var(--db-bg-elevated)",
                }}
              >
                <div className="h-14 w-full" style={{ backgroundColor: `var(${item.cssVar})` }} />
                <div className="space-y-0.5 p-2.5">
                  <div className="text-[12px] font-medium" style={{ color: "var(--db-ink)" }}>
                    {item.name}
                  </div>
                  <div
                    className="db-tabular font-mono text-[10.5px]"
                    style={{ color: "var(--db-ink-muted)" }}
                  >
                    {item.hex}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Skill Pills, Voice Composer & Buttons */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DbCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--db-ink)" }}>
                {isZh ? "六大技能胶囊与多模态输入舱" : "Multi-Skill Pills & Multimodal Composer"}
              </h2>
              <DbBadge tone="brand">20px Rounded</DbBadge>
            </div>

            <div className="flex flex-wrap gap-2">
              {DB_SKILLS.map((skill) => (
                <DbSkillPill
                  key={skill.id}
                  icon={skill.icon}
                  active={activeSkill === skill.id}
                  onClick={() => setActiveSkill(skill.id)}
                >
                  {skill.label[locale]}
                </DbSkillPill>
              ))}
            </div>

            <div
              className="db-composer-ring space-y-3 p-3.5"
              style={{
                borderRadius: "var(--db-radius-composer)",
                backgroundColor: "var(--db-bg-surface)",
                border: "1px solid var(--db-border)",
                boxShadow: "var(--db-shadow-composer)",
              }}
            >
              <div className="px-1 text-[13.5px]" style={{ color: "var(--db-ink-body)" }}>
                {DB_SKILLS.find((s) => s.id === activeSkill)?.placeholder[locale]}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  aria-pressed={voiceActive}
                  onClick={() => setVoiceActive((v) => !v)}
                  className="db-control inline-flex h-8 cursor-pointer items-center gap-2 px-3 text-[12.5px] font-medium"
                  style={{
                    borderRadius: "var(--db-radius-pill)",
                    backgroundColor: voiceActive
                      ? "var(--db-primary-soft)"
                      : "var(--db-bg-elevated)",
                    border: `1px solid ${voiceActive ? "var(--db-primary-border)" : "var(--db-border)"}`,
                    color: voiceActive ? "var(--db-primary-text)" : "var(--db-ink-secondary)",
                  }}
                >
                  <DbIcon icon={PhoneCall} size="xs" />
                  <span>{isZh ? "语音通话" : "Voice Call"}</span>
                  <DbVoiceWaveform active={voiceActive} />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isZh ? "添加附件" : "Add attachment"}
                    className="db-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                    style={{
                      borderRadius: "var(--db-radius-pill)",
                      color: "var(--db-ink-secondary)",
                    }}
                  >
                    <DbIcon icon={Paperclip} size="sm" />
                  </button>
                  <DbSendButton
                    streaming={streaming}
                    label={streaming ? (isZh ? "停止回复" : "Stop") : isZh ? "发送" : "Send"}
                    onClick={() => setStreaming((v) => !v)}
                  />
                </div>
              </div>
            </div>
          </DbCard>

          <DbCard elevated className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold" style={{ color: "var(--db-ink)" }}>
                {isZh ? "按钮变体与语音通话状态" : "Button Matrix & Voice State"}
              </h2>
              <DbBadge tone="neutral">12px CTA</DbBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <DbButton variant="ink" loading={loadingBtn} onClick={triggerLoading}>
                {isZh ? "登录豆包" : "Sign in"}
              </DbButton>
              <DbButton variant="primary">
                <DbIcon icon={Sparkles} size="xs" />
                {isZh ? "立即生成" : "Generate"}
              </DbButton>
              <DbButton variant="soft" pill>
                {isZh ? "新对话" : "New chat"}
              </DbButton>
              <DbButton variant="outline">{isZh ? "导出文档" : "Export"}</DbButton>
              <DbButton variant="ghost" size="sm">
                {isZh ? "换一批" : "Refresh"}
              </DbButton>
              <DbButton variant="danger" size="sm">
                {isZh ? "清空记录" : "Clear"}
              </DbButton>
              <DbButton variant="primary" disabled size="sm">
                {isZh ? "已禁用" : "Disabled"}
              </DbButton>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-3 p-3.5"
              style={{
                borderRadius: "var(--db-radius-md)",
                backgroundColor: "var(--db-primary-soft)",
                border: "1px solid var(--db-primary-border)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span style={{ color: "var(--db-primary-text)" }}>
                  <DoubaoOrbMark className="h-5 w-5" />
                </span>
                <div>
                  <div
                    className="text-[13px] font-medium"
                    style={{ color: "var(--db-primary-text)" }}
                  >
                    {voiceActive
                      ? isZh
                        ? "实时语音伴侣已开启 · 轻声回应中"
                        : "Live voice companion active"
                      : isZh
                        ? "点击右侧按钮唤醒声波"
                        : "Voice companion paused"}
                  </div>
                  <div className="text-[11.5px]" style={{ color: "var(--db-ink-secondary)" }}>
                    {isZh ? "支持随时打断与中英混说识别" : "Interrupt anytime · bilingual speech"}
                  </div>
                </div>
              </div>
              <span style={{ color: "var(--db-primary-text)" }}>
                <DbVoiceWaveform active={voiceActive} />
              </span>
            </div>
          </DbCard>
        </div>

        {/* 3. Inputs, Validation, Switch & Skeleton */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DbCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--db-ink)" }}>
              {isZh ? "12px 圆角表单与实时校验" : "12px Rounded Fields & Live Validation"}
            </h2>
            <DbTextField
              id="db-prim-phone"
              prefix="+86"
              value={phoneVal}
              onChange={(e) => setPhoneVal(e.target.value)}
              label={isZh ? "手机号登录输入框" : "Mobile Verification Input"}
              placeholder={isZh ? "请输入手机号" : "Enter phone number"}
              error={phoneError}
              suffix={
                <span
                  className="text-[12.5px] font-medium"
                  style={{ color: "var(--db-primary-text)" }}
                >
                  {isZh ? "获取验证码" : "Send code"}
                </span>
              }
            />
            <DbTextField
              id="db-prim-nick"
              value={nickVal}
              onChange={(e) => setNickVal(e.target.value)}
              label={isZh ? "自定义智能体名称" : "Custom Companion Name"}
              hint={isZh ? "将同步至桌面端与移动端侧边栏" : "Synced across desktop and mobile"}
              suffix={<DbIcon icon={Check} size="xs" className="opacity-70" />}
            />
          </DbCard>

          <DbCard elevated className="space-y-4">
            <h2 className="text-[14px] font-semibold" style={{ color: "var(--db-ink)" }}>
              {isZh ? "伴侣开关与流式骨架" : "Companion Switch & Streaming Skeleton"}
            </h2>
            <DbSwitch
              checked={voiceAutoRead}
              onChange={setVoiceAutoRead}
              label={isZh ? "对话完成后自动轻声朗读" : "Auto-read replies with warm voice"}
              description={
                isZh
                  ? "通勤或专注写作时开启，随时点击空格暂停播放"
                  : "Ideal for hands-free listening; tap space anytime to pause"
              }
            />
            <div
              className="space-y-2 border-t pt-3.5"
              style={{ borderColor: "var(--db-border)" }}
            >
              <div className="text-[12px]" style={{ color: "var(--db-ink-muted)" }}>
                {isZh ? "多模态内容生成占位" : "Multimodal reply loading placeholder"}
              </div>
              <DbSkeleton className="h-3.5 w-5/6" />
              <DbSkeleton className="h-3.5 w-3/4" />
              <DbSkeleton className="h-3.5 w-1/2" />
            </div>
          </DbCard>
        </div>
      </div>
    </div>
  );
}
