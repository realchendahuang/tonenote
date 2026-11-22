import * as React from "react";
import { Check, Layers, ShieldCheck, SlidersHorizontal, Stamp } from "lucide-react";
import {
  ZenActionButton,
  ZenCinnabarSeal,
  ZenIcon,
  ZenInkDivider,
  ZenLatticeFrame,
  ZenVesselMark,
  type ZenSealRelief,
} from "../primitives";

type Locale = "zh" | "en";
type PaperStock = "xuan-120" | "silk-160" | "ink-210";
type InkDensity = "pine" | "wash";

export default function NeoOrientalAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const isZh = locale === "zh";

  // Salon Member Pass state
  const [memberName, setMemberName] = React.useState(isZh ? "林清晏" : "Lin Qingyan");
  const [courtesySeal, setCourtesySeal] = React.useState("清晏");
  const [invitationCode, setInvitationCode] = React.useState("QH-2026-08");
  const [verified, setVerified] = React.useState(false);
  const [stampCounter, setStampCounter] = React.useState(1);

  // Print & Packaging Spec Settings state
  const [paperStock, setPaperStock] = React.useState<PaperStock>("xuan-120");
  const [inkDensity, setInkDensity] = React.useState<InkDensity>("pine");
  const [sealRelief, setSealRelief] = React.useState<ZenSealRelief>("yin");
  const [verticalRail, setVerticalRail] = React.useState(true);
  const [paperFiber, setPaperFiber] = React.useState(true);
  const [inkBreathMotion, setInkBreathMotion] = React.useState(true);

  const paperOptions: {
    id: PaperStock;
    title: string;
    gsm: string;
    finish: string;
  }[] = [
    {
      id: "xuan-120",
      title: isZh ? "月白宣纸" : "Xuan Paper White",
      gsm: "120 GSM",
      finish: isZh ? "温润原浆纤维 · 宜长文" : "Unbleached fiber · Editorial",
    },
    {
      id: "silk-160",
      title: isZh ? "素绢压纹纸" : "Raw Silk Laid",
      gsm: "160 GSM",
      finish: isZh ? "细密绢纹 · 宜邀帖名录" : "Fine laid grain · Invitations",
    },
    {
      id: "ink-210",
      title: isZh ? "玄墨厚棉纸" : "Inkstone Cotton",
      gsm: "210 GSM",
      finish: isZh ? "哑光黑棉 · 宜礼盒封套" : "Matte dark cotton · Packaging",
    },
  ];

  const handleVerifyPass = (e: React.FormEvent) => {
    e.preventDefault();
    setVerified((v) => !v);
    setStampCounter((c) => c + 1);
  };

  const activePaper = paperOptions.find((p) => p.id === paperStock) ?? paperOptions[0];

  return (
    <div
      className={[
        paperFiber ? "zen-paper" : "zen-paper-plain",
        "min-h-full w-full px-4 py-6 sm:px-6 lg:px-10",
      ].join(" ")}
    >
      <div className="mx-auto max-w-5xl space-y-7">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--zen-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <ZenVesselMark className="h-6 w-6 shrink-0 text-[var(--zen-ink)]" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-ink-wash)] uppercase">
                SALON PASS &amp; PRINT CRAFT SPECIFICATIONS
              </div>
              <h1
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="truncate text-xl font-normal tracking-[0.04em] text-[var(--zen-ink)] sm:text-2xl"
              >
                {isZh ? "雅集席位验印与印装规格设置" : "Salon Member Pass & Print Craft Settings"}
              </h1>
            </div>
          </div>

          <span className="font-mono text-[11px] text-[var(--zen-celadon-ink)] tabular-nums">
            {verified
              ? isZh
                ? "状态：已钤印核验"
                : "STATUS: SEAL VERIFIED"
              : isZh
                ? "状态：待验名帖"
                : "STATUS: AWAITING SEAL"}
          </span>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Salon Member Pass & Seal Verification */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <ZenLatticeFrame variant="double" className="space-y-5 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b border-[var(--zen-rule)] pb-3.5">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                    {isZh ? "茶寮雅集名帖" : "SALON INVITATION PASS"}
                  </div>
                  <h2
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="mt-1 text-xl text-[var(--zen-ink)]"
                  >
                    {isZh ? "呈帖入席验印" : "Member Pass Verification"}
                  </h2>
                </div>
                <ZenCinnabarSeal
                  text={courtesySeal || "清欢"}
                  relief={sealRelief}
                  size="md"
                  imprintKey={stampCounter}
                />
              </div>

              {/* Live Embossed Paper Invitation Card Preview */}
              <div className="border border-[var(--zen-rule)] bg-[var(--zen-bg)] p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                  <span>{invitationCode || "QH-2026-08"}</span>
                  <span>{activePaper.gsm}</span>
                </div>
                <div className="my-4 flex items-end justify-between gap-3 border-y border-[var(--zen-rule-soft)] py-3.5">
                  <div className="min-w-0">
                    <div className="text-[10px] tracking-[0.14em] text-[var(--zen-ink-wash)]">
                      {isZh ? "雅客芳名" : "HONORED GUEST"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--zen-font-display)" }}
                      className={[
                        "mt-1 truncate text-2xl",
                        inkDensity === "pine"
                          ? "text-[var(--zen-ink)]"
                          : "text-[var(--zen-ink-secondary)]",
                      ].join(" ")}
                    >
                      {memberName || (isZh ? "无名茶客" : "Unnamed Guest")}
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-[var(--zen-celadon-ink)]">
                    {verified
                      ? isZh
                        ? "席位已核"
                        : "ADMITTED"
                      : isZh
                        ? "春茗雅集"
                        : "SPRING SALON"}
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--zen-ink-wash)]">
                  <span>{isZh ? "满觉陇北院 · 壬席" : "North Courtyard · Seat IX"}</span>
                  <span className="inline-flex items-center gap-1 text-[var(--zen-seal-ink)]">
                    <ZenIcon icon={verified ? ShieldCheck : Stamp} size="xs" />
                    {verified
                      ? isZh
                        ? "朱砂印讫"
                        : "Sealed"
                      : isZh
                        ? "未落印"
                        : "Unsealed"}
                  </span>
                </div>
              </div>

              {/* Pass Form */}
              <form onSubmit={handleVerifyPass} className="space-y-3.5">
                <div className="space-y-1">
                  <label
                    htmlFor="zen-guest-name"
                    className="block text-xs text-[var(--zen-ink-secondary)]"
                  >
                    {isZh ? "嘉宾姓名或雅号" : "Guest Name or Courtesy Name"}
                  </label>
                  <input
                    id="zen-guest-name"
                    type="text"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    className="w-full border border-[var(--zen-rule-strong)] bg-[var(--zen-bg)] px-3 py-2 text-sm text-[var(--zen-ink)] focus:border-[var(--zen-seal)] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="min-w-0 space-y-1">
                    <label
                      htmlFor="zen-guest-seal"
                      className="block text-xs text-[var(--zen-ink-secondary)]"
                    >
                      {isZh ? "私印字样 (2字)" : "Seal Chop (2 chars)"}
                    </label>
                    <input
                      id="zen-guest-seal"
                      type="text"
                      maxLength={4}
                      value={courtesySeal}
                      onChange={(e) => setCourtesySeal(e.target.value)}
                      className="w-full border border-[var(--zen-rule-strong)] bg-[var(--zen-bg)] px-3 py-2 text-sm text-[var(--zen-ink)] focus:border-[var(--zen-seal)] focus:outline-none"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <label
                      htmlFor="zen-invite-code"
                      className="block text-xs text-[var(--zen-ink-secondary)]"
                    >
                      {isZh ? "席位号" : "Pass Number"}
                    </label>
                    <input
                      id="zen-invite-code"
                      type="text"
                      value={invitationCode}
                      onChange={(e) => setInvitationCode(e.target.value)}
                      className="w-full border border-[var(--zen-rule-strong)] bg-[var(--zen-bg)] px-3 py-2 font-mono text-xs text-[var(--zen-ink)] tabular-nums focus:border-[var(--zen-seal)] focus:outline-none"
                    />
                  </div>
                </div>

                <ZenActionButton
                  type="submit"
                  variant={verified ? "paper" : "seal"}
                  size="lg"
                  className="w-full"
                >
                  <ZenIcon icon={verified ? Check : Stamp} size="sm" />
                  {verified
                    ? isZh
                      ? "已呈帖验印 · 点击撤销"
                      : "Pass Sealed · Revoke Stamp"
                    : isZh
                      ? "呈帖钤印确认入席"
                      : "Stamp & Confirm Salon Pass"}
                </ZenActionButton>
              </form>
            </ZenLatticeFrame>
          </div>

          {/* Right Column: Print, Paper & Packaging Spec Settings */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <ZenLatticeFrame variant="single" className="space-y-6 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--zen-rule)] pb-3.5">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)] uppercase">
                    PRINT &amp; PACKAGING CRAFT SPEC
                  </div>
                  <h2
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="mt-1 text-xl text-[var(--zen-ink)]"
                  >
                    {isZh ? "纸张、墨色与装帧规格" : "Paper Stock, Ink & Layout Preferences"}
                  </h2>
                </div>
                <ZenIcon icon={SlidersHorizontal} size="sm" className="text-[var(--zen-ink-wash)]" />
              </div>

              {/* Paper Stock Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--zen-ink)]">
                  <ZenIcon icon={Layers} size="xs" />
                  {isZh ? "选纸规格（克重与肌理）" : "Paper Stock & GSM Weight"}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-3">
                  {paperOptions.map((opt) => {
                    const active = paperStock === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaperStock(opt.id)}
                        className={[
                          "zen-btn min-w-0 border p-3 text-left",
                          active
                            ? "border-[var(--zen-ink)] bg-[var(--zen-bg-silk)]"
                            : "border-[var(--zen-rule)] bg-[var(--zen-bg)]/60 hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-xs font-medium text-[var(--zen-ink)]">
                            {opt.title}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-[var(--zen-celadon-ink)] tabular-nums">
                            {opt.gsm}
                          </span>
                        </div>
                        <div className="mt-1.5 text-[11px] leading-snug text-[var(--zen-ink-wash)]">
                          {opt.finish}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ink Density & Seal Relief */}
              <div className="grid gap-4 border-t border-[var(--zen-rule)] pt-5 sm:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <div className="text-xs font-medium text-[var(--zen-ink)]">
                    {isZh ? "印墨浓淡" : "Ink Density"}
                  </div>
                  <div className="flex gap-2">
                    {(["pine", "wash"] as InkDensity[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setInkDensity(mode)}
                        className={[
                          "zen-btn flex-1 border px-3 py-2 text-xs",
                          inkDensity === mode
                            ? "border-[var(--zen-ink)] bg-[var(--zen-ink)] text-[var(--zen-on-ink)]"
                            : "border-[var(--zen-rule)] text-[var(--zen-ink-secondary)] hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        {mode === "pine"
                          ? isZh
                            ? "松烟浓墨"
                            : "Pine Ink"
                          : isZh
                            ? "烟灰淡墨"
                            : "Soft Ink Wash"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 space-y-2">
                  <div className="text-xs font-medium text-[var(--zen-ink)]">
                    {isZh ? "包装钤印刻法" : "Packaging Seal Style"}
                  </div>
                  <div className="flex gap-2">
                    {(["yin", "yang"] as ZenSealRelief[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setSealRelief(r);
                          setStampCounter((c) => c + 1);
                        }}
                        className={[
                          "zen-btn flex-1 border px-3 py-2 text-xs",
                          sealRelief === r
                            ? "border-[var(--zen-seal)] bg-[var(--zen-seal-tint)] text-[var(--zen-seal-ink)]"
                            : "border-[var(--zen-rule)] text-[var(--zen-ink-secondary)] hover:border-[var(--zen-rule-strong)]",
                        ].join(" ")}
                      >
                        {r === "yin"
                          ? isZh
                            ? "朱砂阴文"
                            : "Yin Intaglio"
                          : isZh
                            ? "朱砂阳文"
                            : "Yang Relief"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hairline Craft Toggles */}
              <div className="divide-y divide-[var(--zen-rule-soft)] border-t border-[var(--zen-rule)] pt-2">
                {[
                  {
                    label: isZh ? "启用宣纸纤维肌理" : "Subtle Xuan Paper Fiber Grain",
                    desc: isZh
                      ? "于画布底层叠加 4% 柔和纤维质感，实时影响当前页面。"
                      : "Layers 4% tonal paper fiber texture across the viewport (live toggle).",
                    checked: paperFiber,
                    onToggle: () => setPaperFiber((v) => !v),
                  },
                  {
                    label: isZh ? "桌面端竖排目录导轨" : "Desktop Vertical Index Rail",
                    desc: isZh
                      ? "宽屏启用 vertical-rl 古籍导轨，390px 移动端自动切回横排。"
                      : "Uses vertical-rl on desktop while collapsing cleanly on mobile viewports.",
                    checked: verticalRail,
                    onToggle: () => setVerticalRail((v) => !v),
                  },
                  {
                    label: isZh ? "560ms 墨韵缓动" : "560ms Ink-Breath Transitions",
                    desc: isZh
                      ? "以缓速减速取代生硬弹跳，遵循系统减少动态偏好设置。"
                      : "Unhurried zero-bounce transitions honoring prefers-reduced-motion.",
                    checked: inkBreathMotion,
                    onToggle: () => setInkBreathMotion((v) => !v),
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--zen-ink)]">{row.label}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--zen-ink-wash)]">
                        {row.desc}
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={row.checked}
                      aria-label={row.label}
                      onClick={row.onToggle}
                      className={[
                        "zen-btn relative inline-flex h-6 w-11 shrink-0 items-center border p-0.5",
                        row.checked
                          ? "border-[var(--zen-celadon)] bg-[var(--zen-celadon-tint)]"
                          : "border-[var(--zen-rule-strong)] bg-[var(--zen-bg)]",
                      ].join(" ")}
                    >
                      <span
                        style={{
                          transform: row.checked ? "translateX(20px)" : "translateX(0)",
                          backgroundColor: row.checked
                            ? "var(--zen-celadon)"
                            : "var(--zen-ink-wash)",
                          transition: "transform var(--zen-dur-seal) var(--zen-ease-breath)",
                        }}
                        className="block h-4 w-4"
                      />
                    </button>
                  </div>
                ))}
              </div>

              {/* Live Print Packaging Summary Strip */}
              <div className="zen-silk flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] text-[var(--zen-ink-secondary)] tabular-nums">
                <span>
                  SPEC · {activePaper.gsm} · {inkDensity.toUpperCase()} ·{" "}
                  {sealRelief.toUpperCase()}
                </span>
                <span style={{ color: "var(--zen-gold-ink)" }}>
                  {verticalRail ? "RAIL:V-RL" : "RAIL:H-TB"} ·{" "}
                  {paperFiber ? "FIBER:ON" : "FIBER:OFF"}
                </span>
              </div>
            </ZenLatticeFrame>
          </div>
        </div>

        <ZenInkDivider label={isZh ? "手造印装 · 恪守节制" : "ARCHIVAL PRINT CRAFT"} />
      </div>
    </div>
  );
}
