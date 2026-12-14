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

export function AuthGlassBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="flex w-full justify-center py-2">
      <ToneAuthGlassBlock brand="Tone Studio" defaultEmail="dev@tonenote.dev" locale={locale} />
    </div>
  );
}

export function SettingsWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneSettingsWorkspaceBlock contained locale={locale} />
    </div>
  );
}

export function AiWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAiWorkspaceBlock locale={locale} />
    </div>
  );
}

export function AnalyticsDashboardBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAnalyticsDashboardBlock rowCount={240} locale={locale} />
    </div>
  );
}

export function EditorialPortalBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneEditorialPortalBlock brandName="Tone UI" locale={locale} />
    </div>
  );
}

export function AgentStudioBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAgentStudioBlock locale={locale} />
    </div>
  );
}

export function IssueWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneIssueWorkspaceBlock locale={locale} />
    </div>
  );
}

export function BillingTeamBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneBillingTeamBlock locale={locale} />
    </div>
  );
}

export function OnboardingWizardBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneOnboardingWizardBlock locale={locale} />
    </div>
  );
}

export function KnowledgeDocsBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneKnowledgeDocsBlock locale={locale} />
    </div>
  );
}
