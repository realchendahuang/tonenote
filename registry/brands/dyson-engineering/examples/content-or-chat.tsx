import { BookOpen, Cpu, MessageSquare, Send, Volume2, Wind } from "lucide-react";
import * as React from "react";
import { AeroVortexMark, DysonBadge, DysonButton, DysonCard, DysonSegmented } from "../primitives";

type DossierChapter = "impeller" | "cyclone" | "baffle";

interface LabNote {
  id: string;
  author: string;
  role: string;
  time: string;
  tag: "acoustic" | "airflow" | "cmf";
  body: string;
}

export default function DysonContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [chapter, setChapter] = React.useState<DossierChapter>("impeller");
  const [draft, setDraft] = React.useState("");
  const [notes, setNotes] = React.useState<LabNote[]>([
    {
      id: "N-01",
      author: "Dr. H. Vance",
      role: isZh ? "气动声学主研" : "Lead Aero-Acoustics",
      time: "10:14",
      tag: "acoustic",
      body: isZh
        ? "第 3 版亥姆霍兹消音腔将 2.4 kHz 高频啸叫压低 4.2 dBA，Boost 档实测稳定在 61.4 dBA。"
        : "Rev-3 Helmholtz baffle attenuated the 2.4 kHz impeller tone by 4.2 dBA, stabilizing Boost at 61.4 dBA.",
    },
    {
      id: "N-02",
      author: "Lin Wei",
      role: isZh ? "CMF 结构工程师" : "CMF Materials Engineer",
      time: "11:02",
      tag: "cmf",
      body: isZh
        ? "拉丝古铜定子与工程品红阳极释放环在 18 µm 氧化膜下通过 10,000 次盐雾与摩擦耐久测试。"
        : "Brushed copper stator and fuchsia release ring cleared 10,000-cycle abrasion tests at 18 µm anodization.",
    },
  ]);

  const chapters: Record<
    DossierChapter,
    { code: string; title: string; metric: string; summary: string; points: string[] }
  > = {
    impeller: {
      code: "WP-01",
      title: isZh ? "125,000 RPM 陶瓷主轴数字叶轮" : "125,000 RPM Ceramic-Shaft Digital Impeller",
      metric: "280 AW · 1.6 ms 响应",
      summary: isZh
        ? "采用单极无刷古铜绕组定子与 8 叶片碳增强 PEEK 混流叶轮，转子动平衡精度控制在 0.08 mg·mm 以内，确保高频升速时零结构共振。"
        : "Single-pole brushless copper windings drive an 8-blade carbon-reinforced PEEK mixed-flow impeller balanced to 0.08 mg·mm for resonance-free acceleration.",
      points: isZh
        ? [
            "转子外径仅 28.4 mm，叶尖线速度接近亚音速 185 m/s",
            "内置微处理器每秒采样 3,200 次转矩电流，即时补偿风道阻力",
            "散热旁路将定子铜损热量经排风前腔直接带出，无需额外风扇",
          ]
        : [
            "28.4 mm rotor diameter achieves 185 m/s subsonic tip speed",
            "Embedded DSP samples torque current 3,200 times/s to hold suction steady",
            "Bypass cooling ducts extract stator copper heat without auxiliary fans",
          ],
    },
    cyclone: {
      code: "WP-02",
      title: isZh ? "14 锥径向气旋与零衰减分离几何" : "14-Cone Radial Cyclone Geometry",
      metric: "100,000 G · -8.6 kPa",
      summary: isZh
        ? "气旋阵列呈放射状排布，将湍流压损降至最低。高速螺旋切向流在微米级颗粒触达后级滤网前即完成 98.4% 的初分离。"
        : "Radially arrayed cones minimize turbulent pressure drop, separating 98.4% of fine dust centrifugally before airflow reaches the post-motor HEPA array.",
      points: isZh
        ? [
            "渐缩锥角经 CFD 仿真优化，避免细尘在锥底发生二次卷扬",
            "聚碳酸酯透明集尘筒直接作为结构承载件，无需外覆装饰壳",
            "橡胶气密唇环在 -14.2 kPa 负压下自动贴合，杜绝旁路漏尘",
          ]
        : [
            "CFD-tuned taper angle prevents fine particulate re-entrainment at cone tips",
            "Clear polycarbonate bin doubles as a structural load path with zero cosmetic cover",
            "Elastomeric lip gasket self-energizes under -14.2 kPa negative pressure",
          ],
    },
    baffle: {
      code: "WP-03",
      title: isZh ? "声学消音迷宫与密闭式 HEPA H13" : "Acoustic Baffle & Sealed HEPA H13",
      metric: "61.4 dBA · 99.97%",
      summary: isZh
        ? "在马达后方集成开孔声学泡棉与双腔亥姆霍兹共振器，针对叶片通过频率定向吸收，再经 6.4 米折叠 PTFE 滤纸柔和排出洁净层流。"
        : "Open-cell acoustic foam and twin Helmholtz resonators target blade-pass harmonics before exhausting clean laminar air across 6.4m of pleated PTFE media.",
      points: isZh
        ? [
            "声学阻尼支架将马达高频振动与外壳机械解耦，降低手持共振",
            "整机级密闭检测确保 0.1 µm 气溶胶逃逸率低于 0.03%",
            "滤芯卡口配备光学霍尔开关，未锁紧时界面即时给出警示",
          ]
        : [
            "Elastomeric motor mounts decouple high-frequency vibration from handle grip",
            "Whole-machine aerosol integrity test verifies < 0.03% bypass at 0.1 µm",
            "Hall-effect bayonet sensor alerts telemetry UI if filter collar is unlatched",
          ],
    },
  };

  const activeDoc = chapters[chapter];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `N-0${prev.length + 1}`,
        author: isZh ? "当前实验员" : "Lab Operator",
        role: isZh ? "风洞测控组" : "Wind-Tunnel Ops",
        time: isZh ? "刚刚" : "Just now",
        tag: "airflow",
        body: trimmed,
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dys-bg)",
        color: "var(--dys-ink)",
        fontFamily: "var(--dys-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <div
          style={{
            backgroundColor: "var(--dys-bg-card)",
            borderColor: "var(--dys-border)",
            borderRadius: "var(--dys-radius-lg)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <AeroVortexMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-copper-ink)" }}
                className="text-[10.5px] font-semibold uppercase"
              >
                TECHNICAL DOSSIER & PEER REVIEW
              </div>
              <h1
                style={{ fontFamily: "var(--dys-font-display)" }}
                className="truncate text-lg font-bold tracking-[-0.02em]"
              >
                {isZh ? "流体力学工程白皮书与实验评审流" : "Fluid Dynamics Whitepaper & Lab Thread"}
              </h1>
            </div>
          </div>

          <DysonSegmented
            ariaLabel={isZh ? "选择白皮书章节" : "Select dossier chapter"}
            value={chapter}
            onChange={setChapter}
            options={[
              { value: "impeller", label: isZh ? "叶轮定子" : "Impeller" },
              { value: "cyclone", label: isZh ? "径向气旋" : "Cyclone" },
              { value: "baffle", label: isZh ? "声学消音" : "Acoustics" },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Technical Whitepaper */}
          <div className="min-w-0 lg:col-span-7">
            <DysonCard
              indexCode={activeDoc.code}
              title={activeDoc.title}
              action={<DysonBadge tone="fuchsia">{activeDoc.metric}</DysonBadge>}
            >
              <article className="dys-panel-in space-y-4 p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <DysonBadge tone="hepa">
                    <BookOpen size={11} />
                    <span>{isZh ? "风洞实证报告" : "WIND-TUNNEL STUDY"}</span>
                  </DysonBadge>
                  <DysonBadge tone="neutral">REV 4.2</DysonBadge>
                </div>

                <p
                  style={{ color: "var(--dys-ink-secondary)" }}
                  className="text-[14px] leading-[1.7]"
                >
                  {activeDoc.summary}
                </p>

                <div
                  style={{
                    backgroundColor: "var(--dys-bg-subtle)",
                    borderColor: "var(--dys-border)",
                    borderRadius: "var(--dys-radius-md)",
                  }}
                  className="space-y-2.5 border p-4"
                >
                  <div
                    style={{ fontFamily: "var(--dys-font-mono)", color: "var(--dys-ink-muted)" }}
                    className="flex items-center gap-1.5 text-[11px] font-semibold uppercase"
                  >
                    {chapter === "impeller" ? (
                      <Cpu size={13} />
                    ) : chapter === "cyclone" ? (
                      <Wind size={13} />
                    ) : (
                      <Volume2 size={13} />
                    )}
                    <span>{isZh ? "关键工程验证要点" : "KEY ENGINEERING FINDINGS"}</span>
                  </div>
                  <ul className="space-y-2">
                    {activeDoc.points.map((pt, idx) => (
                      <li
                        key={pt}
                        style={{ color: "var(--dys-ink)" }}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed"
                      >
                        <span
                          style={{
                            fontFamily: "var(--dys-font-mono)",
                            color: "var(--dys-primary-ink)",
                          }}
                          className="dys-tabular shrink-0 font-bold"
                        >
                          0{idx + 1}.
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </DysonCard>
          </div>

          {/* Lab Engineer Review Thread */}
          <div className="min-w-0 lg:col-span-5">
            <DysonCard
              indexCode="PEER-LOG"
              title={isZh ? "实验工程师评审记录" : "Acoustic Lab Review Stream"}
              action={
                <DysonBadge tone="neutral">
                  <MessageSquare size={11} />
                  <span>{notes.length}</span>
                </DysonBadge>
              }
            >
              <div className="space-y-3 p-4">
                <div className="space-y-2.5">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      style={{
                        backgroundColor: "var(--dys-bg-subtle)",
                        borderColor: "var(--dys-border)",
                        borderRadius: "var(--dys-radius-md)",
                      }}
                      className="space-y-1.5 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span
                            style={{ color: "var(--dys-ink)" }}
                            className="text-xs font-semibold"
                          >
                            {note.author}
                          </span>
                          <span
                            style={{ color: "var(--dys-ink-muted)" }}
                            className="ml-1.5 text-[11px]"
                          >
                            {note.role}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <DysonBadge
                            tone={
                              note.tag === "cmf"
                                ? "copper"
                                : note.tag === "acoustic"
                                  ? "hepa"
                                  : "fuchsia"
                            }
                          >
                            {note.tag.toUpperCase()}
                          </DysonBadge>
                          <span
                            style={{
                              fontFamily: "var(--dys-font-mono)",
                              color: "var(--dys-ink-muted)",
                            }}
                            className="dys-tabular text-[10.5px]"
                          >
                            {note.time}
                          </span>
                        </div>
                      </div>
                      <p
                        style={{ color: "var(--dys-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {note.body}
                      </p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-2 pt-1">
                  <label
                    htmlFor="dys-lab-note"
                    style={{ color: "var(--dys-ink)" }}
                    className="block text-xs font-semibold"
                  >
                    {isZh ? "记录新的风洞测控备注" : "Append Wind-Tunnel Observation"}
                  </label>
                  <textarea
                    id="dys-lab-note"
                    rows={3}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "输入压降曲线、声压级或 CMF 耐久性测量结果..."
                        : "Enter pressure drop, dBA acoustic floor, or CMF durability note..."
                    }
                    style={{
                      backgroundColor: "var(--dys-bg-card)",
                      borderColor: "var(--dys-input)",
                      color: "var(--dys-ink)",
                      borderRadius: "var(--dys-radius-sm)",
                    }}
                    className="dys-ctrl dys-focus w-full resize-none border p-2.5 text-xs"
                  />
                  <div className="flex justify-end">
                    <DysonButton type="submit" variant="primary" size="sm" disabled={!draft.trim()}>
                      <Send size={13} />
                      <span>{isZh ? "写入实验日志" : "Commit Lab Entry"}</span>
                    </DysonButton>
                  </div>
                </form>
              </div>
            </DysonCard>
          </div>
        </div>
      </div>
    </div>
  );
}
