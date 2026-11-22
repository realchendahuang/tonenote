import * as React from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  FileCode2,
  Folder,
  GitBranch,
  GitMerge,
  ListChecks,
  Play,
  Star,
} from "lucide-react";
import {
  PrimerButton,
  PrimerCodeDiffEngine,
  PrimerCounter,
  PrimerForgeMark,
  PrimerIcon,
  PrimerLabel,
  PrimerStatePill,
  PrimerThemeSwitcher,
  PrimerThemeWrapper,
  type PrimerDiffLine,
  type PrimerSubTheme,
} from "../primitives";

interface DiffFileSpec {
  path: string;
  additions: number;
  deletions: number;
  lines: PrimerDiffLine[];
}

const DIFF_FILES: DiffFileSpec[] = [
  {
    path: "packages/diff-core/src/hunk-stream.ts",
    additions: 5,
    deletions: 2,
    lines: [
      { type: "hunk", text: "@@ -42,8 +42,11 @@ export function parseDiffHunk(chunk: Uint8Array): HunkToken[] {" },
      { type: "context", oldLine: 42, newLine: 42, text: "  const decoder = new TextDecoder('utf-8', { fatal: false });" },
      {
        type: "del",
        oldLine: 43,
        text: "  const rawLines = decoder.decode(chunk).split('\\n');",
        highlight: "decoder.decode(chunk)",
      },
      {
        type: "del",
        oldLine: 44,
        text: "  return rawLines.map((line, i) => ({ line, index: i }));",
        highlight: "rawLines.map",
      },
      {
        type: "add",
        newLine: 43,
        text: "  const view = decoder.decode(chunk, { stream: true });",
        highlight: "{ stream: true }",
      },
      {
        type: "add",
        newLine: 44,
        text: "  const tokens: HunkToken[] = [];",
      },
      {
        type: "add",
        newLine: 45,
        text: "  for (const slice of iterateZeroCopyLines(view)) {",
        highlight: "iterateZeroCopyLines(view)",
      },
      {
        type: "add",
        newLine: 46,
        text: "    tokens.push({ kind: classifyPrefix(slice), text: slice });",
      },
      {
        type: "add",
        newLine: 47,
        text: "  }",
      },
      { type: "context", oldLine: 45, newLine: 48, text: "  return tokens;" },
      { type: "context", oldLine: 46, newLine: 49, text: "}" },
    ],
  },
  {
    path: "packages/diff-core/src/gutter-tokens.css",
    additions: 3,
    deletions: 1,
    lines: [
      { type: "hunk", text: "@@ -12,4 +12,6 @@ .diff-gutter-hc {" },
      { type: "context", oldLine: 12, newLine: 12, text: "  font-variant-numeric: tabular-nums;" },
      {
        type: "del",
        oldLine: 13,
        text: "  border-right: 1px solid #30363d;",
        highlight: "#30363d",
      },
      {
        type: "add",
        newLine: 13,
        text: "  border-right: 1px solid var(--prm-border);",
        highlight: "var(--prm-border)",
      },
      {
        type: "add",
        newLine: 14,
        text: "  outline-offset: -1px;",
      },
      {
        type: "add",
        newLine: 15,
        text: "  transition: background-color 80ms cubic-bezier(0.65, 0, 0.35, 1);",
      },
      { type: "context", oldLine: 14, newLine: 16, text: "}" },
    ],
  },
  {
    path: "tests/hunk-stream.test.ts",
    additions: 4,
    deletions: 0,
    lines: [
      { type: "hunk", text: "@@ -28,3 +28,7 @@ describe('parseDiffHunk', () => {" },
      { type: "context", oldLine: 28, newLine: 28, text: "  it('preserves UTF-8 CJK boundaries across chunks', () => {" },
      { type: "add", newLine: 29, text: "    const chunks = splitUtf8('const title = \"代码评审引擎\";', 7);" },
      { type: "add", newLine: 30, text: "    const tokens = chunks.flatMap(parseDiffHunk);" },
      { type: "add", newLine: 31, text: "    expect(tokens.map((t) => t.text).join('')).toContain('代码评审引擎');" },
      { type: "add", newLine: 32, text: "  });" },
      { type: "context", oldLine: 29, newLine: 33, text: "});" },
    ],
  },
];

const REPO_TREE = [
  { type: "dir", name: ".github/workflows", msgZh: "ci: 启用 Merge Queue 串行检查", msgEn: "ci: enforce merge queue serialization", age: "2h" },
  { type: "dir", name: "packages/diff-core", msgZh: "feat(diff): 零拷贝流式分词器", msgEn: "feat(diff): stream zero-copy hunk tokenizer", age: "18m" },
  { type: "dir", name: "packages/theme-matrix", msgZh: "a11y: 强化 Dark High Contrast 边框", msgEn: "a11y: boost Dark HC structural borders", age: "5h" },
  { type: "dir", name: "tests", msgZh: "test: 补全 UTF-8 跨分片边界测试", msgEn: "test: add UTF-8 multi-chunk boundary tests", age: "18m" },
  { type: "file", name: "package.json", msgZh: "chore: 升级 primer primitives 依赖", msgEn: "chore: bump primer token schema", age: "2d" },
  { type: "file", name: "README.md", msgZh: "docs: 更新三档暗色主题对照表", msgEn: "docs: document tri-mode dark themes", age: "3d" },
];

const CI_CHECKS = [
  { name: "TypeScript Strict Check", duration: "14s", status: "passed", sha: "9d4e21b" },
  { name: "Diff Engine Unit Suite (142 tests)", duration: "28s", status: "passed", sha: "9d4e21b" },
  { name: "WCAG Contrast Matrix (4 themes)", duration: "19s", status: "passed", sha: "9d4e21b" },
  { name: "Mobile 390px Overflow Audit", duration: "22s", status: "passed", sha: "9d4e21b" },
  { name: "SSH / GPG Commit Verification", duration: "4s", status: "passed", sha: "9d4e21b" },
];

type WorkspaceTab = "code" | "files" | "checks";

export default function GitHubPrimerWorkspace({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [subTheme, setSubTheme] = React.useState<PrimerSubTheme>("auto");
  const [activeTab, setActiveTab] = React.useState<WorkspaceTab>("files");
  const [branch, setBranch] = React.useState("feat/stream-diff");
  const [branchMenuOpen, setBranchMenuOpen] = React.useState(false);
  const [selectedFile, setSelectedFile] = React.useState(DIFF_FILES[0].path);
  const [starred, setStarred] = React.useState(true);
  const [queued, setQueued] = React.useState(false);

  const branches = ["main", "feat/stream-diff", "release/v2.4"];
  const activeDiff =
    DIFF_FILES.find((f) => f.path === selectedFile) ?? DIFF_FILES[0];

  return (
    <PrimerThemeWrapper theme={subTheme}>
      {/* Repo Top Header */}
      <header
        style={{
          backgroundColor: "var(--prm-bg-subtle)",
          borderColor: "var(--prm-border)",
        }}
        className="border-b px-4 pt-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <PrimerForgeMark className="h-6 w-6 shrink-0" />
              <div className="flex min-w-0 flex-wrap items-center gap-1 text-sm">
                <span className="font-medium text-[var(--prm-blue-fg)]">
                  foundry-org
                </span>
                <span className="text-[var(--prm-fg-muted)]">/</span>
                <span className="font-semibold text-[var(--prm-blue-fg)]">
                  edge-runtime
                </span>
              </div>
              <PrimerLabel tone="neutral">Public</PrimerLabel>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <PrimerThemeSwitcher
                value={subTheme}
                onChange={setSubTheme}
                locale={locale}
              />
              <PrimerButton
                variant="default"
                size="sm"
                count={starred ? 18421 : 18420}
                onClick={() => setStarred((s) => !s)}
              >
                <PrimerIcon
                  icon={Star}
                  size="xs"
                  className={starred ? "text-[var(--prm-amber-fg)]" : ""}
                />
                <span>{starred ? (isZh ? "已星标" : "Starred") : "Star"}</span>
              </PrimerButton>
            </div>
          </div>

          {/* Underline Navigation Tabs */}
          <nav
            role="tablist"
            className="flex items-center gap-1 overflow-x-auto"
          >
            {[
              { id: "code" as const, icon: Code2, label: isZh ? "代码树 Code" : "Code" },
              {
                id: "files" as const,
                icon: FileCode2,
                label: isZh ? "变更文件 Files changed" : "Files changed",
                count: DIFF_FILES.length,
              },
              {
                id: "checks" as const,
                icon: ListChecks,
                label: isZh ? "CI 检查与队列 Checks" : "Checks & Queue",
                count: CI_CHECKS.length,
              },
            ].map((t) => {
              const active = t.id === activeTab;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    color: active ? "var(--prm-fg-strong)" : "var(--prm-fg-muted)",
                    borderBottomColor: active
                      ? "var(--prm-tab-underline)"
                      : "transparent",
                  }}
                  className="prm-btn prm-focus inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[13px] font-medium whitespace-nowrap"
                >
                  <PrimerIcon icon={t.icon} size="sm" />
                  <span>{t.label}</span>
                  {t.count !== undefined ? <PrimerCounter>{t.count}</PrimerCounter> : null}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        {/* PR Title & Branch Selector Bar */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <PrimerStatePill status={queued ? "merged" : "open"} locale={locale} />
              <h1 className="truncate text-lg font-semibold text-[var(--prm-fg-strong)]">
                {isZh
                  ? "流式 Diff 分词与 Dark HC 边框对齐"
                  : "Stream zero-copy diff hunk tokenizer & HC borders"}
                <span className="ml-1.5 font-normal text-[var(--prm-fg-muted)]">#1429</span>
              </h1>
            </div>
            <div className="text-xs text-[var(--prm-fg-muted)]">
              @maya-chen · {isZh ? "3 个变更文件 · 5/5 检查通过" : "3 changed files · 5/5 checks passing"}
            </div>
          </div>

          {/* Interactive Branch Selector */}
          <div className="relative flex shrink-0 flex-wrap items-center gap-2">
            <div className="relative">
              <PrimerButton
                variant="default"
                size="md"
                onClick={() => setBranchMenuOpen((o) => !o)}
              >
                <PrimerIcon icon={GitBranch} size="xs" />
                <span style={{ fontFamily: "var(--prm-font-mono)" }} className="text-xs">
                  {branch}
                </span>
                <PrimerIcon icon={ChevronDown} size="xs" />
              </PrimerButton>

              {branchMenuOpen ? (
                <div
                  style={{
                    backgroundColor: "var(--prm-bg)",
                    borderColor: "var(--prm-border)",
                  }}
                  className="prm-reveal absolute left-0 z-20 mt-1.5 w-52 overflow-hidden rounded-[6px] border shadow-lg sm:right-0 sm:left-auto"
                >
                  <div
                    style={{
                      backgroundColor: "var(--prm-bg-subtle)",
                      borderColor: "var(--prm-border)",
                    }}
                    className="border-b px-3 py-1.5 text-[11px] font-semibold text-[var(--prm-fg-muted)]"
                  >
                    {isZh ? "切换分支" : "Switch branches"}
                  </div>
                  {branches.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => {
                        setBranch(b);
                        setBranchMenuOpen(false);
                      }}
                      style={{
                        fontFamily: "var(--prm-font-mono)",
                        backgroundColor:
                          b === branch ? "var(--prm-blue-muted)" : "transparent",
                        color:
                          b === branch ? "var(--prm-blue-fg)" : "var(--prm-fg)",
                      }}
                      className="prm-row prm-focus flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs"
                    >
                      <span>{b}</span>
                      {b === branch ? <PrimerIcon icon={CheckCircle2} size="xs" /> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <PrimerButton
              variant="primary"
              size="md"
              onClick={() => setQueued((q) => !q)}
            >
              <PrimerIcon icon={GitMerge} size="sm" />
              <span>
                {queued
                  ? isZh
                    ? "已在合并队列 (#1)"
                    : "In Merge Queue (#1)"
                  : isZh
                    ? "加入合并队列"
                    : "Merge when ready"}
              </span>
            </PrimerButton>
          </div>
        </div>

        {/* TAB 1: Files Changed (File Tree + Diff Engine) */}
        {activeTab === "files" ? (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left Changed Files Tree */}
            <aside className="min-w-0 lg:col-span-3">
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="overflow-hidden rounded-[6px] border"
              >
                <div
                  style={{ borderColor: "var(--prm-border)" }}
                  className="border-b px-3 py-2 text-xs font-semibold text-[var(--prm-fg-strong)]"
                >
                  {isZh ? "变更文件树" : "Changed files"} ({DIFF_FILES.length})
                </div>
                <div className="divide-y divide-[var(--prm-border-muted)]">
                  {DIFF_FILES.map((file) => {
                    const active = file.path === selectedFile;
                    const shortName = file.path.split("/").pop() ?? file.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setSelectedFile(file.path)}
                        style={{
                          backgroundColor: active
                            ? "var(--prm-blue-muted)"
                            : "transparent",
                          color: active ? "var(--prm-blue-fg)" : "var(--prm-fg)",
                        }}
                        className="prm-row prm-focus flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left text-xs"
                      >
                        <div className="flex min-w-0 items-center gap-1.5">
                          <PrimerIcon icon={FileCode2} size="xs" />
                          <span
                            style={{ fontFamily: "var(--prm-font-mono)" }}
                            className="truncate font-medium"
                          >
                            {shortName}
                          </span>
                        </div>
                        <span className="prm-tabular shrink-0 text-[11px] font-semibold">
                          <span style={{ color: "var(--prm-green-fg)" }}>
                            +{file.additions}
                          </span>{" "}
                          <span style={{ color: "var(--prm-red-fg)" }}>
                            −{file.deletions}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Interactive Diff Engine */}
            <section className="min-w-0 space-y-4 lg:col-span-9">
              <PrimerCodeDiffEngine
                key={activeDiff.path}
                filePath={activeDiff.path}
                additions={activeDiff.additions}
                deletions={activeDiff.deletions}
                lines={activeDiff.lines}
                commentAfterIndex={4}
                locale={locale}
                initialComments={[
                  {
                    id: "rev-1",
                    author: "kaito-dev",
                    badge: "Owner",
                    timeZh: "12 分钟前",
                    timeEn: "12m ago",
                    bodyZh:
                      "流式 TextDecoder({ stream: true }) 完美规避了多字节中文字符在 chunk 边界被截断的问题，LGTM！",
                    bodyEn:
                      "Using TextDecoder with { stream: true } cleanly prevents multi-byte UTF-8 splits across chunk boundaries. LGTM!",
                  },
                ]}
              />
            </section>
          </div>
        ) : null}

        {/* TAB 2: Repository File Tree */}
        {activeTab === "code" ? (
          <div
            style={{
              backgroundColor: "var(--prm-bg)",
              borderColor: "var(--prm-border)",
            }}
            className="min-w-0 overflow-hidden rounded-[6px] border"
          >
            <div
              style={{
                backgroundColor: "var(--prm-bg-subtle)",
                borderColor: "var(--prm-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[var(--prm-fg-strong)]">
                  @maya-chen
                </span>
                <span className="text-[var(--prm-fg-muted)]">
                  feat(diff): stream zero-copy hunk tokenizer
                </span>
              </div>
              <span
                style={{ fontFamily: "var(--prm-font-mono)" }}
                className="prm-tabular text-[11.5px] text-[var(--prm-fg-muted)]"
              >
                9d4e21b · {branch}
              </span>
            </div>

            <div className="w-full min-w-0 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
                <tbody>
                  {REPO_TREE.map((entry) => (
                    <tr
                      key={entry.name}
                      style={{ borderColor: "var(--prm-border-muted)" }}
                      className="prm-row border-b last:border-b-0"
                    >
                      <td className="px-4 py-2.5 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <PrimerIcon
                            icon={entry.type === "dir" ? Folder : FileCode2}
                            size="sm"
                            className={
                              entry.type === "dir"
                                ? "text-[var(--prm-blue-fg)]"
                                : "text-[var(--prm-fg-muted)]"
                            }
                          />
                          <span className="font-medium text-[var(--prm-fg-strong)]">
                            {entry.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-xs text-[var(--prm-fg-muted)]">
                        {isZh ? entry.msgZh : entry.msgEn}
                      </td>
                      <td className="prm-tabular px-4 py-2.5 text-right text-xs text-[var(--prm-fg-muted)] whitespace-nowrap">
                        {entry.age}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {/* TAB 3: Checks & Merge Queue */}
        {activeTab === "checks" ? (
          <div className="grid gap-5 lg:grid-cols-12">
            <div
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="min-w-0 overflow-hidden rounded-[6px] border lg:col-span-8"
            >
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 text-xs font-semibold text-[var(--prm-fg-strong)]"
              >
                <span>{isZh ? "持续集成检查项" : "CI Workflow Checks"} (5/5)</span>
                <PrimerLabel tone="green">
                  {isZh ? "全部通过" : "All Passing"}
                </PrimerLabel>
              </div>
              <div className="divide-y divide-[var(--prm-border-muted)]">
                {CI_CHECKS.map((job) => (
                  <div
                    key={job.name}
                    className="prm-row flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[13px]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <PrimerIcon
                        icon={CheckCircle2}
                        size="sm"
                        className="text-[var(--prm-green-fg)]"
                      />
                      <span className="truncate font-medium text-[var(--prm-fg-strong)]">
                        {job.name}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-[var(--prm-fg-muted)]">
                      <span style={{ fontFamily: "var(--prm-font-mono)" }}>
                        {job.sha}
                      </span>
                      <span className="prm-tabular inline-flex items-center gap-1">
                        <PrimerIcon icon={Clock} size="xs" />
                        {job.duration}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-4">
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="space-y-3 rounded-[6px] border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-[var(--prm-fg-strong)]">
                    {isZh ? "Merge Queue 合并队列" : "Merge Queue"}
                  </h2>
                  <PrimerLabel tone={queued ? "purple" : "blue"}>
                    {queued ? "#1 Queued" : "Ready"}
                  </PrimerLabel>
                </div>
                <p className="text-xs leading-relaxed text-[var(--prm-fg-muted)]">
                  {isZh
                    ? "合并队列会在临时合并分支上重跑关键测试，确保 main 分支永远处于可发布绿灯状态。"
                    : "Merge Queue validates commits against latest main before fast-forwarding to keep production green."}
                </p>
                <PrimerButton
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setQueued((q) => !q)}
                >
                  <PrimerIcon icon={queued ? CheckCircle2 : Play} size="sm" />
                  <span>
                    {queued
                      ? isZh
                        ? "已排入队列 · 即将合入"
                        : "Queued for Merge"
                      : isZh
                        ? "立即加入合并队列"
                        : "Add to Merge Queue"}
                  </span>
                </PrimerButton>
              </div>
            </aside>
          </div>
        ) : null}
      </main>
    </PrimerThemeWrapper>
  );
}
