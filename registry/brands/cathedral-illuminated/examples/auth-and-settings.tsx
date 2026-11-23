import { CheckCircle2, Flame, KeyRound, ShieldCheck, Sparkles } from "lucide-react";
import * as React from "react";
import {
  IlmBadge,
  IlmButton,
  IlmCathedralSeal,
  IlmFolioFrame,
  IlmIcon,
  IlmInput,
  IlmRubricDivider,
  IlmSwitch,
} from "../primitives";

type SettingsLocale = "zh" | "en";

export default function CathedralIlluminatedAuthSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  const [charterCode, setCharterCode] = React.useState("");
  const [scholarEmail, setScholarEmail] = React.useState("");
  const [vaultPass, setVaultPass] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [verified, setVerified] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    charter?: string;
    email?: string;
    pass?: string;
  }>({});

  const [showRuling, setShowRuling] = React.useState(true);
  const [gildedBorders, setGildedBorders] = React.useState(true);
  const [inlinePilcrows, setInlinePilcrows] = React.useState(true);
  const [candlelightComfort, setCandlelightComfort] = React.useState(true);
  const [marginDensity, setMarginDensity] = React.useState<"wide" | "balanced" | "compact">(
    "balanced"
  );

  const fillDemoCharter = () => {
    setCharterCode("AASC-1348-079");
    setScholarEmail("anselm.curator@alden-abbey.org");
    setVaultPass("Lapis-Rubric-1348");
    setErrors({});
    setVerified(false);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { charter?: string; email?: string; pass?: string } = {};

    if (!/^AASC-\d{4}-\d{3}$/i.test(charterCode.trim())) {
      nextErrors.charter = isZh
        ? "印契号需符合 AASC-1348-079 格式"
        : "Charter seal must match AASC-1348-079 format";
    }
    if (!scholarEmail.includes("@") || !scholarEmail.includes(".")) {
      nextErrors.email = isZh
        ? "请输入有效的学术机构电子邮箱"
        : "Enter a valid institutional scholar email";
    }
    if (vaultPass.trim().length < 8) {
      nextErrors.pass = isZh
        ? "典藏密库口令至少需 8 位字符"
        : "Treasury vault passphrase requires at least 8 characters";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setVerified(false);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 360);
  };

  return (
    <div
      className={`ilm-root min-h-full w-full overflow-x-hidden ${showRuling ? "ilm-vellum-ruling" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Masthead */}
        <header className="ilm-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <IlmCathedralSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ilm-vermilion-text)] uppercase">
                AASC · TREASURY READER CHARTER
              </div>
              <h1 className="ilm-display text-lg font-bold text-[var(--ilm-ink)] sm:text-xl">
                {isZh ? "典藏室准入印契与抄本阅览设定" : "Treasury Charter & Scriptorium Settings"}
              </h1>
            </div>
          </div>

          <IlmBadge tone={verified ? "verdigris" : "ochre"}>
            {verified
              ? isZh
                ? "印契已核验"
                : "CHARTER VERIFIED"
              : isZh
                ? "待钤印校验"
                : "AWAITING SEAL"}
          </IlmBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Treasury Charter Verification Form */}
          <IlmFolioFrame
            className="lg:col-span-6"
            shelfmark="READER CREDENTIALS · FORM VALIDATION"
            rubric="¶ SEAL ACCESS"
            title={isZh ? "核验奥尔登特藏阅览印契" : "Verify Alden Treasury Charter"}
            subtitle={
              isZh
                ? "留空直接提交可检视朱砂 AA 报错态，或点击示例印契一键填充。"
                : "Submit blank to inspect accessible vermilion alerts, or load the demo charter."
            }
          >
            <form onSubmit={handleVerify} className="space-y-4" noValidate>
              <IlmInput
                label={isZh ? "修道院典藏印契编号" : "Abbey Charter Serial"}
                prefix="SEAL"
                value={charterCode}
                onChange={(e) => setCharterCode(e.target.value)}
                error={errors.charter}
                placeholder="AASC-1348-079"
              />

              <IlmInput
                type="email"
                label={isZh ? "访问学者机构邮箱" : "Institutional Scholar Email"}
                value={scholarEmail}
                onChange={(e) => setScholarEmail(e.target.value)}
                error={errors.email}
                placeholder="anselm.curator@alden-abbey.org"
              />

              <IlmInput
                type="password"
                label={isZh ? "羊皮纸特藏密库口令" : "Parchment Vault Passphrase"}
                value={vaultPass}
                onChange={(e) => setVaultPass(e.target.value)}
                error={errors.pass}
                placeholder="••••••••••••"
              />

              <div className="flex flex-wrap gap-2.5 pt-1">
                <IlmButton type="submit" variant="lapis" loading={submitting}>
                  <IlmIcon icon={KeyRound} size="xs" />
                  {submitting
                    ? isZh
                      ? "核验印契中…"
                      : "Verifying Seal…"
                    : isZh
                      ? "核验并签发通行证"
                      : "Verify & Issue Charter"}
                </IlmButton>
                <IlmButton variant="vellum" onClick={fillDemoCharter}>
                  <IlmIcon icon={Sparkles} size="xs" />
                  {isZh ? "一键填入示例印契" : "Fill Demo Charter"}
                </IlmButton>
              </div>
            </form>

            {verified ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--ilm-verdigris-soft)",
                  borderColor: "var(--ilm-verdigris)",
                }}
                className="mt-4 flex items-start gap-2.5 rounded-[2px] border p-3.5"
              >
                <IlmIcon
                  icon={CheckCircle2}
                  size="md"
                  className="mt-0.5 text-[var(--ilm-verdigris-text)]"
                />
                <div className="min-w-0">
                  <div className="ilm-mono text-xs font-bold text-[var(--ilm-verdigris-text)]">
                    {isZh
                      ? "典藏印契已生效 · 授权调阅全卷泥金抄本"
                      : "CHARTER ACTIVE · FULL CODEX ACCESS GRANTED"}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ilm-ink-secondary)]">
                    {isZh
                      ? `学者 ${scholarEmail}（印契 ${charterCode}）已获准进入恒湿羊皮纸阅览室并撰录外栏边注。`
                      : `Scholar ${scholarEmail} (${charterCode}) is authorized for manuscript collation and marginalia annotation.`}
                  </p>
                </div>
              </div>
            ) : null}
          </IlmFolioFrame>

          {/* Right: Scriptorium Reading & Ornament Preferences */}
          <IlmFolioFrame
            className="lg:col-span-6"
            tone="surface"
            shelfmark="LECTERN ENVIRONMENT · PREFERENCES"
            rubric="¶ CODEX CALIBRATION"
            title={isZh ? "抄经室阅览与装帧偏好" : "Scriptorium & Foliation Preferences"}
          >
            <div className="space-y-4">
              <IlmSwitch
                checked={showRuling}
                onChange={setShowRuling}
                label={isZh ? "羊皮纸红铅裁切标线" : "Red-Lead Plummet Ruling Grid"}
                description={
                  isZh
                    ? "开启后于背景显示淡雅 44×36px 抄经院打格基准线。"
                    : "Displays faint 44×36px scribal plummet ruling lines across the folio backdrop."
                }
              />
              <IlmSwitch
                checked={gildedBorders}
                onChange={setGildedBorders}
                label={isZh ? "鎏金赭石双线花边" : "Burnished Ochre-Gold Border Fillets"}
                description={
                  isZh
                    ? "为微缩彩绘与卷宗卡片保留传统哥特双花边与四角纹章。"
                    : "Retains gilded double-fillet frames and corner quatrefoils on illuminated chambers."
                }
              />
              <IlmSwitch
                checked={inlinePilcrows}
                onChange={setInlinePilcrows}
                label={isZh ? "行内朱砂段落锚点（¶）" : "Inline Vermilion Pilcrow Anchors (¶)"}
                description={
                  isZh
                    ? "在长篇抄本正文中直接高亮可点击的边注跳转标记。"
                    : "Highlights clickable vermilion marginalia indices directly inside codex paragraphs."
                }
              />
              <IlmSwitch
                checked={candlelightComfort}
                onChange={setCandlelightComfort}
                label={isZh ? "烛光黑曜暗夜护眼校色" : "Candlelight Obsidian Low-Glare Tuning"}
                description={
                  isZh
                    ? "暗夜模式下自动将青金石与朱砂提亮至 >= 7.3:1 温润烛光色阶。"
                    : "Automatically lifts lapis and vermilion in dark mode for >= 7.3:1 candlelight legibility."
                }
              />

              <IlmRubricDivider label={isZh ? "外栏边注宽度比例" : "MARGINALIA RAIL PROPORTION"} />

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "wide", zh: "宽栏注疏（35%）", en: "Wide Gloss (35%)" },
                    { id: "balanced", zh: "标准卷轴（30%）", en: "Balanced Folio (30%)" },
                    { id: "compact", zh: "精炼阅读（22%）", en: "Compact Rail (22%)" },
                  ] as const
                ).map((opt) => (
                  <IlmButton
                    key={opt.id}
                    size="sm"
                    variant={marginDensity === opt.id ? "ochre" : "vellum"}
                    onClick={() => setMarginDensity(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </IlmButton>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "var(--ilm-bg-gloss)",
                  borderColor: "var(--ilm-border-strong)",
                }}
                className="flex items-start gap-2.5 rounded-[2px] border p-3.5"
              >
                <IlmIcon icon={Flame} size="md" className="mt-0.5 text-[var(--ilm-ochre-text)]" />
                <div className="min-w-0 text-xs leading-relaxed text-[var(--ilm-ink-secondary)]">
                  <span className="font-semibold text-[var(--ilm-ink)]">
                    <IlmIcon icon={ShieldCheck} size="xs" className="mr-1 inline" />
                    {isZh ? "当前抄经室状态：" : "Active Calibration: "}
                  </span>
                  {isZh
                    ? `红铅格线${showRuling ? "开启" : "关闭"} · 鎏金花边${gildedBorders ? "开启" : "关闭"} · 外栏模式 ${marginDensity.toUpperCase()} · 全部对比度锁死 WCAG 2.1 AA。`
                    : `Ruling ${showRuling ? "ON" : "OFF"} · Gold Fillets ${gildedBorders ? "ON" : "OFF"} · Rail ${marginDensity.toUpperCase()} · WCAG 2.1 AA polarity locked.`}
                </div>
              </div>
            </div>
          </IlmFolioFrame>
        </div>
      </div>
    </div>
  );
}
