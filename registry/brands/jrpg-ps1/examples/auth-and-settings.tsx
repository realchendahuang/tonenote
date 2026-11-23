import {
  Check,
  Disc,
  HardDrive,
  KeyRound,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  Ps1AtbBar,
  Ps1Badge,
  Ps1Button,
  Ps1CrystalMark,
  Ps1Icon,
  Ps1Input,
  Ps1OrbSocket,
  Ps1Tabs,
  Ps1Toggle,
  Ps1Window,
  type Ps1Locale,
  type Ps1WindowTint,
} from "../primitives";

type MemorySlotId = "slot1" | "slot2";
type BattlePace = "slow" | "normal" | "fast";
type TextSpeedMode = "classic" | "normal" | "instant";

interface SaveFormErrors {
  email?: string;
  blockId?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BLOCK_ID_RE = /^MC[12]-[A-Z0-9-]{4,}$/i;

export default function JrpgPs1AuthAndSettings({ locale = "zh" }: { locale?: Ps1Locale }) {
  const isZh = locale === "zh";

  // Memory Card Slot 1 / 2 Auth state
  const [slot, setSlot] = React.useState<MemorySlotId>("slot1");
  const [email, setEmail] = React.useState("kaelen.vance@solarius-guild.org");
  const [blockId, setBlockId] = React.useState("MC1-AETH-007");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<SaveFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  // Console Config & Preferences
  const [windowTint, setWindowTint] = React.useState<Ps1WindowTint>("cobalt");
  const [battleSpeed, setBattleSpeed] = React.useState<BattlePace>("normal");
  const [textSpeed, setTextSpeed] = React.useState<TextSpeedMode>("classic");
  const [cursorSound, setCursorSound] = React.useState(true);
  const [atbWaitMode, setAtbWaitMode] = React.useState(false);
  const [autoSaveCrystal, setAutoSaveCrystal] = React.useState(true);

  const handleSlotChange = (nextSlot: MemorySlotId) => {
    setSlot(nextSlot);
    setBlockId((prev) =>
      nextSlot === "slot1" ? prev.replace(/^MC2-/i, "MC1-") : prev.replace(/^MC1-/i, "MC2-")
    );
    setVerified(false);
  };

  const validateForm = (): SaveFormErrors => {
    const next: SaveFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的冒险者档案邮箱（如 kaelen.vance@solarius-guild.org）。"
        : "Enter a valid guild profile email address (e.g. kaelen.vance@solarius-guild.org).";
    }
    if (!BLOCK_ID_RE.test(blockId.trim())) {
      next.blockId = isZh
        ? "存档块 ID 必须以 MC1- 或 MC2- 开头并包含至少 4 位字符（如 MC1-AETH-007）。"
        : "Save Block ID must begin with MC1- or MC2- followed by 4+ characters (e.g. MC1-AETH-007).";
    }
    if (password.trim().length < 6) {
      next.password = isZh
        ? "请输入至少 6 位记忆卡加密口令以解锁存档读写。"
        : "Enter a Memory Card passcode of at least 6 characters to unlock save sync.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setVerified(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 340);
  };

  const fillDemoCredentials = () => {
    setEmail("kaelen.vance@solarius-guild.org");
    setBlockId(slot === "slot1" ? "MC1-AETH-007" : "MC2-SOLR-014");
    setPassword("aether-crystal-7");
    setErrors({});
  };

  const slotLabel = slot === "slot1" ? "SLOT 1" : "SLOT 2";
  const usedBlocks = slot === "slot1" ? 3 : 6;
  const freeBlocks = 15 - usedBlocks;

  return (
    <div className="ps1-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Ps1Badge tone="cobalt">
                <Ps1Icon icon={HardDrive} size="xs" />
                <span>MEMORY CARD · 15 BLOCKS</span>
              </Ps1Badge>
              <Ps1Badge tone={verified ? "hp" : "gold"}>
                <Ps1Icon icon={verified ? ShieldCheck : KeyRound} size="xs" />
                <span>
                  {verified
                    ? isZh
                      ? `${slotLabel} 已解锁同步`
                      : `${slotLabel} MOUNTED`
                    : isZh
                      ? `${slotLabel} 等待校验`
                      : `${slotLabel} LOCKED`}
                </span>
              </Ps1Badge>
            </div>
            <h1 className="ps1-display text-2xl font-bold sm:text-3xl">
              {isZh ? "记忆卡存档档案与主机配置" : "Memory Card Save Profile & Console Config"}
            </h1>
          </div>

          <Ps1Tabs<MemorySlotId>
            value={slot}
            onChange={handleSlotChange}
            options={[
              { value: "slot1", code: "MC1", label: isZh ? "记忆卡槽 1" : "SLOT 1" },
              { value: "slot2", code: "MC2", label: isZh ? "记忆卡槽 2" : "SLOT 2" },
            ]}
          />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Memory Card Save Profile Sign-In Form */}
          <div className="min-w-0 lg:col-span-6">
            <Ps1Window
              variant="panel"
              title={
                isZh
                  ? `MEMORY CARD ${slotLabel} · 存档身份校验`
                  : `MEMORY CARD ${slotLabel} · PROFILE AUTH`
              }
              badge={<Ps1Badge tone="cyan">{blockId || "MC1-****"}</Ps1Badge>}
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <p className="text-xs leading-relaxed text-[var(--ps1-ink-secondary)]">
                  {isZh
                    ? "输入远征公会邮箱、记忆卡存档块 ID（MC1-* 或 MC2-*）与至少 6 位口令以挂载云端/本地存档块。"
                    : "Enter your guild email, Memory Card block ID (MC1-* or MC2-*), and 6+ character passcode to mount your save profile."}
                </p>

                <Ps1Input
                  type="email"
                  label={isZh ? "远征档案邮箱 (GUILD EMAIL)" : "GUILD PROFILE EMAIL"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="kaelen.vance@solarius-guild.org"
                />

                <Ps1Input
                  label={isZh ? "记忆卡存档块 ID (MC1-* / MC2-*)" : "SAVE BLOCK ID (MC1-* / MC2-*)"}
                  value={blockId}
                  onChange={(e) => {
                    setBlockId(e.target.value);
                    if (errors.blockId) setErrors((prev) => ({ ...prev, blockId: undefined }));
                  }}
                  error={errors.blockId}
                  hint={
                    isZh
                      ? "格式示例：MC1-AETH-007（1 槽）或 MC2-SOLR-014（2 槽）"
                      : "Format example: MC1-AETH-007 (Slot 1) or MC2-SOLR-014 (Slot 2)"
                  }
                  mono
                />

                <Ps1Input
                  type="password"
                  label={isZh ? "存档口令 (PASSCODE · 至少 6 位)" : "SAVE PASSCODE (6+ CHARS)"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  error={errors.password}
                  placeholder="••••••"
                />

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Ps1Button type="submit" variant="cobalt" loading={submitting} activePointer>
                    <Ps1Icon icon={Save} size="xs" />
                    <span>
                      {submitting
                        ? isZh
                          ? "正在校验记忆卡..."
                          : "MOUNTING CARD..."
                        : isZh
                          ? "挂载存档档案"
                          : "MOUNT SAVE PROFILE"}
                    </span>
                  </Ps1Button>

                  <Ps1Button type="button" variant="outline" onClick={fillDemoCredentials}>
                    <Ps1Icon icon={Sparkles} size="xs" />
                    <span>{isZh ? "填入演示凭证" : "Fill Demo Credentials"}</span>
                  </Ps1Button>
                </div>

                {verified ? (
                  <div
                    role="status"
                    style={{
                      borderColor: "var(--ps1-hp)",
                      backgroundColor: "var(--ps1-hp-soft)",
                    }}
                    className="mt-4 flex items-start gap-2.5 rounded-[3px] border-2 p-3.5"
                  >
                    <Ps1Icon icon={Check} size="sm" className="mt-0.5 text-[var(--ps1-hp-text)]" />
                    <div className="min-w-0 text-xs">
                      <div className="ps1-mono font-bold text-[var(--ps1-hp-text)]">
                        {isZh
                          ? `★ ${slotLabel} 存档块 ${blockId.toUpperCase()} 校验成功`
                          : `★ ${slotLabel} BLOCK ${blockId.toUpperCase()} VERIFIED`}
                      </div>
                      <p className="mt-1 text-[var(--ps1-ink-secondary)]">
                        {isZh
                          ? `已绑定档案 ${email}，所有窗口渐变与战斗速度偏好将写入下一次水晶存档。`
                          : `Bound to ${email}. All window tint and battle pace preferences are synced for the next save crystal.`}
                      </p>
                    </div>
                  </div>
                ) : null}
              </form>
            </Ps1Window>
          </div>

          {/* Right Column: Live Save Block Preview + Console Config Preferences */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            {/* Live Cobalt Memory Card Save Block Preview */}
            <Ps1Window
              tint={windowTint}
              title={
                isZh
                  ? `LIVE SAVE BLOCK · ${slotLabel} 实时预览`
                  : `LIVE SAVE BLOCK · ${slotLabel} PREVIEW`
              }
              badge={
                <Ps1Badge tone="win">
                  <Ps1Icon icon={Disc} size="xs" />
                  <span>{freeBlocks} FREE</span>
                </Ps1Badge>
              }
              scanlines
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Ps1CrystalMark className="h-10 w-10 shrink-0" />
                    <div className="min-w-0">
                      <div className="ps1-display ps1-text-shadow truncate text-sm font-bold text-[var(--ps1-win-ink)]">
                        {isZh ? "以太水晶 VII · 星陨圣所" : "AETHER CRYSTAL VII · SANCTUM"}
                      </div>
                      <div className="ps1-mono truncate text-[11px] text-[var(--ps1-win-cyan)]">
                        {blockId.toUpperCase() || "MC1-AETH-007"} · PLAY 42:18:09 · 14,820 GIL
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Ps1OrbSocket element="fire" linked size="sm" />
                    <Ps1OrbSocket element="support" size="sm" />
                    <Ps1OrbSocket element="cure" size="sm" />
                  </div>
                </div>

                {/* 15-Block Memory Card Capacity Visualizer */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[10px]">
                    <span className="ps1-mono text-[var(--ps1-win-ink-muted)]">
                      {isZh ? "15 格记忆卡区块占用" : "15-BLOCK CARD ALLOCATION"}
                    </span>
                    <span className="ps1-mono font-semibold text-[var(--ps1-win-gold)]">
                      {usedBlocks} / 15 BLOCKS
                    </span>
                  </div>
                  <div
                    style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
                    className="grid gap-1"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 15 }).map((_, idx) => (
                      <span
                        key={idx}
                        style={{
                          backgroundColor:
                            idx < usedBlocks ? "var(--ps1-win-gold)" : "rgba(255, 255, 255, 0.14)",
                        }}
                        className="h-3 rounded-[1px] border border-black/40"
                      />
                    ))}
                  </div>
                </div>

                <Ps1AtbBar
                  label={isZh ? "当前配置预览 · ATB 节奏" : "ACTIVE CONFIG · ATB PACE"}
                  value={battleSpeed === "fast" ? 100 : battleSpeed === "normal" ? 68 : 36}
                  max={100}
                  tone="atb"
                  readout={`${battleSpeed.toUpperCase()} · ${textSpeed.toUpperCase()}`}
                  onCobalt
                  compact
                />
              </div>
            </Ps1Window>

            {/* Console Config Panel */}
            <Ps1Window
              variant="panel"
              title={isZh ? "CONFIG · 主机与界面偏好设定" : "CONFIG · CONSOLE PREFERENCES"}
              badge={
                <Ps1Badge tone="muted">
                  <Ps1Icon icon={SlidersHorizontal} size="xs" />
                  <span>{windowTint.toUpperCase()}</span>
                </Ps1Badge>
              }
            >
              <div className="space-y-5">
                <div>
                  <div className="ps1-mono mb-2 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--ps1-ink-muted)]">
                    {isZh ? "窗口渐变配色 (WINDOW GRADIENT TINT)" : "WINDOW GRADIENT TINT"}
                  </div>
                  <Ps1Tabs<Ps1WindowTint>
                    value={windowTint}
                    onChange={setWindowTint}
                    options={[
                      { value: "cobalt", label: isZh ? "经典钴蓝" : "COBALT" },
                      { value: "emerald", label: isZh ? "深林翠玉" : "EMERALD" },
                      { value: "crimson", label: isZh ? "猩红暗夜" : "CRIMSON" },
                    ]}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="ps1-mono mb-2 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--ps1-ink-muted)]">
                      {isZh ? "ATB 战斗速度" : "BATTLE SPEED"}
                    </div>
                    <Ps1Tabs<BattlePace>
                      value={battleSpeed}
                      onChange={setBattleSpeed}
                      options={[
                        { value: "slow", label: isZh ? "慢速" : "SLOW" },
                        { value: "normal", label: isZh ? "标准" : "NORM" },
                        { value: "fast", label: isZh ? "高速" : "FAST" },
                      ]}
                    />
                  </div>

                  <div>
                    <div className="ps1-mono mb-2 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--ps1-ink-muted)]">
                      {isZh ? "对话打字流速" : "TEXT SPEED"}
                    </div>
                    <Ps1Tabs<TextSpeedMode>
                      value={textSpeed}
                      onChange={setTextSpeed}
                      options={[
                        { value: "classic", label: isZh ? "经典" : "CLASSIC" },
                        { value: "normal", label: isZh ? "中速" : "NORM" },
                        { value: "instant", label: isZh ? "瞬显" : "MAX" },
                      ]}
                    />
                  </div>
                </div>

                <div style={{ borderColor: "var(--ps1-rule)" }} className="space-y-3 border-t pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ps1-ink)]">
                        <Ps1Icon icon={Volume2} size="xs" className="text-[var(--ps1-accent)]" />
                        <span>{isZh ? "白手套光标确认音效" : "Gloved Pointer Confirm Chime"}</span>
                      </div>
                      <p className="text-[11px] text-[var(--ps1-ink-muted)]">
                        {isZh
                          ? "十字键移动与菜单确认时播放清脆 32 位提示音。"
                          : "Play crisp 32-bit cursor ticks on D-pad selection."}
                      </p>
                    </div>
                    <Ps1Toggle
                      checked={cursorSound}
                      onChange={setCursorSound}
                      ariaLabel={isZh ? "切换光标确认音效" : "Toggle cursor confirm chime"}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--ps1-ink)]">
                        {isZh
                          ? "子菜单开启时暂停 ATB (WAIT 模式)"
                          : "Pause ATB in Sub-Menus (WAIT Mode)"}
                      </div>
                      <p className="text-[11px] text-[var(--ps1-ink-muted)]">
                        {isZh
                          ? "浏览魔法或道具清单时冻结敌方行动条。"
                          : "Freeze enemy ATB charge while browsing Magic or Item lists."}
                      </p>
                    </div>
                    <Ps1Toggle
                      checked={atbWaitMode}
                      onChange={setAtbWaitMode}
                      ariaLabel={isZh ? "切换 WAIT 战斗模式" : "Toggle ATB wait mode"}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--ps1-ink)]">
                        {isZh ? "经过水晶点自动写入记忆卡" : "Auto-Save at Crystal Points"}
                      </div>
                      <p className="text-[11px] text-[var(--ps1-ink-muted)]">
                        {isZh
                          ? "触碰区域蓝晶时自动备份当前编队与晶球配置。"
                          : "Automatically archive party and orb loadout at save crystals."}
                      </p>
                    </div>
                    <Ps1Toggle
                      checked={autoSaveCrystal}
                      onChange={setAutoSaveCrystal}
                      ariaLabel={isZh ? "切换水晶自动存档" : "Toggle crystal auto-save"}
                    />
                  </div>
                </div>
              </div>
            </Ps1Window>
          </div>
        </div>
      </div>
    </div>
  );
}
