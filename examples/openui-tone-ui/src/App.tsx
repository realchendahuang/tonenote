import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  createToneAgUiAdapter,
  type AgUiAdapterSnapshot,
  type ToneAgUiAdapter,
} from "../../../packages/json-render/src/ag-ui/index.ts";
import { toneCatalog } from "../../../packages/json-render/src/catalog.ts";
import {
  createToneRendererRuntime,
  estimatePromptTokens,
  type ToneRendererRuntime,
} from "../../../packages/json-render/src/core/index.ts";
import { AGUI_SSE_DEMO_FRAMES, OPENUI_PRESETS, type OpenUIPresetDefinition } from "./presets.ts";
import {
  migrateOpenUIResultWithReport,
  toneOpenUILibrary,
  toneOpenUILibraryManifest,
  toneOpenUIPromptOptions,
  validateMigratedToneSpec,
} from "./tone-openui-library.ts";
import { ToneSpecPreview } from "./ToneSpecPreview.tsx";

type WorkbenchTab = "openui" | "agui" | "prompt";
type PromptViewMode = "openui" | "tone-full" | "tone-slim";

function getInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function byteLengthUtf8(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("openui");

  // 1. OpenUI ParseResult -> ToneSpec Bridge state
  const [selectedPresetId, setSelectedPresetId] =
    useState<OpenUIPresetDefinition["id"]>("analytics");
  const [jsonView, setJsonView] = useState<"tone-spec" | "openui-ast">("tone-spec");
  const [actionLog, setActionLog] = useState<string[]>([]);

  const selectedPreset = useMemo(
    () => OPENUI_PRESETS.find((p) => p.id === selectedPresetId) ?? OPENUI_PRESETS[0]!,
    [selectedPresetId]
  );

  const conversion = useMemo(
    () => migrateOpenUIResultWithReport(selectedPreset.parseResult),
    [selectedPreset]
  );

  const validation = useMemo(() => validateMigratedToneSpec(conversion.spec), [conversion.spec]);

  const appendActionLog = useCallback((entry: string) => {
    const stamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setActionLog((prev) => [`[${stamp}] ${entry}`, ...prev].slice(0, 12));
  }, []);

  // 2. AG-UI SSE Streaming Replay state
  const aguiRuntimeRef = useRef<ToneRendererRuntime | null>(null);
  const aguiAdapterRef = useRef<ToneAgUiAdapter | null>(null);

  if (!aguiRuntimeRef.current) {
    aguiRuntimeRef.current = createToneRendererRuntime({
      spec: { root: "", elements: {} },
      catalog: toneCatalog,
    });
  }
  if (!aguiAdapterRef.current) {
    aguiAdapterRef.current = createToneAgUiAdapter({
      runtime: aguiRuntimeRef.current,
    });
  }

  const [aguiSnapshot, setAguiSnapshot] = useState<AgUiAdapterSnapshot>(() =>
    aguiAdapterRef.current!.getSnapshot()
  );
  const [frameCursor, setFrameCursor] = useState(0);
  const [isReplaying, setIsReplaying] = useState(false);

  useEffect(() => {
    const adapter = aguiAdapterRef.current!;
    return adapter.subscribe((snap) => setAguiSnapshot(snap));
  }, []);

  const resetAgUi = useCallback(() => {
    setIsReplaying(false);
    setFrameCursor(0);
    aguiRuntimeRef.current?.setSpec({ root: "", elements: {} });
    const nextSnap = aguiAdapterRef.current!.reset();
    setAguiSnapshot(nextSnap);
  }, []);

  const stepAgUiFrame = useCallback(() => {
    setFrameCursor((cursor) => {
      if (cursor >= AGUI_SSE_DEMO_FRAMES.length) {
        setIsReplaying(false);
        return cursor;
      }
      const frame = AGUI_SSE_DEMO_FRAMES[cursor]!;
      aguiAdapterRef.current!.pushSseChunk(frame.sseChunk);
      const nextCursor = cursor + 1;
      if (nextCursor >= AGUI_SSE_DEMO_FRAMES.length) {
        aguiAdapterRef.current!.end();
        setIsReplaying(false);
      }
      return nextCursor;
    });
  }, []);

  const playAllAgUiInstant = useCallback(() => {
    resetAgUi();
    for (const frame of AGUI_SSE_DEMO_FRAMES) {
      aguiAdapterRef.current!.pushSseChunk(frame.sseChunk);
    }
    aguiAdapterRef.current!.end();
    setFrameCursor(AGUI_SSE_DEMO_FRAMES.length);
  }, [resetAgUi]);

  useEffect(() => {
    if (!isReplaying) return;
    const timer = window.setInterval(() => {
      stepAgUiFrame();
    }, 360);
    return () => window.clearInterval(timer);
  }, [isReplaying, stepAgUiFrame]);

  // 3. Compact Prompt Inspector state
  const [promptMode, setPromptMode] = useState<PromptViewMode>("openui");
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const promptSamples = useMemo(() => {
    const openuiPrompt = toneOpenUILibrary.prompt(toneOpenUIPromptOptions);
    const toneFullCompact = toneCatalog.prompt({ format: "compact" });
    const toneSlimCompact = toneCatalog.prompt({
      format: "compact",
      includeGroups: ["layout", "feedback", "input"],
    });
    return {
      openui: {
        label: "OpenUI Library Prompt (58 components)",
        text: openuiPrompt,
        bytes: byteLengthUtf8(openuiPrompt),
        tokens: estimatePromptTokens(openuiPrompt),
      },
      "tone-full": {
        label: "Tone Catalog Compact (all 58 components)",
        text: toneFullCompact,
        bytes: byteLengthUtf8(toneFullCompact),
        tokens: estimatePromptTokens(toneFullCompact),
      },
      "tone-slim": {
        label: "Tone Catalog Compact Subset (25 core components)",
        text: toneSlimCompact,
        bytes: byteLengthUtf8(toneSlimCompact),
        tokens: estimatePromptTokens(toneSlimCompact),
      },
    };
  }, []);

  const activePrompt = promptSamples[promptMode];

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.setAttribute("data-tone-mode", next);
      try {
        window.localStorage.setItem("tone-openui-theme", next);
      } catch {
        // Ignore storage errors in sandboxed iframes
      }
      return next;
    });
  }, []);

  const handleCopyPrompt = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(activePrompt.text).then(() => {
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 1600);
    });
  }, [activePrompt.text]);

  return (
    <div className="openui-shell">
      <header className="openui-header">
        <div className="openui-brand">
          <div className="openui-brand-row">
            <h1 className="openui-title">Tone UI × OpenUI &amp; AG-UI</h1>
            <span className="openui-badge" data-tone="success">
              {toneOpenUILibraryManifest.componentCount} components · Zero drift
            </span>
            <span className="openui-badge">Zero @openuidev/* · Zero @ag-ui/*</span>
          </div>
          <p className="openui-subtitle">
            Official-spec runnable workbench — Radix Sand tokens, zero-prompt-change OpenUI
            conversion, AG-UI SSE replay, and compact prompt inspection.
          </p>
        </div>

        <div className="openui-header-actions">
          <nav className="openui-tabs" aria-label="Workbench sections">
            <button
              type="button"
              className="openui-tab"
              data-active={activeTab === "openui"}
              onClick={() => setActiveTab("openui")}
            >
              OpenUI Bridge
            </button>
            <button
              type="button"
              className="openui-tab"
              data-active={activeTab === "agui"}
              onClick={() => setActiveTab("agui")}
            >
              AG-UI SSE Replay
            </button>
            <button
              type="button"
              className="openui-tab"
              data-active={activeTab === "prompt"}
              onClick={() => setActiveTab("prompt")}
            >
              Compact Prompt
            </button>
          </nav>

          <button
            type="button"
            className="openui-btn"
            data-variant="secondary"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
          >
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </div>
      </header>

      {activeTab === "openui" && (
        <>
          <div className="openui-toolbar">
            <div className="openui-preset-bar" role="group" aria-label="OpenUI business presets">
              {OPENUI_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className="openui-btn"
                  data-active={preset.id === selectedPreset.id}
                  onClick={() => {
                    setSelectedPresetId(preset.id);
                    setActionLog([]);
                  }}
                >
                  {preset.title}
                </button>
              ))}
            </div>

            <div className="openui-preset-bar">
              {selectedPreset.highlights.map((item) => (
                <span key={item} className="openui-badge">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="openui-grid-2">
            <section className="openui-panel">
              <div className="openui-panel-header">
                <div>
                  <h2 className="openui-panel-title">Live ToneSpec Preview</h2>
                  <p className="openui-muted">{selectedPreset.summary}</p>
                </div>
                <span className="openui-badge" data-tone={validation.ok ? "success" : "warning"}>
                  {validation.ok
                    ? "toneCatalog.validateSpec: valid"
                    : `${validation.issues.length} validation issue(s)`}
                </span>
              </div>

              <ToneSpecPreview spec={conversion.spec} onLogAction={appendActionLog} />

              {actionLog.length > 0 && (
                <div className="openui-log-list" aria-label="Interaction log">
                  {actionLog.map((entry, idx) => (
                    <div key={`${entry}-${idx}`} className="openui-log-entry">
                      {entry}
                    </div>
                  ))}
                </div>
              )}
            </section>

            <aside className="openui-panel">
              <div className="openui-panel-header">
                <h2 className="openui-panel-title">Conversion &amp; Security Diagnostics</h2>
                <span className="openui-badge">{conversion.nodeCount} nodes</span>
              </div>

              <div className="openui-stat-row">
                <div className="openui-stat-cell">
                  <span className="openui-stat-label">Validation</span>
                  <span className="openui-stat-value">{validation.ok ? "Pass" : "Review"}</span>
                </div>
                <div className="openui-stat-cell">
                  <span className="openui-stat-label">Mapped Aliases</span>
                  <span className="openui-stat-value">
                    {Object.keys(conversion.mappedComponents).length}
                  </span>
                </div>
                <div className="openui-stat-cell">
                  <span className="openui-stat-label">Blocked Threats</span>
                  <span className="openui-stat-value">{conversion.securityBlocks.length}</span>
                </div>
              </div>

              <div className="openui-kv-list">
                {Object.entries(conversion.mappedComponents).map(([sourceName, targetName]) => (
                  <div key={sourceName} className="openui-kv-row">
                    <span className="openui-mono">{sourceName}</span>
                    <span className="openui-badge" data-tone="info">
                      → {targetName}
                    </span>
                  </div>
                ))}
              </div>

              {conversion.securityBlocks.length > 0 && (
                <div className="preview-callout" data-tone="warning">
                  <strong>Security guardrails blocked unsafe payload(s)</strong>
                  {conversion.securityBlocks.map((blk, idx) => (
                    <span key={`${blk.reason}-${idx}`} className="openui-mono">
                      [{blk.reason}] {blk.component}.{blk.path}: {blk.detail}
                    </span>
                  ))}
                </div>
              )}

              {!validation.ok && (
                <div className="preview-callout" data-tone="destructive">
                  <strong>
                    Validation issues ({validation.code}): {validation.message}
                  </strong>
                  {validation.issues.map((issue, idx) => (
                    <span key={`${issue}-${idx}`} className="openui-mono">
                      {issue}
                    </span>
                  ))}
                </div>
              )}

              <div className="openui-toolbar">
                <span className="preview-label">Payload Inspector</span>
                <div className="openui-tabs">
                  <button
                    type="button"
                    className="openui-tab"
                    data-active={jsonView === "tone-spec"}
                    onClick={() => setJsonView("tone-spec")}
                  >
                    Converted ToneSpec
                  </button>
                  <button
                    type="button"
                    className="openui-tab"
                    data-active={jsonView === "openui-ast"}
                    onClick={() => setJsonView("openui-ast")}
                  >
                    Input OpenUI ParseResult
                  </button>
                </div>
              </div>

              <pre className="openui-code-box">
                {JSON.stringify(
                  jsonView === "tone-spec" ? conversion.spec : selectedPreset.parseResult,
                  null,
                  2
                )}
              </pre>
            </aside>
          </div>
        </>
      )}

      {activeTab === "agui" && (
        <div className="openui-grid-2">
          <section className="openui-panel">
            <div className="openui-panel-header">
              <div>
                <h2 className="openui-panel-title">AG-UI SSE Live Stream Replay</h2>
                <p className="openui-muted">
                  Zero-dependency <code>createToneAgUiAdapter</code> handling RUN_STARTED,
                  TOOL_CALL_* (with OpenAI snapshot dedup), RFC 6902 STATE_DELTA, and fenced{" "}
                  <code>tone-ui</code> patches.
                </p>
              </div>
              <span
                className="openui-badge"
                data-tone={
                  aguiSnapshot.status === "finished"
                    ? "success"
                    : aguiSnapshot.status === "running"
                      ? "info"
                      : "neutral"
                }
              >
                {aguiSnapshot.status} · {frameCursor}/{AGUI_SSE_DEMO_FRAMES.length}
              </span>
            </div>

            <div className="openui-preset-bar">
              <button
                type="button"
                className="openui-btn"
                data-variant="primary"
                disabled={isReplaying}
                onClick={() => {
                  if (frameCursor >= AGUI_SSE_DEMO_FRAMES.length) {
                    resetAgUi();
                  }
                  setIsReplaying(true);
                }}
              >
                {isReplaying ? "Streaming..." : "Play SSE Stream"}
              </button>
              <button
                type="button"
                className="openui-btn"
                data-variant="secondary"
                disabled={isReplaying || frameCursor >= AGUI_SSE_DEMO_FRAMES.length}
                onClick={stepAgUiFrame}
              >
                Step Next Frame
              </button>
              <button
                type="button"
                className="openui-btn"
                data-variant="secondary"
                onClick={playAllAgUiInstant}
              >
                Replay Instant
              </button>
              <button type="button" className="openui-btn" data-variant="ghost" onClick={resetAgUi}>
                Reset
              </button>
            </div>

            <ToneSpecPreview
              spec={aguiSnapshot.streamSnapshot.spec}
              runtime={aguiRuntimeRef.current!}
            />

            <div className="preview-field">
              <span className="preview-label">Tool Calls (argsEmittedSoFar dedup)</span>
              {aguiSnapshot.toolCalls.length === 0 ? (
                <p className="openui-muted">Waiting for TOOL_CALL_START...</p>
              ) : (
                <div className="preview-step-list">
                  {aguiSnapshot.toolCalls.map((tc) => (
                    <div key={tc.id} className="preview-step-item">
                      <span className="openui-mono">
                        {tc.name}({tc.args})
                      </span>
                      <span
                        className="openui-badge"
                        data-tone={tc.status === "completed" ? "success" : "info"}
                      >
                        {tc.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <aside className="openui-panel">
            <div className="openui-panel-header">
              <h2 className="openui-panel-title">Synced Runtime State &amp; SSE Frames</h2>
              <span className="openui-badge">
                {aguiSnapshot.completedSteps.length} completed step(s)
              </span>
            </div>

            <div className="preview-field">
              <span className="preview-label">RFC 6902 Runtime State</span>
              <pre className="openui-code-box">{JSON.stringify(aguiSnapshot.state, null, 2)}</pre>
            </div>

            <div className="preview-field">
              <span className="preview-label">SSE Event Sequence</span>
              <div className="openui-kv-list">
                {AGUI_SSE_DEMO_FRAMES.map((frame, idx) => {
                  const delivered = idx < frameCursor;
                  return (
                    <div key={frame.id} className="openui-kv-row">
                      <span className="openui-mono">
                        {idx + 1}. {frame.label}
                      </span>
                      <span className="openui-badge" data-tone={delivered ? "success" : "neutral"}>
                        {delivered ? "delivered" : "queued"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {activeTab === "prompt" && (
        <section className="openui-panel">
          <div className="openui-panel-header">
            <div>
              <h2 className="openui-panel-title">Compact System Prompt Inspector</h2>
              <p className="openui-muted">
                Compare OpenUI Lang positional prompt output against Tone UI compact JSONL catalog
                prompts in real time.
              </p>
            </div>
            <button
              type="button"
              className="openui-btn"
              data-variant="primary"
              onClick={handleCopyPrompt}
            >
              {copiedPrompt ? "Copied" : "Copy Prompt"}
            </button>
          </div>

          <div className="openui-preset-bar">
            {(["openui", "tone-full", "tone-slim"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className="openui-btn"
                data-active={promptMode === mode}
                onClick={() => setPromptMode(mode)}
              >
                {promptSamples[mode].label}
              </button>
            ))}
          </div>

          <div className="openui-stat-row">
            <div className="openui-stat-cell">
              <span className="openui-stat-label">UTF-8 Bytes</span>
              <span className="openui-stat-value">{activePrompt.bytes.toLocaleString()} B</span>
            </div>
            <div className="openui-stat-cell">
              <span className="openui-stat-label">Characters</span>
              <span className="openui-stat-value">{activePrompt.text.length.toLocaleString()}</span>
            </div>
            <div className="openui-stat-cell">
              <span className="openui-stat-label">Estimated Tokens</span>
              <span className="openui-stat-value">~{activePrompt.tokens.toLocaleString()}</span>
            </div>
            <div className="openui-stat-cell">
              <span className="openui-stat-label">Catalog Groups</span>
              <span className="openui-stat-value">
                {toneOpenUILibraryManifest.componentGroups.length} groups / 58 comps
              </span>
            </div>
          </div>

          <pre className="openui-code-box">{activePrompt.text}</pre>
        </section>
      )}
    </div>
  );
}
