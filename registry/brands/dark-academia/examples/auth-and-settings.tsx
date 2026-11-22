import * as React from "react";
import {
  BookOpen,
  Check,
  KeyRound,
  LampDesk,
  Library,
  ShieldCheck,
  Stamp,
  UserCheck,
} from "lucide-react";
import {
  AcademiaBadge,
  AcademiaBrassToggle,
  AcademiaButton,
  AcademiaCrestMark,
  AcademiaIcon,
  AcademiaOrnamentalRule,
  AcademiaRomanTabs,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type FellowshipHall = "west-vault" | "north-gallery" | "pine-rotunda";

export default function DarkAcademiaAuthAndSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  // Archivist Fellow Sign-In State
  const [fellowName, setFellowName] = React.useState(
    isZh ? "沈砚秋 · 善本馆研究员" : "Dr. Eleanor Vance"
  );
  const [fellowId, setFellowId] = React.useState("FELLOW-MDCCCLIV-047");
  const [passphrase, setPassphrase] = React.useState("••••••••••••");
  const [hall, setHall] = React.useState<FellowshipHall>("west-vault");
  const [signedIn, setSignedIn] = React.useState(false);

  // Study Desk Preferences
  const [bankerLamp, setBankerLamp] = React.useState(true);
  const [romanIndices, setRomanIndices] = React.useState(true);
  const [autoExpandFootnotes, setAutoExpandFootnotes] = React.useState(true);
  const [vaultDispatchAlerts, setVaultDispatchAlerts] = React.useState(false);

  React.useEffect(() => {
    setFellowName(isZh ? "沈砚秋 · 善本馆研究员" : "Dr. Eleanor Vance");
  }, [isZh]);

  const HALL_META: Record<
    FellowshipHall,
    { labelZh: string; labelEn: string; tier: string; carrel: string }
  > = {
    "west-vault": {
      labelZh: "西翼善本金库",
      labelEn: "West Rare Vault",
      tier: "TIER III · RARE FOLIO",
      carrel: "CARREL XIV",
    },
    "north-gallery": {
      labelZh: "北廊古典语文学厅",
      labelEn: "North Philology Gallery",
      tier: "TIER II · COLLATION",
      carrel: "CARREL VIII",
    },
    "pine-rotunda": {
      labelZh: "松木圆顶阅览室",
      labelEn: "Pine Rotunda Hall",
      tier: "TIER I · OPEN ARCHIVE",
      carrel: "CARREL XXI",
    },
  };

  const activeHall = HALL_META[hall];

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
  };

  return (
    <div className="aca-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <AcademiaBadge tone="pine">
                <AcademiaIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "学者阅览证与书斋设定" : "ARCHIVIST FELLOW ACCESS"}</span>
              </AcademiaBadge>
              <AcademiaBadge tone={signedIn ? "oxblood" : "brass"}>
                <AcademiaIcon icon={signedIn ? ShieldCheck : Stamp} size="xs" />
                <span>
                  {signedIn
                    ? isZh
                      ? "火漆验印通过"
                      : "CHARTER VERIFIED"
                    : isZh
                      ? "待核验通行凭证"
                      : "AWAITING SEAL"}
                </span>
              </AcademiaBadge>
            </div>
            <span className="aca-mono text-[11px] text-[var(--aca-ink-muted)]">
              AURELIAN COLLEGIATE ARCHIVE · REGISTRY
            </span>
          </div>

          <h1 className="aca-serif text-3xl font-semibold text-[var(--aca-ink)] sm:text-4xl">
            {isZh ? "馆员学者登录与阅览席偏好" : "Archivist Fellow Sign-In & Study Preferences"}
          </h1>
          <AcademiaOrnamentalRule numeral="EX LIBRIS" className="mt-5" />
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Archivist Fellow Sign-In Ledger */}
          <section
            style={{
              borderColor: "var(--aca-rule-strong)",
              backgroundColor: "var(--aca-bg-elevated)",
              borderRadius: "var(--aca-radius-card)",
            }}
            className="min-w-0 border p-6 sm:p-7 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                  {isZh ? "SECTIO I · 馆藏通行验印" : "SECTIO I · FELLOW ADMISSION LEDGER"}
                </span>
                <h2 className="aca-serif mt-1 text-2xl font-semibold text-[var(--aca-ink)]">
                  {isZh ? "登记学者阅览凭证" : "Present Archivist Credentials"}
                </h2>
              </div>
              <AcademiaCrestMark className="h-9 w-9 shrink-0 text-[var(--aca-brass-text)]" />
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label
                  htmlFor="aca-fellow-name"
                  className="aca-smallcaps mb-1.5 block text-[10px] text-[var(--aca-ink-muted)]"
                >
                  {isZh ? "学者署名与衔称" : "FELLOW NAME & TITLE"}
                </label>
                <input
                  id="aca-fellow-name"
                  type="text"
                  value={fellowName}
                  onChange={(e) => {
                    setFellowName(e.target.value);
                    setSignedIn(false);
                  }}
                  style={{
                    borderColor: "var(--aca-rule-strong)",
                    backgroundColor: "var(--aca-bg)",
                    color: "var(--aca-ink)",
                  }}
                  className="h-10 w-full rounded-[2px] border px-3 text-sm focus:border-[var(--aca-brass)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="aca-fellow-id"
                  className="aca-smallcaps mb-1.5 block text-[10px] text-[var(--aca-ink-muted)]"
                >
                  {isZh ? "馆藏学者编号" : "READER'S TICKET NUMBER"}
                </label>
                <input
                  id="aca-fellow-id"
                  type="text"
                  value={fellowId}
                  onChange={(e) => {
                    setFellowId(e.target.value);
                    setSignedIn(false);
                  }}
                  style={{
                    borderColor: "var(--aca-rule-strong)",
                    backgroundColor: "var(--aca-bg)",
                    color: "var(--aca-ink)",
                  }}
                  className="aca-mono h-10 w-full rounded-[2px] border px-3 text-xs focus:border-[var(--aca-brass)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="aca-fellow-pass"
                  className="aca-smallcaps mb-1.5 block text-[10px] text-[var(--aca-ink-muted)]"
                >
                  {isZh ? "金库密语" : "VAULT SEAL PASSPHRASE"}
                </label>
                <input
                  id="aca-fellow-pass"
                  type="password"
                  value={passphrase}
                  onChange={(e) => {
                    setPassphrase(e.target.value);
                    setSignedIn(false);
                  }}
                  style={{
                    borderColor: "var(--aca-rule-strong)",
                    backgroundColor: "var(--aca-bg)",
                    color: "var(--aca-ink)",
                  }}
                  className="h-10 w-full rounded-[2px] border px-3 text-sm focus:border-[var(--aca-brass)] focus:outline-none"
                />
              </div>

              <div className="pt-1">
                <div className="aca-smallcaps mb-2 text-[10px] text-[var(--aca-ink-muted)]">
                  {isZh ? "预约阅览厅与库房权限" : "ASSIGNED READING HALL"}
                </div>
                <AcademiaRomanTabs
                  value={hall}
                  onChange={(next) => {
                    setHall(next);
                    setSignedIn(false);
                  }}
                  options={[
                    { value: "west-vault", roman: "I", label: isZh ? "西翼金库" : "West Vault" },
                    { value: "north-gallery", roman: "II", label: isZh ? "北廊厅" : "North Gallery" },
                    { value: "pine-rotunda", roman: "III", label: isZh ? "松木圆厅" : "Pine Rotunda" },
                  ]}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <AcademiaButton type="submit" variant="brass">
                  <AcademiaIcon icon={signedIn ? Check : UserCheck} size="xs" />
                  <span>
                    {signedIn
                      ? isZh
                        ? "已验印进入阅览室"
                        : "Charter Authenticated"
                      : isZh
                        ? "火漆验印并签入"
                        : "Authenticate & Sign In"}
                  </span>
                </AcademiaButton>
                {signedIn ? (
                  <AcademiaButton
                    variant="vellum"
                    size="sm"
                    onClick={() => setSignedIn(false)}
                  >
                    <span>{isZh ? "退出席位" : "Sign Out"}</span>
                  </AcademiaButton>
                ) : null}
              </div>
            </form>

            {signedIn ? (
              <div
                style={{
                  borderColor: "var(--aca-brass)",
                  backgroundColor: "var(--aca-bg-pine)",
                  color: "var(--aca-on-pine)",
                }}
                className="aca-folio-settle mt-5 rounded-[2px] border p-4 text-xs leading-relaxed"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold">
                  <AcademiaIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `欢迎归馆，${fellowName}。已为您保留 ${activeHall.labelZh} ${activeHall.carrel}。`
                      : `Welcome back, ${fellowName}. ${activeHall.carrel} in the ${activeHall.labelEn} is unlocked.`}
                  </span>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Study Desk Preferences + Live Ex-Libris Admission Charter */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            {/* Study Preferences */}
            <section
              style={{
                borderColor: "var(--aca-rule-strong)",
                backgroundColor: "var(--aca-bg-surface)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                    {isZh ? "SECTIO II · 书斋与排印偏好" : "SECTIO II · STUDY DESK PREFERENCES"}
                  </span>
                  <h2 className="aca-serif mt-1 text-xl font-semibold text-[var(--aca-ink)]">
                    {isZh ? "阅读灯光、卷次与边注规制" : "Lamp Warmth, Indexing & Marginalia"}
                  </h2>
                </div>
                <AcademiaIcon icon={LampDesk} size="md" className="text-[var(--aca-brass-text)]" />
              </div>

              <div style={{ borderColor: "var(--aca-rule)" }} className="divide-y border-t">
                {[
                  {
                    title: isZh ? "银行家松绿台灯柔光" : "Hunter-Pine Banker's Lamp Tint",
                    desc: isZh
                      ? "在长篇手稿阅读时柔和纸面反差，模拟 2700K 暖烛光。"
                      : "Softens page glare during late-evening manuscript reading.",
                    checked: bankerLamp,
                    onChange: setBankerLamp,
                  },
                  {
                    title: isZh ? "罗马数字卷次标目 (I · II · III)" : "Roman Numeral Volume Indexing",
                    desc: isZh
                      ? "在目录抽屉与论著章节标题前保留拉丁罗马数字编号。"
                      : "Prefix chapters and card catalog drawers with Roman numerals.",
                    checked: romanIndices,
                    onChange: setRomanIndices,
                  },
                  {
                    title: isZh ? "自动展开侧边脚注栏" : "Auto-Expand Margin Footnotes",
                    desc: isZh
                      ? "打开手稿正文时默认并排显示学术边注与文献出处。"
                      : "Keep scholarly margin citations visible alongside treatise text.",
                    checked: autoExpandFootnotes,
                    onChange: setAutoExpandFootnotes,
                  },
                  {
                    title: isZh ? "善本库房新入藏通告" : "Rare Vault Acquisition Dispatches",
                    desc: isZh
                      ? "每逢季度新收录手稿或星图铜版时发送馆藏简报。"
                      : "Receive quarterly notices when new folios enter the West Vault.",
                    checked: vaultDispatchAlerts,
                    onChange: setVaultDispatchAlerts,
                  },
                ].map((pref) => (
                  <div
                    key={pref.title}
                    style={{ borderColor: "var(--aca-rule-faint)" }}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--aca-ink)]">{pref.title}</div>
                      <div className="mt-0.5 text-xs text-[var(--aca-ink-muted)]">{pref.desc}</div>
                    </div>
                    <AcademiaBrassToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.title}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Live Ex-Libris Admission Charter Specimen */}
            <section
              style={{
                borderColor: "var(--aca-brass)",
                backgroundColor: "var(--aca-bg-elevated)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="aca-folio-frame p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <AcademiaCrestMark className="h-6 w-6 text-[var(--aca-brass-text)]" />
                  <span className="aca-serif text-sm font-semibold tracking-[0.14em] uppercase text-[var(--aca-ink)]">
                    EX LIBRIS · AURELIAN ARCHIVE
                  </span>
                </div>
                <AcademiaBadge tone="oxblood">
                  <AcademiaIcon icon={Stamp} size="xs" />
                  <span>{activeHall.tier}</span>
                </AcademiaBadge>
              </div>

              <div
                style={{ borderColor: "var(--aca-rule)" }}
                className="grid grid-cols-1 gap-3 border-t border-b py-4 sm:grid-cols-2"
              >
                <div className="min-w-0">
                  <div className="aca-smallcaps text-[9px] text-[var(--aca-ink-muted)]">
                    {isZh ? "持证学者" : "ADMITTED FELLOW"}
                  </div>
                  <div className="aca-serif mt-0.5 truncate text-lg font-semibold text-[var(--aca-ink)]">
                    {fellowName || (isZh ? "未署名学者" : "Unnamed Fellow")}
                  </div>
                </div>
                <div className="min-w-0 sm:text-right">
                  <div className="aca-smallcaps text-[9px] text-[var(--aca-ink-muted)]">
                    {isZh ? "指定阅览厅与席位" : "HALL & CARREL"}
                  </div>
                  <div className="aca-mono mt-0.5 text-xs text-[var(--aca-brass-text)]">
                    {isZh ? activeHall.labelZh : activeHall.labelEn} · {activeHall.carrel}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--aca-ink-muted)]">
                <span className="aca-mono">{fellowId}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <AcademiaIcon icon={BookOpen} size="xs" />
                    <span>
                      {romanIndices
                        ? isZh
                          ? "罗马卷次"
                          : "ROMAN I–V"
                        : isZh
                          ? "阿拉伯页码"
                          : "ARABIC 1–5"}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <AcademiaIcon icon={Library} size="xs" />
                    <span>
                      {autoExpandFootnotes
                        ? isZh
                          ? "边注常显"
                          : "MARGIN ON"
                        : isZh
                          ? "纯静读"
                          : "MARGIN OFF"}
                    </span>
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
