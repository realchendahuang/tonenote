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

export type AgentTarget = "cursor" | "claude" | "antigravity" | "windsurf";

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
  format: string;
  formatExplicit: boolean;
  scenes?: string;
  scenesExplicit: boolean;
  agent?: string;
  agentExplicit: boolean;
  framework?: string;
  frameworkExplicit: boolean;
  global: boolean;
  json: boolean;
  cjk: boolean;
  force: boolean;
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
}

export declare const DEFAULT_ORIGIN: string;
export declare const VALID_KINDS: Set<string>;
export declare const VALID_MODES: Set<string>;
export declare const VALID_CLUSTERS: Set<string>;
export declare const VALID_FORMATS: Set<string>;
export declare const VALID_FRAMEWORKS: Set<string>;
export declare const VALID_AGENTS: Set<string>;
export declare const ALL_AGENT_TARGETS: readonly AgentTarget[];
export declare const DEFAULT_AGENT_FALLBACK: readonly AgentTarget[];
export declare const LOCKFILE_NAME: string;
export declare const LOCKFILE_SCHEMA_VERSION: number;
export declare const MARKER_BEGIN: string;
export declare const MARKER_END: string;
export declare const FORMAT_FILES: Record<PullFormat, readonly string[]>;
export declare const OPTIONAL_ALL_FILES: readonly string[];

export declare function isCjkAwarePackFile(filename: string): boolean;
export declare function detectHostFramework(
  cwd: string
): Promise<"react" | "vue" | "svelte" | "vanilla" | null>;
export declare function upsertMarkerBlock(
  existingContent: string | null | undefined,
  innerBlock: string,
  options?: UpsertMarkerBlockOptions
): string;
export declare function formatRootHelp(version: string): string;
export declare function formatCommandHelp(command: string): string | null;
export declare function parseArgs(argv: readonly string[]): ParsedCliArgs;
export declare function runCli(argv: readonly string[], runtime?: CliRuntime): Promise<number>;
