import { Check, KeyRound, Printer, Scissors, ShieldAlert, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  ZneBadge,
  ZneButton,
  ZneIcon,
  ZneInput,
  ZneRansomStrip,
  ZneSafetyPinMark,
  ZneTapedCard,
  ZneToggle,
  type ZneLocale,
} from "../primitives";

export default function PunkZineAuthAndSettings({ locale = "zh" }: { locale?: ZneLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("vera@staticzine.diy");
  const [passCode, setPassCode] = React.useState("ZNE-009");
  const [secretWord, setSecretWord] = React.useState("");
  const [errors, setErrors] = React.useState<{
    email?: string;
    passCode?: string;
    secretWord?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [checkedIn, setCheckedIn] = React.useState(false);

  const [stock, setStock] = React.useState<"newsprint" | "acid">("newsprint");
  const [tonerBoost, setTonerBoost] = React.useState(true);
  const [cutMarks, setCutMarks] = React.useState(true);
  const [stapleSpine, setStapleSpine] = React.useState(true);
  const [savedBanner, setSavedBanner] = React.useState(false);

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; passCode?: string; secretWord?: string } = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isZh
        ? "请输入有效的社团联络邮箱！"
        : "Drop a valid collective email address!";
    }
    if (!/^ZNE-\d{3}$/i.test(passCode.trim())) {
      nextErrors.passCode = isZh
        ? "影印社通行证编码格式必须为 ZNE-009！"
        : "Press pass ID must match ZNE-009 format!";
    }
    if (secretWord.length < 8) {
      nextErrors.secretWord = isZh
        ? "地下室暗号至少需要 8 位字符！"
        : "Basement secret phrase needs at least 8 characters!";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setCheckedIn(true);
    }, 600);
  };

  const handleSaveCopier = () => {
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 1800);
  };

  return (
    <div className="zne-root zne-xerox-grain min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <header
          style={{ borderColor: "var(--zne-rule)" }}
          className="flex flex-col gap-4 border-b-4 pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2.5">
              <ZneSafetyPinMark className="h-7 w-7" />
              <ZneRansomStrip tone="acid" tilt="right" className="text-[11px]">
                {isZh ? "噪点影印社 · 记者通行证" : "STATIC // PRESS PASS & COPIER DESK"}
              </ZneRansomStrip>
            </div>
            <h1 className="zne-display text-3xl leading-tight uppercase sm:text-4xl">
              {isZh ? "成员核验与复印台硬核设定" : "PRESS PASS CHECK-IN & COPIER SPECS"}
            </h1>
          </div>

          <ZneBadge tone={checkedIn ? "acid" : "magenta"}>
            <ZneIcon icon={checkedIn ? Check : ShieldAlert} size="xs" />
            <span>
              {checkedIn
                ? isZh
                  ? "已放行 // ALL ACCESS"
                  : "STAMPED // ALL ACCESS"
                : isZh
                  ? "未盖章 // 待核验"
                  : "UNSTAMPED // CHECK IN"}
            </span>
          </ZneBadge>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Press Pass Form + Live Badge */}
          <ZneTapedCard tapePosition="corners" className="space-y-6 lg:col-span-6">
            <div className="space-y-1">
              <div className="zne-mono flex items-center gap-1.5 text-xs font-bold text-[var(--zne-magenta-text)] uppercase">
                <ZneIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "影印室门禁核验" : "BASEMENT PRESS CHECK-IN"}</span>
              </div>
              <h2 className="zne-display text-2xl uppercase">
                {isZh ? "刷卡进入夜间拼版间" : "UNLOCK NIGHT COPY ROOM"}
              </h2>
            </div>

            {checkedIn ? (
              <div
                style={{
                  backgroundColor: "var(--zne-acid)",
                  color: "var(--zne-on-acid)",
                  borderColor: "var(--zne-rule)",
                }}
                className="space-y-3 border-2 p-4"
              >
                <div className="zne-display flex items-center gap-2 text-lg uppercase">
                  <ZneIcon icon={Check} size="sm" />
                  <span>{isZh ? "通行证已盖章生效！" : "PRESS PASS STAMPED!"}</span>
                </div>
                <p className="zne-mono text-xs font-bold">
                  {isZh
                    ? `成员 ${email}（${passCode.toUpperCase()}）已接入 2 号高速碳粉复印机。`
                    : `${email} (${passCode.toUpperCase()}) cleared for Copy Bay #2 & distro mailroom.`}
                </p>
                <ZneButton
                  variant="cutout"
                  size="sm"
                  onClick={() => {
                    setCheckedIn(false);
                    setSecretWord("");
                  }}
                >
                  {isZh ? "注销当前通行证" : "REVOKE PASS"}
                </ZneButton>
              </div>
            ) : (
              <form onSubmit={handleCheckIn} noValidate className="space-y-4">
                <ZneInput
                  label={isZh ? "社团联络邮箱" : "COLLECTIVE EMAIL"}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="zine@static.diy"
                />
                <ZneInput
                  label={isZh ? "记者证编号（ZNE-###）" : "PRESS PASS ID (ZNE-###)"}
                  value={passCode}
                  onChange={(e) => {
                    setPassCode(e.target.value);
                    if (errors.passCode) setErrors((p) => ({ ...p, passCode: undefined }));
                  }}
                  error={errors.passCode}
                  hint={
                    isZh
                      ? "手盖于封底内页（如 ZNE-009）"
                      : "Rubber-stamped on inside back cover (e.g. ZNE-009)"
                  }
                />
                <ZneInput
                  label={isZh ? "地下室暗号" : "BASEMENT SECRET PHRASE"}
                  type="password"
                  value={secretWord}
                  onChange={(e) => {
                    setSecretWord(e.target.value);
                    if (errors.secretWord) setErrors((p) => ({ ...p, secretWord: undefined }));
                  }}
                  error={errors.secretWord}
                  placeholder={isZh ? "至少 8 位字符" : "At least 8 characters"}
                />
                <ZneButton type="submit" variant="magenta" loading={submitting} className="w-full">
                  <span>
                    {submitting
                      ? isZh
                        ? "正在盖章核验..."
                        : "STAMPING PASS..."
                      : isZh
                        ? "核验并盖章放行"
                        : "STAMP & ENTER"}
                  </span>
                </ZneButton>
              </form>
            )}

            {/* Live Taped Press Pass Badge Preview */}
            <div
              style={{ backgroundColor: "var(--zne-bg-surface)" }}
              className="zne-coupon space-y-2.5 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="zne-mono bg-[var(--zne-bg-cutout)] px-2 py-0.5 text-[10px] font-bold text-[var(--zne-on-cutout)] uppercase">
                  PRESS PASS // STATIC
                </span>
                <span className="zne-mono text-xs font-bold text-[var(--zne-magenta-text)]">
                  {passCode.trim().toUpperCase() || "ZNE-009"}
                </span>
              </div>
              <div className="zne-display truncate text-xl uppercase">
                {email.trim() || "VERA@STATICZINE.DIY"}
              </div>
              <div className="flex flex-wrap gap-2">
                <ZneBadge tone="acid">
                  {stock === "newsprint" ? "80GSM NEWSPRINT" : "ACID FLYER STOCK"}
                </ZneBadge>
                <ZneBadge tone="paper">{tonerBoost ? "2× TONER" : "1× RAW"}</ZneBadge>
              </div>
            </div>
          </ZneTapedCard>

          {/* Right: Photocopier Bench Settings */}
          <ZneTapedCard tapePosition="top" className="space-y-6 lg:col-span-6">
            <div className="space-y-1">
              <div className="zne-mono flex items-center gap-1.5 text-xs font-bold text-[var(--zne-magenta-text)] uppercase">
                <ZneIcon icon={Sliders} size="xs" />
                <span>{isZh ? "复印机硬件参数" : "COPIER HARDWARE RIG"}</span>
              </div>
              <h2 className="zne-display text-2xl uppercase">
                {isZh ? "纸张、碳粉密度与剪裁装订" : "PAPER STOCK, TONER & BINDING"}
              </h2>
            </div>

            <div className="space-y-2.5">
              <div className="zne-mono text-xs font-bold uppercase">
                {isZh ? "默认纸盒耗材" : "DEFAULT PAPER TRAY"}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(
                  [
                    {
                      id: "newsprint",
                      title: isZh ? "再生新闻纸 (#EFEAE0)" : "Recycled Newsprint",
                      desc: isZh
                        ? "粗粝微黄吸墨，最还原地下志书手感"
                        : "Raw fibrous stock for authentic zines",
                    },
                    {
                      id: "acid",
                      title: isZh ? "荧光酸黄传单纸" : "Acid Yellow Flyer",
                      desc: isZh
                        ? "高反差夜场墙面贴纸与门券专用"
                        : "High-visibility stock for street poles",
                    },
                  ] as const
                ).map((item) => {
                  const selected = stock === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStock(item.id)}
                      style={{
                        backgroundColor: selected ? "var(--zne-acid)" : "var(--zne-bg-surface)",
                        color: selected ? "var(--zne-on-acid)" : "var(--zne-ink)",
                        borderColor: "var(--zne-rule)",
                      }}
                      className="zne-transition min-w-0 border-2 p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)]"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase">
                        <span>{item.title}</span>
                        {selected ? <ZneIcon icon={Check} size="xs" /> : null}
                      </div>
                      <p className="mt-1 text-[11px] opacity-85">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y-2 divide-dashed divide-[var(--zne-rule)] border-y-2 border-[var(--zne-rule)]">
              <ZneToggle
                checked={tonerBoost}
                onChange={setTonerBoost}
                label={isZh ? "重碳粉过曝对比" : "OVERDRIVE TONER CONTRAST"}
                description={
                  isZh
                    ? "把灰阶照片压成高对比网点剪影，保留复印颗粒噪点。"
                    : "Crush midtones into stark black-and-paper halftone grain."
                }
              />
              <ZneToggle
                checked={cutMarks}
                onChange={setCutMarks}
                label={isZh ? "保留虚线剪刀裁切框" : "PRINT SCISSOR CUT LINES"}
                description={
                  isZh
                    ? "在每页底角自动附加可裁剪演出抵扣券虚线框。"
                    : "Stamp dashed cut-out door coupons onto every back page."
                }
              />
              <ZneToggle
                checked={stapleSpine}
                onChange={setStapleSpine}
                label={isZh ? "双针骑马钉装订" : "DOUBLE SADDLE-STAPLE"}
                description={
                  isZh
                    ? "手工重型订书机中缝加固，摊平翻阅不散页。"
                    : "Heavy manual steel staples along the fold for pit durability."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="zne-mono text-xs font-bold">
                {savedBanner ? (
                  <span className="inline-flex items-center gap-1.5 bg-[var(--zne-acid)] px-2 py-0.5 text-[var(--zne-on-acid)]">
                    <ZneIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "影印台设定已锁定！" : "COPIER PRESET LOCKED!"}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[var(--zne-ink-muted)]">
                    <ZneIcon icon={Scissors} size="xs" />
                    <span>{isZh ? "下次批量印制自动生效" : "APPLIES TO NEXT XEROX RUN"}</span>
                  </span>
                )}
              </div>
              <ZneButton variant="cutout" onClick={handleSaveCopier}>
                <ZneIcon icon={Printer} size="xs" />
                <span>{isZh ? "保存复印设定" : "SAVE RIG"}</span>
              </ZneButton>
            </div>
          </ZneTapedCard>
        </div>
      </div>
    </div>
  );
}
