import * as React from "react";
import { AlertCircle, Check, KeyRound, Mail, PenTool, Sparkles } from "lucide-react";
import {
  HIGHLIGHTER_TOKENS,
  SketchButton,
  SketchDoodle,
  SketchHighlight,
  SketchIcon,
  SketchInput,
  SketchMark,
  SketchPaperSurface,
  SketchPaperSwitcher,
  SketchStickyNote,
  SketchTape,
  SketchToggle,
  roughnessClass,
  type HighlighterColor,
  type PaperMode,
  type SketchRoughness,
} from "../primitives";

type AuthLocale = "zh" | "en";
type PenNib = "fine" | "marker" | "chalk";

export default function HandDrawnAuthSettings({
  locale = "zh",
}: {
  locale?: AuthLocale;
}) {
  const isZh = locale === "zh";

  // Paper-Slip Sign-In state
  const [email, setEmail] = React.useState("lin.sketch@doodlepad.studio");
  const [passphrase, setPassphrase] = React.useState("butter-grid-2026");
  const [keepOpen, setKeepOpen] = React.useState(true);
  const [stampedIn, setStampedIn] = React.useState(false);
  const [stamping, setStamping] = React.useState(false);
  const [errors, setErrors] = React.useState<{ email?: string; passphrase?: string }>({});

  // Pen-Style & Notebook Preferences
  const [defaultPaper, setDefaultPaper] = React.useState<PaperMode>("dots");
  const [penNib, setPenNib] = React.useState<PenNib>("marker");
  const [favoriteHl, setFavoriteHl] = React.useState<HighlighterColor>("yellow");
  const [wobblyBorders, setWobblyBorders] = React.useState(true);
  const [stickyTilt, setStickyTilt] = React.useState(true);
  const [pencilBounce, setPencilBounce] = React.useState(true);

  const roughness: SketchRoughness = wobblyBorders
    ? penNib === "chalk"
      ? "wild"
      : "sketchy"
    : "neat";

  const COLORS: HighlighterColor[] = ["yellow", "mint", "coral", "sky"];

  const NIB_SPECS: Record<PenNib, { stroke: string; zh: string; en: string }> = {
    fine: { stroke: "0.4mm", zh: "细针管笔 (0.4mm)", en: "Fineliner (0.4mm)" },
    marker: { stroke: "0.7mm", zh: "圆头马克笔 (0.7mm)", en: "Felt Marker (0.7mm)" },
    chalk: { stroke: "1.2mm", zh: "粗粉笔 (1.2mm)", en: "Chalk Stick (1.2mm)" },
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { email?: string; passphrase?: string } = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = isZh
        ? "请输入有效的手账邮箱（含 @ 与域名）。"
        : "Enter a valid notebook email with @ and a domain.";
    }
    if (passphrase.trim().length < 6) {
      nextErr.passphrase = isZh
        ? "手写口令至少需要 6 位字符。"
        : "Passphrase must be at least 6 characters long.";
    }
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      setStampedIn(false);
      return;
    }
    setErrors({});
    setStamping(true);
    window.setTimeout(() => {
      setStamping(false);
      setStampedIn(true);
    }, 280);
  };

  const applySampleSlip = () => {
    setEmail("lin.sketch@doodlepad.studio");
    setPassphrase("butter-grid-2026");
    setErrors({});
  };

  return (
    <SketchPaperSurface paper={defaultPaper}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Banner */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SketchMark className="h-8 w-8" />
            <div>
              <h1 className="skt-display text-2xl font-bold text-[var(--skt-ink)] sm:text-3xl">
                {isZh ? "手写纸条登录 & 笔具偏好台" : "Paper-Slip Sign-In & Pen-Style Studio"}
              </h1>
              <p className="skt-hand text-sm text-[var(--skt-ink-muted)]">
                {isZh
                  ? "调整你的默认纸纹、针管笔粗细与荧光笔色号，右侧便签实时预览！"
                  : "Customize your default sheet, nib width, and highlighter swatch with live slip preview!"}
              </p>
            </div>
          </div>
          <SketchPaperSwitcher value={defaultPaper} onChange={setDefaultPaper} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Taped Paper-Slip Sign-In Card */}
          <section className="min-w-0 lg:col-span-5">
            <div className="px-1 pt-3">
              <div
                style={{
                  backgroundColor: "var(--skt-bg-elevated)",
                  boxShadow: "var(--skt-shadow)",
                  transform: stickyTilt ? "rotate(-0.8deg)" : "none",
                }}
                className={`${roughnessClass(roughness)} skt-bounce relative p-6 sm:p-7`}
              >
                <SketchTape
                  tilt="2deg"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2"
                />

                <div className="mb-5 flex items-center justify-between gap-2">
                  <div>
                    <SketchHighlight color={favoriteHl}>
                      {isZh ? "笔记本通行纸条" : "NOTEBOOK PAPER SLIP"}
                    </SketchHighlight>
                    <h2 className="skt-display mt-2 text-2xl font-bold text-[var(--skt-ink)]">
                      {isZh ? "翻开我的手账本" : "Open My Sketchbook"}
                    </h2>
                  </div>
                  <SketchDoodle
                    kind={stampedIn ? "check-loop" : "bookmark"}
                    className="h-9 w-9"
                  />
                </div>

                <form onSubmit={handleSignIn} noValidate className="space-y-4">
                  {errors.email || errors.passphrase ? (
                    <div
                      role="alert"
                      style={{
                        backgroundColor: "var(--skt-hl-coral)",
                        color: "var(--skt-hl-coral-ink)",
                        borderColor: "var(--skt-pen-red)",
                      }}
                      className="skt-wobble-neat skt-wiggle flex flex-wrap items-center justify-between gap-2 p-3 text-xs font-semibold"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <SketchIcon icon={AlertCircle} size="xs" />
                        <span>
                          {isZh ? "盖章前请先修正红笔标出的项目。" : "Fix the highlighted fields before stamping."}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={applySampleSlip}
                        className="cursor-pointer underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skt-accent)]"
                      >
                        {isZh ? "一键填入有效示例" : "Fill Valid Slip"}
                      </button>
                    </div>
                  ) : null}

                  <SketchInput
                    id="skt-email"
                    type="email"
                    label={isZh ? "手账邮箱" : "Notebook Email"}
                    icon={<SketchIcon icon={Mail} size="xs" />}
                    value={email}
                    error={errors.email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setStampedIn(false);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                  />

                  <SketchInput
                    id="skt-pass"
                    type="password"
                    label={isZh ? "手写口令" : "Sketch Passphrase"}
                    icon={<SketchIcon icon={KeyRound} size="xs" />}
                    value={passphrase}
                    error={errors.passphrase}
                    className="skt-mono"
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      setStampedIn(false);
                      if (errors.passphrase) setErrors((p) => ({ ...p, passphrase: undefined }));
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setKeepOpen((v) => !v)}
                    className="flex cursor-pointer items-center gap-2.5 pt-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skt-accent)]"
                  >
                    <span
                      style={{
                        borderColor: "var(--skt-stroke)",
                        backgroundColor: keepOpen
                          ? "var(--skt-hl-mint)"
                          : "var(--skt-bg-surface)",
                        color: keepOpen ? "var(--skt-hl-mint-ink)" : "transparent",
                      }}
                      className="skt-bounce flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2"
                    >
                      <SketchIcon icon={Check} size="xs" />
                    </span>
                    <span className="skt-hand text-sm text-[var(--skt-ink-secondary)]">
                      {isZh ? "在这台书桌上保持手账翻开" : "Keep my sketchbook open at this desk"}
                    </span>
                  </button>

                  <div className="pt-2">
                    <SketchButton
                      type="submit"
                      variant={stampedIn ? "mint" : favoriteHl}
                      roughness={roughness}
                      loading={stamping}
                      className="w-full"
                    >
                      <SketchIcon icon={stampedIn ? Check : Sparkles} size="sm" />
                      <span>
                        {stamping
                          ? isZh
                            ? "正在盖章..."
                            : "Stamping slip..."
                          : stampedIn
                            ? isZh
                              ? "已盖章进入手账本！"
                              : "Stamped & Signed In!"
                            : isZh
                              ? "盖章登录"
                              : "Stamp Paper Slip"}
                      </span>
                    </SketchButton>
                  </div>
                </form>

                {stampedIn ? (
                  <div
                    style={{
                      backgroundColor: "var(--skt-hl-mint)",
                      color: "var(--skt-hl-mint-ink)",
                    }}
                    className="skt-wobble-neat skt-pop mt-5 p-3.5 text-xs leading-relaxed"
                  >
                    <strong>{isZh ? "欢迎回来！" : "Welcome back!"}</strong>{" "}
                    {isZh
                      ? `已为 ${email} 载入 ${defaultPaper.toUpperCase()} 纸纹与 ${NIB_SPECS[penNib].zh}。`
                      : `Loaded ${defaultPaper.toUpperCase()} paper & ${NIB_SPECS[penNib].en} for ${email}.`}
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          {/* RIGHT: Pen-Style & Paper Preferences + Live Preview Sticky */}
          <section className="min-w-0 space-y-6 lg:col-span-7">
            <div
              style={{
                backgroundColor: "var(--skt-bg-elevated)",
                boxShadow: "var(--skt-shadow)",
              }}
              className={`${roughnessClass(roughness)} space-y-6 p-5 sm:p-6`}
            >
              {/* Pen Nib Picker */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <SketchIcon icon={PenTool} size="sm" />
                  <h2 className="skt-display text-lg font-bold text-[var(--skt-ink)]">
                    {isZh ? "选择你的手绘笔尖" : "Choose Your Sketch Pen Nib"}
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(["fine", "marker", "chalk"] as PenNib[]).map((nib) => {
                    const active = penNib === nib;
                    return (
                      <button
                        key={nib}
                        type="button"
                        onClick={() => setPenNib(nib)}
                        style={{
                          backgroundColor: active
                            ? HIGHLIGHTER_TOKENS[favoriteHl].bg
                            : "var(--skt-bg-surface)",
                          color: active
                            ? HIGHLIGHTER_TOKENS[favoriteHl].ink
                            : "var(--skt-ink)",
                          boxShadow: active ? "var(--skt-shadow-sm)" : "none",
                        }}
                        className="skt-wobble-neat skt-bounce cursor-pointer p-3 text-left"
                      >
                        <div className="skt-display text-sm font-bold">
                          {isZh ? NIB_SPECS[nib].zh : NIB_SPECS[nib].en}
                        </div>
                        <div className="skt-mono mt-1 text-[11px] opacity-80">
                          STROKE {NIB_SPECS[nib].stroke}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Favorite Highlighter Swatch */}
              <div
                style={{ borderColor: "var(--skt-stroke-soft)" }}
                className="border-t-2 border-dashed pt-5"
              >
                <div className="skt-display mb-3 text-base font-bold text-[var(--skt-ink)]">
                  {isZh ? "默认荧光马克笔色号" : "Default Highlighter Swatch"}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {COLORS.map((c) => {
                    const tok = HIGHLIGHTER_TOKENS[c];
                    const active = favoriteHl === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setFavoriteHl(c)}
                        style={{
                          backgroundColor: tok.bg,
                          color: tok.ink,
                          boxShadow: active ? "var(--skt-shadow-sm)" : "none",
                        }}
                        className="skt-wobble-neat skt-bounce skt-hand inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-sm font-bold"
                      >
                        <span
                          style={{ backgroundColor: tok.dot, borderColor: "var(--skt-stroke)" }}
                          className="h-3 w-3 rounded-full border-2"
                        />
                        <span>{isZh ? tok.labelZh : tok.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tactile Sketch Toggles */}
              <div
                style={{ borderColor: "var(--skt-stroke-soft)" }}
                className="divide-y divide-dashed border-t-2 border-dashed pt-2"
              >
                {[
                  {
                    label: isZh ? "有机抖动手绘边框" : "Organic Wobbly Borders",
                    desc: isZh
                      ? "保留自然随性的手绘笔触轮廓，告别刻板方框"
                      : "Keep natural hand-drawn pen contours instead of rigid frames",
                    checked: wobblyBorders,
                    set: setWobblyBorders,
                    color: "yellow" as HighlighterColor,
                  },
                  {
                    label: isZh ? "和纸胶带便签 ±1.5° 微倾" : "±1.5° Masking-Tape Sticky Tilt",
                    desc: isZh
                      ? "让卡片带有一点手贴角度，悬停自动扶正"
                      : "Give pinned slips playful handmade tilt that levels on hover",
                    checked: stickyTilt,
                    set: setStickyTilt,
                    color: "coral" as HighlighterColor,
                  },
                  {
                    label: isZh ? "铅笔轻弹反馈动效" : "Pencil-Bounce Micro-Motion",
                    desc: isZh
                      ? "勾销待办与贴新便签时触发轻快的落笔轻弹手感"
                      : "Enable playful pencil-bounce feedback on ticks and new notes",
                    checked: pencilBounce,
                    set: setPencilBounce,
                    color: "mint" as HighlighterColor,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderColor: "var(--skt-stroke-soft)" }}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="skt-display text-sm font-bold text-[var(--skt-ink)]">
                        {item.label}
                      </div>
                      <div className="text-xs text-[var(--skt-ink-muted)]">{item.desc}</div>
                    </div>
                    <SketchToggle
                      checked={item.checked}
                      onChange={item.set}
                      ariaLabel={item.label}
                      color={item.color}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Paper-Slip Preference Summary */}
            <SketchStickyNote
              color={favoriteHl}
              tilt={stickyTilt ? "1.2deg" : "0deg"}
              roughness={roughness}
              title={isZh ? "你的手账配置纸条（实时生效）" : "Live Notebook Spec Slip"}
              footer={
                <div className="skt-mono flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span>PAPER: {defaultPaper.toUpperCase()}</span>
                  <span>NIB: {NIB_SPECS[penNib].stroke}</span>
                  <span>BOUNCE: {pencilBounce ? "ON" : "OFF"}</span>
                </div>
              }
            >
              {isZh
                ? `当前已选「${HIGHLIGHTER_TOKENS[favoriteHl].labelZh}」荧光笔与「${NIB_SPECS[penNib].zh}」，${
                    wobblyBorders ? "开启手绘抖动边框" : "切换为规整建筑草稿框"
                  }，随时可以在深色黑板或奶油纸上愉快涂画！`
                : `Configured with ${HIGHLIGHTER_TOKENS[favoriteHl].labelEn} marker and ${
                    NIB_SPECS[penNib].en
                  } (${wobblyBorders ? "organic wobbly borders" : "neat architect draft"}), ready on cream paper or slate chalkboard!`}
            </SketchStickyNote>
          </section>
        </div>
      </div>
    </SketchPaperSurface>
  );
}
