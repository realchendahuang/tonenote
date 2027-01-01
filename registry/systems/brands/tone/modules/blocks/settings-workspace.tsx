"use client";

import {
  Bell,
  Building2,
  Check,
  KeyRound,
  Lock,
  Shield,
  Sliders,
  Users,
  Volume2,
} from "lucide-react";
import * as React from "react";
import { ToneAvatar } from "../avatar";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIcon } from "../icons";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneAppShell, TonePageHeader, ToneSettingsSection } from "../shells";
import { ToneBadge } from "../ui/badge";
import { ToneBreadcrumb } from "../ui/breadcrumb";
import { ToneButton } from "../ui/button";
import { ToneInput } from "../ui/input";
import { ToneMark } from "../ui/mark";
import { ToneSelect } from "../ui/select";
import { ToneSidebarNav } from "../ui/sidebar-nav";
import { ToneSlider } from "../ui/slider";
import { ToneSoundProvider, useToneSound } from "../ui/sound";
import { ToneSwitch } from "../ui/switch";
import { ToneTransitionPanel } from "../ui/transition-panel";

/* --- 2. ToneSettingsWorkspaceBlock --- */

export type ToneSettingsSectionId =
  | "general"
  | "appearance"
  | "notifications"
  | "security"
  | "members"
  | "api-keys";

const SECTION_ORDER: ReadonlyArray<ToneSettingsSectionId> = [
  "general",
  "appearance",
  "notifications",
  "security",
  "members",
  "api-keys",
];

export interface ToneSettingsWorkspaceBlockProps {
  /** Render inside a bounded container height (default `true`) */
  contained?: boolean;
  /** Initial workspace name */
  defaultWorkspaceName?: string;
  /** Initial active navigation tab */
  defaultSection?: ToneSettingsSectionId;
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

function toSlug(name: string): string {
  const clean = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return clean || "tonenote-core";
}

function SettingsRow({
  title,
  description,
  control,
  align = "center",
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  control: React.ReactNode;
  align?: "center" | "start";
}) {
  return (
    <div
      className={toneCn(
        "flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:gap-6",
        align === "center" ? "sm:items-center" : "sm:items-start"
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
          {title}
        </div>
        {description && (
          <p className="mt-0.5 text-[length:var(--tone-text-sm)] leading-[var(--tone-leading-snug)] text-[var(--tone-ink-muted)]">
            {description}
          </p>
        )}
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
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

  const [nav, setNav] = React.useState<ToneSettingsSectionId>(defaultSection);
  const [navDirection, setNavDirection] = React.useState<1 | -1>(1);
  const [density, setDensity] = React.useState<"compact" | "default" | "spacious">("default");
  const [fontSize, setFontSize] = React.useState(14);
  const [glassEnabled, setGlassEnabled] = React.useState(true);
  const [workspaceName, setWorkspaceName] = React.useState(defaultWorkspaceName);
  const [region, setRegion] = React.useState("hkg");
  const [passkeyRequired, setPasskeyRequired] = React.useState(true);
  const [auditRetention, setAuditRetention] = React.useState(true);
  const [sessionTimeoutMin, setSessionTimeoutMin] = React.useState(60);
  const [revokedOtherSessions, setRevokedOtherSessions] = React.useState(false);
  const [notifications, setNotifications] = React.useState({
    mentions: true,
    approvals: true,
    digest: false,
    securityAlerts: true,
  });
  const [revokedKeyIds, setRevokedKeyIds] = React.useState<string[]>([]);
  const [isDirty, setIsDirty] = React.useState(false);
  const [saveState, setSaveState] = React.useState<"idle" | "saved">("idle");

  const markDirty = React.useCallback(() => {
    setIsDirty(true);
    setSaveState("idle");
  }, []);

  const selectSection = React.useCallback(
    (nextId: string) => {
      const target = SECTION_ORDER.includes(nextId as ToneSettingsSectionId)
        ? (nextId as ToneSettingsSectionId)
        : "appearance";
      const prevIdx = SECTION_ORDER.indexOf(nav);
      const nextIdx = SECTION_ORDER.indexOf(target);
      setNavDirection(nextIdx >= prevIdx ? 1 : -1);
      setNav(target);
    },
    [nav]
  );

  const handleSave = () => {
    triggerToneHaptic("success");
    sound.play("confirm");
    setIsDirty(false);
    setSaveState("saved");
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

  const regionOptions = React.useMemo(
    () => [
      { value: "hkg", label: isZh ? "香港 · HKG" : "Hong Kong · HKG" },
      { value: "sin", label: isZh ? "新加坡 · SIN" : "Singapore · SIN" },
      { value: "nrt", label: isZh ? "东京 · NRT" : "Tokyo · NRT" },
      { value: "sjc", label: isZh ? "硅谷 · SJC" : "Silicon Valley · SJC" },
    ],
    [isZh]
  );

  const densityOptions = [
    { value: "compact" as const, label: isZh ? "紧凑" : "Compact" },
    { value: "default" as const, label: isZh ? "标准" : "Default" },
    { value: "spacious" as const, label: isZh ? "宽松" : "Spacious" },
  ];

  const sectionMeta: Record<
    ToneSettingsSectionId,
    { navLabel: string; title: string; subtitle: string }
  > = {
    general: {
      navLabel: isZh ? "通用" : "General",
      title: isZh ? "通用设置" : "General",
      subtitle: isZh
        ? "管理工作区基础资料、访问域名与默认数据存储节点。"
        : "Manage workspace identity, URL slug, and default data storage region.",
    },
    appearance: {
      navLabel: isZh ? "外观与交互" : "Appearance",
      title: isZh ? "外观与交互" : "Appearance & interaction",
      subtitle: isZh
        ? "调整界面布局密度、阅读字号、浮层材质与交互反馈。"
        : "Customize layout density, base typography, overlay optics, and workspace identity.",
    },
    notifications: {
      navLabel: isZh ? "通知" : "Notifications",
      title: isZh ? "通知偏好" : "Notifications",
      subtitle: isZh
        ? "控制站内提醒、审批动态与安全告警的送达方式。"
        : "Choose which activity updates, approvals, and security alerts reach you.",
    },
    security: {
      navLabel: isZh ? "安全与凭据" : "Security",
      title: isZh ? "安全与凭据" : "Security & sessions",
      subtitle: isZh
        ? "配置硬件通行密钥策略、会话超时时间与活跃登录设备。"
        : "Manage passkey enforcement, idle session timeout, and active devices.",
    },
    members: {
      navLabel: isZh ? "成员" : "Members",
      title: isZh ? "成员与角色" : "Members",
      subtitle: isZh
        ? "查看当前工作区成员与权限分配，管理席位配额。"
        : "Review workspace members, roles, and active seat allocation.",
    },
    "api-keys": {
      navLabel: isZh ? "API 密钥" : "API Keys",
      title: isZh ? "API 密钥" : "API Keys",
      subtitle: isZh
        ? "签发与轮换服务端访问令牌，限制调用权限范围。"
        : "Manage scoped service credentials for CI pipelines and automation.",
    },
  };

  const currentMeta = sectionMeta[nav];
  const currentRegionLabel =
    regionOptions.find((item) => item.value === region)?.label ?? regionOptions[0].label;

  const densityButtonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const handleDensityKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % densityOptions.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + densityOptions.length) % densityOptions.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = densityOptions.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = densityOptions[nextIdx];
      if (target) {
        setDensity(target.value);
        markDirty();
        triggerToneHaptic("selection");
        densityButtonRefs.current[nextIdx]?.focus();
      }
    }
  };

  const membersList = [
    {
      name: isZh ? "林致远" : "Zhiyao Lin",
      email: "lin@tonenote.io",
      role: isZh ? "所有者" : "Owner",
      active: isZh ? "当前在线" : "Online now",
    },
    {
      name: isZh ? "沈清音" : "Qingyin Shen",
      email: "shen@tonenote.io",
      role: isZh ? "管理员" : "Admin",
      active: isZh ? "12 分钟前" : "12m ago",
    },
    {
      name: isZh ? "周明轩" : "Mingxuan Zhou",
      email: "zhou@tonenote.io",
      role: isZh ? "成员" : "Member",
      active: isZh ? "2 小时前" : "2h ago",
    },
    {
      name: isZh ? "陆沉" : "Chen Lu",
      email: "lu@tonenote.io",
      role: isZh ? "成员" : "Member",
      active: isZh ? "昨天" : "Yesterday",
    },
  ];

  const apiKeysList = [
    {
      id: "prod-sync",
      name: isZh ? "生产环境同步密钥" : "Production sync key",
      prefix: "tn_live_••••94a2",
      scope: isZh ? "读写 · 工作区" : "Read/Write · Workspace",
      lastUsed: isZh ? "最近使用：8 分钟前" : "Last used 8m ago",
    },
    {
      id: "ci-deploy",
      name: isZh ? "CI 构建与发布令牌" : "CI release token",
      prefix: "tn_ci_••••31f8",
      scope: isZh ? "只读 · 发布产物" : "Read-only · Releases",
      lastUsed: isZh ? "最近使用：3 小时前" : "Last used 3h ago",
    },
  ];

  return (
    <div
      data-tone-density={density === "default" ? undefined : density}
      data-tone-surface={glassEnabled ? undefined : "solid"}
      data-tone-font-size={fontSize}
      className={toneCn(
        "w-full bg-[var(--tone-bg)]",
        contained
          ? "h-[560px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)]"
          : "min-h-dvh rounded-none border-0 shadow-none",
        className
      )}
    >
      <ToneAppShell
        contained={contained}
        mainAs={contained ? "div" : "main"}
        sidebarWidth={contained ? 204 : 236}
        locale={activeLocale}
        mobileTitle={isZh ? "工作区设置" : "Workspace Settings"}
        mobileSubtitle={workspaceName}
        sidebarHeader={
          <div className="flex items-center gap-2.5 px-1">
            <ToneMark className="h-5 w-5 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                {workspaceName}
              </div>
            </div>
          </div>
        }
        sidebar={
          <ToneSidebarNav
            activeId={nav}
            onSelect={selectSection}
            groups={[
              {
                label: isZh ? "工作区" : "Workspace",
                items: [
                  {
                    id: "general",
                    label: sectionMeta.general.navLabel,
                    icon: (
                      <ToneIcon
                        icon={Building2}
                        size="sm"
                        weight={nav === "general" ? "duotone" : "outline"}
                      />
                    ),
                  },
                  {
                    id: "appearance",
                    label: sectionMeta.appearance.navLabel,
                    icon: (
                      <ToneIcon
                        icon={Sliders}
                        size="sm"
                        weight={nav === "appearance" ? "duotone" : "outline"}
                      />
                    ),
                  },
                  {
                    id: "notifications",
                    label: sectionMeta.notifications.navLabel,
                    icon: (
                      <ToneIcon
                        icon={Bell}
                        size="sm"
                        weight={nav === "notifications" ? "duotone" : "outline"}
                      />
                    ),
                  },
                ],
              },
              {
                label: isZh ? "安全与访问" : "Security & Access",
                items: [
                  {
                    id: "security",
                    label: sectionMeta.security.navLabel,
                    icon: (
                      <ToneIcon
                        icon={Shield}
                        size="sm"
                        weight={nav === "security" ? "duotone" : "outline"}
                      />
                    ),
                  },
                  {
                    id: "members",
                    label: sectionMeta.members.navLabel,
                    badge: 4,
                    icon: (
                      <ToneIcon
                        icon={Users}
                        size="sm"
                        weight={nav === "members" ? "duotone" : "outline"}
                      />
                    ),
                  },
                  {
                    id: "api-keys",
                    label: sectionMeta["api-keys"].navLabel,
                    badge: 2,
                    icon: (
                      <ToneIcon
                        icon={KeyRound}
                        size="sm"
                        weight={nav === "api-keys" ? "duotone" : "outline"}
                      />
                    ),
                  },
                ],
              },
            ]}
          />
        }
        sidebarFooter={
          <div className="flex items-center gap-2.5 px-1">
            <ToneAvatar name={isZh ? "林致远" : "Zhiyao Lin"} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                {isZh ? "林致远" : "Zhiyao Lin"}
              </div>
              <div className="truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                {currentRegionLabel}
              </div>
            </div>
          </div>
        }
        header={
          <ToneBreadcrumb
            items={[
              { label: workspaceName },
              { label: isZh ? "设置" : "Settings" },
              { label: currentMeta.navLabel },
            ]}
          />
        }
      >
        <div className="space-y-7 pb-8">
          <TonePageHeader
            headingAs={contained ? "h2" : "h1"}
            title={currentMeta.title}
            meta={<span>{currentMeta.subtitle}</span>}
            actions={
              <ToneButton variant="primary" size="sm" onClick={handleSave}>
                {saveState === "saved" && !isDirty ? (
                  <>
                    <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "已保存" : "Saved"}</span>
                  </>
                ) : (
                  <span>{isZh ? "保存更改" : "Save changes"}</span>
                )}
              </ToneButton>
            }
          />

          <ToneTransitionPanel activeKey={nav} direction={navDirection}>
            {nav === "appearance" && (
              <div className="space-y-7">
                <ToneSettingsSection
                  surface={false}
                  title={isZh ? "外观与排版" : "Appearance & typography"}
                  hint={
                    isZh
                      ? "控制信息密度与正文基准字号，即时生效于当前视图。"
                      : "Control layout density and base text size across this workspace."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    <SettingsRow
                      title={isZh ? "布局密度" : "Layout density"}
                      description={
                        isZh
                          ? "调节列表行高、表格间距与面板留白。"
                          : "Adjust list row height and panel padding."
                      }
                      control={
                        <div
                          role="radiogroup"
                          aria-label={isZh ? "布局密度" : "Layout density"}
                          className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-0.5"
                        >
                          {densityOptions.map((opt, idx) => {
                            const active = density === opt.value;
                            return (
                              <button
                                key={opt.value}
                                ref={(el) => {
                                  densityButtonRefs.current[idx] = el;
                                }}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                tabIndex={active ? 0 : -1}
                                onKeyDown={(e) => handleDensityKeyDown(e, idx)}
                                onClick={() => {
                                  setDensity(opt.value);
                                  markDirty();
                                  triggerToneHaptic("selection");
                                }}
                                className={toneCn(
                                  "tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center justify-center rounded-[calc(var(--tone-radius-md)-2px)] px-3 text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
                                  active
                                    ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                                    : "font-normal text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                                )}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      }
                    />

                    <SettingsRow
                      title={isZh ? "基础字号" : "Base font size"}
                      description={
                        isZh
                          ? "设置正文与控件的基准字号（13–16 px）。"
                          : "Set the base font size for body copy and controls (13–16 px)."
                      }
                      control={
                        <div className="flex w-full items-center gap-3 sm:w-auto">
                          <div className="w-full sm:w-[260px]">
                            <ToneSlider
                              value={fontSize}
                              min={13}
                              max={16}
                              step={1}
                              showValue={false}
                              aria-label={isZh ? "基础字号" : "Base font size"}
                              onValueChange={(next) => {
                                setFontSize(next);
                                markDirty();
                              }}
                            />
                          </div>
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular w-11 shrink-0 text-end text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                          >
                            {fontSize}px
                          </span>
                        </div>
                      }
                    />
                  </div>
                </ToneSettingsSection>

                <ToneSettingsSection
                  bordered
                  surface={false}
                  title={isZh ? "材质与音效" : "Surface & feedback"}
                  hint={
                    isZh
                      ? "控制浮层光学材质与轻量化微声学反馈。"
                      : "Control floating layer optics and subtle acoustic feedback."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    <SettingsRow
                      title={isZh ? "毛玻璃浮层" : "Overlay glass"}
                      description={
                        isZh
                          ? "在媒体浮层与弹出面板上启用细腻半透明层次。"
                          : "Enable subtle translucent surfacing on floating media layers."
                      }
                      control={
                        <ToneSwitch
                          checked={glassEnabled}
                          aria-label={isZh ? "毛玻璃浮层" : "Overlay glass"}
                          onCheckedChange={(checked) => {
                            setGlassEnabled(checked);
                            markDirty();
                            sound.play(checked ? "toggle-on" : "toggle-off");
                          }}
                        />
                      }
                    />

                    <SettingsRow
                      title={isZh ? "交互音效" : "Sound feedback"}
                      description={
                        isZh
                          ? "切换开关与完成操作时播放轻柔触觉提示音。"
                          : "Play subtle acoustic cues on toggles and confirmations."
                      }
                      control={
                        <div className="flex items-center gap-3">
                          <ToneButton
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              sound.play("confirm", { force: true });
                              triggerToneHaptic("selection");
                            }}
                          >
                            <Volume2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            <span>{isZh ? "试听" : "Preview"}</span>
                          </ToneButton>
                          <ToneSwitch
                            checked={sound.enabled}
                            aria-label={isZh ? "交互音效" : "Sound feedback"}
                            onCheckedChange={(checked) => {
                              sound.setEnabled(checked);
                              markDirty();
                              if (checked) {
                                sound.play("toggle-on", { force: true });
                              }
                            }}
                          />
                        </div>
                      }
                    />
                  </div>
                </ToneSettingsSection>

                <ToneSettingsSection
                  bordered
                  surface={false}
                  title={isZh ? "工作区信息" : "Workspace identity"}
                  hint={
                    isZh
                      ? "独立管理工作区展示名称与默认数据驻留区域。"
                      : "Manage workspace display name and default data region separately."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    <SettingsRow
                      title={isZh ? "工作区名称" : "Workspace name"}
                      description={
                        isZh
                          ? "显示在侧边栏顶部、通知标题与邀请邮件中。"
                          : "Displayed in the sidebar header and invitation emails."
                      }
                      control={
                        <div className="w-full sm:w-[260px]">
                          <ToneInput
                            value={workspaceName}
                            aria-label={isZh ? "工作区名称" : "Workspace name"}
                            onChange={(e) => {
                              setWorkspaceName(e.target.value);
                              markDirty();
                            }}
                          />
                        </div>
                      }
                    />

                    <SettingsRow
                      title={isZh ? "默认数据区域" : "Primary region"}
                      description={
                        isZh
                          ? "工作区文档、索引与操作日志的默认存储节点。"
                          : "Default storage region for documents, indexes, and logs."
                      }
                      control={
                        <div className="w-full sm:w-[260px]">
                          <ToneSelect
                            value={region}
                            aria-label={isZh ? "默认数据区域" : "Primary region"}
                            onValueChange={(next) => {
                              setRegion(next);
                              markDirty();
                            }}
                            options={regionOptions}
                          />
                        </div>
                      }
                    />
                  </div>
                </ToneSettingsSection>
              </div>
            )}

            {nav === "general" && (
              <div className="space-y-7">
                <ToneSettingsSection
                  surface={false}
                  title={isZh ? "工作区资料" : "Workspace profile"}
                  hint={
                    isZh
                      ? "配置工作区名称、访问路径与默认存储节点。"
                      : "Configure public name, URL slug, and default data node."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    <SettingsRow
                      title={isZh ? "工作区名称" : "Workspace name"}
                      description={
                        isZh
                          ? "所有成员在导航栏中看到的工作区名称。"
                          : "Visible to all members in the navigation rail."
                      }
                      control={
                        <div className="w-full sm:w-[260px]">
                          <ToneInput
                            value={workspaceName}
                            aria-label={isZh ? "工作区名称" : "Workspace name"}
                            onChange={(e) => {
                              setWorkspaceName(e.target.value);
                              markDirty();
                            }}
                          />
                        </div>
                      }
                    />
                    <SettingsRow
                      title={isZh ? "访问路径" : "Workspace URL"}
                      description={
                        isZh
                          ? "根据工作区名称自动生成的唯一访问标识。"
                          : "Unique workspace address derived from your workspace name."
                      }
                      control={
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
                        >
                          tonenote.app/{toSlug(workspaceName)}
                        </span>
                      }
                    />
                    <SettingsRow
                      title={isZh ? "数据驻留区域" : "Data region"}
                      description={
                        isZh
                          ? "决定主数据库与边缘缓存的默认归属地区。"
                          : "Determines where primary storage and caches reside."
                      }
                      control={
                        <div className="w-full sm:w-[260px]">
                          <ToneSelect
                            value={region}
                            aria-label={isZh ? "数据驻留区域" : "Data region"}
                            onValueChange={(next) => {
                              setRegion(next);
                              markDirty();
                            }}
                            options={regionOptions}
                          />
                        </div>
                      }
                    />
                  </div>
                </ToneSettingsSection>
              </div>
            )}

            {nav === "notifications" && (
              <div className="space-y-7">
                <ToneSettingsSection
                  surface={false}
                  title={isZh ? "消息送达" : "Notification delivery"}
                  hint={
                    isZh
                      ? "按事件类型管理站内与邮件提醒，减少无关打扰。"
                      : "Tune in-app and email alerts by event category."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    {[
                      {
                        key: "mentions" as const,
                        title: isZh ? "评论与提及" : "Comments & mentions",
                        desc: isZh
                          ? "当协作者在文档或任务中 @提及你时立即提醒。"
                          : "Notify immediately when someone mentions you in docs or issues.",
                      },
                      {
                        key: "approvals" as const,
                        title: isZh ? "审批与变更请求" : "Approval requests",
                        desc: isZh
                          ? "有待你确认的发布单或权限申请时推送提醒。"
                          : "Alert when a release or access request awaits your review.",
                      },
                      {
                        key: "digest" as const,
                        title: isZh ? "每周摘要" : "Weekly digest",
                        desc: isZh
                          ? "每周一上午汇总工作区活跃进度与待办事项。"
                          : "Monday summary of workspace activity and open items.",
                      },
                      {
                        key: "securityAlerts" as const,
                        title: isZh ? "异常登录与安全告警" : "Security alerts",
                        desc: isZh
                          ? "新设备登录或密钥变更时发送高优先级通知。"
                          : "High-priority alerts for new sign-ins and key rotations.",
                      },
                    ].map((item) => (
                      <SettingsRow
                        key={item.key}
                        title={item.title}
                        description={item.desc}
                        control={
                          <ToneSwitch
                            checked={notifications[item.key]}
                            aria-label={item.title}
                            onCheckedChange={(checked) => {
                              setNotifications((prev) => ({ ...prev, [item.key]: checked }));
                              markDirty();
                            }}
                          />
                        }
                      />
                    ))}
                  </div>
                </ToneSettingsSection>
              </div>
            )}

            {nav === "security" && (
              <div className="space-y-7">
                <ToneSettingsSection
                  surface={false}
                  title={isZh ? "身份认证策略" : "Authentication policy"}
                  hint={
                    isZh
                      ? "要求成员使用强凭据并限制长时间空闲会话。"
                      : "Enforce strong credentials and limit idle session lifetimes."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    <SettingsRow
                      title={isZh ? "强制使用硬件通行密钥" : "Require hardware passkey"}
                      description={
                        isZh
                          ? "管理员与成员登录敏感操作前须完成 WebAuthn 验证。"
                          : "Require WebAuthn passkeys before accessing sensitive settings."
                      }
                      control={
                        <ToneSwitch
                          checked={passkeyRequired}
                          aria-label={isZh ? "强制使用硬件通行密钥" : "Require hardware passkey"}
                          onCheckedChange={(checked) => {
                            setPasskeyRequired(checked);
                            markDirty();
                            sound.play(checked ? "toggle-on" : "toggle-off");
                          }}
                        />
                      }
                    />

                    <SettingsRow
                      title={isZh ? "保留 90 天审计日志" : "90-day audit retention"}
                      description={
                        isZh
                          ? "记录权限变更、成员加入与密钥吊销等安全事件。"
                          : "Retain immutable logs for role changes and key revocations."
                      }
                      control={
                        <ToneSwitch
                          checked={auditRetention}
                          aria-label={isZh ? "保留 90 天审计日志" : "90-day audit retention"}
                          onCheckedChange={(checked) => {
                            setAuditRetention(checked);
                            markDirty();
                            sound.play(checked ? "toggle-on" : "toggle-off");
                          }}
                        />
                      }
                    />

                    <SettingsRow
                      title={isZh ? "会话空闲自动锁定" : "Idle session timeout"}
                      description={
                        isZh
                          ? "超过空闲阈值后自动要求重新验证身份。"
                          : "Require re-authentication after a period of inactivity."
                      }
                      control={
                        <div className="flex w-full items-center gap-3 sm:w-auto">
                          <div className="w-full sm:w-[260px]">
                            <ToneSlider
                              value={sessionTimeoutMin}
                              min={15}
                              max={120}
                              step={15}
                              showValue={false}
                              aria-label={isZh ? "会话空闲自动锁定" : "Idle session timeout"}
                              onValueChange={(next) => {
                                setSessionTimeoutMin(next);
                                markDirty();
                              }}
                            />
                          </div>
                          <span className="tone-tabular w-16 shrink-0 text-end text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                            {isZh ? `${sessionTimeoutMin} 分钟` : `${sessionTimeoutMin} min`}
                          </span>
                        </div>
                      }
                    />
                  </div>
                </ToneSettingsSection>

                <ToneSettingsSection
                  bordered
                  surface={false}
                  title={isZh ? "活跃设备会话" : "Active device sessions"}
                  hint={
                    isZh
                      ? "查看已登录当前账户的终端，随时注销异常会话。"
                      : "Review signed-in devices and revoke unfamiliar sessions."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    {[
                      {
                        device: "MacBook Pro · Safari",
                        loc: isZh ? "香港 · 当前设备" : "Hong Kong · Current device",
                        active: true,
                      },
                      {
                        device: "iPad Pro · ToneNote",
                        loc: isZh ? "新加坡 · 2 小时前" : "Singapore · 2h ago",
                        active: !revokedOtherSessions,
                      },
                    ].map((s) => (
                      <div
                        key={s.device}
                        className="flex items-center justify-between gap-4 px-5 py-3.5"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                            {s.device}
                          </div>
                          <div className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                            {s.loc}
                          </div>
                        </div>
                        <ToneBadge tone={s.active ? "success" : "neutral"}>
                          {s.active ? (isZh ? "在线" : "Active") : isZh ? "已注销" : "Revoked"}
                        </ToneBadge>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3">
                    <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                      {revokedOtherSessions
                        ? isZh
                          ? "已注销其他设备会话"
                          : "Other device sessions revoked"
                        : isZh
                          ? "当前共有 2 台已登录终端"
                          : "2 signed-in devices"}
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
                            ? "已注销其他设备"
                            : "Sessions revoked"
                          : isZh
                            ? "注销其他设备"
                            : "Revoke other devices"}
                      </span>
                    </ToneButton>
                  </div>
                </ToneSettingsSection>
              </div>
            )}

            {nav === "members" && (
              <div className="space-y-7">
                <ToneSettingsSection
                  surface={false}
                  title={isZh ? "工作区成员" : "Workspace members"}
                  hint={
                    <span className="tone-tabular">
                      {isZh ? "已使用 4 / 10 个成员席位。" : "Using 4 of 10 active seats."}
                    </span>
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    {membersList.map((member) => (
                      <div
                        key={member.email}
                        className="flex items-center justify-between gap-4 px-5 py-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <ToneAvatar name={member.name} size="sm" />
                          <div className="min-w-0">
                            <div className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                              {member.name}
                            </div>
                            <div className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                              {member.email}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="tone-tabular hidden text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] sm:inline">
                            {member.active}
                          </span>
                          <ToneBadge tone="neutral">{member.role}</ToneBadge>
                        </div>
                      </div>
                    ))}
                  </div>
                </ToneSettingsSection>
              </div>
            )}

            {nav === "api-keys" && (
              <div className="space-y-7">
                <ToneSettingsSection
                  surface={false}
                  title={isZh ? "服务端密钥" : "Service keys"}
                  hint={
                    isZh
                      ? "密钥仅在创建时完整展示，请妥善保管并定期轮换。"
                      : "Keys are displayed in full once at creation. Rotate regularly."
                  }
                  contentClassName="tone-card overflow-hidden"
                >
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    {apiKeysList.map((item) => {
                      const isRevoked = revokedKeyIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-4"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                                {item.name}
                              </span>
                              <code
                                style={{ fontFamily: "var(--tone-font-mono)" }}
                                className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]"
                              >
                                {item.prefix}
                              </code>
                            </div>
                            <div className="tone-tabular mt-1 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                              {item.scope} · {item.lastUsed}
                            </div>
                          </div>
                          <ToneButton
                            type="button"
                            variant="secondary"
                            size="sm"
                            disabled={isRevoked}
                            onClick={() => {
                              setRevokedKeyIds((prev) =>
                                prev.includes(item.id) ? prev : [...prev, item.id]
                              );
                              triggerToneHaptic("warning");
                            }}
                          >
                            {isRevoked
                              ? isZh
                                ? "已吊销"
                                : "Revoked"
                              : isZh
                                ? "吊销密钥"
                                : "Revoke"}
                          </ToneButton>
                        </div>
                      );
                    })}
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
