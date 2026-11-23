import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  IdgBadge,
  IdgButton,
  IdgDyeSwitcher,
  IdgIcon,
  IdgInput,
  IdgLoomMark,
  IdgSelvedgeCard,
  IdgToggle,
  idgDyeClass,
  type IdgDyeTone,
  type IdgLocale,
} from "../primitives";

export default function AyurvedaIndigoDyeAuthAndSettings({
  locale = "zh",
}: {
  locale?: IdgLocale;
}) {
  const isZh = locale === "zh";
  const [dyeTone, setDyeTone] = React.useState<IdgDyeTone>("indigo");
  const [artisanName, setArtisanName] = React.useState("Kavita Rao");
  const [guildPass, setGuildPass] = React.useState("IDG54-BHUJ-12");
  const [passError, setPassError] = React.useState<string | undefined>(undefined);
  const [verified, setVerified] = React.useState(false);

  const [selvedgeTrim, setSelvedgeTrim] = React.useState(true);
  const [vatRipple, setVatRipple] = React.useState(true);
  const [botanicalLabels, setBotanicalLabels] = React.useState(true);
  const [vatDarkSync, setVatDarkSync] = React.useState(true);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = guildPass.trim();
    if (!trimmed.startsWith("IDG54-") || trimmed.length < 10) {
      setVerified(false);
      setPassError(
        isZh
          ? "织染行会证无效：必须以 IDG54- 开头且长度不少于 10 位。"
          : "Invalid guild pass: must begin with IDG54- and be at least 10 characters."
      );
      return;
    }
    setPassError(undefined);
    setVerified(true);
  };

  const dyehouseConfig = JSON.stringify(
    {
      dyehouse: "NEEL & KHADI (IDG-54)",
      artisan: artisanName.trim() || "Kavita Rao",
      dyeBathAccent: dyeTone === "indigo" ? "natural-vat-indigo" : "madder-root-brick",
      madderSelvedgeStitch: selvedgeTrim,
      vatRippleMotion: vatRipple,
      botanicalLatinTags: botanicalLabels,
      midnightVatDarkSync: vatDarkSync,
    },
    null,
    2
  );

  return (
    <div className={`idg-root ${idgDyeClass(dyeTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <IdgSelvedgeCard active selvedge={selvedgeTrim}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <IdgLoomMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="idg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--idg-dye-text)] uppercase">
                  NEEL &amp; KHADI · GUILD LOOM PASS &amp; TEXTILE SETTINGS
                </div>
                <h1 className="idg-display text-[22px] font-bold text-[var(--idg-ink)] sm:text-[26px]">
                  {isZh ? "织染行会通行核验与织机设定" : "Guild Loom Pass & Textile Settings"}
                </h1>
              </div>
            </div>
            <IdgDyeSwitcher tone={dyeTone} onChange={setDyeTone} locale={locale} />
          </div>
        </IdgSelvedgeCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Guild Pass Verification */}
          <div className="min-w-0 lg:col-span-6">
            <IdgSelvedgeCard active={verified} selvedge={selvedgeTrim}>
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <IdgIcon icon={KeyRound} size="sm" className="text-[var(--idg-dye-text)]" />
                    <h2 className="idg-display text-[17px] font-bold text-[var(--idg-ink)]">
                      {isZh ? "草木染坊织工准入核验" : "Dyehouse Guild Check-In"}
                    </h2>
                  </div>
                  <IdgBadge tone={verified ? "neem" : "muted"}>
                    {verified ? (isZh ? "已准入" : "VERIFIED") : isZh ? "待核验" : "PENDING"}
                  </IdgBadge>
                </div>

                <IdgInput
                  id="idg-artisan-name"
                  label={isZh ? "织染匠人署名" : "Artisan Signature"}
                  value={artisanName}
                  onChange={(e) => setArtisanName(e.target.value)}
                  helper={
                    isZh
                      ? "印记于布批样卡与草木染缸日志"
                      : "Printed onto cloth batch tags and vat logs"
                  }
                />

                <IdgInput
                  id="idg-guild-pass"
                  label={isZh ? "行会织工编号（IDG54-*）" : "Guild Loom Pass (IDG54-*)"}
                  value={guildPass}
                  onChange={(e) => {
                    setGuildPass(e.target.value);
                    if (passError) setPassError(undefined);
                  }}
                  error={passError}
                  helper={
                    isZh
                      ? "修改前缀可测试无障碍茜草红告警，或填入示范编号。"
                      : "Alter prefix to preview accessible madder alerts, or fill a valid pass."
                  }
                />

                {verified ? (
                  <div className="idg-loom flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--idg-neem-text)]">
                    <IdgIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `欢迎归来，${artisanName}。3 号发酵木蓝染缸与 60s 卡迪原棉经轴已就绪。`
                        : `Welcome back, ${artisanName}. Indigo vat #3 and 60s khadi warp beam are ready.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <IdgButton type="submit" variant="primary">
                    <IdgIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验织工证" : "Verify Guild Pass"}</span>
                  </IdgButton>
                  <IdgButton
                    variant="outline"
                    onClick={() => {
                      setGuildPass("IDG54-KHADI-08");
                      setPassError(undefined);
                      setVerified(true);
                    }}
                  >
                    {isZh ? "填入示范编号" : "Fill Demo Pass"}
                  </IdgButton>
                  <IdgButton
                    variant="ghost"
                    onClick={() => {
                      setGuildPass("LOOM-9");
                      setVerified(false);
                      setPassError(
                        isZh
                          ? "织染行会证无效：必须以 IDG54- 开头且长度不少于 10 位。"
                          : "Invalid guild pass: must begin with IDG54- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "测试报错态" : "Test Alert"}
                  </IdgButton>
                </div>
              </form>
            </IdgSelvedgeCard>
          </div>

          {/* Right: Textile Settings + Live JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <IdgSelvedgeCard selvedge={selvedgeTrim}>
              <div className="mb-3 flex items-center gap-2">
                <IdgIcon icon={Sliders} size="sm" className="text-[var(--idg-madder-text)]" />
                <h2 className="idg-display text-[17px] font-bold text-[var(--idg-ink)]">
                  {isZh ? "织边饰线与染缸偏好设定" : "Selvedge & Vat Preferences"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--idg-border-faint)]">
                <IdgToggle
                  checked={selvedgeTrim}
                  onChange={setSelvedgeTrim}
                  label={isZh ? "茜草红平针织边饰线" : "Madder-Thread Stitched Selvedge"}
                  description={
                    isZh
                      ? "在主要布样卡片左侧保留 3px 虚线织边。"
                      : "Displays a 3px dashed madder running stitch along card edges."
                  }
                />
                <IdgToggle
                  checked={vatRipple}
                  onChange={setVatRipple}
                  label={isZh ? "发酵靛缸柔和波息" : "Fermented Vat Ripple Breath"}
                  description={
                    isZh
                      ? "在系统开启减弱动效时自动静置。"
                      : "Automatically pauses decorative shimmer under prefers-reduced-motion."
                  }
                />
                <IdgToggle
                  checked={botanicalLabels}
                  onChange={setBotanicalLabels}
                  label={isZh ? "拉丁学名与染浴 pH 标尺" : "Botanical Latin & pH Telemetry"}
                  description={
                    isZh
                      ? "保留 Indigofera / Rubia 植物名与发酵碱度读数。"
                      : "Retains botanical species names and vat alkalinity readouts on swatches."
                  }
                />
                <IdgToggle
                  checked={vatDarkSync}
                  onChange={setVatDarkSync}
                  label={isZh ? "午夜发酵靛缸深色联动" : "Midnight Indigo Vat Dark Sync"}
                  description={
                    isZh
                      ? "深色极性自动映射为深蓝染缸底与浅靛天蓝前景。"
                      : "Maps dark mode cleanly to midnight indigo vat depths and sky-dip highlights."
                  }
                />
              </div>
            </IdgSelvedgeCard>

            <IdgSelvedgeCard>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="idg-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--idg-ink-muted)] uppercase">
                  <IdgIcon icon={Terminal} size="xs" className="text-[var(--idg-dye-text)]" />
                  <span>neel-khadi.dyehouse.json</span>
                </span>
                <IdgBadge tone="indigo">LIVE JSON</IdgBadge>
              </div>
              <div className="idg-vat overflow-x-auto p-3">
                <pre className="idg-mono text-[11.5px] leading-[1.65] text-[var(--idg-ink-sub)]">
                  {dyehouseConfig}
                </pre>
              </div>
            </IdgSelvedgeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
