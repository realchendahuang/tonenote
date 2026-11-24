import {
  ArrowRight,
  Bolt,
  Check,
  DollarSign,
  Flame,
  Layers,
  Megaphone,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  BrtButton,
  BrtCard,
  BrtIcon,
  BrtMark,
  BrtProgressBar,
  BrtSticker,
  BrtStickerTag,
  BrtSwitch,
} from "../primitives";

type LandingLocale = "zh" | "en";
type PlanId = "starter" | "pro" | "label";

export default function NeoBrutalismLandingExample({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";

  const [copies, setCopies] = React.useState(250);
  const [unitPrice, setUnitPrice] = React.useState(19);
  const [annualBilling, setAnnualBilling] = React.useState(true);
  const [selectedPlan, setSelectedPlan] = React.useState<PlanId>("pro");
  const [droppedDemo, setDroppedDemo] = React.useState(false);

  const grossRevenue = copies * unitPrice;
  const creatorTake = Math.round(grossRevenue * 0.95);

  const tickerText = isZh
    ? [
        "★ 保留 95% 创作净收入",
        "⚡ 零隐形抽成 · 即时分账",
        "💥 三分钟上架数字志与代码套件",
        "🔥 零中间商废话",
      ]
    : [
        "★ KEEP 95% CREATOR PAYOUT",
        "⚡ INSTANT PAYOUTS · ZERO FLUFF",
        "💥 SHIP ZINES, FONTS & CODE IN 3 MIN",
        "🔥 NO PLATFORM GATEKEEPING",
      ];

  const plans: {
    id: PlanId;
    name: string;
    monthly: number;
    yearly: number;
    tone: "surface" | "yellow" | "cyan";
    tag: string;
    perks: string[];
  }[] = [
    {
      id: "starter",
      name: isZh ? "街头起步版" : "RAW STARTER",
      monthly: 0,
      yearly: 0,
      tone: "surface",
      tag: isZh ? "零月费" : "FREE FOREVER",
      perks: isZh
        ? [
            "无限上传电子志 / 模板 / 字体包",
            "5% 成交技术服务费，无隐藏账单",
            "内置高转化独立直卖收银页",
          ]
        : [
            "Unlimited zines, templates & code drops",
            "Flat 5% per sale, zero monthly rent",
            "Built-in bold checkout & license keys",
          ],
    },
    {
      id: "pro",
      name: isZh ? "独立造物 Pro" : "INDIE PRO",
      monthly: 19,
      yearly: 15,
      tone: "yellow",
      tag: isZh ? "最受欢迎 · MOST LOUD" : "MOST LOUD ★",
      perks: isZh
        ? [
            "0% 额外抽成 + 绑定自定义独立域名",
            "支持订阅会员墙、内测码与早鸟贴纸",
            "实时社区热评与邮件推送 25,000 封/月",
          ]
        : [
            "0% platform cut + custom domain mapping",
            "Memberships, discount stamps & early drops",
            "25,000 raw newsletter dispatches / mo",
          ],
    },
    {
      id: "label",
      name: isZh ? "厂牌联名版" : "STUDIO LABEL",
      monthly: 49,
      yearly: 39,
      tone: "cyan",
      tag: isZh ? "团队协作" : "FOR COLLECTIVES",
      perks: isZh
        ? [
            "最多 8 名联合创作者自动按比例分账",
            "专属 Webhook、API 与批量发码工具",
            "优先人工极速结算与定制发票抬头",
          ]
        : [
            "Auto revenue splits across 8 co-makers",
            "Full webhooks, API & bulk license minting",
            "Priority instant payouts & VAT invoicing",
          ],
    },
  ];

  return (
    <div className="brt-canvas brt-dot-grid min-h-screen w-full min-w-0 overflow-x-hidden">
      {/* Top Thick-Bordered Navbar */}
      <header className="border-b-[3px] border-[var(--brt-border-ink)] bg-[var(--brt-surface)] px-4 py-3.5 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrtMark className="h-9 w-9" />
            <div>
              <div
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-base font-extrabold tracking-tight uppercase"
              >
                ZINEPRESS
              </div>
              <div
                style={{ fontFamily: "var(--brt-font-mono)" }}
                className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--brt-ink-muted)]"
              >
                {isZh ? "独立造物直卖平台" : "INDIE CREATOR PRESS"}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Main">
            {(isZh
              ? ["宣言", "创作者收益", "定价", "发行志"]
              : ["Manifesto", "Payouts", "Pricing", "Zine"]
            ).map((navItem) => (
              <button
                key={navItem}
                type="button"
                className="brt-focusable cursor-pointer rounded-[4px] border-2 border-transparent px-3 py-1.5 text-sm font-bold hover:border-[var(--brt-border-ink)] hover:bg-[var(--brt-yellow)] hover:text-[var(--brt-on-pop)]"
              >
                {navItem}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <BrtButton
              size="sm"
              shadowSize="sm"
              variant="yellow"
              onClick={() => setDroppedDemo((v) => !v)}
            >
              <BrtIcon icon={droppedDemo ? Check : Zap} size="xs" />
              {droppedDemo
                ? isZh
                  ? "样刊已上线!"
                  : "DROP LIVE!"
                : isZh
                  ? "开始直卖"
                  : "START SELLING"}
            </BrtButton>
          </div>
        </div>
      </header>

      {/* Full-Bleed Overflow-Safe Linear Manifesto Ticker */}
      <div
        style={{ backgroundColor: "var(--brt-yellow)", color: "var(--brt-on-pop)" }}
        className="w-full overflow-hidden border-b-[3px] border-[var(--brt-border-ink)] py-2"
      >
        <div
          style={{ fontFamily: "var(--brt-font-mono)" }}
          className="brt-marquee-track text-xs font-extrabold uppercase tracking-wider"
        >
          {[...tickerText, ...tickerText, ...tickerText, ...tickerText].map((line, i) => (
            <span key={i} className="mx-5 shrink-0 whitespace-nowrap">
              {line}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 lg:px-10">
        {/* HERO SECTION */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrtStickerTag tone="coral" tilt="left">
                <Flame size={12} strokeWidth={2.5} />
                {isZh ? "反千篇一律 SaaS 宣言" : "ANTI-BLAND SAAS MANIFESTO"}
              </BrtStickerTag>
              <BrtStickerTag tone="mint">
                {isZh ? "已有 14,820 位独立创作者" : "14,820+ INDIE MAKERS"}
              </BrtStickerTag>
            </div>

            <h1
              style={{ fontFamily: "var(--brt-font-display)" }}
              className="text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-6xl"
            >
              {isZh ? (
                <>
                  造出尖锐的作品，
                  <br />
                  <span
                    style={{ backgroundColor: "var(--brt-yellow)", color: "var(--brt-on-pop)" }}
                    className="mt-1 inline-block border-[3px] border-[var(--brt-border-ink)] px-2.5 py-0.5"
                  >
                    直接卖给同频的人。
                  </span>
                </>
              ) : (
                <>
                  Make Loud Things.
                  <br />
                  <span
                    style={{ backgroundColor: "var(--brt-yellow)", color: "var(--brt-on-pop)" }}
                    className="mt-1 inline-block border-[3px] border-[var(--brt-border-ink)] px-2.5 py-0.5"
                  >
                    Keep 95% Instantly.
                  </span>
                </>
              )}
            </h1>

            <p className="max-w-xl text-base font-medium leading-relaxed text-[var(--brt-ink-secondary)]">
              {isZh
                ? "不用写臃肿的电商后台，也不必向算法低头。上传你的设计包、独立电子志、开源插件或音乐采样，3 分钟生成极具辨识度的独立创作者直卖主页。"
                : "Skip bloated checkout funnels and algorithmic begging. Upload your design pack, digital zine, indie tool, or synth kit—publish a high-voltage storefront in 3 minutes."}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <BrtButton
                size="lg"
                shadowSize="lg"
                variant="yellow"
                onClick={() => setDroppedDemo(true)}
              >
                <BrtIcon icon={Rocket} size="sm" />
                {isZh ? "免费发布首件作品" : "Launch First Drop Free"}
                <BrtIcon icon={ArrowRight} size="sm" />
              </BrtButton>
              <BrtButton
                size="lg"
                shadowSize="md"
                variant="cyan"
                onClick={() => setCopies((c) => (c >= 5000 ? 250 : c * 2))}
              >
                <BrtIcon icon={Bolt} size="sm" />
                {isZh ? "倍增销量模拟" : "Double Mock Sales"}
              </BrtButton>
            </div>
          </div>

          {/* Right Interactive Creator Revenue & Live Drop Card */}
          <div className="lg:col-span-5">
            <BrtCard tone="surface" shadow="lg" className="overflow-hidden p-0">
              <div
                style={{ backgroundColor: "var(--brt-cyan)", color: "var(--brt-on-pop)" }}
                className="flex items-center justify-between gap-2 border-b-[3px] border-[var(--brt-border-ink)] px-5 py-3"
              >
                <span
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-xs font-extrabold uppercase tracking-wider"
                >
                  {isZh ? "创作者净收益计算器" : "LIVE PAYOUT CALCULATOR"}
                </span>
                <BrtSticker kind="bolt" className="h-7 w-7" />
              </div>

              <div className="space-y-5 p-5">
                <div className="space-y-2">
                  <div
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="flex justify-between text-xs font-extrabold uppercase"
                  >
                    <span>{isZh ? "月售出份数" : "MONTHLY COPIES"}</span>
                    <span>{copies.toLocaleString()}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[50, 250, 1000, 5000].map((num) => (
                      <BrtButton
                        key={num}
                        size="sm"
                        shadowSize="sm"
                        variant={copies === num ? "yellow" : "paper"}
                        pressed={copies === num}
                        onClick={() => setCopies(num)}
                      >
                        {num >= 1000 ? `${num / 1000}K` : num}
                      </BrtButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="flex justify-between text-xs font-extrabold uppercase"
                  >
                    <span>{isZh ? "作品定价" : "UNIT PRICE"}</span>
                    <span>${unitPrice}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[9, 19, 39, 79].map((p) => (
                      <BrtButton
                        key={p}
                        size="sm"
                        shadowSize="sm"
                        variant={unitPrice === p ? "violet" : "paper"}
                        pressed={unitPrice === p}
                        onClick={() => setUnitPrice(p)}
                      >
                        ${p}
                      </BrtButton>
                    ))}
                  </div>
                </div>

                {/* Result Box in Mint Lime */}
                <div
                  style={{ backgroundColor: "var(--brt-mint)", color: "var(--brt-on-pop)" }}
                  className="brt-box-sm space-y-1.5 rounded-[4px] p-4"
                >
                  <div
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="flex items-center justify-between text-xs font-extrabold uppercase"
                  >
                    <span>{isZh ? "你实际到手 (95%)" : "YOU KEEP (95%)"}</span>
                    <DollarSign size={14} strokeWidth={2.5} />
                  </div>
                  <div
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="text-3xl font-extrabold tabular-nums sm:text-4xl"
                  >
                    ${creatorTake.toLocaleString()}
                    <span className="text-sm font-bold"> / mo</span>
                  </div>
                  <div className="text-xs font-bold">
                    {isZh
                      ? `总流水 $${grossRevenue.toLocaleString()} · 无月租扣费`
                      : `Gross $${grossRevenue.toLocaleString()} · Direct weekly wire`}
                  </div>
                </div>

                <BrtProgressBar
                  value={Math.min(100, Math.round((creatorTake / 25000) * 100))}
                  tone="yellow"
                  label={isZh ? "独立全职目标进度" : "INDIE FREEDOM BAR"}
                />
              </div>
            </BrtCard>
          </div>
        </section>

        {/* MANIFESTO FEATURE GRID */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              tone: "yellow" as const,
              sticker: "starburst" as const,
              title: isZh ? "秒级上架收款" : "3-Min Storefront",
              body: isZh
                ? "拖入 ZIP 或 PDF，选一张荧光黄封面贴纸，链接即刻可收款。"
                : "Drop a ZIP or PDF, slap on a bold sticker, and share a live checkout link.",
            },
            {
              tone: "cyan" as const,
              sticker: "floppy" as const,
              title: isZh ? "数字授权码自动发" : "Auto License Keys",
              body: isZh
                ? "每笔订单自动铸造唯一序列号，支持桌面软件、字体与开源插件。"
                : "Mint deterministic license keys automatically for apps, fonts, and plugins.",
            },
            {
              tone: "mint" as const,
              sticker: "megaphone" as const,
              title: isZh ? "自带读者邮件列表" : "Own Your Audience",
              body: isZh
                ? "100% 导出买方邮箱 CSV，新品发布一键群发，不受平台限流。"
                : "Export 100% of buyer emails anytime. Blast new issues without feed throttling.",
            },
            {
              tone: "violet" as const,
              sticker: "barcode" as const,
              title: isZh ? "全球税务自动代扣" : "Global Tax Handled",
              body: isZh
                ? "自动生成合规收据与增值税凭证，让你专注创作而非对账单。"
                : "Automated VAT receipts and clean payout statements so you just keep shipping.",
            },
          ].map((feat) => (
            <BrtCard
              key={feat.title}
              tone="surface"
              shadow="md"
              pressable
              className="overflow-hidden p-0"
            >
              <div
                style={{
                  backgroundColor:
                    feat.tone === "yellow"
                      ? "var(--brt-yellow)"
                      : feat.tone === "cyan"
                        ? "var(--brt-cyan)"
                        : feat.tone === "mint"
                          ? "var(--brt-mint)"
                          : "var(--brt-violet)",
                  color: "var(--brt-on-pop)",
                }}
                className="flex items-center justify-between border-b-[2.5px] border-[var(--brt-border-ink)] px-4 py-3"
              >
                <span className="text-sm font-extrabold">{feat.title}</span>
                <BrtSticker kind={feat.sticker} className="h-9 w-9" />
              </div>
              <p className="p-4 text-xs font-semibold leading-relaxed text-[var(--brt-ink-secondary)]">
                {feat.body}
              </p>
            </BrtCard>
          ))}
        </section>

        {/* BOLD PRICING SECTION */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <BrtStickerTag tone="violet">
                <Layers size={12} strokeWidth={2.5} />
                {isZh ? "透明直白定价" : "NO-BS PRICING"}
              </BrtStickerTag>
              <h2
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-2xl font-extrabold sm:text-4xl"
              >
                {isZh ? "选一套趁手的发行装备" : "Pick Your Publishing Rig"}
              </h2>
            </div>

            <div className="brt-box-sm flex items-center gap-3 rounded-[4px] bg-[var(--brt-surface)] px-4 py-2.5">
              <span className="text-xs font-extrabold uppercase">
                {isZh ? "按年付省 20%" : "ANNUAL (-20%)"}
              </span>
              <BrtSwitch
                checked={annualBilling}
                onChange={setAnnualBilling}
                ariaLabel="Toggle annual billing"
                activeTone="yellow"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const price = annualBilling ? plan.yearly : plan.monthly;
              const isSelected = selectedPlan === plan.id;
              return (
                <BrtCard
                  key={plan.id}
                  tone={plan.tone}
                  shadow={plan.id === "pro" ? "lg" : "md"}
                  className="flex flex-col justify-between space-y-6 p-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--brt-font-mono)" }}
                        className="text-xs font-extrabold uppercase tracking-wider"
                      >
                        {plan.name}
                      </span>
                      <BrtStickerTag
                        tone={plan.tone === "yellow" ? "ink" : "yellow"}
                        tilt={plan.id === "pro" ? "right" : "none"}
                      >
                        {plan.tag}
                      </BrtStickerTag>
                    </div>

                    <div
                      style={{ fontFamily: "var(--brt-font-mono)" }}
                      className="flex items-baseline gap-1 text-4xl font-extrabold tabular-nums"
                    >
                      <span>${price}</span>
                      <span className="text-sm font-bold opacity-80">/{isZh ? "月" : "mo"}</span>
                    </div>

                    <ul className="space-y-2.5 border-t-2 border-current pt-4 text-sm font-bold">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <span
                            style={{
                              borderColor: "var(--brt-on-pop)",
                              backgroundColor: "var(--brt-chip-paper)",
                              color: "var(--brt-on-pop)",
                            }}
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border-2"
                          >
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <BrtButton
                    variant={isSelected ? "mint" : plan.tone === "surface" ? "yellow" : "ink"}
                    size="md"
                    className="w-full"
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    <BrtIcon icon={isSelected ? Check : Sparkles} size="xs" />
                    {isSelected
                      ? isZh
                        ? "当前已选方案 ✓"
                        : "SELECTED RIG ✓"
                      : isZh
                        ? `启用 ${plan.name}`
                        : `CHOOSE ${plan.name}`}
                  </BrtButton>
                </BrtCard>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
