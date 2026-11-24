import { AtSign, CheckCircle2, Globe, Lock, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import * as React from "react";
import {
  PinBoardLoomMark,
  PntBadge,
  PntButton,
  PntCard,
  PntIcon,
  PntPillTab,
  PntSwitch,
  PntTextField,
} from "../primitives";

const TUNER_TOPICS = [
  { id: "ceramics", zh: "手工陶艺", en: "Ceramics" },
  { id: "architecture", zh: "光影建筑", en: "Architecture" },
  { id: "typography", zh: "网格字体", en: "Typography" },
  { id: "botanical", zh: "植物插画", en: "Botanicals" },
  { id: "lighting", zh: "中古灯具", en: "Lighting" },
  { id: "textiles", zh: "天然织物", en: "Textiles" },
];

export default function PinterestGestaltAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [displayName, setDisplayName] = React.useState("Studio Loom");
  const [handle, setHandle] = React.useState("studio_loom");
  const [claimUrl, setClaimUrl] = React.useState("https://studioloom.example");

  const [nameErr, setNameErr] = React.useState<string | null>(null);
  const [handleErr, setHandleErr] = React.useState<string | null>(null);
  const [urlErr, setUrlErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedMsg, setSavedMsg] = React.useState<string | null>(null);

  const [prefs, setPrefs] = React.useState({
    defaultSecret: true,
    visualSearchIndex: true,
    hideAiSynthetic: false,
    collaboratorAlerts: true,
  });

  const [selectedTopics, setSelectedTopics] = React.useState<string[]>([
    "ceramics",
    "architecture",
    "typography",
  ]);

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (displayName.trim().length < 2) {
      setNameErr(
        isZh
          ? "创作者名称至少需要 2 个字符。"
          : "Creator display name must be at least 2 characters."
      );
      hasError = true;
    } else {
      setNameErr(null);
    }

    if (!/^[a-z0-9_]{3,20}$/.test(handle.trim())) {
      setHandleErr(
        isZh
          ? "账号标识须为 3–20 位小写字母、数字或下划线（如 studio_loom）。"
          : "Handle must be 3–20 lowercase letters, numbers, or underscores."
      );
      hasError = true;
    } else {
      setHandleErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(claimUrl.trim())) {
      setUrlErr(
        isZh
          ? "认领个人作品集网址必须以 https:// 开头且域名格式有效。"
          : "Claimed portfolio URL must be a valid https:// domain."
      );
      hasError = true;
    } else {
      setUrlErr(null);
    }

    if (hasError) {
      setSavedMsg(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedMsg(
        isZh
          ? `已保存 @${handle.trim()} 的创作者档案与 ${selectedTopics.length} 项瀑布流兴趣偏好。`
          : `Saved creator profile @${handle.trim()} with ${selectedTopics.length} home-feed topics.`
      );
    }, 420);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pnt-bg-canvas)",
        color: "var(--pnt-ink)",
        fontFamily: "var(--pnt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <PinBoardLoomMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--pnt-font-display)" }}
                className="text-xl font-extrabold tracking-tight sm:text-2xl"
              >
                {isZh ? "创作者身份与画板隐私" : "Creator Profile & Board Privacy"}
              </h1>
              <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "管理个人主页认领域名、私密画板默认规则与瀑布流视觉兴趣微调。"
                  : "Manage your claimed website, secret-board defaults, and visual discovery tuner."}
              </p>
            </div>
          </div>
          <PntBadge tone="positive">
            <PntIcon icon={ShieldCheck} size="xs" />
            {isZh ? "双重验证已开启" : "2FA Active"}
          </PntBadge>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Validated Creator Profile & Claim Website Form */}
          <PntCard className="p-5 sm:p-6 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--pnt-font-display)" }}
                  className="text-base font-extrabold"
                >
                  {isZh ? "主页资料与网站认领" : "Public Profile & Website Claim"}
                </h2>
                <PntBadge tone="red">
                  <PntIcon icon={UserCheck} size="xs" />
                  {isZh ? "实时校验" : "Validated"}
                </PntBadge>
              </div>

              <PntTextField
                label={isZh ? "创作者名称" : "Display Name"}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                error={nameErr}
                placeholder={isZh ? "例如：Studio Loom" : "e.g. Studio Loom"}
              />

              <PntTextField
                label={isZh ? "个性主页标识 (@handle)" : "Profile Handle"}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                error={handleErr}
                leadingIcon={<PntIcon icon={AtSign} size="sm" />}
                helper={
                  isZh
                    ? "仅支持小写字母、数字和下划线（输入非法字符可预览报错）。"
                    : "Lowercase letters, digits, or underscores only."
                }
              />

              <PntTextField
                label={isZh ? "认领原创网站 URL" : "Claimed Portfolio Website"}
                value={claimUrl}
                onChange={(e) => setClaimUrl(e.target.value)}
                error={urlErr}
                leadingIcon={<PntIcon icon={Globe} size="sm" />}
                helper={
                  isZh
                    ? "认领后，你发布的每张灵感卡片都会自动附带来源归属徽标。"
                    : "Claimed domains receive automatic creator attribution on every pin."
                }
              />

              {savedMsg ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--pnt-positive-soft)",
                    color: "var(--pnt-positive-ink)",
                    borderRadius: "var(--pnt-radius-md)",
                  }}
                  className="flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold"
                >
                  <PntIcon icon={CheckCircle2} size="sm" />
                  <span>{savedMsg}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <PntButton
                  type="button"
                  variant="gray"
                  onClick={() => {
                    setDisplayName("Studio Loom");
                    setHandle("studio_loom");
                    setClaimUrl("https://studioloom.example");
                    setNameErr(null);
                    setHandleErr(null);
                    setUrlErr(null);
                    setSavedMsg(null);
                  }}
                >
                  {isZh ? "还原默认" : "Reset"}
                </PntButton>
                <PntButton type="submit" variant="red" loading={saving}>
                  {saving
                    ? isZh
                      ? "正在保存…"
                      : "Saving…"
                    : isZh
                      ? "保存创作者设置"
                      : "Save Profile"}
                </PntButton>
              </div>
            </form>
          </PntCard>

          {/* Privacy Controls & Home Feed Tuner */}
          <div className="space-y-5 lg:col-span-5">
            <PntCard className="space-y-4 p-5">
              <div className="flex items-center gap-2">
                <PntIcon icon={Lock} size="sm" />
                <h2
                  style={{ fontFamily: "var(--pnt-font-display)" }}
                  className="text-base font-extrabold"
                >
                  {isZh ? "画板与视觉搜索隐私" : "Privacy & Visual Discovery"}
                </h2>
              </div>

              <div className="space-y-4">
                <PntSwitch
                  checked={prefs.defaultSecret}
                  onChange={(v) => setPrefs((p) => ({ ...p, defaultSecret: v }))}
                  label={isZh ? "新建画板默认私密" : "New boards start secret"}
                  description={
                    isZh
                      ? "整理完情绪板后再手动切换公开，避免草稿曝光。"
                      : "Draft moodboards stay private until you choose to publish."
                  }
                />
                <PntSwitch
                  checked={prefs.visualSearchIndex}
                  onChange={(v) => setPrefs((p) => ({ ...p, visualSearchIndex: v }))}
                  label={isZh ? "允许视觉相似图检索" : "Visual similarity matching"}
                  description={
                    isZh
                      ? "允许在相似色板与材质搜索中展示你的公开作品。"
                      : "Surface your public pins in palette and material look-alike searches."
                  }
                />
                <PntSwitch
                  checked={prefs.collaboratorAlerts}
                  onChange={(v) => setPrefs((p) => ({ ...p, collaboratorAlerts: v }))}
                  label={isZh ? "协作者收藏即时提醒" : "Collaborator save notices"}
                  description={
                    isZh
                      ? "当团队成员向共享画板添加新卡片时通知你。"
                      : "Notify when teammates pin references into shared boards."
                  }
                />
              </div>
            </PntCard>

            <PntCard className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--pnt-font-display)" }}
                  className="text-sm font-extrabold"
                >
                  {isZh ? "首页瀑布流兴趣微调" : "Home Feed Visual Tuner"}
                </h2>
                <PntBadge tone="red" className="pnt-tabular">
                  <PntIcon icon={Sparkles} size="xs" />
                  {selectedTopics.length}
                </PntBadge>
              </div>
              <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "点选你希望在发现流中优先看到的视觉主题胶囊："
                  : "Toggle the visual topic pills prioritized in your masonry stream:"}
              </p>
              <div className="flex flex-wrap gap-2">
                {TUNER_TOPICS.map((topic) => (
                  <PntPillTab
                    key={topic.id}
                    active={selectedTopics.includes(topic.id)}
                    onClick={() => toggleTopic(topic.id)}
                  >
                    {isZh ? topic.zh : topic.en}
                  </PntPillTab>
                ))}
              </div>
            </PntCard>
          </div>
        </div>
      </div>
    </div>
  );
}
