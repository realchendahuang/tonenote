import { Link } from "@tanstack/react-router";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { ArrowRight, ExternalLink } from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

export function AboutPage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);

  React.useEffect(() => {
    document.title = locale === "zh" ? "关于 ｜ ToneNote · 氛围手册" : "About — ToneNote";
  }, [locale]);

  const stats = React.useMemo(() => {
    const total = tonenoteGalleryIndex.brands.length;
    const brandCount = tonenoteGalleryIndex.brands.filter((b) => b.kind === "brand").length;
    const movementCount = total - brandCount;
    const totalScenes = tonenoteGalleryIndex.brands.reduce((acc, b) => acc + b.sceneCount, 0);
    return { total, brandCount, movementCount, totalScenes };
  }, []);

  const principles =
    locale === "zh"
      ? [
          {
            no: "01",
            title: "所见即所得，预览即源码",
            body: "每一套设计系统都不是静态截图或凭空臆想的规则清单。你在展馆里点开全屏试玩的页面，与喂给 Coding Agent 的 SKILL.md、tokens.css、primitives.tsx 和 examples/*.tsx 源自同一份真实代码。",
          },
          {
            no: "02",
            title: "给足上下文，零侵入老项目",
            body: "不强迫用重型 CLI 覆盖组件库，也不堆砌各自为政的散装模板。我们相信好的 AI 协作是 Context-first：人凭直觉挑定氛围，AI 按渐进式路由按需阅读，贴合你原有的技术栈与状态逻辑自然落地。",
          },
          {
            no: "03",
            title: "Clean-room 开源与字体合规",
            body: "全站所有品牌设计系统均标注为 Unofficial Clean-room Open-Source Study：零原厂商标矢量 Logo、零闭源专有字体二进制文件、全部业务文案原创构建，并为每套系统实测标定光学等效的开源字型替代栈。",
          },
          {
            no: "04",
            title: "中英混排同样不将就",
            body: "再经典的英文设计系统，直接落到中文界面也容易行距拥挤、数字抖动。所有上下文端点原生支持 ?cjk=1 按需注入中文字体回退、1.72 呼吸行高与 tabular-nums 等宽数字护栏。",
          },
        ]
      : [
          {
            no: "01",
            title: "What you preview is what the AI reads",
            body: "Every system is backed by live, runnable React and Tailwind source. The interactive scenes you inspect fullscreen are the exact same files delivered to coding agents—eliminating spec-to-code drift.",
          },
          {
            no: "02",
            title: "Context-first, never invasive",
            body: "Instead of heavy template scaffolding or mismatched component marketplaces, ToneNote delivers progressive context packs (SKILL.md + DESIGN.md + tokens.css + scenes) that adapt cleanly to your existing codebase.",
          },
          {
            no: "03",
            title: "Clean-room & open typography",
            body: "Every brand entry is an Unofficial Clean-room Open-Source Study with zero trademarked logos or proprietary font binaries—paired with optically calibrated open-source font stacks and original copy.",
          },
          {
            no: "04",
            title: "First-class CJK mixed typography",
            body: "Append ?cjk=1 to any endpoint to inject calibrated CJK fallback stacks, 1.72 reading line-height, balanced headings, and tabular-nums alignment without bloating default English packs.",
          },
        ];

  return (
    <div className="mx-auto max-w-3xl space-y-12 py-2 sm:py-4">
      {/* Editorial Preface */}
      <section className="space-y-5">
        <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--gallery-faint)] uppercase">
          {locale === "zh" ? "TONENOTE · 氛围手册" : "ABOUT TONENOTE"}
        </p>

        <h1
          style={{ fontFamily: "var(--gallery-font-serif)" }}
          className="text-3xl leading-[1.24] font-normal tracking-[-0.01em] text-[var(--gallery-ink)] sm:text-[38px]"
        >
          {copy.brand.slogan}
        </h1>

        <div className="space-y-4 text-[14.5px] leading-[1.8] text-[var(--gallery-secondary)]">
          {locale === "zh" ? (
            <>
              <p>
                在 AI
                编程时代，写出一个“能跑的界面”已经不再困难，难的是写得有质感。人的审美直觉其实很准——看到温暖克制的纸面衬线、通透克制的液态玻璃、或者秩序分明的暖石工作台，几秒钟就能分辨出“对，我要的就是这种氛围”。
              </p>
              <p>
                但好界面的感觉往往很难用几句自然语言向 AI
                讲清。缺少精准色阶、表面语法、字重阶梯与真实样板时，模型很容易落入千篇一律的 AI
                Slop：刺眼的紫蓝渐变、生硬圆角和失衡的信息密度。
              </p>
              <p>
                <strong className="font-medium text-[var(--gallery-ink)]">
                  ToneNote · 氛围手册
                </strong>{" "}
                想同时做好两件事：一方面，它是一座安静的视觉展馆，收藏值得反复细品的标杆品牌系统与设计美学流派；另一方面，它是一本写给人类与
                Coding Agent 共读的实用手册——你用眼睛挑定「氛围」，AI 翻开同源「手册」照章落地。
              </p>
            </>
          ) : (
            <>
              <p>
                In the era of AI coding, shipping a working UI is easy—shipping one with genuine
                craft is still hard. Humans can recognize great visual taste in seconds, yet
                describing warmth, optical clarity, or typographic restraint in a short prompt
                rarely stops models from drifting into generic AI slop.
              </p>
              <p>
                <strong className="font-medium text-[var(--gallery-ink)]">ToneNote</strong> bridges
                both sides: a quiet gallery of iconic brand design systems and visual aesthetic
                movements for humans to browse, paired with source-of-truth context packs that
                coding agents can read progressively and follow faithfully.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Live Catalog Metrics */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          {
            value: String(stats.total),
            label: locale === "zh" ? "收录设计系统" : "Curated Systems",
          },
          {
            value: String(stats.brandCount),
            label: locale === "zh" ? "标杆品牌系统" : "Brand Systems",
          },
          {
            value: String(stats.movementCount),
            label: locale === "zh" ? "视觉美学流派" : "Aesthetic Movements",
          },
          {
            value: String(stats.totalScenes),
            label: locale === "zh" ? "同源交互场景" : "Live Code Scenes",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4"
          >
            <div className="font-mono text-2xl font-medium text-[var(--gallery-ink)] tabular-nums">
              {item.value}
            </div>
            <div className="mt-1 text-xs text-[var(--gallery-muted)]">{item.label}</div>
          </div>
        ))}
      </section>

      {/* Four Design Principles */}
      <section className="space-y-4">
        <h2 className="text-sm font-medium text-[var(--gallery-ink)]">
          {locale === "zh" ? "四条坚持" : "Core Principles"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((item) => (
            <article
              key={item.no}
              className="rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5"
            >
              <span className="font-mono text-[11px] text-[var(--gallery-faint)]">{item.no}</span>
              <h3 className="mt-1.5 text-sm font-medium text-[var(--gallery-ink)]">{item.title}</h3>
              <p className="mt-2 text-xs leading-[1.75] text-[var(--gallery-secondary)]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Open Source & Next Actions */}
      <section className="flex flex-col gap-4 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-sm font-medium text-[var(--gallery-ink)]">
            {locale === "zh" ? "MIT 协议完全开源" : "Open-Source under MIT License"}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--gallery-muted)]">
            {locale === "zh"
              ? "欢迎在 GitHub 查阅源码、提交新的品牌系统或设计美学流派，一起扩充这本氛围手册。"
              : "Inspect the registry, propose new brand studies or aesthetic movements, and build with us on GitHub."}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            to="/$lang"
            params={{ lang: locale }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gallery-ink)] px-4 py-2 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
          >
            <span>
              {locale === "zh" ? `浏览 ${stats.total} 套氛围` : `Browse ${stats.total} Systems`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <a
            href="https://github.com/realchendahuang/tonenote"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-2 text-xs font-medium text-[var(--gallery-ink)] hover:bg-[var(--gallery-subtle)]"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
