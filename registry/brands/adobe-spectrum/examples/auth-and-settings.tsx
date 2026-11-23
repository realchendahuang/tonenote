import { CheckCircle2, Cpu, ShieldCheck, Users } from "lucide-react";
import * as React from "react";
import {
  ChromaForgeMark,
  SpectrumBadge,
  SpectrumButton,
  SpectrumIcon,
  SpectrumPanel,
  SpectrumSwitch,
  SpectrumTextField,
} from "../primitives";

const STUDIO_SEATS = [
  { member: "Lin Yue", role: "Creative Lead", gamut: "Display P3", status: "active" as const },
  { member: "Marcus Chen", role: "Print Colorist", gamut: "CMYK v3", status: "active" as const },
  {
    member: "Sora Takahashi",
    role: "Type Systems",
    gamut: "sRGB + P3",
    status: "pending" as const,
  },
];

export default function SpectrumAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [studioSlug, setStudioSlug] = React.useState("chromaforge-shanghai");
  const [iccUri, setIccUri] = React.useState("https://profiles.chromaforge.example/p3-v4.icc");
  const [slugErr, setSlugErr] = React.useState<string | null>(null);
  const [iccErr, setIccErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [prefs, setPrefs] = React.useState({
    gpuAccel: true,
    embedIcc: true,
    strictAa: true,
    autoBackup: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!/^[a-z0-9-]{4,}$/.test(studioSlug.trim())) {
      setSlugErr(
        isZh
          ? "工坊空间 ID 至少 4 位，仅限小写字母、数字与短横线。"
          : "Studio workspace slug requires at least 4 lowercase alphanumeric or hyphen chars."
      );
      bad = true;
    } else {
      setSlugErr(null);
    }

    if (!/^https:\/\/.+\.icc$/i.test(iccUri.trim())) {
      setIccErr(
        isZh
          ? "ICC 色彩配置文件地址必须以 https:// 开头并以 .icc 结尾。"
          : "ICC profile URI must start with https:// and end with .icc."
      );
      bad = true;
    } else {
      setIccErr(null);
    }

    if (bad) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `工坊 ${studioSlug} 的色彩管线与 GPU 偏好已同步保存。`
          : `Color pipeline and GPU settings saved for ${studioSlug}.`
      );
    }, 380);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Color Pipeline & Workspace Identity Form */}
        <SpectrumPanel level={1} elevated className="min-w-0 space-y-4 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ChromaForgeMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                  className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                >
                  {isZh ? "色彩管理与空间配置" : "COLOR & STUDIO SETTINGS"}
                </span>
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em]">
                {isZh ? "配置工作区色彩标准与渲染引擎" : "Configure Studio Color Pipeline & Engine"}
              </h1>
            </div>
            <SpectrumBadge tone={savedNotice ? "positive" : "accent"} dot>
              {savedNotice ? (isZh ? "已同步" : "Synced") : isZh ? "编辑中" : "Editing"}
            </SpectrumBadge>
          </div>

          <form onSubmit={handleSave} noValidate className="space-y-3.5">
            <SpectrumTextField
              id="spc-studio-slug"
              label={isZh ? "工坊工作区标识 (Workspace Slug)" : "Studio Workspace Slug"}
              value={studioSlug}
              onChange={(e) => {
                setStudioSlug(e.target.value);
                if (slugErr) setSlugErr(null);
              }}
              mono
              error={slugErr}
              hint={
                isZh ? "用于共享设计库与资产审稿链接" : "Used in shared library and review URLs"
              }
            />

            <SpectrumTextField
              id="spc-icc-uri"
              label={isZh ? "默认 ICC 配置文件地址 (.icc)" : "Default ICC Profile URI (.icc)"}
              value={iccUri}
              onChange={(e) => {
                setIccUri(e.target.value);
                if (iccErr) setIccErr(null);
              }}
              mono
              error={iccErr}
            />

            {savedNotice ? (
              <div
                style={{
                  backgroundColor: "var(--spc-positive-soft)",
                  border: "1px solid var(--spc-positive)",
                  color: "var(--spc-positive-ink)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold"
              >
                <SpectrumIcon icon={CheckCircle2} size="sm" />
                <span>{savedNotice}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <SpectrumButton type="submit" variant="accent" loading={saving}>
                <SpectrumIcon icon={ShieldCheck} size="xs" />
                <span>
                  {saving
                    ? isZh
                      ? "正在校验保存…"
                      : "Validating…"
                    : isZh
                      ? "保存色彩配置"
                      : "Save Color Policy"}
                </span>
              </SpectrumButton>
              <SpectrumButton
                variant="secondary"
                onClick={() => {
                  setStudioSlug("bad slug!");
                  setIccUri("http://invalid.txt");
                }}
              >
                {isZh ? "模拟报错校验" : "Trigger Validation Error"}
              </SpectrumButton>
            </div>
          </form>
        </SpectrumPanel>

        {/* Right: GPU Engine Toggles & Seat Roster */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <SpectrumPanel level={1} className="space-y-3 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <SpectrumIcon icon={Cpu} size="sm" />
              <span>{isZh ? "渲染与校色引擎开关" : "Rendering & Color Switches"}</span>
            </h2>
            <div className="space-y-2.5">
              <SpectrumSwitch
                checked={prefs.gpuAccel}
                onChange={(v) => setPrefs((p) => ({ ...p, gpuAccel: v }))}
                label={isZh ? "Metal / WebGPU 硬件加速" : "GPU Canvas Acceleration"}
                description={
                  isZh ? "保持 120Hz 平滑缩放与画板渲染" : "Smooth 120Hz artboard pan & zoom"
                }
              />
              <SpectrumSwitch
                checked={prefs.embedIcc}
                onChange={(v) => setPrefs((p) => ({ ...p, embedIcc: v }))}
                label={isZh ? "导出切片强制嵌入 ICC 配置" : "Embed ICC Profile on Export"}
              />
              <SpectrumSwitch
                checked={prefs.strictAa}
                onChange={(v) => setPrefs((p) => ({ ...p, strictAa: v }))}
                label={isZh ? "自动检测 WCAG 2.1 AA 对比度" : "Enforce WCAG 2.1 AA Contrast Gate"}
              />
              <SpectrumSwitch
                checked={prefs.autoBackup}
                onChange={(v) => setPrefs((p) => ({ ...p, autoBackup: v }))}
                label={isZh ? "每小时生成版本快照" : "Hourly Cloud Snapshot"}
              />
            </div>
          </SpectrumPanel>

          <SpectrumPanel level={1} className="space-y-3 p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <SpectrumIcon icon={Users} size="sm" />
              <span>{isZh ? "团队创作席位" : "Studio Seats"}</span>
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[340px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      color: "var(--spc-ink-muted)",
                    }}
                  >
                    <th className="px-2.5 py-2 font-semibold">{isZh ? "成员" : "Member"}</th>
                    <th className="px-2.5 py-2 font-semibold">{isZh ? "默认色域" : "Gamut"}</th>
                    <th className="px-2.5 py-2 font-semibold">{isZh ? "状态" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {STUDIO_SEATS.map((s) => (
                    <tr key={s.member} className="border-t border-[var(--spc-border)]">
                      <td className="px-2.5 py-2 font-semibold">
                        <div>{s.member}</div>
                        <div style={{ color: "var(--spc-ink-muted)" }} className="text-[10px]">
                          {s.role}
                        </div>
                      </td>
                      <td
                        style={{ fontFamily: "var(--spc-font-mono)" }}
                        className="px-2.5 py-2 text-[11px]"
                      >
                        {s.gamut}
                      </td>
                      <td className="px-2.5 py-2">
                        <SpectrumBadge tone={s.status === "active" ? "positive" : "notice"}>
                          {s.status === "active"
                            ? isZh
                              ? "在线"
                              : "Active"
                            : isZh
                              ? "待激活"
                              : "Pending"}
                        </SpectrumBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SpectrumPanel>
        </div>
      </div>
    </div>
  );
}
