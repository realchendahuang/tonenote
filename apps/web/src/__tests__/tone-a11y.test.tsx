// @vitest-environment happy-dom

import { ToneLocaleProvider } from "@registry/systems/brands/tone/modules/portal";
import { ToneAccordion } from "@registry/systems/brands/tone/modules/ui/accordion";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBanner } from "@registry/systems/brands/tone/modules/ui/banner";
import { ToneBreadcrumb } from "@registry/systems/brands/tone/modules/ui/breadcrumb";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCallout } from "@registry/systems/brands/tone/modules/ui/callout";
import { ToneCard } from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneCodeBlock } from "@registry/systems/brands/tone/modules/ui/code-block";
import { ToneDataTable } from "@registry/systems/brands/tone/modules/ui/data-table";
import { ToneDatePicker } from "@registry/systems/brands/tone/modules/ui/date-picker";
import { ToneDescriptions } from "@registry/systems/brands/tone/modules/ui/descriptions";
import { ToneDialog } from "@registry/systems/brands/tone/modules/ui/dialog";
import { ToneDropdownMenu } from "@registry/systems/brands/tone/modules/ui/dropdown-menu";
import { ToneFileDropzone } from "@registry/systems/brands/tone/modules/ui/file-dropzone";
import { ToneIndexBar } from "@registry/systems/brands/tone/modules/ui/index-bar";
import { ToneInfiniteScroll } from "@registry/systems/brands/tone/modules/ui/infinite-scroll";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneListCell, ToneListGroup } from "@registry/systems/brands/tone/modules/ui/list-cell";
import { ToneMeter } from "@registry/systems/brands/tone/modules/ui/meter";
import { ToneMobileNavStack } from "@registry/systems/brands/tone/modules/ui/mobile-nav-stack";
import { ToneMobileSearchBar } from "@registry/systems/brands/tone/modules/ui/mobile-search-bar";
import { ToneNumberField } from "@registry/systems/brands/tone/modules/ui/number-field";
import { ToneNumberKeyboard } from "@registry/systems/brands/tone/modules/ui/number-keyboard";
import { ToneOtpInput } from "@registry/systems/brands/tone/modules/ui/otp-input";
import { TonePagination } from "@registry/systems/brands/tone/modules/ui/pagination";
import { TonePopover } from "@registry/systems/brands/tone/modules/ui/popover";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneRadioGroup } from "@registry/systems/brands/tone/modules/ui/radio-group";
import { ToneRating } from "@registry/systems/brands/tone/modules/ui/rating";
import { ToneRichTextEditor } from "@registry/systems/brands/tone/modules/ui/rich-text-editor";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSelect } from "@registry/systems/brands/tone/modules/ui/select";
import { ToneSheet } from "@registry/systems/brands/tone/modules/ui/sheet";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneStatusView } from "@registry/systems/brands/tone/modules/ui/status-view";
import { ToneStepper } from "@registry/systems/brands/tone/modules/ui/stepper";
import { ToneStickyActionBar } from "@registry/systems/brands/tone/modules/ui/sticky-action-bar";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import {
  ToneTable,
  ToneTableBody,
  ToneTableCell,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
} from "@registry/systems/brands/tone/modules/ui/table";
import { ToneTabPanel, ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import { ToneTagInput } from "@registry/systems/brands/tone/modules/ui/tag-input";
import { ToneTextarea } from "@registry/systems/brands/tone/modules/ui/textarea";
import { ToneTimeline } from "@registry/systems/brands/tone/modules/ui/timeline";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import { ToneToggleGroup } from "@registry/systems/brands/tone/modules/ui/toggle-group";
import { ToneWheelPicker } from "@registry/systems/brands/tone/modules/ui/wheel-picker";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

const AXE_CONFIG = {
  rules: {
    // Color contrast requires computed browser stylesheets unavailable in happy-dom
    "color-contrast": { enabled: false },
  },
};

afterEach(() => {
  cleanup();
});

describe("Tone UI automated WCAG accessibility gate (axe-core)", () => {
  it("reports zero axe violations across core primitives, form controls, and rich inputs", async () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Tone UI Core Accessibility Gate</h1>
          <ToneCard>
            <ToneBadge>Stable</ToneBadge>
            <ToneAlert tone="info" title="System notice">
              All semantic tokens meet WCAG AA contrast requirements.
            </ToneAlert>
            <label htmlFor="a11y-email">Email address</label>
            <ToneInput id="a11y-email" type="email" placeholder="you@tonenote.dev" />
            <ToneCheckbox checked onCheckedChange={() => {}} label="Accept design charter" />
            <ToneSwitch aria-label="Enable reduced motion" />
            <ToneSlider
              aria-label="Corner smoothing"
              min={0}
              max={100}
              value={65}
              onValueChange={() => {}}
            />
            <ToneRadioGroup
              aria-label="Density mode"
              value="default"
              onValueChange={() => {}}
              options={[
                { value: "compact", label: "Compact" },
                { value: "default", label: "Default" },
              ]}
            />
            <ToneSegmentedControl
              aria-label="Theme polarity"
              value="light"
              onChange={() => {}}
              options={[
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
              ]}
            />
            <ToneButton>Save changes</ToneButton>
          </ToneCard>
          <ToneFileDropzone files={[]} onRemoveFile={() => {}} aria-label="Upload design assets" />
          <ToneRichTextEditor
            aria-label="Release notes editor"
            defaultValue="<p>Accessible rich text editing powered by Tiptap.</p>"
            showWordCount
          />
        </main>
      </ToneLocaleProvider>
    );

    const results = await axe(container, AXE_CONFIG);
    expect(results.violations).toEqual([]);
  });

  it("reports zero axe violations across navigation, disclosure, and data display primitives", async () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Navigation and Data Accessibility Gate</h1>
          <h2>Disclosure and Progress</h2>
          <ToneBreadcrumb
            items={[
              { label: "Home", href: "/en" },
              { label: "Components", href: "/en/components" },
              { label: "Button" },
            ]}
          />
          <ToneTabs
            defaultValue="overview"
            items={[
              { value: "overview", label: "Overview" },
              { value: "tokens", label: "Tokens" },
            ]}
          >
            <ToneTabPanel value="overview">
              <p>Overview content</p>
            </ToneTabPanel>
            <ToneTabPanel value="tokens">
              <p>Token reference</p>
            </ToneTabPanel>
          </ToneTabs>
          <ToneAccordion
            items={[
              {
                id: "q1",
                title: "How does Tone UI handle dark mode?",
                content: "Calibrated warm charcoal surfaces with 1px top specular catchlights.",
              },
            ]}
          />
          <ToneProgress value={68} label="Build progress" />
          <ToneMeter value={42} max={100} label="Token budget" />
          <TonePagination page={2} pageCount={5} onPageChange={() => {}} />
          <ToneCodeBlock code={"const ready = true;\nexport { ready };"} language="ts" />
        </main>
      </ToneLocaleProvider>
    );

    const results = await axe(container, AXE_CONFIG);
    expect(results.violations).toEqual([]);
  });

  it("reports zero axe violations across mobile-native primitives", async () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Mobile Primitives Accessibility Gate</h1>
          <ToneMobileSearchBar
            placeholder="Search workspace"
            recentSearches={["tokens", "dialog"]}
          />
          <ToneListGroup title="Preferences">
            <ToneListCell title="Appearance" value="Sand" onClick={() => {}} />
            <ToneListCell title="Notifications" value="On" />
          </ToneListGroup>
          <ToneWheelPicker
            columns={[
              {
                id: "density",
                label: "Density",
                options: [
                  { value: "compact", label: "Compact" },
                  { value: "default", label: "Default" },
                  { value: "spacious", label: "Spacious" },
                ],
              },
            ]}
            defaultValue={["default"]}
          />
          <ToneIndexBar
            sections={[
              {
                index: "A",
                items: [{ id: "a1", label: "Accordion" }],
              },
              {
                index: "B",
                items: [{ id: "b1", label: "Button" }],
              },
            ]}
          />
          <ToneMobileNavStack
            contained
            stack={[
              {
                key: "root",
                title: "Settings",
                render: () => <p>Root settings view</p>,
              },
            ]}
          />
          <ToneInfiniteScroll hasMore={false} onLoadMore={() => {}} />
          <ToneNumberKeyboard open mode="sidebar" onInput={() => {}} onDelete={() => {}} />
          <ToneStickyActionBar
            position="static"
            primaryAction={{ label: "Continue", onClick: () => {} }}
          />
        </main>
      </ToneLocaleProvider>
    );

    const results = await axe(container, AXE_CONFIG);
    expect(results.violations).toEqual([]);
  });

  it("reports zero axe violations across feedback, table, stepper, timeline, and specialized inputs", async () => {
    const { container } = render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Extended Primitives Accessibility Gate</h1>
          <h2>Feedback, Inputs &amp; Status</h2>
          <ToneBanner tone="info" title="Release ready">
            Edge workers synced cleanly.
          </ToneBanner>
          <ToneCallout tone="info" title="Contrast note">
            Control borders meet WCAG 1.4.11 3:1 contrast.
          </ToneCallout>
          <label htmlFor="a11y-notes">Release notes</label>
          <ToneTextarea id="a11y-notes" defaultValue="All checks passed." />
          <ToneToggle aria-label="Pin sidebar">Pin</ToneToggle>
          <ToneToggleGroup
            aria-label="Text alignment"
            defaultValue={["left"]}
            items={[
              { value: "left", label: "Left" },
              { value: "center", label: "Center" },
            ]}
          />
          <ToneNumberField label="Max retries" defaultValue={3} min={0} max={10} />
          <ToneTagInput value={["design", "tokens"]} onChange={() => {}} aria-label="Tags" />
          <ToneOtpInput length={4} defaultValue="1234" />
          <ToneRating value={4} onChange={() => {}} aria-label="Quality rating" />
          <ToneStepper
            currentIndex={1}
            steps={[
              { id: "s1", label: "Tokens" },
              { id: "s2", label: "Verify" },
              { id: "s3", label: "Deploy" },
            ]}
          />
          <ToneTimeline
            items={[
              { id: "t1", title: "Schema validated", time: "19:40" },
              { id: "t2", title: "Deployed live", time: "19:45" },
            ]}
          />
          <ToneDescriptions
            items={[
              { label: "Version", value: "12.0.0" },
              { label: "Status", value: "Live" },
            ]}
          />
          <ToneTable>
            <ToneTableHeader>
              <ToneTableRow>
                <ToneTableHead>Token</ToneTableHead>
                <ToneTableHead>Contrast</ToneTableHead>
              </ToneTableRow>
            </ToneTableHeader>
            <ToneTableBody>
              <ToneTableRow>
                <ToneTableCell>--tone-ink-secondary</ToneTableCell>
                <ToneTableCell>11.7:1</ToneTableCell>
              </ToneTableRow>
            </ToneTableBody>
          </ToneTable>
          <ToneDataTable
            data={[{ id: "r1", name: "Button", layer: "L1" }]}
            getRowId={(r) => r.id}
            columns={[
              {
                id: "name",
                header: "Component",
                cell: (r) => r.name,
                sortable: true,
                sortValue: (r) => r.name,
              },
              { id: "layer", header: "Layer", cell: (r) => r.layer },
            ]}
          />
          <ToneStatusView
            status="empty"
            title="All checks passed"
            primaryAction={{ label: "Continue", onClick: () => {} }}
          />
        </main>
      </ToneLocaleProvider>
    );

    const results = await axe(container, AXE_CONFIG);
    expect(results.violations).toEqual([]);
  });

  it("reports zero axe violations across open-state overlays and pickers (Dialog, Sheet, Select, DropdownMenu, Popover, DatePicker)", async () => {
    // 1. Open ToneDialog
    render(
      <ToneLocaleProvider locale="en">
        <ToneDialog
          open
          onClose={() => {}}
          title="Delete release snapshot"
          description="This permanently removes snapshot #42 from edge storage."
          footer={<ToneButton variant="destructive">Delete</ToneButton>}
        >
          <p>Confirm removal before proceeding.</p>
        </ToneDialog>
      </ToneLocaleProvider>
    );
    const dialog = screen.getByRole("dialog", { name: "Delete release snapshot" });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect((await axe(dialog, AXE_CONFIG)).violations).toEqual([]);
    cleanup();

    // 2. Open ToneSheet
    render(
      <ToneLocaleProvider locale="en">
        <ToneSheet
          open
          onClose={() => {}}
          title="Workspace filters"
          description="Narrow active edge regions."
        >
          <ToneButton variant="secondary">Apply filters</ToneButton>
        </ToneSheet>
      </ToneLocaleProvider>
    );
    const sheet = screen.getByRole("dialog", { name: "Workspace filters" });
    expect(sheet.getAttribute("aria-modal")).toBe("true");
    expect((await axe(sheet, AXE_CONFIG)).violations).toEqual([]);
    cleanup();

    // 3. Open ToneSelect
    render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Select Overlay Accessibility</h1>
          <ToneSelect
            ariaLabel="Edge region"
            defaultValue="hnd1"
            options={[
              { value: "hnd1", label: "Tokyo" },
              { value: "sin1", label: "Singapore" },
              { value: "fra1", label: "Frankfurt", disabled: true },
            ]}
          />
        </main>
      </ToneLocaleProvider>
    );
    const selectTrigger = screen.getByRole("combobox", { name: "Edge region" });
    fireEvent.click(selectTrigger);
    const selectListbox = await screen.findByRole("listbox");
    expect(selectTrigger.getAttribute("aria-expanded")).toBe("true");
    expect((await axe(selectListbox, AXE_CONFIG)).violations).toEqual([]);
    cleanup();

    // 4. Open ToneDropdownMenu
    render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Menu Overlay Accessibility</h1>
          <ToneDropdownMenu
            open
            trigger={<ToneButton variant="secondary">Project actions</ToneButton>}
            items={[
              { id: "rename", label: "Rename workspace" },
              { id: "duplicate", label: "Duplicate" },
              { type: "separator" },
              { id: "delete", label: "Delete", destructive: true },
            ]}
          />
        </main>
      </ToneLocaleProvider>
    );
    const menu = await screen.findByRole("menu");
    expect((await axe(menu, AXE_CONFIG)).violations).toEqual([]);
    cleanup();

    // 5. Open TonePopover
    render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Popover Overlay Accessibility</h1>
          <TonePopover
            open
            title="Filter options"
            showClose
            trigger={<ToneButton variant="secondary">Filters</ToneButton>}
          >
            <p>Toggle active deployment stages.</p>
          </TonePopover>
        </main>
      </ToneLocaleProvider>
    );
    const popoverHeading = await screen.findByText("Filter options");
    const popoverSurface = popoverHeading.closest(".tone-glass-floating") as HTMLElement | null;
    expect(popoverSurface).not.toBeNull();
    expect((await axe(popoverSurface!, AXE_CONFIG)).violations).toEqual([]);
    cleanup();

    // 6. Open ToneDatePicker
    render(
      <ToneLocaleProvider locale="en">
        <main>
          <h1>Date Picker Overlay Accessibility</h1>
          <label id="a11y-date-label">Release date</label>
          <ToneDatePicker defaultValue="2026-12-14" aria-labelledby="a11y-date-label" />
        </main>
      </ToneLocaleProvider>
    );
    const dateBtn = screen.getByRole("button", { name: /Release date/i });
    fireEvent.click(dateBtn);
    const calendarGrid = await screen.findByRole("grid");
    const dateSurface =
      (calendarGrid.closest(".tone-glass-floating") as HTMLElement | null) ?? calendarGrid;
    expect((await axe(dateSurface, AXE_CONFIG)).violations).toEqual([]);
  });
});
