import { AlertCircle, BookOpen, Check, Globe, Mail, Package, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  LuxuryButton,
  LuxuryCrestMark,
  LuxuryDoubleRule,
  LuxuryField,
  LuxuryIcon,
  LuxuryLoadingRule,
  LuxuryRuleToggle,
  LuxurySegmentedRail,
  LuxurySmallCapsTag,
} from "../primitives";

type AuthLocale = "zh" | "en";
type EditionTier = "collector" | "broadsheet" | "digital";
type DispatchHub = "milan" | "paris" | "shanghai";

export default function LuxuryEditorialAuthSettings({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";

  // Left Panel: Digital Subscriber Account vs Print Dispatch Address
  const [accountTab, setAccountTab] = React.useState<"subscriber" | "shipping">("subscriber");
  const [subscriberEmail, setSubscriberEmail] = React.useState("clara.moretti@maisonfolio.org");
  const [subscriberId, setSubscriberId] = React.useState("MF-2042");
  const [recipientName, setRecipientName] = React.useState(
    isZh ? "林砚秋 · Elena Moretti" : "Elena Moretti"
  );
  const [shippingAddress, setShippingAddress] = React.useState(
    isZh ? "上海市黄浦区中山东一路 18 号 6 楼" : "Via Brera 28, 20121 Milano MI"
  );
  const [dispatchHub, setDispatchHub] = React.useState<DispatchHub>("milan");

  const [errors, setErrors] = React.useState<{
    email?: string;
    subId?: string;
    recipient?: string;
    address?: string;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [confirmedMsg, setConfirmedMsg] = React.useState<string | null>(null);

  // Right Panel: Couture Quarterly Edition Tier & Archival Dispatch Settings
  const [tier, setTier] = React.useState<EditionTier>("collector");
  const [linenSlipcase, setLinenSlipcase] = React.useState(true);
  const [numberedColophon, setNumberedColophon] = React.useState(true);
  const [bilingualInsert, setBilingualInsert] = React.useState(true);
  const [courierAlert, setCourierAlert] = React.useState(true);

  const TIERS: Record<
    EditionTier,
    {
      name: { zh: string; en: string };
      price: string;
      stock: { zh: string; en: string };
      desc: { zh: string; en: string };
    }
  > = {
    collector: {
      name: { zh: "典藏亚麻精装年订", en: "Collector Linen Annual" },
      price: "€160 / yr",
      stock: { zh: "220gsm 无酸纯棉纸 · 麻线锁装", en: "220gsm Acid-Free Cotton · Smyth-Sewn" },
      desc: {
        zh: "全年四辑手工编号精装本全球直邮，附赠亚麻书盒与全部 42 辑数字档案查阅权限。",
        en: "Four numbered hardcover issues dispatched worldwide with linen slipcase plus full 42-issue digital archive.",
      },
    },
    broadsheet: {
      name: { zh: "大开本纸质季刊", en: "Quarterly Print Broadsheet" },
      price: "€110 / yr",
      stock: { zh: "160gsm 暖象牙艺术纸 · 平摊装帧", en: "160gsm Warm Ivory Uncoated · Lay-Flat" },
      desc: {
        zh: "全年四辑无涂布纸质大开本直邮，保留完整原尺寸铜版图页与双语翻译别册。",
        en: "Four seasonal uncoated broadsheets delivered worldwide with full-scale engraving spreads.",
      },
    },
    digital: {
      name: { zh: "数字阅览室年订", en: "Digital Archive Subscription" },
      price: "€64 / yr",
      stock: {
        zh: "全 42 辑高清图版与多栏边注特稿",
        en: "Full 42-Issue Digital Folio & Footnotes",
      },
      desc: {
        zh: "即时解锁创刊以来全部长篇评论、双栏阅读器、可检索建筑图版与离线 PDF 典藏卷。",
        en: "Instant access to every long-form essay, two-column broadsheet reader, and searchable plate index.",
      },
    },
  };

  const HUB_LABELS: Record<
    DispatchHub,
    { zh: string; en: string; eta: { zh: string; en: string } }
  > = {
    milan: {
      zh: "米兰印厂直发",
      en: "Milan Press Hub",
      eta: { zh: "3–5 个工作日", en: "3–5 business days" },
    },
    paris: {
      zh: "巴黎左岸书库",
      en: "Paris Left Bank",
      eta: { zh: "2–4 个工作日", en: "2–4 business days" },
    },
    shanghai: {
      zh: "上海外滩分拨",
      en: "Shanghai Bund Desk",
      eta: { zh: "2–3 个工作日", en: "2–3 business days" },
    },
  };

  const activeTier = TIERS[tier];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    const emailTrim = subscriberEmail.trim();

    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      nextErrors.email = isZh
        ? "请输入有效的订户邮箱地址（如 reader@domain.org）"
        : "Enter a valid subscriber email address (e.g. reader@domain.org)";
    }

    if (accountTab === "subscriber") {
      if (!/^MF-\d{4}$/i.test(subscriberId.trim())) {
        nextErrors.subId = isZh
          ? "订户编号格式应为 MF- 加 4 位数字（例如 MF-2042）"
          : "Subscriber ID must match MF-XXXX (e.g. MF-2042)";
      }
    } else {
      if (recipientName.trim().length < 2) {
        nextErrors.recipient = isZh
          ? "请填写至少 2 个字符的收件人姓名"
          : "Enter recipient name (min 2 chars)";
      }
      if (shippingAddress.trim().length < 8) {
        nextErrors.address = isZh
          ? "请填写完整街道与门牌地址（至少 8 个字符）"
          : "Enter a complete street address (at least 8 characters)";
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setConfirmedMsg(null);
      return;
    }

    setSubmitting(true);
    setConfirmedMsg(null);
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmedMsg(
        accountTab === "subscriber"
          ? isZh
            ? `订户 ${subscriberId.toUpperCase()}（${emailTrim}）已验证，${activeTier.name.zh} 权限与全部 42 辑档案已激活。`
            : `Subscriber ${subscriberId.toUpperCase()} (${emailTrim}) verified; ${activeTier.name.en} and all 42 issues active.`
          : isZh
            ? `第 XLIII 辑典藏邮寄地址已登记（${HUB_LABELS[dispatchHub].zh}），物流追踪函将发往 ${emailTrim}。`
            : `Issue XLIII archival dispatch registered via ${HUB_LABELS[dispatchHub].en}; tracking notice sent to ${emailTrim}.`
      );
    }, 520);
  };

  const triggerErrorDemo = () => {
    setConfirmedMsg(null);
    setSubscriberEmail("not-an-email");
    if (accountTab === "subscriber") {
      setSubscriberId("42");
      setErrors({
        email: isZh ? "邮箱格式无效：缺少 @ 与域名" : "Invalid email format",
        subId: isZh ? "订户编号格式错误：应为 MF-2042" : "Invalid format: expected MF-XXXX",
      });
    } else {
      setRecipientName("");
      setShippingAddress("Milan");
      setErrors({
        email: isZh ? "邮箱格式无效：缺少 @ 与域名" : "Invalid email format",
        recipient: isZh ? "收件人姓名不能为空" : "Recipient name is required",
        address: isZh
          ? "邮寄地址过于简略，请补充街道与邮编"
          : "Address too short; include street & postal code",
      });
    }
  };

  const restoreValidDemo = () => {
    setSubscriberEmail("clara.moretti@maisonfolio.org");
    setSubscriberId("MF-2042");
    setRecipientName(isZh ? "林砚秋 · Elena Moretti" : "Elena Moretti");
    setShippingAddress(
      isZh ? "上海市黄浦区中山东一路 18 号 6 楼" : "Via Brera 28, 20121 Milano MI"
    );
    setErrors({});
  };

  return (
    <div className="lux-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8 sm:py-16">
        {/* Masthead */}
        <header className="mb-12">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="lux-smallcaps text-[var(--lux-gold-text)]">
              {isZh
                ? "MAISON FOLIO · 订户管理与全球发行部"
                : "MAISON FOLIO · SUBSCRIBER & CIRCULATION DESK"}
            </span>
            <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
              EDITION XLII · ARCHIVAL DISPATCH
            </span>
          </div>
          <LuxuryDoubleRule variant="classic" className="mb-6" />
          <h1 className="lux-serif text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.08] font-normal text-[var(--lux-ink)]">
            {isZh
              ? "高定季刊数字订户管理与典藏配送偏好"
              : "Digital Subscriber Account & Archival Print Dispatch"}
          </h1>
          <p className="lux-serif-italic mt-2 text-base text-[var(--lux-ink-muted)]">
            {isZh
              ? "管理您的年度订户档案、海外邮寄分拨中心，以及每辑限量纸质特刊的装帧与包装偏好。"
              : "Manage your annual subscriber credentials, regional dispatch hub, and bespoke print binding preferences."}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT: Subscriber Account & Shipping Dispatch Form */}
          <section className="min-w-0 lg:col-span-5">
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-elevated)",
              }}
              className="border p-6 sm:p-8"
            >
              <LuxuryDoubleRule variant="gold" className="mb-6" />

              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <LuxuryCrestMark className="h-6 w-6 shrink-0" />
                  <div className="min-w-0">
                    <div className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                      {accountTab === "subscriber"
                        ? isZh
                          ? "数字订户身份"
                          : "SUBSCRIBER DESK"
                        : isZh
                          ? "典藏纸刊寄送"
                          : "ARCHIVAL SHIPPING"}
                    </div>
                    <h2 className="lux-serif truncate text-xl font-normal text-[var(--lux-ink)]">
                      {accountTab === "subscriber"
                        ? isZh
                          ? "订户档案登录"
                          : "Subscriber Sign-In"
                        : isZh
                          ? "更新配送地址"
                          : "Dispatch Address"}
                    </h2>
                  </div>
                </div>
                <LuxurySmallCapsTag tone={confirmedMsg ? "bordeaux" : "muted"}>
                  {confirmedMsg ? (isZh ? "已同步" : "SYNCED") : subscriberId || "MF-2042"}
                </LuxurySmallCapsTag>
              </div>

              <div className="mb-6">
                <LuxurySegmentedRail
                  value={accountTab}
                  onChange={(v) => {
                    setAccountTab(v);
                    setErrors({});
                    setConfirmedMsg(null);
                  }}
                  options={[
                    { value: "subscriber", numeral: "I.", label: isZh ? "订户登录" : "Account" },
                    { value: "shipping", numeral: "II.", label: isZh ? "邮寄地址" : "Dispatch" },
                  ]}
                />
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <LuxuryField
                  type="email"
                  label={isZh ? "订户登记邮箱" : "SUBSCRIBER EMAIL"}
                  value={subscriberEmail}
                  onChange={(e) => {
                    setSubscriberEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    setConfirmedMsg(null);
                  }}
                  error={errors.email}
                  placeholder="clara.moretti@maisonfolio.org"
                />

                {accountTab === "subscriber" ? (
                  <LuxuryField
                    label={isZh ? "年度订户编号（MF-XXXX）" : "ANNUAL SUBSCRIBER ID (MF-XXXX)"}
                    value={subscriberId}
                    onChange={(e) => {
                      setSubscriberId(e.target.value);
                      if (errors.subId) setErrors((prev) => ({ ...prev, subId: undefined }));
                      setConfirmedMsg(null);
                    }}
                    error={errors.subId}
                    helper={
                      isZh
                        ? "印于每辑封底条码上方，可用于同步数字阅览室与续订状态。"
                        : "Printed above the back-cover colophon to sync digital archive & renewals."
                    }
                    className="lux-mono"
                  />
                ) : (
                  <>
                    <LuxuryField
                      label={isZh ? "收件人姓名" : "RECIPIENT FULL NAME"}
                      value={recipientName}
                      onChange={(e) => {
                        setRecipientName(e.target.value);
                        if (errors.recipient)
                          setErrors((prev) => ({ ...prev, recipient: undefined }));
                        setConfirmedMsg(null);
                      }}
                      error={errors.recipient}
                    />
                    <LuxuryField
                      label={isZh ? "典藏纸刊寄送地址" : "ARCHIVAL DELIVERY ADDRESS"}
                      value={shippingAddress}
                      onChange={(e) => {
                        setShippingAddress(e.target.value);
                        if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                        setConfirmedMsg(null);
                      }}
                      error={errors.address}
                    />

                    <div className="space-y-2">
                      <div className="lux-smallcaps text-[10px] text-[var(--lux-ink-muted)]">
                        {isZh ? "区域印厂分拨中心" : "REGIONAL DISPATCH HUB"}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(["milan", "paris", "shanghai"] as DispatchHub[]).map((hub) => {
                          const active = dispatchHub === hub;
                          return (
                            <button
                              key={hub}
                              type="button"
                              onClick={() => setDispatchHub(hub)}
                              style={{
                                borderColor: active ? "var(--lux-ink)" : "var(--lux-rule-subtle)",
                                backgroundColor: active ? "var(--lux-ink)" : "transparent",
                                color: active ? "var(--lux-bg)" : "var(--lux-ink-secondary)",
                              }}
                              className="lux-velvet-transition cursor-pointer border px-2 py-2 text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]"
                            >
                              {HUB_LABELS[hub][locale].split(" ")[0]}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {submitting ? (
                  <LuxuryLoadingRule
                    label={
                      accountTab === "subscriber"
                        ? isZh
                          ? "正在核验订户档案与续订周期"
                          : "Verifying subscriber ledger & renewal cycle"
                        : isZh
                          ? "正在登记下辑典藏配送路由"
                          : "Updating Issue XLIII archival dispatch route"
                    }
                  />
                ) : null}

                <div className="pt-1">
                  <LuxuryButton
                    type="submit"
                    variant="obsidian"
                    loading={submitting}
                    className="w-full"
                  >
                    {!submitting ? (
                      <LuxuryIcon
                        icon={
                          confirmedMsg ? Check : accountTab === "subscriber" ? ShieldCheck : Package
                        }
                        size="xs"
                      />
                    ) : null}
                    <span>
                      {submitting
                        ? isZh
                          ? "档案同步中..."
                          : "Synchronizing..."
                        : accountTab === "subscriber"
                          ? isZh
                            ? "验证并同步订户权益"
                            : "Verify Subscriber Account"
                          : isZh
                            ? "保存第 XLIII 辑邮寄地址"
                            : "Save Dispatch Address"}
                    </span>
                  </LuxuryButton>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={triggerErrorDemo}
                    className="inline-flex cursor-pointer items-center gap-1 text-[var(--lux-bordeaux-text)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]"
                  >
                    <LuxuryIcon icon={AlertCircle} size="xs" />
                    {isZh ? "测试字段校验报错" : "Test validation alert"}
                  </button>
                  {Object.keys(errors).length > 0 ? (
                    <button
                      type="button"
                      onClick={restoreValidDemo}
                      className="cursor-pointer text-[var(--lux-gold-text)] underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lux-gold)]"
                    >
                      {isZh ? "恢复有效样例" : "Restore valid input"}
                    </button>
                  ) : null}
                </div>
              </form>

              {confirmedMsg ? (
                <div
                  style={{
                    borderColor: "var(--lux-gold)",
                    backgroundColor: "var(--lux-bg-surface)",
                  }}
                  className="lux-velvet-fade mt-6 border-l-2 p-4"
                >
                  <div className="lux-smallcaps text-[10px] text-[var(--lux-bordeaux-text)]">
                    {isZh ? "发行部已确认" : "CIRCULATION CONFIRMED"}
                  </div>
                  <p className="lux-serif-italic mt-1 text-sm text-[var(--lux-ink)]">
                    {confirmedMsg}
                  </p>
                </div>
              ) : (
                <div
                  style={{ borderColor: "var(--lux-rule-faint)" }}
                  className="mt-6 flex items-center justify-between gap-2 border-t pt-4 text-xs text-[var(--lux-ink-muted)]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LuxuryIcon icon={Mail} size="xs" />
                    {isZh ? "下辑发刊：2026 年 12 月 05 日" : "Next Dispatch: 05 Dec 2026"}
                  </span>
                  <span className="lux-mono">VOL. XLIII</span>
                </div>
              )}
            </div>
          </section>

          {/* RIGHT: Subscription Tier & Archival Dispatch Preferences */}
          <section className="min-w-0 space-y-8 lg:col-span-7">
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-elevated)",
              }}
              className="border p-6 sm:p-7"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                    {isZh ? "年度订阅版本" : "ANNUAL EDITION TIER"}
                  </span>
                  <h2 className="lux-serif mt-0.5 text-2xl font-normal text-[var(--lux-ink)]">
                    {isZh ? activeTier.name.zh : activeTier.name.en}
                  </h2>
                </div>
                <span className="lux-mono text-sm text-[var(--lux-bordeaux-text)]">
                  {activeTier.price}
                </span>
              </div>

              <LuxurySegmentedRail
                value={tier}
                onChange={(v) => setTier(v)}
                options={[
                  { value: "collector", numeral: "I.", label: isZh ? "典藏精装" : "Collector" },
                  {
                    value: "broadsheet",
                    numeral: "II.",
                    label: isZh ? "大开本季刊" : "Broadsheet",
                  },
                  { value: "digital", numeral: "III.", label: isZh ? "数字档案" : "Digital" },
                ]}
              />

              <p className="mt-5 text-sm leading-[1.8] text-[var(--lux-ink-secondary)]">
                {isZh ? activeTier.desc.zh : activeTier.desc.en}
              </p>

              {/* Archival Packaging & Dispatch Toggles */}
              <div
                style={{ borderColor: "var(--lux-rule-faint)" }}
                className="mt-6 divide-y border-t"
              >
                {[
                  {
                    label: isZh ? "手工亚麻布面典藏书盒" : "Archival Linen Slipcase",
                    sub: isZh
                      ? "每辑配备防潮瓦楞内衬与亚麻保护盒寄送"
                      : "Moisture-sealed rigid liner and woven slipcase",
                    checked: linenSlipcase,
                    set: setLinenSlipcase,
                  },
                  {
                    label: isZh ? "扉页手写版次与订户姓名缩写" : "Hand-Numbered Colophon Initials",
                    sub: isZh
                      ? "印厂封装前于版次页加盖限量编号与个人缩写"
                      : "Numbered edition seal stamped with your initials",
                    checked: numberedColophon,
                    set: setNumberedColophon,
                  },
                  {
                    label: isZh ? "随刊夹附中英双语注释别册" : "Bilingual Supplement Booklet",
                    sub: isZh
                      ? "附赠独立线装双语脚注与建筑测绘折叠图"
                      : "Sewn translation pamphlet with fold-out elevations",
                    checked: bilingualInsert,
                    set: setBilingualInsert,
                  },
                  {
                    label: isZh ? "国际专递发运邮件提醒" : "Courier Dispatch Notifications",
                    sub: isZh
                      ? "离厂清关与派送当日发送单号通知至订户邮箱"
                      : "Receive customs & doorstep courier updates via email",
                    checked: courierAlert,
                    set: setCourierAlert,
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    style={{ borderColor: "var(--lux-rule-faint)" }}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--lux-ink)]">{pref.label}</div>
                      <div className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
                        {pref.sub}
                      </div>
                    </div>
                    <LuxuryRuleToggle
                      checked={pref.checked}
                      onChange={pref.set}
                      ariaLabel={pref.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Live Archival Dispatch Manifest */}
            <div
              style={{
                borderColor: "var(--lux-rule)",
                backgroundColor: "var(--lux-bg-surface)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="lux-smallcaps inline-flex items-center gap-1.5 text-[10px] text-[var(--lux-gold-text)]">
                  <LuxuryIcon icon={BookOpen} size="xs" />
                  {isZh ? "下辑典藏配送清单 · ISSUE XLIII" : "NEXT DISPATCH MANIFEST · ISSUE XLIII"}
                </span>
                <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                  {HUB_LABELS[dispatchHub][locale]} · {HUB_LABELS[dispatchHub].eta[locale]}
                </span>
              </div>

              <div
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="grid grid-cols-1 gap-4 border-t border-b py-4 text-xs sm:grid-cols-2"
              >
                <div className="min-w-0">
                  <div className="lux-smallcaps text-[9px] text-[var(--lux-ink-muted)]">
                    {isZh ? "订阅版本" : "EDITION TIER"}
                  </div>
                  <div className="lux-serif mt-0.5 text-base text-[var(--lux-ink)]">
                    {isZh ? activeTier.name.zh : activeTier.name.en}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="lux-smallcaps text-[9px] text-[var(--lux-ink-muted)]">
                    {isZh ? "纸张与装帧" : "PAPER & BINDING"}
                  </div>
                  <div className="mt-1 text-[var(--lux-ink-secondary)]">
                    {isZh ? activeTier.stock.zh : activeTier.stock.en}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {linenSlipcase ? (
                    <LuxurySmallCapsTag tone="gold">
                      {isZh ? "亚麻书盒" : "SLIPCASE"}
                    </LuxurySmallCapsTag>
                  ) : null}
                  {numberedColophon ? (
                    <LuxurySmallCapsTag tone="bordeaux">
                      {isZh ? "限量编号" : "NUMBERED"}
                    </LuxurySmallCapsTag>
                  ) : null}
                  {bilingualInsert ? (
                    <LuxurySmallCapsTag tone="muted">
                      {isZh ? "双语别册" : "BILINGUAL"}
                    </LuxurySmallCapsTag>
                  ) : null}
                  {courierAlert ? (
                    <LuxurySmallCapsTag tone="obsidian">
                      <LuxuryIcon icon={Globe} size="xs" className="mr-1" />
                      {isZh ? "追踪通知" : "TRACKED"}
                    </LuxurySmallCapsTag>
                  ) : null}
                </div>
                <span className="lux-mono text-xs text-[var(--lux-ink)]">{activeTier.price}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
