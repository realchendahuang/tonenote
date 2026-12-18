import {
  ToneEmptyIllustration,
  ToneEmptyState,
  type ToneEmptyIllustrationVariant,
} from "@registry/systems/brands/tone/modules/empty-state";
import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneMark } from "@registry/systems/brands/tone/modules/ui/mark";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { Link } from "@tanstack/react-router";
import {
  deriveToneOklchTheme,
  TONE_BRAND_HOUSE,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  TONE_PRINCIPLES_CHARTER,
  type Locale,
  type TonePrinciple,
  type TonePrincipleId,
} from "@tonenote/core";
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  Download,
  FileText,
  Globe,
  Play,
  Plus,
  Settings,
} from "lucide-react";
import * as React from "react";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { isChineseLocale } from "@/lib/i18n";
import { getLocalizedSkillRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * 01 · Principles (设计原则) — 12 Core Principles (6 P0 Supreme + 6 P1 Craft)
 * ========================================================================== */

type PrincipleSpecimenMode = "avoid" | "better";

function P0SpecimenStage({
  principleId,
  mode,
  locale,
}: {
  principleId: TonePrincipleId;
  mode: PrincipleSpecimenMode;
  locale: Locale;
}) {
  const isZh = isChineseLocale(locale);
  const [backupEnabled, setBackupEnabled] = React.useState(true);
  const [savedName, setSavedName] = React.useState(false);
  const [customDomainOn, setCustomDomainOn] = React.useState(false);
  const [domainValue, setDomainValue] = React.useState("docs.aldergrid.com");
  const [queueCount, setQueueCount] = React.useState(3);
  const [released, setReleased] = React.useState(false);

  switch (principleId) {
    case "subtract-first":
      if (mode === "avoid") {
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]">
                  <Settings
                    size={16}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                      {isZh ? "自动备份" : "Automatic backups"}
                    </span>
                    <ToneBadge tone="neutral">{isZh ? "核心" : "Core"}</ToneBadge>
                    <ToneBadge tone="neutral">{isZh ? "推荐开启" : "Recommended"}</ToneBadge>
                  </div>
                  <div className="mt-0.5 text-[13px] text-[var(--tone-ink-muted)]">
                    {isZh ? "保障数据安全与日常归档同步" : "Keep workspace snapshots archived"}
                  </div>
                </div>
              </div>
              <ToneSwitch
                checked={backupEnabled}
                onCheckedChange={setBackupEnabled}
                ariaLabel={isZh ? "自动备份" : "Automatic backups"}
              />
            </div>
            <div className="border-t border-[var(--tone-border)] pt-2.5 text-[12.5px] text-[var(--tone-ink-muted)]">
              {isZh
                ? "状态：已启用 · 类型：云端快照 · 策略：标准"
                : "Status: Active · Type: Snapshot · Tier: Standard"}
            </div>
          </div>
        );
      }

      return (
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[15px] font-medium text-[var(--tone-ink)]">
              {isZh ? "自动备份" : "Automatic backups"}
            </div>
            <div className="tone-tabular mt-0.5 text-[13.5px] text-[var(--tone-ink-muted)]">
              {backupEnabled
                ? isZh
                  ? "每日 03:00 同步至归档库"
                  : "Syncs daily at 03:00"
                : isZh
                  ? "已暂停定时同步"
                  : "Scheduled sync paused"}
            </div>
          </div>
          <ToneSwitch
            checked={backupEnabled}
            onCheckedChange={setBackupEnabled}
            ariaLabel={isZh ? "自动备份" : "Automatic backups"}
          />
        </div>
      );

    case "zero-filler-copy":
      if (mode === "avoid") {
        return (
          <div className="space-y-3">
            <div>
              <div className="text-[12px] tracking-[0.06em] text-[var(--tone-ink-muted)]">
                {isZh ? "01 · 工作区配置面板" : "01 · SETTINGS"}
              </div>
              <div className="mt-1 text-[16px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "工作区设置" : "Workspace Settings"}
              </div>
              <div className="mt-1 text-[13.5px] text-[var(--tone-ink-muted)]">
                {isZh
                  ? "在这里配置您的工作区名称、团队偏好与基础选项"
                  : "Configure your workspace name, preferences, and options here"}
              </div>
            </div>
            <div className="flex justify-end">
              <ToneButton variant="secondary" size="sm">
                {isZh ? "提交" : "Submit"}
              </ToneButton>
            </div>
          </div>
        );
      }

      return (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[16px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "工作区名称" : "Workspace name"}
              </div>
              <div className="mt-1 text-[13.5px] text-[var(--tone-ink-muted)]">
                {isZh
                  ? "改名后，原有共享链接会自动跳转。"
                  : "Existing share links redirect automatically after renaming."}
              </div>
            </div>
            <ToneButton
              variant={savedName ? "secondary" : "primary"}
              size="sm"
              onClick={() => setSavedName((v) => !v)}
            >
              {savedName ? (
                <>
                  <Check
                    size={14}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    aria-hidden="true"
                  />
                  <span>{isZh ? "已保存名称" : "Name saved"}</span>
                </>
              ) : (
                <span>{isZh ? "保存变更" : "Save changes"}</span>
              )}
            </ToneButton>
          </div>
        </div>
      );

    case "task-content-first": {
      const rows = [
        {
          title: isZh ? "春季发版核验清单" : "Spring release checklist",
          meta: isZh ? "刚刚" : "Just now",
        },
        {
          title: isZh ? "深色对比度复测" : "Dark-mode contrast re-check",
          meta: isZh ? "14 分钟前" : "14m ago",
        },
        {
          title: isZh ? "双语字体子集包" : "Bilingual font subset",
          meta: isZh ? "今天 09:40" : "Today 09:40",
        },
      ];

      if (mode === "avoid") {
        return (
          <div className="space-y-3">
            <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
              <div className="text-[16px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "欢迎回到协同工作台" : "Welcome back to your workspace"}
              </div>
              <div className="mt-1 text-[13.5px] text-[var(--tone-ink-secondary)]">
                {isZh
                  ? "查看最新动态、管理团队发布流并保持高效协作。"
                  : "Track team momentum, review releases, and stay aligned every day."}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <ToneButton variant="primary" size="xs">
                  {isZh ? "快速上手" : "Get started"}
                </ToneButton>
                <ToneButton variant="secondary" size="xs">
                  {isZh ? "阅读指南" : "Read guide"}
                </ToneButton>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2.5 text-[13px] text-[var(--tone-ink-muted)]">
              <span className="truncate">{rows[0]!.title}</span>
              <span className="shrink-0">
                {isZh ? "真实列表被挤到折页下" : "Rows pushed below fold"}
              </span>
            </div>
          </div>
        );
      }

      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "待审阅" : "Review queue"}
              </span>
              <span className="tone-tabular text-[13px] text-[var(--tone-ink-muted)]">
                {queueCount}
              </span>
            </div>
            <ToneButton
              variant="primary"
              size="xs"
              onClick={() => setQueueCount((n) => (n >= 5 ? 3 : n + 1))}
            >
              <Plus
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
              <span>{isZh ? "新建清单" : "New item"}</span>
            </ToneButton>
          </div>

          <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
            {rows.map((row) => (
              <div
                key={row.title}
                className="flex items-center justify-between gap-3 py-2.5 text-[14px]"
              >
                <span className="truncate font-medium text-[var(--tone-ink)]">{row.title}</span>
                <span className="tone-tabular shrink-0 text-[13px] text-[var(--tone-ink-muted)]">
                  {row.meta}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "space-over-chrome":
      if (mode === "avoid") {
        return (
          <div className="rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3">
            <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-3">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3">
                  <div className="text-[12.5px] text-[var(--tone-ink-muted)]">
                    {isZh ? "可用率" : "Availability"}
                  </div>
                  <div className="tone-tabular mt-1 text-[18px] font-semibold text-[var(--tone-ink)]">
                    99.94%
                  </div>
                </div>
                <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-3">
                  <div className="text-[12.5px] text-[var(--tone-ink-muted)]">
                    {isZh ? "P95 延迟" : "P95 latency"}
                  </div>
                  <div className="tone-tabular mt-1 text-[18px] font-semibold text-[var(--tone-ink)]">
                    142 ms
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[var(--tone-border)]">
          <div className="sm:pr-5">
            <div className="text-[13px] text-[var(--tone-ink-muted)]">
              {isZh ? "30 日可用率" : "30-day availability"}
            </div>
            <div className="tone-tabular mt-1 text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              99.94%
            </div>
          </div>
          <div className="sm:pl-5">
            <div className="text-[13px] text-[var(--tone-ink-muted)]">
              {isZh ? "P95 响应延迟" : "P95 latency"}
            </div>
            <div className="tone-tabular mt-1 text-[22px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              142 ms
            </div>
          </div>
        </div>
      );

    case "silent-defaults":
      if (mode === "avoid") {
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[13px] text-[var(--tone-ink-secondary)]">
              <Globe
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className="shrink-0 text-[var(--tone-ink-muted)]"
              />
              <span className="truncate">
                {isZh
                  ? "已自动匹配：Asia/Shanghai · CNY · 跟随系统外观"
                  : "Auto-detected: Asia/Shanghai · CNY · System appearance"}
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "自定义域名（选填，未开启时禁用）" : "Custom domain (optional, disabled)"}
              </div>
              <ToneInput
                size="sm"
                disabled
                value=""
                placeholder={isZh ? "开启后可填写" : "Enable first to edit"}
                aria-label={isZh ? "禁用中的自定义域名" : "Disabled custom domain"}
              />
            </div>
          </div>
        );
      }

      return (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-[14.5px] font-medium text-[var(--tone-ink)]">
                {isZh ? "绑定自定义域名" : "Use custom domain"}
              </div>
              <div className="mt-0.5 text-[13px] text-[var(--tone-ink-muted)]">
                {isZh
                  ? "时区与语言默认静默生效，可在系统设置调整。"
                  : "Timezone and locale apply silently in Settings."}
              </div>
            </div>
            <ToneSwitch
              checked={customDomainOn}
              onCheckedChange={setCustomDomainOn}
              ariaLabel={isZh ? "绑定自定义域名" : "Use custom domain"}
            />
          </div>

          <ToneCollapse open={customDomainOn} innerClassName="pt-1">
            <ToneInput
              size="sm"
              locale={locale}
              value={domainValue}
              onChange={(e) => setDomainValue(e.target.value)}
              aria-label={isZh ? "自定义域名" : "Custom domain"}
              placeholder="docs.example.com"
            />
          </ToneCollapse>
        </div>
      );

    case "single-focus-restraint":
    default:
      if (mode === "avoid") {
        return (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[15px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "发版管道 · v1.2.4" : "Release · v1.2.4"}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <ToneBadge tone="info">{isZh ? "已构建" : "Built"}</ToneBadge>
                <ToneBadge tone="warning">{isZh ? "1 项待确认" : "1 check"}</ToneBadge>
                <ToneBadge tone="success">{isZh ? "测试通过" : "Tests OK"}</ToneBadge>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ToneButton variant="primary" size="xs">
                {isZh ? "立即升级" : "Upgrade"}
              </ToneButton>
              <ToneButton variant="primary" size="xs">
                {isZh ? "发布版本" : "Publish"}
              </ToneButton>
              <ToneButton variant="primary" size="xs">
                {isZh ? "导出构建" : "Export"}
              </ToneButton>
            </div>
          </div>
        );
      }

      return (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[15px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "发布 v1.2.4" : "Release v1.2.4"}
            </div>
            <div className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-accent-ink)]">
              {released ? (
                <Check
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ) : (
                <AlertTriangle
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              )}
              <span>
                {released
                  ? isZh
                    ? "已发布至生产环境"
                    : "Published to production"
                  : isZh
                    ? "1 项变更日志待确认"
                    : "1 changelog entry pending"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ToneButton variant="ghost" size="sm" onClick={() => setReleased(false)}>
              {isZh ? "查看日志" : "View diff"}
            </ToneButton>
            <ToneButton
              variant={released ? "secondary" : "primary"}
              size="sm"
              onClick={() => setReleased((v) => !v)}
            >
              {released ? (isZh ? "已发布" : "Published") : isZh ? "发布版本" : "Publish release"}
            </ToneButton>
          </div>
        </div>
      );
  }
}

function PrinciplesTopic({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);
  const [selectedP0Id, setSelectedP0Id] = React.useState<TonePrincipleId>(
    TONE_P0_PRINCIPLES[0]!.id
  );
  const [specimenMode, setSpecimenMode] = React.useState<PrincipleSpecimenMode>("better");
  const [extraDocs, setExtraDocs] = React.useState(0);

  const activeP0: TonePrinciple =
    TONE_P0_PRINCIPLES.find((item) => item.id === selectedP0Id) ?? TONE_P0_PRINCIPLES[0]!;

  const workspaceRows = [
    ...(extraDocs > 0
      ? [
          {
            title: isZh ? `未命名规范草案 ${extraDocs}` : `Untitled spec draft ${extraDocs}`,
            meta: isZh ? "刚刚" : "Just now",
            active: true,
          },
        ]
      : []),
    {
      title: isZh ? "春季版本发布说明" : "Spring release notes",
      meta: isZh ? "刚刚" : "Just now",
      active: true,
    },
    {
      title: isZh ? "移动端导航优化" : "Mobile navigation polish",
      meta: isZh ? "昨天" : "Yesterday",
      active: true,
    },
    {
      title: isZh ? "客户访谈纪要" : "Customer interview notes",
      meta: isZh ? "3 天前" : "3d ago",
      active: false,
    },
  ].slice(0, 3);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg",
      value: "#ffffff / #0a0a0b",
      note: isZh ? "纯净中性页面底色" : "Pure-neutral page ground",
      swatch: "var(--tone-bg)",
    },
    {
      token: "--tone-ink",
      value: "#09090b / #fafafa",
      note: isZh ? "主文字墨色" : "Primary ink",
      swatch: "var(--tone-ink)",
    },
    {
      token: "--tone-accent",
      value: "#09090b / #fafafa",
      note: isZh ? "纯墨默认强调色（可切换 6 组预设）" : "Pure ink default accent (6 presets)",
      swatch: "var(--tone-accent)",
    },
    {
      token: "TONE_P0_PRINCIPLES",
      value: `${TONE_P0_PRINCIPLES.length} P0 + ${TONE_P1_PRINCIPLES.length} P1`,
      note: isZh ? "@tonenote/core 12 条设计原则单一真源" : "Single source of 12 principles",
    },
    {
      token: "TONE_BRAND_HOUSE",
      value: TONE_BRAND_HOUSE.systemName,
      note: isZh ? "品牌名称常量" : "Brand name constant",
    },
  ];

  return (
    <div className="min-w-0 space-y-14">
      {/* 01 — Supreme Principles (P0) */}
      <section
        id="supreme-principles"
        data-system-toc={isZh ? "最高设计公理（P0）" : "Supreme Principles (P0)"}
        className="scroll-mt-24 space-y-5"
      >
        <div className="space-y-3">
          <h2 className="tone-display-heading text-[22px] leading-[1.2] text-[var(--tone-ink)] sm:text-[26px]">
            {isZh ? "最高设计公理（P0）" : "Supreme Principles (P0)"}
          </h2>
          <p className="max-w-[68ch] border-l-2 border-[var(--tone-accent)] pl-4 text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
            {isZh ? TONE_PRINCIPLES_CHARTER.zh : TONE_PRINCIPLES_CHARTER.en}
          </p>
        </div>

        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-5 ring-1 ring-[var(--tone-border-subtle)] ring-inset sm:p-7">
          <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-[236px_1fr] lg:items-start">
            {/* 6 P0 Axiom Index */}
            <div
              role="group"
              aria-label={isZh ? "选择 P0 最高设计公理" : "Select a P0 supreme principle"}
              className="grid grid-cols-2 gap-1.5 lg:flex lg:flex-col lg:gap-1"
            >
              {TONE_P0_PRINCIPLES.map((item) => {
                const active = item.id === activeP0.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedP0Id(item.id)}
                    className={[
                      "tone-focus tone-touch-target flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-3 py-2 text-left transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "tone-nav-item-active"
                        : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span className="min-w-0 truncate text-[14px] font-medium">
                      {isZh ? item.zhName : item.enName}
                    </span>
                    <span className="tone-tabular shrink-0 text-[12px] text-[var(--tone-ink-muted)]">
                      {item.code}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active P0 Rule + Interactive Specimen Stage */}
            <div className="min-w-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-baseline gap-2.5">
                  <span className="tone-tabular shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                    {activeP0.code}
                  </span>
                  <h3 className="truncate text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {isZh ? activeP0.zhName : activeP0.enName}
                  </h3>
                </div>

                <ToneSegmentedControl<PrincipleSpecimenMode>
                  ariaLabel={isZh ? "切换反例与正例对比" : "Switch between Avoid and Tone UI"}
                  size="sm"
                  value={specimenMode}
                  onChange={setSpecimenMode}
                  options={[
                    { value: "avoid", label: isZh ? "反例" : "Avoid" },
                    { value: "better", label: isZh ? "正例" : "Tone UI" },
                  ]}
                />
              </div>

              <p className="mt-3 text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]">
                {isZh ? activeP0.zhRule : activeP0.enRule}
              </p>

              {/* Live Visual Micro-Specimen (borderless recessed well — zero nested card borders) */}
              <div className="mt-5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4 sm:p-5">
                <P0SpecimenStage principleId={activeP0.id} mode={specimenMode} locale={locale} />
              </div>

              {/* Concise Avoid / Better Criteria & Check Reference */}
              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--tone-border-subtle)] pt-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <div className="text-[12.5px] font-medium text-[var(--tone-ink-muted)]">
                    {isZh ? "避免" : "Avoid"}
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    {isZh ? activeP0.zhBad : activeP0.enBad}
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="text-[12.5px] font-medium text-[var(--tone-ink)]">
                    {isZh ? "标准" : "Tone UI"}
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    {isZh ? activeP0.zhGood : activeP0.enGood}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[13px] text-[var(--tone-ink-muted)]">
                <span className="min-w-0">{isZh ? activeP0.zhCheck : activeP0.enCheck}</span>
                <span className="tone-tabular shrink-0">{activeP0.rules.join(" · ")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Craft & Resilience Rules (P1) */}
      <section
        id="craft-rules"
        data-system-toc={isZh ? "工艺与韧性准则（P1）" : "Craft & Resilience (P1)"}
        className="scroll-mt-24 space-y-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="tone-display-heading text-[22px] leading-[1.2] text-[var(--tone-ink)] sm:text-[26px]">
            {isZh ? "工艺与韧性准则（P1）" : "Craft & Resilience (P1)"}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-[13.5px] font-medium">
            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: "redlines" }}
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{isZh ? "品质基准" : "Craft Standards"}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
            <Link
              to={getLocalizedSkillRoute(locale)}
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>{isZh ? "52 项自动检查" : "52 Auto Checks"}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
          {TONE_P1_PRINCIPLES.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[72px_180px_1fr] sm:items-baseline sm:gap-5"
            >
              <span className="tone-tabular text-[13px] font-medium text-[var(--tone-ink-muted)]">
                {item.code}
              </span>
              <h3 className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? item.zhName : item.enName}
              </h3>
              <div className="min-w-0 space-y-1.5">
                <p className="text-[14px] leading-[1.65] text-[var(--tone-ink-secondary)]">
                  {isZh ? item.zhRule : item.enRule}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
                  <span>{isZh ? item.zhCheck : item.enCheck}</span>
                  <span className="tone-tabular shrink-0">{item.rules.join(" · ")}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Showcase, and work */}
      <section
        id="showcase-and-work"
        data-system-toc={isZh ? "展示与工作分开" : "Showcase, and work"}
        className="scroll-mt-24 space-y-4"
      >
        <h2 className="tone-display-heading text-[22px] leading-[1.2] text-[var(--tone-ink)] sm:text-[26px]">
          {isZh ? "展示与工作分开" : "Showcase, and work"}
        </h2>

        <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Showcase */}
          <div className="space-y-3">
            <div className="relative flex min-h-[260px] flex-col justify-between gap-6 overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-7 ring-1 ring-[var(--tone-border-subtle)] ring-inset">
              <div aria-hidden="true" className="tone-optical-grid absolute inset-0 opacity-60" />
              <div
                style={{ fontSize: "var(--tone-text-display-sm)" }}
                className="tone-display-heading relative z-10 pt-2 leading-[1.14] text-balance text-[var(--tone-ink)]"
              >
                {isZh ? "简约不简单，克制且安静" : "Simple, calm, and deliberate."}
              </div>

              <ToneGlass
                tier="floating"
                rounded="lg"
                className="relative z-10 flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <ToneMark className="h-7 w-7" variant="surface" />
                  <span className="truncate text-[14px] font-semibold text-[var(--tone-ink)]">
                    {TONE_BRAND_HOUSE.systemName}
                  </span>
                </div>
                <ToneButton variant="primary" size="xs" render={<a href="#supreme-principles" />}>
                  <span>{isZh ? "浏览" : "Explore"}</span>
                  <ArrowUpRight className="size-3" />
                </ToneButton>
              </ToneGlass>
            </div>
            <div className="px-1 text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "官网与展示" : "Showcase"}
            </div>
          </div>

          {/* Workspace */}
          <div className="space-y-3">
            <div className="flex min-h-[260px] flex-col justify-between rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-7 ring-1 ring-[var(--tone-border-subtle)] ring-inset">
              <div className="flex flex-1 flex-col justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? "最近文档" : "Recent docs"}
                  </span>
                  <ToneButton
                    variant="primary"
                    size="xs"
                    onClick={() => setExtraDocs((n) => (n >= 3 ? 0 : n + 1))}
                  >
                    <Plus className="size-3" />
                    <span>{isZh ? "新建" : "New"}</span>
                  </ToneButton>
                </div>

                <div className="mt-4 space-y-3">
                  {workspaceRows.map((row) => (
                    <div
                      key={row.title}
                      className="flex items-center justify-between gap-3 text-[14px]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <FileText
                          size={14}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className={[
                            "shrink-0",
                            row.active
                              ? "text-[var(--tone-accent)]"
                              : "text-[var(--tone-ink-muted)]",
                          ].join(" ")}
                        />
                        <span className="truncate font-medium text-[var(--tone-ink)]">
                          {row.title}
                        </span>
                      </div>
                      <span className="shrink-0 text-[13.5px] text-[var(--tone-ink-muted)]">
                        {row.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-1 text-[13.5px] font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "日常工作台" : "Workspace"}
            </div>
          </div>
        </div>
      </section>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 02 · Identity (品牌与标志)
 * ========================================================================== */

type IdentityBackdrop = "light" | "dark" | "stage" | "accent";

const IDENTITY_NEUTRAL_THEME = deriveToneOklchTheme({ accent: "obsidian", canvas: "neutral" });
const IDENTITY_TERRACOTTA_THEME = deriveToneOklchTheme({ accent: "terracotta", canvas: "neutral" });

const BRAND_KIT_ASSETS = [
  {
    id: "logo-light",
    file: "/logo.svg",
    labelZh: "浅色标志",
    labelEn: "Light mark",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.36)",
  },
  {
    id: "logo-dark",
    file: "/logo-dark.svg",
    labelZh: "深色标志",
    labelEn: "Dark mark",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: "rgba(255, 255, 255, 0.1)",
    guide: "rgba(255, 255, 255, 0.45)",
  },
  {
    id: "logo-mono",
    file: "/logo-mono.svg",
    labelZh: "单色标志",
    labelEn: "Monochrome",
    format: "SVG",
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-stage"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.36)",
  },
  {
    id: "icon-512",
    file: "/icon-512.png",
    labelZh: "应用图标",
    labelEn: "App Icon",
    format: "PNG · 512px",
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg-surface"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: "rgba(255, 255, 255, 0.1)",
    guide: "rgba(255, 255, 255, 0.45)",
  },
] as const;

const BACKDROP_STYLES: Record<
  IdentityBackdrop,
  {
    bg: string;
    fg: string;
    muted: string;
    ring: string;
    guide: string;
    guideFill: string;
    badgeBg: string;
    badgeFg: string;
    markSrc: string;
  }
> = {
  light: {
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.4)",
    guideFill: "rgba(9, 9, 11, 0.08)",
    badgeBg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-on-primary"]!,
    markSrc: "/logo.svg",
  },
  stage: {
    bg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-bg-stage"]!,
    fg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-muted"]!,
    ring: "rgba(9, 9, 11, 0.08)",
    guide: "rgba(9, 9, 11, 0.4)",
    guideFill: "rgba(9, 9, 11, 0.08)",
    badgeBg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink-on-primary"]!,
    markSrc: "/logo.svg",
  },
  dark: {
    bg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-bg"]!,
    fg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink"]!,
    muted: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-muted"]!,
    ring: "rgba(255, 255, 255, 0.1)",
    guide: "rgba(255, 255, 255, 0.48)",
    guideFill: "rgba(255, 255, 255, 0.12)",
    badgeBg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-primary"]!,
    badgeFg: IDENTITY_NEUTRAL_THEME.darkVars["--tone-ink-on-primary"]!,
    markSrc: "/logo-dark.svg",
  },
  accent: {
    bg: IDENTITY_TERRACOTTA_THEME.lightVars["--tone-accent-solid"]!,
    fg: IDENTITY_TERRACOTTA_THEME.lightVars["--tone-ink-on-accent"]!,
    muted: "rgba(255, 255, 255, 0.85)",
    ring: "rgba(255, 255, 255, 0.16)",
    guide: "rgba(255, 255, 255, 0.72)",
    guideFill: "rgba(255, 255, 255, 0.2)",
    badgeBg: "#ffffff",
    badgeFg: IDENTITY_NEUTRAL_THEME.lightVars["--tone-ink"]!,
    markSrc: "/logo-mono.svg",
  },
};

function IdentityTopic({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);
  const [backdrop, setBackdrop] = React.useState<IdentityBackdrop>("light");
  const [showGuides, setShowGuides] = React.useState(false);
  const surface = BACKDROP_STYLES[backdrop];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "cornerRadius / smoothing",
      value: "7.2 / 30 · 0.60",
      note: isZh ? "Apple G² 连续超椭圆外框" : "Apple G² continuous squircle",
    },
    {
      token: "clearspace",
      value: "≥ 0.25× side",
      note: isZh ? "32px 标志四周 ≥ 8px 留白" : "≥ 8px clearspace on 32px mark",
    },
    {
      token: "lockup-gap",
      value: "0.375× side",
      note: isZh ? "标志与文字标志的视觉间距" : "Emblem-to-wordmark optical gap",
    },
    {
      token: "min-size",
      value: "16px digital · 6mm",
      note: isZh ? "导航推荐 24px 或 28px" : "24px / 28px recommended in nav",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-[13.5px] font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "背景" : "Ground"}
          </span>
          <div className="tone-no-scrollbar max-w-full overflow-x-auto">
            <ToneSegmentedControl
              ariaLabel={isZh ? "切换背景对比" : "Switch contrast ground"}
              size="sm"
              value={backdrop}
              onChange={setBackdrop}
              options={[
                { value: "light", label: isZh ? "浅色" : "Light" },
                { value: "stage", label: isZh ? "灰底" : "Stage" },
                { value: "dark", label: isZh ? "深色" : "Dark" },
                { value: "accent", label: isZh ? "强调底" : "Accent" },
              ]}
            />
          </div>
        </div>
        <ToneSwitch
          checked={showGuides}
          onCheckedChange={setShowGuides}
          label={isZh ? "留白标尺" : "Clearspace"}
        />
      </SystemControlBar>

      <SystemStageFrame id="brand-lockup" tocLabel={isZh ? "标志与留白" : "Mark & clearspace"}>
        <div className="space-y-4">
          {/* Live Header Lockup Specimen on Selected Contrast Ground */}
          <div
            style={{
              backgroundColor: surface.bg,
              color: surface.fg,
              boxShadow: `0 0 0 1px ${surface.ring}`,
            }}
            className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--tone-radius-xl)] px-5 py-6 transition-colors duration-[var(--tone-dur-control)] sm:px-6"
          >
            <div className="flex items-center">
              <div
                style={{
                  borderColor: showGuides ? surface.guide : "transparent",
                }}
                className="relative inline-flex items-center justify-center rounded-[var(--tone-radius-sm)] border border-dashed p-1.5 transition-[border-color]"
              >
                {showGuides ? (
                  <span
                    style={{ backgroundColor: surface.badgeBg, color: surface.badgeFg }}
                    className="tone-tabular absolute -top-5 left-1/2 -translate-x-1/2 rounded-[4px] px-1.5 py-0.5 text-[12px] leading-none font-medium"
                  >
                    0.25×
                  </span>
                ) : null}
                <img
                  src={surface.markSrc}
                  alt={isZh ? "Tone UI 标志" : "Tone UI emblem"}
                  className="h-7 w-7 shrink-0"
                />
              </div>

              {/* 0.375x Lockup Gap Visualizer (constant width for zero horizontal shift) */}
              <span
                aria-hidden="true"
                style={
                  showGuides ? { backgroundColor: surface.guideFill, color: surface.fg } : undefined
                }
                className="inline-flex h-6 w-[11px] items-center justify-center rounded-[2px] text-[12px] transition-colors"
                title="0.375×"
              >
                {showGuides ? "·" : ""}
              </span>

              <span className="text-[17px] leading-none font-semibold tracking-[-0.02em] select-none">
                {TONE_BRAND_HOUSE.systemName}
              </span>
            </div>

            <div
              style={{ color: surface.muted }}
              className="flex items-center gap-5 text-[14px] font-medium"
            >
              <span>{isZh ? "组件" : "Components"}</span>
              <span style={{ color: surface.fg }}>{isZh ? "系统" : "System"}</span>
            </div>
          </div>

          {/* Unified 4-Card Downloadable Brand Kit */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BRAND_KIT_ASSETS.map((asset) => (
              <a
                key={asset.id}
                href={asset.file}
                download
                aria-label={
                  isZh
                    ? `下载${asset.labelZh}（${asset.format}）`
                    : `Download ${asset.labelEn} (${asset.format})`
                }
                style={{
                  backgroundColor: asset.bg,
                  color: asset.fg,
                  boxShadow: `0 0 0 1px ${asset.ring}`,
                }}
                className="tone-focus tone-pressable tone-press-card group flex min-w-0 flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] p-4 transition-transform"
              >
                <div className="flex items-center justify-center pt-3 pb-1">
                  <div
                    style={{ borderColor: showGuides ? asset.guide : "transparent" }}
                    className="inline-flex items-center justify-center rounded-[var(--tone-radius-md)] border border-dashed p-3 transition-[border-color]"
                  >
                    <img src={asset.file} alt="" className="size-12 shrink-0 object-contain" />
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-medium">
                      {isZh ? asset.labelZh : asset.labelEn}
                    </div>
                    <div
                      style={{ color: asset.muted }}
                      className="tone-tabular truncate text-[12.5px]"
                    >
                      {asset.format}
                    </div>
                  </div>
                  <Download
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    style={{ color: asset.muted }}
                    className="mb-0.5 shrink-0 transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-y-0.5"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Min-Size Ladder: 16 / 24 / 32 / 48px */}
          <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] px-5 py-5 shadow-[var(--tone-shadow-xs)]">
            <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-4">
              {[
                { px: 16, tagZh: "最小图标", tagEn: "Minimum", variant: "surface" as const },
                { px: 24, tagZh: "导航栏", tagEn: "Navigation", variant: "surface" as const },
                { px: 32, tagZh: "页头", tagEn: "Header", variant: "surface" as const },
                { px: 48, tagZh: "展示", tagEn: "Display", variant: "mono" as const },
              ].map((item) => (
                <div key={item.px} className="flex flex-col items-center gap-2.5">
                  <div
                    style={{ width: item.px, height: item.px }}
                    className="flex items-center justify-center"
                  >
                    <ToneMark className="h-full w-full" variant={item.variant} />
                  </div>
                  <div className="text-center">
                    <div className="tone-tabular text-[14px] font-medium text-[var(--tone-ink)]">
                      {item.px}px
                    </div>
                    <div className="text-[13px] text-[var(--tone-ink-muted)]">
                      {isZh ? item.tagZh : item.tagEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 03 · Graphics & Images (辅助图形与影像)
 * ========================================================================== */

type GridMode = "none" | "optical" | "precision";

const EMPTY_VARIANT_OPTIONS: readonly {
  value: ToneEmptyIllustrationVariant;
  zh: string;
  en: string;
  titleZh: string;
  titleEn: string;
  ctaZh: string;
  ctaEn: string;
  doneZh: string;
  doneEn: string;
}[] = [
  {
    value: "empty",
    zh: "空白",
    en: "Empty",
    titleZh: "暂无归档快照",
    titleEn: "No snapshots yet",
    ctaZh: "创建快照",
    ctaEn: "Create snapshot",
    doneZh: "已创建新快照",
    doneEn: "Snapshot created",
  },
  {
    value: "search",
    zh: "搜索",
    en: "Search",
    titleZh: "没有找到相关内容",
    titleEn: "No matches yet",
    ctaZh: "重置筛选",
    ctaEn: "Reset filter",
    doneZh: "已重置筛选条件",
    doneEn: "Filters cleared",
  },
  {
    value: "inbox",
    zh: "收件箱",
    en: "Inbox",
    titleZh: "没有待处理事项",
    titleEn: "Nothing to review",
    ctaZh: "查看归档",
    ctaEn: "View archive",
    doneZh: "已打开归档列表",
    doneEn: "Archive opened",
  },
  {
    value: "offline",
    zh: "离线",
    en: "Offline",
    titleZh: "当前离线",
    titleEn: "You are offline",
    ctaZh: "重新连接",
    ctaEn: "Retry connection",
    doneZh: "正在重新连接…",
    doneEn: "Reconnecting…",
  },
];

function GraphicsTopic({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);
  const { mode } = useGallery();
  const [gridMode, setGridMode] = React.useState<GridMode>("optical");
  const [shadowBorder, setShadowBorder] = React.useState(true);
  const [darkBackdrop, setDarkBackdrop] = React.useState(() => mode === "dark");
  const [reticle, setReticle] = React.useState(true);
  const [emptyVariant, setEmptyVariant] = React.useState<ToneEmptyIllustrationVariant>("empty");
  const [emptyActionNote, setEmptyActionNote] = React.useState<string | null>(null);

  React.useEffect(() => {
    setDarkBackdrop(mode === "dark");
  }, [mode]);

  const activeEmpty =
    EMPTY_VARIANT_OPTIONS.find((item) => item.value === emptyVariant) ?? EMPTY_VARIANT_OPTIONS[0]!;

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-shadow-border",
      value: "0 0 0 1px rgba(9,9,11,.065)",
      note: isZh ? "浅色底上给截图加描边，防止与画布融在一起" : "Light screenshot edge outline",
    },
    {
      token: ".tone-optical-grid",
      value: "40px · radial mask",
      note: isZh ? "40px 淡网格，向外渐隐" : "40px radial-faded display grid",
    },
    {
      token: ".tone-precision-grid",
      value: "24px · 5% hairline",
      note: isZh ? "24px 排版对齐细网格" : "24px technical drafting grid",
    },
    {
      token: ".tone-crosshair-corners",
      value: "7px corner reticles",
      note: isZh ? "四角对准标记" : "Corner registration marks",
    },
    {
      token: "filter (dark media)",
      value: "brightness(0.94)",
      note: isZh ? "深色模式下柔和压暗高亮配图" : "Dark-mode image luminance calibration",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "选择背景网格" : "Select backdrop grid"}
            size="sm"
            value={gridMode}
            onChange={setGridMode}
            options={[
              { value: "none", label: isZh ? "无网格" : "None" },
              { value: "optical", label: isZh ? "淡网格" : "Soft grid" },
              { value: "precision", label: isZh ? "细网格" : "Fine grid" },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3.5">
          <ToneSwitch
            checked={shadowBorder}
            onCheckedChange={setShadowBorder}
            label={isZh ? "边缘描边" : "Edge outline"}
          />
          <ToneSwitch
            checked={darkBackdrop}
            onCheckedChange={setDarkBackdrop}
            label={isZh ? "暗底压暗" : "Dark dim"}
          />
          <ToneSwitch
            checked={reticle}
            onCheckedChange={setReticle}
            label={isZh ? "四角标记" : "Corner marks"}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="graphics-framing"
        tocLabel={isZh ? "截图框架与空态" : "Screenshot frame & empty state"}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Product Screenshot Frame on Configurable Grid & Reticle Stage */}
          {/* tone-compliance-ignore:start */}
          <div
            data-tone-mode={darkBackdrop ? "dark" : "light"}
            className={[
              "relative flex min-w-0 flex-col justify-between gap-4 overflow-hidden rounded-[var(--tone-radius-xl)] p-5 shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-control)] lg:col-span-7",
              darkBackdrop ? "bg-[#0a0a0b]" : "bg-[#fafafa]",
              gridMode === "precision" ? "tone-precision-grid" : "",
              reticle ? "tone-crosshair-corners" : "",
            ].join(" ")}
          >
            {gridMode === "optical" ? (
              <div aria-hidden="true" className="tone-optical-grid absolute inset-0" />
            ) : null}

            {/* Simulated High-Key Product Screenshot Card */}
            <div
              style={{
                boxShadow: shadowBorder
                  ? darkBackdrop
                    ? "0 0 0 1px rgba(255, 255, 255, 0.14), 0 10px 28px -8px rgba(0,0,0,0.55)"
                    : "0 0 0 1px rgba(9, 9, 11, 0.08), 0 4px 12px -4px rgba(9, 9, 11, 0.07)"
                  : "none",
                filter: darkBackdrop ? "brightness(0.94)" : "none",
              }}
              className="relative z-10 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[#ffffff] text-[#09090b] transition-[box-shadow,filter] duration-[var(--tone-dur-surface)]"
            >
              {/* Mock Window Header */}
              <div className="flex items-center justify-between border-b border-[#e8e8eb] bg-[#fafafa] px-3.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#d4d4d8]" />
                  <span className="size-2 rounded-full bg-[#d4d4d8]" />
                  <span className="size-2 rounded-full bg-[#d4d4d8]" />
                </div>
                <span className="text-[12.5px] text-[#505056]">tonenote.app/workspace</span>
                <span className="size-2 rounded-full bg-[#bc5215]" />
              </div>

              {/* Mock White-Canvas App Screenshot Interior */}
              <div className="grid grid-cols-12 gap-3 p-3.5">
                <div className="col-span-4 space-y-1.5 rounded-[var(--tone-radius-sm)] bg-[#fafafa] p-2">
                  <div className="h-2 w-12 rounded-full bg-[#09090b]/80" />
                  <div className="h-1.5 w-full rounded-full bg-[#e4e4e7]" />
                  <div className="h-1.5 w-3/4 rounded-full bg-[#bc5215]/30" />
                  <div className="h-1.5 w-4/5 rounded-full bg-[#e4e4e7]" />
                </div>
                <div className="col-span-8 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="h-2.5 w-24 rounded-full bg-[#09090b]" />
                    <div className="h-4 w-12 rounded-[4px] bg-[#09090b]" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-[6px] bg-[#fafafa] p-2">
                      <div className="text-[12.5px] text-[#505056]">{isZh ? "文档" : "Docs"}</div>
                      <div className="tone-tabular text-[15px] font-semibold text-[#09090b]">
                        12
                      </div>
                    </div>
                    <div className="rounded-[6px] bg-[#fafafa] p-2">
                      <div className="text-[12.5px] text-[#505056]">{isZh ? "已完成" : "Done"}</div>
                      <div className="tone-tabular text-[15px] font-semibold text-[#1a7e64]">
                        86%
                      </div>
                    </div>
                    <div className="rounded-[6px] bg-[#fafafa] p-2">
                      <div className="text-[12.5px] text-[#505056]">
                        {isZh ? "本周" : "This week"}
                      </div>
                      <div className="tone-tabular text-[15px] font-semibold text-[#09090b]">
                        +3
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* tone-compliance-ignore:end */}

          {/* Right: Monochrome Geometric Empty-State Illustration Card */}
          <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
            <ToneEmptyState
              compact
              illustration={emptyVariant}
              title={isZh ? activeEmpty.titleZh : activeEmpty.titleEn}
              description={emptyActionNote ?? undefined}
              action={
                <ToneButton
                  variant="primary"
                  size="xs"
                  onClick={() => setEmptyActionNote(isZh ? activeEmpty.doneZh : activeEmpty.doneEn)}
                >
                  {isZh ? activeEmpty.ctaZh : activeEmpty.ctaEn}
                </ToneButton>
              }
            />

            <div className="grid grid-cols-4 gap-1.5">
              {EMPTY_VARIANT_OPTIONS.map((option) => {
                const active = emptyVariant === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setEmptyVariant(option.value);
                      setEmptyActionNote(null);
                    }}
                    className={[
                      "tone-focus flex cursor-pointer flex-col items-center gap-1 rounded-[var(--tone-radius-md)] border px-2 py-2 text-[13px] font-medium transition-colors",
                      active
                        ? "border-[var(--tone-border-control)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                        : "border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <ToneEmptyIllustration variant={option.value} className="h-7 w-10" />
                    <span className="truncate">{isZh ? option.zh : option.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 04 · Craft Standards (品质基准 · 10 项精选标准) — Positive-Only Gold Specimens
 * ========================================================================== */

type CraftCategory = "all" | "visual" | "type" | "interaction";

interface CraftBenchmarkCardProps {
  index: number;
  titleZh: string;
  titleEn: string;
  category: Exclude<CraftCategory, "all">;
  specBadge: string;
  specimen: React.ReactNode;
  action?: React.ReactNode;
  spanFull?: boolean;
  locale: Locale;
}

function CraftBenchmarkCard({
  titleZh,
  titleEn,
  specBadge,
  specimen,
  action,
  spanFull = false,
  locale,
}: CraftBenchmarkCardProps) {
  const isZh = isChineseLocale(locale);
  return (
    <div
      className={[
        "flex min-w-0 flex-col justify-between gap-3.5 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4.5 shadow-[var(--tone-shadow-xs)]",
        spanFull ? "md:col-span-2" : "",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
        <span className="min-w-0 text-[14.5px] font-semibold text-[var(--tone-ink)]">
          {isZh ? titleZh : titleEn}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[12px] font-medium text-[var(--tone-ink-muted)]">
            {specBadge}
          </span>
          {action}
        </div>
      </div>

      <div className="flex min-h-[84px] min-w-0 items-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-4 py-3.5">
        <div className="w-full min-w-0">{specimen}</div>
      </div>
    </div>
  );
}

function RedlinesTopic({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);
  const [category, setCategory] = React.useState<CraftCategory>("all");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [motionMoved, setMotionMoved] = React.useState(false);
  const [focusPreview, setFocusPreview] = React.useState(true);
  const [copyFeedback, setCopyFeedback] = React.useState<string | null>(null);
  const loadingTimerRef = React.useRef<number | null>(null);

  const triggerLoading = React.useCallback(() => {
    setLoadingDemo(true);
    if (loadingTimerRef.current !== null) window.clearTimeout(loadingTimerRef.current);
    loadingTimerRef.current = window.setTimeout(() => setLoadingDemo(false), 1200);
  }, []);

  React.useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) window.clearTimeout(loadingTimerRef.current);
    };
  }, []);

  const cards: readonly Omit<CraftBenchmarkCardProps, "spanFull">[] = [
    // 01. 90 / 9 / 1 Color Restraint
    {
      index: 1,
      category: "visual",
      titleZh: "90 / 9 / 1 色彩分配",
      titleEn: "90 / 9 / 1 color balance",
      specBadge: "90 · 9 · 1",
      locale,
      specimen: (
        <div className="space-y-3">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-surface)] ring-1 ring-[var(--tone-border-subtle)]">
            <span className="h-full w-[90%] bg-[var(--tone-bg-surface)]" />
            <span className="h-full w-[9%] bg-[var(--tone-primary)]" />
            <span className="h-full w-[1%] min-w-[6px] bg-[var(--tone-accent)]" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <ToneButton
              variant="primary"
              size="xs"
              onClick={() => setCopyFeedback(isZh ? "已触发主操作" : "Primary action")}
            >
              {isZh ? "发布版本" : "Ship release"}
            </ToneButton>
            <span className="tone-tabular inline-flex items-center gap-1.5 text-[13px] text-[var(--tone-ink-secondary)]">
              <span className="size-2 rounded-full bg-[var(--tone-accent)]" />
              <span>{isZh ? "单一视觉焦点" : "Single focal accent"}</span>
            </span>
          </div>
        </div>
      ),
    },

    // 02. Concentric Corner Math
    {
      index: 2,
      category: "visual",
      titleZh: "同心圆角几何",
      titleEn: "Concentric corner math",
      specBadge: "16 − 6 = 10px",
      locale,
      specimen: (
        <div className="rounded-[16px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]/55 p-[6px]">
          <div className="flex h-10 items-center justify-between rounded-[10px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 shadow-[var(--tone-shadow-xs)]">
            <span className="text-[13.5px] font-medium text-[var(--tone-ink)]">
              {isZh ? "外 16px · 内 10px" : "Outer 16px · Inner 10px"}
            </span>
            <span className="tone-tabular text-[12px] text-[var(--tone-ink-muted)]">pad 6px</span>
          </div>
        </div>
      ),
    },

    // 03. Solid Layout + Floating Glass Boundary
    {
      index: 3,
      category: "visual",
      titleZh: "实色布局与浮层玻璃",
      titleEn: "Solid layout & overlay glass",
      specBadge: "Opaque · Overlay",
      locale,
      specimen: (
        <div className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 shadow-[var(--tone-shadow-xs)]">
          <div className="min-w-0">
            <div className="truncate text-[13.5px] font-medium text-[var(--tone-ink)]">
              {isZh ? "实色工作区面板" : "Opaque workspace panel"}
            </div>
            <div className="truncate text-[12.5px] text-[var(--tone-ink-muted)]">
              --tone-bg-surface
            </div>
          </div>
          <ToneGlass
            tier="floating"
            rounded="md"
            className="shrink-0 px-2.5 py-1 text-[12.5px] font-medium text-[var(--tone-ink)]"
          >
            {isZh ? "浮层玻璃" : "Overlay glass"}
          </ToneGlass>
        </div>
      ),
    },

    // 04. Three-Tier Weight Hierarchy (400 / 500 / 600)
    {
      index: 4,
      category: "type",
      titleZh: "三档字重清晰分层",
      titleEn: "Three-tier weight hierarchy",
      specBadge: "400 · 500 · 600",
      locale,
      specimen: (
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 space-y-0.5">
            <div className="truncate text-[15px] font-semibold text-[var(--tone-ink)]">
              {isZh ? "工作区偏好设置" : "Workspace preferences"}
            </div>
            <div className="truncate text-[13.5px] font-normal text-[var(--tone-ink-secondary)]">
              {isZh ? "正文轻盈克制，层级自然清晰" : "Crisp optical weight without bloat"}
            </div>
          </div>
          <ToneBadge tone="neutral" className="shrink-0">
            500
          </ToneBadge>
        </div>
      ),
    },

    // 05. Tabular Numbers & True Minus
    {
      index: 5,
      category: "type",
      titleZh: "等宽数字与标准负号",
      titleEn: "Tabular figures & true minus",
      specBadge: "tabular-nums",
      locale,
      specimen: (
        <div className="flex items-center justify-between gap-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 shadow-[var(--tone-shadow-xs)]">
          <div className="space-y-1 text-[13px] text-[var(--tone-ink-muted)]">
            <div>{isZh ? "云端开销" : "Cloud spend"}</div>
            <div>{isZh ? "季度营收" : "Quarterly rev"}</div>
          </div>
          <div className="tone-tabular space-y-1 border-r border-dashed border-[var(--tone-border-strong)] pr-2.5 text-right text-[14px] font-medium">
            <div className="text-[var(--tone-ink)]">
              {formatToneNumber(-1180.5, { locale, currency: isZh ? "CNY" : "USD" })}
            </div>
            <div className="text-[var(--tone-ink)]">
              {formatToneNumber(8880.0, { locale, currency: isZh ? "CNY" : "USD" })}
            </div>
          </div>
        </div>
      ),
    },

    // 06. Width-Locked Loading Button
    {
      index: 6,
      category: "interaction",
      titleZh: "加载时按钮锁定宽度",
      titleEn: "Width-locked button loading",
      specBadge: "0px shift",
      locale,
      action: (
        <button
          type="button"
          aria-label={isZh ? "演示宽度锁定加载" : "Replay width-locked loading"}
          onClick={triggerLoading}
          className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
        >
          <Play className="size-3" />
        </button>
      ),
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-5 w-px bg-[var(--tone-border-strong)]" />
            <ToneButton size="sm" variant="primary" loading={loadingDemo} onClick={triggerLoading}>
              {isZh ? "保存变更" : "Save changes"}
            </ToneButton>
            <span aria-hidden="true" className="h-5 w-px bg-[var(--tone-border-strong)]" />
          </div>
          <span className="text-[13px] text-[var(--tone-ink-muted)]">
            {loadingDemo
              ? isZh
                ? "宽度恒定不抖动"
                : "Width stays locked"
              : isZh
                ? "点击体验"
                : "Click to test"}
          </span>
        </div>
      ),
    },

    // 07. Action-Specific Microcopy
    {
      index: 7,
      category: "type",
      titleZh: "动词与对象明确清晰",
      titleEn: "Concrete verb + object copy",
      specBadge: "Verb + Object",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <ToneButton
              size="xs"
              variant="primary"
              onClick={() => setCopyFeedback(isZh ? "已保存密钥配置" : "Key settings saved")}
            >
              {isZh ? "保存密钥" : "Save key"}
            </ToneButton>
            <ToneButton
              size="xs"
              variant="destructive"
              onClick={() => setCopyFeedback(isZh ? "待确认删除密钥" : "Confirm key deletion")}
            >
              {isZh ? "删除密钥" : "Delete key"}
            </ToneButton>
          </div>
          <span className="truncate text-[13px] text-[var(--tone-ink-muted)]">
            {copyFeedback ?? (isZh ? "访问密钥" : "API Keys")}
          </span>
        </div>
      ),
    },

    // 08. Double-Ring Keyboard Focus
    {
      index: 8,
      category: "interaction",
      titleZh: "双环键盘焦点",
      titleEn: "Double-ring focus",
      specBadge: ":focus-visible",
      locale,
      specimen: (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setFocusPreview((v) => !v)}
            style={focusPreview ? { boxShadow: "var(--tone-shadow-focus)" } : undefined}
            className="tone-focus inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 text-[13.5px] font-medium text-[var(--tone-ink)] transition-shadow duration-[var(--tone-dur-micro)]"
          >
            {isZh ? "键盘焦点环" : "Keyboard focus"}
          </button>
          <span className="tone-tabular text-[13px] text-[var(--tone-ink-muted)]">
            {isZh ? "2px 间隙 + 4px 焦点环" : "2px gap + 4px ring"}
          </span>
        </div>
      ),
    },

    // 09. Crisp <=250ms Motion
    {
      index: 9,
      category: "interaction",
      titleZh: "迅捷阻尼动效",
      titleEn: "Crisp ≤250ms motion",
      specBadge: "160ms / 110ms",
      locale,
      action: (
        <button
          type="button"
          aria-label={isZh ? "播放动效" : "Play motion"}
          onClick={() => setMotionMoved((v) => !v)}
          className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
        >
          <Play className="size-3" />
        </button>
      ),
      specimen: (
        <div className="flex items-center justify-between gap-3">
          <ToneSegmentedControl<"enter" | "exit">
            ariaLabel={isZh ? "切换动效相位" : "Toggle motion phase"}
            size="sm"
            fullWidth
            value={motionMoved ? "exit" : "enter"}
            onChange={(next) => setMotionMoved(next === "exit")}
            options={[
              { value: "enter", label: isZh ? "160ms 进入" : "160ms enter" },
              { value: "exit", label: isZh ? "110ms 退出" : "110ms exit" },
            ]}
          />
        </div>
      ),
    },

    // 10. Pure Obsidian Dark Elevation + 1px Specular Top Rim
    {
      index: 10,
      category: "visual",
      titleZh: "纯黑与 1px 顶高光",
      titleEn: "Obsidian & 1px rim",
      specBadge: "#0a0a0b → #171719",
      locale,
      specimen: (
        /* tone-compliance-ignore:start */
        <div className="rounded-[var(--tone-radius-md)] bg-[#0a0a0b] p-2.5">
          <div
            style={{
              boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)",
            }}
            className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] border border-[#262629] bg-[#171719] px-3.5 py-2.5"
          >
            <span className="truncate text-[13.5px] font-medium text-[#fafafa]">
              {isZh ? "纯黑浮层表面" : "Pure obsidian surface"}
            </span>
            <span className="tone-tabular shrink-0 text-[12px] text-[#b4b4ba]">1px rim</span>
          </div>
        </div>
        /* tone-compliance-ignore:end */
      ),
    },
  ];

  const visibleCards =
    category === "all" ? cards : cards.filter((card) => card.category === category);

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-radius-concentric",
      value: "max(R_out − pad, 2px)",
      note: isZh ? "嵌套容器同心圆角" : "Concentric nested corner math",
    },
    {
      token: "--tone-shadow-focus",
      value: "2px bg + 4px accent",
      note: isZh ? "双层键盘焦点环" : "Double-ring keyboard focus halo",
    },
    {
      token: "--tone-dur-control",
      value: "160ms / Exit 110ms",
      note: isZh ? "常规控件动效上限 ≤250ms" : "Standard motion cap ≤250ms",
    },
    {
      token: "--tone-specular-top",
      value: "inset 0 1px 0 rgba(255, 255, 255, 0.055)",
      note: isZh ? "暗色模式 1px 顶高光" : "Dark-mode 1px top catchlight",
    },
  ];

  const hasMotionCards = category === "all" || category === "interaction";

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "筛选分类" : "Filter by category"}
            size="sm"
            value={category}
            onChange={setCategory}
            options={[
              { value: "all", label: isZh ? "全部" : "All" },
              { value: "visual", label: isZh ? "视觉" : "Visual" },
              { value: "type", label: isZh ? "排版与文案" : "Type & Copy" },
              { value: "interaction", label: isZh ? "交互" : "Interaction" },
            ]}
          />
        </div>
        {hasMotionCards ? (
          <ToneButton
            variant="secondary"
            size="xs"
            onClick={() => {
              triggerLoading();
              setMotionMoved((v) => !v);
            }}
          >
            <Play className="size-3" />
            <span>{isZh ? "演示交互" : "Play motion"}</span>
          </ToneButton>
        ) : null}
      </SystemControlBar>

      <SystemStageFrame
        id="craft-benchmarks"
        tocLabel={isZh ? "十项品质基准" : "Ten craft benchmarks"}
      >
        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCards.map((card, idx) => (
            <CraftBenchmarkCard
              key={card.index}
              {...card}
              spanFull={visibleCards.length % 2 === 1 && idx === visibleCards.length - 1}
            />
          ))}
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Router
 * ========================================================================== */

export function BrandGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement | null {
  switch (slug) {
    case "principles":
      return <PrinciplesTopic locale={locale} />;
    case "identity":
      return <IdentityTopic locale={locale} />;
    case "graphics":
      return <GraphicsTopic locale={locale} />;
    case "redlines":
      return <RedlinesTopic locale={locale} />;
    default:
      return null;
  }
}
