import { Check, HardDrive, Key, Settings, Shield } from "lucide-react";
import * as React from "react";
import {
  DosBadge,
  DosButton,
  DosCheckbox,
  DosFunctionKeyBar,
  DosIcon,
  DosInput,
  DosMenuBar,
  DosRadioGroup,
  DosWindow,
  type DosLocale,
} from "../primitives";

interface LicenseErrors {
  operator?: string;
  serial?: string;
  passcode?: string;
}

const SERIAL_RE = /^TB55-[A-Z0-9]{4}-[A-Z0-9]{4}$/i;

export default function MsdosPascalAuthAndSettings({ locale = "zh" }: { locale?: DosLocale }) {
  const isZh = locale === "zh";

  // Registration Form State
  const [operator, setOperator] = React.useState(isZh ? "SYSOP-LIN" : "SYSOP-LIN");
  const [serial, setSerial] = React.useState("TB55-1992-8086");
  const [drivePath, setDrivePath] = React.useState("C:\\TURBOBOX");
  const [passcode, setPasscode] = React.useState("");
  const [errors, setErrors] = React.useState<LicenseErrors>({});
  const [verifying, setVerifying] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);

  // TURBO.CFG Environment Preferences
  const [screenMode, setScreenMode] = React.useState("80x25");
  const [syntaxHighlight, setSyntaxHighlight] = React.useState(true);
  const [autoBackup, setAutoBackup] = React.useState(true);
  const [fanfoldMargins, setFanfoldMargins] = React.useState(true);
  const [strictRange, setStrictRange] = React.useState(true);

  const validate = (): LicenseErrors => {
    const next: LicenseErrors = {};
    if (operator.trim().length < 3) {
      next.operator = isZh
        ? "操作员代号至少需要 3 个字符（例如 SYSOP-LIN）。"
        : "Operator handle must be at least 3 characters (e.g. SYSOP-LIN).";
    }
    if (!SERIAL_RE.test(serial.trim())) {
      next.serial = isZh
        ? "授权软盘序列号必须匹配 TB55-XXXX-XXXX（例如 TB55-1992-8086）。"
        : "Floppy serial must match TB55-XXXX-XXXX (e.g. TB55-1992-8086).";
    }
    if (passcode.trim().length < 6) {
      next.passcode = isZh
        ? "工作站口令不得少于 6 位字符。"
        : "Workstation passcode must be at least 6 characters.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setAuthenticated(false);
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setAuthenticated(true);
    }, 650);
  };

  const turboCfgLines = [
    `; TURBO.CFG — Generated for ${operator || "UNREGISTERED"}`,
    `-P ${drivePath || "C:\\TURBOBOX"}`,
    `-VIDEO ${screenMode.toUpperCase()}`,
    `${syntaxHighlight ? "/$SYNTAX+" : "/$SYNTAX-"} ${strictRange ? "/$R+" : "/$R-"}`,
    `${autoBackup ? "AUTOSAVE=BAK" : "AUTOSAVE=OFF"} · ${fanfoldMargins ? "PRINT=FANFOLD80" : "PRINT=RAW"}`,
  ];

  return (
    <div className="dos-root flex min-h-full w-full flex-col overflow-x-hidden">
      <DosMenuBar
        activeId="options"
        items={[
          { id: "file", hotkey: "F", label: isZh ? "File 文件" : "File" },
          { id: "options", hotkey: "O", label: isZh ? "Options 配置" : "Options" },
          { id: "license", hotkey: "L", label: isZh ? "License 授权" : "License" },
          { id: "help", hotkey: "H", label: isZh ? "Help 帮助" : "Help" },
        ]}
        rightSlot={<span>{authenticated ? "LICENSED · 5.5" : "UNVERIFIED DISK"}</span>}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Cyan Dialog Floppy License & Operator Authentication */}
          <div className="min-w-0 lg:col-span-6">
            <DosWindow
              title={isZh ? "授权软盘校验 · DISK AUTH" : "FLOPPY LICENSE · OPERATOR AUTH"}
              variant="dialog"
              windowIndex={1}
              statusRight="VOL #077"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="dos-mono inline-flex items-center gap-2 text-xs font-bold">
                    <DosIcon icon={Key} size="sm" />
                    <span>
                      {isZh ? "TurboBox 5.5 工作站解锁" : "TurboBox 5.5 Workstation Unlock"}
                    </span>
                  </div>
                  <DosBadge tone={authenticated ? "green" : "danger"}>
                    {authenticated
                      ? isZh
                        ? "已校验授权"
                        : "VERIFIED"
                      : isZh
                        ? "待核验"
                        : "LOCKED"}
                  </DosBadge>
                </div>

                {authenticated ? (
                  <div
                    style={{
                      backgroundColor: "var(--dos-green-fill)",
                      color: "var(--dos-on-green)",
                      borderColor: "var(--dos-border-dark)",
                    }}
                    role="status"
                    className="dos-mono flex items-center gap-2 border-2 px-3 py-2 text-xs font-bold"
                  >
                    <DosIcon icon={Check} size="sm" />
                    <span>
                      {isZh
                        ? `授权已激活：${operator} (${serial.toUpperCase()})`
                        : `LICENSE ACTIVE: ${operator} (${serial.toUpperCase()})`}
                    </span>
                  </div>
                ) : null}

                <DosInput
                  onDialog
                  label={isZh ? "操作员代号 (OPERATOR HANDLE)" : "OPERATOR HANDLE"}
                  value={operator}
                  onChange={(e) => {
                    setOperator(e.target.value);
                    if (errors.operator) setErrors((prev) => ({ ...prev, operator: undefined }));
                  }}
                  error={errors.operator}
                  placeholder="SYSOP-LIN"
                />

                <DosInput
                  onDialog
                  label={
                    isZh ? "软盘序列号 (TB55-XXXX-XXXX)" : "FLOPPY SERIAL KEY (TB55-XXXX-XXXX)"
                  }
                  value={serial}
                  onChange={(e) => {
                    setSerial(e.target.value);
                    if (errors.serial) setErrors((prev) => ({ ...prev, serial: undefined }));
                  }}
                  error={errors.serial}
                  hint={
                    isZh
                      ? '尝试输入错误前缀以查看红底 role="alert" 校验。'
                      : 'Edit to an invalid key to test the accessible role="alert" banner.'
                  }
                />

                <DosInput
                  onDialog
                  label={isZh ? "安装目录路径" : "INSTALL DRIVE PATH"}
                  value={drivePath}
                  onChange={(e) => setDrivePath(e.target.value)}
                />

                <DosInput
                  onDialog
                  type="password"
                  label={isZh ? "工作站口令 (至少 6 位)" : "WORKSTATION PASSCODE (MIN 6 CHARS)"}
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (errors.passcode) setErrors((prev) => ({ ...prev, passcode: undefined }));
                  }}
                  error={errors.passcode}
                  placeholder="••••••"
                />

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <DosButton type="submit" variant="primary" loading={verifying} hotkey="F2">
                    <DosIcon icon={Shield} size="xs" />
                    <span>{isZh ? "校验并激活授权" : "Verify & Unlock"}</span>
                  </DosButton>
                  <DosButton
                    type="button"
                    variant="dialog"
                    onClick={() => {
                      setOperator("SYSOP-LIN");
                      setSerial("TB55-1992-8086");
                      setPasscode("pascal55");
                      setErrors({});
                    }}
                  >
                    {isZh ? "填入演示凭据" : "Fill Demo Keys"}
                  </DosButton>
                </div>
              </form>
            </DosWindow>
          </div>

          {/* Right: Compiler Environment Preferences + Live TURBO.CFG Preview */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
            <DosWindow
              title={isZh ? "编译器与 CRT 显示选项" : "COMPILER & CRT PREFERENCES"}
              windowIndex={2}
              statusRight="OPTIONS"
            >
              <div className="space-y-5">
                <div className="space-y-2.5">
                  <div className="dos-mono flex items-center gap-1.5 text-xs font-bold text-[var(--dos-yellow-ink)]">
                    <DosIcon icon={Settings} size="xs" />
                    <span>{isZh ? "文本分辨率与字符行高" : "TEXT VIDEO MODE"}</span>
                  </div>
                  <DosRadioGroup
                    name="Screen Mode"
                    value={screenMode}
                    onChange={setScreenMode}
                    options={[
                      {
                        value: "80x25",
                        label: isZh ? "80×25 标准 VGA 彩色" : "80x25 Standard VGA Color",
                        detail: isZh
                          ? "16px 经典字形 · 默认布局"
                          : "16px classic font · default layout",
                      },
                      {
                        value: "80x50",
                        label: isZh ? "80×50 高密度双倍行" : "80x50 Dense EGA/VGA Rows",
                        detail: isZh ? "适合长源码与双栏目录" : "Double vertical code capacity",
                      },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--dos-rule)" }} className="space-y-3 border-t pt-4">
                  <DosCheckbox
                    checked={syntaxHighlight}
                    onChange={setSyntaxHighlight}
                    label={
                      isZh ? "亮黄关键字语法高亮 (#FFFF55)" : "Bright Yellow Keyword Highlighting"
                    }
                    description={
                      isZh
                        ? "区分 Pascal 保留字与常量字符串"
                        : "Colorize Pascal reserved tokens and strings"
                    }
                  />
                  <DosCheckbox
                    checked={autoBackup}
                    onChange={setAutoBackup}
                    label={isZh ? "保存时自动备份 .BAK 文件" : "Auto-Save .BAK Backup Files"}
                    description={
                      isZh
                        ? "防止 16 位程序崩溃导致源码丢失"
                        : "Guard sources before real-mode execution"
                    }
                  />
                  <DosCheckbox
                    checked={fanfoldMargins}
                    onChange={setFanfoldMargins}
                    label={
                      isZh ? "IBM 针式折叠纸 80 列打印边界" : "IBM Fanfold 80-Column Print Margins"
                    }
                    description={
                      isZh
                        ? "浅色模式自动对齐牵引孔分页线"
                        : "Align tractor-feed pagination in Light Mode"
                    }
                  />
                  <DosCheckbox
                    checked={strictRange}
                    onChange={setStrictRange}
                    label={isZh ? "编译期数组越界检查 {$R+}" : "Compiler Range Checking {$R+}"}
                  />
                </div>
              </div>
            </DosWindow>

            <DosWindow title="LIVE PREVIEW: TURBO.CFG" windowIndex={3} statusRight="AUTO-SYNC">
              <div
                style={{
                  backgroundColor: "var(--dos-bg-deep)",
                  borderColor: "var(--dos-border)",
                }}
                className="dos-mono space-y-1 overflow-x-auto border-2 p-3 text-xs leading-5"
              >
                {turboCfgLines.map((line) => (
                  <div key={line} className="whitespace-pre text-[var(--dos-cyan)]">
                    {line}
                  </div>
                ))}
              </div>
              <div className="dos-mono mt-2.5 flex items-center justify-between text-[11px] text-[var(--dos-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <DosIcon icon={HardDrive} size="xs" />
                  <span>{drivePath}\TURBO.CFG</span>
                </span>
                <span>{isZh ? "实时写入就绪" : "READY TO WRITE"}</span>
              </div>
            </DosWindow>
          </div>
        </div>
      </main>

      <DosFunctionKeyBar
        keys={[
          { id: "f1", keyCode: "F1", label: isZh ? "Help 帮助" : "Help" },
          { id: "f2", keyCode: "F2", label: isZh ? "Save 保存配置" : "Save CFG" },
          { id: "f9", keyCode: "F9", label: isZh ? "Apply 应用" : "Apply" },
          { id: "f10", keyCode: "F10", label: isZh ? "Menu 菜单" : "Menu" },
        ]}
        rightStatus={authenticated ? "AUTH: OK" : "AUTH: PENDING"}
      />
    </div>
  );
}
