import * as React from "react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Lock,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Trash2,
} from "lucide-react";
import {
  PrimerButton,
  PrimerForgeMark,
  PrimerIcon,
  PrimerKbd,
  PrimerLabel,
  PrimerStatePill,
  PrimerThemeSwitcher,
  PrimerThemeWrapper,
  type PrimerPullStatus,
  type PrimerSubTheme,
} from "../primitives";

type MergeStrategy = "merge" | "squash" | "rebase";

export default function GitHubPrimerLanding({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [subTheme, setSubTheme] = React.useState<PrimerSubTheme>("auto");
  const [prStatus, setPrStatus] = React.useState<PrimerPullStatus>("open");
  const [strategy, setStrategy] = React.useState<MergeStrategy>("squash");
  const [branchDeleted, setBranchDeleted] = React.useState(false);
  const [copiedClone, setCopiedClone] = React.useState(false);

  const strategyLabels: Record<MergeStrategy, { zh: string; en: string; descZh: string; descEn: string }> = {
    merge: {
      zh: "创建合并提交",
      en: "Create a merge commit",
      descZh: "保留完整提交历史并生成合并节点",
      descEn: "All 4 commits will be added to main via a merge commit.",
    },
    squash: {
      zh: "压缩并合并 (Squash)",
      en: "Squash and merge",
      descZh: "将 4 次提交压缩为单条清晰主干记录",
      descEn: "4 commits will be combined into 1 clean commit on main.",
    },
    rebase: {
      zh: "变基并合并 (Rebase)",
      en: "Rebase and merge",
      descZh: "线性重放提交，保持主干零分叉",
      descEn: "Commits will be rebased linearly onto base branch main.",
    },
  };

  const handleCopyClone = () => {
    setCopiedClone(true);
    window.setTimeout(() => setCopiedClone(false), 1600);
  };

  const pillars = [
    {
      icon: Code2,
      title: isZh ? "Unified / Split 双模 Diff 引擎" : "Unified & Split Code Diff Engine",
      desc: isZh
        ? "精准的绿 + / 红 - 行号槽、词级变更底色与行内评审线程，让千行重构一目了然。"
        : "Precision green + / red − gutters, inline word diffs, and resolvable review threads.",
    },
    {
      icon: ShieldCheck,
      title: isZh ? "三档暗色与无障碍高对比" : "Tri-Mode Dark & High Contrast",
      desc: isZh
        ? "原生覆盖 Dark Default (#0d1117)、Dark Dimmed (#22272e) 与 WCAG AAA 高对比 (#0a0c10)。"
        : "Built-in Dark Default (#0d1117), Dark Dimmed (#22272e), and Dark High Contrast (#0a0c10).",
    },
    {
      icon: Lock,
      title: isZh ? "分支保护与签名提交校验" : "Branch Protection & Signed Commits",
      desc: isZh
        ? "强制 CI 检查通过、Merge Queue 串行合入与 SSH/GPG 密钥指纹全链路可追溯。"
        : "Enforced CI gates, automated Merge Queue serialization, and verified SSH/GPG signatures.",
    },
  ];

  return (
    <PrimerThemeWrapper theme={subTheme}>
      {/* Top Global Header */}
      <header
        style={{
          backgroundColor: "var(--prm-bg-subtle)",
          borderColor: "var(--prm-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PrimerForgeMark className="h-7 w-7" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-[var(--prm-fg-strong)]">
                ForgeHub
              </span>
              <PrimerLabel tone="neutral">Primer v9</PrimerLabel>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PrimerThemeSwitcher
              value={subTheme}
              onChange={setSubTheme}
              locale={locale}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-10">
        {/* Hero Split */}
        <section className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <PrimerLabel tone="green">
                {isZh ? "开源代码协作标准" : "Global Engineering Standard"}
              </PrimerLabel>
              <span
                style={{ fontFamily: "var(--prm-font-mono)" }}
                className="text-xs text-[var(--prm-fg-muted)]"
              >
                6px · 120ms · 2px focus
              </span>
            </div>

            <h1
              style={{ fontFamily: "var(--prm-font-display)" }}
              className="text-3xl leading-[1.15] font-bold tracking-[-0.025em] text-[var(--prm-fg-strong)] sm:text-4xl"
            >
              {isZh
                ? "为代码评审、分支治理与安全发布而生的工程界面系统"
                : "Where code review, merge queues, and engineering craft converge."}
            </h1>

            <p className="text-[14.5px] leading-relaxed text-[var(--prm-fg-muted)]">
              {isZh
                ? "在右侧直接体验真实 Pull Request Merge Box：切换合并策略并点击「合并拉取请求」，见证状态胶囊从 Action Green 切换为 Merged Purple。"
                : "Test the live Pull Request Merge Box on the right: pick a merge strategy and merge #1429 to watch the state pill transition from Action Green to Merged Purple."}
            </p>

            {/* Clone Command Snippet */}
            <div
              style={{
                backgroundColor: "var(--prm-bg-subtle)",
                borderColor: "var(--prm-border)",
              }}
              className="flex min-w-0 items-center justify-between gap-2 rounded-[6px] border px-3 py-2"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <PrimerIcon icon={Terminal} size="xs" className="text-[var(--prm-fg-muted)]" />
                <code
                  style={{ fontFamily: "var(--prm-font-mono)" }}
                  className="min-w-0 truncate text-xs text-[var(--prm-fg)]"
                >
                  git clone https://forgehub.dev/foundry/edge-rt.git
                </code>
              </div>
              <PrimerButton variant="default" size="sm" onClick={handleCopyClone}>
                <PrimerIcon icon={copiedClone ? Check : Copy} size="xs" />
                <span>{copiedClone ? (isZh ? "已复制" : "Copied") : (isZh ? "复制" : "Copy")}</span>
              </PrimerButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <PrimerButton
                variant="primary"
                size="lg"
                onClick={() => {
                  setPrStatus("merged");
                  setBranchDeleted(false);
                }}
              >
                <PrimerIcon icon={GitMerge} size="sm" />
                <span>{isZh ? "体验即时合并 PR" : "Try Live PR Merge"}</span>
              </PrimerButton>
              <PrimerButton variant="default" size="lg" count={1429}>
                <PrimerIcon icon={GitPullRequest} size="sm" />
                <span>{isZh ? "浏览代码仓" : "Browse Repository"}</span>
              </PrimerButton>
              <div className="inline-flex items-center gap-1.5 text-xs text-[var(--prm-fg-muted)]">
                <PrimerKbd>/</PrimerKbd>
                <span>{isZh ? "聚焦搜索" : "Search"}</span>
              </div>
            </div>
          </div>

          {/* Right: Live Interactive PR Merge Box */}
          <div className="min-w-0 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="overflow-hidden rounded-[6px] border"
            >
              {/* PR Header */}
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="space-y-2.5 border-b p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <PrimerStatePill status={prStatus} locale={locale} />
                    <span
                      style={{ fontFamily: "var(--prm-font-mono)" }}
                      className="text-xs text-[var(--prm-fg-muted)]"
                    >
                      foundry-org/edge-runtime #1429
                    </span>
                  </div>
                  <span className="prm-tabular text-xs font-semibold">
                    <span style={{ color: "var(--prm-green-fg)" }}>+148</span>{" "}
                    <span style={{ color: "var(--prm-red-fg)" }}>−32</span>
                  </span>
                </div>

                <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
                  {isZh
                    ? "feat(diff): 支持零拷贝流式 Diff Hunk 分词与高对比边框"
                    : "feat(diff): stream zero-copy diff hunk tokenizer & HC gutters"}
                </h2>

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--prm-fg-muted)]">
                  <span>@maya-chen</span>
                  <span>{isZh ? "请求合并至" : "wants to merge into"}</span>
                  <code
                    style={{
                      backgroundColor: "var(--prm-blue-muted)",
                      color: "var(--prm-blue-fg)",
                      fontFamily: "var(--prm-font-mono)",
                    }}
                    className="rounded-[4px] px-1.5 py-0.5 text-[11px]"
                  >
                    main
                  </code>
                  <span>←</span>
                  <code
                    style={{
                      backgroundColor: "var(--prm-blue-muted)",
                      color: "var(--prm-blue-fg)",
                      fontFamily: "var(--prm-font-mono)",
                    }}
                    className="rounded-[4px] px-1.5 py-0.5 text-[11px]"
                  >
                    feat/stream-diff
                  </code>
                </div>
              </div>

              {/* Checks Status Rows */}
              <div className="divide-y divide-[var(--prm-border-muted)]">
                <div className="flex items-start gap-3 px-4 py-3">
                  <PrimerIcon
                    icon={CheckCircle2}
                    size="md"
                    className="mt-0.5 text-[var(--prm-green-fg)]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-[var(--prm-fg-strong)]">
                      {isZh ? "2 位代码所有者已批准变更" : "Changes approved (2/2 required)"}
                    </div>
                    <div className="text-xs text-[var(--prm-fg-muted)]">
                      @kaito-dev, @elena-ops · {isZh ? "均附带 GPG 签名" : "Verified signatures"}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 px-4 py-3">
                  <PrimerIcon
                    icon={CheckCircle2}
                    size="md"
                    className="mt-0.5 text-[var(--prm-green-fg)]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-[var(--prm-fg-strong)]">
                      {isZh ? "全部 5 项 CI 检查均已通过" : "All 5 checks have passed"}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {["typecheck", "vitest", "diff-a11y", "bundle-size", "gpg-verify"].map(
                        (check) => (
                          <PrimerLabel key={check} tone="green">
                            ✓ {check}
                          </PrimerLabel>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Merge Action Footer */}
                <div
                  style={{
                    backgroundColor:
                      prStatus === "merged"
                        ? "var(--prm-purple-muted)"
                        : "var(--prm-bg-subtle)",
                  }}
                  className="space-y-3 p-4"
                >
                  {prStatus === "open" ? (
                    <>
                      <div className="flex flex-wrap gap-1.5">
                        {(["merge", "squash", "rebase"] as MergeStrategy[]).map((s) => {
                          const active = s === strategy;
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setStrategy(s)}
                              style={{
                                backgroundColor: active
                                  ? "var(--prm-bg)"
                                  : "transparent",
                                borderColor: active
                                  ? "var(--prm-blue-fg)"
                                  : "var(--prm-border)",
                                color: active
                                  ? "var(--prm-fg-strong)"
                                  : "var(--prm-fg-muted)",
                              }}
                              className="prm-btn prm-focus cursor-pointer rounded-[6px] border px-2.5 py-1 text-xs font-medium"
                            >
                              {isZh ? strategyLabels[s].zh : strategyLabels[s].en}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-[var(--prm-fg-muted)]">
                          {isZh
                            ? strategyLabels[strategy].descZh
                            : strategyLabels[strategy].descEn}
                        </span>
                        <PrimerButton
                          variant="primary"
                          size="md"
                          onClick={() => setPrStatus("merged")}
                        >
                          <PrimerIcon icon={GitMerge} size="sm" />
                          <span>
                            {isZh
                              ? strategyLabels[strategy].zh
                              : strategyLabels[strategy].en}
                          </span>
                        </PrimerButton>
                      </div>
                    </>
                  ) : (
                    <div className="prm-reveal flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--prm-fg-strong)]">
                          <PrimerIcon
                            icon={GitMerge}
                            size="sm"
                            className="text-[var(--prm-purple-fg)]"
                          />
                          <span>
                            {isZh
                              ? "Pull Request 已成功合并至 main"
                              : "Pull request successfully merged and closed"}
                          </span>
                        </div>
                        <div className="text-xs text-[var(--prm-fg-muted)]">
                          {branchDeleted
                            ? isZh
                              ? "分支 feat/stream-diff 已清理 · 提交 SHA 9d4e21b"
                              : "Branch feat/stream-diff deleted · commit 9d4e21b"
                            : isZh
                              ? "提交 SHA 9d4e21b 已写入主干，现在可以安全删除源分支。"
                              : "Commit 9d4e21b landed on main. You can safely delete the branch."}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {!branchDeleted ? (
                          <PrimerButton
                            variant="default"
                            size="sm"
                            onClick={() => setBranchDeleted(true)}
                          >
                            <PrimerIcon icon={Trash2} size="xs" />
                            <span>{isZh ? "删除分支" : "Delete branch"}</span>
                          </PrimerButton>
                        ) : null}
                        <PrimerButton
                          variant="default"
                          size="sm"
                          onClick={() => {
                            setPrStatus("open");
                            setBranchDeleted(false);
                          }}
                        >
                          <PrimerIcon icon={RotateCcw} size="xs" />
                          <span>{isZh ? "重置演示" : "Reset"}</span>
                        </PrimerButton>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom 3-Column Engineering Architecture Grid */}
        <section className="grid gap-4 md:grid-cols-3">
          {pillars.map((item) => (
            <div
              key={item.title}
              style={{
                backgroundColor: "var(--prm-bg-subtle)",
                borderColor: "var(--prm-border)",
              }}
              className="min-w-0 space-y-2.5 rounded-[6px] border p-5"
            >
              <div className="flex items-center gap-2 text-[var(--prm-fg-strong)]">
                <PrimerIcon icon={item.icon} size="md" className="text-[var(--prm-blue-fg)]" />
                <h3 className="text-[14.5px] font-semibold">{item.title}</h3>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--prm-fg-muted)]">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--prm-border)] pt-4 text-xs text-[var(--prm-fg-muted)]">
          <div className="flex items-center gap-2">
            <PrimerIcon icon={GitBranch} size="xs" />
            <span>foundry-org/edge-runtime · MIT License</span>
          </div>
          <span style={{ fontFamily: "var(--prm-font-mono)" }}>
            Primer Token Parity · 0px Overflow
          </span>
        </footer>
      </main>
    </PrimerThemeWrapper>
  );
}
