/**
 * `@tone-ui/json-render/channels` — Anti-LCD omni-channel IM + Email compilation
 * engine with normalized 3-primitive interactions and zero-LLM in-place card updates.
 *
 * Supported native channels (8):
 * 1. Feishu Interactive Card JSON 2.0 (`feishuChannelCompiler`)
 * 2. DingTalk Interactive Card (`dingtalkChannelCompiler`)
 * 3. WeCom Template Card (`wecomChannelCompiler`)
 * 4. Slack Block Kit + Modal View (`slackChannelCompiler` + `createSlackStreamDebouncer`)
 * 5. Discord Components V2 (`discordChannelCompiler` + `createDiscordStreamDebouncer`)
 * 6. Microsoft Teams Adaptive Cards 1.5 (`teamsChannelCompiler`)
 * 7. Telegram Bot Rich Message + Inline Keyboard (`telegramChannelCompiler` + 64B callback codec)
 * 8. Email Inline-CSS Static HTML (`emailChannelCompiler` backed by Pure Architectural Neutral single-source palettes)
 */

// Core Anti-LCD engine, store, interaction loop, security helpers & debouncer
export {
  asBoolean,
  asNumber,
  asOptionalString,
  asString,
  buildAsciiBars,
  buildChannelPrompt,
  buildSafeChartSvg,
  createChannelStreamDebouncer,
  createDefaultChannelCatalog,
  createMemoryChannelStore,
  createToneChannelEngine,
  escapeHtml,
  escapeMarkdown,
  escapeSlackMrkdwn,
  escapeTelegramHtml,
  extractCardHeader,
  extractChartSummary,
  extractOptions,
  extractTableData,
  formatCellValue,
  inferChannelActionRisk,
  sanitizeChannelUrl,
  sanitizeIdentifierSegment,
  TONE_CHANNEL_COMPONENT_CATEGORIES,
  TONE_CHANNEL_COMPONENTS,
  TONE_CHART_COMPONENT_TYPES,
  truncateText,
  walkToneSpecForChannel,
  type ExtractedCardHeader,
  type ExtractedOption,
  type ExtractedTableData,
  type ToneChannelWalkContext,
} from "./core.ts";

// Shared Types
export type {
  ToneChannelActionCallback,
  ToneChannelActionRecord,
  ToneChannelBindingRecord,
  ToneChannelChartSeriesSummary,
  ToneChannelChartSummary,
  ToneChannelCompileOptions,
  ToneChannelCompileResult,
  ToneChannelCompiler,
  ToneChannelDebouncerOptions,
  ToneChannelEngine,
  ToneChannelEngineOptions,
  ToneChannelExecutedAction,
  ToneChannelId,
  ToneChannelInteractionEvent,
  ToneChannelInteractionResult,
  ToneChannelInteractionStatus,
  ToneChannelMessageStore,
  ToneChannelPendingApproval,
  ToneChannelPromptOptions,
  ToneChannelPublishResult,
  ToneChannelStoredMessage,
  ToneChannelStreamDebouncer,
  ToneChannelTheme,
  ToneChannelValidationIssue,
  ToneChannelValidationResult,
  ToneChannelWarning,
} from "./types.ts";

// 1. Feishu Interactive Card JSON 2.0
export {
  compileToFeishuCard,
  feishuChannelCompiler,
  feishuPrompt,
  validateFeishuCard,
  type FeishuBehavior,
  type FeishuButtonElement,
  type FeishuCardElement,
  type FeishuCardPayload,
  type FeishuChartElement,
  type FeishuCheckerElement,
  type FeishuCollapsiblePanelElement,
  type FeishuColumn,
  type FeishuColumnSetElement,
  type FeishuCompileOptions,
  type FeishuDivElement,
  type FeishuDivField,
  type FeishuFormElement,
  type FeishuHeaderTemplate,
  type FeishuHrElement,
  type FeishuInputElement,
  type FeishuLarkMdText,
  type FeishuMarkdownElement,
  type FeishuPlainText,
  type FeishuSelectStaticElement,
  type FeishuTableElement,
} from "./feishu.ts";

// 2. DingTalk Interactive Card
export {
  compileToDingTalkCard,
  dingtalkChannelCompiler,
  dingtalkPrompt,
  validateDingTalkCard,
  type DingTalkActionBlock,
  type DingTalkButtonItem,
  type DingTalkCardElement,
  type DingTalkCardPayload,
  type DingTalkCompileOptions,
  type DingTalkDividerBlock,
  type DingTalkFormBlock,
  type DingTalkFormField,
  type DingTalkMarkdownBlock,
  type DingTalkSectionBlock,
  type DingTalkTableBlock,
} from "./dingtalk.ts";

// 3. WeCom Template Card
export {
  compileToWeComCard,
  validateWeComCard,
  WECOM_MAX_BUTTONS,
  WECOM_MAX_CHECKBOX_OPTIONS,
  WECOM_MAX_HORIZONTAL_CONTENT,
  WECOM_MAX_JUMP_LINKS,
  WECOM_MAX_SELECT_LIST,
  WECOM_MAX_SELECT_OPTIONS,
  WECOM_MAX_SUBTITLE_CHARS,
  wecomChannelCompiler,
  wecomPrompt,
  type WeComButtonItem,
  type WeComCardPayload,
  type WeComCardType,
  type WeComCheckboxGroup,
  type WeComCompileOptions,
  type WeComHorizontalContentItem,
  type WeComJumpItem,
  type WeComSelectItem,
  type WeComTemplateCardBody,
} from "./wecom.ts";

// 4. Slack Block Kit + Modal View + Stream Debouncer
export {
  compileToSlackBlockKit,
  createSlackStreamDebouncer,
  SLACK_DEFAULT_DEBOUNCE_MS,
  SLACK_MAX_ACTIONS,
  SLACK_MAX_BLOCKS,
  SLACK_MAX_HEADER_CHARS,
  SLACK_MAX_SECTION_FIELDS,
  slackChannelCompiler,
  slackPrompt,
  validateSlackPayload,
  type SlackActionElement,
  type SlackActionsBlock,
  type SlackBlock,
  type SlackButtonElement,
  type SlackCheckboxesElement,
  type SlackCompileOptions,
  type SlackContextBlock,
  type SlackDividerBlock,
  type SlackHeaderBlock,
  type SlackInputBlock,
  type SlackModalView,
  type SlackMrkdwnText,
  type SlackPayload,
  type SlackPlainText,
  type SlackPlainTextInputElement,
  type SlackSectionBlock,
  type SlackStaticSelectElement,
  type SlackTableBlock,
  type SlackTableCell,
} from "./slack.ts";

// 5. Discord Components V2 + Stream Debouncer
export {
  compileToDiscordV2,
  createDiscordStreamDebouncer,
  DISCORD_DEFAULT_DEBOUNCE_MS,
  DISCORD_IS_COMPONENTS_V2,
  DISCORD_MAX_CUSTOM_ID_LEN,
  DISCORD_MAX_SELECT_OPTIONS,
  DISCORD_MAX_TOTAL_COMPONENTS,
  DiscordButtonStyle,
  discordChannelCompiler,
  DiscordComponentType,
  discordPrompt,
  validateDiscordV2Payload,
  type DiscordActionRowComponent,
  type DiscordButtonComponent,
  type DiscordCompileOptions,
  type DiscordComponentsV2Payload,
  type DiscordContainerChild,
  type DiscordContainerComponent,
  type DiscordSectionComponent,
  type DiscordSeparatorComponent,
  type DiscordStringSelectComponent,
  type DiscordTextDisplayComponent,
  type DiscordTopLevelComponent,
} from "./discord.ts";

// 6. Microsoft Teams Adaptive Cards 1.5
export {
  compileToTeamsAdaptiveCard,
  TEAMS_ADAPTIVE_CARD_SCHEMA,
  teamsChannelCompiler,
  teamsPrompt,
  validateTeamsAdaptiveCard,
  type TeamsAction,
  type TeamsActionOpenUrl,
  type TeamsActionSet,
  type TeamsActionShowCard,
  type TeamsActionSubmit,
  type TeamsAdaptiveCardPayload,
  type TeamsCardElement,
  type TeamsColumn,
  type TeamsColumnSet,
  type TeamsCompileOptions,
  type TeamsContainer,
  type TeamsFactSet,
  type TeamsInputChoiceSet,
  type TeamsInputText,
  type TeamsInputToggle,
  type TeamsTable,
  type TeamsTableCell,
  type TeamsTableRow,
  type TeamsTextBlock,
} from "./teams.ts";

// 7. Telegram Bot Rich Message + Inline Keyboard + 64B Callback Codec
export {
  compileToTelegramMessage,
  createTelegramCallbackRegistry,
  decodeTelegramCallbackData,
  encodeTelegramCallbackData,
  TELEGRAM_MAX_CALLBACK_DATA_BYTES,
  TELEGRAM_MAX_TEXT_CHARS,
  telegramChannelCompiler,
  telegramPrompt,
  utf8ByteLength,
  validateTelegramPayload,
  type EncodedTelegramCallback,
  type TelegramCallbackPayload,
  type TelegramCallbackRegistry,
  type TelegramCompileOptions,
  type TelegramInlineKeyboardButton,
  type TelegramMessagePayload,
} from "./telegram.ts";

// 8. Email Inline-CSS Static HTML
export {
  compileToEmailHtml,
  emailChannelCompiler,
  emailPrompt,
  getEmailThemePalette,
  validateEmailHtml,
  type EmailCompileOptions,
  type EmailHtmlPayload,
} from "./email.ts";

// Channel Registry Lookup
import { dingtalkChannelCompiler } from "./dingtalk.ts";
import { discordChannelCompiler } from "./discord.ts";
import { emailChannelCompiler } from "./email.ts";
import { feishuChannelCompiler } from "./feishu.ts";
import { slackChannelCompiler } from "./slack.ts";
import { teamsChannelCompiler } from "./teams.ts";
import { telegramChannelCompiler } from "./telegram.ts";
import type { ToneChannelCompiler, ToneChannelId } from "./types.ts";
import { wecomChannelCompiler } from "./wecom.ts";

export const TONE_CHANNEL_COMPILERS: Readonly<
  Record<ToneChannelId, ToneChannelCompiler<any, any>>
> = {
  feishu: feishuChannelCompiler,
  dingtalk: dingtalkChannelCompiler,
  wecom: wecomChannelCompiler,
  slack: slackChannelCompiler,
  discord: discordChannelCompiler,
  teams: teamsChannelCompiler,
  telegram: telegramChannelCompiler,
  email: emailChannelCompiler,
};

export function getToneChannelCompiler(id: ToneChannelId): ToneChannelCompiler<any, any> {
  return TONE_CHANNEL_COMPILERS[id];
}
