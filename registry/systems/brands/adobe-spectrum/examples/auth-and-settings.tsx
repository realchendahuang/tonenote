import {
  CheckCircle2,
  Cloud,
  Cpu,
  Palette,
  Plus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  ChromaForgeMark,
  SpectrumActionButton,
  SpectrumBadge,
  SpectrumButton,
  SpectrumIcon,
  SpectrumPanel,
  SpectrumSlider,
  SpectrumSwitch,
  SpectrumTextField,
} from "../primitives";

type SettingsSection = "all" | "color" | "gpu" | "seats" | "sync";
type WorkingRgbSpace = "Display P3" | "Adobe RGB" | "sRGB" | "ProPhoto RGB";
type RenderingIntent = "Perceptual" | "Relative" | "Saturation" | "Absolute";

interface StudioSeat {
  id: string;
  member: string;
  email: string;
  role: "Creative Lead" | "Colorist" | "Reviewer" | "Viewer";
  gamut: string;
  status: "active" | "pending";
}

const INITIAL_SEATS: StudioSeat[] = [
  {
    id: "u1",
    member: "Lin Yue",
    email: "lin.yue@chromaforge.studio",
    role: "Creative Lead",
    gamut: "Display P3",
    status: "active",
  },
  {
    id: "u2",
    member: "Marcus Chen",
    email: "marcus.c@chromaforge.studio",
    role: "Colorist",
    gamut: "CMYK v3",
    status: "active",
  },
  {
    id: "u3",
    member: "Sora Takahashi",
    email: "sora.t@chromaforge.studio",
    role: "Reviewer",
    gamut: "sRGB + P3",
    status: "pending",
  },
];

const RGB_SPACE_SPECS: Record<
  WorkingRgbSpace,
  { coverage: string; deltaE: string; channels: [number, number, number, number] }
> = {
  "Display P3": { coverage: "99.8% P3", deltaE: "0.42", channels: [94, 88, 91, 96] },
  "Adobe RGB": { coverage: "98.6% Print", deltaE: "0.51", channels: [89, 96, 84, 92] },
  sRGB: { coverage: "100% Web", deltaE: "0.28", channels: [78, 80, 82, 74] },
  "ProPhoto RGB": { coverage: "100% 16-bit", deltaE: "0.35", channels: [98, 99, 96, 99] },
};

const ROLES: StudioSeat["role"][] = ["Creative Lead", "Colorist", "Reviewer", "Viewer"];

export default function SpectrumAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<SettingsSection>("all");
  const [studioSlug, setStudioSlug] = React.useState("chromaforge-shanghai");
  const [iccUri, setIccUri] = React.useState("https://profiles.chromaforge.example/p3-v4.icc");
  const [slugErr, setSlugErr] = React.useState<string | null>(null);
  const [iccErr, setIccErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [rgbSpace, setRgbSpace] = React.useState<WorkingRgbSpace>("Display P3");
  const [intent, setIntent] = React.useState<RenderingIntent>("Perceptual");

  const [prefs, setPrefs] = React.useState({
    gpuAccel: true,
    embedIcc: true,
    gamutWarn: true,
    autoBackup: true,
    deltaSync: true,
  });
  const [vramLimit, setVramLimit] = React.useState(75);
  const [scratchGb, setScratchGb] = React.useState(64);

  const [seats, setSeats] = React.useState<StudioSeat[]>(INITIAL_SEATS);
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [inviteName, setInviteName] = React.useState("");
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [inviteErr, setInviteErr] = React.useState<string | null>(null);

  const spaceSpec = RGB_SPACE_SPECS[rgbSpace];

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
          ? `已保存 ${studioSlug} 色彩管线 (${rgbSpace} · ${intent}) 与 GPU 配置。`
          : `Saved ${studioSlug} color policy (${rgbSpace} · ${intent}) and GPU settings.`
      );
    }, 360);
  };

  const cycleRole = (seatId: string) => {
    setSeats((prev) =>
      prev.map((s) => {
        if (s.id !== seatId) return s;
        const nextIdx = (ROLES.indexOf(s.role) + 1) % ROLES.length;
        return { ...s, role: ROLES[nextIdx] };
      })
    );
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim())) {
      setInviteErr(
        isZh ? "请输入成员姓名和有效的邮箱地址。" : "Enter member name and a valid email address."
      );
      return;
    }
    const created: StudioSeat = {
      id: `u-${Date.now()}`,
      member: inviteName.trim(),
      email: inviteEmail.trim(),
      role: "Reviewer",
      gamut: rgbSpace,
      status: "pending",
    };
    setSeats((prev) => [...prev, created]);
    setInviteName("");
    setInviteEmail("");
    setInviteErr(null);
    setInviteOpen(false);
    setSavedNotice(
      isZh
        ? `已向 ${created.member} (${created.email}) 发送席位邀请。`
        : `Sent studio seat invitation to ${created.member} (${created.email}).`
    );
  };

  const show = (key: Exclude<SettingsSection, "all">) => section === "all" || section === key;

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      {/* Top Studio Settings Header */}
      <header
        style={{
          backgroundColor: "var(--spc-layer-1)",
          borderBottom: "1px solid var(--spc-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <ChromaForgeMark className="h-7 w-7" />
          <div>
            <h1 className="text-xs font-bold sm:text-sm">
              {isZh
                ? "色域工坊 · 色彩管理、GPU 引擎与席位"
                : "ChromaForge · Color, GPU Engine & Team Seats"}
            </h1>
            <div
              style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
              className="text-[10px]"
            >
              {studioSlug} · {rgbSpace} · {intent}
            </div>
          </div>
        </div>
        <SpectrumBadge tone={savedNotice ? "positive" : "accent"} dot>
          {savedNotice ? (isZh ? "配置已同步" : "Synced") : isZh ? "偏好设置" : "Preferences"}
        </SpectrumBadge>
      </header>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-4 sm:px-6 lg:px-8">
        {savedNotice ? (
          <div
            role="status"
            style={{
              backgroundColor: "var(--spc-positive-soft)",
              border: "1px solid var(--spc-positive)",
              color: "var(--spc-positive-ink)",
              borderRadius: "var(--spc-radius-md)",
            }}
            className="spc-popover-in flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
          >
            <SpectrumIcon icon={CheckCircle2} size="sm" />
            <span>{savedNotice}</span>
          </div>
        ) : null}

        {/* Two-Pane Spectrum 2 Settings Shell */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Left Category Rail */}
          <SpectrumPanel level={1} className="min-w-0 space-y-1.5 p-3 lg:col-span-3">
            <div
              style={{ color: "var(--spc-ink-muted)" }}
              className="px-2 py-1 text-[10px] font-bold tracking-[0.08em] uppercase"
            >
              {isZh ? "工坊偏好设置" : "Studio Preferences"}
            </div>
            {(
              [
                {
                  id: "all",
                  icon: SlidersHorizontal,
                  label: isZh ? "全部设置概览" : "All Preferences",
                },
                { id: "color", icon: Palette, label: isZh ? "色彩管理与 ICC" : "Color Management" },
                { id: "gpu", icon: Cpu, label: isZh ? "性能与 GPU 引擎" : "Performance & GPU" },
                {
                  id: "seats",
                  icon: Users,
                  label: isZh ? `团队席位 (${seats.length})` : `Team Seats (${seats.length})`,
                },
                { id: "sync", icon: Cloud, label: isZh ? "云端同步策略" : "Cloud Sync" },
              ] as const
            ).map((item) => (
              <SpectrumActionButton
                key={item.id}
                selected={section === item.id}
                onClick={() => setSection(item.id)}
                className="w-full justify-start px-2.5"
              >
                <SpectrumIcon icon={item.icon} size="xs" />
                <span className="truncate">{item.label}</span>
              </SpectrumActionButton>
            ))}
          </SpectrumPanel>

          {/* Right Main Settings Workspace */}
          <div className="min-w-0 space-y-4 lg:col-span-9">
            {/* Color Management & Live Gamut Bar Preview */}
            {show("color") ? (
              <SpectrumPanel level={1} elevated className="space-y-4 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--spc-border)] pb-3">
                  <div className="flex items-center gap-2">
                    <SpectrumIcon icon={Palette} size="sm" />
                    <h2 className="text-sm font-bold">
                      {isZh
                        ? "工作区标识、ICC 配置与色域引擎"
                        : "Workspace Identity, ICC Profile & Color Space"}
                    </h2>
                  </div>
                  <SpectrumBadge tone="accent">{spaceSpec.coverage}</SpectrumBadge>
                </div>

                <form onSubmit={handleSave} noValidate className="space-y-4">
                  <div className="grid gap-3.5 sm:grid-cols-2">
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
                        isZh ? "用于共享素材库与审稿链接" : "Used in shared library and review URLs"
                      }
                    />
                    <SpectrumTextField
                      id="spc-icc-uri"
                      label={
                        isZh ? "默认 ICC 配置文件地址 (.icc)" : "Default ICC Profile URI (.icc)"
                      }
                      value={iccUri}
                      onChange={(e) => {
                        setIccUri(e.target.value);
                        if (iccErr) setIccErr(null);
                      }}
                      mono
                      error={iccErr}
                      hint="https://…/*.icc"
                    />
                  </div>

                  {/* Working RGB Space + Rendering Intent Selectors */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <div
                        style={{ color: "var(--spc-ink-secondary)" }}
                        className="text-xs font-semibold"
                      >
                        {isZh ? "工作 RGB 色彩空间" : "Working RGB Space"}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(["Display P3", "Adobe RGB", "sRGB", "ProPhoto RGB"] as const).map(
                          (sp) => (
                            <SpectrumActionButton
                              key={sp}
                              selected={rgbSpace === sp}
                              onClick={() => setRgbSpace(sp)}
                              className="h-7 text-[11px]"
                            >
                              {sp}
                            </SpectrumActionButton>
                          )
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div
                        style={{ color: "var(--spc-ink-secondary)" }}
                        className="text-xs font-semibold"
                      >
                        {isZh ? "色彩渲染意图 (Rendering Intent)" : "Rendering Intent"}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {(["Perceptual", "Relative", "Saturation", "Absolute"] as const).map(
                          (ri) => (
                            <SpectrumActionButton
                              key={ri}
                              selected={intent === ri}
                              onClick={() => setIntent(ri)}
                              className="h-7 text-[11px]"
                            >
                              {ri}
                            </SpectrumActionButton>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Live Gamut Coverage Bar Preview */}
                  <div
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      border: "1px solid var(--spc-border)",
                      borderRadius: "var(--spc-radius-md)",
                    }}
                    className="space-y-2.5 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold">
                        {isZh
                          ? `实时色域通道覆盖 (${rgbSpace})`
                          : `Live Gamut Coverage (${rgbSpace})`}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--spc-font-mono)",
                          color: "var(--spc-ink-muted)",
                        }}
                        className="spc-tabular text-[11px]"
                      >
                        ΔE {spaceSpec.deltaE} · {intent}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2.5">
                      {(["R", "G", "B", "P3"] as const).map((ch, idx) => {
                        const val = spaceSpec.channels[idx];
                        const barColors = [
                          "var(--spc-negative)",
                          "var(--spc-positive)",
                          "var(--spc-accent)",
                          "var(--spc-magenta)",
                        ];
                        return (
                          <div key={ch} className="space-y-1">
                            <div
                              style={{ fontFamily: "var(--spc-font-mono)" }}
                              className="spc-tabular flex justify-between text-[10.5px] font-semibold"
                            >
                              <span>{ch}</span>
                              <span>{val}%</span>
                            </div>
                            <div
                              style={{ backgroundColor: "var(--spc-layer-3)" }}
                              className="h-2 w-full overflow-hidden rounded-full"
                            >
                              <div
                                style={{
                                  width: `${val}%`,
                                  backgroundColor: barColors[idx],
                                  transition: "width 220ms cubic-bezier(0.2, 0, 0, 1)",
                                }}
                                className="h-full rounded-full"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <SpectrumButton type="submit" variant="accent" loading={saving}>
                      <SpectrumIcon icon={ShieldCheck} size="xs" />
                      <span>
                        {saving
                          ? isZh
                            ? "正在保存…"
                            : "Saving…"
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
                      {isZh ? "模拟报错校验" : "Test Validation"}
                    </SpectrumButton>
                    <SpectrumButton
                      variant="quiet"
                      onClick={() => {
                        setStudioSlug("chromaforge-shanghai");
                        setIccUri("https://profiles.chromaforge.example/p3-v4.icc");
                        setSlugErr(null);
                        setIccErr(null);
                      }}
                    >
                      <SpectrumIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复默认" : "Reset"}</span>
                    </SpectrumButton>
                  </div>
                </form>
              </SpectrumPanel>
            ) : null}

            {/* Performance & GPU + Cloud Sync Grid */}
            {show("gpu") || show("sync") ? (
              <div className="grid gap-4 md:grid-cols-2">
                {show("gpu") ? (
                  <SpectrumPanel level={1} className="space-y-4 p-4 sm:p-5">
                    <h2 className="flex items-center gap-2 text-sm font-bold">
                      <SpectrumIcon icon={Cpu} size="sm" />
                      <span>{isZh ? "GPU 引擎与暂存盘分配" : "GPU Engine & Scratch Disk"}</span>
                    </h2>
                    <div className="space-y-3">
                      <SpectrumSwitch
                        checked={prefs.gpuAccel}
                        onChange={(v) => setPrefs((p) => ({ ...p, gpuAccel: v }))}
                        label={isZh ? "Metal / WebGPU 硬件加速" : "GPU Canvas Acceleration"}
                        description={
                          isZh
                            ? "保持 120Hz 平滑缩放与画板渲染"
                            : "Smooth 120Hz artboard pan & zoom"
                        }
                      />
                      <SpectrumSwitch
                        checked={prefs.gamutWarn}
                        onChange={(v) => setPrefs((p) => ({ ...p, gamutWarn: v }))}
                        label={isZh ? "印刷溢色实时预警" : "Out-of-Gamut Print Proofing"}
                        description={
                          isZh
                            ? "超出 CMYK 色域时在画布自动高亮"
                            : "Highlight out-of-gamut swatches on canvas"
                        }
                      />
                      <SpectrumSlider
                        id="spc-vram-slider"
                        label={isZh ? "GPU 显存上限分配" : "GPU Memory Allocation"}
                        value={vramLimit}
                        min={30}
                        max={95}
                        unit="%"
                        onChange={setVramLimit}
                      />
                      <SpectrumSlider
                        id="spc-scratch-slider"
                        label={isZh ? "高速暂存盘缓存" : "NVMe Scratch Disk"}
                        value={scratchGb}
                        min={16}
                        max={256}
                        unit=" GB"
                        onChange={setScratchGb}
                      />
                    </div>
                  </SpectrumPanel>
                ) : null}

                {show("sync") ? (
                  <SpectrumPanel level={1} className="space-y-4 p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="flex items-center gap-2 text-sm font-bold">
                        <SpectrumIcon icon={Cloud} size="sm" />
                        <span>{isZh ? "云端同步与 ICC 嵌入" : "Cloud Sync & ICC Embedding"}</span>
                      </h2>
                      <SpectrumBadge tone="positive" dot>
                        {isZh ? "已连接" : "Online"}
                      </SpectrumBadge>
                    </div>
                    <div className="space-y-3">
                      <SpectrumSwitch
                        checked={prefs.embedIcc}
                        onChange={(v) => setPrefs((p) => ({ ...p, embedIcc: v }))}
                        label={isZh ? "导出切片强制嵌入 ICC 配置" : "Embed ICC Profile on Export"}
                      />
                      <SpectrumSwitch
                        checked={prefs.autoBackup}
                        onChange={(v) => setPrefs((p) => ({ ...p, autoBackup: v }))}
                        label={isZh ? "每小时生成云端版本快照" : "Hourly Cloud Snapshot"}
                      />
                      <SpectrumSwitch
                        checked={prefs.deltaSync}
                        onChange={(v) => setPrefs((p) => ({ ...p, deltaSync: v }))}
                        label={isZh ? "增量图层差量同步" : "Incremental Layer Delta Sync"}
                        description={
                          isZh
                            ? "仅上传变更矢量节点以降低带宽占用"
                            : "Sync modified vector paths only"
                        }
                      />
                    </div>
                  </SpectrumPanel>
                ) : null}
              </div>
            ) : null}

            {/* Team Seats Table with Role Changer & Invite Action */}
            {show("seats") ? (
              <SpectrumPanel level={1} className="space-y-4 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-sm font-bold">
                    <SpectrumIcon icon={Users} size="sm" />
                    <span>
                      {isZh ? `团队创作席位 (${seats.length})` : `Team Seats (${seats.length})`}
                    </span>
                  </h2>
                  <SpectrumButton
                    variant="accent"
                    size="sm"
                    onClick={() => setInviteOpen((v) => !v)}
                  >
                    <SpectrumIcon icon={Plus} size="xs" />
                    <span>{isZh ? "邀请成员" : "Invite Member"}</span>
                  </SpectrumButton>
                </div>

                {inviteOpen ? (
                  <form
                    onSubmit={handleInvite}
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      border: "1px solid var(--spc-border-focus)",
                      borderRadius: "var(--spc-radius-md)",
                    }}
                    className="spc-popover-in space-y-3 p-3.5"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <SpectrumTextField
                        id="spc-inv-name"
                        label={isZh ? "成员姓名" : "Member Name"}
                        value={inviteName}
                        onChange={(e) => setInviteName(e.target.value)}
                        placeholder={isZh ? "如: Elena Wu" : "e.g. Elena Wu"}
                      />
                      <SpectrumTextField
                        id="spc-inv-email"
                        label={isZh ? "工作邮箱" : "Work Email"}
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="elena@chromaforge.studio"
                        mono
                        error={inviteErr}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <SpectrumButton
                        variant="secondary"
                        size="sm"
                        onClick={() => setInviteOpen(false)}
                      >
                        {isZh ? "取消" : "Cancel"}
                      </SpectrumButton>
                      <SpectrumButton type="submit" variant="accent" size="sm">
                        {isZh ? "发送邀请" : "Send Invite"}
                      </SpectrumButton>
                    </div>
                  </form>
                ) : null}

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--spc-layer-2)",
                          color: "var(--spc-ink-muted)",
                        }}
                      >
                        <th className="px-2.5 py-2 font-semibold">{isZh ? "成员" : "Member"}</th>
                        <th className="px-2.5 py-2 font-semibold">
                          {isZh ? "角色 (点击切换)" : "Role (Click to Change)"}
                        </th>
                        <th className="px-2.5 py-2 font-semibold">{isZh ? "默认色域" : "Gamut"}</th>
                        <th className="px-2.5 py-2 font-semibold">{isZh ? "状态" : "Status"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {seats.map((s) => (
                        <tr key={s.id} className="border-t border-[var(--spc-border)]">
                          <td className="px-2.5 py-2.5">
                            <div className="font-semibold">{s.member}</div>
                            <div
                              style={{
                                fontFamily: "var(--spc-font-mono)",
                                color: "var(--spc-ink-muted)",
                              }}
                              className="text-[10px]"
                            >
                              {s.email}
                            </div>
                          </td>
                          <td className="px-2.5 py-2.5">
                            <SpectrumActionButton
                              onClick={() => cycleRole(s.id)}
                              className="h-7 px-2.5 text-[11px]"
                            >
                              {s.role}
                            </SpectrumActionButton>
                          </td>
                          <td
                            style={{ fontFamily: "var(--spc-font-mono)" }}
                            className="px-2.5 py-2.5 text-[11px]"
                          >
                            {s.gamut}
                          </td>
                          <td className="px-2.5 py-2.5">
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
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
