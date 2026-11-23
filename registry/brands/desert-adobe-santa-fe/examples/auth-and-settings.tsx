import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  AdbBadge,
  AdbButton,
  AdbIcon,
  AdbInlaySwitcher,
  AdbInput,
  AdbPlasterCard,
  AdbPuebloMark,
  AdbToggle,
  adbInlayClass,
  type AdbInlayTone,
  type AdbLocale,
} from "../primitives";

export default function DesertAdobeSantaFeAuthAndSettings({
  locale = "zh",
}: {
  locale?: AdbLocale;
}) {
  const isZh = locale === "zh";
  const [inlay, setInlay] = React.useState<AdbInlayTone>("sienna");
  const [residentName, setResidentName] = React.useState("Camila Montoya");
  const [passCode, setPassCode] = React.useState("ADB72-CANYON-09");
  const [passError, setPassError] = React.useState<string | undefined>(undefined);
  const [verified, setVerified] = React.useState(false);

  const [vigaTrim, setVigaTrim] = React.useState(true);
  const [silverSheen, setSilverSheen] = React.useState(true);
  const [solarShadows, setSolarShadows] = React.useState(true);
  const [duskDarkSync, setDuskDarkSync] = React.useState(true);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passCode.trim();
    if (!trimmed.startsWith("ADB72-") || trimmed.length < 10) {
      setVerified(false);
      setPassError(
        isZh
          ? "驻地工坊证无效：必须以 ADB72- 开头且长度不少于 10 位。"
          : "Invalid residency pass: must begin with ADB72- and be at least 10 characters."
      );
      return;
    }
    setPassError(undefined);
    setVerified(true);
  };

  const studioProfile = JSON.stringify(
    {
      atelier: "MESA & VIGA ATELIER (ADB-72)",
      resident: residentName.trim() || "Camila Montoya",
      inlayAccent: inlay === "sienna" ? "canyon-sienna" : "turquoise-silver",
      vigaBeamHeaders: vigaTrim,
      sterlingBezelSheen: silverSheen,
      solarShadowProjection: solarShadows,
      canyonDuskDarkSync: duskDarkSync,
    },
    null,
    2
  );

  return (
    <div className={`adb-root ${adbInlayClass(inlay)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <AdbPlasterCard active vigaTrim={vigaTrim}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <AdbPuebloMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="adb-mono text-[11px] font-bold tracking-[0.12em] text-[var(--adb-inlay-text)] uppercase">
                  MESA &amp; VIGA · RESIDENCY PASS &amp; PLASTER SETTINGS
                </div>
                <h1 className="adb-display text-[22px] font-bold text-[var(--adb-ink)] sm:text-[26px]">
                  {isZh ? "圣菲驻地工坊证核验与土墙设定" : "Residency Pass & Plaster Settings"}
                </h1>
              </div>
            </div>
            <AdbInlaySwitcher tone={inlay} onChange={setInlay} locale={locale} />
          </div>
        </AdbPlasterCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Residency Pass Verification */}
          <div className="min-w-0 lg:col-span-6">
            <AdbPlasterCard active={verified} vigaTrim={vigaTrim}>
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AdbIcon icon={KeyRound} size="sm" className="text-[var(--adb-inlay-text)]" />
                    <h2 className="adb-display text-[17px] font-bold text-[var(--adb-ink)]">
                      {isZh ? "高地工坊驻地核验" : "Santa Fe Studio Check-In"}
                    </h2>
                  </div>
                  <AdbBadge tone={verified ? "sage" : "muted"}>
                    {verified ? (isZh ? "已准入" : "ADMITTED") : isZh ? "待核验" : "PENDING"}
                  </AdbBadge>
                </div>

                <AdbInput
                  id="adb-resident-name"
                  label={isZh ? "驻地匠人署名" : "Resident Artisan Name"}
                  value={residentName}
                  onChange={(e) => setResidentName(e.target.value)}
                  helper={
                    isZh
                      ? "印刻于土坯试样牌与银匠台账"
                      : "Stamped onto clay sample boards and forge slips"
                  }
                />

                <AdbInput
                  id="adb-pass-code"
                  label={isZh ? "驻地通行编号（ADB72-*）" : "Residency Pass (ADB72-*)"}
                  value={passCode}
                  onChange={(e) => {
                    setPassCode(e.target.value);
                    if (passError) setPassError(undefined);
                  }}
                  error={passError}
                  helper={
                    isZh
                      ? "修改前缀可测试无障碍辣椒红报错态，或一键填入示范编号。"
                      : "Change prefix to preview accessible chili-red errors, or fill a valid pass."
                  }
                />

                {verified ? (
                  <div className="adb-bench flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--adb-sage-text)]">
                    <AdbIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `欢迎回到圣菲庭院，${residentName}。西翼黏土拌合池与 2 号银凿工位已开启。`
                        : `Welcome back, ${residentName}. West clay pit and sterling bench #2 are open.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <AdbButton type="submit" variant="primary">
                    <AdbIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验驻地证" : "Verify Residency"}</span>
                  </AdbButton>
                  <AdbButton
                    variant="outline"
                    onClick={() => {
                      setPassCode("ADB72-GALISTEO-4");
                      setPassError(undefined);
                      setVerified(true);
                    }}
                  >
                    {isZh ? "填入示范编号" : "Fill Demo Pass"}
                  </AdbButton>
                  <AdbButton
                    variant="ghost"
                    onClick={() => {
                      setPassCode("NM-001");
                      setVerified(false);
                      setPassError(
                        isZh
                          ? "驻地工坊证无效：必须以 ADB72- 开头且长度不少于 10 位。"
                          : "Invalid residency pass: must begin with ADB72- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "测试报错态" : "Test Alert"}
                  </AdbButton>
                </div>
              </form>
            </AdbPlasterCard>
          </div>

          {/* Right: Plaster & Timber Settings + Live JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <AdbPlasterCard vigaTrim={vigaTrim}>
              <div className="mb-3 flex items-center gap-2">
                <AdbIcon icon={Sliders} size="sm" className="text-[var(--adb-turquoise-text)]" />
                <h2 className="adb-display text-[17px] font-bold text-[var(--adb-ink)]">
                  {isZh ? "土坯材质与银镶偏置设定" : "Adobe Material & Inlay Preferences"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--adb-border-faint)]">
                <AdbToggle
                  checked={vigaTrim}
                  onChange={setVigaTrim}
                  label={isZh ? "松木桁梁（Viga）顶饰线" : "Carved Piñon Viga Top Trim"}
                  description={
                    isZh
                      ? "在主要泥墙卡片顶部呈现 3px 手工雪松木梁线。"
                      : "Adds a 3px carved cedar beam accent across primary plaster cards."
                  }
                />
                <AdbToggle
                  checked={silverSheen}
                  onChange={setSilverSheen}
                  label={isZh ? "绿松石 925 银镶微光" : "Turquoise Silver Bezel Sheen"}
                  description={
                    isZh
                      ? "遵循 prefers-reduced-motion 自动暂停装饰性光泽。"
                      : "Automatically pauses decorative luster under prefers-reduced-motion."
                  }
                />
                <AdbToggle
                  checked={solarShadows}
                  onChange={setSolarShadows}
                  label={isZh ? "高原日照角度实时阴影" : "Live High-Desert Solar Shadows"}
                  description={
                    isZh
                      ? "允许日照滑块驱动普韦布洛阶梯土坯墙投影。"
                      : "Enables interactive sun-angle shadow sweeps across stepped adobe geometry."
                  }
                />
                <AdbToggle
                  checked={duskDarkSync}
                  onChange={setDuskDarkSync}
                  label={isZh ? "峡谷暮夜深色模式联动" : "Canyon Dusk Dark Sync"}
                  description={
                    isZh
                      ? "深色模式切换为暗土坯底色与高对比度熔金赭红/松石蓝。"
                      : "Maps dark polarity cleanly to dusk adobe clay, warm sienna, and luminous turquoise."
                  }
                />
              </div>
            </AdbPlasterCard>

            <AdbPlasterCard>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="adb-mono inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--adb-ink-muted)] uppercase">
                  <AdbIcon icon={Terminal} size="xs" className="text-[var(--adb-inlay-text)]" />
                  <span>mesa-viga.adobe.json</span>
                </span>
                <AdbBadge tone="turquoise">LIVE JSON</AdbBadge>
              </div>
              <div className="adb-niche overflow-x-auto p-3">
                <pre className="adb-mono text-[11.5px] leading-[1.65] text-[var(--adb-ink-sub)]">
                  {studioProfile}
                </pre>
              </div>
            </AdbPlasterCard>
          </div>
        </div>
      </div>
    </div>
  );
}
