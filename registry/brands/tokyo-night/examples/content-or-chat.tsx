import { Play, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknLspWindow,
  TknSkylinePicker,
  TknTabs,
  TknToggle,
  tknSkylineClass,
  type TknCodeLine,
  type TknLocale,
  type TknSkylineId,
} from "../primitives";

type SplitFileId = "init" | "lualine" | "highlights";

const SPLIT_BUFFERS: Record<SplitFileId, { file: string; lines: TknCodeLine[] }> = {
  init: {
    file: "~/.config/nvim/init.lua",
    lines: [
      { tokens: [{ text: "-- YoruGrid Neovim Bootstrap (Night / Storm / Day)", tone: "muted" }] },
      {
        tokens: [
          { text: "local ", tone: "violet" },
          { text: "tokyonight ", tone: "plain" },
          { text: "= ", tone: "muted" },
          { text: "require", tone: "blue" },
          { text: '("tokyonight")', tone: "green" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "tokyonight.", tone: "plain" },
          { text: "setup", tone: "blue" },
          { text: "({ style = ", tone: "plain" },
          { text: '"night"', tone: "amber" },
          { text: ", transparent = ", tone: "plain" },
          { text: "false", tone: "amber" },
          { text: " })", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "vim.cmd.", tone: "teal" },
          { text: "colorscheme", tone: "blue" },
          { text: '("tokyonight")', tone: "green" },
        ],
      },
    ],
  },
  lualine: {
    file: "lua/plugins/lualine.lua",
    lines: [
      { tokens: [{ text: "-- Rail Statusline Configuration", tone: "muted" }] },
      {
        tokens: [
          { text: "return ", tone: "violet" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "  theme ", tone: "teal" },
          { text: '= "tokyonight"', tone: "green" },
          { text: ", section_separators = ", tone: "plain" },
          { text: '""', tone: "amber" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  sections ", tone: "teal" },
          { text: "= { lualine_a = { ", tone: "plain" },
          { text: '"mode"', tone: "green" },
          { text: " }, lualine_b = { ", tone: "plain" },
          { text: '"branch"', tone: "cyan" },
          { text: " } },", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  highlights: {
    file: "src/skylineTokens.ts",
    lines: [
      { tokens: [{ text: "// Tokyo Night AA Token Verification Table", tone: "muted" }] },
      {
        tokens: [
          { text: "export const ", tone: "violet" },
          { text: "TOKYO_NIGHT ", tone: "cyan" },
          { text: "= {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  night: ", tone: "teal" },
          { text: '"#1a1b26"', tone: "green" },
          { text: ", storm: ", tone: "teal" },
          { text: '"#24283b"', tone: "green" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "  day:   ", tone: "teal" },
          { text: '"#e1e2e7"', tone: "green" },
          { text: ", ink:   ", tone: "teal" },
          { text: '"#2a324b"', tone: "amber" },
          { text: ",", tone: "muted" },
        ],
      },
      { tokens: [{ text: "} as const;", tone: "plain" }] },
    ],
  },
};

export default function TokyoNightContent({ locale = "zh" }: { locale?: TknLocale }) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [fileId, setFileId] = React.useState<SplitFileId>("init");
  const [highlightActive, setHighlightActive] = React.useState(true);
  const [healthLog, setHealthLog] = React.useState<string[]>([
    ":checkhealth tokyonight -> OK (Night #1A1B26 / Storm #24283B / Day #E1E2E7)",
    ":Lazy sync -> 4/4 plugin highlight groups compiled in 14ms",
  ]);

  const current = SPLIT_BUFFERS[fileId];
  const lines = highlightActive
    ? current.lines
    : current.lines.map((l) => ({ ...l, active: false }));

  const runHealth = () => {
    setHealthLog((prev) => [
      ...prev.slice(-4),
      `:checkhealth --buf=${fileId} --skyline=${skyline} -> OK (all tokens >= 5.21:1 AA)`,
    ]);
  };

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="tkn-card mb-6 flex flex-wrap items-center justify-between gap-3 p-4">
          <TknTabs<SplitFileId>
            value={fileId}
            onChange={setFileId}
            options={[
              { value: "init", label: "INIT.LUA" },
              { value: "lualine", label: "LUALINE" },
              { value: "highlights", label: "TOKENS.TS" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <label className="tkn-mono inline-flex items-center gap-2 text-[11px] text-[var(--tkn-ink-sub)]">
              <span>{isZh ? "激活行高亮" : "Active Line"}</span>
              <TknToggle
                checked={highlightActive}
                onChange={setHighlightActive}
                ariaLabel={isZh ? "切换激活行背景" : "Toggle active line highlight"}
              />
            </label>
            <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <TknLspWindow
              filename={current.file}
              badge={`SKYLINE · ${skyline.toUpperCase()}`}
              lines={lines}
              footer={
                <div className="tkn-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--tkn-ink-muted)]">
                  <span>JetBrains Mono · Neovim 0.11</span>
                  <span className="text-[var(--tkn-teal-text)]">LSP HEALTHY</span>
                </div>
              }
            />
          </div>

          <aside className="min-w-0 space-y-4 lg:col-span-5">
            <div className="tkn-card p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <TknBadge tone="accent">
                  <TknIcon icon={Terminal} size="xs" />
                  <span>:CHECKHEALTH</span>
                </TknBadge>
                <TknButton size="sm" variant="teal" onClick={runHealth}>
                  <TknIcon icon={Play} size="xs" />
                  <span>{isZh ? "运行健康检查" : "Run Check"}</span>
                </TknButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--tkn-bg-deep)",
                  borderColor: "var(--tkn-border)",
                  borderRadius: "var(--tkn-radius-ctrl)",
                }}
                className="tkn-mono max-h-56 space-y-2 overflow-y-auto border p-3 text-[11px] leading-relaxed"
              >
                {healthLog.map((line, i) => (
                  <div key={i} className="text-[var(--tkn-ink-sub)]">
                    <span className="text-[var(--tkn-teal-text)]">● </span>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="tkn-storm p-4">
              <div className="tkn-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase text-[var(--tkn-violet-text)]">
                <TknIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "Treesitter 捕获色板" : "TREESITTER CAPTURE MAP"}</span>
              </div>
              <div className="tkn-mono grid grid-cols-2 gap-2 text-[11px]">
                <div className="text-[var(--tkn-violet-text)]">@keyword → Violet</div>
                <div className="text-[var(--tkn-blue-text)]">@function → Blue</div>
                <div className="text-[var(--tkn-teal-text)]">@property → Teal</div>
                <div className="text-[var(--tkn-cyan-text)]">@type → Cyan</div>
                <div className="text-[var(--tkn-green-text)]">@string → Green</div>
                <div className="text-[var(--tkn-amber-text)]">@number → Amber</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
