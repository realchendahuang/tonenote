import { CheckCircle2, CreditCard, Mail, MapPin, Recycle, Truck } from "lucide-react";
import * as React from "react";
import {
  IkaAlert,
  IkaBadge,
  IkaButton,
  IkaIcon,
  IkaInput,
  IkaSwitch,
  NordkubMark,
} from "../primitives";

type StoreHub = "north-harbor" | "west-fjord" | "south-park";

const DELIVERY_TIERS = [
  {
    service: { zh: "门店 2 小时快速自提", en: "2-Hour Click & Collect" },
    standard: { zh: "免费（满额）", en: "$5 flat fee" },
    club: { zh: "永久免费", en: "Always Free" },
    window: { zh: "当日取货", en: "Same day" },
  },
  {
    service: { zh: "平板包装送货入户", en: "Room-of-Choice Flat-Pack Delivery" },
    standard: { zh: "¥99 起", en: "$49" },
    club: { zh: "¥49 会员价", en: "$29 Club Rate" },
    window: { zh: "次日达", en: "Next day" },
  },
  {
    service: { zh: "专业技师上门组装", en: "In-Home Flat-Pack Assembly" },
    standard: { zh: "按件 15%", en: "15% of order" },
    club: { zh: "按件 10% + 回收纸箱", en: "10% + Carton Recycling" },
    window: { zh: "预约时段", en: "Scheduled slot" },
  },
];

export default function IkeaSkapaAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("linnea.home@nordkub.example");
  const [clubId, setClubId] = React.useState("NK-8842-1094");
  const [submitted, setSubmitted] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [savedOk, setSavedOk] = React.useState(false);

  const [store, setStore] = React.useState<StoreHub>("north-harbor");
  const [clickCollect, setClickCollect] = React.useState(true);
  const [roomDelivery, setRoomDelivery] = React.useState(true);
  const [assemblySvc, setAssemblySvc] = React.useState(false);
  const [buyBackAlerts, setBuyBackAlerts] = React.useState(true);

  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? isZh
        ? "请输入有效的 NORDKUB 俱乐部会员邮箱。"
        : "Enter a valid NORDKUB Club member email address."
      : null;

  const clubError =
    clubId.trim().length > 0 && !/^NK-\d{4}-\d{4}$/.test(clubId.trim())
      ? isZh
        ? "会员卡号须符合 NK-8842-1094 格式。"
        : "Club ID must follow format NK-8842-1094."
      : null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSavedOk(false);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const validClub = clubId.trim().length === 0 || /^NK-\d{4}-\d{4}$/.test(clubId.trim());
    if (!validEmail || !validClub) return;

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedOk(true);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ika-bg)",
        color: "var(--ika-ink)",
        fontFamily: "var(--ika-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Club Member Header */}
        <header
          style={{ borderBottomColor: "var(--ika-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <NordkubMark />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ika-primary-ink)" }}
                className="text-[11px] font-extrabold tracking-[0.08em] uppercase"
              >
                {isZh ? "NORDKUB 家居俱乐部 · 会员中心" : "NORDKUB CLUB · MEMBER SETTINGS"}
              </div>
              <h1 className="text-[21px] leading-tight font-extrabold tracking-[-0.02em] sm:text-[26px]">
                {isZh
                  ? "会员身份校验与自提配送偏好"
                  : "Member Verification & Fulfillment Preferences"}
              </h1>
            </div>
          </div>
          <IkaBadge tone="cobalt">
            {isZh ? "免费会员 · 365 天退换" : "CLUB MEMBER · 365-DAY RETURNS"}
          </IkaBadge>
        </header>

        {/* Two-Column Split: Validated Member Form vs Warehouse & Fulfillment Controls */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSave}
            noValidate
            style={{
              backgroundColor: "var(--ika-surface)",
              borderColor: "var(--ika-border)",
              borderRadius: "var(--ika-radius-sm)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-extrabold tracking-[0.05em] uppercase">
                {isZh ? "绑定会员凭证" : "CLUB CREDENTIALS"}
              </span>
              <span
                style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                className="ika-tabular text-[11px]"
              >
                FREE TIER
              </span>
            </div>

            <IkaInput
              id="ika-member-email"
              type="email"
              label={isZh ? "会员电子邮箱" : "Member Email Address"}
              value={email}
              onChange={(v) => {
                setEmail(v);
                setSavedOk(false);
              }}
              placeholder="name@nordkub.example"
              leftIcon={<IkaIcon icon={Mail} size="sm" />}
              hint={
                isZh
                  ? "用于接收电子保修凭证、仓库取货码与会员价通知。"
                  : "Receives digital receipts, warehouse pick-up codes, and Club offers."
              }
              error={emailError}
            />

            <IkaInput
              id="ika-club-id"
              label={isZh ? "俱乐部数字卡号" : "NORDKUB Club Card ID"}
              value={clubId}
              onChange={(v) => {
                setClubId(v);
                setSavedOk(false);
              }}
              placeholder="NK-8842-1094"
              leftIcon={<IkaIcon icon={CreditCard} size="sm" />}
              hint={
                isZh
                  ? "格式：NK-8842-1094（门店扫码立享会员价）"
                  : "Format NK-8842-1094 (scan in-store for Club pricing)"
              }
              error={clubError}
            />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <IkaButton
                type="submit"
                variant="primary"
                size="lg"
                loading={saving}
                leftIcon={<IkaIcon icon={CheckCircle2} size="sm" />}
              >
                {isZh ? "验证并保存偏好" : "Verify & Save Preferences"}
              </IkaButton>
              <IkaButton
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSubmitted(true);
                  setEmail("invalid-email");
                  setClubId("NK-ERR");
                  setSavedOk(false);
                }}
              >
                {isZh ? "测试表单校验" : "Test Validation"}
              </IkaButton>
            </div>

            {savedOk ? (
              <IkaAlert tone="stock" title={isZh ? "会员偏好已更新" : "Club Preferences Synced"}>
                {isZh
                  ? `已为 ${email} 锁定默认自提商场（${store}）与电子拣货清单同步。`
                  : `Default store (${store}) and digital pick-list sync confirmed for ${email}.`}
              </IkaAlert>
            ) : null}
          </form>

          {/* Right Column: Store Picker & Delivery Switches */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--ika-surface-card)",
                borderColor: "var(--ika-border)",
                borderRadius: "var(--ika-radius-sm)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase">
                <IkaIcon icon={MapPin} size="sm" />
                <span>{isZh ? "首选自提商场" : "PREFERRED LOCAL WAREHOUSE"}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "north-harbor", zh: "北港旗舰仓 (4.2 km)", en: "North Harbor (4.2 km)" },
                    { id: "west-fjord", zh: "西峡湾仓 (9.8 km)", en: "West Fjord (9.8 km)" },
                    { id: "south-park", zh: "南园自提点 (6.1 km)", en: "South Park Hub (6.1 km)" },
                  ] as const
                ).map((st) => (
                  <IkaButton
                    key={st.id}
                    variant={store === st.id ? "ink" : "outline"}
                    size="sm"
                    onClick={() => setStore(st.id)}
                  >
                    {isZh ? st.zh : st.en}
                  </IkaButton>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--ika-surface-card)",
                borderColor: "var(--ika-border)",
                borderRadius: "var(--ika-radius-sm)",
              }}
              className="space-y-3.5 border p-4"
            >
              <div className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase">
                <IkaIcon icon={Truck} size="sm" />
                <span>{isZh ? "履约与循环家居服务" : "FULFILLMENT & CIRCULAR SERVICES"}</span>
              </div>

              <IkaSwitch
                label={isZh ? "优先显示门店免费快速自提" : "Prioritize Free Click & Collect"}
                description={
                  isZh
                    ? "下单后 2 小时内由仓员备货至停车场自提通道。"
                    : "Warehouse team stages your flat-pack boxes curbside within 2 hours."
                }
                checked={clickCollect}
                onChange={setClickCollect}
              />
              <IkaSwitch
                label={isZh ? "大件送货入户与电梯尺寸预检" : "Room-of-Choice Delivery & Lift Check"}
                description={
                  isZh
                    ? "结算前自动校核外箱对角线长度与住宅电梯深度。"
                    : "Automatically checks longest box length against elevator clearance."
                }
                checked={roomDelivery}
                onChange={setRoomDelivery}
              />
              <IkaSwitch
                label={isZh ? "预约技师上门平板组装" : "In-Home Flat-Pack Assembly"}
                description={
                  isZh
                    ? "包含防倾倒墙面固定安装及全部瓦楞纸箱环保清运。"
                    : "Includes wall-anchor mounting and full corrugated carton recycling."
                }
                checked={assemblySvc}
                onChange={setAssemblySvc}
              />
              <IkaSwitch
                label={isZh ? "旧家具循环回购与二手特惠提醒" : "Circular Buy-Back & As-Is Alerts"}
                description={
                  isZh
                    ? "将闲置 NORDKUB 家具估价折抵为俱乐部购物券。"
                    : "Trade in gently used NORDKUB furniture for instant store credit."
                }
                checked={buyBackAlerts}
                onChange={setBuyBackAlerts}
              />
            </div>
          </div>
        </div>

        {/* Fulfillment Tier Comparison Table (overflow-x-auto) */}
        <section className="space-y-2.5">
          <div className="flex items-center gap-2 text-[13px] font-extrabold uppercase">
            <IkaIcon icon={Recycle} size="sm" />
            <span>{isZh ? "会员配送与组装费率对照" : "MEMBER FULFILLMENT & ASSEMBLY RATES"}</span>
          </div>
          <div
            style={{ borderColor: "var(--ika-border)", borderRadius: "var(--ika-radius-sm)" }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--ika-surface-elevated)",
                    borderBottomColor: "var(--ika-border)",
                    color: "var(--ika-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold uppercase"
                >
                  <th className="px-3 py-2.5">{isZh ? "履约服务" : "Service"}</th>
                  <th className="px-3 py-2.5">{isZh ? "标准费率" : "Standard"}</th>
                  <th className="px-3 py-2.5">{isZh ? "俱乐部会员价" : "NORDKUB Club"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "时效" : "Window"}</th>
                </tr>
              </thead>
              <tbody>
                {DELIVERY_TIERS.map((row) => (
                  <tr
                    key={row.service.en}
                    style={{ borderBottomColor: "var(--ika-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3 py-2.5 font-bold">
                      {isZh ? row.service.zh : row.service.en}
                    </td>
                    <td style={{ color: "var(--ika-ink-secondary)" }} className="px-3 py-2.5">
                      {isZh ? row.standard.zh : row.standard.en}
                    </td>
                    <td
                      style={{ color: "var(--ika-primary-ink)" }}
                      className="px-3 py-2.5 font-extrabold"
                    >
                      {isZh ? row.club.zh : row.club.en}
                    </td>
                    <td
                      style={{ color: "var(--ika-ink-muted)", fontFamily: "var(--ika-font-mono)" }}
                      className="ika-tabular px-3 py-2.5 text-right whitespace-nowrap"
                    >
                      {isZh ? row.window.zh : row.window.en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
