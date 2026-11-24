import {
  ArrowRight,
  Compass,
  Download,
  Paperclip,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  DB_SKILLS,
  DbBadge,
  DbButton,
  DbIcon,
  DbSendButton,
  DbSkillPill,
  type DbSkillId,
  DbVoiceWaveform,
  DoubaoOrbMark,
} from "../primitives";

interface StarterCard {
  skill: DbSkillId;
  title: { zh: string; en: string };
  prompt: { zh: string; en: string };
  reply: { zh: string; en: string };
  chips: { zh: string[]; en: string[] };
}

const STARTER_CARDS: StarterCard[] = [
  {
    skill: "writing",
    title: { zh: "帮我写一封温和清晰的项目延期说明邮件", en: "Draft a calm, clear schedule update email" },
    prompt: {
      zh: "帮我写一封发给客户的项目进度同步邮件：因联调接口变更需顺延 3 个工作日，语气真诚专业并给出新的里程碑。",
      en: "Write a client update email explaining a 3-day shift due to API changes, warm and constructive with revised milestones.",
    },
    reply: {
      zh: "主题：项目联调进度更新与最新交付排期说明。您好，感谢近期对接口联调的配合。为确保支付回调在弱网环境下的稳定性，团队决定增加一轮边界压测，整体交付节点将微调至本周五 18:00。附上最新三阶段清单，如有任何优先上线模块请随时告知。",
      en: "Subject: Integration update & revised delivery schedule. Thanks for your partnership during API testing. To guarantee callback stability under poor network conditions, we are adding one extra soak test and shifting handoff to Friday 18:00. Revised milestone checklist attached below.",
    },
    chips: {
      zh: ["语气更口语一点", "补充英文版本", "压成 3 句微信消息"],
      en: ["Make it warmer", "Add Chinese version", "Shorten for chat"],
    },
  },
  {
    skill: "image",
    title: { zh: "生成春日窗边手冲咖啡的清新水彩插画", en: "Sunlit pour-over coffee watercolor scene" },
    prompt: {
      zh: "画一张清新治愈系水彩插画：清晨阳光斜照在原木窗台的手冲玻璃壶上，旁边放着打开的笔记本和几枝白樱花，16:9 宽屏。",
      en: "Create a soft watercolor illustration of morning sunlight hitting a glass pour-over carafe on a warm wooden sill beside an open notebook and white blossoms, 16:9.",
    },
    reply: {
      zh: "已按「清新水彩 · 16:9 宽屏」生成 4 组构图方案：画面采用暖米色纸纹底与通透钴蓝阴影，重点突出玻璃壶折射光斑与樱花枝叶的留白呼吸感。你可以点击下方芯片继续调整光影或加中文标题。",
      en: "Generated 4 compositions in Soft Watercolor (16:9): warm cotton-paper texture with airy cobalt shadows highlighting glass refraction and delicate floral negative space.",
    },
    chips: {
      zh: ["换成胶片质感", "改成 3:4 竖版海报", "留出顶部标题区"],
      en: ["Switch to 35mm film", "Change to 3:4 poster", "Leave top title margin"],
    },
  },
  {
    skill: "voice-notes",
    title: { zh: "把 35 分钟产品周会录音整理成行动清单", en: "Turn a 35-min product sync into action items" },
    prompt: {
      zh: "请把刚上传的「Q4 增长复盘周会.m4a」按发言人整理出核心结论、风险点与下周负责人待办。",
      en: "Summarize Q4_Growth_Sync.m4a by speaker with key decisions, open risks, and next week's owners.",
    },
    reply: {
      zh: "已识别 4 位发言人并完成时间轴校对。核心结论：1）首周留存提升来自新版引导卡片；2）语音搜索入口将在周四灰度 20% 流量；3）林舟负责周五前补充安卓端弱网埋点，陈默跟进首页加载耗时优化。",
      en: "Identified 4 speakers with synced timestamps. Decisions: 1) First-week retention rose with the new onboarding sheet; 2) Voice search rolls out to 20% on Thursday; 3) Lin owns Android telemetry by Friday and Chen leads home load-time tuning.",
    },
    chips: {
      zh: ["导出飞书多维表格格式", "只看我的待办", "提炼 30 秒口头汇报"],
      en: ["Export action table", "Filter my tasks", "30-sec spoken recap"],
    },
  },
  {
    skill: "search",
    title: { zh: "对比四款轻量降噪耳机并给通勤推荐", en: "Compare 4 lightweight ANC headphones" },
    prompt: {
      zh: "帮我搜一下今年口碑最好的四款轻量化头戴降噪耳机，重点对比佩戴压头感、地铁低频降噪和续航。",
      en: "Compare this year's top 4 lightweight over-ear ANC headphones on clamping comfort, subway noise isolation, and battery life.",
    },
    reply: {
      zh: "已综合 12 篇最新实测评测整理对比：如果你每天地铁通勤超过 1 小时且戴眼镜，优先考虑 245g 级别超轻蛋白皮耳罩款，低频降噪深度可达 -45dB 且连续佩戴 3 小时不易夹耳；若偏重多设备无缝切换，第二款表现最稳。",
      en: "Synthesized 12 recent hands-on reviews: for glasses wearers commuting over an hour daily, the 245g featherweight model leads in comfort with -45dB low-frequency isolation, while Option 2 wins on seamless multipoint switching.",
    },
    chips: {
      zh: ["展开详细参数表", "加上千元内平替", "适合运动佩戴吗"],
      en: ["Show full spec table", "Add budget picks", "Good for workouts?"],
    },
  },
];

export default function DoubaoLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeSkill, setActiveSkill] = React.useState<DbSkillId>("writing");
  const [prompt, setPrompt] = React.useState("");
  const [voiceCall, setVoiceCall] = React.useState(false);
  const [deepThink, setDeepThink] = React.useState(false);
  const [preview, setPreview] = React.useState<{
    query: string;
    reply: string;
    chips: string[];
    skillLabel: string;
  } | null>(null);
  const [sending, setSending] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const currentSkill = DB_SKILLS.find((s) => s.id === activeSkill) ?? DB_SKILLS[0];

  const triggerPrompt = (card?: StarterCard, customText?: string) => {
    const pickedSkill = card
      ? DB_SKILLS.find((s) => s.id === card.skill) ?? currentSkill
      : currentSkill;
    if (card) setActiveSkill(card.skill);
    const queryText =
      customText ??
      (card ? card.prompt[locale] : prompt.trim() || STARTER_CARDS[0].prompt[locale]);
    if (card) setPrompt(queryText);

    setSending(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSending(false);
      setPreview({
        query: queryText,
        skillLabel: pickedSkill.label[locale],
        reply: card
          ? card.reply[locale]
          : isZh
            ? `已切换到「${pickedSkill.label.zh}」为你处理：${queryText}。我先整理了一版清晰顺口的初稿，你可以直接点击下方快捷芯片继续微调语气、篇幅或转为语音朗读。`
            : `Handled with ${pickedSkill.label.en}: "${queryText}". Here is a friendly first pass — tap any quick chip below to refine tone, length, or listen aloud.`,
        chips: card
          ? card.chips[locale]
          : isZh
            ? ["帮我扩写细节", "换成更亲切的口吻", "朗读这段回答"]
            : ["Expand details", "Make it warmer", "Read aloud"],
      });
    }, 480);
  };

  return (
    <div
      className="min-h-full"
      style={{
        backgroundColor: "var(--db-bg-canvas)",
        color: "var(--db-ink)",
        fontFamily: "var(--db-font-sans)",
      }}
    >
      {/* Top Friendly Welcome Stage */}
      <section className="db-hero-wash flex min-h-[600px] flex-col justify-between px-4 pt-5 pb-14 sm:px-8">
        {/* Clean Consumer Top Nav with Stark #000000 12px Login CTA */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center"
              style={{
                borderRadius: "var(--db-radius-pill)",
                backgroundColor: "var(--db-primary-soft)",
                color: "var(--db-primary-text)",
              }}
            >
              <DoubaoOrbMark className="h-5 w-5" />
            </span>
            <span
              className="text-[17px] font-semibold tracking-[-0.02em]"
              style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
            >
              {isZh ? "豆包" : "Doubao"}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="db-control hidden cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium sm:inline-flex"
              style={{
                borderRadius: "var(--db-radius-md)",
                color: "var(--db-ink-secondary)",
              }}
            >
              <DbIcon icon={Compass} size="xs" />
              <span>{isZh ? "发现智能体" : "Explore Bots"}</span>
            </button>
            <button
              type="button"
              className="db-control hidden cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium sm:inline-flex"
              style={{
                borderRadius: "var(--db-radius-md)",
                color: "var(--db-ink-secondary)",
              }}
            >
              <DbIcon icon={Download} size="xs" />
              <span>{isZh ? "桌面端" : "Desktop App"}</span>
            </button>
            <DbButton variant="ink" size="sm">
              {isZh ? "登录" : "Sign in"}
            </DbButton>
          </div>
        </header>

        {/* Centered Companion Greeting & Rounded Multimodal Composer */}
        <div className="mx-auto my-auto flex w-full max-w-3xl flex-col items-center pt-10 pb-6 text-center">
          <div className="mb-3 flex items-center gap-2.5">
            <span style={{ color: "var(--db-primary-text)" }}>
              <DoubaoOrbMark className="h-8 w-8" />
            </span>
            <h1
              className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[36px]"
              style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
            >
              {isZh ? "你好，我是豆包" : "Hi, I'm Doubao"}
            </h1>
          </div>
          <p
            className="mb-7 max-w-xl text-[14.5px] leading-[1.6]"
            style={{ color: "var(--db-ink-muted)" }}
          >
            {isZh
              ? "随时陪你写文案、画配图、写代码、搜资讯、整理录音纪要，也可以直接打个语音电话。"
              : "Your everyday AI companion for writing, image creation, coding, search, meeting notes, and live voice calls."}
          </p>

          {/* Signature 20px Rounded Voice + Multimodal Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              triggerPrompt();
            }}
            className="db-composer-ring w-full max-w-[720px] p-4 text-left"
            style={{
              borderRadius: "var(--db-radius-composer)",
              backgroundColor: "var(--db-bg-elevated)",
              border: "1px solid var(--db-border)",
              boxShadow: "var(--db-shadow-composer)",
            }}
          >
            <div className="mb-2 flex items-center justify-between gap-2 px-1">
              <DbBadge tone="brand">
                <DbIcon icon={currentSkill.icon} size="xs" />
                <span>{currentSkill.label[locale]}</span>
              </DbBadge>
              {voiceCall ? (
                <span
                  className="inline-flex items-center gap-2 text-[12px] font-medium"
                  style={{ color: "var(--db-primary-text)" }}
                >
                  <DbVoiceWaveform active />
                  <span>{isZh ? "正在聆听你的声音…" : "Listening live…"}</span>
                </span>
              ) : null}
            </div>

            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  triggerPrompt();
                }
              }}
              placeholder={currentSkill.placeholder[locale]}
              className="w-full resize-none bg-transparent px-1 text-[15px] leading-[1.6] focus:outline-none"
              style={{
                color: "var(--db-ink)",
                fontFamily: "var(--db-font-sans)",
              }}
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={deepThink}
                  onClick={() => setDeepThink((v) => !v)}
                  className="db-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium"
                  style={{
                    borderRadius: "var(--db-radius-pill)",
                    backgroundColor: deepThink ? "var(--db-primary-soft)" : "var(--db-bg-surface)",
                    border: `1px solid ${deepThink ? "var(--db-primary-border)" : "var(--db-border)"}`,
                    color: deepThink ? "var(--db-primary-text)" : "var(--db-ink-secondary)",
                  }}
                >
                  <DbIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "深度思考" : "Deep Think"}</span>
                </button>
                <button
                  type="button"
                  aria-label={isZh ? "上传图片或文档" : "Attach media or file"}
                  className="db-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium"
                  style={{
                    borderRadius: "var(--db-radius-pill)",
                    backgroundColor: "var(--db-bg-surface)",
                    border: "1px solid var(--db-border)",
                    color: "var(--db-ink-secondary)",
                  }}
                >
                  <DbIcon icon={Paperclip} size="xs" />
                  <span>{isZh ? "文件/图片" : "Attach"}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-pressed={voiceCall}
                  onClick={() => setVoiceCall((v) => !v)}
                  className="db-control inline-flex h-8.5 cursor-pointer items-center gap-1.5 px-3.5 text-[12.5px] font-medium"
                  style={{
                    borderRadius: "var(--db-radius-pill)",
                    backgroundColor: voiceCall ? "var(--db-primary-soft)" : "var(--db-bg-surface)",
                    border: `1px solid ${voiceCall ? "var(--db-primary-border)" : "var(--db-border)"}`,
                    color: voiceCall ? "var(--db-primary-text)" : "var(--db-ink)",
                  }}
                >
                  <DbIcon icon={PhoneCall} size="xs" />
                  <span>{voiceCall ? (isZh ? "挂断语音" : "End Voice") : isZh ? "语音通话" : "Voice"}</span>
                </button>
                <DbSendButton
                  streaming={sending}
                  disabled={false}
                  label={isZh ? "发送给豆包" : "Send to Doubao"}
                  onClick={() => triggerPrompt()}
                />
              </div>
            </div>
          </form>

          {/* Six Signature Companion Skill Pills */}
          <div className="mt-5 flex w-full max-w-[720px] flex-wrap items-center justify-center gap-2">
            {DB_SKILLS.map((skill) => (
              <DbSkillPill
                key={skill.id}
                icon={skill.icon}
                active={activeSkill === skill.id}
                onClick={() => setActiveSkill(skill.id)}
              >
                {skill.label[locale]}
              </DbSkillPill>
            ))}
          </div>

          {/* Instant Friendly Preview Card */}
          {preview ? (
            <div
              className="db-msg-enter mt-6 w-full max-w-[720px] space-y-3 p-5 text-left"
              style={{
                borderRadius: "var(--db-radius-lg)",
                backgroundColor: "var(--db-bg-elevated)",
                border: "1px solid var(--db-border)",
                boxShadow: "var(--db-shadow-card)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13.5px] font-medium" style={{ color: "var(--db-ink)" }}>
                  {preview.query}
                </span>
                <DbBadge tone="brand">{preview.skillLabel}</DbBadge>
              </div>
              <p className="text-[14.5px] leading-[1.72]" style={{ color: "var(--db-ink-body)" }}>
                {preview.reply}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {preview.chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => triggerPrompt(undefined, chip)}
                    className="db-control inline-flex cursor-pointer items-center gap-1 px-3 py-1.5 text-[12px] font-medium"
                    style={{
                      borderRadius: "var(--db-radius-pill)",
                      backgroundColor: "var(--db-bg-surface)",
                      border: "1px solid var(--db-border)",
                      color: "var(--db-ink-secondary)",
                    }}
                  >
                    <span>{chip}</span>
                    <DbIcon icon={ArrowRight} size="xs" />
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* Approachable Scenario Cards Grid */}
      <section
        className="border-t px-4 pt-10 pb-24 sm:px-8"
        style={{ borderColor: "var(--db-border)", backgroundColor: "var(--db-bg-canvas)" }}
      >
        <div className="mx-auto max-w-5xl space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-[19px] font-semibold tracking-[-0.015em]"
                style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
              >
                {isZh ? "试试这些日常高频灵感" : "Try everyday companion scenarios"}
              </h2>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--db-ink-muted)" }}>
                {isZh
                  ? "点击任意卡片即可自动切换技能并预览豆包的真实回应风格"
                  : "Click any card to switch skill mode and preview a warm interactive reply"}
              </p>
            </div>
            <DbBadge tone="neutral">{isZh ? "六大技能随时切换" : "6 Skills Ready"}</DbBadge>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {STARTER_CARDS.map((card) => {
              const skillMeta = DB_SKILLS.find((s) => s.id === card.skill)!;
              return (
                <button
                  key={card.title.en}
                  type="button"
                  onClick={() => triggerPrompt(card)}
                  className="db-control flex cursor-pointer flex-col justify-between gap-3 p-5 text-left"
                  style={{
                    borderRadius: "var(--db-radius-lg)",
                    backgroundColor: "var(--db-bg-surface)",
                    border: "1px solid var(--db-border)",
                  }}
                >
                  <div className="space-y-2">
                    <DbBadge tone="brand">
                      <DbIcon icon={skillMeta.icon} size="xs" />
                      <span>{skillMeta.label[locale]}</span>
                    </DbBadge>
                    <div className="text-[15px] font-medium" style={{ color: "var(--db-ink)" }}>
                      {card.title[locale]}
                    </div>
                    <p
                      className="line-clamp-2 text-[13px] leading-[1.6]"
                      style={{ color: "var(--db-ink-secondary)" }}
                    >
                      {card.prompt[locale]}
                    </p>
                  </div>
                  <div
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium"
                    style={{ color: "var(--db-primary-text)" }}
                  >
                    <span>{isZh ? "立即试一试" : "Try this prompt"}</span>
                    <DbIcon icon={ArrowRight} size="xs" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
