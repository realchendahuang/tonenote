import { Check, Copy } from "lucide-react";
import * as React from "react";
import {
  MgwBox,
  MgwButton,
  MgwCharRuler,
  MgwIcon,
  MgwInput,
  MgwTabs,
  MgwTag,
  MgwToggle,
  type MgwBorderStyle,
  type MgwLocale,
} from "../primitives";

export default function MonospaceGridWebAuthAndSettings({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"auth" | "grid">("auth");

  const [handle, setHandle] = React.useState("lin.wei@monogrid.org");
  const [keyId, setKeyId] = React.useState("MGW-72CH-PLAIN");
  const [passphrase, setPassphrase] = React.useState("ZeroRadius#1ch");
  const [errors, setErrors] = React.useState<{
    handle?: string;
    keyId?: string;
    passphrase?: string;
  }>({});
  const [signedIn, setSignedIn] = React.useState(false);

  const [showRuler, setShowRuler] = React.useState(true);
  const [borderStyle, setBorderStyle] = React.useState<MgwBorderStyle>("unicode");
  const [measureCh, setMeasureCh] = React.useState<60 | 72 | 80>(72);
  const [strictZeroRadius, setStrictZeroRadius] = React.useState(true);
  const [copiedCfg, setCopiedCfg] = React.useState(false);

  const cfgSnippet = [
    `/* monogrid.css · generated 1ch x 1lh rules */`,
    `:root {`,
    `  --mgw-lh: 1.5rem;`,
    `  --mgw-radius: ${strictZeroRadius ? "0px" : "0px /* locked */"};`,
    `  --mgw-measure: ${measureCh}ch;`,
    `  --mgw-frame-style: "${borderStyle}";`,
    `  --mgw-grid-debug: ${showRuler ? "on" : "off"};`,
    `}`,
  ].join("\n");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: { handle?: string; keyId?: string; passphrase?: string } = {};
    if (!handle.includes("@")) {
      next.handle = isZh ? "编者标识必须包含 @ 域名。" : "Editor handle must include an @ domain.";
    }
    if (!/^MGW-[A-Z0-9-]+$/i.test(keyId.trim())) {
      next.keyId = isZh
        ? "编辑密匙须以 MGW- 开头（例如 MGW-72CH-PLAIN）。"
        : "Key ID must begin with MGW- (e.g. MGW-72CH-PLAIN).";
    }
    if (passphrase.length < 8) {
      next.passphrase = isZh
        ? "口令长度至少 8 个字符。"
        : "Passphrase must be at least 8 characters.";
    }
    setErrors(next);
    setSignedIn(Object.keys(next).length === 0);
  }

  function handleFillDemo() {
    setHandle("lin.wei@monogrid.org");
    setKeyId("MGW-72CH-PLAIN");
    setPassphrase("ZeroRadius#1ch");
    setErrors({});
  }

  function handleCopyCfg() {
    setCopiedCfg(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(cfgSnippet);
    }
    window.setTimeout(() => setCopiedCfg(false), 1500);
  }

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${showRuler ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1060px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <MgwCharRuler
          measureCh={measureCh}
          label={isZh ? "编者校准标尺" : "CALIBRATOR MEASURE RULER"}
        />

        <MgwBox
          borderStyle={borderStyle}
          title={isZh ? "编者密匙认证与 1ch 栅格校准" : "EDITOR KEY AUTH & 1ch GRID CALIBRATOR"}
          meta={`MEASURE=${measureCh}ch · BORDER=${borderStyle.toUpperCase()}`}
        >
          <div className="space-y-5">
            <MgwTabs
              value={tab}
              onChange={setTab}
              options={[
                { value: "auth", label: isZh ? "编者认证" : "EDITOR AUTH" },
                { value: "grid", label: isZh ? "栅格与框线设置" : "GRID PREFS" },
              ]}
            />

            {tab === "auth" ? (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <MgwInput
                    label={isZh ? "编者邮箱代号" : "EDITOR HANDLE"}
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    error={errors.handle}
                  />
                  <MgwInput
                    label={isZh ? "规格库密匙 (MGW-*)" : "ARCHIVE KEY (MGW-*)"}
                    value={keyId}
                    onChange={(e) => setKeyId(e.target.value)}
                    error={errors.keyId}
                  />
                  <MgwInput
                    label={isZh ? "签发口令" : "SIGNING PASSPHRASE"}
                    type="password"
                    value={passphrase}
                    onChange={(e) => setPassphrase(e.target.value)}
                    error={errors.passphrase}
                  />

                  <div className="flex flex-wrap gap-2">
                    <MgwButton type="submit" variant="solid">
                      {isZh ? "校验并签入" : "SIGN IN"}
                    </MgwButton>
                    <MgwButton variant="outline" onClick={handleFillDemo}>
                      {isZh ? "恢复有效示例" : "FILL DEMO"}
                    </MgwButton>
                    <MgwButton
                      variant="outline"
                      onClick={() => {
                        setHandle("bad-handle");
                        setKeyId("NOPE");
                        setPassphrase("123");
                        setSignedIn(false);
                      }}
                    >
                      {isZh ? "测试 [ERROR] 框" : "TEST ERRORS"}
                    </MgwButton>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <MgwBox
                    borderStyle="double"
                    title={isZh ? "PGP 会话状态" : "PGP SESSION STATUS"}
                    meta={signedIn ? "OK" : "WAIT"}
                  >
                    <div className="space-y-3 text-xs">
                      <MgwTag tone={signedIn ? "ok" : "warn"}>
                        {signedIn ? "VERIFIED" : "UNAUTHENTICATED"}
                      </MgwTag>
                      <p className="leading-[1.5rem] text-[var(--mgw-ink-secondary)]">
                        {signedIn
                          ? isZh
                            ? `编者 ${handle}（密匙 ${keyId.toUpperCase()}）校验通过，可切换 [栅格与框线设置] 导出 CSS 配置。`
                            : `Editor ${handle} (${keyId.toUpperCase()}) verified. Switch to [GRID PREFS] to export CSS rules.`
                          : isZh
                            ? "所有表单校验错误均以纯文本 [ERROR] 实线框直接标出，绝不使用模糊光晕。"
                            : "All validation errors render inside solid 2px [ERROR] text boxes with zero blur."}
                      </p>
                      <div
                        style={{
                          borderColor: "var(--mgw-border-subtle)",
                          backgroundColor: "var(--mgw-bg-sunken)",
                        }}
                        className="border p-2 text-[11px] text-[var(--mgw-ink-muted)]"
                      >
                        KEY: {keyId.toUpperCase() || "NONE"}
                        <br />
                        GRID: 1ch × 1.5rem · 0px
                      </div>
                    </div>
                  </MgwBox>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <MgwToggle
                    checked={showRuler}
                    onChange={setShowRuler}
                    label={
                      isZh
                        ? "启用 1ch × 1lh 背景标尺网格 (.mgw-grid-debug)"
                        : "Enable 1ch x 1lh background grid ruler (.mgw-grid-debug)"
                    }
                  />
                  <MgwToggle
                    checked={strictZeroRadius}
                    onChange={setStrictZeroRadius}
                    label={
                      isZh
                        ? "强制锁定全局 0px 直角边界 (--mgw-radius: 0px)"
                        : "Enforce strict global 0px corners (--mgw-radius: 0px)"
                    }
                  />

                  <div>
                    <div className="mb-2 text-xs font-bold text-[var(--mgw-ink)] uppercase">
                      {isZh ? "容器框线样式" : "BOX BORDER STYLE"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(["single", "double", "unicode"] as MgwBorderStyle[]).map((style) => (
                        <MgwButton
                          key={style}
                          size="sm"
                          variant={borderStyle === style ? "solid" : "outline"}
                          onClick={() => setBorderStyle(style)}
                        >
                          {style}
                        </MgwButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-bold text-[var(--mgw-ink)] uppercase">
                      {isZh ? "正文最大字符行宽 (ch)" : "MAX PROSE MEASURE (ch)"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {([60, 72, 80] as const).map((ch) => (
                        <MgwButton
                          key={ch}
                          size="sm"
                          variant={measureCh === ch ? "solid" : "outline"}
                          onClick={() => setMeasureCh(ch)}
                        >
                          {`${ch}ch`}
                        </MgwButton>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="min-w-0 space-y-2.5 lg:col-span-5">
                  <div
                    style={{
                      borderColor: "var(--mgw-border)",
                      backgroundColor: "var(--mgw-bg-sunken)",
                    }}
                    className="overflow-x-auto border-2 p-3 text-xs leading-[1.45]"
                  >
                    <div className="mb-1.5 flex items-center justify-between font-bold text-[var(--mgw-link)]">
                      <span>monogrid.css</span>
                      <span>0PX</span>
                    </div>
                    <pre className="m-0 text-[11px] text-[var(--mgw-ink-secondary)]">
                      {cfgSnippet}
                    </pre>
                  </div>
                  <div className="flex justify-end">
                    <MgwButton size="sm" variant="solid" onClick={handleCopyCfg}>
                      <MgwIcon icon={copiedCfg ? Check : Copy} size="xs" />
                      {copiedCfg
                        ? isZh
                          ? "已复制 CSS"
                          : "COPIED"
                        : isZh
                          ? "复制配置"
                          : "COPY CSS"}
                    </MgwButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        </MgwBox>
      </div>
    </div>
  );
}
