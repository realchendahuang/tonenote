import { CloudSun, Mail, Newspaper, Send, Subtitles } from "lucide-react";
import * as React from "react";
import {
  TtxBadge,
  TtxButton,
  TtxCarouselSubpage,
  TtxFastextBar,
  TtxHeaderBar,
  TtxIcon,
  TtxInput,
  TtxMosaicBanner,
  TtxPixelWeatherMap,
  type TtxLocale,
} from "../primitives";

type ReaderChannel = "101" | "400" | "888" | "550";

interface MailbagItem {
  id: string;
  sender: string;
  city: string;
  text: string;
}

const NEWS_SUBPAGES: Array<{
  title: { zh: string; en: string };
  paragraphs: Array<{ zh: string; en: string }>;
}> = [
  {
    title: {
      zh: "子页 1/3 · 海底光缆主干今晨正式并网",
      en: "SUB 1/3 · SUBSEA OPTICAL TRUNK GOES LIVE",
    },
    paragraphs: [
      {
        zh: "欧洲广播与电信工程联合团队今晨宣布，横跨海峡的 12 芯光缆主干已顺利通过满载测试。",
        en: "Broadcast engineers confirmed at 06:00 GMT that the 12-core subsea optical trunk passed full load trials.",
      },
      {
        zh: "本次扩容使 TELEFAX 800 场消隐轮播周期从 18 秒缩短至 5.4 秒，家庭电视换页等待几乎消失。",
        en: "The upgrade cuts TELEFAX 800 carousel cycle time from 18 seconds down to 5.4 seconds on standard TV sets.",
      },
    ],
  },
  {
    title: {
      zh: "子页 2/3 · 各地发射台同步升级 8 色字符 ROM",
      en: "SUB 2/3 · REGIONAL TRANSMITTERS UPGRADE ROM",
    },
    paragraphs: [
      {
        zh: "伦敦水晶宫、曼彻斯特冬山与爱丁堡发射台已连夜完成同步校验，全部 P100–P888 频道零中断。",
        en: "London, Manchester, and Edinburgh towers completed overnight VBI sync checks with zero downtime across P100-P888.",
      },
      {
        zh: "新增 2×3 块状马赛克气象图与实时体育比分滚动播报将率先在早间档上线。",
        en: "Expanded 2x3 block-mosaic weather maps and live Saturday sport vidiprinter pages roll out immediately.",
      },
    ],
  },
  {
    title: {
      zh: "子页 3/3 · 观众热线与 P550 电文来信箱",
      en: "SUB 3/3 · VIEWER MAILBAG ON PAGE P550",
    },
    paragraphs: [
      {
        zh: "欢迎通过右侧 P550 电文信箱发送您的收视信号报告与点播建议，精选来信将每日滚动播出。",
        en: "Send your reception reports and programme tips via the P550 Mailbag on the right for same-day broadcast.",
      },
      {
        zh: "提示：按遥控器绿色键查看 P400 像素气象图，按蓝色键开启 P888 实时隐藏字幕。",
        en: "Tip: Press GREEN for P400 Pixel Weather or BLUE for P888 Live Subtitles.",
      },
    ],
  },
];

export default function TeletextCeefaxContent({ locale = "zh" }: { locale?: TtxLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<ReaderChannel>("101");
  const [subpage, setSubpage] = React.useState(1);
  const [held, setHeld] = React.useState(false);
  const [regionCode, setRegionCode] = React.useState("LDN");

  // Interactive P550 Viewer Mailbag
  const [sender, setSender] = React.useState(isZh ? "张伟 · 伦敦" : "A.CLARKE · BRISTOL");
  const [letter, setLetter] = React.useState("");
  const [letterError, setLetterError] = React.useState<string | undefined>(undefined);
  const [mailbag, setMailbag] = React.useState<MailbagItem[]>([
    {
      id: "mb1",
      sender: "H.DAVIES",
      city: "CARDIFF",
      text: isZh
        ? "今晚 P400 像素气象图清晰度极佳，曼彻斯特与西南海岸预报非常准确！"
        : "CRISP RECEPTION ON P400 PIXEL WEATHER TONIGHT — SPOT-ON COASTAL FORECAST!",
    },
    {
      id: "mb2",
      sender: "M.SATO",
      city: "LONDON",
      text: isZh
        ? "P888 隐藏字幕同步速度提升明显，期待周末甲级联赛全程文字播报。"
        : "P888 SUBTITLE SYNC FEELS INSTANT AFTER THE VBI UPGRADE. READY FOR SATURDAY SPORT!",
    },
  ]);

  const handleJump = (digits: string) => {
    if (digits === "101" || digits === "400" || digits === "888" || digits === "550") {
      setChannel(digits);
    } else {
      setChannel("101");
    }
  };

  const handlePostLetter = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = letter.trim();
    if (clean.length < 4) {
      setLetterError(
        isZh
          ? "来信内容至少需要 4 个字符才能上屏播发。"
          : "ENTER AT LEAST 4 CHARACTERS TO BROADCAST."
      );
      return;
    }
    setLetterError(undefined);
    setMailbag((prev) => [
      {
        id: `mb-${prev.length + 1}`,
        sender: sender.trim().toUpperCase() || "VIEWER",
        city: "P550",
        text: clean,
      },
      ...prev,
    ]);
    setLetter("");
  };

  const activeNews = NEWS_SUBPAGES[subpage - 1] ?? NEWS_SUBPAGES[0];

  return (
    <div className="ttx-root ttx-scanlines min-h-full w-full overflow-x-hidden">
      <TtxHeaderBar
        pageNumber={channel}
        sectionLabel={isZh ? "电文阅读台 & P550 来信箱" : "TELEFAX READER & P550 MAILBAG"}
        onJumpPage={handleJump}
        locale={locale}
      />

      <main className="mx-auto max-w-6xl space-y-4 p-3 sm:p-5">
        <TtxMosaicBanner
          title={
            channel === "101"
              ? isZh
                ? "P101 突发新闻三子页轮播"
                : "P101 BREAKING NEWS CAROUSEL"
              : channel === "400"
                ? isZh
                  ? "P400 块状马赛克气象台"
                  : "P400 BLOCK-MOSAIC WEATHER"
                : channel === "888"
                  ? isZh
                    ? "P888 实时隐藏字幕流"
                    : "P888 LIVE SUBTITLES FEED"
                  : isZh
                    ? "P550 观众来信电文台"
                    : "P550 VIEWER MAILBAG"
          }
          subtitle={
            isZh
              ? "点击底部红/绿/黄/蓝 Fastext 快捷键在四大播控视图间毫秒切换"
              : "USE THE 4-COLOR FASTEXT FOOTER BAR TO FLIP BETWEEN NEWS, WEATHER, SUBTITLES & MAILBAG"
          }
          pageCode={`P${channel}`}
          tone={
            channel === "101"
              ? "red"
              : channel === "400"
                ? "green"
                : channel === "888"
                  ? "magenta"
                  : "blue"
          }
        />

        {/* Main Split Reader + Interactive Viewer Mailbag */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Active Teletext Feature Page */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="ttx-page-roll min-w-0 space-y-3 border-2 p-4 lg:col-span-7"
          >
            {/* Quick Channel Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <TtxButton
                variant={channel === "101" ? "red" : "outline"}
                size="sm"
                onClick={() => setChannel("101")}
              >
                <TtxIcon icon={Newspaper} size="xs" />
                <span>P101 {isZh ? "头条" : "NEWS"}</span>
              </TtxButton>
              <TtxButton
                variant={channel === "400" ? "green" : "outline"}
                size="sm"
                onClick={() => setChannel("400")}
              >
                <TtxIcon icon={CloudSun} size="xs" />
                <span>P400 {isZh ? "气象" : "WTHR"}</span>
              </TtxButton>
              <TtxButton
                variant={channel === "888" ? "magenta" : "outline"}
                size="sm"
                onClick={() => setChannel("888")}
              >
                <TtxIcon icon={Subtitles} size="xs" />
                <span>P888 {isZh ? "字幕" : "SUBS"}</span>
              </TtxButton>
            </div>

            {channel === "101" || channel === "550" ? (
              <div className="space-y-3">
                <TtxCarouselSubpage
                  current={subpage}
                  total={NEWS_SUBPAGES.length}
                  held={held}
                  onToggleHold={() => setHeld((h) => !h)}
                  onPrev={() => setSubpage((s) => (s === 1 ? NEWS_SUBPAGES.length : s - 1))}
                  onNext={() => setSubpage((s) => (s === NEWS_SUBPAGES.length ? 1 : s + 1))}
                  locale={locale}
                />

                <h2 className="ttx-pixel text-base font-bold text-[var(--ttx-yellow)] sm:text-lg">
                  {isZh ? activeNews.title.zh : activeNews.title.en}
                </h2>

                <div className="space-y-2.5">
                  {activeNews.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        backgroundColor: "var(--ttx-bg-elevated)",
                        borderColor: "var(--ttx-rule)",
                      }}
                      className="ttx-mono border p-3 text-xs leading-relaxed text-[var(--ttx-ink)]"
                    >
                      {isZh ? p.zh : p.en}
                    </p>
                  ))}
                </div>
              </div>
            ) : null}

            {channel === "400" ? (
              <TtxPixelWeatherMap
                selectedCode={regionCode}
                onSelectRegion={(r) => setRegionCode(r.code)}
                locale={locale}
              />
            ) : null}

            {channel === "888" ? (
              <div
                style={{
                  backgroundColor: "var(--ttx-bg)",
                  borderColor: "var(--ttx-magenta-fill)",
                }}
                className="ttx-mono space-y-2.5 border-2 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <TtxBadge tone="magenta" flash>
                    P888 LIVE CAPTION
                  </TtxBadge>
                  <span className="text-[11px] font-bold text-[var(--ttx-green)]">
                    CH 01 · 50HZ
                  </span>
                </div>
                <div className="space-y-2 text-xs font-bold">
                  <p className="bg-[var(--ttx-bg-surface)] px-2.5 py-2 text-[var(--ttx-yellow)]">
                    {isZh
                      ? "【主持人】欢迎回到微机实验室，现在屏幕上是 40×24 字符点阵缓冲区。"
                      : "[HOST] WELCOME BACK TO MICRO LAB — HERE IS OUR 40X24 CHARACTER BUFFER."}
                  </p>
                  <p className="bg-[var(--ttx-bg-surface)] px-2.5 py-2 text-[var(--ttx-cyan)]">
                    {isZh
                      ? "【工程师】只需 1KB 显存即可每秒刷新整页 8 色图文电视广播。"
                      : "[ENGINEER] ONLY 1KB OF VIDEO RAM REFRESHES AN ENTIRE 8-COLOR BROADCAST PAGE."}
                  </p>
                  <p className="bg-[var(--ttx-bg-surface)] px-2.5 py-2 text-[var(--ttx-green)]">
                    {isZh
                      ? "【旁白】完整电路图与代码清单刊载于今晚 P700 科技专刊。"
                      : "[NARRATOR] FULL SCHEMATICS AND CODE LISTINGS AIR TONIGHT ON PAGE P700."}
                  </p>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right: P550 Viewer Mailbag */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="flex min-w-0 flex-col justify-between gap-3 border-2 p-4 lg:col-span-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--ttx-rule)] pb-2">
                <div className="ttx-pixel flex items-center gap-1.5 text-xs font-bold text-[var(--ttx-yellow)]">
                  <TtxIcon icon={Mail} size="xs" />
                  <span>{isZh ? "P550 观众来信电文" : "P550 VIEWER MAILBAG"}</span>
                </div>
                <TtxBadge tone="cyan">{mailbag.length} MSG</TtxBadge>
              </div>

              <div className="space-y-2">
                {mailbag.map((item) => (
                  <article
                    key={item.id}
                    style={{
                      backgroundColor: "var(--ttx-bg-elevated)",
                      borderColor: "var(--ttx-rule)",
                    }}
                    className="ttx-mono border-l-4 border-l-[var(--ttx-yellow-fill)] p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                      <span className="text-[var(--ttx-cyan)]">{item.sender}</span>
                      <span className="text-[var(--ttx-green)]">{item.city}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ttx-ink)]">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <form
              onSubmit={handlePostLetter}
              style={{ borderColor: "var(--ttx-rule)" }}
              className="space-y-2.5 border-t-2 pt-3"
            >
              <TtxInput
                label={isZh ? "来信署名 · 城市" : "CALLER NAME · CITY"}
                prefixCode="FROM"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
              />
              <TtxInput
                label={isZh ? "电文短讯 (40 列播发)" : "BROADCAST NOTE (40-COL)"}
                prefixCode="P550"
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                error={letterError}
                placeholder={
                  isZh
                    ? "输入收视报告或留言，按发送即刻上屏..."
                    : "Type reception report or viewer note..."
                }
              />
              <TtxButton type="submit" variant="yellow" className="w-full">
                <TtxIcon icon={Send} size="xs" />
                <span>{isZh ? "播发至 P550 信箱" : "TRANSMIT TO P550"}</span>
              </TtxButton>
            </form>
          </section>
        </div>

        <TtxFastextBar
          red={{
            label: isZh ? "新闻 101" : "NEWS 101",
            page: "101",
            onClick: () => setChannel("101"),
          }}
          green={{
            label: isZh ? "气象 400" : "WTHR 400",
            page: "400",
            onClick: () => setChannel("400"),
          }}
          yellow={{
            label: isZh ? "来信 550" : "MAIL 550",
            page: "550",
            onClick: () => setChannel("550"),
          }}
          blue={{
            label: isZh ? "字幕 888" : "SUBS 888",
            page: "888",
            onClick: () => setChannel("888"),
          }}
        />
      </main>
    </div>
  );
}
