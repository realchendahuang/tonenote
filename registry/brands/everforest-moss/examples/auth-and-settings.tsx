import { Check, Leaf, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  EvfBadge,
  EvfButton,
  EvfHerbariumMark,
  EvfIcon,
  EvfInput,
  EvfTabs,
  EvfToggle,
  EvfYamlWindow,
  type EvfLocale,
  type EvfYamlLine,
} from "../primitives";

interface VaultErrors {
  email?: string;
  vaultId?: string;
  pass?: string;
}

export default function EverforestMossAuthAndSettings({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("mei.he@bryophyte-notes.org");
  const [vaultId, setVaultId] = React.useState("EVF-MOSS-119");
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState<VaultErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  const [contrast, setContrast] = React.useState<"soft" | "medium" | "hard">("medium");
  const [parchmentDay, setParchmentDay] = React.useState(true);
  const [warmLinks, setWarmLinks] = React.useState(true);

  const validate = (): VaultErrors => {
    const next: VaultErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的研究员邮箱。" : "Enter a valid curator email address.";
    }
    if (!/^EVF-[A-Z0-9-]{3,}$/i.test(vaultId.trim())) {
      next.vaultId = isZh
        ? "标本库编号须以 EVF- 开头（如 EVF-MOSS-119）。"
        : "Vault ID must begin with EVF- (e.g. EVF-MOSS-119).";
    }
    if (pass.trim().length < 6) {
      next.pass = isZh
        ? "请输入至少 6 位同步口令。"
        : "Enter at least 6 characters for passphrase.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setConnected(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConnected(true);
    }, 300);
  };

  const fillDemo = () => {
    setEmail("mei.he@bryophyte-notes.org");
    setVaultId("EVF-MOSS-119");
    setPass("canopy-parchment-aa");
    setErrors({});
  };

  const YAML_PREVIEW: EvfYamlLine[] = [
    { tokens: [{ text: "# generated everforest-vault.yaml", tone: "muted" }] },
    {
      tokens: [
        { text: "vault_id", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${vaultId.toUpperCase()}"`, tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "background_contrast", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${contrast}"`, tone: "yellow" },
      ],
    },
    {
      tokens: [
        { text: "parchment_daylight", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: String(parchmentDay), tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "warm_wiki_links", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: String(warmLinks), tone: "purple" },
      ],
    },
  ];

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        <section className="evf-card min-w-0 space-y-5 p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <EvfHerbariumMark className="h-9 w-9 shrink-0" />
              <div>
                <h1 className="evf-display text-lg font-semibold text-[var(--evf-ink)]">
                  {isZh ? "苔原知识库同步签入" : "Herbarium Vault Sign-In"}
                </h1>
                <p className="text-xs text-[var(--evf-ink-muted)]">
                  {isZh ? "同步 Everforest 护眼笔记与标本索引" : "Sync eye-comfort Markdown notes"}
                </p>
              </div>
            </div>
            {connected ? (
              <EvfBadge tone="sage">
                <EvfIcon icon={Check} size="xs" />
                {isZh ? "已连接" : "Synced"}
              </EvfBadge>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <EvfInput
              label={isZh ? "研究员邮箱" : "Curator Email"}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <EvfInput
              label={isZh ? "标本库编号" : "Vault Identifier"}
              value={vaultId}
              onChange={(e) => setVaultId(e.target.value)}
              error={errors.vaultId}
            />
            <EvfInput
              label={isZh ? "同步口令" : "Sync Passphrase"}
              type="password"
              placeholder={
                isZh ? "输入至少 6 位口令或点击示例填充" : "Min 6 chars or autofill demo"
              }
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              error={errors.pass}
            />
            <div className="flex flex-wrap gap-2.5 pt-1">
              <EvfButton type="submit" variant="sage" loading={submitting}>
                <EvfIcon icon={ShieldCheck} size="xs" />
                {isZh ? "校验并连接知识库" : "Verify & Connect"}
              </EvfButton>
              <EvfButton type="button" variant="outline" onClick={fillDemo}>
                {isZh ? "填充示例凭据" : "Fill Demo"}
              </EvfButton>
            </div>
          </form>

          {connected ? (
            <div className="evf-canopy-settle flex items-center gap-2.5 rounded-[6px] border border-[var(--evf-sage)]/45 bg-[var(--evf-sage-soft)] px-3.5 py-2.5 text-xs text-[var(--evf-sage-text)]">
              <EvfIcon icon={Leaf} size="sm" />
              <span>
                {isZh
                  ? `已同步标本库 ${vaultId.toUpperCase()}（护眼档位：${contrast}）。`
                  : `Synced vault ${vaultId.toUpperCase()} (${contrast} comfort profile).`}
              </span>
            </div>
          ) : null}
        </section>

        <section className="min-w-0 space-y-5 lg:col-span-6">
          <div className="evf-card space-y-4 p-6">
            <div className="flex items-center gap-2">
              <EvfIcon icon={Sliders} size="sm" className="text-[var(--evf-sage-text)]" />
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "护眼对比与羊皮纸偏好" : "Eye-Comfort & Parchment Prefs"}
              </h2>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--evf-ink-sub)]">
                {isZh ? "暗色背景对比档位" : "Dark Surface Contrast"}
              </div>
              <EvfTabs
                value={contrast}
                onChange={setContrast}
                items={[
                  { id: "soft", label: "Soft" },
                  { id: "medium", label: "Medium" },
                  { id: "hard", label: "Hard" },
                ]}
              />
            </div>

            <div className="divide-y divide-[var(--evf-rule-faint)] border-t border-[var(--evf-rule)] pt-2">
              <EvfToggle
                checked={parchmentDay}
                onChange={setParchmentDay}
                label={isZh ? "日间自动启用暖羊皮纸画布" : "Auto Soft Parchment in Daylight"}
                description={
                  isZh
                    ? "白天使用 #fdf6e3 暖草纸底色并保持深松炭墨 AA 对比度。"
                    : "Switches daylight sessions to #fdf6e3 rag parchment with AA-darkened slate ink."
                }
              />
              <EvfToggle
                checked={warmLinks}
                onChange={setWarmLinks}
                label={isZh ? "林泉青双向链接高亮" : "Aqua Bidirectional Wiki Links"}
                description={
                  isZh
                    ? "用柔和林泉青标识标本交叉引用，避免刺眼纯蓝下划线。"
                    : "Highlights note backlinks in calm aqua instead of harsh default blue."
                }
              />
            </div>
          </div>

          <EvfYamlWindow filename="everforest-vault.yaml" tag="LIVE" lines={YAML_PREVIEW} />
        </section>
      </div>
    </div>
  );
}
