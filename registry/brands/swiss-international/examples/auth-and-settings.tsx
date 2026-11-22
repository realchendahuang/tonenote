import * as React from "react";
import { ArrowRight, Check, KeyRound, Printer } from "lucide-react";
import {
  SwissButton,
  SwissCallout,
  SwissIcon,
  SwissIndexBadge,
  SwissMark,
  SwissRuleSwitch,
  SwissSegmentedTabs,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type DinFormat = "A4" | "A3" | "A1";
type GridMod = "6" | "8" | "12";
type MetricUnit = "MM" | "PT" | "PX";

export default function SwissColophonSettingsExample({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  // Colophon Auth State
  const [archivistId, setArchivistId] = React.useState("ZH-ARCH-042");
  const [accessKey, setAccessKey] = React.useState("GRID-1958-OBJ");
  const [authStatus, setAuthStatus] = React.useState<"signed-out" | "signed-in" | "error">(
    "signed-out"
  );

  // Print-Spec Preferences State
  const [dinFormat, setDinFormat] = React.useState<DinFormat>("A1");
  const [gridMod, setGridMod] = React.useState<GridMod>("12");
  const [unit, setUnit] = React.useState<MetricUnit>("MM");
  const [exposedHairlines, setExposedHairlines] = React.useState(true);
  const [tabularNums, setTabularNums] = React.useState(true);
  const [highContrastInk, setHighContrastInk] = React.useState(true);
  const [reduceMotion, setReduceMotion] = React.useState(false);

  const DIN_SPECS: Record<DinFormat, { mm: string; pt: string; px: string }> = {
    A4: { mm: "210 × 297 MM", pt: "595 × 842 PT", px: "794 × 1123 PX" },
    A3: { mm: "297 × 420 MM", pt: "842 × 1191 PT", px: "1123 × 1587 PX" },
    A1: { mm: "594 × 841 MM", pt: "1684 × 2384 PT", px: "2245 × 3178 PX" },
  };

  const activeDimensions =
    unit === "MM"
      ? DIN_SPECS[dinFormat].mm
      : unit === "PT"
        ? DIN_SPECS[dinFormat].pt
        : DIN_SPECS[dinFormat].px;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!archivistId.trim() || accessKey.trim().length < 4) {
      setAuthStatus("error");
      return;
    }
    setAuthStatus("signed-in");
  };

  return (
    <div className="sws-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Masthead */}
        <header
          style={{ borderColor: "var(--sws-rule)" }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-b-2 py-4"
        >
          <div className="flex items-center gap-3">
            <SwissMark className="h-6 w-6" />
            <div>
              <h1 className="text-base font-black uppercase tracking-[-0.02em] sm:text-lg">
                {isZh ? "印制规格设置与版权通行认证" : "PRINT-SPEC SETTINGS & COLOPHON AUTH"}
              </h1>
              <div className="sws-mono text-[10px] uppercase text-[var(--sws-ink-muted)]">
                ISO 216 · DIN STANDARD · ZERO-RADIUS FORM SPEC
              </div>
            </div>
          </div>
          <SwissIndexBadge
            index={
              authStatus === "signed-in"
                ? isZh
                  ? "已验证 // ARCHIVIST"
                  : "VERIFIED // ARCHIVIST"
                : isZh
                  ? "未登录 // GUEST"
                  : "LOCKED // GUEST"
            }
            tone={authStatus === "signed-in" ? "cobalt" : "outline"}
          />
        </header>

        {/* Asymmetrical 5 : 7 Architectural Split */}
        <div
          style={{ borderColor: "var(--sws-rule)" }}
          className="grid grid-cols-1 border-2 lg:grid-cols-12"
        >
          {/* Left 5-Col: Minimalist Colophon Archivist Auth */}
          <section
            style={{
              borderColor: "var(--sws-rule)",
              backgroundColor: "var(--sws-bg-elevated)",
            }}
            className="flex min-w-0 flex-col justify-between border-b p-6 lg:col-span-5 lg:border-r lg:border-b-0"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <SwissIndexBadge index="01 AUTH" tone="red" />
                <SwissIcon icon={KeyRound} size="sm" />
              </div>
              <h2 className="sws-display text-2xl font-black uppercase tracking-[-0.03em]">
                {isZh ? "档案员版权通行证" : "ARCHIVIST COLOPHON PASS"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--sws-ink-secondary)]">
                {isZh
                  ? "输入机构档案编号与印制密钥以解锁母版 DIN A1 导出与展厅调度权限。"
                  : "Enter institutional archivist ID and press key to unlock master DIN A1 export and exhibition scheduling."}
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="sws-archivist-id"
                    className="sws-mono mb-1.5 block text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]"
                  >
                    {isZh ? "档案员编号 / ARCHIVIST ID" : "ARCHIVIST ID"}
                  </label>
                  <input
                    id="sws-archivist-id"
                    type="text"
                    value={archivistId}
                    onChange={(e) => {
                      setArchivistId(e.target.value);
                      if (authStatus === "error") setAuthStatus("signed-out");
                    }}
                    style={{
                      borderColor: "var(--sws-rule)",
                      backgroundColor: "var(--sws-bg)",
                      borderRadius: "0px",
                    }}
                    className="sws-mono w-full border-[1.5px] px-3 py-2.5 text-xs font-semibold text-[var(--sws-ink)] outline-none focus:border-[var(--sws-red)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sws-access-key"
                    className="sws-mono mb-1.5 block text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]"
                  >
                    {isZh ? "印制通行密钥 / PRESS KEY" : "PRESS ACCESS KEY"}
                  </label>
                  <input
                    id="sws-access-key"
                    type="password"
                    value={accessKey}
                    onChange={(e) => {
                      setAccessKey(e.target.value);
                      if (authStatus === "error") setAuthStatus("signed-out");
                    }}
                    style={{
                      borderColor: "var(--sws-rule)",
                      backgroundColor: "var(--sws-bg)",
                      borderRadius: "0px",
                    }}
                    className="sws-mono w-full border-[1.5px] px-3 py-2.5 text-xs font-semibold text-[var(--sws-ink)] outline-none focus:border-[var(--sws-red)]"
                  />
                </div>

                {authStatus === "error" ? (
                  <SwissCallout
                    code="ERR 401"
                    title={isZh ? "密钥长度不足" : "Invalid Credentials"}
                    accent="red"
                  >
                    {isZh
                      ? "请填写完整档案编号及至少 4 位印制通行密钥。"
                      : "Provide a valid Archivist ID and a press key of at least 4 characters."}
                  </SwissCallout>
                ) : null}

                {authStatus === "signed-in" ? (
                  <SwissCallout
                    code="OK 200"
                    title={isZh ? "通行证已核验" : "Session Verified"}
                    accent="cobalt"
                  >
                    {isZh
                      ? `已签发临时母版印制令牌：${archivistId.toUpperCase()} · 权限 LEVEL 03。`
                      : `Issued master press token for ${archivistId.toUpperCase()} · Clearance LEVEL 03.`}
                  </SwissCallout>
                ) : null}

                <div className="flex flex-wrap gap-2 pt-1">
                  <SwissButton type="submit" variant="signal" className="flex-1">
                    {authStatus === "signed-in" ? (
                      <>
                        <SwissIcon icon={Check} size="xs" />
                        <span>{isZh ? "已核验通行" : "AUTHENTICATED"}</span>
                      </>
                    ) : (
                      <>
                        <span>{isZh ? "核验并签发" : "VERIFY & SIGN IN"}</span>
                        <SwissIcon icon={ArrowRight} size="xs" />
                      </>
                    )}
                  </SwissButton>
                  {authStatus === "signed-in" ? (
                    <SwissButton
                      variant="outline"
                      onClick={() => setAuthStatus("signed-out")}
                    >
                      <span>{isZh ? "注销" : "SIGN OUT"}</span>
                    </SwissButton>
                  ) : null}
                </div>
              </form>
            </div>

            <div
              style={{ borderColor: "var(--sws-rule-subtle)" }}
              className="sws-mono mt-8 border-t pt-4 text-[10px] uppercase text-[var(--sws-ink-muted)]"
            >
              {isZh
                ? "零圆角表单契约 · 1.5PX 锐利边框 · 焦点红线指示"
                : "0PX FORM CONTRACT · 1.5PX SHARP FRAMES · SIGNAL RED FOCUS"}
            </div>
          </section>

          {/* Right 7-Col: Print-Spec Settings & Live Colophon Receipt */}
          <section className="min-w-0 p-6 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SwissIndexBadge index="02 SPEC" tone="ink" />
                <h2 className="text-base font-extrabold uppercase tracking-[-0.02em]">
                  {isZh ? "DIN 印制与排印参数" : "DIN Print & Typography Specification"}
                </h2>
              </div>
              <SwissIcon icon={Printer} size="sm" />
            </div>

            {/* Segmented Selectors */}
            <div
              style={{ borderColor: "var(--sws-rule-subtle)" }}
              className="space-y-4 border-b pb-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold">{isZh ? "国际纸张幅面 (ISO 216)" : "Paper Format (ISO 216)"}</div>
                  <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                    {activeDimensions}
                  </div>
                </div>
                <SwissSegmentedTabs
                  value={dinFormat}
                  onChange={(v) => setDinFormat(v as DinFormat)}
                  options={[
                    { value: "A4", label: "DIN A4" },
                    { value: "A3", label: "DIN A3" },
                    { value: "A1", label: "DIN A1" },
                  ]}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold">{isZh ? "基础栅格栏数" : "Base Column Grid"}</div>
                  <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                    {isZh ? `当前采用 ${gridMod} 栏非对称分割` : `${gridMod}-column asymmetrical division`}
                  </div>
                </div>
                <SwissSegmentedTabs
                  value={gridMod}
                  onChange={(v) => setGridMod(v as GridMod)}
                  options={[
                    { value: "6", label: "6 COL" },
                    { value: "8", label: "8 COL" },
                    { value: "12", label: "12 COL" },
                  ]}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold">{isZh ? "度量单位制" : "Metric Unit System"}</div>
                  <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                    {isZh ? "影响标尺坐标与纸张尺寸读数" : "Controls drafting coordinates and format metrics"}
                  </div>
                </div>
                <SwissSegmentedTabs
                  value={unit}
                  onChange={(v) => setUnit(v as MetricUnit)}
                  options={[
                    { value: "MM", label: "MM" },
                    { value: "PT", label: "PT" },
                    { value: "PX", label: "PX" },
                  ]}
                />
              </div>
            </div>

            {/* Mechanical [0/1] Switches */}
            <div
              style={{ borderColor: "var(--sws-rule-subtle)" }}
              className="divide-y border-b"
            >
              {[
                {
                  id: "hairlines",
                  label: isZh ? "暴露 1px / 2px 建筑分割线" : "Exposed 1px / 2px Architectural Hairlines",
                  sub: isZh ? "禁用阴影，以明确线条切分所有模块" : "Replace shadows with crisp hairline divisions",
                  checked: exposedHairlines,
                  onChange: setExposedHairlines,
                },
                {
                  id: "tabular",
                  label: isZh ? "强制等宽对齐数字 (tabular-nums)" : "Enforce Tabular Monospace Numerals",
                  sub: isZh ? "锁定索引编号、日期与坐标垂直基线" : "Lock index columns, dates, and coordinates",
                  checked: tabularNums,
                  onChange: setTabularNums,
                },
                {
                  id: "ink",
                  label: isZh ? "纯黑高反差油墨 (K100)" : "Pure Archival Ink Contrast (K100)",
                  sub: isZh ? "维持文字与纸面高于 14:1 的阅读对比" : "Preserve >14:1 ink-to-paper legibility",
                  checked: highContrastInk,
                  onChange: setHighContrastInk,
                },
                {
                  id: "motion",
                  label: isZh ? "瞬时 0ms 零动画模式" : "Instant 0ms Motion Collapse",
                  sub: isZh ? "关闭 90ms/140ms 线性标尺过渡，仅保留瞬切" : "Collapse linear transitions into 0ms polarity flips",
                  checked: reduceMotion,
                  onChange: setReduceMotion,
                },
              ].map((item) => (
                <div
                  key={item.id}
                  style={{ borderColor: "var(--sws-rule-subtle)" }}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--sws-ink)]">{item.label}</div>
                    <div className="text-[11px] text-[var(--sws-ink-muted)]">{item.sub}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="sws-mono text-[10px] font-bold text-[var(--sws-ink-muted)]">
                      [{item.checked ? "1" : "0"}]
                    </span>
                    <SwissRuleSwitch
                      checked={item.checked}
                      onChange={item.onChange}
                      ariaLabel={item.label}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Live Colophon Specification Receipt */}
            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-surface)",
              }}
              className="mt-5 border-2 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="sws-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--sws-red)]">
                  {isZh ? "实时版权规格清单 // LIVE COLOPHON SPEC" : "LIVE COLOPHON SPECIFICATION"}
                </span>
                <span className="sws-mono text-[10px] font-semibold text-[var(--sws-ink-muted)]">
                  RADIUS: 0PX · SHADOW: NONE
                </span>
              </div>
              <pre className="sws-mono overflow-x-auto text-[11px] leading-relaxed text-[var(--sws-ink)]">
{`EDITION     : SWISS-INTERNATIONAL / TN-BRAND-012
FORMAT      : DIN ${dinFormat} (${activeDimensions})
GRID        : ${gridMod}-COLUMN ASYMMETRIC · HAIRLINES=${exposedHairlines ? "ON" : "OFF"}
TYPOGRAPHY  : HELVETICA NEUE / INTER / NOTO SANS SC · TABULAR=${tabularNums ? "1" : "0"}
INK PROFILE : ${highContrastInk ? "K100 + PMS 485C SIGNAL RED" : "STANDARD ARCHIVAL"}
MOTION      : ${reduceMotion ? "0MS INSTANT POLARITY" : "90MS LINEAR / 140MS ARCHITECTURAL (0% BOUNCE)"}`}
              </pre>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
