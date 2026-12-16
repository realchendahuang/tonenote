import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toneCatalog } from "../../../packages/json-render/src/catalog.ts";
import {
  createToneRendererRuntime,
  type ToneRendererRuntime,
  type ToneRendererRuntimeSnapshot,
  type ToneResolvedNode,
  type ToneSpec,
} from "../../../packages/json-render/src/core/index.ts";

export interface ToneSpecPreviewProps {
  readonly spec: ToneSpec;
  readonly runtime?: ToneRendererRuntime;
  readonly onLogAction?: (entry: string) => void;
}

function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function renderNodeTree(node: ToneResolvedNode, onAction: (entry: string) => void): ReactNode {
  const { props, children, type, bindings } = node;
  const renderedChildren = children.map((child) => (
    <NodeView key={child.instanceKey} node={child} onAction={onAction} />
  ));

  switch (type) {
    case "Card": {
      const title = asString(props.title);
      const description = asString(props.description);
      return (
        <section className="preview-card">
          {(title || description) && (
            <header>
              {title && <h3 className="preview-card-title">{title}</h3>}
              {description && <p className="preview-card-desc">{description}</p>}
            </header>
          )}
          {renderedChildren}
        </section>
      );
    }

    case "Stack": {
      const dir = props.direction === "horizontal" ? "horizontal" : "vertical";
      return (
        <div className="preview-stack" data-dir={dir}>
          {renderedChildren}
        </div>
      );
    }

    case "Text": {
      const content = asString(props.content ?? props.text);
      return <p className="openui-muted">{content}</p>;
    }

    case "Badge": {
      const label = asString(props.label, "Badge");
      const tone = asString(props.tone, "neutral");
      return (
        <span className="openui-badge" data-tone={tone}>
          {label}
        </span>
      );
    }

    case "Callout":
    case "Alert": {
      const tone = asString(props.tone, "neutral");
      const title = asString(props.title);
      const message = asString(props.message ?? props.description);
      return (
        <div className="preview-callout" data-tone={tone}>
          {title && <strong>{title}</strong>}
          {message && <span>{message}</span>}
          {renderedChildren}
        </div>
      );
    }

    case "KpiCard": {
      const label = asString(props.label ?? props.title, "Metric");
      const value = asString(props.value, "—");
      const delta = asString(props.delta);
      const deltaTone = asString(props.deltaTone, "neutral");
      const comparison = asString(props.comparison);
      return (
        <div className="preview-kpi">
          <span className="preview-kpi-label">{label}</span>
          <span className="preview-kpi-value">{value}</span>
          {(delta || comparison) && (
            <div className="preview-kpi-meta">
              {delta && (
                <span
                  className="openui-badge"
                  data-tone={deltaTone === "danger" ? "destructive" : deltaTone}
                >
                  {delta}
                </span>
              )}
              {comparison && <span>{comparison}</span>}
            </div>
          )}
        </div>
      );
    }

    case "BarChart": {
      const labels = Array.isArray(props.labels) ? props.labels.map((item) => asString(item)) : [];
      const series = Array.isArray(props.series) ? props.series : [];
      const firstSeries = asRecord(series[0]);
      const values = Array.isArray(firstSeries?.data)
        ? firstSeries.data.map((n) => asNumber(n, 0))
        : [];
      const maxVal = Math.max(1, ...values);
      return (
        <div className="preview-chart">
          <div className="openui-toolbar">
            <span className="preview-label">{asString(firstSeries?.label, "BarChart")}</span>
            <span className="openui-badge">{values.length} bars</span>
          </div>
          <div className="preview-bars">
            {labels.map((label, idx) => {
              const val = values[idx] ?? 0;
              const pct = Math.max(8, Math.round((val / maxVal) * 100));
              return (
                <div key={`${label}-${idx}`} className="preview-bar-col">
                  <span className="preview-bar-label">{val}</span>
                  <div className="preview-bar-fill" style={{ height: `${pct}%` }} />
                  <span className="preview-bar-label">{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case "DataTable": {
      const columns = Array.isArray(props.columns)
        ? props.columns
            .map((col) => asRecord(col))
            .filter((col): col is Record<string, unknown> => col !== null)
        : [];
      const rows = Array.isArray(props.rows)
        ? props.rows
            .map((row) => asRecord(row))
            .filter((row): row is Record<string, unknown> => row !== null)
        : [];
      return (
        <div className="preview-table-wrap">
          <table className="preview-table">
            <thead>
              <tr>
                {columns.map((col, idx) => {
                  const key = asString(col.accessorKey ?? col.key ?? col.id, `col_${idx}`);
                  return (
                    <th key={key} data-align={col.align === "right" ? "right" : "left"}>
                      {asString(col.header ?? col.label ?? key)}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {columns.map((col, colIdx) => {
                    const key = asString(col.accessorKey ?? col.key ?? col.id, `col_${colIdx}`);
                    return (
                      <td key={key} data-align={col.align === "right" ? "right" : "left"}>
                        {asString(row[key], "—")}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    case "Form": {
      return (
        <form
          className="preview-stack"
          data-dir="vertical"
          onSubmit={(ev) => {
            ev.preventDefault();
            onAction(`Form "${asString(props.formId ?? props.title, "form")}" submitted`);
            void node.emit("submit");
          }}
        >
          {renderedChildren}
        </form>
      );
    }

    case "Input": {
      const label = asString(props.label ?? props.name);
      const value = asString(props.value);
      const placeholder = asString(props.placeholder);
      return (
        <label className="preview-field">
          {label && <span className="preview-label">{label}</span>}
          <input
            className="preview-input"
            type={asString(props.type, "text")}
            value={value}
            placeholder={placeholder}
            onChange={(ev) => {
              bindings.value?.(ev.target.value);
              onAction(`Input "${label || node.elementKey}" -> ${ev.target.value}`);
            }}
          />
        </label>
      );
    }

    case "Select": {
      const label = asString(props.label ?? props.name);
      const value = asString(props.value);
      const options = Array.isArray(props.options)
        ? props.options
            .map((opt) => asRecord(opt))
            .filter((opt): opt is Record<string, unknown> => opt !== null)
        : [];
      return (
        <label className="preview-field">
          {label && <span className="preview-label">{label}</span>}
          <select
            className="preview-select"
            value={value}
            onChange={(ev) => {
              bindings.value?.(ev.target.value);
              onAction(`Select "${label || node.elementKey}" -> ${ev.target.value}`);
            }}
          >
            {options.map((opt) => {
              const optVal = asString(opt.value);
              return (
                <option key={optVal} value={optVal}>
                  {asString(opt.label, optVal)}
                </option>
              );
            })}
          </select>
        </label>
      );
    }

    case "Slider": {
      const label = asString(props.label ?? props.name, "Slider");
      const min = asNumber(props.min, 0);
      const max = asNumber(props.max, 100);
      const step = asNumber(props.step, 1);
      const rawVal = Array.isArray(props.value)
        ? asNumber(props.value[0], min)
        : asNumber(props.value, min);
      return (
        <label className="preview-field">
          <div className="openui-toolbar">
            <span className="preview-label">{label}</span>
            <span className="openui-badge">{rawVal}</span>
          </div>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={rawVal}
            onChange={(ev) => {
              const nextNum = Number(ev.target.value);
              bindings.value?.(nextNum);
              onAction(`Slider "${label}" -> ${nextNum}`);
            }}
          />
        </label>
      );
    }

    case "Switch": {
      const label = asString(props.label ?? props.name, "Toggle");
      const checked = Boolean(props.checked);
      return (
        <label className="preview-switch-row">
          <span className="preview-label">{label}</span>
          <input
            type="checkbox"
            checked={checked}
            onChange={(ev) => {
              bindings.checked?.(ev.target.checked);
              onAction(`Switch "${label}" -> ${String(ev.target.checked)}`);
            }}
          />
        </label>
      );
    }

    case "Button": {
      const label = asString(props.label, "Action");
      const variant = asString(props.variant, "primary");
      return (
        <button
          type={props.type === "submit" || props.type === "reset" ? props.type : "button"}
          className="openui-btn"
          data-variant={variant}
          onClick={() => {
            onAction(`Button "${label}" pressed`);
            void node.emit("press");
          }}
        >
          {label}
        </button>
      );
    }

    case "ReasoningPanel": {
      const title = asString(props.title, "Reasoning");
      const status = asString(props.status, "done");
      const durationSec = props.durationSec;
      const content = asString(props.content ?? props.summary);
      return (
        <div className="preview-callout" data-tone="neutral">
          <div className="openui-toolbar">
            <strong>{title}</strong>
            <span className="openui-badge" data-tone={status === "done" ? "success" : "info"}>
              {status}
              {typeof durationSec === "number" ? ` · ${durationSec}s` : ""}
            </span>
          </div>
          {content && <p className="openui-muted">{content}</p>}
        </div>
      );
    }

    case "ToolTrace": {
      const title = asString(props.title, "Tool Trace");
      const steps = Array.isArray(props.steps)
        ? props.steps
            .map((step) => asRecord(step))
            .filter((step): step is Record<string, unknown> => step !== null)
        : [];
      return (
        <div className="preview-step-list">
          <span className="preview-label">{title}</span>
          {steps.map((step, idx) => {
            const status = asString(step.status, "done");
            return (
              <div key={asString(step.id, `step_${idx}`)} className="preview-step-item">
                <span>
                  <strong className="openui-mono">{asString(step.tool, "tool")}</strong> —{" "}
                  {asString(step.label)}
                </span>
                <span
                  className="openui-badge"
                  data-tone={
                    status === "done" ? "success" : status === "error" ? "destructive" : "info"
                  }
                >
                  {status}
                </span>
              </div>
            );
          })}
        </div>
      );
    }

    case "TokenMeter": {
      const model = asString(props.model ?? props.label, "Context tokens");
      const used = asNumber(props.usedTokens, 0);
      const max = Math.max(1, asNumber(props.maxTokens, 1));
      const pct = Math.min(100, Math.round((used / max) * 100));
      return (
        <div className="preview-field">
          <div className="openui-toolbar">
            <span className="preview-label">{model}</span>
            <span className="openui-muted openui-mono">
              {used.toLocaleString()} / {max.toLocaleString()} ({pct}%)
            </span>
          </div>
          <div className="preview-progress-track">
            <div className="preview-progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      );
    }

    case "SourcesBar": {
      const sources = Array.isArray(props.sources)
        ? props.sources
            .map((src) => asRecord(src))
            .filter((src): src is Record<string, unknown> => src !== null)
        : [];
      return (
        <div className="preview-stack" data-dir="horizontal">
          {sources.map((src, idx) => {
            const url = asString(src.url);
            const title = asString(src.title, `Source ${idx + 1}`);
            return url ? (
              <a
                key={asString(src.id, `src_${idx}`)}
                className="openui-badge openui-link"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                [{asString(src.index, String(idx + 1))}] {title}
              </a>
            ) : (
              <span key={asString(src.id, `src_${idx}`)} className="openui-badge">
                [{asString(src.index, String(idx + 1))}] {title}
              </span>
            );
          })}
        </div>
      );
    }

    case "ApprovalCard": {
      const title = asString(props.title, "Approval Required");
      const description = asString(props.description);
      const scopeItems = Array.isArray(props.scope)
        ? props.scope.map((item) => asString(item)).filter(Boolean)
        : asString(props.scope)
          ? [asString(props.scope)]
          : [];
      const parameters = Array.isArray(props.parameters)
        ? props.parameters
            .map((item) => asRecord(item))
            .filter((item): item is Record<string, unknown> => item !== null)
        : [];
      const riskLevel = asString(props.riskLevel, "high");
      return (
        <div className="preview-approval">
          <div className="openui-toolbar">
            <strong>{title}</strong>
            <span
              className="openui-badge"
              data-tone={
                riskLevel === "high" || riskLevel === "critical"
                  ? "destructive"
                  : riskLevel === "medium"
                    ? "warning"
                    : "info"
              }
            >
              risk: {riskLevel}
            </span>
          </div>
          {description && <p className="openui-muted">{description}</p>}
          {scopeItems.length > 0 && (
            <div className="preview-stack" data-dir="horizontal">
              {scopeItems.map((item) => (
                <span key={item} className="openui-badge openui-mono">
                  {item}
                </span>
              ))}
            </div>
          )}
          {parameters.map((param, idx) => (
            <div key={`${asString(param.key, String(idx))}-${idx}`} className="openui-log-entry">
              <strong>{asString(param.key)}:</strong> {asString(param.value)}
            </div>
          ))}
          <div className="preview-approval-actions">
            <button
              type="button"
              className="openui-btn"
              data-variant="primary"
              onClick={() => {
                onAction(`ApprovalCard approved: ${title}`);
                void node.emit("approve");
              }}
            >
              {asString(props.approveLabel, "Approve")}
            </button>
            <button
              type="button"
              className="openui-btn"
              data-variant="secondary"
              onClick={() => {
                onAction(`ApprovalCard rejected: ${title}`);
                void node.emit("reject");
              }}
            >
              {asString(props.rejectLabel, "Reject")}
            </button>
          </div>
        </div>
      );
    }

    default:
      return (
        <div className="preview-callout">
          <span className="openui-badge">{type}</span>
          {renderedChildren}
        </div>
      );
  }
}

function NodeView({
  node,
  onAction,
}: {
  readonly node: ToneResolvedNode;
  readonly onAction: (entry: string) => void;
}) {
  return <>{renderNodeTree(node, onAction)}</>;
}

export function ToneSpecPreview({
  spec,
  runtime: externalRuntime,
  onLogAction,
}: ToneSpecPreviewProps) {
  const internalRuntime = useMemo(() => {
    if (externalRuntime) return null;
    return createToneRendererRuntime({
      spec,
      catalog: toneCatalog,
      initialState: spec.state,
      actionHandlers: {
        notify: async (params) => {
          onLogAction?.(`Action notify(${JSON.stringify(params ?? {})})`);
        },
        navigate: async (params) => {
          onLogAction?.(`Action navigate(${JSON.stringify(params ?? {})})`);
        },
        submitForm: async (params) => {
          onLogAction?.(`Action submitForm(${JSON.stringify(params ?? {})})`);
        },
      },
    });
  }, [externalRuntime, onLogAction, spec]);

  useEffect(() => {
    if (!internalRuntime) return;
    return () => {
      internalRuntime.dispose();
    };
  }, [internalRuntime]);

  const activeRuntime = externalRuntime ?? internalRuntime!;
  const [snapshot, setSnapshot] = useState<ToneRendererRuntimeSnapshot>(() =>
    activeRuntime.getSnapshot()
  );

  useEffect(() => {
    setSnapshot(activeRuntime.getSnapshot());
    return activeRuntime.subscribe(() => setSnapshot(activeRuntime.getSnapshot()));
  }, [activeRuntime]);

  if (!snapshot.tree) {
    return (
      <div className="preview-stage">
        <p className="openui-muted">No root element yet — stream or select a preset to render.</p>
      </div>
    );
  }

  return (
    <div className="preview-stage">
      <NodeView node={snapshot.tree} onAction={(entry) => onLogAction?.(entry)} />
    </div>
  );
}
