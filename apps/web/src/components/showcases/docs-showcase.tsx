"use client";

import { ToneSelectionToolbar } from "@registry/systems/brands/tone/extensions";
import {
  ToneInlineReview,
  type ToneInlineReviewStatus,
} from "@registry/systems/brands/tone/modules/ai-stream";
import {
  ToneBadge,
  ToneBreadcrumb,
  ToneButton,
  ToneCodeBlock,
  ToneInput,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneProse,
  ToneScrollHeader,
  ToneToaster,
  ToneTooltipProvider,
  type ToneTreeNode,
  ToneTreeView,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  BookOpen,
  Check,
  Copy,
  FileEdit,
  History,
  MessageSquarePlus,
  PanelLeft,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";

interface DocSection {
  id: string;
  headingZh: string;
  headingEn: string;
  paragraphsZh: readonly string[];
  paragraphsEn: readonly string[];
}

interface DocPage {
  id: string;
  sectionZh: string;
  sectionEn: string;
  navTitleZh: string;
  navTitleEn: string;
  titleZh: string;
  titleEn: string;
  updatedZh: string;
  updatedEn: string;
  statusZh: string;
  statusEn: string;
  leadZh: string;
  leadEn: string;
  sections: ReadonlyArray<DocSection>;
  reviewOriginalZh: string;
  reviewProposedZh: string;
  reviewOriginalEn: string;
  reviewProposedEn: string;
  reviewRationaleZh: string;
  reviewRationaleEn: string;
  codeFile: string;
  code: string;
}

interface DynamicPolishReview {
  id: string;
  docId: string;
  original: string;
  proposed: string;
  status: ToneInlineReviewStatus;
}

const DOC_PAGES: ReadonlyArray<DocPage> = [
  {
    id: "optics-pipeline",
    sectionZh: "图形内核",
    sectionEn: "Graphics Core",
    navTitleZh: "折射着色管线",
    navTitleEn: "Refraction Pass",
    titleZh: "空间渲染引擎与折射着色管线",
    titleEn: "Spatial Rendering & Refraction Pipeline",
    updatedZh: "14 分钟前",
    updatedEn: "14m ago",
    statusZh: "已审定",
    statusEn: "Approved",
    leadZh:
      "为了在 120Hz 交互视口中以零抖动呈现真实的凸面玻璃边缘弯折，渲染管线将几何位移贴图与色散拆分前置至高斯柔化之前，确保光线棱边锐利通透。",
    leadEn:
      "To render physically plausible convex glass bevels at 120Hz without shimmer, the pipeline runs SDF refraction and chromatic dispersion strictly before subtle blur.",
    sections: [
      {
        id: "sdf-bevel",
        headingZh: "超椭圆 SDF 边缘法线采样",
        headingEn: "Squircle SDF Normal Sampling",
        paragraphsZh: [
          "相比传统圆角矩形在切点处出现二阶导数跳变，L4 超椭圆有向距离场（SDF）在角部保持连续曲率变化，使镜面高光沿边缘平滑滑行而无折角断层。",
          "位图编码将法线 X/Y 分量映射到 R/G 通道（128 为零偏移中心），并通过 64 阶 Snell 折射查找表缓存相同宽高比与圆角尺寸，实测单帧查表耗时低于 0.08ms。",
        ],
        paragraphsEn: [
          "Unlike circular rounded rects whose curvature jumps discontinuously at tangency points, an L4 squircle SDF maintains smooth curvature so specular highlights glide evenly.",
          "Normals encode X/Y displacement into R/G channels centered at 128 using a 64-entry Snell LUT cached by geometry key, keeping per-frame map lookup under 0.08ms.",
        ],
      },
      {
        id: "dispersion-order",
        headingZh: "三通道色散与混合管线次序",
        headingEn: "RGB Dispersion & Filter Ordering",
        paragraphsZh: [
          "光学失真最常见的工程错误是先对底层背景执行大半径模糊再套用位移贴图——模糊后的像素丢失高频轮廓，导致棱边弯折肉眼几乎不可辨。",
          "正确次序应对锐利源图执行红/绿/蓝三通道微错位位移（±1.2px ~ ±2.4px），再于边缘叠合轻度高斯柔化与 45° 双弧 Fresnel 镜面高光。",
        ],
        paragraphsEn: [
          "The most common refraction pitfall is applying heavy blur prior to displacement—pre-blurred pixels lose crisp edges, flattening the lens bevel.",
          "Displacing sharp source pixels across R/G/B channels (±1.2px to ±2.4px) before light Gaussian softening preserves crisp prismatic refraction.",
        ],
      },
    ],
    reviewOriginalZh: "所有浮层统一先做 24px 模糊再叠加 80% 白色背景，保证文字绝对清晰。",
    reviewProposedZh:
      "按通透档位解耦底色与折射参数：先对锐利底层执行 Snell 位移与微色散，再叠加 34%–44% 清透底色与自适应极性文字。",
    reviewOriginalEn:
      "Apply 24px blur first and stack an 80% opaque white fill on every floating layer.",
    reviewProposedEn:
      "Run Snell displacement and micro-dispersion on sharp source pixels before pairing a 34%–44% translucent tint with adaptive polarity ink.",
    reviewRationaleZh: "彻底避免发闷奶白遮罩，让折射与色散在亮/暗双极肉眼可辨。",
    reviewRationaleEn:
      "Eliminates milky flat surfaces and restores visible bevel optics in both light and dark modes.",
    codeFile: "src/optics/snell-pass.ts",
    code: `export function evaluateSnellOffset(distIn: number, bezel: number, ior = 1.52): number {
  const ratio = Math.min(1, Math.max(0, distIn / bezel));
  const theta1 = Math.atan(Math.pow(1 - ratio, 3) / Math.pow(Math.max(1e-4, 1 - Math.pow(1 - ratio, 4)), 0.75));
  const theta2 = Math.asin(Math.max(-0.999, Math.min(0.999, Math.sin(theta1) / ior)));
  return Math.tan(theta1 - theta2);
}`,
  },
  {
    id: "crdt-sync",
    sectionZh: "协同架构",
    sectionEn: "Sync Architecture",
    navTitleZh: "CRDT 同步协议",
    navTitleEn: "CRDT Sync",
    titleZh: "离线优先 CRDT 协同同步协议",
    titleEn: "Offline-First CRDT Sync Protocol",
    updatedZh: "2 小时前",
    updatedEn: "2h ago",
    statusZh: "评审中",
    statusEn: "In Review",
    leadZh:
      "多端文档编辑器基于 RGA 序列与压缩向量时钟，实现弱网断开后本地零阻塞编辑，并在重连后 60ms 内完成增量合并与冲突无损收敛。",
    leadEn:
      "Multi-client editing combines an RGA sequence with compressed vector clocks so local keystrokes never block offline and reconnects converge within 60ms.",
    sections: [
      {
        id: "delta-encoding",
        headingZh: "帧内增量编码与压缩快照",
        headingEn: "Frame Delta Encoding & Snapshots",
        paragraphsZh: [
          "单次敲击产生的连续字符插入按 120ms 窗口折叠为单个 Run-Length 块，网络载荷体积较逐字符操作包下降 78%，同时保留细粒度撤回栈。",
          "每累计 2,048 个逻辑时钟步长后在后台 Worker 自动落盘一次二进制快照，新加入协作者只需拉取最新快照与尾部几十条增量。",
        ],
        paragraphsEn: [
          "Consecutive keystrokes collapse into run-length spans over a 120ms coalescing window, shrinking wire payload by 78% while preserving per-user undo stacks.",
          "A background worker persists a compact binary snapshot every 2,048 Lamport ticks so joining peers hydrate from snapshot plus tail deltas.",
        ],
      },
      {
        id: "presence-cursors",
        headingZh: "协作者光标预测与插值",
        headingEn: "Collaborator Cursor Interpolation",
        paragraphsZh: [
          "远端选区通过相对锚点（ItemID + 偏移）绑定而非绝对字符下标，即便上方段落同时发生大段粘贴，远端批注与光标也不会漂移错位。",
          "渲染层采用无模糊纯位移弹簧过渡，光标停止移动 6 秒后自动收起姓名标签，减少阅读正文时的视觉干扰。",
        ],
        paragraphsEn: [
          "Remote selections anchor to relative ItemIDs rather than integer offsets, keeping inline comments pinned even during concurrent edits above.",
          "Cursor overlays animate with compositor-only springs and tuck away author badges after 6s of inactivity to keep reading clutter-free.",
        ],
      },
    ],
    reviewOriginalZh: "每次键盘输入立即通过 WebSocket 广播完整文档 JSON，简化服务端状态合并。",
    reviewProposedZh:
      "采用 120ms Run-Length 增量帧配合相对锚点广播，弱网缓存至 IndexedDB 队列并在重连后幂等重放。",
    reviewOriginalEn:
      "Broadcast the full document JSON over WebSocket on every keystroke to simplify server merges.",
    reviewProposedEn:
      "Send 120ms run-length delta frames with relative anchors, queueing offline ops in IndexedDB for idempotent replay.",
    reviewRationaleZh: "千人协作压测下带宽下降 94%，断网 30 分钟重连合并耗时稳定在 48ms。",
    reviewRationaleEn:
      "Cuts wire bandwidth by 94% under 1k-peer load and converges 30-minute offline edits in 48ms.",
    codeFile: "src/sync/crdt-channel.ts",
    code: `export const syncChannel = createCrdtChannel("doc:optics-v4", {
  coalesceMs: 120,
  snapshotEveryOps: 2048,
  offlineStore: "indexeddb",
  presenceIdleCollapseMs: 6000,
});`,
  },
  {
    id: "audio-graph",
    sectionZh: "图形内核",
    sectionEn: "Graphics Core",
    navTitleZh: "空间音频拓扑",
    navTitleEn: "Spatial Audio",
    titleZh: "低延迟 WebAudio 空间声场拓扑",
    titleEn: "Low-Latency Spatial Audio Graph",
    updatedZh: "昨天",
    updatedEn: "Yesterday",
    statusZh: "已审定",
    statusEn: "Approved",
    leadZh:
      "通过 AudioWorklet 离主线程混音与双耳 HRTF 卷积滤波，在浏览器内将触感微音效与空间音频播控的端到端触发延迟控制在 11ms 以内。",
    leadEn:
      "Off-main-thread AudioWorklet mixing paired with binaural HRTF convolution keeps tactile UI cues and spatial playback under 11ms end-to-end latency.",
    sections: [
      {
        id: "worklet-ring",
        headingZh: "无锁环形缓冲与零 GC 回调",
        headingEn: "Lock-Free Ring Buffer & Zero-GC DSP",
        paragraphsZh: [
          "音频渲染回调固定每 128 采样帧（48kHz 下约 2.67ms）唤醒一次，严禁在 process() 内分配临时数组或对象，彻底消除主线程垃圾回收导致的爆音。",
          "参数平滑通过一阶指数插值在采样级推进，切换混响深度或空间方位角时避免相位突变。",
        ],
        paragraphsEn: [
          "The audio render quantum wakes every 128 frames (~2.67ms at 48kHz); pre-allocated typed ring buffers eliminate GC pops inside process().",
          "Parameter ramps advance per-sample via one-pole exponential smoothing so azimuth and reverb transitions stay click-free.",
        ],
      },
      {
        id: "spatial-cues",
        headingZh: "克制交互微音效与静音降级",
        headingEn: "Restrained Tactile Cues & Graceful Mute",
        paragraphsZh: [
          "所有微音效峰值响度限制在 -24 LUFS 以内，并在检测到系统减少动效偏好或页面处于后台标签时自动旁路，避免打扰专注工作流。",
        ],
        paragraphsEn: [
          "Micro-acoustic cues stay capped below -24 LUFS and automatically bypass when reduced-motion is enabled or the tab is backgrounded.",
        ],
      },
    ],
    reviewOriginalZh: "每次点击按钮都新建一个 HTMLAudioElement 播放 MP3 提示音。",
    reviewProposedZh:
      "复用常驻 AudioContext 与预解码 PCM 缓冲区，通过 GainNode 包络实现 11ms 内零卡顿复用触发。",
    reviewOriginalEn: "Instantiate a new HTMLAudioElement per click to play MP3 feedback cues.",
    reviewProposedEn:
      "Reuse a warm AudioContext with pre-decoded PCM buffers shaped by GainNode envelopes for sub-11ms zero-jank triggers.",
    reviewRationaleZh: "彻底解决高频切换标签时的解码卡顿与移动浏览器并发音频句柄上限问题。",
    reviewRationaleEn:
      "Eliminates decode stalls during rapid tab switching and avoids mobile browser audio handle limits.",
    codeFile: "src/audio/spatial-worklet.ts",
    code: `export class SpatialGainProcessor extends AudioWorkletProcessor {
  process(inputs: Float32Array[][], outputs: Float32Array[][]): boolean {
    const src = inputs[0]?.[0];
    const dst = outputs[0]?.[0];
    if (src && dst) {
      for (let i = 0; i < dst.length; i += 1) dst[i] = src[i]! * 0.32;
    }
    return true;
  }
}`,
  },
];

function buildPolishedProposal(selected: string, isZh: boolean): string {
  const trimmed = selected.trim();
  if (isZh) {
    return `${trimmed.replace(/。$/, "")}（已精炼表达：突出关键量化指标与可验证工程边界）。`;
  }
  return `${trimmed.replace(/\.$/, "")} — tightened for technical precision and measurable bounds.`;
}

function DocsShowcaseInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [activeDocId, setActiveDocId] = React.useState<string>(DOC_PAGES[0]!.id);
  const [activeAnchor, setActiveAnchor] = React.useState<string>(DOC_PAGES[0]!.sections[0]!.id);
  const [treeQuery, setTreeQuery] = React.useState("");
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [reviewStatuses, setReviewStatuses] = React.useState<
    Record<string, ToneInlineReviewStatus>
  >({});
  const [polishReviews, setPolishReviews] = React.useState<DynamicPolishReview[]>([]);
  const [comments, setComments] = React.useState<
    Array<{ id: string; docId: string; quote: string; author: string; time: string }>
  >([
    {
      id: "c-1",
      docId: "optics-pipeline",
      quote: "将几何位移贴图与色散拆分前置至高斯柔化之前，确保光线棱边锐利通透",
      author: "林知夏",
      time: "10m",
    },
  ]);

  const activeDoc = DOC_PAGES.find((d) => d.id === activeDocId) ?? DOC_PAGES[0]!;
  const currentReviewStatus = reviewStatuses[activeDoc.id] ?? "pending";
  const docPolishReviews = polishReviews.filter((r) => r.docId === activeDoc.id);

  React.useEffect(() => {
    setActiveAnchor("doc-inline-review");
  }, [activeDoc]);

  const outlineItems = React.useMemo(
    () => [
      { id: "doc-inline-review", label: isZh ? "行内评审建议" : "Inline Review" },
      ...activeDoc.sections.map((s) => ({
        id: s.id,
        label: isZh ? s.headingZh : s.headingEn,
      })),
      { id: "doc-code-ref", label: isZh ? "核心代码实现" : "Reference Code" },
    ],
    [activeDoc, isZh]
  );

  const treeNodes: ReadonlyArray<ToneTreeNode> = React.useMemo(() => {
    const q = treeQuery.trim().toLowerCase();
    const filterDoc = (doc: DocPage) =>
      !q ||
      doc.titleZh.toLowerCase().includes(q) ||
      doc.titleEn.toLowerCase().includes(q) ||
      doc.codeFile.toLowerCase().includes(q);

    const graphicsDocs = DOC_PAGES.filter((d) => d.sectionEn === "Graphics Core" && filterDoc(d));
    const syncDocs = DOC_PAGES.filter((d) => d.sectionEn === "Sync Architecture" && filterDoc(d));

    const nodes: ToneTreeNode[] = [];
    if (graphicsDocs.length > 0) {
      nodes.push({
        id: "folder-graphics",
        label: isZh ? "图形内核" : "Graphics Core",
        kind: "folder",
        badge: String(graphicsDocs.length),
        children: graphicsDocs.map((d) => ({
          id: d.id,
          label: isZh ? d.navTitleZh : d.navTitleEn,
          kind: "file",
        })),
      });
    }
    if (syncDocs.length > 0) {
      nodes.push({
        id: "folder-sync",
        label: isZh ? "协同架构" : "Sync Architecture",
        kind: "folder",
        badge: String(syncDocs.length),
        children: syncDocs.map((d) => ({
          id: d.id,
          label: isZh ? d.navTitleZh : d.navTitleEn,
          kind: "file",
        })),
      });
    }
    return nodes;
  }, [isZh, treeQuery]);

  const docComments = comments.filter((c) => c.docId === activeDoc.id);

  const handleAddComment = (selectedText: string) => {
    const clean = selectedText.trim().slice(0, 88);
    if (!clean) return;
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        docId: activeDoc.id,
        quote: clean,
        author: isZh ? "沈清音" : "Alex Chen",
        time: isZh ? "刚刚" : "now",
      },
      ...prev,
    ]);
    toast({ title: isZh ? "已添加行内批注" : "Inline comment added", tone: "success" });
  };

  const handleAiPolish = (selectedText: string) => {
    const clean = selectedText.trim().slice(0, 140);
    if (!clean) return;
    const item: DynamicPolishReview = {
      id: `pol-${Date.now()}`,
      docId: activeDoc.id,
      original: clean,
      proposed: buildPolishedProposal(clean, isZh),
      status: "pending",
    };
    setPolishReviews((prev) => [item, ...prev]);
    setActiveAnchor("doc-inline-review");
    window.requestAnimationFrame(() => {
      document.getElementById("doc-inline-review")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
    toast({
      title: isZh ? "已在正文插入 AI 修订对比" : "Inserted interactive AI revision",
      tone: "info",
    });
  };

  const scrollToHeading = (anchorId: string) => {
    setActiveAnchor(anchorId);
    const target = document.getElementById(anchorId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      style={{
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full overflow-x-clip bg-[var(--tone-bg)] antialiased"
    >
      {/* Left Docs Tree Sidebar — Architectural Neutral */}
      {sidebarOpen && (
        <aside className="hidden w-[236px] shrink-0 flex-col gap-3 border-r border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 @3xl:flex">
          <div className="flex items-center justify-between px-1 py-0.5">
            <div className="flex items-center gap-2">
              <ToneMark className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-[-0.015em]">
                {isZh ? "Lumen 研发文档" : "Lumen Engineering"}
              </span>
            </div>
            <ToneBadge tone="secondary">RFC</ToneBadge>
          </div>

          <ToneInput
            value={treeQuery}
            onChange={(e) => setTreeQuery(e.target.value)}
            leadingIcon={<Search size={13} />}
            clearable
            onClear={() => setTreeQuery("")}
            placeholder={isZh ? "筛选文档..." : "Filter docs..."}
          />

          <div className="flex-1 overflow-y-auto">
            <ToneTreeView
              nodes={treeNodes}
              selectedId={activeDoc.id}
              defaultExpanded={["folder-graphics", "folder-sync"]}
              onSelect={(id) => {
                if (DOC_PAGES.some((d) => d.id === id)) {
                  setActiveDocId(id);
                }
              }}
            />
          </div>

          <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 text-[11px] text-[var(--tone-ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={12} />
              <span>{isZh ? "划选正文可批注或 AI 改写" : "Select text to comment or polish"}</span>
            </span>
          </div>
        </aside>
      )}

      {/* Main Editor & Outline Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Sticky Top Bar */}
        <ToneScrollHeader className="z-20 px-4 py-2.5 @3xl:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <ToneButton
                variant="ghost"
                size="icon"
                aria-label={isZh ? "切换目录树" : "Toggle sidebar"}
                onClick={() => setSidebarOpen((v) => !v)}
                className="hidden @3xl:inline-flex"
              >
                <PanelLeft size={14} />
              </ToneButton>
              <ToneBreadcrumb
                items={[
                  { label: isZh ? activeDoc.sectionZh : activeDoc.sectionEn },
                  { label: isZh ? activeDoc.titleZh : activeDoc.titleEn },
                ]}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--tone-ink-secondary)] @3xl:inline-flex">
                <Users size={11} />
                <span>{isZh ? "3 位协作者" : "3 editors"}</span>
              </span>
              <ToneBadge
                variant="plain"
                dot
                tone={activeDoc.id === "crdt-sync" ? "info" : "success"}
              >
                {isZh ? activeDoc.statusZh : activeDoc.statusEn}
              </ToneBadge>
              <ToneButton
                variant="outline"
                size="sm"
                onClick={() => {
                  void navigator.clipboard?.writeText(isZh ? activeDoc.titleZh : activeDoc.titleEn);
                  toast({
                    title: isZh ? "已复制文档链接" : "Document link copied",
                    tone: "success",
                  });
                }}
              >
                <Copy size={12} />
                <span>{isZh ? "分享" : "Share"}</span>
              </ToneButton>
            </div>
          </div>
        </ToneScrollHeader>

        {/* Mobile Quick Doc Switcher (< @3xl) */}
        <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-2 @3xl:hidden">
          {DOC_PAGES.map((doc) => {
            const active = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setActiveDocId(doc.id)}
                className={[
                  "shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors",
                  active
                    ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? doc.titleZh : doc.titleEn}
              </button>
            );
          })}
        </div>

        {/* Content Grid: Center Clean Reading Surface + Right Outline & Comments Rail */}
        <div className="grid flex-1 grid-cols-1 @5xl:grid-cols-[minmax(0,1fr)_240px]">
          <article className="min-w-0 px-4 py-4 @3xl:px-6 @3xl:py-5">
            <div className="mx-auto max-w-[68ch] space-y-5 rounded-[20px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 @3xl:p-7">
              <header className="space-y-2 border-b border-[var(--tone-border)] pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--tone-ink-faint)]">
                  <span className="inline-flex items-center gap-1">
                    <FileEdit size={12} />
                    <span>{isZh ? activeDoc.updatedZh : activeDoc.updatedEn}</span>
                  </span>
                  <span>·</span>
                  <span style={{ fontFamily: "var(--tone-font-mono)" }}>{activeDoc.codeFile}</span>
                </div>
                <h1 className="tone-display-heading text-2xl text-[var(--tone-ink)] @3xl:text-[26px]">
                  {isZh ? activeDoc.titleZh : activeDoc.titleEn}
                </h1>
              </header>

              {/* Selectable Lead + Interactive AI Inline Review Brought Above the Fold */}
              <ToneSelectionToolbar
                locale={locale}
                clearOnAction
                actions={[
                  {
                    id: "comment",
                    label: isZh ? "加批注" : "Comment",
                    icon: <MessageSquarePlus size={12} />,
                    onSelect: handleAddComment,
                  },
                  {
                    id: "polish",
                    label: isZh ? "AI 润色" : "AI Polish",
                    icon: <Sparkles size={12} />,
                    onSelect: handleAiPolish,
                  },
                  {
                    id: "copy",
                    label: isZh ? "复制" : "Copy",
                    icon: <Check size={12} />,
                    onSelect: (text) => {
                      void navigator.clipboard?.writeText(text);
                      toast({ title: isZh ? "已复制选区" : "Copied selection", tone: "success" });
                    },
                  },
                ]}
              >
                <ToneProse className="space-y-4">
                  <p className="text-[14.5px] leading-relaxed text-[var(--tone-ink)]">
                    {isZh ? activeDoc.leadZh : activeDoc.leadEn}
                  </p>

                  {/* Interactive AI Inline Review Right Near Top of Document */}
                  <section
                    id="doc-inline-review"
                    className="not-prose scroll-mt-20 space-y-2.5 pt-1"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-xs font-semibold tracking-wide text-[var(--tone-ink-muted)] uppercase">
                        {isZh ? "行内评审建议" : "Inline Review"}
                      </h2>
                      <ToneBadge tone={currentReviewStatus === "accepted" ? "success" : "ai"} dot>
                        {currentReviewStatus === "accepted"
                          ? isZh
                            ? "已采纳"
                            : "Accepted"
                          : currentReviewStatus === "reverted"
                            ? isZh
                              ? "已还原"
                              : "Reverted"
                            : isZh
                              ? "待确认"
                              : "Pending"}
                      </ToneBadge>
                    </div>

                    {docPolishReviews.map((pr) => (
                      <ToneInlineReview
                        key={pr.id}
                        original={pr.original}
                        proposed={pr.proposed}
                        confidence={0.93}
                        source={{ label: isZh ? "AI 划词润色" : "AI Selection Polish" }}
                        rationale={
                          isZh
                            ? "基于你刚刚划选的正文句段实时生成的工程表述优化。"
                            : "Generated directly from your highlighted paragraph selection."
                        }
                        status={pr.status}
                        onStatusChange={(next) => {
                          setPolishReviews((prev) =>
                            prev.map((r) => (r.id === pr.id ? { ...r, status: next } : r))
                          );
                          toast({
                            title:
                              next === "accepted"
                                ? isZh
                                  ? "已采纳 AI 润色修订"
                                  : "Accepted AI polish"
                                : isZh
                                  ? "已保留原句"
                                  : "Kept original phrasing",
                            tone: next === "accepted" ? "success" : "neutral",
                          });
                        }}
                        locale={locale}
                      />
                    ))}

                    <ToneInlineReview
                      original={isZh ? activeDoc.reviewOriginalZh : activeDoc.reviewOriginalEn}
                      proposed={isZh ? activeDoc.reviewProposedZh : activeDoc.reviewProposedEn}
                      confidence={0.96}
                      source={{ label: activeDoc.codeFile }}
                      rationale={isZh ? activeDoc.reviewRationaleZh : activeDoc.reviewRationaleEn}
                      status={currentReviewStatus}
                      onStatusChange={(next) => {
                        setReviewStatuses((prev) => ({ ...prev, [activeDoc.id]: next }));
                        toast({
                          title:
                            next === "accepted"
                              ? isZh
                                ? "已应用文档修订"
                                : "Revision applied"
                              : isZh
                                ? "已还原原文"
                                : "Reverted to original",
                          tone: next === "accepted" ? "success" : "neutral",
                        });
                      }}
                      locale={locale}
                    />
                  </section>

                  {activeDoc.sections.map((sec) => (
                    <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-2.5 pt-2">
                      <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                        {isZh ? sec.headingZh : sec.headingEn}
                      </h2>
                      {(isZh ? sec.paragraphsZh : sec.paragraphsEn).map((para) => (
                        <p key={para} className="leading-relaxed text-[var(--tone-ink-secondary)]">
                          {para}
                        </p>
                      ))}
                    </section>
                  ))}
                </ToneProse>
              </ToneSelectionToolbar>

              {/* Syntax-Highlighted Code Reference */}
              <section id="doc-code-ref" className="scroll-mt-20">
                <ToneCodeBlock
                  key={activeDoc.id}
                  locale={locale}
                  tabs={[{ id: activeDoc.id, label: activeDoc.codeFile, code: activeDoc.code }]}
                />
              </section>
            </div>
          </article>

          {/* Right Interactive Outline & Comments Rail */}
          <aside className="hidden flex-col gap-5 border-l border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 @5xl:flex">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold tracking-wider text-[var(--tone-ink-faint)] uppercase">
                {isZh ? "大纲" : "On this page"}
              </div>
              <nav aria-label={isZh ? "文档大纲" : "Document outline"} className="space-y-1">
                {outlineItems.map((item, i) => {
                  const active = activeAnchor === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToHeading(item.id)}
                      className={[
                        "tone-focus flex w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-xs transition-colors",
                        active
                          ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="tone-tabular font-mono text-[10px] text-[var(--tone-ink-faint)]">
                        0{i + 1}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2.5 border-t border-[var(--tone-border)] pt-4">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-[var(--tone-ink-faint)] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <History size={12} />
                  <span>{isZh ? "批注" : "Comments"}</span>
                </span>
                <span className="tone-tabular font-mono">{docComments.length}</span>
              </div>
              {docComments.length === 0 ? (
                <p className="text-xs text-[var(--tone-ink-faint)]">
                  {isZh ? "划选左侧正文添加批注" : "Highlight text to comment"}
                </p>
              ) : (
                <div className="space-y-2">
                  {docComments.map((c) => (
                    <div
                      key={c.id}
                      className="space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[var(--tone-ink-faint)]">
                        <span className="font-medium text-[var(--tone-ink)]">{c.author}</span>
                        <span>{c.time}</span>
                      </div>
                      <p className="line-clamp-2 border-l-2 border-[var(--tone-border-strong)] pl-2 text-[11px] text-[var(--tone-ink-secondary)]">
                        {c.quote}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function ToneDocsShowcase({ locale = "zh" }: { locale?: Locale }) {
  return (
    <ToneLocaleProvider locale={locale}>
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster position="bottom-right">
            <DocsShowcaseInner locale={locale} />
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </ToneLocaleProvider>
  );
}
