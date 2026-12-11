// @vitest-environment happy-dom

import { ToneLocaleProvider } from "@registry/systems/brands/tone/modules/portal";
import { ToneAccordion } from "@registry/systems/brands/tone/modules/ui/accordion";
import { ToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneBreadcrumb } from "@registry/systems/brands/tone/modules/ui/breadcrumb";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCard } from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneCodeBlock } from "@registry/systems/brands/tone/modules/ui/code-block";
import { ToneFileDropzone } from "@registry/systems/brands/tone/modules/ui/file-dropzone";
import { ToneIndexBar } from "@registry/systems/brands/tone/modules/ui/index-bar";
import { ToneInfiniteScroll } from "@registry/systems/brands/tone/modules/ui/infinite-scroll";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneListCell, ToneListGroup } from "@registry/systems/brands/tone/modules/ui/list-cell";
import { ToneMeter } from "@registry/systems/brands/tone/modules/ui/meter";
import { ToneMobileNavStack } from "@registry/systems/brands/tone/modules/ui/mobile-nav-stack";
import { ToneMobileSearchBar } from "@registry/systems/brands/tone/modules/ui/mobile-search-bar";
import { ToneNumberKeyboard } from "@registry/systems/brands/tone/modules/ui/number-keyboard";
import { TonePagination } from "@registry/systems/brands/tone/modules/ui/pagination";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneRadioGroup } from "@registry/systems/brands/tone/modules/ui/radio-group";
import { ToneRichTextEditor } from "@registry/systems/brands/tone/modules/ui/rich-text-editor";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneStickyActionBar } from "@registry/systems/brands/tone/modules/ui/sticky-action-bar";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTabPanel, ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import { ToneWheelPicker } from "@registry/systems/brands/tone/modules/ui/wheel-picker";
import { cleanup, render } from "@testing-library/react";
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
});
