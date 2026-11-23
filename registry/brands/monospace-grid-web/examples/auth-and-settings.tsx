import * as React from "react";
import {
  MgwBox,
  MgwButton,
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
  const [borderStyle, setBorderStyle] = React.useState<MgwBorderStyle>("single");
  const [measureCh, setMeasureCh] = React.useState<60 | 72 | 80>(72);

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

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${showRuler ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-8 sm:py-8">
        <MgwBox
          borderStyle={borderStyle}
          title={isZh ? "编者密匙认证与 1ch 栅格校准" : "EDITOR KEY AUTH & 1ch GRID CALIBRATOR"}
          meta={`MEASURE=${measureCh}ch`}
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
                    borderStyle="single"
                    title={isZh ? "会话状态" : "SESSION STATUS"}
                    meta={signedIn ? "OK" : "WAIT"}
                  >
                    <div className="space-y-2.5 text-xs">
                      <MgwTag tone={signedIn ? "ok" : "warn"}>
                        {signedIn ? "VERIFIED" : "UNAUTHENTICATED"}
                      </MgwTag>
                      <p className="leading-[1.5rem] text-[var(--mgw-ink-secondary)]">
                        {signedIn
                          ? isZh
                            ? "PGP 编辑密匙校验成功，现可前往 [栅格与框线设置] 调整实时行宽与框线风格。"
                            : "Editorial key verified. Switch to [GRID PREFS] to configure measure and box borders."
                          : isZh
                            ? '所有表单校验错误均以纯文本 [ERROR] 框与 role="alert" 清晰呈现。'
                            : 'All validation errors render inside high-contrast [ERROR] boxes with role="alert".'}
                      </p>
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

                  <div>
                    <div className="mb-2 text-xs font-bold uppercase text-[var(--mgw-ink)]">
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
                    <div className="mb-2 text-xs font-bold uppercase text-[var(--mgw-ink)]">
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

                <div className="min-w-0 lg:col-span-5">
                  <div
                    style={{
                      borderColor: "var(--mgw-border)",
                      backgroundColor: "var(--mgw-bg-sunken)",
                    }}
                    className="border-2 p-3 text-xs leading-[1.5rem]"
                  >
                    <div className="font-bold text-[var(--mgw-link)]">monogrid.cfg</div>
                    <div className="mt-1.5 text-[var(--mgw-ink-secondary)]">
                      <div>grid_ruler = {String(showRuler)}</div>
                      <div>border_style = {borderStyle}</div>
                      <div>max_measure = {measureCh}ch</div>
                      <div>border_radius = 0px</div>
                    </div>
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
