import { Play, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  SynBadge,
  SynButton,
  SynChannelPicker,
  SynHorizonGrid,
  SynIcon,
  SynRackMonitor,
  SynTabs,
  SynToggle,
  synChannelClass,
  type SynChannelId,
  type SynCodeLine,
  type SynLocale,
} from "../primitives";

type LabBufferId = "css" | "shader" | "voice";

const LAB_BUFFERS: Record<LabBufferId, { file: string; lines: SynCodeLine[] }> = {
  css: {
    file: "themes/synthwave84.css",
    lines: [
      { tokens: [{ text: "/* SynthWave '84 Outrun · Dual Polarity Spec */", tone: "muted" }] },
      {
        tokens: [
          { text: ".dark ", tone: "magenta" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "  --syn-bg", tone: "cyan" },
          { text: ": ", tone: "muted" },
          { text: "#262335", tone: "gold" },
          { text: "; ", tone: "muted" },
          { text: "/* twilight canvas */", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --syn-magenta-text", tone: "cyan" },
          { text: ": ", tone: "muted" },
          { text: "#ff99e5", tone: "magenta" },
          { text: "; ", tone: "muted" },
          { text: "/* 7.96:1 AA */", tone: "mint" },
        ],
      },
      {
        tokens: [
          { text: "  --syn-cyan-text", tone: "cyan" },
          { text: ": ", tone: "muted" },
          { text: "#36f9f6", tone: "cyan" },
          { text: "; ", tone: "muted" },
          { text: "/* 11.67:1 AAA */", tone: "mint" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
  shader: {
    file: "shaders/horizonGrid.glsl",
    lines: [
      { tokens: [{ text: "// Outrun 1984 Perspective Sun-Grid Fragment", tone: "muted" }] },
      {
        tokens: [
          { text: "uniform float ", tone: "violet" },
          { text: "uTempoBpm", tone: "cyan" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "vec2 ", tone: "magenta" },
          { text: "gridUv ", tone: "plain" },
          { text: "= vec2(uv.x / z, 1.0 / z + uTime * ", tone: "plain" },
          { text: "0.42", tone: "gold" },
          { text: ");", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "vec3 ", tone: "magenta" },
          { text: "horizonGlow ", tone: "mint" },
          { text: "= mix(uMagenta, uLaserCyan, smoothstep(0.0, 1.0, uv.x));", tone: "plain" },
        ],
      },
    ],
  },
  voice: {
    file: "dsp/polyVoice.ts",
    lines: [
      { tokens: [{ text: "// Solstice '84 · 6-Voice Detuned Saw Engine", tone: "muted" }] },
      {
        tokens: [
          { text: "export function ", tone: "magenta" },
          { text: "triggerChord", tone: "mint" },
          { text: "(notes: ", tone: "plain" },
          { text: "number[]", tone: "cyan" },
          { text: ") {", tone: "plain" },
        ],
      },
      {
        active: true,
        tokens: [
          { text: "  return ", tone: "magenta" },
          { text: "notes.map((midi) => ", tone: "plain" },
          { text: "440 * Math.pow(2, (midi - 69) / 12)", tone: "gold" },
          { text: ");", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ],
  },
};

export default function SynthwaveContentLab({ locale = "zh" }: { locale?: SynLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SynChannelId>("magenta");
  const [buffer, setBuffer] = React.useState<LabBufferId>("css");
  const [gridLive, setGridLive] = React.useState(true);
  const [borderHalo, setBorderHalo] = React.useState(true);
  const [logs, setLogs] = React.useState<string[]>([
    "[19:84:02] solstice84: twilight indigo #262335 / sunset paper #fcf5ee ready",
    "[19:84:04] contrast: 24/24 channel pairs verified >= 4.5:1 WCAG AA",
  ]);
  const [running, setRunning] = React.useState(false);

  const runDiagnostics = () => {
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      setLogs((prev) => [
        ...prev.slice(-3),
        `[19:84:${String(10 + prev.length).padStart(2, "0")}] render(${LAB_BUFFERS[buffer].file}): channel=${channel}, grid=${gridLive ? "cruise" : "static"}, halo=${borderHalo ? "chrome" : "flat"} -> OK (0.38ms)`,
      ]);
    }, 380);
  };

  return (
    <div className={`syn-root ${synChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Header */}
        <div className="syn-card flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="min-w-0">
            <div className="syn-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--syn-accent-text)] uppercase">
              {isZh ? "签名交互场景 · 着色器与主题试音室" : "SIGNATURE LAB · SHADER & THEME DECK"}
            </div>
            <h1 className="syn-display mt-0.5 text-xl font-bold text-[var(--syn-ink)]">
              {isZh ? "地平线着色器与 SynthWave '84 实验室" : "Horizon Shader & SynthWave '84 Lab"}
            </h1>
          </div>
          <SynChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </div>

        {/* Interactive Split Deck */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SynTabs
                value={buffer}
                onChange={setBuffer}
                ariaLabel={isZh ? "代码缓冲区" : "Code buffers"}
                items={[
                  { id: "css", label: "synthwave84.css" },
                  { id: "shader", label: "horizonGrid.glsl" },
                  { id: "voice", label: "polyVoice.ts" },
                ]}
              />
              <SynButton size="sm" variant="accent" loading={running} onClick={runDiagnostics}>
                <SynIcon icon={Play} size="xs" />
                {isZh ? "运行渲染诊断" : "Run Render Check"}
              </SynButton>
            </div>

            <div
              style={{
                boxShadow: borderHalo ? "var(--syn-glow-ring)" : "none",
                borderRadius: "var(--syn-radius-card)",
              }}
            >
              <SynRackMonitor
                title={LAB_BUFFERS[buffer].file}
                lines={LAB_BUFFERS[buffer].lines}
                statusLeft={`BUFFER: ${buffer.toUpperCase()}`}
                statusRight={borderHalo ? "CHROME HALO: ON" : "CHROME HALO: FLAT"}
              />
            </div>

            {/* Diagnostic Console Output */}
            <div className="syn-card space-y-2.5 p-4">
              <div className="flex items-center justify-between">
                <span className="syn-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--syn-cyan-text)]">
                  <SynIcon icon={Terminal} size="xs" />
                  {isZh ? "机架诊断控制台" : "Rack Diagnostic Output"}
                </span>
                <SynBadge tone="mint">0 ERRORS</SynBadge>
              </div>
              <div className="syn-mono space-y-1 overflow-x-auto rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border)] bg-[var(--syn-bg-deep)] p-3 text-[11px] leading-relaxed text-[var(--syn-ink-sub)]">
                {logs.map((entry, idx) => (
                  <div key={idx} className="whitespace-nowrap">
                    {entry}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Horizon Preview & Calibration Toggles */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <SynHorizonGrid
              animated={gridLive}
              bpm={buffer === "shader" ? 128 : 118}
              label={isZh ? "实时地平线渲染器" : "LIVE HORIZON RENDERER"}
            />

            <div className="syn-card divide-y divide-[var(--syn-border-faint)] px-4 py-2">
              <SynToggle
                checked={gridLive}
                onChange={setGridLive}
                label={isZh ? "透视网格激光巡航" : "Perspective Grid Laser Cruise"}
                description={
                  isZh
                    ? "启用纯 CSS 线性地平线推进动画，遵循减少动效偏好。"
                    : "Runs pure-CSS perspective grid travel while respecting reduced motion."
                }
              />
              <SynToggle
                checked={borderHalo}
                onChange={setBorderHalo}
                label={isZh ? "克制边框镀铬辉光" : "Restrained Chrome Border Halo"}
                description={
                  isZh
                    ? "仅作用于监视器外框，严禁对正文与数字施加模糊文字阴影。"
                    : "Applies strictly to monitor chrome frames — never blurs body copy."
                }
              />
            </div>

            <div className="syn-deck space-y-2.5 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--syn-gold-text)]">
                <SynIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "设计防线提醒" : "Outrun Legibility Note"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--syn-ink-sub)]">
                {isZh
                  ? "与 90 年代浅粉蒸汽波不同，SynthWave '84 坚持暮色靛紫（#262335）与锐利激光线条；所有代码字符和状态芯片都通过 --syn-*-text 双极变量映射，保证明暗切换零对比度塌陷。"
                  : "Unlike pastel 90s mallsoft, SynthWave '84 pairs deep twilight indigo (#262335) with razor-sharp horizon lines; every syntax token routes through --syn-*-text for effortless dual-mode AA contrast."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
