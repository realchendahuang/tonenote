import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { deflateRawSync } from "node:zlib";
import * as esbuild from "esbuild";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  ORDERED_COMPONENT_INDEX,
  ORDERED_PATTERN_INDEX,
} from "../../apps/web/src/components/docs/catalog-index.ts";
import { SYSTEM_TOPICS } from "../../apps/web/src/components/system/system-topics.ts";
import {
  AI_FLAGSHIP_PROMPT,
  AI_MACHINE_LINKS,
  AI_PROMPT_ITEMS,
} from "../../apps/web/src/data/ai-prompts.ts";
import {
  buildCatalogCopyForAiPrompt,
  buildSystemTopicCopyForAiPrompt,
  getCopiedLabel,
  getCopyForAiLabel,
  SYSTEM_TOPIC_DOC_PATHS,
} from "../../apps/web/src/lib/ai-copy-prompts.ts";
import {
  auditBrandComplianceRules,
  type Locale,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_UI_VERSION,
} from "../../packages/core/src/index.ts";
import {
  buildEmbeddedOfflineDocsSnapshot,
  buildProgressiveDocs,
  buildSlimApiCardMd,
  PROGRESSIVE_DOC_BUDGETS,
} from "../build-progressive-docs.ts";
import { minifyEmbeddedBrowserProbesInBundle } from "../build-static-site-assets.ts";
import {
  renderGeneratedTokensCss,
  renderToneTokenSlices,
  TONE_TOKEN_SLICE_IDS,
} from "../build-tokens.ts";
import { compileTonePlan, PLAN_MAX_BYTES, PLAN_STACKS } from "../skill-cli/plan.ts";
import { generateToneScaffold } from "../skill-cli/scaffold.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const CANONICAL_ORIGIN = "https://tonenote.chendahuang.com";
const ENTRY_TS = path.join(ROOT, "scripts/skill-cli/entry.ts");
const TOKENS_CSS = readFileSync(path.join(ROOT, "registry/systems/brands/tone/tokens.css"), "utf8");
const TOKENS_GENERATED_CSS = renderGeneratedTokensCss();
const DECLARED_VARS_LIST = [
  ...new Set([...TOKENS_GENERATED_CSS.matchAll(/(--tone-[a-z0-9-]+)\s*:/g)].map((m) => m[1]!)),
].sort();
const DECLARED_VARS_SET = new Set(DECLARED_VARS_LIST);

const BENCHMARK_ARCHETYPES = [
  "settings",
  "dashboard",
  "list-detail",
  "modal-form",
  "ai-chat",
] as const;

type BenchmarkArchetype = (typeof BENCHMARK_ARCHETYPES)[number];

interface BenchmarkScreenFixture {
  readonly archetype: BenchmarkArchetype;
  readonly fileName: string;
  readonly goldenCode: string;
  readonly dirtyLlmCode: string;
  readonly expectedDirtyRules: readonly string[];
  readonly expectedFixSnippets: readonly string[];
}

const BENCHMARK_SCREENS: readonly BenchmarkScreenFixture[] = [
  {
    archetype: "settings",
    fileName: "WorkspaceSettingsScreen.tsx",
    goldenCode: `"use client";
import * as React from "react";
import { TonePageHeader } from "@/components/tone/page-header";
import { ToneSettingsSection } from "@/components/tone/settings-section";
import { ToneButton } from "@/components/ui/button";
import { ToneConfirmDialog } from "@/components/ui/confirm-dialog";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneSwitch } from "@/components/ui/switch";
import { toneToast } from "@/components/ui/toaster";

export function WorkspaceSettingsScreen() {
  const [name, setName] = React.useState("ToneNote · Handbook");
  const [digest, setDigest] = React.useState(true);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        toneToast.success("Settings saved");
      }}
      className="mx-auto max-w-[780px] space-y-6 bg-[var(--tone-bg)] px-4 py-8"
    >
      <TonePageHeader
        title="Workspace settings"
        actions={
          <div className="flex items-center gap-2">
            <ToneButton type="button" variant="destructive" onClick={() => setConfirmOpen(true)}>
              Delete workspace
            </ToneButton>
            <ToneButton type="submit" variant="primary">
              Save changes
            </ToneButton>
          </div>
        }
      />
      <ToneSettingsSection title="General">
        <ToneField label="Workspace name" required>
          <ToneInput value={name} onChange={(e) => setName(e.target.value)} />
        </ToneField>
      </ToneSettingsSection>
      <ToneSettingsSection title="Notifications">
        <ToneSwitch checked={digest} onCheckedChange={setDigest} label="Weekly handbook digest" />
      </ToneSettingsSection>
      <ToneConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          toneToast.success("Workspace deleted");
        }}
        title="Delete workspace?"
        message="All 1,482 documents will be removed permanently."
        confirmLabel="Delete workspace"
      />
    </form>
  );
}
`,
    dirtyLlmCode: `export function DirtySettings() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 transition-all">
      <p className="text-[11px] uppercase tracking-widest text-gray-400">01 · WORKSPACE</p>
      <button
        type="button"
        onClick={() => window.confirm("Reset all workspace preferences?")}
        className="rounded-md bg-blue-600 px-4 py-2 text-white"
      >
        Submit
      </button>
    </div>
  );
}
`,
    expectedDirtyRules: ["TONE-001", "TONE-009", "TONE-011", "TONE-018", "TONE-019"],
    expectedFixSnippets: [
      "bg-[var(--tone-bg-surface)]",
      "rounded-[var(--tone-radius-md)]",
      "rounded-[var(--tone-radius-sm)]",
    ],
  },
  {
    archetype: "dashboard",
    fileName: "TelemetryDashboardScreen.tsx",
    goldenCode: `"use client";
import * as React from "react";
import { ToneChartCard, ToneLineAreaChart } from "@/components/tone/charts";
import { TonePageHeader } from "@/components/tone/page-header";
import { ToneBadge } from "@/components/ui/badge";
import { ToneButton } from "@/components/ui/button";
import { ToneDataTable, type ToneDataTableColumn } from "@/components/ui/data-table";
import { ToneKpiCard } from "@/components/ui/kpi-card";
import { ToneTabs } from "@/components/ui/tabs";

interface ServiceRow {
  id: string;
  name: string;
  status: "online" | "degraded";
  latencyMs: number;
}

const ROWS: ServiceRow[] = [
  { id: "r1", name: "Handbook sync", status: "online", latencyMs: 37 },
  { id: "r2", name: "Edge search", status: "degraded", latencyMs: 142 },
];

const COLS: ToneDataTableColumn<ServiceRow>[] = [
  { id: "name", header: "Service", cell: (r) => r.name },
  {
    id: "status",
    header: "Status",
    cell: (r) => <ToneBadge tone={r.status === "online" ? "success" : "warning"}>{r.status}</ToneBadge>,
  },
  {
    id: "latency",
    header: "p95",
    align: "right",
    cell: (r) => <span className="font-sans tone-tabular">{r.latencyMs} ms</span>,
  },
];

export function TelemetryDashboardScreen() {
  const [range, setRange] = React.useState<"7d" | "30d">("7d");
  return (
    <main className="mx-auto max-w-[1120px] space-y-6 bg-[var(--tone-bg)] px-4 py-8">
      <TonePageHeader
        title="Telemetry"
        actions={
          <div className="flex items-start gap-2">
            <ToneTabs
              items={[
                { value: "7d", label: "7d" },
                { value: "30d", label: "30d" },
              ]}
              value={range}
              onChange={setRange}
            />
            <ToneButton variant="secondary">Export CSV</ToneButton>
          </div>
        }
      />
      <section className="grid gap-4 sm:grid-cols-3">
        <ToneKpiCard label="Published docs" value={1482} delta="+1.83%" deltaTone="success" />
        <ToneKpiCard label="Monthly reads" value="418.6K" delta="+6.42%" deltaTone="success" />
        <ToneKpiCard label="Search p95" value="37 ms" delta="−4.12%" deltaTone="neutral" />
      </section>
      <ToneChartCard title="Sync throughput" metric="14,820" delta="+6.42%">
        <div className="overflow-hidden rounded-[inherit]">
          <ToneLineAreaChart
            height={180}
            labels={["Mon", "Tue", "Wed", "Thu"]}
            series={[{ id: "req", label: "Requests", data: [48, 62, 59, 74], area: true }]}
          />
        </div>
      </ToneChartCard>
      <ToneDataTable data={ROWS} columns={COLS} getRowId={(r) => r.id} searchKeys={["name"]} />
    </main>
  );
}
`,
    dirtyLlmCode: `export function DirtyDashboard() {
  return (
    <div className="rounded-[12px] bg-white p-4 shadow-md">
      <h2 className="font-bold text-gray-900">1,482</h2>
      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 bg-green-50 text-green-700">
        Healthy
      </span>
      <span className="text-[var(--tone-ink-muted)] opacity-50">Updated 2m ago</span>
    </div>
  );
}
`,
    expectedDirtyRules: ["TONE-003", "TONE-011", "TONE-012", "TONE-018"],
    expectedFixSnippets: [
      "rounded-[var(--tone-radius-md)]",
      "bg-[var(--tone-bg-surface)]",
      "rounded-[var(--tone-radius-pill)]",
      "shadow-[var(--tone-shadow-card)]",
    ],
  },
  {
    archetype: "list-detail",
    fileName: "DocumentsWorkspaceScreen.tsx",
    goldenCode: `"use client";
import * as React from "react";
import { ToneAppShell } from "@/components/tone/app-shell";
import { ToneEmptyState } from "@/components/tone/empty-state";
import { ToneButton } from "@/components/ui/button";
import { ToneDescriptions } from "@/components/ui/descriptions";
import { ToneInput } from "@/components/ui/input";
import { ToneSidebarNav } from "@/components/ui/sidebar-nav";

const DOCS = [
  { id: "doc-1", label: "Release checklist", owner: "Lin", updated: "Yesterday 16:42" },
  { id: "doc-2", label: "Sync cursor policy", owner: "Chen", updated: "Nov 28" },
];

export function DocumentsWorkspaceScreen() {
  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState("doc-1");
  const filtered = DOCS.filter((d) => d.label.toLowerCase().includes(query.toLowerCase()));
  const selected = filtered.find((d) => d.id === activeId) ?? filtered[0];

  return (
    <ToneAppShell
      sidebar={
        <div className="space-y-3 p-3">
          <ToneInput
            size="sm"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter docs"
            clearable
            onClear={() => setQuery("")}
          />
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 text-[13px] text-[var(--tone-ink-secondary)]">
              Published
            </span>
          </div>
          <ToneSidebarNav
            groups={[{ label: "Documents", items: filtered.map((d) => ({ id: d.id, label: d.label })) }]}
            activeId={selected?.id ?? ""}
            onSelect={setActiveId}
          />
        </div>
      }
    >
      <div className="p-6">
        {selected ? (
          <ToneDescriptions
            title={selected.label}
            items={[
              { label: "Owner", value: selected.owner },
              { label: "Updated", value: selected.updated },
            ]}
          />
        ) : (
          <ToneEmptyState
            illustration="search"
            title="No matching documents"
            action={
              <ToneButton variant="secondary" onClick={() => setQuery("")}>
                Reset filter
              </ToneButton>
            }
          />
        )}
      </div>
    </ToneAppShell>
  );
}
`,
    dirtyLlmCode: `export function DirtyListDetail() {
  return (
    <div className="bg-slate-50 text-slate-600 rounded-md p-3" style={{ cornerShape: "superellipse(1.35)" }}>
      <span className="inline-flex rounded-full px-3 py-1 text-[13px]">All docs</span>
    </div>
  );
}
`,
    expectedDirtyRules: ["TONE-011", "TONE-018"],
    expectedFixSnippets: [
      `cornerShape: "superellipse(1.06)"`,
      "rounded-[var(--tone-radius-pill)]",
      "rounded-[var(--tone-radius-sm)]",
    ],
  },
  {
    archetype: "modal-form",
    fileName: "CreateApiKeyModalScreen.tsx",
    goldenCode: `"use client";
import * as React from "react";
import { ToneButton } from "@/components/ui/button";
import { ToneConfirmDialog } from "@/components/ui/confirm-dialog";
import { ToneDialog } from "@/components/ui/dialog";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneTextarea } from "@/components/ui/textarea";

export function CreateApiKeyModalScreen() {
  const [open, setOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [name, setName] = React.useState("");

  return (
    <div className="flex items-center gap-2 bg-[var(--tone-bg)] p-6">
      <ToneButton variant="primary" onClick={() => setOpen(true)}>
        Create key
      </ToneButton>
      <ToneButton variant="destructive" onClick={() => setConfirmOpen(true)}>
        Delete key
      </ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Create API key"
        footer={
          <>
            <ToneButton variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </ToneButton>
            <ToneButton variant="primary" onClick={() => setOpen(false)}>
              Create key
            </ToneButton>
          </>
        }
      >
        <div className="space-y-4">
          <ToneField label="Key name" required>
            <ToneInput
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Production deploy"
            />
          </ToneField>
          <ToneField label="Notes">
            <ToneTextarea placeholder="Read-only telemetry scope" />
          </ToneField>
        </div>
      </ToneDialog>
      <ToneConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setConfirmOpen(false)}
        title="Delete API key?"
        message="Requests signed with this key will fail immediately."
        confirmLabel="Delete key"
      />
    </div>
  );
}
`,
    dirtyLlmCode: `export function DirtyModalForm() {
  return (
    <div className="bg-white rounded-xl shadow-xl p-6" style={{ borderRadius: "12px" }}>
      <button
        type="button"
        onClick={() => window.alert("Created")}
        className="bg-red-600 text-white rounded-lg px-4 py-2"
      >
        Delete
      </button>
    </div>
  );
}
`,
    expectedDirtyRules: ["TONE-011", "TONE-018", "TONE-019"],
    expectedFixSnippets: [
      "bg-[var(--tone-bg-surface)]",
      "rounded-[var(--tone-radius-lg)]",
      "rounded-[var(--tone-radius-md)]",
    ],
  },
  {
    archetype: "ai-chat",
    fileName: "AiWorkbenchScreen.tsx",
    goldenCode: `"use client";
import * as React from "react";
import { ToneCitationChip, ToneReasoningPanel, ToneSourcesBar } from "@/components/tone/ai";
import { ToneApprovalCard } from "@/components/ui/approval-card";
import { ToneChatMessage } from "@/components/ui/chat-message";
import { TonePromptComposer } from "@/components/ui/prompt-composer";
import { ToneToolTrace } from "@/components/ui/tool-trace";

const SOURCES = [
  {
    id: "src-1",
    index: 1,
    title: "Doc Sync Spec v3.4",
    domain: "tonenote.app",
    excerpt: "Opaque keyset cursors capped at 100 rows.",
    confidence: 0.95,
  },
];

export function AiWorkbenchScreen() {
  const [prompt, setPrompt] = React.useState("");
  const [approval, setApproval] = React.useState<"pending" | "approved" | "rejected">("pending");

  return (
    <main className="mx-auto flex min-h-screen max-w-[780px] flex-col bg-[var(--tone-bg)] px-4 py-6">
      <div className="flex-1 space-y-4">
        <ToneChatMessage role="user" content="Audit checkout latency and prepare a rollout." />
        <ToneReasoningPanel
          status="done"
          durationSec={2.4}
          steps={["Read edge telemetry index", "Verify p95 cache hit ratio"]}
        />
        <ToneToolTrace
          title="Checked p95 telemetry"
          steps={[{ id: "s1", label: "Read metrics", status: "done", durationMs: 37 }]}
        />
        <ToneChatMessage
          role="assistant"
          variant="bubble"
          content={
            <span>
              Edge caching lowered p95 from 142 ms to 37 ms
              <ToneCitationChip source={SOURCES[0]!} variant="pill" />
            </span>
          }
        />
        <ToneSourcesBar sources={SOURCES} />
        <ToneApprovalCard
          title="Deploy edge cache rule"
          riskLevel="medium"
          status={approval}
          onReject={() => setApproval("rejected")}
          onApprove={() => setApproval("approved")}
        />
      </div>
      <div className="sticky bottom-0 pt-4">
        <TonePromptComposer
          value={prompt}
          onChange={setPrompt}
          onSubmit={() => setPrompt("")}
          placeholder="Ask or describe a task..."
        />
      </div>
    </main>
  );
}
`,
    dirtyLlmCode: `import { Sparkles } from "lucide-react";
export function DirtyAiWorkbench({ onSend }: { onSend: () => void }) {
  return (
    <div className="rounded-2xl bg-purple-900 p-4 text-white">
      <span className="inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[12px]">
        <Sparkles size={14} /> AI Magic
      </span>
      <input onKeyDown={(e) => { if (e.key === "Enter") onSend(); }} />
    </div>
  );
}
`,
    expectedDirtyRules: ["TONE-011", "TONE-018", "TONE-019", "TONE-024"],
    expectedFixSnippets: ["rounded-[var(--tone-radius-xl)]", "rounded-[var(--tone-radius-pill)]"],
  },
];

function encodeDeflateB64(raw: string): string {
  return `deflate-b64:${deflateRawSync(Buffer.from(raw, "utf8"), { level: 9 }).toString("base64")}`;
}

const tempDirs: string[] = [];
function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

async function runCli(
  cliPath: string,
  args: readonly string[],
  opts: { env?: NodeJS.ProcessEnv; cwd?: string } = {}
): Promise<{ status: number | null; stdout: string; stderr: string }> {
  return await new Promise((resolveRun, rejectRun) => {
    const child = spawn(process.execPath, [cliPath, ...args], {
      cwd: opts.cwd ?? ROOT,
      env: { ...process.env, ...opts.env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf8");
    });
    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf8");
    });
    child.on("error", rejectRun);
    child.on("close", (status) => resolveRun({ status, stdout, stderr }));
  });
}

describe("Real-World 5-Screen AI-Native Benchmark (G² MUST + Docs/CLI Budgets)", () => {
  let bundleDir = "";
  let compiledCliPath = "";

  beforeAll(() => {
    bundleDir = mkdtempSync(path.join(tmpdir(), "tone-r5-bench-cli-"));
    compiledCliPath = path.join(bundleDir, "tone.mjs");

    const allSlices = renderToneTokenSlices();
    const tokenSlicesPayload = JSON.stringify({
      tokensCss: TOKENS_GENERATED_CSS,
      slices: Object.fromEntries(
        TONE_TOKEN_SLICE_IDS.map((id) => [
          id,
          { css: allSlices[id].css, jsonData: allSlices[id].jsonData },
        ])
      ),
    });
    const embeddedDocsPayload = JSON.stringify(
      buildEmbeddedOfflineDocsSnapshot(CANONICAL_ORIGIN, TONE_UI_VERSION)
    );

    const built = esbuild.buildSync({
      entryPoints: [ENTRY_TS],
      bundle: true,
      minify: true,
      treeShaking: true,
      legalComments: "none",
      format: "esm",
      platform: "node",
      target: ["node18"],
      write: false,
      define: {
        __TONE_ORIGIN__: JSON.stringify(CANONICAL_ORIGIN),
        __TONE_BUILD_HASH__: JSON.stringify("r5-benchmark-hash"),
        __TONE_DECLARED_VARS__: JSON.stringify(DECLARED_VARS_LIST),
        __TONE_INSPECTOR_CORE__: JSON.stringify(
          encodeDeflateB64("globalThis.__toneVerifyInspect=()=>{};")
        ),
        __TONE_COMPARE_TEMPLATE__: JSON.stringify(encodeDeflateB64("<!doctype html><html></html>")),
        __TONE_TOKEN_SLICES__: JSON.stringify(encodeDeflateB64(tokenSlicesPayload)),
        __TONE_EMBEDDED_DOCS__: JSON.stringify(encodeDeflateB64(embeddedDocsPayload)),
      },
    });
    const code = minifyEmbeddedBrowserProbesInBundle(built.outputFiles[0]?.text ?? "");
    writeFileSync(compiledCliPath, code, "utf8");
  });

  afterAll(() => {
    if (bundleDir) rmSync(bundleDir, { recursive: true, force: true });
  });

  afterEach(() => {
    while (tempDirs.length > 0) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  it("validates all 5 golden real-world screens with 0 MUST / 0 SHOULD violations via auditBrandComplianceRules and compiled tone.mjs", async () => {
    expect(TONE_TOTAL_AUDIT_RULE_COUNT).toBe(53);
    const workDir = makeTempDir("tone-r5-golden-");
    const env = { HOME: workDir, TONE_UI_CACHE_DIR: path.join(workDir, "cache") };

    for (const screen of BENCHMARK_SCREENS) {
      const res = auditBrandComplianceRules({
        slug: "tone",
        filePath: screen.fileName,
        code: screen.goldenCode,
        mode: "align",
        declaredVars: DECLARED_VARS_SET,
      });
      expect(res.violations).toEqual([]);
      expect(res.mustCount).toBe(0);
      expect(res.shouldCount).toBe(0);
      expect(res.passed).toBe(true);

      writeFileSync(path.join(workDir, screen.fileName), screen.goldenCode, "utf8");
    }

    const cliAudit = await runCli(compiledCliPath, ["audit", workDir, "--json"], {
      env,
      cwd: workDir,
    });
    expect(cliAudit.status).toBe(0);
    const parsed = JSON.parse(cliAudit.stdout) as {
      passed: boolean;
      mustCount: number;
      shouldCount: number;
      filesChecked: number;
    };
    expect(parsed.passed).toBe(true);
    expect(parsed.filesChecked).toBe(5);
    expect(parsed.mustCount).toBe(0);
    expect(parsed.shouldCount).toBe(0);

    // Also verify strict --align project gate with full Tone foundation (tokens + fonts + dark mode)
    writeFileSync(
      path.join(workDir, "globals.css"),
      `@import "./tone.css";\n@import "./fonts.css";\n:root { --tone-font-sans: "MiSans", sans-serif; }\n[data-tone-mode="dark"] { color-scheme: dark; }\n`,
      "utf8"
    );
    writeFileSync(
      path.join(workDir, "layout.tsx"),
      `export function RootLayout({ children }: { children: React.ReactNode }) {\n  return <div className="tone-app bg-[var(--tone-bg)] text-[var(--tone-ink)]" data-tone-mode="light">{children}</div>;\n}\n`,
      "utf8"
    );
    const alignAudit = await runCli(
      compiledCliPath,
      ["audit", workDir, "--align", "--receipt", "--json"],
      {
        env,
        cwd: workDir,
      }
    );
    expect(alignAudit.status).toBe(0);
    const alignJson = JSON.parse(alignAudit.stdout) as {
      passed: boolean;
      mustCount: number;
      shouldCount: number;
      alignmentScore: number;
    };
    expect(alignJson.passed).toBe(true);
    expect(alignJson.mustCount).toBe(0);
    expect(alignJson.shouldCount).toBe(0);
    expect(alignJson.alignmentScore).toBeGreaterThanOrEqual(95);
  });

  it("catches G² MUST & LLM pitfalls across all 5 dirty screens in default mode and deterministically repairs them with tone.mjs fix", async () => {
    const workDir = makeTempDir("tone-r5-dirty-");
    const env = { HOME: workDir, TONE_UI_CACHE_DIR: path.join(workDir, "cache") };

    for (const screen of BENCHMARK_SCREENS) {
      const filePath = path.join(workDir, screen.fileName);
      writeFileSync(filePath, screen.dirtyLlmCode, "utf8");

      // Default (standard) mode MUST already hard-fail on G² violations (TONE-018:MUST)
      const standardRes = await runCli(compiledCliPath, ["audit", filePath, "--json"], {
        env,
        cwd: workDir,
      });
      expect(standardRes.status).toBe(1);
      const standardJson = JSON.parse(standardRes.stdout) as {
        mustCount: number;
        findings: Array<{ violations: Array<{ ruleId: string; level: string }> }>;
      };
      const violations = standardJson.findings[0]?.violations ?? [];
      expect(violations.some((v) => v.ruleId === "TONE-018" && v.level === "MUST")).toBe(true);

      // Full --align audit catches every expected recurring LLM pitfall
      const alignRes = auditBrandComplianceRules({
        slug: "tone",
        filePath: screen.fileName,
        code: screen.dirtyLlmCode,
        mode: "align",
        declaredVars: DECLARED_VARS_SET,
      });
      const ruleIds = new Set(alignRes.violations.map((v) => v.ruleId));
      for (const expectedRule of screen.expectedDirtyRules) {
        expect(ruleIds.has(expectedRule)).toBe(true);
      }

      // tone.mjs fix --write auto-repairs Tailwind/G²/palette/capsule pitfalls
      const fixRes = await runCli(compiledCliPath, ["fix", filePath, "--write", "--json"], {
        env,
        cwd: workDir,
      });
      expect(fixRes.status).toBe(0);
      const fixJson = JSON.parse(fixRes.stdout) as { totalReplacements: number };
      expect(fixJson.totalReplacements).toBeGreaterThan(0);
      const fixedCode = readFileSync(filePath, "utf8");
      for (const snippet of screen.expectedFixSnippets) {
        expect(fixedCode).toContain(snippet);
      }
      const afterFix = auditBrandComplianceRules({
        slug: "tone",
        filePath: screen.fileName,
        code: fixedCode,
        mode: "align",
        declaredVars: DECLARED_VARS_SET,
      });
      if (screen.archetype === "modal-form") {
        // Inline style={{ borderRadius: "12px" }} remains hard-gated as TONE-018:MUST for manual fix
        expect(afterFix.violations.some((v) => v.ruleId === "TONE-018" && v.level === "MUST")).toBe(
          true
        );
      } else {
        // All Tailwind radii, shadows, superellipse(1.35) & non-circular rounded-full are 100% auto-repaired
        expect(afterFix.violations.some((v) => v.ruleId === "TONE-018")).toBe(false);
        expect(afterFix.mustCount).toBeLessThan(alignRes.mustCount);
      }
    }
  });

  it("enforces strict byte budgets, G² MUST clarity, and 0-violation outputs across plan, scaffold, and L0–L2 progressive docs", () => {
    // 1. All 5 benchmark archetypes x 3 stacks in plan & scaffold
    for (const arch of BENCHMARK_ARCHETYPES) {
      for (const stack of PLAN_STACKS) {
        const plan = compileTonePlan({
          goal: arch,
          stack,
          origin: CANONICAL_ORIGIN,
          scriptPath: "tone.mjs",
        });
        expect(plan.bytes).toBeLessThanOrEqual(PLAN_MAX_BYTES);

        const scaffold = generateToneScaffold({
          archetype: arch,
          stack,
          origin: CANONICAL_ORIGIN,
          scriptPath: "tone.mjs",
          declaredVars: DECLARED_VARS_SET,
        });
        expect(scaffold.audit.violations).toEqual([]);
        expect(scaffold.audit.passed).toBe(true);
        expect(scaffold.audit.mustCount).toBe(0);
        expect(scaffold.audit.shouldCount).toBe(0);
      }
    }

    // 2. Full L0–L2 progressive docs build into temp dir: verify strict byte budgets & G² clarity
    const docsDir = makeTempDir("tone-r5-pdocs-");
    mkdirSync(docsDir, { recursive: true });
    buildProgressiveDocs({
      toneRegistryDir: docsDir,
      tokensCss: TOKENS_CSS,
      items: [],
      components: [],
      contentHash: "r5-bench",
      version: TONE_UI_VERSION,
      origin: CANONICAL_ORIGIN,
      githubRepoBase: "https://github.com/realchendahuang/tonenote",
    });

    const startMd = readFileSync(path.join(docsDir, "start.md"), "utf8");
    const liteMd = readFileSync(path.join(docsDir, "lite.md"), "utf8");
    const elevationMd = readFileSync(path.join(docsDir, "tokens/elevation.md"), "utf8");
    const layoutRuleMd = readFileSync(path.join(docsDir, "rules/layout.md"), "utf8");

    expect(Buffer.byteLength(startMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.startMaxBytes
    );
    expect(Buffer.byteLength(liteMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.liteMaxBytes
    );
    expect(Buffer.byteLength(elevationMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes
    );
    expect(Buffer.byteLength(layoutRuleMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes
    );

    // G² MUST + --tone-g2-scale + rounded-[inherit] + zero-clamping clarity across L0/L1
    expect(startMd).toContain("G² MUST");
    expect(startMd).toContain("rounded-[inherit]");
    expect(liteMd).toContain("--tone-g2-scale");
    expect(liteMd).toContain("superellipse(1.06)");
    expect(liteMd).toContain("rounded-[inherit]");
    expect(elevationMd).toContain("--tone-g2-scale");
    expect(elevationMd).toContain("rounded-[inherit]");
    expect(elevationMd).toContain("r <= min(w,h) * 0.42");
    expect(layoutRuleMd).toContain("G² Is Default `MUST`");
    expect(layoutRuleMd).toContain("--tone-g2-scale");
    expect(layoutRuleMd).toContain("rounded-[inherit]");
    expect(layoutRuleMd).toContain("r <= min(w,h) * 0.42");

    // All 5 benchmark L2 recipes fit within budget and their `✅ After` TSX blocks pass 0 MUST / 0 SHOULD
    for (const arch of BENCHMARK_ARCHETYPES) {
      const recipeMd = readFileSync(path.join(docsDir, `recipes/${arch}.md`), "utf8");
      expect(Buffer.byteLength(recipeMd, "utf8")).toBeLessThanOrEqual(
        PROGRESSIVE_DOC_BUDGETS.recipeMaxBytes
      );

      const afterSection = recipeMd.split("## ✅ After")[1] ?? "";
      const tsxMatch = afterSection.match(/```tsx\n([\s\S]*?)```/);
      expect(tsxMatch).toBeTruthy();
      const afterCode = tsxMatch![1]!;
      const auditRes = auditBrandComplianceRules({
        slug: "tone",
        filePath: `recipe-${arch}.tsx`,
        code: afterCode,
        mode: "align",
        declaredVars: DECLARED_VARS_SET,
      });
      expect(auditRes.violations).toEqual([]);
      expect(auditRes.mustCount).toBe(0);
      expect(auditRes.shouldCount).toBe(0);
    }

    // R6 progressive doc guardrails: a11y.md, layout.md, vue.md, html.md stay within budget
    const a11yRuleMd = readFileSync(path.join(docsDir, "rules/a11y.md"), "utf8");
    const vueStackMd = readFileSync(path.join(docsDir, "stacks/vue.md"), "utf8");
    const htmlStackMd = readFileSync(path.join(docsDir, "stacks/html.md"), "utf8");
    expect(Buffer.byteLength(a11yRuleMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes
    );
    expect(Buffer.byteLength(vueStackMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes
    );
    expect(Buffer.byteLength(htmlStackMd, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes
    );
    expect(a11yRuleMd).toContain("e.keyCode === 229");
    expect(a11yRuleMd).toContain(".tone-focus-inset");
    expect(a11yRuleMd).toContain("Nested Overlay `Esc` Isolation");
    expect(a11yRuleMd).toContain("@media (hover: hover)");
    expect(a11yRuleMd).toContain("border-s");
    expect(layoutRuleMd).toContain("Above-the-Fold Task Discipline");
    expect(layoutRuleMd).toContain("@media (hover: hover)");
    expect(vueStackMd).toContain("e.isComposing || e.keyCode === 229");
    expect(htmlStackMd).toContain("@media (hover: hover)");

    // API card primary-import regression: slug-matched primary export must rank first in Import & Exports
    const dialogCard = buildSlimApiCardMd(
      {
        name: "dialog",
        title: "Tone UI Dialog",
        description: "Modal dialog",
        layer: "L1",
        repoPath: "registry/systems/brands/tone/modules/ui/dialog.tsx",
        dependencies: [],
        registryDependencies: [],
      },
      [
        {
          name: "ToneDialogAction",
          source: "registry/systems/brands/tone/modules/ui/dialog.tsx",
          kind: "component",
          category: "feedback",
          layer: "L1",
          registryItem: "dialog",
          description: "Dialog action button",
          installCommand: "npx shadcn@latest add @tone/dialog",
          props: [{ name: "variant", type: "string", required: false }],
        },
        {
          name: "ToneDialog",
          source: "registry/systems/brands/tone/modules/ui/dialog.tsx",
          kind: "component",
          category: "feedback",
          layer: "L1",
          registryItem: "dialog",
          description: "Modal dialog",
          installCommand: "npx shadcn@latest add @tone/dialog",
          props: [{ name: "open", type: "boolean", required: true }],
        },
      ],
      "feedback",
      {
        origin: CANONICAL_ORIGIN,
        githubRepoBase: "https://github.com/realchendahuang/tonenote/blob/main",
        contentHash: "r6-test",
      }
    );
    expect(dialogCard).toContain('import { ToneDialog } from "@/components/ui/dialog"');
    expect(dialogCard.indexOf("### `ToneDialog`")).toBeLessThan(
      dialogCard.indexOf("### `ToneDialogAction`")
    );
    expect(dialogCard).toContain("isolate nested `Esc`");
  });

  it("validates R6 stress scenarios (RTL Arabic, Nested Dialog+Select+IME, Compact+20px, Vue SFC & Vanilla HTML) with 0 MUST/SHOULD golden and deterministic tone.mjs fix healing", async () => {
    interface StressFixture {
      readonly id: string;
      readonly fileName: string;
      readonly goldenCode: string;
      readonly dirtyCode: string;
      readonly expectedFixSnippets: readonly string[];
    }

    const STRESS_FIXTURES: readonly StressFixture[] = [
      {
        id: "rtl-arabic",
        fileName: "RtlArabicWorkspaceScreen.tsx",
        goldenCode: `"use client";
import * as React from "react";
import { ToneBadge } from "@/components/ui/badge";
import { ToneButton } from "@/components/ui/button";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "@/components/ui/card";

export function RtlArabicWorkspaceScreen() {
  return (
    <main dir="rtl" lang="ar" className="mx-auto max-w-[840px] space-y-6 bg-[var(--tone-bg)] px-4 py-8 text-start">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--tone-border)] pb-4">
        <h1 className="text-[length:calc(22px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          إعدادات مساحة العمل
        </h1>
        <ToneButton variant="primary">حفظ التغييرات</ToneButton>
      </header>
      <ToneCard>
        <ToneCardHeader>
          <ToneCardTitle>المزامنة الطرفية</ToneCardTitle>
        </ToneCardHeader>
        <ToneCardContent className="flex items-center justify-between gap-3 border-s border-[var(--tone-border-subtle)] ps-4">
          <span className="text-[14px] text-[var(--tone-ink-secondary)]">زمن الاستجابة</span>
          <div className="flex items-center gap-2">
            <span className="font-sans tone-tabular text-[14px] text-[var(--tone-ink)]">37 ms</span>
            <ToneBadge tone="success">متصل</ToneBadge>
          </div>
        </ToneCardContent>
      </ToneCard>
    </main>
  );
}
`,
        dirtyCode: `export function DirtyRtlArabic() {
  return (
    <div dir="rtl" className="bg-white rounded-lg p-4 shadow-md">
      <span className="inline-flex rounded-full px-3 py-1 bg-emerald-100 text-emerald-700">متصل</span>
    </div>
  );
}
`,
        expectedFixSnippets: [
          "bg-[var(--tone-bg-surface)]",
          "rounded-[var(--tone-radius-md)]",
          "rounded-[var(--tone-radius-pill)]",
          "shadow-[var(--tone-shadow-card)]",
        ],
      },
      {
        id: "nested-dialog-ime",
        fileName: "NestedModalImeScreen.tsx",
        goldenCode: `"use client";
import * as React from "react";
import { ToneButton } from "@/components/ui/button";
import { ToneDialog } from "@/components/ui/dialog";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneSelect } from "@/components/ui/select";

export function NestedModalImeScreen() {
  const [open, setOpen] = React.useState(false);
  const [region, setRegion] = React.useState("ap-east");
  const [tag, setTag] = React.useState("");

  return (
    <div className="bg-[var(--tone-bg)] p-6">
      <ToneButton variant="primary" onClick={() => setOpen(true)}>
        Configure cluster
      </ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Deploy cluster"
        footer={
          <ToneButton variant="primary" onClick={() => setOpen(false)}>
            Save cluster
          </ToneButton>
        }
      >
        <div className="space-y-4">
          <ToneField label="Region">
            <ToneSelect
              value={region}
              onValueChange={setRegion}
              options={[
                { value: "ap-east", label: "Tokyo · ap-east" },
                { value: "eu-central", label: "Frankfurt · eu-central" },
              ]}
            />
          </ToneField>
          <ToneField label="Release label">
            <ToneInput
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                if (e.key === "Enter") setOpen(false);
              }}
              placeholder="输入中文发布标签"
            />
          </ToneField>
        </div>
      </ToneDialog>
    </div>
  );
}
`,
        dirtyCode: `export function DirtyNestedModalIme({ onSave }: { onSave: () => void }) {
  return (
    <div className="fixed inset-0 z-[9999] rounded-xl bg-white p-6 shadow-md">
      <input
        className="rounded-md border border-gray-300 px-3 py-2"
        onKeyDown={(e) => {
          if (e.key === "Enter") onSave();
        }}
      />
    </div>
  );
}
`,
        expectedFixSnippets: [
          "rounded-[var(--tone-radius-lg)]",
          "rounded-[var(--tone-radius-sm)]",
          "bg-[var(--tone-bg-surface)]",
        ],
      },
      {
        id: "compact-20px",
        fileName: "CompactLargeFontScreen.tsx",
        goldenCode: `"use client";
import * as React from "react";
import { ToneButton } from "@/components/ui/button";
import { ToneKpiCard } from "@/components/ui/kpi-card";

export function CompactLargeFontScreen() {
  return (
    <section
      data-tone-density="compact"
      data-tone-font-size="20"
      className="mx-auto max-w-[960px] space-y-4 bg-[var(--tone-bg)] p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          Edge quotas
        </h1>
        <ToneButton size="sm" variant="primary">
          Raise limit
        </ToneButton>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <ToneKpiCard label="Active tokens" value={1482} delta="+1.83%" deltaTone="success" />
        <ToneKpiCard label="Burst latency" value="37 ms" delta="−4.12%" deltaTone="neutral" />
      </div>
    </section>
  );
}
`,
        dirtyCode: `export function DirtyCompactLargeFont() {
  return (
    <div data-tone-density="compact" className="rounded-[12px] bg-white p-3">
      <span className="rounded-sm bg-gray-100 px-2 py-1 text-[10px]">Quota</span>
    </div>
  );
}
`,
        expectedFixSnippets: [
          "rounded-[var(--tone-radius-md)]",
          "rounded-[var(--tone-radius-sm)]",
          "bg-[var(--tone-bg-surface)]",
        ],
      },
      {
        id: "vue-sfc",
        fileName: "SettingsPanel.vue",
        goldenCode: `<script setup lang="ts">
import { ref } from "vue";
const title = ref("ToneNote · Handbook");
function onKeydown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
}
</script>

<template>
  <section class="tone-app rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
    <h2 class="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
      Workspace settings
    </h2>
    <input
      v-model="title"
      class="tone-input tone-focus mt-3 w-full"
      @keydown="onKeydown"
    />
  </section>
</template>
`,
        dirtyCode: `<template>
  <div class="rounded-xl bg-white p-4 shadow-md">
    <span class="inline-flex rounded-full px-3 py-1 text-[13px]">Draft</span>
  </div>
</template>
`,
        expectedFixSnippets: [
          "rounded-[var(--tone-radius-lg)]",
          "bg-[var(--tone-bg-surface)]",
          "rounded-[var(--tone-radius-pill)]",
          "shadow-[var(--tone-shadow-card)]",
        ],
      },
      {
        id: "vanilla-html",
        fileName: "billing-card.html",
        goldenCode: `<!doctype html>
<html lang="en">
  <body class="tone-app bg-[var(--tone-bg)] text-[var(--tone-ink)]">
    <main class="tone-page tone-stack">
      <section class="tone-card rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
        <header class="flex items-center justify-between gap-3">
          <h1>Usage summary</h1>
          <span class="font-sans tone-tabular">1,482 seats</span>
        </header>
        <button type="button" class="tone-btn tone-focus mt-4" data-variant="primary">
          Download invoice
        </button>
      </section>
    </main>
  </body>
</html>
`,
        dirtyCode: `<div class="rounded-lg bg-white p-4 shadow-md" style="corner-shape: superellipse(1.35)">
  <span class="inline-flex rounded-full px-2.5 py-0.5">Active</span>
</div>
`,
        expectedFixSnippets: [
          "rounded-[var(--tone-radius-md)]",
          "bg-[var(--tone-bg-surface)]",
          "superellipse(1.06)",
          "rounded-[var(--tone-radius-pill)]",
        ],
      },
    ];

    const goldenDir = makeTempDir("tone-r6-stress-golden-");
    const dirtyDir = makeTempDir("tone-r6-stress-dirty-");
    const env = { HOME: goldenDir, TONE_UI_CACHE_DIR: path.join(goldenDir, "cache") };

    for (const fx of STRESS_FIXTURES) {
      const goldenRes = auditBrandComplianceRules({
        slug: "tone",
        filePath: fx.fileName,
        code: fx.goldenCode,
        mode: "align",
        declaredVars: DECLARED_VARS_SET,
      });
      expect(goldenRes.violations).toEqual([]);
      expect(goldenRes.mustCount).toBe(0);
      expect(goldenRes.shouldCount).toBe(0);
      writeFileSync(path.join(goldenDir, fx.fileName), fx.goldenCode, "utf8");

      const dirtyPath = path.join(dirtyDir, fx.fileName);
      writeFileSync(dirtyPath, fx.dirtyCode, "utf8");

      const stdAudit = await runCli(compiledCliPath, ["audit", dirtyPath, "--json"], {
        env,
        cwd: dirtyDir,
      });
      expect(stdAudit.status).toBe(1);
      const stdJson = JSON.parse(stdAudit.stdout) as {
        findings: Array<{ violations: Array<{ ruleId: string; level: string }> }>;
      };
      expect(
        (stdJson.findings[0]?.violations ?? []).some(
          (v) => v.ruleId === "TONE-018" && v.level === "MUST"
        )
      ).toBe(true);

      const fixRun = await runCli(compiledCliPath, ["fix", dirtyPath, "--write", "--json"], {
        env,
        cwd: dirtyDir,
      });
      expect(fixRun.status).toBe(0);
      const fixedCode = readFileSync(dirtyPath, "utf8");
      for (const snippet of fx.expectedFixSnippets) {
        expect(fixedCode).toContain(snippet);
      }
      const afterFix = auditBrandComplianceRules({
        slug: "tone",
        filePath: fx.fileName,
        code: fixedCode,
        mode: "align",
        declaredVars: DECLARED_VARS_SET,
      });
      expect(afterFix.violations.some((v) => v.ruleId === "TONE-018")).toBe(false);
    }

    const goldenCli = await runCli(compiledCliPath, ["audit", goldenDir, "--json"], {
      env,
      cwd: goldenDir,
    });
    expect(goldenCli.status).toBe(0);
    const goldenJson = JSON.parse(goldenCli.stdout) as {
      passed: boolean;
      mustCount: number;
      shouldCount: number;
      filesChecked: number;
    };
    expect(goldenJson.passed).toBe(true);
    expect(goldenJson.filesChecked).toBe(STRESS_FIXTURES.length);
    expect(goldenJson.mustCount).toBe(0);
    expect(goldenJson.shouldCount).toBe(0);
  });

  it("verifies Copy-for-AI prompts across every Component, Pattern, System Topic, and /ai prompt have zero 404 URLs and full 10-locale guardrail coverage", () => {
    const publicDir = path.join(ROOT, "apps/web/public");
    const originRe = /https:\/\/tonenote\.chendahuang\.com(\/[a-zA-Z0-9._~:/?#[\]@!$&'*+,;=%-]+)/g;
    const allUrls = new Set<string>();
    const collectUrls = (text: string) => {
      for (const m of text.matchAll(originRe)) {
        const clean = m[1]!.replace(/[.,;:）)。，、]+$/, "");
        if (!clean.endsWith("/")) allUrls.add(clean);
      }
    };

    // 1. Every Component & Pattern detail page prompt resolves cleanly
    const allCatalogEntries = [...ORDERED_COMPONENT_INDEX, ...ORDERED_PATTERN_INDEX];
    expect(allCatalogEntries.length).toBeGreaterThanOrEqual(200);
    for (const entry of allCatalogEntries) {
      const prompt = buildCatalogCopyForAiPrompt({
        locale: "en",
        displayName: entry.name,
        exportName: entry.exportName,
        slug: entry.slug,
      });
      collectUrls(prompt);
    }

    // 2. Every System / Guideline topic maps explicitly in SYSTEM_TOPIC_DOC_PATHS and resolves cleanly
    for (const topic of SYSTEM_TOPICS) {
      expect(SYSTEM_TOPIC_DOC_PATHS[topic.slug]).toBeTruthy();
      const prompt = buildSystemTopicCopyForAiPrompt({
        locale: "en",
        slug: topic.slug,
        title: topic.titleEn,
      });
      collectUrls(prompt);
    }

    // 3. All 10 locales produce non-empty, pitfall-hardened prompts & UI labels
    const allTenLocales: readonly Locale[] = [
      "zh",
      "zh-tw",
      "en",
      "ja",
      "ko",
      "fr",
      "de",
      "es",
      "pt",
      "ar",
    ];
    for (const locale of allTenLocales) {
      expect(getCopyForAiLabel(locale).length).toBeGreaterThan(0);
      expect(getCopiedLabel(locale).length).toBeGreaterThan(0);
      const compPrompt = buildCatalogCopyForAiPrompt({
        locale,
        displayName: "Dialog",
        exportName: "ToneDialog",
        slug: "dialog",
      });
      expect(compPrompt).toContain("--tone-*");
      expect(compPrompt).toContain("G²");
      expect(compPrompt).toContain("isComposing");
      expect(compPrompt).toContain("tone.mjs audit --fix");
      collectUrls(compPrompt);

      const topicPrompt = buildSystemTopicCopyForAiPrompt({
        locale,
        slug: "shape",
        title: "Shape",
      });
      expect(topicPrompt).toContain("TONE-018");
      expect(topicPrompt).toContain("tone.mjs audit --fix --align");
      collectUrls(topicPrompt);
    }

    // 4. Every /ai page prompt URL resolves cleanly on disk
    for (const loc of ["zh", "zh-tw", "en"] as const) {
      collectUrls(AI_FLAGSHIP_PROMPT.buildPrompt(loc, ""));
      for (const item of AI_PROMPT_ITEMS) {
        const opts = item.options?.length ? item.options.map((o) => o.id) : [""];
        for (const opt of opts) collectUrls(item.buildPrompt(loc, opt));
      }
    }
    for (const link of AI_MACHINE_LINKS) {
      if (link.href.startsWith("/")) allUrls.add(link.href);
    }

    const brokenUrls = [...allUrls].filter((urlPath) => !existsSync(path.join(publicDir, urlPath)));
    expect(brokenUrls).toEqual([]);
  });
});
