import { Activity, ArrowUpDown, FlaskConical, Microscope, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  SolBadge,
  SolButton,
  SolChannelPicker,
  SolIcon,
  SolInput,
  SolNotebookCell,
  SolTabs,
  solChannelClass,
  type SolChannelId,
  type SolCodeLine,
  type SolLocale,
} from "../primitives";

type Discipline = "all" | "optics" | "climate" | "genomics";

interface SimulationRun {
  id: string;
  discipline: Exclude<Discipline, "all">;
  title: { zh: string; en: string };
  solver: string;
  residual: number;
  iterations: number;
  status: "converged" | "running" | "diverged";
  code: SolCodeLine[];
}

const SIMULATION_RUNS: SimulationRun[] = [
  {
    id: "HLB-OPT-402",
    discipline: "optics",
    title: { zh: "CIELAB 等距色度空间映射", en: "CIELAB Isotropic Chromaticity Map" },
    solver: "Spectral-RK4",
    residual: 0.00014,
    iterations: 1280,
    status: "converged",
    code: [
      { tokens: [{ text: "# HLB-OPT-402 · Spectral Calibration Run", tone: "muted" }] },
      {
        tokens: [
          { text: "solver ", tone: "green" },
          { text: "= SpectralRK4(tol=", tone: "plain" },
          { text: "1.4e-4", tone: "orange" },
          { text: ", gamut=", tone: "plain" },
          { text: ":sRGB", tone: "cyan" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "result ", tone: "blue" },
          { text: "= solve(solver, L_grid=", tone: "plain" },
          { text: "15:5:97", tone: "violet" },
          { text: ")", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "HLB-CLM-118",
    discipline: "climate",
    title: { zh: "北极海冰反照率辐射耦合模型", en: "Arctic Albedo Radiative Coupling" },
    solver: "FiniteVol-3D",
    residual: 0.00285,
    iterations: 4820,
    status: "running",
    code: [
      { tokens: [{ text: "# HLB-CLM-118 · Albedo Flux Balance", tone: "muted" }] },
      {
        tokens: [
          { text: "flux ", tone: "blue" },
          { text: "= radiative_step(albedo=", tone: "plain" },
          { text: "0.62", tone: "orange" },
          { text: ", dt=", tone: "plain" },
          { text: "3600", tone: "violet" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@info ", tone: "yellow" },
          { text: '"residual stabilizing"', tone: "green" },
          { text: " err=", tone: "plain" },
          { text: "0.00285", tone: "cyan" },
        ],
      },
    ],
  },
  {
    id: "HLB-GEN-809",
    discipline: "genomics",
    title: { zh: "单细胞转录组稀疏降维核", en: "Single-Cell Sparse RNA Manifold" },
    solver: "SparsePCA-L1",
    residual: 0.00041,
    iterations: 940,
    status: "converged",
    code: [
      { tokens: [{ text: "# HLB-GEN-809 · Sparse Manifold Projection", tone: "muted" }] },
      {
        tokens: [
          { text: "embedding ", tone: "blue" },
          { text: "= sparse_pca(counts, k=", tone: "plain" },
          { text: "16", tone: "orange" },
          { text: ", l1=", tone: "plain" },
          { text: "0.08", tone: "violet" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "verify_variance(embedding, min_r2=", tone: "plain" },
          { text: "0.94", tone: "cyan" },
          { text: ")", tone: "plain" },
        ],
      },
    ],
  },
  {
    id: "HLB-OPT-519",
    discipline: "optics",
    title: { zh: "干涉仪相位漂移非线性拟合", en: "Interferometer Phase Drift Fit" },
    solver: "Gauss-Newton",
    residual: 0.1482,
    iterations: 300,
    status: "diverged",
    code: [
      { tokens: [{ text: "# HLB-OPT-519 · Phase Drift Warning", tone: "muted" }] },
      {
        tokens: [
          { text: "fit ", tone: "blue" },
          { text: "= gauss_newton(phase_obs, damping=", tone: "plain" },
          { text: "0.001", tone: "orange" },
          { text: ")", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "@error ", tone: "red" },
          { text: '"Jacobian singular at step 300"', tone: "red" },
        ],
      },
    ],
  },
];

function statusTone(status: SimulationRun["status"]) {
  if (status === "converged") return "green" as const;
  if (status === "running") return "yellow" as const;
  return "red" as const;
}

export default function SolarizedPrecisionWorkspace({ locale = "zh" }: { locale?: SolLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SolChannelId>("cyan");
  const [discipline, setDiscipline] = React.useState<Discipline>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>("HLB-OPT-402");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIMULATION_RUNS.filter((run) => {
      if (discipline !== "all" && run.discipline !== discipline) return false;
      if (!q) return true;
      return (
        run.id.toLowerCase().includes(q) ||
        run.solver.toLowerCase().includes(q) ||
        run.title.zh.toLowerCase().includes(q) ||
        run.title.en.toLowerCase().includes(q)
      );
    }).sort((a, b) => (sortAsc ? a.residual - b.residual : b.residual - a.residual));
  }, [discipline, query, sortAsc]);

  const activeRun = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className={`sol-root ${solChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Bar */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="sol-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
              {isZh ? "HELIOLAB MATRIX · 数值实验队列" : "HELIOLAB MATRIX · SIMULATION LEDGER"}
            </div>
            <h1 className="sol-serif mt-0.5 text-2xl font-semibold text-[var(--sol-ink)] sm:text-3xl">
              {isZh ? "多学科计算实验工作台" : "Multi-Discipline Computation Matrix"}
            </h1>
          </div>
          <SolChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </header>

        {/* Filter & Search Toolbar */}
        <div className="sol-card mb-6 flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between">
          <SolTabs<Discipline>
            value={discipline}
            onChange={setDiscipline}
            options={[
              { value: "all", label: isZh ? "全部" : "ALL", count: String(SIMULATION_RUNS.length) },
              { value: "optics", label: isZh ? "光学" : "OPTICS", count: "2" },
              { value: "climate", label: isZh ? "气候" : "CLIMATE", count: "1" },
              { value: "genomics", label: isZh ? "基因组" : "GENOMICS", count: "1" },
            ]}
          />

          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 md:max-w-md md:justify-end">
            <div className="relative min-w-0 flex-1">
              <SolInput
                aria-label={isZh ? "检索实验编号或求解器" : "Filter run ID or solver"}
                placeholder={isZh ? "搜索 HLB- / 求解器..." : "Search HLB- / solver..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                mono
              />
            </div>
            <SolButton size="sm" variant="surface" onClick={() => setSortAsc((v) => !v)}>
              <SolIcon icon={ArrowUpDown} size="xs" />
              <span>{sortAsc ? (isZh ? "残差升序" : "Res ↑") : isZh ? "残差降序" : "Res ↓"}</span>
            </SolButton>
          </div>
        </div>

        {/* Main Split: Tabular Matrix + Live Inspector */}
        {filtered.length === 0 ? (
          <div className="sol-card flex flex-col items-center justify-center px-6 py-14 text-center">
            <SolIcon icon={Search} size="lg" className="mb-3 text-[var(--sol-accent-text)]" />
            <h2 className="sol-serif text-xl font-semibold text-[var(--sol-ink)]">
              {isZh ? "当前筛选条件下无匹配实验记录" : "No Simulation Runs Match This Filter"}
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--sol-ink-sub)]">
              {isZh
                ? "请重置学科标签或清空检索词，以恢复完整的光学、气候与基因组实验矩阵。"
                : "Reset the discipline tab or clear your search term to restore the full simulation matrix."}
            </p>
            <SolButton
              size="sm"
              variant="accent"
              className="mt-5"
              onClick={() => {
                setDiscipline("all");
                setQuery("");
              }}
            >
              <SolIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置全部筛选" : "Reset All Filters"}</span>
            </SolButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Scrollable Tabular Matrix */}
            <div className="sol-card min-w-0 overflow-hidden lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--sol-border)] bg-[var(--sol-bg-highlight)] px-4 py-2.5">
                <span className="sol-mono text-[11px] font-semibold text-[var(--sol-ink)]">
                  {isZh ? `实验账本 (${filtered.length})` : `RUN LEDGER (${filtered.length})`}
                </span>
                <SolBadge tone="accent">
                  <SolIcon icon={Activity} size="xs" />
                  <span>TABULAR-NUMS</span>
                </SolBadge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="sol-mono border-b border-[var(--sol-border)] bg-[var(--sol-bg-recess)] text-[10px] uppercase text-[var(--sol-ink-muted)]">
                      <th className="px-4 py-2.5 font-semibold">ID</th>
                      <th className="px-4 py-2.5 font-semibold">
                        {isZh ? "实验课题" : "Experiment"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "求解器" : "Solver"}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {isZh ? "残差 Δ" : "Residual"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((run) => {
                      const selected = activeRun?.id === run.id;
                      return (
                        <tr
                          key={run.id}
                          onClick={() => setSelectedId(run.id)}
                          style={{
                            backgroundColor: selected ? "var(--sol-accent-soft)" : "transparent",
                          }}
                          className="sol-transition cursor-pointer border-b border-[var(--sol-border-faint)] hover:bg-[var(--sol-bg-highlight)]"
                        >
                          <td className="sol-mono px-4 py-3 font-semibold text-[var(--sol-accent-text)]">
                            {run.id}
                          </td>
                          <td className="px-4 py-3 font-medium text-[var(--sol-ink)]">
                            {isZh ? run.title.zh : run.title.en}
                          </td>
                          <td className="sol-mono px-4 py-3 text-[var(--sol-ink-sub)]">
                            {run.solver}
                          </td>
                          <td className="sol-mono px-4 py-3 text-right text-[var(--sol-ink)]">
                            {run.residual.toFixed(5)}
                          </td>
                          <td className="px-4 py-3">
                            <SolBadge tone={statusTone(run.status)}>
                              {run.status.toUpperCase()}
                            </SolBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Inspector Column */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              {activeRun ? (
                <>
                  <div className="sol-card p-4">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <SolBadge tone="blue">
                        <SolIcon icon={Microscope} size="xs" />
                        <span>{activeRun.id}</span>
                      </SolBadge>
                      <SolBadge tone={statusTone(activeRun.status)}>
                        {activeRun.status.toUpperCase()}
                      </SolBadge>
                    </div>
                    <h2 className="sol-serif text-xl font-semibold text-[var(--sol-ink)]">
                      {isZh ? activeRun.title.zh : activeRun.title.en}
                    </h2>
                    <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[var(--sol-border-faint)] pt-3">
                      <div>
                        <div className="sol-mono text-[10px] text-[var(--sol-ink-muted)]">
                          {isZh ? "迭代步数" : "ITERATIONS"}
                        </div>
                        <div className="sol-mono mt-0.5 text-base font-semibold text-[var(--sol-ink)]">
                          {activeRun.iterations.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="sol-mono text-[10px] text-[var(--sol-ink-muted)]">
                          {isZh ? "最终残差" : "FINAL RESIDUAL"}
                        </div>
                        <div className="sol-mono mt-0.5 text-base font-semibold text-[var(--sol-accent-text)]">
                          {activeRun.residual.toExponential(2)}
                        </div>
                      </div>
                    </div>
                  </div>

                  <SolNotebookCell
                    cellTag="KERNEL"
                    filename={`${activeRun.id.toLowerCase()}.jl`}
                    statusLabel={activeRun.solver}
                    lines={activeRun.code}
                    footer={
                      <div className="sol-mono flex items-center justify-between text-[10px] text-[var(--sol-ink-muted)]">
                        <span className="inline-flex items-center gap-1.5 text-[var(--sol-accent-text)]">
                          <SolIcon icon={FlaskConical} size="xs" />
                          <span>{isZh ? "可复现快照已锁定" : "Reproducible snapshot locked"}</span>
                        </span>
                        <span>SEED 0x2A98</span>
                      </div>
                    }
                  />
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
