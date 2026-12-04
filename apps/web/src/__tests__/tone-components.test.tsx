import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  ToneAgentPlanCard,
  ToneBottomTabBar,
  ToneDesktopTitlebar,
  ToneDynamicPill,
  ToneField,
  ToneFloatingDock,
  ToneFluidTray,
  ToneLineAreaChart,
  ToneMobileHeader,
  TonePullRefresh,
  ToneReasoningPanel,
  ToneSelectionToolbar,
  ToneSourcesBar,
  ToneStatusView,
  ToneSwipeRow,
} from "../../../../registry/systems/brands/tone/extensions.tsx";
import {
  ToneInlineReview,
  ToneStreamMarkdown,
} from "../../../../registry/systems/brands/tone/modules/ai-stream.tsx";
import {
  ToneAiWorkspaceBlock,
  ToneAnalyticsDashboardBlock,
  ToneAuthGlassBlock,
  ToneSettingsWorkspaceBlock,
} from "../../../../registry/systems/brands/tone/modules/blocks.tsx";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "../../../../registry/systems/brands/tone/modules/data-grid.tsx";
import {
  isToneSoundEnabled,
  resolveToneGlassOptics,
  setToneSoundEnabled,
  ToneAccordion,
  ToneAvatar,
  ToneAvatarGroup,
  ToneButton,
  ToneCheckbox,
  toneCn,
  ToneCollapsible,
  ToneCombobox,
  ToneConfirmDialog,
  ToneDataTable,
  type ToneDataTableColumn,
  ToneDialog,
  ToneDropdownMenu,
  ToneGlass,
  ToneInput,
  ToneLocaleProvider,
  ToneOtpInput,
  TonePortal,
  ToneProgressiveBlur,
  TonePromptComposer,
  ToneRadioGroup,
  ToneRollingNumber,
  ToneScrollHeader,
  ToneSelect,
  ToneSheet,
  ToneSlider,
  ToneSoundProvider,
  ToneStatefulButton,
  ToneSwitch,
  ToneTabs,
  ToneTagInput,
  ToneTextarea,
  triggerToneSound,
} from "../../../../registry/systems/brands/tone/primitives.tsx";

const PORTAL_HOST_COMPONENTS = new Set<unknown>([
  ToneLocaleProvider,
  ToneDialog,
  ToneConfirmDialog,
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
  it("renders 16px mobile font floor and turns border --tone-danger when ToneInput/ToneTextarea sit inside ToneField error", () => {
    const inputHtml = renderToStaticMarkup(
      <ToneField label="名称" error="必填">
        <ToneInput placeholder="输入名称" />
      </ToneField>
    );
    const inputTag = inputHtml.match(/<input[^>]*>/)?.[0] ?? "";
    expect(inputTag).toContain("text-[16px]");
    expect(inputTag).toContain("border-[var(--tone-danger)]");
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
    expect(textareaTag).toContain("border-[var(--tone-danger)]");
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
    expect(cleanInputTag).not.toContain("border-[var(--tone-danger)]");
    expect(cleanInputTag).not.toContain('aria-invalid="true"');
  });

  it("renders hidden native form input on ToneSelect when name is provided and wires ToneField id/aria attributes", () => {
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
    expect(triggerTag).toMatch(/aria-describedby="[^"]+"/);
    expect(triggerTag).toContain("border-[var(--tone-danger)]");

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
    expect(html).toMatch(/2\s*\/\s*5/);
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

  it("interpolates continuous Liquid Glass frost optics across Clear, Regular, Frosted, and Tinted stops", () => {
    const clear = resolveToneGlassOptics(0);
    const regular = resolveToneGlassOptics(33);
    const frosted = resolveToneGlassOptics(67);
    const tinted = resolveToneGlassOptics(100);

    expect(clear.clarity).toBe("clear");
    expect(regular.clarity).toBe("regular");
    expect(frosted.clarity).toBe("frosted");
    expect(tinted.clarity).toBe("tinted");
    expect(clear.blurPx).toBeLessThan(regular.blurPx);
    expect(regular.blurPx).toBeLessThan(frosted.blurPx);
    expect(frosted.blurPx).toBeLessThan(tinted.blurPx);
    expect(clear.refractionScale).toBeGreaterThan(tinted.refractionScale);
    expect(clear.dispersionPx).toBeGreaterThan(regular.dispersionPx);
    expect(regular.dispersionPx).toBeGreaterThan(frosted.dispersionPx);
    expect(tinted.dispersionPx).toBe(0);
    expect(regular.barBlurPx).toBe(20);
    expect(regular.barTintPercent).toBe(72);
    expect(resolveToneGlassOptics(-20).frost).toBe(0);
    expect(resolveToneGlassOptics(140).frost).toBe(100);

    const glassHtml = renderToStaticMarkup(
      <ToneGlass frost={67} rounded="pill">
        <span>Frosted Pill</span>
      </ToneGlass>
    );
    expect(glassHtml).toContain("--tone-glass-blur:26px");
    expect(glassHtml).toContain("color-mix(in srgb, var(--tone-bg-popover) 76%, transparent)");

    const adaptiveDarkHtml = renderToStaticMarkup(
      <ToneGlass frost={0} tone="dark" rounded="pill">
        <span>Adaptive Dark Glass</span>
      </ToneGlass>
    );
    expect(adaptiveDarkHtml).toContain('data-tone-glass-tone="dark"');
    expect(adaptiveDarkHtml).toContain('data-tone-glass-radius="pill"');
    expect(adaptiveDarkHtml).toContain("--tone-ink:#fafafa");
    expect(adaptiveDarkHtml).toContain("--tone-glass-shadow:");
    expect(adaptiveDarkHtml).toContain("--tone-glass-specular-mid:");
    expect(adaptiveDarkHtml).toContain("color-mix(in srgb, #18181b 24%, transparent)");

    const solidHtml = renderToStaticMarkup(
      <ToneGlass frost={67} data-tone-surface="solid">
        <span>Solid Fallback</span>
      </ToneGlass>
    );
    expect(solidHtml).toContain('data-tone-surface="solid"');
    expect(solidHtml).not.toContain("--tone-glass-blur:26px");

    const sliderHtml = renderToStaticMarkup(
      <ToneSlider value={40} onValueChange={() => {}} label="Clarity" />
    );
    expect(sliderHtml).toContain("tone-slider-input");
    expect(sliderHtml).toContain("tone-slider-thumb");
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
    expect(groupHtml).toContain("-space-x-1.5");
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

  it("enforces 16px mobile input font floor, glass-on-glass guard, and readable mobile shell chrome", () => {
    const composerHtml = renderToStaticMarkup(
      <TonePromptComposer
        value=""
        onChange={() => {}}
        onSubmit={() => {}}
        mentions={[{ id: "m1", label: "tokens.css", kind: "file" }]}
        onRemoveMention={() => {}}
      />
    );
    expect(composerHtml).toContain('data-tone-glass-surface="true"');
    expect(composerHtml).toContain("text-[16px]");

    const tagHtml = renderToStaticMarkup(<ToneTagInput value={["design"]} onChange={() => {}} />);
    expect(tagHtml).toContain("text-[16px]");
    expect(tagHtml).toContain("移除 design");

    const standaloneGlassBtnHtml = renderToStaticMarkup(
      <ToneButton variant="glass">Outer</ToneButton>
    );
    expect(standaloneGlassBtnHtml).toContain("tone-glass-interactive");

    const nestedGlassBtnHtml = renderToStaticMarkup(
      <ToneGlass>
        <ToneButton variant="glass">Inner</ToneButton>
      </ToneGlass>
    );
    expect(nestedGlassBtnHtml).not.toContain("tone-glass-interactive");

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
    expect(mobileShellHtml).not.toContain("var(--tone-text-2xs)");

    const comboboxHtml = renderToStaticMarkup(
      <ToneCombobox options={[{ value: "a", label: "Alpha" }]} value="a" onChange={() => {}} />
    );
    expect(comboboxHtml).toContain('role="combobox"');
  });
});

describe("Tone UI v12.0 Base UI primitives, progressive blur, micro-acoustics, and upgraded controls", () => {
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
        <span>Tone UI v12</span>
      </ToneScrollHeader>
    );
    expect(headerHtml).toContain("tone-scroll-header");
    expect(headerHtml).toContain("Tone UI v12");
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
    // Single hidden/accessible OTP input paired with 6 visual digit cells (input-otp pattern)
    const otpInputs = otpHtml.match(/<input\b/g) ?? [];
    expect(otpInputs.length).toBe(1);
    expect(otpHtml).toMatch(/inputmode="numeric"/i);
    expect(otpHtml).toMatch(/autocomplete="one-time-code"/i);
    expect(otpHtml).toMatch(/maxlength="6"/i);
    expect(otpHtml).toContain(">4<");
    expect(otpHtml).toContain(">2<");
    expect(otpHtml).toContain(">8<");
  });
});

describe("Tone UI v12.0 Fluid interactions, AI streaming, VirtualDataGrid, and 4 Business Blocks", () => {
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
          "## 部署检查\n\n使用 `pnpm run build` 验证产物，详见 [ToneNote](https://tonenote.cherrybook.cc)。"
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
        source={{ label: "SLA Policy", href: "https://tonenote.cherrybook.cc" }}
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

  it("renders all 4 production Business Blocks in both zh and en without errors", () => {
    const zhHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="zh">
        <ToneAuthGlassBlock defaultEmail="alex@tonenote.dev" />
        <ToneSettingsWorkspaceBlock contained />
        <ToneAiWorkspaceBlock />
        <ToneAnalyticsDashboardBlock rowCount={200} />
      </ToneLocaleProvider>
    );
    expect(zhHtml).toContain("alex@tonenote.dev");
    expect(zhHtml).toContain("tone-glass");
    expect(zhHtml.length).toBeGreaterThan(2000);

    const enHtml = renderToStaticMarkup(
      <ToneLocaleProvider locale="en">
        <ToneAuthGlassBlock defaultEmail="alex@tonenote.dev" />
        <ToneSettingsWorkspaceBlock contained />
        <ToneAiWorkspaceBlock />
        <ToneAnalyticsDashboardBlock rowCount={200} />
      </ToneLocaleProvider>
    );
    expect(enHtml).toContain("alex@tonenote.dev");
    expect(enHtml.length).toBeGreaterThan(2000);
  });
});
