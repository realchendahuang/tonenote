import * as React from "react";
import {
  Check,
  HardDrive,
  Plus,
  Sliders,
  Trash2,
  Volume2,
} from "lucide-react";
import {
  PxlBadge,
  PxlButton,
  PxlCartridgeBar,
  PxlCursor,
  PxlFrame,
  PxlHeartRow,
  PxlInput,
  PxlSegmentBar,
  PxlShell,
  PxlSprite,
  type PxlCartridge,
  type PxlLocale,
  type PxlSpriteKind,
} from "../primitives";

interface SaveSlot {
  id: string;
  slotCode: string;
  empty: boolean;
  heroName: string;
  level: number;
  hearts: number;
  playtime: string;
  zoneZh: string;
  zoneEn: string;
  sprite: PxlSpriteKind;
}

export default function PixelArcadeSaveSettingsExample({
  locale = "zh",
}: {
  locale?: PxlLocale;
}) {
  const isZh = locale === "zh";
  const [cartridge, setCartridge] = React.useState<PxlCartridge>("auto");
  const [dotGrid, setDotGrid] = React.useState(true);

  const [slots, setSlots] = React.useState<SaveSlot[]>([
    {
      id: "file-a",
      slotCode: "FILE A",
      empty: false,
      heroName: "KAI",
      level: 24,
      hearts: 9,
      playtime: "14:28",
      zoneZh: "北塔星图室",
      zoneEn: "NORTH SPIRE",
      sprite: "hero",
    },
    {
      id: "file-b",
      slotCode: "FILE B",
      empty: false,
      heroName: "MNA",
      level: 9,
      hearts: 6,
      playtime: "03:12",
      zoneZh: "翡翠苔原镇",
      zoneEn: "MOSS VILLAGE",
      sprite: "sage",
    },
    {
      id: "file-c",
      slotCode: "FILE C",
      empty: true,
      heroName: "",
      level: 1,
      hearts: 6,
      playtime: "00:00",
      zoneZh: "空白存档槽",
      zoneEn: "EMPTY SRAM SLOT",
      sprite: "cartridge",
    },
  ]);

  const [selectedSlotId, setSelectedSlotId] = React.useState("file-c");
  const [newHeroName, setNewHeroName] = React.useState("");
  const [heroPin, setHeroPin] = React.useState("");
  const [formErrors, setFormErrors] = React.useState<{ hero?: string; pin?: string }>({});
  const [savingSram, setSavingSram] = React.useState(false);
  const [slotNotice, setSlotNotice] = React.useState("");

  // 4-Channel 8-Bit Sound Chip Mixer
  const [channels, setChannels] = React.useState({
    pulse1: 80,
    pulse2: 70,
    triangle: 90,
    noise: 50,
  });
  const [textSpeed, setTextSpeed] = React.useState<"slow" | "mid" | "turbo">(
    "mid"
  );

  const selectedSlot =
    slots.find((s) => s.id === selectedSlotId) ?? slots[0];

  const handleCreateHero = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newHeroName.trim().toUpperCase();
    const cleanPin = heroPin.trim();
    const nextErr: { hero?: string; pin?: string } = {};

    if (!/^[A-Z0-9]{2,6}$/.test(clean)) {
      nextErr.hero = isZh
        ? "勇者代号须为 2-6 位英文字母或数字（如 REX）。"
        : "HERO TAG MUST BE 2-6 LETTERS OR DIGITS (E.G. REX).";
    }
    if (!/^[0-9]{4}$/.test(cleanPin)) {
      nextErr.pin = isZh
        ? "存档保护口令须为 4 位数字（如 1989）。"
        : "SAVE LOCK PIN MUST BE EXACTLY 4 DIGITS (E.G. 1989).";
    }
    if (Object.keys(nextErr).length > 0) {
      setFormErrors(nextErr);
      setSlotNotice("");
      return;
    }

    setFormErrors({});
    setSavingSram(true);
    window.setTimeout(() => {
      setSlots((prev) =>
        prev.map((s) =>
          s.id === selectedSlot.id
            ? {
                ...s,
                empty: false,
                heroName: clean,
                level: 1,
                hearts: 6,
                playtime: "00:01",
                zoneZh: "起始像素港",
                zoneEn: "PIXEL HARBOR",
                sprite: "hero",
              }
            : s
        )
      );
      setSavingSram(false);
      setSlotNotice(
        isZh
          ? `已写入 ${selectedSlot.slotCode}：勇者 ${clean} 存档创建成功！`
          : `WROTE ${selectedSlot.slotCode}: HERO ${clean} SAVED TO SRAM!`
      );
    }, 320);
  };

  const handleEraseSlot = (slot: SaveSlot) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.id === slot.id
          ? {
              ...s,
              empty: true,
              heroName: "",
              level: 1,
              hearts: 6,
              playtime: "00:00",
              zoneZh: "空白存档槽",
              zoneEn: "EMPTY SRAM SLOT",
              sprite: "cartridge",
            }
          : s
      )
    );
    setSlotNotice(
      isZh
        ? `${slot.slotCode} 存档数据已清空。`
        : `${slot.slotCode} SRAM DATA CLEARED.`
    );
  };

  const adjustChannel = (key: keyof typeof channels, delta: number) => {
    setChannels((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(100, prev[key] + delta)),
    }));
  };

  return (
    <PxlShell cartridge={cartridge} dotGrid={dotGrid}>
      <PxlCartridgeBar
        cartridge={cartridge}
        onCartridgeChange={setCartridge}
        dotGrid={dotGrid}
        onDotGridToggle={() => setDotGrid((v) => !v)}
        locale={locale}
        romTitle={
          isZh
            ? "SRAM & CONFIG // 卡带存档槽与芯片音效设置"
            : "SRAM & CONFIG // SAVE SLOTS & CHIPTUNE SETTINGS"
        }
      />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column (6 cols): 3-Slot Cartridge SRAM Save Manager */}
          <PxlFrame
            variant="dialog"
            title={isZh ? "卡带 SRAM 存档槽管理" : "CARTRIDGE SRAM SAVE SLOTS"}
            rightSlot={
              <PxlBadge tone="green">
                <HardDrive size={12} strokeWidth={2} />
                <span>BATTERY OK</span>
              </PxlBadge>
            }
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="space-y-2.5">
                {slots.map((slot) => {
                  const active = slot.id === selectedSlot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => {
                        setSelectedSlotId(slot.id);
                        setSlotNotice("");
                      }}
                      style={{
                        backgroundColor: active
                          ? "var(--pxl-surface-alt)"
                          : "var(--pxl-bg)",
                        borderColor: active
                          ? "var(--pxl-gold)"
                          : "var(--pxl-border-muted)",
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 border-2 p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pxl-gold)]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <PxlCursor active={active} />
                        <PxlSprite kind={slot.sprite} size={28} />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="pxl-ui text-xs font-bold uppercase text-[var(--pxl-gold-text)]">
                              {slot.slotCode}
                            </span>
                            <span className="pxl-display text-[11px] font-bold uppercase text-[var(--pxl-ink)]">
                              {slot.empty
                                ? isZh
                                  ? "— 空白 —"
                                  : "— EMPTY —"
                                : `${slot.heroName} LV.${slot.level}`}
                            </span>
                          </div>
                          <div className="mt-1 text-[11px] text-[var(--pxl-ink-secondary)]">
                            {isZh ? slot.zoneZh : slot.zoneEn} · {slot.playtime}
                          </div>
                        </div>
                      </div>

                      {!slot.empty ? (
                        <div className="hidden shrink-0 sm:block">
                          <PxlHeartRow current={slot.hearts} max={10} size={14} />
                        </div>
                      ) : (
                        <PxlBadge tone="neutral">NEW</PxlBadge>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action Panel for Selected Save Slot */}
              <div
                style={{
                  backgroundColor: "var(--pxl-bg)",
                  borderColor: "var(--pxl-border)",
                }}
                className="space-y-3 border-2 p-3.5"
              >
                {selectedSlot.empty ? (
                  <form onSubmit={handleCreateHero} noValidate className="space-y-3">
                    <PxlInput
                      id="pxl-hero-name"
                      type="text"
                      maxLength={6}
                      label={
                        isZh
                          ? `在 ${selectedSlot.slotCode} 新建勇者代号 (2-6 位字母/数字):`
                          : `NEW HERO TAG FOR ${selectedSlot.slotCode} (2-6 CHARS):`
                      }
                      value={newHeroName}
                      placeholder="REX"
                      onChange={(e) => {
                        setNewHeroName(e.target.value.toUpperCase());
                        if (formErrors.hero) setFormErrors((p) => ({ ...p, hero: undefined }));
                      }}
                      error={formErrors.hero}
                    />
                    <PxlInput
                      id="pxl-hero-pin"
                      type="password"
                      maxLength={4}
                      label={
                        isZh
                          ? "SRAM 存档保护 4 位数字口令:"
                          : "4-DIGIT SRAM PROTECT PIN:"
                      }
                      value={heroPin}
                      placeholder="1989"
                      onChange={(e) => {
                        setHeroPin(e.target.value);
                        if (formErrors.pin) setFormErrors((p) => ({ ...p, pin: undefined }));
                      }}
                      error={formErrors.pin}
                    />
                    {(formErrors.hero || formErrors.pin) ? (
                      <p
                        role="alert"
                        className="pxl-ui border-2 border-[var(--pxl-red)] bg-[var(--pxl-red-soft)] px-2.5 py-1 text-[11px] font-bold uppercase text-[var(--pxl-red-text)]"
                      >
                        ! {isZh ? "写入拒绝：请检查勇者代号与 4 位口令。" : "SRAM WRITE REJECTED: CHECK HERO TAG & 4-DIGIT PIN."}
                      </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <PxlButton type="submit" size="sm" variant="green" loading={savingSram}>
                        {!savingSram ? <Plus size={12} strokeWidth={2} /> : null}
                        <span>
                          {savingSram
                            ? isZh
                              ? "写入 SRAM..."
                              : "SAVING..."
                            : isZh
                              ? "写入存档"
                              : "CREATE FILE"}
                        </span>
                      </PxlButton>
                      <PxlButton
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setNewHeroName("REX");
                          setHeroPin("1989");
                          setFormErrors({});
                        }}
                      >
                        <span>{isZh ? "填入演示代号" : "FILL DEMO"}</span>
                      </PxlButton>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <PxlButton
                      size="sm"
                      variant="gold"
                      onClick={() =>
                        setSlotNotice(
                          isZh
                            ? `已载入 ${selectedSlot.slotCode}（${selectedSlot.heroName} · LV.${selectedSlot.level}）！`
                            : `LOADED ${selectedSlot.slotCode} (${selectedSlot.heroName} · LV.${selectedSlot.level})!`
                        )
                      }
                    >
                      <Check size={12} strokeWidth={2} />
                      <span>{isZh ? "读取存档" : "LOAD SAVE"}</span>
                    </PxlButton>
                    <PxlButton
                      size="sm"
                      variant="red"
                      onClick={() => handleEraseSlot(selectedSlot)}
                    >
                      <Trash2 size={12} strokeWidth={2} />
                      <span>{isZh ? "抹除存档" : "ERASE"}</span>
                    </PxlButton>
                  </div>
                )}

                {slotNotice ? (
                  <p className="pxl-ui text-[11px] font-bold uppercase text-[var(--pxl-green-text)]">
                    ▶ {slotNotice}
                  </p>
                ) : null}
              </div>
            </div>
          </PxlFrame>

          {/* Right Column (6 cols): Cartridge Display + 4-Channel Chiptune Audio */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <PxlFrame
              title={isZh ? "芯片四声道混音台" : "8-BIT APU SOUND MIXER"}
              rightSlot={
                <PxlBadge tone="blue">
                  <Volume2 size={12} strokeWidth={2} />
                  <span>4-CH APU</span>
                </PxlBadge>
              }
            >
              <div className="space-y-3.5">
                {(
                  [
                    { key: "pulse1", label: "PULSE 1 (LEAD)", tone: "red" },
                    { key: "pulse2", label: "PULSE 2 (CHORD)", tone: "gold" },
                    { key: "triangle", label: "TRIANGLE (BASS)", tone: "blue" },
                    { key: "noise", label: "NOISE (SFX)", tone: "green" },
                  ] as const
                ).map((ch) => (
                  <div key={ch.key} className="flex items-end gap-2">
                    <div className="min-w-0 flex-1">
                      <PxlSegmentBar
                        label={ch.label}
                        value={channels[ch.key]}
                        max={100}
                        segments={10}
                        tone={ch.tone}
                      />
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <PxlButton
                        size="sm"
                        variant="outline"
                        onClick={() => adjustChannel(ch.key, -10)}
                        aria-label={`${ch.label} down`}
                      >
                        -
                      </PxlButton>
                      <PxlButton
                        size="sm"
                        variant="outline"
                        onClick={() => adjustChannel(ch.key, 10)}
                        aria-label={`${ch.label} up`}
                      >
                        +
                      </PxlButton>
                    </div>
                  </div>
                ))}
              </div>
            </PxlFrame>

            <PxlFrame
              title={isZh ? "卡带显示与文字速度" : "CARTRIDGE DISPLAY & TEXT SPEED"}
              rightSlot={
                <PxlBadge tone="neutral">
                  <Sliders size={12} strokeWidth={2} />
                  <span>CONFIG</span>
                </PxlBadge>
              }
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="pxl-ui text-[11px] font-bold uppercase text-[var(--pxl-ink-secondary)]">
                    {isZh ? "切换卡带硬件色板:" : "CARTRIDGE PALETTE:"}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {(
                      [
                        { id: "auto", label: isZh ? "自动" : "AUTO" },
                        { id: "nes", label: "NES" },
                        { id: "dmg", label: "DMG-01" },
                        { id: "manual", label: isZh ? "说明书" : "MANUAL" },
                      ] as const
                    ).map((m) => (
                      <PxlButton
                        key={m.id}
                        size="sm"
                        variant={cartridge === m.id ? "gold" : "outline"}
                        onClick={() => setCartridge(m.id)}
                        className="min-w-0 w-[calc(100%-6px)]"
                      >
                        {m.label}
                      </PxlButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="pxl-ui text-[11px] font-bold uppercase text-[var(--pxl-ink-secondary)]">
                    {isZh ? "RPG 对话打字速度:" : "DIALOGUE TEXT SPEED:"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "slow", label: isZh ? "慢速" : "SLOW" },
                        { id: "mid", label: isZh ? "标准" : "NORMAL" },
                        { id: "turbo", label: isZh ? "极速" : "TURBO" },
                      ] as const
                    ).map((sp) => (
                      <PxlButton
                        key={sp.id}
                        size="sm"
                        variant={textSpeed === sp.id ? "green" : "outline"}
                        onClick={() => setTextSpeed(sp.id)}
                        className="min-w-0 w-[calc(100%-6px)]"
                      >
                        {sp.label}
                      </PxlButton>
                    ))}
                  </div>
                </div>
              </div>
            </PxlFrame>
          </div>
        </div>
      </div>
    </PxlShell>
  );
}
