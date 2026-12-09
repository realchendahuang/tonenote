import {
  ToneAgentStudioBlock,
  ToneAnalyticsDashboardBlock,
  ToneIssueWorkspaceBlock,
  ToneKnowledgeDocsBlock,
} from "@registry/systems/brands/tone/modules/blocks";
import type { Locale } from "@tonenote/core";
import * as React from "react";

export type HomeCanvasSceneId = "agent-studio" | "issues" | "analytics" | "docs";
export type HomeCanvasDensity = "compact" | "default" | "spacious";

export interface HomeProductCanvasProps {
  scene: HomeCanvasSceneId;
  density: HomeCanvasDensity;
  locale: Locale;
}

export function HomeProductCanvas({ scene, density, locale }: HomeProductCanvasProps) {
  return (
    <div data-tone-density={density} className="min-w-0">
      {scene === "agent-studio" ? (
        <ToneAgentStudioBlock locale={locale} />
      ) : scene === "issues" ? (
        <ToneIssueWorkspaceBlock locale={locale} />
      ) : scene === "analytics" ? (
        <ToneAnalyticsDashboardBlock
          rowCount={240}
          locale={locale}
          className="tone-card rounded-[var(--tone-radius-xl)] p-5 sm:p-6"
        />
      ) : (
        <ToneKnowledgeDocsBlock locale={locale} />
      )}
    </div>
  );
}
