"use client";

import { Check, CheckCircle2, RotateCcw } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneFluidTray } from "../fluid";
import { triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { ToneField } from "../patterns";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneButton } from "../ui/button";
import { ToneInput } from "../ui/input";
import { ToneMark } from "../ui/mark";
import { ToneSwitch } from "../ui/switch";
import { ToneTagInput } from "../ui/tag-input";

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

const WIZARD_STEPS = ["workspace", "team", "connect", "ready"] as const;
type WizardStep = (typeof WIZARD_STEPS)[number];

const REGION_OPTIONS = [
  { id: "hkg", code: "HKG", zh: "香港", en: "Hong Kong", zhZone: "亚太东", enZone: "East Asia" },
  { id: "sin", code: "SIN", zh: "新加坡", en: "Singapore", zhZone: "东南亚", enZone: "SE Asia" },
  { id: "nrt", code: "NRT", zh: "东京", en: "Tokyo", zhZone: "东北亚", enZone: "NE Asia" },
  { id: "sjc", code: "SJC", zh: "硅谷", en: "Silicon Valley", zhZone: "北美西", enZone: "US West" },
] as const;

function toWorkspaceSlug(name: string): string {
  const normalized = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return normalized || "workspace";
}

export function ToneOnboardingWizardBlock({
  contained = true,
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
  const [integrations, setIntegrations] = React.useState({
    github: true,
    slack: true,
    sso: false,
  });
  const [launched, setLaunched] = React.useState(false);

  const step: WizardStep = WIZARD_STEPS[stepIdx] ?? "workspace";
  const slug = toWorkspaceSlug(workspaceName);

  const stepRail = [
    { id: "workspace", num: 1, label: isZh ? "工作区" : "Workspace" },
    { id: "team", num: 2, label: isZh ? "团队" : "Team" },
    { id: "connect", num: 3, label: isZh ? "接入" : "Connect" },
    { id: "ready", num: 4, label: isZh ? "完成" : "Ready" },
  ] as const;

  const stepMeta: Record<WizardStep, { title: string; subtitle: string }> = {
    workspace: {
      title: isZh ? "创建工作区" : "Create your workspace",
      subtitle: isZh
        ? "设置工作区名称、访问域名与默认数据驻留区域。"
        : "Set your workspace identity, URL slug, and primary data region.",
    },
    team: {
      title: isZh ? "配置团队与成员" : "Configure your team",
      subtitle: isZh
        ? "选择默认协作模板并邀请首批协作者加入。"
        : "Pick a default workflow template and invite initial teammates.",
    },
    connect: {
      title: isZh ? "接入常用服务" : "Connect your tools",
      subtitle: isZh
        ? "按需启用代码仓库、告警通知与企业单点登录，稍后可随时调整。"
        : "Optionally link repositories, alerts, or SSO. You can update these anytime.",
    },
    ready: {
      title: isZh ? "工作区已就绪" : "Workspace ready",
      subtitle: isZh
        ? "核对以下基础配置后即可启动工作区。"
        : "Review your settings below before opening the workspace.",
    },
  };

  const roleCards = [
    {
      id: "engineering",
      label: isZh ? "研发与 AI 工作台" : "Engineering & AI",
      hint: isZh ? "包含需求流、代码评审与模型追踪" : "Issue tracking, reviews, and AI traces",
    },
    {
      id: "product",
      label: isZh ? "产品与运营协作" : "Product & Operations",
      hint: isZh ? "包含路线图、版本发布与客户反馈" : "Roadmaps, releases, and customer triage",
    },
    {
      id: "docs",
      label: isZh ? "文档与知识库" : "Docs & Knowledge",
      hint: isZh ? "包含 RFC 评审、技术手册与团队维基" : "RFC reviews, runbooks, and team wiki",
    },
  ] as const;

  const selectedRegion = REGION_OPTIONS.find((item) => item.id === region) ?? REGION_OPTIONS[0];
  const selectedRegionLabel = isZh
    ? `${selectedRegion.zh} · ${selectedRegion.code}`
    : `${selectedRegion.en} · ${selectedRegion.code}`;
  const selectedRoleLabel = roleCards.find((item) => item.id === role)?.label ?? roleCards[0].label;

  const enabledIntegrationLabels = [
    integrations.github ? "GitHub" : null,
    integrations.slack ? "Slack" : null,
    integrations.sso ? (isZh ? "企业 SSO" : "Enterprise SSO") : null,
  ].filter(Boolean) as string[];

  const handleLaunch = () => {
    setLaunched(true);
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    onComplete?.({ workspaceName: workspaceName.trim() || "Tone Studio", region, role, invites });
  };

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h2" : "h1";

  return (
    <RootTag
      className={toneCn(
        "relative flex w-full flex-col items-center justify-start overflow-x-clip text-[var(--tone-ink)]",
        contained
          ? "tone-stage min-h-[480px] rounded-[var(--tone-radius-xl)] px-5 py-7 sm:px-8 sm:py-9"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg-stage)] px-5 pt-[11vh] pb-12 shadow-none sm:px-8",
        className
      )}
    >
      <div
        className={toneCn("relative z-10 w-full", contained ? "max-w-[488px]" : "max-w-[504px]")}
      >
        <div className="mb-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ToneMark className="h-5 w-5 shrink-0" />
              <span className="text-[length:var(--tone-text-caption)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                ToneNote
              </span>
            </div>
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
            >
              {stepIdx + 1} / {WIZARD_STEPS.length}
            </span>
          </div>

          <nav aria-label={isZh ? "初始化步骤" : "Setup steps"}>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[length:var(--tone-text-sm)]">
              {stepRail.map((item, idx) => {
                const isActive = idx === stepIdx;
                const isCompleted = idx < stepIdx;
                const canJump = idx <= stepIdx;
                return (
                  <li key={item.id} className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      disabled={!canJump}
                      aria-current={isActive ? "step" : undefined}
                      onClick={() => {
                        if (canJump) {
                          setStepIdx(idx);
                          triggerToneHaptic("selection");
                        }
                      }}
                      className={toneCn(
                        "tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1 py-0.5 transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
                        canJump ? "cursor-pointer" : "cursor-default",
                        isActive
                          ? "font-semibold text-[var(--tone-ink)]"
                          : isCompleted
                            ? "font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                            : "font-normal text-[var(--tone-ink-muted)]"
                      )}
                    >
                      <span
                        className={toneCn(
                          "tone-tabular inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[length:var(--tone-text-xs)] font-medium",
                          isActive
                            ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                            : isCompleted
                              ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                              : "bg-[var(--tone-bg-muted)] text-[var(--tone-ink-muted)]"
                        )}
                      >
                        {isCompleted ? (
                          <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        ) : (
                          item.num
                        )}
                      </span>
                      <span>{item.label}</span>
                    </button>
                    {idx < stepRail.length - 1 && (
                      <span aria-hidden="true" className="text-[var(--tone-ink-muted)]">
                        ·
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        <ToneFluidTray
          open
          placement="inline"
          surface="solid"
          viewKey={step}
          locale={activeLocale}
          className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]"
          contentClassName="p-6 sm:p-7"
        >
          <div className="mb-6">
            <HeadingTag
              style={{
                fontSize: "var(--tone-text-2xl)",
                lineHeight: "var(--tone-leading-tight)",
              }}
              className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {stepMeta[step].title}
            </HeadingTag>
            <p className="mt-1.5 text-[length:var(--tone-text-caption)] leading-[var(--tone-leading-snug)] text-[var(--tone-ink-muted)]">
              {stepMeta[step].subtitle}
            </p>
          </div>

          {step === "workspace" && (
            <div className="space-y-5">
              <div className="space-y-2">
                <ToneField label={isZh ? "工作区名称" : "Workspace name"}>
                  <ToneInput
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    placeholder="Tone Studio"
                  />
                </ToneField>
                <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:var(--tone-text-sm)]">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "工作区地址" : "Workspace URL"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="truncate text-[var(--tone-ink-muted)]"
                  >
                    tonenote.app/
                    <span className="font-medium text-[var(--tone-ink)]">{slug}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "数据驻留区域" : "Data region"}
                </div>
                <div
                  role="radiogroup"
                  aria-label={isZh ? "数据驻留区域" : "Data region"}
                  className="grid grid-cols-2 gap-2.5"
                >
                  {REGION_OPTIONS.map((item) => {
                    const active = region === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setRegion(item.id);
                          triggerToneHaptic("selection");
                        }}
                        className={toneCn(
                          "tone-focus flex cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border px-3.5 py-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                          active
                            ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
                            : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                            <span className="truncate">{isZh ? item.zh : item.en}</span>
                            <span className="text-[var(--tone-ink-muted)]">·</span>
                            <span
                              style={{ fontFamily: "var(--tone-font-mono)" }}
                              className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
                            >
                              {item.code}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                            {isZh ? item.zhZone : item.enZone}
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={toneCn(
                            "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
                            active
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border-strong)] bg-transparent text-transparent"
                          )}
                        >
                          <Check size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <ToneButton
                variant="primary"
                className="w-full"
                disabled={!workspaceName.trim()}
                onClick={() => setStepIdx(1)}
              >
                {isZh ? "继续" : "Continue"}
              </ToneButton>
            </div>
          )}

          {step === "team" && (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "团队主攻方向" : "Primary workflow"}
                </div>
                <div
                  role="radiogroup"
                  aria-label={isZh ? "团队主攻方向" : "Primary workflow"}
                  className="space-y-2"
                >
                  {roleCards.map((c) => {
                    const active = role === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setRole(c.id);
                          triggerToneHaptic("selection");
                        }}
                        className={toneCn(
                          "tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border px-3.5 py-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                          active
                            ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
                            : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                        )}
                      >
                        <div className="min-w-0">
                          <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                            {c.label}
                          </div>
                          <div className="mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                            {c.hint}
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className={toneCn(
                            "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
                            active
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border-strong)] bg-transparent text-transparent"
                          )}
                        >
                          <Check size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <ToneField label={isZh ? "邀请首批协作者" : "Invite teammates"}>
                <ToneTagInput
                  value={invites}
                  onChange={setInvites}
                  placeholder={isZh ? "输入邮箱并按回车" : "Type email and press Enter"}
                  locale={activeLocale}
                />
              </ToneField>

              <div className="flex items-center gap-2.5">
                <ToneButton variant="secondary" onClick={() => setStepIdx(0)}>
                  {isZh ? "上一步" : "Back"}
                </ToneButton>
                <ToneButton variant="primary" className="flex-1" onClick={() => setStepIdx(2)}>
                  {isZh ? "继续" : "Continue"}
                </ToneButton>
              </div>
            </div>
          )}

          {step === "connect" && (
            <div className="space-y-5">
              <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]">
                {[
                  {
                    key: "github" as const,
                    title: "GitHub",
                    desc: isZh
                      ? "同步仓库提交、分支与拉取请求状态。"
                      : "Sync commits, branches, and pull request status.",
                  },
                  {
                    key: "slack" as const,
                    title: "Slack",
                    desc: isZh
                      ? "将评论提及与发布摘要推送至指定频道。"
                      : "Route mentions and release summaries to channels.",
                  },
                  {
                    key: "sso" as const,
                    title: isZh ? "企业单点登录" : "Enterprise SSO",
                    desc: isZh
                      ? "启用 SAML 2.0 或 OIDC 统一身份认证。"
                      : "Require SAML 2.0 or OIDC sign-in for members.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                        {item.desc}
                      </div>
                    </div>
                    <ToneSwitch
                      checked={integrations[item.key]}
                      onCheckedChange={(checked) =>
                        setIntegrations((prev) => ({ ...prev, [item.key]: checked }))
                      }
                      aria-label={item.title}
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <ToneButton variant="secondary" onClick={() => setStepIdx(1)}>
                  {isZh ? "上一步" : "Back"}
                </ToneButton>
                <ToneButton variant="secondary" onClick={() => setStepIdx(3)}>
                  {isZh ? "暂时跳过" : "Skip"}
                </ToneButton>
                <ToneButton variant="primary" className="flex-1" onClick={() => setStepIdx(3)}>
                  {isZh ? "核对配置" : "Review setup"}
                </ToneButton>
              </div>
            </div>
          )}

          {step === "ready" && (
            <div className="space-y-5">
              <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-caption)]">
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "工作区" : "Workspace"}
                  </span>
                  <div className="min-w-0 text-end">
                    <div className="truncate font-semibold text-[var(--tone-ink)]">
                      {workspaceName.trim() || "Tone Studio"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]"
                    >
                      tonenote.app/{slug}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "数据区域" : "Region"}
                  </span>
                  <span className="font-medium text-[var(--tone-ink)]">{selectedRegionLabel}</span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "团队模板" : "Workflow"}
                  </span>
                  <span className="font-medium text-[var(--tone-ink)]">{selectedRoleLabel}</span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "待邀请成员" : "Invites"}
                  </span>
                  <span className="tone-tabular font-medium text-[var(--tone-ink)]">
                    {isZh ? `${invites.length} 位成员` : `${invites.length} members`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "已启用接入" : "Integrations"}
                  </span>
                  <span className="truncate font-medium text-[var(--tone-ink)]">
                    {enabledIntegrationLabels.length > 0
                      ? enabledIntegrationLabels.join(" · ")
                      : isZh
                        ? "暂未启用"
                        : "None"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <ToneButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setLaunched(false);
                    setStepIdx(0);
                  }}
                >
                  <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "重新配置" : "Start over"}</span>
                </ToneButton>
                <ToneButton variant="primary" className="flex-1" onClick={handleLaunch}>
                  {launched ? (
                    <>
                      <CheckCircle2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{isZh ? "工作区已启动" : "Workspace launched"}</span>
                    </>
                  ) : (
                    <span>{isZh ? "启动工作区" : "Launch workspace"}</span>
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
