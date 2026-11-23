import { Check, Cpu, Disc, HardDrive, Info, Layers, Monitor } from "lucide-react";
import * as React from "react";
import {
  MacBadge,
  MacBitmapMark,
  MacButton,
  MacIcon,
  MacMenuBar,
  MacPixelIcon,
  MacScrollbar,
  MacWindow,
  type MacLocale,
  type MacPixelIconKind,
} from "../primitives";

interface DesktopIconItem {
  id: string;
  kind: MacPixelIconKind;
  name: { zh: string; en: string };
  meta: { zh: string; en: string };
  size: string;
}

const DESKTOP_ICONS: DesktopIconItem[] = [
  {
    id: "hd-40",
    kind: "disk",
    name: { zh: "HD-40MB", en: "HD-40MB" },
    meta: { zh: "SCSI 启动卷宗 · 剩余 15.4 MB", en: "SCSI Startup Volume · 15.4 MB Free" },
    size: "40 MB",
  },
  {
    id: "sys-folder",
    kind: "folder",
    name: { zh: "系统文件夹", en: "System Folder" },
    meta: { zh: "DeskSystem 6.0.8 · Finder 6.1", en: "DeskSystem 6.0.8 · Finder 6.1" },
    size: "412K",
  },
  {
    id: "floppy-800",
    kind: "floppy",
    name: { zh: "工具软盘 800K", en: "Utilities 800K" },
    meta: { zh: "双面 3.5 英寸软盘 · 只读", en: 'Double-Sided 3.5" Floppy · Read Only' },
    size: "800K",
  },
  {
    id: "readme",
    kind: "document",
    name: { zh: "自述文档 6.0", en: "ReadMe 6.0" },
    meta: { zh: "纯文本发行说明 · 18K", en: "Plain Text Release Notes · 18K" },
    size: "18K",
  },
  {
    id: "trash",
    kind: "trash",
    name: { zh: "废纸篓", en: "Trash" },
    meta: { zh: "当前为空 · 0 个项目", en: "Empty · 0 items" },
    size: "0K",
  },
];

const RELEASE_HIGHLIGHTS = [
  {
    code: "01",
    title: { zh: "真 1-Bit 黑白渲染引擎", en: "True 1-Bit Monochrome Raster" },
    desc: {
      zh: "零灰阶平滑、零模糊阴影，所有层级完全通过 1px 线框与 2×2 像素棋盘抖动表达。",
      en: "Zero anti-aliased gray fog or blurred drop shadows; every plane separates cleanly via 1px borders and 2x2 pixel dithering.",
    },
  },
  {
    code: "02",
    title: { zh: "六道横纹窗口协议", en: "6-Stripe Active Window Chrome" },
    desc: {
      zh: "聚焦窗口即刻显示经典六道水平墨线与左上角关闭方块，失焦窗口自动退回纯白标题条。",
      en: "Focused windows present six 1px horizontal rules and a square top-left close box; inactive windows drop cleanly to plain bars.",
    },
  },
  {
    code: "03",
    title: { zh: "双框默认 OK 胶囊", en: "Double-Outlined Return Pill" },
    desc: {
      zh: "主确认按钮固定套用 3px 外环边框，向操作者明确传达「按回车键即可执行」的桌面契约。",
      en: "Primary confirmation actions wear a bold 3px outer ring signaling immediate Return-key execution across dialogs.",
    },
  },
];

export default function ClassicMac1BitLanding({ locale = "zh" }: { locale?: MacLocale }) {
  const isZh = locale === "zh";
  const [activeMenu, setActiveMenu] = React.useState("desk");
  const [selectedIconId, setSelectedIconId] = React.useState("hd-40");
  const [aboutOpen, setAboutOpen] = React.useState(true);
  const [checkingDisk, setCheckingDisk] = React.useState(false);
  const [diskVerified, setDiskVerified] = React.useState(false);

  const selectedIcon = DESKTOP_ICONS.find((icon) => icon.id === selectedIconId) ?? DESKTOP_ICONS[0];

  const handleCheckDisk = () => {
    setCheckingDisk(true);
    setDiskVerified(false);
    window.setTimeout(() => {
      setCheckingDisk(false);
      setDiskVerified(true);
    }, 450);
  };

  return (
    <div className="mac-root mac-dither-desktop min-h-full w-full overflow-x-hidden">
      {/* Classic System 6 Menu Bar */}
      <MacMenuBar
        items={[
          { id: "desk", label: isZh ? "DeskSystem" : "DeskSystem" },
          { id: "file", label: isZh ? "文件" : "File" },
          { id: "edit", label: isZh ? "编辑" : "Edit" },
          { id: "view", label: isZh ? "显示" : "View" },
          { id: "special", label: isZh ? "特别" : "Special" },
        ]}
        activeItem={activeMenu}
        onSelectItem={setActiveMenu}
        clockText="9:41 AM"
        rightSlot={
          <MacBadge tone="outline">
            <span>1,024K</span>
          </MacBadge>
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Main Desktop Window Stack (9 cols) */}
          <div className="min-w-0 space-y-6 lg:col-span-9">
            {/* Hero About DeskSystem 6.0 Window */}
            {aboutOpen ? (
              <MacWindow
                title={isZh ? "关于 DeskSystem 6.0..." : "About DeskSystem 6.0..."}
                active
                onClose={() => setAboutOpen(false)}
                statusBar={
                  <>
                    <span>
                      {isZh
                        ? "黑白桌面 6.0.8 · 1984–1991 精神致敬版"
                        : "DESKSYSTEM 6.0.8 · 1-BIT MONOCHROME OS"}
                    </span>
                    <span>512 × 342 · 72 DPI</span>
                  </>
                }
                bodyClassName="p-5 sm:p-6"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                  <div className="min-w-0 space-y-4 md:col-span-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <MacBitmapMark className="h-9 w-9 shrink-0" />
                      <div className="min-w-0">
                        <div className="mac-display text-xs font-bold tracking-[0.06em] uppercase">
                          DESKSYSTEM 6.0
                        </div>
                        <div className="mac-mono text-[11px] text-[var(--mac-ink-muted)]">
                          {isZh
                            ? "纯 1-Bit 单色点阵桌面环境"
                            : "Pure 1-Bit Monochrome Desktop Environment"}
                        </div>
                      </div>
                    </div>

                    <h1 className="mac-display text-2xl leading-[1.15] font-bold sm:text-4xl">
                      {isZh
                        ? "一像素非黑即白，方寸之间见秩序"
                        : "Every Pixel Is Black or White. Nothing In Between."}
                    </h1>

                    <p className="mac-mono text-xs leading-relaxed text-[var(--mac-ink-muted)] sm:text-sm">
                      {isZh
                        ? "重回个人电脑图形界面诞生之初：六道横纹标题栏、2×2 像素棋盘抖动背景、零模糊硬边投影与双框默认 OK 按钮，让每个窗口都像印在白纸上的精密版画。"
                        : "Return to the lucid dawn of personal desktop computing: 6-stripe titlebars, pure-CSS 2x2 checkerboard dithering, hard 2px pixel shadows, and crisp video-reverse interactions."}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <MacButton variant="default" onClick={handleCheckDisk} loading={checkingDisk}>
                        {!checkingDisk && diskVerified ? <MacIcon icon={Check} size="xs" /> : null}
                        <span>
                          {checkingDisk
                            ? isZh
                              ? "校验磁道中..."
                              : "Verifying Disk..."
                            : diskVerified
                              ? isZh
                                ? "HD-40MB 校验正常"
                                : "HD-40MB Verified"
                              : isZh
                                ? "校验启动磁盘"
                                : "Verify Startup Disk"}
                        </span>
                      </MacButton>
                      <MacButton variant="standard" onClick={() => setSelectedIconId("sys-folder")}>
                        <MacIcon icon={Info} size="xs" />
                        <span>{isZh ? "检视系统卷宗" : "Inspect System"}</span>
                      </MacButton>
                    </div>
                  </div>

                  {/* Classic Memory Allocation Card */}
                  <div
                    style={{ borderColor: "var(--mac-border)" }}
                    className="min-w-0 space-y-3 border-[1.5px] p-4 md:col-span-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="mac-display text-[11px] font-bold uppercase">
                        {isZh ? "内存分配图" : "Memory Map"}
                      </span>
                      <span className="mac-pixel text-lg leading-none">1,024K</span>
                    </div>

                    <MacScrollbar
                      value={28}
                      max={100}
                      label={isZh ? "DeskSystem 6.0 (284K)" : "DeskSystem 6.0 (284K)"}
                    />
                    <MacScrollbar
                      value={19}
                      max={100}
                      label={isZh ? "DeskPaint 1.2 (192K)" : "DeskPaint 1.2 (192K)"}
                    />
                    <MacScrollbar
                      value={53}
                      max={100}
                      label={isZh ? "最大可用块 (548K)" : "Largest Unused (548K)"}
                    />

                    <div
                      style={{ borderColor: "var(--mac-border)" }}
                      className="mac-mono border-t pt-2.5 text-[10px] text-[var(--mac-ink-muted)]"
                    >
                      {isZh
                        ? "单任务 / MultiFinder 兼容 · 零虚拟内存抖动"
                        : "MultiFinder Ready · Zero Swap Overhead"}
                    </div>
                  </div>
                </div>
              </MacWindow>
            ) : (
              <MacWindow
                variant="dialog"
                title="Reopen"
                showCloseBox={false}
                bodyClassName="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <span className="mac-mono text-xs">
                  {isZh
                    ? "已关闭「关于 DeskSystem 6.0」窗口。"
                    : "The 'About DeskSystem 6.0' window is closed."}
                </span>
                <MacButton variant="default" size="sm" onClick={() => setAboutOpen(true)}>
                  <span>{isZh ? "重新打开窗口" : "Reopen Window"}</span>
                </MacButton>
              </MacWindow>
            )}

            {/* Secondary Two-Window Row: Architecture Pillars & Hardware Spec Sheet */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <MacWindow
                title={isZh ? "系统架构说明 (ReadMe)" : "Architecture Notes (ReadMe)"}
                active={false}
                className="md:col-span-7"
              >
                <div className="space-y-4">
                  {RELEASE_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.code}
                      style={{ borderColor: "var(--mac-border)" }}
                      className="flex items-start gap-3 border-b pb-3 last:border-b-0 last:pb-0"
                    >
                      <MacBadge tone="invert" className="mt-0.5 shrink-0">
                        {item.code}
                      </MacBadge>
                      <div className="min-w-0">
                        <h2 className="mac-display text-xs font-bold">
                          {isZh ? item.title.zh : item.title.en}
                        </h2>
                        <p className="mac-mono mt-1 text-[11px] leading-relaxed text-[var(--mac-ink-muted)]">
                          {isZh ? item.desc.zh : item.desc.en}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </MacWindow>

              <MacWindow
                title={isZh ? "硬件规格卡" : "Hardware Profile"}
                active={false}
                className="md:col-span-5"
              >
                <dl className="mac-mono space-y-2.5 text-xs">
                  {[
                    { icon: Cpu, k: "CPU", v: "68000 · 8.0 MHz" },
                    { icon: Monitor, k: "CRT", v: '9" 512×342 1-Bit' },
                    { icon: Disc, k: "DRIVE", v: '800K 3.5" Floppy' },
                    { icon: HardDrive, k: "SCSI", v: "HD-40MB External" },
                    { icon: Layers, k: "ROM", v: "256K QuickBitmap" },
                  ].map((spec) => (
                    <div
                      key={spec.k}
                      style={{ borderColor: "var(--mac-border)" }}
                      className="flex items-center justify-between gap-2 border-b pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="inline-flex items-center gap-1.5 font-bold">
                        <MacIcon icon={spec.icon} size="xs" />
                        <span>{spec.k}</span>
                      </dt>
                      <dd className="text-right text-[11px] text-[var(--mac-ink-muted)]">
                        {spec.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </MacWindow>
            </div>
          </div>

          {/* Right-Edge Classic Desktop Icons Column (3 cols) */}
          <aside className="min-w-0 space-y-4 lg:col-span-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {DESKTOP_ICONS.map((item) => {
                const selected = selectedIconId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIconId(item.id)}
                    className="group flex cursor-pointer flex-col items-center gap-1.5 p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]"
                  >
                    <div
                      style={{
                        borderColor: "var(--mac-border)",
                        backgroundColor: selected ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                        boxShadow: "var(--mac-shadow-menu)",
                      }}
                      className="mac-transition flex h-12 w-12 items-center justify-center border-[1.5px]"
                    >
                      <MacPixelIcon kind={item.kind} inverted={selected} className="h-8 w-8" />
                    </div>
                    <span
                      style={{
                        backgroundColor: selected ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                        color: selected ? "var(--mac-ink-invert)" : "var(--mac-ink)",
                        borderColor: "var(--mac-border)",
                      }}
                      className="mac-display border px-2 py-0.5 text-[10px] font-bold"
                    >
                      {isZh ? item.name.zh : item.name.en}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Desktop Item Inspector Dialog */}
            <MacWindow
              variant="dialog"
              title="Selection"
              showCloseBox={false}
              bodyClassName="p-3.5"
            >
              <div className="mac-display text-[10px] font-bold uppercase">
                {isZh ? "已选桌面项目" : "Selected Desktop Item"}
              </div>
              <div className="mac-display mt-1 text-sm font-bold">
                {isZh ? selectedIcon.name.zh : selectedIcon.name.en}
              </div>
              <p className="mac-mono mt-1 text-[11px] text-[var(--mac-ink-muted)]">
                {isZh ? selectedIcon.meta.zh : selectedIcon.meta.en}
              </p>
              <div className="mt-2.5 flex items-center justify-between">
                <MacBadge tone="invert">{selectedIcon.size}</MacBadge>
                <span className="mac-mono text-[10px] text-[var(--mac-ink-muted)]">
                  {isZh ? "单击选中" : "1-BIT SELECT"}
                </span>
              </div>
            </MacWindow>
          </aside>
        </div>
      </div>
    </div>
  );
}
