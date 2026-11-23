import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  MtcAlcoveCard,
  MtcBadge,
  MtcButton,
  MtcIcon,
  MtcInput,
  MtcTeaSealMark,
  MtcTeaSwitcher,
  MtcToggle,
  mtcTeaClass,
  type MtcLocale,
  type MtcTeaTone,
} from "../primitives";

export default function KyotoMatchaTeaAuthAndSettings({ locale = "zh" }: { locale?: MtcLocale }) {
  const isZh = locale === "zh";
  const [teaTone, setTeaTone] = React.useState<MtcTeaTone>("matcha");
  const [guestName, setGuestName] = React.useState("K. Watanabe");
  const [inviteCode, setInviteCode] = React.useState("MTC08-SHIRAKAWA");
  const [inviteError, setInviteError] = React.useState<string | undefined>(undefined);
  const [seated, setSeated] = React.useState(false);

  const [foamMotion, setFoamMotion] = React.useState(true);
  const [tatamiBorder, setTatamiBorder] = React.useState(true);
  const [verticalScroll, setVerticalScroll] = React.useState(true);
  const [rakuDarkSync, setRakuDarkSync] = React.useState(true);

  const handleConfirmSeat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inviteCode.trim();
    if (!trimmed.startsWith("MTC08-") || trimmed.length < 10) {
      setSeated(false);
      setInviteError(
        isZh
          ? "茶会席贴无效：必须以 MTC08- 开头且长度不少于 10 位。"
          : "Invalid chakai invitation: must begin with MTC08- and be at least 10 characters."
      );
      return;
    }
    setInviteError(undefined);
    setSeated(true);
  };

  const teaRoomConfig = JSON.stringify(
    {
      pavilion: "CHASHITSU UJISUI (MTC-08)",
      guest: guestName.trim() || "K. Watanabe",
      teaAccent: teaTone === "matcha" ? "uji-stone-milled-matcha" : "roasted-hojicha",
      microfoamSwirl: foamMotion,
      tatamiHemRule: tatamiBorder,
      tokonomaVerticalScroll: verticalScroll,
      rakuKilnDarkSync: rakuDarkSync,
    },
    null,
    2
  );

  return (
    <div className={`mtc-root ${mtcTeaClass(teaTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <MtcAlcoveCard active tatamiEdge={tatamiBorder}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <MtcTeaSealMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="mtc-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--mtc-tea-text)] uppercase">
                  CHASHITSU UJISUI · CHAKAI INVITATION &amp; ALCOVE PREFERENCES
                </div>
                <h1 className="mtc-display text-[22px] font-bold text-[var(--mtc-ink)] sm:text-[26px]">
                  {isZh ? "茶会席贴核验与茶室器韵设定" : "Chakai Invitation & Alcove Settings"}
                </h1>
              </div>
            </div>
            <MtcTeaSwitcher tone={teaTone} onChange={setTeaTone} locale={locale} />
          </div>
        </MtcAlcoveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Chakai Guest Invitation Check-In */}
          <div className="min-w-0 lg:col-span-6">
            <MtcAlcoveCard
              active={seated}
              tatamiEdge={tatamiBorder}
              scrollPhrase={
                verticalScroll ? (isZh ? "茶會席貼 · 宇治" : "CHAKAI · PASS") : undefined
              }
              scrollCode={verticalScroll ? "MTC-08" : undefined}
              scrollTone="matcha"
            >
              <form onSubmit={handleConfirmSeat} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MtcIcon icon={KeyRound} size="sm" className="text-[var(--mtc-tea-text)]" />
                    <h2 className="mtc-display text-[17px] font-bold text-[var(--mtc-ink)]">
                      {isZh ? "四叠半茶席入座核验" : "Four-and-a-Half Mat Check-In"}
                    </h2>
                  </div>
                  <MtcBadge tone={seated ? "matcha" : "muted"}>
                    {seated ? (isZh ? "已入茶席" : "SEATED") : isZh ? "待核验" : "PENDING"}
                  </MtcBadge>
                </div>

                <MtcInput
                  id="mtc-guest-name"
                  label={isZh ? "茶客署名" : "Guest Signature"}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  helper={
                    isZh
                      ? "题写于茶会来宾芳名簿与和果子席牌"
                      : "Recorded in the chakai guest ledger"
                  }
                />

                <MtcInput
                  id="mtc-invite-code"
                  label={isZh ? "茶会席贴编号（MTC08-*）" : "Chakai Pass Code (MTC08-*)"}
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value);
                    if (inviteError) setInviteError(undefined);
                  }}
                  error={inviteError}
                  helper={
                    isZh
                      ? "更改前缀可检验无障碍朱印报错态，或填入示范席贴。"
                      : "Change prefix to test accessible hanko alerts, or load a demo pass."
                  }
                />

                {seated ? (
                  <div className="mtc-tray flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--mtc-matcha-text)]">
                    <MtcIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `敬迎 ${guestName}。正客席黑乐茶碗与一番浓茶已备于床之间前。`
                        : `Welcome, ${guestName}. Your black-raku bowl and first-flush koicha await by the tokonoma.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <MtcButton type="submit" variant="primary">
                    <MtcIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验席贴入席" : "Verify & Enter Pavilion"}</span>
                  </MtcButton>
                  <MtcButton
                    variant="outline"
                    onClick={() => {
                      setInviteCode("MTC08-ICHIGO-01");
                      setInviteError(undefined);
                      setSeated(true);
                    }}
                  >
                    {isZh ? "填入示范席贴" : "Fill Demo Pass"}
                  </MtcButton>
                  <MtcButton
                    variant="ghost"
                    onClick={() => {
                      setInviteCode("TEA-99");
                      setSeated(false);
                      setInviteError(
                        isZh
                          ? "茶会席贴无效：必须以 MTC08- 开头且长度不少于 10 位。"
                          : "Invalid chakai invitation: must begin with MTC08- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "测试报错态" : "Test Alert"}
                  </MtcButton>
                </div>
              </form>
            </MtcAlcoveCard>
          </div>

          {/* Right: Tea-Room Toggles & Live JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <MtcAlcoveCard tatamiEdge={tatamiBorder}>
              <div className="mb-3 flex items-center gap-2">
                <MtcIcon icon={Sliders} size="sm" className="text-[var(--mtc-hojicha-text)]" />
                <h2 className="mtc-display text-[17px] font-bold text-[var(--mtc-ink)]">
                  {isZh ? "茶室空间与动效偏好" : "Chashitsu Spatial & Motion Settings"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--mtc-border-faint)]">
                <MtcToggle
                  checked={foamMotion}
                  onChange={setFoamMotion}
                  label={isZh ? "茶碗微沫慢旋与铁釜水雾" : "Chawan Foam Swirl & Kettle Mist"}
                  description={
                    isZh
                      ? "在系统开启减弱动效时自动静置以保阅读清净。"
                      : "Automatically stills foam swirl when prefers-reduced-motion is active."
                  }
                />
                <MtcToggle
                  checked={tatamiBorder}
                  onChange={setTatamiBorder}
                  label={isZh ? "蔺草榻榻米素锦缘边" : "Woven Tatami Border Hem"}
                  description={
                    isZh
                      ? "在主要壁龛卡片底部保留 3px 叠席边饰。"
                      : "Displays a grounded 3px woven tatami brocade rule along alcove bases."
                  }
                />
                <MtcToggle
                  checked={verticalScroll}
                  onChange={setVerticalScroll}
                  label={isZh ? "床之间竖排挂轴题跋" : "Vertical Tokonoma Hanging Scroll"}
                  description={
                    isZh
                      ? "保留四字禅茶竖排书带以强化非对称空间秩序。"
                      : "Keep compact vertical calligraphy spine alongside horizontal bilingual notes."
                  }
                />
                <MtcToggle
                  checked={rakuDarkSync}
                  onChange={setRakuDarkSync}
                  label={isZh ? "黑乐窑铁釉深色模式联动" : "Raku Black-Glaze Dark Sync"}
                  description={
                    isZh
                      ? "夜间极性自动映射为黑乐窑暗底与萤翠抹茶色阶。"
                      : "Maps dark mode cleanly to black raku glaze and luminous Uji matcha accents."
                  }
                />
              </div>
            </MtcAlcoveCard>

            <MtcAlcoveCard>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="mtc-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--mtc-ink-muted)] uppercase">
                  <MtcIcon icon={Terminal} size="xs" className="text-[var(--mtc-tea-text)]" />
                  <span>chashitsu-ujisui.tea.json</span>
                </span>
                <MtcBadge tone="matcha">LIVE JSON</MtcBadge>
              </div>
              <div className="mtc-hearth overflow-x-auto p-3">
                <pre className="mtc-mono text-[11.5px] leading-[1.65] text-[var(--mtc-ink-sub)]">
                  {teaRoomConfig}
                </pre>
              </div>
            </MtcAlcoveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
