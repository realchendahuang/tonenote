"use client";

import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  FileCode2,
  FileText,
  FolderKanban,
  Heading2,
  KeyRound,
  LayoutGrid,
  ListChecks,
  Lock,
  MessageSquare,
  Plus,
  Quote,
  RotateCcw,
  Shield,
  Sliders,
  Cpu,
  Table2,
  Terminal,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  ToneAgentGraph,
  ToneArtifactCanvas,
  type ToneArtifactVersion,
  ToneChatThread,
  ToneContextTray,
  ToneReasoningPanel,
  ToneTokenMeter,
  ToneToolCallCard,
} from "./ai";
import { ToneInlineReview, ToneStreamMarkdown } from "./ai-stream";
import { ToneAvatar } from "./avatar";
import { ToneBarChart, ToneBreakdownBar, ToneLineAreaChart } from "./charts";
import { toneCn } from "./cn";
import { ToneVirtualDataGrid, type ToneVirtualGridColumn } from "./data-grid";
import {
  ToneActionTile,
  ToneAnnotationThread,
  ToneBookmarkCard,
  ToneDirectoryBar,
  ToneDirectoryHeader,
  ToneDocumentHeader,
  ToneEditorialHero,
  ToneEditorialSection,
  ToneFeatureStage,
  ToneIndexedList,
  ToneMarquee,
  ToneShowcaseCard,
  ToneSlashMenu,
  type ToneAnnotationThreadItem,
} from "./editorial";
import {
  ToneDynamicPill,
  type ToneDynamicPillStatus,
  ToneFluidTray,
  ToneSelectionToolbar,
} from "./fluid";
import { formatToneNumber, triggerToneSound, type ToneLocale } from "./format";
import { ToneProgressiveBlur } from "./glass";
import { TONE_ICON_STROKE, ToneIcon } from "./icons";
import {
  ToneActivityFeed,
  ToneApiKeyList,
  ToneField,
  ToneFilterBar,
  ToneKanbanBoard,
  ToneMasterDetail,
  ToneNotificationCenter,
  TonePermissionMatrix,
  TonePricingTable,
  TonePropertyInspector,
  ToneSplitPane,
  type ToneApiKeyItem,
  type ToneFilterFieldDef,
  type ToneFilterRule,
  type ToneKanbanCard,
  type ToneNotificationItem,
  type TonePermissionMap,
} from "./patterns";
import { isImeComposing, triggerToneHaptic, useToneLocale } from "./runtime";
import { ToneAppShell, TonePageHeader, ToneSettingsSection } from "./shells";
import { ToneAlert } from "./ui/alert";
import { ToneApprovalCard } from "./ui/approval-card";
import { ToneBadge } from "./ui/badge";
import { ToneBreadcrumb } from "./ui/breadcrumb";
import { ToneButton } from "./ui/button";
import { ToneChatMessage } from "./ui/chat-message";
import { ToneCodeBlock } from "./ui/code-block";
import { ToneInput } from "./ui/input";
import { ToneKpiCard } from "./ui/kpi-card";
import { ToneMark } from "./ui/mark";
import { ToneMeter } from "./ui/meter";
import { ToneOtpInput } from "./ui/otp-input";
import { TonePromptComposer } from "./ui/prompt-composer";
import { ToneProse } from "./ui/prose";
import { ToneSegmentedControl } from "./ui/segmented-control";
import { ToneSidebarNav } from "./ui/sidebar-nav";
import { ToneSlider } from "./ui/slider";
import { ToneSoundProvider, useToneSound } from "./ui/sound";
import { ToneSwitch } from "./ui/switch";
import { ToneTabs } from "./ui/tabs";
import { ToneTagInput } from "./ui/tag-input";
import { ToneTransitionPanel } from "./ui/transition-panel";
import { ToneTreeView, type ToneTreeNode } from "./ui/tree-view";

/* ==========================================================================
 * Tone UI v1.0 — 10 Production Business Blocks (blocks.json)
 *   1. ToneAuthGlassBlock         (Email ↔ OTP ↔ Passkey Verified Overlay Glass Flow)
 *   2. ToneSettingsWorkspaceBlock (AppShell + Appearance / Security & Credentials)
 *   3. ToneAiWorkspaceBlock       (Multi-Thread Sessions + DynamicPill + Reasoning + Streamdown)
 *   4. ToneAnalyticsDashboardBlock(KPI Cards + Bar/Line Charts + FilterBar + VirtualDataGrid)
 *   5. ToneEditorialPortalBlock   (Brand & Community Portal: Hero + Stage + Directory + Breakdown)
 *   6. ToneAgentStudioBlock       (ContextTray + ChatThread + ToolCall + ArtifactCanvas + AgentGraph)
 *   7. ToneIssueWorkspaceBlock    (FilterBar + Table/Kanban/Activity + PropertyInspector + Notifications)
 *   8. ToneBillingTeamBlock       (Usage Meters + PricingTable + RBAC PermissionMatrix + ApiKeyList)
 *   9. ToneOnboardingWizardBlock  (4-Step FluidTray Height-Morphing Workspace Setup Wizard)
 *  10. ToneKnowledgeDocsBlock     (DocTree + DocumentHeader + SelectionToolbar + SlashMenu + Annotations)
 * ========================================================================== */

/* --- 1. ToneAuthGlassBlock --- */

export type ToneAuthStep = "email" | "otp" | "success";

export interface ToneAuthGlassBlockProps {
  /** Render inside a bounded embedded frame (default `true`); pass `false` for full-viewport standalone page */
  contained?: boolean;
  /** Brand header slot (defaults to ToneMark + ToneNote) */
  brand?: React.ReactNode;
  /** Initial email address */
  defaultEmail?: string;
  /** Solid neutral paper card (default `"solid"`) or overlay glass surface when floated */
  surface?: "solid" | "glass";
  /** Show hardware passkey sign-in option (default `true`) */
  allowPasskey?: boolean;
  /** Optional custom async/sync code dispatch callback */
  onSendCode?: (email: string) => void;
  /** Fired once OTP verification or passkey login succeeds */
  onComplete?: (payload: { email: string; method: "otp" | "passkey" }) => void;
  locale?: ToneLocale;
  className?: string;
}

export function ToneAuthGlassBlock({
  contained = true,
  brand,
  defaultEmail = "lin@tonenote.io",
  surface = "solid",
  allowPasskey = true,
  onSendCode,
  onComplete,
  locale,
  className = "",
}: ToneAuthGlassBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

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
    onSendCode?.(email.trim());
    setMethod("otp");
    setOtp("");
    setStep("otp");
  };

  const clearVerifyTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const verifyCode = (code: string) => {
    if (code.length < 6 || verifying) return;
    clearVerifyTimer();
    setVerifying(true);
    triggerToneHaptic("selection");
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setVerifying(false);
      setMethod("otp");
      setStep("success");
      triggerToneHaptic("success");
      triggerToneSound("confirm");
      onComplete?.({ email: email.trim(), method: "otp" });
    }, 320);
  };

  const triggerPasskey = () => {
    clearVerifyTimer();
    setMethod("passkey");
    setStep("success");
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    onComplete?.({ email: email.trim() || defaultEmail, method: "passkey" });
  };

  const resetFlow = () => {
    clearVerifyTimer();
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
    step === "otp" ? (isZh ? `已发送至 ${email}` : `Sent to ${email}`) : undefined;

  const RootTag = contained ? "div" : "main";

  return (
    <RootTag
      className={toneCn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden",
        contained
          ? "tone-stage min-h-[380px] rounded-[var(--tone-radius-xl)] p-5 sm:p-8"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg-stage)] px-5 py-12 text-[var(--tone-ink)] shadow-none sm:px-10 sm:py-16",
        className
      )}
    >
      <div aria-hidden="true" className="tone-optical-grid pointer-events-none absolute inset-0" />
      {contained && (
        /* Subtle architectural header strip */
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between opacity-50"
        >
          <div className="flex items-center gap-2">
            {brand ?? (
              <>
                <ToneMark className="h-5 w-5" />
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  ToneNote
                </span>
              </>
            )}
          </div>
        </div>
      )}

      <div
        className={toneCn(
          "relative z-10 w-full",
          contained ? "max-w-[388px] pt-6" : "max-w-[404px]"
        )}
      >
        {!contained && (
          <div className="mb-6 flex flex-col items-center gap-2.5 text-center">
            <ToneMark className="h-7 w-7" />
            <h1
              style={{ fontSize: "var(--tone-text-xl)" }}
              className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {brand ?? "ToneNote"}
            </h1>
          </div>
        )}
        <ToneFluidTray
          open
          placement="inline"
          surface={surface}
          viewKey={step}
          title={trayTitle}
          subtitle={traySubtitle}
          onBack={
            step === "otp"
              ? () => {
                  clearVerifyTimer();
                  setVerifying(false);
                  setStep("email");
                }
              : undefined
          }
          locale={activeLocale}
        >
          {step === "email" && (
            <form onSubmit={submitEmail} className="space-y-4">
              <ToneField label={isZh ? "工作邮箱" : "Work Email"} required>
                <ToneInput
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (isImeComposing(e) && e.key === "Enter") {
                      e.preventDefault();
                    }
                  }}
                  placeholder="zhiyao@tonenote.app"
                  autoComplete="email"
                />
              </ToneField>

              <ToneButton type="submit" variant="primary" className="w-full">
                <span>{isZh ? "发送验证码" : "Continue with Email"}</span>
                <ArrowRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </ToneButton>

              {allowPasskey && (
                <>
                  <div className="flex items-center gap-3 py-0.5">
                    <span className="h-px flex-1 bg-[var(--tone-border)]" />
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {isZh ? "或" : "or"}
                    </span>
                    <span className="h-px flex-1 bg-[var(--tone-border)]" />
                  </div>

                  <ToneButton
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={triggerPasskey}
                  >
                    <KeyRound size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "使用通行密钥登录" : "Sign in with Passkey"}</span>
                  </ToneButton>
                </>
              )}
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
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="tone-focus tone-touch-target cursor-pointer font-medium text-[var(--tone-accent-ink)] hover:underline"
                >
                  {isZh ? "填入演示码 842916" : "Fill demo code 842916"}
                </button>
                <span
                  style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[var(--tone-ink-muted)]"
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
              <div className="flex items-center gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] text-[var(--tone-success-ink)]">
                  <CheckCircle2 size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="truncate font-semibold text-[var(--tone-ink)]"
                  >
                    {email}
                  </div>
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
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
                <ToneButton type="button" variant="secondary" size="sm" onClick={resetFlow}>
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
    </RootTag>
  );
}

/* --- 2. ToneSettingsWorkspaceBlock --- */

export interface ToneSettingsWorkspaceBlockProps {
  /** Render inside a bounded container height (default `true`) */
  contained?: boolean;
  /** Initial workspace name */
  defaultWorkspaceName?: string;
  /** Initial active navigation tab */
  defaultSection?: "appearance" | "security";
  /** Fired when user saves workspace preferences */
  onSavePreferences?: (prefs: {
    workspaceName: string;
    density: "compact" | "default" | "spacious";
    fontSize: number;
    glassEnabled: boolean;
    soundEnabled: boolean;
    passkeyRequired: boolean;
    auditRetention: boolean;
    sessionTimeoutMin: number;
  }) => void;
  locale?: ToneLocale;
  className?: string;
}

function ToneSettingsWorkspaceInner({
  contained = true,
  defaultWorkspaceName = "ToneNote Core",
  defaultSection = "appearance",
  onSavePreferences,
  locale,
  className = "",
}: ToneSettingsWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const sound = useToneSound();

  const [nav, setNav] = React.useState<"appearance" | "security">(defaultSection);
  const [density, setDensity] = React.useState<"compact" | "default" | "spacious">("default");
  const [fontSize, setFontSize] = React.useState(14);
  const [glassEnabled, setGlassEnabled] = React.useState(true);
  const [workspaceName, setWorkspaceName] = React.useState(defaultWorkspaceName);
  const [passkeyRequired, setPasskeyRequired] = React.useState(true);
  const [auditRetention, setAuditRetention] = React.useState(true);
  const [sessionTimeoutMin, setSessionTimeoutMin] = React.useState(60);
  const [revokedOtherSessions, setRevokedOtherSessions] = React.useState(false);
  const [savedLabel, setSavedLabel] = React.useState(isZh ? "刚刚保存" : "Saved just now");

  const handleSave = () => {
    triggerToneHaptic("success");
    sound.play("confirm");
    setSavedLabel(isZh ? "配置已同步" : "Preferences synced");
    onSavePreferences?.({
      workspaceName,
      density,
      fontSize,
      glassEnabled,
      soundEnabled: sound.enabled,
      passkeyRequired,
      auditRetention,
      sessionTimeoutMin,
    });
  };

  return (
    <div
      data-tone-density={density === "default" ? undefined : density}
      data-tone-surface={glassEnabled ? undefined : "solid"}
      data-tone-font-size={fontSize}
      className={toneCn(
        "w-full bg-[var(--tone-bg)]",
        contained
          ? "h-[540px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)]"
          : "min-h-dvh rounded-none border-0 shadow-none",
        className
      )}
    >
      <ToneAppShell
        contained={contained}
        mainAs={contained ? "div" : "main"}
        sidebarWidth={contained ? 184 : 232}
        locale={activeLocale}
        mobileTitle={isZh ? "工作区设置" : "Workspace Settings"}
        mobileSubtitle={workspaceName}
        sidebarHeader={
          <div className="flex items-center gap-2 px-1">
            <ToneMark className="h-5 w-5 shrink-0" />
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {workspaceName}
            </span>
          </div>
        }
        sidebar={
          <ToneSidebarNav
            activeId={nav}
            onSelect={(id) => setNav(id === "security" ? "security" : "appearance")}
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
          <div className="flex w-full min-w-0 items-center justify-between gap-3">
            <span
              style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-mono)" }}
              className="truncate text-[var(--tone-ink-muted)]"
            >
              settings / {nav}
            </span>
            <ToneBadge tone={sound.enabled ? "info" : "neutral"}>
              {sound.enabled ? (isZh ? "微音效已开" : "Sound On") : isZh ? "静音模式" : "Muted"}
            </ToneBadge>
          </div>
        }
      >
        <div className="space-y-6">
          <TonePageHeader
            headingAs={contained ? "h2" : "h1"}
            breadcrumb={
              <ToneBreadcrumb
                items={[
                  { label: workspaceName },
                  {
                    label:
                      nav === "security"
                        ? isZh
                          ? "安全与凭据"
                          : "Security"
                        : isZh
                          ? "外观与触感"
                          : "Appearance",
                  },
                ]}
              />
            }
            title={
              nav === "security"
                ? isZh
                  ? "安全策略与会话"
                  : "Security & Sessions"
                : isZh
                  ? "界面与交互偏好"
                  : "Interface & Craft"
            }
            meta={
              nav === "security" ? (
                <>
                  <span>{passkeyRequired ? "WebAuthn MFA" : "OTP"}</span>
                  <span>{sessionTimeoutMin}m idle</span>
                  <span>
                    {auditRetention
                      ? isZh
                        ? "审计留存开启"
                        : "Audit On"
                      : isZh
                        ? "审计关闭"
                        : "Audit Off"}
                  </span>
                </>
              ) : (
                <>
                  <span>{isZh ? `密度: ${density}` : `Density: ${density}`}</span>
                  <span>{fontSize}px</span>
                  <span>{glassEnabled ? "Overlay Glass" : "Solid"}</span>
                </>
              )
            }
            actions={
              <ToneButton variant="primary" size="sm" onClick={handleSave}>
                {isZh ? "保存偏好" : "Save"}
              </ToneButton>
            }
          />

          <ToneTransitionPanel
            activeKey={nav}
            direction={nav === "security" ? 1 : -1}
            className="space-y-4"
          >
            {nav === "appearance" ? (
              <div className="space-y-4">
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

                    <ToneField
                      label={isZh ? "基础字号" : "Base Font Size"}
                      description={`${fontSize}px`}
                    >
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
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="text-[var(--tone-ink-muted)]"
                      >
                        {savedLabel}
                      </span>
                      <ToneButton
                        variant="secondary"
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
                      label={isZh ? "毛玻璃浮层" : "Overlay Glass"}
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
            ) : (
              <div className="space-y-4">
                <ToneSettingsSection title={isZh ? "身份认证策略" : "Authentication Policy"}>
                  <div className="space-y-4">
                    <ToneSwitch
                      checked={passkeyRequired}
                      onCheckedChange={(checked) => {
                        setPasskeyRequired(checked);
                        sound.play(checked ? "toggle-on" : "toggle-off");
                      }}
                      label={
                        isZh
                          ? "强制使用硬件通行密钥 (WebAuthn)"
                          : "Require hardware passkey (WebAuthn)"
                      }
                    />
                    <ToneSwitch
                      checked={auditRetention}
                      onCheckedChange={(checked) => {
                        setAuditRetention(checked);
                        sound.play(checked ? "toggle-on" : "toggle-off");
                      }}
                      label={
                        isZh ? "保留 90 天敏感操作审计日志" : "Retain 90-day security audit trail"
                      }
                    />
                    <ToneField
                      label={isZh ? "会话空闲自动锁定" : "Idle Session Timeout"}
                      description={`${sessionTimeoutMin} min`}
                    >
                      <ToneSlider
                        value={sessionTimeoutMin}
                        min={15}
                        max={120}
                        step={15}
                        onValueChange={setSessionTimeoutMin}
                      />
                    </ToneField>
                  </div>
                </ToneSettingsSection>

                <ToneSettingsSection
                  bordered
                  title={isZh ? "活跃设备会话" : "Active Device Sessions"}
                  footer={
                    <>
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="text-[var(--tone-ink-muted)]"
                      >
                        {revokedOtherSessions
                          ? isZh
                            ? "已注销其他 3 台设备"
                            : "Revoked 3 other sessions"
                          : savedLabel}
                      </span>
                      <ToneButton
                        variant={revokedOtherSessions ? "secondary" : "destructive"}
                        size="sm"
                        disabled={revokedOtherSessions}
                        onClick={() => {
                          setRevokedOtherSessions(true);
                          triggerToneHaptic("warning");
                          sound.play("confirm");
                        }}
                      >
                        <Lock size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>
                          {revokedOtherSessions
                            ? isZh
                              ? "已安全注销"
                              : "Sessions Revoked"
                            : isZh
                              ? "注销其他设备"
                              : "Revoke Other Devices"}
                        </span>
                      </ToneButton>
                    </>
                  }
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]">
                    {[
                      { device: "MacBook Pro · Safari 19", loc: "HKG · Current", active: true },
                      {
                        device: "iPad Pro · ToneNote App",
                        loc: "SIN · 2h ago",
                        active: !revokedOtherSessions,
                      },
                    ].map((s) => (
                      <div
                        key={s.device}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div
                            style={{ fontSize: "var(--tone-text-caption)" }}
                            className="truncate font-medium text-[var(--tone-ink)]"
                          >
                            {s.device}
                          </div>
                          <div
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="text-[var(--tone-ink-muted)]"
                          >
                            {s.loc}
                          </div>
                        </div>
                        <ToneBadge tone={s.active ? "success" : "neutral"}>
                          {s.active ? (isZh ? "在线" : "Active") : isZh ? "已注销" : "Revoked"}
                        </ToneBadge>
                      </div>
                    ))}
                  </div>
                </ToneSettingsSection>
              </div>
            )}
          </ToneTransitionPanel>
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

/* --- 3. ToneAiWorkspaceBlock (Multi-Thread Interactive + Data-Driven) --- */

export interface ToneAiWorkspaceThread {
  id: string;
  title: string;
  prompt: string;
  reasoningSteps: ReadonlyArray<string>;
  replyMarkdown: string;
  reviewOriginal?: string;
  reviewProposed?: string;
  reviewSource?: string;
  reviewRationale?: string;
  tokensUsed?: number;
}

export interface ToneAiWorkspaceBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone workspace */
  contained?: boolean;
  /** Optional custom conversation threads; falls back to curated diagnostics threads */
  threads?: ReadonlyArray<ToneAiWorkspaceThread>;
  defaultThreadId?: string;
  onSendPrompt?: (threadId: string, prompt: string) => void;
  locale?: ToneLocale;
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

function buildDefaultAiThreads(isZh: boolean): ReadonlyArray<ToneAiWorkspaceThread> {
  return [
    {
      id: "t1",
      title: isZh ? "HKG-01 尾延迟诊断" : "HKG-01 tail latency",
      prompt: isZh
        ? "排查 HKG-01 最近 15 分钟 P95 延迟飙升的原因，并给出最小配置变更。"
        : "Diagnose the HKG-01 P95 latency spike over the past 15m and propose the minimal config fix.",
      reasoningSteps: isZh
        ? [
            "拉取 HKG-01 边缘节点 P95 采样（84ms vs 基线 34ms）",
            "比对 TLS 握手复用率，定位 keepAliveTimeout=5000ms 过短",
            "生成最小向后兼容连接池补丁并校验无回归",
          ]
        : [
            "Fetched HKG-01 P95 samples (84ms vs 34ms baseline)",
            "Correlated TLS reuse drop with keepAliveTimeout=5000ms",
            "Prepared backward-compatible pool diff and verified budget",
          ],
      replyMarkdown: isZh ? AI_REPLY_ZH : AI_REPLY_EN,
      reviewOriginal: "keepAliveTimeoutMs: 5000, maxSocketsPerOrigin: 16",
      reviewProposed: "keepAliveTimeoutMs: 30000, maxSocketsPerOrigin: 64",
      reviewSource: "edge-router.ts:84",
      reviewRationale: isZh
        ? "保持连接池长驻 30s 可减少 72% 重复 TLS 握手开销。"
        : "Keeping warm sockets for 30s eliminates 72% of redundant TLS handshakes.",
      tokensUsed: 28_400,
    },
    {
      id: "t2",
      title: isZh ? "Registry 体积优化" : "Registry size audit",
      prompt: isZh
        ? "统计各独立切片的依赖传递体积，定位哪些切片误绑了全量原语包。"
        : "Audit transitive sizes across registry slices and pinpoint accidental full-bundle dependencies.",
      reasoningSteps: isZh
        ? [
            "扫描 tone-bundler.ts 12 个切片的 registryDependencies",
            "定位 charts.json 仅需 motion + format，无需依赖 primitives.json",
            "建议拆分为按需原子 ui/*.json 依赖，预计首包减少 64%",
          ]
        : [
            "Scanned registryDependencies across 12 slices in tone-bundler.ts",
            "Confirmed charts.json only requires motion + format without primitives.json",
            "Proposed atomic ui/*.json links, cutting install footprint by 64%",
          ],
      replyMarkdown: isZh
        ? `审计结果显示 **3 个高频切片** 存在过度捆绑：\n\n- \`ai-stream.json\` 与 \`data-grid.json\` 仅依赖 5 个原子组件，却声明了全量 \`primitives.json\`\n- 改为按需依赖 \`ui/button.json\` 等原子项后，平均安装体积从 **653 KB** 降至 **92 KB**。`
        : `Audit flagged **3 high-traffic slices** with oversized transitive bundles:\n\n- \`ai-stream.json\` and \`data-grid.json\` only use 5 primitives yet pull the full \`primitives.json\`\n- Switching to atomic \`ui/*.json\` links shrinks average install payload from **653 KB** to **92 KB**.`,
      reviewOriginal: 'registryDependencies: ["base.json", "primitives.json"]',
      reviewProposed: 'registryDependencies: ["base.json", "ui/button.json", "ui/badge.json"]',
      reviewSource: "scripts/tone-bundler.ts:792",
      reviewRationale: isZh
        ? "按需依赖原子 JSON 切片可避免重复写入未使用组件。"
        : "Atomic slice dependencies avoid copying unused primitives into host repos.",
      tokensUsed: 19_200,
    },
    {
      id: "t3",
      title: isZh ? "SQLite WAL 锁排查" : "SQLite WAL lock trace",
      prompt: isZh
        ? "高并发写入时偶发 SQLITE_BUSY，帮我排查读写池配置并给出收口方案。"
        : "Investigate intermittent SQLITE_BUSY under burst writes and propose a safe pool configuration.",
      reasoningSteps: isZh
        ? [
            "检查连接池并发写入数与 checkpoint 触发周期",
            "收口为单写者租约（writer: 1）+ 8 路只读池",
            "补充 busyTimeoutMs: 5000 防止瞬时锁竞争抛错",
          ]
        : [
            "Inspected writer concurrency and WAL checkpoint frequency",
            "Isolated single writer lease (writer: 1) + 8 read connections",
            "Added busyTimeoutMs: 5000 to absorb transient lock contention",
          ],
      replyMarkdown: isZh
        ? `已将读写连接池分离并在写路径启用 \`BEGIN IMMEDIATE\` 串行队列：\n\n- 写事务等待超时提升至 \`5000ms\`，\`wal_autocheckpoint\` 调整为 \`1000\` 页\n- 压测 500 req/s 下 \`SQLITE_BUSY\` 归零。`
        : `Split read/write pools and serialized writes via \`BEGIN IMMEDIATE\`:\n\n- Raised \`busy_timeout\` to \`5000ms\` with \`wal_autocheckpoint = 1000\`\n- Verified zero \`SQLITE_BUSY\` errors at 500 req/s.`,
      reviewOriginal: "createSharedPool(dbPath, { max: 16, mode: 'rw' })",
      reviewProposed: "createWalPool(dbPath, { writer: 1, readers: 8, busyTimeoutMs: 5000 })",
      reviewSource: "src/pool/sqlite-wal.ts:19",
      reviewRationale: isZh
        ? "单写者租约配合多读连接彻底消除 WAL 写锁冲突。"
        : "Single-writer lease paired with concurrent readers eliminates WAL write contention.",
      tokensUsed: 24_600,
    },
  ];
}

export function ToneAiWorkspaceBlock({
  contained = true,
  threads: customThreads,
  defaultThreadId,
  onSendPrompt,
  locale,
  className = "",
}: ToneAiWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const resolvedThreads = React.useMemo(
    () => (customThreads && customThreads.length > 0 ? customThreads : buildDefaultAiThreads(isZh)),
    [customThreads, isZh]
  );

  const [activeThreadId, setActiveThreadId] = React.useState(
    () => defaultThreadId ?? resolvedThreads[0]?.id ?? "t1"
  );
  const activeThreadData =
    resolvedThreads.find((t) => t.id === activeThreadId) ?? resolvedThreads[0]!;

  const [prompt, setPrompt] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [streamedChars, setStreamedChars] = React.useState(activeThreadData.replyMarkdown.length);
  const [pillStatus, setPillStatus] = React.useState<ToneDynamicPillStatus>("success");
  const [pillExpanded, setPillExpanded] = React.useState(false);
  const [reviewStatuses, setReviewStatuses] = React.useState<
    Record<string, "pending" | "accepted" | "reverted">
  >({});
  const [followUpsByThread, setFollowUpsByThread] = React.useState<
    Record<string, Array<{ id: string; user: string; assistant: string }>>
  >({});
  const submitTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const fullMarkdown = activeThreadData.replyMarkdown;
  const reviewStatus = reviewStatuses[activeThreadData.id] ?? "pending";
  const followUps = followUpsByThread[activeThreadData.id] ?? [];

  React.useEffect(() => {
    setStreaming(false);
    setStreamedChars(fullMarkdown.length);
    setPillStatus("success");
  }, [activeThreadData.id, fullMarkdown]);

  React.useEffect(() => {
    if (!streaming) return;
    const id = window.setInterval(() => {
      setStreamedChars((prev) => Math.min(fullMarkdown.length, prev + 22));
    }, 36);
    return () => window.clearInterval(id);
  }, [streaming, fullMarkdown.length]);

  React.useEffect(() => {
    if (streaming && streamedChars >= fullMarkdown.length) {
      setStreaming(false);
      setPillStatus("success");
    }
  }, [streaming, streamedChars, fullMarkdown.length]);

  const replayStream = () => {
    setStreamedChars(18);
    setStreaming(true);
    setPillStatus("loading");
  };

  const handleSubmit = () => {
    const trimmed = prompt.trim();
    if (!trimmed) {
      replayStream();
      return;
    }
    onSendPrompt?.(activeThreadData.id, trimmed);
    setPrompt("");
    setPillStatus("loading");
    const reply = isZh
      ? `已围绕 **${trimmed.slice(0, 32)}** 完成补充核验：当前配置补丁通过全部回归断言，可在灰度环境直接应用。`
      : `Verified follow-up on **${trimmed.slice(0, 32)}**: patch passes all regression checks and is ready for canary rollout.`;
    setFollowUpsByThread((prev) => ({
      ...prev,
      [activeThreadData.id]: [
        ...(prev[activeThreadData.id] ?? []),
        { id: `fu-${Date.now()}`, user: trimmed, assistant: reply },
      ],
    }));
    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      setPillStatus("success");
      submitTimerRef.current = null;
    }, 280);
  };

  const displayedMarkdown = fullMarkdown.slice(0, streamedChars);
  const MainTag = contained ? "div" : "main";

  return (
    <div
      className={toneCn(
        "grid w-full grid-cols-1",
        contained
          ? "tone-card min-h-[560px] overflow-hidden rounded-[var(--tone-radius-xl)] lg:grid-cols-[224px_minmax(0,1fr)]"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] shadow-none lg:h-dvh lg:grid-cols-[260px_minmax(0,1fr)] lg:overflow-hidden",
        className
      )}
    >
      {/* Left Thread Sidebar */}
      <aside
        className={toneCn(
          "flex flex-col border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-3 lg:min-h-0 lg:border-e lg:border-b-0",
          !contained && "lg:p-4"
        )}
      >
        <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ToneIcon icon={Cpu} size="sm" weight="duotone" />
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {isZh ? "智能体会话" : "Agent Threads"}
            </span>
          </div>
          <ToneButton
            variant="ghost"
            size="icon"
            aria-label={isZh ? "重播当前会话" : "Replay thread"}
            onClick={replayStream}
          >
            <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </ToneButton>
        </div>

        <div className="tone-scrollbar flex gap-1 overflow-x-auto pb-1 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:pb-0">
          {resolvedThreads.map((t) => {
            const active = t.id === activeThreadData.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => setActiveThreadId(t.id)}
                style={{ fontSize: "var(--tone-text-caption)" }}
                className={toneCn(
                  "tone-focus flex shrink-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-start transition-colors duration-[var(--tone-dur-micro)] lg:w-full [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                  active
                    ? "tone-nav-item-active text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                <ToneIcon icon={MessageSquare} size={13} weight={active ? "duotone" : "outline"} />
                <span className="truncate">{t.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 hidden shrink-0 border-t border-[var(--tone-border-subtle)] pt-3 lg:block">
          <ToneTokenMeter
            usedTokens={(activeThreadData.tokensUsed ?? 28_400) + followUps.length * 1_240}
            maxTokens={128_000}
            cacheHitRate={86}
            model="claude-sonnet"
            locale={activeLocale}
          />
        </div>
      </aside>

      {/* Main Agent Conversation Column */}
      <MainTag className="flex min-h-0 min-w-0 flex-col bg-[var(--tone-bg)]">
        {/* Top Floating Status Capsule Bar */}
        <div
          className={toneCn(
            "flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2.5",
            !contained && "px-5 py-3 sm:px-6"
          )}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            {!contained && (
              <h1
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
              >
                {activeThreadData.title}
              </h1>
            )}
            <ToneDynamicPill
              status={pillStatus}
              label={
                pillStatus === "loading"
                  ? isZh
                    ? "正在生成诊断方案"
                    : "Streaming diagnosis"
                  : isZh
                    ? `${activeThreadData.title} · 3 项校验通过`
                    : `${activeThreadData.title} · 3 checks passed`
              }
              detail={isZh ? "1.2s · 1,840 tok" : "1.2s · 1,840 tok"}
              expanded={pillExpanded}
              onExpandedChange={setPillExpanded}
              expandedContent={
                <div className="space-y-1 text-[length:var(--tone-text-sm)]">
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
          </div>

          <ToneButton variant="secondary" size="sm" onClick={replayStream}>
            <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "重播流式输出" : "Replay Stream"}</span>
          </ToneButton>
        </div>

        {/* Scrollable Thread Body */}
        <div
          className={toneCn(
            "tone-scrollbar min-h-0 flex-1 overflow-y-auto",
            contained ? "space-y-4 p-4 sm:p-5" : "px-4 py-6 sm:px-8"
          )}
        >
          <div className={contained ? "space-y-4" : "mx-auto w-full max-w-[820px] space-y-5"}>
            <ToneChatMessage role="user" content={activeThreadData.prompt} />

            <ToneReasoningPanel
              status={streaming ? "thinking" : "done"}
              durationSec={1.2}
              steps={activeThreadData.reasoningSteps}
              locale={activeLocale}
            />

            <div className="px-0.5">
              <ToneStreamMarkdown
                mode="streaming"
                isAnimating={streaming}
                caret={streaming ? "block" : undefined}
              >
                {displayedMarkdown}
              </ToneStreamMarkdown>
            </div>

            {activeThreadData.reviewOriginal && activeThreadData.reviewProposed && (
              <ToneInlineReview
                original={activeThreadData.reviewOriginal}
                proposed={activeThreadData.reviewProposed}
                confidence={0.94}
                source={
                  activeThreadData.reviewSource
                    ? { label: activeThreadData.reviewSource }
                    : undefined
                }
                status={reviewStatus}
                onStatusChange={(next) =>
                  setReviewStatuses((prev) => ({ ...prev, [activeThreadData.id]: next }))
                }
                rationale={activeThreadData.reviewRationale}
                locale={activeLocale}
              />
            )}

            {followUps.map((turn) => (
              <div key={turn.id} className="space-y-3">
                <ToneChatMessage role="user" content={turn.user} />
                <ToneChatMessage
                  role="assistant"
                  content={<ToneStreamMarkdown mode="static">{turn.assistant}</ToneStreamMarkdown>}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Prompt Composer */}
        <div
          className={toneCn(
            "shrink-0 border-t border-[var(--tone-border-subtle)]",
            contained ? "p-3.5" : "px-4 py-4 sm:px-8"
          )}
        >
          <div className={contained ? undefined : "mx-auto w-full max-w-[820px]"}>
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
      </MainTag>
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

function stringifyBlockFieldValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return JSON.stringify(value) ?? "";
}

function renderTelemetryStatusCell(row: TelemetryRow, isZh: boolean) {
  return (
    <ToneBadge tone={row.status === "healthy" ? "success" : "warning"}>
      {row.status === "healthy" ? (isZh ? "正常" : "Healthy") : isZh ? "降级" : "Degraded"}
    </ToneBadge>
  );
}

function buildTelemetryRows(count: number): TelemetryRow[] {
  const rows: TelemetryRow[] = Array.from({ length: count });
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
  /** Render inside an embedded container (default `true`); pass `false` for full-page standalone layout */
  contained?: boolean;
  /** Optional dashboard heading */
  title?: string;
  /** Optional custom telemetry rows overriding generated sample data */
  rows?: ReadonlyArray<TelemetryRow>;
  /** Number of virtualized telemetry rows to generate when `rows` is omitted (default 1000) */
  rowCount?: number;
  locale?: ToneLocale;
  className?: string;
}

export function ToneAnalyticsDashboardBlock({
  contained = true,
  title,
  rows: customRows,
  rowCount = 1000,
  locale,
  className = "",
}: ToneAnalyticsDashboardBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [range, setRange] = React.useState<"7d" | "30d" | "90d">("30d");
  const [rules, setRules] = React.useState<ToneFilterRule[]>([]);

  const allRows = React.useMemo(
    () =>
      customRows && customRows.length > 0 ? customRows : buildTelemetryRows(Math.max(50, rowCount)),
    [customRows, rowCount]
  );

  const filteredRows = React.useMemo(() => {
    if (rules.length === 0) return allRows;
    return allRows.filter((row) =>
      rules.every((r) => {
        const val = stringifyBlockFieldValue(row[r.fieldId]).toLowerCase();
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
        cell: (row) => renderTelemetryStatusCell(row, isZh),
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

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h3" : "h1";

  return (
    <RootTag
      className={toneCn(
        contained
          ? undefined
          : "min-h-dvh w-full rounded-none border-0 bg-[var(--tone-bg)] shadow-none",
        className
      )}
    >
      <div
        className={
          contained
            ? "space-y-5"
            : "mx-auto w-full max-w-[1440px] space-y-6 px-5 py-7 sm:px-8 sm:py-10"
        }
      >
        {/* Top Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ToneIcon icon={Activity} size="md" weight="duotone" />
            <HeadingTag
              style={{ fontSize: contained ? "var(--tone-text-lg)" : "var(--tone-text-xl)" }}
              className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "边缘观测看板" : "Edge Telemetry")}
            </HeadingTag>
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

        {/* KPI Strip powered by ToneKpiCard */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ToneKpiCard
            label={isZh ? "边缘吞吐量" : "Edge Throughput"}
            value={kpiPreset.requests}
            delta={`+${formatToneNumber(kpiPreset.deltaReq, { locale: activeLocale, decimals: 1 })}%`}
            deltaTone="success"
            comparison={range.toUpperCase()}
            sparkline={range === "7d" ? [42, 56, 68, 84, 79, 92] : [38, 52, 74, 88, 91, 96]}
          />
          <ToneKpiCard
            label={isZh ? "全局 P95 延迟" : "Global P95 Latency"}
            value={kpiPreset.p95}
            suffix=" ms"
            delta={`${formatToneNumber(kpiPreset.deltaP95, { locale: activeLocale, decimals: 1 })}%`}
            deltaTone="success"
            comparison={isZh ? "较基线" : "vs baseline"}
            sparkline={range === "7d" ? [44, 41, 39, 36, 35, 34] : [48, 45, 42, 40, 38, 37]}
          />
          <ToneKpiCard
            label={isZh ? "缓存命中率" : "Cache Hit Ratio"}
            value={kpiPreset.cache}
            decimals={1}
            suffix="%"
            delta="SLA 95%+"
            deltaTone="neutral"
            sparkline={[94.2, 94.8, 95.1, 95.6, 95.9, kpiPreset.cache]}
          />
        </div>

        {/* Dual Neutral Charts */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="tone-card rounded-[var(--tone-radius-xl)] p-4 lg:col-span-7">
            <ToneLineAreaChart
              height={contained ? 210 : 250}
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
              height={contained ? 210 : 250}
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
          height={contained ? 320 : 480}
          initialPinning={{ left: ["id"] }}
          locale={activeLocale}
        />
      </div>
    </RootTag>
  );
}

/* --- 5. ToneEditorialPortalBlock --- */

export interface TonePortalDirectoryEntry {
  id: string;
  category: "core" | "native" | "tooling";
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  version: string;
  downloads: number;
}

export interface ToneEditorialPortalBlockProps {
  /** Render inside an embedded bordered card (default `true`); pass `false` for full-page standalone portal */
  contained?: boolean;
  /** Portal brand mark title (default `"Tone Open"`) */
  brandName?: string;
  /** Optional custom hero title */
  title?: string;
  /** Optional custom directory entries overriding defaults */
  entries?: ReadonlyArray<TonePortalDirectoryEntry>;
  /** Optional custom maintainer list */
  maintainers?: ReadonlyArray<{ name: string; src?: string }>;
  /** Heading level for the hero title (defaults to `"h2"` when contained, `"h1"` when standalone) */
  headingAs?: "h1" | "h2" | "h3";
  locale?: ToneLocale;
  className?: string;
}

const PORTAL_DIRECTORY_ENTRIES: ReadonlyArray<TonePortalDirectoryEntry> = [
  {
    id: "pkg-tokens",
    category: "core",
    titleZh: "基础令牌集",
    titleEn: "Core Tokens",
    descZh: "中性色阶、字号与边框变量。",
    descEn: "Neutral scale, type scale, and border tokens.",
    version: "v1.0.4",
    downloads: 48200,
  },
  {
    id: "pkg-editorial",
    category: "core",
    titleZh: "门户组件切片",
    titleEn: "Editorial Slice",
    descZh: "章节、索引列表、目录条与卡片。",
    descEn: "Sections, indexed lists, directory bar, and cards.",
    version: "v1.0.4",
    downloads: 29600,
  },
  {
    id: "pkg-swiftui",
    category: "native",
    titleZh: "SwiftUI 导出",
    titleEn: "SwiftUI Export",
    descZh: "Color 资产、圆角与玻璃修饰器。",
    descEn: "Color assets, radii, and glass modifiers.",
    version: "v1.0.2",
    downloads: 18900,
  },
  {
    id: "pkg-compose",
    category: "native",
    titleZh: "Compose 主题",
    titleEn: "Compose Theme",
    descZh: "LocalToneColors 与 Material 3 映射。",
    descEn: "LocalToneColors and Material 3 mapping.",
    version: "v1.0.2",
    downloads: 15400,
  },
  {
    id: "pkg-mcp",
    category: "tooling",
    titleZh: "MCP 服务",
    titleEn: "MCP Server",
    descZh: "按需查询组件与 Token 定义。",
    descEn: "On-demand component and token queries.",
    version: "v1.0.1",
    downloads: 34100,
  },
];

const PORTAL_MAINTAINERS_ZH = [
  { name: "林知夏" },
  { name: "周明远" },
  { name: "苏清禾" },
  { name: "陈屿" },
  { name: "Hannah Park" },
  { name: "Devon Brooks" },
] as const;

const PORTAL_MAINTAINERS_EN = [
  { name: "Maya Lin" },
  { name: "Daniel Zhou" },
  { name: "Claire Su" },
  { name: "Owen Chen" },
  { name: "Hannah Park" },
  { name: "Devon Brooks" },
] as const;

export function ToneEditorialPortalBlock({
  contained = true,
  brandName = "Tone Open",
  title,
  entries,
  maintainers,
  headingAs,
  locale,
  className = "",
}: ToneEditorialPortalBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const resolvedHeadingAs = headingAs ?? (contained ? "h2" : "h1");

  const activeEntries = entries && entries.length > 0 ? entries : PORTAL_DIRECTORY_ENTRIES;
  const activeMaintainers =
    maintainers && maintainers.length > 0
      ? maintainers
      : isZh
        ? PORTAL_MAINTAINERS_ZH
        : PORTAL_MAINTAINERS_EN;

  const [stageId, setStageId] = React.useState("architecture");
  const [category, setCategory] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedEntryId, setSelectedEntryId] = React.useState<string>(
    activeEntries[1]?.id ?? activeEntries[0]?.id ?? "pkg-editorial"
  );
  const [activeTile, setActiveTile] = React.useState<string | null>(null);

  const filteredEntries = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeEntries.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (!q) return true;
      const haystack =
        `${entry.titleZh} ${entry.titleEn} ${entry.descZh} ${entry.descEn} ${entry.version}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeEntries, category, query]);

  const counts = React.useMemo(() => {
    let core = 0;
    let native = 0;
    let tooling = 0;
    for (const item of activeEntries) {
      if (item.category === "core") core += 1;
      else if (item.category === "native") native += 1;
      else tooling += 1;
    }
    return { all: activeEntries.length, core, native, tooling };
  }, [activeEntries]);

  const stageItems = React.useMemo(
    () => [
      {
        id: "architecture",
        label: isZh ? "令牌架构" : "Tokens",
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
                  className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5"
                >
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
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
              title={isZh ? "v1.0 季度里程碑完成度" : "v1.0 Milestone Coverage"}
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
        meta: "3 Targets",
        stage: (
          <div className="space-y-4">
            <div className="divide-y divide-[var(--tone-border)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]">
              {[
                { target: "SwiftUI · iOS 26", file: "ToneTokens.swift", status: "Ready" },
                { target: "Jetpack Compose", file: "ToneTheme.kt", status: "Ready" },
                { target: "WeChat Mini Program", file: "tone.wxss", status: "Ready" },
              ].map((row) => (
                <div key={row.file} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <div
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="font-medium text-[var(--tone-ink)]"
                    >
                      {row.target}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {row.file}
                    </div>
                  </div>
                  <ToneBadge tone="success">{row.status}</ToneBadge>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        id: "pipeline",
        label: isZh ? "发布校验" : "Release Gate",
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
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-4 py-3">
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="text-[var(--tone-ink-secondary)]"
              >
                {isZh ? "全部校验通过" : "All checks passed"}
              </span>
              <span
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                className="tone-tabular text-[var(--tone-ink-muted)]"
              >
                v1.0.0 · 100%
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
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="inline-flex h-8 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink-secondary)]"
          >
            {label}
          </span>
        ),
      })),
    []
  );

  const RootTag = contained ? "div" : "main";
  const portalMaxWidth = contained ? "xl" : "editorial";

  return (
    <RootTag
      className={toneCn(
        "text-[var(--tone-ink)]",
        contained
          ? "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]"
          : "min-h-dvh w-full rounded-none border-0 bg-[var(--tone-bg)] shadow-none",
        className
      )}
    >
      {/* 1. Architectural Brand Hero */}
      <ToneEditorialHero
        headingAs={resolvedHeadingAs}
        locale={activeLocale}
        maxWidth={portalMaxWidth}
        size={contained ? "md" : "lg"}
        title={title ?? (isZh ? `${brandName} 模块目录` : `${brandName} Directory`)}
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
              variant="secondary"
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
        maxWidth={portalMaxWidth}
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
        maxWidth={portalMaxWidth}
        index={2}
        title={isZh ? "发布包与维护者" : "Packages & Maintainers"}
        layout="stacked"
      >
        <div className="space-y-5">
          <ToneDirectoryHeader
            locale={activeLocale}
            title={isZh ? "模块分发" : "Distribution"}
            avatars={activeMaintainers}
            avatarLabel={
              isZh
                ? `${activeMaintainers.length} 位核心维护者`
                : `${activeMaintainers.length} core maintainers`
            }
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
              active: selectedEntryId === entry.id,
              tag: <ToneBadge tone="neutral">{entry.version}</ToneBadge>,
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
        maxWidth={portalMaxWidth}
        index={3}
        title={isZh ? "快速入口" : "Quick Links"}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ToneShowcaseCard
              locale={activeLocale}
              title={isZh ? "表面规范与语义层级" : "Surfaces & Elevation Spec"}
              meta="DESIGN.md"
              onClick={() => setActiveTile("spec")}
            />
            <ToneShowcaseCard
              locale={activeLocale}
              title={isZh ? "字体标尺" : "Type Scale"}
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
              meta={
                activeTile === "cli" ? (isZh ? "已选中" : "Selected") : "/r/tone/editorial.json"
              }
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
              meta={
                activeTile === "native" ? (isZh ? "已选中" : "Selected") : "Swift · Kotlin · WXSS"
              }
              onClick={() => setActiveTile("native")}
            />
          </div>
        </div>
      </ToneEditorialSection>
    </RootTag>
  );
}

/* --- 8. ToneBillingTeamBlock (Usage Meters + PricingTable + RBAC PermissionMatrix + ApiKeyList) --- */

export interface ToneBillingTeamBlockProps {
  /** Render inside an embedded card (default `true`); pass `false` for full-page standalone layout */
  contained?: boolean;
  defaultTab?: "billing" | "rbac" | "keys";
  onSavePolicy?: (policy: TonePermissionMap) => void;
  onSelectPlan?: (tierId: string, billing: "monthly" | "yearly") => void;
  locale?: ToneLocale;
  className?: string;
}

export function ToneBillingTeamBlock({
  contained = true,
  defaultTab = "billing",
  onSavePolicy,
  onSelectPlan,
  locale,
  className = "",
}: ToneBillingTeamBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [tab, setTab] = React.useState<"billing" | "rbac" | "keys">(defaultTab);
  const [selectedPlan, setSelectedPlan] = React.useState("pro");
  const [policy, setPolicy] = React.useState<TonePermissionMap>({
    owner: { deploy: true, billing: true, keys: true, members: true, audit: true },
    admin: { deploy: true, billing: false, keys: true, members: true, audit: true },
    member: { deploy: true, billing: false, keys: false, members: false, audit: true },
    viewer: { deploy: false, billing: false, keys: false, members: false, audit: true },
  });
  const [apiKeys, setApiKeys] = React.useState<ToneApiKeyItem[]>([
    {
      id: "k-prod",
      name: "Edge Worker Deploy",
      prefix: "tn_live_9f4a",
      secret: "tn_live_9f4a81d3c2e7b510a94f3c8e21",
      scope: "read-write",
      lastUsed: isZh ? "3 分钟前" : "3m ago",
      expiresAt: "2027-06-01",
      status: "active",
    },
    {
      id: "k-ci",
      name: "Registry Publish CI",
      prefix: "tn_live_2b8c",
      secret: "tn_live_2b8c6401e9f2a311d08e5a77",
      scope: "read-only",
      lastUsed: isZh ? "2 小时前" : "2h ago",
      expiresAt: "2026-12-28",
      status: "expiring",
    },
  ]);

  const roles = React.useMemo(
    () => [
      { id: "owner", label: "Owner" },
      { id: "admin", label: "Admin" },
      { id: "member", label: "Member" },
      { id: "viewer", label: "Viewer" },
    ],
    []
  );

  const resources = React.useMemo(
    () => [
      {
        id: "deploy",
        label: isZh ? "生产发布与灰度" : "Production Deploys",
      },
      {
        id: "billing",
        label: isZh ? "账单与套餐变更" : "Billing & Subscriptions",
      },
      {
        id: "keys",
        label: isZh ? "API 密钥签发" : "API Keys & Secrets",
      },
      {
        id: "members",
        label: isZh ? "成员邀请与角色" : "Team & Roles",
      },
      {
        id: "audit",
        label: isZh ? "只读审计日志" : "Read Audit Trail",
      },
    ],
    [isZh]
  );

  const inheritedPolicy = React.useMemo<TonePermissionMap>(
    () => ({
      owner: { deploy: true, billing: true, keys: true, members: true, audit: true },
    }),
    []
  );

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h3" : "h1";

  return (
    <RootTag
      data-slot={contained ? "card" : undefined}
      className={toneCn(
        contained
          ? "tone-card overflow-hidden p-5 sm:p-6"
          : "min-h-dvh w-full rounded-none border-0 bg-[var(--tone-bg)] shadow-none",
        className
      )}
    >
      <div
        className={
          contained
            ? "space-y-5"
            : "mx-auto w-full max-w-[1280px] space-y-6 px-5 py-7 sm:px-8 sm:py-10"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-4">
          <div className="flex items-center gap-2">
            <ToneIcon icon={Users} size="md" weight="duotone" />
            <HeadingTag
              style={{ fontSize: contained ? "var(--tone-text-lg)" : "var(--tone-text-xl)" }}
              className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {isZh ? "团队权限与计费中心" : "Billing, RBAC & Credentials"}
            </HeadingTag>
          </div>

          <ToneTabs<"billing" | "rbac" | "keys">
            size="sm"
            value={tab}
            onChange={setTab}
            ariaLabel={isZh ? "管理模块" : "Admin sections"}
            items={[
              { value: "billing", label: isZh ? "配额与方案" : "Plan & Usage" },
              { value: "rbac", label: isZh ? "权限" : "Roles" },
              { value: "keys", label: isZh ? "密钥" : "API Keys", badge: apiKeys.length },
            ]}
          />
        </div>

        <ToneTransitionPanel activeKey={tab} direction={tab === "billing" ? -1 : 1}>
          {tab === "billing" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                  <div className="flex items-center justify-between">
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="font-medium text-[var(--tone-ink-muted)]"
                    >
                      {isZh ? "边缘请求配额" : "Edge Requests"}
                    </span>
                    <ToneBadge tone="success">74%</ToneBadge>
                  </div>
                  <ToneMeter value={74} max={100} label="7.4M / 10M" />
                </div>
                <div className="space-y-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                  <div className="flex items-center justify-between">
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="font-medium text-[var(--tone-ink-muted)]"
                    >
                      {isZh ? "模型 Token 额度" : "AI Token Pool"}
                    </span>
                    <ToneBadge tone="warning">86%</ToneBadge>
                  </div>
                  <ToneMeter value={86} max={100} tone="warning" label="43M / 50M" />
                </div>
                <div className="space-y-2.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                  <div className="flex items-center justify-between">
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="font-medium text-[var(--tone-ink-muted)]"
                    >
                      {isZh ? "团队席位" : "Team Seats"}
                    </span>
                    <ToneBadge tone="neutral" className="tone-tabular">
                      8 / 12
                    </ToneBadge>
                  </div>
                  <ToneMeter value={67} max={100} label={isZh ? "剩 4 个可用" : "4 seats open"} />
                </div>
              </div>

              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
                <ToneBreakdownBar
                  locale={activeLocale}
                  title={
                    isZh ? "本月算力账单构成（$96.00）" : "Current Cycle Cost Breakdown ($96.00)"
                  }
                  segments={[
                    {
                      id: "compute",
                      label: isZh ? "边缘计算" : "Edge Compute",
                      value: 46,
                      colorVar: "var(--tone-chart-1)",
                    },
                    {
                      id: "ai",
                      label: isZh ? "AI 推理" : "AI Inference",
                      value: 32,
                      colorVar: "var(--tone-chart-4)",
                    },
                    {
                      id: "storage",
                      label: isZh ? "对象存储" : "Storage",
                      value: 18,
                      colorVar: "var(--tone-chart-2)",
                    },
                  ]}
                  valueFormatter={(v) => `$${v}`}
                />
              </div>

              <TonePricingTable
                locale={activeLocale}
                onSelectTier={(tier, billing) => {
                  setSelectedPlan(tier.id);
                  onSelectPlan?.(tier.id, billing);
                }}
                tiers={[
                  {
                    id: "starter",
                    name: "Starter",
                    monthlyPrice: 0,
                    yearlyPrice: 0,
                    unit: isZh ? "/月" : "/mo",
                    ctaLabel:
                      selectedPlan === "starter"
                        ? isZh
                          ? "当前方案"
                          : "Current Plan"
                        : isZh
                          ? "切换免费版"
                          : "Switch to Starter",
                    features: isZh
                      ? ["全部基础与流体组件", "100 万次月边缘请求", "社区技术支持"]
                      : [
                          "All core & fluid primitives",
                          "1M monthly edge requests",
                          "Community support",
                        ],
                  },
                  {
                    id: "pro",
                    name: "Pro",
                    monthlyPrice: 29,
                    yearlyPrice: 24,
                    unit: isZh ? "/席位·月" : "/seat/mo",
                    featured: true,
                    ctaLabel:
                      selectedPlan === "pro"
                        ? isZh
                          ? "当前方案"
                          : "Current Plan"
                        : isZh
                          ? "升级 Pro"
                          : "Upgrade to Pro",
                    features: isZh
                      ? [
                          "全量 L3 套件与业务 Blocks",
                          "5,000 万 Token 池与审计留存",
                          "SwiftUI / Compose 原生导出",
                        ]
                      : [
                          "All L3 kits & business blocks",
                          "50M token pool + audit trail",
                          "SwiftUI & Compose exports",
                        ],
                  },
                  {
                    id: "enterprise",
                    name: "Enterprise",
                    monthlyPrice: 120,
                    yearlyPrice: 96,
                    unit: isZh ? "/席位·月" : "/seat/mo",
                    ctaLabel:
                      selectedPlan === "enterprise"
                        ? isZh
                          ? "已选择"
                          : "Selected"
                        : isZh
                          ? "联系顾问"
                          : "Contact Sales",
                    features: isZh
                      ? [
                          "SAML SSO 与细粒度 RBAC",
                          "专属私有 Registry 镜像",
                          "99.99% SLA 与设计审校",
                        ]
                      : [
                          "SAML SSO & fine-grained RBAC",
                          "Private registry mirror",
                          "99.99% SLA & design audit",
                        ],
                  },
                ]}
                comparisonRows={[
                  {
                    id: "sso",
                    label: "SSO / WebAuthn MFA",
                    values: { starter: false, pro: true, enterprise: true },
                  },
                  {
                    id: "audit",
                    label: isZh ? "审计日志留存" : "Audit Retention",
                    values: {
                      starter: isZh ? "7 天" : "7d",
                      pro: isZh ? "90 天" : "90d",
                      enterprise: isZh ? "无限期" : "Unlimited",
                    },
                  },
                  {
                    id: "native",
                    label: isZh ? "跨端原生导出" : "Native Token Exports",
                    values: { starter: false, pro: true, enterprise: true },
                  },
                ]}
              />
            </div>
          )}

          {tab === "rbac" && (
            <TonePermissionMatrix
              locale={activeLocale}
              roles={roles}
              resources={resources}
              value={policy}
              inherited={inheritedPolicy}
              onSave={(next) => {
                setPolicy(next);
                onSavePolicy?.(next);
              }}
            />
          )}

          {tab === "keys" && (
            <ToneApiKeyList
              locale={activeLocale}
              items={apiKeys}
              onCreate={({ name, scope }) => {
                const suffix = String(apiKeys.length + 1).padStart(2, "0");
                const created: ToneApiKeyItem = {
                  id: `k-${Date.now()}-${suffix}`,
                  name,
                  prefix: `tn_live_${suffix}••`,
                  secret: "tn_live_••••••••••••••••••••••••",
                  scope,
                  lastUsed: isZh ? "待服务端签发" : "Pending server issue",
                  status: "active",
                };
                setApiKeys((prev) => [created, ...prev]);
                return created;
              }}
              onRotate={(id) => {
                setApiKeys((prev) =>
                  prev.map((k, idx) =>
                    k.id === id
                      ? {
                          ...k,
                          prefix: `tn_live_r${idx + 1}•`,
                          secret: "tn_live_••••••••••••••••••••••••",
                          lastUsed: isZh ? "待服务端轮换" : "Pending rotation",
                          status: "active",
                        }
                      : k
                  )
                );
              }}
              onRevoke={(id) => setApiKeys((prev) => prev.filter((k) => k.id !== id))}
            />
          )}
        </ToneTransitionPanel>
      </div>
    </RootTag>
  );
}

/* --- 9. ToneOnboardingWizardBlock (4-Step FluidTray Height-Morphing Setup Wizard) --- */

export interface ToneOnboardingWizardPayload {
  workspaceName: string;
  region: string;
  role: string;
  invites: string[];
}

export interface ToneOnboardingWizardBlockProps {
  /** Render inside a bounded embedded frame (default `true`); pass `false` for full-viewport standalone page */
  contained?: boolean;
  /** Solid neutral paper card (default `"solid"`) or overlay glass surface when floated */
  surface?: "solid" | "glass";
  onComplete?: (payload: ToneOnboardingWizardPayload) => void;
  locale?: ToneLocale;
  className?: string;
}

const WIZARD_STEPS = ["identity", "role", "team", "ready"] as const;
type WizardStep = (typeof WIZARD_STEPS)[number];

export function ToneOnboardingWizardBlock({
  contained = true,
  surface = "solid",
  onComplete,
  locale,
  className = "",
}: ToneOnboardingWizardBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [stepIdx, setStepIdx] = React.useState(0);
  const [workspaceName, setWorkspaceName] = React.useState("Tone Studio");
  const [region, setRegion] = React.useState("hkg");
  const [role, setRole] = React.useState("engineering");
  const [invites, setInvites] = React.useState<string[]>(["lin@tonenote.io", "zhou@tonenote.io"]);
  const [launched, setLaunched] = React.useState(false);

  const step: WizardStep = WIZARD_STEPS[stepIdx] ?? "identity";
  const pct = Math.round(((stepIdx + 1) / WIZARD_STEPS.length) * 100);

  const stepMeta: Record<WizardStep, { title: string }> = {
    identity: {
      title: isZh ? "创建你的工作区" : "Name your workspace",
    },
    role: {
      title: isZh ? "选择团队主攻方向" : "Choose your primary workflow",
    },
    team: {
      title: isZh ? "邀请首批协作者" : "Invite collaborators",
    },
    ready: {
      title: isZh ? "工作区已就绪" : "Workspace ready",
    },
  };

  const roleCards = [
    {
      id: "engineering",
      label: isZh ? "研发与 AI 工作台" : "Engineering & AI",
    },
    {
      id: "product",
      label: isZh ? "产品与效率 SaaS" : "Product & SaaS",
    },
    {
      id: "docs",
      label: isZh ? "文档与知识库" : "Docs & Knowledge",
    },
  ];

  const handleLaunch = () => {
    setLaunched(true);
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    onComplete?.({ workspaceName, region, role, invites });
  };

  const RootTag = contained ? "div" : "main";

  return (
    <RootTag
      className={toneCn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden",
        contained
          ? "tone-stage min-h-[440px] rounded-[var(--tone-radius-xl)] p-5 sm:p-8"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg-stage)] px-5 py-12 text-[var(--tone-ink)] shadow-none sm:px-10 sm:py-16",
        className
      )}
    >
      <div aria-hidden="true" className="tone-optical-grid pointer-events-none absolute inset-0" />
      {!contained && (
        <div className="relative z-10 mb-6 flex flex-col items-center gap-2.5 text-center">
          <ToneMark className="h-7 w-7" />
          <h1
            style={{ fontSize: "var(--tone-text-xl)" }}
            className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
          >
            {isZh ? "初始化工作区" : "Workspace Setup"}
          </h1>
        </div>
      )}
      <div className="relative z-10 mb-4 flex w-full max-w-[440px] items-center gap-2">
        {WIZARD_STEPS.map((s, idx) => (
          <div
            key={s}
            className="h-1 flex-1 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]"
          >
            <div
              className="h-full w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
              style={{
                transform: idx <= stepIdx ? "scaleX(1)" : "scaleX(0)",
                transformOrigin: "left center",
              }}
            />
          </div>
        ))}
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
        >
          {pct}%
        </span>
      </div>

      <div className="relative z-10 w-full max-w-[440px]">
        <ToneFluidTray
          open
          placement="inline"
          surface={surface}
          viewKey={step}
          title={stepMeta[step].title}
          onBack={stepIdx > 0 ? () => setStepIdx((i) => Math.max(0, i - 1)) : undefined}
          locale={activeLocale}
        >
          {step === "identity" && (
            <div className="space-y-4">
              <ToneField label={isZh ? "工作区名称" : "Workspace Name"} required>
                <ToneInput
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  placeholder="ToneNote Studio"
                />
              </ToneField>

              <ToneField label={isZh ? "首选边缘节点" : "Primary Edge Region"}>
                <ToneSegmentedControl
                  value={region}
                  onChange={setRegion}
                  options={[
                    { value: "hkg", label: "HKG" },
                    { value: "sin", label: "SIN" },
                    { value: "nrt", label: "NRT" },
                    { value: "sjc", label: "SJC" },
                  ]}
                />
              </ToneField>

              <ToneButton
                variant="primary"
                className="w-full"
                disabled={!workspaceName.trim()}
                onClick={() => setStepIdx(1)}
              >
                <span>{isZh ? "下一步" : "Continue"}</span>
                <ArrowRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </ToneButton>
            </div>
          )}

          {step === "role" && (
            <div className="space-y-3">
              <div className="space-y-2">
                {roleCards.map((c) => {
                  const active = role === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setRole(c.id);
                        triggerToneHaptic("selection");
                      }}
                      className={toneCn(
                        "tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3.5 py-3 text-start transition-colors [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                        active
                          ? "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]"
                      )}
                    >
                      <div className="min-w-0">
                        <div
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="font-semibold text-[var(--tone-ink)]"
                        >
                          {c.label}
                        </div>
                      </div>
                      {active && (
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]">
                          <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <ToneButton variant="primary" className="w-full" onClick={() => setStepIdx(2)}>
                <span>{isZh ? "下一步" : "Continue"}</span>
                <ArrowRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </ToneButton>
            </div>
          )}

          {step === "team" && (
            <div className="space-y-4">
              <ToneField label={isZh ? "成员邮箱列表" : "Teammate Emails"}>
                <ToneTagInput
                  value={invites}
                  onChange={setInvites}
                  placeholder={isZh ? "输入邮箱回车…" : "name@company.dev"}
                  locale={activeLocale}
                />
              </ToneField>

              <div className="flex items-center gap-2">
                <ToneButton variant="secondary" className="flex-1" onClick={() => setStepIdx(3)}>
                  {isZh ? "暂时跳过" : "Skip"}
                </ToneButton>
                <ToneButton variant="primary" className="flex-1" onClick={() => setStepIdx(3)}>
                  <span>{isZh ? "完成配置" : "Review"}</span>
                  <ArrowRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </ToneButton>
              </div>
            </div>
          )}

          {step === "ready" && (
            <div className="space-y-4">
              <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-caption)]">
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "工作区" : "Workspace"}
                  </span>
                  <span className="font-semibold text-[var(--tone-ink)]">{workspaceName}</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "边缘节点" : "Region"}
                  </span>
                  <span className="font-mono font-medium text-[var(--tone-ink)]">
                    {region.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "预装套件" : "Preset"}
                  </span>
                  <ToneBadge tone="neutral">{role}</ToneBadge>
                </div>
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "待邀请成员" : "Invites"}
                  </span>
                  <span className="tone-tabular font-medium text-[var(--tone-ink)]">
                    {invites.length}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ToneButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setLaunched(false);
                    setStepIdx(0);
                  }}
                >
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "重填" : "Restart"}</span>
                </ToneButton>
                <ToneButton variant="primary" className="flex-1" onClick={handleLaunch}>
                  {launched ? (
                    <>
                      <CheckCircle2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{isZh ? "工作区已启动" : "Workspace Launched"}</span>
                    </>
                  ) : (
                    <>
                      <span>{isZh ? "启动工作区" : "Launch Workspace"}</span>
                      <ArrowRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </>
                  )}
                </ToneButton>
              </div>
            </div>
          )}
        </ToneFluidTray>
      </div>
    </RootTag>
  );
}

/* --- 6. ToneAgentStudioBlock (ContextTray + ChatThread + ToolCall + ArtifactCanvas + AgentGraph) --- */

export interface ToneAgentStudioBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone studio */
  contained?: boolean;
  /** Optional studio title */
  title?: string;
  /** Initial active right-pane canvas view */
  defaultArtifactView?: "preview" | "code" | "diff" | "outline";
  locale?: ToneLocale;
  className?: string;
}

export function ToneAgentStudioBlock({
  contained = true,
  title,
  defaultArtifactView = "preview",
  locale,
  className = "",
}: ToneAgentStudioBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [showContext, setShowContext] = React.useState(false);
  const [rightPanelMode, setRightPanelMode] = React.useState<"artifact" | "graph">("artifact");
  const [branchIdx, setBranchIdx] = React.useState(2);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [prompt, setPrompt] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [extraMessages, setExtraMessages] = React.useState<
    Array<{ id: string; role: "user" | "assistant"; text: string }>
  >([]);
  const streamTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) {
        window.clearTimeout(streamTimerRef.current);
      }
    };
  }, []);
  const [contextItems, setContextItems] = React.useState([
    {
      id: "ctx-sys",
      category: "system" as const,
      label: "tone-ui-design-rules.md",
      detail: isZh ? "核心规范与配色约束" : "Design contract & token rules",
      tokens: 3400,
      enabled: true,
      pinned: true,
      priority: "high" as const,
    },
    {
      id: "ctx-wal",
      category: "file" as const,
      label: "src/pool/sqlite-wal.ts",
      detail: "182 lines",
      tokens: 6820,
      enabled: true,
      priority: "high" as const,
    },
    {
      id: "ctx-hist",
      category: "history" as const,
      label: isZh ? "历史对话轮次 (6 轮)" : "Conversation history (6 turns)",
      tokens: 14200,
      enabled: true,
      priority: "normal" as const,
    },
    {
      id: "ctx-tool",
      category: "tool" as const,
      label: "trace_edge_latency output",
      tokens: 4980,
      enabled: true,
      priority: "low" as const,
    },
  ]);

  const activeTokens = contextItems.filter((i) => i.enabled).reduce((sum, i) => sum + i.tokens, 0);

  const citations = React.useMemo(
    () => [
      {
        id: "c1",
        index: 1,
        title: "src/pool/sqlite-wal.ts",
        domain: "repo/edge-worker",
        excerpt: isZh
          ? "单写者租约配合 8 路只读连接池，busyTimeoutMs 设为 5000ms。"
          : "Single-writer lease with 8 readers and busyTimeoutMs set to 5000ms.",
        confidence: 0.98,
        publishedAt: "v2.4.1",
      },
      {
        id: "c2",
        index: 2,
        title: "bench/hkg-p95-report.md",
        domain: "metrics.edge",
        excerpt: isZh
          ? "HKG 节点在开启连接池复用后 P95 延迟从 84ms 降至 39ms。"
          : "HKG P95 latency dropped from 84ms to 39ms after warm socket reuse.",
        confidence: 0.95,
        publishedAt: "2026-12-04",
      },
    ],
    [isZh]
  );

  const branchReplies = React.useMemo(
    () =>
      isZh
        ? [
            "方案 A：仅提高 `busyTimeoutMs` 到 `5000ms` [1]，无需调整读写连接数，适合最小改动热修。",
            "方案 B（推荐）：拆分为单写者租约 + 8 路只读池 [1]，同步延长 `keepAliveTimeout` 至 `30s` [2]，HKG P95 延迟预计下降 **53%**。",
          ]
        : [
            "Option A: Raise `busyTimeoutMs` to `5000ms` [1] without splitting pools for a minimal hotfix.",
            "Option B (Recommended): Isolate a single writer lease + 8 readers [1] and raise `keepAliveTimeout` to `30s` [2], trimming HKG P95 latency by **53%**.",
          ],
    [isZh]
  );

  const handleSend = () => {
    const text = prompt.trim();
    if (!text || streaming) return;
    setPrompt("");
    setStreaming(true);
    const userId = `u-${Date.now()}`;
    const replyId = `a-${Date.now() + 1}`;
    setExtraMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text },
      {
        id: replyId,
        role: "assistant",
        text: isZh
          ? `已同步更新右侧 Artifact v2 补丁并针对「${text.slice(0, 24)}」运行回归校验，26/26 断言全部通过 [2]。`
          : `Updated Artifact v2 for "${text.slice(0, 24)}" and verified all 26/26 regression assertions [2].`,
      },
    ]);
    if (streamTimerRef.current !== null) {
      window.clearTimeout(streamTimerRef.current);
    }
    streamTimerRef.current = window.setTimeout(() => {
      setStreaming(false);
      streamTimerRef.current = null;
    }, 320);
  };

  const artifactVersions = React.useMemo<ReadonlyArray<ToneArtifactVersion>>(
    () => [
      {
        id: "v1",
        label: "v1 · Hotfix",
        timestamp: "14:16",
        summary: isZh ? "仅延长超时" : "Timeout bump only",
        filename: "src/pool/sqlite-wal.ts",
        language: "ts",
        code: `export const pool = createWalPool("./data/runtime.db", {\n  busyTimeoutMs: 5000,\n});`,
        preview: (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "v1 热修预估收益" : "v1 Hotfix Projection"}
              </span>
              <ToneBadge tone="warning">P95 61ms</ToneBadge>
            </div>
            <p
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="text-[var(--tone-ink-muted)]"
            >
              {isZh
                ? "仅缓解写入超时，读请求仍存在偶发排队。"
                : "Mitigates busy timeouts; reads still queue under bursts."}
            </p>
          </div>
        ),
      },
      {
        id: "v2",
        label: "v2 · Isolated Pool",
        timestamp: "14:20",
        summary: isZh ? "读写隔离 + 30s 长连接" : "Isolated pool + 30s keepalive",
        filename: "src/pool/sqlite-wal.ts",
        language: "ts",
        code: `import { createWalPool } from "./sqlite-wal";\n\nexport const pool = createWalPool("./data/runtime.db", {\n  writer: 1,\n  readers: 8,\n  busyTimeoutMs: 5000,\n  keepAliveTimeoutMs: 30_000,\n});`,
        hunks: [
          {
            id: "h-studio-1",
            header: "@@ -14,3 +14,7 @@ export const pool",
            lines: [
              {
                kind: "context" as const,
                oldLine: 14,
                newLine: 14,
                content: "export const pool = createWalPool(dbPath, {",
              },
              {
                kind: "del" as const,
                oldLine: 15,
                content: "  max: 16, mode: 'rw', keepAliveTimeoutMs: 5000,",
              },
              { kind: "add" as const, newLine: 15, content: "  writer: 1," },
              { kind: "add" as const, newLine: 16, content: "  readers: 8," },
              { kind: "add" as const, newLine: 17, content: "  busyTimeoutMs: 5000," },
              { kind: "add" as const, newLine: 18, content: "  keepAliveTimeoutMs: 30_000," },
              { kind: "context" as const, oldLine: 16, newLine: 19, content: "});" },
            ],
          },
        ],
        outline: [
          {
            id: "out-1",
            label: isZh ? "单写者租约 (writer: 1)" : "Single-writer lease",
            level: 1,
            meta: "L15",
          },
          {
            id: "out-2",
            label: isZh ? "8 路只读连接池" : "8 concurrent readers",
            level: 1,
            meta: "L16",
          },
          {
            id: "out-3",
            label: isZh ? "30s 长连接复用" : "30s warm keepalive",
            level: 2,
            meta: "L18",
          },
        ],
        preview: (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "v2 灰度性能预测" : "v2 Canary Projection"}
              </span>
              <ToneBadge tone="success">P95 39ms (−53%)</ToneBadge>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(96px,1fr))] gap-2 text-center">
              {[
                { k: "P95", v: "39ms" },
                { k: "TLS Reuse", v: "96.8%" },
                { k: "SQLITE_BUSY", v: "0" },
              ].map((m) => (
                <div
                  key={m.k}
                  className="min-w-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-2"
                >
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="truncate text-[var(--tone-ink-muted)]"
                  >
                    {m.k}
                  </div>
                  <div
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="tone-tabular mt-0.5 truncate font-semibold text-[var(--tone-ink)]"
                  >
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },
    ],
    [isZh]
  );

  const threadMessages = React.useMemo(
    () => [
      {
        id: "m-user-1",
        role: "user" as const,
        timestamp: "14:18",
        content: isZh
          ? "诊断 HKG 节点尾延迟并给出读写分离补丁，同时验证 SQLite WAL 无锁冲突。"
          : "Diagnose HKG tail latency, prepare a read/write isolation patch, and verify zero WAL lock errors.",
      },
      {
        id: "m-ai-1",
        role: "assistant" as const,
        author: "Tone-R2",
        timestamp: "14:20",
        copyText: branchReplies[branchIdx - 1] ?? branchReplies[1],
        branch: {
          current: branchIdx,
          total: branchReplies.length,
          onChange: (next: number) => setBranchIdx(next),
        },
        content: (
          <div className="space-y-3">
            <ToneToolCallCard
              kind="sql"
              toolName="query_edge_telemetry"
              title={isZh ? "采样 HKG 近 15 分钟 P95 分布" : "Sample HKG 15m P95 latency"}
              status="success"
              durationMs={142}
              query="SELECT pool_mode, p95_ms, tls_reuse FROM edge_metrics WHERE region = 'HKG' LIMIT 2;"
              sqlResult={{
                columns: ["pool_mode", "p95_ms", "tls_reuse"],
                rows: [
                  ["shared_rw", 84, "71.4%"],
                  ["wal_isolated", 39, "96.8%"],
                ],
                rowCount: 2,
              }}
              locale={activeLocale}
            />
            <ToneStreamMarkdown mode="static" citations={citations}>
              {branchReplies[branchIdx - 1] ?? branchReplies[1]}
            </ToneStreamMarkdown>
            <ToneApprovalCard
              title={
                isZh ? "应用 v2 连接池补丁至 HKG 10% 灰度" : "Apply v2 pool patch to HKG 10% canary"
              }
              scope={["src/pool/sqlite-wal.ts (+4 / -1)", "pnpm --filter edge-worker test (26/26)"]}
              status={approvalStatus}
              onApprove={() => setApprovalStatus("approved")}
              onReject={() => setApprovalStatus("rejected")}
              locale={activeLocale}
            />
          </div>
        ),
      },
      ...extraMessages.map((m) => ({
        id: m.id,
        role: m.role,
        timestamp: isZh ? "刚刚" : "Now",
        content:
          m.role === "assistant" ? (
            <ToneStreamMarkdown mode="static" citations={citations}>
              {m.text}
            </ToneStreamMarkdown>
          ) : (
            m.text
          ),
      })),
    ],
    [activeLocale, approvalStatus, branchIdx, branchReplies, citations, extraMessages, isZh]
  );

  const TitleTag = contained ? "span" : "h1";
  const MainTag = contained ? "div" : "main";

  return (
    <div
      data-slot={contained ? "card" : undefined}
      className={toneCn(
        "flex w-full min-w-0 flex-col",
        contained
          ? "tone-card h-[880px] overflow-hidden md:h-[640px]"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] shadow-none lg:h-dvh lg:overflow-hidden",
        className
      )}
    >
      {/* Top Studio Bar with DynamicPill + TokenMeter + Artifact/Graph Switch */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 sm:px-4">
        <div className="flex max-w-full min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <ToneIcon icon={Cpu} size="sm" weight="duotone" className="shrink-0" />
            <TitleTag
              style={{ fontSize: contained ? "var(--tone-text-caption)" : "var(--tone-text-sm)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "智能体工作室" : "Agent Studio")}
            </TitleTag>
          </div>
          <div className="max-w-full min-w-0">
            <ToneDynamicPill
              status={streaming ? "loading" : "success"}
              label={
                streaming
                  ? isZh
                    ? "正在更新产物…"
                    : "Updating artifact…"
                  : isZh
                    ? "产物 v2 已校验"
                    : "Artifact v2 verified"
              }
              detail="396ms"
              progress={streaming ? 65 : 100}
              locale={activeLocale}
            />
          </div>
        </div>

        <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2">
          <ToneTokenMeter
            usedTokens={activeTokens}
            maxTokens={128_000}
            cacheHitRate={88}
            estimatedCostUsd={0.038}
            tokensPerSec={96}
            model="tone-r2"
            onOpenTray={() => setShowContext((v) => !v)}
            locale={activeLocale}
          />
          <ToneButton
            variant={showContext ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setShowContext((v) => !v)}
          >
            {isZh ? "上下文" : "Context"}
          </ToneButton>
          <ToneSegmentedControl<"artifact" | "graph">
            size="sm"
            value={rightPanelMode}
            onChange={setRightPanelMode}
            ariaLabel={isZh ? "右侧画布模式" : "Right studio panel"}
            options={[
              { value: "artifact", label: isZh ? "产物" : "Artifact" },
              { value: "graph", label: isZh ? "编排图" : "DAG Graph" },
            ]}
          />
        </div>
      </div>

      {/* Main Split Studio Canvas */}
      <MainTag className={toneCn("min-h-0 flex-1", !contained && "min-h-[600px] lg:min-h-0")}>
        <ToneSplitPane
          className="h-full rounded-none border-0"
          defaultRatio={showContext ? 0.24 : 0.48}
          collapsible="both"
          locale={activeLocale}
          first={
            showContext ? (
              <div className="h-full p-3">
                <ToneContextTray
                  items={contextItems}
                  maxTokens={128_000}
                  onToggleItem={(id, enabled) =>
                    setContextItems((prev) =>
                      prev.map((item) => (item.id === id ? { ...item, enabled } : item))
                    )
                  }
                  onRemoveItem={(id) =>
                    setContextItems((prev) => prev.filter((item) => item.id !== id))
                  }
                  onPrune={() =>
                    setContextItems((prev) => prev.filter((item) => item.priority !== "low"))
                  }
                  onCompact={() =>
                    setContextItems((prev) =>
                      prev.map((item) =>
                        item.category === "history"
                          ? { ...item, tokens: Math.round(item.tokens * 0.45) }
                          : item
                      )
                    )
                  }
                  locale={activeLocale}
                  className="h-full"
                />
              </div>
            ) : (
              <div className="relative flex h-full flex-col bg-[var(--tone-bg)]">
                <ToneChatThread
                  messages={threadMessages}
                  streaming={streaming}
                  locale={activeLocale}
                  className="min-h-0 flex-1"
                  scrollClassName="p-4 pb-6"
                />
                <div className="relative border-t border-[var(--tone-border-subtle)] px-3.5 pt-2 pb-3.5">
                  <ToneProgressiveBlur edge="bottom" height={24} className="pointer-events-none" />
                  <TonePromptComposer
                    value={prompt}
                    onChange={setPrompt}
                    onSubmit={handleSend}
                    onStop={() => setStreaming(false)}
                    streaming={streaming}
                    contextPercent={Math.round((activeTokens / 128_000) * 100)}
                    placeholder={
                      isZh
                        ? "追问或指令，例如「输出压测脚本」…"
                        : "Ask a follow-up or request a revision…"
                    }
                    locale={activeLocale}
                  />
                </div>
              </div>
            )
          }
          second={
            showContext ? (
              <div className="relative flex h-full flex-col bg-[var(--tone-bg)]">
                <ToneChatThread
                  messages={threadMessages}
                  streaming={streaming}
                  locale={activeLocale}
                  className="min-h-0 flex-1"
                  scrollClassName="p-4 pb-6"
                />
                <div className="border-t border-[var(--tone-border-subtle)] p-3.5">
                  <TonePromptComposer
                    value={prompt}
                    onChange={setPrompt}
                    onSubmit={handleSend}
                    onStop={() => setStreaming(false)}
                    streaming={streaming}
                    contextPercent={Math.round((activeTokens / 128_000) * 100)}
                    locale={activeLocale}
                  />
                </div>
              </div>
            ) : (
              <ToneTransitionPanel
                activeKey={rightPanelMode}
                direction={rightPanelMode === "graph" ? 1 : -1}
                className={contained ? "h-full" : "h-full [&>div]:h-full [&>div>div]:h-full"}
              >
                {rightPanelMode === "artifact" ? (
                  <div className="h-full p-2 sm:p-3">
                    <ToneArtifactCanvas
                      title="sqlite-wal.ts"
                      typeLabel={isZh ? "产物" : "Artifact"}
                      versions={artifactVersions}
                      defaultVersionId="v2"
                      defaultViewMode={defaultArtifactView}
                      streaming={streaming}
                      locale={activeLocale}
                      className="h-full"
                    />
                  </div>
                ) : (
                  <div className="h-full p-2 sm:p-3">
                    <ToneAgentGraph
                      title={isZh ? "多智能体并行排障" : "Multi-Agent Triage DAG"}
                      nodes={[
                        {
                          id: "n1",
                          name: "coordinator",
                          role: "router",
                          status: "done",
                          durationMs: 42,
                          tokens: 1200,
                        },
                        {
                          id: "n2",
                          name: "trace-profiler",
                          role: "profiler",
                          status: "done",
                          durationMs: 148,
                          tokens: 5210,
                        },
                        {
                          id: "n3",
                          name: "wal-auditor",
                          role: "storage",
                          status: "done",
                          durationMs: 132,
                          tokens: 4480,
                        },
                        {
                          id: "n4",
                          name: "patch-writer",
                          role: "coder",
                          status: "done",
                          durationMs: 116,
                          tokens: 7840,
                        },
                        {
                          id: "n5",
                          name: "qa-verifier",
                          role: "qa",
                          status: streaming ? "running" : "done",
                          durationMs: 98,
                          tokens: 3120,
                        },
                      ]}
                      edges={[
                        { from: "n1", to: "n2", critical: true },
                        { from: "n1", to: "n3" },
                        { from: "n2", to: "n4", critical: true },
                        { from: "n3", to: "n4" },
                        { from: "n4", to: "n5", critical: true, label: "26 tests" },
                      ]}
                      locale={activeLocale}
                      className="h-full"
                    />
                  </div>
                )}
              </ToneTransitionPanel>
            )
          }
          third={
            showContext ? (
              <div className="h-full p-2 sm:p-3">
                <ToneArtifactCanvas
                  title="sqlite-wal.ts"
                  typeLabel={isZh ? "产物" : "Artifact"}
                  versions={artifactVersions}
                  defaultVersionId="v2"
                  defaultViewMode={defaultArtifactView}
                  streaming={streaming}
                  locale={activeLocale}
                  className="h-full"
                />
              </div>
            ) : undefined
          }
        />
      </MainTag>
    </div>
  );
}

/* --- 10. ToneKnowledgeDocsBlock (DocTree + DocumentHeader + SelectionToolbar + SlashMenu + Annotations) --- */

export interface ToneKnowledgeDocsBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone workspace */
  contained?: boolean;
  /** Heading level for the document title (defaults to `"h2"` when contained, `"h1"` when standalone) */
  headingAs?: "h1" | "h2" | "h3";
  locale?: ToneLocale;
  className?: string;
}

export function ToneKnowledgeDocsBlock({
  contained = true,
  headingAs,
  locale,
  className = "",
}: ToneKnowledgeDocsBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const resolvedHeadingAs = headingAs ?? (contained ? "h2" : "h1");

  const [activeDocId, setActiveDocId] = React.useState("doc-wal");
  const [docTitle, setDocTitle] = React.useState(
    isZh
      ? "边缘 SQLite WAL 连接池与读副本路由提案"
      : "Edge SQLite WAL Connection Pool & Read Routing"
  );
  const [slashOpen, setSlashOpen] = React.useState(false);
  const [rightTab, setRightTab] = React.useState<"annotations" | "toc">("annotations");
  const [insertedBlocks, setInsertedBlocks] = React.useState<string[]>([]);
  const buildInitialThreads = React.useCallback(
    (zh: boolean): ToneAnnotationThreadItem[] => [
      {
        id: "ann-1",
        quote: zh
          ? "写操作通过作用域隔离的串行租约提交至本地 WAL，只读查询路由至常驻只读副本连接池，避免长查询阻塞 Checkpoint 回收。"
          : "Write transactions acquire a scoped single-writer lease against the primary WAL, while read-only queries route to pooled read replicas so long scans never stall checkpoint truncation.",
        status: "open",
        suggestion: zh
          ? "将 PRAGMA busy_timeout 固定为 1500ms，并在连接回收前触发 PASSIVE checkpoint，避免尾部写入排队突增。"
          : "Pin PRAGMA busy_timeout to 1500ms and schedule a PASSIVE checkpoint before pool eviction to keep p99 write queuing flat.",
        comments: [
          {
            id: "cm-1",
            author: zh ? "林知夏" : "Maya Lin",
            body: zh
              ? "已对比压测曲线，读写池拆开后长查询不再拖慢写入队列，P95 延迟稳住了。"
              : "Confirmed on the staging trace—separating the read pool keeps analytical scans from stalling the writer queue and holds p95 latency steady.",
            timestamp: zh ? "12 分钟前" : "12m ago",
          },
        ],
      },
    ],
    []
  );
  const [threads, setThreads] = React.useState<ToneAnnotationThreadItem[]>(() =>
    buildInitialThreads(isZh)
  );

  React.useEffect(() => {
    setThreads((prev) => {
      const defaults = buildInitialThreads(isZh);
      const nextDefault = defaults[0];
      if (!nextDefault) return prev;
      return prev.map((t) => (t.id === "ann-1" ? { ...nextDefault, status: t.status } : t));
    });
  }, [isZh, buildInitialThreads]);

  React.useEffect(() => {
    setDocTitle(
      activeDocId === "doc-timeouts"
        ? isZh
          ? "长连接健康检查与 Busy 超时策略"
          : "Keepalive Health Checks & Busy Timeout Policy"
        : activeDocId === "doc-failover"
          ? isZh
            ? "只读副本降级与主库故障切换手册"
            : "Replica Fallback & Primary Failover Runbook"
          : isZh
            ? "边缘 SQLite WAL 连接池与读副本路由提案"
            : "Edge SQLite WAL Connection Pool & Read Routing"
    );
  }, [activeDocId, isZh]);

  const docTree = React.useMemo<ReadonlyArray<ToneTreeNode>>(
    () => [
      {
        id: "dir-storage",
        label: isZh ? "存储架构" : "Storage RFCs",
        kind: "folder",
        children: [
          { id: "doc-wal", label: isZh ? "WAL 读写隔离池" : "WAL Pool Isolation", kind: "file" },
          {
            id: "doc-timeouts",
            label: isZh ? "Busy 超时策略" : "Busy Timeout Policy",
            kind: "file",
          },
        ],
      },
      {
        id: "dir-ops",
        label: isZh ? "运行手册" : "Runbooks",
        kind: "folder",
        children: [
          {
            id: "doc-failover",
            label: isZh ? "副本故障切换" : "Replica Failover",
            kind: "file",
          },
        ],
      },
    ],
    [isZh]
  );

  const tocItems = [
    {
      id: "sec-principle",
      label: isZh ? "单写者租约与只读复用" : "Single-Writer Lease & Read Reuse",
    },
    {
      id: "sec-tokens",
      label: isZh ? "Busy 超时回退与连接回收" : "Busy Backoff & Connection Drain",
    },
    { id: "sec-refs", label: isZh ? "压测基准与参考" : "Benchmarks & References" },
  ];

  const handleAddAnnotation = (note: string, selectedText: string) => {
    const next: ToneAnnotationThreadItem = {
      id: `ann-${Date.now()}`,
      quote: selectedText,
      status: "open",
      comments: [
        {
          id: `cm-${Date.now()}`,
          author: isZh ? "沈清音" : "Alex Chen",
          body: note,
          timestamp: isZh ? "刚刚" : "Just now",
        },
      ],
    };
    setThreads((prev) => [next, ...prev]);
    setRightTab("annotations");
  };

  const DocMainTag = contained ? "div" : "main";

  return (
    <div
      data-slot={contained ? "card" : undefined}
      className={toneCn(
        "w-full min-w-0",
        contained
          ? "tone-card h-[960px] overflow-hidden lg:h-[620px]"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] shadow-none lg:h-dvh lg:overflow-hidden",
        className
      )}
    >
      <ToneSplitPane
        className={toneCn("rounded-none border-0", contained ? "h-full" : "min-h-dvh lg:h-full")}
        stackBelow={780}
        defaultRatio={0.22}
        defaultThirdRatio={0.28}
        collapsible="both"
        locale={activeLocale}
        first={
          <div className="tone-scrollbar flex h-full min-w-0 flex-col overflow-y-auto bg-[var(--tone-bg-sidebar)] p-3">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "知识库目录" : "Knowledge Base"}
              </span>
              <ToneBadge tone="neutral">RFC-042</ToneBadge>
            </div>
            <ToneTreeView
              nodes={docTree}
              selectedId={activeDocId}
              defaultExpanded={["dir-storage", "dir-ops"]}
              onSelect={(id) => {
                if (id.startsWith("doc-")) setActiveDocId(id);
              }}
            />
          </div>
        }
        second={
          <DocMainTag
            className={toneCn(
              "tone-scrollbar relative h-full min-w-0 overflow-y-auto bg-[var(--tone-bg)]",
              contained ? "p-4 sm:p-7" : "px-5 py-7 sm:px-8 lg:px-12 lg:py-10"
            )}
          >
            <div className="mx-auto max-w-[65ch] space-y-6">
              <ToneDocumentHeader
                headingAs={resolvedHeadingAs}
                locale={activeLocale}
                title={docTitle}
                onTitleChange={setDocTitle}
                status="verified"
                icon={<FileText size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
                collaborators={
                  isZh
                    ? [{ name: "沈清音" }, { name: "林知夏" }, { name: "周明远" }]
                    : [{ name: "Alex Chen" }, { name: "Maya Lin" }, { name: "Daniel Zhou" }]
                }
                updatedAt={isZh ? "15 分钟前" : "15m ago"}
                readingMinutes={4}
                tags={["RFC-042", "SQLite WAL"]}
                actions={
                  <ToneButton
                    variant={slashOpen ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setSlashOpen((v) => !v)}
                  >
                    <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "/ 插入块" : "/ Insert block"}</span>
                  </ToneButton>
                }
              />

              {slashOpen && (
                <ToneSlashMenu
                  open={slashOpen}
                  onOpenChange={setSlashOpen}
                  showPreview
                  locale={activeLocale}
                  items={[
                    {
                      id: "blk-h2",
                      group: isZh ? "基础块" : "Basic",
                      label: isZh ? "二级标题" : "Heading 2",
                      icon: (
                        <Heading2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                      shortcut: "##",
                    },
                    {
                      id: "blk-callout",
                      group: isZh ? "基础块" : "Basic",
                      label: isZh ? "语义提示块" : "Callout Note",
                      icon: <Quote size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                      shortcut: ">",
                    },
                    {
                      id: "blk-code",
                      group: isZh ? "研发" : "Engineering",
                      label: isZh ? "多标签代码块" : "Tabbed Code Block",
                      icon: (
                        <FileCode2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ),
                      shortcut: "```",
                    },
                    {
                      id: "blk-ai",
                      group: "AI",
                      label: isZh ? "AI 句级审校建议" : "AI Inline Review",
                      icon: <Cpu size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                    },
                  ]}
                  onSelect={(item) => {
                    setInsertedBlocks((prev) => [...prev, item.label]);
                  }}
                />
              )}

              <ToneSelectionToolbar
                locale={activeLocale}
                clearOnAction
                actions={[
                  {
                    id: "annotate",
                    label: isZh ? "添加批注" : "Annotate",
                    icon: (
                      <MessageSquare size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    ),
                    inlineInput: {
                      placeholder: isZh ? "输入批注意见，回车提交…" : "Add a note and press Enter…",
                      submitLabel: isZh ? "发布" : "Post",
                      onSubmit: handleAddAnnotation,
                    },
                  },
                  {
                    id: "rewrite",
                    label: isZh ? "AI 精简" : "Tighten",
                    icon: <Cpu size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                    inlineInput: {
                      placeholder: isZh ? "输入改写要求…" : "Describe rewrite…",
                      submitLabel: isZh ? "生成" : "Apply",
                      onSubmit: (instruction, selected) =>
                        handleAddAnnotation(`[AI · ${instruction}]`, selected),
                    },
                  },
                ]}
              >
                <ToneProse>
                  <p>
                    {isZh
                      ? "写操作通过作用域隔离的串行租约提交至本地 WAL，只读查询路由至常驻只读副本连接池，避免长查询阻塞 Checkpoint 回收。划选任意一句文字即可呼出悬浮工具条并原地添加评审批注。"
                      : "Write transactions acquire a scoped single-writer lease against the primary WAL, while read-only queries route to pooled read replicas so long scans never stall checkpoint truncation. Select any sentence to open the floating toolbar and add an inline review note."}
                  </p>
                </ToneProse>
              </ToneSelectionToolbar>

              <ToneAlert
                tone="info"
                title={isZh ? "只读查询零写锁阻塞" : "Zero Writer Contention on Reads"}
              >
                {isZh
                  ? "读写连接在句柄层彻底隔离，突发读流量仅在只读副本内排队，主库写入 P99 保持在 12ms 以内并支持降级直连。"
                  : "Read and write handles are isolated at pool checkout; burst read traffic queues strictly against replicas while primary writes stay under 12ms p99 with direct fallback."}
              </ToneAlert>

              <ToneInlineReview
                original="Share one global SQLite connection pool across read scans and write transactions with no busy timeout jitter."
                proposed="Isolate a single-writer pool from pooled read replicas, enforce PRAGMA busy_timeout = 1500, and run periodic PASSIVE WAL checkpoints."
                confidence={0.96}
                source={{ label: "RFC-042 · §2.1" }}
                locale={activeLocale}
              />

              <ToneCodeBlock
                title="sqlite-pool.ts"
                language="ts"
                code={`export const walPoolConfig = {\n  journalMode: "WAL",\n  busyTimeoutMs: 1500,\n  maxReadHandles: 12,\n};`}
                locale={activeLocale}
              />

              {insertedBlocks.length > 0 && (
                <div className="space-y-2">
                  {insertedBlocks.map((label, idx) => (
                    <div
                      key={`${label}-${idx}`}
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[var(--tone-ink-secondary)]"
                    >
                      <span>
                        {isZh ? `已通过 / 指令插入：${label}` : `Inserted via / menu: ${label}`}
                      </span>
                      <ToneBadge tone="neutral">Block #{idx + 1}</ToneBadge>
                    </div>
                  ))}
                </div>
              )}

              <ToneBookmarkCard
                title="RFC-042: Edge SQLite WAL Isolation & Replica Routing"
                url="https://docs.tonenote.dev/rfcs/042-wal-pool"
                domain="docs.tonenote.dev"
                meta="RFC-042"
              />
            </div>
          </DocMainTag>
        }
        third={
          <div className="flex h-full min-w-0 flex-col bg-[var(--tone-bg-sidebar)] p-3">
            <div className="mb-2.5">
              <ToneSegmentedControl<"annotations" | "toc">
                size="sm"
                value={rightTab}
                onChange={setRightTab}
                ariaLabel={isZh ? "文档侧栏视图" : "Document rail view"}
                options={[
                  {
                    value: "annotations",
                    label: isZh ? `批注 (${threads.length})` : `Notes (${threads.length})`,
                  },
                  { value: "toc", label: isZh ? "大纲" : "Outline" },
                ]}
              />
            </div>

            <ToneTransitionPanel
              activeKey={rightTab}
              direction={rightTab === "toc" ? 1 : -1}
              className={
                contained
                  ? "min-h-0 flex-1"
                  : "min-h-0 flex-1 [&>div]:h-full [&>div>div]:flex [&>div>div]:h-full [&>div>div]:flex-col"
              }
            >
              {rightTab === "annotations" ? (
                <ToneAnnotationThread
                  threads={threads}
                  onReply={(threadId, text) =>
                    setThreads((prev) =>
                      prev.map((t) =>
                        t.id === threadId
                          ? {
                              ...t,
                              comments: [
                                ...t.comments,
                                {
                                  id: `r-${Date.now()}`,
                                  author: isZh ? "沈清音" : "Alex Chen",
                                  body: text,
                                  timestamp: isZh ? "刚刚" : "Just now",
                                },
                              ],
                            }
                          : t
                      )
                    )
                  }
                  onToggleResolve={(threadId, nextStatus) =>
                    setThreads((prev) =>
                      prev.map((t) => (t.id === threadId ? { ...t, status: nextStatus } : t))
                    )
                  }
                  onApplySuggestion={(threadId) =>
                    setThreads((prev) =>
                      prev.map((t) => (t.id === threadId ? { ...t, status: "resolved" } : t))
                    )
                  }
                  locale={activeLocale}
                  className="min-h-0 flex-1"
                />
              ) : (
                <nav
                  aria-label={isZh ? "文档目录" : "Table of contents"}
                  className="space-y-1 border-s border-[var(--tone-border)] ps-3"
                >
                  {tocItems.map((item, idx) => (
                    <div
                      key={item.id}
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className={toneCn(
                        "rounded-[var(--tone-radius-sm)] px-2 py-1.5",
                        idx === 0
                          ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)]"
                      )}
                    >
                      {item.label}
                    </div>
                  ))}
                </nav>
              )}
            </ToneTransitionPanel>
          </div>
        }
      />
    </div>
  );
}

/* --- 7. ToneIssueWorkspaceBlock (FilterBar + Table/Kanban/Activity + PropertyInspector + Notifications) --- */

export interface ToneIssueItem extends Record<string, unknown> {
  id: string;
  code: string;
  title: string;
  status: "todo" | "in_progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  assignee: string;
  pillar: string;
  estimatePts: number;
  tags: string[];
  updatedAt: string;
}

export interface ToneIssueWorkspaceBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone workspace */
  contained?: boolean;
  /** Optional custom issue list overriding curated defaults */
  issues?: ReadonlyArray<ToneIssueItem>;
  defaultView?: "table" | "kanban" | "activity";
  locale?: ToneLocale;
  className?: string;
}

function renderIssueStatusCell(meta: {
  label: string;
  tone: "neutral" | "accent" | "success" | "warning" | "destructive" | "info" | "ai";
}) {
  return <ToneBadge tone={meta.tone}>{meta.label}</ToneBadge>;
}

function renderIssueAssigneeCell(row: ToneIssueItem) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <ToneAvatar name={row.assignee} size="xs" />
      <span className="truncate">{row.assignee}</span>
    </span>
  );
}

function buildDefaultIssues(isZh: boolean): ToneIssueItem[] {
  return [
    {
      id: "iss-1",
      code: "TN-401",
      title: isZh ? "边缘节点零停机灰度切换协议" : "Zero-downtime edge canary switchover",
      status: "in_progress",
      priority: "urgent",
      assignee: isZh ? "沈清音" : "Alex Chen",
      pillar: "infra",
      estimatePts: 5,
      tags: ["Edge", "SLA"],
      updatedAt: isZh ? "8 分钟前" : "8m ago",
    },
    {
      id: "iss-2",
      code: "TN-402",
      title: isZh ? "ToneArtifactCanvas 分屏版本对比" : "ToneArtifactCanvas split version diff",
      status: "review",
      priority: "high",
      assignee: isZh ? "林知夏" : "Maya Lin",
      pillar: "ai",
      estimatePts: 3,
      tags: ["AI Studio", "Diff"],
      updatedAt: isZh ? "26 分钟前" : "26m ago",
    },
    {
      id: "iss-3",
      code: "TN-403",
      title: isZh
        ? "VirtualDataGrid 固定列 hover 修复"
        : "Fix pinned column hover bleed in VirtualDataGrid",
      status: "done",
      priority: "medium",
      assignee: isZh ? "周明远" : "Daniel Zhou",
      pillar: "core",
      estimatePts: 2,
      tags: ["DataGrid", "Fix"],
      updatedAt: isZh ? "2 小时前" : "2h ago",
    },
    {
      id: "iss-4",
      code: "TN-404",
      title: isZh
        ? "SwiftUI 4 档 Clarity 玻璃映射对齐"
        : "Align SwiftUI 4-step glass clarity stops",
      status: "todo",
      priority: "medium",
      assignee: isZh ? "苏清禾" : "Claire Su",
      pillar: "native",
      estimatePts: 3,
      tags: ["SwiftUI", "Glass"],
      updatedAt: isZh ? "昨天" : "Yesterday",
    },
    {
      id: "iss-5",
      code: "TN-405",
      title: isZh
        ? "RBAC 权限矩阵继承锁与浮空保存条"
        : "RBAC matrix inherited locks & floating save bar",
      status: "review",
      priority: "high",
      assignee: isZh ? "林知夏" : "Maya Lin",
      pillar: "saas",
      estimatePts: 5,
      tags: ["RBAC", "Security"],
      updatedAt: isZh ? "昨天" : "Yesterday",
    },
  ];
}

export function ToneIssueWorkspaceBlock({
  contained = true,
  issues: customIssues,
  defaultView = "table",
  locale,
  className = "",
}: ToneIssueWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [issues, setIssues] = React.useState<ToneIssueItem[]>(() =>
    customIssues && customIssues.length > 0 ? [...customIssues] : buildDefaultIssues(isZh)
  );
  const [view, setView] = React.useState<"table" | "kanban" | "activity">(defaultView);
  const [rules, setRules] = React.useState<ToneFilterRule[]>([]);
  const [selectedId, setSelectedId] = React.useState<string | null>("iss-1");
  const buildDefaultNotifications = React.useCallback(
    (zh: boolean): ToneNotificationItem[] => [
      {
        id: "n-1",
        title: zh ? "林知夏请求评审 TN-402" : "Maya Lin requested review on TN-402",
        body: zh
          ? "Artifact 画布已补齐 Preview/Code/Diff 三视图切换"
          : "Artifact canvas preview/code/diff ready",
        category: "mention",
        timestamp: zh ? "5m 前" : "5m ago",
        actor: zh ? "林知夏" : "Maya Lin",
        read: false,
        actionLabel: zh ? "打开任务" : "Inspect",
        onAction: () => setSelectedId("iss-2"),
      },
      {
        id: "n-2",
        title: zh ? "TN-403 回归测试全部通过" : "TN-403 regression suite passed",
        body: zh
          ? "26/26 单测与 2,000 行滚动基准通过"
          : "26/26 unit tests and 2k-row scroll benchmark passed",
        category: "system",
        timestamp: zh ? "1h 前" : "1h ago",
        read: true,
      },
    ],
    []
  );
  const [notifications, setNotifications] = React.useState<ToneNotificationItem[]>(() =>
    buildDefaultNotifications(isZh)
  );

  React.useEffect(() => {
    if (!customIssues || customIssues.length === 0) {
      setIssues(buildDefaultIssues(isZh));
    }
    setNotifications(buildDefaultNotifications(isZh));
  }, [isZh, customIssues, buildDefaultNotifications]);

  const filteredIssues = React.useMemo(() => {
    if (rules.length === 0) return issues;
    return issues.filter((issue) =>
      rules.every((r) => {
        const raw = stringifyBlockFieldValue(issue[r.fieldId]).toLowerCase();
        const target = r.value.toLowerCase();
        if (r.operator === "is_empty") return raw.length === 0;
        if (r.operator === "is") return raw === target;
        if (r.operator === "is_not") return raw !== target;
        if (r.operator === "contains") return raw.includes(target);
        if (r.operator === "not_contains") return !raw.includes(target);
        if (r.operator === "in") return target.split(",").includes(raw);
        if (r.operator === "gt") return Number(issue[r.fieldId]) > Number(r.value);
        if (r.operator === "lt") return Number(issue[r.fieldId]) < Number(r.value);
        return true;
      })
    );
  }, [issues, rules]);

  const selectedIssue = issues.find((i) => i.id === selectedId) ?? filteredIssues[0] ?? null;

  const updateIssueField = (issueId: string, fieldId: string, nextValue: unknown) => {
    setIssues((prev) =>
      prev.map((item) =>
        item.id === issueId
          ? { ...item, [fieldId]: nextValue, updatedAt: isZh ? "刚刚" : "Just now" }
          : item
      )
    );
  };

  const statusMeta = React.useMemo<
    Record<
      ToneIssueItem["status"],
      { label: string; tone: "neutral" | "warning" | "info" | "success" }
    >
  >(
    () => ({
      todo: { label: isZh ? "待处理" : "Todo", tone: "neutral" },
      in_progress: { label: isZh ? "进行中" : "In Progress", tone: "warning" },
      review: { label: isZh ? "评审中" : "In Review", tone: "info" },
      done: { label: isZh ? "已完成" : "Done", tone: "success" },
    }),
    [isZh]
  );

  const filterFields = React.useMemo<ToneFilterFieldDef[]>(
    () => [
      {
        id: "status",
        label: isZh ? "状态" : "Status",
        type: "select",
        options: [
          { value: "todo", label: statusMeta.todo.label },
          {
            value: "in_progress",
            label: statusMeta.in_progress.label,
            dotColor: "var(--tone-warning)",
          },
          { value: "review", label: statusMeta.review.label, dotColor: "var(--tone-info)" },
          { value: "done", label: statusMeta.done.label, dotColor: "var(--tone-success)" },
        ],
      },
      {
        id: "priority",
        label: isZh ? "优先级" : "Priority",
        type: "multi-select",
        options: [
          { value: "urgent", label: isZh ? "紧急" : "Urgent", dotColor: "var(--tone-danger)" },
          { value: "high", label: isZh ? "高" : "High", dotColor: "var(--tone-warning)" },
          { value: "medium", label: isZh ? "中" : "Medium", dotColor: "var(--tone-info)" },
          { value: "low", label: isZh ? "低" : "Low" },
        ],
      },
      {
        id: "assignee",
        label: isZh ? "负责人" : "Assignee",
        type: "text",
        placeholder: isZh ? "输入成员姓名…" : "Assignee name…",
      },
    ],
    [isZh, statusMeta]
  );

  const gridColumns = React.useMemo<ToneVirtualGridColumn<ToneIssueItem>[]>(
    () => [
      {
        id: "code",
        accessorKey: "code",
        header: "ID",
        size: 92,
        numeric: true,
        footer: (rows) => `${rows.length} ${isZh ? "项" : "items"}`,
      },
      {
        id: "title",
        accessorKey: "title",
        header: isZh ? "任务标题" : "Title",
        size: 240,
      },
      {
        id: "status",
        accessorKey: "status",
        header: isZh ? "状态" : "Status",
        size: 112,
        cell: (row) => renderIssueStatusCell(statusMeta[row.status]),
      },
      {
        id: "assignee",
        accessorKey: "assignee",
        header: isZh ? "负责人" : "Assignee",
        size: 118,
        cell: renderIssueAssigneeCell,
      },
      {
        id: "estimatePts",
        accessorKey: "estimatePts",
        header: isZh ? "点数" : "Pts",
        size: 76,
        align: "right",
        numeric: true,
        footer: (rows) => `${rows.reduce((s, r) => s + r.estimatePts, 0)} pt`,
      },
    ],
    [isZh, statusMeta]
  );

  const kanbanColumns = React.useMemo(
    () => [
      { id: "todo", title: statusMeta.todo.label, dotColor: "var(--tone-ink-faint)" },
      {
        id: "in_progress",
        title: statusMeta.in_progress.label,
        dotColor: "var(--tone-warning)",
        wipLimit: 2,
      },
      { id: "review", title: statusMeta.review.label, dotColor: "var(--tone-info)", wipLimit: 3 },
      { id: "done", title: statusMeta.done.label, dotColor: "var(--tone-success)" },
    ],
    [statusMeta]
  );

  const kanbanCards = React.useMemo<ToneKanbanCard[]>(
    () =>
      filteredIssues.map((i) => ({
        id: i.id,
        columnId: i.status,
        code: i.code,
        title: i.title,
        priority: i.priority,
        assignee: i.assignee,
        tags: i.tags,
      })),
    [filteredIssues]
  );

  const inspectorPanel = selectedIssue ? (
    <TonePropertyInspector
      title={selectedIssue.title}
      subtitle={`${selectedIssue.code} · ${selectedIssue.updatedAt}`}
      locale={activeLocale}
      onChange={(fieldId, nextVal) => updateIssueField(selectedIssue.id, fieldId, nextVal)}
      sections={[
        {
          id: "sec-workflow",
          title: isZh ? "工作流属性" : "Workflow",
          fields: [
            {
              id: "status",
              label: isZh ? "状态" : "Status",
              kind: "select",
              value: selectedIssue.status,
              options: [
                { value: "todo", label: statusMeta.todo.label },
                {
                  value: "in_progress",
                  label: statusMeta.in_progress.label,
                  dotColor: "var(--tone-warning)",
                },
                { value: "review", label: statusMeta.review.label, dotColor: "var(--tone-info)" },
                { value: "done", label: statusMeta.done.label, dotColor: "var(--tone-success)" },
              ],
            },
            {
              id: "priority",
              label: isZh ? "优先级" : "Priority",
              kind: "select",
              value: selectedIssue.priority,
              options: [
                {
                  value: "urgent",
                  label: isZh ? "紧急" : "Urgent",
                  dotColor: "var(--tone-danger)",
                },
                { value: "high", label: isZh ? "高" : "High", dotColor: "var(--tone-warning)" },
                { value: "medium", label: isZh ? "中" : "Medium", dotColor: "var(--tone-info)" },
                { value: "low", label: isZh ? "低" : "Low" },
              ],
            },
            {
              id: "assignee",
              label: isZh ? "负责人" : "Assignee",
              kind: "text",
              value: selectedIssue.assignee,
            },
            {
              id: "estimatePts",
              label: isZh ? "预估点数" : "Estimate",
              kind: "number",
              value: selectedIssue.estimatePts,
              unit: "pt",
              mono: true,
            },
            {
              id: "tags",
              label: isZh ? "标签" : "Labels",
              kind: "tags",
              value: selectedIssue.tags,
            },
          ],
        },
      ]}
      className="h-full rounded-none border-0"
    />
  ) : null;

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h3" : "h1";

  return (
    <RootTag
      className={toneCn(
        "flex w-full min-w-0 flex-col gap-4",
        contained
          ? "tone-card overflow-hidden rounded-[var(--tone-radius-xl)] p-4 sm:p-5"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] px-5 py-5 shadow-none sm:px-7 sm:py-6 lg:h-dvh lg:overflow-hidden",
        className
      )}
    >
      {/* Top Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-3.5">
        <div className="flex items-center gap-2.5">
          <ToneIcon icon={FolderKanban} size="md" weight="duotone" />
          <HeadingTag
            style={{ fontSize: contained ? "var(--tone-text-base)" : "var(--tone-text-lg)" }}
            className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
          >
            {isZh ? "迭代交付工作台" : "Issue Workspace"}
          </HeadingTag>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<"table" | "kanban" | "activity">
            size="sm"
            value={view}
            onChange={setView}
            ariaLabel={isZh ? "工作台视图" : "Workspace view"}
            options={[
              {
                value: "table",
                label: isZh ? "表格" : "Grid",
                icon: <Table2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
              {
                value: "kanban",
                label: isZh ? "看板" : "Board",
                icon: <LayoutGrid size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
              {
                value: "activity",
                label: isZh ? "审计流" : "Activity",
                icon: <ListChecks size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
            ]}
          />

          <ToneNotificationCenter
            items={notifications}
            onMarkRead={(id) =>
              setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
            }
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            locale={activeLocale}
          />
        </div>
      </div>

      {/* Structured FilterBar with Saved Views */}
      <div className="shrink-0">
        <ToneFilterBar
          fields={filterFields}
          rules={rules}
          onChange={setRules}
          allowSaveView
          savedViews={[
            {
              id: "sv-urgent",
              label: isZh ? "高优阻断" : "High Priority",
              rules: [{ id: "r-hi", fieldId: "priority", operator: "in", value: "urgent,high" }],
            },
            {
              id: "sv-review",
              label: isZh ? "待评审" : "In Review",
              rules: [{ id: "r-rev", fieldId: "status", operator: "is", value: "review" }],
            },
          ]}
          locale={activeLocale}
        />
      </div>

      {/* Primary View Area */}
      <ToneTransitionPanel
        activeKey={view}
        direction={view === "table" ? -1 : 1}
        className={contained ? undefined : "min-h-0 flex-1 [&>div]:h-full [&>div>div]:h-full"}
      >
        {view === "table" && (
          <div className={contained ? "h-[420px]" : "h-full min-h-[520px] lg:min-h-0"}>
            <ToneMasterDetail
              className="h-full"
              defaultRatio={0.64}
              itemIds={filteredIssues.map((i) => i.id)}
              selectedId={selectedId}
              onSelectId={setSelectedId}
              mobileDetailTitle={selectedIssue?.code}
              locale={activeLocale}
              master={
                <ToneVirtualDataGrid<ToneIssueItem>
                  data={filteredIssues}
                  columns={gridColumns}
                  getRowId={(r) => r.id}
                  height={contained ? 360 : 540}
                  selectable
                  enableColumnVisibility
                  showFooter
                  initialPinning={{ left: ["code"] }}
                  onRowClick={(row) => setSelectedId(row.id)}
                  bulkActions={(ids, clear) => (
                    <ToneButton
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setIssues((prev) =>
                          prev.map((item) =>
                            ids.includes(item.id) ? { ...item, status: "done" } : item
                          )
                        );
                        clear();
                      }}
                    >
                      {isZh ? "批量标记完成" : "Mark Done"}
                    </ToneButton>
                  )}
                  locale={activeLocale}
                  className="h-full rounded-none border-0 shadow-none"
                />
              }
              detail={inspectorPanel}
            />
          </div>
        )}

        {view === "kanban" && (
          <div className={contained ? undefined : "tone-scrollbar h-full overflow-auto pb-2"}>
            <ToneKanbanBoard
              columns={kanbanColumns}
              cards={kanbanCards}
              selectedCardId={selectedId}
              onSelectCard={(card) => setSelectedId(card.id)}
              onMoveCard={(cardId, toCol) =>
                updateIssueField(cardId, "status", toCol as ToneIssueItem["status"])
              }
              onAddCard={(colId, title) => {
                const nextId = `iss-${Date.now()}`;
                const code = `TN-${406 + issues.length}`;
                setIssues((prev) => [
                  {
                    id: nextId,
                    code,
                    title,
                    status: colId as ToneIssueItem["status"],
                    priority: "medium",
                    assignee: isZh ? "沈清音" : "Alex Chen",
                    pillar: "core",
                    estimatePts: 2,
                    tags: ["New"],
                    updatedAt: isZh ? "刚刚" : "Just now",
                  },
                  ...prev,
                ]);
                setSelectedId(nextId);
              }}
              locale={activeLocale}
            />
          </div>
        )}

        {view === "activity" && (
          <div className={contained ? undefined : "tone-scrollbar h-full overflow-y-auto pb-2"}>
            <ToneActivityFeed
              searchable
              locale={activeLocale}
              items={[
                {
                  id: "af-1",
                  dateGroup: isZh ? "今天" : "Today",
                  actor: isZh ? "沈清音" : "Alex Chen",
                  action: isZh ? "更新任务优先级" : "changed priority on",
                  target: "TN-401",
                  scope: "workflow",
                  tone: "warning",
                  timestamp: isZh ? "8 分钟前" : "8m ago",
                  changes: [{ field: "priority", before: "high", after: "urgent" }],
                },
                {
                  id: "af-2",
                  dateGroup: isZh ? "今天" : "Today",
                  actor: isZh ? "林知夏" : "Maya Lin",
                  action: isZh ? "提交审校补丁" : "submitted review for",
                  target: "TN-402",
                  scope: "review",
                  tone: "info",
                  timestamp: isZh ? "26 分钟前" : "26m ago",
                  changes: [{ field: "status", before: "in_progress", after: "review" }],
                  metadata: { commit: "8f4c12a", filesChanged: 3, testsPassed: 26 },
                },
                {
                  id: "af-3",
                  dateGroup: isZh ? "昨天" : "Yesterday",
                  actor: isZh ? "周明远" : "Daniel Zhou",
                  action: isZh ? "完成回归验证并关闭" : "verified and closed",
                  target: "TN-403",
                  scope: "release",
                  tone: "success",
                  timestamp: isZh ? "昨天 19:40" : "Yesterday 19:40",
                },
              ]}
            />
          </div>
        )}
      </ToneTransitionPanel>
    </RootTag>
  );
}
