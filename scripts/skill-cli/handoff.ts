/* ==========================================================================
 * Tone UI Skill CLI — AI-to-AI Sanitized Handoff & Verdict Gate (`handoff`)
 *
 * Mechanically solves the #1 failure mode in AI-to-AI UI collaboration
 * (accidental context leakage & unstructured Author <-> Critic ping-pong):
 *   1. `--to reviewer` — Blind Visual Critic sanitized packet (withholds
 *      source code, git diffs, author rationale, and prior scores).
 *   2. `--to ux` — Blind UX Walkthrough sanitized packet (withholds source
 *      code, TASK.md, click scripts, author rationale, and bug lists).
 *   3. `--to worker` — Parallel Multi-Agent Worker Contract with disjoint
 *      file ownership, zero concurrent codegen rule, G²/11-Principles guard,
 *      and deterministic `[done]` return format.
 *   4. `--validate-verdict <file|->` — Validates Critic/UX JSON verdicts
 *      and triggers the 2-round Anti-Oscillation Circuit Breaker.
 *
 * Security & Zero-Surprise:
 *   - 100% offline, zero external dependencies, read-only by default (stdout).
 *   - Writes files ONLY when `--write` is explicitly passed (guarded by
 *     `.tone/.gitignore` via `ensureToneWorkdirForPath`).
 * ========================================================================== */

import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { TONE_UI_DISPLAY_VERSION, TONE_UI_VERSION } from "../../packages/core/src/types.ts";
import {
  atomicWriteFile,
  ensureToneWorkdirForPath,
  pathExists,
  readTextIfExists,
  shellQuote,
} from "./workspace.ts";

export type HandoffTargetRole = "reviewer" | "ux" | "worker";
export type ReviewMode = "scored" | "unscored";
export type VerdictDecision = "pass" | "patch" | "redo";
export type UxFrictionType = "blocked" | "misled" | "hesitated";

export const MAX_REVIEW_ROUNDS = 2;
export const MAX_REVIEWER_BLOCKERS = 5;
export const MAX_UX_BLOCKERS = 3;
export const MAX_FIELD_BYTES = 4_096;

export const REVIEWER_WITHHELD = [
  "source_code",
  "git_diff",
  "author_rationale",
  "prior_scores",
] as const;

export const UX_WITHHELD = [
  "source_code",
  "task_md",
  "click_scripts",
  "author_rationale",
  "bug_lists",
] as const;

export const WORKER_DEFAULT_FORBID = [
  "skills/tone-ui/**",
  "apps/web/public/**",
  "concurrent build:registry or codegen",
] as const;

const SOURCE_FILE_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".vue",
  ".svelte",
  ".css",
  ".scss",
  ".less",
  ".html",
  ".htm",
]);

const IMAGE_EXTENSIONS = new Set([".webp", ".png", ".jpg", ".jpeg"]);

const BIDI_OVERRIDE_RE = /[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g;

/**
 * Strips ANSI terminal escape codes, NUL/control bytes, and Unicode bidirectional
 * override characters from untrusted remote or cross-agent text while preserving
 * all valid Markdown, Latin, and CJK content.
 */
export function sanitizeUntrustedText(raw: string): string {
  // Remove ANSI CSI / OSC / single-char ESC sequences without triggering no-control-regex lint rules.
  let stripped = "";
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code === 0x1b) {
      const next = raw.charCodeAt(i + 1);
      if (next === 0x5b) {
        // CSI: ESC [ ... final byte 0x40..0x7E
        let j = i + 2;
        while (j < raw.length && (raw.charCodeAt(j) < 0x40 || raw.charCodeAt(j) > 0x7e)) {
          j++;
        }
        i = j < raw.length ? j : raw.length - 1;
        continue;
      }
      if (next === 0x5d) {
        // OSC: ESC ] ... BEL (0x07) or ST (ESC \)
        let j = i + 2;
        while (j < raw.length) {
          const ch = raw.charCodeAt(j);
          if (ch === 0x07) break;
          if (ch === 0x1b && raw.charCodeAt(j + 1) === 0x5c) {
            j++;
            break;
          }
          j++;
        }
        i = j < raw.length ? j : raw.length - 1;
        continue;
      }
      // 2-byte ESC sequence
      i = Math.min(i + 1, raw.length - 1);
      continue;
    }
    // Strip C0 controls (except \t=0x09, \n=0x0A, \r=0x0D) and DEL (0x7F)
    if ((code <= 0x1f && code !== 0x09 && code !== 0x0a && code !== 0x0d) || code === 0x7f) {
      continue;
    }
    stripped += raw[i]!;
  }
  return stripped.replace(BIDI_OVERRIDE_RE, "");
}

function clampUtf8(text: string, maxBytes: number): { value: string; truncated: boolean } {
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes <= maxBytes) return { value: text, truncated: false };
  const buf = Buffer.from(text, "utf8");
  const clipped = buf
    .subarray(0, maxBytes)
    .toString("utf8")
    .replace(/\uFFFD+$/, "")
    .trimEnd();
  return { value: `${clipped}…`, truncated: true };
}

/**
 * Mechanically scrubs accidentally leaked source code, git diffs, prior scores,
 * author rationalizations, click scripts, or bug lists from handoff text fields.
 */
export function scrubLeakedContext(
  raw: string,
  role: "reviewer" | "ux"
): { text: string; scrubbedSignals: string[] } {
  const signals = new Set<string>();
  let text = sanitizeUntrustedText(raw).replace(/\r\n/g, "\n");

  // 1. Strip fenced code blocks (source code or diff dumps)
  text = text.replace(/```[^\n]*\n[\s\S]*?```/g, () => {
    signals.add("source_code");
    return "[redacted: code block]";
  });

  // 2. Strip unified git diff hunks line by line
  const lines = text.split("\n");
  const cleanedLines: string[] = [];
  let inDiff = false;
  for (const line of lines) {
    if (
      /^diff --git\s+/.test(line) ||
      /^@@\s+-\d+/.test(line) ||
      /^\+\+\+\s+[ab]\//.test(line) ||
      /^---\s+[ab]\//.test(line)
    ) {
      inDiff = true;
      signals.add("git_diff");
      continue;
    }
    if (inDiff) {
      if (line.startsWith("+") || line.startsWith("-") || line.startsWith(" ")) {
        continue;
      }
      inDiff = false;
    }

    // Strip raw code-like import/export lines
    if (
      /^\s*(?:import\s+.*from\s+["']|export\s+(?:default\s+)?(?:function|const|class|interface|type)\s+)/.test(
        line
      )
    ) {
      signals.add("source_code");
      continue;
    }

    // Strip author rationalization lines
    if (
      /\b(?:author rationale|my reasoning|i chose this because|we intentionally kept|self-justification)\b/i.test(
        line
      ) ||
      /(?:作者解释|设计自辩|我之所以这样写)/.test(line)
    ) {
      signals.add("author_rationale");
      continue;
    }

    if (role === "ux") {
      if (/\bTASK\.md\b/i.test(line)) {
        signals.add("task_md");
        cleanedLines.push(line.replace(/\bTASK\.md\b/gi, "[redacted: task doc]"));
        continue;
      }
      if (
        /\b(?:click script|step\s+\d+\s*:\s*click|click\s+#[a-z0-9_-]+|expected click path)\b/i.test(
          line
        ) ||
        /(?:点击脚本|预设点击路径)/.test(line)
      ) {
        signals.add("click_scripts");
        continue;
      }
      if (
        /\b(?:known bugs?|bug list)\s*:/i.test(line) ||
        /(?:已知\s*bug\s*清单|缺陷列表)/i.test(line)
      ) {
        signals.add("bug_lists");
        continue;
      }
    }

    cleanedLines.push(line);
  }
  text = cleanedLines.join("\n");

  // 3. Strip prior score disclosures (reviewer blind isolation)
  if (role === "reviewer") {
    const priorScoreRe =
      /\b(?:prior\s+score|previous\s+score|last\s+score|round\s*\d+\s*score|score)\s*[:=]\s*\d+(?:\.\d+)?\s*(?:\/\s*10)?\b/gi;
    if (priorScoreRe.test(text)) {
      signals.add("prior_scores");
      text = text.replace(priorScoreRe, "[redacted: prior score]");
    }
    const zhPriorScoreRe =
      /(?:上轮评分|上次评分|历史评分|前次得分)\s*[:：]?\s*\d+(?:\.\d+)?(?:\s*\/\s*10)?/g;
    if (zhPriorScoreRe.test(text)) {
      signals.add("prior_scores");
      text = text.replace(zhPriorScoreRe, "[redacted: prior score]");
    }
  }

  const collapsed = text.replace(/\n{3,}/g, "\n\n").trim();
  const clamped = clampUtf8(collapsed, MAX_FIELD_BYTES);
  if (clamped.truncated) {
    signals.add("truncated_oversized_input");
  }
  return { text: clamped.value, scrubbedSignals: [...signals].sort() };
}

export function isSafeHttpUrl(raw: string): string {
  const trimmed = raw.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid --url "${raw}". Provide a valid http:// or https:// URL.`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(
      `Unsupported URL protocol "${parsed.protocol}" for --url. Only http:// and https:// are allowed.`
    );
  }
  return parsed.href;
}

export function normalizeViewport(raw?: string): string {
  const clean = (raw || "1440x900").trim().toLowerCase();
  if (clean === "desktop") return "1440x900";
  if (clean === "mobile" || clean === "phone") return "390x844";
  const match = /^(\d{2,5})x(\d{2,5})$/.exec(clean);
  if (!match) {
    throw new Error(
      `Invalid --viewport "${raw}". Use WxH (e.g. 1440x900, 390x844) or desktop|mobile.`
    );
  }
  return `${match[1]}x${match[2]}`;
}

function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => stableStringify(v)).join(",")}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj)
    .filter((k) => obj[k] !== undefined)
    .sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k])}`).join(",")}}`;
}

export function computePacketHash(payload: unknown): string {
  return createHash("sha256").update(stableStringify(payload)).digest("hex").slice(0, 16);
}

export interface SanitizedImageRef {
  path: string;
  format: string;
  bytes: number;
}

export interface SanitizedVerifySummary {
  url: string | null;
  engine: string | null;
  passed: boolean;
  totalChecks: number;
  failedChecks: number;
  modes: string[];
  inspectorScores: Array<{
    name: string;
    mode: string;
    score: number;
    errors: number;
    warnings: number;
  }>;
  motionPassed: boolean | null;
  motionErrors: number | null;
  motionWarnings: number | null;
}

export interface SanitizedReceiptSummary {
  sourcePath: string;
  verdict: string;
  alignmentScore: number | null;
  adoptionPct: number | null;
  mustViolations: number | null;
  shouldViolations: number | null;
  zeroMigrationFiles: number | null;
  receiptHash: string | null;
  fingerprintSha256: string | null;
}

export interface CircuitBreakerState {
  triggered: boolean;
  maxRounds: number;
  round: number;
  action: "continue" | "escalate_to_human";
  reason: string | null;
}

export interface VerdictSchemaContract {
  role: "reviewer" | "ux";
  maxRounds: number;
  maxBlockers: number;
  decision: readonly VerdictDecision[];
  required: readonly string[];
  blockerFields: readonly string[];
  example: Record<string, unknown>;
}

export interface ReviewerHandoffPacket {
  schemaVersion: "1.0.0";
  kind: "tone-handoff-packet";
  to: "reviewer";
  version: string;
  mode: ReviewMode;
  round: number;
  maxRounds: number;
  sanitized: true;
  withheld: readonly string[];
  scrubbedSignals: string[];
  packetHash: string;
  createdAt: string;
  task: string;
  anchor: string | null;
  constraints: string[];
  evidence: {
    reviewPackDir: string | null;
    images: SanitizedImageRef[];
    verifySummary: SanitizedVerifySummary | null;
    auditReceipt: SanitizedReceiptSummary | null;
  };
  unverified: string[];
  circuitBreaker: CircuitBreakerState;
  instructions: {
    guideCommand: string;
    guideUrl: string;
    rules: string[];
  };
  verdictSchema: VerdictSchemaContract;
  nextCommand: string | null;
  writtenFiles?: string[];
  dispatchPrompt: string;
}

export interface UxHandoffPacket {
  schemaVersion: "1.0.0";
  kind: "tone-handoff-packet";
  to: "ux";
  version: string;
  round: number;
  maxRounds: number;
  sanitized: true;
  withheld: readonly string[];
  scrubbedSignals: string[];
  packetHash: string;
  createdAt: string;
  url: string | null;
  viewport: string;
  fixtures: string | null;
  bounds: string[];
  unverified: string[];
  circuitBreaker: CircuitBreakerState;
  instructions: {
    guideCommand: string;
    guideUrl: string;
    rules: string[];
  };
  verdictSchema: VerdictSchemaContract;
  nextCommand: string | null;
  writtenFiles?: string[];
  dispatchPrompt: string;
}

export interface WorkerHandoffPacket {
  schemaVersion: "1.0.0";
  kind: "tone-handoff-packet";
  to: "worker";
  version: string;
  sanitized: true;
  packetHash: string;
  createdAt: string;
  task: string;
  anchor: string | null;
  ownership: {
    own: string[];
    forbid: string[];
    zeroConcurrentCodegen: true;
  };
  verifyCommands: string[];
  guardrails: {
    principlesCharter: string;
    cornersRule: string;
    tokensRule: string;
    contextBudget: string;
  };
  instructions: {
    guideCommand: string;
    guideUrl: string;
    returnFormat: string[];
  };
  nextCommand: string | null;
  writtenFiles?: string[];
  dispatchPrompt: string;
}

export type HandoffPacket = ReviewerHandoffPacket | UxHandoffPacket | WorkerHandoffPacket;

export interface HandoffOptions {
  to: HandoffTargetRole;
  cwd?: string;
  origin: string;
  scriptPath: string;
  reviewPackDir?: string;
  receiptPath?: string;
  task?: string;
  anchor?: string;
  constraints?: string[];
  mode?: string;
  round?: number;
  url?: string;
  viewport?: string;
  fixtures?: string;
  bounds?: string[];
  own?: string[];
  forbid?: string[];
  verifyCommands?: string[];
  out?: string;
  write?: boolean;
}

function toDisplayRelPath(cwd: string, targetPath: string): string {
  const rel = path.relative(cwd, targetPath);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
    return targetPath.replace(/\\/g, "/");
  }
  return rel.replace(/\\/g, "/");
}

function splitListValues(items: readonly string[] | undefined): string[] {
  if (!items || items.length === 0) return [];
  const out: string[] = [];
  for (const raw of items) {
    for (const part of raw.split(/[\n,;]+/)) {
      const trimmed = part.trim();
      if (trimmed && !out.includes(trimmed)) {
        out.push(trimmed);
      }
    }
  }
  return out;
}

async function discoverReviewPack(
  cwd: string,
  explicitDir: string | undefined
): Promise<{
  reviewPackDir: string | null;
  images: SanitizedImageRef[];
  verifySummary: SanitizedVerifySummary | null;
}> {
  let targetDir: string | null = null;
  if (explicitDir && explicitDir.trim()) {
    const resolved = path.resolve(cwd, explicitDir.trim());
    if (!(await pathExists(resolved))) {
      throw new Error(`--review-pack path not found: ${explicitDir}`);
    }
    const info = await stat(resolved);
    if (info.isFile()) {
      const ext = path.extname(resolved).toLowerCase();
      if (SOURCE_FILE_EXTENSIONS.has(ext)) {
        throw new Error(
          `Refusing to attach source file "${explicitDir}" to blind reviewer --review-pack (source_code is mechanically withheld). Pass a screenshot directory or WebP/PNG image.`
        );
      }
      if (!IMAGE_EXTENSIONS.has(ext)) {
        throw new Error(
          `Unsupported --review-pack file "${explicitDir}". Expected a directory or .webp/.png/.jpg image.`
        );
      }
      return {
        reviewPackDir: toDisplayRelPath(cwd, path.dirname(resolved)),
        images: [
          {
            path: toDisplayRelPath(cwd, resolved),
            format: ext.slice(1),
            bytes: info.size,
          },
        ],
        verifySummary: null,
      };
    }
    if (!info.isDirectory()) {
      throw new Error(`--review-pack must be a directory or image file: ${explicitDir}`);
    }
    targetDir = resolved;
  } else {
    for (const candidate of [".tone/review-pack", ".tone/verify"]) {
      const abs = path.join(cwd, candidate);
      if (await pathExists(abs)) {
        try {
          const info = await stat(abs);
          if (info.isDirectory()) {
            targetDir = abs;
            break;
          }
        } catch {
          // ignore
        }
      }
    }
  }

  if (!targetDir) {
    return { reviewPackDir: null, images: [], verifySummary: null };
  }

  const entries = await readdir(targetDir, { withFileTypes: true });
  const reviewWebps: SanitizedImageRef[] = [];
  const fallbackImages: SanitizedImageRef[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXTENSIONS.has(ext)) continue;
    const abs = path.join(targetDir, entry.name);
    const info = await stat(abs);
    const ref: SanitizedImageRef = {
      path: toDisplayRelPath(cwd, abs),
      format: ext.slice(1),
      bytes: info.size,
    };
    if (entry.name.endsWith("-review.webp") || entry.name === "sheet-review.webp") {
      reviewWebps.push(ref);
    } else if (!entry.name.endsWith("-masked.png")) {
      fallbackImages.push(ref);
    }
  }

  reviewWebps.sort((a, b) => a.path.localeCompare(b.path));
  fallbackImages.sort((a, b) => a.path.localeCompare(b.path));
  const images = reviewWebps.length > 0 ? reviewWebps : fallbackImages;

  let verifySummary: SanitizedVerifySummary | null = null;
  const reportRaw = await readTextIfExists(path.join(targetDir, "report.json"));
  if (reportRaw) {
    try {
      const parsed = JSON.parse(reportRaw) as {
        url?: unknown;
        engine?: unknown;
        passed?: unknown;
        checks?: Array<{
          name?: unknown;
          mode?: unknown;
          passed?: unknown;
          inspector?: {
            score?: unknown;
            errorCount?: unknown;
            warningCount?: unknown;
          };
        }>;
        motion?: {
          passed?: unknown;
          errorCount?: unknown;
          warningCount?: unknown;
        };
      };
      const checks = Array.isArray(parsed.checks) ? parsed.checks : [];
      const modes = [
        ...new Set(checks.map((c) => (typeof c.mode === "string" ? c.mode : "")).filter(Boolean)),
      ];
      const inspectorScores = checks
        .filter(
          (c) => c.inspector && typeof c.inspector.score === "number" && typeof c.name === "string"
        )
        .map((c) => ({
          name: String(c.name),
          mode: typeof c.mode === "string" ? c.mode : "light",
          score: Number(c.inspector!.score),
          errors: typeof c.inspector!.errorCount === "number" ? c.inspector!.errorCount : 0,
          warnings: typeof c.inspector!.warningCount === "number" ? c.inspector!.warningCount : 0,
        }));
      verifySummary = {
        url: typeof parsed.url === "string" ? sanitizeUntrustedText(parsed.url) : null,
        engine: typeof parsed.engine === "string" ? parsed.engine : null,
        passed: Boolean(parsed.passed),
        totalChecks: checks.length,
        failedChecks: checks.filter((c) => c.passed === false).length,
        modes,
        inspectorScores,
        motionPassed:
          parsed.motion && typeof parsed.motion.passed === "boolean" ? parsed.motion.passed : null,
        motionErrors:
          parsed.motion && typeof parsed.motion.errorCount === "number"
            ? parsed.motion.errorCount
            : null,
        motionWarnings:
          parsed.motion && typeof parsed.motion.warningCount === "number"
            ? parsed.motion.warningCount
            : null,
      };
    } catch {
      // Ignore malformed report.json
    }
  }

  return {
    reviewPackDir: toDisplayRelPath(cwd, targetDir),
    images,
    verifySummary,
  };
}

async function discoverAuditReceipt(
  cwd: string,
  explicitPath: string | undefined
): Promise<SanitizedReceiptSummary | null> {
  let targetPath: string | null = null;
  if (explicitPath && explicitPath.trim()) {
    const resolved = path.resolve(cwd, explicitPath.trim());
    if (!(await pathExists(resolved))) {
      throw new Error(`--receipt file not found: ${explicitPath}`);
    }
    const ext = path.extname(resolved).toLowerCase();
    if (SOURCE_FILE_EXTENSIONS.has(ext)) {
      throw new Error(
        `Refusing to attach source file "${explicitPath}" as --receipt. Pass an audit receipt JSON file.`
      );
    }
    targetPath = resolved;
  } else {
    for (const candidate of [".tone/audit-receipt.json", ".tone/alignment.json"]) {
      const abs = path.join(cwd, candidate);
      if (await pathExists(abs)) {
        targetPath = abs;
        break;
      }
    }
  }
  if (!targetPath) return null;

  const raw = await readFile(targetPath, "utf8");
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    throw new Error(`Invalid JSON in --receipt file: ${toDisplayRelPath(cwd, targetPath)}`);
  }

  // Support both direct AlignmentCompletionReceipt and `tone.mjs audit --align --receipt --json` wrapper payloads.
  const nestedReceipt =
    parsed.receipt && typeof parsed.receipt === "object"
      ? (parsed.receipt as Record<string, unknown>)
      : parsed;
  const totals =
    nestedReceipt.totals && typeof nestedReceipt.totals === "object"
      ? (nestedReceipt.totals as Record<string, unknown>)
      : null;

  const mustViolations =
    typeof totals?.mustViolations === "number"
      ? totals.mustViolations
      : typeof parsed.mustCount === "number"
        ? parsed.mustCount
        : typeof parsed.totalMust === "number"
          ? parsed.totalMust
          : null;
  const shouldViolations =
    typeof totals?.shouldViolations === "number"
      ? totals.shouldViolations
      : typeof parsed.shouldCount === "number"
        ? parsed.shouldCount
        : typeof parsed.totalShould === "number"
          ? parsed.totalShould
          : null;
  const zeroMigrationFiles =
    typeof totals?.zeroMigrationFiles === "number"
      ? totals.zeroMigrationFiles
      : Array.isArray(parsed.zeroMigrationFiles)
        ? parsed.zeroMigrationFiles.length
        : null;
  const alignmentScore =
    typeof nestedReceipt.alignmentScore === "number"
      ? nestedReceipt.alignmentScore
      : typeof parsed.alignmentScore === "number"
        ? parsed.alignmentScore
        : null;
  const adoptionPct =
    typeof nestedReceipt.toneComponentAdoptionPct === "number"
      ? nestedReceipt.toneComponentAdoptionPct
      : typeof parsed.toneComponentAdoptionPct === "number"
        ? parsed.toneComponentAdoptionPct
        : null;
  const verdict =
    typeof nestedReceipt.verdict === "string"
      ? nestedReceipt.verdict
      : typeof parsed.passed === "boolean"
        ? parsed.passed
          ? "PASS"
          : "FAIL"
        : "UNKNOWN";

  return {
    sourcePath: toDisplayRelPath(cwd, targetPath),
    verdict,
    alignmentScore,
    adoptionPct,
    mustViolations,
    shouldViolations,
    zeroMigrationFiles,
    receiptHash: typeof nestedReceipt.receiptHash === "string" ? nestedReceipt.receiptHash : null,
    fingerprintSha256:
      typeof nestedReceipt.fingerprintSha256 === "string"
        ? nestedReceipt.fingerprintSha256
        : typeof parsed.fingerprintSha256 === "string"
          ? parsed.fingerprintSha256
          : null,
  };
}

function buildReviewerVerdictSchema(mode: ReviewMode, round: number): VerdictSchemaContract {
  return {
    role: "reviewer",
    maxRounds: MAX_REVIEW_ROUNDS,
    maxBlockers: MAX_REVIEWER_BLOCKERS,
    decision: ["pass", "patch", "redo"],
    required: ["decision", "role", "round", "executorId", "keep", "blockers"],
    blockerFields: ["principleId", "ruleId?", "region", "fact", "cost", "fixHint", "severity?"],
    example: {
      decision: "patch",
      role: "reviewer",
      round: Math.min(round, MAX_REVIEW_ROUNDS),
      mode,
      executorId: "critic-session-id",
      model: "model-name",
      packetHash: "<packetHash>",
      evidenceRefs: [".tone/verify/light-desktop-review.webp"],
      ...(mode === "scored" ? { score: 8 } : {}),
      keep: ["Clear 90/9/1 hierarchy and crisp single primary CTA"],
      blockers: [
        {
          severity: "blocker",
          principleId: "P0-04",
          ruleId: "TONE-020",
          region: "Settings header",
          fact: "Nested bordered card inside outer card creates double hairlines",
          cost: "Clutters scan hierarchy and weakens focal clarity",
          fixHint: "Flatten inner panel onto --tone-bg-subtle without an extra outer border",
        },
      ],
      unverified: [],
    },
  };
}

function buildUxVerdictSchema(round: number): VerdictSchemaContract {
  return {
    role: "ux",
    maxRounds: MAX_REVIEW_ROUNDS,
    maxBlockers: MAX_UX_BLOCKERS,
    decision: ["pass", "patch", "redo"],
    required: ["decision", "role", "round", "executorId", "keep", "blockers"],
    blockerFields: ["frictionType", "region", "fact", "cost", "fixHint"],
    example: {
      decision: "patch",
      role: "ux",
      round: Math.min(round, MAX_REVIEW_ROUNDS),
      executorId: "ux-session-id",
      model: "model-name",
      packetHash: "<packetHash>",
      evidenceRefs: ["live-url-walkthrough"],
      comprehension: "1-sentence product understanding from visible UI only",
      taskOutcome: "partial",
      keep: ["Primary workflow entry is visible above the fold"],
      blockers: [
        {
          frictionType: "hesitated",
          region: "Primary toolbar",
          fact: "Two adjacent buttons look equally prominent",
          cost: "First-time user pauses to guess the primary save path",
          fixHint: "Demote secondary action to ghost/secondary so one primary CTA leads",
        },
      ],
      unverified: ["mobile touch", "offline recovery"],
    },
  };
}

function formatReviewerDispatchMarkdown(
  packet: Omit<ReviewerHandoffPacket, "dispatchPrompt">
): string {
  const lines: string[] = [
    `# Tone UI Blind Visual Critic Handoff (Round ${packet.round}/${packet.maxRounds} · ${packet.mode})`,
    "",
    `> **SANITIZED PACKET** · \`packetHash=${packet.packetHash}\` · \`withheld=${packet.withheld.join(", ")}\``,
    "> **ROLE ISOLATION**: Report only — NEVER edit files or read source code/git diffs.",
    "",
    "## 1. Load Reviewer Manual",
    `Run: \`${packet.instructions.guideCommand}\``,
    `*(Web fallback: \`${packet.instructions.guideUrl}\`)*`,
    "",
    "## 2. Task & Constraints (Sanitized)",
    `- **Task**: ${packet.task}`,
    ...(packet.anchor ? [`- **Anchor**: ${packet.anchor}`] : []),
    ...(packet.constraints.length > 0
      ? [`- **Constraints**: ${packet.constraints.join(" · ")}`]
      : []),
    `- **Review Mode**: \`${packet.mode}\`${packet.mode === "unscored" ? " (respect locked brand; DO NOT output numeric score)" : " (1–10 score after Hard Vetoes + 8-item gate)"}`,
    "",
    "## 3. Visual & Static Evidence",
  ];

  if (packet.evidence.images.length > 0) {
    for (const img of packet.evidence.images) {
      lines.push(
        `- Image: \`${img.path}\` (${img.format}, ${Math.max(1, Math.round(img.bytes / 1024))} KB)`
      );
    }
  } else {
    lines.push("- Image: *(none attached — MUST tag `未验证实际视觉` and omit numeric scores)*");
  }

  if (packet.evidence.verifySummary) {
    const v = packet.evidence.verifySummary;
    lines.push(
      `- Verify Summary: verdict=${v.passed ? "PASS" : "FAIL"} · checks=${v.totalChecks} (failed=${v.failedChecks}) · modes=${v.modes.join(",") || "unknown"}${v.motionPassed !== null ? ` · motion=${v.motionPassed ? "PASS" : "FAIL"} (${v.motionErrors ?? 0}E/${v.motionWarnings ?? 0}W)` : ""}`
    );
  }
  if (packet.evidence.auditReceipt) {
    const r = packet.evidence.auditReceipt;
    lines.push(
      `- Audit Receipt (\`${r.sourcePath}\`): verdict=${r.verdict} · score=${r.alignmentScore ?? "?"}/100 · MUST=${r.mustViolations ?? "?"} · SHOULD=${r.shouldViolations ?? "?"} · receiptHash=${r.receiptHash ?? "n/a"}`
    );
  }
  if (packet.unverified.length > 0) {
    lines.push(
      `- **Honest Degradation Tags**: ${packet.unverified.map((t) => `\`${t}\``).join(", ")}`
    );
  }

  lines.push(
    "",
    "## 4. Required JSON Verdict Contract",
    `Return ONLY a valid JSON object (or \`\`\`json fence) matching this schema (\`maxBlockers=${packet.verdictSchema.maxBlockers}\`, \`maxRounds=${packet.maxRounds}\`):`,
    "```json",
    JSON.stringify(
      {
        ...packet.verdictSchema.example,
        packetHash: packet.packetHash,
        ...(packet.evidence.images.length > 0
          ? { evidenceRefs: packet.evidence.images.slice(0, 4).map((i) => i.path) }
          : {}),
      },
      null,
      2
    ),
    "```",
    "",
    ...(packet.circuitBreaker.triggered
      ? [`> **ANTI-OSCILLATION CIRCUIT BREAKER**: ${packet.circuitBreaker.reason}`, ""]
      : []),
    ...(packet.nextCommand ? [`Author validation step: \`${packet.nextCommand}\``] : [])
  );
  return `${lines.join("\n").trimEnd()}\n`;
}

function formatUxDispatchMarkdown(packet: Omit<UxHandoffPacket, "dispatchPrompt">): string {
  const lines: string[] = [
    `# Tone UI Blind UX Walkthrough Handoff (Round ${packet.round}/${packet.maxRounds})`,
    "",
    `> **SANITIZED PACKET** · \`packetHash=${packet.packetHash}\` · \`withheld=${packet.withheld.join(", ")}\``,
    "> **BLACK-BOX ONLY**: Observe and act as a first-time user. NEVER inspect source code, DevTools, TASK.md, or click scripts.",
    "",
    "## 1. Load UX Walkthrough Manual",
    `Run: \`${packet.instructions.guideCommand}\``,
    `*(Web fallback: \`${packet.instructions.guideUrl}\`)*`,
    "",
    "## 2. Live Surface & Bounds",
    `- **URL**: ${packet.url ?? "(none provided — downgrade immediately to `静态 UX 走查`)"}`,
    `- **Primary Viewport**: \`${packet.viewport}\``,
    ...(packet.fixtures ? [`- **Test Fixtures**: ${packet.fixtures}`] : []),
    ...(packet.bounds.length > 0 ? [`- **Safety Bounds**: ${packet.bounds.join(" · ")}`] : []),
    ...(packet.unverified.length > 0
      ? [`- **Honest Degradation Tags**: ${packet.unverified.map((t) => `\`${t}\``).join(", ")}`]
      : []),
    "",
    "## 3. Required JSON Verdict Contract",
    `Pick ONE core user task visible on screen, execute end-to-end, and return valid JSON (\`maxBlockers=${packet.verdictSchema.maxBlockers}\`, friction tags \`blocked|misled|hesitated\`):`,
    "```json",
    JSON.stringify({ ...packet.verdictSchema.example, packetHash: packet.packetHash }, null, 2),
    "```",
    "",
    ...(packet.circuitBreaker.triggered
      ? [`> **ANTI-OSCILLATION CIRCUIT BREAKER**: ${packet.circuitBreaker.reason}`, ""]
      : []),
    ...(packet.nextCommand ? [`Author validation step: \`${packet.nextCommand}\``] : []),
  ];
  return `${lines.join("\n").trimEnd()}\n`;
}

function formatWorkerDispatchMarkdown(packet: Omit<WorkerHandoffPacket, "dispatchPrompt">): string {
  const lines: string[] = [
    `# Tone UI Scoped Worker Contract (${TONE_UI_DISPLAY_VERSION})`,
    "",
    `> \`packetHash=${packet.packetHash}\` · **DISJOINT FILE OWNERSHIP** · **ZERO CONCURRENT CODEGEN**`,
    "",
    "## 1. Assignment",
    `- **Task**: ${packet.task}`,
    ...(packet.anchor ? [`- **Anchor**: ${packet.anchor}`] : []),
    `- **Guide**: \`${packet.instructions.guideCommand}\` (\`${packet.instructions.guideUrl}\`)`,
    "",
    "## 2. Strict File Ownership",
    "- **OWN (edit ONLY these)**:",
    ...packet.ownership.own.map((p) => `  - \`${p}\``),
    "- **FORBID (NEVER touch or run concurrently)**:",
    ...packet.ownership.forbid.map((p) => `  - \`${p}\``),
    "",
    "## 3. Non-Negotiable Tone UI Guardrails",
    `- **11 Principles**: ${packet.guardrails.principlesCharter}`,
    `- **Canonical G² Corners**: ${packet.guardrails.cornersRule}`,
    `- **Tokens & Motion**: ${packet.guardrails.tokensRule}`,
    `- **Progressive Context**: ${packet.guardrails.contextBudget}`,
    "",
    "## 4. Verification & Return Contract",
    ...(packet.verifyCommands.length > 0
      ? ["- **Run before reporting**:", ...packet.verifyCommands.map((c) => `  - \`${c}\``)]
      : [
          "- **Run before reporting**: typecheck, lint, targeted tests, and `tone.mjs audit <owned> --json`",
        ]),
    "- **Return Format**:",
    ...packet.instructions.returnFormat.map((item) => `  - ${item}`),
  ];
  return `${lines.join("\n").trimEnd()}\n`;
}

function normalizeOwnershipPattern(raw: string): string {
  return raw.trim().replace(/\\/g, "/").replace(/^\.\//, "").replace(/\/+$/, "");
}

function patternsOverlap(a: string, b: string): boolean {
  const normA = normalizeOwnershipPattern(a).toLowerCase();
  const normB = normalizeOwnershipPattern(b).toLowerCase();
  if (!normA || !normB) return false;
  if (normA === normB) return true;
  const baseA = normA.replace(/\/\*\*$/, "").replace(/\/\*$/, "");
  const baseB = normB.replace(/\/\*\*$/, "").replace(/\/\*$/, "");
  if (baseA === baseB) return true;
  if (normA.endsWith("/**") && (baseB === baseA || baseB.startsWith(`${baseA}/`))) return true;
  if (normB.endsWith("/**") && (baseA === baseB || baseA.startsWith(`${baseB}/`))) return true;
  return false;
}

async function resolveWriteTargets(
  cwd: string,
  role: HandoffTargetRole,
  explicitOut: string | undefined
): Promise<{ jsonPath: string; mdPath: string }> {
  if (!explicitOut || !explicitOut.trim()) {
    const base = path.join(cwd, ".tone", `handoff-${role}`);
    return { jsonPath: `${base}.json`, mdPath: `${base}.md` };
  }
  const resolved = path.resolve(cwd, explicitOut.trim());
  const ext = path.extname(resolved).toLowerCase();
  if (ext === ".json") {
    return { jsonPath: resolved, mdPath: `${resolved.slice(0, -5)}.md` };
  }
  if (ext === ".md") {
    return { jsonPath: `${resolved.slice(0, -3)}.json`, mdPath: resolved };
  }
  // Treat extensionless path as output directory
  const base = path.join(resolved, `handoff-${role}`);
  return { jsonPath: `${base}.json`, mdPath: `${base}.md` };
}

export async function runHandoff(
  options: HandoffOptions
): Promise<{ packet: HandoffPacket; text: string; exitCode: number }> {
  const cwd = options.cwd ? path.resolve(options.cwd) : process.cwd();
  const scriptRef = shellQuote(options.scriptPath);
  const createdAt = new Date().toISOString();

  if (options.to === "reviewer") {
    const rawMode = (options.mode || "scored").trim().toLowerCase();
    if (rawMode !== "scored" && rawMode !== "unscored") {
      throw new Error(
        `Unsupported --mode "${options.mode}" for handoff --to reviewer. Valid: scored, unscored`
      );
    }
    const mode: ReviewMode = rawMode;
    const round = options.round ?? 1;
    if (!Number.isSafeInteger(round) || round < 1) {
      throw new Error(`Invalid --round "${options.round}". Provide a positive integer (1 or 2).`);
    }

    const scrubbedSignals = new Set<string>();
    const rawTask =
      options.task?.trim() || "Visual blind review of the attached rendered UI screenshots";
    const taskScrub = scrubLeakedContext(rawTask, "reviewer");
    for (const s of taskScrub.scrubbedSignals) scrubbedSignals.add(s);

    let anchor: string | null = null;
    if (options.anchor?.trim()) {
      const anchorScrub = scrubLeakedContext(options.anchor, "reviewer");
      for (const s of anchorScrub.scrubbedSignals) scrubbedSignals.add(s);
      anchor = anchorScrub.text || null;
    }

    const constraints: string[] = [];
    for (const item of splitListValues(options.constraints)) {
      const cScrub = scrubLeakedContext(item, "reviewer");
      for (const s of cScrub.scrubbedSignals) scrubbedSignals.add(s);
      if (cScrub.text) constraints.push(cScrub.text);
    }

    const reviewPack = await discoverReviewPack(cwd, options.reviewPackDir);
    const auditReceipt = await discoverAuditReceipt(cwd, options.receiptPath);

    const unverified: string[] = [];
    if (reviewPack.images.length === 0) {
      unverified.push("未验证实际视觉");
    }
    if (!reviewPack.verifySummary || reviewPack.verifySummary.motionPassed === null) {
      unverified.push("未验证动效");
    }

    const overMaxRounds = round > MAX_REVIEW_ROUNDS;
    const circuitBreaker: CircuitBreakerState = overMaxRounds
      ? {
          triggered: true,
          maxRounds: MAX_REVIEW_ROUNDS,
          round,
          action: "escalate_to_human",
          reason: `Round ${round} exceeds maxRounds (${MAX_REVIEW_ROUNDS}). Stop author<->critic oscillation and escalate the concrete trade-off to the human.`,
        }
      : {
          triggered: false,
          maxRounds: MAX_REVIEW_ROUNDS,
          round,
          action: "continue",
          reason: null,
        };

    const verdictSchema = buildReviewerVerdictSchema(mode, round);
    const nextCommand = overMaxRounds
      ? null
      : `node ${scriptRef} handoff --validate-verdict .tone/verdict-reviewer.json --role reviewer --mode ${mode} --round ${round}`;

    const hashInput = {
      to: "reviewer",
      mode,
      round,
      task: taskScrub.text,
      anchor,
      constraints,
      evidence: reviewPack,
      auditReceipt,
      unverified,
    };
    const packetHash = computePacketHash(hashInput);

    const corePacket: Omit<ReviewerHandoffPacket, "dispatchPrompt"> = {
      schemaVersion: "1.0.0",
      kind: "tone-handoff-packet",
      to: "reviewer",
      version: TONE_UI_VERSION,
      mode,
      round,
      maxRounds: MAX_REVIEW_ROUNDS,
      sanitized: true,
      withheld: [...REVIEWER_WITHHELD],
      scrubbedSignals: [...scrubbedSignals].sort(),
      packetHash,
      createdAt,
      task: taskScrub.text,
      anchor,
      constraints,
      evidence: {
        reviewPackDir: reviewPack.reviewPackDir,
        images: reviewPack.images,
        verifySummary: reviewPack.verifySummary,
        auditReceipt,
      },
      unverified,
      circuitBreaker,
      instructions: {
        guideCommand: `node ${scriptRef} guide critic --role reviewer`,
        guideUrl: `${options.origin}/r/tone/guides/critic.md`,
        rules: [
          "Report only — never edit files.",
          "Enforce P0-01..P0-07 veto precedence and 5 Hard Vetoes before scoring.",
          "Return valid JSON matching verdictSchema (preserve strong choices via keep[]).",
        ],
      },
      verdictSchema,
      nextCommand,
    };

    const dispatchPrompt = formatReviewerDispatchMarkdown(corePacket);
    const packet: ReviewerHandoffPacket = { ...corePacket, dispatchPrompt };

    if (options.write) {
      const targets = await resolveWriteTargets(cwd, "reviewer", options.out);
      await ensureToneWorkdirForPath(targets.jsonPath);
      await ensureToneWorkdirForPath(targets.mdPath);
      const writtenFiles = [
        toDisplayRelPath(cwd, targets.jsonPath),
        toDisplayRelPath(cwd, targets.mdPath),
      ];
      packet.writtenFiles = writtenFiles;
      await atomicWriteFile(targets.jsonPath, `${JSON.stringify(packet, null, 2)}\n`);
      await atomicWriteFile(targets.mdPath, dispatchPrompt);
    }

    return { packet, text: dispatchPrompt, exitCode: overMaxRounds ? 2 : 0 };
  }

  if (options.to === "ux") {
    const round = options.round ?? 1;
    if (!Number.isSafeInteger(round) || round < 1) {
      throw new Error(`Invalid --round "${options.round}". Provide a positive integer (1 or 2).`);
    }
    const url = options.url?.trim() ? isSafeHttpUrl(options.url) : null;
    const viewport = normalizeViewport(options.viewport);

    const scrubbedSignals = new Set<string>();
    let fixtures: string | null = null;
    if (options.fixtures?.trim()) {
      const fScrub = scrubLeakedContext(options.fixtures, "ux");
      for (const s of fScrub.scrubbedSignals) scrubbedSignals.add(s);
      fixtures = fScrub.text || null;
    }

    const bounds: string[] = [];
    for (const item of splitListValues(options.bounds)) {
      const bScrub = scrubLeakedContext(item, "ux");
      for (const s of bScrub.scrubbedSignals) scrubbedSignals.add(s);
      if (bScrub.text) bounds.push(bScrub.text);
    }

    const unverified: string[] = [];
    if (!url) {
      unverified.push("静态 UX 走查");
    }

    const overMaxRounds = round > MAX_REVIEW_ROUNDS;
    const circuitBreaker: CircuitBreakerState = overMaxRounds
      ? {
          triggered: true,
          maxRounds: MAX_REVIEW_ROUNDS,
          round,
          action: "escalate_to_human",
          reason: `Round ${round} exceeds maxRounds (${MAX_REVIEW_ROUNDS}). Escalate unresolved UX trade-offs to the human instead of looping.`,
        }
      : {
          triggered: false,
          maxRounds: MAX_REVIEW_ROUNDS,
          round,
          action: "continue",
          reason: null,
        };

    const verdictSchema = buildUxVerdictSchema(round);
    const nextCommand = overMaxRounds
      ? null
      : `node ${scriptRef} handoff --validate-verdict .tone/verdict-ux.json --role ux --round ${round}`;

    const packetHash = computePacketHash({
      to: "ux",
      round,
      url,
      viewport,
      fixtures,
      bounds,
      unverified,
    });

    const corePacket: Omit<UxHandoffPacket, "dispatchPrompt"> = {
      schemaVersion: "1.0.0",
      kind: "tone-handoff-packet",
      to: "ux",
      version: TONE_UI_VERSION,
      round,
      maxRounds: MAX_REVIEW_ROUNDS,
      sanitized: true,
      withheld: [...UX_WITHHELD],
      scrubbedSignals: [...scrubbedSignals].sort(),
      packetHash,
      createdAt,
      url,
      viewport,
      fixtures,
      bounds,
      unverified,
      circuitBreaker,
      instructions: {
        guideCommand: `node ${scriptRef} guide ux-walkthrough --role ux`,
        guideUrl: `${options.origin}/r/tone/guides/ux-walkthrough.md`,
        rules: [
          "Operate strictly as a first-time user on the live surface.",
          "NEVER inspect source code, DevTools, TASK.md, or scripted click steps.",
          "Report <= 3 high-impact blockers tagged blocked | misled | hesitated.",
        ],
      },
      verdictSchema,
      nextCommand,
    };

    const dispatchPrompt = formatUxDispatchMarkdown(corePacket);
    const packet: UxHandoffPacket = { ...corePacket, dispatchPrompt };

    if (options.write) {
      const targets = await resolveWriteTargets(cwd, "ux", options.out);
      await ensureToneWorkdirForPath(targets.jsonPath);
      await ensureToneWorkdirForPath(targets.mdPath);
      const writtenFiles = [
        toDisplayRelPath(cwd, targets.jsonPath),
        toDisplayRelPath(cwd, targets.mdPath),
      ];
      packet.writtenFiles = writtenFiles;
      await atomicWriteFile(targets.jsonPath, `${JSON.stringify(packet, null, 2)}\n`);
      await atomicWriteFile(targets.mdPath, dispatchPrompt);
    }

    return { packet, text: dispatchPrompt, exitCode: overMaxRounds ? 2 : 0 };
  }

  // `--to worker` (Parallel Multi-Agent Subagent / Swarm Worker Contract)
  const task = sanitizeUntrustedText(options.task || "").trim();
  if (!task) {
    throw new Error(
      'Missing --task for "handoff --to worker". Example: tone.mjs handoff --to worker --task "Align billing page" --own "src/pages/billing/**"'
    );
  }
  const own = splitListValues(options.own).map(normalizeOwnershipPattern).filter(Boolean);
  if (own.length === 0) {
    throw new Error(
      'Missing --own for "handoff --to worker". Specify disjoint file/glob ownership so parallel workers never edit the same file.'
    );
  }
  const explicitForbid = splitListValues(options.forbid)
    .map(normalizeOwnershipPattern)
    .filter(Boolean);
  for (const owned of own) {
    for (const forbidden of explicitForbid) {
      if (patternsOverlap(owned, forbidden)) {
        throw new Error(
          `Ownership conflict: "${owned}" in --own overlaps with "${forbidden}" in --forbid. Keep parallel worker scopes strictly disjoint.`
        );
      }
    }
  }
  const forbid = [...explicitForbid];
  for (const defaultRule of WORKER_DEFAULT_FORBID) {
    const normalizedDefault = normalizeOwnershipPattern(defaultRule);
    // Avoid adding a default forbid if user explicitly owns that exact path, except concurrent codegen guard
    if (
      !forbid.includes(defaultRule) &&
      (defaultRule.includes("concurrent") ||
        !own.some((o) => patternsOverlap(o, normalizedDefault)))
    ) {
      forbid.push(defaultRule);
    }
  }

  const anchor = options.anchor?.trim() ? sanitizeUntrustedText(options.anchor).trim() : null;
  const verifyCommands = (options.verifyCommands ?? [])
    .map((c) => sanitizeUntrustedText(c).trim())
    .filter(Boolean);

  const packetHash = computePacketHash({
    to: "worker",
    task,
    anchor,
    own,
    forbid,
    verifyCommands,
  });

  const corePacket: Omit<WorkerHandoffPacket, "dispatchPrompt"> = {
    schemaVersion: "1.0.0",
    kind: "tone-handoff-packet",
    to: "worker",
    version: TONE_UI_VERSION,
    sanitized: true,
    packetHash,
    createdAt,
    task,
    anchor,
    ownership: {
      own,
      forbid,
      zeroConcurrentCodegen: true,
    },
    verifyCommands,
    guardrails: {
      principlesCharter:
        "P0-01..P0-07 veto decoration/filler; P1-08..P1-11 enforce keyboard, motion, recovery & WCAG AA floor.",
      cornersRule:
        "Canonical G² Continuous Corners (MUST): superellipse(1.75) rects (--tone-g2-scale optical compensation, r <= min(w,h)*0.42 zero-clamping), rounded-[inherit] for flush inner clips, rounded-[var(--tone-radius-pill)] -> superellipse(1.06) capsules, rounded-full strictly for 1:1 circles only.",
      tokensRule:
        "--tone-* semantic tokens only (zero #hex/rgb()/raw Tailwind scales/transition-all/@radix-ui/*; overlay-only glass); guard IME (isComposing || keyCode === 229), isolate nested overlay Esc, use logical RTL classes, .tone-focus-inset, and @media (hover: hover).",
      contextBudget:
        "Use tone.mjs progressive caps (<=2 L1/8KB, <=4 API/10KB, 1 recipe). Never dump tokens.css or L3 docs/*.",
    },
    instructions: {
      guideCommand: `node ${scriptRef} guide multi-agent`,
      guideUrl: `${options.origin}/r/tone/guides/multi-agent.md`,
      returnFormat: [
        "Start final report with `[done]` + concise diff summary of changed files.",
        "List exact verification commands run and their exit codes / audit receipts.",
        "Never run concurrent `build:registry` or mutate files outside `--own`.",
      ],
    },
    nextCommand: `node ${scriptRef} audit ${own[0]!} --json`,
  };

  const dispatchPrompt = formatWorkerDispatchMarkdown(corePacket);
  const packet: WorkerHandoffPacket = { ...corePacket, dispatchPrompt };

  if (options.write) {
    const targets = await resolveWriteTargets(cwd, "worker", options.out);
    await ensureToneWorkdirForPath(targets.jsonPath);
    await ensureToneWorkdirForPath(targets.mdPath);
    const writtenFiles = [
      toDisplayRelPath(cwd, targets.jsonPath),
      toDisplayRelPath(cwd, targets.mdPath),
    ];
    packet.writtenFiles = writtenFiles;
    await atomicWriteFile(targets.jsonPath, `${JSON.stringify(packet, null, 2)}\n`);
    await atomicWriteFile(targets.mdPath, dispatchPrompt);
  }

  return { packet, text: dispatchPrompt, exitCode: 0 };
}

export interface VerdictBlocker {
  id?: string;
  severity?: "veto" | "blocker" | "polish";
  principleId?: string;
  ruleId?: string;
  frictionType?: UxFrictionType;
  region: string;
  fact: string;
  cost?: string;
  fixHint: string;
}

export interface NormalizedVerdict {
  decision: VerdictDecision;
  role: "reviewer" | "ux";
  round: number;
  mode?: ReviewMode;
  executorId: string;
  model?: string;
  packetHash?: string;
  evidenceRefs: string[];
  score?: number;
  vetoes: string[];
  keep: string[];
  blockers: VerdictBlocker[];
  unverified: string[];
}

export interface ValidateVerdictOptions {
  role?: string;
  mode?: string;
  round?: number;
  packetHash?: string;
  strict?: boolean;
  scriptPath: string;
}

export interface ValidateVerdictResult {
  ok: boolean;
  valid: boolean;
  exitCode: number;
  code:
    | "VERDICT_PASS"
    | "VERDICT_PATCH"
    | "VERDICT_REDO"
    | "VERDICT_INVALID"
    | "ANTI_OSCILLATION_ESCALATION";
  recommendedAction:
    | "ship"
    | "apply_patch"
    | "rebuild_skeleton"
    | "repair_verdict"
    | "escalate_to_human";
  humanEscalationRequired: boolean;
  isolationVerified: boolean;
  degradations: string[];
  errors: string[];
  warnings: string[];
  circuitBreaker: CircuitBreakerState;
  verdict: NormalizedVerdict | null;
  tradeOffSummary?: {
    round: number;
    decision: VerdictDecision;
    keep: string[];
    blockers: Array<{
      region: string;
      principleId?: string;
      frictionType?: string;
      fact: string;
      fixHint: string;
    }>;
  };
  nextCommand: string | null;
}

function extractJsonPayload(rawText: string): string {
  const clean = sanitizeUntrustedText(rawText).trim();
  if (!clean) {
    throw new Error("Verdict input is empty.");
  }
  if (clean.startsWith("{")) {
    return clean;
  }
  const fenced = /```(?:json)?\s*\n([\s\S]*?)```/i.exec(clean);
  if (fenced?.[1]) {
    return fenced[1].trim();
  }
  const firstBrace = clean.indexOf("{");
  const lastBrace = clean.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return clean.slice(firstBrace, lastBrace + 1);
  }
  throw new Error("No JSON object found in verdict input.");
}

export function validateVerdictInput(
  rawText: string,
  options: ValidateVerdictOptions
): ValidateVerdictResult {
  const scriptRef = shellQuote(options.scriptPath);
  const errors: string[] = [];
  const warnings: string[] = [];
  const degradations: string[] = [];

  let parsedUnknown: unknown;
  try {
    const jsonText = extractJsonPayload(rawText);
    parsedUnknown = JSON.parse(jsonText);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const fallbackRole = options.role?.trim().toLowerCase() === "ux" ? "ux" : "reviewer";
    return {
      ok: false,
      valid: false,
      exitCode: 2,
      code: "VERDICT_INVALID",
      recommendedAction: "repair_verdict",
      humanEscalationRequired: false,
      isolationVerified: false,
      degradations: [fallbackRole === "ux" ? "未完成独立 UX 走查" : "未独立评审"],
      errors: [`Failed to parse verdict JSON: ${message}`],
      warnings: [],
      circuitBreaker: {
        triggered: false,
        maxRounds: MAX_REVIEW_ROUNDS,
        round: options.round ?? 1,
        action: "continue",
        reason: null,
      },
      verdict: null,
      nextCommand: `node ${scriptRef} guide ${fallbackRole === "ux" ? "ux-walkthrough" : "critic"} --role ${fallbackRole}`,
    };
  }

  if (!parsedUnknown || typeof parsedUnknown !== "object" || Array.isArray(parsedUnknown)) {
    return {
      ok: false,
      valid: false,
      exitCode: 2,
      code: "VERDICT_INVALID",
      recommendedAction: "repair_verdict",
      humanEscalationRequired: false,
      isolationVerified: false,
      degradations: ["未独立评审"],
      errors: ["Verdict payload must be a JSON object."],
      warnings: [],
      circuitBreaker: {
        triggered: false,
        maxRounds: MAX_REVIEW_ROUNDS,
        round: options.round ?? 1,
        action: "continue",
        reason: null,
      },
      verdict: null,
      nextCommand: `node ${scriptRef} handoff --to reviewer`,
    };
  }

  const raw = parsedUnknown as Record<string, unknown>;

  // Role
  const rawRole = (options.role || (typeof raw.role === "string" ? raw.role : "reviewer"))
    .trim()
    .toLowerCase();
  const role: "reviewer" | "ux" = rawRole === "ux" ? "ux" : "reviewer";
  if (rawRole !== "reviewer" && rawRole !== "ux") {
    errors.push(`Invalid role "${rawRole}". Expected "reviewer" or "ux".`);
  }

  // Decision
  const rawDecision = typeof raw.decision === "string" ? raw.decision.trim().toLowerCase() : "";
  const validDecision = rawDecision === "pass" || rawDecision === "patch" || rawDecision === "redo";
  if (!validDecision) {
    const shownDecision =
      typeof raw.decision === "string" ? raw.decision : JSON.stringify(raw.decision ?? null);
    errors.push(
      `Invalid or missing "decision" (${shownDecision}). Must be "pass", "patch", or "redo".`
    );
  }
  const decision: VerdictDecision = validDecision ? rawDecision : "patch";

  // Round
  const payloadRound =
    typeof raw.round === "number" && Number.isSafeInteger(raw.round) ? raw.round : undefined;
  const round = options.round ?? payloadRound ?? 1;
  if (!Number.isSafeInteger(round) || round < 1) {
    errors.push(
      `Invalid "round" (${JSON.stringify(raw.round ?? null)}). Must be a positive integer (1 or 2).`
    );
  }
  if (options.round !== undefined && payloadRound !== undefined && options.round !== payloadRound) {
    warnings.push(`CLI --round (${options.round}) overrides verdict round (${payloadRound}).`);
  }

  // Mode (reviewer)
  const rawMode = (options.mode || (typeof raw.mode === "string" ? raw.mode : ""))
    .trim()
    .toLowerCase();
  let mode: ReviewMode | undefined;
  if (rawMode) {
    if (rawMode !== "scored" && rawMode !== "unscored") {
      errors.push(`Invalid "mode" ("${rawMode}"). Must be "scored" or "unscored".`);
    } else {
      mode = rawMode;
    }
  }

  // Isolation proof: executorId
  const executorId = typeof raw.executorId === "string" ? raw.executorId.trim() : "";
  const isolationVerified = executorId.length > 0;
  if (!isolationVerified) {
    const tag = role === "ux" ? "未完成独立 UX 走查" : "未独立评审";
    degradations.push(tag);
    errors.push(
      `Missing non-empty "executorId" (isolation proof required; otherwise mark ${tag}).`
    );
  }

  // Packet hash cross-check
  const packetHash = typeof raw.packetHash === "string" ? raw.packetHash.trim() : undefined;
  if (options.packetHash && packetHash && options.packetHash.trim() !== packetHash) {
    errors.push(
      `Verdict packetHash "${packetHash}" does not match expected "${options.packetHash.trim()}".`
    );
  }

  // Unverified / degradations
  const rawUnverified = Array.isArray(raw.unverified)
    ? raw.unverified
    : Array.isArray(raw.degradations)
      ? raw.degradations
      : [];
  const unverified = rawUnverified
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
    .map((v) => sanitizeUntrustedText(v).trim());
  for (const tag of unverified) {
    if (!degradations.includes(tag)) degradations.push(tag);
  }

  // Evidence refs
  const evidenceRefs = Array.isArray(raw.evidenceRefs)
    ? raw.evidenceRefs
        .filter((e): e is string => typeof e === "string" && e.trim().length > 0)
        .map((e) => sanitizeUntrustedText(e).trim())
    : [];
  if (role === "reviewer" && evidenceRefs.length === 0) {
    warnings.push(
      'No "evidenceRefs" listed; attach inspected screenshot/report paths for auditability.'
    );
  }

  // Vetoes & Score rules
  const vetoes = Array.isArray(raw.vetoes)
    ? raw.vetoes
        .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
        .map((v) => sanitizeUntrustedText(v).trim())
    : [];

  let score: number | undefined;
  if (raw.score !== undefined && raw.score !== null) {
    if (typeof raw.score !== "number" || !Number.isFinite(raw.score)) {
      errors.push(`"score" must be a finite number (1..10), got ${typeof raw.score}.`);
    } else {
      score = raw.score;
      if (role === "ux") {
        errors.push('UX walkthrough verdicts must not assign aesthetic numeric "score".');
      } else if (mode === "unscored") {
        errors.push(
          'Unscored alignment reviews ("mode": "unscored") must not include numeric "score".'
        );
      } else if (score < 1 || score > 10) {
        errors.push(`"score" (${score}) must be between 1 and 10.`);
      }
      if (unverified.includes("未验证实际视觉")) {
        errors.push('Cannot assign numeric "score" when "未验证实际视觉" is declared.');
      }
      if (vetoes.length > 0 && score > 7) {
        errors.push(
          `Hard veto triggered (${vetoes.join(", ")}) — score must be capped <= 7 (got ${score}).`
        );
      }
    }
  }
  if (vetoes.length > 0 && decision === "pass") {
    errors.push(`Hard veto triggered (${vetoes.join(", ")}) — decision cannot be "pass".`);
  }

  // Keep preservation locks
  if (!Array.isArray(raw.keep)) {
    errors.push('Missing "keep" array (preservation locks).');
  }
  const keep = Array.isArray(raw.keep)
    ? raw.keep
        .filter((k): k is string => typeof k === "string" && k.trim().length > 0)
        .map((k) => sanitizeUntrustedText(k).trim())
    : [];
  if (decision === "patch" && keep.length === 0) {
    errors.push(
      'Decision "patch" requires at least 1 non-empty "keep[]" preservation lock to prevent regressions.'
    );
  }

  // Blockers
  const maxBlockers = role === "ux" ? MAX_UX_BLOCKERS : MAX_REVIEWER_BLOCKERS;
  if (!Array.isArray(raw.blockers)) {
    errors.push('Missing "blockers" array.');
  }
  const rawBlockers = Array.isArray(raw.blockers) ? raw.blockers : [];
  if (rawBlockers.length > maxBlockers) {
    errors.push(
      `Too many blockers (${rawBlockers.length}); ${role} cap is <= ${maxBlockers} high-impact items.`
    );
  }
  if (decision === "pass" && rawBlockers.length > 0) {
    errors.push(`Decision "pass" cannot include ${rawBlockers.length} open blocker(s).`);
  }
  if ((decision === "patch" || decision === "redo") && rawBlockers.length === 0) {
    errors.push(`Decision "${decision}" must list at least 1 actionable blocker.`);
  }

  const blockers: VerdictBlocker[] = [];
  for (let idx = 0; idx < rawBlockers.length; idx++) {
    const item = rawBlockers[idx];
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`blockers[${idx}] must be an object.`);
      continue;
    }
    const b = item as Record<string, unknown>;
    const region =
      typeof b.region === "string" && b.region.trim()
        ? sanitizeUntrustedText(b.region).trim()
        : typeof b.location === "string" && b.location.trim()
          ? sanitizeUntrustedText(b.location).trim()
          : "";
    const fact = typeof b.fact === "string" ? sanitizeUntrustedText(b.fact).trim() : "";
    const fixHint =
      typeof b.fixHint === "string" && b.fixHint.trim()
        ? sanitizeUntrustedText(b.fixHint).trim()
        : typeof b.target === "string" && b.target.trim()
          ? sanitizeUntrustedText(b.target).trim()
          : "";
    const cost =
      typeof b.cost === "string" && b.cost.trim()
        ? sanitizeUntrustedText(b.cost).trim()
        : typeof b.userCost === "string" && b.userCost.trim()
          ? sanitizeUntrustedText(b.userCost).trim()
          : undefined;
    const principleId =
      typeof b.principleId === "string" && b.principleId.trim()
        ? sanitizeUntrustedText(b.principleId).trim()
        : undefined;
    const ruleId =
      typeof b.ruleId === "string" && b.ruleId.trim()
        ? sanitizeUntrustedText(b.ruleId).trim()
        : undefined;
    const rawFriction =
      typeof b.frictionType === "string" ? b.frictionType.trim().toLowerCase() : undefined;
    let frictionType: UxFrictionType | undefined;
    if (rawFriction) {
      if (rawFriction === "blocked" || rawFriction === "misled" || rawFriction === "hesitated") {
        frictionType = rawFriction;
      } else {
        errors.push(
          `blockers[${idx}].frictionType "${rawFriction}" invalid. Expected blocked | misled | hesitated.`
        );
      }
    }

    if (!region) errors.push(`blockers[${idx}] missing non-empty "region".`);
    if (!fact) errors.push(`blockers[${idx}] missing non-empty "fact".`);
    if (!fixHint) errors.push(`blockers[${idx}] missing non-empty "fixHint".`);
    if (role === "reviewer" && !principleId && !ruleId) {
      errors.push(
        `blockers[${idx}] missing "principleId" (e.g. P0-04) or "ruleId" (e.g. TONE-020).`
      );
    }
    if (role === "ux" && !frictionType) {
      errors.push(`blockers[${idx}] missing UX "frictionType" (blocked | misled | hesitated).`);
    }

    const severity =
      b.severity === "veto" || b.severity === "blocker" || b.severity === "polish"
        ? b.severity
        : undefined;

    blockers.push({
      ...(typeof b.id === "string" && b.id.trim() ? { id: b.id.trim() } : {}),
      ...(severity ? { severity } : {}),
      ...(principleId ? { principleId } : {}),
      ...(ruleId ? { ruleId } : {}),
      ...(frictionType ? { frictionType } : {}),
      region,
      fact,
      ...(cost ? { cost } : {}),
      fixHint,
    });
  }

  const normalized: NormalizedVerdict = {
    decision,
    role,
    round,
    ...(mode ? { mode } : {}),
    executorId,
    ...(typeof raw.model === "string" && raw.model.trim()
      ? { model: sanitizeUntrustedText(raw.model).trim() }
      : {}),
    ...(packetHash ? { packetHash } : {}),
    evidenceRefs,
    ...(score !== undefined ? { score } : {}),
    vetoes,
    keep,
    blockers,
    unverified,
  };

  const valid = errors.length === 0;
  if (!valid) {
    return {
      ok: false,
      valid: false,
      exitCode: 2,
      code: "VERDICT_INVALID",
      recommendedAction: "repair_verdict",
      humanEscalationRequired: false,
      isolationVerified,
      degradations,
      errors,
      warnings,
      circuitBreaker: {
        triggered: false,
        maxRounds: MAX_REVIEW_ROUNDS,
        round,
        action: "continue",
        reason: null,
      },
      verdict: normalized,
      nextCommand: `node ${scriptRef} guide ${role === "ux" ? "ux-walkthrough" : "critic"} --role ${role}`,
    };
  }

  // Anti-Oscillation Circuit Breaker: Round >= 2 and still not `pass` -> freeze & escalate to human.
  if (round >= MAX_REVIEW_ROUNDS && decision !== "pass") {
    const reason = `Anti-Oscillation Circuit Breaker triggered at round ${round}/${MAX_REVIEW_ROUNDS} (decision="${decision}"). Stop author<->${role} looping and escalate the concrete trade-off to the human.`;
    return {
      ok: false,
      valid: true,
      exitCode: 2,
      code: "ANTI_OSCILLATION_ESCALATION",
      recommendedAction: "escalate_to_human",
      humanEscalationRequired: true,
      isolationVerified,
      degradations,
      errors: [],
      warnings,
      circuitBreaker: {
        triggered: true,
        maxRounds: MAX_REVIEW_ROUNDS,
        round,
        action: "escalate_to_human",
        reason,
      },
      verdict: normalized,
      tradeOffSummary: {
        round,
        decision,
        keep,
        blockers: blockers.map((b) => ({
          region: b.region,
          ...(b.principleId ? { principleId: b.principleId } : {}),
          ...(b.frictionType ? { frictionType: b.frictionType } : {}),
          fact: b.fact,
          fixHint: b.fixHint,
        })),
      },
      nextCommand: null,
    };
  }

  if (decision === "pass") {
    return {
      ok: true,
      valid: true,
      exitCode: 0,
      code: "VERDICT_PASS",
      recommendedAction: "ship",
      humanEscalationRequired: false,
      isolationVerified,
      degradations,
      errors: [],
      warnings,
      circuitBreaker: {
        triggered: false,
        maxRounds: MAX_REVIEW_ROUNDS,
        round,
        action: "continue",
        reason: null,
      },
      verdict: normalized,
      nextCommand: null,
    };
  }

  const nextRound = round + 1;
  const modeBit = role === "reviewer" && mode ? ` --mode ${mode}` : "";
  const recommendedAction = decision === "redo" ? "rebuild_skeleton" : "apply_patch";
  return {
    ok: !options.strict,
    valid: true,
    exitCode: options.strict ? 2 : 0,
    code: decision === "redo" ? "VERDICT_REDO" : "VERDICT_PATCH",
    recommendedAction,
    humanEscalationRequired: false,
    isolationVerified,
    degradations,
    errors: [],
    warnings,
    circuitBreaker: {
      triggered: false,
      maxRounds: MAX_REVIEW_ROUNDS,
      round,
      action: "continue",
      reason: null,
    },
    verdict: normalized,
    nextCommand: `node ${scriptRef} handoff --to ${role}${modeBit} --round ${nextRound}`,
  };
}

export async function readVerdictSource(source: string, cwd = process.cwd()): Promise<string> {
  if (source.trim() === "-") {
    const chunks: Buffer[] = [];
    for await (const chunk of process.stdin) {
      chunks.push(typeof chunk === "string" ? Buffer.from(chunk, "utf8") : chunk);
    }
    return Buffer.concat(chunks).toString("utf8");
  }
  const abs = path.resolve(cwd, source.trim());
  if (!(await pathExists(abs))) {
    throw new Error(`Verdict file not found: ${source}`);
  }
  return await readFile(abs, "utf8");
}

export function formatValidateVerdictText(result: ValidateVerdictResult): string {
  const lines: string[] = [];
  const verdict = result.verdict;
  const headerStatus = result.circuitBreaker.triggered
    ? "ESCALATE (ANTI-OSCILLATION CIRCUIT BREAKER)"
    : result.valid
      ? `VALID (${verdict?.decision.toUpperCase() ?? "OK"})`
      : "INVALID";

  lines.push(
    `[tone-ui handoff --validate-verdict] ${headerStatus} · role=${verdict?.role ?? "?"} · round=${result.circuitBreaker.round}/${result.circuitBreaker.maxRounds} · action=${result.recommendedAction}`
  );
  if (verdict?.executorId) {
    lines.push(
      `  Executor: ${verdict.executorId}${verdict.model ? ` (${verdict.model})` : ""}${verdict.score !== undefined ? ` · Score: ${verdict.score}/10` : ""}`
    );
  }
  if (result.degradations.length > 0) {
    lines.push(`  Degradations: ${result.degradations.join(", ")}`);
  }
  if (result.errors.length > 0) {
    lines.push("  Schema Errors:");
    for (const err of result.errors) {
      lines.push(`    - ${err}`);
    }
  }
  if (result.warnings.length > 0) {
    lines.push("  Warnings:");
    for (const w of result.warnings) {
      lines.push(`    - ${w}`);
    }
  }
  if (result.circuitBreaker.triggered && result.circuitBreaker.reason) {
    lines.push(`  [CIRCUIT BREAKER] ${result.circuitBreaker.reason}`);
    if (result.tradeOffSummary) {
      if (result.tradeOffSummary.keep.length > 0) {
        lines.push(`  Keep Locks: ${result.tradeOffSummary.keep.join(" | ")}`);
      }
      for (const b of result.tradeOffSummary.blockers) {
        const tag = b.principleId || b.frictionType || "blocker";
        lines.push(`  Unresolved [${tag}] ${b.region}: ${b.fact} -> ${b.fixHint}`);
      }
    }
  } else if (verdict && verdict.blockers.length > 0) {
    if (verdict.keep.length > 0) {
      lines.push(`  Keep Locks: ${verdict.keep.join(" | ")}`);
    }
    lines.push(`  Blockers (${verdict.blockers.length}):`);
    for (const b of verdict.blockers) {
      const tag = b.principleId || b.frictionType || "blocker";
      lines.push(`    - [${tag}] ${b.region}: ${b.fact} -> ${b.fixHint}`);
    }
  }
  if (result.nextCommand) {
    lines.push(`  Next: ${result.nextCommand}`);
  }
  return `${lines.join("\n")}\n`;
}
