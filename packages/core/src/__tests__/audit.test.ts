import { describe, expect, it } from "vitest";
import { applyToneCodemod, auditBrandComplianceRules, TONE_AUDIT_RULES_CATALOG } from "../index.ts";
import { ACTIVE_LOCALE_PREFIX_REGEX } from "../locales.ts";
import { formatFontImports } from "../token-extractor.ts";
import { formatToneNumber } from "../web/format.ts";
import { resolveToneNavDirection } from "../web/navigation.ts";

describe("Tone UI Anti-Hodgepodge Compliance Locks (TONE-007 MUST, TONE-021..023)", () => {
  it("registers TONE-007 as MUST and exposes TONE-021..023 as MUST rules in TONE_AUDIT_RULES_CATALOG", () => {
    const byId = new Map(TONE_AUDIT_RULES_CATALOG.map((r) => [r.id, r]));
    expect(TONE_AUDIT_RULES_CATALOG).toHaveLength(24);
    expect(byId.get("TONE-007")).toMatchObject({ level: "MUST", pattern: "layout-glass-spam" });
    expect(byId.get("TONE-021")).toMatchObject({
      level: "MUST",
      pattern: "banned-hodgepodge-variant",
    });
    expect(byId.get("TONE-022")).toMatchObject({
      level: "MUST",
      pattern: "no-primitive-skin-hack",
    });
    expect(byId.get("TONE-023")).toMatchObject({
      level: "MUST",
      pattern: "no-neon-glow-or-inline-blur",
    });
    expect(byId.get("TONE-024")).toMatchObject({
      level: "MUST",
      pattern: "no-pastel-status-or-dot-slop",
    });
  });

  describe("TONE-007 (MUST): strict overlay-only glass discipline", () => {
    it("fails as MUST on layout/control glass variants, .tone-glass-vessel, tier=vessel, preset=card, and raw card backdrop-blur", () => {
      const badSnippets: Array<{ label: string; code?: string; css?: string }> = [
        { label: "ToneCard glass", code: `<ToneCard variant="glass">Glass card</ToneCard>` },
        { label: "ToneBadge glass", code: `<ToneBadge variant="glass">Live</ToneBadge>` },
        { label: "ToneAccordion glass", code: `<ToneAccordion variant="glass" items={items} />` },
        { label: "ToneButton glass", code: `<ToneButton variant="glass">Action</ToneButton>` },
        { label: "ToneInput glass", code: `<ToneInput surface="glass" placeholder="Name" />` },
        { label: "ToneSelect glass", code: `<ToneSelect surface="glass" options={opts} />` },
        { label: "ToneTextarea glass", code: `<ToneTextarea surface="glass" />` },
        { label: "ToneInputGroup glass", code: `<ToneInputGroup surface="glass" />` },
        { label: "ToneGlass tier=vessel", code: `<ToneGlass tier="vessel">Panel</ToneGlass>` },
        { label: "ToneGlass preset=card", code: `<ToneGlass preset="card">Panel</ToneGlass>` },
        {
          label: "className tone-glass-vessel",
          code: `<div className="tone-glass-vessel p-5">Panel</div>`,
        },
        {
          label: "CSS .tone-glass-vessel",
          css: `.hero-card.tone-glass-vessel { padding: 16px; }`,
        },
        {
          label: "CSS .tone-card[data-variant=glass]",
          css: `.tone-card[data-variant="glass"] { opacity: 1; }`,
        },
        {
          label: "Raw backdrop-blur on layout card",
          code: `<section className="backdrop-blur-md bg-[var(--tone-bg-surface)]">Card</section>`,
        },
        {
          label: "Layout glass inside file that also contains header",
          code: `<header className="tone-glass-bar">Top</header><ToneCard variant="glass">Bad</ToneCard>`,
        },
      ];

      for (const item of badSnippets) {
        const res = auditBrandComplianceRules({ slug: "tone", code: item.code, css: item.css });
        expect(res.passed, `expected MUST fail for ${item.label}`).toBe(false);
        const hit = res.violations.find((v) => v.ruleId === "TONE-007");
        expect(hit, `expected TONE-007 for ${item.label}`).toBeDefined();
        expect(hit?.level).toBe("MUST");
      }
    });

    it("allows legitimate overlay glass classes (.tone-glass-bar / .tone-glass-floating / .tone-glass-pill-active) and overlay ToneGlass", () => {
      const validSnippets: Array<{ label: string; code?: string; css?: string }> = [
        {
          label: "Sticky bar .tone-glass-bar",
          code: `<header className="tone-glass-bar sticky top-0">Nav</header>`,
        },
        {
          label: "Floating overlay .tone-glass-floating",
          code: `<div className="tone-glass-floating rounded-[var(--tone-radius-xl)]">Popover</div>`,
        },
        {
          label: "Route link with .tone-glass-pill-active",
          code: `<Link to="/docs"><span className="tone-glass-pill-active absolute inset-0" />Docs</Link>`,
        },
        {
          label: "ToneGlass tier=floating",
          code: `<ToneGlass tier="floating">Floating panel</ToneGlass>`,
        },
        {
          label: "ToneGlass tier=bar",
          code: `<ToneGlass tier="bar">Header bar</ToneGlass>`,
        },
        {
          label: "Opaque ToneCard and ToneInput",
          code: `<ToneCard><ToneInput placeholder="Name" /></ToneCard>`,
        },
      ];

      for (const item of validSnippets) {
        const res = auditBrandComplianceRules({ slug: "tone", code: item.code, css: item.css });
        expect(
          res.violations.filter((v) => v.ruleId === "TONE-007"),
          `unexpected TONE-007 on ${item.label}`
        ).toEqual([]);
      }
    });
  });

  describe("TONE-021 (MUST): banned-hodgepodge-variant", () => {
    it("blocks every retired variant and backdoor prop across all 8 component families", () => {
      const badCases: string[] = [
        // Button family
        `<ToneButton variant="outline">Cancel</ToneButton>`,
        `<ToneButton variant="soft">Secondary</ToneButton>`,
        `<ToneButton variant="soft-accent">Invite</ToneButton>`,
        `<ToneButton variant="soft-danger">Remove</ToneButton>`,
        `<ToneButton variant="glass">Glass</ToneButton>`,
        `<ToneButton variant="seal">Seal</ToneButton>`,
        `<ToneButton variant="danger">Delete</ToneButton>`,
        `<ToneSplitButton variant="outline" items={items}>Export</ToneSplitButton>`,
        `<ToneStatefulButton variant="soft" status="idle" idleLabel="Save" />`,
        `<ToneButton variant={isAlt ? "outline" : "primary"}>Conditional</ToneButton>`,
        // Card family
        `<ToneCard variant="glass">Glass</ToneCard>`,
        `<ToneCard variant="soft">Soft</ToneCard>`,
        `<ToneCard variant="outline">Outline</ToneCard>`,
        `<ToneCard elevated>Elevated</ToneCard>`,
        `<ToneCard elevated={true}>Elevated true</ToneCard>`,
        // Badge family
        `<ToneBadge variant="glass">Glass</ToneBadge>`,
        `<ToneBadge variant="soft">Soft</ToneBadge>`,
        `<ToneBadge variant={badgeVariant}>Dynamic variant</ToneBadge>`,
        `<ToneBadge tone="success" dot>Active</ToneBadge>`,
        `<ToneBadge tone="default">Default</ToneBadge>`,
        `<ToneBadge tone="secondary">Secondary</ToneBadge>`,
        `<ToneBadge tone="outline">Outline</ToneBadge>`,
        `<ToneBadge tone="seal">Seal</ToneBadge>`,
        `<ToneBadge tone="danger">Danger</ToneBadge>`,
        // Accordion family
        `<ToneAccordion variant="glass" items={items} />`,
        `<ToneAccordion variant="cards" items={items} />`,
        `<ToneAccordion variant="bordered" items={items} />`,
        // Switcher family
        `<ToneTabs appearance="solid" items={items} />`,
        `<ToneTabs variant="underline" items={items} />`,
        `<ToneTabs variant="line" items={items} />`,
        `<ToneSegmentedControl appearance="solid" options={opts} />`,
        `<ToneSegmentedControl rounded="default" options={opts} />`,
        `<ToneToggleGroup appearance="solid" options={opts} />`,
        `<ToneToolbar appearance="solid"><ToneButton variant="ghost">Bold</ToneButton></ToneToolbar>`,
        // Input / Select family
        `<ToneInput surface="glass" />`,
        `<ToneInput surface="subtle" />`,
        `<ToneTextarea surface="glass" />`,
        `<ToneTextarea surface="subtle" />`,
        `<ToneSelect surface="glass" options={opts} />`,
        `<ToneSelect surface="subtle" options={opts} />`,
        `<ToneInputGroup surface="glass" />`,
        `<ToneInputGroup surface="subtle" />`,
        // Glass family
        `<ToneGlass tier="vessel">Vessel</ToneGlass>`,
        `<ToneGlass preset="card">Card</ToneGlass>`,
        // Dialog / Popover local solid backdoor
        `<ToneDialog open surface="solid" onClose={close}>Body</ToneDialog>`,
        `<TonePopover surface="solid" trigger={<ToneButton variant="secondary">Open</ToneButton>}>Hi</TonePopover>`,
      ];

      for (const snippet of badCases) {
        const res = auditBrandComplianceRules({ slug: "tone", code: snippet });
        expect(res.passed, `expected TONE-021 fail for: ${snippet}`).toBe(false);
        const hit = res.violations.find((v) => v.ruleId === "TONE-021");
        expect(hit, `expected TONE-021 for: ${snippet}`).toBeDefined();
        expect(hit?.level).toBe("MUST");
      }
    });

    it("passes canonical variants, nested valid JSX props, and comparison expressions", () => {
      const cleanCode = `
        export function CleanCharterDemo({ mode }: { mode: string }) {
          return (
            <div data-tone-surface="solid">
              <ToneCard
                variant="default"
                header={<ToneButton variant="secondary">Edit</ToneButton>}
              >
                <ToneCard variant="subtle">
                  <ToneBadge tone="neutral">Stable</ToneBadge>
                  <ToneBadge tone="accent">Pro</ToneBadge>
                  <ToneBadge tone="info">Beta</ToneBadge>
                  <ToneBadge tone="success">Active</ToneBadge>
                  <ToneBadge tone="warning">Pending</ToneBadge>
                  <ToneBadge tone="destructive">Failed</ToneBadge>
                  <ToneBadge tone="ai">AI</ToneBadge>
                </ToneCard>
                <ToneButton variant="primary">Save</ToneButton>
                <ToneButton variant="secondary">Cancel</ToneButton>
                <ToneButton variant="ghost">More</ToneButton>
                <ToneButton variant="destructive">Delete</ToneButton>
                <ToneButton variant="link">Docs</ToneButton>
                <ToneButton variant="accent">Upgrade</ToneButton>
                <ToneButton variant={mode === "glass" ? "primary" : "secondary"}>Safe comparison</ToneButton>
                <ToneInput placeholder="Name" />
                <ToneTextarea surface="ghost" />
                <ToneSelect options={[]} />
                <ToneAccordion variant="flush" items={[]} />
                <ToneTabs items={[]} />
                <ToneSegmentedControl rounded="pill" options={[]} />
                <ToneGlass tier="floating">Floating</ToneGlass>
                <ToneDialog open={false} onClose={() => {}}>Dialog</ToneDialog>
                <TonePopover trigger={<ToneButton variant="ghost">Info</ToneButton>}>Body</TonePopover>
              </ToneCard>
            </div>
          );
        }
      `;
      const res = auditBrandComplianceRules({ slug: "tone", code: cleanCode });
      expect(res.violations.filter((v) => v.ruleId === "TONE-021")).toEqual([]);
      expect(res.passed).toBe(true);
    });
  });

  describe("TONE-022 (MUST): no-primitive-skin-hack", () => {
    it("blocks deep slot/role skin overrides, hand-rolled .tone-glass-pill-active button switchers, and legacy role=tablist gray-track/solid-block switchers", () => {
      const badCases: Array<{ label: string; code: string; filePath?: string }> = [
        {
          label: "Deep data-slot bg override",
          code: `<ToneSelect className="[&_[data-slot=select-trigger]]:bg-[var(--tone-bg-surface)]" options={[]} />`,
        },
        {
          label: "Deep data-slot border/rounded/shadow/backdrop overrides",
          code: `<ToneCard className="[&_[data-slot=card-header]]:border-[var(--tone-border)] [&_[data-slot=card]]:rounded-[var(--tone-radius-md)]" />`,
        },
        {
          label: "Deep role=combobox override (liquid-demos regression)",
          code: `<ToneSelect className="[&_[role=combobox]]:rounded-[var(--tone-radius-md)] [&_[role=combobox]]:border-[var(--tone-border-control)] [&_[role=combobox]]:bg-[var(--tone-bg-surface)]" options={[]} />`,
        },
        {
          label: "Hand-rolled .tone-glass-pill-active directly on consumer <button>",
          filePath: "apps/web/src/components/docs/catalog/core-entries.tsx",
          code: `<button type="button" className={active ? "tone-glass-pill-active font-semibold" : "font-medium"}>Soft</button>`,
        },
        {
          label: "Hand-rolled motion.span .tone-glass-pill-active inside consumer <button>",
          filePath: "apps/web/src/routes/ai-page.tsx",
          code: `<button type="button" onClick={toggle}>{active ? <motion.span className="tone-glass-pill-active pointer-events-none absolute inset-0" /> : null}<span>Preview</span></button>`,
        },
        {
          label: "Manual role=tablist with legacy --tone-control-track",
          code: `<div role="tablist" className="bg-[var(--tone-control-track)] p-1"><button role="tab">A</button></div>`,
        },
        {
          label: "Manual role=tablist with solid black bg-[var(--tone-primary)] active tab",
          code: `<div role="tablist" className="grid grid-cols-2 gap-2"><button type="button" role="tab" className={selected ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]" : ""}>01</button></div>`,
        },
      ];

      for (const item of badCases) {
        const res = auditBrandComplianceRules({
          slug: "tone",
          code: item.code,
          filePath: item.filePath,
        });
        expect(res.passed, `expected TONE-022 fail for: ${item.label}`).toBe(false);
        const hit = res.violations.find((v) => v.ruleId === "TONE-022");
        expect(hit, `expected TONE-022 for: ${item.label}`).toBeDefined();
        expect(hit?.level).toBe("MUST");
      }
    });

    it("allows primitive internals (modules/ui/*.tsx), route <Link> pills, non-skin slot layout adjustments, and closest('[role=tablist]') queries", () => {
      // 1. Primitive implementation file can legitimately render .tone-glass-pill-active on <button>
      const primitiveTabsRes = auditBrandComplianceRules({
        slug: "tone",
        filePath: "registry/systems/brands/tone/modules/ui/tabs.tsx",
        code: `<button type="button" role="tab">{active && <motion.span className="tone-glass-pill-active absolute inset-0" />}<span>Tab</span></button>`,
      });
      expect(primitiveTabsRes.violations.filter((v) => v.ruleId === "TONE-022")).toEqual([]);

      // 2. Route-level <Link> navigation pill in app-shell.tsx / system-shell.tsx
      const routeLinkRes = auditBrandComplianceRules({
        slug: "tone",
        filePath: "apps/web/src/components/app-shell.tsx",
        code: `<nav><Link to="/docs">{active ? <motion.span className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]" /> : null}<span>Docs</span></Link></nav>`,
      });
      expect(routeLinkRes.violations.filter((v) => v.ruleId === "TONE-022")).toEqual([]);

      // 3. Benign non-skin spacing tweak on data-slot & DOM query selector mentioning role="tablist"
      const benignConsumerRes = auditBrandComplianceRules({
        slug: "tone",
        filePath: "apps/web/src/routes/overview-page.tsx",
        code: `
          const isInteractive = el.closest('[role="slider"], [role="tablist"], [role="listbox"]');
          export function View() {
            return <ToneCard className="[&_[data-slot=card-content]]:p-0">Clean</ToneCard>;
          }
        `,
      });
      expect(benignConsumerRes.violations.filter((v) => v.ruleId === "TONE-022")).toEqual([]);
    });
  });

  describe("TONE-023 (MUST): no-neon-glow-or-inline-blur", () => {
    it("blocks neon drop-shadow(0 0 ...) glows and inline backdropFilter / WebkitBackdropFilter styles", () => {
      const badCases: Array<{ label: string; code?: string; css?: string }> = [
        {
          label: "Inline SVG neon drop-shadow glow (arc-slider regression)",
          code: `<path style={{ filter: "drop-shadow(0 0 6px color-mix(in srgb, var(--tone-accent) 50%, transparent))" }} />`,
        },
        {
          label: "CSS neon drop-shadow glow",
          css: `.glow-ring { filter: drop-shadow(0 0 12px var(--tone-accent)); }`,
        },
        {
          label: "Tailwind arbitrary neon drop-shadow glow",
          code: `<div className="drop-shadow-[0_0_8px_var(--tone-accent)]">Glow</div>`,
        },
        {
          label: "Inline JSX backdropFilter double-blur (lightbox regression)",
          code: `<div style={{ backdropFilter: "blur(var(--tone-blur-edge-md, 16px))" }} />`,
        },
        {
          label: "Inline JSX WebkitBackdropFilter double-blur",
          code: `<div style={{ WebkitBackdropFilter: \`blur(\${px}px)\` }} />`,
        },
        {
          label: "Inline HTML style backdrop-filter",
          code: `<div style="backdrop-filter: blur(16px)">Overlay</div>`,
        },
      ];

      for (const item of badCases) {
        const res = auditBrandComplianceRules({ slug: "tone", code: item.code, css: item.css });
        expect(res.passed, `expected TONE-023 fail for: ${item.label}`).toBe(false);
        const hit = res.violations.find((v) => v.ruleId === "TONE-023");
        expect(hit, `expected TONE-023 for: ${item.label}`).toBeDefined();
        expect(hit?.level).toBe("MUST");
      }
    });

    it("allows directional elevation drop-shadow, backdropFilter property reads, backdropFilter: none, and CSS overlay glass rules", () => {
      const cleanCases: Array<{ label: string; code?: string; css?: string }> = [
        {
          label: "Directional elevation drop-shadow (non-zero Y offset)",
          css: `.pin { filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.12)); }`,
        },
        {
          label: "Reading computedStyle.backdropFilter in JS",
          code: `const bf = window.getComputedStyle(el).backdropFilter || "";`,
        },
        {
          label: "Explicitly disabling inline backdropFilter: none",
          code: `<div style={{ backdropFilter: "none", WebkitBackdropFilter: "none" }} />`,
        },
        {
          label: "Official overlay glass stylesheet rule",
          css: `.tone-glass-floating { backdrop-filter: blur(18px) saturate(180%); }`,
        },
        {
          label: "Explicit tone-compliance-ignore-next-line opt-out",
          code: `// tone-compliance-ignore-next-line\n<div style={{ backdropFilter: "blur(12px)" }} />`,
        },
      ];

      for (const item of cleanCases) {
        const res = auditBrandComplianceRules({ slug: "tone", code: item.code, css: item.css });
        expect(
          res.violations.filter((v) => v.ruleId === "TONE-023"),
          `unexpected TONE-023 on ${item.label}`
        ).toEqual([]);
      }
    });
  });

  describe("TONE-024 (MUST): no-pastel-status-or-dot-slop", () => {
    it("blocks pastel inline status boxes, .tone-badge-dot, Sparkles/Wand2 AI tropes, and pulsing status dots", () => {
      const badCases: Array<{ label: string; code?: string; css?: string }> = [
        {
          label: "Legacy .tone-badge-dot CSS rule",
          css: `.tone-badge-dot { width: 6px; height: 6px; border-radius: 9999px; }`,
        },
        {
          label: "Legacy .tone-badge-dot className in JSX",
          code: `<span className="tone-badge-dot" />`,
        },
        {
          label: "AI cliché <Sparkles /> icon",
          code: `<ToneBadge tone="ai" icon={<Sparkles size={13} />}>AI</ToneBadge>`,
        },
        {
          label: "AI cliché <Wand2 /> icon",
          code: `<Wand2 size={14} strokeWidth={1.5} />`,
        },
        {
          label: "Pulsing tiny status dot",
          code: `<span className="h-2 w-2 rounded-full bg-[var(--tone-accent)] animate-pulse" />`,
        },
        {
          label: "Hand-rolled pastel inline status box",
          code: `<span className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] px-2 py-0.5 text-[var(--tone-success-ink)]">+2.4%</span>`,
        },
      ];

      for (const item of badCases) {
        const res = auditBrandComplianceRules({ slug: "tone", code: item.code, css: item.css });
        expect(res.passed, `expected TONE-024 fail for: ${item.label}`).toBe(false);
        const hit = res.violations.find((v) => v.ruleId === "TONE-024");
        expect(hit, `expected TONE-024 for: ${item.label}`).toBeDefined();
        expect(hit?.level).toBe("MUST");
      }
    });

    it("passes chromeless 1.5px iconic ToneBadge, bare neutral metadata chip, and ToneSpinner", () => {
      const cleanCode = `
        export function CleanIconicStatus() {
          return (
            <div className="flex items-center gap-3">
              <ToneBadge tone="success">Operational</ToneBadge>
              <ToneBadge tone="warning">Queued</ToneBadge>
              <ToneBadge tone="destructive">Failed</ToneBadge>
              <ToneBadge tone="ai" icon={<Cpu size={13} strokeWidth={1.5} />}>AI Ready</ToneBadge>
              <ToneBadge tone="neutral">v1.0</ToneBadge>
              <ToneSpinner size="sm" />
            </div>
          );
        }
      `;
      const res = auditBrandComplianceRules({ slug: "tone", code: cleanCode });
      expect(res.violations.filter((v) => v.ruleId === "TONE-024")).toEqual([]);
      expect(res.passed).toBe(true);
    });
  });

  describe("Core audit lexical/rule hardening & web helper regressions", () => {
    it("handles JSX apostrophes without flipping stripComments state and catches TONE-003/004/007/015/017 bypasses", () => {
      const apostropheCode = `
        export function Copy() {
          return (
            <div>
              <p>Don't break the parser's state</p>
              {/* comment with font-bold should still be stripped */}
              <span className="font-bold">Violation after apostrophe</span>
            </div>
          );
        }
      `;
      const aposRes = auditBrandComplianceRules({ slug: "tone", code: apostropheCode });
      expect(aposRes.violations.some((v) => v.ruleId === "TONE-003")).toBe(true);

      expect(
        auditBrandComplianceRules({
          slug: "tone",
          css: ".x { font-weight: 700; }",
        }).violations.some((v) => v.ruleId === "TONE-003")
      ).toBe(true);
      expect(
        auditBrandComplianceRules({
          slug: "tone",
          code: `<div style={{ fontWeight: 800 }} className="font-[700]">Hi</div>`,
        }).violations.some((v) => v.ruleId === "TONE-003")
      ).toBe(true);

      const scopedOutline = auditBrandComplianceRules({
        slug: "tone",
        code: `
          export function TwoBtns() {
            return (
              <div>
                <button className="outline-none focus-visible:ring-2">Good</button>
                <button className="outline-none">Bad unguarded</button>
              </div>
            );
          }
        `,
      });
      expect(scopedOutline.violations.some((v) => v.ruleId === "TONE-004")).toBe(true);

      const inputFocusShadowOk = auditBrandComplianceRules({
        slug: "tone",
        code: `
          export function InlineInput() {
            return (
              <div className="focus-within:border-[var(--tone-control-accent)]">
                <input className="outline-none shadow-[var(--tone-shadow-input-focus)]" />
                <input className="bg-transparent outline-none" />
              </div>
            );
          }
        `,
      });
      expect(inputFocusShadowOk.violations.some((v) => v.ruleId === "TONE-004")).toBe(false);

      const scopedBlur = auditBrandComplianceRules({
        slug: "tone",
        code: `
          const headers = { Accept: "application/json" };
          export function Card() {
            return <div className="backdrop-blur-md">Illegal card blur</div>;
          }
        `,
      });
      expect(scopedBlur.violations.some((v) => v.ruleId === "TONE-007")).toBe(true);

      const zeroBlurOk = auditBrandComplianceRules({
        slug: "tone",
        code: `export function CodeBlock() { return <div className="backdrop-blur-none backdrop-blur-0 backdrop-blur-[0px]">Crisp</div>; }`,
      });
      expect(zeroBlurOk.violations.some((v) => v.ruleId === "TONE-007")).toBe(false);

      expect(
        auditBrandComplianceRules({
          slug: "tone",
          code: `<div className="bg-[oklch(0.6_0.2_250)]" :style="{ color: '#ff0000' }" style="background: #123456">X</div>`,
        }).violations.some((v) => v.ruleId === "TONE-015")
      ).toBe(true);

      const fallbackVarRes = auditBrandComplianceRules({
        slug: "tone",
        css: `.x { color: var(--tone-ink, var(--tone-hallucinated-token)); }`,
        declaredVars: new Set(["--tone-ink"]),
      });
      expect(fallbackVarRes.violations.some((v) => v.ruleId === "TONE-017")).toBe(true);

      const dynamicTemplateVarRes = auditBrandComplianceRules({
        slug: "tone",
        code: "const bg = `var(--tone-chart-seq-${level})`;",
        declaredVars: new Set(["--tone-ink", "--tone-chart-seq-1"]),
      });
      expect(dynamicTemplateVarRes.violations.some((v) => v.ruleId === "TONE-017")).toBe(false);
    });

    it("fixes Arabic minus sign, navigation query/hash direction, case-insensitive locale regex, and safe font @import URLs", () => {
      const arNeg = formatToneNumber(-42, { locale: "ar-SA" });
      expect(arNeg.startsWith("−") || arNeg.startsWith("-")).toBe(true);
      expect(formatToneNumber(-0.0001, { locale: "en-US", decimals: 2 })).toBe("0.00");

      expect(resolveToneNavDirection("/docs?tab=a", "/docs/button")).toBe("forward");
      expect(resolveToneNavDirection("/zh-TW/docs/button#api", "/zh-TW/docs")).toBe("back");

      expect(ACTIVE_LOCALE_PREFIX_REGEX.test("/zh-TW/system")).toBe(true);
      expect(ACTIVE_LOCALE_PREFIX_REGEX.test("/EN/docs")).toBe(true);

      const imports = formatFontImports(
        [
          "https://fonts.example.com/a.css",
          'https://evil.com/x.css"); body { background: red } /*',
          "javascript:alert(1)",
          "//evil.com/x.css",
          "/\\evil.com/x.css",
        ],
        true
      );
      expect(imports).toBe('@import url("https://fonts.example.com/a.css");\n\n');
    });

    it("exempts @font-face font-weight descriptors from TONE-003 while still flagging UI rules", () => {
      const fontFaceOnly = auditBrandComplianceRules({
        slug: "tone",
        css: `@font-face {\n  font-family: "Tone CJK Local";\n  font-style: normal;\n  font-weight: 700 900;\n  src: local("PingFangSC-Semibold");\n}`,
      });
      expect(fontFaceOnly.violations.filter((v) => v.ruleId === "TONE-003")).toEqual([]);

      const mixed = auditBrandComplianceRules({
        slug: "tone",
        css: `@font-face {\n  font-family: "Tone CJK Local";\n  font-weight: 700 900;\n}\n\n.hero-title {\n  font-weight: 700;\n}`,
      });
      const hit = mixed.violations.find((v) => v.ruleId === "TONE-003");
      expect(hit).toBeDefined();
      expect(hit?.line).toBe(7);

      const singleRule = auditBrandComplianceRules({
        slug: "tone",
        css: `.foo { font-weight: 700; }`,
      });
      expect(singleRule.violations.some((v) => v.ruleId === "TONE-003")).toBe(true);
    });

    it("enforces Apple G² geometry (TONE-018) as default MUST in standard mode and autofixes raw radii", () => {
      const badCases: Array<{ label: string; code?: string; css?: string }> = [
        { label: "raw rounded-xs", code: `<div className="rounded-xs p-2">A</div>` },
        { label: "raw rounded-sm", code: `<div className="rounded-sm p-2">A</div>` },
        { label: "raw rounded-4xl", code: `<div className="rounded-4xl p-2">A</div>` },
        { label: "directional rounded-t-lg", code: `<div className="rounded-t-lg p-2">A</div>` },
        { label: "arbitrary rounded-[12px]", code: `<div className="rounded-[12px] p-2">A</div>` },
        {
          label: "inline borderRadius string px",
          code: `<div style={{ borderRadius: "14px" }}>A</div>`,
        },
        {
          label: "inline borderRadius numeric px",
          code: `<div style={{ borderRadius: 14 }}>A</div>`,
        },
        { label: "CSS raw border-radius px", css: `.card { border-radius: 12px; }` },
        { label: "stale superellipse(1.35)", css: `.pill { corner-shape: superellipse(1.35); }` },
        {
          label: "non-circular rounded-full capsule",
          code: `<span className="inline-flex items-center gap-1 rounded-full px-3 py-1">Tag</span>`,
        },
      ];

      for (const item of badCases) {
        const res = auditBrandComplianceRules({ slug: "tone", code: item.code, css: item.css });
        expect(res.passed, `expected default-mode TONE-018 MUST fail for: ${item.label}`).toBe(
          false
        );
        const hit = res.violations.find((v) => v.ruleId === "TONE-018");
        expect(hit, `expected TONE-018 for: ${item.label}`).toBeDefined();
        expect(hit?.level).toBe("MUST");
      }

      const rawTwCode = `<div className="rounded-xs rounded-sm rounded-t-lg rounded-[12px] rounded-4xl">OK</div>`;
      const fixed = applyToneCodemod(rawTwCode, ".tsx");
      expect(fixed.changed).toBe(true);
      expect(fixed.code).toBe(
        `<div className="rounded-[var(--tone-radius-sm)] rounded-[var(--tone-radius-sm)] rounded-t-[var(--tone-radius-md)] rounded-[var(--tone-radius-md)] rounded-[var(--tone-radius-xl)]">OK</div>`
      );
      expect(
        auditBrandComplianceRules({ slug: "tone", code: fixed.code }).violations.filter(
          (v) => v.ruleId === "TONE-018"
        )
      ).toEqual([]);
    });
  });
});
