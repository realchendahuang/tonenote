import { Link } from "@tanstack/react-router";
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
            title: "品牌参考与风格主题各归其位",
            body: "品牌参考坚持 Unofficial Clean-room 净室研读，零原厂商标矢量与闭源字体二进制；风格主题则从艺术流派、材质工艺与复古文化自由演绎，无品牌包袱、不撞脸、可直接二创落地。",
          },
          {
            no: "04",
            title: "中英混排同样不将就",
            body: "再经典的英文界面语言，直接落到中文场景也容易行距拥挤、数字抖动。所有上下文端点原生支持 ?cjk=1 按需注入中文字体回退、1.72 呼吸行高与 tabular-nums 等宽数字护栏。",
          },
        ]
      : [
          {
            no: "01",
            title: "What you preview is what the AI reads",
            body: "Every pack is backed by live, runnable React and Tailwind source. The interactive scenes you inspect fullscreen are the exact same files delivered to coding agents—eliminating spec-to-code drift.",
          },
          {
            no: "02",
            title: "Context-first, never invasive",
            body: "Instead of heavy template scaffolding or mismatched component marketplaces, ToneNote delivers progressive context packs (SKILL.md + DESIGN.md + tokens.css + scenes) that adapt cleanly to your existing codebase.",
          },
          {
            no: "03",
            title: "Clear separation of Brand References & Style Themes",
            body: "Brand References are Unofficial Clean-room Open-Source Studies with zero trademarked logos or proprietary font binaries; Style Themes distill visual movements, craft materials, and retro computing into distinctive non-brand UI systems.",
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
                想同时做好两件事：一方面，它是一座安静的视觉展馆，将「品牌参考」与「风格主题」分馆陈列，让你按意图快速找到心仪气质；另一方面，它是一本写给人类与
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
                both sides: a quiet gallery separating real-world Brand References from non-brand
                Style Themes for humans to browse cleanly, paired with source-of-truth context packs
                that coding agents read progressively and follow faithfully.
              </p>
            </>
          )}
        </div>
      </section>

      {/* Dual Galleries Overview */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/$lang/brands"
          params={{ lang: locale }}
          className="group flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
        >
          <div className="space-y-2">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--gallery-faint)] uppercase">
              01 · BRAND REFERENCES
            </span>
            <h2 className="text-base font-medium text-[var(--gallery-ink)]">
              {copy.home.galleries.brand}
            </h2>
            <p className="text-xs leading-[1.75] text-[var(--gallery-muted)]">
              {copy.home.galleryDescriptions.brand}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--gallery-ink)] group-hover:opacity-75">
            <span>{locale === "zh" ? "逛品牌参考" : "Explore Brand References"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          to="/$lang/themes"
          params={{ lang: locale }}
          className="group flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
        >
          <div className="space-y-2">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--gallery-faint)] uppercase">
              02 · STYLE THEMES
            </span>
            <h2 className="text-base font-medium text-[var(--gallery-ink)]">
              {copy.home.galleries.theme}
            </h2>
            <p className="text-xs leading-[1.75] text-[var(--gallery-muted)]">
              {copy.home.galleryDescriptions.theme}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--gallery-ink)] group-hover:opacity-75">
            <span>{locale === "zh" ? "逛风格主题" : "Explore Style Themes"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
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
              ? "欢迎在 GitHub 查阅源码、提交新的品牌参考或风格主题，一起扩充这本氛围手册。"
              : "Inspect the registry, propose new Brand References or Style Themes, and build with us on GitHub."}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            to="/$lang/brands"
            params={{ lang: locale }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--gallery-ink)] px-4 py-2 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
          >
            <span>{locale === "zh" ? "浏览展馆" : "Open Gallery"}</span>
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
