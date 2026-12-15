/**
 * `@tone-ui/json-render/stream` — True incremental streaming parser, Web Streams
 * adapter, and pure zero-cloud-dependency `TransformStream` self-healing repair
 * middleware (`createToneRepairStream` & `buildToneRepairPrompt`).
 */

export {
  applySpecPatch,
  applySpecPatches,
  isToneSpecDocument,
  isToneSpecPatch,
  parseSpecPatchLines,
} from "./core/spec-engine.ts";
export {
  consumeToneSpecReadableStream,
  createToneStreamParser,
  DEFAULT_TONE_FENCE_TAGS,
  parseToneSpecStream,
  type ConsumeToneStreamOptions,
  type ToneStreamParser,
  type ToneStreamParserOptions,
} from "./core/stream-parser.ts";
export {
  buildToneRepairPrompt,
  createToneRepairStream,
  type ToneRepairDiagnostic,
  type ToneRepairHandler,
  type ToneRepairOutput,
  type ToneRepairStreamOptions,
} from "./core/stream-repair.ts";
export type {
  ToneCatalogLike,
  ToneGenUIEventBus,
  ToneMarkdownStreamSegment,
  ToneSpec,
  ToneSpecElement,
  ToneSpecPatch,
  ToneSpecStreamSegment,
  ToneStreamDiagnostic,
  ToneStreamDiagnosticCode,
  ToneStreamFormat,
  ToneStreamSegment,
  ToneStreamSnapshot,
} from "./core/types.ts";
