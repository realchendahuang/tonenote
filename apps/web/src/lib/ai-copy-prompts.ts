import type { Locale } from "@tonenote/core";

function pickLocaleValue<T>(locale: Locale, map: Readonly<Record<Locale, T>>): T {
  return map[locale] ?? map.en;
}

export const TONE_SITE_ORIGIN = "https://tonenote.chendahuang.com";
export const TONE_SKILL_URL = `${TONE_SITE_ORIGIN}/packs/tone/SKILL.md`;
export const TONE_START_URL = `${TONE_SITE_ORIGIN}/r/tone/start.md`;

/**
 * Verified L0–L2 progressive doc endpoint for every `/guidelines/<slug>` System topic.
 * Every path maps 1:1 to a static artifact emitted under `apps/web/public/r/tone/`.
 */
export const SYSTEM_TOPIC_DOC_PATHS: Readonly<Record<string, string>> = {
  principles: "/r/tone/start.md",
  identity: "/r/tone/rules/copy.md",
  color: "/r/tone/rules/color.md",
  typography: "/r/tone/rules/typography.md",
  layout: "/r/tone/rules/layout.md",
  shape: "/r/tone/tokens/elevation.md",
  materials: "/r/tone/rules/layout.md",
  icons: "/r/tone/rules/layout.md",
  states: "/r/tone/rules/a11y.md",
  keyboards: "/r/tone/rules/a11y.md",
  "touch-gestures": "/r/tone/rules/a11y.md",
  motion: "/r/tone/rules/motion.md",
  "sound-haptics": "/r/tone/rules/motion.md",
  writing: "/r/tone/rules/copy.md",
  "entering-data": "/r/tone/rules/a11y.md",
  charting: "/r/tone/rules/color.md",
  feedback: "/r/tone/rules/copy.md",
  modality: "/r/tone/rules/a11y.md",
  accessibility: "/r/tone/rules/a11y.md",
  "i18n-rtl": "/r/tone/rules/a11y.md",
  tokens: "/r/tone/tokens/core.md",
  "component-architecture": "/r/tone/stacks/react.md",
  platforms: "/r/tone/stacks/native.md",
  "generative-ai": "/r/tone/guides/genui.md",
};

export function getCopyForAiLabel(locale: Locale): string {
  return pickLocaleValue(locale, {
    zh: "复制给 AI",
    "zh-tw": "複製給 AI",
    en: "Copy for AI",
    ja: "AI 向けにコピー",
    ko: "AI용 복사",
    fr: "Copier pour l'IA",
    de: "Für KI kopieren",
    es: "Copiar para IA",
    pt: "Copiar para IA",
    ar: "نسخ للذكاء الاصطناعي",
  });
}

export function getCopiedLabel(locale: Locale): string {
  return pickLocaleValue(locale, {
    zh: "已复制",
    "zh-tw": "已複製",
    en: "Copied",
    ja: "コピー済み",
    ko: "복사됨",
    fr: "Copié",
    de: "Kopiert",
    es: "Copiado",
    pt: "Copiado",
    ar: "تم النسخ",
  });
}

export function getCatalogApiUrl(slug: string): string {
  return `${TONE_SITE_ORIGIN}/r/tone/api/${slug}.md`;
}

export function getSystemTopicDocUrl(slug: string): string {
  const path = SYSTEM_TOPIC_DOC_PATHS[slug] ?? "/r/tone/start.md";
  return `${TONE_SITE_ORIGIN}${path}`;
}

export interface CatalogCopyPromptParams {
  readonly locale: Locale;
  readonly displayName: string;
  readonly exportName: string;
  readonly slug: string;
}

/**
 * Builds a concise, pitfall-hardened "Copy for AI" prompt for Component and Pattern detail pages.
 * Arms coding agents with the slim L2 API card + L0 start router + G²/polarity/IME/audit guardrails.
 */
export function buildCatalogCopyForAiPrompt({
  locale,
  displayName,
  exportName,
  slug,
}: CatalogCopyPromptParams): string {
  const apiUrl = getCatalogApiUrl(slug);
  return pickLocaleValue(locale, {
    zh: `请在当前项目中使用 Tone UI 的「${displayName}」（${exportName}）：按需读取 ${apiUrl} 与 ${TONE_START_URL}（Skill: ${TONE_SKILL_URL}）。仅使用 --tone-* 语义令牌与 G² 连续圆角（禁原始 rounded-* / 内联 borderRadius），彩色填充分离极性（用 --tone-ink-on-accent 禁 --tone-ink-on-primary），输入回车守护 CJK IME isComposing，完成后运行 tone.mjs audit --fix。`,
    "zh-tw": `請在目前專案中使用 Tone UI 的「${displayName}」（${exportName}）：按需讀取 ${apiUrl} 與 ${TONE_START_URL}（Skill: ${TONE_SKILL_URL}）。僅使用 --tone-* 語意權杖與 G² 連續圓角（禁原始 rounded-* / 行內 borderRadius），彩色填滿分離極性（用 --tone-ink-on-accent 禁 --tone-ink-on-primary），輸入 Enter 守護 CJK IME isComposing，完成後執行 tone.mjs audit --fix。`,
    en: `Use Tone UI's ${displayName} (${exportName}) in this project — read ${apiUrl} and ${TONE_START_URL} on demand (Skill: ${TONE_SKILL_URL}). Enforce semantic --tone-* tokens & G² corners (zero raw rounded-* or inline borderRadius), polarity isolation (--tone-ink-on-accent on colored fills, never --tone-ink-on-primary), CJK IME isComposing guards on inputs, and run tone.mjs audit --fix.`,
    ja: `このプロジェクトで Tone UI の「${displayName}」（${exportName}）を使用してください。必要に応じて ${apiUrl} と ${TONE_START_URL}（Skill: ${TONE_SKILL_URL}）を参照し、--tone-* セマンティックトークンと G² 連続角丸（生の rounded-* / インライン borderRadius 禁止）、色付き塗りの極性分離（--tone-ink-on-accent を使用）、入力の IME isComposing ガードを徹底し、完了後に tone.mjs audit --fix を実行してください。`,
    ko: `이 프로젝트에서 Tone UI의 ${displayName}(${exportName})을(를) 사용하세요. 필요 시 ${apiUrl} 및 ${TONE_START_URL} (Skill: ${TONE_SKILL_URL})을 참고하고, --tone-* 시맨틱 토큰과 G² 연속 모서리(원시 rounded-* 및 인라인 borderRadius 금지), 유색 채우기 극성 분리(--tone-ink-on-accent 사용), 입력 IME isComposing 가드를 준수한 뒤 tone.mjs audit --fix를 실행하세요.`,
    fr: `Utilisez ${displayName} (${exportName}) de Tone UI dans ce projet — consultez ${apiUrl} et ${TONE_START_URL} à la demande (Skill : ${TONE_SKILL_URL}). Appliquez les tokens --tone-* et les coins continus G² (zéro rounded-* brut ou borderRadius inline), l'isolation de polarité (--tone-ink-on-accent sur les fonds colorés), la garde IME isComposing sur les saisies, puis exécutez tone.mjs audit --fix.`,
    de: `Verwende ${displayName} (${exportName}) aus Tone UI in diesem Projekt — lies bei Bedarf ${apiUrl} und ${TONE_START_URL} (Skill: ${TONE_SKILL_URL}). Nutze ausschließlich --tone-* Tokens und kontinuierliche G²-Ecken (kein rohes rounded-* oder inline borderRadius), Polaritätstrennung (--tone-ink-on-accent auf farbigen Flächen), IME-isComposing-Schutz bei Eingaben und führe anschließend tone.mjs audit --fix aus.`,
    es: `Usa ${displayName} (${exportName}) de Tone UI en este proyecto — consulta ${apiUrl} y ${TONE_START_URL} bajo demanda (Skill: ${TONE_SKILL_URL}). Aplica solo tokens --tone-* y esquinas continuas G² (cero rounded-* directo ni borderRadius inline), aislamiento de polaridad (--tone-ink-on-accent en rellenos de color), guarda IME isComposing en entradas y ejecuta tone.mjs audit --fix.`,
    pt: `Use ${displayName} (${exportName}) do Tone UI neste projeto — consulte ${apiUrl} e ${TONE_START_URL} sob demanda (Skill: ${TONE_SKILL_URL}). Use apenas tokens --tone-* e cantos contínuos G² (zero rounded-* bruto ou borderRadius inline), isolamento de polaridade (--tone-ink-on-accent em fundos coloridos), guarda IME isComposing em entradas e execute tone.mjs audit --fix.`,
    ar: `استخدم ${displayName} (${exportName}) من Tone UI في هذا المشروع — راجع ${apiUrl} و${TONE_START_URL} عند الحاجة (Skill: ${TONE_SKILL_URL}). التزم برموز --tone-* الدلالية وزوايا G² المتصلة (دون rounded-* خام أو borderRadius مضمّن)، وفصل القطبية (--tone-ink-on-accent على الخلفيات الملوّنة)، وحماية IME isComposing وخصائص RTL المنطقية، ثم نفّذ tone.mjs audit --fix.`,
  });
}

export interface SystemTopicCopyPromptParams {
  readonly locale: Locale;
  readonly slug: string;
  readonly title: string;
}

/**
 * Builds a concise "Copy for AI" prompt for `/guidelines/<slug>` System specification pages.
 * Always resolves to an existing static doc under `/r/tone/`.
 */
export function buildSystemTopicCopyForAiPrompt({
  locale,
  slug,
  title,
}: SystemTopicCopyPromptParams): string {
  const docUrl = getSystemTopicDocUrl(slug);
  const refs = docUrl === TONE_START_URL ? docUrl : `${docUrl} / ${TONE_START_URL}`;
  return pickLocaleValue(locale, {
    zh: `请按 Tone UI 的「${title}」规范实现或对齐当前界面：按需读取 ${refs}（Skill: ${TONE_SKILL_URL}）。严格遵守 --tone-* 语义令牌、G² 连续圆角（TONE-018 禁原始 rounded-*）、亮暗极性隔离与无障碍/IME 护栏，完成后运行 tone.mjs audit --fix --align。`,
    "zh-tw": `請依 Tone UI 的「${title}」規範實作或對齊目前介面：按需讀取 ${refs}（Skill: ${TONE_SKILL_URL}）。嚴格遵守 --tone-* 語意權杖、G² 連續圓角（TONE-018 禁原始 rounded-*）、亮暗極性隔離與無障礙／IME 護欄，完成後執行 tone.mjs audit --fix --align。`,
    en: `Apply Tone UI's "${title}" specification to this project — read ${refs} on demand (Skill: ${TONE_SKILL_URL}). Enforce semantic --tone-* tokens, G² continuous corners (TONE-018: zero raw rounded-*), Light/Dark polarity isolation, and a11y/IME guardrails, then run tone.mjs audit --fix --align.`,
    ja: `このプロジェクトに Tone UI の「${title}」仕様を適用してください。必要に応じて ${refs}（Skill: ${TONE_SKILL_URL}）を参照し、--tone-* トークン、G² 連続角丸（TONE-018）、明暗極性分離、a11y/IME ガードを徹底した上で tone.mjs audit --fix --align を実行してください。`,
    ko: `이 프로젝트에 Tone UI의 "${title}" 규격을 적용하세요. 필요 시 ${refs} (Skill: ${TONE_SKILL_URL})을 참고하여 --tone-* 토큰, G² 연속 모서리(TONE-018), 라이트/다크 극성 분리, 접근성/IME 가드를 준수한 뒤 tone.mjs audit --fix --align을 실행하세요.`,
    fr: `Appliquez la spécification « ${title} » de Tone UI à ce projet — consultez ${refs} à la demande (Skill : ${TONE_SKILL_URL}). Respectez les tokens --tone-*, les coins continus G² (TONE-018), l'isolation de polarité clair/sombre et les gardes a11y/IME, puis exécutez tone.mjs audit --fix --align.`,
    de: `Wende die Tone-UI-Spezifikation „${title}“ auf dieses Projekt an — lies bei Bedarf ${refs} (Skill: ${TONE_SKILL_URL}). Beachte --tone-* Tokens, kontinuierliche G²-Ecken (TONE-018), Hell/Dunkel-Polaritätstrennung sowie A11y-/IME-Schutz und führe danach tone.mjs audit --fix --align aus.`,
    es: `Aplica la especificación "${title}" de Tone UI a este proyecto — consulta ${refs} bajo demanda (Skill: ${TONE_SKILL_URL}). Cumple con tokens --tone-*, esquinas continuas G² (TONE-018), aislamiento de polaridad claro/oscuro y guardas a11y/IME, luego ejecuta tone.mjs audit --fix --align.`,
    pt: `Aplique a especificação "${title}" do Tone UI a este projeto — consulte ${refs} sob demanda (Skill: ${TONE_SKILL_URL}). Siga tokens --tone-*, cantos contínuos G² (TONE-018), isolamento de polaridade claro/escuro e guardas a11y/IME, e execute tone.mjs audit --fix --align.`,
    ar: `طبّق مواصفة «${title}» من Tone UI على هذا المشروع — راجع ${refs} عند الحاجة (Skill: ${TONE_SKILL_URL}). التزم برموز --tone-* وزوايا G² المتصلة (TONE-018) وفصل القطبية وخصائص RTL والوصول/IME، ثم نفّذ tone.mjs audit --fix --align.`,
  });
}
