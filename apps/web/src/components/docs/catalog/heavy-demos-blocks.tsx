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
import { useLocaleCopy } from "@/lib/i18n";
import { ALDER_BRAND, ALDER_MEMBERS } from "./demo-universe";

export function AuthGlassBlockHeavyDemo({ locale }: { locale: Locale }) {
  const tMeta = useLocaleCopy("components-meta", locale);
  return (
    <div className="flex w-full justify-center py-2">
      <ToneAuthGlassBlock
        brand={tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
        defaultEmail={ALDER_MEMBERS[0].email}
        locale={locale}
      />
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
  const tMeta = useLocaleCopy("components-meta", locale);
  return (
    <div className="w-full min-w-0">
      <ToneEditorialPortalBlock
        brandName={tMeta(ALDER_BRAND.zh, ALDER_BRAND.en)}
        headingAs="h2"
        locale={locale}
      />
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
      <ToneKnowledgeDocsBlock headingAs="h2" locale={locale} />
    </div>
  );
}
