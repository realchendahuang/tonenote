import { CheckCircle2, Crosshair, KeyRound, Server } from "lucide-react";
import * as React from "react";
import {
  ProtocolVMark,
  ValorantAlert,
  ValorantBadge,
  ValorantButton,
  ValorantChamferCard,
  ValorantInput,
  ValorantSwitch,
  ValorantTabs,
} from "../primitives";

export default function ValorantAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [tagId, setTagId] = React.useState("VANGUARD#8842");
  const [otp, setOtp] = React.useState("492810");
  const [authed, setAuthed] = React.useState(false);

  const [crosshairLen, setCrosshairLen] = React.useState<"short" | "medium" | "long">("medium");
  const [centerDot, setCenterDot] = React.useState(true);
  const [rawInput, setRawInput] = React.useState(true);
  const [selectedServer, setSelectedServer] = React.useState("TOKYO-01");

  const tagError = !/^[^#\s]{2,}#[A-Z0-9]{3,5}$/i.test(tagId.trim())
    ? isZh
      ? "请输入合规竞技 ID（格式 NAME#0000）。"
      : "Enter a valid Competitor ID (format NAME#0000)."
    : undefined;

  const otpError = !/^[0-9]{6}$/.test(otp.trim())
    ? isZh
      ? "动态令牌须为 6 位数字。"
      : "2FA token must be exactly 6 digits."
    : undefined;

  const linePixels = crosshairLen === "short" ? 7 : crosshairLen === "medium" ? 12 : 18;

  const servers = [
    {
      id: "TOKYO-01",
      region: isZh ? "东京低延迟节点" : "Tokyo Low-RTT",
      ping: "14 ms",
      loss: "0.0%",
      load: "OPTIMAL",
    },
    {
      id: "HONGKONG-02",
      region: isZh ? "香港竞技集群" : "Hong Kong Cluster",
      ping: "22 ms",
      loss: "0.0%",
      load: "OPTIMAL",
    },
    {
      id: "SINGAPORE-01",
      region: isZh ? "新加坡大师赛节点" : "Singapore Masters",
      ping: "38 ms",
      loss: "0.1%",
      load: "NOMINAL",
    },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagError && !otpError) {
      setAuthed(true);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlr-bg)",
        color: "var(--vlr-ink)",
        fontFamily: "var(--vlr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Competitor ID Auth */}
          <div className="min-w-0 lg:col-span-5">
            <ValorantChamferCard
              code="AUTH-ID"
              title={isZh ? "竞技通行证与双重令牌鉴权" : "COMPETITOR ID & 2FA SIGN-IN"}
            >
              <form onSubmit={handleLogin} className="space-y-4 p-5">
                <div className="flex items-center gap-3">
                  <ProtocolVMark className="h-9 w-9" />
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--vlr-font-display)" }}
                      className="text-base font-bold tracking-[0.05em] uppercase"
                    >
                      APEX-5 COMPETITOR ACCESS
                    </div>
                    <div style={{ color: "var(--vlr-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "同步排位赛段、准星代码与键位云配置"
                        : "Sync competitive rank, crosshair codes & keybinds"}
                    </div>
                  </div>
                </div>

                <ValorantInput
                  label={isZh ? "竞技 ID (NAME#TAG)" : "COMPETITOR TAG"}
                  value={tagId}
                  onChange={(e) => {
                    setTagId(e.target.value);
                    setAuthed(false);
                  }}
                  error={tagError}
                />

                <ValorantInput
                  label={isZh ? "6 位安全动态码" : "6-DIGIT 2FA CODE"}
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value);
                    setAuthed(false);
                  }}
                  error={otpError}
                />

                {authed && !tagError && !otpError && (
                  <ValorantAlert
                    tone="success"
                    title={isZh ? "通行证认证成功" : "COMPETITOR VERIFIED"}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="shrink-0" />
                      {isZh
                        ? `${tagId.toUpperCase()} 已接入 ${selectedServer} 竞技服务器。`
                        : `${tagId.toUpperCase()} authenticated on ${selectedServer}.`}
                    </span>
                  </ValorantAlert>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <ValorantButton
                    type="submit"
                    variant="tactical"
                    size="md"
                    disabled={Boolean(tagError || otpError)}
                  >
                    <KeyRound size={14} />
                    <span>{isZh ? "进入竞技客户端" : "AUTHENTICATE"}</span>
                  </ValorantButton>
                </div>
              </form>
            </ValorantChamferCard>
          </div>

          {/* Right: Live Crosshair Studio & Server Ping Matrix */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <ValorantChamferCard
              code="OPTICS-01"
              accent="teal"
              title={isZh ? "实时战术准星与输入调校" : "LIVE CROSSHAIR & INPUT STUDIO"}
              action={
                <ValorantBadge tone="teal">
                  <Crosshair size={11} />
                  <span>PROFILE #02</span>
                </ValorantBadge>
              }
            >
              <div className="space-y-4 p-5">
                {/* Live SVG Crosshair Preview */}
                <div
                  style={{
                    backgroundColor: "var(--vlr-bg-subtle)",
                    borderColor: "var(--vlr-border)",
                  }}
                  className="overflow-hidden border p-3"
                >
                  <svg
                    viewBox="0 0 280 110"
                    fill="none"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Live crosshair preview"
                  >
                    {/* Subtle range wall lines */}
                    <line
                      x1="0"
                      y1="55"
                      x2="280"
                      y2="55"
                      stroke="var(--vlr-border)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1="140"
                      y1="0"
                      x2="140"
                      y2="110"
                      stroke="var(--vlr-border)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    {/* Crosshair arms */}
                    <line
                      x1={140 - 4 - linePixels}
                      y1="55"
                      x2="136"
                      y2="55"
                      stroke="var(--vlr-teal)"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="144"
                      y1="55"
                      x2={140 + 4 + linePixels}
                      y2="55"
                      stroke="var(--vlr-teal)"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="140"
                      y1={55 - 4 - linePixels}
                      x2="140"
                      y2="51"
                      stroke="var(--vlr-teal)"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="140"
                      y1="59"
                      x2="140"
                      y2={55 + 4 + linePixels}
                      stroke="var(--vlr-teal)"
                      strokeWidth="2.5"
                    />
                    {centerDot && <circle cx="140" cy="55" r="2" fill="var(--vlr-primary)" />}
                  </svg>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div
                      style={{ color: "var(--vlr-ink)" }}
                      className="text-xs font-bold uppercase"
                    >
                      {isZh ? "内准星线长度" : "INNER LINE LENGTH"}
                    </div>
                    <div style={{ color: "var(--vlr-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "实时调整瞄准中心线像素长度"
                        : "Adjusts tactical reticle arm length in real time"}
                    </div>
                  </div>
                  <ValorantTabs
                    ariaLabel={isZh ? "准星线长" : "Crosshair line length"}
                    value={crosshairLen}
                    onChange={setCrosshairLen}
                    options={[
                      { value: "short", label: isZh ? "短 2px" : "SHORT" },
                      { value: "medium", label: isZh ? "中 4px" : "MED" },
                      { value: "long", label: isZh ? "长 6px" : "LONG" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--vlr-border)" }}
                  className="space-y-3 border-t pt-3.5"
                >
                  <ValorantSwitch
                    checked={centerDot}
                    onChange={setCenterDot}
                    label={isZh ? "启用中心猩红狙击点" : "Enable Center Crimson Aim Dot"}
                  />
                  <ValorantSwitch
                    checked={rawInput}
                    onChange={setRawInput}
                    label={
                      isZh
                        ? "原始鼠标输入缓冲 (Raw Input Buffer)"
                        : "Raw Input Buffer (8000 Hz Polling)"
                    }
                  />
                </div>
              </div>
            </ValorantChamferCard>

            {/* Server Ping Table */}
            <ValorantChamferCard
              code="ROUTING"
              title={isZh ? "竞技节点延迟路由表" : "REGIONAL SERVER PING ROUTING"}
              action={
                <ValorantBadge tone="success">
                  <Server size={11} />
                  <span>{selectedServer}</span>
                </ValorantBadge>
              }
            >
              <div className="overflow-x-auto p-4">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--vlr-bg-muted)",
                        borderColor: "var(--vlr-border)",
                        color: "var(--vlr-ink-muted)",
                        fontFamily: "var(--vlr-font-mono)",
                      }}
                      className="border-b text-[10.5px] uppercase"
                    >
                      <th className="px-3 py-2 font-bold">{isZh ? "节点" : "NODE"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "延迟" : "RTT"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "丢包" : "LOSS"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "选择" : "SELECT"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {servers.map((srv) => {
                      const active = selectedServer === srv.id;
                      return (
                        <tr
                          key={srv.id}
                          style={{
                            backgroundColor: active ? "var(--vlr-bg-hover)" : "transparent",
                            borderColor: "var(--vlr-border)",
                          }}
                          className="border-b last:border-b-0"
                        >
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <div
                              style={{ color: "var(--vlr-ink)" }}
                              className="font-mono font-bold"
                            >
                              {srv.id}
                            </div>
                            <div style={{ color: "var(--vlr-ink-muted)" }} className="text-[11px]">
                              {srv.region}
                            </div>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--vlr-font-mono)",
                              color: "var(--vlr-teal-ink)",
                            }}
                            className="vlr-tabular px-3 py-2.5 font-bold whitespace-nowrap"
                          >
                            {srv.ping}
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--vlr-font-mono)",
                              color: "var(--vlr-ink-muted)",
                            }}
                            className="vlr-tabular px-3 py-2.5 whitespace-nowrap"
                          >
                            {srv.loss}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <ValorantButton
                              variant={active ? "teal" : "outline"}
                              size="xs"
                              onClick={() => setSelectedServer(srv.id)}
                            >
                              {active ? (isZh ? "已选" : "ACTIVE") : isZh ? "切换" : "USE"}
                            </ValorantButton>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </ValorantChamferCard>
          </div>
        </div>
      </div>
    </div>
  );
}
