import { Play, RefreshCw, RotateCcw, Search, Terminal } from "lucide-react";
import * as React from "react";
import {
  ChmBox,
  ChmButton,
  ChmGradientBar,
  ChmHelpFooter,
  ChmIcon,
  ChmInput,
  ChmPill,
  ChmSpinner,
  type ChmLocale,
} from "../primitives";

type StageStatus = "done" | "running" | "queued" | "failed";

interface TaskPipeline {
  id: string;
  cmd: string;
  desc: { zh: string; en: string };
  status: StageStatus;
  progress: number;
  duration: string;
  target: string;
  logs: string[];
}

const INITIAL_TASKS: TaskPipeline[] = [
  {
    id: "t1",
    cmd: "velvet build --lipgloss-palette",
    desc: {
      zh: "编译 Charm Violet (#7D56F4) / Pink (#FF75B5) / Mint (#04B575) 终端调色板",
      en: "Compile canonical #7D56F4 / #FF75B5 / #04B575 AdaptiveColor tables",
    },
    status: "done",
    progress: 100,
    duration: "1.2s",
    target: "packages/palette",
    logs: [
      "[09:41:02] ▸ loading lipgloss.AdaptiveColor light=#FFFDF5 dark=#17151F",
      "[09:41:03] ✓ emitted 24-bit truecolor ANSI lookup tables (go + json)",
    ],
  },
  {
    id: "t2",
    cmd: "velvet test --tui-snapshots",
    desc: {
      zh: "校验圆角 Unicode 盒框、盲文旋转器与键帽路由快照测试",
      en: "Verify rounded Unicode frame layout, Braille spinners, and keymap snapshots",
    },
    status: "running",
    progress: 75,
    duration: "2.4s",
    target: "tests/snapshots",
    logs: [
      "[09:41:05] ⠋ diffing 120x38 Velvet Dark golden frame snapshots...",
      "[09:41:06] ⠋ verifying Warm Cream (#FFFDF5) terminal theme parity...",
    ],
  },
  {
    id: "t3",
    cmd: "velvet bundle --bubbletea-tui",
    desc: {
      zh: "打包模糊检索列表、盲文旋转器与底部键帽帮助栏组件",
      en: "Bundle Bubbletea fuzzy list, Braille spinners, and keycap help footer",
    },
    status: "queued",
    progress: 25,
    duration: "—",
    target: "tui/runtime",
    logs: ["[09:41:07] • queued behind tests/snapshots stage"],
  },
  {
    id: "t4",
    cmd: "velvet render --glamour-docs",
    desc: {
      zh: "预渲染 Glamour 终端 Markdown 语法着色块与圆角引文盒",
      en: "Pre-render Glamour terminal Markdown fences & rounded callouts",
    },
    status: "done",
    progress: 100,
    duration: "1.9s",
    target: "docs/glamour",
    logs: [
      "[09:41:04] ✓ styled 14 Go & shell code blocks with truecolor syntax",
      "[09:41:05] ✓ wrapped README & changelog tables for 80-col shells",
    ],
  },
  {
    id: "t5",
    cmd: "velvet lint --huh-schema",
    desc: {
      zh: "检测到未声明环境变量 VELVET_TOKEN，可点击「重试失败项」热修复",
      en: "Detected missing VELVET_TOKEN env binding — click Retry to recover",
    },
    status: "failed",
    progress: 45,
    duration: "0.8s",
    target: "cli/huh-auth",
    logs: [
      "[09:41:08] ✗ error: VELVET_TOKEN missing prefix VELVET-*",
      "[09:41:08] • hint: run retry to inject sandbox token & re-validate",
    ],
  },
  {
    id: "t6",
    cmd: "velvet ship --edge-global",
    desc: {
      zh: "将丝绒终端二进制包与校验清单同步至 4 个边缘节点",
      en: "Ship VelvetCLI release binaries & SHA256 manifests across 4 edge POPs",
    },
    status: "queued",
    progress: 10,
    duration: "—",
    target: "edge/deploy",
    logs: ["[09:41:09] • waiting for all checks to reach 100%"],
  },
];

export default function CharmGlamTuiWorkspace({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [tasks, setTasks] = React.useState<TaskPipeline[]>(INITIAL_TASKS);
  const [filterText, setFilterText] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | StageStatus>("all");
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_TASKS[1].id);

  const visible = tasks.filter((t) => {
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    const q = filterText.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      t.cmd.toLowerCase().includes(q) ||
      t.target.toLowerCase().includes(q) ||
      t.desc.zh.toLowerCase().includes(q) ||
      t.desc.en.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const active = visible.find((t) => t.id === selectedId) ?? visible[0] ?? null;

  const doneCount = tasks.filter((t) => t.status === "done").length;
  const overallProgress = Math.round(tasks.reduce((sum, t) => sum + t.progress, 0) / tasks.length);

  function moveSelection(delta: number) {
    if (visible.length === 0) return;
    const idx = visible.findIndex((t) => t.id === active?.id);
    const next = visible[(idx + delta + visible.length) % visible.length];
    setSelectedId(next.id);
  }

  function advanceSelected() {
    if (!active) return;
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== active.id) return t;
        const nextPct = t.progress >= 100 ? 40 : Math.min(100, t.progress + 25);
        const nextStatus: StageStatus = nextPct >= 100 ? "done" : "running";
        const logLine =
          nextStatus === "done"
            ? `[${stamp}] ✓ stage ${t.target} completed (100% · exit 0)`
            : `[${stamp}] ⠋ advancing ${t.target} → ${nextPct}%`;
        return {
          ...t,
          progress: nextPct,
          status: nextStatus,
          duration: nextStatus === "done" ? "1.6s" : "running",
          logs: [...t.logs.slice(-4), logLine],
        };
      })
    );
  }

  function retryFailed() {
    setTasks((prev) =>
      prev.map((t) =>
        t.status === "failed"
          ? {
              ...t,
              status: "running",
              progress: 70,
              duration: "retrying",
              logs: [
                ...t.logs.slice(-3),
                "[retry] ▸ injected VELVET-2026-SANDBOX token",
                "[retry] ⠋ re-running schema verification (70%)",
              ],
            }
          : t
      )
    );
  }

  function resetAll() {
    setTasks(INITIAL_TASKS);
    setFilterText("");
    setStatusFilter("all");
    setSelectedId(INITIAL_TASKS[1].id);
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle="rounded"
          title={
            isZh
              ? "Bubbletea 模糊任务列表与流水线工作台 · VelvetCLI Runner"
              : "Bubbletea Fuzzy List & Pipeline Runner · VelvetCLI"
          }
          badge={
            <div className="flex items-center gap-2">
              <ChmPill tone="mint">
                {doneCount}/{tasks.length} {isZh ? "完成" : "DONE"}
              </ChmPill>
              <ChmPill tone="violet">
                {visible.length} {isZh ? "可见" : "SHOWN"}
              </ChmPill>
            </div>
          }
        >
          <div className="space-y-4">
            {/* Global Pipeline Bar */}
            <ChmGradientBar
              value={overallProgress}
              showBlocks
              animated={tasks.some((t) => t.status === "running")}
              label={
                isZh
                  ? "全局流水线汇总进度 (Charm Pink → Violet → Mint)"
                  : "Overall Pipeline Progress (Charm Pink → Violet → Mint)"
              }
            />

            {/* / Filter Prompt & Action Controls */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="relative min-w-0 flex-1 lg:max-w-md">
                <ChmInput
                  label={isZh ? "/ 模糊过滤命令或目标目录" : "/ FUZZY FILTER COMMANDS OR TARGET"}
                  promptSymbol="/"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入 lipgloss、snapshots、huh 或 edge..."
                      : "Type lipgloss, snapshots, huh, edge..."
                  }
                  className="pr-8"
                />
                <ChmIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 text-[var(--chm-ink-muted)]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <ChmButton size="sm" variant="pink" onClick={advanceSelected} disabled={!active}>
                  <ChmIcon icon={Play} size="xs" />
                  <span>{isZh ? "步进选中 (+25%)" : "Step Selected (+25%)"}</span>
                </ChmButton>
                <ChmButton size="sm" variant="violet" onClick={retryFailed}>
                  <ChmIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "重试失败项" : "Retry Failed"}</span>
                </ChmButton>
                <ChmButton size="sm" variant="outline" onClick={resetAll}>
                  <ChmIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置全部" : "Reset"}</span>
                </ChmButton>
              </div>
            </div>

            {/* Status Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {(["all", "running", "done", "queued", "failed"] as const).map((st) => (
                <ChmButton
                  key={st}
                  size="sm"
                  variant={statusFilter === st ? "pink" : "outline"}
                  onClick={() => setStatusFilter(st)}
                >
                  {st === "all" ? (isZh ? "全部阶段" : "all") : st}
                </ChmButton>
              ))}
            </div>

            {/* Split ┃ ▸ Fuzzy List + Stage Inspector & Live Logs */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                {visible.length === 0 ? (
                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="flex flex-col items-center gap-3 rounded-[6px] border p-6 text-center text-xs"
                  >
                    <div className="font-bold text-[var(--chm-ink)]">
                      {isZh ? "未匹配到符合条件的流水线" : "No matching CLI pipelines"}
                    </div>
                    <p className="text-[var(--chm-ink-muted)]">
                      {isZh
                        ? "清空 / 模糊词与状态筛选即可恢复全部 6 条流水线。"
                        : "Clear the fuzzy query and status filter to restore all 6 pipelines."}
                    </p>
                    <ChmButton
                      size="sm"
                      variant="pink"
                      onClick={() => {
                        setFilterText("");
                        setStatusFilter("all");
                      }}
                    >
                      <ChmIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "清空过滤条件" : "Clear Filters"}</span>
                    </ChmButton>
                  </div>
                ) : (
                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="divide-y divide-[var(--chm-border-subtle)] rounded-[6px] border"
                  >
                    {visible.map((task) => {
                      const sel = active?.id === task.id;
                      return (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => setSelectedId(task.id)}
                          style={{
                            borderLeftColor: sel ? "var(--chm-pink)" : "transparent",
                            backgroundColor: sel ? "var(--chm-pink-soft)" : "transparent",
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 border-l-[3px] px-3 py-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--chm-focus)]"
                        >
                          <div className="min-w-0">
                            <div
                              className={`truncate font-bold ${
                                sel ? "text-[var(--chm-pink-text)]" : "text-[var(--chm-ink)]"
                              }`}
                            >
                              {sel ? "┃ ▸ " : "    "}
                              {task.cmd}
                            </div>
                            <div className="mt-0.5 flex items-center gap-2 pl-5 text-[11px] text-[var(--chm-ink-muted)]">
                              <span className="truncate">{task.target}</span>
                              <span>·</span>
                              <span>{task.progress}%</span>
                            </div>
                          </div>
                          <ChmPill
                            tone={
                              task.status === "done"
                                ? "mint"
                                : task.status === "running"
                                  ? "pink"
                                  : task.status === "failed"
                                    ? "coral"
                                    : "peach"
                            }
                          >
                            {task.status}
                          </ChmPill>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Selected Inspector + Live Log Viewport + Matrix Table */}
              <div className="min-w-0 space-y-4 lg:col-span-7">
                {active ? (
                  <ChmBox
                    borderStyle="rounded"
                    accent={active.status === "failed" ? "rose" : "violet"}
                    title={active.cmd}
                    badge={
                      active.status === "running" ? (
                        <ChmSpinner active variant="braille" label="running" />
                      ) : (
                        <ChmPill
                          tone={
                            active.status === "done"
                              ? "mint"
                              : active.status === "failed"
                                ? "coral"
                                : "violet"
                          }
                        >
                          {active.duration}
                        </ChmPill>
                      )
                    }
                    elevated
                  >
                    <div className="space-y-4 text-xs">
                      <p className="leading-relaxed text-[var(--chm-ink-secondary)]">
                        {isZh ? active.desc.zh : active.desc.en}
                      </p>

                      <ChmGradientBar
                        value={active.progress}
                        showBlocks
                        animated={active.status === "running"}
                        label={isZh ? "阶段执行进度" : "Stage Completion"}
                      />

                      {/* Live Terminal Log Viewport */}
                      <div
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="rounded-[5px] border p-3"
                      >
                        <div className="mb-2 flex items-center justify-between text-[10.5px] font-bold text-[var(--chm-violet-text)]">
                          <span className="inline-flex items-center gap-1.5">
                            <ChmIcon icon={Terminal} size="xs" />
                            <span>
                              {isZh ? "实时日志视口 (stdout)" : "LIVE LOG VIEWPORT (stdout)"}
                            </span>
                          </span>
                          <span className="text-[var(--chm-ink-muted)]">{active.target}</span>
                        </div>
                        <div className="space-y-1 font-mono text-[11px] leading-relaxed">
                          {active.logs.map((line, i) => (
                            <div
                              key={`${active.id}-log-${i}`}
                              className={
                                line.includes("✗")
                                  ? "text-[var(--chm-coral-text)]"
                                  : line.includes("✓")
                                    ? "text-[var(--chm-mint-text)]"
                                    : "text-[var(--chm-ink-secondary)]"
                              }
                            >
                              {line}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Responsive Build Matrix Table */}
                      <div
                        style={{ borderColor: "var(--chm-border-subtle)" }}
                        className="overflow-x-auto rounded-[5px] border"
                      >
                        <table className="w-full min-w-[440px] border-collapse text-left text-[11px]">
                          <thead>
                            <tr
                              style={{
                                borderColor: "var(--chm-border-subtle)",
                                backgroundColor: "var(--chm-bg-sunken)",
                              }}
                              className="border-b text-[var(--chm-violet-text)]"
                            >
                              <th className="px-3 py-2">TARGET</th>
                              <th className="px-3 py-2">STATE</th>
                              <th className="px-3 py-2 text-right">PROGRESS</th>
                              <th className="px-3 py-2 text-right">TIME</th>
                            </tr>
                          </thead>
                          <tbody>
                            {visible.map((row) => (
                              <tr
                                key={row.id}
                                style={{
                                  borderColor: "var(--chm-border-subtle)",
                                  backgroundColor:
                                    row.id === active.id ? "var(--chm-violet-soft)" : "transparent",
                                }}
                                className="border-b last:border-b-0"
                              >
                                <td className="px-3 py-1.5 font-semibold text-[var(--chm-ink)]">
                                  {row.id === active.id ? "▸ " : ""}
                                  {row.target}
                                </td>
                                <td className="px-3 py-1.5 text-[var(--chm-ink-secondary)]">
                                  {row.status}
                                </td>
                                <td className="px-3 py-1.5 text-right font-bold text-[var(--chm-mint-text)]">
                                  {row.progress}%
                                </td>
                                <td className="px-3 py-1.5 text-right text-[var(--chm-ink-muted)]">
                                  {row.duration}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </ChmBox>
                ) : null}
              </div>
            </div>

            {/* Interactive Keycap Help Footer */}
            <ChmHelpFooter
              items={[
                { keycap: "↑", label: isZh ? "上一项" : "up", onClick: () => moveSelection(-1) },
                { keycap: "↓", label: isZh ? "下一项" : "down", onClick: () => moveSelection(1) },
                {
                  keycap: "enter",
                  label: isZh ? "步进执行" : "step +25%",
                  onClick: advanceSelected,
                },
                {
                  keycap: "r",
                  label: isZh ? "重试失败" : "retry failed",
                  onClick: retryFailed,
                },
                {
                  keycap: "esc",
                  label: isZh ? "清空过滤" : "clear filter",
                  onClick: () => {
                    setFilterText("");
                    setStatusFilter("all");
                  },
                },
              ]}
            />
          </div>
        </ChmBox>
      </div>
    </div>
  );
}
