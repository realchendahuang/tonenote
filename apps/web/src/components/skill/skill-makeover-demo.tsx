import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
} from "@registry/systems/brands/tone/modules/ui/card";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import type { Locale } from "@tonenote/core";
import { AlertTriangle, ArrowUpRight, Check, Download, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import { isChineseLocale } from "@/lib/i18n";

export type MakeoverMode = "raw" | "critique" | "polished";

interface CritiquePin {
  readonly id: number;
  readonly habitZh: string;
  readonly habitEn: string;
  readonly issueZh: string;
  readonly issueEn: string;
  readonly costZh: string;
  readonly costEn: string;
  readonly fixZh: string;
  readonly fixEn: string;
}

const CRITIQUE_PINS: readonly CritiquePin[] = [
  {
    id: 1,
    habitZh: "零冗余文案",
    habitEn: "Zero Filler Copy",
    issueZh: "编号眉标 + 凑字数副标题",
    issueEn: "Numbered eyebrow + filler subtitle",
    costZh: "浪费首屏高度，用户每次打开都要多扫两行废话",
    costEn: "Burns above-the-fold space with copy nobody reads",
    fixZh: "删掉装饰编号与说明句，保留一句直白标题",
    fixEn: "Delete the prefix and helper sentence; keep one plain title",
  },
  {
    id: 2,
    habitZh: "真实与主权",
    habitEn: "Real Craft",
    issueZh: "凑整假数据（1,000 / +10% / 2h ago）与空洞宣传标签",
    issueEn: "Round dummy figures (1,000 / +10% / 2h ago) & hype tag",
    costZh: "一眼模板感，上线前还容易漏掉文字截断问题",
    costEn: "Looks like a generic draft and hides real truncation bugs",
    fixZh: "去掉宣传标签，换真实量级数值与简洁同步状态",
    fixEn: "Drop the decorative tag; show real figures and sync status",
  },
  {
    id: 3,
    habitZh: "留白分层",
    habitEn: "Space Over Chrome",
    issueZh: "大卡片套小卡片，边框套边框",
    issueEn: "Bordered cards nested inside another bordered card",
    costZh: "线条挤成一团，扫一眼分不清哪里是重点",
    costEn: "Box clutter blurs visual grouping and slows scanning",
    fixZh: "拆掉内层套框，改用留白与一条细分割线拉开分组",
    fixEn: "Remove inner boxes; separate metrics with space and a hairline",
  },
  {
    id: 4,
    habitZh: "单一焦点",
    habitEn: "Single Focus",
    issueZh: "按钮长相抢戏，文案写着模糊的「提交」",
    issueEn: "Competing buttons with vague 'Submit' copy",
    costZh: "用户看不清主动作，也不知道点下去会发生什么",
    costEn: "Creates hesitation and hides what clicking will actually do",
    fixZh: "只留 1 个高对比主按钮并写明具体动词（导出月报）",
    fixEn: "Keep one clear primary CTA with a concrete verb; demote secondary",
  },
];

export interface SkillMakeoverDemoProps {
  locale: Locale;
  mode: MakeoverMode;
  onModeChange: (next: MakeoverMode) => void;
}

export function SkillMakeoverDemo({ locale, mode, onModeChange }: SkillMakeoverDemoProps) {
  const isZh = isChineseLocale(locale);
  const [activePin, setActivePin] = React.useState<number>(1);
  const currentPin = CRITIQUE_PINS.find((p) => p.id === activePin) ?? CRITIQUE_PINS[0]!;

  const modeOptions: Array<{ value: MakeoverMode; label: string }> = [
    { value: "raw", label: isZh ? "1 问题原稿" : "1 Raw draft" },
    { value: "critique", label: isZh ? "2 挑刺诊断" : "2 Critique" },
    { value: "polished", label: isZh ? "3 改好之后" : "3 Polished" },
  ];

  const isRawOrCritique = mode === "raw" || mode === "critique";

  return (
    <ToneCard className="w-full min-w-0">
      <ToneCardHeader className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <ToneCardTitle className="text-[15px] font-medium whitespace-nowrap text-[var(--tone-ink)]">
          {isZh ? "同一张卡片，点一下看区别" : "Same card — switch to compare"}
        </ToneCardTitle>
        <ToneSegmentedControl<MakeoverMode>
          ariaLabel={isZh ? "切换界面对比阶段" : "Switch comparison stage"}
          size="sm"
          value={mode}
          onChange={onModeChange}
          options={modeOptions}
        />
      </ToneCardHeader>

      <ToneCardContent className="pt-2">
        {isRawOrCritique ? (
          <div className="space-y-4">
            {/* Intentionally cluttered raw draft — rendered strictly with Tone neutral tokens (zero neon/purple slop) */}
            <div className="rounded-[var(--tone-radius-md)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-3.5 sm:p-4">
              <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[12px] tracking-[0.06em] text-[var(--tone-ink-muted)]">
                        {isZh ? "01 · 运营概览面板" : "01 · OVERVIEW PANEL"}
                      </span>
                      {mode === "critique" ? (
                        <button
                          type="button"
                          onClick={() => setActivePin(1)}
                          aria-label={isZh ? "查看问题 1" : "Inspect issue 1"}
                          aria-pressed={activePin === 1}
                          className={`tone-focus inline-flex size-6 cursor-pointer items-center justify-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-[var(--tone-dur-micro)] ${
                            activePin === 1
                              ? "bg-[var(--tone-danger)] text-[var(--tone-ink-on-accent)]"
                              : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          }`}
                        >
                          1
                        </button>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[17px] font-semibold text-[var(--tone-ink)]">
                      {isZh ? "DemoCo 能源控制台" : "DemoCo Energy Dashboard"}
                    </div>
                    <div className="mt-1 text-[13px] text-[var(--tone-ink-muted)]">
                      {isZh
                        ? "在这里查看并管理您的实时统计数据与关键运营指标"
                        : "Manage your workspace metrics and monitor activity here"}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <ToneBadge tone="neutral">{isZh ? "智能驱动" : "AI Powered"}</ToneBadge>
                    {mode === "critique" ? (
                      <button
                        type="button"
                        onClick={() => setActivePin(2)}
                        aria-label={isZh ? "查看问题 2" : "Inspect issue 2"}
                        aria-pressed={activePin === 2}
                        className={`tone-focus inline-flex size-6 cursor-pointer items-center justify-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-[var(--tone-dur-micro)] ${
                          activePin === 2
                            ? "bg-[var(--tone-danger)] text-[var(--tone-ink-on-accent)]"
                            : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        }`}
                      >
                        2
                      </button>
                    ) : null}
                  </div>
                </div>

                {/* Nested inner boxes */}
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] text-[var(--tone-ink-muted)]">
                        {isZh ? "总发电量" : "Total Output"}
                      </span>
                      {mode === "critique" ? (
                        <button
                          type="button"
                          onClick={() => setActivePin(3)}
                          aria-label={isZh ? "查看问题 3" : "Inspect issue 3"}
                          aria-pressed={activePin === 3}
                          className={`tone-focus inline-flex size-6 cursor-pointer items-center justify-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-[var(--tone-dur-micro)] ${
                            activePin === 3
                              ? "bg-[var(--tone-danger)] text-[var(--tone-ink-on-accent)]"
                              : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          }`}
                        >
                          3
                        </button>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[20px] font-semibold text-[var(--tone-ink)]">
                      1,000 kWh
                    </div>
                    <div className="mt-1 text-[12px] text-[var(--tone-ink-muted)]">
                      +10% · 2h ago
                    </div>
                  </div>

                  <div className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] p-3">
                    <span className="text-[12px] text-[var(--tone-ink-muted)]">
                      {isZh ? "活跃节点" : "Active Nodes"}
                    </span>
                    <div className="mt-1 text-[20px] font-semibold text-[var(--tone-ink)]">500</div>
                    <div className="mt-1 text-[12px] text-[var(--tone-ink-muted)]">
                      +10% · 2h ago
                    </div>
                  </div>
                </div>

                {/* Vague buttons */}
                <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                  <ToneButton variant="secondary" size="sm">
                    {isZh ? "了解更多" : "Learn more"}
                  </ToneButton>
                  <ToneButton variant="secondary" size="sm">
                    {isZh ? "提交" : "Submit"}
                  </ToneButton>
                  {mode === "critique" ? (
                    <button
                      type="button"
                      onClick={() => setActivePin(4)}
                      aria-label={isZh ? "查看问题 4" : "Inspect issue 4"}
                      aria-pressed={activePin === 4}
                      className={`tone-focus inline-flex size-6 cursor-pointer items-center justify-center rounded-full font-mono text-[12px] font-semibold transition-colors duration-[var(--tone-dur-micro)] ${
                        activePin === 4
                          ? "bg-[var(--tone-danger)] text-[var(--tone-ink-on-accent)]"
                          : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      }`}
                    >
                      4
                    </button>
                  ) : null}
                </div>
              </div>
            </div>

            {mode === "critique" ? (
              <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {CRITIQUE_PINS.map((pin) => {
                      const active = pin.id === activePin;
                      return (
                        <ToneButton
                          key={pin.id}
                          variant={active ? "primary" : "secondary"}
                          size="sm"
                          onClick={() => setActivePin(pin.id)}
                          aria-pressed={active}
                        >
                          <span className="font-mono">#{pin.id}</span>
                          <span>{isZh ? pin.habitZh : pin.habitEn}</span>
                        </ToneButton>
                      );
                    })}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--tone-danger-ink)]">
                    <AlertTriangle className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{isZh ? "查出 4 处问题" : "4 issues flagged"}</span>
                  </span>
                </div>

                <div className="mt-3.5 space-y-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[14px] leading-[1.55]">
                  <div className="font-medium text-[var(--tone-ink)]">
                    {isZh ? currentPin.issueZh : currentPin.issueEn}
                  </div>
                  <div className="text-[var(--tone-ink-secondary)]">
                    <span className="font-medium text-[var(--tone-ink)]">
                      {isZh ? "用户代价：" : "Cost to user: "}
                    </span>
                    {isZh ? currentPin.costZh : currentPin.costEn}
                  </div>
                  <div className="text-[var(--tone-ink-secondary)]">
                    <span className="font-medium text-[var(--tone-ink)]">
                      {isZh ? "怎么改：" : "How to fix: "}
                    </span>
                    {isZh ? currentPin.fixZh : currentPin.fixEn}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 text-[14px] text-[var(--tone-ink-secondary)]">
                <span>
                  {isZh
                    ? "是不是很像 AI 随手写出的初稿？切到「2 挑刺诊断」看看它会怎么指出问题。"
                    : "Looks like a typical AI first draft? Switch to Critique to inspect each issue."}
                </span>
                <ToneButton variant="secondary" size="sm" onClick={() => onModeChange("critique")}>
                  {isZh ? "运行挑刺诊断" : "Run critique"}
                </ToneButton>
              </div>
            )}
          </div>
        ) : (
          /* Clean Tone UI polished result — zero nested borders, real Alder Grid figures */
          <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-[17px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "桤木电网 · 12 月运行" : "Alder Grid · Dec Output"}
              </div>
              <ToneBadge tone="success" icon={<Check className="size-3.5" strokeWidth={1.5} />}>
                {isZh ? "刚刚同步" : "Synced just now"}
              </ToneBadge>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 border-y border-[var(--tone-border)] py-4 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-[var(--tone-border)]">
              <div className="sm:pr-5">
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "本月上网电量" : "Net generation"}
                </div>
                <div className="tone-tabular mt-1 text-[24px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  1,482 MWh
                </div>
                <div className="tone-tabular mt-1 inline-flex items-center gap-1 text-[13px] text-[var(--tone-ink-secondary)]">
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>+1.83%</span>
                </div>
              </div>

              <div className="sm:pl-5">
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "在线并网机组" : "Online inverters"}
                </div>
                <div className="tone-tabular mt-1 text-[24px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  418 / 420
                </div>
                <div className="tone-tabular mt-1 text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? "昨天 16:42 巡检" : "Checked yesterday 16:42"}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--tone-ink-muted)]">
                <SlidersHorizontal className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{isZh ? "52 项检查全部通过" : "All 52 checks passed"}</span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <ToneButton variant="secondary" size="sm">
                  {isZh ? "查看明细" : "View log"}
                </ToneButton>
                <ToneButton variant="primary" size="sm">
                  <Download className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{isZh ? "导出月报" : "Export report"}</span>
                </ToneButton>
              </div>
            </div>
          </div>
        )}
      </ToneCardContent>
    </ToneCard>
  );
}
