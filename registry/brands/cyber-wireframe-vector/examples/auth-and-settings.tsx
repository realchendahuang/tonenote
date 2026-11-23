import { Check, Crosshair, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctIcon,
  VctInput,
  VctPolyMark,
  VctToggle,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctLocale,
} from "../primitives";

export default function CyberWireframeVectorAuthAndSettings({
  locale = "zh",
}: {
  locale?: VctLocale;
}) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [callsign, setCallsign] = React.useState("OPS-VECTOR-82");
  const [keyCode, setKeyCode] = React.useState("VCT82-CRT-09");
  const [errorMsg, setErrorMsg] = React.useState<string | undefined>(undefined);
  const [verified, setVerified] = React.useState(false);

  const [meshSweep, setMeshSweep] = React.useState(true);
  const [showCrosshairs, setShowCrosshairs] = React.useState(true);
  const [phosphorHalo, setPhosphorHalo] = React.useState(true);
  const [draftingSync, setDraftingSync] = React.useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyCode.trim().startsWith("VCT82-") || keyCode.trim().length < 9) {
      setVerified(false);
      setErrorMsg(
        isZh
          ? "操作员校准密匙无效：必须以 VCT82- 开头且不少于 9 位。"
          : "Invalid calibration key: must start with VCT82- and be at least 9 characters."
      );
      return;
    }
    setErrorMsg(undefined);
    setVerified(true);
  };

  const deflectionJson = JSON.stringify(
    {
      console: "vectra-82",
      callsign: callsign || "OPS-GUEST",
      phosphorBeam: beam,
      strokeWidthPx: 1,
      solidFills: false,
      horizonMeshSweep: meshSweep,
      vertexCrosshairs: showCrosshairs,
      perimeterHalo: phosphorHalo,
      draftingLightPolaritySync: draftingSync,
    },
    null,
    2
  );

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1160px]">
        <VctWireframeBox active showCrosshairs={showCrosshairs} className="p-5 sm:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <VctPolyMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="vct-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--vct-beam-text)]">
                  CRT OPERATOR CLEARANCE · DEFLECTION CONFIG
                </div>
                <h1 className="vct-display text-xl font-bold text-[var(--vct-ink)] sm:text-2xl">
                  {isZh ? "操作员鉴权与电子束偏转校准" : "Operator Auth & Beam Deflection"}
                </h1>
              </div>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Operator Clearance Form */}
            <form
              onSubmit={handleSubmit}
              className="vct-chamber min-w-0 space-y-4 p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="vct-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--vct-ink)]">
                  <VctIcon icon={KeyRound} size="sm" className="text-[var(--vct-beam-text)]" />
                  {isZh ? "矢量控制台鉴权" : "CONSOLE CLEARANCE"}
                </span>
                <VctBadge tone={verified ? "emerald" : "cyan"}>
                  {verified ? (isZh ? "已解锁" : "VERIFIED") : isZh ? "待核验" : "STANDBY"}
                </VctBadge>
              </div>

              <VctInput
                label={isZh ? "操作员代号" : "OPERATOR CALLSIGN"}
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
              />

              <VctInput
                label={isZh ? "校准密匙（VCT82-*）" : "CALIBRATION KEY (VCT82-*)"}
                value={keyCode}
                onChange={(e) => {
                  setKeyCode(e.target.value);
                  if (errorMsg) setErrorMsg(undefined);
                }}
                error={errorMsg}
                helper={
                  isZh
                    ? "清空 VCT82- 前缀可触发红线无障碍错误提示"
                    : "Clear VCT82- prefix to test accessible redline validation"
                }
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <VctButton type="submit" variant="solid">
                  <VctIcon icon={ShieldCheck} size="sm" />
                  {isZh ? "锁定校准会话" : "AUTHORIZE BEAM"}
                </VctButton>
                <VctButton
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setKeyCode("VCT82-CRT-09");
                    setErrorMsg(undefined);
                    setVerified(false);
                  }}
                >
                  {isZh ? "填入示例密匙" : "FILL DEMO KEY"}
                </VctButton>
              </div>

              {verified ? (
                <div className="flex items-center gap-2 border border-[var(--vct-emerald)] bg-[var(--vct-emerald-soft)] p-3 text-xs font-medium text-[var(--vct-emerald-text)]">
                  <VctIcon icon={Check} size="sm" />
                  <span>
                    {isZh
                      ? "操作员鉴权通过，阴极偏转配置文件已就绪。"
                      : "Operator clearance confirmed. Deflection profile ready."}
                  </span>
                </div>
              ) : null}
            </form>

            {/* Right Deflection & Grid Settings */}
            <div className="vct-chamber min-w-0 space-y-4 p-5 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <span className="vct-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--vct-ink)]">
                  <VctIcon icon={Sliders} size="sm" className="text-[var(--vct-beam-text)]" />
                  {isZh ? "矢量线框与偏转开关" : "WIREFRAME & DEFLECTION TOGGLES"}
                </span>
                <VctBadge tone="muted">1PX · FILL NONE</VctBadge>
              </div>

              <div className="divide-y divide-[var(--vct-border)]">
                <VctToggle
                  checked={meshSweep}
                  onChange={setMeshSweep}
                  label={isZh ? "三维透视地平线网匀速扫描" : "Perspective 3D Horizon Mesh Sweep"}
                  description={
                    isZh
                      ? "控制地平线网格 5.6s 匀速巡航，始终响应系统减弱动效设置。"
                      : "Controls the 5.6s linear perspective grid sweep while honoring reduced motion."
                  }
                />
                <VctToggle
                  checked={showCrosshairs}
                  onChange={setShowCrosshairs}
                  label={isZh ? "四角 [+] 顶点准星刻度" : "Corner [+] Vertex Registration Ticks"}
                  description={
                    isZh
                      ? "在主线框视窗四角标注精准矢量顶点十字坐标。"
                      : "Renders crisp calligraphic [+] crosshairs on primary wireframe frame corners."
                  }
                />
                <VctToggle
                  checked={phosphorHalo}
                  onChange={setPhosphorHalo}
                  label={
                    isZh ? "激活线框 1px 磷光外晕" : "Active Wireframe Phosphor Perimeter Halo"
                  }
                  description={
                    isZh
                      ? "仅作用于激活边框，严禁模糊正文或表格字符。"
                      : "Applied strictly to active 1px container borders, never blurred over prose."
                  }
                />
                <VctToggle
                  checked={draftingSync}
                  onChange={setDraftingSync}
                  label={
                    isZh ? "工程绘图纸浅色自动适配" : "Technical Blueprint-Drafting Light Sync"
                  }
                  description={
                    isZh
                      ? "切换浅色模式时自动映射深青与翡翠绘图墨水，保障 >= 5.72:1 AA。"
                      : "Maps phosphor beams to high-contrast drafting inks (>= 5.72:1 AA) in light mode."
                  }
                />
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="vct-mono flex items-center justify-between text-[11px] text-[var(--vct-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <VctIcon icon={Terminal} size="xs" />
                    vectra82.deflection.json
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--vct-beam-text)]">
                    <VctIcon icon={Crosshair} size="xs" />
                    {beam.toUpperCase()}
                  </span>
                </div>
                <pre className="vct-mono overflow-x-auto border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-3.5 text-[11.5px] leading-relaxed text-[var(--vct-ink-sub)]">
                  <code>{deflectionJson}</code>
                </pre>
              </div>
            </div>
          </div>
        </VctWireframeBox>
      </div>
    </div>
  );
}
