import { Check, Radio, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraCompassMark,
  NraIcon,
  NraInput,
  NraTabs,
  NraToggle,
  NraYamlWindow,
  type NraLocale,
  type NraYamlLine,
} from "../primitives";

interface AuthErrors {
  email?: string;
  callsign?: string;
  key?: string;
}

export default function NordArcticAuthAndSettings({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("astrid.holm@svalbard-desk.org");
  const [callsign, setCallsign] = React.useState("SVB-NORTH-01");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<AuthErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [cadence, setCadence] = React.useState<"5m" | "15m" | "30m">("15m");
  const [auroraAlert, setAuroraAlert] = React.useState(true);
  const [snowModeAuto, setSnowModeAuto] = React.useState(true);

  const validate = (): AuthErrors => {
    const next: AuthErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的科考站邮箱地址。"
        : "Enter a valid observatory email address.";
    }
    if (!/^SVB-[A-Z0-9-]{3,}$/i.test(callsign.trim())) {
      next.callsign = isZh
        ? "呼号须以 SVB- 开头（如 SVB-NORTH-01）。"
        : "Callsign must begin with SVB- (e.g. SVB-NORTH-01).";
    }
    if (passkey.trim().length < 6) {
      next.key = isZh
        ? "请输入至少 6 位站点同步口令。"
        : "Enter a station passkey of at least 6 characters.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setVerified(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 320);
  };

  const fillDemo = () => {
    setEmail("astrid.holm@svalbard-desk.org");
    setCallsign("SVB-NORTH-01");
    setPasskey("polar-frost-78n");
    setErrors({});
  };

  const CONFIG_LINES: NraYamlLine[] = [
    { tokens: [{ text: "# generated station-sync.yaml", tone: "muted" }] },
    {
      tokens: [
        { text: "callsign", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: `"${callsign.toUpperCase()}"`, tone: "green" },
      ],
    },
    {
      tokens: [
        { text: "poll_cadence", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: `"${cadence}"`, tone: "amber" },
      ],
    },
    {
      tokens: [
        { text: "aurora_alert", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: String(auroraAlert), tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "auto_snow_storm", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: String(snowModeAuto), tone: "purple" },
      ],
    },
  ];

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        {/* Station Auth Card */}
        <section className="nra-card min-w-0 space-y-5 p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <NraCompassMark className="h-9 w-9 shrink-0" />
              <div>
                <h1 className="nra-display text-lg font-bold text-[var(--nra-ink)]">
                  {isZh ? "科考站链路口令签入" : "Observatory Link Sign-In"}
                </h1>
                <p className="text-xs text-[var(--nra-ink-muted)]">
                  {isZh ? "端到端同步 Nord Arctic 观测档案" : "Sync Nord Arctic station telemetry"}
                </p>
              </div>
            </div>
            {verified ? (
              <NraBadge tone="green">
                <NraIcon icon={Check} size="xs" />
                {isZh ? "已鉴权" : "Verified"}
              </NraBadge>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <NraInput
              label={isZh ? "观测员邮箱" : "Researcher Email"}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <NraInput
              label={isZh ? "观测站呼号" : "Station Callsign"}
              value={callsign}
              onChange={(e) => setCallsign(e.target.value)}
              error={errors.callsign}
            />
            <NraInput
              label={isZh ? "同步口令" : "Sync Passkey"}
              type="password"
              placeholder={
                isZh ? "输入至少 6 位口令或点击填充示例" : "Min 6 chars or autofill demo"
              }
              value={passkey}
              onChange={(e) => setPasskey(e.target.value)}
              error={errors.key}
            />
            <div className="flex flex-wrap gap-2.5 pt-1">
              <NraButton type="submit" variant="frost" loading={submitting}>
                <NraIcon icon={ShieldCheck} size="xs" />
                {isZh ? "校验并连接站点" : "Verify & Connect"}
              </NraButton>
              <NraButton type="button" variant="outline" onClick={fillDemo}>
                {isZh ? "填充示例凭据" : "Fill Demo"}
              </NraButton>
            </div>
          </form>

          {verified ? (
            <div className="nra-frost-settle flex items-center gap-2.5 rounded-[4px] border border-[var(--nra-aurora-green)]/45 bg-[var(--nra-aurora-green-soft)] px-3.5 py-2.5 text-xs text-[var(--nra-aurora-green-text)]">
              <NraIcon icon={Radio} size="sm" />
              <span>
                {isZh
                  ? `站点 ${callsign.toUpperCase()} 已完成 Polar Night 加密握手。`
                  : `Station ${callsign.toUpperCase()} connected over Polar Night telemetry link.`}
              </span>
            </div>
          ) : null}
        </section>

        {/* Telemetry Settings & Live YAML Preview */}
        <section className="min-w-0 space-y-5 lg:col-span-6">
          <div className="nra-card space-y-4 p-6">
            <div className="flex items-center gap-2">
              <NraIcon icon={Sliders} size="sm" className="text-[var(--nra-frost-text)]" />
              <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                {isZh ? "极地采样与极性偏好" : "Sampling & Polarity Prefs"}
              </h2>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--nra-ink-sub)]">
                {isZh ? "传感轮询间隔" : "Sensor Polling Cadence"}
              </div>
              <NraTabs
                value={cadence}
                onChange={setCadence}
                items={[
                  { id: "5m", label: "5 min" },
                  { id: "15m", label: "15 min" },
                  { id: "30m", label: "30 min" },
                ]}
              />
            </div>

            <div className="divide-y divide-[var(--nra-rule-faint)] border-t border-[var(--nra-rule)] pt-2">
              <NraToggle
                checked={auroraAlert}
                onChange={setAuroraAlert}
                label={isZh ? "地磁 Kp >= 4 极光提醒" : "Aurora Alert at Kp >= 4"}
                description={
                  isZh
                    ? "当 557.7nm 光度计超过阈值时在状态栏亮起柔和琥珀徽章。"
                    : "Highlights a calm Aurora Amber badge when 557.7nm flux crosses threshold."
                }
              />
              <NraToggle
                checked={snowModeAuto}
                onChange={setSnowModeAuto}
                label={isZh ? "极昼自动切换 Snow Storm 浅色" : "Auto Snow Storm in Polar Day"}
                description={
                  isZh
                    ? "根据当地太阳高度角平滑切换 Polar Night 与 Snow Storm。"
                    : "Transitions smoothly between Polar Night and Snow Storm by solar elevation."
                }
              />
            </div>
          </div>

          <NraYamlWindow filename="station-sync.yaml" tag="LIVE" lines={CONFIG_LINES} />
        </section>
      </div>
    </div>
  );
}
