"use client";

import { Check } from "lucide-react";
import * as React from "react";
import { ToneBreakdownBar } from "../charts";
import { toneCn } from "../cn";
import { triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  ToneApiKeyList,
  TonePermissionMatrix,
  type ToneApiKeyItem,
  type TonePermissionMap,
} from "../patterns";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneBadge } from "../ui/badge";
import { ToneButton } from "../ui/button";
import { ToneMeter } from "../ui/meter";
import { ToneRollingNumber } from "../ui/rolling-number";
import { ToneSegmentedControl } from "../ui/segmented-control";
import { ToneTabs } from "../ui/tabs";
import { ToneTransitionPanel } from "../ui/transition-panel";

/* --- 8. ToneBillingTeamBlock (Usage Meters + Pricing + RBAC PermissionMatrix + ApiKeyList) --- */

interface BillingTierDef {
  id: "starter" | "pro" | "enterprise";
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  unit: string;
  features: ReadonlyArray<string>;
}

interface BillingComparisonRow {
  id: string;
  label: string;
  values: Record<"starter" | "pro" | "enterprise", boolean | string>;
}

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
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");
  const [selectedPlan, setSelectedPlan] = React.useState<"starter" | "pro" | "enterprise">("pro");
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

  const tiers = React.useMemo<ReadonlyArray<BillingTierDef>>(
    () => [
      {
        id: "starter",
        name: "Starter",
        monthlyPrice: 0,
        yearlyPrice: 0,
        unit: isZh ? "/月" : "/mo",
        features: isZh
          ? ["全部基础与流体组件", "100 万次月边缘请求", "社区技术支持"]
          : ["All core & fluid primitives", "1M monthly edge requests", "Community support"],
      },
      {
        id: "pro",
        name: "Pro",
        monthlyPrice: 30,
        yearlyPrice: 24,
        unit: isZh ? "/席位·月" : "/seat/mo",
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
        features: isZh
          ? ["SAML SSO 与细粒度 RBAC", "专属私有 Registry 镜像", "99.99% SLA 与设计审校"]
          : [
              "SAML SSO & fine-grained RBAC",
              "Private registry mirror",
              "99.99% SLA & design audit",
            ],
      },
    ],
    [isZh]
  );

  const comparisonRows = React.useMemo<ReadonlyArray<BillingComparisonRow>>(
    () => [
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
    ],
    [isZh]
  );

  // Reserve the single solid black primary CTA strictly for the actionable next upgrade tier
  const primaryUpgradeTierId: BillingTierDef["id"] | null =
    selectedPlan === "starter" ? "pro" : selectedPlan === "pro" ? "enterprise" : null;

  const getTierCtaLabel = (tierId: BillingTierDef["id"]): string => {
    if (tierId === selectedPlan) {
      return isZh ? "管理订阅" : "Manage Subscription";
    }
    if (tierId === "starter") {
      return isZh ? "切换免费版" : "Switch to Starter";
    }
    if (tierId === "pro") {
      return selectedPlan === "starter"
        ? isZh
          ? "升级至 Pro"
          : "Upgrade to Pro"
        : isZh
          ? "切换至 Pro"
          : "Switch to Pro";
    }
    return isZh ? "升级至 Enterprise" : "Upgrade to Enterprise";
  };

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
            ? "space-y-4"
            : "mx-auto w-full max-w-[1280px] space-y-4 px-5 py-6 sm:px-8 sm:py-7"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-3.5">
          <HeadingTag
            className={toneCn(
              "font-semibold text-[var(--tone-ink)]",
              contained
                ? "text-[length:var(--tone-text-lg)] tracking-[var(--tone-tracking-heading)]"
                : "text-[24px] leading-[var(--tone-leading-tight)] tracking-[var(--tone-tracking-display)]"
            )}
          >
            {isZh ? "团队权限与计费中心" : "Billing, RBAC & Credentials"}
          </HeadingTag>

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
            <div className="space-y-4">
              {/* Usage & Quota Strip — each metric rendered once with tabular-nums */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
                      {isZh ? "边缘请求配额" : "Edge Requests"}
                    </span>
                    <span className="tone-tabular text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)] tabular-nums">
                      74%
                    </span>
                  </div>
                  <ToneMeter
                    value={74}
                    max={100}
                    size="sm"
                    showValue={false}
                    ariaLabel={isZh ? "边缘请求配额 74%" : "Edge requests 74%"}
                  />
                  <div className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                    7.4M / 10M
                  </div>
                </div>

                <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
                      {isZh ? "模型 Token 额度" : "AI Token Pool"}
                    </span>
                    <span className="tone-tabular inline-flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-warning-ink)] tabular-nums">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-warning)]"
                      />
                      <span>86%</span>
                    </span>
                  </div>
                  <ToneMeter
                    value={86}
                    max={100}
                    size="sm"
                    tone="warning"
                    showValue={false}
                    ariaLabel={isZh ? "模型 Token 额度 86%" : "AI token pool 86%"}
                  />
                  <div className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                    43M / 50M
                  </div>
                </div>

                <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
                      {isZh ? "团队席位" : "Team Seats"}
                    </span>
                    <span className="tone-tabular text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)] tabular-nums">
                      8 / 12
                    </span>
                  </div>
                  <ToneMeter
                    value={67}
                    max={100}
                    size="sm"
                    showValue={false}
                    ariaLabel={isZh ? "团队席位 8 / 12" : "Team seats 8 of 12"}
                  />
                  <div className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                    {isZh ? "剩 4 个可用" : "4 seats open"}
                  </div>
                </div>
              </div>

              {/* Monochrome Cost Breakdown Bar — total shown once ($96.00) */}
              <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3.5">
                <ToneBreakdownBar
                  locale={activeLocale}
                  height={8}
                  title={isZh ? "本月算力账单构成" : "Current Cycle Cost Breakdown"}
                  segments={[
                    {
                      id: "compute",
                      label: isZh ? "边缘计算" : "Edge Compute",
                      value: 46,
                      colorVar: "var(--tone-ink-secondary)",
                    },
                    {
                      id: "ai",
                      label: isZh ? "AI 推理" : "AI Inference",
                      value: 32,
                      colorVar: "var(--tone-chart-2)",
                    },
                    {
                      id: "storage",
                      label: isZh ? "对象存储" : "Storage",
                      value: 18,
                      colorVar: "var(--tone-chart-3)",
                    },
                  ]}
                  valueFormatter={(v) => `$${v.toFixed(2)}`}
                />
              </div>

              {/* Billing Cycle Toggle + Pricing Tiers */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                    {isZh ? "订阅方案" : "Subscription Plans"}
                  </span>
                  <ToneSegmentedControl<"monthly" | "yearly">
                    size="sm"
                    variant="track"
                    value={billing}
                    onChange={setBilling}
                    ariaLabel={isZh ? "计费周期" : "Billing cycle"}
                    className="tone-tabular border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 tabular-nums"
                    options={[
                      { value: "monthly", label: isZh ? "按月计费" : "Monthly" },
                      {
                        value: "yearly",
                        label: (
                          <span className="tone-tabular tabular-nums">
                            {isZh ? "按年 −20%" : "Yearly −20%"}
                          </span>
                        ),
                      },
                    ]}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                  {tiers.map((tier) => {
                    const isCurrent = selectedPlan === tier.id;
                    const isPrimaryCta = primaryUpgradeTierId === tier.id;
                    const activePrice = billing === "yearly" ? tier.yearlyPrice : tier.monthlyPrice;
                    const showDiscountRef =
                      billing === "yearly" && tier.monthlyPrice > tier.yearlyPrice;

                    return (
                      <div
                        key={tier.id}
                        data-slot="card"
                        className={toneCn(
                          "tone-card flex flex-col justify-between gap-4 p-4 text-[var(--tone-ink)]",
                          isCurrent && "border-[var(--tone-border-strong)]"
                        )}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]">
                              {tier.name}
                            </span>
                            {isCurrent && (
                              <ToneBadge tone="neutral">
                                {isZh ? "当前方案" : "Current Plan"}
                              </ToneBadge>
                            )}
                          </div>

                          <div className="flex items-baseline gap-1.5">
                            <span className="tone-tabular text-[28px] leading-none font-semibold tracking-[var(--tone-tracking-display)] text-[var(--tone-ink)] tabular-nums">
                              <ToneRollingNumber value={activePrice} prefix="$" />
                            </span>
                            <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                              {tier.unit}
                            </span>
                            {showDiscountRef && (
                              <span className="tone-tabular ms-1 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums line-through">
                                ${tier.monthlyPrice}
                              </span>
                            )}
                          </div>

                          <ul className="tone-tabular space-y-1.5 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:var(--tone-text-sm)] tabular-nums">
                            {tier.features.map((feat) => (
                              <li key={feat} className="flex items-center gap-2">
                                <Check
                                  size={13}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  aria-hidden="true"
                                  className="shrink-0 text-[var(--tone-ink-muted)]"
                                />
                                <span className="tone-tabular text-[var(--tone-ink-secondary)] tabular-nums">
                                  {feat}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <ToneButton
                          variant={isPrimaryCta ? "primary" : "secondary"}
                          size="md"
                          className="w-full"
                          onClick={() => {
                            triggerToneHaptic("selection");
                            triggerToneSound("confirm");
                            if (!isCurrent) {
                              setSelectedPlan(tier.id);
                            }
                            onSelectPlan?.(tier.id, billing);
                          }}
                        >
                          {getTierCtaLabel(tier.id)}
                        </ToneButton>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Compact Feature Comparison Matrix */}
              <div data-slot="card" className="tone-card tone-scrollbar overflow-x-auto">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                      <th className="sticky start-0 z-10 min-w-[180px] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink-secondary)]">
                        {isZh ? "功能对比" : "Feature Comparison"}
                      </th>
                      {tiers.map((tier) => (
                        <th
                          key={tier.id}
                          className="min-w-[110px] px-4 py-2 text-center text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]"
                        >
                          {tier.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                    {comparisonRows.map((row) => (
                      <tr key={row.id} className="hover:bg-[var(--tone-bg-hover)]">
                        <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-2 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                          {row.label}
                        </td>
                        {tiers.map((tier) => {
                          const val = row.values[tier.id];
                          return (
                            <td
                              key={`${row.id}-${tier.id}`}
                              className="tone-tabular px-4 py-2 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)] tabular-nums"
                            >
                              {val === true ? (
                                <span
                                  aria-label={isZh ? "支持" : "Included"}
                                  className="inline-flex items-center justify-center text-[var(--tone-ink)]"
                                >
                                  <Check
                                    size={14}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                    aria-hidden="true"
                                  />
                                </span>
                              ) : val === false ? (
                                <span
                                  aria-label={isZh ? "不支持" : "Not included"}
                                  className="text-[var(--tone-ink-muted)]"
                                >
                                  —
                                </span>
                              ) : (
                                val
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
