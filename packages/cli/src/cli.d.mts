export type PullFormat =
  | "all"
  | "core"
  | "css"
  | "vanilla"
  | "tailwind"
  | "shadcn"
  | "dtcg"
  | "figma"
  | "swiftui"
  | "compose"
  | "wxss"
  | "native";

export type TargetFramework = "auto" | "react" | "vue" | "svelte" | "vanilla";

export type ThemeClusterId =
  | "retro-computing"
  | "gaming-scifi"
  | "print-editorial"
  | "tactile-optical"
  | "art-pop"
  | "calm-organic";

export type AgentTarget =
  | "agents"
  | "cursor"
  | "claude"
  | "codex"
  | "antigravity"
  | "windsurf"
  | "cline"
  | "roo"
  | "opencode";

export type InitAgentTarget = AgentTarget | "auto" | "all";
export type InitAgentDestination = "agents" | "cursor" | "claude" | "windsurf";

export type DetectedCodingAgentName =
  | "claude-code"
  | "codex"
  | "cursor"
  | "windsurf"
  | "cline"
  | "roo"
  | "opencode"
  | "antigravity"
  | "deepseek-harness"
  | "pi-agent"
  | "ci"
  | "non-tty"
  | null;

export interface DetectCodingAgentOptions {
  env?: Readonly<Record<string, string | undefined>>;
  isTTY?: boolean;
}

export interface CodingAgentDetection {
  detected: boolean;
  isCodingAgent: boolean;
  isCI: boolean;
  isTTY: boolean;
  nonInteractive: boolean;
  agent: DetectedCodingAgentName;
  matchedSignals: string[];
}

export type InitAgentLang = "zh" | "en";
export type GenUiPromptFormat = "compact" | "verbose";
export type GenUiPromptMode = "standalone" | "chat";

export interface GenUiCatalogComponentSchema {
  category?: string;
  description?: string;
  whenToUse?: string;
  avoidWhen?: string;
  slots?: readonly string[];
  events?: readonly string[];
  bindableProps?: readonly string[];
  propsSchema?: Readonly<Record<string, unknown>>;
  example?: Readonly<Record<string, unknown>>;
}

export interface GenUiCatalogActionSchema {
  description?: string;
  whenToUse?: string;
  risk?: "read" | "write" | "destructive";
  paramsSchema?: Readonly<Record<string, unknown>>;
}

export interface GenUiCatalogFunctionSchema {
  description?: string;
  signature?: string;
  args?: readonly string[];
  returns?: string;
}

export interface GenUiCatalogSchema {
  name?: string;
  version?: string;
  description?: string;
  rules?: readonly string[];
  components: Readonly<Record<string, GenUiCatalogComponentSchema>>;
  actions?: Readonly<Record<string, GenUiCatalogActionSchema>>;
  functions?: Readonly<Record<string, GenUiCatalogFunctionSchema | string>>;
}

export type GenUiCatalogInput =
  | GenUiCatalogSchema
  | {
      version?: string;
      format?: string;
      componentCount?: number;
      description?: string;
      rules?: readonly string[];
      schema: GenUiCatalogSchema;
    };

export interface CompileGenUiPromptOptions {
  groups?: readonly string[];
  components?: readonly string[];
  format?: GenUiPromptFormat;
  mode?: GenUiPromptMode;
}

export interface CompiledGenUiPrompt {
  format: GenUiPromptFormat;
  mode: GenUiPromptMode;
  catalogName: string;
  catalogVersion: string;
  totalComponents: number;
  selectedComponents: string[];
  selectedGroups: string[];
  actions: string[];
  features: {
    slots: boolean;
    bindState: boolean;
    events: boolean;
    actions: boolean;
    formValidation: boolean;
    functions: boolean;
    dataOrCharts: boolean;
    tabsSlotRouting: boolean;
  };
  chars: number;
  estimatedTokens: number;
  prompt: string;
}

export type GenUiValidationCode =
  | "INVALID_JSON"
  | "INVALID_PATCH"
  | "INVALID_SPEC"
  | "UNKNOWN_COMPONENT"
  | "FORBIDDEN_PROP"
  | "UNSAFE_URL"
  | "INVALID_PROPS"
  | "UNKNOWN_ACTION"
  | "MISSING_ELEMENT"
  | "PENDING_ELEMENT"
  | "CYCLE_DETECTED"
  | "MAX_DEPTH_EXCEEDED"
  | "MAX_NODES_EXCEEDED";

export interface GenUiValidationIssue {
  code: GenUiValidationCode;
  severity: "error" | "warning";
  message: string;
  elementId?: string;
  path?: string;
  line?: number;
  suggestion?: string;
}

export interface GenUiValidationReport {
  ok: boolean;
  inputKind: "spec" | "jsonl" | "markdown-fence";
  streaming: boolean;
  catalogSource: "file" | "local" | "builtin";
  catalogPath: string | null;
  stats: {
    elementCount: number;
    expandedNodes: number;
    maxDepth: number;
    patchCount: number;
    blockCount: number;
    errorCount: number;
    warningCount: number;
  };
  errors: GenUiValidationIssue[];
  warnings: GenUiValidationIssue[];
  repairPrompt?: string;
}

export interface ValidateGenUiOptions {
  catalog?: GenUiCatalogInput;
  catalogSource?: "file" | "local" | "builtin";
  catalogPath?: string | null;
  stream?: boolean;
  includeRepairPrompt?: boolean;
}

export interface ToneNoteLockfile {
  schemaVersion: 1;
  slug: string;
  origin: string;
  contentHash: string | null;
  format: PullFormat;
  cjk: boolean;
  scenes: string;
  pulledAt: string;
  files: string[];
}

export interface CliRuntime {
  fetch?: typeof globalThis.fetch;
  cwd?: string;
  homeDir?: string;
  cacheDir?: string;
  stdout?: (text: string) => void;
  stderr?: (text: string) => void;
  stdin?: string | (() => Promise<string>);
  env?: Readonly<Record<string, string | undefined>>;
  isTTY?: boolean;
  timeoutMs?: number;
  version?: string;
}

export interface ParsedCliOptions {
  origin: string;
  originExplicit: boolean;
  timeoutMs?: number;
  kind?: string;
  category?: string;
  cluster?: string;
  mode?: string;
  dir?: string;
  file?: string;
  lang?: string;
  catalog?: string;
  groups?: string;
  components?: string;
  format: string;
  formatExplicit: boolean;
  scenes?: string;
  scenesExplicit: boolean;
  agent?: string;
  agentExplicit: boolean;
  target?: string;
  targetExplicit: boolean;
  hosts?: string;
  hostsExplicit: boolean;
  pm?: string;
  framework?: string;
  frameworkExplicit: boolean;
  global: boolean;
  skill: boolean;
  gate: boolean;
  script: boolean;
  gitHook: boolean;
  dryRun: boolean;
  stream: boolean;
  repairPrompt: boolean;
  json: boolean;
  cjk: boolean;
  force: boolean;
  allowInsecureHttp: boolean;
  trustLockOrigin: boolean;
  help: boolean;
  version: boolean;
}

export interface ParsedCliArgs {
  command?: string;
  args: string[];
  options: ParsedCliOptions;
}

export interface UpsertMarkerBlockOptions {
  defaultHeader?: string;
  fileLabel?: string;
  markerStart?: string;
  markerEnd?: string;
}

export declare const DEFAULT_ORIGIN: string;
export declare const VALID_KINDS: Set<string>;
export declare const VALID_MODES: Set<string>;
export declare const VALID_CLUSTERS: Set<string>;
export declare const VALID_FORMATS: Set<string>;
export declare const VALID_FRAMEWORKS: Set<string>;
export declare const VALID_AGENTS: Set<string>;
export declare const INIT_HOST_TARGETS: readonly InitAgentTarget[];
export declare const GLOBAL_SKILL_HOST_ROOTS: readonly string[];
export declare const ALL_AGENT_TARGETS: readonly AgentTarget[];
export declare const DEFAULT_AGENT_FALLBACK: readonly AgentTarget[];
export declare const LOCKFILE_NAME: string;
export declare const LOCKFILE_SCHEMA_VERSION: number;
export declare const MARKER_BEGIN: string;
export declare const MARKER_END: string;
export declare const TONE_UI_MARKER_START: string;
export declare const TONE_UI_MARKER_END: string;
export declare const MAX_SPEC_DEPTH: number;
export declare const MAX_RENDER_NODES: number;
export declare const FORMAT_FILES: Record<PullFormat, readonly string[]>;
export declare const OPTIONAL_ALL_FILES: readonly string[];

export declare function isCjkAwarePackFile(filename: string): boolean;
export declare function detectHostFramework(
  cwd: string
): Promise<"react" | "vue" | "svelte" | "vanilla" | null>;
export declare function detectCodingAgent(options?: DetectCodingAgentOptions): CodingAgentDetection;
export declare function buildToneUiAgentGuide(lang?: InitAgentLang): string;
export declare function estimateTokenCount(text: string): number;
export declare function isSafeGenUiUrl(raw: string): boolean;
export declare function compileGenUiPrompt(
  catalog: GenUiCatalogInput,
  options?: CompileGenUiPromptOptions
): CompiledGenUiPrompt;
export declare function validateGenUiInput(
  rawInput: string,
  options?: ValidateGenUiOptions
): GenUiValidationReport;
export declare function upsertMarkerBlock(
  existingContent: string | null | undefined,
  innerBlock: string,
  options?: UpsertMarkerBlockOptions
): string;
export declare function formatRootHelp(version: string): string;
export declare function formatCommandHelp(command: string): string | null;
export declare function parseArgs(argv: readonly string[]): ParsedCliArgs;
export declare function runCli(argv: readonly string[], runtime?: CliRuntime): Promise<number>;
