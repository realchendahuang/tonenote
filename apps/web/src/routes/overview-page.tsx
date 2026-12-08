import {
  GlassSlideToConfirm,
  TONE_SWEEP_DEFAULTS,
  toneSweepFrom,
  toneUpstreamPullPage,
  toneUpstreamSweepPage,
  type ToneSweepFrom,
} from "@registry/systems/brands/tone/modules/glass-liquid";
import { Link, useRouter } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import * as React from "react";
import { SiteCodeBlock, SiteInstallCommand } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { getLocalizedComponentDetailRoute, getLocalizedComponentsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const GLASS_REGISTRY_URL = "https://tonenote.chendahuang.com/r/tone/glass.json";

/**
 * Exact upstream LANDING_TURN parameters from bilalgursen/liquid-glass site/landing-turn.ts:
 * ring opens from where the slide ended, colour edges fade quickly, and the slide itself
 * sinks with the page once confirmed after a 380ms beat for the checkmark light.
 */
const LANDING_TURN = {
  from: "center" as ToneSweepFrom,
  colors: null as readonly string[] | null,
  tune: { edge: 30, tones: 0.15, linger: 0.3, sink: 1, beat: 380 },
};

const USAGE_SNIPPET = `import {
  ToneButton,
  ToneSegmentedControl,
} from '@/components/tone/ui'

<ToneSegmentedControl
  ariaLabel="View"
  value={view}
  onChange={setView}
  options={[
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]}
/>
<ToneButton variant="glass">
  Save
</ToneButton>`;

/** Pure CSS entrance delay & rise offset (plays once per session). */
const at = (delay: number, rise?: string): React.CSSProperties =>
  ({ "--d": `${delay}s`, ...(rise ? { "--rise": rise } : {}) }) as React.CSSProperties;

const H2_CLS =
  "site-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-[var(--site-fg)] sm:text-[48px]";

export function OverviewPage() {
  const { locale, openDeliveryFor } = useGallery();
  const router = useRouter();
  const isZh = locale === "zh";
  const slideWrapRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    document.title = isZh
      ? "Tone UI — 折弯页面的液态玻璃 React 组件系统"
      : "Tone UI — Glass that bends the page";
  }, [isZh]);

  // Mark entrance played once per session so back navigation never replays the blur-in.
  React.useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute("data-entered", "");
      try {
        window.sessionStorage.setItem("tone-entered", "1");
      } catch {
        // Ignore restricted sessionStorage.
      }
    }, 2600);
    return () => window.clearTimeout(id);
  }, []);

  // Wire upstream's real `pullPage`: as the visitor pulls the hero thumb, the entire page
  // leans softly inward around the slide track.
  React.useEffect(() => {
    const pill = slideWrapRef.current?.querySelector('[role="slider"]');
    if (!pill) return;
    return toneUpstreamPullPage(pill, LANDING_TURN.from);
  }, []);

  const openComponents = React.useCallback(async () => {
    const target = getLocalizedComponentsRoute(locale);
    const loaded = router.preloadRoute({ to: target }).catch(() => {});
    const pill = slideWrapRef.current?.querySelector('[role="slider"]');
    if (pill) {
      const work = Promise.all([
        loaded,
        new Promise<void>((resolve) => window.setTimeout(resolve, TONE_SWEEP_DEFAULTS.gather)),
      ]);
      const played = toneUpstreamSweepPage({
        ...toneSweepFrom(pill, LANDING_TURN.from),
        under: null,
        colors: LANDING_TURN.colors,
        tune: LANDING_TURN.tune,
        work,
        change: () => router.navigate({ to: target }),
      });
      if (played) return work;
    }
    await loaded;
    window.setTimeout(() => {
      void router.navigate({ to: target });
    }, 520);
  }, [locale, router]);

  const facts = isZh
    ? [
        { stat: "Base UI", title: "无障碍底座" },
        { stat: "1", title: "个 WebGL2 上下文" },
        { stat: "CSS", title: "自动优雅退回" },
      ]
    : [
        { stat: "Base UI", title: "for behaviour" },
        { stat: "1", title: "WebGL2 context" },
        { stat: "CSS", title: "when it can't" },
      ];

  return (
    // Pulled up under the transparent header so the vertical rails run straight to the top edge.
    <main className="-mt-16">
      {/* ── Section 1: Hero — One Promise, One Glass ── */}
      <section className="relative overflow-hidden">
        <div className={`${column} bg-[var(--site-bg)]`}>
          <div className="relative flex min-h-[max(560px,100svh)] flex-col items-center justify-center px-4 pt-28 pb-20 text-center sm:px-5 sm:pt-32 sm:pb-24">
            <h1 className="site-display text-[44px] leading-[1.0] tracking-[-0.018em] text-balance text-[var(--site-fg)] sm:text-[clamp(48px,7.2vw,104px)] sm:whitespace-nowrap">
              <span className="enter -m-6 block p-6" style={at(0.35)}>
                {isZh ? "折弯页面的液态玻璃。" : "Glass that bends the page."}
              </span>
            </h1>

            {/* The single glass object on the landing page: slide it and the distortion wave opens docs. */}
            <div
              ref={slideWrapRef}
              className="enter mt-14 flex w-full justify-center"
              style={at(0.6, "12px")}
            >
              <div
                data-sweep-keep=""
                className="-mx-20 -mt-8 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-8 pb-28"
              >
                <GlassSlideToConfirm
                  size="xl"
                  fill={false}
                  pendingLabel={isZh ? "正在打开…" : "Opening…"}
                  successLabel={isZh ? "正在打开…" : "Opening…"}
                  onConfirm={openComponents}
                >
                  {isZh ? "滑动探索组件" : "Slide to explore"}
                </GlassSlideToConfirm>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: The Components — Quiet Line of Names (Live Tiles Live on /components) ── */}
      <FrameSection inner="px-6 pt-24 pb-32 sm:pt-28 md:pb-40">
        <h2 className={`${H2_CLS} mx-auto text-center`}>{isZh ? "组件" : "Components"}</h2>

        <ul className="mx-auto mt-10 flex max-w-[52rem] flex-wrap justify-center gap-x-5 gap-y-2.5 text-[length:var(--text-body)] text-[var(--site-muted-fg)]">
          {LIQUID_GLASS_SHOWCASE.map((item) => (
            <li key={item.slug}>
              <Link
                to={getLocalizedComponentDetailRoute(locale)}
                params={{ name: item.slug }}
                className="transition-colors duration-150 hover:text-[var(--site-fg)]"
              >
                {isZh ? item.title.zh.replace(/\s+\S+$/, "") : item.title.en}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to={getLocalizedComponentsRoute(locale)}
              className="group inline-flex items-center gap-1 font-medium text-[var(--site-fg)]"
            >
              <span>{isZh ? "全部组件" : "All components"}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </li>
        </ul>
      </FrameSection>

      {/* ── Section 3: Facts — Three Bold Figures & Generous Architectural Air ── */}
      <FrameSection inner="px-6 py-28 sm:px-10 md:py-40">
        <h2 className={`${H2_CLS} mx-auto max-w-[20ch] text-center`}>
          {isZh ? "安静地待在一边" : "Built to stay out of your way"}
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
          {facts.map((item) => (
            <div key={item.stat} className="flex flex-col items-center text-center">
              <p className="text-[56px] leading-none font-semibold tracking-[-0.05em] text-[var(--site-fg)] tabular-nums sm:text-[76px]">
                {item.stat}
              </p>
              <p className="mt-4 text-[length:var(--text-lead)] font-medium tracking-[-0.01em] text-[var(--site-muted-fg)]">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </FrameSection>

      {/* ── Section 4: Install — Inset Panel Rising Gently Out of the Ground ── */}
      <FrameSection id="start" className="scroll-mt-14" inner="p-2 sm:p-3">
        <div className="rounded-[28px] bg-[linear-gradient(to_bottom,var(--site-bg),var(--site-muted)_420px)] px-6 pt-24 pb-14 sm:px-12 md:pt-32 md:pb-16">
          <div className="mx-auto flex max-w-[34rem] flex-col items-center text-center">
            <h2 className={H2_CLS}>{isZh ? "一条命令安装" : "Install in one command"}</h2>
          </div>

          <div className="mx-auto mt-14 grid max-w-[1040px] gap-5 md:grid-cols-[5fr_6fr] md:items-start">
            <div className="flex min-w-0 flex-col gap-4">
              <SiteInstallCommand registryUrl={GLASS_REGISTRY_URL} locale={locale} />
              <div className="px-1">
                <button
                  type="button"
                  onClick={() => openDeliveryFor("tone")}
                  className="cursor-pointer text-[length:var(--text-ui)] text-[var(--site-muted-fg)] underline decoration-[var(--site-border-strong)] underline-offset-4 transition-colors hover:text-[var(--site-fg)] hover:decoration-[var(--site-fg)]"
                >
                  {isZh ? "llms.txt · Remote MCP" : "llms.txt · Remote MCP"}
                </button>
              </div>
            </div>

            <SiteCodeBlock
              code={USAGE_SNIPPET}
              title="toolbar.tsx"
              locale={locale}
              className="min-w-0"
            />
          </div>
        </div>
      </FrameSection>
    </main>
  );
}
