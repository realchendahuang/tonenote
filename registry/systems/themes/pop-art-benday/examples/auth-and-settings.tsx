import { CheckCircle2, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  BdyBadge,
  BdyButton,
  BdyGalleryFrame,
  BdyGalleryMark,
  BdyIcon,
  BdyInput,
  BdyRegistrationBar,
  BdySwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function PopArtBendayAuthSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";
  const [passCode, setPassCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<{
    passCode?: string;
    email?: string;
    passkey?: string;
  }>({});
  const [checkedIn, setCheckedIn] = React.useState(false);

  const [wallBenDay, setWallBenDay] = React.useState(true);
  const [offsetShadows, setOffsetShadows] = React.useState(true);
  const [registrationMarks, setRegistrationMarks] = React.useState(true);
  const [highImpactCanary, setHighImpactCanary] = React.useState(true);
  const [screenFlavor, setScreenFlavor] = React.useState<"cobalt" | "vermilion" | "canary">(
    "cobalt"
  );

  const fillDemo = () => {
    setPassCode("MSG64-42");
    setEmail("collector@mercer-pop.gallery");
    setPasskey("BenDay-Serigraph-1964");
    setErrors({});
    setCheckedIn(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { passCode?: string; email?: string; passkey?: string } = {};
    if (!/^MSG64-\d{2}$/i.test(passCode.trim())) {
      next.passCode = isZh
        ? "藏家通行编号须符合 MSG64-42 格式。"
        : "Collector pass code must match the MSG64-42 format.";
    }
    if (!email.includes("@") || !email.includes(".")) {
      next.email = isZh
        ? "请输入有效的画廊预展注册邮箱。"
        : "Enter a valid gallery collector email address.";
    }
    if (passkey.trim().length < 8) {
      next.passkey = isZh
        ? "印坊访问密钥不得少于 8 位字符。"
        : "Print room passkey must be at least 8 characters.";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setCheckedIn(true);
    }
  };

  return (
    <div
      className={`bdy-root min-h-full w-full overflow-x-hidden ${wallBenDay ? "bdy-benday-ink" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Collector Preview Pass Authentication */}
          <BdyGalleryFrame
            edition="COLLECTOR PREVIEW PASS"
            screen="MSG-64 CHECK-IN"
            title={isZh ? "默瑟画廊藏家预展通行核验" : "Mercer Gallery Collector Check-In"}
            band={highImpactCanary ? "canary" : "white"}
            className="lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--bdy-border-strong)] pb-4">
              <div className="flex items-center gap-3">
                <BdyGalleryMark className="h-9 w-9 shrink-0" />
                <div className="min-w-0">
                  <div className="bdy-mono text-[10px] font-bold text-[var(--bdy-cobalt-text)] uppercase">
                    PRINT ROOM ACCESS
                  </div>
                  <div className="text-xs font-medium text-[var(--bdy-ink-secondary)]">
                    {isZh
                      ? "凭藏家预展码检视艺术家试印版（AP）并预约版次。"
                      : "Inspect Artist Proofs (AP) and reserve numbered 1964 silkscreen editions."}
                  </div>
                </div>
              </div>
              <BdyButton variant="gallery" size="sm" onClick={fillDemo}>
                <BdyIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "填入示范凭证" : "Fill Demo Pass"}</span>
              </BdyButton>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <BdyInput
                label={isZh ? "藏家预展编号" : "Collector Pass Serial"}
                prefix="MSG"
                placeholder="MSG64-42"
                value={passCode}
                onChange={(e) => {
                  setPassCode(e.target.value);
                  setCheckedIn(false);
                }}
                error={errors.passCode}
                hint={isZh ? "格式：MSG64-两位藏家席号" : "Format: MSG64-NN"}
              />
              <BdyInput
                label={isZh ? "画廊登记邮箱" : "Registered Collector Email"}
                type="email"
                prefix="MAIL"
                placeholder="collector@mercer-pop.gallery"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setCheckedIn(false);
                }}
                error={errors.email}
              />
              <BdyInput
                label={isZh ? "印坊访问密钥" : "Print Room Passkey"}
                type="password"
                prefix="KEY"
                placeholder="••••••••••••"
                value={passkey}
                onChange={(e) => {
                  setPasskey(e.target.value);
                  setCheckedIn(false);
                }}
                error={errors.passkey}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <BdyButton type="submit" variant="cobalt">
                  <BdyIcon icon={ShieldCheck} size="sm" />
                  <span>{isZh ? "核验藏家通行证" : "Verify Collector Pass"}</span>
                </BdyButton>
                <BdyButton
                  variant="vermilion"
                  onClick={() => {
                    setPassCode("BAD-CODE");
                    setEmail("invalid");
                    setPasskey("123");
                    setCheckedIn(false);
                  }}
                >
                  {isZh ? "触发朱红告警" : "Test Vermilion Alert"}
                </BdyButton>
              </div>

              {checkedIn && (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--bdy-kelly-soft)",
                    borderColor: "var(--bdy-kelly)",
                  }}
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 border-2 p-3.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <BdyIcon
                      icon={CheckCircle2}
                      size="md"
                      className="text-[var(--bdy-kelly-text)]"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-[var(--bdy-kelly-text)] uppercase">
                        {isZh ? "藏家通行证核验成功" : "Collector Pass Verified"}
                      </div>
                      <div className="bdy-mono text-[10.5px] font-semibold text-[var(--bdy-ink)]">
                        {passCode.toUpperCase()} · {screenFlavor.toUpperCase()} SCREEN
                      </div>
                    </div>
                  </div>
                  <BdyBadge tone="kelly">VIP PREVIEW</BdyBadge>
                </div>
              )}
            </form>
          </BdyGalleryFrame>

          {/* Gallery Wall & Ben-Day Print Preferences */}
          <BdyGalleryFrame
            edition="PRINT ROOM PREFERENCES"
            screen="HALFTONE CALIBRATION"
            title={isZh ? "本戴网屏与画廊视觉设定" : "Ben-Day Screen & Gallery Preferences"}
            band="surface"
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--bdy-ink)] uppercase">
                  <BdyIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "首选丝网主色域" : "Preferred Primary Screen Channel"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "cobalt", zh: "主钴蓝 #144BB8", en: "Cobalt", v: "cobalt" as const },
                      {
                        id: "vermilion",
                        zh: "波普朱红 #C81D1D",
                        en: "Vermilion",
                        v: "vermilion" as const,
                      },
                      {
                        id: "canary",
                        zh: "金丝雀黄 #F6C90E",
                        en: "Canary #F6C90E",
                        v: "canary" as const,
                      },
                    ] as const
                  ).map((ch) => (
                    <BdyButton
                      key={ch.id}
                      size="sm"
                      variant={screenFlavor === ch.id ? ch.v : "gallery"}
                      onClick={() => setScreenFlavor(ch.id)}
                    >
                      {isZh ? ch.zh : ch.en}
                    </BdyButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t-2 border-[var(--bdy-border-strong)] pt-4">
                <BdySwitch
                  checked={wallBenDay}
                  onChange={setWallBenDay}
                  label={isZh ? "展墙背景叠加本戴网点" : "Overlay Ben-Day Dots on Gallery Wall"}
                  description={
                    isZh
                      ? "使用纯 CSS 45° 错排径向点阵呈现 1960 年代丝网纸面呼吸感。"
                      : "Adds pure-CSS 45-degree staggered radial dots across exhibition rooms."
                  }
                />
                <BdySwitch
                  checked={offsetShadows}
                  onChange={setOffsetShadows}
                  label={isZh ? "启用 3px 墨框硬偏移投影" : "Enable Hard Offset Halftone Shadows"}
                  description={
                    isZh
                      ? "在画廊标牌与精选展板后方保持零模糊几何位移投影。"
                      : "Preserves crisp zero-blur graphic offset shadows behind gallery frames."
                  }
                />
                <BdySwitch
                  checked={highImpactCanary}
                  onChange={setHighImpactCanary}
                  label={isZh ? "金丝雀黄印度墨标题横幅" : "Canary Yellow Overprint Slabs"}
                  description={
                    isZh
                      ? "锁定 #F6C90E 金丝雀黄底叠印 #111111 浓印度墨，还原 1964 丝网标牌冲击力。"
                      : "Locks #F6C90E Canary Yellow slabs strictly to #111111 India ink overprint."
                  }
                />
                <BdySwitch
                  checked={registrationMarks}
                  onChange={setRegistrationMarks}
                  label={isZh ? "显示四色套印对位十字条" : "Display 4-Screen Registration Bar"}
                  description={
                    isZh
                      ? "在展厅页脚显示钴蓝/朱红/金丝雀黄/品红套色对位靶标。"
                      : "Shows primary 4-color ink proof swatches and crosshair targets."
                  }
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--bdy-bg-elevated)",
                  borderColor: "var(--bdy-border-strong)",
                  boxShadow: offsetShadows ? "var(--bdy-shadow-cobalt)" : "none",
                }}
                className={`border-[3px] p-3.5 ${
                  screenFlavor === "cobalt"
                    ? "bdy-benday-cobalt"
                    : screenFlavor === "vermilion"
                      ? "bdy-benday-vermilion"
                      : "bdy-benday-canary"
                }`}
              >
                <div
                  style={{
                    backgroundColor: "var(--bdy-bg-elevated)",
                    borderColor: "var(--bdy-border-strong)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border-2 p-2.5"
                >
                  <div className="min-w-0">
                    <div className="bdy-mono text-[10px] font-bold text-[var(--bdy-ink-muted)] uppercase">
                      LIVE BEN-DAY SWATCH
                    </div>
                    <div className="bdy-display text-sm font-black text-[var(--bdy-ink)] uppercase">
                      {screenFlavor.toUpperCase()} · {offsetShadows ? "OFFSET SHADOW" : "FLAT WALL"}
                    </div>
                  </div>
                  <BdyBadge tone={screenFlavor}>45° SCREEN</BdyBadge>
                </div>
              </div>

              {registrationMarks && (
                <BdyRegistrationBar
                  edition="CALIBRATED · 1964"
                  pitchLabel={`CHANNEL: ${screenFlavor.toUpperCase()}`}
                />
              )}
            </div>
          </BdyGalleryFrame>
        </div>
      </div>
    </div>
  );
}
