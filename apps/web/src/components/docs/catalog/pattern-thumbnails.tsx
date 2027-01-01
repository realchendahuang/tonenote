import type { Locale } from "@tonenote/core";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Copy,
  Eye,
  EyeOff,
  FileText,
  GitBranch,
  KeyRound,
  Lock,
  MessageSquare,
  PanelLeft,
  Paperclip,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  Square,
  Undo2,
  WifiOff,
  X,
} from "lucide-react";
import * as React from "react";
import { pickLocalized, useLocaleCopy } from "@/lib/i18n";
import { ArchitecturalOpticalBackdrop } from "../optical-demo-stage";
import { ALDER_BRAND, ALDER_MEMBERS, ALDER_TICKETS } from "./demo-universe";

/**
 * Pure-DOM, zero-heavy-dependency interactive thumbnails for all 47 Tone UI `/patterns`.
 * - Renders synchronously during SSG prerendering (zero skeleton flash, zero lazy chunk waterfalls).
 * - Consumes `--tone-*` tokens exclusively (100% reactive to Light/Dark & Theme Studio palettes).
 * - Fully localized via `components-meta` (`useLocaleCopy`) with readable `>= 12px` typography.
 * - Real local React state inside every card; parent stage renders outside the footer `<Link>`.
 * - Zero `SkelLine` wireframes, zero hardcoded hex/`rgb()`, zero `transition-all`, zero global hotkeys.
 */

const FRAME_CLS =
  "flex h-full w-full flex-col overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] text-start shadow-[var(--tone-shadow-xs)]";

const T12 = "text-[length:calc(12px*var(--tone-font-scale,1))]";
const T13 = "text-[length:calc(13px*var(--tone-font-scale,1))]";
const T14 = "text-[length:calc(14px*var(--tone-font-scale,1))]";
const T15 = "text-[length:calc(15px*var(--tone-font-scale,1))]";
const T16 = "text-[length:calc(16px*var(--tone-font-scale,1))]";
const T18 = "text-[length:calc(18px*var(--tone-font-scale,1))]";

const TR_COLORS =
  "transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";
const TR_BOX =
  "transition-[width,height,background-color,border-color,color,opacity,transform] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";

const GLASS_CARD_CLS = "tone-glass-media border";

const AUTH_FOOTER_RAIL = {
  en: "Terms · Privacy · SSO",
  zh: "服务条款 · 隐私政策 · SSO",
  "zh-tw": "服務條款 · 隱私政策 · SSO",
  ja: "利用規約 · プライバシー · SSO",
  ko: "이용약관 · 개인정보 · SSO",
  fr: "Conditions · Confidentialité · SSO",
  de: "AGB · Datenschutz · SSO",
  es: "Términos · Privacidad · SSO",
  pt: "Termos · Privacidade · SSO",
  ar: "الشروط · الخصوصية · SSO",
} as const;

const FONT_SIZE_LABEL = {
  en: "Base size",
  zh: "基础字号",
  "zh-tw": "基礎字號",
  ja: "基本サイズ",
  ko: "기본 글꼴",
  fr: "Taille de base",
  de: "Basisgröße",
  es: "Tamaño base",
  pt: "Tamanho base",
  ar: "حجم الخط",
} as const;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useTransientFlag(durationMs = 1400): [boolean, () => void] {
  const [active, setActive] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const trigger = React.useCallback(() => {
    setActive(true);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setActive(false);
      timerRef.current = null;
    }, durationMs);
  }, [durationMs]);

  return [active, trigger];
}

function isImeKey(e: React.KeyboardEvent): boolean {
  return e.nativeEvent.isComposing || e.keyCode === 229;
}

function ThumbTopBar({ label, trailing }: { label: React.ReactNode; trailing?: React.ReactNode }) {
  return (
    <div className="flex h-7 shrink-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 leading-tight">
      <span className={`min-w-0 truncate font-mono ${T12} text-[var(--tone-ink-muted)]`}>
        {label}
      </span>
      {trailing ? <div className="flex shrink-0 items-center gap-1.5">{trailing}</div> : null}
    </div>
  );
}

function StatusDot({ tone }: { tone: "success" | "accent" | "warning" | "danger" | "muted" }) {
  const color =
    tone === "success"
      ? "bg-[var(--tone-success)]"
      : tone === "accent"
        ? "bg-[var(--tone-accent)]"
        : tone === "warning"
          ? "bg-[var(--tone-warning)]"
          : tone === "danger"
            ? "bg-[var(--tone-danger)]"
            : "bg-[var(--tone-border-strong)]";
  return <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${color}`} />;
}

function SwitchMini({
  checked,
  label,
  onToggle,
}: {
  checked: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`tone-focus inline-flex h-5 w-8 shrink-0 items-center rounded-[var(--tone-radius-pill)] p-0.5 ${TR_COLORS} ${
        checked ? "justify-end bg-[var(--tone-primary)]" : "justify-start bg-[var(--tone-bg-muted)]"
      }`}
    >
      <span
        className={`size-3.5 rounded-full ${
          checked ? "bg-[var(--tone-ink-on-primary)]" : "bg-[var(--tone-bg-surface)]"
        }`}
      />
    </button>
  );
}

function SegmentedMini<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  fullWidth = false,
  className = "",
}: {
  items: ReadonlyArray<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  fullWidth?: boolean;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`${fullWidth ? "flex w-full" : "inline-flex shrink-0"} items-center gap-0.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] p-0.5 ${T12} ${className}`}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.id)}
            className={`tone-focus ${fullWidth ? "flex-1" : "shrink-0"} rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-center leading-tight whitespace-nowrap ${TR_COLORS} ${
              active
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/* ==========================================================================
 * 1. Full Pages (`pages`, 12 items — rendered in 2-col 16:10 wide showcase)
 * ========================================================================== */

function AuthGlassThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [step, setStep] = React.useState<"email" | "otp" | "done">("email");
  const [email, setEmail] = React.useState<string>(ALDER_MEMBERS[0].email);
  const [otp, setOtp] = React.useState("4829");
  const [composing, setComposing] = React.useState(false);

  return (
    <div
      className={`${FRAME_CLS} relative items-center justify-between bg-[var(--tone-bg-subtle)] px-3 pt-4 pb-2.5 sm:px-4 sm:pt-5 sm:pb-3`}
    >
      <div className="flex w-full max-w-[264px] flex-col gap-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border)] sm:max-w-[288px] sm:p-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
            >
              <svg viewBox="0 0 12 12" className="size-2.5 fill-current">
                <rect x="2" y="2.5" width="8" height="1.75" rx="0.5" />
                <rect x="5.1" y="4" width="1.8" height="5.5" rx="0.5" />
              </svg>
            </span>
            <span className={`${T12} font-medium text-[var(--tone-ink-muted)]`}>
              {ALDER_BRAND.en}
            </span>
          </div>
          <div
            className={`tone-tabular tabular-nums ${T14} leading-tight font-semibold tracking-tight text-[var(--tone-ink)]`}
          >
            {step === "done"
              ? t("已进入工作区", "Workspace ready")
              : step === "otp"
                ? t("输入 4 位验证码", "Enter 4-digit code")
                : t("登录工作区", "Sign in to workspace")}
          </div>
        </div>

        {step === "email" ? (
          <div className="flex flex-col gap-2">
            <input
              type="email"
              aria-label={t("工作邮箱", "Work email")}
              value={email}
              onCompositionStart={() => setComposing(true)}
              onCompositionEnd={() => setComposing(false)}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !composing && !isImeKey(e)) setStep("otp");
              }}
              className="tone-focus w-full truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 font-mono text-[16px] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-subtle)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
            />
            <button
              type="button"
              onClick={() => setStep("otp")}
              className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-3 py-1.5 text-center ${T12} font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] ${TR_COLORS}`}
            >
              {t("发送验证码", "Send code")}
            </button>
          </div>
        ) : step === "otp" ? (
          <div className="flex flex-col gap-2">
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              aria-label={t("验证码", "Verification code")}
              value={otp}
              onCompositionStart={() => setComposing(true)}
              onCompositionEnd={() => setComposing(false)}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !composing && !isImeKey(e) && otp.length === 4) {
                  setStep("done");
                }
              }}
              className="tone-focus tone-tabular w-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 text-center font-mono text-[16px] font-semibold tracking-[0.35em] text-[var(--tone-ink)] tabular-nums ring-1 ring-[var(--tone-border-subtle)] sm:text-[length:calc(14px*var(--tone-font-scale,1))]"
            />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStep("done")}
                className={`tone-focus flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-1.5 text-center ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
              >
                {t("验证", "Verify")}
              </button>
              <button
                type="button"
                onClick={() => setStep("email")}
                className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 ${T12} text-[var(--tone-ink-secondary)] ${TR_COLORS}`}
              >
                {t("返回", "Back")}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div
              className={`flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2.5 py-1.5 ${T12} font-medium text-[var(--tone-success-ink)]`}
            >
              <CheckCircle2 className="size-3.5 shrink-0" strokeWidth={1.75} />
              <span className="truncate">{email || ALDER_MEMBERS[0].email}</span>
            </div>
            <button
              type="button"
              onClick={() => setStep("email")}
              className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-center ${T12} font-medium text-[var(--tone-ink-secondary)] ${TR_COLORS}`}
            >
              {t("重新发送", "Reset")}
            </button>
          </div>
        )}
      </div>

      <div className={`truncate ${T12} leading-tight text-[var(--tone-ink-muted)]`}>
        {pickLocalized(locale, AUTH_FOOTER_RAIL)}
      </div>
    </div>
  );
}

function SettingsWorkspaceThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [tab, setTab] = React.useState<"profile" | "appearance" | "security" | "keys">(
    "appearance"
  );
  const [notify, setNotify] = React.useState(true);
  const [twoFactor, setTwoFactor] = React.useState(false);
  const [compact, setCompact] = React.useState(true);
  const [dirty, setDirty] = React.useState(false);
  const [saved, flashSaved] = useTransientFlag(1300);

  const nav = [
    { id: "profile" as const, label: t("个人资料", "Profile") },
    { id: "appearance" as const, label: t("外观偏好", "Appearance") },
    { id: "security" as const, label: t("安全策略", "Security") },
    { id: "keys" as const, label: t("API 密钥", "API Keys") },
  ];

  const markDirty = (fn: () => void) => {
    fn();
    setDirty(true);
  };

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar label={`settings.${ALDER_BRAND.domain}`} />
      <div className="flex min-h-0 flex-1">
        <div className="w-[33%] shrink-0 space-y-0.5 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2">
          {nav.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`tone-focus block w-full truncate rounded-[var(--tone-radius-sm)] px-2 py-1 text-start leading-tight ${T12} ${TR_COLORS} ${
                tab === item.id
                  ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2 bg-[var(--tone-bg-surface)] p-2.5 sm:p-3">
          <div className={`${T13} leading-tight font-semibold text-[var(--tone-ink)]`}>
            {nav.find((n) => n.id === tab)?.label}
          </div>
          {tab === "profile" ? (
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              <div className="flex items-center justify-between gap-2 py-1.5 leading-tight">
                <span className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                  {t("显示名称", "Name")}
                </span>
                <span className={`truncate ${T12} font-medium text-[var(--tone-ink)]`}>
                  {t(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 py-1.5 leading-tight">
                <span className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                  {t("桌面通知", "Alerts")}
                </span>
                <SwitchMini
                  checked={notify}
                  label={t("桌面通知", "Alerts")}
                  onToggle={() => markDirty(() => setNotify((v) => !v))}
                />
              </div>
            </div>
          ) : tab === "appearance" ? (
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              <div className="flex items-center justify-between gap-2 py-1.5 leading-tight">
                <span className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                  {pickLocalized(locale, FONT_SIZE_LABEL)}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="relative h-1 w-14 rounded-full bg-[var(--tone-bg-muted)]"
                  >
                    <span className="absolute inset-y-0 start-0 w-3/5 rounded-full bg-[var(--tone-primary)]" />
                  </span>
                  <span
                    className={`tone-tabular font-mono ${T12} font-medium text-[var(--tone-ink)] tabular-nums`}
                  >
                    14px
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 py-1.5 leading-tight">
                <span className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                  {t("紧凑侧栏", "Compact rail")}
                </span>
                <SwitchMini
                  checked={compact}
                  label={t("紧凑侧栏", "Compact rail")}
                  onToggle={() => markDirty(() => setCompact((v) => !v))}
                />
              </div>
              <div className="flex items-center justify-between gap-2 py-1.5 leading-tight">
                <span className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                  {t("桌面通知", "Alerts")}
                </span>
                <SwitchMini
                  checked={notify}
                  label={t("桌面通知", "Alerts")}
                  onToggle={() => markDirty(() => setNotify((v) => !v))}
                />
              </div>
            </div>
          ) : tab === "security" ? (
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              <div className="flex items-center justify-between gap-2 py-1.5 leading-tight">
                <span className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                  {t("双因素认证", "2FA")}
                </span>
                <SwitchMini
                  checked={twoFactor}
                  label={t("双因素认证", "2FA")}
                  onToggle={() => markDirty(() => setTwoFactor((v) => !v))}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5 font-mono leading-tight">
              <span className={`tone-tabular truncate ${T12} text-[var(--tone-ink)] tabular-nums`}>
                tn_live_9f2a••••
              </span>
              <span className={`${T12} text-[var(--tone-success-ink)]`}>{t("有效", "Live")}</span>
            </div>
          )}
          <div className="mt-auto flex items-center justify-end gap-2">
            {saved ? (
              <span className={`${T12} leading-tight font-medium text-[var(--tone-success-ink)]`}>
                {t("已保存", "Saved")}
              </span>
            ) : (
              <>
                {dirty ? (
                  <span className={`${T12} leading-tight text-[var(--tone-warning-ink)]`}>
                    {t("未保存", "Unsaved")}
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setDirty(false);
                    flashSaved();
                  }}
                  className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-1 leading-tight ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
                >
                  {t("保存变更", "Save")}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function AiWorkspaceThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [applied, setApplied] = React.useState(true);
  const [promptIdx, setPromptIdx] = React.useState(0);
  const prompts = [
    {
      q: t("优化文档索引分页查询", "Optimize doc index pagination"),
      note: t("改为游标索引后消除全表扫描", "Keyset index removes full table scan"),
    },
    {
      q: t("合并离线草稿冲突策略", "Merge offline conflict strategy"),
      note: t("按段级时间戳保留双方修改", "Keeps both edits via block timestamps"),
    },
  ];
  const current = prompts[promptIdx];

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("AI 协作台", "AI Workspace")}
        trailing={
          <span
            className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
          >
            HKG-01
          </span>
        }
      />
      <div className="grid min-h-0 flex-1 grid-cols-12 bg-[var(--tone-bg-surface)]">
        <div className="col-span-7 flex min-w-0 flex-col gap-2 border-e border-[var(--tone-border-subtle)] p-2.5 leading-tight">
          <div
            className={`ms-auto max-w-[92%] truncate rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 ${T12} text-[var(--tone-ink)]`}
          >
            {current.q}
          </div>
          <div className={`space-y-1 ${T12} text-[var(--tone-ink-secondary)]`}>
            <div
              className={`flex items-center gap-1 font-medium ${
                applied ? "text-[var(--tone-success-ink)]" : "text-[var(--tone-ink-secondary)]"
              }`}
            >
              <CheckCircle2 className="size-3.5 shrink-0" strokeWidth={1.5} />
              <span className="truncate">
                {applied
                  ? t("已应用索引补丁", "Patch applied")
                  : t("待应用索引补丁", "Patch ready")}
              </span>
            </div>
            <div className="line-clamp-2 text-[var(--tone-ink-muted)]">{current.note}</div>
          </div>
          <button
            type="button"
            onClick={() => setPromptIdx((i) => (i + 1) % prompts.length)}
            className={`tone-focus mt-auto flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-recessed)] px-2.5 py-1.5 ${T12} text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
          >
            <span className="truncate">{t("切换追问示例", "Cycle prompt")}</span>
            <Send className="size-3 shrink-0" strokeWidth={1.5} />
          </button>
        </div>
        <div
          className={`col-span-5 flex min-w-0 flex-col gap-1.5 bg-[var(--tone-bg-sidebar)] p-2.5 font-mono leading-tight ${T12}`}
        >
          <div className="truncate font-semibold text-[var(--tone-ink)]">query.sql</div>
          <div
            className={`tone-tabular truncate rounded-[var(--tone-radius-sm)] px-1.5 py-1 tabular-nums ${
              applied
                ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] line-through"
                : "bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
            }`}
          >
            - OFFSET 480
          </div>
          <div
            className={`tone-tabular truncate rounded-[var(--tone-radius-sm)] px-1.5 py-1 tabular-nums ${
              applied
                ? "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
                : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
            }`}
          >
            + WHERE id &lt; $1
          </div>
          <div className="mt-auto flex items-center justify-between gap-1">
            <span
              className={`tone-tabular font-semibold tabular-nums ${
                applied ? "text-[var(--tone-success-ink)]" : "text-[var(--tone-danger-ink)]"
              }`}
            >
              {applied ? "19 ms" : "84 ms"}
            </span>
            <button
              type="button"
              onClick={() => setApplied((v) => !v)}
              className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-sans font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-selected)] ${TR_COLORS}`}
            >
              {applied ? t("撤销", "Undo") : t("应用", "Apply")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsDashboardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [range, setRange] = React.useState<"24h" | "7d" | "30d">("24h");
  const [activeBar, setActiveBar] = React.useState<number>(5);

  const datasets = {
    "24h": {
      active: "1,482",
      uptime: "99.47%",
      p95: "37 ms",
      bars: [38, 64, 52, 82, 68, 94, 76, 88],
      lat: [44, 38, 41, 29, 34, 19, 28, 24],
    },
    "7d": {
      active: "1,610",
      uptime: "99.61%",
      p95: "31 ms",
      bars: [54, 72, 66, 90, 74, 86, 92, 78],
      lat: [39, 31, 35, 22, 29, 24, 21, 27],
    },
    "30d": {
      active: "1,846",
      uptime: "99.78%",
      p95: "26 ms",
      bars: [62, 58, 76, 84, 92, 79, 88, 96],
      lat: [33, 36, 28, 25, 20, 26, 22, 18],
    },
  } as const;
  const ds = datasets[range];

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("运行分析", "Analytics")}
        trailing={
          <SegmentedMini
            ariaLabel={t("时间范围", "Range")}
            value={range}
            onChange={setRange}
            className="tone-tabular tabular-nums"
            items={[
              { id: "24h", label: "24h" },
              { id: "7d", label: "7d" },
              { id: "30d", label: "30d" },
            ]}
          />
        }
      />
      <div className="flex min-h-0 flex-1 flex-col gap-2 bg-[var(--tone-bg-surface)] p-2.5 sm:p-3">
        <div className="grid grid-cols-3 gap-1.5">
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5 leading-tight">
            <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>
              {t("在线", "Active")}
            </div>
            <div
              className={`tone-tabular font-mono ${T13} font-semibold text-[var(--tone-ink)] tabular-nums`}
            >
              {ds.active}
            </div>
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5 leading-tight">
            <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>
              {t("可用率", "Uptime")}
            </div>
            <div
              className={`tone-tabular font-mono ${T13} font-semibold text-[var(--tone-success-ink)] tabular-nums`}
            >
              {ds.uptime}
            </div>
          </div>
          <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5 leading-tight">
            <div
              className={`tone-tabular truncate ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
            >
              P95
            </div>
            <div
              className={`tone-tabular font-mono ${T13} font-semibold text-[var(--tone-ink)] tabular-nums`}
            >
              {ds.p95}
            </div>
          </div>
        </div>
        <div className="relative min-h-[64px] flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]">
          <span
            aria-hidden="true"
            className={`tone-tabular pointer-events-none absolute start-2 top-1 font-mono ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
          >
            ms
          </span>
          <div className="absolute inset-0 flex items-end justify-around gap-1.5 px-3 pt-4 pb-2">
            {ds.bars.map((h, i) => {
              const selected = i === activeBar;
              return (
                <button
                  key={i}
                  type="button"
                  aria-label={`${t("时段", "Bucket")} ${i + 1}: ${ds.lat[i]} ms`}
                  onMouseEnter={() => setActiveBar(i)}
                  onFocus={() => setActiveBar(i)}
                  onClick={() => setActiveBar(i)}
                  className="tone-focus flex h-full flex-1 items-end justify-center rounded-[var(--tone-radius-sm)]"
                >
                  <span
                    style={{ height: `${h}%` }}
                    className={`w-2.5 rounded-t-[var(--tone-radius-sm)] sm:w-3.5 ${TR_BOX} ${
                      selected ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-ink)]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
        <div
          className={`flex items-center justify-between gap-2 px-0.5 font-mono leading-tight ${T12} text-[var(--tone-ink-muted)]`}
        >
          <span className="tone-tabular truncate tabular-nums">GET /v1/docs/handbook</span>
          <span className="tone-tabular shrink-0 text-[var(--tone-success-ink)] tabular-nums">
            200 · {ds.lat[activeBar]} ms
          </span>
        </div>
      </div>
    </div>
  );
}

function EditorialPortalThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [selected, setSelected] = React.useState<"start" | "api">("start");
  const cards = [
    {
      id: "start" as const,
      title: t("快速入门", "Quickstart"),
      meta: t("安装与空间", "Setup & space"),
      preview: t(
        "10 分钟完成工作区初始化与成员邀请。",
        "Initialize space and invite team in 10 min."
      ),
    },
    {
      id: "api" as const,
      title: t("接口索引", "API Index"),
      meta: "REST / WS",
      preview: t(
        "含修订记录、全文检索与权限校验端点。",
        "Covers revisions, search index, and RBAC."
      ),
    },
  ];
  const current = cards.find((c) => c.id === selected) ?? cards[0];

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={ALDER_BRAND.domain}
        trailing={
          <span
            className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
          >
            v{ALDER_BRAND.releaseVersion}
          </span>
        }
      />
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 bg-[var(--tone-bg-surface)] p-3 sm:p-3.5">
        <div className="space-y-1.5">
          <div
            className={`truncate ${T15} leading-tight font-semibold tracking-tight text-[var(--tone-ink)]`}
          >
            {t("构建清晰的团队文档与产品门户", "Calm docs & product portals")}
          </div>
          <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
            <span className="w-[54%] bg-[var(--tone-ink)]" />
            <span className="w-[28%] bg-[var(--tone-ink-muted)]" />
            <span className="w-[18%] bg-[var(--tone-border-strong)]" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {cards.map((card) => {
            const active = card.id === selected;
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(card.id)}
                className={`tone-focus flex flex-col gap-0.5 rounded-[var(--tone-radius-md)] p-2.5 text-start leading-tight ${TR_COLORS} ${
                  active
                    ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-primary)]"
                    : "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-muted)]"
                }`}
              >
                <div className={`truncate ${T13} font-semibold text-[var(--tone-ink)]`}>
                  {card.title}
                </div>
                <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>{card.meta}</div>
              </button>
            );
          })}
        </div>
        <div
          className={`tone-tabular truncate border-t border-[var(--tone-border-subtle)] pt-2 leading-tight tabular-nums ${T12} text-[var(--tone-ink-secondary)]`}
        >
          {current.preview}
        </div>
      </div>
    </div>
  );
}

function AgentStudioThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [pane, setPane] = React.useState<"preview" | "diff" | "code">("preview");
  const [done, setDone] = React.useState<boolean[]>([true, true, false]);
  const completed = done.filter(Boolean).length;
  const steps = [
    t("扫描依赖", "Scan deps"),
    t("生成预览", "Build preview"),
    t("回归校验", "Verify checks"),
  ];

  const toggleStep = (idx: number) => {
    setDone((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("智能体工作室", "Agent Studio")}
        trailing={
          <span
            className={`tone-tabular font-mono ${T12} text-[var(--tone-success-ink)] tabular-nums`}
          >
            {completed} / {steps.length}
          </span>
        }
      />
      <div className="grid min-h-0 flex-1 grid-cols-12 bg-[var(--tone-bg-surface)]">
        <div className="col-span-5 flex min-w-0 flex-col gap-1 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2">
          {steps.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-pressed={done[idx]}
              onClick={() => toggleStep(idx)}
              className={`tone-focus flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-1 text-start leading-tight ${T12} ${TR_COLORS} ${
                done[idx]
                  ? "font-medium text-[var(--tone-success-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-subtle)]"
              }`}
            >
              {done[idx] ? (
                <Check className="size-3.5 shrink-0" strokeWidth={1.75} />
              ) : (
                <Circle
                  className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                />
              )}
              <span className="truncate">{label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => setDone([true, true, false])}
            className={`tone-focus tone-tabular mt-auto flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-1 font-mono leading-tight tabular-nums ${T12} text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
          >
            <span>1.8s</span>
            <RotateCcw className="size-3 shrink-0" strokeWidth={1.5} />
          </button>
        </div>
        <div className="col-span-7 flex min-w-0 flex-col gap-2 p-2.5">
          <SegmentedMini
            ariaLabel={t("输出视图", "Output pane")}
            fullWidth
            value={pane}
            onChange={setPane}
            items={[
              { id: "preview", label: t("预览", "Preview") },
              { id: "diff", label: "Diff" },
              { id: "code", label: t("代码", "Code") },
            ]}
          />
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-2.5 leading-tight">
            {pane === "preview" ? (
              <>
                <div className={`flex items-center justify-between gap-1 ${T12}`}>
                  <span className="truncate font-semibold text-[var(--tone-ink)]">
                    {t("同步概览", "Sync Summary")}
                  </span>
                  <span className="tone-tabular shrink-0 font-mono font-medium text-[var(--tone-success-ink)] tabular-nums">
                    99.98%
                  </span>
                </div>
                <div
                  className={`tone-tabular line-clamp-2 ${T12} leading-tight text-[var(--tone-ink-secondary)] tabular-nums`}
                >
                  {t("148 个工作区延迟稳定在 19 ms。", "148 workspaces steady at 19 ms.")}
                </div>
                <div className="space-y-1" aria-hidden="true">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                    <div className="h-full w-[82%] rounded-full bg-[var(--tone-ink-muted)]" />
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                    <div className="h-full w-[24%] rounded-full bg-[var(--tone-ink)]" />
                  </div>
                </div>
                <div
                  className={`tone-tabular flex items-center justify-between font-mono leading-tight tabular-nums ${T12} text-[var(--tone-ink-muted)]`}
                >
                  <span>p95: 19 ms</span>
                  <span>{t("已就绪", "Ready")}</span>
                </div>
              </>
            ) : pane === "diff" ? (
              <div className={`tone-tabular space-y-1 font-mono leading-tight tabular-nums ${T12}`}>
                <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1.5 py-0.5 text-[var(--tone-danger-ink)]">
                  - retryDelay: 200
                </div>
                <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-0.5 text-[var(--tone-success-ink)]">
                  + retryDelay: 90
                </div>
              </div>
            ) : (
              <pre
                className={`tone-no-scrollbar tone-tabular overflow-x-auto font-mono ${T12} leading-tight text-[var(--tone-ink-secondary)] tabular-nums`}
              >
                {"export const p95 = 19;\nexport const ok = true;"}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function IssueWorkspaceThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [view, setView] = React.useState<"board" | "list" | "feed">("board");
  const issues = [
    {
      code: "TN-214",
      title: t("移动端键盘间距", "Keyboard inset fix"),
      owner: t("沈知遥", "Zhiyao"),
    },
    {
      code: "TN-219",
      title: t("离线重连防抖", "Reconnect debounce"),
      owner: t("林栖", "Lin Qi"),
    },
    {
      code: "TN-223",
      title: t("月度导出核对", "Export quota audit"),
      owner: t("陈砚", "Chen Yan"),
    },
    {
      code: "TN-226",
      title: t("目录权限继承", "Folder RBAC sync"),
      owner: t("朴美娜", "Mina"),
    },
  ];
  const [statuses, setStatuses] = React.useState<Record<string, "open" | "review" | "done">>({
    "TN-214": "review",
    "TN-219": "open",
    "TN-223": "done",
    "TN-226": "open",
  });

  const cycle = (code: string) => {
    setStatuses((prev) => ({
      ...prev,
      [code]: prev[code] === "open" ? "review" : prev[code] === "review" ? "done" : "open",
    }));
  };

  const statusMeta = (s: "open" | "review" | "done") =>
    s === "open"
      ? {
          label: t("待办", "Todo"),
          cls: "bg-[var(--tone-bg-muted)] text-[var(--tone-ink-secondary)]",
        }
      : s === "review"
        ? {
            label: t("进行中", "Active"),
            cls: "bg-[var(--tone-bg-selected)] text-[var(--tone-accent-ink)]",
          }
        : {
            label: t("已完成", "Done"),
            cls: "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
          };

  const activeCount = Object.values(statuses).filter((s) => s === "review").length;
  const doneCount = Object.values(statuses).filter((s) => s === "done").length;

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("研发工单", "Issue Tracker")}
        trailing={
          <SegmentedMini
            ariaLabel={t("视图", "View")}
            value={view}
            onChange={setView}
            items={[
              { id: "board", label: t("看板", "Board") },
              { id: "list", label: t("列表", "List") },
              { id: "feed", label: t("动态", "Feed") },
            ]}
          />
        }
      />
      {view === "list" ? (
        <div className="flex flex-1 flex-col justify-center divide-y divide-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-1.5">
          {issues.slice(0, 3).map((tk) => {
            const st = statusMeta(statuses[tk.code]);
            return (
              <div key={tk.code} className="flex items-center justify-between gap-2 py-2">
                <span className={`min-w-0 truncate ${T12} text-[var(--tone-ink)]`}>
                  <span className="tone-tabular me-1.5 font-mono text-[var(--tone-ink-muted)] tabular-nums">
                    {tk.code}
                  </span>
                  {tk.title}
                </span>
                <button
                  type="button"
                  onClick={() => cycle(tk.code)}
                  className={`tone-focus shrink-0 rounded-[var(--tone-radius-sm)] px-2 py-0.5 ${T12} font-medium ${st.cls} ${TR_COLORS}`}
                >
                  {st.label}
                </button>
              </div>
            );
          })}
        </div>
      ) : view === "feed" ? (
        <div
          className={`flex flex-1 flex-col justify-center gap-2 bg-[var(--tone-bg-surface)] p-3 ${T12}`}
        >
          <div className="flex items-center gap-2 text-[var(--tone-ink)]">
            <StatusDot tone="accent" />
            <span className="tone-tabular truncate tabular-nums">
              {t("沈知遥 更新了 TN-214 状态", "Shen Zhiyao updated TN-214")}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[var(--tone-ink-secondary)]">
            <StatusDot tone="success" />
            <span className="truncate">
              {t("林栖 合并了离线重连补丁", "Lin Qi merged reconnect patch")}
            </span>
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 bg-[var(--tone-bg-surface)] p-2.5">
          <div className="tone-no-scrollbar grid min-h-0 flex-1 grid-cols-3 items-start gap-2 overflow-y-auto">
            {(["open", "review", "done"] as const).map((col) => {
              const list = issues.filter((tk) => statuses[tk.code] === col);
              const meta = statusMeta(col);
              return (
                <div
                  key={col}
                  className="flex min-w-0 flex-col gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-1.5"
                >
                  <div
                    className={`flex items-center justify-between gap-1 px-0.5 leading-tight ${T12} font-semibold`}
                  >
                    <span className="truncate text-[var(--tone-ink-secondary)]">{meta.label}</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink-muted)] tabular-nums">
                      {list.length}
                    </span>
                  </div>
                  {list.map((tk) => (
                    <button
                      key={tk.code}
                      type="button"
                      onClick={() => cycle(tk.code)}
                      className={`tone-focus w-full space-y-0.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-1.5 text-start leading-tight shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-selected)] ${TR_COLORS}`}
                    >
                      <div
                        className={`tone-tabular font-mono ${T12} font-medium text-[var(--tone-ink)] tabular-nums`}
                      >
                        {tk.code}
                      </div>
                      <div className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>
                        {tk.title}
                      </div>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          <div
            className={`tone-tabular flex shrink-0 items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono leading-tight tabular-nums ${T12} text-[var(--tone-ink-muted)]`}
          >
            <span>{t("第 12 迭代", "Sprint 12")}</span>
            <span>
              {activeCount} {t("进行中", "active")} · {doneCount} {t("完成", "done")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function BillingTeamThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [tab, setTab] = React.useState<"plans" | "rbac" | "keys">("plans");
  const [plan, setPlan] = React.useState<"free" | "pro" | "team">("pro");
  const [memberEdit, setMemberEdit] = React.useState(true);
  const [keyLive, setKeyLive] = React.useState(true);

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("计费与团队", "Billing & Team")}
        trailing={
          <span className={`font-mono ${T12} font-medium text-[var(--tone-ink-secondary)]`}>
            {plan === "free"
              ? t("免费", "FREE")
              : plan === "pro"
                ? t("专业", "PRO")
                : t("团队", "TEAM")}
          </span>
        }
      />
      <div className="flex min-h-0 flex-1 flex-col gap-2 bg-[var(--tone-bg-surface)] p-2.5 sm:p-3">
        <SegmentedMini
          ariaLabel={t("团队管理分区", "Team section")}
          fullWidth
          value={tab}
          onChange={setTab}
          items={[
            { id: "plans", label: t("套餐", "Plans") },
            { id: "rbac", label: t("权限", "RBAC") },
            { id: "keys", label: t("密钥", "Keys") },
          ]}
        />
        {tab === "plans" ? (
          <div className="flex min-h-0 flex-1 flex-col justify-between gap-2">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  {
                    id: "free",
                    name: t("免费", "Free"),
                    seats: t("3 席位", "3 seats"),
                    price: "$0",
                  },
                  {
                    id: "pro",
                    name: t("专业", "Pro"),
                    seats: t("12 席位", "12 seats"),
                    price: "$29",
                  },
                  {
                    id: "team",
                    name: t("团队", "Team"),
                    seats: t("不限席位", "Unlimited"),
                    price: "$99",
                  },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={plan === p.id}
                  onClick={() => setPlan(p.id)}
                  className={`tone-focus flex flex-col gap-0.5 rounded-[var(--tone-radius-md)] p-2 text-start leading-tight ${TR_COLORS} ${
                    plan === p.id
                      ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-primary)]"
                      : "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-muted)]"
                  }`}
                >
                  <span className={`${T12} font-medium text-[var(--tone-ink-secondary)]`}>
                    {p.name}
                  </span>
                  <span
                    className={`tone-tabular font-mono ${T14} font-semibold text-[var(--tone-ink)] tabular-nums`}
                  >
                    {p.price}
                  </span>
                  <span
                    className={`tone-tabular truncate ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
                  >
                    {p.seats}
                  </span>
                </button>
              ))}
            </div>
            <div className="space-y-1.5">
              <div
                aria-hidden="true"
                className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]"
              >
                <span className="w-[56%] bg-[var(--tone-ink)]" />
                <span className="w-[24%] bg-[var(--tone-ink-muted)]" />
              </div>
              <div
                className={`tone-tabular flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 leading-tight tabular-nums ${T12}`}
              >
                <span className="truncate text-[var(--tone-ink-secondary)]">
                  {t("下次账单 · 1 月 1 日", "Next invoice · Jan 1")}
                </span>
                <span className="shrink-0 text-[var(--tone-success-ink)]">
                  {t("已结清", "Paid")}
                </span>
              </div>
            </div>
          </div>
        ) : tab === "rbac" ? (
          <div className={`flex flex-1 flex-col justify-center gap-1.5 leading-tight ${T12}`}>
            <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
              <span className="flex items-center gap-1.5 text-[var(--tone-ink)]">
                <Lock className="size-3 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
                {t("所有者 · 计费", "Owner · Billing")}
              </span>
              <span className="text-[var(--tone-ink-muted)]">{t("锁定", "Locked")}</span>
            </div>
            <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
              <span className="text-[var(--tone-ink)]">{t("成员 · 编辑", "Member · Edit")}</span>
              <SwitchMini
                checked={memberEdit}
                label={t("成员编辑权限", "Member edit access")}
                onToggle={() => setMemberEdit((v) => !v)}
              />
            </div>
          </div>
        ) : (
          <div
            className={`flex flex-1 flex-col justify-center gap-1.5 font-mono leading-tight ${T12}`}
          >
            <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
              <div className="min-w-0">
                <div className="font-sans font-medium text-[var(--tone-ink)]">
                  {t("同步构建", "Sync CI")}
                </div>
                <div className="tone-tabular truncate text-[var(--tone-ink-muted)] tabular-nums">
                  tn_live_9f2a••••
                </div>
              </div>
              <SwitchMini
                checked={keyLive}
                label={t("启用密钥", "Toggle key")}
                onToggle={() => setKeyLive((v) => !v)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function OnboardingWizardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [step, setStep] = React.useState<0 | 1 | 2>(1);
  const [template, setTemplate] = React.useState<"docs" | "wiki">("docs");
  const [domain, setDomain] = React.useState<string>(ALDER_BRAND.subdomain);
  const [composing, setComposing] = React.useState(false);

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("初始化向导", "Workspace Setup")}
        trailing={
          <span
            className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
          >
            {step + 1} / 3
          </span>
        }
      />
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5 bg-[var(--tone-bg-surface)] p-3 sm:p-3.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-[var(--tone-radius-pill)] ${TR_COLORS} ${
                i <= step ? "bg-[var(--tone-primary)]" : "bg-[var(--tone-bg-muted)]"
              }`}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <div className={`${T14} font-semibold text-[var(--tone-ink)]`}>
              {step === 0
                ? t("命名你的空间", "Name your workspace")
                : step === 1
                  ? t("选择初始模板", "Choose a template")
                  : t("准备就绪", "Ready to launch")}
            </div>
            <span className={`font-mono ${T12} text-[var(--tone-ink-muted)]`}>HKG · SIN · NRT</span>
          </div>

          {step === 0 ? (
            <input
              type="text"
              aria-label={t("子域名", "Subdomain")}
              value={domain}
              onCompositionStart={() => setComposing(true)}
              onCompositionEnd={() => setComposing(false)}
              onChange={(e) => setDomain(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !composing && !isImeKey(e)) setStep(1);
              }}
              className="tone-focus w-full truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 font-mono text-[16px] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
            />
          ) : step === 1 ? (
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "docs", label: t("团队文档", "Team docs") },
                  { id: "wiki", label: t("研发知识库", "Engineering wiki") },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={template === item.id}
                  onClick={() => setTemplate(item.id)}
                  className={`tone-focus truncate rounded-[var(--tone-radius-sm)] px-2.5 py-2 ${T12} ${TR_COLORS} ${
                    template === item.id
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)] ring-1 ring-[var(--tone-primary)]"
                      : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : (
            <div
              className={`flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2.5 py-1.5 ${T12} text-[var(--tone-success-ink)]`}
            >
              <CheckCircle2 className="size-3.5 shrink-0" strokeWidth={1.75} />
              <span className="truncate font-mono">
                {domain || ALDER_BRAND.subdomain}.{ALDER_BRAND.domain}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => (s > 0 ? ((s - 1) as 0 | 1 | 2) : 0))}
            className={`tone-focus rounded-[var(--tone-radius-sm)] px-2 py-1 ${T12} text-[var(--tone-ink-secondary)] disabled:opacity-40 ${TR_COLORS}`}
          >
            {t("上一步", "Back")}
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 0))}
            className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-3 py-1 ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
          >
            {step === 2 ? t("重走一次", "Restart") : t("继续", "Continue")}
          </button>
        </div>
      </div>
    </div>
  );
}

function KnowledgeDocsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [pageIdx, setPageIdx] = React.useState(1);
  const [anchorIdx, setAnchorIdx] = React.useState(0);

  const pages = [
    {
      nav: t("概览", "Overview"),
      title: t("空间与文档模型", "Space & Doc Model"),
      body: t(
        "每个工作区包含独立目录树、修订流与权限策略。",
        "Each space ships its own tree, history, and RBAC."
      ),
      callout: t("默认启用本地草稿缓存", "Local draft cache enabled by default"),
      toc: [t("目录结构", "Tree"), t("修订历史", "History"), t("导出", "Export")],
    },
    {
      nav: t("同步协议", "Sync Spec"),
      title: t("同步与冲突合并", "Sync & Merge Spec"),
      body: t(
        "基于增量操作日志在弱网环境下保持文档一致。",
        "Operation logs keep docs consistent on flaky links."
      ),
      callout: t("离线编辑自动合并版本", "Auto-merges offline edits"),
      toc: [t("原理", "Protocol"), t("重试", "Retry"), t("错误码", "Errors")],
    },
    {
      nav: t("权限模型", "Access"),
      title: t("角色与外链控制", "Roles & Sharing"),
      body: t(
        "按目录继承只读、编辑与审批角色，避免逐页授权。",
        "Inherit view, edit, and approve roles per folder."
      ),
      callout: t("外链支持到期自动失效", "Share links expire automatically"),
      toc: [t("角色", "Roles"), t("外链", "Links"), t("审计", "Audit")],
    },
  ];
  const page = pages[pageIdx];

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={`handbook.${ALDER_BRAND.domain}`}
        trailing={
          <span
            className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-muted)] tabular-nums`}
          >
            RFC-042
          </span>
        }
      />
      <div className="grid min-h-0 flex-1 grid-cols-12 bg-[var(--tone-bg-surface)]">
        <div className="col-span-4 flex flex-col gap-1 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2 sm:col-span-3">
          {pages.map((p, idx) => (
            <button
              key={p.nav}
              type="button"
              aria-pressed={idx === pageIdx}
              onClick={() => {
                setPageIdx(idx);
                setAnchorIdx(0);
              }}
              className={`tone-focus truncate rounded-[var(--tone-radius-sm)] px-1.5 py-1 text-start ${T12} ${TR_COLORS} ${
                idx === pageIdx
                  ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {p.nav}
            </button>
          ))}
        </div>
        <div className="col-span-8 flex min-w-0 flex-col gap-2 p-3 sm:col-span-6">
          <div className={`truncate ${T13} font-semibold text-[var(--tone-ink)]`}>{page.title}</div>
          <div className={`line-clamp-3 ${T12} leading-snug text-[var(--tone-ink-secondary)]`}>
            {page.body}
          </div>
          <div
            className={`mt-auto truncate rounded-e-[var(--tone-radius-sm)] border-s-2 border-[var(--tone-primary)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 ${T12} text-[var(--tone-ink-secondary)]`}
          >
            {page.callout}
          </div>
        </div>
        <div
          className={`hidden flex-col gap-1 border-s border-[var(--tone-border-subtle)] p-2 sm:col-span-3 sm:flex ${T12}`}
        >
          <div className="px-1 font-medium text-[var(--tone-ink-muted)]">
            {t("目录", "On page")}
          </div>
          {page.toc.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-pressed={idx === anchorIdx}
              onClick={() => setAnchorIdx(idx)}
              className={`tone-focus truncate rounded-[var(--tone-radius-sm)] px-1 py-0.5 text-start ${TR_COLORS} ${
                idx === anchorIdx
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function AppShellThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [route, setRoute] = React.useState<"home" | "docs" | "settings">("docs");
  const nav = [
    {
      id: "home" as const,
      label: t("工作台", "Home"),
      desc: t("今日待审 3 篇文档", "3 docs awaiting review"),
    },
    {
      id: "docs" as const,
      label: t("文档", "Docs"),
      desc: t("最近编辑：同步协议 v3.4", "Recent: Sync Spec v3.4"),
    },
    {
      id: "settings" as const,
      label: t("设置", "Settings"),
      desc: t("空间域名与成员策略", "Domain and member policies"),
    },
  ];
  const current = nav.find((n) => n.id === route) ?? nav[0];

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={`${ALDER_BRAND.domain}/${route}`}
        trailing={
          <button
            type="button"
            aria-label={t("折叠侧栏", "Toggle sidebar")}
            aria-pressed={sidebarOpen}
            onClick={() => setSidebarOpen((v) => !v)}
            className={`tone-focus inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
          >
            <PanelLeft className="size-3.5" strokeWidth={1.5} />
          </button>
        }
      />
      <div className="flex min-h-0 flex-1">
        {sidebarOpen ? (
          <nav
            aria-label={t("主导航", "Main nav")}
            className="w-[34%] shrink-0 space-y-1 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2 sm:w-[28%]"
          >
            {nav.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={route === item.id}
                onClick={() => setRoute(item.id)}
                className={`tone-focus block w-full truncate rounded-[var(--tone-radius-sm)] px-2 py-1 text-start ${T12} ${TR_COLORS} ${
                  route === item.id
                    ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className={`${T14} font-semibold text-[var(--tone-ink)]`}>{current.label}</span>
            {!sidebarOpen ? (
              <SegmentedMini
                ariaLabel={t("视图", "Route")}
                value={route}
                onChange={setRoute}
                items={nav.map((n) => ({ id: n.id, label: n.label }))}
              />
            ) : null}
          </div>
          <div
            className={`rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 ${T12} text-[var(--tone-ink-secondary)]`}
          >
            {current.desc}
          </div>
          <div
            className={`flex items-center justify-between font-mono ${T12} text-[var(--tone-ink-muted)]`}
          >
            <span>
              {sidebarOpen ? t("侧栏展开", "Sidebar open") : t("侧栏收起", "Sidebar collapsed")}
            </span>
            <span>{ALDER_BRAND.region}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusViewThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [kind, setKind] = React.useState<"404" | "500" | "offline">("404");
  const [retried, flashRetried] = useTransientFlag(1300);

  const meta =
    kind === "404"
      ? {
          code: "404",
          title: t("找不到该文档", "Document not found"),
          hint: t("链接可能已移动或已归档", "The link may have moved or been archived"),
          tone: "warning" as const,
        }
      : kind === "500"
        ? {
            code: "500",
            title: t("同步服务暂时不可用", "Sync service unavailable"),
            hint: `req_${ALDER_BRAND.commitHash}`,
            tone: "danger" as const,
          }
        : {
            code: t("离线", "Offline"),
            title: t("当前处于离线状态", "You are offline"),
            hint: t("本地草稿将在重连后自动合并", "Local drafts merge on reconnect"),
            tone: "muted" as const,
          };

  return (
    <div className={FRAME_CLS}>
      <ThumbTopBar
        label={t("状态页", "Status View")}
        trailing={
          <SegmentedMini
            ariaLabel={t("状态类型", "Status kind")}
            value={kind}
            onChange={setKind}
            items={[
              { id: "404", label: "404" },
              { id: "500", label: "500" },
              { id: "offline", label: t("离线", "Offline") },
            ]}
          />
        }
      />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1 p-2 text-center leading-tight">
        <div className="flex items-center gap-1.5 font-mono text-[var(--tone-ink)]">
          {kind === "offline" ? (
            <WifiOff className="size-4 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
          ) : (
            <StatusDot tone={meta.tone} />
          )}
          <span className={`${T16} tone-tabular leading-tight font-semibold`}>{meta.code}</span>
        </div>
        <div className={`${T13} leading-tight font-semibold text-[var(--tone-ink)]`}>
          {meta.title}
        </div>
        <div
          className={`max-w-full truncate font-mono leading-tight ${T12} text-[var(--tone-ink-muted)]`}
        >
          {meta.hint}
        </div>
        <button
          type="button"
          onClick={flashRetried}
          className={`tone-focus mt-0.5 inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-3 py-1 leading-tight ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
        >
          <RotateCcw className="size-3" strokeWidth={1.75} />
          {retried ? t("正在重连…", "Retrying…") : t("重试", "Retry")}
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 2. Workflows (`workflows`, 14 items — rendered in 2/3-col 16:10 grid)
 * ========================================================================== */

function PropertyInspectorThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [savedState, setSavedState] = React.useState({
    healthy: true,
    fastTimeout: false,
    region: "cn-east-1" as "cn-east-1" | "jp-east-1",
  });
  const [healthy, setHealthy] = React.useState(true);
  const [fastTimeout, setFastTimeout] = React.useState(false);
  const [region, setRegion] = React.useState<"cn-east-1" | "jp-east-1">("cn-east-1");
  const [saved, flashSaved] = useTransientFlag(1300);
  const dirty =
    healthy !== savedState.healthy ||
    fastTimeout !== savedState.fastTimeout ||
    region !== savedState.region;

  return (
    <div className={`${FRAME_CLS} gap-1.5 p-2.5 leading-tight`}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-1.5">
        <span className={`truncate font-mono ${T12} font-semibold text-[var(--tone-ink)]`}>
          docs-sync
        </span>
        {dirty ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setHealthy(savedState.healthy);
                setFastTimeout(savedState.fastTimeout);
                setRegion(savedState.region);
              }}
              className={`tone-focus rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 ${T12} text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
            >
              {t("重置", "Reset")}
            </button>
            <button
              type="button"
              onClick={() => {
                setSavedState({ healthy, fastTimeout, region });
                flashSaved();
              }}
              className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-1.5 py-0.5 ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
            >
              {t("保存", "Save")}
            </button>
          </div>
        ) : saved ? (
          <span className={`${T12} font-medium text-[var(--tone-success-ink)]`}>
            {t("已保存", "Saved")}
          </span>
        ) : null}
      </div>
      <div
        className={`flex flex-1 flex-col justify-center divide-y divide-[var(--tone-border-subtle)] ${T12}`}
      >
        <button
          type="button"
          onClick={() => setHealthy((v) => !v)}
          className={`tone-focus flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-1.5 hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
        >
          <span className="text-[var(--tone-ink-muted)]">{t("状态", "Status")}</span>
          <span
            className={`flex items-center gap-1.5 font-mono ${
              healthy ? "text-[var(--tone-success-ink)]" : "text-[var(--tone-warning-ink)]"
            }`}
          >
            <StatusDot tone={healthy ? "success" : "warning"} />
            {healthy ? t("正常", "Healthy") : t("降级", "Degraded")}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setFastTimeout((v) => !v)}
          className={`tone-focus flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-1.5 hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
        >
          <span className="text-[var(--tone-ink-muted)]">{t("超时", "Timeout")}</span>
          <span className="tone-tabular font-mono text-[var(--tone-ink)]">
            {fastTimeout ? "600 ms" : "1,200 ms"}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setRegion((r) => (r === "cn-east-1" ? "jp-east-1" : "cn-east-1"))}
          className={`tone-focus flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-1.5 hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
        >
          <span className="text-[var(--tone-ink-muted)]">{t("区域", "Region")}</span>
          <span className="font-mono text-[var(--tone-ink)]">{region}</span>
        </button>
      </div>
    </div>
  );
}

function MasterDetailThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [idx, setIdx] = React.useState(0);
  const active = ALDER_TICKETS[idx];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "j") {
      e.preventDefault();
      setIdx((i) => (i + 1) % ALDER_TICKETS.length);
    } else if (e.key === "ArrowUp" || e.key === "k") {
      e.preventDefault();
      setIdx((i) => (i - 1 + ALDER_TICKETS.length) % ALDER_TICKETS.length);
    }
  };

  return (
    <div className={`${FRAME_CLS} flex-row`} onKeyDown={handleKeyDown}>
      <div
        role="listbox"
        aria-label={t("工单列表", "Tickets")}
        className="flex w-[36%] shrink-0 flex-col justify-center gap-1 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-2"
      >
        {ALDER_TICKETS.map((tk, i) => (
          <button
            key={tk.code}
            type="button"
            role="option"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            className={`tone-focus w-full truncate rounded-[var(--tone-radius-sm)] px-2 py-1 text-start font-mono leading-tight ${T12} ${TR_COLORS} ${
              i === idx
                ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {tk.code}
          </button>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-2.5 leading-tight">
        <div className={`truncate ${T13} font-semibold text-[var(--tone-ink)]`}>
          {t(active.titleZh, active.titleEn)}
        </div>
        <div className={`line-clamp-2 ${T12} leading-snug text-[var(--tone-ink-secondary)]`}>
          {t(active.summaryZh, active.summaryEn)}
        </div>
        <div className={`mt-0.5 truncate font-mono ${T12} text-[var(--tone-ink-muted)]`}>
          {active.scope}
        </div>
      </div>
    </div>
  );
}

function NotificationCenterThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [readIds, setReadIds] = React.useState<Set<string>>(() => new Set(["n3"]));
  const items = [
    { id: "n1", title: t("林栖提到了你", "Lin Qi mentioned you"), time: t("2 分钟", "2m") },
    { id: "n2", title: t("同步规范待审阅", "Sync spec awaiting review"), time: t("8 分钟", "8m") },
    { id: "n3", title: t("部署检查已通过", "Deploy checks passed"), time: t("14 分钟", "14m") },
  ];
  const unreadCount = items.filter((it) => !readIds.has(it.id)).length;

  const markRead = (id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <div className={`${FRAME_CLS} p-2.5 sm:p-3`}>
      <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-1.5">
        <span className={`flex items-center gap-1.5 ${T13} font-semibold text-[var(--tone-ink)]`}>
          <Bell className="size-3.5 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
          {t("通知", "Inbox")}
          <span
            className={`tone-tabular inline-flex h-4 min-w-4 items-center justify-center rounded-[var(--tone-radius-pill)] px-1 font-mono ${T12} font-medium ${
              unreadCount > 0
                ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "bg-[var(--tone-bg-muted)] text-[var(--tone-ink-muted)]"
            }`}
          >
            {unreadCount}
          </span>
        </span>
        <button
          type="button"
          onClick={() =>
            setReadIds(unreadCount > 0 ? new Set(items.map((i) => i.id)) : new Set(["n3"]))
          }
          className={`tone-focus rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 ${T12} text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
        >
          {unreadCount > 0 ? t("全部已读", "Mark all") : t("重置", "Reset")}
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1">
        {items.map((item) => {
          const unread = !readIds.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => markRead(item.id)}
              className={`tone-focus flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start ${TR_COLORS} ${
                unread
                  ? "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-selected)]"
                  : "opacity-75 hover:opacity-100"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <StatusDot tone={unread ? "accent" : "muted"} />
                <span
                  className={`truncate ${T12} ${
                    unread
                      ? "font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)]"
                  }`}
                >
                  {item.title}
                </span>
              </span>
              <span className={`shrink-0 font-mono ${T12} text-[var(--tone-ink-muted)]`}>
                {item.time}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ActivityFeedThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [scope, setScope] = React.useState<"today" | "all">("today");
  const [expanded, setExpanded] = React.useState(true);

  return (
    <div className={`${FRAME_CLS} justify-between gap-1.5 p-2.5 leading-tight`}>
      <div className="flex items-center justify-between gap-2">
        <span className={`${T12} font-semibold text-[var(--tone-ink)]`}>
          {t("变更动态", "Activity")}
        </span>
        <SegmentedMini
          ariaLabel={t("动态范围", "Feed scope")}
          value={scope}
          onChange={setScope}
          items={[
            { id: "today", label: t("今天", "Today") },
            { id: "all", label: t("全部", "All") },
          ]}
        />
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className={`tone-focus flex flex-col gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-2 text-start leading-tight hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
      >
        <div className={`flex w-full items-center justify-between gap-2 ${T12}`}>
          <span className="truncate font-semibold text-[var(--tone-ink)]">
            {t(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en)}
          </span>
          <span className="shrink-0 font-mono text-[var(--tone-ink-muted)]">09:14</span>
        </div>
        <div className={`flex items-center gap-1.5 font-mono leading-tight ${T12}`}>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1.5 py-0.5 text-[var(--tone-danger-ink)] line-through">
            84 ms
          </span>
          <span className="text-[var(--tone-ink-muted)]">→</span>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-0.5 text-[var(--tone-success-ink)]">
            29 ms
          </span>
        </div>
        {expanded ? (
          <div className={`truncate font-mono leading-tight ${T12} text-[var(--tone-ink-muted)]`}>
            {ALDER_BRAND.commitHash} · v{ALDER_BRAND.releaseVersion}
          </div>
        ) : null}
      </button>
      {scope === "all" ? (
        <div className={`truncate leading-tight ${T12} text-[var(--tone-ink-muted)]`}>
          {t("昨天 · 陈砚归档了移动端草稿", "Yesterday · Chen Yan archived draft")}
        </div>
      ) : (
        <div className={`truncate leading-tight ${T12} text-[var(--tone-ink-muted)]`}>
          {t("点击记录展开提交详情", "Click entry to toggle commit")}
        </div>
      )}
    </div>
  );
}

function KanbanBoardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [cols, setCols] = React.useState<Record<string, "todo" | "doing" | "done">>({
    "TN-214": "doing",
    "TN-219": "todo",
    "TN-223": "done",
    "TN-226": "todo",
  });
  const tasks = [
    { code: "TN-214", label: t("键盘间距", "Inset") },
    { code: "TN-219", label: t("离线防抖", "Retry") },
    { code: "TN-223", label: t("导出核对", "Quota") },
    { code: "TN-226", label: t("权限继承", "RBAC") },
  ];

  const advance = (code: string) => {
    setCols((prev) => ({
      ...prev,
      [code]: prev[code] === "todo" ? "doing" : prev[code] === "doing" ? "done" : "todo",
    }));
  };

  const columns = [
    { id: "todo" as const, name: t("待办", "Todo") },
    { id: "doing" as const, name: t("进行中", "Doing") },
    { id: "done" as const, name: t("完成", "Done") },
  ];

  return (
    <div className={`${FRAME_CLS} grid grid-cols-3 gap-1.5 p-2 leading-tight`}>
      {columns.map((col) => {
        const list = tasks.filter((item) => cols[item.code] === col.id);
        return (
          <div
            key={col.id}
            className="flex min-w-0 flex-col gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-1.5"
          >
            <div
              className={`flex items-center justify-between gap-1 px-0.5 leading-tight ${T12} font-semibold`}
            >
              <span className="truncate text-[var(--tone-ink-secondary)]">{col.name}</span>
              <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                {list.length}
              </span>
            </div>
            {list.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => advance(item.code)}
                className={`tone-focus w-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-1.5 py-1 text-start leading-tight shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-selected)] ${TR_COLORS}`}
              >
                <div className={`truncate font-mono ${T12} font-medium text-[var(--tone-ink)]`}>
                  {item.code}
                </div>
                <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>{item.label}</div>
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function PermissionMatrixThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [grants, setGrants] = React.useState([
    { id: "deploy", perm: t("发布", "Deploy"), admin: true, member: false, lockedAdmin: false },
    { id: "edit", perm: t("编辑", "Edit"), admin: true, member: true, lockedAdmin: false },
    { id: "billing", perm: t("计费", "Billing"), admin: true, member: false, lockedAdmin: true },
  ]);

  const toggle = (id: string, role: "admin" | "member") => {
    setGrants((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (role === "admin" && row.lockedAdmin) return row;
        return { ...row, [role]: !row[role] };
      })
    );
  };

  return (
    <div className={`${FRAME_CLS} justify-center p-3 ${T12}`}>
      <div className="grid grid-cols-3 gap-2 border-b border-[var(--tone-border-subtle)] pb-1.5 text-[var(--tone-ink-muted)]">
        <span className="truncate">{t("权限", "Scope")}</span>
        <span className="text-center">{t("管理", "Admin")}</span>
        <span className="text-center">{t("成员", "Member")}</span>
      </div>
      <div className="divide-y divide-[var(--tone-border-subtle)]">
        {grants.map((r) => (
          <div key={r.id} className="grid grid-cols-3 items-center gap-2 py-1.5">
            <span className="truncate font-medium text-[var(--tone-ink)]">{r.perm}</span>
            <button
              type="button"
              disabled={r.lockedAdmin}
              aria-label={`${r.perm} ${t("管理", "Admin")}`}
              aria-pressed={r.admin}
              onClick={() => toggle(r.id, "admin")}
              className={`tone-focus mx-auto inline-flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-subtle)] disabled:cursor-default ${TR_COLORS}`}
            >
              {r.lockedAdmin ? (
                <Lock className="size-3.5 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
              ) : r.admin ? (
                <Check className="size-3.5 text-[var(--tone-success-ink)]" strokeWidth={2} />
              ) : (
                <span className="text-[var(--tone-ink-muted)]">—</span>
              )}
            </button>
            <button
              type="button"
              aria-label={`${r.perm} ${t("成员", "Member")}`}
              aria-pressed={r.member}
              onClick={() => toggle(r.id, "member")}
              className={`tone-focus mx-auto inline-flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
            >
              {r.member ? (
                <Check className="size-3.5 text-[var(--tone-success-ink)]" strokeWidth={2} />
              ) : (
                <span className="text-[var(--tone-ink-muted)]">—</span>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ApiKeyListThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [keys, setKeys] = React.useState([
    {
      id: "ci",
      name: t("同步构建", "Sync CI"),
      masked: "tn_live_9f2a••••",
      full: "tn_live_9f2a_k8c1",
      active: true,
    },
    {
      id: "dev",
      name: t("本地调试", "Local dev"),
      masked: "tn_test_3c18••••",
      full: "tn_test_3c18_m4p0",
      active: false,
    },
  ]);
  const [revealed, setRevealed] = React.useState<string | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const copyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const flashCopy = (id: string) => {
    setCopiedId(id);
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopiedId(null);
      copyTimerRef.current = null;
    }, 1300);
  };

  const toggleActive = (id: string) => {
    setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, active: !k.active } : k)));
  };

  return (
    <div className={`${FRAME_CLS} justify-center gap-2 p-2.5 sm:p-3`}>
      {keys.map((k) => {
        const show = revealed === k.id;
        return (
          <div
            key={k.id}
            className="space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2"
          >
            <div className={`flex items-center justify-between gap-2 ${T12}`}>
              <span className="flex min-w-0 items-center gap-1.5 font-medium text-[var(--tone-ink)]">
                <KeyRound
                  className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                />
                <span className="truncate">{k.name}</span>
              </span>
              <button
                type="button"
                aria-pressed={k.active}
                onClick={() => toggleActive(k.id)}
                className={`tone-focus inline-flex shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-1.5 py-0.5 font-mono ${TR_COLORS} ${
                  k.active
                    ? "text-[var(--tone-success-ink)] hover:bg-[var(--tone-success-soft)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-muted)]"
                }`}
              >
                <StatusDot tone={k.active ? "success" : "muted"} />
                {k.active ? t("启用", "Active") : t("已停用", "Revoked")}
              </button>
            </div>
            <div className={`flex items-center justify-between gap-2 font-mono ${T12}`}>
              <span className="truncate text-[var(--tone-ink-muted)]">
                {show ? k.full : k.masked}
              </span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  aria-label={show ? t("隐藏密钥", "Hide key") : t("显示密钥", "Reveal key")}
                  onClick={() => setRevealed(show ? null : k.id)}
                  className={`tone-focus inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
                >
                  {show ? <EyeOff className="size-3" /> : <Eye className="size-3" />}
                </button>
                <button
                  type="button"
                  aria-label={t("复制密钥", "Copy key")}
                  onClick={() => flashCopy(k.id)}
                  className={`tone-focus inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
                >
                  {copiedId === k.id ? (
                    <Check className="size-3 text-[var(--tone-success-ink)]" />
                  ) : (
                    <Copy className="size-3" />
                  )}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PricingTableThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");
  const [selected, setSelected] = React.useState<"free" | "pro" | "team">("pro");
  const tiers = [
    {
      id: "free" as const,
      label: t("免费", "Free"),
      price: "$0",
      quota: t("7 天历史", "7d history"),
    },
    {
      id: "pro" as const,
      label: t("专业", "Pro"),
      price: billing === "yearly" ? "$29" : "$39",
      quota: t("90 天历史", "90d history"),
    },
    {
      id: "team" as const,
      label: t("团队", "Team"),
      price: billing === "yearly" ? "$99" : "$129",
      quota: t("无限历史", "Unlimited"),
    },
  ];

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-2.5 sm:p-3`}>
      <div className="flex items-center justify-between gap-2">
        <span className={`${T12} font-semibold text-[var(--tone-ink)]`}>
          {t("订阅方案", "Plans")}
        </span>
        <SegmentedMini
          ariaLabel={t("计费周期", "Billing cycle")}
          value={billing}
          onChange={setBilling}
          items={[
            { id: "monthly", label: t("月付", "Mo") },
            { id: "yearly", label: t("年付", "Yr") },
          ]}
        />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-1.5">
        {tiers.map((tier) => (
          <button
            key={tier.id}
            type="button"
            aria-pressed={selected === tier.id}
            onClick={() => setSelected(tier.id)}
            className={`tone-focus flex flex-col justify-between rounded-[var(--tone-radius-md)] p-2 text-center ${TR_COLORS} ${
              selected === tier.id
                ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-primary)]"
                : "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-muted)]"
            }`}
          >
            <div className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>{tier.label}</div>
            <div className={`tone-tabular font-mono ${T16} font-semibold text-[var(--tone-ink)]`}>
              {tier.price}
            </div>
            <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>{tier.quota}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function SettingsSectionThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [spaceName, setSpaceName] = React.useState("ToneNote Docs");
  const [autoBackup, setAutoBackup] = React.useState(true);
  const [composing, setComposing] = React.useState(false);
  const [saved, flashSaved] = useTransientFlag(1300);
  const dirty = spaceName !== "ToneNote Docs" || !autoBackup;

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-3`}>
      <div className="grid flex-1 grid-cols-12 items-center gap-2">
        <div className="col-span-5 min-w-0 space-y-0.5">
          <div className={`truncate ${T12} font-semibold text-[var(--tone-ink)]`}>
            {t("空间备份", "Backups")}
          </div>
          <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>
            {t("每日快照", "Daily snapshot")}
          </div>
        </div>
        <div className="col-span-7 space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] p-2">
          <input
            type="text"
            aria-label={t("空间名称", "Workspace name")}
            value={spaceName}
            onCompositionStart={() => setComposing(true)}
            onCompositionEnd={() => setComposing(false)}
            onChange={(e) => setSpaceName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !composing && !isImeKey(e)) flashSaved();
            }}
            className="tone-focus w-full truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-1 text-[16px] text-[var(--tone-ink)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
          />
          <div className={`flex items-center justify-between gap-2 ${T12}`}>
            <span className="truncate text-[var(--tone-ink-secondary)]">
              {t("自动备份", "Auto")}
            </span>
            <SwitchMini
              checked={autoBackup}
              label={t("自动备份", "Auto backup")}
              onToggle={() => setAutoBackup((v) => !v)}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5">
        <span className={`${T12} text-[var(--tone-ink-muted)]`}>
          {saved
            ? t("已保存变更", "Saved")
            : dirty
              ? t("有未保存修改", "Unsaved changes")
              : t("与云端一致", "Synced")}
        </span>
        <div className="flex items-center gap-1.5">
          {dirty ? (
            <button
              type="button"
              onClick={() => {
                setSpaceName("ToneNote Docs");
                setAutoBackup(true);
              }}
              className={`tone-focus rounded-[var(--tone-radius-sm)] px-2 py-0.5 ${T12} text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
            >
              {t("重置", "Reset")}
            </button>
          ) : null}
          <button
            type="button"
            onClick={flashSaved}
            className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-0.5 ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
          >
            {t("保存", "Save")}
          </button>
        </div>
      </div>
    </div>
  );
}

function FilterBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [logic, setLogic] = React.useState<"AND" | "OR">("AND");
  const allChips = [
    { id: "status", label: t("状态：已发布", "Status: Live") },
    { id: "space", label: t("空间：手册", "Space: Docs") },
    { id: "owner", label: t("负责：沈知遥", "Owner: Zhiyao") },
  ];
  const [activeIds, setActiveIds] = React.useState<string[]>(["status", "space"]);
  const nextAdd = allChips.find((c) => !activeIds.includes(c.id));
  const matchCount =
    activeIds.length === 0 ? 18 : logic === "AND" ? Math.max(2, 14 - activeIds.length * 4) : 12;

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-3`}>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setLogic((l) => (l === "AND" ? "OR" : "AND"))}
          className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-2 py-0.5 font-mono ${T12} font-semibold text-[var(--tone-accent-ink)] ${TR_COLORS}`}
        >
          {logic === "AND" ? t("且", "AND") : t("或", "OR")}
        </button>
        <span className={`tone-tabular font-mono ${T12} text-[var(--tone-ink-muted)]`}>
          {matchCount} {t("条匹配", "results")}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {activeIds.map((id) => {
          const chip = allChips.find((c) => c.id === id);
          if (!chip) return null;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveIds((prev) => prev.filter((x) => x !== id))}
              aria-label={`${t("移除", "Remove")} ${chip.label}`}
              className={`tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 ${T12} text-[var(--tone-ink)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
            >
              <span className="truncate">{chip.label}</span>
              <X className="size-3 shrink-0 text-[var(--tone-ink-muted)]" />
            </button>
          );
        })}
        {nextAdd ? (
          <button
            type="button"
            onClick={() => setActiveIds((prev) => [...prev, nextAdd.id])}
            className={`tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] border border-dashed border-[var(--tone-border-strong)] px-2 py-0.5 ${T12} text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
          >
            <Plus className="size-3" />
            {t("添加", "Add")}
          </button>
        ) : null}
      </div>
    </div>
  );
}

function ShortcutSheetThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [os, setOs] = React.useState<"mac" | "win">("mac");
  const [query, setQuery] = React.useState("");
  const [composing, setComposing] = React.useState(false);

  const items = [
    { label: t("命令面板", "Command palette"), key: "K" },
    { label: t("快速跳转", "Quick jump"), key: "P" },
    { label: t("保存修订", "Save revision"), key: "S" },
  ];
  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((i) => i.label.toLowerCase().includes(q) || i.key.toLowerCase().includes(q))
    : items;
  const mod = os === "mac" ? "⌘" : "Ctrl";

  return (
    <div className={`${FRAME_CLS} gap-1.5 p-2.5 sm:p-3`}>
      <div className="flex items-center gap-1.5">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
          <Search className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
          <input
            type="text"
            aria-label={t("筛选快捷键", "Filter shortcuts")}
            placeholder={t("搜索快捷键…", "Filter…")}
            value={query}
            onCompositionStart={() => setComposing(true)}
            onCompositionEnd={() => setComposing(false)}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && !composing && !isImeKey(e)) setQuery("");
            }}
            className="tone-input-focus min-w-0 flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
          />
        </div>
        <SegmentedMini
          ariaLabel={t("系统键位", "OS")}
          value={os}
          onChange={setOs}
          items={[
            { id: "mac", label: "Mac" },
            { id: "win", label: "Win" },
          ]}
        />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1">
        {filtered.length === 0 ? (
          <div className={`py-2 text-center ${T12} text-[var(--tone-ink-muted)]`}>
            {t("无匹配项", "No matches")}
          </div>
        ) : (
          filtered.slice(0, 3).map((item) => (
            <div
              key={item.key}
              className={`flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 ${T12} hover:bg-[var(--tone-bg-subtle)] ${TR_COLORS}`}
            >
              <span className="truncate text-[var(--tone-ink)]">{item.label}</span>
              <span className="flex shrink-0 items-center gap-0.5 font-mono">
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[var(--tone-ink)]">
                  {mod}
                </kbd>
                <kbd className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[var(--tone-ink)]">
                  {item.key}
                </kbd>
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function TourThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [step, setStep] = React.useState(0);
  const steps = [
    {
      zone: t("目录树", "Tree"),
      tip: t("按模块整理文档层级", "Organize handbook hierarchy"),
    },
    {
      zone: t("检索框", "Search"),
      tip: t("输入关键词直达任意段落", "Jump to any paragraph"),
    },
    {
      zone: t("同步标", "Sync"),
      tip: t("查看当前文档离线状态", "Inspect offline merge state"),
    },
  ];

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-3`}>
      <div className="grid grid-cols-3 gap-1.5">
        {steps.map((s, idx) => (
          <button
            key={s.zone}
            type="button"
            aria-pressed={idx === step}
            onClick={() => setStep(idx)}
            className={`tone-focus truncate rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-center ${T12} ${TR_COLORS} ${
              idx === step
                ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)] ring-1 ring-[var(--tone-accent)]"
                : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
            }`}
          >
            {s.zone}
          </button>
        ))}
      </div>
      <div
        className={`rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 ${T12} text-[var(--tone-ink-secondary)]`}
      >
        <span className="me-1.5 font-mono font-semibold text-[var(--tone-accent-ink)]">
          {step + 1}/{steps.length}
        </span>
        {steps[step].tip}
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1" aria-hidden="true">
          {steps.map((s, idx) => (
            <span
              key={s.zone}
              className={`h-1.5 rounded-[var(--tone-radius-pill)] ${TR_BOX} ${
                idx === step ? "w-4 bg-[var(--tone-primary)]" : "w-1.5 bg-[var(--tone-bg-muted)]"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={t("上一步", "Previous")}
            onClick={() => setStep((s) => (s - 1 + steps.length) % steps.length)}
            className={`tone-focus inline-flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
          >
            <ArrowLeft className="tone-rtl-flip size-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label={t("下一步", "Next")}
            onClick={() => setStep((s) => (s + 1) % steps.length)}
            className={`tone-focus inline-flex size-6 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
          >
            <ArrowRight className="tone-rtl-flip size-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ChartCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [view, setView] = React.useState<"chart" | "table">("chart");
  const [range, setRange] = React.useState<"7d" | "30d">("7d");
  const [active, setActive] = React.useState(2);
  const rows =
    range === "7d"
      ? [
          { d: t("一", "Mon"), v: 44, ms: "24 ms" },
          { d: t("二", "Tue"), v: 62, ms: "21 ms" },
          { d: t("三", "Wed"), v: 82, ms: "19 ms" },
          { d: t("四", "Thu"), v: 58, ms: "22 ms" },
          { d: t("五", "Fri"), v: 70, ms: "20 ms" },
        ]
      : [
          { d: t("第1周", "W1"), v: 54, ms: "29 ms" },
          { d: t("第2周", "W2"), v: 68, ms: "24 ms" },
          { d: t("第3周", "W3"), v: 88, ms: "18 ms" },
          { d: t("第4周", "W4"), v: 72, ms: "21 ms" },
          { d: t("第5周", "W5"), v: 79, ms: "19 ms" },
        ];
  const sel = rows[active] ?? rows[0];

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-2.5 sm:p-3`}>
      <div className="flex items-center justify-between gap-2">
        <SegmentedMini
          ariaLabel={t("时间范围", "Range")}
          value={range}
          onChange={setRange}
          items={[
            { id: "7d", label: "7d" },
            { id: "30d", label: "30d" },
          ]}
        />
        <SegmentedMini
          ariaLabel={t("展示模式", "Display")}
          value={view}
          onChange={setView}
          items={[
            { id: "chart", label: t("图表", "Chart") },
            { id: "table", label: t("表格", "Table") },
          ]}
        />
      </div>
      <div className={`flex items-baseline justify-between gap-2 px-0.5 ${T12}`}>
        <span className="text-[var(--tone-ink-muted)]">{t("P95 延迟", "P95 latency")}</span>
        <span className="tone-tabular font-mono font-semibold text-[var(--tone-ink)]">
          {sel.d} · {sel.ms}
        </span>
      </div>
      {view === "chart" ? (
        <div className="relative min-h-[82px] flex-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]">
          <div className="absolute inset-0 flex items-end justify-around gap-2 px-3 pt-3 pb-2">
            {rows.map((r, i) => {
              const isSelected = i === active;
              return (
                <button
                  key={r.d}
                  type="button"
                  aria-label={`${r.d}: ${r.ms}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="tone-focus flex h-full flex-1 flex-col items-center justify-end gap-1 rounded-[var(--tone-radius-sm)]"
                >
                  <span className="relative w-full flex-1">
                    <span
                      style={{ height: `${r.v}%` }}
                      className={`absolute inset-x-0 bottom-0 mx-auto w-full max-w-[22px] rounded-t-[var(--tone-radius-sm)] ${TR_BOX} ${
                        isSelected
                          ? "bg-[var(--tone-accent)]"
                          : "bg-[var(--tone-border-strong)] hover:bg-[var(--tone-ink-muted)]"
                      }`}
                    />
                  </span>
                  <span
                    className={`shrink-0 font-mono leading-tight ${T12} ${
                      isSelected
                        ? "font-medium text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-muted)]"
                    }`}
                  >
                    {r.d}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className={`flex flex-1 flex-col justify-center divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 ${T12}`}
        >
          {rows.slice(0, 4).map((r, i) => (
            <button
              key={r.d}
              type="button"
              onClick={() => setActive(i)}
              className="tone-focus flex items-center justify-between py-1 text-start"
            >
              <span
                className={
                  i === active
                    ? "font-medium text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)]"
                }
              >
                {r.d}
              </span>
              <span className="tone-tabular font-mono font-medium text-[var(--tone-ink)]">
                {r.ms}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ChartSyncProviderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [active, setActive] = React.useState(2);
  const reqs = [34, 58, 86, 62, 74];
  const lats = [48, 36, 19, 28, 23];

  return (
    <div className={`${FRAME_CLS} justify-between gap-1.5 p-2.5 leading-tight`}>
      <div className={`flex items-center justify-between gap-2 ${T12}`}>
        <span className="font-semibold text-[var(--tone-ink)]">
          {t("联动准星", "Synced crosshair")}
        </span>
        <span className="tone-tabular font-mono text-[var(--tone-accent-ink)]">
          {reqs[active]}k · {lats[active]} ms
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5">
        <div className="flex min-h-0 flex-1 flex-col gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
          <span className={`${T12} shrink-0 text-[var(--tone-ink-muted)]`}>
            {t("请求量", "Requests")}
          </span>
          <div className="relative min-h-[38px] flex-1">
            <div className="absolute inset-0 flex items-end gap-2">
              {reqs.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${t("请求量", "Requests")} ${i + 1}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{ height: `${v}%` }}
                  className={`tone-focus mx-auto max-w-[24px] flex-1 rounded-t-[var(--tone-radius-sm)] ${TR_COLORS} ${
                    i === active ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1.5">
          <span className={`${T12} shrink-0 text-[var(--tone-ink-muted)]`}>
            {t("P95 延迟", "P95 latency")}
          </span>
          <div className="relative min-h-[38px] flex-1">
            <div className="absolute inset-0 flex items-end gap-2">
              {lats.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`${t("延迟", "Latency")} ${i + 1}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{ height: `${Math.min(100, v * 1.8)}%` }}
                  className={`tone-focus mx-auto max-w-[24px] flex-1 rounded-t-[var(--tone-radius-sm)] ${TR_COLORS} ${
                    i === active ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-success)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 3. Editorial (`editorial`, 9 items — `editorial-hero` wide banner + 8 grid)
 * ========================================================================== */

function EditorialHeroThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [align, setAlign] = React.useState<"start" | "center">("start");
  const [pinged, flashPing] = useTransientFlag(1300);

  return (
    <div
      className={`${FRAME_CLS} justify-between gap-2 p-3.5 ${
        align === "center" ? "items-center text-center" : "items-start text-start"
      }`}
    >
      <svg
        viewBox="0 0 220 18"
        className="block h-[18px] w-full shrink-0 text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="9"
          x2="220"
          y2="9"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <g
          className={`transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none ${
            align === "center" ? "translate-x-[76px]" : "translate-x-0"
          }`}
        >
          <rect
            x="0"
            y="4"
            width="10"
            height="10"
            rx="3"
            fill="var(--tone-bg-surface)"
            stroke="currentColor"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />
          <rect
            x="16"
            y="7.5"
            width="32"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.72"
          />
          <rect
            x="52"
            y="7.5"
            width="16"
            height="3"
            rx="1.5"
            fill="currentColor"
            fillOpacity="0.22"
          />
        </g>
      </svg>
      <div className="space-y-1">
        <div className={`${T16} leading-tight font-semibold tracking-tight text-[var(--tone-ink)]`}>
          {t("为团队协作打造的静谧文档台", "Calm docs for product teams")}
        </div>
        <div className={`max-w-[92%] truncate ${T12} text-[var(--tone-ink-muted)]`}>
          {t("148 个工作区实时增量同步", "148 spaces on delta sync")}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={flashPing}
          className={`tone-focus rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 py-1 ${T12} font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
        >
          {pinged ? t("已创建草稿", "Draft opened") : t("开始写作", "Start writing")}
        </button>
        <SegmentedMini
          ariaLabel={t("对齐方式", "Alignment")}
          value={align}
          onChange={setAlign}
          items={[
            { id: "start", label: t("左对齐", "Start") },
            { id: "center", label: t("居中", "Center") },
          ]}
        />
      </div>
    </div>
  );
}

function IndexedListThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [selected, setSelected] = React.useState(0);
  const rows = [
    {
      idx: "01",
      title: t("同步协议", "Sync Spec"),
      meta: "REST",
      desc: t("支持增量拉取与断点续传", "Incremental pull with resume"),
    },
    {
      idx: "02",
      title: t("离线合并", "Offline Merge"),
      meta: "CRDT",
      desc: t("多端草稿无感合并", "Automatic multi-device merge"),
    },
    {
      idx: "03",
      title: t("权限模型", "Access Model"),
      meta: "RBAC",
      desc: t("按目录层级继承角色", "Folder-level role inheritance"),
    },
  ];

  return (
    <div className={`${FRAME_CLS} justify-between px-3 py-2`}>
      <div className="divide-y divide-[var(--tone-border-subtle)]">
        {rows.map((r, i) => (
          <button
            key={r.idx}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className={`tone-focus flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-1.5 text-start ${T12} ${TR_COLORS} ${
              i === selected
                ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-subtle)]"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="font-mono text-[var(--tone-ink-muted)]">{r.idx}</span>
              <span className="truncate">{r.title}</span>
            </span>
            <span className="shrink-0 font-mono text-[var(--tone-ink-muted)]">{r.meta}</span>
          </button>
        ))}
      </div>
      <div className={`truncate pt-1 font-mono ${T12} text-[var(--tone-ink-muted)]`}>
        {rows[selected].desc}
      </div>
    </div>
  );
}

function FeatureStageThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [tab, setTab] = React.useState<"docs" | "collab" | "search">("docs");
  const stages = {
    docs: {
      title: t("结构化文档", "Structured Docs"),
      metric: "99.47%",
      detail: t("修订日志精确到段落", "Block-level revision log"),
    },
    collab: {
      title: t("批注协同", "Inline Review"),
      metric: "3 ms",
      detail: t("光标与批注实时同步", "Live cursor and comment sync"),
    },
    search: {
      title: t("全文检索", "Instant Search"),
      metric: "19 ms",
      detail: t("拼音与标签毫秒命中", "Pinyin and tag hits in 19 ms"),
    },
  } as const;
  const active = stages[tab];

  return (
    <div className={`${FRAME_CLS} flex-row gap-2 p-2.5`}>
      <div className="flex w-[36%] shrink-0 flex-col justify-center gap-1">
        {(
          [
            { id: "docs", label: t("文档", "Docs") },
            { id: "collab", label: t("协作", "Collab") },
            { id: "search", label: t("检索", "Search") },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`tone-focus truncate rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start ${T12} ${TR_COLORS} ${
              tab === item.id
                ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className={`truncate ${T13} font-semibold text-[var(--tone-ink)]`}>
            {active.title}
          </div>
          <svg
            viewBox="0 0 44 18"
            className="h-[18px] w-[44px] shrink-0 text-[var(--tone-ink)]"
            aria-hidden="true"
          >
            {tab === "docs" ? (
              <>
                <rect
                  x="2"
                  y="2"
                  width="24"
                  height="3"
                  rx="1.5"
                  fill="currentColor"
                  fillOpacity="0.72"
                />
                <rect
                  x="2"
                  y="8"
                  width="38"
                  height="2.5"
                  rx="1.25"
                  fill="currentColor"
                  fillOpacity="0.24"
                />
                <rect
                  x="2"
                  y="13.5"
                  width="30"
                  height="2.5"
                  rx="1.25"
                  fill="currentColor"
                  fillOpacity="0.4"
                />
              </>
            ) : tab === "collab" ? (
              <>
                <path
                  d="M3 13 C 12 3, 20 15, 30 6 S 38 11, 41 5"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <circle
                  cx="14"
                  cy="9"
                  r="2.4"
                  fill="var(--tone-bg-surface)"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="30" cy="6" r="2.4" fill="currentColor" fillOpacity="0.82" />
              </>
            ) : (
              <>
                <rect
                  x="4"
                  y="10"
                  width="6"
                  height="6"
                  rx="1.5"
                  fill="currentColor"
                  fillOpacity="0.25"
                />
                <rect
                  x="14"
                  y="6"
                  width="6"
                  height="10"
                  rx="1.5"
                  fill="currentColor"
                  fillOpacity="0.48"
                />
                <rect
                  x="24"
                  y="3"
                  width="6"
                  height="13"
                  rx="1.5"
                  fill="currentColor"
                  fillOpacity="0.85"
                />
                <rect
                  x="34"
                  y="8"
                  width="6"
                  height="8"
                  rx="1.5"
                  fill="currentColor"
                  fillOpacity="0.35"
                />
              </>
            )}
          </svg>
        </div>
        <div
          className={`tone-tabular font-mono ${T18} font-semibold text-[var(--tone-accent-ink)]`}
        >
          {active.metric}
        </div>
        <div className={`truncate ${T12} text-[var(--tone-ink-secondary)]`}>{active.detail}</div>
      </div>
    </div>
  );
}

function DirectoryBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [cat, setCat] = React.useState<"all" | "guide" | "spec" | "note">("all");
  const [query, setQuery] = React.useState("");
  const [composing, setComposing] = React.useState(false);

  const items = [
    { cat: "guide", label: t("入职指南", "Onboarding guide") },
    { cat: "spec", label: t("同步协议规范", "Sync protocol spec") },
    { cat: "note", label: t("Q4 发布纪要", "Q4 release notes") },
    { cat: "spec", label: t("权限继承规则", "RBAC inheritance") },
  ];
  const q = query.trim().toLowerCase();
  const filtered = items.filter(
    (item) => (cat === "all" || item.cat === cat) && (!q || item.label.toLowerCase().includes(q))
  );

  return (
    <div className={`${FRAME_CLS} justify-center gap-2 p-2.5`}>
      <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <Search className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
        <input
          type="text"
          aria-label={t("筛选文档目录", "Filter docs")}
          placeholder={t("筛选文档目录…", "Filter docs…")}
          value={query}
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={() => setComposing(false)}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && !composing && !isImeKey(e)) setQuery("");
          }}
          className="tone-input-focus min-w-0 flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
        />
        <span className={`tone-tabular shrink-0 font-mono ${T12} text-[var(--tone-ink-muted)]`}>
          {filtered.length}
        </span>
      </div>
      <div className="flex items-center gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] p-0.5">
        {(
          [
            { id: "all", label: t("全部", "All") },
            { id: "guide", label: t("指南", "Guide") },
            { id: "spec", label: t("规范", "Spec") },
            { id: "note", label: t("纪要", "Notes") },
          ] as const
        ).map((pill) => (
          <button
            key={pill.id}
            type="button"
            aria-pressed={cat === pill.id}
            onClick={() => setCat(pill.id)}
            className={`tone-focus flex-1 truncate rounded-[max(calc(var(--tone-radius-sm)-2px),2px)] px-1.5 py-0.5 ${T12} ${TR_COLORS} ${
              cat === pill.id
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function AnnotationThreadThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [resolved, setResolved] = React.useState(false);

  return (
    <div className={`${FRAME_CLS} justify-center gap-2 p-3`}>
      <div
        className={`border-s-2 ps-2.5 ${T12} italic ${
          resolved
            ? "border-[var(--tone-success)] text-[var(--tone-ink)]"
            : "border-[var(--tone-accent)] text-[var(--tone-ink-secondary)]"
        }`}
      >
        {resolved
          ? t("“游标分页将 p95 降至 19 ms”", "“Keyset cursor cuts p95 to 19 ms”")
          : t("“游标分页延迟降低 65%”", "“Keyset cursor cuts p95 by 65%”")}
      </div>
      <div
        className={`space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 ${T12}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-medium text-[var(--tone-ink)]">
            {t(ALDER_MEMBERS[1].zh, ALDER_MEMBERS[1].en)}
          </span>
          <span className="flex shrink-0 items-center gap-1 font-mono text-[var(--tone-ink-muted)]">
            <MessageSquare className="size-3" strokeWidth={1.5} />2
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`truncate ${resolved ? "text-[var(--tone-success-ink)]" : "text-[var(--tone-ink-muted)]"}`}
          >
            {resolved ? t("已解决", "Resolved") : t("建议补充具体耗时", "Suggest exact p95")}
          </span>
          <button
            type="button"
            onClick={() => setResolved((v) => !v)}
            className={`tone-focus shrink-0 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-medium ${TR_COLORS} ${
              resolved
                ? "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-muted)]"
                : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
            }`}
          >
            {resolved ? t("重开", "Reopen") : t("采纳", "Accept")}
          </button>
        </div>
      </div>
    </div>
  );
}

function DocumentHeaderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [status, setStatus] = React.useState<"draft" | "review" | "final">("final");
  const [exported, flashExport] = useTransientFlag(1300);

  const cycleStatus = () => {
    setStatus((s) => (s === "draft" ? "review" : s === "review" ? "final" : "draft"));
  };
  const badge =
    status === "draft"
      ? {
          label: t("草稿", "Draft"),
          cls: "bg-[var(--tone-bg-muted)] text-[var(--tone-ink-secondary)]",
        }
      : status === "review"
        ? {
            label: t("审阅中", "Review"),
            cls: "bg-[var(--tone-warning-soft)] text-[var(--tone-warning-ink)]",
          }
        : {
            label: t("已定稿", "Final"),
            cls: "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
          };

  return (
    <div className={`${FRAME_CLS} justify-center gap-2.5 p-3`}>
      <div className="flex items-center justify-between gap-2">
        <span
          className={`flex min-w-0 items-center gap-1.5 ${T13} font-semibold text-[var(--tone-ink)]`}
        >
          <FileText className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
          <span className="truncate">{t("故障切换规范", "Failover Spec")}</span>
        </span>
        <button
          type="button"
          onClick={cycleStatus}
          className={`tone-focus shrink-0 rounded-[var(--tone-radius-pill)] px-2 py-0.5 font-mono ${T12} font-medium ${badge.cls} ${TR_COLORS}`}
        >
          {badge.label}
        </button>
      </div>
      <div className={`${T12} text-[var(--tone-ink-muted)]`}>
        {t("6 分钟阅读 · 3 位协作者", "6 min read · 3 authors")}
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={flashExport}
          className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 ${T12} text-[var(--tone-ink)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
        >
          {exported ? t("已导出 MD", "Exported MD") : t("导出 Markdown", "Export MD")}
        </button>
      </div>
    </div>
  );
}

function DirectoryHeaderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [active, setActive] = React.useState<"all" | "guide" | "spec" | "note">("all");
  const stats = [
    { id: "guide" as const, k: t("指南", "Guides"), v: 18 },
    { id: "spec" as const, k: t("规范", "Specs"), v: 24 },
    { id: "note" as const, k: t("纪要", "Notes"), v: 12 },
  ];
  const total = stats.reduce((sum, s) => sum + s.v, 0);
  const displayed = active === "all" ? total : (stats.find((s) => s.id === active)?.v ?? total);

  return (
    <div className={`${FRAME_CLS} justify-between gap-2.5 p-3`}>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setActive("all")}
          className={`tone-focus truncate rounded-[var(--tone-radius-sm)] ${T14} font-semibold text-[var(--tone-ink)]`}
        >
          {t("文档目录", "Docs Directory")}
        </button>
        <span className={`tone-tabular shrink-0 font-mono ${T12} text-[var(--tone-accent-ink)]`}>
          {displayed} / {total}
        </span>
      </div>
      <div className="tone-tabular grid grid-cols-3 gap-1.5">
        {stats.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={active === s.id}
            onClick={() => setActive((cur) => (cur === s.id ? "all" : s.id))}
            className={`tone-focus rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-center ${TR_COLORS} ${
              active === s.id
                ? "bg-[var(--tone-bg-selected)] ring-1 ring-[var(--tone-primary)]"
                : "bg-[var(--tone-bg-subtle)] hover:bg-[var(--tone-bg-muted)]"
            }`}
          >
            <div className={`font-mono ${T15} font-semibold text-[var(--tone-ink)]`}>{s.v}</div>
            <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>{s.k}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function PageHeaderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [state, setState] = React.useState<"draft" | "review" | "live">("live");
  const [copied, flashCopied] = useTransientFlag(1300);

  const badge =
    state === "draft"
      ? {
          label: t("草稿", "Draft"),
          cls: "bg-[var(--tone-bg-muted)] text-[var(--tone-ink-secondary)]",
        }
      : state === "review"
        ? {
            label: t("审阅", "Review"),
            cls: "bg-[var(--tone-warning-soft)] text-[var(--tone-warning-ink)]",
          }
        : {
            label: t("已发布", "Live"),
            cls: "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
          };

  return (
    <div className={`${FRAME_CLS} justify-center gap-2 p-3`}>
      <div className={`flex items-center gap-1 ${T12} text-[var(--tone-ink-muted)]`}>
        <span className="truncate">{t("手册", "Handbook")}</span>
        <ChevronRight className="tone-rtl-flip size-3 shrink-0" />
        <span className="truncate text-[var(--tone-ink-secondary)]">
          {t("同步规范", "Sync Spec")}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className={`truncate ${T15} font-semibold text-[var(--tone-ink)]`}>
          {t("冲突合并策略", "Merge Policy")}
        </span>
        <button
          type="button"
          onClick={() =>
            setState((s) => (s === "draft" ? "review" : s === "review" ? "live" : "draft"))
          }
          className={`tone-focus shrink-0 rounded-[var(--tone-radius-pill)] px-2 py-0.5 font-mono ${T12} ${badge.cls} ${TR_COLORS}`}
        >
          {badge.label}
        </button>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-2">
        <span className={`truncate font-mono ${T12} text-[var(--tone-ink-muted)]`}>
          v{ALDER_BRAND.releaseVersion}
        </span>
        <button
          type="button"
          onClick={flashCopied}
          className={`tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 ${T12} text-[var(--tone-ink)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
        >
          {copied ? (
            <Check className="size-3 text-[var(--tone-success-ink)]" />
          ) : (
            <Copy className="size-3" />
          )}
          {copied ? t("已复制", "Copied") : t("复制链接", "Copy link")}
        </button>
      </div>
    </div>
  );
}

function SpatialStageThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [pin, setPin] = React.useState(0);
  const pins = [
    {
      id: "01",
      pos: "start-[22%] top-[32%]",
      note: t("导航栏 · 固定锚定", "Primary nav · pinned"),
    },
    {
      id: "02",
      pos: "start-[54%] top-[24%]",
      note: t("主内容区 · 180 ms 过渡", "Content well · 180 ms"),
    },
    {
      id: "03",
      pos: "start-[76%] top-[48%]",
      note: t("检视器面板 · 按需展开", "Inspector · on demand"),
    },
  ];

  return (
    <div className={`${FRAME_CLS} relative min-h-[168px] overflow-hidden`}>
      <ArchitecturalOpticalBackdrop className="absolute inset-0 h-full w-full" />
      <svg
        viewBox="0 0 240 132"
        className="tone-rtl-flip pointer-events-none absolute inset-0 h-full w-full text-[var(--tone-ink)]"
        aria-hidden="true"
      >
        <rect
          x="16"
          y="14"
          width="208"
          height="90"
          rx="8"
          fill="var(--tone-bg-surface)"
          fillOpacity="0.72"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <rect
          x="22"
          y="20"
          width="42"
          height="78"
          rx="5"
          fill="currentColor"
          fillOpacity={pin === 0 ? "0.1" : "0.03"}
          stroke="currentColor"
          strokeOpacity={pin === 0 ? "0.48" : "0.12"}
          strokeWidth="1"
        />
        <rect
          x="70"
          y="20"
          width="94"
          height="78"
          rx="5"
          fill="currentColor"
          fillOpacity={pin === 1 ? "0.1" : "0.03"}
          stroke="currentColor"
          strokeOpacity={pin === 1 ? "0.48" : "0.12"}
          strokeWidth="1"
        />
        <rect
          x="170"
          y="20"
          width="48"
          height="78"
          rx="5"
          fill="currentColor"
          fillOpacity={pin === 2 ? "0.1" : "0.03"}
          stroke="currentColor"
          strokeOpacity={pin === 2 ? "0.48" : "0.12"}
          strokeWidth="1"
        />
        <line
          x1="78"
          y1="56"
          x2="146"
          y2="56"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="2.5 2.5"
        />
      </svg>
      {pins.map((p, idx) => (
        <button
          key={p.id}
          type="button"
          aria-pressed={idx === pin}
          onClick={() => setPin(idx)}
          className={`tone-focus absolute z-10 inline-flex size-6 items-center justify-center rounded-full font-mono ${T12} font-semibold shadow-[var(--tone-shadow-sm)] ${p.pos} ${TR_COLORS} ${
            idx === pin
              ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
              : `${GLASS_CARD_CLS} text-[var(--tone-ink)]`
          }`}
        >
          {p.id}
        </button>
      ))}
      <div
        className={`relative z-10 mx-2.5 mt-auto mb-2.5 truncate rounded-[var(--tone-radius-pill)] px-3 py-1 ${T12} font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] ${GLASS_CARD_CLS}`}
      >
        <span className="me-1.5 font-mono text-[var(--tone-accent-ink)]">{pins[pin].id}</span>
        {pins[pin].note}
      </div>
    </div>
  );
}

/* ==========================================================================
 * 4. AI Orchestration (`ai-scenes`, 12 items — rendered in 3-col 16:10 grid)
 * ========================================================================== */

function ToolTraceThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const steps = [
    { fn: "read_file", ms: "38 ms" },
    { fn: "edit_file", ms: "120 ms" },
    { fn: "run_tests", ms: "410 ms" },
  ];
  const [phase, setPhase] = React.useState<"done" | number>("done");
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const replay = () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    if (prefersReducedMotion()) {
      setPhase("done");
      return;
    }
    setPhase(0);
    const stepNext = (curr: number) => {
      timerRef.current = setTimeout(() => {
        if (curr + 1 < steps.length) {
          setPhase(curr + 1);
          stepNext(curr + 1);
        } else {
          setPhase("done");
          timerRef.current = null;
        }
      }, 360);
    };
    stepNext(0);
  };

  return (
    <div className={`${FRAME_CLS} justify-center gap-1.5 p-2.5 font-mono sm:p-3 ${T12}`}>
      <div className="mb-0.5 flex items-center justify-between gap-2 font-sans">
        <span className="text-[var(--tone-ink-muted)]">{t("执行轨迹", "Tool trace")}</span>
        <button
          type="button"
          onClick={replay}
          className={`tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
        >
          <Play className="size-3" strokeWidth={1.75} />
          {t("运行", "Run")}
        </button>
      </div>
      {steps.map((s, idx) => {
        const isDone = phase === "done" || idx < phase;
        const isRunning = phase === idx;
        return (
          <div
            key={s.fn}
            className={`flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2.5 py-1 ${TR_COLORS} ${
              isRunning ? "bg-[var(--tone-bg-selected)]" : "bg-[var(--tone-bg-subtle)]"
            }`}
          >
            <span className="flex min-w-0 items-center gap-1.5 truncate">
              <StatusDot tone={isDone ? "success" : isRunning ? "accent" : "muted"} />
              <span
                className={`truncate ${
                  isDone
                    ? "text-[var(--tone-success-ink)]"
                    : isRunning
                      ? "font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)]"
                }`}
              >
                {s.fn}
              </span>
            </span>
            <span className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]">
              {isDone ? s.ms : isRunning ? t("执行中", "run") : t("等待", "wait")}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function AgentTreeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [expanded, setExpanded] = React.useState(true);
  const [selected, setSelected] = React.useState<"coord" | "build" | "verify">("coord");
  const rows = [
    {
      id: "coord" as const,
      label: t("调度", "coord"),
      bar: "w-full bg-[var(--tone-primary)]",
      indent: "",
      offset: "",
      meta: "1.8s · 1.9k tok",
    },
    {
      id: "build" as const,
      label: t("构建", "build"),
      bar: "w-[56%] bg-[var(--tone-accent)]",
      indent: "ps-3",
      offset: "",
      meta: "1.1s · 6.4k tok",
    },
    {
      id: "verify" as const,
      label: t("校验", "verify"),
      bar: "w-[44%] bg-[var(--tone-success)]",
      indent: "ps-3",
      offset: "ms-[22%]",
      meta: "0.6s · 1.2k tok",
    },
  ];
  const visible = expanded ? rows : [rows[0]];
  const info = rows.find((r) => r.id === selected) ?? rows[0];

  return (
    <div className={`${FRAME_CLS} justify-between gap-1.5 p-3 ${T12}`}>
      <div className="space-y-1.5">
        {visible.map((row) => (
          <div key={row.id} className={`flex items-center gap-1.5 ${row.indent}`}>
            {row.id === "coord" ? (
              <button
                type="button"
                aria-label={
                  expanded
                    ? t("收起子任务", "Collapse children")
                    : t("展开子任务", "Expand children")
                }
                aria-expanded={expanded}
                onClick={() => setExpanded((v) => !v)}
                className={`tone-focus inline-flex size-5 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
              >
                {expanded ? (
                  <ChevronDown className="size-3.5" />
                ) : (
                  <ChevronRight className="tone-rtl-flip size-3.5" />
                )}
              </button>
            ) : null}
            <button
              type="button"
              aria-pressed={selected === row.id}
              onClick={() => setSelected(row.id)}
              className={`tone-focus flex min-w-0 flex-1 items-center gap-2 rounded-[var(--tone-radius-sm)] px-1 py-0.5 text-start ${TR_COLORS} ${
                selected === row.id
                  ? "bg-[var(--tone-bg-selected)]"
                  : "hover:bg-[var(--tone-bg-subtle)]"
              }`}
            >
              <span className="w-10 shrink-0 truncate font-medium text-[var(--tone-ink)]">
                {row.label}
              </span>
              <span className="flex-1">
                <span
                  className={`block h-2 rounded-[var(--tone-radius-pill)] ${row.offset} ${row.bar}`}
                />
              </span>
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5 font-mono text-[var(--tone-ink-muted)]">
        <span className="text-[var(--tone-ink)]">{info.label}</span>
        <span className="tone-tabular">{info.meta}</span>
      </div>
    </div>
  );
}

function AgentPlanCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [states, setStates] = React.useState<Array<"todo" | "active" | "done">>([
    "done",
    "active",
    "todo",
  ]);
  const labels = [
    t("扫描导出项", "Scan exports"),
    t("生成缩略预览", "Generate previews"),
    t("运行类型检查", "Typecheck"),
  ];
  const doneCount = states.filter((s) => s === "done").length;

  const cycle = (idx: number) => {
    setStates((prev) =>
      prev.map((s, i) =>
        i !== idx ? s : s === "todo" ? "active" : s === "active" ? "done" : "todo"
      )
    );
  };

  return (
    <div className={`${FRAME_CLS} justify-center gap-1.5 p-2.5 sm:p-3 ${T12}`}>
      <div className="mb-0.5 flex items-center justify-between text-[var(--tone-ink-muted)]">
        <span>{t("执行计划", "Plan")}</span>
        <span className="tone-tabular font-mono text-[var(--tone-success-ink)]">
          {doneCount} / {labels.length}
        </span>
      </div>
      {labels.map((label, idx) => {
        const st = states[idx];
        return (
          <button
            key={label}
            type="button"
            onClick={() => cycle(idx)}
            className={`tone-focus flex w-full items-center gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start ${TR_COLORS} ${
              st === "active"
                ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                : "hover:bg-[var(--tone-bg-subtle)]"
            }`}
          >
            {st === "done" ? (
              <Check className="size-3.5 shrink-0 text-[var(--tone-success-ink)]" strokeWidth={2} />
            ) : st === "active" ? (
              <StatusDot tone="accent" />
            ) : (
              <Circle className="size-3 shrink-0 text-[var(--tone-ink-muted)]" strokeWidth={1.5} />
            )}
            <span
              className={`truncate ${
                st === "done"
                  ? "text-[var(--tone-success-ink)]"
                  : st === "todo"
                    ? "text-[var(--tone-ink-muted)]"
                    : ""
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ArtifactCanvasThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [ver, setVer] = React.useState<"v1" | "v2">("v2");
  const [mode, setMode] = React.useState<"preview" | "code">("preview");

  return (
    <div className={FRAME_CLS}>
      <div className="flex items-center justify-between gap-1.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1">
        <SegmentedMini
          ariaLabel={t("版本", "Version")}
          value={ver}
          onChange={setVer}
          items={[
            { id: "v1", label: "v1" },
            { id: "v2", label: "v2" },
          ]}
        />
        <SegmentedMini
          ariaLabel={t("模式", "Mode")}
          value={mode}
          onChange={setMode}
          items={[
            { id: "preview", label: t("预览", "View") },
            { id: "code", label: t("代码", "Code") },
          ]}
        />
      </div>
      {mode === "preview" ? (
        <div className="flex flex-1 items-center justify-between gap-2 p-3">
          <div className="min-w-0 space-y-0.5">
            <div className={`truncate ${T12} text-[var(--tone-ink-muted)]`}>
              {t("同步 P95", "Sync P95")}
            </div>
            <div className={`tone-tabular font-mono ${T18} font-semibold text-[var(--tone-ink)]`}>
              {ver === "v2" ? "19 ms" : "84 ms"}
            </div>
          </div>
          <span
            className={`shrink-0 rounded-[var(--tone-radius-pill)] px-2.5 py-1 font-mono ${T12} font-medium ${
              ver === "v2"
                ? "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
                : "bg-[var(--tone-warning-soft)] text-[var(--tone-warning-ink)]"
            }`}
          >
            {ver === "v2" ? "99.98%" : "96.40%"}
          </span>
        </div>
      ) : (
        <pre
          className={`tone-no-scrollbar flex flex-1 items-center overflow-x-auto px-3 py-2 font-mono ${T12} leading-snug text-[var(--tone-ink-secondary)]`}
        >
          {ver === "v2" ? "cursor: 'id < $1'\np95Ms: 19" : "offset: 480\np95Ms: 84"}
        </pre>
      )}
    </div>
  );
}

function ChatThreadThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [branch, setBranch] = React.useState(1);
  const [copied, flashCopied] = useTransientFlag(1300);
  const branches = [
    { msg: t("方案 A：增加组合索引 · 31 ms", "Opt A: Composite index · 31 ms") },
    { msg: t("方案 B：游标分页 · 19 ms", "Opt B: Keyset cursor · 19 ms") },
    { msg: t("方案 C：按月归档冷数据 · 24 ms", "Opt C: Archive cold rows · 24 ms") },
  ];

  return (
    <div className={`${FRAME_CLS} justify-center gap-2 p-3 ${T12}`}>
      <div className="ms-auto max-w-[84%] truncate rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 text-[var(--tone-ink)]">
        {t("帮我优化分页查询", "Optimize pagination")}
      </div>
      <div className="max-w-[92%] truncate rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)] px-2.5 py-1.5 font-mono text-[var(--tone-ink)]">
        {branches[branch].msg}
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 font-mono text-[var(--tone-ink-muted)]">
          <button
            type="button"
            aria-label={t("上一分支", "Previous branch")}
            onClick={() => setBranch((b) => (b - 1 + branches.length) % branches.length)}
            className={`tone-focus inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
          >
            <ArrowLeft className="tone-rtl-flip size-3" />
          </button>
          <span className="tone-tabular">
            {branch + 1} / {branches.length}
          </span>
          <button
            type="button"
            aria-label={t("下一分支", "Next branch")}
            onClick={() => setBranch((b) => (b + 1) % branches.length)}
            className={`tone-focus inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
          >
            <ArrowRight className="tone-rtl-flip size-3" />
          </button>
        </div>
        <button
          type="button"
          aria-label={t("复制回复", "Copy reply")}
          onClick={flashCopied}
          className={`tone-focus inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)] ${TR_COLORS}`}
        >
          {copied ? (
            <Check className="size-3 text-[var(--tone-success-ink)]" />
          ) : (
            <Copy className="size-3" />
          )}
        </button>
      </div>
    </div>
  );
}

function ToolCallCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [tab, setTab] = React.useState<"sql" | "cli">("sql");

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-2.5 font-mono sm:p-3 ${T12}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5 truncate text-[var(--tone-success-ink)]">
          <StatusDot tone="success" />
          <span className="truncate">{tab === "sql" ? "postgres_query" : "tonenote_check"}</span>
        </span>
        <SegmentedMini
          ariaLabel={t("工具类型", "Tool kind")}
          value={tab}
          onChange={setTab}
          items={[
            { id: "sql", label: "SQL" },
            { id: "cli", label: t("终端", "CLI") },
          ]}
        />
      </div>
      <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 text-[var(--tone-ink)]">
        {tab === "sql" ? "SELECT route, p95_ms" : "tonenote verify --sync"}
      </div>
      <div className="flex items-center justify-between font-sans text-[var(--tone-ink-muted)]">
        <span className="truncate">
          {tab === "sql"
            ? t("返回 3 行结果", "3 rows returned")
            : t("全部校验通过", "All checks passed")}
        </span>
        <span className="tone-tabular shrink-0 font-mono">
          {tab === "sql" ? "84 ms" : "190 ms"}
        </span>
      </div>
    </div>
  );
}

function ContextTrayThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [compacted, setCompacted] = React.useState(false);
  const [pruned, setPruned] = React.useState(false);

  const histPct = compacted ? 24 : 46;
  const toolPct = pruned ? 0 : 24;
  const totalK = (compacted ? 48.2 : 69.2) + (pruned ? 0 : 30.4);

  return (
    <div className={`${FRAME_CLS} justify-center gap-2.5 p-3 ${T12}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-[var(--tone-ink)]">{t("上下文", "Context")}</span>
        <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
          {totalK.toFixed(1)}k / 128k
        </span>
      </div>
      <div className="flex h-2.5 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
        <span style={{ width: `${histPct}%` }} className={`bg-[var(--tone-primary)] ${TR_BOX}`} />
        {toolPct > 0 ? (
          <span style={{ width: `${toolPct}%` }} className={`bg-[var(--tone-accent)] ${TR_BOX}`} />
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setCompacted((v) => !v)}
          className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
        >
          {compacted ? t("恢复", "Expand") : t("压缩", "Compact")}
        </button>
        <button
          type="button"
          onClick={() => setPruned((v) => !v)}
          className={`tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 py-0.5 ${TR_COLORS} ${
            pruned
              ? "bg-[var(--tone-bg-selected)] text-[var(--tone-accent-ink)]"
              : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-muted)]"
          }`}
        >
          {pruned ? (
            <>
              <Undo2 className="size-3" strokeWidth={1.5} />
              {t("撤销", "Undo")}
            </>
          ) : (
            t("裁剪", "Prune")
          )}
        </button>
      </div>
    </div>
  );
}

function AgentGraphThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [selected, setSelected] = React.useState<"plan" | "audit" | "build" | "verify" | "push">(
    "build"
  );
  const meta: Record<typeof selected, { label: string; ms: string; st: string; crit: boolean }> = {
    plan: { label: t("规划", "plan"), ms: "420 ms", st: t("完成", "done"), crit: true },
    audit: { label: t("审校", "audit"), ms: "780 ms", st: t("完成", "done"), crit: false },
    build: { label: t("构建", "build"), ms: "1.46s", st: t("完成", "done"), crit: true },
    verify: { label: t("校验", "verify"), ms: "640 ms", st: t("运行中", "running"), crit: true },
    push: { label: t("发布", "push"), ms: "—", st: t("队列中", "queued"), crit: true },
  };
  const nodeCls = (id: typeof selected) =>
    `tone-focus rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-mono leading-tight whitespace-nowrap ${T12} ${TR_COLORS} ${
      selected === id
        ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
        : meta[id].crit
          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
          : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
    }`;

  return (
    <div className={`${FRAME_CLS} justify-between gap-1.5 p-2.5 sm:p-3 ${T12}`}>
      <div className="flex items-center justify-between gap-2 text-[var(--tone-ink-muted)]">
        <span className="flex min-w-0 items-center gap-1 truncate">
          <GitBranch className="size-3.5 shrink-0" strokeWidth={1.5} />
          <span className="truncate">{t("智能体编排图", "Agent DAG")}</span>
        </span>
        <span className="shrink-0 font-mono">{t("5 个节点", "5 nodes")}</span>
      </div>
      <div className="flex items-center justify-center">
        <button type="button" onClick={() => setSelected("plan")} className={nodeCls("plan")}>
          {meta.plan.label}
        </button>
        <svg
          viewBox="0 0 18 32"
          className="tone-rtl-flip h-8 w-[18px] shrink-0 text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <path
            d="M0 16 H6 C10 16 10 8 18 8 M6 16 C10 16 10 24 18 24"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="8" r="1.5" fill="currentColor" fillOpacity="0.6" />
          <circle cx="16.5" cy="24" r="1.5" fill="currentColor" fillOpacity="0.6" />
        </svg>
        <div className="flex flex-col gap-1">
          <button type="button" onClick={() => setSelected("audit")} className={nodeCls("audit")}>
            {meta.audit.label}
          </button>
          <button type="button" onClick={() => setSelected("build")} className={nodeCls("build")}>
            {meta.build.label}
          </button>
        </div>
        <svg
          viewBox="0 0 18 32"
          className="tone-rtl-flip h-8 w-[18px] shrink-0 text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <path
            d="M0 8 C8 8 8 16 12 16 H18 M0 24 C8 24 8 16 12 16"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="16" r="1.5" fill="currentColor" fillOpacity="0.6" />
        </svg>
        <button type="button" onClick={() => setSelected("verify")} className={nodeCls("verify")}>
          {meta.verify.label}
        </button>
        <svg
          viewBox="0 0 14 16"
          className="tone-rtl-flip h-4 w-[14px] shrink-0 text-[var(--tone-ink)]"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="8"
            x2="12"
            y2="8"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="12" cy="8" r="1.5" fill="currentColor" fillOpacity="0.6" />
        </svg>
        <button type="button" onClick={() => setSelected("push")} className={nodeCls("push")}>
          {meta.push.label}
        </button>
      </div>
      <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5 font-mono text-[var(--tone-ink-muted)]">
        <span className="text-[var(--tone-ink)]">
          {meta[selected].label} · {meta[selected].st}
        </span>
        <span className="tone-tabular">{meta[selected].ms}</span>
      </div>
    </div>
  );
}

function PromptComposerThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [customText, setCustomText] = React.useState<string | null>(null);
  const text = customText ?? t("总结本周文档改动", "Summarize doc changes");
  const [attached, setAttached] = React.useState(true);
  const [streaming, setStreaming] = React.useState(false);
  const [composing, setComposing] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const submitOrStop = () => {
    if (streaming) {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
      setStreaming(false);
      return;
    }
    if (!text.trim()) return;
    setStreaming(true);
    timerRef.current = setTimeout(() => {
      setStreaming(false);
      timerRef.current = null;
    }, 1500);
  };

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-3 ${T12}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setAttached((v) => !v)}
          className={`tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 py-0.5 font-mono ${TR_COLORS} ${
            attached
              ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
              : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
          }`}
        >
          <Paperclip className="size-3" strokeWidth={1.5} />
          {attached ? "spec.md ×" : t("附加文件", "Attach")}
        </button>
        {streaming ? (
          <span className="text-[var(--tone-accent-ink)]">{t("生成中…", "Streaming…")}</span>
        ) : null}
      </div>
      <div className="flex items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-1.5">
        <input
          type="text"
          aria-label={t("输入提示词", "Prompt input")}
          value={text}
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={() => setComposing(false)}
          onChange={(e) => setCustomText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !composing && !isImeKey(e)) submitOrStop();
          }}
          className="tone-input-focus min-w-0 flex-1 bg-transparent px-1 text-[16px] text-[var(--tone-ink)] sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
        />
        <button
          type="button"
          aria-label={streaming ? t("停止生成", "Stop") : t("发送", "Send")}
          onClick={submitOrStop}
          className={`tone-focus inline-flex size-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
        >
          {streaming ? <Square className="size-3 fill-current" /> : <Send className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}

function ApprovalCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [status, setStatus] = React.useState<"pending" | "approved" | "rejected">("pending");
  const [limit, setLimit] = React.useState("50");
  const [composing, setComposing] = React.useState(false);

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-3 ${T12}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-semibold text-[var(--tone-ink)]">
          {t("批量归档旧草稿", "Archive stale drafts")}
        </span>
        <span
          className={`shrink-0 rounded-[var(--tone-radius-pill)] px-2 py-0.5 font-mono ${
            status === "approved"
              ? "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
              : status === "rejected"
                ? "bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                : "bg-[var(--tone-warning-soft)] text-[var(--tone-warning-ink)]"
          }`}
        >
          {status === "approved"
            ? t("已批准", "Approved")
            : status === "rejected"
              ? t("已拒绝", "Rejected")
              : t("待确认", "Pending")}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
        <span className="font-mono text-[var(--tone-ink-muted)]">{t("上限", "Limit")}</span>
        <input
          type="text"
          disabled={status !== "pending"}
          aria-label={t("上限", "Limit")}
          value={limit}
          onCompositionStart={() => setComposing(true)}
          onCompositionEnd={() => setComposing(false)}
          onChange={(e) => setLimit(e.target.value.replace(/\D/g, "").slice(0, 3))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !composing && !isImeKey(e)) setStatus("approved");
          }}
          className="tone-focus tone-tabular w-14 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-end font-mono text-[16px] text-[var(--tone-ink)] disabled:opacity-60 sm:w-12 sm:text-[length:calc(12px*var(--tone-font-scale,1))]"
        />
      </div>
      <div className="flex items-center justify-end gap-1.5">
        {status === "pending" ? (
          <>
            <button
              type="button"
              onClick={() => setStatus("rejected")}
              className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-danger-ink)] hover:bg-[var(--tone-danger-soft)] ${TR_COLORS}`}
            >
              {t("拒绝", "Reject")}
            </button>
            <button
              type="button"
              onClick={() => setStatus("approved")}
              className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-1 font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
            >
              {t("批准", "Approve")}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setStatus("pending")}
            className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
          >
            {t("重置", "Reset")}
          </button>
        )}
      </div>
    </div>
  );
}

function InlineReviewThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [state, setState] = React.useState<"pending" | "accepted" | "reverted">("pending");

  return (
    <div className={`${FRAME_CLS} justify-between gap-2 p-3 ${T12}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[var(--tone-ink)]">query.sql</span>
        <span className="text-[var(--tone-ink-muted)]">
          {state === "accepted"
            ? t("已采纳", "Accepted")
            : state === "reverted"
              ? t("已回退", "Reverted")
              : t("置信 94%", "94% conf")}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1.5 font-mono leading-tight">
        <div
          className={`truncate rounded-[var(--tone-radius-sm)] px-2 py-1.5 ${
            state === "reverted"
              ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
              : "bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)] line-through"
          }`}
        >
          - OFFSET 480
        </div>
        <div
          className={`truncate rounded-[var(--tone-radius-sm)] px-2 py-1.5 ${
            state === "accepted"
              ? "bg-[var(--tone-success-soft)] font-medium text-[var(--tone-success-ink)]"
              : state === "reverted"
                ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] line-through"
                : "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
          }`}
        >
          + WHERE id &lt; $1
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() => setState((s) => (s === "reverted" ? "pending" : "reverted"))}
          className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-muted)] ${TR_COLORS}`}
        >
          {t("回退", "Revert")}
        </button>
        <button
          type="button"
          onClick={() => setState((s) => (s === "accepted" ? "pending" : "accepted"))}
          className={`tone-focus rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2.5 py-0.5 font-medium text-[var(--tone-ink-on-primary)] ${TR_COLORS}`}
        >
          {t("采纳", "Accept")}
        </button>
      </div>
    </div>
  );
}

function DiffViewerThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);
  const [file, setFile] = React.useState<"sync" | "merge">("sync");
  const [layout, setLayout] = React.useState<"unified" | "split">("unified");
  const hunks = {
    sync: { del: "timeout: 1200", add: "timeout: 600" },
    merge: { del: "mode: 'overwrite'", add: "mode: 'block'" },
  } as const;
  const h = hunks[file];

  return (
    <div className={`${FRAME_CLS} gap-2 p-2.5 sm:p-3 ${T12}`}>
      <div className="flex items-center justify-between gap-1.5">
        <SegmentedMini
          ariaLabel={t("文件", "File")}
          value={file}
          onChange={setFile}
          items={[
            { id: "sync", label: "sync.ts" },
            { id: "merge", label: "merge.ts" },
          ]}
        />
        <SegmentedMini
          ariaLabel={t("布局", "Layout")}
          value={layout}
          onChange={setLayout}
          items={[
            { id: "unified", label: t("统一", "Unified") },
            { id: "split", label: t("分栏", "Split") },
          ]}
        />
      </div>
      {layout === "unified" ? (
        <div className="flex flex-1 flex-col justify-center gap-1.5 font-mono leading-tight">
          <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 py-1.5 text-[var(--tone-danger-ink)]">
            - {h.del}
          </div>
          <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 py-1.5 text-[var(--tone-success-ink)]">
            + {h.add}
          </div>
        </div>
      ) : (
        <div className="grid flex-1 grid-cols-2 items-center gap-1.5 font-mono leading-tight">
          <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 py-3 text-[var(--tone-danger-ink)]">
            {h.del}
          </div>
          <div className="truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 py-3 text-[var(--tone-success-ink)]">
            {h.add}
          </div>
        </div>
      )}
    </div>
  );
}

export function PatternThumbnail({ slug, locale }: { slug: string; locale: Locale }) {
  switch (slug) {
    // Full pages (12)
    case "auth-glass-block":
      return <AuthGlassThumb locale={locale} />;
    case "settings-workspace-block":
      return <SettingsWorkspaceThumb locale={locale} />;
    case "ai-workspace-block":
      return <AiWorkspaceThumb locale={locale} />;
    case "analytics-dashboard-block":
      return <AnalyticsDashboardThumb locale={locale} />;
    case "editorial-portal-block":
      return <EditorialPortalThumb locale={locale} />;
    case "agent-studio-block":
      return <AgentStudioThumb locale={locale} />;
    case "issue-workspace-block":
      return <IssueWorkspaceThumb locale={locale} />;
    case "billing-team-block":
      return <BillingTeamThumb locale={locale} />;
    case "onboarding-wizard-block":
      return <OnboardingWizardThumb locale={locale} />;
    case "knowledge-docs-block":
      return <KnowledgeDocsThumb locale={locale} />;
    case "app-shell":
      return <AppShellThumb locale={locale} />;
    case "status-view":
      return <StatusViewThumb locale={locale} />;
    // Workflows (14)
    case "property-inspector":
      return <PropertyInspectorThumb locale={locale} />;
    case "master-detail":
      return <MasterDetailThumb locale={locale} />;
    case "notification-center":
      return <NotificationCenterThumb locale={locale} />;
    case "activity-feed":
      return <ActivityFeedThumb locale={locale} />;
    case "kanban-board":
      return <KanbanBoardThumb locale={locale} />;
    case "permission-matrix":
      return <PermissionMatrixThumb locale={locale} />;
    case "api-key-list":
      return <ApiKeyListThumb locale={locale} />;
    case "pricing-table":
      return <PricingTableThumb locale={locale} />;
    case "settings-section":
      return <SettingsSectionThumb locale={locale} />;
    case "filter-bar":
      return <FilterBarThumb locale={locale} />;
    case "shortcut-sheet":
      return <ShortcutSheetThumb locale={locale} />;
    case "tour":
      return <TourThumb locale={locale} />;
    case "chart-card":
      return <ChartCardThumb locale={locale} />;
    case "chart-sync-provider":
      return <ChartSyncProviderThumb locale={locale} />;
    // Editorial (9)
    case "editorial-hero":
      return <EditorialHeroThumb locale={locale} />;
    case "indexed-list":
      return <IndexedListThumb locale={locale} />;
    case "feature-stage":
      return <FeatureStageThumb locale={locale} />;
    case "directory-bar":
      return <DirectoryBarThumb locale={locale} />;
    case "annotation-thread":
      return <AnnotationThreadThumb locale={locale} />;
    case "document-header":
      return <DocumentHeaderThumb locale={locale} />;
    case "directory-header":
      return <DirectoryHeaderThumb locale={locale} />;
    case "page-header":
      return <PageHeaderThumb locale={locale} />;
    case "spatial-stage":
      return <SpatialStageThumb locale={locale} />;
    // AI orchestration (12)
    case "tool-trace":
      return <ToolTraceThumb locale={locale} />;
    case "agent-tree":
      return <AgentTreeThumb locale={locale} />;
    case "agent-plan-card":
      return <AgentPlanCardThumb locale={locale} />;
    case "artifact-canvas":
      return <ArtifactCanvasThumb locale={locale} />;
    case "chat-thread":
      return <ChatThreadThumb locale={locale} />;
    case "tool-call-card":
      return <ToolCallCardThumb locale={locale} />;
    case "context-tray":
      return <ContextTrayThumb locale={locale} />;
    case "agent-graph":
      return <AgentGraphThumb locale={locale} />;
    case "prompt-composer":
      return <PromptComposerThumb locale={locale} />;
    case "approval-card":
      return <ApprovalCardThumb locale={locale} />;
    case "inline-review":
      return <InlineReviewThumb locale={locale} />;
    case "diff-viewer":
      return <DiffViewerThumb locale={locale} />;
    default:
      return null;
  }
}
