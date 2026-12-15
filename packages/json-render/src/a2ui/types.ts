/**
 * Standard Google A2UI v1.0 bidirectional message & surface contracts.
 *
 * Strictly adheres to standard A2UI JSON message envelopes and JSON component trees
 * (zero proprietary DSL profiles).
 */

import type { ToneActionHandler, ToneSpec, ToneSpecElement } from "../core/index.ts";

// ── A2UI Standard Value & Data Binding Primitives ────────────────────────────

export interface A2UIDataBinding {
  readonly path: string;
  readonly literalString?: string;
  readonly literalNumber?: number;
  readonly literalBoolean?: boolean;
  readonly literalArray?: readonly unknown[];
}

export interface A2UILiteralValue {
  readonly literalString?: string;
  readonly literalNumber?: number;
  readonly literalBoolean?: boolean;
  readonly literalArray?: readonly unknown[];
}

export interface A2UIExplicitChildren {
  readonly explicitList: readonly string[];
}

export interface A2UITemplateChildren {
  readonly template?: {
    readonly dataBinding: string;
    readonly componentId: string;
    readonly key?: string;
  };
  readonly path?: string;
  readonly componentId?: string;
  readonly key?: string;
}

export type A2UIChildrenSpec = readonly string[] | A2UIExplicitChildren | A2UITemplateChildren;

export interface A2UIActionContextEntry {
  readonly key: string;
  readonly value: unknown;
}

export interface A2UIActionDefinition {
  readonly name?: string;
  readonly context?: readonly A2UIActionContextEntry[] | Readonly<Record<string, unknown>>;
  readonly event?: {
    readonly name: string;
    readonly context?: readonly A2UIActionContextEntry[] | Readonly<Record<string, unknown>>;
  };
  readonly openUrl?: {
    readonly url: string;
  };
}

// ── A2UI Dual-Form Component Definitions ─────────────────────────────────────

/**
 * Form 1 (Standard A2UI wrapped component):
 * `{ id: "card-1", component: { Card: { title: ..., child: "c1" } } }`
 */
export interface A2UIWrappedComponentNode {
  readonly id: string;
  readonly weight?: number;
  readonly slot?: string;
  readonly component: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
}

/**
 * Form 2 (Standard A2UI v1.0 flat discriminator component, matching `toA2UICatalog()`):
 * `{ id: "btn-1", component: "Button", label: "Save", children?: [...] }`
 */
export interface A2UIFlatDiscriminatorComponentNode {
  readonly id: string;
  readonly component: string;
  readonly children?: A2UIChildrenSpec;
  readonly [prop: string]: unknown;
}

/**
 * Form 3 (Explicit `{ id, type, props, children }` component):
 * `{ id: "card-1", type: "Card", props: { title: "Metrics" }, children: ["kpi-1"] }`
 */
export interface A2UIExplicitComponentNode {
  readonly id: string;
  readonly type: string;
  readonly props?: Readonly<Record<string, unknown>>;
  readonly children?: A2UIChildrenSpec;
  readonly visible?: ToneSpecElement["visible"];
  readonly repeat?: ToneSpecElement["repeat"];
  readonly validate?: ToneSpecElement["validate"];
  readonly slot?: string;
  readonly on?: ToneSpecElement["on"];
  readonly watch?: ToneSpecElement["watch"];
}

export type A2UIComponentInput =
  | A2UIWrappedComponentNode
  | A2UIFlatDiscriminatorComponentNode
  | A2UIExplicitComponentNode;

// ── Agent -> Renderer Standard A2UI v1.0 Messages ────────────────────────────

export interface A2UICreateSurfacePayload {
  readonly surfaceId: string;
  readonly catalogId?: string;
  readonly theme?: Readonly<Record<string, unknown>>;
  readonly sendDataModel?: boolean;
  readonly root?: string;
}

export interface A2UISurfaceUpdatePayload {
  readonly surfaceId: string;
  readonly components: readonly A2UIComponentInput[];
}

export interface A2UIDataModelContentEntry {
  readonly key: string;
  readonly valueString?: string;
  readonly valueNumber?: number;
  readonly valueBoolean?: boolean;
  readonly valueMap?: readonly A2UIDataModelContentEntry[];
  readonly valueArray?: readonly unknown[];
  readonly value?: unknown;
}

export interface A2UIDataModelUpdatePayload {
  readonly surfaceId: string;
  readonly path?: string;
  readonly op?: "add" | "replace" | "remove";
  readonly value?: unknown;
  readonly contents?: readonly A2UIDataModelContentEntry[];
}

export interface A2UIBeginRenderingPayload {
  readonly surfaceId: string;
  readonly root: string;
  readonly catalogId?: string;
  readonly styles?: Readonly<Record<string, unknown>>;
}

export interface A2UIDeleteSurfacePayload {
  readonly surfaceId: string;
}

export type A2UIServerMessage =
  | { readonly version?: string; readonly createSurface: A2UICreateSurfacePayload }
  | { readonly version?: string; readonly surfaceUpdate: A2UISurfaceUpdatePayload }
  | { readonly version?: string; readonly updateComponents: A2UISurfaceUpdatePayload }
  | { readonly version?: string; readonly dataModelUpdate: A2UIDataModelUpdatePayload }
  | { readonly version?: string; readonly updateDataModel: A2UIDataModelUpdatePayload }
  | { readonly version?: string; readonly beginRendering: A2UIBeginRenderingPayload }
  | { readonly version?: string; readonly deleteSurface: A2UIDeleteSurfacePayload };

// ── Renderer -> Agent Standard A2UI v1.0 Messages ────────────────────────────

export interface A2UIUserActionPayload {
  readonly name: string;
  readonly surfaceId: string;
  readonly sourceComponentId: string;
  readonly timestamp: string;
  readonly context: Readonly<Record<string, unknown>>;
}

export interface A2UIClientDataModelMetadata {
  readonly version: "1.0";
  readonly surfaces: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
}

export interface A2UIUserActionMessage {
  readonly version: "1.0";
  readonly userAction: A2UIUserActionPayload;
  readonly dataModel?: Readonly<Record<string, unknown>>;
  readonly metadata?: {
    readonly a2uiClientDataModel: A2UIClientDataModelMetadata;
  };
}

export interface A2UIUserActionOptions {
  readonly sendDataModel?: boolean;
  readonly timestamp?: string;
}

// ── Runtime Diagnostics & Surface State ──────────────────────────────────────

export type A2UIDiagnosticCode =
  | "INVALID_MESSAGE"
  | "INVALID_JSON"
  | "INVALID_SURFACE_ID"
  | "INVALID_COMPONENT"
  | "PROTOTYPE_POLLUTION"
  | "FORBIDDEN_PROP"
  | "UNSAFE_URL"
  | "DATA_MODEL_ERROR";

export interface A2UIDiagnostic {
  readonly code: A2UIDiagnosticCode;
  readonly message: string;
  readonly surfaceId?: string;
  readonly componentId?: string;
  readonly path?: string;
  readonly line?: number;
}

export interface ToneA2UISurface {
  readonly surfaceId: string;
  readonly catalogId?: string;
  readonly sendDataModel: boolean;
  readonly isReady: boolean;
  readonly root: string;
  readonly spec: ToneSpec;
  readonly state: Readonly<Record<string, unknown>>;
  readonly theme?: Readonly<Record<string, unknown>>;
  readonly styles?: Readonly<Record<string, unknown>>;
  readonly diagnostics: readonly A2UIDiagnostic[];
}

export interface A2UIProcessResult {
  readonly ok: boolean;
  readonly messageType?:
    | "createSurface"
    | "surfaceUpdate"
    | "updateComponents"
    | "dataModelUpdate"
    | "updateDataModel"
    | "beginRendering"
    | "deleteSurface";
  readonly surfaceId?: string;
  readonly surface?: ToneA2UISurface;
  readonly diagnostics: readonly A2UIDiagnostic[];
}

export interface A2UIProcessBatchResult {
  readonly ok: boolean;
  readonly processed: number;
  readonly diagnostics: readonly A2UIDiagnostic[];
}

export interface ToneA2UIAdapterOptions {
  /** Optional catalog bindable-prop hints (maps component type -> bindable prop names). */
  readonly bindablePropsByComponent?: Readonly<Record<string, readonly string[]>>;
  /** Callback invoked whenever Renderer -> Agent `userAction` messages are emitted. */
  readonly onClientMessage?: (message: A2UIUserActionMessage) => void;
  /** Callback invoked whenever a security or parsing diagnostic is produced. */
  readonly onDiagnostic?: (diagnostic: A2UIDiagnostic) => void;
  /** Optional clock override for deterministic `userAction.timestamp`. */
  readonly nowIso?: () => string;
}

export interface ToneA2UIAdapter {
  processMessage(message: unknown): A2UIProcessResult;
  processMessages(messages: readonly unknown[]): A2UIProcessBatchResult;
  processJsonl(jsonl: string): A2UIProcessBatchResult;
  pushChunk(chunk: string): A2UIProcessBatchResult;
  endStream(): A2UIProcessBatchResult;
  getSurface(surfaceId: string): ToneA2UISurface | undefined;
  getSurfaceSpec(
    surfaceId: string,
    options?: { readonly includeUnready?: boolean }
  ): ToneSpec | null;
  listSurfaces(): readonly ToneA2UISurface[];
  emitUserAction(
    surfaceId: string,
    componentId: string,
    actionName: string,
    context?: Readonly<Record<string, unknown>>,
    options?: A2UIUserActionOptions
  ): A2UIUserActionMessage;
  createSurfaceActionHandlers(
    surfaceId: string,
    defaultComponentId?: string
  ): Readonly<Record<string, ToneActionHandler>>;
  subscribe(listener: (surfaces: ReadonlyMap<string, ToneA2UISurface>) => void): () => void;
  reset(): void;
}
