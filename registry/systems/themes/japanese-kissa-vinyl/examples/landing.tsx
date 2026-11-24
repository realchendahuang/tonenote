import {
  BookOpen,
  Check,
  Coffee,
  Copy,
  Disc3,
  Flame,
  Headphones,
  Music,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  KsaBadge,
  KsaButton,
  KsaIcon,
  KsaObiSwitcher,
  KsaSleeveCard,
  KsaTurntableDeck,
  KsaVinylMark,
  KsaVuMeter,
  ksaObiClass,
  type KsaObiTone,
  type KsaLocale,
  type KsaRpm,
} from "../primitives";

interface TonightSpin {
  id: string;
  catalog: string;
  obiZh: string;
  obiEn: string;
  title: { zh: string; en: string };
  artist: string;
  year: string;
  rpm: KsaRpm;
  levelDb: number;
  tone: KsaObiTone;
  note: { zh: string; en: string };
}

const TONIGHT_SPINS: TonightSpin[] = [
  {
    id: "spin-1",
    catalog: "KSA-7401",
    obiZh: "昭和四九年 · 初版帯",
    obiEn: "SHOWA 49 · FIRST PRESS",
    title: { zh: "神保町深夜四重奏", en: "Jinbocho Midnight Quartet" },
    artist: "Kenji Morita Quartet",
    year: "1974 · MONO",
    rpm: 33,
    levelDb: -3.2,
    tone: "indigo",
    note: {
      zh: "深槽单声道直刻录音，中音萨克斯经 300B 真空管放大后泛出温和琥珀木韵。",
      en: "Deep-groove mono pressing where tenor saxophone blooms through single-ended 300B triodes.",
    },
  },
  {
    id: "spin-2",
    catalog: "KSA-7412",
    obiZh: "藍染限定 · 喫茶推薦",
    obiEn: "AIZOME EDITION · SALON PICK",
    title: { zh: "雨夜蓝调与深焙手冲", en: "Rainy Counter & Dark Roast" },
    artist: "Haruka Sato Trio",
    year: "1976 · STEREO",
    rpm: 33,
    levelDb: -5.4,
    tone: "amber",
    note: {
      zh: "钢琴弱音踏板与低音提琴拨弦颗粒分明，适合细雨傍晚静坐木吧台一整面聆听。",
      en: "Felt-damped piano voicings and woody upright bass crafted for an uninterrupted side at the counter.",
    },
  },
  {
    id: "spin-3",
    catalog: "KSA-7428",
    obiZh: "四十五轉 · 現場試聽盤",
    obiEn: "45 RPM · DIRECT CUT",
    title: { zh: "青山一号室实况录音", en: "Live at Aoyama Studio One" },
    artist: "Tatsuya Noda Sextet",
    year: "1979 · 45 RPM",
    rpm: 45,
    levelDb: -1.1,
    tone: "indigo",
    note: {
      zh: "45 转高动态母盘直切，铜管齐奏将模拟 VU 表针推向 -1 dB 临界暖区。",
      en: "High-headroom 45 RPM direct-to-disc brass dynamics kissing -1 dB on the analog VU arc.",
    },
  },
];

export default function JapaneseKissaVinylLanding({ locale = "zh" }: { locale?: KsaLocale }) {
  const isZh = locale === "zh";
  const [obiTone, setObiTone] = React.useState<KsaObiTone>("amber");
  const [spinId, setSpinId] = React.useState("spin-1");
  const [rpm, setRpm] = React.useState<KsaRpm>(33);
  const [spinning, setSpinning] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  const activeSpin = TONIGHT_SPINS.find((s) => s.id === spinId) ?? TONIGHT_SPINS[0];
  const requestSlip = `KISSA HIBIKI · REQUEST SLIP :: ${activeSpin.catalog} (${activeSpin.artist}) @ ${rpm === 33 ? "33⅓" : "45"} RPM`;

  const handleSelectSpin = (item: TonightSpin) => {
    setSpinId(item.id);
    setRpm(item.rpm);
    setSpinning(true);
  };

  const handleCopySlip = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(requestSlip).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`ksa-root ${ksaObiClass(obiTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Salon Header */}
        <header className="ksa-sleeve flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <KsaVinylMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="ksa-display truncate text-[17px] font-bold text-[var(--ksa-ink)]">
                {isZh ? "喫茶 響 · KISSA HIBIKI" : "KISSA HIBIKI · TOKYO 1974"}
              </div>
              <div className="ksa-mono truncate text-[11px] text-[var(--ksa-ink-muted)]">
                {isZh
                  ? "昭和爵士黑胶聆听室 · 300B 真空管号角音响系统"
                  : "SHOWA JAZZ KISSA LISTENING SALON · 300B TUBE & HORN SYSTEM"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <KsaBadge tone="moss">
              <span className="ksa-tube-breathe h-1.5 w-1.5 rounded-full bg-[var(--ksa-amber)]" />
              <span>{isZh ? "灯丝暖机完成" : "TUBES WARMED"}</span>
            </KsaBadge>
            <KsaObiSwitcher tone={obiTone} onChange={setObiTone} locale={locale} />
          </div>
        </header>

        {/* Hero Stage: Vertical Obi Sleeve Manifesto + Rotary Turntable & Twin VU */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <KsaSleeveCard
            active
            obiLabel={isZh ? activeSpin.obiZh : activeSpin.obiEn}
            obiCode={activeSpin.catalog}
            obiTone={activeSpin.tone}
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <KsaBadge tone="obi">TN-THEME-078 · KSA-74</KsaBadge>
                  <KsaBadge tone="indigo">
                    {isZh ? "昭和黑胶侧标美学" : "VINYL OBI-STRIP HERITAGE"}
                  </KsaBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="ksa-display text-[28px] leading-[1.16] font-bold text-[var(--ksa-ink)] sm:text-[36px]">
                    {isZh
                      ? "在烘焙胡桃木与真空管琥珀光里，静听一整面 33⅓ 转黑胶。"
                      : "Settle into roasted walnut and vacuum-tube amber for one unbroken 33⅓ RPM side."}
                  </h1>
                  <p className="max-w-[52ch] text-[14.5px] leading-[1.7] text-[var(--ksa-ink-sub)]">
                    {isZh
                      ? "喫茶 響将东京老牌爵士喫茶的木质声学温度、日版 LP 竖排蓝染侧标（帯）与棉纸内页手记融为一体，在胡桃木暗房与米白宣棉纸浅色间保持沉静而精准的纸面阅读节奏。"
                      : "KISSA HIBIKI unites the walnut warmth of Tokyo jazz listening rooms, vertical aizome LP obi strips, and cream rag-paper liner notes with analog VU ballistics across both candlelit dark and linen light modes."}
                  </p>
                </div>

                {/* Tonight's Spin Selector */}
                <div className="space-y-2">
                  <div className="ksa-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ksa-ink-muted)] uppercase">
                    {isZh ? "今夜吧台点播盘面" : "TONIGHT'S COUNTER ROTATION"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TONIGHT_SPINS.map((spin) => (
                      <KsaButton
                        key={spin.id}
                        size="sm"
                        variant="outline"
                        selected={spin.id === activeSpin.id}
                        onClick={() => handleSelectSpin(spin)}
                      >
                        <KsaIcon icon={Music} size="xs" />
                        <span>{isZh ? spin.title.zh : spin.title.en}</span>
                      </KsaButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* Paper Request Slip Bar */}
              <div className="ksa-recess flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="ksa-mono block text-[12px] whitespace-nowrap text-[var(--ksa-obi-text)]">
                    {requestSlip}
                  </code>
                </div>
                <KsaButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopySlip}
                  className="shrink-0"
                >
                  <KsaIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已写点播单"
                        : "Slip Copied"
                      : isZh
                        ? "抄录点播条"
                        : "Copy Slip"}
                  </span>
                </KsaButton>
              </div>
            </div>
          </KsaSleeveCard>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <KsaSleeveCard active>
              <KsaTurntableDeck
                rpm={rpm}
                spinning={spinning}
                title={isZh ? activeSpin.title.zh : activeSpin.title.en}
                catalogCode={`${activeSpin.catalog} · ${activeSpin.year}`}
                onToggleSpin={() => setSpinning((v) => !v)}
                onChangeRpm={setRpm}
                locale={locale}
              />
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <KsaVuMeter
                  levelDb={spinning ? activeSpin.levelDb : -20}
                  channelLabel="LEFT · 300B"
                  locale={locale}
                />
                <KsaVuMeter
                  levelDb={spinning ? Math.max(-20, activeSpin.levelDb - 0.9) : -20}
                  channelLabel="RIGHT · 300B"
                  locale={locale}
                />
              </div>
            </KsaSleeveCard>
          </div>
        </section>

        {/* Three Listening-Room Rotation Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TONIGHT_SPINS.map((spin) => {
            const isSelected = spin.id === activeSpin.id;
            return (
              <KsaSleeveCard key={spin.id} active={isSelected}>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <KsaBadge tone={spin.tone === "indigo" ? "indigo" : "amber"}>
                        {spin.catalog}
                      </KsaBadge>
                      <span className="ksa-mono text-[11px] text-[var(--ksa-ink-muted)]">
                        {spin.year}
                      </span>
                    </div>
                    <h2 className="ksa-display text-[17px] font-bold text-[var(--ksa-ink)]">
                      {isZh ? spin.title.zh : spin.title.en}
                    </h2>
                    <div className="ksa-mono text-[11.5px] text-[var(--ksa-obi-text)]">
                      {spin.artist}
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ksa-ink-sub)]">
                      {isZh ? spin.note.zh : spin.note.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--ksa-border-faint)] pt-3">
                    <span className="ksa-mono text-[11.5px] text-[var(--ksa-ink-muted)]">
                      {spin.rpm === 33 ? "33⅓ RPM" : "45 RPM"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectSpin(spin)}
                      className="ksa-transition ksa-mono cursor-pointer text-[12px] font-semibold text-[var(--ksa-obi-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 正在唱盘"
                          : "● ON PLATTER"
                        : isZh
                          ? "放上唱盘 →"
                          : "CUE LP →"}
                    </button>
                  </div>
                </div>
              </KsaSleeveCard>
            );
          })}
        </section>

        {/* Quiet Salon Etiquette Footer */}
        <footer className="ksa-sleeve flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-4 text-[var(--ksa-ink-sub)]">
            <span className="inline-flex items-center gap-1.5">
              <KsaIcon icon={Flame} size="xs" className="text-[var(--ksa-amber-text)]" />
              <span className="ksa-mono">300B · 42 mA BIAS</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <KsaIcon icon={Headphones} size="xs" className="text-[var(--ksa-indigo-text)]" />
              <span>{isZh ? "静默聆听 · 请勿高声交谈" : "Quiet Listening · Conversation Low"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <KsaIcon icon={Coffee} size="xs" className="text-[var(--ksa-moss-text)]" />
              <span>{isZh ? "法兰绒深焙手冲" : "Nel-Drip Dark Roast"}</span>
            </span>
          </div>
          <span className="ksa-mono inline-flex items-center gap-1.5 text-[var(--ksa-ink-muted)]">
            <KsaIcon icon={Volume2} size="xs" />
            <KsaIcon icon={BookOpen} size="xs" />
            <KsaIcon icon={Disc3} size="xs" />
            <span>KISSA HIBIKI · SHOWA ARCHIVE</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
