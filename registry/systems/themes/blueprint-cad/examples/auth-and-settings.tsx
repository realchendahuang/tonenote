import {
  AlertCircle,
  Check,
  Crosshair,
  DraftingCompass,
  Grid3x3,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  Stamp,
} from "lucide-react";
import * as React from "react";
import {
  BlueprintBadge,
  BlueprintButton,
  BlueprintCompassMark,
  BlueprintDimensionLine,
  BlueprintIcon,
  BlueprintInput,
  BlueprintSheetFrame,
  BlueprintTabs,
  BlueprintTitleBlock,
  BlueprintToggle,
  type BlueprintLocale,
  type BlueprintUnit,
} from "../primitives";

interface StampFormErrors {
  email?: string;
  licenseCode?: string;
  vaultKey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LICENSE_RE = /^VKT-[A-Z0-9-]{4,}$/i;

export default function BlueprintCadAuthAndSettings({
  locale = "zh",
}: {
  locale?: BlueprintLocale;
}) {
  const isZh = locale === "zh";

  const [drafterName, setDrafterName] = React.useState(
    isZh ? "陈立航 · 注册结构总工" : "L. Chen · Principal Structural Eng."
  );
  const [email, setEmail] = React.useState("l.chen@vektordrafting.atelier");
  const [licenseCode, setLicenseCode] = React.useState("VKT-PE-056");
  const [vaultKey, setVaultKey] = React.useState("");
  const [errors, setErrors] = React.useState<StampFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [authorized, setAuthorized] = React.useState(false);

  // Drafting Plate Preferences
  const [unit, setUnit] = React.useState<BlueprintUnit>("mm");
  const [scale, setScale] = React.useState<"1:50" | "1:100" | "1:20">("1:50");
  const [revision, setRevision] = React.useState<"REV C" | "REV B">("REV C");
  const [showGrid, setShowGrid] = React.useState(true);
  const [showCrosshairs, setShowCrosshairs] = React.useState(true);
  const [showDimensions, setShowDimensions] = React.useState(true);

  React.useEffect(() => {
    setDrafterName(isZh ? "陈立航 · 注册结构总工" : "L. Chen · Principal Structural Eng.");
  }, [isZh]);

  const validateStamp = (): StampFormErrors => {
    const next: StampFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的事务所注册邮箱（如 l.chen@vektordrafting.atelier）。"
        : "Enter a valid studio engineer email (e.g. l.chen@vektordrafting.atelier).";
    }
    if (!LICENSE_RE.test(licenseCode.trim())) {
      next.licenseCode = isZh
        ? "执业印章编号须以 VKT- 开头并附带至少 4 位字符（例如 VKT-PE-056）。"
        : "License stamp must begin with VKT- followed by 4+ characters (e.g. VKT-PE-056).";
    }
    if (vaultKey.trim().length < 6) {
      next.vaultKey = isZh
        ? "请输入至少 6 位蓝图签章保管库密钥以激活执业印章。"
        : "Enter your drawing vault passkey (at least 6 characters) to unlock stamp authority.";
    }
    return next;
  };

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateStamp();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setAuthorized(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthorized(true);
    }, 300);
  };

  const fillDemoStamp = () => {
    setEmail("l.chen@vektordrafting.atelier");
    setLicenseCode("VKT-PE-056");
    setVaultKey("vektor-iso128-revc");
    setErrors({});
  };

  return (
    <div
      className={`${showGrid ? "bpt-root" : ""} min-h-full w-full overflow-x-hidden bg-[var(--bpt-bg)] text-[var(--bpt-ink)]`}
    >
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <BlueprintBadge tone="cyan">
                <BlueprintIcon icon={Stamp} size="xs" />
                <span>
                  {isZh ? "注册工程师签章授权 · VEKTOR" : "LICENSED ENGINEER STAMP · VEKTOR"}
                </span>
              </BlueprintBadge>
              <BlueprintBadge tone={authorized ? "amber" : "muted"}>
                <BlueprintIcon icon={authorized ? ShieldCheck : KeyRound} size="xs" />
                <span>
                  {authorized
                    ? isZh
                      ? `已解锁执业章 · ${licenseCode.toUpperCase()}`
                      : `STAMP ACTIVE · ${licenseCode.toUpperCase()}`
                    : isZh
                      ? "签章未核验"
                      : "STAMP LOCKED"}
                </span>
              </BlueprintBadge>
            </div>

            <BlueprintBadge tone="plate">
              <BlueprintIcon icon={Grid3x3} size="xs" />
              <span>
                {isZh
                  ? "支持深色普鲁士晒蓝 / 浅色重氮白图双介质"
                  : "CYANOTYPE DARK / DIAZO LIGHT READY"}
              </span>
            </BlueprintBadge>
          </div>

          <h1 className="bpt-display text-3xl font-bold text-[var(--bpt-ink)] sm:text-4xl">
            {isZh
              ? "注册制图师执业签章核验与图幅偏好"
              : "Licensed Drafter Stamp Authorization & Plate Preferences"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Licensed Drafter Stamp Authorization Form */}
          <section
            style={{
              borderColor: "var(--bpt-rule-strong)",
              backgroundColor: "var(--bpt-bg-surface)",
            }}
            className="min-w-0 border-2 p-6 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="bpt-mono text-[10px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                  {isZh ? "01 · 执业印章身份核验" : "01 · STAMP AUTHORITY VERIFICATION"}
                </span>
                <h2 className="bpt-display mt-1 text-xl font-bold text-[var(--bpt-ink)]">
                  {isZh
                    ? "核验 VKT 执业编号并解锁施工出图章"
                    : "Verify VKT License & Unlock Plotter Stamp"}
                </h2>
              </div>
              <BlueprintCompassMark className="h-8 w-8 shrink-0 text-[var(--bpt-ink)]" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--bpt-redline)",
                  backgroundColor: "var(--bpt-redline-soft)",
                  color: "var(--bpt-redline-text)",
                }}
                className="mb-4 flex items-start gap-2 border p-3 text-xs font-medium"
              >
                <BlueprintIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                <span>
                  {isZh
                    ? "签章核验未通过：请先修正下方红线标出的执业凭据字段。"
                    : "Stamp verification failed: correct the redlined credential fields below."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleAuthorize} noValidate className="space-y-4">
              <BlueprintInput
                id="bpt-email"
                type="email"
                label={isZh ? "工程师事务所邮箱" : "ENGINEER STUDIO EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setAuthorized(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="l.chen@vektordrafting.atelier"
                error={errors.email}
              />

              <BlueprintInput
                id="bpt-license"
                type="text"
                mono
                label={isZh ? "注册执业印章编号 (VKT-*)" : "LICENSE STAMP CODE (VKT-*)"}
                value={licenseCode}
                onChange={(e) => {
                  setLicenseCode(e.target.value);
                  setAuthorized(false);
                  if (errors.licenseCode)
                    setErrors((prev) => ({ ...prev, licenseCode: undefined }));
                }}
                placeholder="VKT-PE-056"
                error={errors.licenseCode}
              />

              <BlueprintInput
                id="bpt-vault-key"
                type="password"
                label={isZh ? "图纸档案库签章密钥" : "DRAWING VAULT PASSKEY"}
                value={vaultKey}
                onChange={(e) => {
                  setVaultKey(e.target.value);
                  setAuthorized(false);
                  if (errors.vaultKey) setErrors((prev) => ({ ...prev, vaultKey: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空提交可测试红线告警）"
                    : "Min. 6 characters (submit empty to test redline alert)"
                }
                error={errors.vaultKey}
                hint={
                  isZh
                    ? "点击「填入示例执业印章」可一键加载测试密钥并预览签章生效状态。"
                    : "Click 'Fill Demo Stamp' to load sample credentials and verify authorization."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <BlueprintButton type="submit" variant="cyan" loading={submitting}>
                  {!submitting ? (
                    <BlueprintIcon icon={authorized ? Check : Stamp} size="xs" />
                  ) : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验执业章..."
                        : "Verifying..."
                      : authorized
                        ? isZh
                          ? "执业签章已核准"
                          : "Stamp Authorized"
                        : isZh
                          ? "激活工程师签章"
                          : "Authorize Stamp"}
                  </span>
                </BlueprintButton>

                <BlueprintButton size="sm" variant="outline" onClick={fillDemoStamp}>
                  <span>{isZh ? "填入示例执业印章" : "Fill Demo Stamp"}</span>
                </BlueprintButton>

                {authorized ? (
                  <BlueprintButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setAuthorized(false);
                      setVaultKey("");
                    }}
                  >
                    <span>{isZh ? "锁定签章" : "Lock Stamp"}</span>
                  </BlueprintButton>
                ) : null}
              </div>
            </form>

            {authorized ? (
              <div
                style={{
                  borderColor: "var(--bpt-cyan)",
                  backgroundColor: "var(--bpt-cyan-soft)",
                }}
                className="bpt-plot-reveal mt-5 space-y-2.5 border p-4 text-xs"
              >
                <div className="bpt-mono inline-flex items-center gap-1.5 font-bold uppercase text-[var(--bpt-cyan-text)]">
                  <BlueprintIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${licenseCode.toUpperCase()} 执业印章已获授权签发施工蓝图`
                      : `${licenseCode.toUpperCase()} AUTHORIZED FOR CONSTRUCTION ISSUE`}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div
                    style={{
                      borderColor: "var(--bpt-rule)",
                      backgroundColor: "var(--bpt-bg-elevated)",
                    }}
                    className="border p-2.5"
                  >
                    <div className="bpt-mono text-[9.5px] uppercase text-[var(--bpt-ink-muted)]">
                      {isZh ? "签章范围" : "STAMP SCOPE"}
                    </div>
                    <div className="mt-0.5 font-semibold text-[var(--bpt-ink)]">
                      {isZh ? "A-100 / S-200 / E-400 全卷" : "Series A-100 / S-200 / E-400"}
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--bpt-rule)",
                      backgroundColor: "var(--bpt-bg-elevated)",
                    }}
                    className="border p-2.5"
                  >
                    <div className="bpt-mono text-[9.5px] uppercase text-[var(--bpt-ink-muted)]">
                      {isZh ? "归档介质" : "PLOTTER MEDIA"}
                    </div>
                    <div className="mt-0.5 font-semibold text-[var(--bpt-ink)]">
                      {isZh ? "ISO A1 普鲁士晒蓝 & 重氮纸" : "ISO A1 Cyanotype & Diazo"}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Drafting Plate Preferences + Live Title Block Stamp Preview */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <section
              style={{
                borderColor: "var(--bpt-rule-strong)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="border-2 p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="bpt-mono text-[10px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                    {isZh ? "02 · 图幅与制图规范偏好" : "02 · DRAFTING PLATE PREFERENCES"}
                  </span>
                  <h2 className="bpt-display mt-1 text-xl font-bold text-[var(--bpt-ink)]">
                    {isZh
                      ? "单位制、比例尺、双刻度网格与套准标线"
                      : "Units, Drawing Scale, Grid & Crosshair Marks"}
                  </h2>
                </div>
                <BlueprintIcon
                  icon={SlidersHorizontal}
                  size="md"
                  className="text-[var(--bpt-cyan-text)]"
                />
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="bpt-mono mb-1.5 text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                      {isZh ? "标注单位 UNIT" : "DIMENSION UNIT"}
                    </div>
                    <BlueprintTabs
                      value={unit}
                      onChange={setUnit}
                      options={[
                        { value: "mm", label: isZh ? "毫米 (mm)" : "Metric (mm)" },
                        { value: "in", label: isZh ? "英寸 (in)" : "Imperial (in)" },
                      ]}
                    />
                  </div>
                  <div>
                    <div className="bpt-mono mb-1.5 text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                      {isZh ? "出图比例 SCALE" : "DEFAULT SCALE"}
                    </div>
                    <BlueprintTabs
                      value={scale}
                      onChange={setScale}
                      options={[
                        { value: "1:50", label: "1:50" },
                        { value: "1:100", label: "1:100" },
                        { value: "1:20", label: "1:20" },
                      ]}
                    />
                  </div>
                </div>

                <div>
                  <div className="bpt-mono mb-1.5 text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                    {isZh ? "默认签发版次 REVISION" : "ACTIVE REVISION TAG"}
                  </div>
                  <BlueprintTabs
                    value={revision}
                    onChange={setRevision}
                    options={[
                      { value: "REV C", label: "REV C · CONSTRUCTION" },
                      { value: "REV B", label: "REV B · PERMIT" },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--bpt-rule)" }} className="divide-y border-t pt-2">
                  {[
                    {
                      title: isZh
                        ? "双刻度 20px / 100px 制图坐标网格"
                        : "Dual-Scale 20px / 100px Drafting Grid",
                      desc: isZh
                        ? "在全幅背景渲染纯 CSS 细网格与主轴坐标线，随时辅助目测模数对齐。"
                        : "Renders pure-CSS 20px minor and 100px major axes across the drafting sheet.",
                      checked: showGrid,
                      onChange: setShowGrid,
                    },
                    {
                      title: isZh
                        ? "四角十字套准标线 (Registration Marks)"
                        : "Corner Registration Crosshairs",
                      desc: isZh
                        ? "在图幅外框四角打印晒蓝对位十字靶标，用于多色重氮套晒校准。"
                        : "Prints four corner crosshair alignment targets on every blueprint frame.",
                      checked: showCrosshairs,
                      onChange: setShowCrosshairs,
                    },
                    {
                      title: isZh
                        ? "显示虚线 CAD 尺寸标尺预览"
                        : "Show Dashed CAD Dimension Preview",
                      desc: isZh
                        ? "在图签预览上方实时展示换算后的 1240 mm / 48.8 in 基准标尺。"
                        : "Displays live unit-converted 1240 mm / 48.8 in reference arrows above the stamp.",
                      checked: showDimensions,
                      onChange: setShowDimensions,
                    },
                  ].map((pref) => (
                    <div
                      key={pref.title}
                      style={{ borderColor: "var(--bpt-rule-faint)" }}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--bpt-ink)]">
                          {pref.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--bpt-ink-muted)]">
                          {pref.desc}
                        </div>
                      </div>
                      <BlueprintToggle
                        checked={pref.checked}
                        onChange={pref.onChange}
                        ariaLabel={pref.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Live Engineering Title Block Stamp Preview */}
            <BlueprintSheetFrame
              sheetCode="A-101"
              showCoordinates={showCrosshairs}
              showCrosshairs={showCrosshairs}
              denseGrid
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="bpt-mono inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                  <BlueprintIcon icon={DraftingCompass} size="xs" />
                  <span>
                    {isZh ? "实时工程图签与执业章预览" : "LIVE TITLE BLOCK STAMP PREVIEW"}
                  </span>
                </span>
                <span className="bpt-mono inline-flex items-center gap-1 text-[10px] text-[var(--bpt-amber-text)]">
                  <BlueprintIcon icon={Crosshair} size="xs" />
                  <span>{authorized ? "SEAL VERIFIED" : "DRAFT PREVIEW"}</span>
                </span>
              </div>

              {showDimensions ? (
                <div className="mb-3">
                  <BlueprintDimensionLine
                    measurement={unit === "mm" ? "1240 mm" : "48.8 in"}
                    label={`SCALE ${scale}`}
                    tone="cyan"
                  />
                </div>
              ) : null}

              <BlueprintTitleBlock
                firm="VEKTOR DRAFTING ATELIER"
                firmZh="维工制图所 · 实时签章预览"
                project="PAVILION K-04 STUDIO"
                sheetCode="A-101"
                scale={scale}
                revision={revision}
                unit={unit}
                drawnBy={`${drafterName.split("·")[0].trim()} · ${licenseCode.toUpperCase() || "VKT-PENDING"}`}
                date="2026-11-23"
                statusLabel={
                  authorized
                    ? isZh
                      ? "执业印章已生效 · SEALED"
                      : "STAMPED & AUTHORIZED"
                    : isZh
                      ? "待签章预览 · UNSEALED"
                      : "PRELIMINARY · UNSEALED"
                }
                locale={locale}
              />
            </BlueprintSheetFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
