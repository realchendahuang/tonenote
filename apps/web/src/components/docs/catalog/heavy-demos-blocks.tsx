import "@xyflow/react/dist/base.css";
import {
  ToneAgentStudioBlock,
  ToneAiWorkspaceBlock,
  ToneAnalyticsDashboardBlock,
  ToneAuthGlassBlock,
  ToneBillingTeamBlock,
  ToneEditorialPortalBlock,
  ToneIssueWorkspaceBlock,
  ToneKnowledgeDocsBlock,
  ToneOnboardingWizardBlock,
  ToneSettingsWorkspaceBlock,
} from "@registry/systems/brands/tone/modules/blocks";
import type { Locale } from "@tonenote/core";
import type * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_MEMBERS } from "./demo-universe";

interface HeavyBlockDemoProps {
  locale: Locale;
  contained?: boolean;
}

export function AuthGlassBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  const tMeta = useLocaleCopy("components-meta", locale);
  if (!contained) {
    return (
      <ToneAuthGlassBlock
        contained={false}
        brand={tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
        defaultEmail={ALDER_MEMBERS[0].email}
        locale={locale}
      />
    );
  }
  return (
    <div className="flex w-full justify-center py-2">
      <ToneAuthGlassBlock
        contained
        brand={tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
        defaultEmail={ALDER_MEMBERS[0].email}
        locale={locale}
      />
    </div>
  );
}

export function SettingsWorkspaceBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneSettingsWorkspaceBlock contained={false} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneSettingsWorkspaceBlock contained locale={locale} />
    </div>
  );
}

export function AiWorkspaceBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneAiWorkspaceBlock contained={false} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneAiWorkspaceBlock contained locale={locale} />
    </div>
  );
}

export function AnalyticsDashboardBlockHeavyDemo({
  locale,
  contained = true,
}: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneAnalyticsDashboardBlock contained={false} rowCount={240} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneAnalyticsDashboardBlock contained rowCount={240} locale={locale} />
    </div>
  );
}

export function EditorialPortalBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  const tMeta = useLocaleCopy("components-meta", locale);
  if (!contained) {
    return (
      <ToneEditorialPortalBlock
        contained={false}
        brandName={tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
        headingAs="h1"
        locale={locale}
      />
    );
  }
  return (
    <div className="w-full min-w-0">
      <ToneEditorialPortalBlock
        contained
        brandName={tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
        headingAs="h2"
        locale={locale}
      />
    </div>
  );
}

export function AgentStudioBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneAgentStudioBlock contained={false} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneAgentStudioBlock contained locale={locale} />
    </div>
  );
}

export function IssueWorkspaceBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneIssueWorkspaceBlock contained={false} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneIssueWorkspaceBlock contained locale={locale} />
    </div>
  );
}

export function BillingTeamBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneBillingTeamBlock contained={false} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneBillingTeamBlock contained locale={locale} />
    </div>
  );
}

export function OnboardingWizardBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneOnboardingWizardBlock contained={false} locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneOnboardingWizardBlock contained locale={locale} />
    </div>
  );
}

export function KnowledgeDocsBlockHeavyDemo({ locale, contained = true }: HeavyBlockDemoProps) {
  if (!contained) {
    return <ToneKnowledgeDocsBlock contained={false} headingAs="h1" locale={locale} />;
  }
  return (
    <div className="w-full min-w-0">
      <ToneKnowledgeDocsBlock contained headingAs="h2" locale={locale} />
    </div>
  );
}

export function StandalonePatternPage({
  slug,
  locale,
}: {
  slug?: string;
  locale: Locale;
}): React.ReactElement | null {
  switch (slug) {
    case "auth-glass-block":
      return <AuthGlassBlockHeavyDemo locale={locale} contained={false} />;
    case "settings-workspace-block":
      return <SettingsWorkspaceBlockHeavyDemo locale={locale} contained={false} />;
    case "ai-workspace-block":
      return <AiWorkspaceBlockHeavyDemo locale={locale} contained={false} />;
    case "analytics-dashboard-block":
      return <AnalyticsDashboardBlockHeavyDemo locale={locale} contained={false} />;
    case "editorial-portal-block":
      return <EditorialPortalBlockHeavyDemo locale={locale} contained={false} />;
    case "agent-studio-block":
      return <AgentStudioBlockHeavyDemo locale={locale} contained={false} />;
    case "issue-workspace-block":
      return <IssueWorkspaceBlockHeavyDemo locale={locale} contained={false} />;
    case "billing-team-block":
      return <BillingTeamBlockHeavyDemo locale={locale} contained={false} />;
    case "onboarding-wizard-block":
      return <OnboardingWizardBlockHeavyDemo locale={locale} contained={false} />;
    case "knowledge-docs-block":
      return <KnowledgeDocsBlockHeavyDemo locale={locale} contained={false} />;
    default:
      return null;
  }
}
