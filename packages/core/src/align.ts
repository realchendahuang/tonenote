/* ==========================================================================
 * Tone UI · Project Alignment Scoring, Work Plan & Tamper-Evident Receipt
 *
 * 100% pure TypeScript (zero Node fs/crypto, zero React/Vue/Svelte deps).
 * Consumes an in-memory array of project files and evaluates:
 *   1. Project Foundation (`tokensLoaded`, `fontsConfigured`, `darkModeReady`)
 *   2. Per-file Alignment Score (0-100) & zero-migration detection
 *   3. Overall Project Alignment Score (0-100) & Tone Component Adoption %
 *   4. Batched 3-Phase Work Plan (Phase 0 Foundation -> Phase 1 Shared UI -> Phase 2 Pages)
 *   5. Inferred `tone.mjs add <slugs>` component recommendations
 *   6. Deterministic tamper-evident Completion Receipt (`buildAlignmentReceipt`)
 * ========================================================================== */

import {
  auditBrandComplianceRules,
  hasTonePrimitiveHeader,
  inspectAlignmentSignals,
  type ComplianceRuleViolation,
} from "./audit.ts";

export interface AlignmentInputFile {
  path: string;
  content: string;
}

export interface AnalyzeProjectAlignmentOptions {
  /** Declared `--tone-*` variable allowlist (from `tokens.css`) to enable TONE-017. */
  declaredVars?: ReadonlySet<string>;
  /**
   * Optional extra project root files (e.g. root `index.html` or `package.json`) inspected
   * exclusively for Project Foundation checks when scanning a subdirectory like `src/`.
   */
  foundationContextFiles?: readonly AlignmentInputFile[];
}

export type FoundationCheckKey = "tokensLoaded" | "fontsConfigured" | "darkModeReady";

export interface ProjectFoundationStatus {
  tokensLoaded: boolean;
  fontsConfigured: boolean;
  darkModeReady: boolean;
  evidence: {
    tokens: string[];
    fonts: string[];
    darkMode: string[];
  };
  missing: FoundationCheckKey[];
}

export type FileAlignmentRole = "foundation" | "shared-ui" | "page" | "style" | "other";

export interface FileAlignmentReport {
  path: string;
  role: FileAlignmentRole;
  isUiFile: boolean;
  score: number;
  passed: boolean;
  mustCount: number;
  shouldCount: number;
  rawTailwindGeometryCount: number;
  rawStyledControlsCount: number;
  rawControlTags: string[];
  toneTokenUsageCount: number;
  toneComponentUsageCount: number;
  toneContractClassCount: number;
  toneAdoptionCount: number;
  hasVisualStyling: boolean;
  zeroMigration: boolean;
  violations: ComplianceRuleViolation[];
}

export interface AlignmentWorkBatch {
  phase: 0 | 1 | 2;
  title: string;
  description: string;
  files: string[];
  actions: string[];
}

export interface ProjectAlignmentReport {
  scannedFiles: number;
  uiFiles: number;
  alignmentScore: number;
  toneComponentAdoptionPct: number;
  foundation: ProjectFoundationStatus;
  totalMust: number;
  totalShould: number;
  zeroMigrationFiles: string[];
  recommendedComponents: string[];
  recommendedAddCommand: string | null;
  files: FileAlignmentReport[];
  workPlan: AlignmentWorkBatch[];
  passed: boolean;
}

export interface AlignmentCompletionReceipt {
  schemaVersion: 1;
  verdict: "PASS" | "FAIL";
  scannedFiles: number;
  uiFiles: number;
  fingerprintSha256: string;
  alignmentScore: number;
  toneComponentAdoptionPct: number;
  foundation: {
    tokensLoaded: boolean;
    fontsConfigured: boolean;
    darkModeReady: boolean;
  };
  totals: {
    mustViolations: number;
    shouldViolations: number;
    zeroMigrationFiles: number;
    rawStyledControls: number;
    toneAdoptionUsages: number;
  };
  componentAdoption: {
    adoptionPct: number;
    toneComponentUsages: number;
    toneContractUsages: number;
    rawStyledControls: number;
    recommendedComponents: string[];
  };
  failingFiles: string[];
  zeroMigrationFiles: string[];
  receiptHash: string;
}

const UI_TEMPLATE_EXTENSIONS = new Set([".tsx", ".jsx", ".vue", ".svelte", ".html", ".htm"]);
const CODE_EXTENSIONS = new Set([".ts", ".js", ".mts", ".mjs", ".cts", ".cjs"]);

const TOKENS_IMPORT_RE =
  /(?:@tone-ui\/(?:tokens|css)|(?:tokens|tone|tailwind-v4|shadcn-theme)\.css\b|packs\/tone\/(?:tokens|tone|tailwind-v4)\.css)/i;

const FONTS_CONFIG_RE =
  /(?:@tone\/fonts|@fontsource(?:-variable)?\/instrument-sans|\binter-ui\b|@luzixu\/(?:mi-sans|harmonyos-sans|oppo-sans)|@ibm\/plex-mono|r\/tone\/fonts(?:-(?:misans|harmony|oppo|system))?\.json|data-tone-font\s*=\s*["']system["']|\bresolveToneFontPreset\b|(?:--tone-font-(?:sans|display)|font-family|@font-face)[^;\n}]*(?:MiSans|HarmonyOS\s+Sans|OPPO\s+Sans|Instrument\s+Sans|Inter)\b|fonts\.googleapis\.com\/css2\?[^"'\s)]*(?:Inter|Instrument\+Sans))/i;

const DARK_MODE_EXPLICIT_RE =
  /(?:(?:^|[\s,{])\.dark(?=$|[\s.,:{[>+~])|data-tone-mode|@custom-variant\s+dark\b|\bsetToneMode\b|\btoggleToneMode\b|classList\.(?:toggle|add|remove)\(\s*["']dark["']\s*\)|prefers-color-scheme\s*:\s*dark)/m;

const TONE_TOKEN_USAGE_RE =
  /(?:--tone-[a-z0-9-]+|\b(?:bg|text|border|ring|outline|fill|stroke)-tone-[a-z0-9-]+\b)/g;

const TONE_COMPONENT_TAG_RE = /<Tone[A-Z][A-Za-z0-9]*\b/g;

const TONE_CONTRACT_CLASS_RE =
  /(?:^|[\s"'`.])(tone-(?:accordion|alert|app|avatar|badge|banner|breadcrumb|btn|button|callout|card|checkbox|chip|collapse|control|dialog|drawer|dropdown|empty-state|eyebrow|field|focus|glass|icon-btn|input|input-focus|kbd|label|mark|menu|menu-item|meter|metric-grid|nav-item|no-scrollbar|page|pagination|pill|popover|pressable|progress|prose|radio|scrollbar|section|section-header|segmented|select|separator|settings-group|settings-row|sheet|skeleton|slider|spinner|stack|surface|switch|tab|tabs|table|tabular|textarea|toast|toaster|toggle|toolbar|tooltip|touch-target|trigger))\b/g;

function normalizePath(filePath: string): string {
  return filePath.replace(/\\/g, "/");
}

function getExtension(filePath: string): string {
  const clean = normalizePath(filePath);
  const slash = clean.lastIndexOf("/");
  const base = slash >= 0 ? clean.slice(slash + 1) : clean;
  const dot = base.lastIndexOf(".");
  return dot >= 0 ? base.slice(dot).toLowerCase() : "";
}

function classifyFileRole(filePath: string): FileAlignmentRole {
  const norm = normalizePath(filePath).toLowerCase();
  const base = norm.slice(norm.lastIndexOf("/") + 1);

  if (
    base === "index.html" ||
    base === "tokens.css" ||
    base === "tone.css" ||
    base === "tailwind-v4.css" ||
    base === "globals.css" ||
    base === "global.css" ||
    base === "app.css" ||
    base === "index.css" ||
    base === "main.tsx" ||
    base === "main.ts" ||
    base === "root.tsx" ||
    base === "layout.tsx" ||
    base === "_app.tsx" ||
    base === "app.tsx" ||
    base === "app.vue" ||
    base === "+layout.svelte" ||
    base.startsWith("tailwind.config.") ||
    base.startsWith("tone-theme")
  ) {
    return "foundation";
  }

  if (
    /(?:^|\/)(?:components|ui|shared|common|primitives|design-system|layouts|widgets)\//.test(norm)
  ) {
    return "shared-ui";
  }

  if (/(?:^|\/)(?:pages|routes|views|screens|features)\//.test(norm)) {
    return "page";
  }

  if (getExtension(norm) === ".css") {
    return "style";
  }

  return "other";
}

function stripSimpleComments(input: string): string {
  return input
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/(^|[^:\\])\/\/[^\n]*/g, "$1 ");
}

function detectVisualStyling(content: string, ext: string): boolean {
  const clean = stripSimpleComments(content);
  if (ext === ".css") {
    // Strip @import / @charset / @layer declarations and see if any visual rule block exists
    const withoutImports = clean.replace(/@(?:import|charset)\s+[^;]+;/gi, "");
    return /[^{}@\s][^{}]*\{[^{}]*:[^{}]+\}/.test(withoutImports);
  }
  return (
    /\b(?:className|class|:class|v-bind:class|style)\s*=/.test(clean) ||
    /\b(?:cn|clsx|twMerge|cva)\s*\(/.test(clean) ||
    /<style\b[^>]*>[\s\S]*?\{[\s\S]*?\}/.test(clean)
  );
}

function detectProjectFoundation(files: readonly AlignmentInputFile[]): ProjectFoundationStatus {
  const tokenEvidence: string[] = [];
  const fontEvidence: string[] = [];
  const darkEvidence: string[] = [];

  for (const file of files) {
    const rel = normalizePath(file.path);
    const content = file.content;
    const isTokenDefSheet = /--tone-bg\s*:/.test(content) && /--tone-ink\s*:/.test(content);

    if (TOKENS_IMPORT_RE.test(content) || isTokenDefSheet) {
      if (tokenEvidence.length < 5) tokenEvidence.push(rel);
    }

    if (FONTS_CONFIG_RE.test(content)) {
      if (fontEvidence.length < 5) fontEvidence.push(rel);
    }

    if (
      DARK_MODE_EXPLICIT_RE.test(content) ||
      (isTokenDefSheet && (/\.dark\b/.test(content) || /data-tone-mode/.test(content))) ||
      /(?:tokens|tone|tailwind-v4)\.css\b|@tone-ui\/(?:tokens|css)/i.test(content)
    ) {
      if (darkEvidence.length < 5) darkEvidence.push(rel);
    }
  }

  const tokensLoaded = tokenEvidence.length > 0;
  const fontsConfigured = fontEvidence.length > 0;
  const darkModeReady = darkEvidence.length > 0;

  const missing: FoundationCheckKey[] = [];
  if (!tokensLoaded) missing.push("tokensLoaded");
  if (!fontsConfigured) missing.push("fontsConfigured");
  if (!darkModeReady) missing.push("darkModeReady");

  return {
    tokensLoaded,
    fontsConfigured,
    darkModeReady,
    evidence: {
      tokens: tokenEvidence,
      fonts: fontEvidence,
      darkMode: darkEvidence,
    },
    missing,
  };
}

function inferRecommendedSlugs(
  files: readonly AlignmentInputFile[],
  fileReports: readonly FileAlignmentReport[]
): string[] {
  const slugs = new Set<string>();

  for (let i = 0; i < files.length; i++) {
    const file = files[i]!;
    const report = fileReports[i]!;
    const clean = stripSimpleComments(file.content);
    if (hasTonePrimitiveHeader(file.content)) continue;

    const signals = inspectAlignmentSignals({
      code: getExtension(file.path) === ".css" ? undefined : file.content,
      css: getExtension(file.path) === ".css" ? file.content : undefined,
    });

    for (const ctrl of signals.rawStyledControls) {
      if (ctrl.tag === "button") slugs.add("button");
      else if (ctrl.tag === "select") slugs.add("select");
      else if (ctrl.tag === "textarea") slugs.add("textarea");
      else if (ctrl.tag === "input") {
        if (ctrl.inputType === "checkbox") slugs.add("checkbox");
        else if (ctrl.inputType === "radio") slugs.add("radio-group");
        else if (ctrl.inputType === "range") slugs.add("slider");
        else slugs.add("input");
      }
    }

    if (signals.nestedBorderCards.length > 0) {
      slugs.add("card");
    }

    // Secondary structural cues in UI files that have not adopted the corresponding Tone component
    if (report.isUiFile) {
      if (
        (/<dialog\b|role\s*=\s*["']dialog["']/.test(clean) ||
          /@radix-ui\/react-dialog/.test(clean)) &&
        !/\bToneDialog\b/.test(clean)
      ) {
        slugs.add("dialog");
      }
      if (/<table\b[^>]*\b(?:className|class)\s*=/.test(clean) && !/\bToneTable\b/.test(clean)) {
        slugs.add("table");
      }
      if (
        signals.rawStyledControls.some((c) => c.tag !== "button") &&
        /<label\b/.test(clean) &&
        !/\bToneField\b/.test(clean)
      ) {
        slugs.add("field");
      }
    }
  }

  return [...slugs].sort();
}

function buildWorkPlan(
  foundation: ProjectFoundationStatus,
  fileReports: readonly FileAlignmentReport[],
  recommendedComponents: readonly string[]
): AlignmentWorkBatch[] {
  const workPlan: AlignmentWorkBatch[] = [];

  // Phase 0: Foundation
  const foundationFilesNeedingWork = fileReports
    .filter((f) => f.role === "foundation" && (!f.passed || f.zeroMigration))
    .map((f) => f.path);
  const phase0Actions: string[] = [];
  if (!foundation.tokensLoaded) {
    phase0Actions.push(
      "Load Tone UI tokens/CSS floor (`node tone.mjs tokens tone-css --out src/styles/tone.css` and import in app entry; optionally `tokens tailwind-v4`)"
    );
  }
  if (!foundation.fontsConfigured) {
    phase0Actions.push(
      'Configure Tone typography (`npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json` or explicitly opt into `data-tone-font="system"`)'
    );
  }
  if (!foundation.darkModeReady) {
    phase0Actions.push(
      "Enable Light + Dark parity via `.dark` / `data-tone-mode` toggle backed by Tone `tokens.css`"
    );
  }
  if (foundationFilesNeedingWork.length > 0) {
    phase0Actions.push("Fix compliance violations in entry/foundation stylesheets and layouts");
  }
  if (phase0Actions.length > 0 || foundationFilesNeedingWork.length > 0) {
    workPlan.push({
      phase: 0,
      title: "Phase 0 · Foundation & Tokens",
      description:
        "Establish Tone UI CSS tokens, typography, and Light/Dark parity once before touching pages.",
      files: foundationFilesNeedingWork,
      actions: phase0Actions,
    });
  }

  // Phase 1: Shared UI & Styles
  const sharedUiFiles = fileReports
    .filter(
      (f) =>
        (f.role === "shared-ui" || f.role === "style") &&
        (f.mustCount > 0 || f.shouldCount > 0 || f.zeroMigration)
    )
    .sort((a, b) => a.score - b.score || a.path.localeCompare(b.path))
    .map((f) => f.path);

  if (sharedUiFiles.length > 0 || recommendedComponents.length > 0) {
    const phase1Actions = [
      "Run deterministic codemod (`node tone.mjs fix <dir> --write`) to clear default Tailwind colors, radii, shadows, bold weights, and `transition-all`",
    ];
    if (recommendedComponents.length > 0) {
      phase1Actions.push(
        `Install Tone UI primitives: \`node tone.mjs add ${recommendedComponents.join(" ")}\` and replace hand-styled native controls`
      );
    }
    phase1Actions.push(
      "Flatten nested bordered cards into recessed `--tone-bg-subtle` surfaces (`TONE-020`)"
    );
    workPlan.push({
      phase: 1,
      title: "Phase 1 · Shared UI & Styles",
      description:
        "Migrate shared components, primitives, and stylesheets first so downstream pages inherit Tone physics.",
      files: sharedUiFiles,
      actions: phase1Actions,
    });
  }

  // Phase 2: Pages & Views
  const pageFiles = fileReports
    .filter(
      (f) =>
        (f.role === "page" || f.role === "other") &&
        f.isUiFile &&
        (f.mustCount > 0 || f.shouldCount > 0 || f.zeroMigration)
    )
    .sort((a, b) => a.score - b.score || a.path.localeCompare(b.path))
    .map((f) => f.path);

  if (pageFiles.length > 0) {
    workPlan.push({
      phase: 2,
      title: "Phase 2 · Pages & Feature Views (1–3 files per batch)",
      description:
        "Migrate remaining pages in small 1–3 file batches so zero UI files are skipped or half-migrated.",
      files: pageFiles,
      actions: [
        "Migrate 1–3 pages per batch, verifying zero remaining zero-migration UI files",
        "Run dedicated Copy Diet pass to delete AI-slop helper sentences and 12px `<p>` captions (`TONE-013`)",
        "Run `node tone.mjs audit <dir> --align --receipt` until verdict is `PASS`",
      ],
    });
  }

  return workPlan;
}

/**
 * Evaluates full-project Tone UI alignment across an in-memory file set.
 * Pure TypeScript with zero Node/DOM/framework dependencies.
 */
export function analyzeProjectAlignment(
  files: readonly AlignmentInputFile[],
  opts?: AnalyzeProjectAlignmentOptions
): ProjectAlignmentReport {
  const sortedFiles = [...files].sort((a, b) =>
    normalizePath(a.path).localeCompare(normalizePath(b.path))
  );

  const foundationSources = opts?.foundationContextFiles
    ? [...sortedFiles, ...opts.foundationContextFiles]
    : sortedFiles;
  const foundation = detectProjectFoundation(foundationSources);
  const fileReports: FileAlignmentReport[] = [];

  let totalMust = 0;
  let totalShould = 0;
  let totalToneComponentsAndContracts = 0;
  let totalRawStyledControls = 0;
  let uiFileCount = 0;
  let uiFilesWithToneAdoption = 0;
  let uiScoreSum = 0;

  for (const file of sortedFiles) {
    const normPath = normalizePath(file.path);
    const ext = getExtension(normPath);
    const isCss = ext === ".css";
    const role = classifyFileRole(normPath);
    const clean = stripSimpleComments(file.content);

    const hasVisualStyling = detectVisualStyling(file.content, ext);
    const isToneTokenSheet =
      isCss &&
      ((/--tone-bg\s*:/.test(clean) && /--tone-ink\s*:/.test(clean)) ||
        (/@theme\s+inline\b/.test(clean) && /--color-tone-bg\s*:/.test(clean)));
    const isOfficialPrimitive = !isCss && hasTonePrimitiveHeader(file.content);

    const isAuditableExt = isCss || UI_TEMPLATE_EXTENSIONS.has(ext) || CODE_EXTENSIONS.has(ext);
    const isUiFile =
      isCss || UI_TEMPLATE_EXTENSIONS.has(ext) || (CODE_EXTENSIONS.has(ext) && hasVisualStyling);

    const audit = isAuditableExt
      ? auditBrandComplianceRules({
          slug: "tone",
          filePath: normPath,
          css: isCss ? file.content : undefined,
          code: isCss ? undefined : file.content,
          declaredVars: opts?.declaredVars,
          mode: "align",
        })
      : { passed: true, mustCount: 0, shouldCount: 0, violations: [] };

    const rawSignals = isAuditableExt
      ? inspectAlignmentSignals({
          css: isCss ? file.content : undefined,
          code: isCss ? undefined : file.content,
        })
      : {
          rawGeometryCount: 0,
          rawGeometryMatches: [],
          rawStyledControls: [],
          nestedBorderCards: [],
        };
    const signals = isOfficialPrimitive ? { ...rawSignals, rawStyledControls: [] } : rawSignals;

    const toneTokenUsageCount = (clean.match(TONE_TOKEN_USAGE_RE) ?? []).length;
    const toneComponentUsageCount = isCss ? 0 : (clean.match(TONE_COMPONENT_TAG_RE) ?? []).length;
    const toneContractClassCount = (clean.match(TONE_CONTRACT_CLASS_RE) ?? []).length;
    const toneAdoptionCount =
      toneTokenUsageCount + toneComponentUsageCount + toneContractClassCount;

    const zeroMigration =
      isUiFile &&
      hasVisualStyling &&
      !isToneTokenSheet &&
      !isOfficialPrimitive &&
      toneAdoptionCount === 0;

    let score = 100;
    if (isUiFile) {
      score -= audit.mustCount * 14;
      score -= audit.shouldCount * 4;
      score -= Math.min(15, signals.rawGeometryCount * 2);
      score -= Math.min(18, signals.rawStyledControls.length * 4);
      if (zeroMigration) {
        score = Math.min(40, score - 25);
      }
      score = Math.max(0, Math.min(100, Math.round(score)));

      uiFileCount++;
      uiScoreSum += score;
      if (toneAdoptionCount > 0 || isToneTokenSheet || isOfficialPrimitive) {
        uiFilesWithToneAdoption++;
      }
      totalToneComponentsAndContracts += toneComponentUsageCount + toneContractClassCount;
      totalRawStyledControls += signals.rawStyledControls.length;
    }

    totalMust += audit.mustCount;
    totalShould += audit.shouldCount;

    fileReports.push({
      path: normPath,
      role,
      isUiFile,
      score,
      passed: audit.passed && !zeroMigration,
      mustCount: audit.mustCount,
      shouldCount: audit.shouldCount,
      rawTailwindGeometryCount: signals.rawGeometryCount,
      rawStyledControlsCount: signals.rawStyledControls.length,
      rawControlTags: [...new Set(signals.rawStyledControls.map((c) => c.tag))].sort(),
      toneTokenUsageCount,
      toneComponentUsageCount,
      toneContractClassCount,
      toneAdoptionCount,
      hasVisualStyling,
      zeroMigration,
      violations: audit.violations,
    });
  }

  const zeroMigrationFiles = fileReports.filter((f) => f.zeroMigration).map((f) => f.path);

  // Tone Component Adoption % (0..100)
  let toneComponentAdoptionPct = 100;
  if (totalToneComponentsAndContracts + totalRawStyledControls > 0) {
    toneComponentAdoptionPct = Math.round(
      (totalToneComponentsAndContracts /
        (totalToneComponentsAndContracts + totalRawStyledControls)) *
        100
    );
  } else if (uiFileCount > 0) {
    toneComponentAdoptionPct = Math.round((uiFilesWithToneAdoption / uiFileCount) * 100);
  }

  // Overall Project Alignment Score (0..100): 75% UI file average + 25% Foundation - zero-migration penalty
  const avgFileScore = uiFileCount > 0 ? uiScoreSum / uiFileCount : 100;
  const foundationPoints =
    (foundation.tokensLoaded ? 10 : 0) +
    (foundation.fontsConfigured ? 8 : 0) +
    (foundation.darkModeReady ? 7 : 0);
  const zeroMigrationPenalty =
    uiFileCount > 0 ? Math.min(20, Math.round((zeroMigrationFiles.length / uiFileCount) * 20)) : 0;

  const alignmentScore = Math.max(
    0,
    Math.min(100, Math.round(avgFileScore * 0.75 + foundationPoints - zeroMigrationPenalty))
  );

  const recommendedComponents = inferRecommendedSlugs(sortedFiles, fileReports);
  const recommendedAddCommand =
    recommendedComponents.length > 0
      ? `node tone.mjs add ${recommendedComponents.join(" ")}`
      : null;

  const workPlan = buildWorkPlan(foundation, fileReports, recommendedComponents);

  const passed =
    totalMust === 0 &&
    zeroMigrationFiles.length === 0 &&
    foundation.tokensLoaded &&
    foundation.fontsConfigured &&
    foundation.darkModeReady;

  return {
    scannedFiles: sortedFiles.length,
    uiFiles: uiFileCount,
    alignmentScore,
    toneComponentAdoptionPct,
    foundation,
    totalMust,
    totalShould,
    zeroMigrationFiles,
    recommendedComponents,
    recommendedAddCommand,
    files: fileReports,
    workPlan,
    passed,
  };
}

/**
 * Pure TypeScript FIPS 180-4 SHA-256 (UTF-8 -> lowercase 64-hex string).
 * Keeps `@tonenote/core` 100% browser-safe with zero `node:crypto` imports.
 */
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256HexPure(message: string): string {
  const bytes = new TextEncoder().encode(message);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  const hiBits = Math.floor(bitLen / 0x100000000);
  const loBits = bitLen >>> 0;
  view.setUint32(paddedLen - 8, hiBits, false);
  view.setUint32(paddedLen - 4, loBits, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 =
        ((w[i - 15]! >>> 7) | (w[i - 15]! << 25)) ^
        ((w[i - 15]! >>> 18) | (w[i - 15]! << 14)) ^
        (w[i - 15]! >>> 3);
      const s1 =
        ((w[i - 2]! >>> 17) | (w[i - 2]! << 15)) ^
        ((w[i - 2]! >>> 19) | (w[i - 2]! << 13)) ^
        (w[i - 2]! >>> 10);
      w[i] = (w[i - 16]! + s0 + w[i - 7]! + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i]! + w[i]!) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7].map((n) => n.toString(16).padStart(8, "0")).join("");
}

/**
 * Computes a deterministic SHA-256 content fingerprint over an ordered array of files
 * (can be used both in browser/pure-TS callers and cross-verified against Node crypto).
 */
export function computeAlignmentFingerprint(files: readonly AlignmentInputFile[]): string {
  const sorted = [...files].sort((a, b) =>
    normalizePath(a.path).localeCompare(normalizePath(b.path))
  );
  const payload = sorted.map((f) => `${normalizePath(f.path)}\0${f.content}`).join("\0\n");
  return sha256HexPure(payload);
}

/**
 * Builds a deterministic, tamper-evident Completion Receipt from a `ProjectAlignmentReport`
 * and a SHA-256 content fingerprint of all scanned files.
 */
export function buildAlignmentReceipt(
  report: ProjectAlignmentReport,
  fingerprint: string
): AlignmentCompletionReceipt {
  const toneComponentUsages = report.files.reduce((sum, f) => sum + f.toneComponentUsageCount, 0);
  const toneContractUsages = report.files.reduce((sum, f) => sum + f.toneContractClassCount, 0);
  const rawStyledControls = report.files.reduce((sum, f) => sum + f.rawStyledControlsCount, 0);
  const toneAdoptionUsages = report.files.reduce((sum, f) => sum + f.toneAdoptionCount, 0);
  const failingFiles = report.files.filter((f) => !f.passed).map((f) => f.path);

  const corePayload = {
    schemaVersion: 1 as const,
    verdict: (report.passed ? "PASS" : "FAIL") as "PASS" | "FAIL",
    scannedFiles: report.scannedFiles,
    uiFiles: report.uiFiles,
    fingerprintSha256: fingerprint.trim(),
    alignmentScore: report.alignmentScore,
    toneComponentAdoptionPct: report.toneComponentAdoptionPct,
    foundation: {
      tokensLoaded: report.foundation.tokensLoaded,
      fontsConfigured: report.foundation.fontsConfigured,
      darkModeReady: report.foundation.darkModeReady,
    },
    totals: {
      mustViolations: report.totalMust,
      shouldViolations: report.totalShould,
      zeroMigrationFiles: report.zeroMigrationFiles.length,
      rawStyledControls,
      toneAdoptionUsages,
    },
    componentAdoption: {
      adoptionPct: report.toneComponentAdoptionPct,
      toneComponentUsages,
      toneContractUsages,
      rawStyledControls,
      recommendedComponents: [...report.recommendedComponents],
    },
    failingFiles,
    zeroMigrationFiles: [...report.zeroMigrationFiles],
  };

  const receiptHash = sha256HexPure(JSON.stringify(corePayload));

  return {
    ...corePayload,
    receiptHash,
  };
}
