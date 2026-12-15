/**
 * Tone UI (TN-BRAND-111) × OpenUI Library integration module.
 *
 * Demonstrates all 4 ecosystem compatibility layers with ZERO hard `@openuidev/*`
 * runtime dependencies (no postinstall telemetry):
 *
 * 1. Inject `@openuidev/react-lang` (58 React components) or `@openuidev/vue-lang`
 *    (37+ Vue SFCs) into `createToneOpenUILibrary(...)` in 3 lines.
 * 2. Migrate existing OpenUI prompts with zero backend prompt changes via
 *    `fromOpenUIParseResult(parseResult)` -> hardened `ToneSpec`.
 * 3. Stream directly from AG-UI / OpenAI Responses / LangGraph / Mastra / CopilotKit
 *    via `createToneAgUiAdapter(...)`.
 * 4. Export static `openui-library.json` metadata & `src/library.ts` for `openui generate`.
 */

import type { ToneSpec } from "../../../packages/json-render/src/core/index.ts";
import {
  createStandaloneOpenUIFactory,
  createToneOpenUILibrary,
  exportToneOpenUILibraryManifest,
  fromOpenUIParseResult,
  TONE_OPENUI_GROUPS,
  TONE_OPENUI_PROMPT_OPTIONS,
  TONE_OPENUI_RULES,
  type CreateToneOpenUILibraryOptions,
  type OpenUIFactory,
  type OpenUILibrary,
  type OpenUIParseResult,
  type OpenUIPromptOptions,
  type ToneOpenUILibraryManifest,
} from "../../../packages/json-render/src/openui/index.ts";

/**
 * Prompt options consumed by `openui generate src/library.ts` and `library.prompt()`.
 */
export const toneOpenUIPromptOptions: OpenUIPromptOptions = {
  ...TONE_OPENUI_PROMPT_OPTIONS,
};

/**
 * Builds a live Tone UI OpenUI Library for React (58 components) or Vue 3 (37+ SFCs)
 * by dependency-injecting the host app's `@openuidev/react-lang` or `@openuidev/vue-lang`.
 *
 * Example (React — 3 lines):
 * ```ts
 * import * as openuiReact from "@openuidev/react-lang";
 * import { createToneOpenUIExampleLibrary } from "./tone-openui-library";
 * export const library = createToneOpenUIExampleLibrary(openuiReact, toneReactComponents);
 * ```
 *
 * Example (Vue 3 — 3 lines):
 * ```ts
 * import * as openuiVue from "@openuidev/vue-lang";
 * import { h } from "vue";
 * export const library = createToneOpenUIExampleLibrary(openuiVue, toneVueComponents, { framework: "vue", h, vueCoreOnly: true });
 * ```
 */
export function createToneOpenUIExampleLibrary<C = unknown>(
  factory: OpenUIFactory<C>,
  componentsMap: Readonly<Record<string, unknown>> = {},
  options: CreateToneOpenUILibraryOptions = {}
): OpenUILibrary<C> {
  return createToneOpenUILibrary(factory, componentsMap, {
    root: "Card",
    id: options.framework === "vue" ? "tone-ui-vue" : "tone-ui",
    ...options,
  });
}

/**
 * Default static Tone UI OpenUI Library built with the zero-dependency standalone
 * factory so `openui generate src/library.ts --spec` works out of the box without
 * installing `@openuidev/*`.
 */
export const toneOpenUILibrary = createToneOpenUIExampleLibrary(
  createStandaloneOpenUIFactory(),
  {},
  { root: "Card", id: "tone-ui" }
);

/**
 * Pure-static `openui-library.json` manifest (58 components, 8 groups, Draft 2020-12 JSON Schema).
 */
export const toneOpenUILibraryManifest: ToneOpenUILibraryManifest = exportToneOpenUILibraryManifest(
  undefined,
  {
    id: "tone-ui",
    name: "Tone UI (TN-BRAND-111) OpenUI Library",
    version: "1.1.0",
    root: "Card",
  }
);

/**
 * Zero-prompt-change migration helper: converts any existing OpenUI `ParseResult`
 * (using built-in OpenUI names like `TextContent`, `CardHeader`, `Table`, `BarChartCompiled`,
 * `FollowUpBlock`, `SectionBlock`) into a hardened `ToneSpec` ready for Tone UI,
 * W3C WebMCP, 8 IM/Email channels, and SwiftUI / Jetpack Compose / MiniProgram renderers.
 */
export function migrateOpenUIResultToToneSpec(parseResult: OpenUIParseResult): ToneSpec {
  return fromOpenUIParseResult(parseResult);
}

export { TONE_OPENUI_GROUPS, TONE_OPENUI_RULES };
