/* ==========================================================================
 * Tone UI · Single-Shot Offline Task Blueprint Compiler (`tone.mjs plan`)
 *
 * Turns any vague Chinese or English UI goal ("做一个 SaaS 设置页",
 * "AI chat workspace with approval", "pricing page") into a strictly
 * budget-capped (<= 6 KB / ~1.5K tokens) silver-platter blueprint in <10ms,
 * 100% offline, with zero hallucinated props or tokens.
 * ========================================================================== */

import type { ProgressiveRecipeSlug } from "../build-progressive-docs.ts";
import { renderToneTokenSlice, type ToneTokenSliceId } from "./token-slices.ts";

export const PLAN_MAX_BYTES = 6_144;

export const PLAN_STACKS = ["react", "vue", "html"] as const;
export type PlanStack = (typeof PLAN_STACKS)[number];

export type PlanArchetypeId = ProgressiveRecipeSlug;

export const PLAN_ARCHETYPE_IDS: readonly PlanArchetypeId[] = [
  "settings",
  "dashboard",
  "list-detail",
  "modal-form",
  "auth",
  "landing",
  "ai-chat",
  "pricing",
] as const;

export interface PlanComponentSpec {
  readonly slug: string;
  readonly name: string;
  readonly importPath: string;
  readonly keyProps: string;
  readonly vueName?: string;
  readonly htmlClass?: string;
}

export interface PlanTokenEntry {
  readonly name: string;
  readonly slice: ToneTokenSliceId;
  readonly role: string;
  readonly light: string;
  readonly dark: string;
}

export interface CompiledTonePlan {
  readonly schemaVersion: "1.0.0";
  readonly goal: string;
  readonly stack: PlanStack;
  readonly archetype: PlanArchetypeId;
  readonly title: string;
  readonly confidence: "high" | "medium" | "fallback";
  readonly score: number;
  readonly matchedKeywords: readonly string[];
  readonly layoutGrammar: string;
  readonly skeletonLanguage: "tsx" | "vue" | "html";
  readonly skeleton: string;
  readonly installCommand: string;
  readonly components: readonly PlanComponentSpec[];
  readonly tokenSlices: readonly {
    readonly id: ToneTokenSliceId;
    readonly url: string;
    readonly command: string;
  }[];
  readonly tokens: readonly PlanTokenEntry[];
  readonly vetoes: readonly string[];
  readonly recipeSlug: PlanArchetypeId;
  readonly recipeCommand: string;
  readonly scaffoldCommand: string;
  readonly nextCommand: string;
  readonly offline: true;
  readonly source: "embedded-offline";
  readonly bytes: number;
  readonly maxBytes: number;
  readonly estTokens: number;
  readonly markdown: string;
}

interface KeywordRule {
  readonly term: string;
  readonly weight: number;
}

export interface ArchetypeBlueprintSpec {
  readonly id: PlanArchetypeId;
  readonly title: string;
  readonly layoutGrammar: string;
  readonly keywords: readonly KeywordRule[];
  readonly components: readonly PlanComponentSpec[];
  readonly slices: readonly ToneTokenSliceId[];
  readonly tokenRefs: readonly {
    readonly name: string;
    readonly slice: ToneTokenSliceId;
    readonly role: string;
  }[];
  readonly vetoes: readonly [string, string, string, string];
  readonly skeletons: Record<PlanStack, string>;
}

const ARCHETYPE_SPECS: readonly ArchetypeBlueprintSpec[] = [
  {
    id: "ai-chat",
    title: "AI Chat & Agent Workspace",
    layoutGrammar:
      "Top-anchored single-column reading stream (max-w-[780px]) + sticky bottom TonePromptComposer; solid opaque messages, hairline ToolTrace & Decline-left/Approve-right ApprovalCard; 1 primary Send CTA.",
    keywords: [
      { term: "ai chat", weight: 12 },
      { term: "chat workspace", weight: 12 },
      { term: "agent workspace", weight: 12 },
      { term: "approval", weight: 8 },
      { term: "tool call", weight: 9 },
      { term: "tool trace", weight: 10 },
      { term: "copilot", weight: 9 },
      { term: "chatbot", weight: 10 },
      { term: "assistant", weight: 7 },
      { term: "prompt", weight: 7 },
      { term: "streaming", weight: 6 },
      { term: "llm", weight: 8 },
      { term: "chat", weight: 7 },
      { term: "ai 对话", weight: 12 },
      { term: "ai对话", weight: 12 },
      { term: "智能助手", weight: 11 },
      { term: "聊天", weight: 9 },
      { term: "对话", weight: 8 },
      { term: "问答", weight: 8 },
      { term: "审批", weight: 8 },
      { term: "提示词", weight: 9 },
      { term: "智能体", weight: 10 },
      { term: "agent", weight: 7 },
    ],
    components: [
      {
        slug: "chat-message",
        name: "ToneChatMessage",
        importPath: "@/components/ui/chat-message",
        keyProps: 'role="user"|"assistant", content, streaming?, copyText?',
        vueName: "ToneCard",
        htmlClass: ".tone-card",
      },
      {
        slug: "tool-trace",
        name: "ToneToolTrace",
        importPath: "@/components/ui/tool-trace",
        keyProps: "steps*, title?, defaultOpen?",
        vueName: "ToneAccordion",
        htmlClass: ".tone-card",
      },
      {
        slug: "approval-card",
        name: "ToneApprovalCard",
        importPath: "@/components/ui/approval-card",
        keyProps:
          'title*, riskLevel="low"|"medium"|"high"|"critical", status="pending"|"approved"|"rejected", onApprove, onReject',
        vueName: "ToneCallout",
        htmlClass: ".tone-card",
      },
      {
        slug: "prompt-composer",
        name: "TonePromptComposer",
        importPath: "@/components/ui/prompt-composer",
        keyProps: "value*, onChange*, onSubmit*, streaming?, onStop?, placeholder?",
        vueName: "ToneTextarea",
        htmlClass: ".tone-textarea",
      },
      {
        slug: "button",
        name: "ToneButton",
        importPath: "@/components/ui/button",
        keyProps:
          'variant="primary"|"secondary"|"ghost"|"destructive"|"link"|"accent", size="xs"|"sm"|"md"|"lg"',
        vueName: "ToneButton",
        htmlClass: ".tone-btn",
      },
    ],
    slices: ["colors", "geometry", "typography", "motion"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Canvas ground" },
      { name: "--tone-bg-surface", slice: "colors", role: "Assistant card / composer" },
      { name: "--tone-bg-subtle", slice: "colors", role: "User bubble / trace recess" },
      { name: "--tone-ink", slice: "colors", role: "Primary message ink" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Tool metadata ink" },
      { name: "--tone-ink-muted", slice: "colors", role: "Timestamps" },
      { name: "--tone-primary", slice: "colors", role: "Send CTA fill" },
      { name: "--tone-ink-on-primary", slice: "colors", role: "Send CTA ink" },
      { name: "--tone-ai", slice: "colors", role: "Subtle AI status accent (<=1%)" },
      { name: "--tone-border", slice: "colors", role: "Card hairline" },
      { name: "--tone-border-control", slice: "colors", role: "Input border (>=3:1)" },
      { name: "--tone-radius-lg", slice: "geometry", role: "Composer & approval G² radius" },
      { name: "--tone-radius-pill", slice: "geometry", role: "Capsule chip G² radius" },
      { name: "--tone-text-base", slice: "typography", role: "15px readable stream" },
    ],
    vetoes: [
      "NO purple/indigo neon glow (`bg-indigo-*`, `drop-shadow(0 0 ...)`) or `<Sparkles>` / `<Wand2>` cliché icons (`TONE-011`, `TONE-023`, `TONE-024`).",
      "ALWAYS guard Enter-to-submit with `if (e.nativeEvent.isComposing || e.keyCode === 229) return;` for CJK IME safety (`TONE-019`, `P1-11`).",
      "NO nested bordered cards around messages or traces; keep stream solid opaque (overlay glass strictly for sticky header, `TONE-007`, `TONE-020`).",
      "Keep `ToneApprovalCard` calm with Decline-left / Approve-right and pause auto-scroll when the user scrolls up (`P1-09`).",
    ],
    skeletons: {
      react: `import * as React from "react";
import { ToneApprovalCard } from "@/components/ui/approval-card";
import { ToneChatMessage } from "@/components/ui/chat-message";
import { TonePromptComposer } from "@/components/ui/prompt-composer";
import { ToneToolTrace } from "@/components/ui/tool-trace";

export function AiWorkspacePage() {
  const [prompt, setPrompt] = React.useState("");
  const [status, setStatus] = React.useState<"pending" | "approved" | "rejected">("pending");
  return (
    <main className="mx-auto flex min-h-screen max-w-[780px] flex-col bg-[var(--tone-bg)] px-4 py-6">
      <div className="flex-1 space-y-4">
        <ToneChatMessage role="user" content="Audit checkout latency and prepare a rollout." />
        <ToneToolTrace title="Checked p95 telemetry" steps={[{ id: "s1", label: "Read metrics", status: "done" }]} />
        <ToneApprovalCard
          title="Deploy edge cache rule"
          riskLevel="medium"
          status={status}
          onReject={() => setStatus("rejected")}
          onApprove={() => setStatus("approved")}
        />
      </div>
      <div className="sticky bottom-0 pt-4">
        <TonePromptComposer value={prompt} onChange={setPrompt} onSubmit={() => setPrompt("")} placeholder="Ask or describe a task..." />
      </div>
    </main>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneCard from "@/components/tone/ToneCard.vue";
import ToneTextarea from "@/components/tone/ToneTextarea.vue";

const prompt = ref("");
function onKeydown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); prompt.value = ""; }
}
</script>
<template>
  <main class="mx-auto flex min-h-screen max-w-[780px] flex-col gap-4 bg-[var(--tone-bg)] px-4 py-6">
    <ToneCard variant="subtle">User: Audit checkout latency and prepare rollout.</ToneCard>
    <ToneCard>Assistant: p95 improved from 142 ms to 37 ms after edge caching.</ToneCard>
    <div class="mt-auto flex items-end gap-2">
      <ToneTextarea v-model="prompt" placeholder="Ask or describe a task..." @keydown="onKeydown" />
      <ToneButton variant="primary" @click="prompt = ''">Send</ToneButton>
    </div>
  </main>
</template>`,
      html: `<body class="tone-app">
  <main class="tone-page tone-stack" style="max-width:780px">
    <article class="tone-card" data-variant="subtle">Audit checkout latency and prepare rollout.</article>
    <article class="tone-card">p95 improved from 142 ms to 37 ms after edge caching.</article>
    <form class="tone-toolbar">
      <textarea class="tone-textarea" placeholder="Ask or describe a task..."></textarea>
      <button type="submit" class="tone-btn" data-variant="primary">Send</button>
    </form>
  </main>
</body>`,
    },
  },
  {
    id: "pricing",
    title: "Pricing & Plan Comparison",
    layoutGrammar:
      "Top-aligned billing toggle (`ToneSegmentedControl`) + clean hairline-separated 3-column tier grid (`TonePricingTable` or solid `ToneCard`); tabular numbers, zero filler 'Popular' badges, 1 primary CTA.",
    keywords: [
      { term: "pricing", weight: 12 },
      { term: "plans", weight: 9 },
      { term: "subscription", weight: 10 },
      { term: "billing", weight: 9 },
      { term: "tiers", weight: 9 },
      { term: "upgrade", weight: 7 },
      { term: "saas plan", weight: 11 },
      { term: "定价", weight: 12 },
      { term: "价格", weight: 10 },
      { term: "套餐", weight: 11 },
      { term: "订阅", weight: 10 },
      { term: "计费", weight: 9 },
      { term: "会员", weight: 8 },
      { term: "付费", weight: 8 },
    ],
    components: [
      {
        slug: "pricing-table",
        name: "TonePricingTable",
        importPath: "@/components/tone/pricing-table",
        keyProps:
          'tiers*, billing="monthly"|"yearly", defaultBilling?, onBillingChange?, currencyPrefix?, onSelectTier?',
        vueName: "ToneCard",
        htmlClass: ".tone-card",
      },
      {
        slug: "segmented-control",
        name: "ToneSegmentedControl",
        importPath: "@/components/ui/segmented-control",
        keyProps: 'options*, value, onChange, size="sm"|"md", fullWidth?',
        vueName: "ToneSegmentedControl",
        htmlClass: ".tone-segmented",
      },
      {
        slug: "button",
        name: "ToneButton",
        importPath: "@/components/ui/button",
        keyProps: 'variant="primary"|"secondary"|"ghost"|"accent", size="sm"|"md"|"lg"',
        vueName: "ToneButton",
        htmlClass: ".tone-btn",
      },
      {
        slug: "badge",
        name: "ToneBadge",
        importPath: "@/components/ui/badge",
        keyProps: 'tone="neutral"|"accent"|"success"|"info", size="sm"|"md"',
        vueName: "ToneBadge",
        htmlClass: ".tone-badge",
      },
    ],
    slices: ["colors", "geometry", "typography", "elevation"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Page canvas" },
      { name: "--tone-bg-surface", slice: "colors", role: "Tier card surface" },
      { name: "--tone-bg-subtle", slice: "colors", role: "Comparison row recess" },
      { name: "--tone-ink", slice: "colors", role: "Price & tier title" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Feature list copy" },
      { name: "--tone-ink-muted", slice: "colors", role: "Billing cadence label" },
      { name: "--tone-primary", slice: "colors", role: "Single featured CTA fill" },
      { name: "--tone-ink-on-primary", slice: "colors", role: "Featured CTA ink" },
      { name: "--tone-border", slice: "colors", role: "Tier hairline border" },
      { name: "--tone-border-strong", slice: "colors", role: "Highlighted tier border" },
      { name: "--tone-radius-lg", slice: "geometry", role: "Tier card G² corner" },
      { name: "--tone-shadow-card", slice: "elevation", role: "Restrained tier contour" },
      { name: "--tone-text-base", slice: "typography", role: "15px body" },
    ],
    vetoes: [
      'NO "Popular" / "推荐" / "Best Value" marketing fluff pills or pastel gradient card fills (`P0-01`, `P0-05`, `TONE-024`).',
      'Only ONE tier carries `variant="primary"` CTA; peer tiers use `variant="secondary"` (`P0-05`).',
      "Format every price with `font-sans tone-tabular` (`tabular-nums`), NEVER `font-mono` or `font-bold` (cap at `font-semibold` 600, `TONE-003`).",
      "NO `bg-indigo-*` / purple glow borders or nested bordered feature cards inside tier cards (`TONE-011`, `TONE-020`, `TONE-023`).",
    ],
    skeletons: {
      react: `import * as React from "react";
import { TonePricingTable, type TonePricingTier } from "@/components/tone/pricing-table";

const TIERS: TonePricingTier[] = [
  { id: "starter", name: "Starter", monthlyPrice: 0, yearlyPrice: 0, ctaLabel: "Start free", features: ["3 workspaces", "Markdown export"] },
  { id: "pro", name: "Team", monthlyPrice: 24, yearlyPrice: 19, featured: true, ctaLabel: "Choose Team", features: ["Unlimited workspaces", "SSO & audit log"] },
  { id: "enterprise", name: "Enterprise", monthlyPrice: 79, yearlyPrice: 64, ctaLabel: "Contact sales", features: ["Dedicated VPC", "99.95% SLA"] },
];

export function PricingPage() {
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");
  return (
    <main className="mx-auto max-w-[1040px] space-y-6 bg-[var(--tone-bg)] px-4 py-10">
      <h1 className="text-[28px] font-semibold tracking-tight text-[var(--tone-ink)]">Plans</h1>
      <TonePricingTable tiers={TIERS} billing={billing} onBillingChange={setBilling} />
    </main>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneCard from "@/components/tone/ToneCard.vue";
import ToneSegmentedControl from "@/components/tone/ToneSegmentedControl.vue";

const billing = ref("yearly");
</script>
<template>
  <main class="mx-auto max-w-[1040px] space-y-6 bg-[var(--tone-bg)] px-4 py-10">
    <div class="flex items-center justify-between">
      <h1 class="text-[28px] font-semibold text-[var(--tone-ink)]">Plans</h1>
      <ToneSegmentedControl v-model="billing" :options="[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }]" />
    </div>
    <section class="grid gap-4 md:grid-cols-3">
      <ToneCard><p class="font-medium">Starter</p><p class="tone-tabular text-[28px] font-semibold">$0</p><ToneButton variant="secondary">Start free</ToneButton></ToneCard>
      <ToneCard><p class="font-medium">Team</p><p class="tone-tabular text-[28px] font-semibold">$19</p><ToneButton variant="primary">Choose Team</ToneButton></ToneCard>
      <ToneCard><p class="font-medium">Enterprise</p><p class="tone-tabular text-[28px] font-semibold">$64</p><ToneButton variant="secondary">Contact sales</ToneButton></ToneCard>
    </section>
  </main>
</template>`,
      html: `<body class="tone-app">
  <main class="tone-page tone-stack" style="max-width:1040px">
    <header class="tone-section-header"><h1>Plans</h1></header>
    <section class="tone-metric-grid">
      <article class="tone-card"><h2>Starter</h2><p class="tone-tabular">$0 / mo</p><button class="tone-btn" data-variant="secondary">Start free</button></article>
      <article class="tone-card"><h2>Team</h2><p class="tone-tabular">$19 / mo</p><button class="tone-btn" data-variant="primary">Choose Team</button></article>
      <article class="tone-card"><h2>Enterprise</h2><p class="tone-tabular">$64 / mo</p><button class="tone-btn" data-variant="secondary">Contact sales</button></article>
    </section>
  </main>
</body>`,
    },
  },
  {
    id: "settings",
    title: "Workspace & Account Settings",
    layoutGrammar:
      "Single focused form column (max-w-[780px]) with TonePageHeader (1 primary Save CTA) + grouped ToneSettingsSection blocks separated by whitespace; silent defaults, zero matryoshka cards.",
    keywords: [
      { term: "settings", weight: 12 },
      { term: "preferences", weight: 10 },
      { term: "account", weight: 8 },
      { term: "profile", weight: 8 },
      { term: "configuration", weight: 9 },
      { term: "workspace settings", weight: 13 },
      { term: "notifications", weight: 7 },
      { term: "设置", weight: 12 },
      { term: "偏好", weight: 10 },
      { term: "配置", weight: 9 },
      { term: "账户", weight: 8 },
      { term: "个人资料", weight: 9 },
      { term: "通知设置", weight: 10 },
    ],
    components: [
      {
        slug: "page-header",
        name: "TonePageHeader",
        importPath: "@/components/tone/page-header",
        keyProps: "title*, actions?, status?, meta?, bordered?",
        vueName: "ToneSeparator",
        htmlClass: ".tone-section-header",
      },
      {
        slug: "settings-section",
        name: "ToneSettingsSection",
        importPath: "@/components/tone/settings-section",
        keyProps: "title*, hint?, footer?, surface?, bordered?",
        vueName: "ToneCard",
        htmlClass: ".tone-settings-group",
      },
      {
        slug: "field",
        name: "ToneField",
        importPath: "@/components/ui/field",
        keyProps: "label, hint?, error?, required?",
        vueName: "ToneField",
        htmlClass: ".tone-settings-row",
      },
      {
        slug: "input",
        name: "ToneInput",
        importPath: "@/components/ui/input",
        keyProps: 'size="sm"|"md"|"lg", surface="default"|"ghost", clearable?, error?',
        vueName: "ToneInput",
        htmlClass: ".tone-input",
      },
      {
        slug: "select",
        name: "ToneSelect",
        importPath: "@/components/ui/select",
        keyProps: 'options*, value, onValueChange, size="sm"|"md"|"lg"',
        vueName: "ToneSelect",
        htmlClass: ".tone-select",
      },
      {
        slug: "switch",
        name: "ToneSwitch",
        importPath: "@/components/ui/switch",
        keyProps: 'checked, onCheckedChange, label?, description?, tone="primary"|"accent"',
        vueName: "ToneSwitch",
        htmlClass: ".tone-switch",
      },
    ],
    slices: ["colors", "geometry", "typography"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Canvas ground" },
      { name: "--tone-bg-surface", slice: "colors", role: "Settings section surface" },
      { name: "--tone-bg-input", slice: "colors", role: "Input trough surface" },
      { name: "--tone-ink", slice: "colors", role: "Section & input ink" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Field labels (500)" },
      { name: "--tone-ink-muted", slice: "colors", role: "Secondary hints" },
      { name: "--tone-primary", slice: "colors", role: "Save CTA fill" },
      { name: "--tone-ink-on-primary", slice: "colors", role: "Save CTA ink" },
      { name: "--tone-border", slice: "colors", role: "Section dividers" },
      { name: "--tone-border-control", slice: "colors", role: "Control border (>=3:1)" },
      { name: "--tone-radius-md", slice: "geometry", role: "Input & button G² radius" },
      { name: "--tone-radius-lg", slice: "geometry", role: "Section card G² radius" },
      { name: "--tone-text-caption", slice: "typography", role: "14px control text" },
    ],
    vetoes: [
      'NO filler subtitles ("Manage your settings here" / "在这里管理您的…") or `01 · WORKSPACE` numbered eyebrows (`TONE-013`, `P0-07`).',
      "NO nested bordered cards inside `ToneSettingsSection`; use whitespace or recessed `--tone-bg-subtle` (`TONE-020`, `P0-04`).",
      "NO `window.alert()` / `window.confirm()` on save or reset; use `toneToast` + Undo or `ToneConfirmDialog` (`TONE-019`, `P1-10`).",
      "G² MUST: NO `bg-white` / `rounded-lg` / `rounded-[Npx]` / inline `borderRadius: Npx`; use `--tone-radius-*` (`--tone-g2-scale`), `rounded-[inherit]` for flush inner surfaces, and `r <= min(w,h)*0.42` (`TONE-011`, `TONE-018`).",
    ],
    skeletons: {
      react: `import * as React from "react";
import { TonePageHeader } from "@/components/tone/page-header";
import { ToneSettingsSection } from "@/components/tone/settings-section";
import { ToneButton } from "@/components/ui/button";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneSwitch } from "@/components/ui/switch";
import { toneToast } from "@/components/ui/toaster";

export function WorkspaceSettingsPage() {
  const [name, setName] = React.useState("ToneNote · Handbook");
  const [digest, setDigest] = React.useState(true);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); toneToast.success("Settings saved"); }}
      className="mx-auto max-w-[780px] space-y-6 bg-[var(--tone-bg)] px-4 py-8"
    >
      <TonePageHeader title="Workspace settings" actions={<ToneButton type="submit" variant="primary">Save changes</ToneButton>} />
      <ToneSettingsSection title="General">
        <ToneField label="Workspace name" required>
          <ToneInput value={name} onChange={(e) => setName(e.target.value)} />
        </ToneField>
      </ToneSettingsSection>
      <ToneSettingsSection title="Notifications">
        <ToneSwitch checked={digest} onCheckedChange={setDigest} label="Weekly handbook digest" />
      </ToneSettingsSection>
    </form>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneCard from "@/components/tone/ToneCard.vue";
import ToneField from "@/components/tone/ToneField.vue";
import ToneInput from "@/components/tone/ToneInput.vue";
import ToneSwitch from "@/components/tone/ToneSwitch.vue";

const name = ref("ToneNote · Handbook");
const digest = ref(true);
</script>
<template>
  <form class="mx-auto max-w-[780px] space-y-6 bg-[var(--tone-bg)] px-4 py-8" @submit.prevent>
    <header class="flex items-center justify-between border-b border-[var(--tone-border)] pb-4">
      <h1 class="text-[20px] font-semibold text-[var(--tone-ink)]">Workspace settings</h1>
      <ToneButton type="submit" variant="primary">Save changes</ToneButton>
    </header>
    <ToneCard><ToneField label="Workspace name"><ToneInput v-model="name" /></ToneField></ToneCard>
    <ToneCard><ToneSwitch v-model="digest" label="Weekly handbook digest" /></ToneCard>
  </form>
</template>`,
      html: `<body class="tone-app">
  <main class="tone-page tone-stack" style="max-width:780px">
    <header class="tone-section-header">
      <h1>Workspace settings</h1>
      <button type="submit" class="tone-btn" data-variant="primary">Save changes</button>
    </header>
    <section class="tone-settings-group">
      <div class="tone-settings-row">
        <label for="ws-name">Workspace name</label>
        <input id="ws-name" class="tone-input" value="ToneNote · Handbook" />
      </div>
    </section>
  </main>
</body>`,
    },
  },
  {
    id: "dashboard",
    title: "Analytics & Operations Dashboard",
    layoutGrammar:
      "Top-anchored max-w-[1120px] stage: TonePageHeader + ToneTabs range switch -> 3-column ToneKpiCard row (tabular-nums) -> ToneDataTable with search & hairline rows.",
    keywords: [
      { term: "dashboard", weight: 12 },
      { term: "analytics", weight: 11 },
      { term: "kpi", weight: 10 },
      { term: "metrics", weight: 9 },
      { term: "telemetry", weight: 10 },
      { term: "overview", weight: 7 },
      { term: "admin", weight: 8 },
      { term: "console", weight: 8 },
      { term: "report", weight: 7 },
      { term: "table", weight: 6 },
      { term: "chart", weight: 7 },
      { term: "仪表盘", weight: 12 },
      { term: "数据看板", weight: 12 },
      { term: "看板", weight: 10 },
      { term: "控制台", weight: 10 },
      { term: "后台", weight: 8 },
      { term: "统计", weight: 9 },
      { term: "概览", weight: 8 },
      { term: "监控", weight: 9 },
      { term: "报表", weight: 9 },
    ],
    components: [
      {
        slug: "page-header",
        name: "TonePageHeader",
        importPath: "@/components/tone/page-header",
        keyProps: "title*, actions?, status?",
        vueName: "ToneSeparator",
        htmlClass: ".tone-section-header",
      },
      {
        slug: "tabs",
        name: "ToneTabs",
        importPath: "@/components/ui/tabs",
        keyProps: 'items*, value, onChange, size="sm"|"md"',
        vueName: "ToneTabs",
        htmlClass: ".tone-tabs",
      },
      {
        slug: "kpi-card",
        name: "ToneKpiCard",
        importPath: "@/components/ui/kpi-card",
        keyProps: 'label*, value*, delta?, deltaTone="success"|"danger"|"neutral"',
        vueName: "ToneCard",
        htmlClass: ".tone-card",
      },
      {
        slug: "data-table",
        name: "ToneDataTable",
        importPath: "@/components/ui/data-table",
        keyProps: "data*, columns*, getRowId*, searchKeys?, pageSize?",
        vueName: "ToneCard",
        htmlClass: ".tone-table",
      },
      {
        slug: "badge",
        name: "ToneBadge",
        importPath: "@/components/ui/badge",
        keyProps: 'tone="neutral"|"accent"|"info"|"success"|"warning"|"destructive"|"ai"',
        vueName: "ToneBadge",
        htmlClass: ".tone-badge",
      },
    ],
    slices: ["colors", "geometry", "typography", "elevation"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Dashboard ground" },
      { name: "--tone-bg-surface", slice: "colors", role: "KPI & table surface" },
      { name: "--tone-bg-subtle", slice: "colors", role: "Table header recess" },
      { name: "--tone-ink", slice: "colors", role: "KPI figures & cell copy" },
      { name: "--tone-ink-secondary", slice: "colors", role: "KPI labels & columns" },
      { name: "--tone-ink-muted", slice: "colors", role: "Delta captions" },
      { name: "--tone-success-ink", slice: "colors", role: "Positive delta ink" },
      { name: "--tone-warning-ink", slice: "colors", role: "Degraded status ink" },
      { name: "--tone-danger-ink", slice: "colors", role: "Error status ink" },
      { name: "--tone-border", slice: "colors", role: "Card & row hairline" },
      { name: "--tone-border-subtle", slice: "colors", role: "Faint gridlines" },
      { name: "--tone-radius-lg", slice: "geometry", role: "KPI card G² radius" },
      { name: "--tone-shadow-card", slice: "elevation", role: "Card neutral contour" },
    ],
    vetoes: [
      "Format metrics with `font-sans tone-tabular` (NOT `font-mono` or `font-bold`); use realistic non-round values (`1,482`, `37 ms`, `P0-07`).",
      "NO pastel status boxes (`bg-green-50` / `bg-red-50`) or pulsing status dots (`h-2 w-2 rounded-full animate-pulse`, `TONE-024`).",
      "NEVER vertically center (`items-center` / `my-auto`) containers wrapping `ToneTabs` (top-anchor to prevent jump, `TONE-020`, `P1-09`).",
      "NO uppercase micro KPI eyebrows (`text-[10px] uppercase tracking-widest`, `TONE-009`, `TONE-013`).",
    ],
    skeletons: {
      react: `import * as React from "react";
import { TonePageHeader } from "@/components/tone/page-header";
import { ToneBadge } from "@/components/ui/badge";
import { ToneButton } from "@/components/ui/button";
import { ToneDataTable, type ToneDataTableColumn } from "@/components/ui/data-table";
import { ToneKpiCard } from "@/components/ui/kpi-card";
import { ToneTabs } from "@/components/ui/tabs";

interface Row { id: string; name: string; status: "online" | "degraded"; latencyMs: number; }
const ROWS: Row[] = [
  { id: "r1", name: "Handbook v2.4", status: "online", latencyMs: 37 },
  { id: "r2", name: "Search index", status: "degraded", latencyMs: 142 },
];
const COLS: ToneDataTableColumn<Row>[] = [
  { id: "name", header: "Service", cell: (r) => r.name },
  { id: "status", header: "Status", cell: (r) => <ToneBadge tone={r.status === "online" ? "success" : "warning"}>{r.status}</ToneBadge> },
  { id: "latency", header: "p95", align: "right", cell: (r) => <span className="font-sans tone-tabular">{r.latencyMs} ms</span> },
];

export function DashboardPage() {
  const [range, setRange] = React.useState<"7d" | "30d">("7d");
  return (
    <main className="mx-auto max-w-[1120px] space-y-6 bg-[var(--tone-bg)] px-4 py-8">
      <TonePageHeader
        title="Telemetry"
        actions={<div className="flex items-start gap-2"><ToneTabs items={[{ value: "7d", label: "7d" }, { value: "30d", label: "30d" }]} value={range} onChange={setRange} /><ToneButton variant="secondary">Export CSV</ToneButton></div>}
      />
      <section className="grid gap-4 sm:grid-cols-3">
        <ToneKpiCard label="Published docs" value={1482} delta="+1.83%" deltaTone="success" />
        <ToneKpiCard label="Monthly reads" value="418.6K" delta="+6.42%" deltaTone="success" />
        <ToneKpiCard label="Search p95" value="37 ms" delta="−4.12%" deltaTone="neutral" />
      </section>
      <ToneDataTable data={ROWS} columns={COLS} getRowId={(r) => r.id} searchKeys={["name"]} />
    </main>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneBadge from "@/components/tone/ToneBadge.vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneCard from "@/components/tone/ToneCard.vue";
import ToneTabs from "@/components/tone/ToneTabs.vue";

const range = ref("7d");
</script>
<template>
  <main class="mx-auto max-w-[1120px] space-y-6 bg-[var(--tone-bg)] px-4 py-8">
    <header class="flex items-start justify-between border-b border-[var(--tone-border)] pb-4">
      <h1 class="text-[20px] font-semibold text-[var(--tone-ink)]">Telemetry</h1>
      <div class="flex items-start gap-2">
        <ToneTabs v-model="range" :items="[{ value: '7d', label: '7d' }, { value: '30d', label: '30d' }]" />
        <ToneButton variant="secondary">Export CSV</ToneButton>
      </div>
    </header>
    <section class="grid gap-4 sm:grid-cols-3">
      <ToneCard><p class="text-[13px] text-[var(--tone-ink-secondary)]">Published docs</p><p class="tone-tabular text-[24px] font-semibold">1,482</p></ToneCard>
      <ToneCard><p class="text-[13px] text-[var(--tone-ink-secondary)]">Search p95</p><p class="tone-tabular text-[24px] font-semibold">37 ms</p></ToneCard>
      <ToneCard><ToneBadge tone="success">Online</ToneBadge></ToneCard>
    </section>
  </main>
</template>`,
      html: `<body class="tone-app">
  <main class="tone-page tone-stack" style="max-width:1120px">
    <header class="tone-section-header"><h1>Telemetry</h1><button class="tone-btn" data-variant="secondary">Export CSV</button></header>
    <section class="tone-metric-grid">
      <article class="tone-card"><p>Published docs</p><strong class="tone-tabular">1,482</strong></article>
      <article class="tone-card"><p>Monthly reads</p><strong class="tone-tabular">418.6K</strong></article>
      <article class="tone-card"><p>Search p95</p><strong class="tone-tabular">37 ms</strong></article>
    </section>
  </main>
</body>`,
    },
  },
  {
    id: "list-detail",
    title: "Master-Detail Split Workspace",
    layoutGrammar:
      "ToneAppShell (240px recessed sidebar `--tone-bg-sidebar` + ToneSidebarNav) + solid main detail pane with search filter, ToneDescriptions, and ToneEmptyState recovery.",
    keywords: [
      { term: "list-detail", weight: 13 },
      { term: "list detail", weight: 12 },
      { term: "master detail", weight: 12 },
      { term: "master-detail", weight: 12 },
      { term: "inbox", weight: 10 },
      { term: "sidebar", weight: 8 },
      { term: "directory", weight: 9 },
      { term: "tickets", weight: 9 },
      { term: "issues", weight: 8 },
      { term: "notes", weight: 8 },
      { term: "knowledge base", weight: 10 },
      { term: "列表详情", weight: 13 },
      { term: "分栏", weight: 10 },
      { term: "收件箱", weight: 10 },
      { term: "工单", weight: 9 },
      { term: "文档管理", weight: 10 },
      { term: "知识库", weight: 10 },
      { term: "列表", weight: 7 },
    ],
    components: [
      {
        slug: "app-shell",
        name: "ToneAppShell",
        importPath: "@/components/tone/app-shell",
        keyProps: "sidebar, sidebarWidth?, mobileSidebarDrawer?",
        vueName: "ToneScrollArea",
        htmlClass: ".tone-page",
      },
      {
        slug: "sidebar-nav",
        name: "ToneSidebarNav",
        importPath: "@/components/ui/sidebar-nav",
        keyProps: "groups*, activeId*, onSelect*, collapsed?",
        vueName: "ToneButton",
        htmlClass: ".tone-nav",
      },
      {
        slug: "descriptions",
        name: "ToneDescriptions",
        importPath: "@/components/ui/descriptions",
        keyProps: 'items*, columns=1|2|3|4, layout="vertical"|"horizontal", bordered?',
        vueName: "ToneCard",
        htmlClass: ".tone-card",
      },
      {
        slug: "empty-state",
        name: "ToneEmptyState",
        importPath: "@/components/tone/empty-state",
        keyProps: 'title*, illustration="empty"|"search"|"inbox"|"error", description?',
        vueName: "ToneCard",
        htmlClass: ".tone-empty-state",
      },
      {
        slug: "input",
        name: "ToneInput",
        importPath: "@/components/ui/input",
        keyProps: 'size="sm"|"md", clearable?, placeholder?',
        vueName: "ToneInput",
        htmlClass: ".tone-input",
      },
    ],
    slices: ["colors", "geometry", "typography"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Detail canvas" },
      { name: "--tone-bg-sidebar", slice: "colors", role: "Recessed sidebar" },
      { name: "--tone-bg-surface", slice: "colors", role: "Detail card surface" },
      { name: "--tone-bg-hover", slice: "colors", role: "List item hover" },
      { name: "--tone-bg-selected", slice: "colors", role: "Active item tint" },
      { name: "--tone-ink", slice: "colors", role: "Primary item title" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Inactive nav labels" },
      { name: "--tone-ink-muted", slice: "colors", role: "Secondary metadata" },
      { name: "--tone-border", slice: "colors", role: "Pane divider hairline" },
      { name: "--tone-radius-md", slice: "geometry", role: "Nav row G² radius" },
      { name: "--tone-radius-lg", slice: "geometry", role: "Detail panel G² radius" },
      { name: "--tone-text-caption", slice: "typography", role: "14px list rows" },
    ],
    vetoes: [
      "NO border-in-border cards inside the sidebar or list rows; separate panes with a single hairline or `--tone-bg-sidebar` (`TONE-020`).",
      "G² MUST: NO `rounded-full` on rectangular filter chips/bars (use `rounded-[var(--tone-radius-pill)]` `1.06` or `--tone-radius-sm`/`md`, keeping `r <= min(w,h)*0.42`; `rounded-full` 1:1 circles only, `TONE-018`).",
      "Always provide a crisp `ToneEmptyState` with 1 recovery action when search filters return 0 matches.",
      "Keep sidebar chrome persistent and hide scrollbars with `.tone-no-scrollbar` (`P0-04`, `P1-09`).",
    ],
    skeletons: {
      react: `import * as React from "react";
import { ToneAppShell } from "@/components/tone/app-shell";
import { ToneEmptyState } from "@/components/tone/empty-state";
import { ToneButton } from "@/components/ui/button";
import { ToneDescriptions } from "@/components/ui/descriptions";
import { ToneInput } from "@/components/ui/input";
import { ToneSidebarNav } from "@/components/ui/sidebar-nav";

const ITEMS = [
  { id: "doc-1", label: "Release checklist", owner: "Lin", updated: "Yesterday 16:42" },
  { id: "doc-2", label: "API rate limits", owner: "Chen", updated: "Nov 28" },
];

export function ListDetailPage() {
  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState("doc-1");
  const filtered = ITEMS.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()));
  const selected = filtered.find((i) => i.id === activeId) ?? filtered[0];

  return (
    <ToneAppShell
      sidebar={
        <div className="space-y-3 p-3">
          <ToneInput size="sm" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter docs" clearable onClear={() => setQuery("")} />
          <ToneSidebarNav groups={[{ label: "Documents", items: filtered.map((i) => ({ id: i.id, label: i.label })) }]} activeId={selected?.id ?? ""} onSelect={setActiveId} />
        </div>
      }
    >
      <div className="p-6">
        {selected ? (
          <ToneDescriptions title={selected.label} items={[{ label: "Owner", value: selected.owner }, { label: "Updated", value: selected.updated }]} />
        ) : (
          <ToneEmptyState illustration="search" title="No matching documents" action={<ToneButton variant="secondary" onClick={() => setQuery("")}>Reset filter</ToneButton>} />
        )}
      </div>
    </ToneAppShell>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneCard from "@/components/tone/ToneCard.vue";
import ToneInput from "@/components/tone/ToneInput.vue";

const query = ref("");
</script>
<template>
  <div class="grid min-h-screen bg-[var(--tone-bg)] md:grid-cols-[240px_1fr]">
    <aside class="border-r border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-3 space-y-2">
      <ToneInput v-model="query" size="sm" placeholder="Filter docs" />
    </aside>
    <main class="p-6"><ToneCard>Select a document to inspect metadata.</ToneCard></main>
  </div>
</template>`,
      html: `<body class="tone-app">
  <div style="display:grid;grid-template-columns:240px 1fr;min-height:100vh">
    <aside style="background:var(--tone-bg-sidebar);border-right:1px solid var(--tone-border);padding:12px">
      <input class="tone-input" placeholder="Filter docs" />
    </aside>
    <main class="tone-page"><article class="tone-card"><h1>Release checklist</h1></article></main>
  </div>
</body>`,
    },
  },
  {
    id: "modal-form",
    title: "Modal Form & Destructive Confirmation",
    layoutGrammar:
      'ToneDialog (`maxWidth="md"`) with scrollable body + always-visible sticky footer actions (Cancel left, 1 primary CTA right) + separate ToneConfirmDialog for irreversible deletes.',
    keywords: [
      { term: "modal", weight: 11 },
      { term: "dialog", weight: 11 },
      { term: "form", weight: 8 },
      { term: "confirm", weight: 9 },
      { term: "delete confirm", weight: 12 },
      { term: "create modal", weight: 12 },
      { term: "edit dialog", weight: 12 },
      { term: "弹窗", weight: 12 },
      { term: "对话框", weight: 11 },
      { term: "模态框", weight: 11 },
      { term: "表单", weight: 9 },
      { term: "新建", weight: 8 },
      { term: "删除确认", weight: 12 },
    ],
    components: [
      {
        slug: "dialog",
        name: "ToneDialog",
        importPath: "@/components/ui/dialog",
        keyProps: 'open*, onClose, title?, footer?, maxWidth="sm"|"md"|"lg"|"xl"',
        vueName: "ToneDialog",
        htmlClass: ".tone-dialog",
      },
      {
        slug: "confirm-dialog",
        name: "ToneConfirmDialog",
        importPath: "@/components/ui/confirm-dialog",
        keyProps: "open*, onClose, onConfirm*, title*, message?, confirmLabel?, cancelLabel?",
        vueName: "ToneDialog",
        htmlClass: ".tone-dialog",
      },
      {
        slug: "field",
        name: "ToneField",
        importPath: "@/components/ui/field",
        keyProps: "label, required?, error?, hint?",
        vueName: "ToneField",
        htmlClass: ".tone-settings-row",
      },
      {
        slug: "input",
        name: "ToneInput",
        importPath: "@/components/ui/input",
        keyProps: 'size="sm"|"md"|"lg", error?',
        vueName: "ToneInput",
        htmlClass: ".tone-input",
      },
      {
        slug: "textarea",
        name: "ToneTextarea",
        importPath: "@/components/ui/textarea",
        keyProps: 'size="sm"|"md"|"lg", showCount?, error?',
        vueName: "ToneTextarea",
        htmlClass: ".tone-textarea",
      },
      {
        slug: "button",
        name: "ToneButton",
        importPath: "@/components/ui/button",
        keyProps: 'variant="primary"|"secondary"|"ghost"|"destructive"',
        vueName: "ToneButton",
        htmlClass: ".tone-btn",
      },
    ],
    slices: ["colors", "geometry", "elevation", "glass", "motion"],
    tokenRefs: [
      { name: "--tone-bg-popover", slice: "colors", role: "Modal surface" },
      { name: "--tone-scrim", slice: "colors", role: "Modal backdrop scrim" },
      { name: "--tone-bg-input", slice: "colors", role: "Form input trough" },
      { name: "--tone-ink", slice: "colors", role: "Dialog title & input ink" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Field labels" },
      { name: "--tone-primary", slice: "colors", role: "Primary submit fill" },
      { name: "--tone-danger-solid", slice: "colors", role: "Destructive confirm fill" },
      { name: "--tone-ink-on-danger", slice: "colors", role: "Destructive CTA ink" },
      { name: "--tone-border-control", slice: "colors", role: "Input border (>=3:1)" },
      { name: "--tone-radius-xl", slice: "geometry", role: "Dialog G² radius" },
      { name: "--tone-z-modal", slice: "elevation", role: "Modal z-index (60)" },
      { name: "--tone-shadow-popover", slice: "elevation", role: "Overlay contour" },
      { name: "--tone-ease-dialog-spring", slice: "motion", role: "200ms dialog enter" },
    ],
    vetoes: [
      "NEVER call native `window.confirm()` / `window.alert()` / `window.prompt()` (`TONE-019`, `P1-10`).",
      'NEVER pass `surface="solid"` on `ToneDialog` or arbitrary `z-[9999]` (`TONE-005`, `TONE-021`).',
      "Keep primary submit footer visible and unclipped inside viewport (`TONE-VIS-DIALOG-ACTIONS`) with `Esc` close + focus return.",
      'Distinguish `Remove` (detach) vs `Delete` (permanent destruction) with `variant="destructive"` (`P1-08`).',
    ],
    skeletons: {
      react: `import * as React from "react";
import { ToneButton } from "@/components/ui/button";
import { ToneConfirmDialog } from "@/components/ui/confirm-dialog";
import { ToneDialog } from "@/components/ui/dialog";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneTextarea } from "@/components/ui/textarea";

export function TokenCreateModal() {
  const [open, setOpen] = React.useState(false);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  return (
    <div className="flex items-center gap-2">
      <ToneButton variant="primary" onClick={() => setOpen(true)}>Create key</ToneButton>
      <ToneButton variant="destructive" onClick={() => setConfirmOpen(true)}>Delete key</ToneButton>
      <ToneDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Create API key"
        footer={<><ToneButton variant="secondary" onClick={() => setOpen(false)}>Cancel</ToneButton><ToneButton variant="primary" onClick={() => setOpen(false)}>Create key</ToneButton></>}
      >
        <div className="space-y-4">
          <ToneField label="Key name" required><ToneInput value={name} onChange={(e) => setName(e.target.value)} placeholder="Production deploy" /></ToneField>
          <ToneField label="Notes"><ToneTextarea placeholder="Read-only telemetry scope" /></ToneField>
        </div>
      </ToneDialog>
      <ToneConfirmDialog open={confirmOpen} onClose={() => setConfirmOpen(false)} onConfirm={() => setConfirmOpen(false)} title="Delete API key?" message="Requests using this key will fail immediately." confirmLabel="Delete key" />
    </div>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneDialog from "@/components/tone/ToneDialog.vue";
import ToneField from "@/components/tone/ToneField.vue";
import ToneInput from "@/components/tone/ToneInput.vue";

const open = ref(false);
const name = ref("");
</script>
<template>
  <ToneButton variant="primary" @click="open = true">Create key</ToneButton>
  <ToneDialog v-model:open="open" title="Create API key">
    <ToneField label="Key name"><ToneInput v-model="name" placeholder="Production deploy" /></ToneField>
    <template #footer>
      <ToneButton variant="secondary" @click="open = false">Cancel</ToneButton>
      <ToneButton variant="primary" @click="open = false">Create key</ToneButton>
    </template>
  </ToneDialog>
</template>`,
      html: `<body class="tone-app">
  <dialog open class="tone-dialog">
    <h2>Create API key</h2>
    <div class="tone-settings-row"><label for="k">Key name</label><input id="k" class="tone-input" placeholder="Production deploy" /></div>
    <footer class="tone-toolbar"><button class="tone-btn" data-variant="secondary">Cancel</button><button class="tone-btn" data-variant="primary">Create key</button></footer>
  </dialog>
</body>`,
    },
  },
  {
    id: "auth",
    title: "Authentication & Sign-In",
    layoutGrammar:
      "Calm single-card auth stage (max-w-[400px]) on solid `--tone-bg` canvas: brand mark + concise heading -> email/password ToneField stack -> 1 primary Sign in CTA + optional SSO separator.",
    keywords: [
      { term: "login", weight: 12 },
      { term: "sign in", weight: 12 },
      { term: "signin", weight: 12 },
      { term: "sign up", weight: 11 },
      { term: "signup", weight: 11 },
      { term: "register", weight: 11 },
      { term: "auth", weight: 12 },
      { term: "password", weight: 9 },
      { term: "sso", weight: 9 },
      { term: "otp", weight: 8 },
      { term: "登录", weight: 12 },
      { term: "注册", weight: 12 },
      { term: "认证", weight: 10 },
      { term: "找回密码", weight: 11 },
      { term: "验证码", weight: 9 },
    ],
    components: [
      {
        slug: "card",
        name: "ToneCard",
        importPath: "@/components/ui/card",
        keyProps: 'variant="default"|"subtle", radius="md"|"lg"',
        vueName: "ToneCard",
        htmlClass: ".tone-card",
      },
      {
        slug: "field",
        name: "ToneField",
        importPath: "@/components/ui/field",
        keyProps: "label, required?, error?",
        vueName: "ToneField",
        htmlClass: ".tone-settings-row",
      },
      {
        slug: "input",
        name: "ToneInput",
        importPath: "@/components/ui/input",
        keyProps: 'size="md", togglePassword?, error?',
        vueName: "ToneInput",
        htmlClass: ".tone-input",
      },
      {
        slug: "checkbox",
        name: "ToneCheckbox",
        importPath: "@/components/ui/checkbox",
        keyProps: "checked, onCheckedChange, label",
        vueName: "ToneCheckbox",
        htmlClass: ".tone-checkbox",
      },
      {
        slug: "button",
        name: "ToneButton",
        importPath: "@/components/ui/button",
        keyProps: 'variant="primary"|"secondary"|"link", loading?',
        vueName: "ToneButton",
        htmlClass: ".tone-btn",
      },
      {
        slug: "separator",
        name: "ToneSeparator",
        importPath: "@/components/ui/separator",
        keyProps: 'orientation="horizontal", label?',
        vueName: "ToneSeparator",
        htmlClass: ".tone-separator",
      },
    ],
    slices: ["colors", "geometry", "typography", "elevation"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Auth stage canvas" },
      { name: "--tone-bg-surface", slice: "colors", role: "Auth card surface" },
      { name: "--tone-bg-input", slice: "colors", role: "Input trough" },
      { name: "--tone-ink", slice: "colors", role: "Heading & input ink" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Field labels" },
      { name: "--tone-primary", slice: "colors", role: "Primary sign-in fill" },
      { name: "--tone-ink-on-primary", slice: "colors", role: "Primary sign-in ink" },
      { name: "--tone-border", slice: "colors", role: "Card hairline" },
      { name: "--tone-border-control", slice: "colors", role: "Input border (>=3:1)" },
      { name: "--tone-radius-lg", slice: "geometry", role: "Card G² radius" },
      { name: "--tone-radius-md", slice: "geometry", role: "Input/button G² radius" },
      { name: "--tone-shadow-card", slice: "elevation", role: "Neutral card contour" },
    ],
    vetoes: [
      "NO cliché placeholders (`name@company.com`, `Acme Corp`) or decorative marketing blurbs (`TONE-013`, `P0-07`).",
      "Keep mobile input font size `>= 16px` (`ToneInput` handles this automatically) to prevent iOS Safari zoom (`P1-11`).",
      'NO glassmorphism (`variant="glass"` / `backdrop-blur`) on the auth card or inputs (`TONE-007`).',
      "Keep `ToneButton loading` width-locked and preserve `.tone-focus` keyboard ring (`TONE-004`).",
    ],
    skeletons: {
      react: `import * as React from "react";
import { ToneButton } from "@/components/ui/button";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "@/components/ui/card";
import { ToneCheckbox } from "@/components/ui/checkbox";
import { ToneField } from "@/components/ui/field";
import { ToneInput } from "@/components/ui/input";
import { ToneSeparator } from "@/components/ui/separator";

export function SignInPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(true);
  return (
    <main className="flex min-h-screen items-start justify-center bg-[var(--tone-bg)] px-4 pt-20">
      <ToneCard className="w-full max-w-[400px]">
        <ToneCardHeader><ToneCardTitle>Sign in to ToneNote</ToneCardTitle></ToneCardHeader>
        <ToneCardContent>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <ToneField label="Work email" required><ToneInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="lin@tonenote.app" /></ToneField>
            <ToneField label="Password" required><ToneInput type="password" togglePassword value={password} onChange={(e) => setPassword(e.target.value)} /></ToneField>
            <ToneCheckbox checked={remember} onCheckedChange={(v) => setRemember(v === true)} label="Keep this device signed in" />
            <ToneButton type="submit" variant="primary" className="w-full">Sign in</ToneButton>
            <ToneSeparator label="or" />
            <ToneButton type="button" variant="secondary" className="w-full">Continue with SSO</ToneButton>
          </form>
        </ToneCardContent>
      </ToneCard>
    </main>
  );
}`,
      vue: `<script setup lang="ts">
import { ref } from "vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneCard from "@/components/tone/ToneCard.vue";
import ToneField from "@/components/tone/ToneField.vue";
import ToneInput from "@/components/tone/ToneInput.vue";

const email = ref("");
const password = ref("");
</script>
<template>
  <main class="flex min-h-screen items-start justify-center bg-[var(--tone-bg)] px-4 pt-20">
    <ToneCard class="w-full max-w-[400px] space-y-4">
      <h1 class="text-[20px] font-semibold text-[var(--tone-ink)]">Sign in to ToneNote</h1>
      <ToneField label="Work email"><ToneInput v-model="email" type="email" placeholder="lin@tonenote.app" /></ToneField>
      <ToneField label="Password"><ToneInput v-model="password" type="password" /></ToneField>
      <ToneButton variant="primary" class="w-full">Sign in</ToneButton>
    </ToneCard>
  </main>
</template>`,
      html: `<body class="tone-app">
  <main class="tone-page" style="max-width:400px;padding-top:80px">
    <form class="tone-card tone-stack">
      <h1>Sign in to ToneNote</h1>
      <div class="tone-settings-row"><label for="em">Work email</label><input id="em" type="email" class="tone-input" placeholder="lin@tonenote.app" /></div>
      <div class="tone-settings-row"><label for="pw">Password</label><input id="pw" type="password" class="tone-input" /></div>
      <button type="submit" class="tone-btn" data-variant="primary">Sign in</button>
    </form>
  </main>
</body>`,
    },
  },
  {
    id: "landing",
    title: "Calm Editorial Landing Page",
    layoutGrammar:
      "Sticky `.tone-glass-bar` header -> restrained single-concern editorial hero (headline + 1 primary CTA + 1 secondary link) -> 3-column solid `ToneCard` capability grid separated by generous whitespace.",
    keywords: [
      { term: "landing", weight: 12 },
      { term: "homepage", weight: 11 },
      { term: "hero", weight: 10 },
      { term: "marketing", weight: 10 },
      { term: "showcase", weight: 9 },
      { term: "waitlist", weight: 9 },
      { term: "product page", weight: 10 },
      { term: "落地页", weight: 12 },
      { term: "官网", weight: 11 },
      { term: "首页", weight: 10 },
      { term: "产品介绍", weight: 10 },
      { term: "宣传页", weight: 11 },
      { term: "品牌页", weight: 10 },
    ],
    components: [
      {
        slug: "button",
        name: "ToneButton",
        importPath: "@/components/ui/button",
        keyProps: 'variant="primary"|"secondary"|"ghost"|"link", size="md"|"lg", render?',
        vueName: "ToneButton",
        htmlClass: ".tone-btn",
      },
      {
        slug: "card",
        name: "ToneCard",
        importPath: "@/components/ui/card",
        keyProps: 'variant="default"|"subtle", radius="md"|"lg"',
        vueName: "ToneCard",
        htmlClass: ".tone-card",
      },
      {
        slug: "badge",
        name: "ToneBadge",
        importPath: "@/components/ui/badge",
        keyProps: 'tone="neutral"|"accent"|"info", size="sm"|"md"',
        vueName: "ToneBadge",
        htmlClass: ".tone-badge",
      },
      {
        slug: "separator",
        name: "ToneSeparator",
        importPath: "@/components/ui/separator",
        keyProps: 'orientation="horizontal"',
        vueName: "ToneSeparator",
        htmlClass: ".tone-separator",
      },
    ],
    slices: ["colors", "geometry", "typography", "elevation", "glass"],
    tokenRefs: [
      { name: "--tone-bg", slice: "colors", role: "Pure neutral ground" },
      { name: "--tone-bg-surface", slice: "colors", role: "Feature card surface" },
      { name: "--tone-ink", slice: "colors", role: "Hero display ink" },
      { name: "--tone-ink-secondary", slice: "colors", role: "Hero lead copy" },
      { name: "--tone-primary", slice: "colors", role: "Single primary CTA fill" },
      { name: "--tone-ink-on-primary", slice: "colors", role: "Primary CTA ink" },
      { name: "--tone-border", slice: "colors", role: "Section & card hairlines" },
      { name: "--tone-radius-lg", slice: "geometry", role: "Feature card G² radius" },
      { name: "--tone-shadow-card", slice: "elevation", role: "Subtle neutral contour" },
      { name: "--tone-glass-bar-bg", slice: "glass", role: "Sticky nav overlay only" },
      { name: "--tone-font-display", slice: "typography", role: "Instrument Sans display" },
      { name: "--tone-text-base", slice: "typography", role: "15px body floor" },
    ],
    vetoes: [
      "NO neon hero gradients, glowing purple blobs, or glass blur on feature cards (glass ONLY on sticky `.tone-glass-bar`, `TONE-007`, `TONE-023`).",
      "NO `font-bold` / `font-extrabold` / `font-black` hero headlines (strict `400 / 500 / 600` weight charter, `TONE-003`).",
      "Keep ONLY 1 primary CTA above the fold; never mix showcase copy with noisy workspace widgets (`P0-02`, `P0-05`).",
      'Use Base UI `render={<a href="..." />}` on `ToneButton` links — NEVER Radix `asChild` (`TONE-014`).',
    ],
    skeletons: {
      react: `import { ToneBadge } from "@/components/ui/badge";
import { ToneButton } from "@/components/ui/button";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "@/components/ui/card";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--tone-bg)] text-[var(--tone-ink)]">
      <header className="tone-glass-bar sticky top-0 z-[var(--tone-z-sticky)] border-b border-[var(--tone-border)]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-4 py-3">
          <span className="font-semibold">ToneNote</span>
          <ToneButton variant="primary" size="sm" render={<a href="/start" />}>Start building</ToneButton>
        </div>
      </header>
      <main className="mx-auto max-w-[1040px] space-y-12 px-4 py-16">
        <section className="max-w-[640px] space-y-4">
          <ToneBadge tone="neutral">v1.3 · Pure Architectural Neutral</ToneBadge>
          <h1 className="font-display text-[36px] font-semibold tracking-tight">Calm interfaces that hold up in production.</h1>
          <p className="text-[16px] text-[var(--tone-ink-secondary)]">Single-source tokens, tactile controls, and verified contrast across Light and Dark modes.</p>
          <div className="flex items-center gap-3 pt-2">
            <ToneButton variant="primary" size="lg" render={<a href="/start" />}>Get started</ToneButton>
            <ToneButton variant="secondary" size="lg" render={<a href="/docs" />}>Read docs</ToneButton>
          </div>
        </section>
        <section className="grid gap-4 md:grid-cols-3">
          <ToneCard><ToneCardHeader><ToneCardTitle>Token Discipline</ToneCardTitle></ToneCardHeader><ToneCardContent>100% semantic CSS variables across Light and Dark modes.</ToneCardContent></ToneCard>
          <ToneCard><ToneCardHeader><ToneCardTitle>G² Continuity</ToneCardTitle></ToneCardHeader><ToneCardContent>Superellipse corners and optical alignment by default.</ToneCardContent></ToneCard>
          <ToneCard><ToneCardHeader><ToneCardTitle>53-Rule Gate</ToneCardTitle></ToneCardHeader><ToneCardContent>Automated static, visual, and motion compliance checks.</ToneCardContent></ToneCard>
        </section>
      </main>
    </div>
  );
}`,
      vue: `<script setup lang="ts">
import ToneBadge from "@/components/tone/ToneBadge.vue";
import ToneButton from "@/components/tone/ToneButton.vue";
import ToneCard from "@/components/tone/ToneCard.vue";
</script>
<template>
  <main class="mx-auto max-w-[1040px] space-y-12 bg-[var(--tone-bg)] px-4 py-16">
    <section class="max-w-[640px] space-y-4">
      <ToneBadge tone="neutral">Pure Architectural Neutral</ToneBadge>
      <h1 class="text-[36px] font-semibold text-[var(--tone-ink)]">Calm interfaces that hold up in production.</h1>
      <div class="flex gap-3">
        <ToneButton variant="primary">Get started</ToneButton>
        <ToneButton variant="secondary">Read docs</ToneButton>
      </div>
    </section>
    <section class="grid gap-4 md:grid-cols-3">
      <ToneCard>Token discipline across Light & Dark modes.</ToneCard>
      <ToneCard>Apple G² continuous corners by default.</ToneCard>
      <ToneCard>Automated 53-rule compliance gates.</ToneCard>
    </section>
  </main>
</template>`,
      html: `<body class="tone-app">
  <header class="tone-glass-bar" style="position:sticky;top:0;padding:12px 24px"><strong>ToneNote</strong></header>
  <main class="tone-page tone-stack" style="max-width:1040px;padding-top:64px">
    <h1>Calm interfaces that hold up in production.</h1>
    <div class="tone-toolbar"><a class="tone-btn" data-variant="primary" href="/start">Get started</a><a class="tone-btn" data-variant="secondary" href="/docs">Read docs</a></div>
    <section class="tone-metric-grid">
      <article class="tone-card"><h2>Token Discipline</h2></article>
      <article class="tone-card"><h2>G² Continuity</h2></article>
      <article class="tone-card"><h2>53-Rule Gate</h2></article>
    </section>
  </main>
</body>`,
    },
  },
];

const ARCHETYPE_BY_ID = new Map<PlanArchetypeId, ArchetypeBlueprintSpec>(
  ARCHETYPE_SPECS.map((spec) => [spec.id, spec])
);

export function getPlanArchetypeSpec(id: PlanArchetypeId): ArchetypeBlueprintSpec {
  const spec = ARCHETYPE_BY_ID.get(id);
  if (!spec) {
    throw new Error(`Unknown Tone UI archetype "${id}".`);
  }
  return spec;
}

function estimateTokens(text: string): number {
  let cjk = 0;
  let other = 0;
  for (const ch of text) {
    if (ch.charCodeAt(0) > 0x2e80) cjk++;
    else other++;
  }
  return Math.ceil(cjk / 1.5 + other / 3.8);
}

export function matchPlanArchetype(goal: string): {
  spec: ArchetypeBlueprintSpec;
  score: number;
  confidence: "high" | "medium" | "fallback";
  matchedKeywords: string[];
} {
  const normalized = goal.trim().toLowerCase();
  let bestSpec: ArchetypeBlueprintSpec | null = null;
  let bestScore = 0;
  let bestMatches: string[] = [];

  if (normalized) {
    for (const spec of ARCHETYPE_SPECS) {
      let score = 0;
      const hits: string[] = [];
      // Exact slug mention gets a decisive boost
      if (normalized === spec.id || normalized.includes(spec.id)) {
        score += 15;
        hits.push(spec.id);
      }
      for (const rule of spec.keywords) {
        const term = rule.term.toLowerCase();
        const isAsciiWord = /^[a-z0-9 -]+$/.test(term);
        const matched = isAsciiWord
          ? new RegExp(
              `(?:^|[^a-z0-9])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^a-z0-9])`
            ).test(normalized)
          : normalized.includes(term);
        if (matched) {
          score += rule.weight;
          if (!hits.includes(rule.term)) hits.push(rule.term);
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestSpec = spec;
        bestMatches = hits;
      }
    }
  }

  if (!bestSpec || bestScore === 0) {
    const fallback = ARCHETYPE_BY_ID.get("dashboard")!;
    return {
      spec: fallback,
      score: 0,
      confidence: "fallback",
      matchedKeywords: [],
    };
  }

  return {
    spec: bestSpec,
    score: bestScore,
    confidence: bestScore >= 10 ? "high" : "medium",
    matchedKeywords: bestMatches,
  };
}

function resolveLiveTokens(
  refs: readonly { name: string; slice: ToneTokenSliceId; role: string }[]
): PlanTokenEntry[] {
  const sliceCache = new Map<ToneTokenSliceId, ReturnType<typeof renderToneTokenSlice>>();
  const getSlice = (id: ToneTokenSliceId) => {
    let cached = sliceCache.get(id);
    if (!cached) {
      cached = renderToneTokenSlice(id);
      sliceCache.set(id, cached);
    }
    return cached;
  };

  return refs.map((ref) => {
    const artifact = getSlice(ref.slice);
    const raw = artifact.jsonData.tokens[ref.name];
    let light = "var(" + ref.name + ")";
    let dark = light;
    if (typeof raw === "string") {
      light = raw;
      dark = raw;
    } else if (raw && typeof raw === "object") {
      light = raw.light;
      dark = raw.dark;
    }
    return {
      name: ref.name,
      slice: ref.slice,
      role: ref.role,
      light,
      dark,
    };
  });
}

export function buildPlanInstallCommand(
  spec: ArchetypeBlueprintSpec,
  stack: PlanStack,
  origin: string
): string {
  if (stack === "html") {
    return `<link rel="stylesheet" href="${origin}/packs/tone/tone.css" />`;
  }
  if (stack === "vue") {
    const vueSlugs = [
      ...new Set(
        spec.components.map((c) =>
          (c.vueName ?? "ToneCard")
            .replace(/^Tone/, "")
            .replace(/([a-z])([A-Z])/g, "$1-$2")
            .toLowerCase()
        )
      ),
    ];
    const urls = [
      `${origin}/r/tone-vue/base.json`,
      ...vueSlugs.map((s) => `${origin}/r/tone-vue/${s}.json`),
    ];
    return `npx shadcn-vue@latest add ${urls.join(" ")}`;
  }
  const urls = spec.components.map((c) => `${origin}/r/tone/${c.slug}.json`);
  return `npx shadcn@latest add ${urls.join(" ")}`;
}

function renderPlanMarkdown(opts: {
  goalDisplay: string;
  stack: PlanStack;
  spec: ArchetypeBlueprintSpec;
  confidence: "high" | "medium" | "fallback";
  matchedKeywords: readonly string[];
  skeletonLanguage: "tsx" | "vue" | "html";
  skeleton: string;
  installCommand: string;
  tokens: readonly PlanTokenEntry[];
  tokenSlices: readonly { id: ToneTokenSliceId; url: string; command: string }[];
  recipeCommand: string;
  nextCommand: string;
  compactTokens?: boolean;
}): string {
  const {
    goalDisplay,
    stack,
    spec,
    confidence,
    matchedKeywords,
    skeletonLanguage,
    skeleton,
    installCommand,
    tokens,
    tokenSlices,
    recipeCommand,
    nextCommand,
    compactTokens = false,
  } = opts;

  const matchMeta =
    confidence === "fallback"
      ? `fallback (specify one of: ${PLAN_ARCHETYPE_IDS.join(", ")})`
      : `${confidence} (${matchedKeywords.slice(0, 4).join(", ")})`;

  const compRows = spec.components.map((c) => {
    if (stack === "vue") {
      const vueComp = c.vueName ?? "ToneCard";
      return `| \`${vueComp}\` | \`@/components/tone/${vueComp}.vue\` | \`${c.keyProps}\` |`;
    }
    if (stack === "html") {
      return `| \`${c.htmlClass ?? ".tone-card"}\` | \`tone.css\` (\`.tone-app\`) | Semantic HTML + \`data-variant\` |`;
    }
    return `| \`${c.name}\` | \`${c.importPath}\` | \`${c.keyProps}\` |`;
  });

  const tokenLines = compactTokens
    ? tokens.map(
        (t) =>
          `- \`${t.name}\`: \`${t.light}\`${t.dark !== t.light ? ` / \`${t.dark}\`` : ""} — ${t.role}`
      )
    : [
        "| Token | Light | Dark | Role |",
        "| :--- | :--- | :--- | :--- |",
        ...tokens.map((t) => `| \`${t.name}\` | \`${t.light}\` | \`${t.dark}\` | ${t.role} |`),
      ];

  const lines: string[] = [
    `# Tone UI Plan — ${spec.title} (\`${spec.id}\` · stack: \`${stack}\`)`,
    "",
    `> Goal: ${goalDisplay} · Match: ${matchMeta} · 100% offline SSOT blueprint`,
    "",
    "## 1. Layout Grammar & Copy-Ready Skeleton",
    `- ${spec.layoutGrammar}`,
    "",
    `\`\`\`${skeletonLanguage}`,
    skeleton,
    "```",
    "",
    "## 2. Exact Components, Imports & Key Enum Props",
    `- **Install**: \`${installCommand}\``,
    "",
    "| Component | Canonical Import | Key Props (Exact Enums) |",
    "| :--- | :--- | :--- |",
    ...compRows,
    "",
    `## 3. Focused Token Cheat-Sheet (${tokens.length} Vars for This Screen)`,
    `- **Slices**: ${tokenSlices.map((s) => `\`${s.url}\``).join(" · ")} (\`${tokenSlices[0]?.command ?? "tone.mjs tokens --slice colors"}\`)`,
    "",
    ...tokenLines,
    "",
    "## 4. Top 4 DO NOT Anti-Pattern Vetoes",
    ...spec.vetoes.map((v, i) => `${i + 1}. ${v}`),
    "",
    "## 5. Auto-Repair & Verification Gate (Run After Editing)",
    "```bash",
    nextCommand,
    "```",
    `- Full golden recipe (offline): \`${recipeCommand}\``,
  ];

  return `${lines.join("\n").trimEnd()}\n`;
}

export function compileTonePlan(opts: {
  goal: string;
  stack?: PlanStack;
  origin: string;
  scriptPath: string;
}): CompiledTonePlan {
  const stack: PlanStack = opts.stack ?? "react";
  const rawGoal = opts.goal.trim();
  const goalDisplay =
    rawGoal.length > 100 ? `${rawGoal.slice(0, 97)}...` : rawGoal || "General Tone UI screen";

  const { spec, score, confidence, matchedKeywords } = matchPlanArchetype(rawGoal);
  const skeletonLanguage: "tsx" | "vue" | "html" =
    stack === "vue" ? "vue" : stack === "html" ? "html" : "tsx";
  const skeleton = spec.skeletons[stack];
  const installCommand = buildPlanInstallCommand(spec, stack, opts.origin);
  const tokens = resolveLiveTokens(spec.tokenRefs);
  const tokenSlices = spec.slices.map((id) => ({
    id,
    url: `/packs/tone/tokens/${id}.css`,
    command: `node ${opts.scriptPath} tokens --slice ${id} --offline`,
  }));
  const recipeCommand = `node ${opts.scriptPath} recipe ${spec.id} --offline`;
  const scaffoldCommand = `node ${opts.scriptPath} scaffold ${spec.id} --stack ${stack}`;
  const nextCommand = `node ${opts.scriptPath} fix <file> --write && node ${opts.scriptPath} audit <file> --align --receipt`;

  let markdown = renderPlanMarkdown({
    goalDisplay,
    stack,
    spec,
    confidence,
    matchedKeywords,
    skeletonLanguage,
    skeleton,
    installCommand,
    tokens,
    tokenSlices,
    recipeCommand,
    nextCommand,
  });

  // Strict <= 6 KB deterministic budget ceiling guard
  if (Buffer.byteLength(markdown, "utf8") > PLAN_MAX_BYTES) {
    markdown = renderPlanMarkdown({
      goalDisplay,
      stack,
      spec,
      confidence,
      matchedKeywords,
      skeletonLanguage,
      skeleton,
      installCommand,
      tokens,
      tokenSlices,
      recipeCommand,
      nextCommand,
      compactTokens: true,
    });
  }
  if (Buffer.byteLength(markdown, "utf8") > PLAN_MAX_BYTES) {
    const clippedTokens = tokens.slice(0, 12);
    markdown = renderPlanMarkdown({
      goalDisplay: goalDisplay.slice(0, 60),
      stack,
      spec,
      confidence,
      matchedKeywords,
      skeletonLanguage,
      skeleton,
      installCommand,
      tokens: clippedTokens,
      tokenSlices,
      recipeCommand,
      nextCommand,
      compactTokens: true,
    });
  }

  const bytes = Buffer.byteLength(markdown, "utf8");

  return {
    schemaVersion: "1.0.0",
    goal: rawGoal,
    stack,
    archetype: spec.id,
    title: spec.title,
    confidence,
    score,
    matchedKeywords,
    layoutGrammar: spec.layoutGrammar,
    skeletonLanguage,
    skeleton,
    installCommand,
    components: spec.components,
    tokenSlices,
    tokens,
    vetoes: spec.vetoes,
    recipeSlug: spec.id,
    recipeCommand,
    scaffoldCommand,
    nextCommand,
    offline: true,
    source: "embedded-offline",
    bytes,
    maxBytes: PLAN_MAX_BYTES,
    estTokens: estimateTokens(markdown),
    markdown,
  };
}
