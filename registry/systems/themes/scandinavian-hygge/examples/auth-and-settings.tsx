import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  HygBadge,
  HygButton,
  HygHearthMark,
  HygIcon,
  HygInput,
  HygKnitCard,
  HygToggle,
  HygToneSwitcher,
  hygToneClass,
  type HygLocale,
  type HygTone,
} from "../primitives";

export default function ScandinavianHyggeAuthAndSettings({
  locale = "zh",
}: {
  locale?: HygLocale;
}) {
  const isZh = locale === "zh";
  const [tone, setTone] = React.useState<HygTone>("amber");
  const [guestName, setGuestName] = React.useState("Freja Nissen");
  const [clubKey, setClubKey] = React.useState("HYG19-AARHUS-04");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [welcomed, setWelcomed] = React.useState(false);

  const [flameSway, setFlameSway] = React.useState(true);
  const [knitSeams, setKnitSeams] = React.useState(true);
  const [hearthHalo, setHearthHalo] = React.useState(true);
  const [pineDarkSync, setPineDarkSync] = React.useState(true);

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = clubKey.trim();
    if (!trimmed.startsWith("HYG19-") || trimmed.length < 10) {
      setWelcomed(false);
      setKeyError(
        isZh
          ? "工坊手卡无效：必须以 HYG19- 开头且长度不少于 10 位。"
          : "Invalid hearth key: must begin with HYG19- and be at least 10 characters."
      );
      return;
    }
    setKeyError(undefined);
    setWelcomed(true);
  };

  const hearthProfile = JSON.stringify(
    {
      atelier: "LYNG & ARNE (HYG-19)",
      guest: guestName.trim() || "Freja Nissen",
      hearthTone: tone === "amber" ? "candlelit-amber" : "sage-stoneware",
      beeswaxFlameMotion: flameSway,
      knitStitchBorders: knitSeams,
      ambientHearthGlow: hearthHalo,
      pinewoodDarkSync: pineDarkSync,
    },
    null,
    2
  );

  return (
    <div className={`hyg-root ${hygToneClass(tone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <HygKnitCard active stitched={knitSeams}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <HygHearthMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="hyg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hyg-tone-text)] uppercase">
                  LYNG &amp; ARNE · HEARTH CLUB &amp; WARMTH SETTINGS
                </div>
                <h1 className="hyg-display text-[22px] font-bold text-[var(--hyg-ink)] sm:text-[26px]">
                  {isZh ? "炉火工坊手卡核验与氛围偏好" : "Hearth Club Pass & Ambiance Settings"}
                </h1>
              </div>
            </div>
            <HygToneSwitcher tone={tone} onChange={setTone} locale={locale} />
          </div>
        </HygKnitCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Hearth Club Check-In */}
          <div className="min-w-0 lg:col-span-6">
            <HygKnitCard active={welcomed} stitched={knitSeams}>
              <form onSubmit={handleCheckIn} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <HygIcon icon={KeyRound} size="sm" className="text-[var(--hyg-tone-text)]" />
                    <h2 className="hyg-display text-[17px] font-bold text-[var(--hyg-ink)]">
                      {isZh ? "冬日织物沙龙入席核验" : "Winter Hearth Salon Check-In"}
                    </h2>
                  </div>
                  <HygBadge tone={welcomed ? "sage" : "muted"}>
                    {welcomed ? (isZh ? "已入座" : "WELCOMED") : isZh ? "待核验" : "PENDING"}
                  </HygBadge>
                </div>

                <HygInput
                  id="hyg-guest-name"
                  label={isZh ? "宾客署名" : "Guest Name"}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  helper={
                    isZh ? "印刻于炉边热饮与羊毛织物留席卡" : "Inscribed onto your hearth tea card"
                  }
                />

                <HygInput
                  id="hyg-club-key"
                  label={isZh ? "炉火手卡编号（HYG19-*）" : "Hearth Club Key (HYG19-*)"}
                  value={clubKey}
                  onChange={(e) => {
                    setClubKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "修改前缀可测试无障碍浆果红告警，或填入示范编号。"
                      : "Modify the prefix to preview accessible lingonberry errors, or fill a valid key."
                  }
                />

                {welcomed ? (
                  <div className="hyg-tray flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--hyg-sage-text)]">
                    <HygIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `欢迎回家，${guestName}。松木壁炉旁 2 号软椅与鼠尾草热茶已备妥。`
                        : `Welcome back, ${guestName}. Hearth chair #2 and fresh sage stoneware tea are ready.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <HygButton type="submit" variant="primary">
                    <HygIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验手卡入席" : "Verify & Enter Hearth"}</span>
                  </HygButton>
                  <HygButton
                    variant="outline"
                    onClick={() => {
                      setClubKey("HYG19-WINTER-08");
                      setKeyError(undefined);
                      setWelcomed(true);
                    }}
                  >
                    {isZh ? "填入示范手卡" : "Fill Demo Key"}
                  </HygButton>
                  <HygButton
                    variant="ghost"
                    onClick={() => {
                      setClubKey("VISITOR-1");
                      setWelcomed(false);
                      setKeyError(
                        isZh
                          ? "工坊手卡无效：必须以 HYG19- 开头且长度不少于 10 位。"
                          : "Invalid hearth key: must begin with HYG19- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "测试报错态" : "Test Alert"}
                  </HygButton>
                </div>
              </form>
            </HygKnitCard>
          </div>

          {/* Right: Hearth Ambiance Toggles & Live JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <HygKnitCard stitched={knitSeams}>
              <div className="mb-3 flex items-center gap-2">
                <HygIcon icon={Sliders} size="sm" className="text-[var(--hyg-sage-text)]" />
                <h2 className="hyg-display text-[17px] font-bold text-[var(--hyg-ink)]">
                  {isZh ? "织物触感与炉火动效设置" : "Textile & Candlelight Preferences"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--hyg-border-faint)]">
                <HygToggle
                  checked={flameSway}
                  onChange={setFlameSway}
                  label={isZh ? "蜂蜡长烛柔和微曳" : "Gentle Beeswax Flame Sway"}
                  description={
                    isZh
                      ? "在系统开启减弱动效时自动切换为静谧烛影。"
                      : "Automatically pauses candle breath when prefers-reduced-motion is enabled."
                  }
                />
                <HygToggle
                  checked={knitSeams}
                  onChange={setKnitSeams}
                  label={isZh ? "丹麦羊毛针脚虚线饰边" : "Danish Knit-Stitch Card Seams"}
                  description={
                    isZh
                      ? "在卡片底部保留细密手缝虚线，强化织物工艺细节。"
                      : "Display subtle dashed wool seams along hearth cards and inspectors."
                  }
                />
                <HygToggle
                  checked={hearthHalo}
                  onChange={setHearthHalo}
                  label={isZh ? "激活卡片琥珀 / 鼠尾草暖晕" : "Soft Active Hearth Glow"}
                  description={
                    isZh
                      ? "为当前聚焦模块边缘增添柔和烛光或陶釉光晕。"
                      : "Casts subtle candlelight or stoneware perimeter depth on focused cards."
                  }
                />
                <HygToggle
                  checked={pineDarkSync}
                  onChange={setPineDarkSync}
                  label={isZh ? "松木壁炉深色夜间联动" : "Pinewood Hearth Dark Sync"}
                  description={
                    isZh
                      ? "深色模式平滑切换至熏松木暗底与 1900K 蜂蜜琥珀。"
                      : "Maps dark polarity cleanly to charred pinewood dark and 1900K honey amber."
                  }
                />
              </div>
            </HygKnitCard>

            <HygKnitCard>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="hyg-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--hyg-ink-muted)] uppercase">
                  <HygIcon icon={Terminal} size="xs" className="text-[var(--hyg-tone-text)]" />
                  <span>lyng-arne.hearth.json</span>
                </span>
                <HygBadge tone="sage">LIVE JSON</HygBadge>
              </div>
              <div className="hyg-alcove overflow-x-auto p-3">
                <pre className="hyg-mono text-[11.5px] leading-[1.65] text-[var(--hyg-ink-sub)]">
                  {hearthProfile}
                </pre>
              </div>
            </HygKnitCard>
          </div>
        </div>
      </div>
    </div>
  );
}
