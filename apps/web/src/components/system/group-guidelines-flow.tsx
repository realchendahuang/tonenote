import { ToneAvatar } from "@registry/systems/brands/tone/modules/avatar";
import { ToneEmptyState } from "@registry/systems/brands/tone/modules/empty-state";
import { TONE_ICON_STROKE, ToneFileIcon } from "@registry/systems/brands/tone/modules/icons";
import { isImeComposing } from "@registry/systems/brands/tone/modules/runtime";
import { ToneSettingsSection } from "@registry/systems/brands/tone/modules/shells";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCallout } from "@registry/systems/brands/tone/modules/ui/callout";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneField } from "@registry/systems/brands/tone/modules/ui/field";
import { ToneFloatingBar } from "@registry/systems/brands/tone/modules/ui/floating-bar";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import {
  TonePopover,
  TonePopoverBody,
  TonePopoverFooter,
} from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProgressRing } from "@registry/systems/brands/tone/modules/ui/progress-ring";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import type { Locale } from "@tonenote/core";
import {
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Globe,
  Link2,
  Plus,
  RotateCcw,
  Share2,
  X,
} from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

function guardImeEnter(e: React.KeyboardEvent<HTMLElement>): void {
  if (e.key === "Enter" && isImeComposing(e)) {
    e.preventDefault();
  }
}

/* ==========================================================================
 * 29 · Settings & Preferences (设置与偏好)
 * ========================================================================== */

function SettingsTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-guidelines", locale);

  // Immediate-save preference toggles
  const [desktopNotify, setDesktopNotify] = React.useState(true);
  const [syncSystemTheme, setSyncSystemTheme] = React.useState(true);
  const [instantSavedAt, setInstantSavedAt] = React.useState<string | null>(null);
  const instantTimer = React.useRef<number | null>(null);

  // Explicit-save workspace profile fields
  const [committed, setCommitted] = React.useState({
    name: "Tone Studio",
    domain: "design.tonenote.dev",
    region: "ap-east",
  });
  const [draft, setDraft] = React.useState(committed);
  const [savingExplicit, setSavingExplicit] = React.useState(false);
  const [explicitReceipt, setExplicitReceipt] = React.useState<string | null>(null);
  const saveTimer = React.useRef<number | null>(null);

  // Progressive disclosure for rare/advanced workspace config
  const [advancedOpen, setAdvancedOpen] = React.useState(false);

  // Danger zone feedback
  const [workspaceSuspended, setWorkspaceSuspended] = React.useState(false);
  const [dangerNotice, setDangerNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    return () => {
      if (instantTimer.current) window.clearTimeout(instantTimer.current);
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, []);

  const dirtyCount =
    Number(draft.name !== committed.name) +
    Number(draft.domain !== committed.domain) +
    Number(draft.region !== committed.region);
  const isDirty = dirtyCount > 0;

  const emitInstantSaved = () => {
    if (instantTimer.current) window.clearTimeout(instantTimer.current);
    setInstantSavedAt(t("刚刚", "Just now"));
    instantTimer.current = window.setTimeout(() => setInstantSavedAt(null), 3200);
  };

  const handleSaveExplicit = () => {
    if (!isDirty || savingExplicit) return;
    setSavingExplicit(true);
    saveTimer.current = window.setTimeout(() => {
      setCommitted(draft);
      setSavingExplicit(false);
      setExplicitReceipt(t("刚刚", "Just now"));
    }, 650);
  };

  const handleDiscardExplicit = () => {
    setDraft(committed);
    setExplicitReceipt(null);
  };

  const handleSimulateEdit = () => {
    setDraft({
      ...committed,
      name: committed.name === "Tone Studio" ? "Tone Core Systems" : "Tone Studio",
      domain:
        committed.domain === "design.tonenote.dev" ? "tokens.tonenote.dev" : "design.tonenote.dev",
    });
  };

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-success-ink",
      value: "Auto-Save Cue",
      note: t("开关切换即刻自动保存", "Instant-save switch confirmation"),
      swatch: "var(--tone-success-ink)",
    },
    {
      token: "--tone-glass-floating-bg",
      value: "Dirty Floating Bar",
      note: t("未保存变更悬浮操作条", "Floating unsaved-changes action bar"),
      swatch: "var(--tone-glass-floating-bg)",
    },
    {
      token: "--tone-danger-border",
      value: "Danger Isolation",
      note: t("危险区用克制的细线隔开", "Restrained hairline for Danger Zone"),
      swatch: "var(--tone-danger-border)",
    },
    {
      token: "--tone-danger-soft",
      value: "Soft Danger Tint",
      note: t("危险区只铺一层淡警示底色", "Restrained danger surface tint"),
      swatch: "var(--tone-danger-soft)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneButton size="xs" variant="secondary" onClick={handleSimulateEdit}>
          {t("模拟编辑", "Simulate edit")}
        </ToneButton>
      </SystemControlBar>

      <SystemStageFrame
        id="settings-save-model"
        label={t("即时保存与表单提交", "Instant save & form commit")}
      >
        <div className="space-y-6">
          {/* Section 1: Immediate-save Switches (flat on stage well, zero card matryoshka) */}
          <ToneSettingsSection
            surface={false}
            title={t("偏好开关", "Preferences")}
            status={
              instantSavedAt ? (
                <ToneBadge tone="success" className="tone-tabular">
                  {t("已保存 · {instantSavedAt}", "Saved · {instantSavedAt}", { instantSavedAt })}
                </ToneBadge>
              ) : null
            }
          >
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("被提及或需审批时桌面通知", "Desktop alerts for mentions & approvals")}
                  </div>
                </div>
                <ToneSwitch
                  checked={desktopNotify}
                  onCheckedChange={(v) => {
                    setDesktopNotify(v);
                    emitInstantSaved();
                  }}
                  ariaLabel={t(
                    "被提及或需审批时桌面通知",
                    "Desktop alerts for mentions & approvals"
                  )}
                />
              </div>

              <div className="flex items-center justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("跟随系统明暗外观", "Sync appearance with OS")}
                  </div>
                </div>
                <ToneSwitch
                  checked={syncSystemTheme}
                  onCheckedChange={(v) => {
                    setSyncSystemTheme(v);
                    emitInstantSaved();
                  }}
                  ariaLabel={t("跟随系统明暗外观", "Sync appearance with OS")}
                />
              </div>
            </div>
          </ToneSettingsSection>

          {/* Section 2: Explicit-save Configuration + Progressive Disclosure + Floating Glass Bar */}
          <ToneSettingsSection
            surface={false}
            bordered
            title={t("工作区资料", "Workspace profile")}
            status={
              !isDirty && explicitReceipt ? (
                <ToneBadge tone="success" className="tone-tabular">
                  {t("已更新 {explicitReceipt}", "Saved {explicitReceipt}", { explicitReceipt })}
                </ToneBadge>
              ) : null
            }
          >
            <div className="space-y-4">
              <ToneField label={t("工作区名称", "Workspace name")}>
                <ToneInput
                  value={draft.name}
                  locale={locale}
                  onKeyDown={guardImeEnter}
                  onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                />
              </ToneField>

              {/* Rare infrastructure settings folded cleanly by default (Progressive Disclosure) */}
              <div className="border-t border-[var(--tone-border-subtle)] pt-3">
                <button
                  type="button"
                  aria-expanded={advancedOpen}
                  onClick={() => setAdvancedOpen((prev) => !prev)}
                  className="tone-focus tone-touch-target group flex min-h-[36px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] py-1 text-left"
                >
                  <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
                    {t("域名与部署区域", "Domain & edge region")}
                  </span>
                  <ChevronDown
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                    className={[
                      "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)]",
                      advancedOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>

                <ToneCollapse open={advancedOpen} innerClassName="pt-3">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <ToneField label={t("自定义文档域名", "Custom docs domain")}>
                      <ToneInput
                        value={draft.domain}
                        locale={locale}
                        leadingIcon={
                          <Globe size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        }
                        onKeyDown={guardImeEnter}
                        onChange={(e) => setDraft((d) => ({ ...d, domain: e.target.value }))}
                      />
                    </ToneField>

                    <ToneField label={t("部署区域", "Edge region")}>
                      <ToneSelect
                        value={draft.region}
                        onValueChange={(val) => setDraft((d) => ({ ...d, region: val }))}
                        locale={locale}
                        options={[
                          {
                            value: "ap-east",
                            label: t("亚太东部 · 香港 / 东京", "Asia Pacific · HK / Tokyo"),
                          },
                          {
                            value: "us-west",
                            label: t("北美西部 · 旧金山", "US West · San Francisco"),
                          },
                          {
                            value: "eu-central",
                            label: t("欧洲中部 · 法兰克福", "EU Central · Frankfurt"),
                          },
                        ]}
                      />
                    </ToneField>
                  </div>
                </ToneCollapse>
              </div>

              {/* Floating Glass Unsaved-Changes Bar */}
              <ToneFloatingBar
                open={isDirty}
                position="inline"
                count={dirtyCount}
                label={t("项未保存的变更", "unsaved changes")}
                locale={locale}
                className="w-full justify-between"
              >
                <ToneButton
                  size="xs"
                  variant="ghost"
                  disabled={savingExplicit}
                  onClick={handleDiscardExplicit}
                >
                  {t("放弃", "Discard")}
                </ToneButton>
                <ToneButton
                  size="xs"
                  variant="primary"
                  loading={savingExplicit}
                  onClick={handleSaveExplicit}
                >
                  {t("保存变更", "Save changes")}
                </ToneButton>
              </ToneFloatingBar>
            </div>
          </ToneSettingsSection>

          {/* Section 3: Restrained Danger Zone (same 12-col rhythm, subtle danger hairline) */}
          <ToneSettingsSection
            surface={false}
            bordered
            title={
              <span className="text-[var(--tone-danger-ink)]">{t("危险操作", "Danger zone")}</span>
            }
          >
            <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-bg-surface)] px-4">
              <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("转让工作区所有权", "Transfer workspace ownership")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("移交管理与账单权限", "Transfers admin & billing control")}
                  </div>
                </div>
                <ToneButton
                  size="xs"
                  variant="secondary"
                  onClick={() => {
                    setWorkspaceSuspended(false);
                    setDangerNotice(
                      t(
                        "已向 yan@tonenote.dev 发送身份验证邮件。",
                        "Verification email sent to yan@tonenote.dev."
                      )
                    );
                  }}
                >
                  {t("转让所有权", "Transfer ownership")}
                </ToneButton>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {t("停用并归档工作区", "Suspend workspace")}
                  </div>
                  <div className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("停止 Webhook 与公开页面", "Disables webhooks & public docs")}
                  </div>
                </div>
                <ToneButton
                  size="xs"
                  variant="destructive"
                  disabled={workspaceSuspended}
                  onClick={() => {
                    setWorkspaceSuspended(true);
                    setDangerNotice(
                      t(
                        "已暂停 Tone Studio 的公开访问与 Webhook 推送。",
                        "Tone Studio public access and webhooks are paused."
                      )
                    );
                  }}
                >
                  {workspaceSuspended
                    ? t("已停用", "Suspended")
                    : t("停用工作区", "Suspend workspace")}
                </ToneButton>
              </div>

              {dangerNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]"
                >
                  <span>{dangerNotice}</span>
                  <div className="flex items-center gap-1.5">
                    {workspaceSuspended && (
                      <ToneButton
                        size="xs"
                        variant="ghost"
                        onClick={() => {
                          setWorkspaceSuspended(false);
                          setDangerNotice(null);
                        }}
                      >
                        {t("恢复访问", "Restore access")}
                      </ToneButton>
                    )}
                    <button
                      type="button"
                      onClick={() => setDangerNotice(null)}
                      aria-label={t("关闭提示", "Dismiss")}
                      className="tone-focus tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </ToneSettingsSection>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-10 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 31 · Onboarding & Empty States (引导与空状态)
 * ========================================================================== */

type OnboardingStage = "empty" | "first-item" | "populated";

function OnboardingTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const [stage, setStage] = React.useState<OnboardingStage>("empty");
  const [tipDismissed, setTipDismissed] = React.useState(false);

  const stageItems =
    stage === "empty"
      ? []
      : stage === "first-item"
        ? [
            {
              id: "spec-1",
              name: "tokens-v1.md",
              statusZh: "草稿",
              statusEn: "Draft",
              updatedZh: "刚刚创建",
              updatedEn: "Just created",
            },
          ]
        : [
            {
              id: "spec-1",
              name: "tokens-v1.md",
              statusZh: "已发布",
              statusEn: "Published",
              updatedZh: "2 分钟前",
              updatedEn: "2m ago",
            },
            {
              id: "spec-2",
              name: "glass-surfaces.md",
              statusZh: "评审中",
              statusEn: "In Review",
              updatedZh: "14 分钟前",
              updatedEn: "14m ago",
            },
            {
              id: "spec-3",
              name: "motion-springs.md",
              statusZh: "已发布",
              statusEn: "Published",
              updatedZh: "1 小时前",
              updatedEn: "1h ago",
            },
          ];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "Stage 1 · Empty",
      value: "Icon + 1 Line + 1 CTA",
      note: t("1.5px 单色图标 + 一句说明 + 单个主按钮", "1.5px icon + 1 fact + 1 primary CTA"),
    },
    {
      token: "Stage 2 · Disclosure",
      value: "ToneCallout (info)",
      note: t("有了第一条内容再展示进阶提示", "Reveal next steps after 1st item"),
    },
    {
      token: "Stage 3 · Populated",
      value: "Dismissible Tip",
      note: t("轻提示随时可关，不遮挡列表", "Non-blocking, dismissible shortcut hint"),
    },
    {
      token: "--tone-bg-subtle",
      value: "Calm Ground",
      note: t("空状态保持安静的暖中性底色", "Warm neutral inset for empty containers"),
      swatch: "var(--tone-bg-subtle)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneSegmentedControl
          size="sm"
          value={stage}
          onChange={(v) => {
            setStage(v);
            if (v === "populated") setTipDismissed(false);
          }}
          options={[
            {
              value: "empty",
              label: t("空状态", "Empty"),
            },
            {
              value: "first-item",
              label: t("首份文档", "First doc"),
            },
            {
              value: "populated",
              label: t("常用态", "Populated"),
            },
          ]}
        />
        {stage === "populated" && tipDismissed && (
          <ToneButton size="xs" variant="ghost" onClick={() => setTipDismissed(false)}>
            {t("恢复轻提示", "Show tip")}
          </ToneButton>
        )}
      </SystemControlBar>

      <SystemStageFrame
        id="onboarding-progression"
        label={t("渐进式引导与空态", "Progressive onboarding")}
      >
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          {/* Workspace Panel Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("Tone UI · 规范文档库", "Tone UI · Spec Library")}
              </span>
              {stageItems.length > 0 && (
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("{length} 份文档", "{length} docs", { length: stageItems.length })}
                </span>
              )}
            </div>
            {stage !== "empty" && (
              <ToneButton
                size="xs"
                variant="secondary"
                onClick={() => setStage(stage === "first-item" ? "populated" : "empty")}
              >
                {stage === "first-item" ? (
                  <>
                    <Plus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("再添两份", "Add two more")}</span>
                  </>
                ) : (
                  <>
                    <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("清空文档", "Clear docs")}</span>
                  </>
                )}
              </ToneButton>
            )}
          </div>

          <div className="space-y-4 p-4 sm:p-5">
            {stage === "empty" ? (
              <ToneEmptyState
                icon={<FileText size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
                title={t("还没有设计规范", "No design specs yet")}
                action={
                  <ToneButton size="sm" variant="primary" onClick={() => setStage("first-item")}>
                    <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("新建第一份规范", "Create first spec")}</span>
                  </ToneButton>
                }
              />
            ) : (
              <>
                {/* Populated workspace dismissible tip (Stage 3) */}
                {stage === "populated" && !tipDismissed && (
                  <ToneAlert
                    tone="info"
                    dismissible
                    locale={locale}
                    onDismiss={() => setTipDismissed(true)}
                    title={t("快捷跳转", "Quick jump")}
                  >
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>{t("随时按", "Press")}</span>
                      <ToneKbd>⌘K</ToneKbd>
                      <span>
                        {t(
                          "可在全部文档与变量间快速切换。",
                          "to jump between docs and tokens fast."
                        )}
                      </span>
                    </span>
                  </ToneAlert>
                )}

                {/* Document Rows (flat on solid card surface, zero nested subtle box) */}
                <div className="divide-y divide-[var(--tone-border-subtle)]">
                  {stageItems.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <ToneFileIcon
                          fileName={doc.name}
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                        <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {doc.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {t(doc.updatedZh, doc.updatedEn)}
                        </span>
                        <ToneBadge tone={doc.statusEn === "Published" ? "success" : "neutral"}>
                          {t(doc.statusZh, doc.statusEn)}
                        </ToneBadge>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stage 2 Progressive Disclosure Contextual Callout */}
                {stage === "first-item" && (
                  <ToneCallout
                    tone="info"
                    collapsible
                    defaultOpen
                    locale={locale}
                    title={t("下一步：同步 Figma 变量", "Next: sync Figma variables")}
                    action={
                      <ToneButton
                        size="xs"
                        variant="secondary"
                        onClick={() => setStage("populated")}
                      >
                        {t("同步并继续", "Sync & continue")}
                      </ToneButton>
                    }
                  >
                    {t(
                      "把本地颜色与间距变量推送到团队的 Figma 变量库。",
                      "Push your color and spacing tokens directly to your team's Figma library."
                    )}
                  </ToneCallout>
                )}
              </>
            )}
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 32 · Collaboration, Sharing & Files (协作、分享与文件)
 * ========================================================================== */

type MemberRole = "viewer" | "editor" | "admin";

interface CollaboratorMember {
  id: string;
  nameZh: string;
  nameEn: string;
  email: string;
  status: "online" | "busy" | "away";
  role: MemberRole;
}

const INITIAL_MEMBERS: readonly CollaboratorMember[] = [
  {
    id: "m-1",
    nameZh: "沈砚",
    nameEn: "Shen Yan",
    email: "yan@tonenote.dev",
    status: "online",
    role: "admin",
  },
  {
    id: "m-2",
    nameZh: "林溪",
    nameEn: "Lin Xi",
    email: "lin@tonenote.dev",
    status: "online",
    role: "editor",
  },
  {
    id: "m-3",
    nameZh: "陈舟",
    nameEn: "Chen Zhou",
    email: "zhou@tonenote.dev",
    status: "away",
    role: "viewer",
  },
];

function CollaborationTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-guidelines", locale);
  const [members, setMembers] = React.useState<CollaboratorMember[]>(() => [...INITIAL_MEMBERS]);
  const [linkAccess, setLinkAccess] = React.useState<"viewer" | "editor">("viewer");
  const [shareOpen, setShareOpen] = React.useState(false);
  const [roleReceipt, setRoleReceipt] = React.useState<string | null>(null);

  // File export / upload card state
  const [fileState, setFileState] = React.useState<"exporting" | "ready">("ready");
  const [filePct, setFilePct] = React.useState(100);
  const [downloadCount, setDownloadCount] = React.useState(0);
  const fileTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (fileTimer.current) window.clearInterval(fileTimer.current);
    };
  }, []);

  const roleOptions = [
    { value: "viewer", label: t("查看", "Viewer") },
    { value: "editor", label: t("编辑", "Editor") },
    { value: "admin", label: t("管理", "Admin") },
  ];

  const handleRoleChange = (id: string, nextRole: MemberRole) => {
    const target = members.find((m) => m.id === id);
    if (!target) return;
    const adminCount = members.filter((m) => m.role === "admin").length;
    if (target.role === "admin" && nextRole !== "admin" && adminCount <= 1) {
      setRoleReceipt(t("至少保留一位工作区管理员", "Keep at least one workspace admin"));
      return;
    }
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: nextRole } : m)));
    const roleLabel = roleOptions.find((r) => r.value === nextRole)?.label ?? nextRole;
    const targetName = t(target.nameZh, target.nameEn);
    setRoleReceipt(
      t("已将 {nameZh} 的权限更新为「{roleLabel}」", "Updated {nameEn} to {roleLabel}", {
        nameZh: targetName,
        nameEn: targetName,
        roleLabel,
      })
    );
  };

  const startExportJob = () => {
    if (fileTimer.current) window.clearInterval(fileTimer.current);
    setFileState("exporting");
    setFilePct(12);
    fileTimer.current = window.setInterval(() => {
      setFilePct((p) => {
        if (p >= 100) {
          if (fileTimer.current) window.clearInterval(fileTimer.current);
          setFileState("ready");
          return 100;
        }
        return Math.min(100, p + 16);
      });
    }, 240);
  };

  const cancelExportJob = () => {
    if (fileTimer.current) window.clearInterval(fileTimer.current);
    setFileState("ready");
    setFilePct(100);
  };

  const shareUrl = `https://tonenote.dev/s/v1-tokens?access=${linkAccess}`;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-success (online)",
      value: "Active Presence",
      note: t("在线状态点配文字标签", "Presence dot paired with label"),
      swatch: "var(--tone-success)",
    },
    {
      token: "--tone-warning (away)",
      value: "Idle Presence",
      note: t("离开/空闲状态", "Away / idle collaborator indicator"),
      swatch: "var(--tone-warning)",
    },
    {
      token: "TonePopover (floating)",
      value: "Share Overlay",
      note: t("浮层玻璃分享面板与链接复制", "Floating share popover + copy action"),
    },
    {
      token: "ToneProgress / Ring",
      value: "File Transfer",
      note: t("文件导出进度与完成状态卡", "File export progress & ready card"),
    },
  ];

  const onlineCount = members.filter((m) => m.status === "online").length;
  const awayCount = members.length - onlineCount;

  const resetCollaboration = () => {
    if (fileTimer.current) window.clearInterval(fileTimer.current);
    setMembers([...INITIAL_MEMBERS]);
    setLinkAccess("viewer");
    setShareOpen(false);
    setRoleReceipt(null);
    setFileState("ready");
    setFilePct(100);
    setDownloadCount(0);
  };

  const isCollabDirty =
    Boolean(roleReceipt) ||
    linkAccess !== "viewer" ||
    fileState !== "ready" ||
    downloadCount > 0 ||
    members.some((m, idx) => m.role !== INITIAL_MEMBERS[idx]?.role);

  return (
    <div className="min-w-0 space-y-5">
      <SystemStageFrame
        id="collaboration-workspace"
        label={t("多人在线与权限协作", "Presence & role collaboration")}
        actions={
          roleReceipt || isCollabDirty ? (
            <div className="flex flex-wrap items-center gap-2">
              {roleReceipt ? <ToneBadge tone="neutral">{roleReceipt}</ToneBadge> : null}
              {isCollabDirty ? (
                <ToneButton size="xs" variant="ghost" onClick={resetCollaboration}>
                  <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{t("恢复初始状态", "Reset")}</span>
                </ToneButton>
              ) : null}
            </div>
          ) : undefined
        }
      >
        <div className="space-y-4">
          {/* Top Collaboration Bar: Document + Stacked Presence Avatars + Share Popover */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  tone-v1-tokens.fig
                </span>
                <ToneBadge tone="success">{t("实时同步", "Live")}</ToneBadge>
              </div>
              <div className="tone-tabular mt-0.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t(
                  "{onlineCount} 人正在查看 · {awayCount} 人离开",
                  "{onlineCount} editing now · {awayCount} away",
                  { onlineCount, awayCount }
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Stacked collaborator avatars with presence dots */}
              <div className="flex items-center -space-x-1.5">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-full ring-2 ring-[var(--tone-bg-surface)]"
                    title={(() => {
                      const memberName = t(m.nameZh, m.nameEn);
                      return t("{nameZh}（{v1}）", "{nameEn} ({v1})", {
                        nameZh: memberName,
                        nameEn: memberName,
                        v1: m.status === "online" ? t("在线", "Online") : t("离开", "Away"),
                      });
                    })()}
                  >
                    <ToneAvatar name={t(m.nameZh, m.nameEn)} size="sm" status={m.status} />
                  </div>
                ))}
              </div>

              {/* Share Popover with Role + Copy Link */}
              <TonePopover
                open={shareOpen}
                onOpenChange={setShareOpen}
                align="end"
                locale={locale}
                title={t("分享链接与权限", "Share link & access")}
                trigger={
                  <ToneButton size="sm" variant="primary">
                    <Share2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{t("分享", "Share")}</span>
                  </ToneButton>
                }
              >
                <TonePopoverBody className="w-[min(300px,calc(100vw-3rem))] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      {t("拿到链接的人默认权限", "Anyone with link")}
                    </span>
                    <div className="w-24">
                      <ToneSelect
                        size="sm"
                        value={linkAccess}
                        onValueChange={(v) => setLinkAccess(v as "viewer" | "editor")}
                        locale={locale}
                        options={[
                          {
                            value: "viewer",
                            label: t("仅查看", "Viewer"),
                          },
                          {
                            value: "editor",
                            label: t("可编辑", "Editor"),
                          },
                        ]}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                    <Link2
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-faint)]"
                    />
                    <span className="min-w-0 flex-1 truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      {shareUrl}
                    </span>
                  </div>
                </TonePopoverBody>
                <TonePopoverFooter>
                  <ToneCopyButton
                    value={shareUrl}
                    size="xs"
                    variant="secondary"
                    locale={locale}
                    label={t("复制分享链接", "Copy link")}
                    copiedLabel={t("已复制", "Copied")}
                  />
                </TonePopoverFooter>
              </TonePopover>
            </div>
          </div>

          {/* Bottom Grid: Member Permissions Matrix + File Export Status Card */}
          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Role Selector List */}
            <div className="min-w-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-7">
              <div className="mb-3 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("成员权限管理", "Member Roles")}
              </div>

              <div className="divide-y divide-[var(--tone-border-subtle)]">
                {members.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <ToneAvatar name={t(m.nameZh, m.nameEn)} size="sm" status={m.status} />
                      <div className="min-w-0">
                        <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {t(m.nameZh, m.nameEn)}
                        </div>
                        <div className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {m.email}
                        </div>
                      </div>
                    </div>

                    <div className="w-24 shrink-0">
                      <ToneSelect
                        size="sm"
                        value={m.role}
                        locale={locale}
                        onValueChange={(v) => handleRoleChange(m.id, v as MemberRole)}
                        options={roleOptions}
                        ariaLabel={t("{name} 权限", "{name} role", {
                          name: t(m.nameZh, m.nameEn),
                        })}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* File Export / Ready-to-Download Status Card (flat, no nested box or boxed icon) */}
            <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("文件导出", "File export")}
                </span>
                <ToneBadge tone={fileState === "ready" ? "success" : "info"}>
                  {fileState === "ready" ? t("可下载", "Ready") : t("打包中", "Exporting")}
                </ToneBadge>
              </div>

              <div className="space-y-3 border-y border-[var(--tone-border-subtle)] py-3">
                <div className="flex items-center gap-3">
                  {fileState === "exporting" ? (
                    <ToneProgressRing
                      value={filePct}
                      size="sm"
                      tone="accent"
                      showValue
                      locale={locale}
                    />
                  ) : (
                    <ToneFileIcon
                      fileName="tone-brand-kit-v1.zip"
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {t("Tone 品牌与 Token 资源包", "Tone Brand & Token Kit")}
                    </div>
                    <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {fileState === "exporting"
                        ? t("正在生成跨端资源包…", "Packaging cross-platform assets…")
                        : "ZIP · 4.8 MB · SVG / DTCG / SwiftUI"}
                    </div>
                  </div>
                </div>

                {fileState === "exporting" ? (
                  <ToneProgress value={filePct} tone="accent" size="sm" />
                ) : downloadCount > 0 ? (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]"
                  >
                    <CheckCircle2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>
                      {t(
                        "已开始下载（第 {downloadCount} 次）",
                        "Download started (×{downloadCount})",
                        {
                          downloadCount,
                        }
                      )}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                {fileState === "exporting" ? (
                  <ToneButton size="xs" variant="secondary" onClick={cancelExportJob}>
                    {t("取消导出", "Cancel")}
                  </ToneButton>
                ) : (
                  <>
                    <ToneButton size="xs" variant="ghost" onClick={startExportJob}>
                      <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("重新打包", "Rebuild")}</span>
                    </ToneButton>
                    <ToneButton
                      size="xs"
                      variant="secondary"
                      onClick={() => setDownloadCount((c) => c + 1)}
                    >
                      <Download size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{t("下载归档", "Download")}</span>
                    </ToneButton>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Group Export Router
 * ========================================================================== */

export function GuidelinesFlowGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "settings":
      return <SettingsTopic locale={locale} />;
    case "onboarding":
      return <OnboardingTopic locale={locale} />;
    case "collaboration":
      return <CollaborationTopic locale={locale} />;
    default:
      return null;
  }
}
