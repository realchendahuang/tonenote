import * as React from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Scale,
  Sparkles,
} from "lucide-react";
import {
  GovButton,
  GovDetails,
  GovGlobalHeader,
  GovIcon,
  GovInsetText,
  GovLink,
  GovNotificationBanner,
  GovPhaseBanner,
  GovTag,
  type GovLocale,
} from "../primitives";

interface AccordionSection {
  id: string;
  zhHeading: string;
  enHeading: string;
  zhSummary: string;
  enSummary: string;
  zhBody: string;
  enBody: string;
  wcag: string;
}

const ACCORDION_SECTIONS: AccordionSection[] = [
  {
    id: "focus-appearance",
    zhHeading: "1. 焦点外观与键盘可达性（Focus Appearance）",
    enHeading: "1. Focus appearance and keyboard operability",
    zhSummary: "所有可交互控件必须支持全键盘到达并展示 #ffdd00 高对比焦点。",
    enSummary: "Every interactive control must be keyboard reachable with #ffdd00 contrast.",
    zhBody:
      "GOV.UK 在链接聚焦时以 #ffdd00 背景覆盖文字并叠加 4px 对比实线，在输入框聚焦时叠加 3px 黄色外框与 2px 黑色内描边，确保在任意色彩背景与 400% 放大模式下无需猜测当前光标位置。",
    enBody:
      "GOV.UK fills focused links with #ffdd00 plus a 4px contrasting bottom underline, and wraps focused inputs in a 3px yellow outline plus 2px inset black border so keyboard users never lose orientation even at 400% zoom.",
    wcag: "WCAG 2.2 · 2.4.11 / 2.4.13",
  },
  {
    id: "plain-language",
    zhHeading: "2. 公共白话文与 9 岁阅读理解标准",
    enHeading: "2. Plain language and clear reading structure",
    zhSummary: "短句、主动语态、动词开头的按钮文案，杜绝公文官僚术语。",
    enSummary: "Short sentences, active voice, and verb-led actions with zero bureaucratic jargon.",
    zhBody:
      "用户在面临税务、签证、医疗或补贴申办时往往处于高压力状态。界面标题应直陈行动目标（例如「检查您是否符合资格」），避免使用缩写、被动长从句或模糊的「确定」按钮。",
    enBody:
      "Citizens applying for tax, benefits, or travel passes are often under pressure. Headings must state the task directly ('Check if you are eligible'), avoiding acronyms, passive clauses, and vague 'OK' buttons.",
    wcag: "Service Standard · Point 4",
  },
  {
    id: "error-recovery",
    zhHeading: "3. 容错设计与 5px 红边错误摘要",
    enHeading: "3. Error recovery and 5px red Error Summary",
    zhSummary: "将所有字段错误汇总于页面顶部，点击错误行即刻跳转聚焦。",
    enSummary: "List every field error at the top of the page with direct focus-jump links.",
    zhBody:
      "避免禁用提交按钮来阻止提交——残障用户往往无法理解按钮为何变灰。应允许提交并在 H1 上方渲染带 5px #d4351c 边框的 Error Summary，同时在出错表单项左侧标注 5px 红线与具体修正示例。",
    enBody:
      "Avoid disabling submit buttons to prevent mistakes—disabled buttons confuse screen-reader users. Allow submission, display a 5px #d4351c Error Summary above the H1, and pair it with 5px inline error borders.",
    wcag: "WCAG 2.2 · 3.3.1 / 3.3.3",
  },
];

const JARGON_PAIRS = [
  {
    id: "utilize",
    jargonZh: "申请人须充分利用本数字化平台提交相关资质证明材料以资审核。",
    plainZh: "请使用本在线服务上传您的证明文件。",
    jargonEn: "Applicants must utilise this digital facility to furnish requisite evidentiary documentation.",
    plainEn: "Use this online service to upload your documents.",
    savingsZh: "精简 52% 字数 · 主动祈使句",
    savingsEn: "56% fewer words · direct active verb",
  },
  {
    id: "remuneration",
    jargonZh: "如未能按规定时限完成费用缴纳，相关受理流程将予以中止处理。",
    plainZh: "如果您未按期缴费，我们将暂停您的申请。",
    jargonEn: "Failure to remit the statutory fee within the prescribed timeframe shall result in cessation of processing.",
    plainEn: "If you do not pay on time, we will pause your application.",
    savingsZh: "消除官僚长句 · 明确后果",
    savingsEn: "Eliminates legalese · clear consequence",
  },
  {
    id: "inquire",
    jargonZh: "倘若您对本次裁定存有异议，可依程序提出复核申诉请求。",
    plainZh: "如果您不同意此决定，可以要求复核。",
    jargonEn: "Should you wish to contest this determination, you are entitled to lodge a formal appeal inquiry.",
    plainEn: "If you disagree with this decision, you can ask for a review.",
    savingsZh: "日常动词 · 9 岁可读等级",
    savingsEn: "Everyday words · accessible reading age",
  },
] as const;

export default function GovUkContentDemo({
  locale = "zh",
}: {
  locale?: GovLocale;
}) {
  const isZh = locale === "zh";
  const [openIds, setOpenIds] = React.useState<string[]>(["focus-appearance"]);
  const [simplifiedIds, setSimplifiedIds] = React.useState<string[]>(["utilize"]);
  const [activeAnchor, setActiveAnchor] = React.useState<string>("focus-appearance");

  const allOpen = openIds.length === ACCORDION_SECTIONS.length;

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : ACCORDION_SECTIONS.map((s) => s.id));
  };

  const toggleSection = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePlain = (id: string) => {
    setSimplifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      style={{ fontFamily: "var(--gov-font-sans)" }}
      className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-ink)]"
    >
      <GovGlobalHeader
        locale={locale}
        serviceName={isZh ? "公共数字服务手册与内容指南" : "Service Manual & Accessibility Guidance"}
      />

      <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
        <GovPhaseBanner phase="BETA" locale={locale} />

        {/* Document Header */}
        <header className="border-b border-[var(--gov-border)] py-7">
          <div className="flex flex-wrap items-center gap-2">
            <GovTag tone="blue">{isZh ? "服务标准指南" : "Service Manual"}</GovTag>
            <GovTag tone="green">{isZh ? "2026 修订版" : "Updated 2026"}</GovTag>
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-5xl">
            {isZh
              ? "如何设计符合 WCAG 2.2 AA 的公共数字服务"
              : "Making your public service accessible to WCAG 2.2 AA"}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--gov-ink-secondary)] sm:text-lg">
            {isZh
              ? "面向产品团队、设计师与工程师的实用手册：聚焦焦点可见性、白话文写作与结构化信息披露。"
              : "Practical guidance for service teams on focus visibility, plain-language writing, and structured content disclosure."}
          </p>

          {/* Contents em-dash jump list */}
          <nav
            aria-label={isZh ? "本页目录" : "Contents"}
            className="mt-6 border-t border-[var(--gov-border)] pt-4"
          >
            <h2 className="text-sm font-bold text-[var(--gov-ink)]">
              {isZh ? "本页目录" : "Contents"}
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm sm:text-base">
              {[
                { id: "standards", zh: "核心无障碍标准（Accordion）", en: "Core accessibility standards (Accordion)" },
                { id: "plain-tool", zh: "交互式白话文改写对照器", en: "Interactive Plain Language tool" },
                { id: "contrast-table", zh: "官方色彩与对比度核查表", en: "Colour contrast compliance table" },
              ].map((item) => (
                <li key={item.id} className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="text-[var(--gov-ink-secondary)]">
                    —
                  </span>
                  <GovLink
                    onClick={() => {
                      setActiveAnchor(item.id);
                      const target = document.getElementById(`gov-doc-${item.id}`);
                      target?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={activeAnchor === item.id ? "font-bold" : ""}
                  >
                    {isZh ? item.zh : item.en}
                  </GovLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* Main 2/3 Content + 1/3 Metadata Sidebar */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <main className="min-w-0 space-y-10 lg:col-span-8">
            <GovNotificationBanner
              kind="important"
              heading={isZh ? "标准更新" : "Guidance update"}
              title={
                isZh
                  ? "所有新上线公共数字服务必须通过 WCAG 2.2 AA 键盘焦点与 400% 缩放审查。"
                  : "All new public digital services must pass WCAG 2.2 AA focus-not-obscured and 400% reflow audits."
              }
            >
              {isZh
                ? "请使用下方折叠清单与白话文对照器逐项自查。"
                : "Use the expandable checklist and plain-language comparator below to verify readiness."}
            </GovNotificationBanner>

            {/* Authentic GOV.UK Accordion */}
            <section id="gov-doc-standards" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-[var(--gov-ink)]">
                  {isZh ? "三项核心无障碍准则" : "Three core accessibility standards"}
                </h2>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="gov-link inline-flex items-center gap-1.5 text-sm font-bold sm:text-base"
                >
                  <GovIcon icon={allOpen ? ChevronUp : ChevronDown} size="sm" />
                  <span>
                    {allOpen
                      ? isZh
                        ? "全部折叠"
                        : "Hide all sections"
                      : isZh
                        ? "全部展开"
                        : "Show all sections"}
                  </span>
                </button>
              </div>

              <div className="divide-y divide-[var(--gov-border)] border-y border-[var(--gov-border)]">
                {ACCORDION_SECTIONS.map((sec) => {
                  const isOpen = openIds.includes(sec.id);
                  return (
                    <div key={sec.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSection(sec.id)}
                        className="gov-control-focus flex w-full cursor-pointer items-start justify-between gap-4 text-left"
                      >
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold text-[var(--gov-blue)] hover:underline sm:text-xl">
                            {isZh ? sec.zhHeading : sec.enHeading}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--gov-ink-secondary)]">
                            {isZh ? sec.zhSummary : sec.enSummary}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 pt-1 text-sm font-bold text-[var(--gov-blue)]">
                          <GovIcon icon={isOpen ? ChevronUp : ChevronDown} size="sm" />
                          <span>
                            {isOpen
                              ? isZh
                                ? "收起"
                                : "Hide"
                              : isZh
                                ? "展开"
                                : "Show"}
                          </span>
                        </span>
                      </button>

                      {isOpen ? (
                        <div className="gov-reveal mt-3 space-y-2.5 pl-0 text-base leading-relaxed text-[var(--gov-ink)]">
                          <p>{isZh ? sec.zhBody : sec.enBody}</p>
                          <div
                            style={{ fontFamily: "var(--gov-font-mono)" }}
                            className="inline-flex items-center gap-1.5 bg-[var(--gov-surface)] px-2.5 py-1 text-xs font-bold text-[var(--gov-ink-secondary)]"
                          >
                            <GovIcon icon={Scale} size="sm" />
                            <span>{sec.wcag}</span>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Interactive Plain Language Comparator */}
            <section id="gov-doc-plain-tool" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold text-[var(--gov-ink)]">
                  {isZh ? "白话文清晰度对照器" : "Plain Language clarity tool"}
                </h2>
                <GovTag tone="turquoise">
                  <GovIcon icon={Sparkles} size="sm" />
                  <span>
                    {isZh
                      ? `已优化 ${simplifiedIds.length}/${JARGON_PAIRS.length}`
                      : `${simplifiedIds.length}/${JARGON_PAIRS.length} simplified`}
                  </span>
                </GovTag>
              </div>
              <p className="text-base text-[var(--gov-ink-secondary)]">
                {isZh
                  ? "点击下方卡片中的按钮，对比传统公文术语与 GOV.UK 清晰白话文表达的差异。"
                  : "Toggle each card below to compare bureaucratic wording against clear GOV.UK plain language."}
              </p>

              <div className="space-y-3">
                {JARGON_PAIRS.map((pair) => {
                  const isPlain = simplifiedIds.includes(pair.id);
                  return (
                    <div
                      key={pair.id}
                      className={`border-2 p-4 ${
                        isPlain
                          ? "border-[var(--gov-green)] bg-[var(--gov-surface)]"
                          : "border-[var(--gov-border)] bg-[var(--gov-bg)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <GovTag tone={isPlain ? "green" : "red"}>
                          {isPlain
                            ? isZh
                              ? "推荐 · GOV.UK 白话文"
                              : "Recommended · Plain English"
                            : isZh
                              ? "避免 · 晦涩公文腔"
                              : "Avoid · Bureaucratic jargon"}
                        </GovTag>
                        <GovButton
                          variant={isPlain ? "secondary" : "primary"}
                          onClick={() => togglePlain(pair.id)}
                          className="!px-3 !py-1.5 !text-sm"
                        >
                          {isPlain
                            ? isZh
                              ? "还原原文对照"
                              : "Show original jargon"
                            : isZh
                              ? "转换为白话文"
                              : "Convert to plain language"}
                        </GovButton>
                      </div>

                      <p className="mt-3 text-base font-bold leading-relaxed text-[var(--gov-ink)] sm:text-lg">
                        {isPlain
                          ? isZh
                            ? pair.plainZh
                            : pair.plainEn
                          : isZh
                            ? pair.jargonZh
                            : pair.jargonEn}
                      </p>

                      {isPlain ? (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--gov-green-ink)]">
                          <GovIcon icon={CheckCircle2} size="sm" />
                          <span>{isZh ? pair.savingsZh : pair.savingsEn}</span>
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Structured Contrast & Token Table */}
            <section id="gov-doc-contrast-table" className="space-y-4">
              <h2 className="text-2xl font-bold text-[var(--gov-ink)]">
                {isZh ? "色彩对比度审计表" : "Colour contrast verification table"}
              </h2>
              <div className="min-w-0 w-full overflow-x-auto border-y border-[var(--gov-border)]">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                  <thead>
                    <tr className="border-b-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)]">
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "语义角色" : "Semantic role"}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "色值令牌" : "Token hex"}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "实测对比度" : "Measured ratio"}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isZh ? "WCAG 等级" : "WCAG level"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--gov-border)]">
                    {[
                      {
                        roleZh: "焦点黄 / 墨黑文字",
                        roleEn: "Focus Yellow / Black ink",
                        hex: "#ffdd00 / #0b0c0c",
                        ratio: "15.1:1",
                        grade: "AAA",
                      },
                      {
                        roleZh: "起步绿按钮 / 白色文字",
                        roleEn: "Start Green / White ink",
                        hex: "#00703c / #ffffff",
                        ratio: "6.13:1",
                        grade: "AA+",
                      },
                      {
                        roleZh: "政务蓝链接 / 纯白画布",
                        roleEn: "GOV Blue / White canvas",
                        hex: "#1d70b8 / #ffffff",
                        ratio: "5.15:1",
                        grade: "AA+",
                      },
                      {
                        roleZh: "错误红边框与提示 / 白底",
                        roleEn: "Error Red / White canvas",
                        hex: "#d4351c / #ffffff",
                        ratio: "5.05:1",
                        grade: "AA+",
                      },
                    ].map((row) => (
                      <tr key={row.hex}>
                        <td className="px-3 py-2.5 font-bold text-[var(--gov-ink)]">
                          {isZh ? row.roleZh : row.roleEn}
                        </td>
                        <td
                          style={{ fontFamily: "var(--gov-font-mono)" }}
                          className="px-3 py-2.5 text-xs text-[var(--gov-ink-secondary)] sm:text-sm"
                        >
                          {row.hex}
                        </td>
                        <td
                          style={{ fontFamily: "var(--gov-font-mono)" }}
                          className="px-3 py-2.5 font-bold tabular-nums"
                        >
                          {row.ratio}
                        </td>
                        <td className="px-3 py-2.5">
                          <GovTag tone="green">{row.grade}</GovTag>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>

          {/* Right Service Manual Metadata Sidebar */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div className="border-t-2 border-[var(--gov-blue-solid)] bg-[var(--gov-surface)] p-4">
              <div className="inline-flex items-center gap-1.5 text-base font-bold text-[var(--gov-ink)]">
                <GovIcon icon={BookOpen} size="sm" />
                <span>{isZh ? "文档元信息" : "Manual metadata"}</span>
              </div>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div>
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "发布机构" : "Published by"}
                  </dt>
                  <dd className="font-bold text-[var(--gov-ink)]">
                    {isZh ? "公共数字服务设计标准组" : "Civic Digital Service Standards"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "最近核验日期" : "Last reviewed"}
                  </dt>
                  <dd style={{ fontFamily: "var(--gov-font-mono)" }} className="font-bold">
                    2026-11-18
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--gov-ink-secondary)]">
                    {isZh ? "适用范围" : "Applies to"}
                  </dt>
                  <dd className="font-bold text-[var(--gov-ink)]">
                    {isZh ? "所有公开 Web 与移动端政务服务" : "All public web & mobile civic services"}
                  </dd>
                </div>
              </dl>
            </div>

            <GovInsetText className="text-sm">
              <div className="inline-flex items-center gap-1.5 font-bold text-[var(--gov-ink)]">
                <GovIcon icon={FileText} size="sm" />
                <span>{isZh ? "打印与强制高对比度模式" : "Print & Forced Colors mode"}</span>
              </div>
              <p className="mt-1.5 text-[var(--gov-ink-secondary)]">
                {isZh
                  ? "所有边框均使用真实 CSS border 而非纯阴影，确保在 Windows 高对比度模式下结构永不消失。"
                  : "All containers use real CSS borders rather than drop shadows so structure survives Windows Forced Colors mode."}
              </p>
            </GovInsetText>

            <GovDetails
              summary={
                isZh ? "如何测试 400% 页面缩放？" : "How to test 400% browser zoom?"
              }
            >
              {isZh
                ? "在 1280px 视口中将缩放比例调至 400%（等效 320px 宽度），检查是否出现任何水平滚动条或截断文案。"
                : "Set a 1280px viewport to 400% zoom (320px CSS width) and verify zero horizontal scrollbars or clipped labels."}
            </GovDetails>
          </aside>
        </div>
      </div>
    </div>
  );
}
