import { Play, RotateCcw, Search } from "lucide-react";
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

interface TaskPipeline {
  id: string;
  cmd: string;
  desc: { zh: string; en: string };
  status: "done" | "running" | "queued" | "failed";
  progress: number;
  duration: string;
  target: string;
}

const INITIAL_TASKS: TaskPipeline[] = [
  {
    id: "t1",
    cmd: "velvet build --tokens",
    desc: {
      zh: "编译 AdaptiveColor 双极语义色阶与 DTCG 导出包",
      en: "Compile AdaptiveColor tokens & DTCG bundle",
    },
    status: "done",
    progress: 100,
    duration: "1.4s",
    target: "packages/tokens",
  },
  {
    id: "t2",
    cmd: "velvet test --wcag-aa",
    desc: {
      zh: "校验所有前景/背景文本对均 >= 4.5:1 对比度",
      en: "Verify every light & dark text pair >= 4.5:1 AA",
    },
    status: "running",
    progress: 76,
    duration: "2.8s",
    target: "audit/contrast",
  },
  {
    id: "t3",
    cmd: "velvet preview --390px",
    desc: {
      zh: "窄屏终端折行与水平滚动条溢出回归检测",
      en: "Check 390px viewport wrapping & overflow safety",
    },
    status: "queued",
    progress: 24,
    duration: "—",
    target: "qa/mobile",
  },
  {
    id: "t4",
    cmd: "velvet publish --edge",
    desc: {
      zh: "推送丝绒终端静态资源包至全球边缘节点",
      en: "Ship VelvetCLI pack artifacts to edge nodes",
    },
    status: "done",
    progress: 100,
    duration: "3.1s",
    target: "edge/global",
  },
  {
    id: "t5",
    cmd: "velvet lint --legacy",
    desc: {
      zh: "检测到未声明变量引用，等待重新运行修复",
      en: "Detected deprecated token alias awaiting rerun",
    },
    status: "failed",
    progress: 48,
    duration: "0.9s",
    target: "cli/lint",
  },
];

export default function CharmGlamTuiWorkspace({ locale = "zh" }: { locale?: ChmLocale }) {
  const isZh = locale === "zh";
  const [tasks, setTasks] = React.useState<TaskPipeline[]>(INITIAL_TASKS);
  const [filterText, setFilterText] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_TASKS[1].id);

  const visible = tasks.filter((t) => {
    const q = filterText.trim().toLowerCase();
    return (
      q.length === 0 ||
      t.cmd.toLowerCase().includes(q) ||
      t.target.toLowerCase().includes(q) ||
      t.desc.zh.toLowerCase().includes(q) ||
      t.desc.en.toLowerCase().includes(q)
    );
  });

  const active = visible.find((t) => t.id === selectedId) ?? visible[0] ?? null;

  function moveSelection(delta: number) {
    if (visible.length === 0) return;
    const idx = visible.findIndex((t) => t.id === active?.id);
    const next = visible[(idx + delta + visible.length) % visible.length];
    setSelectedId(next.id);
  }

  function advanceSelected() {
    if (!active) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? {
              ...t,
              progress: t.progress >= 100 ? 35 : Math.min(100, t.progress + 20),
              status: t.progress + 20 >= 100 ? "done" : "running",
            }
          : t
      )
    );
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle="rounded"
          title={
            isZh
              ? "Bubbletea 模糊任务列表 · VelvetCLI Runner"
              : "Bubbletea Fuzzy List · VelvetCLI Runner"
          }
          badge={
            <ChmPill tone="violet">
              {visible.length} / {tasks.length} {isZh ? "项" : "tasks"}
            </ChmPill>
          }
        >
          <div className="space-y-4">
            {/* / Filter Prompt */}
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div className="relative min-w-0 flex-1 sm:max-w-md">
                <ChmInput
                  label={isZh ? "/ 模糊过滤命令或目标" : "/ FUZZY FILTER COMMANDS"}
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                  placeholder={isZh ? "输入 wcag、edge 或 tokens..." : "Type wcag, edge, tokens..."}
                  className="pr-8"
                />
                <ChmIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 text-[var(--chm-ink-muted)]"
                />
              </div>

              <ChmButton size="sm" variant="orchid" onClick={advanceSelected} disabled={!active}>
                <ChmIcon icon={Play} size="xs" />
                <span>{isZh ? "运行选中任务 (+20%)" : "Step Selected (+20%)"}</span>
              </ChmButton>
            </div>

            {/* Split ┃ ▸ List + Detail Frame */}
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
                      {isZh ? "未匹配到命令行任务" : "No matching CLI pipelines"}
                    </div>
                    <p className="text-[var(--chm-ink-muted)]">
                      {isZh
                        ? "清空过滤关键词即可恢复全部 5 条流水线。"
                        : "Clear the fuzzy filter to restore all 5 pipelines."}
                    </p>
                    <ChmButton size="sm" variant="orchid" onClick={() => setFilterText("")}>
                      <ChmIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "重置过滤" : "Clear Filter"}</span>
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
                            borderLeftColor: sel ? "var(--chm-orchid)" : "transparent",
                            backgroundColor: sel ? "var(--chm-orchid-soft)" : "transparent",
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 border-l-[3px] px-3 py-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--chm-focus)]"
                        >
                          <div className="min-w-0">
                            <div
                              className={`truncate font-bold ${
                                sel ? "text-[var(--chm-orchid-text)]" : "text-[var(--chm-ink)]"
                              }`}
                            >
                              {sel ? "▸ " : "  "}
                              {task.cmd}
                            </div>
                            <div className="mt-0.5 truncate pl-3 text-[11px] text-[var(--chm-ink-muted)]">
                              {task.target}
                            </div>
                          </div>
                          <ChmPill
                            tone={
                              task.status === "done"
                                ? "mint"
                                : task.status === "running"
                                  ? "orchid"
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

              <div className="min-w-0 space-y-4 lg:col-span-7">
                {active ? (
                  <ChmBox
                    borderStyle="rounded"
                    title={active.cmd}
                    badge={
                      active.status === "running" ? (
                        <ChmSpinner active label="active" />
                      ) : (
                        <ChmPill tone={active.status === "done" ? "mint" : "violet"}>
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
                        animated={active.status === "running"}
                        label={isZh ? "执行进度" : "Pipeline Completion"}
                      />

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
                                style={{ borderColor: "var(--chm-border-subtle)" }}
                                className="border-b last:border-b-0"
                              >
                                <td className="px-3 py-1.5 font-semibold text-[var(--chm-ink)]">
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
                  label: isZh ? "步进执行" : "run +20%",
                  onClick: advanceSelected,
                },
                {
                  keycap: "esc",
                  label: isZh ? "清空过滤" : "clear filter",
                  onClick: () => setFilterText(""),
                },
              ]}
            />
          </div>
        </ChmBox>
      </div>
    </div>
  );
}
