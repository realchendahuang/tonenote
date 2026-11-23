import { CheckCircle2, Code2, MessageSquare, Send, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  RadixBadge,
  RadixButton,
  type RadixButtonVariant,
  RadixCard,
  type RadixCardVariant,
  RadixSegmented,
  type RadixSize,
  RadixSwitch,
  ScaleFrameMark,
} from "../primitives";

interface ColorRfcNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  body: { zh: string; en: string };
  approved?: boolean;
}

const INITIAL_NOTES: ColorRfcNote[] = [
  {
    id: "rdx-rfc-1",
    author: "Clara Lind",
    role: { zh: "色彩系统架构师", en: "Color Systems Lead" },
    time: "14:12",
    body: {
      zh: "已校准暗色 Iris 10 悬停态为 #6464DB（4.79:1 AA），避免亮过头导致白字对比度跌破 4.5:1 门槛。",
      en: "Calibrated Dark Iris 10 hover to #6464DB (4.79:1 AA) so white button labels never drop below 4.5:1.",
    },
    approved: true,
  },
  {
    id: "rdx-rfc-2",
    author: "Zhou Ming",
    role: { zh: "前端核心工程师", en: "Staff Frontend" },
    time: "14:38",
    body: {
      zh: "半透明 surface 卡片通过 --rdx-bg-glass 与 blur(12px) 在 #FCFCFD / #111113 画布上合成后，Slate 11 文本仍保持 5.94:1 与 8.53:1。",
      en: "Translucent surface cards (--rdx-bg-glass + blur 12px) preserve 5.94:1 Light and 8.53:1 Dark contrast for Slate 11 muted text.",
    },
    approved: true,
  },
];

export default function RadixContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [btnVariant, setBtnVariant] = React.useState<
    "classic" | "solid" | "soft" | "surface" | "outline"
  >("classic");
  const [cardVariant, setCardVariant] = React.useState<RadixCardVariant>("surface");
  const [size, setSize] = React.useState<RadixSize>("md");
  const [loading, setLoading] = React.useState(false);
  const [disabled, setDisabled] = React.useState(false);

  const [notes, setNotes] = React.useState<ColorRfcNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `rdx-rfc-${Date.now()}`,
        author: isZh ? "当前评审者" : "Active Reviewer",
        role: { zh: "设计工程师", en: "Design Engineer" },
        time: "15:04",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  const tokenMap: Record<
    "classic" | "solid" | "soft" | "surface" | "outline",
    { bg: string; fg: string; shadow: string }
  > = {
    classic: { bg: "--rdx-primary", fg: "--rdx-ink-on-primary", shadow: "--rdx-shadow-classic" },
    solid: { bg: "--rdx-primary", fg: "--rdx-ink-on-primary", shadow: "none" },
    soft: { bg: "--rdx-primary-soft", fg: "--rdx-primary-ink-soft", shadow: "none" },
    surface: { bg: "--rdx-bg-glass", fg: "--rdx-primary-ink", shadow: "none" },
    outline: { bg: "transparent", fg: "--rdx-primary-ink", shadow: "none" },
  };

  const activeMap = tokenMap[btnVariant];

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{ borderColor: "var(--rdx-border)" }}
        className="rdx-glass border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ScaleFrameMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "材质变体演练场与色彩 RFC 评审" : "Material Sandbox & Color RFC"}
            </span>
          </div>
          <RadixBadge tone="iris" variant="soft">
            RFC-152 · 12-Step Iris
          </RadixBadge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Live Material & Button Sandbox */}
          <RadixCard variant={cardVariant} className="space-y-5 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sliders size={15} style={{ color: "var(--rdx-primary-ink)" }} />
                <h1 className="text-base font-bold">
                  {isZh ? "材质与按钮变体沙箱" : "Material & Variant Sandbox"}
                </h1>
              </div>
              <RadixBadge tone="indigo" variant="surface">
                {cardVariant}
              </RadixBadge>
            </div>

            <div
              style={{
                backgroundColor: "var(--rdx-bg-subtle)",
                borderColor: "var(--rdx-border)",
                borderRadius: "var(--rdx-radius-4)",
              }}
              className="flex min-h-[120px] flex-col items-center justify-center gap-3 border p-6"
            >
              <RadixButton
                variant={btnVariant as RadixButtonVariant}
                size={size}
                loading={loading}
                disabled={disabled}
              >
                <Sparkles size={13} />
                <span>{isZh ? "同步 12 阶色标" : "Sync 12-Step Tokens"}</span>
              </RadixButton>
              <span
                style={{ color: "var(--rdx-ink-muted)", fontFamily: "var(--rdx-font-mono)" }}
                className="text-[11px]"
              >
                {`<RadixButton variant="${btnVariant}" size="${size}" />`}
              </span>
            </div>

            <div className="space-y-3.5">
              <div className="space-y-1.5">
                <div style={{ color: "var(--rdx-ink-secondary)" }} className="text-xs font-medium">
                  {isZh ? "按钮变体（Button Variant）" : "Button Variant"}
                </div>
                <RadixSegmented
                  ariaLabel="Button material variant"
                  value={btnVariant}
                  onChange={setBtnVariant}
                  options={[
                    { value: "classic", label: "classic" },
                    { value: "solid", label: "solid" },
                    { value: "soft", label: "soft" },
                    { value: "surface", label: "surface" },
                    { value: "outline", label: "outline" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div
                    style={{ color: "var(--rdx-ink-secondary)" }}
                    className="text-xs font-medium"
                  >
                    {isZh ? "卡片材质（Card）" : "Card Material"}
                  </div>
                  <RadixSegmented
                    ariaLabel="Card surface variant"
                    value={cardVariant}
                    onChange={setCardVariant}
                    options={[
                      { value: "classic", label: "classic" },
                      { value: "surface", label: "surface" },
                      { value: "soft", label: "soft" },
                    ]}
                  />
                </div>
                <div className="space-y-1.5">
                  <div
                    style={{ color: "var(--rdx-ink-secondary)" }}
                    className="text-xs font-medium"
                  >
                    {isZh ? "尺寸标尺（Size）" : "Size"}
                  </div>
                  <RadixSegmented
                    ariaLabel="Button size"
                    value={size}
                    onChange={setSize}
                    options={[
                      { value: "xs", label: "1" },
                      { value: "sm", label: "2" },
                      { value: "md", label: "3" },
                      { value: "lg", label: "4" },
                    ]}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <RadixSwitch
                  checked={loading}
                  onChange={setLoading}
                  label={isZh ? "加载态" : "Loading"}
                />
                <RadixSwitch
                  checked={disabled}
                  onChange={setDisabled}
                  label={isZh ? "禁用态" : "Disabled"}
                />
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--rdx-bg-surface)",
                borderColor: "var(--rdx-border)",
                borderRadius: "var(--rdx-radius-4)",
                fontFamily: "var(--rdx-font-mono)",
              }}
              className="space-y-1.5 border p-3.5 text-xs"
            >
              <div
                style={{ color: "var(--rdx-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-semibold"
              >
                <Code2 size={13} />
                <span>{isZh ? "绑定 12 阶令牌映射" : "Resolved 12-Step Token Bindings"}</span>
              </div>
              <div>
                <span style={{ color: "var(--rdx-ink-muted)" }}>background: </span>
                <span style={{ color: "var(--rdx-primary-ink)" }}>{activeMap.bg}</span>
              </div>
              <div>
                <span style={{ color: "var(--rdx-ink-muted)" }}>color: </span>
                <span style={{ color: "var(--rdx-primary-ink)" }}>{activeMap.fg}</span>
              </div>
              <div>
                <span style={{ color: "var(--rdx-ink-muted)" }}>box-shadow: </span>
                <span style={{ color: "var(--rdx-primary-ink)" }}>{activeMap.shadow}</span>
              </div>
            </div>
          </RadixCard>

          {/* Right: Color Engineering RFC Discussion Stream */}
          <RadixCard
            variant="surface"
            className="flex flex-col justify-between gap-4 p-5 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare size={15} style={{ color: "var(--rdx-primary-ink)" }} />
                  <h2 className="text-base font-bold">
                    {isZh ? "色彩工程 RFC 评审流" : "Color Engineering RFC Stream"}
                  </h2>
                </div>
                <RadixBadge tone="success" variant="soft">
                  {notes.length} {isZh ? "条评审" : "notes"}
                </RadixBadge>
              </div>

              <div className="space-y-3">
                {notes.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--rdx-bg-surface)",
                      borderColor: "var(--rdx-border)",
                      borderRadius: "var(--rdx-radius-4)",
                    }}
                    className="space-y-2 border p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold">{item.author}</span>
                        <RadixBadge tone="neutral" variant="soft">
                          {isZh ? item.role.zh : item.role.en}
                        </RadixBadge>
                        {item.approved && (
                          <RadixBadge tone="success" variant="surface">
                            <CheckCircle2 size={11} />
                            <span>{isZh ? "已签核" : "Approved"}</span>
                          </RadixBadge>
                        )}
                      </div>
                      <span
                        style={{
                          color: "var(--rdx-ink-muted)",
                          fontFamily: "var(--rdx-font-mono)",
                        }}
                        className="rdx-tabular text-[11px]"
                      >
                        {item.time}
                      </span>
                    </div>
                    <p
                      style={{ color: "var(--rdx-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? item.body.zh : item.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ borderColor: "var(--rdx-border)" }}
              className="space-y-2.5 border-t pt-4"
            >
              <label
                htmlFor="rdx-rfc-input"
                style={{ color: "var(--rdx-ink)" }}
                className="block text-xs font-medium"
              >
                {isZh ? "追加色彩与对比度评审意见" : "Add Color & Contrast Review Note"}
              </label>
              <textarea
                id="rdx-rfc-input"
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "输入关于 12 阶 Slate/Iris 步进或毛玻璃透明度的意见..."
                    : "Comment on 12-step Slate/Iris ramp or translucent glass surfaces..."
                }
                style={{
                  backgroundColor: "var(--rdx-bg-surface)",
                  color: "var(--rdx-ink)",
                  borderColor: "var(--rdx-border-strong)",
                  borderRadius: "var(--rdx-radius-3)",
                }}
                className="rdx-ctrl rdx-focus w-full resize-none border p-2.5 text-xs leading-relaxed"
              />
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--rdx-ink-muted)" }} className="text-[11px]">
                  {isZh ? "支持实时对比度校验追踪" : "Tracked in live contrast log"}
                </span>
                <RadixButton type="submit" variant="classic" size="sm" disabled={!draft.trim()}>
                  <Send size={12} />
                  <span>{isZh ? "发布意见" : "Post Note"}</span>
                </RadixButton>
              </div>
            </form>
          </RadixCard>
        </div>
      </main>
    </div>
  );
}
