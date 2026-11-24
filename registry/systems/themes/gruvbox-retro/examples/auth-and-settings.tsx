import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  GvxBadge,
  GvxButton,
  GvxGroovePicker,
  GvxIcon,
  GvxInput,
  GvxReelMark,
  GvxTapeBuffer,
  GvxToggle,
  gvxGrooveClass,
  type GvxCodeLine,
  type GvxGrooveId,
  type GvxLocale,
} from "../primitives";

export default function GruvboxRetroAuthSettings({ locale = "zh" }: { locale?: GvxLocale }) {
  const isZh = locale === "zh";
  const [groove, setGroove] = React.useState<GvxGrooveId>("orange");
  const [handle, setHandle] = React.useState("");
  const [vaultKey, setVaultKey] = React.useState("");
  const [handleErr, setHandleErr] = React.useState("");
  const [keyErr, setKeyErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  const [ligatures, setLigatures] = React.useState(true);
  const [hardChrome, setHardChrome] = React.useState(true);
  const [vimStatusBar, setVimStatusBar] = React.useState(true);

  const fillDemo = () => {
    setHandle("tape-master@groovetape.dev");
    setVaultKey("GVX-C90-1978-ANALOG");
    setHandleErr("");
    setKeyErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!handle.trim() || !handle.includes("@")) {
      setHandleErr(isZh ? "请输入有效的开发者同步邮箱。" : "Enter a valid sync email address.");
      ok = false;
    } else {
      setHandleErr("");
    }
    if (!vaultKey.trim().startsWith("GVX-") || vaultKey.trim().length < 10) {
      setKeyErr(
        isZh
          ? "磁带库密钥需以 GVX- 开头且不少于 10 位。"
          : "Vault key must begin with GVX- (10+ characters)."
      );
      ok = false;
    } else {
      setKeyErr("");
    }
    if (!ok) {
      setConnected(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setConnected(true);
    }, 450);
  };

  const TOML_LINES: GvxCodeLine[] = [
    { tokens: [{ text: "# ~/.config/groovetape/vault.toml", tone: "muted" }] },
    {
      tokens: [
        { text: "accent_groove ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: `"${groove}"`, tone: "accent" },
      ],
    },
    {
      tokens: [
        { text: "fira_ligatures ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: String(ligatures), tone: "purple" },
      ],
    },
    {
      tokens: [
        { text: "hard_titlebar  ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: String(hardChrome), tone: "purple" },
      ],
    },
    {
      tokens: [
        { text: "vim_statusline ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: String(vimStatusBar), tone: "purple" },
      ],
    },
    {
      tokens: [
        { text: "vault_synced   ", tone: "olive" },
        { text: "= ", tone: "muted" },
        { text: String(connected), tone: connected ? "olive" : "muted" },
      ],
    },
  ];

  return (
    <div className={`gvx-root ${gvxGrooveClass(groove)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <GvxReelMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="gvx-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
                GROOVETAPE VAULT · AUTH & DECK PREFS
              </div>
              <h1 className="gvx-display truncate text-2xl font-bold text-[var(--gvx-ink)]">
                {isZh ? "磁带配置库鉴权与工作室设定" : "Tape Vault Auth & Studio Prefs"}
              </h1>
            </div>
          </div>
          <GvxGroovePicker value={groove} onChange={setGroove} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="gvx-card min-w-0 p-6 lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <GvxBadge tone="accent">
                <GvxIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "磁带密钥登录" : "VAULT KEY SIGN-IN"}</span>
              </GvxBadge>
              <GvxButton size="sm" variant="outline" onClick={fillDemo}>
                <GvxIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "填充示例密钥" : "Fill Demo"}</span>
              </GvxButton>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <GvxInput
                label={isZh ? "同步账户邮箱" : "Dotfile Sync Email"}
                type="email"
                placeholder="tape-master@groovetape.dev"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                error={handleErr}
              />
              <GvxInput
                label={isZh ? "复古磁带库通行码" : "Tape Vault Access Key"}
                placeholder="GVX-C90-1978-ANALOG"
                value={vaultKey}
                onChange={(e) => setVaultKey(e.target.value)}
                error={keyErr}
                mono
              />

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <GvxButton type="submit" variant="accent" loading={loading}>
                  <GvxIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "校验并挂载磁带库" : "Verify & Mount Vault"}</span>
                </GvxButton>
                {connected ? (
                  <span className="gvx-deck-pop gvx-mono inline-flex items-center gap-1.5 text-xs font-bold text-[var(--gvx-olive-text)]">
                    <GvxIcon icon={Check} size="xs" />
                    <span>{isZh ? "已挂载 GrooveTape 云端卷" : "GrooveTape Vault Mounted"}</span>
                  </span>
                ) : null}
              </div>
            </form>
          </section>

          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div className="gvx-card p-6">
              <div className="gvx-mono mb-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--gvx-accent-text)]">
                <GvxIcon icon={Sliders} size="xs" />
                <span>{isZh ? "编辑器触感与显示开关" : "EDITOR HARDWARE PREFERENCES"}</span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: isZh ? "启用 Fira Code 编程连字" : "Enable Fira Code Ligatures",
                    desc: isZh
                      ? "将箭头、不等号与作用域运算符渲染为整洁等宽连字。"
                      : "Render arrows and comparison operators as crisp monospace ligatures.",
                    checked: ligatures,
                    onChange: setLigatures,
                  },
                  {
                    label: isZh ? "使用 BG0 Hard 深色窗框" : "Use BG0 Hard Window Chrome",
                    desc: isZh
                      ? "在暗色模式下以 #1D2021 强化标题栏与代码区层次。"
                      : "Deepen buffer titlebars to #1D2021 for classic Vim contrast.",
                    checked: hardChrome,
                    onChange: setHardChrome,
                  },
                  {
                    label: isZh ? "显示底部 Vim 状态条" : "Show Vim Mode Statusline",
                    desc: isZh
                      ? "在每个代码缓冲窗底部保留 NORMAL/INSERT 彩带提示。"
                      : "Keep the NORMAL/INSERT accent ribbon pinned to every code window.",
                    checked: vimStatusBar,
                    onChange: setVimStatusBar,
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    className="flex items-start justify-between gap-4 border-b border-[var(--gvx-border-faint)] pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--gvx-ink)]">{pref.label}</div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--gvx-ink-sub)]">
                        {pref.desc}
                      </div>
                    </div>
                    <GvxToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <GvxTapeBuffer
              filename="~/.config/groovetape/vault.toml"
              vimMode={connected ? "INSERT" : "NORMAL"}
              badge="LIVE TOML"
              lines={TOML_LINES}
              showLineNumbers={false}
              footerText="auto-saved · groovetape dotfile"
            />
          </section>
        </div>
      </div>
    </div>
  );
}
