import * as React from "react";
import {
  Bell,
  Check,
  Crown,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  Wine,
} from "lucide-react";
import {
  DcoBadge,
  DcoButton,
  DcoDivider,
  DcoEmblem,
  DcoFrame,
  DcoIcon,
  DcoInput,
  DcoMark,
  DcoSunburst,
  DcoSwitch,
  type DcoLocale,
} from "../primitives";

type CardFinish = "emerald" | "onyx" | "foil";

export default function ArtDecoAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: DcoLocale;
}) {
  const isZh = locale === "zh";

  // Live Salon Keycard & Auth State
  const [memberName, setMemberName] = React.useState(isZh ? "CLARA VANCE · 温斯夫人" : "CLARA VANCE");
  const [suiteCode, setSuiteCode] = React.useState("SUITE 4201");
  const [passcode, setPasscode] = React.useState("AURELIA-1928");
  const [cardFinish, setCardFinish] = React.useState<CardFinish>("emerald");
  const [unlocked, setUnlocked] = React.useState(false);

  // Concierge Preferences State
  const [turndown, setTurndown] = React.useState(true);
  const [chauffeur, setChauffeur] = React.useState(true);
  const [sommelier, setSommelier] = React.useState(true);
  const [curtainMotion, setCurtainMotion] = React.useState(true);
  const [scent, setScent] = React.useState<"amber" | "cedar" | "bergamot">("amber");

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setUnlocked(true);
  };

  return (
    <div className="dco-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--dco-border)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <DcoMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="truncate text-xl font-semibold tracking-[0.12em] uppercase sm:text-2xl"
              >
                {isZh ? "会员专属沙龙金钥与礼宾偏好" : "MEMBERS-ONLY SALON KEYCARD & PREFERENCES"}
              </h1>
              <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                MAISON AURELIA · PRIVATE KEYCARD REGISTRY
              </div>
            </div>
          </div>

          <DcoBadge tone={unlocked ? "foil" : "emerald"}>
            <DcoIcon icon={unlocked ? ShieldCheck : Lock} size="xs" />
            {unlocked
              ? isZh
                ? "金钥已激活 · 42F 通行"
                : "KEYCARD ACTIVE · 42F"
              : isZh
                ? "待验证私人密令"
                : "AWAITING PASSCODE"}
          </DcoBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Interactive Brushed Gold Keycard & Auth Form */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <DcoFrame
              variant="chamfered"
              eyebrow={isZh ? "私密沙龙通行金钥验证" : "SALON KEYCARD AUTHENTICATION"}
              className="space-y-5"
            >
              {/* Card Finish Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                  ◆ {isZh ? "房卡材质工艺" : "KEYCARD FINISH"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "emerald", zh: "祖母绿", en: "Emerald" },
                      { id: "onyx", zh: "黑曜石", en: "Onyx" },
                      { id: "foil", zh: "拉丝纯金", en: "Gold Foil" },
                    ] as const
                  ).map((fin) => (
                    <DcoButton
                      key={fin.id}
                      size="sm"
                      variant={cardFinish === fin.id ? "foil" : "outline"}
                      onClick={() => setCardFinish(fin.id)}
                    >
                      {isZh ? fin.zh : fin.en}
                    </DcoButton>
                  ))}
                </div>
              </div>

              {/* LIVE METALLIC KEYCARD PREVIEW */}
              <div
                style={{
                  backgroundColor:
                    cardFinish === "onyx"
                      ? "#0d0f12"
                      : cardFinish === "emerald"
                        ? "#09221d"
                        : undefined,
                  color: cardFinish === "foil" ? "#121413" : "#f4eedd",
                  borderColor: cardFinish === "foil" ? "#6b4c0b" : "#d4af37",
                }}
                className={`dco-chamfer relative overflow-hidden border p-5 sm:p-6 ${
                  cardFinish === "foil" ? "dco-gold-foil" : ""
                }`}
              >
                {cardFinish !== "foil" ? <DcoSunburst variant="top" intensity={0.9} /> : null}
                <div className="relative z-10 flex flex-col justify-between gap-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div
                        style={{ color: cardFinish === "foil" ? "#121413" : "#e8c968" }}
                        className="dco-meta text-[9px] font-bold"
                      >
                        MAISON AURELIA · EST. 1928
                      </div>
                      <div
                        style={{ fontFamily: "var(--dco-font-display)" }}
                        className="mt-1 text-base font-semibold tracking-[0.14em]"
                      >
                        {isZh ? "私人沙龙金钥" : "SALON KEYCARD"}
                      </div>
                    </div>
                    <DcoEmblem kind="salon-key" className="h-10 w-10 shrink-0" />
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-3 border-t border-current/25 pt-3.5">
                    <div className="min-w-0">
                      <div className="dco-meta text-[8px] opacity-75">
                        {isZh ? "持卡尊客" : "MEMBER"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--dco-font-display)" }}
                        className="mt-0.5 truncate text-sm font-semibold tracking-wider sm:text-base"
                      >
                        {memberName || "HONORED GUEST"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="dco-meta text-[8px] opacity-75">
                        {isZh ? "私属套房" : "RESIDENCE"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--dco-font-mono)" }}
                        className="mt-0.5 text-xs font-bold tracking-widest"
                      >
                        {suiteCode || "SUITE 4201"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Auth Form */}
              <form onSubmit={handleUnlock} className="space-y-4">
                <DcoInput
                  label={isZh ? "宾客铭牌姓名" : "ENGRAVED MEMBER NAME"}
                  value={memberName}
                  onChange={(e) => {
                    setMemberName(e.target.value);
                    setUnlocked(false);
                  }}
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="min-w-0">
                    <DcoInput
                      label={isZh ? "套房编号" : "SUITE NUMERAL"}
                      value={suiteCode}
                      onChange={(e) => {
                        setSuiteCode(e.target.value);
                        setUnlocked(false);
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <DcoInput
                      type="password"
                      label={isZh ? "沙龙私人密令" : "SALON PASSCODE"}
                      value={passcode}
                      onChange={(e) => {
                        setPasscode(e.target.value);
                        setUnlocked(false);
                      }}
                    />
                  </div>
                </div>

                <DcoButton type="submit" variant="foil" size="lg" className="w-full">
                  <DcoIcon icon={unlocked ? Check : KeyRound} size="sm" />
                  {unlocked
                    ? isZh
                      ? "金钥已核验 · 欢迎莅临沙龙"
                      : "KEYCARD VERIFIED · WELCOME"
                    : isZh
                      ? "核验并签发今夜金钥"
                      : "AUTHENTICATE SALON KEYCARD"}
                </DcoButton>
              </form>

              {unlocked ? (
                <div className="dco-curtain-enter flex items-start gap-2.5 border border-[#d4af37] bg-[var(--dco-emerald)] p-3.5 text-xs text-[#f4eedd]">
                  <DcoIcon icon={Crown} size="sm" className="mt-0.5 text-[#f3d98b]" />
                  <div className="min-w-0">
                    <div className="dco-meta text-[10px] font-bold text-[#e8c968]">
                      ◆ {isZh ? "42F 电梯与酒廊通道已开启" : "42F CROWN ACCESS GRANTED"}
                    </div>
                    <p className="mt-1 text-[#cfc6b2]">
                      {isZh
                        ? `尊贵的 ${memberName}，您的 ${suiteCode} 礼宾偏好已同步至值班管家团队。`
                        : `Welcome back, ${memberName}. Your concierge dossier for ${suiteCode} is live with our butler desk.`}
                    </p>
                  </div>
                </div>
              ) : null}
            </DcoFrame>
          </div>

          {/* RIGHT: Concierge Suite Preferences */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <DcoFrame
              variant="stepped"
              eyebrow={isZh ? "私人套房礼宾偏好设定" : "CONCIERGE & SUITE PREFERENCES"}
              className="space-y-5"
            >
              <div className="space-y-3">
                {[
                  {
                    id: "turndown",
                    title: isZh ? "晚间丝绒夜床仪式（20:00）" : "Evening Velvet Turndown (20:00)",
                    desc: isZh
                      ? "拉合遮光丝绒帷幔、点亮床畔琥珀台灯并备好温热洋甘菊花茶"
                      : "Draw velvet drapes, set amber bedside lamps, and prepare chamomile service",
                    checked: turndown,
                    onChange: setTurndown,
                  },
                  {
                    id: "chauffeur",
                    title: isZh ? "劳斯莱斯礼宾专车随时待命" : "Standby Chauffeur Dispatch",
                    desc: isZh
                      ? "提前 15 分钟于北翼大理石门廊备车，直达歌剧院与私人画廊"
                      : "15-minute notice limousine staging at the North Marble Portico",
                    checked: chauffeur,
                    onChange: setChauffeur,
                  },
                  {
                    id: "sommelier",
                    title: isZh ? "侍酒师年份香槟入室礼遇" : "In-Suite Sommelier Vintage Pairing",
                    desc: isZh
                      ? "抵达前 30 分钟冰镇 1996 年份白中白香槟与手工水晶郁金香杯"
                      : "Chill 1996 Blanc de Blancs with hand-blown crystal 30 minutes prior to arrival",
                    checked: sommelier,
                    onChange: setSommelier,
                  },
                  {
                    id: "curtain",
                    title: isZh ? "庄重幕布展开过渡（480ms）" : "Stately Curtain Transitions (480ms)",
                    desc: isZh
                      ? "保持装饰艺术从容节奏，禁用急促闪烁与弹性抖动"
                      : "Preserve unhurried 480ms architectural reveals across suite controls",
                    checked: curtainMotion,
                    onChange: setCurtainMotion,
                  },
                ].map((pref, idx) => (
                  <div
                    key={pref.id}
                    className={`flex items-center justify-between gap-3 py-2 ${
                      idx > 0 ? "border-t border-[var(--dco-border-subtle)] pt-3.5" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold sm:text-sm">{pref.title}</div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--dco-ink-muted)]">
                        {pref.desc}
                      </div>
                    </div>
                    <DcoSwitch
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.title}
                    />
                  </div>
                ))}
              </div>

              <DcoDivider label={isZh ? "室内香氛定制" : "SUITE FRAGRANCE"} />

              {/* Suite Fragrance Selector */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "amber", zh: "琥珀广藿香", en: "Amber & Fig" },
                      { id: "cedar", zh: "阿特拉斯雪松", en: "Atlas Cedar" },
                      { id: "bergamot", zh: "佛手柑白茶", en: "Bergamot Tea" },
                    ] as const
                  ).map((item) => (
                    <DcoButton
                      key={item.id}
                      size="sm"
                      variant={scent === item.id ? "foil" : "outline"}
                      onClick={() => setScent(item.id)}
                    >
                      {isZh ? item.zh : item.en}
                    </DcoButton>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--dco-ink-secondary)]">
                    <DcoIcon icon={Bell} size="xs" className="text-[var(--dco-gold-ink)]" />
                    {isZh ? "礼宾部已同步 4 项套房定制" : "Active suite profile synced"}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[var(--dco-gold-ink)]">
                    <DcoIcon icon={sommelier ? Wine : Sparkles} size="xs" />
                    <span style={{ fontFamily: "var(--dco-font-mono)" }} className="text-[11px] font-semibold">
                      {scent.toUpperCase()}
                    </span>
                  </span>
                </div>
              </div>
            </DcoFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
