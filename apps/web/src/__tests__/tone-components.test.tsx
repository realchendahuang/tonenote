// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, cleanup, render, renderHook } from "@testing-library/react";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createToneDiffHunks,
  ToneActionSheet,
  ToneActionTile,
  ToneAgentGraph,
  ToneAgentPlanCard,
  ToneAppShell,
  ToneBottomTabBar,
  ToneBreakdownBar,
  ToneChatThread,
  ToneCitationChip,
  ToneDateRangePicker,
  ToneDesktopTitlebar,
  ToneDiffViewer,
  ToneDirectoryBar,
  ToneDirectoryHeader,
  ToneDynamicPill,
  ToneEditorialHero,
  ToneEditorialSection,
  ToneFeatureStage,
  ToneField,
  ToneFloatingDock,
  ToneFluidTray,
  ToneIndexedList,
  ToneKanbanBoard,
  ToneLineAreaChart,
  ToneMarquee,
  ToneMatrixHeatmap,
  ToneMobileHeader,
  TonePullRefresh,
  ToneReasoningPanel,
  ToneSelectionToolbar,
  ToneShowcaseCard,
  ToneSourcesBar,
  ToneSparkline,
  ToneSplitPane,
  ToneStatusView,
  ToneSwipeRow,
  ToneTokenMeter,
  ToneToolCallCard,
} from "../../../../registry/systems/brands/tone/extensions.tsx";
import {
  fromAiSdkMessages,
  ToneInlineReview,
  ToneStreamMarkdown,
} from "../../../../registry/systems/brands/tone/modules/ai-stream.tsx";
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
} from "../../../../registry/systems/brands/tone/modules/blocks.tsx";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "../../../../registry/systems/brands/tone/modules/data-grid.tsx";
import {
  TONE_EASE_EXIT,
  TONE_EASE_EXIT_SPATIAL,
  TONE_EXIT_TRANSITION,
  TONE_PAGE_EXIT_TRANSITION,
} from "../../../../registry/systems/brands/tone/modules/motion-tokens.ts";
import { ToneAudioPlayer } from "../../../../registry/systems/brands/tone/modules/ui/audio-player.tsx";
import {
  TONE_COMMON_LOCALES,
  ToneLocaleSwitcher,
} from "../../../../registry/systems/brands/tone/modules/ui/locale-switcher.tsx";
import { ToneMorphCard } from "../../../../registry/systems/brands/tone/modules/ui/morph-card.tsx";
import { ToneQrCode } from "../../../../registry/systems/brands/tone/modules/ui/qr-code.tsx";
import { ToneSignaturePad } from "../../../../registry/systems/brands/tone/modules/ui/signature-pad.tsx";
import {
  SkeletonRegion,
  ToneSkeleton as ModuleToneSkeleton,
  ToneSkeletonRegion,
  useToneDelayedLoading,
} from "../../../../registry/systems/brands/tone/modules/ui/skeleton.tsx";
import { ToneTour } from "../../../../registry/systems/brands/tone/modules/ui/tour.tsx";
import { ToneTransfer } from "../../../../registry/systems/brands/tone/modules/ui/transfer.tsx";
import {
  TONE_BREAKPOINTS,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
  extractToneFieldError,
  isToneSoundEnabled,
  resolveToneGlassOptics,
  resolveToneTransition,
  setToneSoundEnabled,
  ToneAccordion,
  ToneAlert,
  ToneAnimatedItem,
  ToneAnimatedList,
  ToneApprovalCard,
  ToneArcSlider,
  ToneAspectRatio,
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneBanner,
  ToneBreadcrumb,
  ToneButton,
  ToneButtonGroup,
  ToneCalendar,
  ToneCallout,
  ToneCard,
  ToneCarousel,
  ToneCarouselSlide,
  ToneCascader,
  ToneCheckbox,
  ToneCheckboxGroup,
  toneCn,
  ToneCodeBlock,
  ToneCollapse,
  ToneCollapsible,
  ToneColorPicker,
  ToneCombobox,
  ToneCommandDialog,
  ToneConfirmDialog,
  ToneContextMenu,
  ToneCopyButton,
  ToneDataTable,
  type ToneDataTableColumn,
  ToneDatePicker,
  ToneRichTextEditor,
  ToneDescriptions,
  ToneDialog,
  ToneDialogAction,
  ToneDrawer,
  ToneDropdownMenu,
  ToneEmptyState,
  ToneField as TonePrimitiveField,
  ToneFieldDescription,
  ToneFieldError,
  ToneFieldLabel,
  ToneFieldset,
  ToneFileDropzone,
  ToneForm,
  ToneGlass,
  ToneGlassPill,
  ToneHoverCard,
  ToneImageCompare,
  ToneIndexBar,
  ToneInfiniteScroll,
  ToneInlineEdit,
  ToneInput,
  ToneInputGroup,
  ToneInputGroupAddon,
  ToneInputGroupText,
  ToneKbd,
  ToneKpiCard,
  ToneLabel,
  ToneLightbox,
  ToneListCell,
  ToneListGroup,
  ToneLocaleProvider,
  ToneMark,
  ToneMenubar,
  ToneMentionInput,
  ToneMeter,
  ToneMobileNavStack,
  ToneMobileSearchBar,
  ToneModelSwitcher,
  ToneMotionRoot,
  ToneNavigationMenu,
  ToneNumberField,
  ToneNumberKeyboard,
  ToneOtpInput,
  TonePagination,
  TonePopover,
  TonePopoverBody,
  TonePopoverFooter,
  TonePopoverHeader,
  TonePortal,
  TonePresence,
  TonePresetTile,
  TonePresetTileGroup,
  ToneProgress,
  ToneProgressiveBlur,
  ToneProgressRing,
  TonePromptComposer,
  ToneProse,
  ToneRadioGroup,
  ToneRating,
  ToneRevealItem,
  ToneRollingNumber,
  ToneScrollArea,
  ToneScrollHeader,
  ToneSealDot,
  ToneSegmentedControl,
  ToneSelect,
  ToneSeparator,
  ToneSheet,
  ToneSkeleton,
  ToneSlideToConfirm,
  ToneSlider,
  ToneSoundProvider,
  ToneSpatialPin,
  ToneSpatialStage,
  ToneSpinner,
  ToneSplitButton,
  ToneStatefulButton,
  ToneStatusView as TonePrimitiveStatusView,
  ToneStepper,
  ToneStickyActionBar,
  ToneSwitch,
  ToneTable,
  ToneTableBody,
  ToneTableCaption,
  ToneTableCell,
  ToneTableFooter,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
  ToneTabs,
  ToneTagInput,
  ToneTextarea,
  ToneTimeline,
  ToneTimePicker,
  ToneToaster,
  ToneToc,
  ToneToggle,
  ToneToggleGroup,
  ToneToolbar,
  ToneToolbarButton,
  ToneToolbarGroup,
  ToneToolbarLink,
  ToneToolbarSeparator,
  ToneTooltip,
  ToneTooltipProvider,
  TonePageTransition,
  ToneTransitionPanel,
  ToneTreeSelect,
  ToneTreeView,
  ToneWheelPicker,
  ToneWheelPickerSheet,
  ToneDateTimePicker,
  resolveToneNavDirection,
  triggerToneSound,
} from "../../../../registry/systems/brands/tone/primitives.tsx";

const PORTAL_HOST_COMPONENTS = new Set<unknown>([
  ToneLocaleProvider,
  ToneDialog,
  ToneConfirmDialog,
  ToneCommandDialog,
  ToneSheet,
]);

function InvokeHostComponent({
  Component,
  props,
}: {
  Component: (props: Record<string, unknown>) => React.ReactNode;
  props: Record<string, unknown>;
}): React.ReactNode {
  const rendered = Component(props);
  return <InlineTonePortals node={rendered} />;
}

function InlineTonePortals({ node }: { node: React.ReactNode }): React.ReactNode {
  if (
    node == null ||
    typeof node === "boolean" ||
    typeof node === "string" ||
    typeof node === "number"
  ) {
    return node;
  }
  if (Array.isArray(node)) {
    return node.map((child, idx) => <InlineTonePortals key={idx} node={child} />);
  }
  if (!React.isValidElement(node)) {
    return node;
  }

  const element = node as React.ReactElement<Record<string, unknown>>;
  if (element.type === TonePortal) {
    return <InlineTonePortals node={element.props.children as React.ReactNode} />;
  }
  if (typeof element.type === "function" && PORTAL_HOST_COMPONENTS.has(element.type)) {
    return (
      <InvokeHostComponent
        Component={element.type as (props: Record<string, unknown>) => React.ReactNode}
        props={element.props}
      />
    );
  }
  if ("children" in element.props && element.props.children !== undefined) {
    return React.cloneElement(
      element,
      undefined,
      <InlineTonePortals node={element.props.children as React.ReactNode} />
    );
  }
  return element;
}

function renderWithInlinePortals(element: React.ReactElement): string {
  return renderToStaticMarkup(<InlineTonePortals node={element} />);
}

function splitClasses(merged: string): string[] {
  return merged.trim().split(/\s+/).filter(Boolean);
}

describe("toneCn conflict resolution", () => {
  it("does not let text wrap/overflow utilities strip text color classes", () => {
    for (const util of [
      "text-nowrap",
      "text-balance",
      "text-pretty",
      "text-wrap",
      "text-ellipsis",
      "text-clip",
    ]) {
      const classes = splitClasses(toneCn("text-[var(--tone-ink)]", util));
      expect(classes, `${util} must preserve text-[var(--tone-ink)]`).toContain(
        "text-[var(--tone-ink)]"
      );
      expect(classes).toContain(util);
    }

    expect(splitClasses(toneCn("text-nowrap", "text-balance"))).toEqual(["text-balance"]);
    expect(splitClasses(toneCn("text-ellipsis", "text-clip"))).toEqual(["text-clip"]);
  });

  it("does not let background size/position/repeat/clip utilities strip background color classes", () => {
    for (const util of ["bg-cover", "bg-contain", "bg-center", "bg-no-repeat", "bg-clip-text"]) {
      const classes = splitClasses(toneCn("bg-[var(--tone-primary)]", util));
      expect(classes, `${util} must preserve bg-[var(--tone-primary)]`).toContain(
        "bg-[var(--tone-primary)]"
      );
      expect(classes).toContain(util);
    }

    expect(splitClasses(toneCn("bg-[var(--tone-primary)]", "bg-[var(--tone-bg-surface)]"))).toEqual(
      ["bg-[var(--tone-bg-surface)]"]
    );
  });

  it("resolves conflicting spacing, display, typography, opacity, and border classes cleanly", () => {
    expect(splitClasses(toneCn("px-2", "px-4"))).toEqual(["px-4"]);
    expect(splitClasses(toneCn("hidden", "flex"))).toEqual(["flex"]);
    expect(splitClasses(toneCn("inline-flex", "hidden"))).toEqual(["hidden"]);
    expect(splitClasses(toneCn("text-sm", "text-lg"))).toEqual(["text-lg"]);
    expect(splitClasses(toneCn("text-[var(--tone-ink)]", "text-[var(--tone-danger)]"))).toEqual([
      "text-[var(--tone-danger)]",
    ]);
    expect(splitClasses(toneCn("opacity-40", "opacity-100"))).toEqual(["opacity-100"]);
    expect(splitClasses(toneCn("border", "border-2"))).toEqual(["border-2"]);

    const borderWithColor = splitClasses(toneCn("border", "border-[var(--tone-danger)]"));
    expect(borderWithColor).toContain("border");
    expect(borderWithColor).toContain("border-[var(--tone-danger)]");
  });
});

describe("Tone UI form inputs, ToneField, and ToneSelect SSR contracts", () => {
  it("renders 16px mobile font floor and wires .tone-field-surface invalid state when ToneInput/ToneTextarea sit inside ToneField error", () => {
    const inputHtml = renderToStaticMarkup(
      <ToneField label="名称" error="必填">
        <ToneInput placeholder="输入名称" />
      </ToneField>
    );
    const inputTag = inputHtml.match(/<input[^>]*>/)?.[0] ?? "";
    expect(inputTag).toContain("text-[16px]");
    expect(inputTag).toContain("tone-field-surface");
    expect(inputTag).toContain('data-invalid="true"');
    expect(inputTag).toContain('aria-invalid="true"');
    expect(inputTag).toMatch(/aria-describedby="[^"]+"/);

    const labelFor = inputHtml.match(/<label[^>]*\sfor="([^"]+)"/)?.[1];
    const inputId = inputTag.match(/\sid="([^"]+)"/)?.[1];
    expect(labelFor).toBeTruthy();
    expect(inputId).toBe(labelFor);
    expect(inputHtml).toContain("必填");

    const textareaHtml = renderToStaticMarkup(
      <ToneField label="备注" error="必填">
        <ToneTextarea placeholder="输入备注" />
      </ToneField>
    );
    const textareaTag = textareaHtml.match(/<textarea[^>]*>/)?.[0] ?? "";
    expect(textareaTag).toContain("text-[16px]");
    expect(textareaTag).toContain("tone-field-surface");
    expect(textareaTag).toContain('data-invalid="true"');
    expect(textareaTag).toContain('aria-invalid="true"');
    expect(textareaTag).toMatch(/aria-describedby="[^"]+"/);
    const textareaLabelFor = textareaHtml.match(/<label[^>]*\sfor="([^"]+)"/)?.[1];
    const textareaId = textareaTag.match(/\sid="([^"]+)"/)?.[1];
    expect(textareaLabelFor).toBeTruthy();
    expect(textareaId).toBe(textareaLabelFor);

    const cleanInputHtml = renderToStaticMarkup(
      <ToneField label="名称">
        <ToneInput />
      </ToneField>
    );
    const cleanInputTag = cleanInputHtml.match(/<input[^>]*>/)?.[0] ?? "";
    expect(cleanInputTag).toContain("text-[16px]");
    expect(cleanInputTag).toContain("tone-field-surface");
    expect(cleanInputTag).not.toContain('data-invalid="true"');
    expect(cleanInputTag).not.toContain('aria-invalid="true"');
  });

  it("renders hidden native form input on ToneSelect when name is provided and wires ToneField id/aria attributes with .tone-field-surface", () => {
    const options = [
      { value: "cn", label: "中国大陆" },
      { value: "us", label: "United States" },
    ];

    const withFieldHtml = renderToStaticMarkup(
      <ToneField label="区域" error="必填" required>
        <ToneSelect value="cn" onValueChange={() => {}} options={options} name="region" />
      </ToneField>
    );

    expect(withFieldHtml).toMatch(
      /<input[^>]*type="hidden"[^>]*name="region"[^>]*value="cn"[^>]*>/
    );

    const labelFor = withFieldHtml.match(/<label[^>]*\sfor="([^"]+)"/)?.[1];
    const triggerTag =
      withFieldHtml.match(/<button[^>]*role="combobox"[^>]*>|<button[^>]*>/)?.[0] ?? "";
    expect(labelFor).toBeTruthy();
    expect(triggerTag).toContain(` id="${labelFor}"`);
    expect(triggerTag).toContain('aria-invalid="true"');
    expect(triggerTag).toContain('data-invalid="true"');
    expect(triggerTag).toMatch(/aria-describedby="[^"]+"/);
    expect(triggerTag).toContain("tone-field-surface");
    expect(triggerTag).not.toContain("tone-glass-lens");

    const withoutNameHtml = renderToStaticMarkup(
      <ToneSelect value="cn" onValueChange={() => {}} options={options} />
    );
    expect(withoutNameHtml).not.toContain('type="hidden"');
  });
});

describe("Tone UI modal, confirm dialog, and sheet a11y + scrim", () => {
  it("wires role, aria-labelledby, aria-describedby and omits backdrop-blur-[3px] on ToneDialog, ToneConfirmDialog, and ToneSheet", () => {
    const dialogHtml = renderWithInlinePortals(
      <ToneDialog open onClose={() => {}} title="编辑配置" description="保存后立即生效">
        <div>内容</div>
      </ToneDialog>
    );
    expect(dialogHtml).toContain('role="dialog"');
    expect(dialogHtml).toContain('aria-modal="true"');
    const dialogLabelledBy = dialogHtml.match(/aria-labelledby="([^"]+)"/)?.[1];
    const dialogDescribedBy = dialogHtml.match(/aria-describedby="([^"]+)"/)?.[1];
    expect(dialogLabelledBy).toBeTruthy();
    expect(dialogDescribedBy).toBeTruthy();
    expect(dialogHtml).toContain(`id="${dialogLabelledBy}"`);
    expect(dialogHtml).toContain(`id="${dialogDescribedBy}"`);
    expect(dialogHtml).toContain("tone-modal-scrim");
    expect(dialogHtml).not.toContain("backdrop-blur-[3px]");

    const confirmHtml = renderWithInlinePortals(
      <ToneConfirmDialog
        open
        onClose={() => {}}
        onConfirm={() => {}}
        title="删除项目"
        message="此操作不可撤销"
        destructive
        loading
      />
    );
    expect(confirmHtml).toContain('role="alertdialog"');
    expect(confirmHtml).toContain('aria-modal="true"');
    const confirmLabelledBy = confirmHtml.match(/aria-labelledby="([^"]+)"/)?.[1];
    const confirmDescribedBy = confirmHtml.match(/aria-describedby="([^"]+)"/)?.[1];
    expect(confirmLabelledBy).toBeTruthy();
    expect(confirmDescribedBy).toBeTruthy();
    expect(confirmHtml).toContain(`id="${confirmLabelledBy}"`);
    expect(confirmHtml).toContain(`id="${confirmDescribedBy}"`);
    expect(confirmHtml).not.toContain("backdrop-blur-[3px]");
    // Cancel button must be disabled while loading is true
    expect(confirmHtml).toMatch(/<button[^>]*disabled=""[^>]*>[\s\S]*?取消[\s\S]*?<\/button>/);

    const sheetHtml = renderWithInlinePortals(
      <ToneSheet open onClose={() => {}} title="侧边配置" subtitle="管理运行时参数">
        <div>详情</div>
      </ToneSheet>
    );
    expect(sheetHtml).toContain('role="dialog"');
    expect(sheetHtml).toContain('aria-modal="true"');
    const sheetLabelledBy = sheetHtml.match(/aria-labelledby="([^"]+)"/)?.[1];
    const sheetDescribedBy = sheetHtml.match(/aria-describedby="([^"]+)"/)?.[1];
    expect(sheetLabelledBy).toBeTruthy();
    expect(sheetDescribedBy).toBeTruthy();
    expect(sheetHtml).toContain(`id="${sheetLabelledBy}"`);
    expect(sheetHtml).toContain(`id="${sheetDescribedBy}"`);
    expect(sheetHtml).toContain("tone-modal-scrim");
    expect(sheetHtml).not.toContain("backdrop-blur-[3px]");
  });
});

describe("ToneLocaleProvider bilingual default labels", () => {
  it('switches default UI labels cleanly between locale="zh" and locale="en"', () => {
    const dockItems = [
      { id: "home", label: "Home", icon: <span /> },
      { id: "docs", label: "Docs", icon: <span /> },
    ];
    const selectOptions = [{ value: "a", label: "Option A" }];

    const renderSample = (locale: "zh" | "en") =>
      renderToStaticMarkup(
        <ToneLocaleProvider locale={locale}>
          <ToneInput
            clearable
            value="hello"
            onChange={() => {}}
            onClear={() => {}}
            togglePassword
          />
          <ToneSelect value="" onValueChange={() => {}} options={selectOptions} />
          <ToneStatefulButton status="success" idleLabel="Save" />
          <ToneStatefulButton status="error" idleLabel="Save" />
          <ToneFloatingDock items={dockItems} activeId="home" onChange={() => {}} searchable />
        </ToneLocaleProvider>
      );

    const zhHtml = renderSample("zh");
    expect(zhHtml).toContain('aria-label="清除"');
    expect(zhHtml).toContain('aria-label="显示密码"');
    expect(zhHtml).toContain("请选择...");
    expect(zhHtml).toContain('aria-label="选择选项"');
    expect(zhHtml).toContain("已完成");
    expect(zhHtml).toContain("重试");
    expect(zhHtml).toContain("悬浮导航栏");

    const enHtml = renderSample("en");
    expect(enHtml).toContain('aria-label="Clear"');
    expect(enHtml).toContain('aria-label="Show password"');
    expect(enHtml).toContain("Select...");
    expect(enHtml).toContain('aria-label="Select option"');
    expect(enHtml).toContain("Done");
    expect(enHtml).toContain("Retry");
    expect(enHtml).not.toContain("悬浮导航栏");
  });
});

describe("ToneDataTable loading and server-side pagination", () => {
  interface DemoRow {
    id: string;
    name: string;
  }

  const columns: ReadonlyArray<ToneDataTableColumn<DemoRow>> = [
    { id: "name", header: "名称", cell: (row) => row.name },
  ];

  it("renders loading skeleton state without empty-state fallback", () => {
    const html = renderToStaticMarkup(
      <ToneDataTable
        data={[]}
        columns={columns}
        getRowId={(r) => r.id}
        loading
        emptyTitle="暂无数据"
      />
    );
    expect(html).toContain("tone-skeleton");
    expect(html).not.toContain("暂无数据");
  });

  it("respects manual + totalCount server-side pagination", () => {
    const pageRows: DemoRow[] = [
      { id: "row-11", name: "服务 Alpha" },
      { id: "row-12", name: "服务 Beta" },
    ];
    const html = renderToStaticMarkup(
      <ToneDataTable
        data={pageRows}
        columns={columns}
        getRowId={(r) => r.id}
        manual
        totalCount={42}
        page={2}
        pageSize={10}
      />
    );
    expect(html).toContain("服务 Alpha");
    expect(html).toContain("服务 Beta");
    expect(html).toContain("42");
    expect(html).toContain('aria-label="2 / 5"');
  });
});

describe("ToneLineAreaChart decimals, negatives, and keyboard accessibility", () => {
  it("preserves decimal precision for small series (0.12..0.88), handles negatives, and exposes tabIndex={0}", () => {
    const labels = ["Q1", "Q2", "Q3", "Q4"];
    const decimalHtml = renderToStaticMarkup(
      <ToneLineAreaChart
        labels={labels}
        series={[{ id: "rate", label: "Conversion", data: [0.12, 0.34, 0.56, 0.88] }]}
      />
    );

    const svgTag = decimalHtml.match(/<svg[^>]*>/)?.[0] ?? "";
    expect(svgTag).toContain('tabindex="0"');
    expect(decimalHtml).toContain('aria-live="polite"');
    expect(decimalHtml).not.toContain("NaN");

    const allSvgTexts = [...decimalHtml.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((m) =>
      m[1].trim()
    );
    const yTickTexts = allSvgTexts.filter((t) => !labels.includes(t));
    expect(yTickTexts.length).toBeGreaterThanOrEqual(3);
    expect(
      yTickTexts.some((t) => /\d+\.\d+/.test(t)),
      `Expected decimal Y ticks for 0.12..0.88, got: ${yTickTexts.join(", ")}`
    ).toBe(true);
    expect(
      yTickTexts.every((t) => t === "0" || t === "1"),
      `Y ticks must not collapse to 0/1: ${yTickTexts.join(", ")}`
    ).toBe(false);

    const negativeHtml = renderToStaticMarkup(
      <ToneLineAreaChart
        labels={labels}
        series={[{ id: "delta", label: "Net Delta", data: [-45, -10, 15, 40] }]}
      />
    );
    expect(negativeHtml).not.toContain("NaN");
    const negTickTexts = [...negativeHtml.matchAll(/<text[^>]*>([^<]+)<\/text>/g)]
      .map((m) => m[1].trim())
      .filter((t) => !labels.includes(t));
    expect(
      negTickTexts.some((t) => t.startsWith("-")),
      `Expected negative Y tick label, got: ${negTickTexts.join(", ")}`
    ).toBe(true);
  });
});

describe("ToneDesktopTitlebar, TonePullRefresh, and ToneSwipeRow shells", () => {
  it("renders Tauri/Electron drag regions, respects nativeTrafficLights, and uses real buttons on Windows", () => {
    const macNativeHtml = renderToStaticMarkup(
      <ToneDesktopTitlebar title="ToneNote" platform="macos" searchPlaceholder="搜索..." />
    );
    expect(macNativeHtml).toContain("data-tauri-drag-region");
    expect(macNativeHtml).toMatch(/-webkit-app-region:\s*drag/i);
    expect(macNativeHtml).toContain("--tone-traffic-lights-w");
    expect(macNativeHtml).not.toContain("var(--tone-danger)");
    expect(macNativeHtml).not.toContain("var(--tone-warning)");
    expect(macNativeHtml).not.toContain("var(--tone-success)");

    const macSimulatedHtml = renderToStaticMarkup(
      <ToneDesktopTitlebar title="ToneNote" platform="macos" nativeTrafficLights={false} />
    );
    expect(macSimulatedHtml).toContain("var(--tone-danger)");
    expect(macSimulatedHtml).toContain("var(--tone-warning)");
    expect(macSimulatedHtml).toContain("var(--tone-success)");

    const winHtml = renderToStaticMarkup(
      <ToneDesktopTitlebar
        title="ToneNote"
        platform="windows"
        onMinimize={() => {}}
        onMaximize={() => {}}
        onClose={() => {}}
      />
    );
    const winButtons = winHtml.match(/<button\b/g) ?? [];
    expect(winButtons.length).toBeGreaterThanOrEqual(3);
  });

  it("does not force select-none on resting TonePullRefresh and ToneSwipeRow content", () => {
    const pullHtml = renderToStaticMarkup(
      <TonePullRefresh onRefresh={() => {}}>
        <p>可复制的正文内容</p>
      </TonePullRefresh>
    );
    expect(pullHtml).not.toContain("select-none");

    const swipeHtml = renderToStaticMarkup(
      <ToneSwipeRow
        actions={[{ id: "del", label: "删除", tone: "destructive", onClick: () => {} }]}
      >
        <div>可复制的列表行</div>
      </ToneSwipeRow>
    );
    expect(swipeHtml).not.toContain("select-none");
  });

  it("interpolates continuous CSS glass frost optics across Clear, Regular, Frosted, and Tinted stops", () => {
    const clear = resolveToneGlassOptics(10);
    const regular = resolveToneGlassOptics(35);
    const frosted = resolveToneGlassOptics(68);
    const tinted = resolveToneGlassOptics(92);

    expect(clear.clarity).toBe("clear");
    expect(regular.clarity).toBe("regular");
    expect(frosted.clarity).toBe("frosted");
    expect(tinted.clarity).toBe("tinted");
    expect(clear.blurPx).toBe(10);
    expect(regular.blurPx).toBe(20);
    expect(frosted.blurPx).toBe(26);
    expect(tinted.blurPx).toBe(32);
    expect(clear.blurPx).toBeLessThan(regular.blurPx);
    expect(regular.blurPx).toBeLessThan(frosted.blurPx);
    expect(frosted.blurPx).toBeLessThan(tinted.blurPx);
    expect(clear.tintPercent).toBeLessThan(regular.tintPercent);
    expect(regular.tintPercent).toBeLessThan(frosted.tintPercent);
    expect(frosted.tintPercent).toBeLessThan(tinted.tintPercent);
    expect(clear.darkTintPercent).toBeLessThan(regular.darkTintPercent);
    expect(regular.darkTintPercent).toBeLessThan(frosted.darkTintPercent);
    expect(frosted.darkTintPercent).toBeLessThan(tinted.darkTintPercent);
    expect(clear.rimOpacity).toBeGreaterThan(tinted.rimOpacity);
    expect(regular.saturate).toBeGreaterThan(1);
    expect(resolveToneGlassOptics(-20).frost).toBe(0);
    expect(resolveToneGlassOptics(140).frost).toBe(100);

    const glassHtml = renderToStaticMarkup(
      <ToneGlass rounded="pill">
        <span>Floating Pill</span>
      </ToneGlass>
    );
    expect(glassHtml).toContain('data-tone-glass-surface="true"');
    expect(glassHtml).toContain('data-tone-glass-radius="pill"');
    expect(glassHtml).toContain("tone-glass-floating");
    expect(glassHtml).toContain("tone-corner-capsule");
    expect(glassHtml).toContain("rounded-[var(--tone-radius-pill)]");
    expect(glassHtml).not.toContain("data-tone-glass-clarity");
    expect(glassHtml).not.toContain("tone-glass-vessel");
    expect(glassHtml).not.toContain("--tone-glass-blur-local");

    const clearGlassHtml = renderToStaticMarkup(
      <ToneGlass clarity="clear" rounded="pill">
        <span>Clear Pill</span>
      </ToneGlass>
    );
    expect(clearGlassHtml).toContain('data-tone-glass-clarity="clear"');
    expect(clearGlassHtml).toContain("tone-glass-floating");

    const regularGlassHtml = renderToStaticMarkup(
      <ToneGlass clarity="regular">
        <span>Regular Glass</span>
      </ToneGlass>
    );
    expect(regularGlassHtml).not.toContain("data-tone-glass-clarity");

    const pillHtml = renderToStaticMarkup(
      <ToneGlassPill clarity="frosted" interactive>
        <span>Optics Pill</span>
      </ToneGlassPill>
    );
    expect(pillHtml).toContain("tone-glass-floating");
    expect(pillHtml).toContain('data-tone-glass-clarity="frosted"');
    expect(pillHtml).toContain('data-tone-glass-radius="pill"');
    expect(pillHtml).toContain("tone-corner-capsule");

    const barHtml = renderToStaticMarkup(
      <ToneGlass tier="bar" rounded="none">
        <span>Chrome Bar</span>
      </ToneGlass>
    );
    expect(barHtml).toContain('data-tone-glass-surface="true"');
    expect(barHtml).toContain('data-tone-glass-edge="bar"');
    expect(barHtml).toContain("tone-glass-bar");
    expect(barHtml).toContain("rounded-none");

    const solidHtml = renderToStaticMarkup(
      <ToneGlass data-tone-surface="solid">
        <span>Solid Fallback</span>
      </ToneGlass>
    );
    expect(solidHtml).toContain('data-tone-surface="solid"');
    expect(solidHtml).toContain("tone-glass-floating");

    const mediaHtml = renderToStaticMarkup(
      <ToneGlass media rounded="pill">
        <span>Photo Badge</span>
      </ToneGlass>
    );
    expect(mediaHtml).toContain('data-tone-glass-mode="media"');
    expect(mediaHtml).toContain("tone-glass-floating");
    expect(mediaHtml).toContain("tone-corner-capsule");
    expect(mediaHtml).not.toContain("tone-glass-media");

    const sliderHtml = renderToStaticMarkup(
      <ToneSlider value={40} onValueChange={() => {}} label="Clarity" />
    );
    expect(sliderHtml).toContain('type="range"');
    expect(sliderHtml).toContain('aria-valuenow="40"');
  });

  it("renders flat soft-tint architectural ToneAvatar, ambient discs, and compact ToneAvatarGroup", () => {
    const cjkHtml = renderToStaticMarkup(<ToneAvatar name="沈清音" size="xl" status="online" />);
    expect(cjkHtml).toContain("清音");
    expect(cjkHtml).not.toContain("radialGradient");
    expect(cjkHtml).not.toContain("rgba(9,9,11,0.10)");

    const enCompactHtml = renderToStaticMarkup(<ToneAvatar name="Alex Chen" size="xs" />);
    expect(enCompactHtml).toContain(">A<");

    const enDefaultHtml = renderToStaticMarkup(<ToneAvatar name="Alex Chen" size="md" />);
    expect(enDefaultHtml).toContain(">AC<");

    const ambientHtml = renderToStaticMarkup(
      <ToneAvatar name="沈清音" size="md" showInitials={false} />
    );
    expect(ambientHtml).toContain("<svg");
    expect(ambientHtml).toContain('aria-label="沈清音"');
    expect(ambientHtml).not.toContain(">清音<");

    const groupHtml = renderToStaticMarkup(
      <ToneAvatarGroup
        max={3}
        items={[{ name: "沈清音" }, { name: "林知夏" }, { name: "Alex Chen" }, { name: "陆沉" }]}
      />
    );
    expect(groupHtml).toContain("+1");
    expect(groupHtml).toContain("-ms-1.5");
  });

  it("propagates ToneLocaleProvider context across extension components", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneStatusView status="offline" />
        <ToneReasoningPanel status="done" durationSec={2} steps={["Check tokens"]} />
        <ToneSourcesBar
          sources={[
            {
              id: "src1",
              index: 1,
              title: "Spec",
              domain: "tone.dev",
              excerpt: "Tone tokens spec",
            },
          ]}
        />
        <ToneAgentPlanCard
          title="Execution"
          editable
          steps={[{ id: "p1", title: "Build", status: "done" }]}
        />
      </ToneLocaleProvider>
    );
    expect(html).toContain("You are offline");
    expect(html).toContain("Thought for 2.0s");
    expect(html).toContain("Sources (1)");
    expect(html).toContain("Execution");
    expect(html).not.toContain("网络连接已断开");
    expect(html).not.toContain("已思考");
    expect(html).not.toContain("来源 (1)");
  });

  it("enforces 16px mobile input font floor, opaque composer, floating-context button softening, and readable mobile shell chrome", () => {
    const composerHtml = renderToStaticMarkup(
      <TonePromptComposer
        value=""
        onChange={() => {}}
        onSubmit={() => {}}
        mentions={[{ id: "m1", label: "tokens.css", kind: "file" }]}
        onRemoveMention={() => {}}
      />
    );
    expect(composerHtml).toContain('data-slot="card"');
    expect(composerHtml).toContain("tone-card");
    expect(composerHtml).not.toContain("tone-glass-vessel");
    expect(composerHtml).toContain("text-[16px]");

    const tagHtml = renderToStaticMarkup(<ToneTagInput value={["design"]} onChange={() => {}} />);
    expect(tagHtml).toContain("text-[16px]");
    expect(tagHtml).toContain("tone-field-surface");
    expect(tagHtml).toContain("移除 design");

    const standaloneSecondaryBtnHtml = renderToStaticMarkup(
      <ToneButton variant="secondary">Outer</ToneButton>
    );
    expect(standaloneSecondaryBtnHtml).toContain("bg-[var(--tone-bg-surface)]");
    expect(standaloneSecondaryBtnHtml).toContain("shadow-[var(--tone-shadow-xs)]");
    expect(standaloneSecondaryBtnHtml).toContain("tone-pressable");
    expect(standaloneSecondaryBtnHtml).not.toContain("tone-glass-lens");
    expect(standaloneSecondaryBtnHtml).not.toContain("<canvas");

    const nestedSecondaryBtnHtml = renderToStaticMarkup(
      <ToneGlass tier="floating">
        <ToneButton variant="secondary">Inner</ToneButton>
      </ToneGlass>
    );
    expect(nestedSecondaryBtnHtml).toContain('data-tone-glass-surface="true"');
    expect(nestedSecondaryBtnHtml).toContain("bg-[var(--tone-bg-subtle)]");
    expect(nestedSecondaryBtnHtml).toContain("shadow-none");
    expect(nestedSecondaryBtnHtml).not.toContain("tone-glass-lens");
    expect(nestedSecondaryBtnHtml).not.toContain("<canvas");

    const mobileShellHtml = renderToStaticMarkup(
      <div>
        <ToneMobileHeader title="概览" subtitle="实时节点" />
        <ToneBottomTabBar
          activeId="home"
          onChange={() => {}}
          items={[{ id: "home", label: "概览", icon: <span /> }]}
        />
      </div>
    );
    expect(mobileShellHtml).toContain('data-tone-glass-surface="true"');
    expect(mobileShellHtml).toContain("tone-glass-bar");
    expect(mobileShellHtml).toContain("tone-glass-floating");
    expect(mobileShellHtml).not.toContain("var(--tone-text-2xs)");

    const comboboxHtml = renderToStaticMarkup(
      <ToneCombobox options={[{ value: "a", label: "Alpha" }]} value="a" onChange={() => {}} />
    );
    expect(comboboxHtml).toContain('role="combobox"');
    expect(comboboxHtml).toContain("tone-field-surface");
  });
});

describe("Tone UI v1.0 Base UI primitives, progressive blur, micro-acoustics, and upgraded controls", () => {
  it("renders Base UI form & navigation primitives (ToneDropdownMenu, ToneSlider marks, ToneTabs, ToneSwitch, ToneCheckbox, ToneRadioGroup, ToneAccordion, ToneCollapsible)", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneDropdownMenu
          trigger={<ToneButton variant="secondary">更多操作</ToneButton>}
          items={[
            { id: "copy", label: "复制链接", shortcut: "⌘C", onSelect: () => {} },
            {
              type: "submenu",
              id: "export",
              label: "导出格式",
              children: [
                { id: "dtcg", label: "W3C DTCG", onSelect: () => {} },
                { id: "swift", label: "SwiftUI", onSelect: () => {} },
              ],
            },
          ]}
        />
        <ToneSlider
          value={50}
          onValueChange={() => {}}
          min={0}
          max={100}
          marks={[0, { value: 50, label: "均衡" }, 100]}
          label="模糊强度"
        />
        <ToneTabs
          value="tokens"
          onChange={() => {}}
          items={[
            { value: "tokens", label: "令牌" },
            { value: "blocks", label: "模板" },
          ]}
        />
        <ToneSwitch checked onCheckedChange={() => {}} label="微声学反馈" />
        <ToneCheckbox checked="indeterminate" onCheckedChange={() => {}} label="全选" />
        <ToneRadioGroup
          value="glass"
          onValueChange={() => {}}
          options={[
            { value: "glass", label: "液态玻璃" },
            { value: "solid", label: "实色表面" },
          ]}
        />
        <ToneCollapsible defaultOpen trigger={<span>展开细节</span>}>
          <div>折叠详情内容</div>
        </ToneCollapsible>
        <ToneAccordion
          defaultValue={["a1"]}
          items={[
            { id: "a1", title: "基础规范", content: <div>纯白与深黑</div> },
            { id: "a2", title: "无障碍", content: <div>Base UI 底座</div> },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(html).toContain("更多操作");
    expect(html).toContain("模糊强度");
    expect(html).toContain("均衡");
    expect(html).toContain('role="tablist"');
    expect(html).toContain("令牌");
    expect(html).toContain("模板");
    expect(html).toContain('role="switch"');
    expect(html).toContain('role="checkbox"');
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain("折叠详情内容");
    expect(html).toContain("纯白与深黑");
  });

  it("renders ToneProgressiveBlur and ToneScrollHeader progressiveBlur without crashing", () => {
    const blurHtml = renderToStaticMarkup(
      <ToneProgressiveBlur edge="top" intensity="strong" height={56} />
    );
    expect(blurHtml).toContain('data-tone-progressive-blur="top"');
    expect(blurHtml).toContain('aria-hidden="true"');

    const headerHtml = renderToStaticMarkup(
      <ToneScrollHeader sticky={false} progressiveBlur>
        <span>Tone UI v1.0</span>
      </ToneScrollHeader>
    );
    expect(headerHtml).toContain("tone-scroll-header");
    expect(headerHtml).toContain("Tone UI v1.0");
    expect(headerHtml).toContain('data-scrolled="false"');
    // At scroll top (scrolled=false), header stays flush without progressive blur until scrolled
    expect(headerHtml).toContain("relative");
    expect(headerHtml).not.toContain('data-tone-progressive-blur="top"');
  });

  it("keeps Web Audio micro-acoustics strictly opt-in (default off) and SSR-safe", () => {
    setToneSoundEnabled(false);
    expect(isToneSoundEnabled()).toBe(false);
    expect(triggerToneSound("tick")).toBe(false);
    expect(triggerToneSound("confirm", { force: true })).toBe(false); // Node SSR has no window

    setToneSoundEnabled(true);
    expect(isToneSoundEnabled()).toBe(true);
    expect(triggerToneSound("toggle-on")).toBe(false); // Still SSR-safe without window
    setToneSoundEnabled(false);

    const providerHtml = renderToStaticMarkup(
      <ToneSoundProvider>
        <span>Silent by default</span>
      </ToneSoundProvider>
    );
    expect(providerHtml).toContain("Silent by default");
  });

  it("renders multi-snap ToneSheet, ToneRollingNumber with typographic minus, and ToneOtpInput", () => {
    const sheetHtml = renderWithInlinePortals(
      <ToneSheet
        open
        onClose={() => {}}
        side="bottom"
        title="快捷操作"
        snapPoints={[0.4, 0.85]}
        defaultSnapPoint={0.4}
        scaleBackground
      >
        <div>多停靠点内容</div>
      </ToneSheet>
    );
    expect(sheetHtml).toContain('role="dialog"');
    expect(sheetHtml).toContain("快捷操作");
    expect(sheetHtml).toContain("多停靠点内容");

    const rollHtml = renderToStaticMarkup(
      <ToneRollingNumber value={-1248.5} decimals={1} prefix="$" />
    );
    expect(rollHtml).toContain("tone-tabular");
    expect(rollHtml).toContain("\u2212");

    const otpHtml = renderToStaticMarkup(
      <ToneOtpInput length={6} value="428" onChange={() => {}} ariaLabel="验证码" />
    );
    // Base UI @base-ui/react/otp-field renders 6 slot inputs + 1 hidden validation input
    const otpInputs = otpHtml.match(/<input\b/g) ?? [];
    expect(otpInputs.length).toBe(7);
    expect(otpHtml).toMatch(/inputmode="numeric"/i);
    expect(otpHtml).toMatch(/autocomplete="one-time-code"/i);
    expect(otpHtml).toContain('value="4"');
    expect(otpHtml).toContain('value="2"');
    expect(otpHtml).toContain('value="8"');
  });
});

describe("Tone UI v1.0 Fluid interactions, AI streaming, VirtualDataGrid, and 4 Business Blocks", () => {
  it("renders ToneFluidTray, ToneDynamicPill, and ToneSelectionToolbar cleanly in SSR", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneFluidTray
          open
          viewKey="step-verify"
          placement="inline"
          title="二次验证"
          subtitle="输入 6 位安全码"
          onBack={() => {}}
        >
          <div>验证码步骤主体</div>
        </ToneFluidTray>
        <ToneDynamicPill
          status="loading"
          label="正在同步索引"
          detail="42 / 100"
          position="inline"
          defaultExpanded
          expandedContent={<div>增量构建日志</div>}
        />
        <ToneSelectionToolbar
          actions={[
            { id: "explain", label: "解释" },
            { id: "rewrite", label: "改写" },
          ]}
        >
          <p>可选中的示例段落文本</p>
        </ToneSelectionToolbar>
      </ToneLocaleProvider>
    );

    expect(html).toContain("二次验证");
    expect(html).toContain("验证码步骤主体");
    expect(html).toContain("正在同步索引");
    expect(html).toContain("增量构建日志");
    expect(html).toContain("可选中的示例段落文本");
  });

  it("renders ToneStreamMarkdown (Streamdown) and ToneInlineReview cleanly in SSR", () => {
    const mdHtml = renderToStaticMarkup(
      <ToneStreamMarkdown isAnimating={false}>
        {
          "## 部署检查\n\n使用 `pnpm run build` 验证产物，详见 [ToneNote](https://tonenote.chendahuang.com)。"
        }
      </ToneStreamMarkdown>
    );
    expect(mdHtml).toContain("部署检查");
    expect(mdHtml).toContain("pnpm run build");
    expect(mdHtml).toContain("ToneNote");

    const reviewHtml = renderToStaticMarkup(
      <ToneInlineReview
        original="timeout: 3000"
        proposed="timeout: 1500"
        confidence={0.94}
        source={{ label: "SLA Policy", href: "https://tonenote.chendahuang.com" }}
        rationale="收紧超时阈值以降低尾延迟"
      />
    );
    expect(reviewHtml).toContain("timeout:");
    expect(reviewHtml).toMatch(/<del[^>]*>3000<\/del>/);
    expect(reviewHtml).toMatch(/<ins[^>]*>1500<\/ins>/);
    expect(reviewHtml).toContain("94%");
    expect(reviewHtml).toContain("SLA Policy");

    const boolDiffHtml = renderToStaticMarkup(
      <ToneInlineReview original="enabled: false" proposed="enabled: true" />
    );
    expect(boolDiffHtml).toMatch(/<del[^>]*>false<\/del>/);
    expect(boolDiffHtml).toMatch(/<ins[^>]*>true<\/ins>/);
  });

  it("renders ToneVirtualDataGrid with 2,000+ rows in desktop table mode and forceMobile card mode", () => {
    interface NodeMetricRow extends Record<string, unknown> {
      id: string;
      region: string;
      latencyMs: number;
    }

    const rows: NodeMetricRow[] = Array.from({ length: 2048 }, (_, i) => ({
      id: `node-${i + 1}`,
      region: i % 2 === 0 ? "hkg-edge" : "sin-edge",
      latencyMs: 12 + (i % 45),
    }));

    const cols: ReadonlyArray<ToneVirtualGridColumn<NodeMetricRow>> = [
      { id: "id", header: "节点", accessorKey: "id", size: 140 },
      { id: "region", header: "区域", accessorKey: "region", size: 140 },
      {
        id: "latencyMs",
        header: "延迟",
        accessorKey: "latencyMs",
        align: "right",
        cell: (row) => `${row.latencyMs}ms`,
      },
    ];

    const desktopHtml = renderToStaticMarkup(
      <ToneVirtualDataGrid
        data={rows}
        columns={cols}
        getRowId={(r) => r.id}
        height={360}
        initialPinning={{ left: ["id"] }}
      />
    );
    expect(desktopHtml).toContain("2,048");
    expect(desktopHtml).toContain("节点");
    expect(desktopHtml).toContain("区域");

    const mobileHtml = renderToStaticMarkup(
      <ToneVirtualDataGrid
        data={rows.slice(0, 40)}
        columns={cols}
        getRowId={(r) => r.id}
        height={360}
        forceMobile
      />
    );
    expect(mobileHtml).toContain("40");
  });

  it("renders all 5 production Business Blocks in both zh and en without errors", () => {
    const zhHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneAuthGlassBlock defaultEmail="alex@tonenote.dev" />
        <ToneSettingsWorkspaceBlock contained />
        <ToneAiWorkspaceBlock />
        <ToneAnalyticsDashboardBlock rowCount={200} />
        <ToneEditorialPortalBlock brandName="Tone Open" />
      </ToneLocaleProvider>
    );
    expect(zhHtml).toContain("alex@tonenote.dev");
    expect(zhHtml).toContain("tone-glass");
    expect(zhHtml).toContain("Tone Open");
    expect(zhHtml.length).toBeGreaterThan(2000);

    const enHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneAuthGlassBlock defaultEmail="alex@tonenote.dev" />
        <ToneSettingsWorkspaceBlock contained />
        <ToneAiWorkspaceBlock />
        <ToneAnalyticsDashboardBlock rowCount={200} />
        <ToneEditorialPortalBlock brandName="Tone Open" />
      </ToneLocaleProvider>
    );
    expect(enHtml).toContain("alex@tonenote.dev");
    expect(enHtml).toContain("Tone Open");
    expect(enHtml.length).toBeGreaterThan(2000);
  });

  it("renders Editorial Showcase primitives and ToneBreakdownBar cleanly in SSR", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneEditorialHero
          eyebrow="EDITION 12"
          title="空间工艺设计体系"
          lead="面向品牌站点与社区门户的建筑感排版原语。"
          actions={<ToneButton variant="primary">开始使用</ToneButton>}
        />
        <ToneEditorialSection index={1} eyebrow="INDEX" title="核心架构">
          <ToneIndexedList
            items={[
              { id: "r1", title: "纯白与深黑画布", description: "高对比内容承载面", meta: "v1.0" },
              {
                id: "r2",
                title: "零配置液态玻璃",
                description: "浮层控制专属材质",
                meta: "iOS 26",
              },
            ]}
          />
          <ToneFeatureStage
            items={[
              {
                id: "s1",
                label: "令牌层",
                summary: "单一标准变量体系",
                stage: <div>令牌预览</div>,
              },
              {
                id: "s2",
                label: "原语层",
                summary: "Base UI 无障碍底座",
                stage: <div>原语预览</div>,
              },
            ]}
          />
          <ToneDirectoryHeader
            title="社区目录"
            avatars={[{ name: "沈清音" }, { name: "Alex Chen" }]}
            stats={[{ id: "st1", label: "模块切片", value: 12 }]}
          />
          <ToneDirectoryBar
            chips={[
              { value: "all", label: "全部", count: 12 },
              { value: "editorial", label: "编辑风", count: 9 },
            ]}
            value="all"
            onValueChange={() => {}}
            query=""
            onQueryChange={() => {}}
          />
          <ToneShowcaseCard index="01" title="品牌发布页" description="建筑级比例与留白节奏" />
          <ToneActionTile tone="primary" title="安装切片" description="一键接入 editorial.json" />
          <ToneMarquee
            items={[
              { id: "m1", content: <span>Tokens</span> },
              { id: "m2", content: <span>Editorial</span> },
            ]}
          />
          <ToneBreakdownBar
            title="组件分布"
            segments={[
              { id: "c1", label: "原语", value: 60 },
              { id: "c2", label: "扩展", value: 40 },
            ]}
          />
        </ToneEditorialSection>
      </ToneLocaleProvider>
    );

    expect(html).toContain("空间工艺设计体系");
    expect(html).toContain("纯白与深黑画布");
    expect(html).toContain("令牌预览");
    expect(html).toContain("社区目录");
    expect(html).toContain("品牌发布页");
    expect(html).toContain("安装切片");
    expect(html).toContain("组件分布");
    expect(html).toContain("var(--tone-chart-1)");
  });
});

describe("Tone UI Wave 1 craft, a11y, and uncontrolled form upgrades", () => {
  it("applies architectural solid primary & OKLCH accent buttons, crisp semantic hover on destructive, and semantic tints on Alert & Badge", () => {
    const primaryBtn = renderToStaticMarkup(<ToneButton variant="primary">部署</ToneButton>);
    expect(primaryBtn).toContain('data-tone-variant="primary"');
    expect(primaryBtn).toContain("bg-[var(--tone-primary)]");
    expect(primaryBtn).not.toContain("<canvas");

    const accentBtn = renderToStaticMarkup(<ToneButton variant="accent">主题操作</ToneButton>);
    expect(accentBtn).toContain('data-tone-variant="accent"');
    expect(accentBtn).toContain("var(--tone-accent");
    expect(accentBtn).not.toContain("<canvas");

    const dangerBtn = renderToStaticMarkup(<ToneButton variant="destructive">删除</ToneButton>);
    expect(dangerBtn).not.toContain("hover:opacity-90");

    const alertHtml = renderToStaticMarkup(
      <>
        <ToneAlert tone="info" title="同步提示" dismissible>
          已连接最新节点
        </ToneAlert>
        <ToneAlert tone="success" title="构建完成">
          产物校验通过
        </ToneAlert>
        <ToneAlert tone="warning" title="配额预警">
          接近本月阈值
        </ToneAlert>
        <ToneAlert tone="destructive" title="部署失败">
          请检查日志
        </ToneAlert>
        <ToneAlert tone="ai" title="智能建议">
          建议压缩静态资源
        </ToneAlert>
      </>
    );
    expect(alertHtml).toContain("tone-alert-surface");
    expect(alertHtml).toContain('data-slot="alert"');
    expect(alertHtml).toContain('data-tone="info"');
    expect(alertHtml).toContain('data-tone="success"');
    expect(alertHtml).toContain('data-tone="warning"');
    expect(alertHtml).toContain('data-tone="destructive"');
    expect(alertHtml).toContain('data-tone="ai"');
    // Uncontrolled dismissible button renders even without onDismiss
    expect(alertHtml).toContain('aria-label="关闭提示"');

    const badgeHtml = renderToStaticMarkup(
      <>
        <ToneBadge tone="neutral">Neutral</ToneBadge>
        <ToneBadge tone="info" data-testid="badge-info">
          Info
        </ToneBadge>
        <ToneBadge tone="success">Success</ToneBadge>
        <ToneBadge tone="warning">Warning</ToneBadge>
        <ToneBadge tone="destructive">Destructive</ToneBadge>
        <ToneBadge tone="ai">AI</ToneBadge>
      </>
    );
    expect(badgeHtml).toContain('data-testid="badge-info"');
    expect(badgeHtml).toContain('data-slot="badge"');
    expect(badgeHtml).toContain('data-tone="neutral"');
    expect(badgeHtml).toContain('data-tone="info"');
    expect(badgeHtml).toContain('data-tone="success"');
    expect(badgeHtml).toContain('data-tone="warning"');
    expect(badgeHtml).toContain('data-tone="destructive"');
    expect(badgeHtml).toContain('data-tone="ai"');
    expect(badgeHtml).toContain('data-iconic="true"');
    expect(badgeHtml).toContain("bg-[var(--tone-bg-subtle)]");
    expect(badgeHtml).toContain("text-[var(--tone-warning)]");
    expect(badgeHtml).toContain("text-[var(--tone-danger)]");
  });

  it("fixes Dialog empty body gap, Tabs zero-track pill jitter guard, Slider single-scale, Input clearable+Kbd padding, RadioGroup form attrs, and ToneRevealItem blur removal", () => {
    const emptyDialogHtml = renderWithInlinePortals(
      <ToneDialog
        open
        onClose={() => {}}
        title="确认重置"
        role="alertdialog"
        footer={<ToneButton>确定</ToneButton>}
      >
        {null}
      </ToneDialog>
    );
    expect(emptyDialogHtml).toContain('role="alertdialog"');
    expect(emptyDialogHtml).not.toContain("max-h-[min(75vh,640px)]");

    const tabsHtml = renderToStaticMarkup(
      <ToneTabs
        defaultValue="overview"
        items={[
          { value: "overview", label: "概览" },
          { value: "tokens", label: "令牌" },
        ]}
      />
    );
    expect(tabsHtml).toContain("tone-glass-pill-active");
    expect(tabsHtml).toContain("invisible col-start-1 row-start-1 font-semibold");

    const sliderHtml = renderToStaticMarkup(<ToneSlider defaultValue={60} label="缩放" />);
    expect(sliderHtml).toContain("tone-slider-thumb");
    expect(sliderHtml).not.toContain("data-[dragging]:scale-[1.25]");

    const inputHtml = renderToStaticMarkup(
      <ToneInput defaultValue="search query" clearable endAdornment={<ToneKbd>⌘K</ToneKbd>} />
    );
    expect(inputHtml).toContain("pe-24");
    expect(inputHtml).toContain("⌘K");

    const plainKbdHtml = renderToStaticMarkup(<ToneKbd variant="plain">⌘K</ToneKbd>);
    expect(plainKbdHtml).toContain('data-variant="plain"');
    expect(plainKbdHtml).toContain("border-0");
    expect(plainKbdHtml).toContain("bg-transparent");
    expect(plainKbdHtml).toContain("leading-none");
    expect(plainKbdHtml).toContain("text-[var(--tone-ink-faint)]");
    expect(plainKbdHtml).not.toContain("tone-kbd");

    const radioHtml = renderToStaticMarkup(
      <ToneRadioGroup
        name="plan"
        defaultValue="pro"
        disabled
        error="请选择有效方案"
        options={[
          { value: "free", label: "Free" },
          { value: "pro", label: "Pro" },
        ]}
      />
    );
    expect(radioHtml).toContain('aria-invalid="true"');
    expect(radioHtml).toContain("请选择有效方案");

    const uncontrolledFormHtml = renderToStaticMarkup(
      <>
        <ToneCheckbox defaultChecked label="记住偏好" />
        <ToneSwitch defaultChecked label="自动保存" />
        <ToneSelect
          defaultValue="zh"
          options={[
            { value: "zh", label: "中文" },
            { value: "en", label: "English" },
          ]}
        />
        <ToneTooltipProvider delay={120}>
          <ToneTooltip content="快速保存">
            <ToneButton size="sm">保存</ToneButton>
          </ToneTooltip>
        </ToneTooltipProvider>
        <ToneRevealItem>
          <span>Crisp reveal</span>
        </ToneRevealItem>
      </>
    );
    expect(uncontrolledFormHtml).toContain("记住偏好");
    expect(uncontrolledFormHtml).toContain("自动保存");
    expect(uncontrolledFormHtml).toContain("中文");
    expect(uncontrolledFormHtml).toContain("Crisp reveal");
    expect(uncontrolledFormHtml).not.toContain("blur(4px)");
    expect(TonePrimitiveStatusView).toBe(ToneStatusView);
  });
});

describe("Tone UI 19 new P0 foundation primitives & extracted single-file components", () => {
  it("renders all 19 new P0 Base UI & layout primitives cleanly in SSR (zh & en)", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneForm>
          <ToneFieldset legend="工作区配置" description="管理核心参数" variant="card">
            <ToneLabel htmlFor="ws-name" required>
              工作区名称
            </ToneLabel>
            <ToneInputGroup>
              <ToneInputGroupAddon align="inline-start">
                <ToneInputGroupText>https://</ToneInputGroupText>
              </ToneInputGroupAddon>
              <ToneInput id="ws-name" defaultValue="tone-ui" />
              <ToneInputGroupAddon align="inline-end">
                <ToneInputGroupText>.app</ToneInputGroupText>
              </ToneInputGroupAddon>
            </ToneInputGroup>
            <ToneNumberField label="并发配额" defaultValue={16} min={1} max={128} suffix="req/s" />
            <ToneCheckboxGroup
              label="通知渠道"
              defaultValue={["email"]}
              options={[
                { value: "email", label: "邮件通知", description: "关键告警即时送达" },
                { value: "webhook", label: "Webhook", description: "推送 JSON 事件" },
              ]}
            />
          </ToneFieldset>
        </ToneForm>

        <ToneButtonGroup>
          <ToneButton variant="secondary" size="sm">
            日视图
          </ToneButton>
          <ToneButton variant="secondary" size="sm">
            周视图
          </ToneButton>
        </ToneButtonGroup>

        <ToneToggle defaultPressed>粗体</ToneToggle>
        <ToneToggleGroup
          defaultValue={["left"]}
          items={[
            { value: "left", label: "左对齐" },
            { value: "center", label: "居中" },
          ]}
        />

        <ToneToolbar>
          <ToneToolbarGroup>
            <ToneToolbarButton active>编辑</ToneToolbarButton>
            <ToneToolbarButton>预览</ToneToolbarButton>
          </ToneToolbarGroup>
          <ToneToolbarSeparator />
          <ToneToolbarLink href="#docs">文档</ToneToolbarLink>
        </ToneToolbar>

        <ToneNavigationMenu
          items={[
            {
              id: "products",
              label: "产品",
              links: [{ title: "Tone UI", description: "设计系统原语", href: "#tone" }],
            },
            { id: "pricing", label: "定价", href: "#pricing" },
          ]}
        />

        <ToneMenubar
          menus={[
            {
              id: "file",
              label: "文件",
              items: [{ id: "new", label: "新建", shortcut: "⌘N" }],
            },
          ]}
        />

        <ToneScrollArea className="h-24">
          <div>可滚动内容区域</div>
        </ToneScrollArea>

        <ToneMeter label="存储用量" value={76} max={100} tone="usage" />
        <ToneSpinner size="md" label="同步中" />
        <ToneBanner tone="info" title="版本发布" dismissible>
          Tone UI 现已提供 66 个独立单文件组件。
        </ToneBanner>

        <ToneTable>
          <ToneTableCaption>节点状态表</ToneTableCaption>
          <ToneTableHeader>
            <ToneTableRow>
              <ToneTableHead>区域</ToneTableHead>
              <ToneTableHead>延迟</ToneTableHead>
            </ToneTableRow>
          </ToneTableHeader>
          <ToneTableBody>
            <ToneTableRow>
              <ToneTableCell>hkg-01</ToneTableCell>
              <ToneTableCell>14ms</ToneTableCell>
            </ToneTableRow>
          </ToneTableBody>
          <ToneTableFooter>
            <ToneTableRow>
              <ToneTableCell>总计</ToneTableCell>
              <ToneTableCell>1 节点</ToneTableCell>
            </ToneTableRow>
          </ToneTableFooter>
        </ToneTable>

        <ToneCalendar defaultValue="2026-12-05" />

        <ToneAspectRatio ratio={16 / 9}>
          <div>16:9 媒体画框</div>
        </ToneAspectRatio>

        <ToneDescriptions
          title="实例元信息"
          columns={2}
          items={[
            { label: "区域", value: "ap-east-1", mono: true },
            { label: "版本", value: "v1.0.0", mono: true },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(html).toContain("工作区配置");
    expect(html).toContain("https://");
    expect(html).toContain("并发配额");
    expect(html).toContain("通知渠道");
    expect(html).toContain("日视图");
    expect(html).toContain("粗体");
    expect(html).toContain("左对齐");
    expect(html).toContain("编辑");
    expect(html).toContain("产品");
    expect(html).toContain("文件");
    expect(html).toContain("可滚动内容区域");
    expect(html).toContain("存储用量");
    expect(html).toContain("同步中");
    expect(html).toContain("版本发布");
    expect(html).toContain("节点状态表");
    expect(html).toContain("2026 年 12 月");
    expect(html).toContain("16:9 媒体画框");
    expect(html).toContain("实例元信息");
    expect(html).toContain("ap-east-1");
  });

  it("renders extracted standalone single-file primitives cleanly in SSR", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneBreadcrumb items={[{ label: "首页", href: "/" }, { label: "组件" }]} />
        <ToneSegmentedControl
          value="a"
          onChange={() => {}}
          options={[
            { value: "a", label: "甲" },
            { value: "b", label: "乙" },
          ]}
        />
        <TonePagination page={1} pageCount={5} onPageChange={() => {}} />
        <ToneKpiCard label="活跃节点" value={1280} delta="+12.4%" deltaTone="success" />
        <ToneDatePicker value="2026-12-05" onChange={() => {}} />
        <ToneStepper
          currentIndex={1}
          steps={[
            { id: "s1", label: "安装令牌" },
            { id: "s2", label: "接入组件" },
          ]}
        />
        <ToneTimeline
          items={[{ id: "t1", title: "发布 v1.0", time: "10:00", detail: "全量单文件拆包" }]}
        />
        <ToneFileDropzone files={[]} onAddFiles={() => {}} onRemoveFile={() => {}} />
        <ToneTreeView
          nodes={[
            {
              id: "n1",
              label: "modules",
              kind: "folder",
              children: [{ id: "n2", label: "ui", kind: "folder" }],
            },
          ]}
        />
        <ToneCodeBlock tabs={[{ id: "cli", label: "CLI", code: "npx shadcn@latest add tone" }]} />
        <ToneCopyButton value="hello" label="复制" />
        <ToneHoverCard trigger={<span>预览</span>}>
          <div>卡片详情</div>
        </ToneHoverCard>
        <ToneContextMenu items={[{ id: "copy", label: "复制" }]}>
          <div>右键区域</div>
        </ToneContextMenu>
        <ToneCommandDialog
          open={false}
          onClose={() => {}}
          items={[
            {
              id: "vg",
              group: "数据",
              label: "虚拟数据表",
              hint: "ToneVirtualDataGrid",
              keywords: ["virtual-data-grid", "tanstack", "虚拟表"],
            },
          ]}
        />
        <ToneDrawer open={false} onClose={() => {}} title="抽屉">
          <div>内容</div>
        </ToneDrawer>
        <ToneToaster />
        <ToneTransitionPanel activeKey="p1">
          <div>面板一</div>
        </ToneTransitionPanel>
        <TonePageTransition transitionKey="/guidelines/motion" kind="forward">
          <div>页面转场内容</div>
        </TonePageTransition>
        <ToneAnimatedList>
          <ToneAnimatedItem key="i1">条目一</ToneAnimatedItem>
        </ToneAnimatedList>
      </ToneLocaleProvider>
    );

    expect(html).toContain("组件");
    expect(html).toContain("活跃节点");
    expect(html).toContain("安装令牌");
    expect(html).toContain("发布 v1.0");
    expect(html).toContain("modules");
    expect(html.replace(/<[^>]+>/g, "")).toContain("npx shadcn@latest add tone");
    expect(html).toContain("面板一");
    expect(html).toContain("页面转场内容");
    expect(html).toContain("条目一");
    expect(resolveToneNavDirection("/zh/components", "/zh/components/button")).toBe("forward");
    expect(resolveToneNavDirection("/zh/components/button", "/zh/components")).toBe("back");
    expect(resolveToneNavDirection("/zh/components", "/zh/guidelines")).toBe("sibling");
  });

  it("wires ToneForm errors into ToneField, ToneInput, and ToneTextarea and unifies ToneField exports", () => {
    expect(TonePrimitiveField).toBe(ToneField);

    const formHtml = renderToStaticMarkup(
      <ToneForm errors={{ email: "邮箱格式无效", bio: "简介过短", apiKey: "密钥缺失" }}>
        <TonePrimitiveField name="email" label="工作邮箱" description="接收告警通知" required>
          <ToneInput placeholder="name@tone.dev" />
        </TonePrimitiveField>
        <TonePrimitiveField name="bio">
          <ToneFieldLabel>个人简介</ToneFieldLabel>
          <ToneTextarea />
          <ToneFieldDescription>最多 200 字</ToneFieldDescription>
          <ToneFieldError />
        </TonePrimitiveField>
        <ToneInput name="apiKey" placeholder="sk_..." />
      </ToneForm>
    );

    expect(formHtml).toContain("邮箱格式无效");
    expect(formHtml).toContain("简介过短");
    expect(formHtml).toContain("密钥缺失");
    expect(formHtml).toContain('aria-invalid="true"');
    expect(formHtml).toContain("接收告警通知");
    expect(formHtml).toContain("最多 200 字");
  });

  it("enforces Overlay-Only 3-Primitive Glass contracts (bar/floating/pill-active, opaque inline tray & toolbar, contained ActionSheet) and droplet-safe Switch/Slider", () => {
    const switchHtml = renderToStaticMarkup(<ToneSwitch checked label="液态玻璃" />);
    const thumbMatch = switchHtml.match(/<span[^>]*tone-switch-thumb[^>]*>/)?.[0] ?? "";
    expect(thumbMatch).toBeTruthy();
    expect(thumbMatch).not.toContain("bg-[var(--tone-ink-on-primary)]");

    const sliderHtml = renderToStaticMarkup(<ToneSlider value={40} label="清晰度" />);
    const sliderThumb = sliderHtml.match(/<div[^>]*tone-slider-thumb[^>]*>/)?.[0] ?? "";
    expect(sliderThumb).toBeTruthy();
    expect(sliderThumb).not.toContain("bg-[var(--tone-bg-surface)]");
    expect(sliderThumb).not.toContain("border-[var(--tone-primary)]");

    const contractsHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneMobileHeader title="表参道" />
        <ToneBottomTabBar
          activeId="home"
          onChange={() => {}}
          items={[{ id: "home", label: "首页", icon: <span>H</span> }]}
        />
        <ToneGlass tier="floating" rounded="pill">
          <span>浮层胶囊</span>
        </ToneGlass>
        <ToneFluidTray open placement="inline" viewKey="v1" title="托盘">
          <div>内容</div>
        </ToneFluidTray>
        <ToneDynamicPill status="idle" label="播放中" />
        <ToneSelectionToolbar actions={[{ id: "copy", label: "复制" }]}>
          <p>可选文本</p>
        </ToneSelectionToolbar>
        <ToneActionSheet
          open
          contained
          onClose={() => {}}
          title="分享选项"
          actions={[{ id: "a1", label: "复制链接", onSelect: () => {} }]}
        />
        <ToneToolbar>
          <ToneToolbarButton>加粗</ToneToolbarButton>
        </ToneToolbar>
        <ToneSegmentedControl
          value="a"
          onChange={() => {}}
          options={[
            { value: "a", label: "视图 A" },
            { value: "b", label: "视图 B" },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(contractsHtml).toContain('data-tone-glass-edge="bar"');
    expect(contractsHtml).toContain("tone-glass-bar");
    expect(contractsHtml).toContain("tone-glass-floating");
    expect(contractsHtml).toContain("tone-glass-pill-active");
    expect(contractsHtml).toContain('data-tone-glass-host=""');
    expect(contractsHtml).toContain("tone-card");
    expect(contractsHtml).toContain("分享选项");
    expect(contractsHtml).toContain("absolute inset-0");
    expect(contractsHtml).not.toContain("tone-glass-vessel");
    expect(contractsHtml).not.toContain("tone-glass-lens");
  });

  it("renders upgraded P0/P1 primitives (Calendar roving tabindex, CodeBlock highlight, Pagination numbers, Stepper vertical, Table sort, KpiCard sparkline)", () => {
    const calHtml = renderToStaticMarkup(
      <ToneCalendar defaultValue="2026-12-05" weekStartsOn={1} locale="zh" />
    );
    const tabStopZeroCount = (calHtml.match(/tabindex="0"/g) ?? []).length;
    expect(tabStopZeroCount).toBe(1);

    const rangeCalHtml = renderToStaticMarkup(
      <ToneCalendar
        mode="range"
        defaultRangeValue={{ from: "2026-12-05", to: "2026-12-10" }}
        locale="en"
      />
    );
    expect(rangeCalHtml).toContain("2026-12-05 → 2026-12-10");

    const p1Html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneNumberField label="透明度" defaultValue={36} scrub />
        <ToneCodeBlock
          code={'const x = "hello";\n<ToneButton variant="secondary">Go</ToneButton>'}
          language="tsx"
          highlightLines={[2]}
        />
        <TonePagination page={5} pageCount={12} onPageChange={() => {}} />
        <ToneAccordion
          value={["a1"]}
          onValueChange={() => {}}
          items={[
            { id: "a1", title: "第一项", content: "正文" },
            { id: "a2", title: "禁用项", content: "不可展开", disabled: true },
          ]}
        />
        <ToneBreadcrumb
          maxItems={3}
          items={[
            { label: "首页", href: "/" },
            { label: "系统", href: "/sys" },
            { label: "光学", href: "/sys/optics" },
            { label: "折射" },
          ]}
        />
        <ToneStepper
          orientation="vertical"
          currentIndex={1}
          steps={[
            { id: "s1", label: "校准", status: "done" },
            { id: "s2", label: "构建", status: "error", description: "检查参数" },
          ]}
        />
        <ToneTimeline
          items={[
            {
              id: "tl1",
              title: "上线完成",
              time: "22:00",
              tone: "success",
              icon: <span>✓</span>,
              badge: <ToneBadge tone="success">v1.0</ToneBadge>,
            },
          ]}
        />
        <ToneKpiCard
          label="边缘 P99"
          value={14.2}
          suffix="ms"
          delta="-18%"
          deltaTone="success"
          comparison="较上周"
          sparkline={[22, 19, 17, 16, 14.2]}
        />
        <ToneTable density="compact" stickyHeader>
          <ToneTableHeader>
            <ToneTableRow>
              <ToneTableHead sortable sortDirection="asc" onSort={() => {}}>
                延迟
              </ToneTableHead>
            </ToneTableRow>
          </ToneTableHeader>
          <ToneTableBody>
            <ToneTableRow>
              <ToneTableCell>14ms</ToneTableCell>
            </ToneTableRow>
          </ToneTableBody>
        </ToneTable>
        <ToneScrollArea fadeEdges>
          <div>滚动区</div>
        </ToneScrollArea>
        <ToneDropdownMenu
          trigger={<ToneButton size="sm">视图</ToneButton>}
          items={[
            { type: "checkbox", id: "grid", label: "网格线", checked: true },
            {
              type: "radio-group",
              id: "theme",
              label: "密度",
              value: "compact",
              options: [
                { value: "compact", label: "紧凑" },
                { value: "comfortable", label: "舒适" },
              ],
            },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(p1Html).toContain("cursor-ew-resize");
    expect(p1Html).toContain("var(--tone-ai-ink)");
    expect(p1Html).toContain("var(--tone-success-ink)");
    expect(p1Html).toContain('aria-current="page"');
    expect(p1Html).toContain('aria-label="5 / 12"');
    expect(p1Html).toContain("检查参数");
    expect(p1Html).not.toContain("ring-[var(--tone-bg-surface)]");
    expect(p1Html).toContain("较上周");
    expect(p1Html).toContain("kpi-sp-");
    expect(p1Html).toContain('aria-sort="ascending"');
    expect(p1Html).toContain("tone-scroll-viewport-fade");
  });

  it("enforces single-aesthetic design system kernel contracts (zero-track tabs/segments, accent Switch/Slider, single-skin Archival Badge, canonical .tone-card, unified control scale)", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneTabs
          value="a"
          items={[
            { value: "a", label: "概览" },
            { value: "b", label: "代码" },
          ]}
        />
        <ToneSegmentedControl
          value="x"
          onChange={() => {}}
          options={[
            { value: "x", label: "列表" },
            { value: "y", label: "看板" },
          ]}
        />
        <ToneToggleGroup
          defaultValue={["b"]}
          items={[
            { value: "b", label: "粗体" },
            { value: "i", label: "斜体" },
          ]}
        />
        <ToneToggle size="icon-sm" ariaLabel="对齐">
          A
        </ToneToggle>
        <ToneButton size="icon-sm" variant="secondary" aria-label="小图标">
          +
        </ToneButton>
        <ToneSwitch checked tone="accent" label="信号蓝开关" />
        <ToneSwitch checked={false} label="未选开关" />
        <ToneSlider value={64} tone="accent" label="雾度" />
        <ToneBadge tone="warning">警告</ToneBadge>
        <ToneBadge tone="accent">强调</ToneBadge>
        <ToneBadge tone="neutral">中性</ToneBadge>
        <ToneCard variant="subtle" className="rounded-[var(--tone-radius-md)]">
          可覆写卡片
        </ToneCard>
        <ToneSeparator label="或者" />
        <ToneSkeleton variant="text" lines={2} />
        <ToneSkeleton variant="circle" />
        <ToneKbd>⌘K</ToneKbd>
        <ToneTagInput value={["React"]} onChange={() => {}} error="至少 2 个标签" disabled />
        <ToneAccordion items={[{ id: "f1", title: "常见问题", content: "答案" }]} />
      </ToneLocaleProvider>
    );

    // Zero-track liquid glass switchers + zero WebGL canvas
    expect(html).not.toContain("<canvas");
    expect(html).toContain("tone-glass-pill-active");
    expect(html).toContain("rounded-[var(--tone-radius-pill)]");
    // Unified control height scale
    expect(html).toContain("h-[var(--tone-control-h-sm)]");
    // Accent Switch & Slider + crisp switch off track
    expect(html).toContain('data-tone="accent"');
    expect(html).toContain("tone-switch-thumb");
    expect(html).toContain("tone-slider-thumb");
    // Badge unified to single-skin chromeless iconic semantic badges + monochrome warm-sand neutral chip
    expect(html).toContain('data-slot="badge"');
    expect(html).toContain('data-iconic="true"');
    expect(html).toContain("rounded-[var(--tone-radius-sm)]");
    expect(html).toContain("text-[var(--tone-warning)]");
    expect(html).toContain("bg-[var(--tone-bg-subtle)]");
    expect(html).not.toContain("background-color:var(--tone-warning)");
    // Card uses canonical .tone-card / .tone-card-subtle with data-slot="card"
    expect(html).toContain('data-slot="card"');
    expect(html).toContain("tone-card-subtle");
    expect(html).not.toContain("background-color:var(--tone-bg-card)");
    // Separator label, Skeleton presets, TagInput .tone-field-surface error/disabled, Accordion flush hover
    expect(html).toContain("或者");
    expect(html).toContain("w-3/4");
    expect(html).toContain("至少 2 个标签");
    expect(html).toContain("tone-field-surface");
    expect(html).toContain('data-invalid="true"');
    expect(html).toContain("hover:bg-[var(--tone-bg-hover)]");
  });

  it("renders all 12 new L1 UI primitives, Wave 1 percentage fixes, and 5 new L4 business blocks via SSR", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneSplitButton
          items={[{ id: "draft", label: "存为草稿", onSelect: () => {} }]}
          onPrimaryClick={() => {}}
        >
          发布变更
        </ToneSplitButton>
        <ToneInlineEdit defaultValue="核心项目标题" />
        <ToneTimePicker defaultValue="09:30" />
        <ToneDateTimePicker defaultValue="2026-12-06T09:30" />
        <ToneProgressRing value={72} showValue />
        <ToneTreeSelect
          nodes={[{ value: "eng", label: "工程", children: [{ value: "fe", label: "前端" }] }]}
        />
        <ToneCascader
          options={[{ value: "cn", label: "中国", children: [{ value: "sh", label: "上海" }] }]}
        />
        <ToneLightbox
          open={false}
          onClose={() => {}}
          items={[{ src: "/og-image.png", alt: "Preview" }]}
        />
        <ToneImageCompare beforeSrc="/a.png" afterSrc="/b.png" />
        <ToneMentionInput defaultValue="指派给 @lin" />
        <ToneColorPicker defaultValue="#0b7fff" />
        <ToneCallout tone="success" title="提示">
          使用语义令牌
        </ToneCallout>
        <ToneToc items={[{ id: "intro", title: "概述", level: 2 }]} />
        <ToneRating defaultValue={4.5} allowHalf />
        <ToneCarousel>
          <ToneCarouselSlide>第一帧</ToneCarouselSlide>
        </ToneCarousel>
        <ToneModelSwitcher
          value="claude-sonnet"
          onValueChange={() => {}}
          models={[{ value: "claude-sonnet", label: "Claude Sonnet", provider: "Anthropic" }]}
        />
        <ToneTokenMeter usedTokens={28_400} maxTokens={128_000} cacheHitRate={0.86} />
        <ToneCitationChip
          source={{
            id: "s1",
            index: 1,
            title: "Bench Spec",
            domain: "docs.tone.dev",
            excerpt: "Zero drift",
            confidence: 0.98,
          }}
        />
        <ToneAgentStudioBlock />
        <ToneIssueWorkspaceBlock />
        <ToneBillingTeamBlock />
        <ToneOnboardingWizardBlock />
        <ToneKnowledgeDocsBlock />
      </ToneLocaleProvider>
    );

    expect(html).toContain("发布变更");
    expect(html).toContain("核心项目标题");
    expect(html).toContain("72%");
    expect(html).toContain("使用语义令牌");
    expect(html).toContain("Claude Sonnet");
    // Wave 1 percentage normalization: 0.86 -> 86%, 0.98 -> 98% (never 0.86% / 0.98%)
    expect(html).toContain("86%");
    expect(html).not.toContain("0.86%");
    expect(html).not.toContain("0.98%");
  });

  it("renders spatial instrument primitives (ToneArcSlider, TonePresetTileGroup, ToneSpatialStage/Pin, vertical ToneSlider, split ToneNumberField, pill ToneSegmentedControl, subtle/lg ToneCard, hero ToneKpiCard, ToneMobileHeader)", () => {
    const html = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneMobileHeader
          sticky={false}
          title="Tone / 客厅"
          onTitleClick={() => {}}
          right={<span>自动</span>}
        />
        <ToneSlider
          orientation="vertical"
          trackGradient="kelvin"
          value={3800}
          min={2700}
          max={6000}
          label="色温"
          showValue
          formatValue={(v) => `${v}K`}
          aria-label="色温调节"
        />
        <ToneArcSlider
          value={72}
          min={0}
          max={100}
          tone="warm"
          ticks={21}
          formatValue={(v) => `${v}%`}
          aria-label="吊灯亮度"
        />
        <ToneNumberField
          layout="split"
          size="sm"
          value={22}
          min={18}
          max={28}
          step={0.5}
          suffix="°"
          aria-label="目标温度"
        />
        <ToneSegmentedControl
          value="morning"
          onChange={() => {}}
          fullWidth
          options={[
            { value: "morning", label: "晨光" },
            { value: "dusk", label: "暮色" },
          ]}
        />
        <TonePresetTileGroup
          value="morning"
          onValueChange={() => {}}
          columns={4}
          tone="warm"
          options={[
            { value: "morning", label: "晨光", icon: <span>S</span> },
            { value: "focus", label: "专注", icon: <span>F</span> },
          ]}
        />
        <TonePresetTile icon={<span>L</span>} label="休憩" active />
        <ToneCard variant="subtle" radius="lg">
          柔光同心卡组
        </ToneCard>
        <ToneKpiCard
          label="室内温度"
          value={22.5}
          suffix="°"
          appearance="hero"
          animateNumber={false}
        />
        <ToneSpatialStage frameMarks ambient="warm" ambientIntensity={0.75}>
          <ToneSpatialPin x="50%" y="12%">
            卷帘 65%
          </ToneSpatialPin>
          <ToneSpatialPin x="80%" y="85%" icon={null}>
            22.5°
          </ToneSpatialPin>
        </ToneSpatialStage>
      </ToneLocaleProvider>
    );

    expect(html).toContain("Tone / 客厅");
    expect(html).toContain("3800K");
    expect(html).toContain('role="slider"');
    expect(html).toContain('aria-valuetext="72%"');
    expect(html).not.toContain("drop-shadow(0 0 ");
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain("rounded-[var(--tone-radius-pill)]");
    expect(html).toContain("晨光");
    expect(html).toContain("柔光同心卡组");
    expect(html).toContain("tone-card-subtle");
    expect(html).toContain("rounded-[var(--tone-radius-lg)]");
    expect(html).toContain("tone-telemetry-num");
    expect(html).toContain("tone-stage-frame");
    expect(html).toContain("卷帘 65%");
    expect(html).toContain("22.5°");
  });

  it("enforces Overlay-Only Pure CSS Glass & Architectural Neutral Studio contracts (2 overlay tiers, opaque default/subtle cards, tactile spring controls, zero WebGL canvas, solid a11y opt-out)", () => {
    // 1. ToneGlass exposes strictly 2 overlay-only tiers (floating + bar) with zero WebGL canvas overhead
    const defaultGlassHtml = renderToStaticMarkup(
      <ToneGlass>
        <span>Default Glass</span>
      </ToneGlass>
    );
    expect(defaultGlassHtml).toContain('data-tone-glass-surface="true"');
    expect(defaultGlassHtml).toContain("tone-glass-floating");
    expect(defaultGlassHtml).not.toContain("tone-glass-vessel");
    expect(defaultGlassHtml).not.toContain("<canvas");

    const tiersHtml = renderToStaticMarkup(
      <>
        <ToneGlass tier="bar">Bar</ToneGlass>
        <ToneGlass tier="floating">Floating</ToneGlass>
      </>
    );
    expect(tiersHtml).toContain("tone-glass-bar");
    expect(tiersHtml).toContain('data-tone-glass-edge="bar"');
    expect(tiersHtml).toContain("tone-glass-floating");
    expect(tiersHtml).not.toContain("tone-glass-substrate");
    expect(tiersHtml).not.toContain("tone-glass-vessel");
    expect(tiersHtml).not.toContain("tone-glass-lens");

    // 2. Default ToneCard is razor-clean architectural neutral .tone-card (zero layout glass spam), and
    //    interactive controls inside it use pure CSS + tactile springs (zero WebGL canvas)
    const insideCardHtml = renderToStaticMarkup(
      <ToneCard>
        <ToneSwitch defaultChecked label="触感弹簧" />
        <ToneSlider defaultValue={55} label="通透度" />
        <ToneSegmentedControl
          value="glass"
          onChange={() => {}}
          options={[
            { value: "glass", label: "晶透" },
            { value: "frost", label: "柔雾" },
          ]}
        />
        <ToneButton variant="secondary">次级按钮</ToneButton>
      </ToneCard>
    );
    expect(insideCardHtml).toContain('data-slot="card"');
    expect(insideCardHtml).toContain("tone-card");
    expect(insideCardHtml).not.toContain("tone-glass-vessel");
    expect(insideCardHtml).toContain("tone-switch-thumb");
    expect(insideCardHtml).toContain("tone-slider-thumb");
    expect(insideCardHtml).not.toContain("<canvas");

    // 3. Subtle ToneCard uses borderless recessed .tone-card-subtle without layout glass
    const subtleCardHtml = renderToStaticMarkup(
      <ToneCard variant="subtle">
        <span>Weather 22°</span>
      </ToneCard>
    );
    expect(subtleCardHtml).toContain('data-slot="card"');
    expect(subtleCardHtml).toContain("tone-card-subtle");
    expect(subtleCardHtml).not.toContain("tone-glass-");
    expect(subtleCardHtml).not.toContain("<canvas");

    // 4. Clean Dialog & Hero Slide-to-Confirm with zero WebGL canvas
    const dialogHtml = renderWithInlinePortals(
      <ToneDialog open onClose={() => {}} title="Rename Board">
        <div>Form</div>
      </ToneDialog>
    );
    expect(dialogHtml).toContain('role="dialog"');
    expect(dialogHtml).toContain("Rename Board");
    expect(dialogHtml).not.toContain("<canvas");

    const heroSlideHtml = renderToStaticMarkup(
      <ToneSlideToConfirm size="hero" label="Slide to explore" onConfirm={() => {}} />
    );
    expect(heroSlideHtml).toContain("Slide to explore");
    expect(heroSlideHtml).toContain('data-tone-slide-size="hero"');
    expect(heroSlideHtml).toContain("data-tone-slide-thumb");
    expect(heroSlideHtml).toContain("touch-none");
    expect(heroSlideHtml).toContain("translate3d(0px, 0, 0)");
    expect(heroSlideHtml).not.toContain("translate3d(calc(0 * (100%");
    expect(heroSlideHtml).not.toContain("<canvas");

    // 5. Explicit accessibility solid opt-out stays intact
    const solidOptOutHtml = renderToStaticMarkup(
      <div data-tone-surface="solid">
        <ToneGlass data-tone-surface="solid">Solid A11y</ToneGlass>
      </div>
    );
    expect(solidOptOutHtml).toContain('data-tone-surface="solid"');
  });

  it("enforces zero-WebGL pure CSS overlay glass and opaque non-overlay primitives across core controls", () => {
    // 1. Pure CSS ToneCheckbox (Base UI semantics, zero canvas overhead)
    const checkboxHtml = renderToStaticMarkup(<ToneCheckbox checked label="开启排印守卫" />);
    expect(checkboxHtml).toContain('role="checkbox"');
    expect(checkboxHtml).not.toContain("<canvas");
    expect(checkboxHtml).toContain("开启排印守卫");

    // 2. ToneButtonGroup with tactile buttons (zero canvas overhead, opaque host)
    const btnGroupHtml = renderToStaticMarkup(
      <ToneButtonGroup attached>
        <ToneButton variant="secondary">归档</ToneButton>
        <ToneButton variant="accent">发布</ToneButton>
      </ToneButtonGroup>
    );
    expect(btnGroupHtml).toContain("归档");
    expect(btnGroupHtml).toContain("发布");
    expect(btnGroupHtml).not.toContain("tone-glass-lens");
    expect(btnGroupHtml).not.toContain("<canvas");

    // 3. Sculptural ToneDialog with pure CSS refined glass (.tone-glass-floating)
    const dialogHtml = renderWithInlinePortals(
      <ToneDialog
        open
        onClose={() => {}}
        title="重命名看板"
        footer={
          <>
            <ToneDialogAction onClick={() => {}}>取消</ToneDialogAction>
            <ToneDialogAction tone="primary" onClick={() => {}}>
              保存
            </ToneDialogAction>
          </>
        }
      >
        <ToneInput placeholder="输入看板名称" />
      </ToneDialog>
    );
    expect(dialogHtml).toContain("tone-glass-floating");
    expect(dialogHtml).toContain("tone-field-surface");
    expect(dialogHtml).not.toContain("<canvas");

    // 4. Pure CSS ToneCommandDialog (⌘K)
    const cmdkHtml = renderWithInlinePortals(
      <ToneCommandDialog
        open
        onClose={() => {}}
        items={[{ id: "c1", label: "切换主题", group: "系统", onSelect: () => {} }]}
      />
    );
    expect(cmdkHtml).toContain("tone-glass-floating");
    expect(cmdkHtml).not.toContain("<canvas");

    // 5. Pure CSS tactile ToneSlider
    const sliderHtml = renderToStaticMarkup(
      <ToneSlider value={62} onValueChange={() => {}} label="亮度" />
    );
    expect(sliderHtml).toContain("亮度");
    expect(sliderHtml).not.toContain("<canvas");

    // 6. Non-overlay Input, Select, Badge, and Accordion stay strictly opaque (zero layout glass, zero WebGL)
    const opaquePrimitivesHtml = renderToStaticMarkup(
      <>
        <ToneInput defaultValue="精工输入框" clearable />
        <ToneSelect
          defaultValue="zh"
          options={[
            { value: "zh", label: "中文" },
            { value: "en", label: "English" },
          ]}
        />
        <ToneBadge tone="neutral">精工徽章</ToneBadge>
        <ToneAccordion
          defaultValue={["g1"]}
          items={[{ id: "g1", title: "精工手风琴", content: "内容" }]}
        />
      </>
    );
    expect(opaquePrimitivesHtml).toContain("精工输入框");
    expect(opaquePrimitivesHtml).toContain("精工徽章");
    expect(opaquePrimitivesHtml).toContain("精工手风琴");
    expect(opaquePrimitivesHtml).toContain("tone-field-surface");
    expect(opaquePrimitivesHtml).not.toContain("tone-glass-");
    expect(opaquePrimitivesHtml).not.toContain("<canvas");
  });

  it("enforces Button three-brother parity (ToneButton, ToneSplitButton, ToneStatefulButton) and scopes glass glint strictly to interactive ToneGlass", () => {
    const items = [{ id: "draft", label: "存为草稿", onSelect: () => {} }];
    const primarySplitHtml = renderToStaticMarkup(
      <ToneSplitButton variant="primary" items={items}>
        立即发布
      </ToneSplitButton>
    );
    const secondaryBtnHtml = renderToStaticMarkup(
      <ToneButton variant="secondary">立即发布</ToneButton>
    );
    const secondarySplitHtml = renderToStaticMarkup(
      <ToneSplitButton variant="secondary" items={items}>
        立即发布
      </ToneSplitButton>
    );
    const secondaryStatefulHtml = renderToStaticMarkup(
      <ToneStatefulButton variant="secondary" idleLabel="保存" />
    );
    const interactiveGlassHtml = renderToStaticMarkup(
      <ToneGlass tier="floating" interactive>
        <span>浮层交互</span>
      </ToneGlass>
    );

    expect(primarySplitHtml).not.toContain("tone-glass-interactive");
    expect(primarySplitHtml).toContain("tone-bevel-cta");
    for (const html of [secondaryBtnHtml, secondarySplitHtml, secondaryStatefulHtml]) {
      expect(html).toContain("bg-[var(--tone-bg-surface)]");
      expect(html).toContain("border-[var(--tone-border-strong)]");
      expect(html).toContain("shadow-[var(--tone-shadow-xs)]");
      expect(html).not.toContain("tone-glass-interactive");
      expect(html).not.toContain("tone-glass-lens");
    }
    expect(interactiveGlassHtml).toContain("tone-glass-interactive");
    expect(interactiveGlassHtml).toContain("tone-glass-floating");
  });

  it("auto-assigns distinct ToneFileIcon file icons in ToneTreeView and supports renderIcon override", () => {
    const tsxHtml = renderToStaticMarkup(
      <ToneTreeView nodes={[{ id: "btn", label: "button.tsx", kind: "file" }]} />
    );
    const cssHtml = renderToStaticMarkup(
      <ToneTreeView nodes={[{ id: "css", label: "tone-tokens.css", kind: "file" }]} />
    );
    expect(tsxHtml).toContain("<svg");
    expect(cssHtml).toContain("<svg");
    // Distinct language icons should produce different SVG markup for .tsx vs .css
    expect(tsxHtml.replace(/button\.tsx/g, "")).not.toBe(cssHtml.replace(/tone-tokens\.css/g, ""));

    const customHtml = renderToStaticMarkup(
      <ToneTreeView
        nodes={[
          { id: "a", label: "custom.ts", kind: "file" },
          { id: "b", label: "override.ts", kind: "file", icon: <span data-node-icon="1">N</span> },
        ]}
        renderIcon={(node) => <span data-render-icon={node.id}>R</span>}
      />
    );
    expect(customHtml).toContain('data-render-icon="a"');
    expect(customHtml).toContain('data-node-icon="1"');
    expect(customHtml).not.toContain('data-render-icon="b"');
  });
});

describe("Tone UI zero-coverage slices: bilingual rendering & architectural contracts", () => {
  it("renders TonePopover, ToneProgress, ToneEmptyState, ToneMotionRoot, and ToneMark cleanly in zh and en", () => {
    const renderCore = (locale: "zh" | "en") =>
      renderToStaticMarkup(
        <ToneLocaleProvider locale={locale}>
          <ToneMotionRoot>
            <ToneMark variant="surface" />
            <ToneMark variant="mono" />
            <ToneSealDot tone="success" />
            <ToneSealDot tone="destructive" />
            <ToneSealDot tone="ai" />
            <TonePopover
              trigger={
                <ToneButton variant="secondary">
                  {locale === "zh" ? "打开浮窗" : "Open Popover"}
                </ToneButton>
              }
              title={locale === "zh" ? "快速筛选" : "Quick Filter"}
              showClose
            >
              <TonePopoverHeader>{locale === "zh" ? "标题" : "Heading"}</TonePopoverHeader>
              <TonePopoverBody>{locale === "zh" ? "浮窗正文" : "Popover body"}</TonePopoverBody>
              <TonePopoverFooter>{locale === "zh" ? "底部" : "Footer"}</TonePopoverFooter>
            </TonePopover>
            <ToneProgress value={64} showValue tone="accent" />
            <ToneProgress indeterminate size="md" />
            <ToneEmptyState
              illustration="search"
              title={locale === "zh" ? "没有找到匹配项" : "No matches found"}
              description={locale === "zh" ? "请尝试更简短的关键词" : "Try a shorter search term"}
              action={<ToneButton size="sm">{locale === "zh" ? "重置" : "Reset"}</ToneButton>}
            />
            <ToneEmptyState
              compact
              icon={<span data-custom-empty-icon="1">!</span>}
              title={locale === "zh" ? "自定义图标态" : "Custom icon state"}
            />
          </ToneMotionRoot>
        </ToneLocaleProvider>
      );

    const zhHtml = renderCore("zh");
    const enHtml = renderCore("en");

    // ToneMark semantic token variants (surface + mono; zero hardcoded hex, zero invisible solid dot)
    expect(zhHtml).toContain('viewBox="0 0 32 32"');
    expect(zhHtml).toContain("var(--tone-bg-surface)");
    expect(zhHtml).toContain("var(--tone-primary)");
    expect(zhHtml).toContain("var(--tone-accent)");
    expect(zhHtml).toContain("var(--tone-ink-on-primary)");
    expect(zhHtml).toContain("var(--tone-success)");
    expect(zhHtml).toContain("var(--tone-danger)");
    expect(zhHtml).toContain("var(--tone-ai)");
    // EmptyState uses canonical borderless .tone-empty-well (zero dashed border)
    expect(zhHtml).toContain("tone-empty-well");
    expect(zhHtml).not.toContain("border-dashed");

    // TonePopover trigger ARIA contract
    expect(zhHtml).toContain("打开浮窗");
    expect(enHtml).toContain("Open Popover");
    expect(zhHtml).toContain('aria-haspopup="dialog"');

    // ToneProgress determinate + indeterminate + bilingual fallback aria-label
    expect(zhHtml).toContain('role="progressbar"');
    expect(zhHtml).toContain('aria-valuenow="64"');
    expect(zhHtml).toContain('aria-label="进度"');
    expect(enHtml).toContain('aria-label="Progress"');
    expect(zhHtml).toContain('data-indeterminate="true"');
    expect(zhHtml).toContain("64");

    // ToneEmptyState monochrome illustration + custom icon
    expect(zhHtml).toContain("没有找到匹配项");
    expect(enHtml).toContain("No matches found");
    expect(enHtml).toContain('data-custom-empty-icon="1"');
  });

  it("renders ToneAppShell with Spatial View Transition anchor classes (.tone-vt-persist-header, .tone-vt-persist-sidebar, .tone-vt-main) and bilingual landmarks", () => {
    const renderShell = (locale: "zh" | "en", contained = false) =>
      renderToStaticMarkup(
        <ToneLocaleProvider locale={locale}>
          <ToneAppShell
            contained={contained}
            mainId="workspace-main"
            sidebar={<div>{locale === "zh" ? "侧边导航" : "Sidebar Nav"}</div>}
            sidebarHeader={<div>Tone UI</div>}
            sidebarFooter={<div>v1.0</div>}
            header={<div>{locale === "zh" ? "顶栏标题" : "Top Bar"}</div>}
            inspector={<div>{locale === "zh" ? "属性检查" : "Inspector Body"}</div>}
            inspectorTitle={locale === "zh" ? "属性面板" : "Properties"}
            onInspectorClose={() => {}}
          >
            <p>{locale === "zh" ? "主内容区" : "Main Content"}</p>
          </ToneAppShell>
        </ToneLocaleProvider>
      );

    const zhDesktop = renderShell("zh", false);
    const enDesktop = renderShell("en", false);
    const containedHtml = renderShell("en", true);

    // Spatial View Transition classes active by default when !contained
    expect(zhDesktop).toContain("tone-vt-persist-header");
    expect(zhDesktop).toContain("tone-vt-persist-sidebar");
    expect(zhDesktop).toContain("tone-vt-main");
    expect(zhDesktop).toContain('href="#workspace-main"');
    expect(zhDesktop).toContain('id="workspace-main"');
    expect(zhDesktop).toContain("跳至主内容");
    expect(zhDesktop).toContain('aria-label="关闭检查器"');

    expect(enDesktop).toContain("tone-vt-persist-header");
    expect(enDesktop).toContain("tone-vt-persist-sidebar");
    expect(enDesktop).toContain("tone-vt-main");
    expect(enDesktop).toContain("Skip to main content");
    expect(enDesktop).toContain('aria-label="Close inspector"');
    expect(enDesktop).not.toMatch(/[\u4e00-\u9fff]/);

    // Contained shells disable viewTransition anchors by default
    expect(containedHtml).not.toContain("tone-vt-persist-header");
    expect(containedHtml).not.toContain("tone-vt-persist-sidebar");
    expect(containedHtml).not.toContain("tone-vt-main");
  });

  it("renders ToneSplitPane and SSR-safe ToneDateRangePicker cleanly in zh and en", () => {
    const renderPatterns = (locale: "zh" | "en") =>
      renderToStaticMarkup(
        <ToneLocaleProvider locale={locale}>
          <ToneSplitPane
            collapsible
            first={<div>{locale === "zh" ? "左栏" : "Left Pane"}</div>}
            second={<div>{locale === "zh" ? "主栏" : "Center Pane"}</div>}
            third={<div>{locale === "zh" ? "右栏" : "Right Pane"}</div>}
            firstLabel={locale === "zh" ? "导航" : "Nav"}
            thirdLabel={locale === "zh" ? "属性" : "Inspector"}
          />
          <ToneDateRangePicker />
          <ToneDateRangePicker
            defaultValue={{ from: "2026-12-01", to: "2026-12-07" }}
            referenceDate="2026-12-07"
          />
        </ToneLocaleProvider>
      );

    const zhHtml = renderPatterns("zh");
    const enHtml = renderPatterns("en");

    expect(zhHtml).toContain('role="separator"');
    expect(zhHtml).toContain('aria-orientation="vertical"');
    expect(zhHtml).toContain("折叠右侧面板");
    expect(zhHtml).toContain("选择日期区间");
    expect(zhHtml).toContain("2026-12-01");
    expect(zhHtml).toContain("2026-12-07");

    expect(enHtml).toContain('role="separator"');
    expect(enHtml).toContain("Collapse trailing pane");
    expect(enHtml).toContain("Pick date range");
    expect(enHtml).toContain("2026-12-01");
    expect(enHtml).not.toMatch(/[\u4e00-\u9fff]/);
  });

  it("renders ToneLineAreaChart (single point, stacked, empty) and ToneMatrixHeatmap (populated & empty) in zh and en", () => {
    const zhCharts = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneLineAreaChart labels={[]} series={[]} />
        <ToneLineAreaChart
          labels={["单日"]}
          series={[{ id: "s1", label: "请求量", data: [128] }]}
        />
        <ToneLineAreaChart
          labels={["1月", "2月", "3月"]}
          stacked
          referenceLines={[{ value: 50, label: "基线" }]}
          thresholdBands={[{ from: 20, to: 60, label: "目标带" }]}
          series={[
            { id: "a", label: "核心", data: [20, 35, 45] },
            { id: "b", label: "边缘", data: [15, 25, 30] },
          ]}
        />
        <ToneMatrixHeatmap xLabels={[]} yLabels={[]} cells={[]} />
        <ToneMatrixHeatmap
          xLabels={["周一", "周二"]}
          yLabels={["上午", "下午"]}
          unitLabel="ms"
          cells={[
            { x: 0, y: 0, value: 12 },
            { x: 1, y: 0, value: 28 },
            { x: 0, y: 1, value: 18 },
            { x: 1, y: 1, value: 44 },
          ]}
        />
      </ToneLocaleProvider>
    );

    const enCharts = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneLineAreaChart labels={[]} series={[]} />
        <ToneMatrixHeatmap xLabels={[]} yLabels={[]} cells={[]} />
        <ToneMatrixHeatmap
          xLabels={["Mon", "Tue"]}
          yLabels={["AM", "PM"]}
          unitLabel="ms"
          cells={[
            { x: 0, y: 0, value: 12 },
            { x: 1, y: 1, value: 44 },
          ]}
        />
      </ToneLocaleProvider>
    );

    expect(zhCharts).toContain("暂无数据");
    expect(zhCharts).toContain("<circle");
    expect(zhCharts).toContain("基线");
    expect(zhCharts).toContain('aria-label="矩阵热力图"');
    expect(zhCharts).toContain("区间 12 – 44 ms");
    expect(zhCharts).toContain('aria-live="polite"');
    expect(zhCharts).not.toContain("NaN");

    expect(enCharts).toContain("No data");
    expect(enCharts).toContain('aria-label="Matrix heatmap"');
    expect(enCharts).toContain("Range 12 – 44 ms");
    expect(enCharts).not.toMatch(/[\u4e00-\u9fff]/);
  });

  it("renders ToneVirtualDataGrid (populated, loading, empty), ToneChatThread, and ToneToolCallCard in zh and en", () => {
    interface NodeRow extends Record<string, unknown> {
      id: string;
      name: string;
      latencyMs: number;
    }

    const gridCols: ReadonlyArray<ToneVirtualGridColumn<NodeRow>> = [
      { id: "name", header: "Node", accessorKey: "name", footer: "Total" },
      { id: "latencyMs", header: "P99", accessorKey: "latencyMs", align: "right" },
    ];
    const rows: NodeRow[] = [
      { id: "r1", name: "hkg-edge-01", latencyMs: 14 },
      { id: "r2", name: "sin-edge-02", latencyMs: 22 },
    ];

    const renderDataAndAi = (locale: "zh" | "en") =>
      renderToStaticMarkup(
        <ToneLocaleProvider locale={locale}>
          <ToneVirtualDataGrid
            data={rows}
            columns={gridCols}
            getRowId={(r) => r.id}
            selectable
            showFooter
          />
          <ToneVirtualDataGrid data={[]} columns={gridCols} getRowId={(r) => r.id} loading />
          <ToneVirtualDataGrid data={[]} columns={gridCols} getRowId={(r) => r.id} />
          <ToneChatThread messages={[]} />
          <ToneChatThread
            streaming
            onStop={() => {}}
            messages={[
              { id: "m0", role: "system", content: "Session started" },
              { id: "m1", role: "user", author: "Alex", content: "Check latency" },
              {
                id: "m2",
                role: "assistant",
                author: "Tone",
                content: "Edge P99 is 14ms.",
                copyText: "Edge P99 is 14ms.",
                branch: { current: 1, total: 2 },
                onRegenerate: () => {},
              },
            ]}
          />
          <ToneToolCallCard
            kind="sql"
            toolName="query_metrics"
            status="awaiting_approval"
            query="SELECT id, latency_ms FROM edge_nodes LIMIT 2"
            sqlResult={{
              columns: ["id", "latency_ms"],
              rows: [
                ["hkg-edge-01", 14],
                ["sin-edge-02", null],
              ],
            }}
            input={{ limit: 2 }}
            output={{ ok: true }}
            onApprove={() => {}}
            onReject={() => {}}
          />
          <ToneToolCallCard
            kind="screenshot"
            toolName="browse_page"
            status="success"
            url="javascript:alert(1)"
            viewportLabel="1440×900"
          />
        </ToneLocaleProvider>
      );

    const zhHtml = renderDataAndAi("zh");
    const enHtml = renderDataAndAi("en");

    // ToneVirtualDataGrid bilingual contracts
    expect(zhHtml).toContain('data-tone-virtual-grid="true"');
    expect(zhHtml).toContain('aria-label="筛选数据表"');
    expect(zhHtml).toContain("tone-skeleton");
    expect(enHtml).toContain('aria-label="Filter data grid"');
    expect(enHtml).toContain("Filter 2 rows...");

    // ToneChatThread bilingual contracts
    expect(zhHtml).toContain('data-tone-chat-thread="true"');
    expect(zhHtml).toContain('role="log"');
    expect(zhHtml).toContain("开始一段新对话");
    expect(zhHtml).toContain("停止生成");
    expect(zhHtml).toContain("助手正在生成回复");
    expect(enHtml).toContain("Start a new conversation");
    expect(enHtml).toContain("Stop generating");
    expect(enHtml).toContain("Assistant is generating a response");

    // ToneToolCallCard bilingual + safety contracts
    expect(zhHtml).toContain('data-tone-tool-call="sql"');
    expect(zhHtml).toContain("待审批");
    expect(zhHtml).toContain("批准执行");
    expect(zhHtml).toContain("返回 2 行");
    expect(zhHtml).toContain("NULL");
    expect(zhHtml).toContain("入参 / 出参 (JSON)");
    expect(enHtml).toContain("Needs approval");
    expect(enHtml).toContain("Approve");
    expect(enHtml).toContain("2 rows");
    expect(enHtml).toContain("Parameters / Output (JSON)");
    // Unsafe javascript: URL in screenshot view must never render an <a href="javascript:...">
    expect(zhHtml).not.toContain('href="javascript:');
    expect(enHtml).not.toContain('href="javascript:');
    expect(enHtml).not.toMatch(/[\u4e00-\u9fff]/);
  });

  it("enforces responsive layout, container queries, safe-area, keyboard inset & touch contracts", () => {
    expect(TONE_BREAKPOINTS).toEqual({
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    });

    const repoRoot = resolve(import.meta.dirname, "../../../..");
    const tokensCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/tokens.css"),
      "utf-8"
    );
    const indexHtml = readFileSync(resolve(repoRoot, "apps/web/index.html"), "utf-8");

    expect(indexHtml).toContain("viewport-fit=cover");
    expect(tokensCss).toContain("--tone-page-px: clamp(");
    expect(tokensCss).toContain("-webkit-text-size-adjust: 100%");
    expect(tokensCss).toContain(".tone-px-safe");
    expect(tokensCss).toContain(".tone-container");
    expect(tokensCss).toContain("container-type: inline-size");
    expect(tokensCss).toContain(".tone-hover-reveal");
    expect(tokensCss).toContain("@media (hover: none), (pointer: coarse)");

    const responsiveMarkup = renderWithInlinePortals(
      <ToneLocaleProvider locale="zh">
        <ToneAppShell sidebar={<div>Nav</div>}>
          <div>Main</div>
        </ToneAppShell>
        <TonePresetTileGroup
          columns={4}
          value="a"
          onValueChange={() => {}}
          options={[
            { value: "a", label: "A", icon: <span>A</span> },
            { value: "b", label: "B", icon: <span>B</span> },
            { value: "c", label: "C", icon: <span>C</span> },
            { value: "d", label: "D", icon: <span>D</span> },
          ]}
        />
        <ToneMenubar
          menus={[{ id: "file", label: "File", items: [{ id: "new", label: "New" }] }]}
        />
        <ToneStepper
          currentIndex={0}
          steps={[
            { id: "s1", label: "Plan" },
            { id: "s2", label: "Ship" },
          ]}
        />
        <ToneApprovalCard
          title="Deploy"
          parameters={[{ key: "env", value: "prod", editable: true }]}
          onParameterChange={() => {}}
          onApprove={() => {}}
          onReject={() => {}}
        />
        <ToneSheet open onClose={() => {}} side="bottom" title="Drawer">
          <div>Body</div>
        </ToneSheet>
        <ToneDialog open onClose={() => {}} title="Modal">
          <div>Dialog body</div>
        </ToneDialog>
        <ToneCommandDialog
          open
          onClose={() => {}}
          items={[{ id: "cmd-1", group: "Actions", label: "Run" }]}
        />
      </ToneLocaleProvider>
    );

    expect(responsiveMarkup).toContain("tone-container");
    expect(responsiveMarkup).toContain("@container");
    expect(responsiveMarkup).toContain("grid-cols-2 @md:grid-cols-4");
    expect(responsiveMarkup).toContain("overflow-x-auto");
    expect(responsiveMarkup).toContain("text-[16px]");
    expect(responsiveMarkup).toContain("var(--tone-keyboard-inset)");
    expect(responsiveMarkup).toContain("var(--tone-safe-left)");
    expect(responsiveMarkup).toContain("85dvh");
    expect(responsiveMarkup).toContain("100dvh-2rem-var(--tone-keyboard-inset)");
  });

  it("verifies integrated stack engines (Shiki sync CSS vars, Myers diff, Standard Schema errors, React Flow, Embla, culori, dnd-kit)", () => {
    const codeHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneCodeBlock code={"const count: number = 42;\nexport default count;"} language="ts" />
      </ToneLocaleProvider>
    );
    expect(codeHtml).toContain("--tone-shiki-token-keyword");
    expect(codeHtml).toContain("const");

    const hunks = createToneDiffHunks(
      "const a = 1;\nconst b = 2;\n",
      "const a = 1;\nconst b = 3;\n",
      {
        filename: "sample.ts",
      }
    );
    expect(hunks.length).toBeGreaterThanOrEqual(1);
    const diffHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneDiffViewer
          filename="sample.ts"
          oldCode={"const a = 1;\nconst b = 2;\n"}
          newCode={"const a = 1;\nconst b = 3;\n"}
        />
      </ToneLocaleProvider>
    );
    expect(diffHtml).toContain("sample.ts");
    expect(diffHtml).toContain("<mark");

    expect(extractToneFieldError(["Required field"])).toBe("Required field");
    expect(extractToneFieldError([{ message: "Invalid email" }])).toBe("Invalid email");
    expect(extractToneFieldError([])).toBeUndefined();

    const graphHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneAgentGraph
          nodes={[
            { id: "plan", name: "Planner", role: "llm", status: "done", durationMs: 420 },
            { id: "exec", name: "Executor", role: "tool", status: "running", tokens: 1200 },
          ]}
          edges={[{ from: "plan", to: "exec", label: "dispatch", critical: true }]}
        />
      </ToneLocaleProvider>
    );
    expect(graphHtml).toContain("react-flow");
    expect(graphHtml).toContain("Planner");
    expect(graphHtml).toContain("Executor");

    const carouselHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneCarousel>
          <div>Slide A</div>
          <div>Slide B</div>
        </ToneCarousel>
      </ToneLocaleProvider>
    );
    expect(carouselHtml).toContain("Slide A");
    expect(carouselHtml).toContain("Slide B");

    const colorHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneColorPicker defaultValue="oklch(0.606 0.214 256.4)" defaultFormat="hex" />
      </ToneLocaleProvider>
    );
    expect(colorHtml).toMatch(/#[0-9A-F]{6}/);

    const kanbanHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneKanbanBoard
          columns={[
            { id: "todo", title: "To Do" },
            { id: "done", title: "Done" },
          ]}
          cards={[{ id: "c1", columnId: "todo", title: "Integrate stack" }]}
          onMoveCard={() => {}}
        />
      </ToneLocaleProvider>
    );
    expect(kanbanHtml).toContain("To Do");
    expect(kanbanHtml).toContain("Integrate stack");

    const richEditorHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneRichTextEditor defaultValue="<p>Hello Tiptap</p>" showWordCount />
      </ToneLocaleProvider>
    );
    expect(richEditorHtml).toContain('role="toolbar"');
    expect(richEditorHtml).toContain("words");

    const aiMessages = fromAiSdkMessages([
      {
        id: "m1",
        role: "assistant",
        parts: [
          { type: "reasoning", text: "Checking tokens" },
          { type: "text", text: "All Tone UI checks passed." },
        ],
      },
    ]);
    expect(aiMessages).toEqual([
      {
        id: "m1",
        role: "assistant",
        content: "All Tone UI checks passed.",
        reasoning: "Checking tokens",
      },
    ]);
  });

  it("renders all 8 C-end native mobile H5/App primitives cleanly in zh and en with touch, safe-area & iOS zoom guards", () => {
    const renderNativeMobileKit = (locale: "zh" | "en") =>
      renderWithInlinePortals(
        <ToneLocaleProvider locale={locale}>
          <ToneWheelPicker
            columns={[
              {
                id: "day",
                label: locale === "zh" ? "日期" : "Date",
                options: [
                  { value: "today", label: locale === "zh" ? "今天" : "Today" },
                  { value: "tomorrow", label: locale === "zh" ? "明天" : "Tomorrow" },
                ],
              },
            ]}
            value={["today"]}
          />
          <ToneWheelPickerSheet
            open
            contained
            onClose={() => {}}
            title={locale === "zh" ? "选择时间" : "Select time"}
            columns={[{ id: "t", options: [{ value: "10:00", label: "10:00" }] }]}
          />
          <ToneMobileNavStack
            contained
            onPop={() => {}}
            stack={[
              { key: "root", render: () => <div>Root</div> },
              { key: "detail", render: () => <div>Detail</div> },
            ]}
          />
          <ToneMobileSearchBar
            showCancel="always"
            recentSearches={["Coffee"]}
            hotSearches={["Camera"]}
          />
          <ToneIndexBar
            sections={[
              { index: "A", items: [{ id: "a1", label: "Alpha", meta: "+1" }] },
              { index: "S", items: [{ id: "s1", label: "Shanghai", meta: "+86 21" }] },
            ]}
            onItemClick={() => {}}
          />
          <ToneInfiniteScroll hasMore={false} onLoadMore={() => {}} />
          <ToneInfiniteScroll hasMore error onLoadMore={() => {}} />
          <ToneNumberKeyboard
            inline
            mode="sidebar"
            extraKey="."
            onInput={() => {}}
            onDelete={() => {}}
            onConfirm={() => {}}
          />
          <ToneListGroup title={locale === "zh" ? "通用" : "General"}>
            <ToneListCell title="Wi-Fi" value="On" onClick={() => {}} />
            <ToneListCell
              title={locale === "zh" ? "退出" : "Sign Out"}
              destructive
              showChevron={false}
              onClick={() => {}}
            />
          </ToneListGroup>
          <ToneStickyActionBar
            position="static"
            icons={[
              { id: "bag", label: locale === "zh" ? "购物袋" : "Bag", icon: <span />, badge: 3 },
            ]}
            secondaryAction={{ label: locale === "zh" ? "加入购物袋" : "Add to Bag" }}
            primaryAction={{ label: locale === "zh" ? "立即购买" : "Buy Now" }}
          />
        </ToneLocaleProvider>
      );

    const zhHtml = renderNativeMobileKit("zh");
    const enHtml = renderNativeMobileKit("en");

    expect(zhHtml).toContain('data-tone-wheel-picker="true"');
    expect(zhHtml).toContain('data-tone-nav-stack="true"');
    expect(zhHtml).toContain('data-stack-depth="2"');
    expect(zhHtml).toContain('data-tone-mobile-search="true"');
    expect(zhHtml).toContain('data-tone-index-bar="true"');
    expect(zhHtml).toContain('data-tone-infinite-scroll="true"');
    expect(zhHtml).toContain('data-tone-number-keyboard="true"');
    expect(zhHtml).toContain('data-tone-list-group="inset"');
    expect(zhHtml).toContain('data-tone-list-cell="true"');
    expect(zhHtml).toContain('data-tone-sticky-action-bar="bar"');
    expect(zhHtml).toContain("tone-glass-bar");

    expect(zhHtml).toContain("已经到底了");
    expect(zhHtml).toContain("加载失败，点击重试");
    expect(zhHtml).toContain("取消");
    expect(zhHtml).toContain("完成");
    expect(enHtml).toContain("No more items");
    expect(enHtml).toContain("Failed · Tap to retry");
    expect(enHtml).toContain("Cancel");
    expect(enHtml).toContain("Done");
    expect(enHtml).not.toMatch(/[\u4e00-\u9fff]/);

    expect(zhHtml).toContain("text-[16px]");
    expect(zhHtml).toContain("min-h-[48px]");
    expect(zhHtml).toContain("min-h-[44px]");
    expect(zhHtml).toContain("var(--tone-safe-bottom)");
    expect(zhHtml).toContain("var(--tone-safe-left)");
  });

  it("enforces built-in SIL OFL 1.1 four-role bilingual typography, CJK calibration, punctuation routing, OpenType discipline, and prose 40ic measure", () => {
    const repoRoot = resolve(import.meta.dirname, "../../../..");
    const tokensCss = readFileSync(
      resolve(repoRoot, "registry/systems/brands/tone/tokens.css"),
      "utf-8"
    );
    const globalsCss = readFileSync(resolve(repoRoot, "apps/web/src/styles/globals.css"), "utf-8");
    const cjkCss = readFileSync(
      resolve(repoRoot, "apps/web/public/fonts/tone-fonts-cjk.css"),
      "utf-8"
    );

    // 1. Built-in 4-role stack in tokens.css with ZERO hotlinked tonenote.chendahuang.com/fonts URLs
    expect(tokensCss).toMatch(/--tone-font-sans:\s*"Tone CJK Sans",\s*"Tone Sans"/);
    expect(tokensCss).toMatch(/--tone-font-display:\s*"Tone CJK Sans",\s*"Tone Display"/);
    expect(tokensCss).toMatch(/--tone-font-mono:\s*"Tone Mono",\s*"IBM Plex Mono"/);
    expect(tokensCss).toContain('"InterVariable"');
    expect(tokensCss).not.toContain("tonenote.chendahuang.com/fonts/");

    // 2. Self-hosted CJK slices + zero-CLS local CJK fallback + Windows fallback + :lang(zh) punctuation routing
    expect(cjkCss).toContain('font-family:"Tone CJK Sans"');
    expect(cjkCss).toContain('font-family:"Tone CJK Punct Web"');
    expect(cjkCss).not.toMatch(/U\+00[0-7][0-9A-F]/i);
    expect(tokensCss).toContain('font-family: "Tone CJK Local"');
    expect(tokensCss).toContain('font-family: "Tone CJK Fallback"');
    expect(tokensCss).toContain('local("Microsoft YaHei UI")');
    expect(tokensCss).toContain('font-family: "Tone CJK Punct"');
    expect(tokensCss).toContain("unicode-range: U+2014, U+2018-2019, U+201C-201D, U+2026;");
    expect(tokensCss).toMatch(
      /:root:lang\(zh\),\s*\[lang\^="zh"(?:\s+i)?\]\s*\{[\s\S]*?"Tone CJK Punct Web",\s*"Tone CJK Punct"/
    );
    expect(tokensCss).toMatch(
      /\[lang\^="en"(?:\s+i)?\]\s*\{[\s\S]*?"Tone CJK Sans",\s*"Tone Sans"/
    );

    // 3. Same-origin self-hosted @font-face in globals.css excludes CJK ranges and bridges Tailwind to --tone-font-*
    expect(globalsCss).toContain('src: url("/fonts/latin/inter-variable.woff2") format("woff2");');
    expect(globalsCss).toContain(
      'src: url("/fonts/latin/instrument-sans-latin.woff2") format("woff2");'
    );
    expect(globalsCss).toContain(
      'src: url("/fonts/mono/ibm-plex-mono-400.woff2") format("woff2");'
    );
    expect(globalsCss).toContain("--font-sans: var(--tone-font-sans);");
    expect(globalsCss).toContain("--font-display: var(--tone-font-display);");
    expect(globalsCss).toContain("--font-mono: var(--tone-font-mono);");

    // 4. Clean Inter v4.1 open digits (cv02/03/04, zero hooked-l cv05 / single-story cv11 / legacy Geist ss03 on sans) + IBM Plex Mono slashed zero + .font-mono reset
    expect(tokensCss).toContain('"cv02" 1');
    expect(tokensCss).not.toMatch(/\bcv05\b|\bcv11\b/);
    expect(globalsCss).toContain('"cv02" 1');
    expect(globalsCss).not.toMatch(/\bcv05\b|\bcv11\b/);
    expect(globalsCss).toContain(".font-mono,");
    expect(tokensCss).toContain("font-synthesis-weight: none;");
    expect(tokensCss).toContain("text-autospace: no-autospace;");
    expect(globalsCss).toContain("text-autospace: no-autospace;");
    expect(globalsCss).toContain("text-spacing-trim: space-all;");

    // 5. ToneProse keeps CSS .tone-prose:lang(zh) { max-width: 40ic } unobstructed by inline max-width
    const proseMeasured = renderToStaticMarkup(
      <ToneProse lang="zh">
        <p>中英混排「标点」与《书名号》测试。</p>
      </ToneProse>
    );
    const proseUnmeasured = renderToStaticMarkup(
      <ToneProse measure={false}>
        <p>Full-width prose</p>
      </ToneProse>
    );
    expect(proseMeasured).toContain("tone-prose");
    expect(proseMeasured).not.toContain("max-width:var(--tone-measure-prose)");
    expect(proseUnmeasured).toContain("max-width:none");

    // 6. ToneCallout shares unified .tone-alert-surface (Archival Soft Tint, zero left stripe) & upright cite semantics
    const calloutHtml = renderToStaticMarkup(
      <ToneCallout tone="neutral" cite="Tone UI">
        简约不简单
      </ToneCallout>
    );
    expect(calloutHtml).toContain("tone-alert-surface");
    expect(calloutHtml).toContain('data-slot="callout"');
    expect(calloutHtml).toContain('data-tone="neutral"');
    expect(calloutHtml).not.toContain("border-l-2");
    expect(calloutHtml).toContain("Tone UI");
    expect(tokensCss).toContain(".tone-callout-quote:lang(zh)");

    // 7. Single-aesthetic parity checks: Alert/Callout .tone-alert-surface, EmptyState/StatusView .tone-empty-well, Presence fade-scale
    const parityHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneAlert tone="ai" title="Model ready">
          Streaming enabled.
        </ToneAlert>
        <ToneCallout tone="ai" title="Model note">
          Streaming enabled.
        </ToneCallout>
        <ToneEmptyState title="Nothing here" />
        <ToneStatusView status="empty" title="No results" />
        <TonePresence show variant="fade-scale">
          <span>Visible</span>
        </TonePresence>
        <ToneProgress value={82} tone="success" showValue />
        <ToneMeter value={88} max={100} tone="usage" label="Quota" />
        <ToneMeter value={74} max={100} tone="completion" label="Checklist" />
      </ToneLocaleProvider>
    );
    expect((parityHtml.match(/tone-alert-surface/g) ?? []).length).toBeGreaterThanOrEqual(2);
    expect((parityHtml.match(/tone-empty-well/g) ?? []).length).toBeGreaterThanOrEqual(2);
    expect(parityHtml).not.toContain("border-dashed");
    expect(parityHtml).toContain("Visible");
    expect(parityHtml).toContain("82%");
    expect(parityHtml).toContain("Quota");
    expect(parityHtml).toContain("Checklist");
  });

  it("verifies ToneCollapse open/close/unmountOnExit, ToneRollingNumber string parsing, resolveToneNavDirection topology, and resolveToneTransition three-state contract", () => {
    // 1. ToneCollapse open/closed data-open state and unmountOnExit behavior
    const collapseOpenHtml = renderToStaticMarkup(
      <ToneCollapse open>
        <p>Expanded collapse body</p>
      </ToneCollapse>
    );
    const collapseClosedHtml = renderToStaticMarkup(
      <ToneCollapse open={false}>
        <p>Collapsed body still mounted</p>
      </ToneCollapse>
    );
    const collapseUnmountedHtml = renderToStaticMarkup(
      <ToneCollapse open={false} unmountOnExit>
        <p>Should not mount when closed</p>
      </ToneCollapse>
    );

    expect(collapseOpenHtml).toContain('data-open="true"');
    expect(collapseOpenHtml).toContain("tone-collapse");
    expect(collapseOpenHtml).toContain("tone-collapse-inner");
    expect(collapseOpenHtml).toContain("Expanded collapse body");

    expect(collapseClosedHtml).toContain('data-open="false"');
    expect(collapseClosedHtml).toContain('aria-hidden="true"');
    expect(collapseClosedHtml).toContain("Collapsed body still mounted");

    expect(collapseUnmountedHtml).toBe("");

    // 2. ToneRollingNumber parses formatted numeric strings and safely falls back on non-scalar strings
    const currencyHtml = renderToStaticMarkup(<ToneRollingNumber value="$48,290" locale="en" />);
    const percentHtml = renderToStaticMarkup(<ToneRollingNumber value="+14.2%" locale="en" />);
    const versionHtml = renderToStaticMarkup(<ToneRollingNumber value="v1.0.1" locale="en" />);

    expect(currencyHtml).toContain("sr-only");
    expect(currencyHtml).toContain("$48,290");
    expect(currencyHtml).toContain("number-flow-react");
    expect(currencyHtml).toContain(">$</span");

    expect(percentHtml).toContain("sr-only");
    expect(percentHtml).toContain("+14.2%");
    expect(percentHtml).toContain("number-flow-react");
    expect(percentHtml).toContain(">+</span");
    expect(percentHtml).toContain(">%</span");

    expect(versionHtml).toContain("v1.0.1");
    expect(versionHtml).not.toContain("number-flow-react");
    expect(versionHtml).not.toContain("sr-only");

    // 3. resolveToneNavDirection keeps cross-top-level jumps as "sibling" and same-prefix drill-ins as "forward"/"back"
    expect(resolveToneNavDirection("/", "/guidelines")).toBe("sibling");
    expect(resolveToneNavDirection("/zh", "/zh/guidelines")).toBe("sibling");
    expect(resolveToneNavDirection("/components/button", "/guidelines")).toBe("sibling");
    expect(resolveToneNavDirection("/zh/components/button", "/zh/ai")).toBe("sibling");
    expect(resolveToneNavDirection("/guidelines", "/guidelines/motion")).toBe("forward");
    expect(resolveToneNavDirection("/zh/components", "/zh/components/button")).toBe("forward");
    expect(resolveToneNavDirection("/guidelines/motion", "/guidelines")).toBe("back");
    expect(resolveToneNavDirection("/en/components/button", "/en/components")).toBe("back");
    expect(resolveToneNavDirection("/guidelines/motion", "/guidelines/shape")).toBe("sibling");

    // 4. resolveToneTransition separates normal / reduced (120ms) / instant (0ms)
    expect(resolveToneTransition(TONE_SPRING_SNAPPY, "normal")).toBe(TONE_SPRING_SNAPPY);
    expect(resolveToneTransition(TONE_SPRING_SNAPPY, "reduced")).toBe(TONE_REDUCED_TRANSITION);
    expect(resolveToneTransition(TONE_SPRING_SNAPPY, "instant")).toEqual(TONE_INSTANT_TRANSITION);
    expect(
      (resolveToneTransition(TONE_SPRING_SNAPPY, "instant") as { duration?: number }).duration
    ).toBe(0);
    const customReduced = { duration: 0.08, ease: "linear" as const };
    expect(resolveToneTransition(TONE_SPRING_SNAPPY, "reduced", customReduced)).toBe(customReduced);
    expect(resolveToneTransition(TONE_SPRING_SNAPPY, "instant", customReduced)).toEqual(
      TONE_INSTANT_TRANSITION
    );
  });

  it("gives horizontal ToneStepper uniform padding so overflow-x-auto never clips the active badge ring or focus shadow", () => {
    const html = renderToStaticMarkup(
      <ToneStepper
        currentIndex={2}
        steps={[
          { id: "tokens", label: "01 · Tokens" },
          { id: "build", label: "02 · Build" },
          { id: "edge", label: "03 · Edge" },
        ]}
      />
    );
    expect(html).toContain("overflow-x-auto p-1.5");
    expect(html).toContain("ring-[3px]");
    expect(html).toContain('aria-current="step"');
  });

  it("uses accelerating exit curves for TONE_EXIT_TRANSITION / TONE_PAGE_EXIT_TRANSITION and exposes morph-mode guard on ToneMorphCard", () => {
    expect(TONE_EASE_EXIT).toEqual([0.4, 0, 1, 1]);
    expect(TONE_EASE_EXIT_SPATIAL).toEqual([0.55, 0, 1, 0.45]);
    expect(TONE_EXIT_TRANSITION.ease).toEqual(TONE_EASE_EXIT);
    expect(TONE_PAGE_EXIT_TRANSITION.ease).toEqual(TONE_EASE_EXIT);

    const morphHtml = renderToStaticMarkup(
      <ToneMorphCard
        id="ratio-check"
        title="Token Spec"
        summary="Short summary"
        detail="Full details"
      />
    );
    expect(morphHtml).toContain('data-tone-morph-mode="layout"');
  });

  it("renders ToneSparkline with responsive container fluid sizing and safe end-dot padding so curves never clip", () => {
    const responsiveInteractiveHtml = renderToStaticMarkup(
      <ToneSparkline
        data={[82, 86, 84, 91, 95, 93, 99.4]}
        width={260}
        height={54}
        variant="area"
        interactive
        responsive
        showEndDot
        ariaLabel="Metric trend"
        className="w-full"
      />
    );
    expect(responsiveInteractiveHtml).toContain("flex");
    expect(responsiveInteractiveHtml).toContain("min-w-0");
    expect(responsiveInteractiveHtml).toContain("w-full");
    expect(responsiveInteractiveHtml).toContain('viewBox="0 0 260 54"');
    // End dot sits at x = width - 6 (254) with safe breathing clearance rather than hard-clipped at edge
    expect(responsiveInteractiveHtml).toContain('cx="254"');
    expect(responsiveInteractiveHtml).toContain('cy="6"');

    const wFullAutoResponsiveHtml = renderToStaticMarkup(
      <ToneSparkline data={[10, 20, 30]} width={180} height={40} showEndDot className="w-full" />
    );
    expect(wFullAutoResponsiveHtml).toContain("flex");
    expect(wFullAutoResponsiveHtml).toContain("min-w-0");
    expect(wFullAutoResponsiveHtml).toContain("block w-full max-w-full");

    const fixedInteractiveHtml = renderToStaticMarkup(
      <ToneSparkline data={[12, 18, 24]} width={108} height={30} interactive />
    );
    expect(fixedInteractiveHtml).toContain("max-w-full");
    expect(fixedInteractiveHtml).toContain('style="width:108px"');
  });

  it("renders ToneLocaleSwitcher across outline, ghost, icon, and inline variants with clean native endonyms and zero clutter", () => {
    const outlineHtml = renderToStaticMarkup(
      <ToneLocaleSwitcher value="zh" locales={TONE_COMMON_LOCALES} variant="outline" />
    );
    expect(outlineHtml).toContain("简体中文");
    expect(outlineHtml).toContain('lang="zh-CN"');
    expect(outlineHtml).toContain('data-slot="locale-switcher-trigger"');

    const ghostHtml = renderToStaticMarkup(
      <ToneLocaleSwitcher value="zh" locales={TONE_COMMON_LOCALES} variant="ghost" />
    );
    expect(ghostHtml).toContain(">中<");

    const iconHtml = renderToStaticMarkup(
      <ToneLocaleSwitcher value="ja" locales={TONE_COMMON_LOCALES} variant="icon" />
    );
    expect(iconHtml).toContain('title="日本語"');
    expect(iconHtml).not.toContain(">JA<");

    const glyphHtml = renderToStaticMarkup(
      <ToneLocaleSwitcher value="ja" locales={TONE_COMMON_LOCALES} variant="glyph" />
    );
    expect(glyphHtml).toContain(">あ<");

    const segmentedHtml = renderToStaticMarkup(
      <ToneLocaleSwitcher value="en" locales={TONE_COMMON_LOCALES} variant="segmented" />
    );
    expect(segmentedHtml).toContain('data-variant="segmented"');
    expect(segmentedHtml).toContain(">EN<");
    expect(segmentedHtml).toContain(">中<");

    const inlineHtml = renderToStaticMarkup(
      <ToneLocaleSwitcher value="ar" locales={TONE_COMMON_LOCALES} variant="inline" />
    );
    expect(inlineHtml).toContain('role="radiogroup"');
    expect(inlineHtml).toContain("العربية");
    expect(inlineHtml).toContain(">ع<");
    expect(inlineHtml).toContain(">简<");
    expect(inlineHtml).toContain(">あ<");
    expect(inlineHtml).toContain('dir="rtl"');
    expect(inlineHtml).toContain('data-lang-option="ar"');
    expect(inlineHtml).toContain('aria-checked="true"');
    // Minimalism contract: no noisy RTL pills or region headers
    expect(inlineHtml).not.toContain(">RTL<");
  });
});

describe("ToneAudioPlayer, ToneQrCode, ToneSignaturePad, ToneTransfer & ToneTour", () => {
  it("renders waveform scrubber, SVG QR matrix, signature canvas, dual-pane transfer, and safe closed tour", () => {
    const audioHtml = renderToStaticMarkup(
      <ToneAudioPlayer title="Design Sync" subtitle="48 kHz" duration={90} locale="zh" />
    );
    expect(audioHtml).toContain('data-slot="audio-player"');
    expect(audioHtml).toContain('role="slider"');
    expect(audioHtml).toContain("00:00 / 01:30");
    expect(audioHtml).toContain("1×");

    const qrHtml = renderToStaticMarkup(
      <ToneQrCode
        value="https://tonenote.chendahuang.com"
        moduleStyle="dots"
        downloadable
        locale="zh"
      />
    );
    expect(qrHtml).toContain('data-slot="qr-code"');
    expect(qrHtml).toContain('role="img"');
    expect(qrHtml).toContain("<circle");
    expect(qrHtml).toContain("导出 SVG");

    const sigHtml = renderToStaticMarkup(<ToneSignaturePad locale="zh" />);
    expect(sigHtml).toContain('data-slot="signature-pad"');
    expect(sigHtml).toContain("@container");
    expect(sigHtml).toContain("whitespace-nowrap");
    expect(sigHtml).toContain("<canvas");
    expect(sigHtml).toContain("签名");

    const transferHtml = renderToStaticMarkup(
      <ToneTransfer
        locale="zh"
        defaultValue={["b"]}
        items={[
          { id: "a", label: "令牌发布" },
          { id: "b", label: "视觉体检" },
        ]}
      />
    );
    expect(transferHtml).toContain('data-slot="transfer"');
    expect(transferHtml).toContain("@container");
    expect(transferHtml).toContain("@[420px]:flex-row");
    expect(transferHtml).toContain('data-slot="transfer-source"');
    expect(transferHtml).toContain('data-slot="transfer-target"');
    expect(transferHtml).toContain("令牌发布");
    expect(transferHtml).toContain("视觉体检");

    const closedTourHtml = renderToStaticMarkup(
      <ToneTour
        open={false}
        onOpenChange={() => {}}
        steps={[{ id: "s1", title: "Step 1", description: "Intro" }]}
      />
    );
    expect(closedTourHtml).toBe("");
  });
});

describe("10-principle polarity, calm neutral, and touch-target hardening", () => {
  it("enforces AA solid polarity, calm trending chips, and touch-ready interactive hit areas", () => {
    const indexHtml = renderToStaticMarkup(
      <ToneIndexBar
        sections={[
          { index: "A", title: "Alpha", items: [{ id: "1", label: "ToneNote" }] },
          { index: "B", title: "Beta", items: [{ id: "2", label: "Basin Node" }] },
        ]}
      />
    );
    expect(indexHtml).toContain("bg-[var(--tone-accent-solid)]");
    expect(indexHtml).toContain("text-[var(--tone-ink-on-accent)]");
    expect(indexHtml).not.toContain("bg-[var(--tone-accent)] text-[var(--tone-ink-on-accent)]");

    const ratingHtml = renderToStaticMarkup(<ToneRating defaultValue={3} locale="zh" />);
    expect(ratingHtml).toContain("tone-touch-target");
    expect(ratingHtml).toContain("min-h-[32px]");
    expect(ratingHtml).toContain("min-w-[32px]");

    const sliderHtml = renderToStaticMarkup(<ToneSlider defaultValue={50} label="强度" />);
    expect(sliderHtml).toContain("[@media(hover:none),(pointer:coarse)]:h-11");

    const inlineHtml = renderToStaticMarkup(<ToneInlineEdit defaultValue="ToneNote" />);
    expect(inlineHtml).toContain("[@media(hover:none),(pointer:coarse)]:opacity-100");

    const transferHtml = renderToStaticMarkup(
      <ToneTransfer
        locale="zh"
        defaultValue={["a"]}
        items={[
          { id: "a", label: "Node A" },
          { id: "b", label: "Node B" },
        ]}
      />
    );
    expect(transferHtml).toContain("gap-3");
    expect(transferHtml).toContain("tone-touch-target");

    const searchHtml = renderToStaticMarkup(
      <ToneMobileSearchBar
        defaultValue=""
        showCancel="always"
        hotSearches={["Grid", "Solar"]}
        locale="en"
      />
    );
    expect(searchHtml).not.toContain("bg-[var(--tone-accent-soft)]");
  });
});

describe("ToneSkeleton variants, useToneDelayedLoading, and ToneSkeletonRegion", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("emits data-slot, data-variant, pill superellipse mapping, and clamped staggered text lines", () => {
    const html = renderToStaticMarkup(
      <>
        <ModuleToneSkeleton />
        <ModuleToneSkeleton rounded="full" />
        <ModuleToneSkeleton variant="pill" className="h-6 w-24" />
        <ModuleToneSkeleton variant="circle" />
        <ModuleToneSkeleton variant="text" lines={10} />
        <ModuleToneSkeleton variant="text" lines={0} />
      </>
    );

    const host = document.createElement("div");
    host.innerHTML = html;
    const roots = Array.from(host.querySelectorAll(':scope > [data-slot="skeleton"]'));
    expect(roots).toHaveLength(6);

    expect(roots[0]!.getAttribute("data-variant")).toBe("default");
    expect(roots[0]!.className).toContain("tone-skeleton");
    expect(roots[0]!.getAttribute("aria-hidden")).toBe("true");

    // rounded="full" on default maps to data-variant="pill" for superellipse(1.06)
    expect(roots[1]!.getAttribute("data-variant")).toBe("pill");
    expect(roots[1]!.className).toContain("rounded-[var(--tone-radius-pill)]");

    expect(roots[2]!.getAttribute("data-variant")).toBe("pill");
    expect(roots[2]!.className).toContain("rounded-[var(--tone-radius-pill)]");
    expect(roots[2]!.className).toContain("h-6");
    expect(roots[2]!.className).toContain("w-24");

    expect(roots[3]!.getAttribute("data-variant")).toBe("circle");
    expect(roots[3]!.className).toContain("rounded-full");

    // text variant clamps to 8 lines with staggered --tone-skel-delay capped at 450ms
    expect(roots[4]!.getAttribute("data-variant")).toBe("text");
    const clampedBars = roots[4]!.querySelectorAll(".tone-skeleton");
    expect(clampedBars).toHaveLength(8);
    expect(clampedBars[0]!.getAttribute("style")).toContain("--tone-skel-delay:0ms");
    expect(clampedBars[1]!.getAttribute("style")).toContain("--tone-skel-delay:90ms");
    expect(clampedBars[5]!.getAttribute("style")).toContain("--tone-skel-delay:450ms");
    expect(clampedBars[7]!.getAttribute("style")).toContain("--tone-skel-delay:450ms");
    expect(clampedBars[7]!.className).toContain("w-3/4");
    expect(clampedBars[0]!.className).not.toContain("after:[animation-delay:");

    // text variant clamps lower bound to 1 line at full width
    const minBars = roots[5]!.querySelectorAll(".tone-skeleton");
    expect(minBars).toHaveLength(1);
    expect(minBars[0]!.className).toContain("w-full");
    expect(minBars[0]!.className).not.toContain("w-3/4");
  });

  it("suppresses skeleton flash on fast loads (<200ms) and holds minDurationMs (>=300ms) once shown", () => {
    vi.useFakeTimers();

    // Fast load finishes at 150ms -> never becomes true
    const fast = renderHook(({ loading }) => useToneDelayedLoading(loading), {
      initialProps: { loading: true },
    });
    expect(fast.result.current).toBe(false);
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(fast.result.current).toBe(false);
    fast.rerender({ loading: false });
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(fast.result.current).toBe(false);
    fast.unmount();

    // Slow load crosses 200ms -> stays true at least 300ms (until t=500ms)
    const slow = renderHook(({ loading }) => useToneDelayedLoading(loading), {
      initialProps: { loading: true },
    });
    act(() => {
      vi.advanceTimersByTime(199);
    });
    expect(slow.result.current).toBe(false);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(slow.result.current).toBe(true);

    // Finishes at t=250ms (50ms elapsed) -> must hold for remaining 250ms
    act(() => {
      vi.advanceTimersByTime(50);
    });
    slow.rerender({ loading: false });
    expect(slow.result.current).toBe(true);
    act(() => {
      vi.advanceTimersByTime(249);
    });
    expect(slow.result.current).toBe(true);
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(slow.result.current).toBe(false);
    slow.unmount();
  });

  it("supports delayMs=0 immediately, handles loading re-entry during hold, and cleans up timers on unmount", () => {
    vi.useFakeTimers();

    // delayMs=0 renders true immediately (SSR-safe too)
    const imm = renderHook(
      ({ loading }) => useToneDelayedLoading(loading, { delayMs: 0, minDurationMs: 300 }),
      { initialProps: { loading: true } }
    );
    expect(imm.result.current).toBe(true);
    act(() => {
      vi.advanceTimersByTime(50);
    });
    imm.rerender({ loading: false });
    expect(imm.result.current).toBe(true);

    // Re-enter loading during hold -> stays visible without restarting delay
    act(() => {
      vi.advanceTimersByTime(100);
    });
    imm.rerender({ loading: true });
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(imm.result.current).toBe(true);
    imm.rerender({ loading: false });
    expect(imm.result.current).toBe(false);
    imm.unmount();

    // Unmount clears pending delay timer
    const clearSpy = vi.spyOn(globalThis, "clearTimeout");
    const unmounting = renderHook(({ loading }) => useToneDelayedLoading(loading), {
      initialProps: { loading: true },
    });
    expect(vi.getTimerCount()).toBe(1);
    unmounting.unmount();
    expect(clearSpy).toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("manages ToneSkeletonRegion a11y, SSR initial render, and fade-in only after skeleton was shown", () => {
    expect(SkeletonRegion).toBe(ToneSkeletonRegion);

    // Initial SSR render with loading=false must NOT emit tone-skeleton-fade-in or aria-busy
    const ssrReady = renderToStaticMarkup(
      <ToneSkeletonRegion loading={false} fallback={<ModuleToneSkeleton />}>
        <p>Ready content</p>
      </ToneSkeletonRegion>
    );
    expect(ssrReady).toContain('data-slot="skeleton-region"');
    expect(ssrReady).toContain('data-state="ready"');
    expect(ssrReady).not.toContain("aria-busy");
    expect(ssrReady).not.toContain('role="status"');
    expect(ssrReady).not.toContain("tone-skeleton-fade-in");

    // Initial SSR render with loading=true and delayMs=0 renders fallback + live region immediately
    const ssrLoading = renderToStaticMarkup(
      <ToneSkeletonRegion
        loading={true}
        delayMs={0}
        label="Fetching metrics"
        fallback={<ModuleToneSkeleton />}
      >
        <p>Ready content</p>
      </ToneSkeletonRegion>
    );
    expect(ssrLoading).toContain('data-state="loading"');
    expect(ssrLoading).toContain('aria-busy="true"');
    expect(ssrLoading).toContain('role="status"');
    expect(ssrLoading).toContain('aria-live="polite"');
    expect(ssrLoading).toContain("Fetching metrics");

    // Client lifecycle: pending -> loading -> ready (with fade-in only after skeleton showed)
    vi.useFakeTimers();
    const { container, rerender, unmount } = render(
      <ToneSkeletonRegion
        loading={true}
        delayMs={200}
        minDurationMs={300}
        fallback={<ModuleToneSkeleton />}
      >
        <p>Loaded data</p>
      </ToneSkeletonRegion>
    );
    const region = container.querySelector('[data-slot="skeleton-region"]')!;
    expect(region.getAttribute("data-state")).toBe("pending");
    expect(region.getAttribute("aria-busy")).toBe("true");
    expect(region.getAttribute("role")).toBeNull();
    expect(region.textContent).toBe("Loaded data");
    expect(region.querySelector(".tone-skeleton-fade-in")).toBeNull();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(region.getAttribute("data-state")).toBe("loading");
    expect(region.getAttribute("role")).toBe("status");
    expect(region.getAttribute("aria-live")).toBe("polite");
    expect(region.querySelector(".sr-only")?.textContent).toBe("Loading…");

    rerender(
      <ToneSkeletonRegion
        loading={false}
        delayMs={200}
        minDurationMs={300}
        fallback={<ModuleToneSkeleton />}
      >
        <p>Loaded data</p>
      </ToneSkeletonRegion>
    );
    // Still holding skeleton until minDurationMs expires
    expect(region.getAttribute("data-state")).toBe("loading");
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(region.getAttribute("data-state")).toBe("ready");
    expect(region.getAttribute("aria-busy")).toBeNull();
    expect(region.getAttribute("role")).toBeNull();
    expect(region.querySelector(".tone-skeleton-fade-in")).not.toBeNull();
    expect(region.textContent).toBe("Loaded data");

    // label="" omits sr-only node
    rerender(
      <ToneSkeletonRegion loading={true} delayMs={0} label="" fallback={<ModuleToneSkeleton />}>
        <p>Loaded data</p>
      </ToneSkeletonRegion>
    );
    expect(region.getAttribute("data-state")).toBe("loading");
    expect(region.querySelector(".sr-only")).toBeNull();
    unmount();
  });
});
