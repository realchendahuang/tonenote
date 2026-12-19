import {
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight, Lock } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import { useLocaleCopy } from "@/lib/i18n";

const SKILL_CLI_PREFIX = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";
const NAIVE_DUMP_ITEMS = [
  { file: "packs/tone/tokens.css", kb: 175, tokens: "~46K tok", pct: 58 },
  { file: "packs/tone/DESIGN.md", kb: 81, tokens: "~21K tok", pct: 27 },
  { file: "r/tone/llms.txt", kb: 45, tokens: "~12K tok", pct: 15 },
] as const;
const NAIVE_BASELINE_KB = 301;
const POSTER_CORNER_STYLE = {
  cornerShape: "superellipse(1.75)",
} as React.CSSProperties;

type StageMode = "progressive" | "naive";
type TaskScenarioId = "build" | "align" | "review" | "micro";

interface TurnStep {
  readonly turn: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly cmd: string;
  readonly kb: number;
  readonly cap: string;
}

interface TaskScenario {
  readonly id: TaskScenarioId;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly totalTokens: string;
  readonly turns: readonly TurnStep[];
}

const TASK_SCENARIOS: readonly TaskScenario[] = [
  {
    id: "build",
    labelZh: "新建界面",
    labelEn: "Build screen",
    totalTokens: "~4.8K tok",
    turns: [
      {
        turn: "T0",
        labelZh: "触发 Skill",
        labelEn: "Skill trigger",
        cmd: "SKILL.md",
        kb: 4.4,
        cap: "<= 4.5 KB",
      },
      {
        turn: "T1",
        labelZh: "L0 路由 + 配方",
        labelEn: "L0 router + recipe",
        cmd: `${SKILL_CLI_PREFIX} start && ${SKILL_CLI_PREFIX} recipe dashboard`,
        kb: 5.6,
        cap: "1 recipe",
      },
      {
        turn: "T2",
        labelZh: "按需 4 张组件卡",
        labelEn: "4 L2 API cards",
        cmd: `${SKILL_CLI_PREFIX} api card tabs button input`,
        kb: 8.3,
        cap: "4 / 4 cap",
      },
    ],
  },
  {
    id: "align",
    labelZh: "对齐项目",
    labelEn: "Align app",
    totalTokens: "~2.7K tok",
    turns: [
      {
        turn: "T0",
        labelZh: "触发 Skill",
        labelEn: "Skill trigger",
        cmd: "SKILL.md",
        kb: 4.4,
        cap: "<= 4.5 KB",
      },
      {
        turn: "T1",
        labelZh: "L1 对齐 + 隔离",
        labelEn: "L1 align + workdir",
        cmd: `${SKILL_CLI_PREFIX} guide align workdir`,
        kb: 4.3,
        cap: "2 / 2 cap",
      },
      {
        turn: "T2",
        labelZh: "核心变量 + 扫描",
        labelEn: "Core tokens + scan",
        cmd: `${SKILL_CLI_PREFIX} tokens core && ${SKILL_CLI_PREFIX} scan src/ --write-plan`,
        kb: 1.4,
        cap: "<= 8 KB",
      },
    ],
  },
  {
    id: "review",
    labelZh: "独立盲审",
    labelEn: "Blind review",
    totalTokens: "~2.7K tok",
    turns: [
      {
        turn: "T0",
        labelZh: "触发 Skill",
        labelEn: "Skill trigger",
        cmd: "SKILL.md",
        kb: 4.4,
        cap: "<= 4.5 KB",
      },
      {
        turn: "T1",
        labelZh: "主代理派发",
        labelEn: "Author dispatch",
        cmd: `${SKILL_CLI_PREFIX} guide review-dispatch`,
        kb: 2.7,
        cap: "author",
      },
      {
        turn: "T2",
        labelZh: "隔离评审角色",
        labelEn: "Isolated critic",
        cmd: `${SKILL_CLI_PREFIX} guide critic --role reviewer`,
        kb: 3.3,
        cap: "--role",
      },
    ],
  },
  {
    id: "micro",
    labelZh: "微调组件",
    labelEn: "Micro-edit",
    totalTokens: "~1.7K tok",
    turns: [
      {
        turn: "T0",
        labelZh: "触发 Skill",
        labelEn: "Skill trigger",
        cmd: "SKILL.md",
        kb: 4.4,
        cap: "<= 4.5 KB",
      },
      {
        turn: "T1",
        labelZh: "直达单组件卡",
        labelEn: "Single L2 API card",
        cmd: `${SKILL_CLI_PREFIX} api button`,
        kb: 1.9,
        cap: "<= 3.5 KB",
      },
    ],
  },
] as const;

export function AiProgressiveStage({
  locale,
  origin,
}: {
  locale: Locale;
  origin: string;
}): React.ReactElement {
  const t = useLocaleCopy("ai", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const tx = reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_SNAPPY;

  const [mode, setMode] = React.useState<StageMode>("progressive");
  const [scenarioId, setScenarioId] = React.useState<TaskScenarioId>("build");

  const activeScenario =
    TASK_SCENARIOS.find((item) => item.id === scenarioId) ?? TASK_SCENARIOS[0]!;
  const totalKb = activeScenario.turns.reduce((sum, step) => sum + step.kb, 0);
  const peakTurnKb = activeScenario.turns.reduce((max, step) => Math.max(max, step.kb), 0);
  const turnCount = activeScenario.turns.length;
  const savedPct = Math.round((1 - totalKb / NAIVE_BASELINE_KB) * 100);
  const barWidthPct = Math.max(4, Math.min(100, (totalKb / NAIVE_BASELINE_KB) * 100));

  const funnelLayers = [
    {
      key: "trigger",
      level: "Skill",
      title: t("极简触发宪章", "Trigger Charter"),
      target: "/packs/tone/SKILL.md",
      copyText: `${origin}/packs/tone/SKILL.md`,
      openUrl: `${origin}/packs/tone/SKILL.md`,
      cap: "<= 4.5 KB · ~1.1K tok",
      locked: false,
    },
    {
      key: "l0",
      level: "L0",
      title: t("路由与保底", "Start Router"),
      target: "/r/tone/start.md",
      copyText: `${origin}/r/tone/start.md`,
      openUrl: `${origin}/r/tone/start.md`,
      cap: "<= 2.5 KB · 1/turn",
      locked: false,
    },
    {
      key: "l1",
      level: "L1",
      title: t("意图 / 栈 / 规则", "Index / Stack / Rule"),
      target: "tone.mjs index|stack|rule|tokens|guide",
      copyText: `${SKILL_CLI_PREFIX} tokens core`,
      openUrl: `${origin}/r/tone/index/intents.md`,
      cap: "<= 8 KB · max 2/turn",
      locked: false,
    },
    {
      key: "l2",
      level: "L2",
      title: t("组件卡与配方", "API Cards & Recipes"),
      target: "tone.mjs api <slugs> · recipe <name>",
      copyText: `${SKILL_CLI_PREFIX} api button`,
      openUrl: `${origin}/r/tone/api/button.md`,
      cap: "<= 10 KB · max 4 APIs",
      locked: false,
    },
    {
      key: "l3",
      level: "L3",
      title: t("源码与全量规范", "Internals & Full CSS"),
      target: "docs/*.md · DESIGN.md · tokens.css",
      copyText: `${SKILL_CLI_PREFIX} doc button --internals`,
      openUrl: `${origin}/r/tone/retrieval-map.json`,
      cap: "--internals / --out",
      locked: true,
    },
  ] as const;

  return (
    <section
      id="progressive-disclosure-stage"
      aria-label={t("渐进式披露上下文预算", "Progressive disclosure context budget")}
      className="min-w-0"
    >
      <div
        style={POSTER_CORNER_STYLE}
        className={`rounded-[28px] p-4 transition-colors duration-[var(--tone-dur-control)] sm:rounded-[34px] sm:p-8 lg:p-10 ${
          mode === "progressive"
            ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
            : "border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-card)]"
        }`}
      >
        {/* Top Row: Title + Progressive vs Naive Contrast Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="tone-display-heading text-[length:calc(22px*var(--tone-font-scale,1))] text-[var(--tone-ink)] sm:text-[length:calc(26px*var(--tone-font-scale,1))]">
              {mode === "progressive"
                ? t("渐进式披露", "Progressive Disclosure")
                : t("反面 · 全量灌入", "Anti-pattern · Naive Dump")}
            </h2>
            <span
              className={`tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] ${
                mode === "progressive"
                  ? "text-[var(--tone-ink-muted)]"
                  : "text-[var(--tone-danger-ink)]"
              }`}
            >
              {mode === "progressive"
                ? t(
                    "{turns} 轮累计 {kb} KB · {tokens} · 省 {pct}%",
                    "{turns}-turn total {kb} KB · {tokens} · {pct}% saved",
                    {
                      turns: turnCount,
                      kb: totalKb.toFixed(1),
                      tokens: activeScenario.totalTokens,
                      pct: savedPct,
                    }
                  )
                : t("301 KB · ~79K tok", "301 KB · ~79K tok")}
            </span>
          </div>

          <div className="tone-no-scrollbar max-w-full overflow-x-auto">
            <ToneSegmentedControl<StageMode>
              ariaLabel={t("切换渐进模式与全量反面", "Toggle progressive vs naive mode")}
              size="sm"
              value={mode}
              onChange={setMode}
              options={[
                { value: "progressive", label: t("渐进模式", "Progressive") },
                { value: "naive", label: t("全量反面", "Naive dump") },
              ]}
            />
          </div>
        </div>

        {mode === "progressive" ? (
          <div className="mt-7 space-y-8">
            {/* 1. Interactive Task Path Simulator */}
            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                {/* Mobile 2x2 grid: guarantees all 4 task labels fit unclipped at 390px */}
                <div
                  role="group"
                  aria-label={t("选择 AI 任务路径", "Select AI task path")}
                  className="grid grid-cols-2 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-1 sm:hidden"
                >
                  {TASK_SCENARIOS.map((item) => {
                    const active = item.id === scenarioId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setScenarioId(item.id)}
                        className={`tone-focus tone-pressable flex min-h-[44px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] px-2.5 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] ${
                          active
                            ? "bg-[var(--tone-bg-surface)] font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                            : "font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        {t(item.labelZh, item.labelEn)}
                      </button>
                    );
                  })}
                </div>

                {/* Desktop/Tablet spring-indicator segmented control */}
                <div className="tone-no-scrollbar hidden max-w-full overflow-x-auto sm:block">
                  <ToneSegmentedControl<TaskScenarioId>
                    ariaLabel={t("选择 AI 任务路径", "Select AI task path")}
                    size="sm"
                    value={scenarioId}
                    onChange={setScenarioId}
                    options={TASK_SCENARIOS.map((item) => ({
                      value: item.id,
                      label: t(item.labelZh, item.labelEn),
                    }))}
                  />
                </div>

                <span className="tone-tabular font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("单轮峰值 {peak} KB · 硬上限 <= 10 KB", "Peak turn {peak} KB · cap <= 10 KB", {
                    peak: peakTurnKb.toFixed(1),
                  })}
                </span>
              </div>

              {/* Proportional Context Budget Bar */}
              <div className="space-y-2">
                <div
                  aria-hidden="true"
                  className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-subtle)]"
                >
                  <motion.div
                    initial={false}
                    animate={{ width: `${barWidthPct}%` }}
                    transition={tx}
                    className="h-full rounded-full bg-[var(--tone-primary)]"
                  />
                </div>
                <div className="tone-tabular flex items-center justify-between gap-2 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span>
                    {t(
                      "{turns} 轮累计 {kb} KB ({tokens})",
                      "{turns}-turn total {kb} KB ({tokens})",
                      {
                        turns: turnCount,
                        kb: totalKb.toFixed(1),
                        tokens: activeScenario.totalTokens,
                      }
                    )}
                  </span>
                  <span>{t("全量基线 301 KB", "301 KB full dump")}</span>
                </div>
              </div>

              {/* Active Turn Trace (Borderless Inset Well) */}
              <ul className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]">
                {activeScenario.turns.map((step) => (
                  <li
                    key={`${activeScenario.id}-${step.turn}`}
                    className="flex min-w-0 items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <div className="flex shrink-0 items-baseline gap-2.5 sm:w-40">
                        <span className="tone-tabular font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {step.turn}
                        </span>
                        <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                          {t(step.labelZh, step.labelEn)}
                        </span>
                      </div>
                      <code className="min-w-0 flex-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.5] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)]">
                        {step.cmd}
                      </code>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="tone-tabular hidden font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] md:inline">
                        {step.kb.toFixed(1)} KB · {step.cap}
                      </span>
                      <SiteCopyButton text={step.cmd} locale={locale} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. L0 -> L3 Funnel (Single-Layer Hairline Table) */}
            <div className="space-y-3 border-t border-[var(--tone-border-subtle)] pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("层级契约 · 绝不单轮超载", "Tier Contracts · Bounded Context")}
                </span>
                <a
                  href={`${origin}/r/tone/retrieval-map.json`}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus tone-touch-target inline-flex min-h-7 items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] sm:min-h-0"
                >
                  <span>retrieval-map.json</span>
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                </a>
              </div>

              <ul className="divide-y divide-[var(--tone-border-subtle)]">
                {funnelLayers.map((layer) => (
                  <li
                    key={layer.key}
                    className={`flex min-w-0 items-center justify-between gap-3 py-3 ${
                      layer.locked ? "text-[var(--tone-ink-muted)]" : ""
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                      <div className="flex shrink-0 items-center gap-2.5 sm:w-48">
                        <span className="tone-tabular inline-flex min-w-[36px] items-center gap-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {layer.locked ? (
                            <Lock
                              className="size-3 shrink-0 text-[var(--tone-ink-muted)]"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                              aria-hidden="true"
                            />
                          ) : null}
                          <span>{layer.level}</span>
                        </span>
                        <span
                          className={`text-[length:calc(14px*var(--tone-font-scale,1))] font-medium ${
                            layer.locked ? "text-[var(--tone-ink-muted)]" : "text-[var(--tone-ink)]"
                          }`}
                        >
                          {layer.title}
                        </span>
                      </div>

                      <code className="min-w-0 flex-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)]">
                        {layer.target}
                      </code>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="tone-tabular hidden font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] lg:inline">
                        {layer.cap}
                      </span>
                      <div className="flex shrink-0 items-center gap-4">
                        <SiteCopyButton text={layer.copyText} locale={locale} />
                        <a
                          href={layer.openUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={t("打开 {level} {title}", "Open {level} {title}", {
                            level: layer.level,
                            title: layer.title,
                          })}
                          className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <ArrowUpRight
                            className="size-3.5"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                          />
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          /* Anti-Pattern Face: Naive 300 KB+ Context Dump */
          <div className="mt-7 space-y-6">
            <div className="space-y-3">
              {NAIVE_DUMP_ITEMS.map((item) => (
                <div
                  key={item.file}
                  className="space-y-1.5 rounded-[var(--tone-radius-lg)] border border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-4 py-3"
                >
                  <div className="tone-tabular flex flex-wrap items-baseline justify-between gap-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                    <code className="text-[var(--tone-ink)]">{item.file}</code>
                    <span className="text-[var(--tone-danger-ink)]">
                      {item.kb} KB · {item.tokens}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-subtle)]"
                  >
                    <div
                      style={{ width: `${item.pct}%` }}
                      className="h-full rounded-full bg-[var(--tone-danger)]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="tone-display-heading pt-2 text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.35] text-[var(--tone-ink)] sm:text-[length:calc(24px*var(--tone-font-scale,1))]">
              {t(
                "把整座文档站倒进上下文，AI 还没写第一行代码就先超载。",
                "Dump the whole docs site into context, and the agent overflows before line one."
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
