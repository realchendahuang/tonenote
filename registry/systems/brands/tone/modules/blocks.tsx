"use client";

import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  KeyRound,
  MessageSquare,
  Plus,
  RotateCcw,
  Shield,
  Sliders,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  TONE_ICON_STROKE,
  ToneBadge,
  ToneBreadcrumb,
  ToneButton,
  ToneIcon,
  ToneInput,
  ToneMark,
  ToneOtpInput,
  TonePromptComposer,
  ToneRollingNumber,
  ToneSegmentedControl,
  ToneSidebarNav,
  ToneSlider,
  ToneSoundProvider,
  ToneSwitch,
  formatToneNumber,
  toneCn,
  triggerToneHaptic,
  triggerToneSound,
  useToneLocale,
  useToneSound,
} from "../primitives";
import { ToneReasoningPanel, ToneTokenMeter } from "./ai";
import { ToneInlineReview, ToneStreamMarkdown } from "./ai-stream";
import { ToneBarChart, ToneBreakdownBar, ToneLineAreaChart } from "./charts";
import { ToneVirtualDataGrid, type ToneVirtualGridColumn } from "./data-grid";
import {
  ToneActionTile,
  ToneDirectoryBar,
  ToneDirectoryHeader,
  ToneEditorialHero,
  ToneEditorialSection,
  ToneFeatureStage,
  ToneIndexedList,
  ToneMarquee,
  ToneShowcaseCard,
} from "./editorial";
import { ToneDynamicPill, type ToneDynamicPillStatus, ToneFluidTray } from "./fluid";
import { ToneField, ToneFilterBar, type ToneFilterFieldDef, type ToneFilterRule } from "./patterns";
import { ToneAppShell, TonePageHeader, ToneSettingsSection } from "./shells";

/* ==========================================================================
 * Tone UI v12.0 — 5 Production Business Blocks (blocks.json)
 *   1. ToneAuthGlassBlock         (Email ↔ OTP ↔ Passkey Verified Liquid Glass Flow)
 *   2. ToneSettingsWorkspaceBlock (AppShell + Density / Font / Glass / Micro-Acoustics)
 *   3. ToneAiWorkspaceBlock       (Sessions + DynamicPill + Reasoning + Streamdown + InlineReview)
 *   4. ToneAnalyticsDashboardBlock(Rolling KPI + Bar/Line Charts + FilterBar + VirtualDataGrid)
 *   5. ToneEditorialPortalBlock   (Brand & Community Portal: Hero + Stage + Directory + Breakdown)
 * ========================================================================== */

/* --- 1. ToneAuthGlassBlock --- */

export type ToneAuthStep = "email" | "otp" | "success";

export interface ToneAuthGlassBlockProps {
  /** Brand header slot (defaults to ToneMark + ToneNote) */
  brand?: React.ReactNode;
  /** Initial email address */
  defaultEmail?: string;
  /** Liquid Glass or solid neutral card surface (default `"glass"`) */
  surface?: "glass" | "solid";
  /** Fired once OTP verification or passkey login succeeds */
  onComplete?: (payload: { email: string; method: "otp" | "passkey" }) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneAuthGlassBlock({
  brand,
  defaultEmail = "lin@tonenote.io",
  surface = "glass",
  onComplete,
  locale,
  className = "",
}: ToneAuthGlassBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";

  const [step, setStep] = React.useState<ToneAuthStep>("email");
  const [email, setEmail] = React.useState(defaultEmail);
  const [otp, setOtp] = React.useState("");
  const [method, setMethod] = React.useState<"otp" | "passkey">("otp");
  const [verifying, setVerifying] = React.useState(false);

  const timerRef = React.useRef<number | null>(null);
  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setMethod("otp");
    setOtp("");
    setStep("otp");
  };

  const verifyCode = (code: string) => {
    if (code.length < 6 || verifying) return;
    setVerifying(true);
    triggerToneHaptic("selection");
    timerRef.current = window.setTimeout(() => {
      setVerifying(false);
      setMethod("otp");
      setStep("success");
      triggerToneHaptic("success");
      triggerToneSound("confirm");
      onComplete?.({ email: email.trim(), method: "otp" });
    }, 320);
  };

  const triggerPasskey = () => {
    setMethod("passkey");
    setStep("success");
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    onComplete?.({ email: email.trim() || defaultEmail, method: "passkey" });
  };

  const resetFlow = () => {
    setOtp("");
    setVerifying(false);
    setStep("email");
  };

  const trayTitle =
    step === "email"
      ? isZh
        ? "登录工作区"
        : "Sign in to Workspace"
      : step === "otp"
        ? isZh
          ? "输入 6 位验证码"
          : "Enter verification code"
        : isZh
          ? "身份已验证"
          : "Session verified";

  const traySubtitle =
    step === "email"
      ? isZh
        ? "支持一次性验证码或本机通行密钥"
        : "Continue with one-time code or device passkey"
      : step === "otp"
        ? isZh
          ? `已发送至 ${email}`
          : `Sent to ${email}`
        : isZh
          ? method === "passkey"
            ? "通过通行密钥安全认证"
            : "邮箱一次性验证码已通过"
          : method === "passkey"
            ? "Authenticated with hardware passkey"
            : "Verified via email one-time code";

  return (
    <div
      className={toneCn(
        "tone-precision-grid relative flex min-h-[380px] w-full items-center justify-center overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-5 sm:p-8",
        className
      )}
    >
      {/* Subtle architectural contrast backdrop behind Liquid Glass card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between opacity-50"
      >
        <div className="flex items-center gap-2">
          {brand ?? (
            <>
              <ToneMark className="h-5 w-5" />
              <span
                style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-mono)" }}
                className="font-medium tracking-[0.06em] text-[var(--tone-ink-muted)]"
              >
                TONENOTE · AUTH
              </span>
            </>
          )}
        </div>
        <ToneBadge variant="plain" tone="success" dot>
          TLS 1.3
        </ToneBadge>
      </div>

      <div className="relative z-10 w-full max-w-[388px] pt-6">
        <ToneFluidTray
          open
          placement="inline"
          surface={surface}
          viewKey={step}
          title={trayTitle}
          subtitle={traySubtitle}
          onBack={step === "otp" ? () => setStep("email") : undefined}
          locale={activeLocale}
        >
          {step === "email" && (
            <form onSubmit={submitEmail} className="space-y-4">
              <ToneField label={isZh ? "工作邮箱" : "Work Email"} required>
                <ToneInput
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  autoComplete="email"
                />
              </ToneField>

              <ToneButton type="submit" variant="primary" className="w-full">
                <span>{isZh ? "发送验证码" : "Continue with Email"}</span>
                <ArrowRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </ToneButton>

              <div className="flex items-center gap-3 py-0.5">
                <span className="h-px flex-1 bg-[var(--tone-border)]" />
                <span
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "或" : "or"}
                </span>
                <span className="h-px flex-1 bg-[var(--tone-border)]" />
              </div>

              <ToneButton
                type="button"
                variant="outline"
                className="w-full"
                onClick={triggerPasskey}
              >
                <KeyRound size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "使用通行密钥登录" : "Sign in with Passkey"}</span>
              </ToneButton>
            </form>
          )}

          {step === "otp" && (
            <div className="space-y-4">
              <div className="flex justify-center py-1">
                <ToneOtpInput
                  length={6}
                  value={otp}
                  onChange={setOtp}
                  onComplete={verifyCode}
                  disabled={verifying}
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOtp("842916");
                    verifyCode("842916");
                  }}
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-focus cursor-pointer font-medium text-[var(--tone-accent)] hover:underline"
                >
                  {isZh ? "填入演示码 842916" : "Fill demo code 842916"}
                </button>
                <span
                  style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[var(--tone-ink-faint)]"
                >
                  {otp.length}/6
                </span>
              </div>

              <ToneButton
                type="button"
                variant="primary"
                className="w-full"
                loading={verifying}
                disabled={otp.length < 6}
                onClick={() => verifyCode(otp)}
              >
                {isZh ? "验证并继续" : "Verify & Continue"}
              </ToneButton>
            </div>
          )}

          {step === "success" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--tone-success-soft)] text-[var(--tone-success)]">
                  <CheckCircle2 size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="truncate font-semibold text-[var(--tone-ink)]"
                  >
                    {email}
                  </div>
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="mt-0.5 text-[var(--tone-ink-muted)]"
                  >
                    {method === "passkey"
                      ? isZh
                        ? "Passkey · Touch ID 已绑定"
                        : "Passkey · Touch ID verified"
                      : isZh
                        ? "会话有效期 14 天 · HKG"
                        : "14-day session · HKG"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ToneButton type="button" variant="outline" size="sm" onClick={resetFlow}>
                  <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "重新演示" : "Reset"}</span>
                </ToneButton>
                <ToneButton
                  type="button"
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => onComplete?.({ email, method })}
                >
                  <span>{isZh ? "进入工作区" : "Open Workspace"}</span>
                </ToneButton>
              </div>
            </div>
          )}
        </ToneFluidTray>
      </div>
    </div>
  );
}

/* --- 2. ToneSettingsWorkspaceBlock --- */

export interface ToneSettingsWorkspaceBlockProps {
  /** Render inside a bounded container height (default `true`) */
  contained?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

function ToneSettingsWorkspaceInner({
  contained = true,
  locale,
  className = "",
}: ToneSettingsWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const sound = useToneSound();

  const [nav, setNav] = React.useState("appearance");
  const [density, setDensity] = React.useState<"compact" | "default" | "spacious">("default");
  const [fontSize, setFontSize] = React.useState(14);
  const [glassEnabled, setGlassEnabled] = React.useState(true);
  const [workspaceName, setWorkspaceName] = React.useState("ToneNote Core");
  const [savedLabel, setSavedLabel] = React.useState(isZh ? "刚刚保存" : "Saved just now");

  const handleSave = () => {
    triggerToneHaptic("success");
    sound.play("confirm");
    setSavedLabel(isZh ? "配置已同步" : "Preferences synced");
  };

  return (
    <div
      data-tone-density={density === "default" ? undefined : density}
      data-tone-surface={glassEnabled ? undefined : "solid"}
      style={{ fontSize: `${fontSize}px` }}
      className={toneCn(
        "w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)]",
        contained ? "h-[540px]" : "min-h-[540px]",
        className
      )}
    >
      <ToneAppShell
        contained={contained}
        sidebarWidth={184}
        locale={activeLocale}
        mobileTitle={isZh ? "工作区设置" : "Workspace Settings"}
        mobileSubtitle={workspaceName}
        sidebarHeader={
          <div className="flex items-center gap-2 px-1">
            <ToneMark className="h-5 w-5 shrink-0" />
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {workspaceName}
            </span>
          </div>
        }
        sidebar={
          <ToneSidebarNav
            activeId={nav}
            onSelect={setNav}
            groups={[
              {
                label: isZh ? "偏好" : "Preferences",
                items: [
                  {
                    id: "appearance",
                    label: isZh ? "外观与触感" : "Appearance",
                    icon: (
                      <ToneIcon
                        icon={Sliders}
                        size="sm"
                        weight={nav === "appearance" ? "duotone" : "outline"}
                      />
                    ),
                  },
                  {
                    id: "security",
                    label: isZh ? "安全与凭据" : "Security",
                    icon: (
                      <ToneIcon
                        icon={Shield}
                        size="sm"
                        weight={nav === "security" ? "duotone" : "outline"}
                      />
                    ),
                  },
                ],
              },
            ]}
          />
        }
        header={
          <div className="flex h-12 items-center justify-between gap-3 px-5">
            <span
              style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-[var(--tone-ink-muted)]"
            >
              settings / {nav}
            </span>
            <ToneBadge variant="plain" tone={sound.enabled ? "info" : "neutral"} dot>
              {sound.enabled ? (isZh ? "微音效已开" : "Sound On") : isZh ? "静音模式" : "Muted"}
            </ToneBadge>
          </div>
        }
      >
        <div className="space-y-6">
          <TonePageHeader
            breadcrumb={
              <ToneBreadcrumb
                items={[{ label: workspaceName }, { label: isZh ? "偏好设置" : "Settings" }]}
              />
            }
            title={isZh ? "界面与交互偏好" : "Interface & Craft"}
            meta={
              <>
                <span>{isZh ? `密度: ${density}` : `Density: ${density}`}</span>
                <span>{fontSize}px</span>
                <span>{glassEnabled ? "Liquid Glass" : "Solid"}</span>
              </>
            }
            actions={
              <ToneButton variant="primary" size="sm" onClick={handleSave}>
                {isZh ? "保存偏好" : "Save"}
              </ToneButton>
            }
          />

          <ToneSettingsSection title={isZh ? "排版与密度" : "Typography & Density"}>
            <div className="space-y-4">
              <ToneField label={isZh ? "布局密度" : "Layout Density"}>
                <ToneSegmentedControl
                  value={density}
                  onChange={(v) => setDensity(v as "compact" | "default" | "spacious")}
                  options={[
                    { value: "compact", label: isZh ? "紧凑" : "Compact" },
                    { value: "default", label: isZh ? "标准" : "Default" },
                    { value: "spacious", label: isZh ? "宽松" : "Spacious" },
                  ]}
                />
              </ToneField>

              <ToneField label={isZh ? "基础字号" : "Base Font Size"} description={`${fontSize}px`}>
                <ToneSlider
                  value={fontSize}
                  min={13}
                  max={16}
                  step={1}
                  onValueChange={setFontSize}
                />
              </ToneField>
            </div>
          </ToneSettingsSection>

          <ToneSettingsSection
            bordered
            title={isZh ? "材质与音效" : "Surface & Sound"}
            footer={
              <>
                <span
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {savedLabel}
                </span>
                <ToneButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    sound.play("confirm", { force: true });
                    triggerToneHaptic("selection");
                  }}
                >
                  {sound.enabled ? (
                    <Volume2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  ) : (
                    <VolumeX size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  )}
                  <span>{isZh ? "试听" : "Test"}</span>
                </ToneButton>
              </>
            }
          >
            <div className="space-y-4">
              <ToneSwitch
                checked={glassEnabled}
                onCheckedChange={(checked) => {
                  setGlassEnabled(checked);
                  sound.play(checked ? "toggle-on" : "toggle-off");
                }}
                label={isZh ? "液态玻璃" : "Liquid Glass"}
              />
              <ToneSwitch
                checked={sound.enabled}
                onCheckedChange={(checked) => {
                  sound.setEnabled(checked);
                  if (checked) {
                    sound.play("toggle-on", { force: true });
                  }
                }}
                label={isZh ? "交互音效" : "Sound feedback"}
              />
              <ToneField label={isZh ? "工作区名称" : "Workspace Name"}>
                <ToneInput
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                />
              </ToneField>
            </div>
          </ToneSettingsSection>
        </div>
      </ToneAppShell>
    </div>
  );
}

export function ToneSettingsWorkspaceBlock(props: ToneSettingsWorkspaceBlockProps) {
  return (
    <ToneSoundProvider>
      <ToneSettingsWorkspaceInner {...props} />
    </ToneSoundProvider>
  );
}

/* --- 3. ToneAiWorkspaceBlock --- */

export interface ToneAiWorkspaceBlockProps {
  locale?: "zh" | "en";
  className?: string;
}

const AI_REPLY_ZH = `已完成 **HKG-01** 边缘节点延迟溯源，核心瓶颈集中在连接池复用与重试退避策略：

1. 当前 \`keepAliveTimeout\` 仅设为 \`5000ms\`，导致跨区长尾请求频繁重建 TLS 握手。
2. 建议调整为 \`30000ms\` 并启用单飞去重（singleflight），预计 P95 延迟降低 **38%**。

\`\`\`ts
export const edgePoolConfig = {
  keepAliveTimeoutMs: 30_000,
  maxSocketsPerOrigin: 64,
  coalesceInflight: true,
};
\`\`\`

| 指标 | 变更前 | 预估变更后 |
| --- | --- | --- |
| P95 延迟 | 84 ms | 52 ms |
| TLS 握手复用率 | 71.4% | 96.8% |`;

const AI_REPLY_EN = `Completed latency trace for **HKG-01** edge node. Two bottlenecks dominate tail latency:

1. \`keepAliveTimeout\` is capped at \`5000ms\`, forcing frequent TLS handshakes on bursty traffic.
2. Raising it to \`30000ms\` with inflight coalescing trims P95 latency by **38%**.

\`\`\`ts
export const edgePoolConfig = {
  keepAliveTimeoutMs: 30_000,
  maxSocketsPerOrigin: 64,
  coalesceInflight: true,
};
\`\`\`

| Metric | Before | Projected |
| --- | --- | --- |
| P95 Latency | 84 ms | 52 ms |
| TLS Reuse | 71.4% | 96.8% |`;

export function ToneAiWorkspaceBlock({ locale, className = "" }: ToneAiWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";

  const fullMarkdown = isZh ? AI_REPLY_ZH : AI_REPLY_EN;
  const [activeThread, setActiveThread] = React.useState("t1");
  const [prompt, setPrompt] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [streamedChars, setStreamedChars] = React.useState(fullMarkdown.length);
  const [pillStatus, setPillStatus] = React.useState<ToneDynamicPillStatus>("success");
  const [pillExpanded, setPillExpanded] = React.useState(false);
  const [reviewStatus, setReviewStatus] = React.useState<"pending" | "accepted" | "reverted">(
    "pending"
  );

  React.useEffect(() => {
    setStreamedChars(fullMarkdown.length);
  }, [fullMarkdown]);

  React.useEffect(() => {
    if (!streaming) return;
    const id = window.setInterval(() => {
      setStreamedChars((prev) => {
        if (prev >= fullMarkdown.length) {
          window.clearInterval(id);
          setStreaming(false);
          setPillStatus("success");
          return fullMarkdown.length;
        }
        return Math.min(fullMarkdown.length, prev + 22);
      });
    }, 36);
    return () => window.clearInterval(id);
  }, [streaming, fullMarkdown.length]);

  const replayStream = () => {
    setStreamedChars(18);
    setStreaming(true);
    setPillStatus("loading");
  };

  const handleSubmit = () => {
    if (!prompt.trim()) {
      replayStream();
      return;
    }
    setPrompt("");
    replayStream();
  };

  const threads = [
    { id: "t1", title: isZh ? "HKG-01 尾延迟诊断" : "HKG-01 tail latency" },
    { id: "t2", title: isZh ? "Registry 体积优化" : "Registry size audit" },
    { id: "t3", title: isZh ? "SQLite WAL 锁排查" : "SQLite WAL lock trace" },
  ];

  const displayedMarkdown = fullMarkdown.slice(0, streamedChars);

  return (
    <div
      className={toneCn(
        "tone-card grid min-h-[560px] w-full grid-cols-1 overflow-hidden rounded-[var(--tone-radius-2xl)] lg:grid-cols-[224px_minmax(0,1fr)]",
        className
      )}
    >
      {/* Left Thread Sidebar */}
      <aside className="flex flex-col border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-3 lg:border-r lg:border-b-0">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ToneIcon icon={Sparkles} size="sm" weight="duotone" />
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {isZh ? "Agent 会话" : "Agent Threads"}
            </span>
          </div>
          <ToneButton
            variant="ghost"
            size="icon"
            aria-label={isZh ? "新建会话" : "New thread"}
            onClick={replayStream}
          >
            <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </ToneButton>
        </div>

        <div className="flex gap-1 overflow-x-auto pb-1 lg:flex-1 lg:flex-col lg:overflow-x-visible lg:pb-0">
          {threads.map((t) => {
            const active = t.id === activeThread;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveThread(t.id)}
                style={{ fontSize: "var(--tone-text-xs)" }}
                className={toneCn(
                  "tone-focus flex shrink-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left transition-colors duration-[var(--tone-dur-micro)] lg:w-full",
                  active
                    ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                <ToneIcon icon={MessageSquare} size={13} weight={active ? "duotone" : "outline"} />
                <span className="truncate">{t.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 hidden border-t border-[var(--tone-border-subtle)] pt-3 lg:block">
          <ToneTokenMeter
            usedTokens={28_400}
            maxTokens={128_000}
            cacheHitRate={0.86}
            model="claude-sonnet"
            locale={activeLocale}
          />
        </div>
      </aside>

      {/* Main Agent Conversation Column */}
      <div className="flex min-w-0 flex-col bg-[var(--tone-bg)]">
        {/* Top Floating Status Capsule Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2.5">
          <ToneDynamicPill
            status={pillStatus}
            label={
              pillStatus === "loading"
                ? isZh
                  ? "正在生成诊断方案"
                  : "Streaming diagnosis"
                : isZh
                  ? "分析完成 · 3 项工具校验"
                  : "Completed · 3 checks passed"
            }
            detail={isZh ? "1.2s · 1,840 tok" : "1.2s · 1,840 tok"}
            expanded={pillExpanded}
            onExpandedChange={setPillExpanded}
            expandedContent={
              <div className="space-y-1 text-[length:var(--tone-text-xs)]">
                <div className="flex justify-between">
                  <span className="text-[var(--tone-ink-muted)]">trace_edge_latency</span>
                  <span className="tone-tabular font-mono text-[var(--tone-ink)]">312 ms</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--tone-ink-muted)]">inspect_tls_pool</span>
                  <span className="tone-tabular font-mono text-[var(--tone-ink)]">184 ms</span>
                </div>
              </div>
            }
            locale={activeLocale}
          />

          <ToneButton variant="outline" size="sm" onClick={replayStream}>
            <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "重播流式输出" : "Replay Stream"}</span>
          </ToneButton>
        </div>

        {/* Scrollable Thread Body */}
        <div className="tone-scrollbar flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <div className="flex justify-end">
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="max-w-[85%] rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[var(--tone-ink)]"
            >
              {isZh
                ? "排查 HKG-01 最近 15 分钟 P95 延迟飙升的原因，并给出最小配置变更。"
                : "Diagnose the HKG-01 P95 latency spike over the past 15m and propose the minimal config fix."}
            </div>
          </div>

          <ToneReasoningPanel
            status={streaming ? "thinking" : "done"}
            durationSec={1.2}
            steps={
              isZh
                ? [
                    "拉取 HKG-01 边缘节点 P95 采样（84ms vs 基线 34ms）",
                    "比对 TLS 握手复用率，定位 keepAliveTimeout=5000ms 过短",
                    "生成最小向后兼容连接池补丁并校验无回归",
                  ]
                : [
                    "Fetched HKG-01 P95 samples (84ms vs 34ms baseline)",
                    "Correlated TLS reuse drop with keepAliveTimeout=5000ms",
                    "Prepared backward-compatible pool diff and verified budget",
                  ]
            }
            locale={activeLocale}
          />

          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <ToneStreamMarkdown
              mode="streaming"
              isAnimating={streaming}
              caret={streaming ? "block" : undefined}
            >
              {displayedMarkdown}
            </ToneStreamMarkdown>
          </div>

          <ToneInlineReview
            original="keepAliveTimeoutMs: 5000, maxSocketsPerOrigin: 16"
            proposed="keepAliveTimeoutMs: 30000, maxSocketsPerOrigin: 64"
            confidence={0.94}
            source={{ label: "edge-router.ts:84" }}
            status={reviewStatus}
            onStatusChange={setReviewStatus}
            rationale={
              isZh
                ? "保持连接池长驻 30s 可减少 72% 重复 TLS 握手开销。"
                : "Keeping warm sockets for 30s eliminates 72% of redundant TLS handshakes."
            }
            locale={activeLocale}
          />
        </div>

        {/* Bottom Prompt Composer */}
        <div className="border-t border-[var(--tone-border-subtle)] p-3.5">
          <TonePromptComposer
            value={prompt}
            onChange={setPrompt}
            onSubmit={handleSubmit}
            onStop={() => {
              setStreaming(false);
              setPillStatus("idle");
            }}
            streaming={streaming}
            placeholder={
              isZh ? "继续追问或输入 /apply 应用补丁..." : "Ask a follow-up or type /apply..."
            }
            locale={activeLocale}
          />
        </div>
      </div>
    </div>
  );
}

/* --- 4. ToneAnalyticsDashboardBlock --- */

interface TelemetryRow extends Record<string, unknown> {
  id: string;
  service: string;
  region: string;
  status: "healthy" | "degraded";
  p95Ms: number;
  rps: number;
  cachePct: number;
}

const TELEMETRY_SERVICES = [
  "edge-router",
  "auth-gateway",
  "media-proxy",
  "sync-worker",
  "billing-api",
  "search-index",
] as const;

const TELEMETRY_REGIONS = ["HKG", "SIN", "NRT", "SJC", "FRA", "LHR"] as const;

function buildTelemetryRows(count: number): TelemetryRow[] {
  const rows: TelemetryRow[] = new Array(count);
  for (let i = 0; i < count; i++) {
    const svc = TELEMETRY_SERVICES[i % TELEMETRY_SERVICES.length];
    const reg = TELEMETRY_REGIONS[(i * 7 + 3) % TELEMETRY_REGIONS.length];
    const degraded = i % 19 === 0;
    rows[i] = {
      id: `${reg}-${String(i + 1).padStart(4, "0")}`,
      service: svc,
      region: reg,
      status: degraded ? "degraded" : "healthy",
      p95Ms: degraded ? 78 + (i % 34) : 24 + (i % 26),
      rps: 420 + ((i * 97) % 1840),
      cachePct: degraded ? 74 + (i % 12) : 91 + (i % 9),
    };
  }
  return rows;
}

export interface ToneAnalyticsDashboardBlockProps {
  /** Number of virtualized telemetry rows to generate (default 1000) */
  rowCount?: number;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneAnalyticsDashboardBlock({
  rowCount = 1000,
  locale,
  className = "",
}: ToneAnalyticsDashboardBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";

  const [range, setRange] = React.useState<"7d" | "30d" | "90d">("30d");
  const [rules, setRules] = React.useState<ToneFilterRule[]>([]);

  const allRows = React.useMemo(() => buildTelemetryRows(Math.max(50, rowCount)), [rowCount]);

  const filteredRows = React.useMemo(() => {
    if (rules.length === 0) return allRows;
    return allRows.filter((row) =>
      rules.every((r) => {
        const val = String(row[r.fieldId] ?? "").toLowerCase();
        const target = r.value.toLowerCase();
        if (!target) return true;
        if (r.operator === "is") return val === target;
        if (r.operator === "is_not") return val !== target;
        if (r.operator === "contains") return val.includes(target);
        if (r.operator === "gt") return Number(row[r.fieldId]) > Number(r.value);
        return true;
      })
    );
  }, [allRows, rules]);

  const kpiPreset =
    range === "7d"
      ? { requests: 184_290, p95: 34, cache: 96.4, deltaReq: 12.4, deltaP95: -8.2 }
      : range === "30d"
        ? { requests: 742_610, p95: 37, cache: 95.8, deltaReq: 18.6, deltaP95: -11.4 }
        : { requests: 2_198_400, p95: 39, cache: 95.1, deltaReq: 26.2, deltaP95: -6.5 };

  const filterFields = React.useMemo<ToneFilterFieldDef[]>(
    () => [
      {
        id: "status",
        label: isZh ? "状态" : "Status",
        type: "select",
        options: [
          { value: "healthy", label: isZh ? "正常" : "Healthy" },
          { value: "degraded", label: isZh ? "降级" : "Degraded" },
        ],
      },
      {
        id: "region",
        label: isZh ? "区域" : "Region",
        type: "select",
        options: TELEMETRY_REGIONS.map((r) => ({ value: r, label: r })),
      },
      {
        id: "service",
        label: isZh ? "服务" : "Service",
        type: "text",
      },
    ],
    [isZh]
  );

  const columns = React.useMemo<ToneVirtualGridColumn<TelemetryRow>[]>(
    () => [
      {
        id: "id",
        accessorKey: "id",
        header: isZh ? "节点 ID" : "Node ID",
        size: 118,
        numeric: true,
      },
      {
        id: "service",
        accessorKey: "service",
        header: isZh ? "服务" : "Service",
        size: 148,
      },
      {
        id: "region",
        accessorKey: "region",
        header: isZh ? "区域" : "Region",
        size: 92,
      },
      {
        id: "status",
        accessorKey: "status",
        header: isZh ? "状态" : "Status",
        size: 112,
        cell: (row) => (
          <ToneBadge variant="plain" tone={row.status === "healthy" ? "success" : "warning"} dot>
            {row.status === "healthy" ? (isZh ? "正常" : "Healthy") : isZh ? "降级" : "Degraded"}
          </ToneBadge>
        ),
      },
      {
        id: "p95Ms",
        accessorKey: "p95Ms",
        header: "P95 (ms)",
        size: 108,
        align: "right",
        numeric: true,
        cell: (row) => `${formatToneNumber(row.p95Ms, { locale: activeLocale })} ms`,
      },
      {
        id: "rps",
        accessorKey: "rps",
        header: "RPS",
        size: 104,
        align: "right",
        numeric: true,
        cell: (row) => formatToneNumber(row.rps, { locale: activeLocale }),
      },
      {
        id: "cachePct",
        accessorKey: "cachePct",
        header: isZh ? "缓存命中" : "Cache Hit",
        size: 112,
        align: "right",
        numeric: true,
        cell: (row) => `${row.cachePct}%`,
      },
    ],
    [isZh, activeLocale]
  );

  return (
    <div className={toneCn("space-y-5", className)}>
      {/* Top Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ToneIcon icon={Activity} size="md" weight="duotone" />
          <h3
            style={{ fontSize: "var(--tone-text-lg)" }}
            className="font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
          >
            {isZh ? "边缘观测看板" : "Edge Telemetry"}
          </h3>
        </div>
        <ToneSegmentedControl
          value={range}
          onChange={(v) => setRange(v as "7d" | "30d" | "90d")}
          options={[
            { value: "7d", label: "7D" },
            { value: "30d", label: "30D" },
            { value: "90d", label: "90D" },
          ]}
        />
      </div>

      {/* KPI Strip with Rolling Digit Columns */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="tone-card rounded-[var(--tone-radius-xl)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="font-medium text-[var(--tone-ink-muted)]"
            >
              {isZh ? "边缘吞吐量" : "Edge Throughput"}
            </span>
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular font-medium text-[var(--tone-success)]"
            >
              +{formatToneNumber(kpiPreset.deltaReq, { locale: activeLocale, decimals: 1 })}%
            </span>
          </div>
          <div
            style={{ fontSize: "var(--tone-text-2xl)" }}
            className="tone-tabular mt-1.5 font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
          >
            <ToneRollingNumber value={kpiPreset.requests} />
          </div>
        </div>

        <div className="tone-card rounded-[var(--tone-radius-xl)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="font-medium text-[var(--tone-ink-muted)]"
            >
              {isZh ? "全局 P95 延迟" : "Global P95 Latency"}
            </span>
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular font-medium text-[var(--tone-success)]"
            >
              {formatToneNumber(kpiPreset.deltaP95, { locale: activeLocale, decimals: 1 })}%
            </span>
          </div>
          <div
            style={{ fontSize: "var(--tone-text-2xl)" }}
            className="tone-tabular mt-1.5 font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
          >
            <ToneRollingNumber value={kpiPreset.p95} suffix=" ms" />
          </div>
        </div>

        <div className="tone-card rounded-[var(--tone-radius-xl)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="font-medium text-[var(--tone-ink-muted)]"
            >
              {isZh ? "缓存命中率" : "Cache Hit Ratio"}
            </span>
            <ToneBadge variant="plain" tone="success" dot>
              SLA
            </ToneBadge>
          </div>
          <div
            style={{ fontSize: "var(--tone-text-2xl)" }}
            className="tone-tabular mt-1.5 font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
          >
            <ToneRollingNumber value={kpiPreset.cache} decimals={1} suffix="%" />
          </div>
        </div>
      </div>

      {/* Dual Neutral Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="tone-card rounded-[var(--tone-radius-xl)] p-4 lg:col-span-7">
          <ToneLineAreaChart
            height={210}
            labels={["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"]}
            series={[
              {
                id: "edge",
                label: isZh ? "边缘命中" : "Edge Hits",
                data: range === "7d" ? [42, 56, 68, 84, 79, 92] : [38, 52, 74, 88, 91, 96],
              },
              {
                id: "origin",
                label: isZh ? "回源请求" : "Origin",
                data: range === "7d" ? [14, 18, 22, 19, 16, 15] : [18, 21, 25, 22, 19, 17],
              },
            ]}
          />
        </div>
        <div className="tone-card rounded-[var(--tone-radius-xl)] p-4 lg:col-span-5">
          <ToneBarChart
            height={210}
            locale={activeLocale}
            labels={["HKG", "SIN", "NRT", "SJC"]}
            series={[
              {
                id: "p50",
                label: "P50",
                data: range === "7d" ? [18, 21, 26, 22] : [19, 23, 28, 24],
              },
              {
                id: "p95",
                label: "P95",
                data: range === "7d" ? [34, 39, 58, 36] : [36, 42, 64, 38],
              },
            ]}
          />
        </div>
      </div>

      {/* Structured Filter Bar + Virtualized 1,000+ Row Grid */}
      <ToneFilterBar
        fields={filterFields}
        rules={rules}
        onChange={setRules}
        locale={activeLocale}
      />

      <ToneVirtualDataGrid
        data={filteredRows}
        columns={columns}
        getRowId={(r) => r.id}
        height={320}
        initialPinning={{ left: ["id"] }}
        locale={activeLocale}
      />
    </div>
  );
}

/* --- 5. ToneEditorialPortalBlock --- */

export interface ToneEditorialPortalBlockProps {
  /** Portal brand mark title (default `"Tone Open"`) */
  brandName?: string;
  locale?: "zh" | "en";
  className?: string;
}

interface PortalDirectoryEntry {
  id: string;
  category: "core" | "native" | "tooling";
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  version: string;
  downloads: number;
}

const PORTAL_DIRECTORY_ENTRIES: ReadonlyArray<PortalDirectoryEntry> = [
  {
    id: "pkg-tokens",
    category: "core",
    titleZh: "基础令牌集",
    titleEn: "Core Tokens",
    descZh: "中性色阶、字号与边框变量。",
    descEn: "Neutral scale, type scale, and border tokens.",
    version: "v12.0.4",
    downloads: 48200,
  },
  {
    id: "pkg-editorial",
    category: "core",
    titleZh: "门户组件切片",
    titleEn: "Editorial Slice",
    descZh: "章节、索引列表、目录条与卡片。",
    descEn: "Sections, indexed lists, directory bar, and cards.",
    version: "v12.0.4",
    downloads: 29600,
  },
  {
    id: "pkg-swiftui",
    category: "native",
    titleZh: "SwiftUI 导出",
    titleEn: "SwiftUI Export",
    descZh: "Color 资产、圆角与玻璃修饰器。",
    descEn: "Color assets, radii, and glass modifiers.",
    version: "v12.0.2",
    downloads: 18900,
  },
  {
    id: "pkg-compose",
    category: "native",
    titleZh: "Compose 主题",
    titleEn: "Compose Theme",
    descZh: "LocalToneColors 与 Material 3 映射。",
    descEn: "LocalToneColors and Material 3 mapping.",
    version: "v12.0.2",
    downloads: 15400,
  },
  {
    id: "pkg-mcp",
    category: "tooling",
    titleZh: "MCP 服务",
    titleEn: "MCP Server",
    descZh: "按需查询组件与 Token 定义。",
    descEn: "On-demand component and token queries.",
    version: "v12.0.1",
    downloads: 34100,
  },
];

const PORTAL_MAINTAINERS = [
  { name: "林知夏" },
  { name: "周明远" },
  { name: "苏清禾" },
  { name: "陈屿" },
  { name: "Hannah Park" },
  { name: "Devon Brooks" },
] as const;

export function ToneEditorialPortalBlock({
  brandName = "Tone Open",
  locale,
  className = "",
}: ToneEditorialPortalBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";

  const [stageId, setStageId] = React.useState("architecture");
  const [category, setCategory] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedEntryId, setSelectedEntryId] = React.useState<string>("pkg-editorial");
  const [activeTile, setActiveTile] = React.useState<string | null>(null);

  const filteredEntries = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORTAL_DIRECTORY_ENTRIES.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (!q) return true;
      const haystack = `${entry.titleZh} ${entry.titleEn} ${entry.descZh} ${entry.descEn} ${entry.version}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const counts = React.useMemo(() => {
    let core = 0;
    let native = 0;
    let tooling = 0;
    for (const item of PORTAL_DIRECTORY_ENTRIES) {
      if (item.category === "core") core += 1;
      else if (item.category === "native") native += 1;
      else tooling += 1;
    }
    return { all: PORTAL_DIRECTORY_ENTRIES.length, core, native, tooling };
  }, []);

  const stageItems = React.useMemo(
    () => [
      {
        id: "architecture",
        label: isZh ? "令牌架构" : "Tokens",
        summary: isZh ? "中性表面与悬浮玻璃分层。" : "Neutral surfaces and floating glass.",
        meta: "AAA",
        stage: (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: isZh ? "对比度峰值" : "Peak Contrast", value: "19.9:1" },
                { label: isZh ? "模块切片" : "Modular Slices", value: "12" },
                { label: isZh ? "原生目标" : "Native Targets", value: "3" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5"
                >
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="text-[var(--tone-ink-muted)]"
                  >
                    {m.label}
                  </div>
                  <div
                    style={{ fontSize: "var(--tone-text-xl)", fontFamily: "var(--tone-font-sans)" }}
                    className="tone-tabular mt-1 font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
            <ToneBreakdownBar
              locale={activeLocale}
              title={isZh ? "v12.0 季度里程碑完成度" : "v12.0 Milestone Coverage"}
              total={240}
              segments={[
                {
                  id: "core-ui",
                  label: isZh ? "核心原语" : "Core UI",
                  value: 112,
                  colorVar: "var(--tone-chart-1)",
                },
                {
                  id: "editorial",
                  label: isZh ? "门户编辑" : "Editorial",
                  value: 46,
                  colorVar: "var(--tone-chart-4)",
                },
                {
                  id: "native",
                  label: isZh ? "全端原生" : "Native",
                  value: 48,
                  colorVar: "var(--tone-chart-2)",
                },
              ]}
            />
          </div>
        ),
      },
      {
        id: "native",
        label: isZh ? "原生导出" : "Native Exports",
        summary: isZh
          ? "从 tokens.css 生成 SwiftUI、Compose 与 WXSS。"
          : "Generates SwiftUI, Compose, and WXSS from tokens.css.",
        meta: "3 Targets",
        stage: (
          <div className="space-y-4">
            <div className="divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              {[
                { target: "SwiftUI · iOS 26", file: "ToneTokens.swift", status: "Ready" },
                { target: "Jetpack Compose", file: "ToneTheme.kt", status: "Ready" },
                { target: "WeChat Mini Program", file: "tone.wxss", status: "Ready" },
              ].map((row) => (
                <div
                  key={row.file}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="font-medium text-[var(--tone-ink)]"
                    >
                      {row.target}
                    </div>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                      className="text-[var(--tone-ink-faint)]"
                    >
                      {row.file}
                    </div>
                  </div>
                  <ToneBadge variant="plain" tone="success" dot>
                    {row.status}
                  </ToneBadge>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        id: "pipeline",
        label: isZh ? "发布校验" : "Release Gate",
        summary: isZh ? "对比度、令牌一致性与动效检查。" : "Contrast, token parity, and motion checks.",
        meta: "100%",
        stage: (
          <div className="space-y-4">
            <ToneBreakdownBar
              locale={activeLocale}
              title={isZh ? "校验项分布" : "Gate Share"}
              segments={[
                {
                  id: "contrast",
                  label: isZh ? "对比度" : "Contrast",
                  value: 44,
                  colorVar: "var(--tone-chart-1)",
                },
                {
                  id: "tokens",
                  label: isZh ? "令牌" : "Tokens",
                  value: 32,
                  colorVar: "var(--tone-chart-4)",
                },
                {
                  id: "a11y",
                  label: isZh ? "无障碍" : "A11y",
                  value: 24,
                  colorVar: "var(--tone-chart-5)",
                },
              ]}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3">
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="text-[var(--tone-ink-secondary)]"
              >
                {isZh ? "全部校验通过" : "All checks passed"}
              </span>
              <span
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                className="tone-tabular text-[var(--tone-ink-faint)]"
              >
                v12.0.4 · 100%
              </span>
            </div>
          </div>
        ),
      },
    ],
    [isZh, activeLocale]
  );

  const marqueeItems = React.useMemo(
    () =>
      [
        "React 19",
        "Tailwind CSS v4",
        "@base-ui/react",
        "shadcn v3 Registry",
        "SwiftUI iOS 26",
        "Jetpack Compose",
        "WeChat WXSS",
        "Remote MCP",
      ].map((label) => ({
        id: label,
        content: (
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="inline-flex h-8 items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink-secondary)]"
          >
            {label}
          </span>
        ),
      })),
    []
  );

  return (
    <div
      className={toneCn(
        "overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)]",
        className
      )}
    >
      {/* 1. Architectural Brand Hero */}
      <ToneEditorialHero
        locale={activeLocale}
        maxWidth="xl"
        size="md"
        eyebrow={brandName}
        title={isZh ? "模块与包目录" : "Module Directory"}
        actions={
          <>
            <ToneButton
              variant="primary"
              size="md"
              onClick={() => {
                setStageId("architecture");
                triggerToneSound("tick");
              }}
            >
              <span>{isZh ? "浏览目录" : "Directory"}</span>
              <ToneIcon icon={ArrowRight} size="sm" />
            </ToneButton>
            <ToneButton
              variant="outline"
              size="md"
              onClick={() => {
                setStageId("native");
                triggerToneSound("tick");
              }}
            >
              <span>{isZh ? "原生导出" : "Native"}</span>
            </ToneButton>
          </>
        }
        media={
          <div className="pt-2">
            <ToneMarquee
              items={marqueeItems}
              ariaLabel={isZh ? "支持平台" : "Supported platforms"}
            />
          </div>
        }
      />

      {/* 2. Interactive Feature Stage */}
      <ToneEditorialSection
        locale={activeLocale}
        maxWidth="xl"
        layout="stacked"
        index={1}
        title={isZh ? "特性" : "Features"}
        bordered={false}
      >
        <ToneFeatureStage
          locale={activeLocale}
          items={stageItems}
          value={stageId}
          onValueChange={setStageId}
        />
      </ToneEditorialSection>

      {/* 3. Community Directory & Breakdown Metrics */}
      <ToneEditorialSection
        locale={activeLocale}
        maxWidth="xl"
        index={2}
        title={isZh ? "发布包与维护者" : "Packages & Maintainers"}
        layout="stacked"
      >
        <div className="space-y-5">
          <ToneDirectoryHeader
            locale={activeLocale}
            title={isZh ? "模块分发" : "Distribution"}
            avatars={PORTAL_MAINTAINERS}
            avatarLabel={isZh ? "6 位核心维护者" : "6 core maintainers"}
            stats={[
              {
                id: "downloads",
                label: isZh ? "月安装量" : "Monthly Installs",
                value: 146200,
                compact: true,
                delta: "+18%",
              },
              {
                id: "slices",
                label: isZh ? "独立切片" : "Slices",
                value: 12,
              },
              {
                id: "contrast",
                label: isZh ? "对比达标" : "AA/AAA Pass",
                value: 100,
                suffix: "%",
              },
            ]}
          />

          <ToneDirectoryBar
            locale={activeLocale}
            value={category}
            onValueChange={setCategory}
            query={query}
            onQueryChange={setQuery}
            resultCount={filteredEntries.length}
            searchPlaceholder={isZh ? "搜索包名或版本..." : "Search packages or versions..."}
            chips={[
              { value: "all", label: isZh ? "全部" : "All", count: counts.all },
              { value: "core", label: isZh ? "核心" : "Core", count: counts.core },
              { value: "native", label: isZh ? "原生" : "Native", count: counts.native },
              { value: "tooling", label: isZh ? "工具" : "Tooling", count: counts.tooling },
            ]}
          />

          <ToneIndexedList
            locale={activeLocale}
            variant="bordered"
            items={filteredEntries.map((entry) => ({
              id: entry.id,
              title: isZh ? entry.titleZh : entry.titleEn,
              description: isZh ? entry.descZh : entry.descEn,
              active: selectedEntryId === entry.id,
              tag: (
                <ToneBadge tone="secondary">
                  {entry.version}
                </ToneBadge>
              ),
              meta: `${formatToneNumber(entry.downloads, { locale: activeLocale, compact: true })}/${isZh ? "月" : "mo"}`,
              onClick: () => setSelectedEntryId(entry.id),
            }))}
            emptyLabel={isZh ? "没有匹配的发布包" : "No matching packages"}
          />

          <div className="tone-card p-5">
            <ToneBreakdownBar
              locale={activeLocale}
              title={isZh ? "各切片月度下载占比" : "Monthly Install Breakdown"}
              segments={[
                {
                  id: "seg-core",
                  label: isZh ? "核心切片" : "Core Slices",
                  value: 77800,
                  colorVar: "var(--tone-chart-1)",
                },
                {
                  id: "seg-tooling",
                  label: "MCP / CLI",
                  value: 34100,
                  colorVar: "var(--tone-chart-4)",
                },
                {
                  id: "seg-swiftui",
                  label: "SwiftUI",
                  value: 18900,
                  colorVar: "var(--tone-chart-2)",
                },
                {
                  id: "seg-compose",
                  label: "Compose",
                  value: 15400,
                  colorVar: "var(--tone-chart-3)",
                },
              ]}
            />
          </div>
        </div>
      </ToneEditorialSection>

      {/* 4. Editorial Stories & Monochrome Action Tiles */}
      <ToneEditorialSection
        locale={activeLocale}
        maxWidth="xl"
        index={3}
        title={isZh ? "快速入口" : "Quick Links"}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ToneShowcaseCard
              locale={activeLocale}
              index="01"
              title={isZh ? "表面分层" : "Surface Layers"}
              description={
                isZh ? "正文实色，浮层玻璃。" : "Solid content, floating glass chrome."
              }
              meta="DESIGN.md"
              onClick={() => setActiveTile("spec")}
            />
            <ToneShowcaseCard
              locale={activeLocale}
              index="02"
              title={isZh ? "字体标尺" : "Type Scale"}
              description={isZh ? "响应式字号与中英混排。" : "Responsive scale with CJK support."}
              meta="tokens.css"
              onClick={() => setActiveTile("type")}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <ToneActionTile
              locale={activeLocale}
              tone="primary"
              title={isZh ? "安装切片" : "Add Slice"}
              icon={<ToneIcon icon={Terminal} size="md" />}
              meta={activeTile === "cli" ? (isZh ? "已选中" : "Selected") : "/r/tone/editorial.json"}
              onClick={() => setActiveTile("cli")}
            />
            <ToneActionTile
              locale={activeLocale}
              tone="surface"
              title={isZh ? "规范文档" : "Docs"}
              icon={<ToneIcon icon={BookOpen} size="md" />}
              meta={activeTile === "docs" ? (isZh ? "已选中" : "Selected") : "DESIGN.md"}
              onClick={() => setActiveTile("docs")}
            />
            <ToneActionTile
              locale={activeLocale}
              tone="subtle"
              title={isZh ? "原生导出" : "Native Exports"}
              icon={<ToneIcon icon={Compass} size="md" />}
              meta={activeTile === "native" ? (isZh ? "已选中" : "Selected") : "Swift · Kotlin · WXSS"}
              onClick={() => setActiveTile("native")}
            />
          </div>
        </div>
      </ToneEditorialSection>
    </div>
  );
}
