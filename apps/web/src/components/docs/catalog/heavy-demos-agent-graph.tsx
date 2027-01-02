import "@xyflow/react/dist/base.css";
import {
  ToneAgentGraph,
  type ToneAgentGraphEdge,
  type ToneAgentGraphNode,
} from "@registry/systems/brands/tone/modules/ai";
import type { Locale } from "@tonenote/core";
import * as React from "react";

export function AgentGraphHeavyDemo({ locale }: { locale: Locale }) {
  const nodes = React.useMemo<ToneAgentGraphNode[]>(
    () => [
      {
        id: "planner",
        name: "docs-planner",
        role: "Planner",
        status: "done",
        durationMs: 420,
        tokens: 1850,
        input: { space: "handbook-v3", docs: 148 },
        output: { tracks: ["links", "bilingual", "toc-index"], parallel: true },
      },
      {
        id: "audit",
        name: "link-auditor",
        role: "Auditor",
        status: "done",
        durationMs: 780,
        tokens: 3120,
        input: { rules: ["sync-protocol.md", "glossary.json"] },
        output: { linksChecked: 96, broken: 0 },
      },
      {
        id: "author",
        name: "copy-polisher",
        role: "Author",
        status: "done",
        durationMs: 1460,
        tokens: 8420,
        input: { docs: 148, locales: ["zh", "en"] },
        output: { summaries: 148, revised: 12 },
      },
      {
        id: "verify",
        name: "schema-verifier",
        role: "Verifier",
        status: "running",
        durationMs: 640,
        tokens: 1290,
        input: { checks: ["tonenote publish --dry-run", "toc-guard"] },
      },
      {
        id: "publish",
        name: "space-publish",
        role: "Release",
        status: "queued",
        input: { target: "handbook.tonenote.app" },
      },
    ],
    []
  );

  const edges = React.useMemo<ToneAgentGraphEdge[]>(
    () => [
      { from: "planner", to: "audit", critical: true },
      { from: "planner", to: "author", critical: true },
      { from: "audit", to: "verify", label: "links" },
      { from: "author", to: "verify", critical: true, label: "148 docs" },
      { from: "verify", to: "author", retry: true, label: "revise" },
      { from: "verify", to: "publish", critical: true },
    ],
    []
  );

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  // 4-layer DAG layout width is 1050px (right edge ~1026px):
  // 0.8 fits cleanly inside 868px+ desktop wideStage containers; 0.6 fits tablets & frames layer 0-1 on 390px mobile.
  const [initialZoom, setInitialZoom] = React.useState<0.6 | 0.8>(0.8);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const syncZoom = () => {
      const width = el.clientWidth;
      if (width <= 0) return;
      const next: 0.6 | 0.8 = width < 845 ? 0.6 : 0.8;
      setInitialZoom((prev) => (prev === next ? prev : next));
    };
    syncZoom();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncZoom);
      return () => window.removeEventListener("resize", syncZoom);
    }
    const ro = new ResizeObserver(syncZoom);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full min-w-0">
      <ToneAgentGraph
        key={initialZoom}
        nodes={nodes}
        edges={edges}
        defaultZoom={initialZoom}
        locale={locale}
      />
    </div>
  );
}
