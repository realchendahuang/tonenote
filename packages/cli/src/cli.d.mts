export type PullFormat = "all" | "core" | "tailwind" | "shadcn" | "dtcg" | "figma";

export interface CliRuntime {
  fetch?: typeof globalThis.fetch;
  cwd?: string;
  stdout?: (text: string) => void;
  stderr?: (text: string) => void;
  version?: string;
}

export interface ParsedCliOptions {
  origin: string;
  kind?: string;
  category?: string;
  mode?: string;
  dir?: string;
  format: string;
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

export declare const DEFAULT_ORIGIN: string;
export declare const VALID_KINDS: Set<string>;
export declare const VALID_MODES: Set<string>;
export declare const VALID_FORMATS: Set<string>;
export declare const FORMAT_FILES: Record<PullFormat, readonly string[]>;

export declare function isCjkAwarePackFile(filename: string): boolean;
export declare function formatRootHelp(version: string): string;
export declare function formatCommandHelp(command: string): string | null;
export declare function parseArgs(argv: readonly string[]): ParsedCliArgs;
export declare function runCli(argv: readonly string[], runtime?: CliRuntime): Promise<number>;
