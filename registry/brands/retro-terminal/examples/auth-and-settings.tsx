import * as React from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import {
  TuiAsciiGlyph,
  TuiBox,
  TuiButton,
  TuiIcon,
  TuiPhosphorToolbar,
  TuiShell,
  TuiTag,
  type TuiLocale,
  type TuiPhosphorMode,
} from "../primitives";

type AuthStage = "fingerprint" | "passphrase" | "authenticated" | "aborted";
type CursorStyle = "block" | "underline" | "bar";

export default function TuiAuthAndSettingsExample({ locale = "zh" }: { locale?: TuiLocale }) {
  const isZh = locale === "zh";

  // Terminal Preferences (.tuirc)
  const [phosphor, setPhosphor] = React.useState<TuiPhosphorMode>("green");
  const [scanlines, setScanlines] = React.useState(true);
  const [cursorStyle, setCursorStyle] = React.useState<CursorStyle>("block");
  const [fontSize, setFontSize] = React.useState<12 | 13 | 14>(13);
  const [visualBell, setVisualBell] = React.useState(true);
  const [strictHostKey, setStrictHostKey] = React.useState(true);

  // Interactive SSH [Y/n] Auth Challenge
  const [stage, setStage] = React.useState<AuthStage>("fingerprint");
  const [answer, setAnswer] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("ed25519-krnl-ok");

  const handleConfirmPrompt = (choice: "y" | "n") => {
    if (choice === "y") {
      setStage("passphrase");
    } else {
      setStage("aborted");
    }
    setAnswer("");
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = answer.trim().toLowerCase();
    if (cleaned === "" || cleaned === "y" || cleaned === "yes") {
      handleConfirmPrompt("y");
    } else if (cleaned === "n" || cleaned === "no") {
      handleConfirmPrompt("n");
    }
  };

  const handlePassphraseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passphrase.trim().length >= 4) {
      setStage("authenticated");
    }
  };

  const cursorGlyph =
    cursorStyle === "block" ? "█" : cursorStyle === "underline" ? "_" : "│";

  return (
    <TuiShell phosphor={phosphor} scanlines={scanlines}>
      <TuiPhosphorToolbar
        phosphor={phosphor}
        onPhosphorChange={setPhosphor}
        scanlines={scanlines}
        onScanlinesToggle={() => setScanlines((v) => !v)}
        locale={locale}
        sessionTitle={isZh ? "ssh-auth // 密钥校验与 .tuirc 配置" : "ssh-auth // KEY HANDSHAKE & .TUIRC"}
      />

      <div className="mx-auto max-w-[1280px] px-3 py-6 sm:px-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 6-Col: SSH Key Fingerprint & Interactive [Y/n] Prompt */}
          <TuiBox
            variant="double"
            active
            title={isZh ? "SSH 密钥握手与 [Y/n] 认证" : "SSH HANDSHAKE & [Y/n] AUTH PROMPT"}
            rightMeta={
              <TuiTag
                tone={
                  stage === "authenticated"
                    ? "ok"
                    : stage === "aborted"
                      ? "err"
                      : "warn"
                }
              >
                {stage === "authenticated"
                  ? "AUTH:OK"
                  : stage === "aborted"
                    ? "ABORTED"
                    : "CHALLENGE"}
              </TuiTag>
            }
            className="lg:col-span-6"
          >
            <div className="space-y-4 text-xs">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[var(--tui-accent)]">
                    <TuiIcon icon={KeyRound} size={14} />
                    <span>$ ssh -i ~/.ssh/id_ed25519 ops@bastion.krnl.local</span>
                  </div>
                  <div className="text-[11px] text-[var(--tui-ink-secondary)]">
                    {isZh
                      ? "主机 bastion.krnl.local (10.8.0.14) ED25519 公钥指纹："
                      : "Host bastion.krnl.local (10.8.0.14) ED25519 key fingerprint:"}
                  </div>
                  <div
                    style={{
                      borderColor: "var(--tui-border-muted)",
                      backgroundColor: "var(--tui-bg)",
                    }}
                    className="overflow-x-auto border px-2 py-1.5 font-bold text-[var(--tui-ink)]"
                  >
                    SHA256:9f8a4b21c7e0a31d882b1f4c9a2e04a8c4e2
                  </div>
                </div>
                <div className="hidden shrink-0 sm:block">
                  <TuiAsciiGlyph kind="lock" />
                </div>
              </div>

              {/* Stage 1: [Y/n] Confirmation */}
              {stage === "fingerprint" ? (
                <div
                  style={{
                    borderColor: "var(--tui-border)",
                    backgroundColor: "var(--tui-bg)",
                  }}
                  className="space-y-3 border p-3"
                >
                  <div className="font-bold text-[var(--tui-ink)]">
                    {isZh
                      ? "确认信任该主机指纹并写入 known_hosts？ [Y/n]"
                      : "Trust host fingerprint and append to known_hosts? [Y/n]"}
                  </div>

                  <form onSubmit={handlePromptSubmit} className="flex items-center gap-2">
                    <span style={{ color: "var(--tui-accent)" }} className="font-bold">
                      &gt;
                    </span>
                    <input
                      type="text"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="y / n"
                      aria-label={isZh ? "输入 Y 或 n" : "Type Y or n"}
                      className="min-w-0 flex-1 bg-transparent text-xs font-bold text-[var(--tui-ink)] outline-none placeholder:text-[var(--tui-ink-muted)]"
                    />
                    <span
                      style={{ color: "var(--tui-accent)" }}
                      className="tui-cursor-blink font-bold"
                    >
                      {cursorGlyph}
                    </span>
                  </form>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <TuiButton
                      size="sm"
                      variant="primary"
                      onClick={() => handleConfirmPrompt("y")}
                    >
                      {isZh ? "[ Y · 信任并继续 ]" : "[ Y · TRUST & CONTINUE ]"}
                    </TuiButton>
                    <TuiButton
                      size="sm"
                      variant="outline"
                      onClick={() => handleConfirmPrompt("n")}
                    >
                      {isZh ? "[ n · 中止连接 ]" : "[ n · ABORT ]"}
                    </TuiButton>
                  </div>
                </div>
              ) : null}

              {/* Stage 2: Passphrase Unlock */}
              {stage === "passphrase" ? (
                <form
                  onSubmit={handlePassphraseSubmit}
                  style={{
                    borderColor: "var(--tui-accent)",
                    backgroundColor: "var(--tui-bg)",
                  }}
                  className="space-y-3 border p-3"
                >
                  <div style={{ color: "var(--tui-ok)" }} className="font-bold">
                    [OK] {isZh ? "指纹已写入 ~/.ssh/known_hosts" : "Fingerprint added to ~/.ssh/known_hosts"}
                  </div>
                  <label
                    htmlFor="tui-ssh-pass"
                    className="block font-bold text-[var(--tui-ink)]"
                  >
                    {isZh
                      ? "输入 ~/.ssh/id_ed25519 私钥口令:"
                      : "Enter passphrase for key '~/.ssh/id_ed25519':"}
                  </label>
                  <input
                    id="tui-ssh-pass"
                    type="password"
                    value={passphrase}
                    onChange={(e) => setPassphrase(e.target.value)}
                    style={{
                      borderColor: "var(--tui-border)",
                      backgroundColor: "var(--tui-bg-alt)",
                    }}
                    className="w-full border px-2.5 py-1.5 text-xs font-bold text-[var(--tui-ink)] outline-none focus:border-[var(--tui-accent)]"
                  />
                  <div className="flex flex-wrap gap-2">
                    <TuiButton type="submit" size="sm" variant="primary">
                      {isZh ? "[ 解锁密钥并登录 ]" : "[ UNLOCK & AUTHENTICATE ]"}
                    </TuiButton>
                    <TuiButton
                      size="sm"
                      variant="outline"
                      onClick={() => setStage("fingerprint")}
                    >
                      {isZh ? "[ 返回 ]" : "[ BACK ]"}
                    </TuiButton>
                  </div>
                </form>
              ) : null}

              {/* Stage 3: Authenticated Session */}
              {stage === "authenticated" ? (
                <div
                  style={{
                    borderColor: "var(--tui-ok)",
                    backgroundColor: "var(--tui-bg)",
                  }}
                  className="space-y-2.5 border border-l-4 p-3"
                >
                  <div className="flex items-center gap-2 font-bold text-[var(--tui-ok)]">
                    <TuiIcon icon={ShieldCheck} size={15} />
                    <span>
                      {isZh
                        ? "AUTHENTICATED // 已建立加密终端通道 (TTY0)"
                        : "AUTHENTICATED // ENCRYPTED SHELL READY (TTY0)"}
                    </span>
                  </div>
                  <div className="text-[11px] text-[var(--tui-ink-secondary)]">
                    Last login: Sat Nov 21 03:14:02 2026 from 10.8.0.1 · cipher=chacha20-poly1305
                  </div>
                  <TuiButton
                    size="sm"
                    variant="outline"
                    onClick={() => setStage("fingerprint")}
                  >
                    {isZh ? "[ 断开并重新握手 ]" : "[ DISCONNECT & RE-CHALLENGE ]"}
                  </TuiButton>
                </div>
              ) : null}

              {/* Stage 4: Aborted */}
              {stage === "aborted" ? (
                <div
                  style={{
                    borderColor: "var(--tui-err)",
                    backgroundColor: "var(--tui-bg)",
                  }}
                  className="space-y-2.5 border border-l-4 p-3"
                >
                  <div style={{ color: "var(--tui-err)" }} className="font-bold">
                    [ERR] Host key verification aborted by operator. Connection closed.
                  </div>
                  <TuiButton
                    size="sm"
                    variant="primary"
                    onClick={() => setStage("fingerprint")}
                  >
                    {isZh ? "[ 重新发起握手 ]" : "[ RETRY HANDSHAKE ]"}
                  </TuiButton>
                </div>
              ) : null}
            </div>
          </TuiBox>

          {/* Right 6-Col: .tuirc Configuration Matrix + Live config.toml Preview */}
          <TuiBox
            title={isZh ? ".TUIRC 终端参数与实时配置清单" : ".TUIRC PREFERENCES & LIVE CONFIG.TOML"}
            rightMeta={<span>~/.config/krnl/config.toml</span>}
            className="lg:col-span-6"
          >
            <div className="space-y-4 text-xs">
              {/* Phosphor Select */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[var(--tui-ink-secondary)]">
                  {isZh ? "磷光色板 (PHOSPHOR)" : "PHOSPHOR EMULSION"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {(["green", "amber", "cyan"] as TuiPhosphorMode[]).map((p) => (
                    <TuiButton
                      key={p}
                      size="sm"
                      variant={phosphor === p ? "primary" : "outline"}
                      onClick={() => setPhosphor(p)}
                    >
                      {p}
                    </TuiButton>
                  ))}
                </div>
              </div>

              {/* Cursor Shape */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[var(--tui-ink-secondary)]">
                  {isZh ? "硬件光标形态 (CURSOR)" : "CURSOR GLYPH"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      { id: "block", label: "BLOCK █" },
                      { id: "underline", label: "UNDER _" },
                      { id: "bar", label: "BAR │" },
                    ] as const
                  ).map((c) => (
                    <TuiButton
                      key={c.id}
                      size="sm"
                      variant={cursorStyle === c.id ? "primary" : "outline"}
                      onClick={() => setCursorStyle(c.id)}
                    >
                      {c.label}
                    </TuiButton>
                  ))}
                </div>
              </div>

              {/* Cell Font Size */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[var(--tui-ink-secondary)]">
                  {isZh ? "字符栅格字号" : "CELL FONT SIZE"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {([12, 13, 14] as const).map((sz) => (
                    <TuiButton
                      key={sz}
                      size="sm"
                      variant={fontSize === sz ? "primary" : "outline"}
                      onClick={() => setFontSize(sz)}
                    >
                      {sz}PX
                    </TuiButton>
                  ))}
                </div>
              </div>

              {/* Boolean Toggles */}
              <div
                style={{ borderColor: "var(--tui-border-muted)" }}
                className="space-y-2 border-t border-b py-3"
              >
                {[
                  {
                    label: isZh ? "CRT 扫描线叠加层 (scanlines)" : "CRT Raster Scanlines",
                    on: scanlines,
                    toggle: () => setScanlines((v) => !v),
                  },
                  {
                    label: isZh ? "静默视觉响铃 (visual_bell)" : "Visual Bell (No Audio Beep)",
                    on: visualBell,
                    toggle: () => setVisualBell((v) => !v),
                  },
                  {
                    label: isZh ? "强制 SSH 指纹校验 (strict_host_key)" : "Strict SSH Host Key Checking",
                    on: strictHostKey,
                    toggle: () => setStrictHostKey((v) => !v),
                  },
                ].map((opt) => (
                  <div key={opt.label} className="flex items-center justify-between gap-2">
                    <span className="min-w-0 text-[var(--tui-ink)]">{opt.label}</span>
                    <TuiButton
                      size="sm"
                      variant={opt.on ? "primary" : "outline"}
                      onClick={opt.toggle}
                    >
                      [{opt.on ? "ON" : "OFF"}]
                    </TuiButton>
                  </div>
                ))}
              </div>

              {/* Live Generated config.toml */}
              <div
                style={{
                  borderColor: "var(--tui-border)",
                  backgroundColor: "var(--tui-bg)",
                }}
                className="overflow-x-auto border p-3"
              >
                <div className="mb-1.5 text-[10px] font-bold uppercase text-[var(--tui-ink-muted)]">
                  # LIVE ~/.config/krnl/config.toml
                </div>
                <pre
                  style={{ fontSize: `${fontSize - 1}px`, color: "var(--tui-accent)" }}
                  className="m-0 leading-relaxed"
                >
{`[display]
phosphor = "${phosphor}"        # green | amber | cyan
scanlines = ${scanlines}
cursor_style = "${cursorStyle}"    # ${cursorGlyph}
font_size = ${fontSize}
border_radius = 0

[terminal]
visual_bell = ${visualBell}
strict_host_key = ${strictHostKey}
auth_state = "${stage}"`}
                </pre>
              </div>
            </div>
          </TuiBox>
        </div>
      </div>
    </TuiShell>
  );
}
