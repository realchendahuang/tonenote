/**
 * Zero-dependency duck-typed OpenUI Lang & OpenUI Library contracts.
 *
 * Compatible with `@openuidev/lang-core`, `@openuidev/react-lang`, and
 * `@openuidev/vue-lang` without listing any `@openuidev/*` package as a
 * runtime dependency (zero postinstall telemetry).
 */

import type { z } from "zod";
import type { ToneComponentCategory } from "../core/index.ts";

// ── Element & AST Contracts (100% duck-type compatible with @openuidev/lang-core) ──

/**
 * Runtime shape of a parsed OpenUI sub-component element as seen by parent renderers.
 */
export interface OpenUISubComponentOf<P = Record<string, unknown>> {
  readonly type: "element";
  readonly typeName: string;
  readonly props: P;
  readonly partial: boolean;
}

/**
 * A resolved OpenUI component node produced by `@openuidev/lang-core`'s parser.
 */
export interface OpenUIElementNode {
  readonly type: "element";
  readonly statementId?: string;
  readonly componentId?: string;
  readonly typeName: string;
  readonly props: Record<string, unknown>;
  readonly partial: boolean;
  readonly hasDynamicProps?: boolean;
}

export function isOpenUIElementNode(value: unknown): value is OpenUIElementNode {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const node = value as Record<string, unknown>;
  return (
    node.type === "element" &&
    typeof node.typeName === "string" &&
    typeof node.props === "object" &&
    node.props !== null &&
    !Array.isArray(node.props) &&
    typeof node.partial === "boolean"
  );
}

export type OpenUIValidationErrorCode =
  | "missing-required"
  | "null-required"
  | "unknown-component"
  | "inline-reserved"
  | "excess-args"
  | "type-mismatch"
  | "unknown-function"
  | "query-cycle"
  | "no-root";

export interface OpenUIValidationError {
  readonly code: OpenUIValidationErrorCode | (string & {});
  readonly component: string;
  readonly path: string;
  readonly message: string;
  readonly statementId?: string;
  readonly severity?: "warning";
}

export type OpenUIActionStep =
  | { readonly type: "run"; readonly statementId: string; readonly refType: "query" | "mutation" }
  | { readonly type: "continue_conversation"; readonly message: string; readonly context?: unknown }
  | { readonly type: "open_url"; readonly url: string }
  | {
      readonly type: "set";
      readonly target: string;
      readonly valueAST?: unknown;
      readonly value?: unknown;
    }
  | { readonly type: "reset"; readonly targets: readonly string[] }
  | {
      readonly type: "custom_action";
      readonly name: string;
      readonly params: Record<string, unknown>;
    };

export interface OpenUIActionPlan {
  readonly steps: readonly OpenUIActionStep[];
}

export interface OpenUIActionEvent {
  readonly type: "continue_conversation" | "open_url" | (string & {});
  readonly params: Record<string, unknown>;
  readonly humanFriendlyMessage?: string;
  readonly formState?: Record<string, unknown>;
  readonly formName?: string;
}

export interface OpenUIParseMeta {
  readonly incomplete?: boolean;
  readonly unresolved?: readonly string[];
  readonly orphaned?: readonly string[];
  readonly statementCount?: number;
  readonly errors?: readonly OpenUIValidationError[];
}

/**
 * Duck-typed output of `@openuidev/lang-core`'s `parser.parse(text)`.
 */
export interface OpenUIParseResult {
  readonly root: OpenUIElementNode | null;
  readonly rootExpression?: unknown;
  readonly meta?: OpenUIParseMeta;
  readonly stateDeclarations?: Readonly<Record<string, unknown>>;
  readonly queryStatements?: readonly unknown[];
  readonly mutationStatements?: readonly unknown[];
}

// ── Library & Factory Contracts (React + Vue framework-agnostic) ──────────────

export interface OpenUIComponentRenderProps<P = Record<string, unknown>, RenderNode = unknown> {
  readonly props: P;
  readonly renderNode: (value: unknown) => RenderNode;
  readonly statementId?: string;
  readonly bindSource?: unknown;
}

export interface OpenUIDefinedComponent<
  TProps extends z.ZodObject<z.ZodRawShape> = z.ZodObject<z.ZodRawShape>,
  C = unknown,
> {
  readonly name: string;
  readonly props: TProps;
  readonly description: string;
  readonly component: C;
  readonly ref: z.ZodType<OpenUISubComponentOf<z.infer<TProps>>>;
}

export interface OpenUIComponentGroup {
  readonly name: string;
  readonly components: string[];
  readonly notes?: string[];
}

export interface OpenUIToolSpec {
  readonly name: string;
  readonly description?: string;
  readonly inputSchema?: Record<string, unknown>;
  readonly outputSchema?: Record<string, unknown>;
}

export type OpenUIToolDescriptor = string | OpenUIToolSpec;

export interface OpenUIPromptOptions {
  readonly preamble?: string;
  readonly additionalRules?: string[];
  readonly examples?: string[];
  readonly toolExamples?: string[];
  readonly tools?: OpenUIToolDescriptor[];
  readonly editMode?: boolean;
  readonly inlineMode?: boolean;
  readonly toolCalls?: boolean;
  readonly bindings?: boolean;
  readonly builtinFunctions?: boolean;
}

export interface OpenUIComponentPromptSpec {
  readonly signature: string;
  readonly description: string;
}

export interface OpenUILibraryJSONSchema {
  readonly $defs?: Record<string, Record<string, unknown>>;
  readonly properties?: Record<string, unknown>;
  readonly functions?: Record<string, unknown>;
  readonly actions?: Record<string, unknown>;
}

export interface OpenUILibrarySpec {
  readonly root?: string;
  readonly id?: string;
  readonly components: Record<string, OpenUIComponentPromptSpec>;
  readonly componentGroups?: OpenUIComponentGroup[];
  readonly functions?: Record<string, OpenUIComponentPromptSpec>;
  readonly actions?: Record<string, OpenUIComponentPromptSpec>;
  readonly schema?: OpenUILibraryJSONSchema;
}

export interface OpenUILibraryDefinition<C = unknown> {
  readonly components: OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>[];
  readonly componentGroups?: OpenUIComponentGroup[];
  readonly functions?: readonly unknown[];
  readonly actions?: readonly unknown[];
  readonly root?: string;
  readonly id?: string;
}

export interface OpenUILibrary<C = unknown> {
  readonly components: Record<string, OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>>;
  readonly componentGroups: OpenUIComponentGroup[] | undefined;
  readonly functions?: Record<string, unknown>;
  readonly actions?: Record<string, unknown>;
  readonly root: string | undefined;
  readonly id: string | undefined;
  readonly __libraryId?: string;
  prompt(options?: OpenUIPromptOptions): string;
  toSpec(): OpenUILibrarySpec;
  toJSONSchema(): OpenUILibraryJSONSchema;
  extend?(extension: Record<string, unknown>): OpenUILibrary<C>;
}

export type OpenUITriggerActionFn = (
  userMessage: string,
  formName?: string,
  action?: OpenUIActionPlan | { readonly type?: string; readonly params?: Record<string, unknown> }
) => void | Promise<void>;

export interface OpenUIStateFieldLike<T = unknown> {
  readonly name: string;
  value: T;
  readonly isReactive?: boolean;
  readonly setValue: (nextValue: T) => void;
}

/**
 * Dependency-injection factory matching the exports of `@openuidev/react-lang`
 * or `@openuidev/vue-lang`. Pass the module namespace directly:
 *
 * ```ts
 * import * as openuiReact from "@openuidev/react-lang";
 * const lib = createToneOpenUILibrary(openuiReact, toneComponents);
 * ```
 */
export interface OpenUIFactory<C = unknown> {
  defineComponent<T extends z.ZodObject<z.ZodRawShape>>(config: {
    name: string;
    props: T;
    description: string;
    component: C;
  }): OpenUIDefinedComponent<T, C>;
  createLibrary(input: OpenUILibraryDefinition<C>): OpenUILibrary<C>;
  /** Optional `@openuidev/lang-core` reactive schema wrapper for `$var` bindings. */
  reactive?: <T extends z.ZodTypeAny>(schema: T) => z.ZodTypeAny;
  /** Optional `@openuidev/lang-core` Action() expression schema builder. */
  action?: () => z.ZodTypeAny;
  /** Optional `@openuidev/vue-lang` `componentRenderProps` declaration object. */
  componentRenderProps?: Record<string, unknown>;
  /** Optional `@openuidev/react-lang` / `@openuidev/vue-lang` `useTriggerAction` hook/composable. */
  useTriggerAction?(): OpenUITriggerActionFn;
  /** Optional `@openuidev/react-lang` / `@openuidev/vue-lang` `useStateField` hook/composable. */
  useStateField?(name: string | (() => string), value?: unknown): OpenUIStateFieldLike;
  /** Optional `@openuidev/react-lang` / `@openuidev/vue-lang` `useFormName` hook/composable. */
  useFormName?(): unknown;
}

// ── Security & Static Manifest Contracts ──────────────────────────────────────

export interface OpenUISecurityBlockEvent {
  readonly source: "library-adapter" | "compat-bridge";
  readonly component: string;
  readonly reason:
    | "FORBIDDEN_PROP"
    | "UNSAFE_URL"
    | "FORBIDDEN_KEY"
    | "CYCLE_DETECTED"
    | "NODE_LIMIT";
  readonly detail: string;
  readonly path?: string;
}

export interface ToneOpenUIPositionalParam {
  readonly name: string;
  readonly required: boolean;
  readonly type: string;
  readonly description?: string;
}

export interface ToneOpenUIManifestComponent {
  readonly name: string;
  readonly category: ToneComponentCategory;
  readonly description: string;
  readonly whenToUse: string;
  readonly slots: readonly string[];
  readonly bindableProps: readonly string[];
  readonly events: readonly string[];
  readonly signature: string;
  readonly positionalParams: readonly ToneOpenUIPositionalParam[];
  readonly jsonSchema: Record<string, unknown>;
}

export interface ToneOpenUILibraryManifest {
  readonly schemaVersion: "1.0";
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly root: string;
  readonly generatedBy: "@tone-ui/json-render/openui";
  readonly componentCount: number;
  readonly componentGroups: readonly OpenUIComponentGroup[];
  readonly rules: readonly string[];
  readonly components: Readonly<Record<string, ToneOpenUIManifestComponent>>;
  readonly actions: Readonly<
    Record<
      string,
      {
        readonly description: string;
        readonly risk: string;
        readonly paramsSchema: Record<string, unknown>;
      }
    >
  >;
}
