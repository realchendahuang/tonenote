"use client";

import { FileIcon } from "@react-symbols/icons/utils";
import { Paperclip, Square, Volume2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE, ToneIconSend } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import {
  isImeComposing,
  useIsomorphicLayoutEffect,
  useToneLocale,
  useToneMotionMode,
} from "../portal";
import { useToneVisualViewport } from "../visual-viewport";
import { ToneModelSwitcher, type ToneModelOption, type ToneModelParams } from "./model-switcher";
import { ToneCollapse } from "./presence";

export interface ToneMentionChip {
  id: string;
  label: string;
  kind: "file" | "skill" | "command" | "plugin";
}

export interface TonePromptAttachment {
  id: string;
  name: string;
  kind?: "image" | "file" | "audio";
  previewUrl?: string;
  size?: string;
}

export interface ToneSlashCommand {
  id: string;
  command: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export function TonePromptComposer({
  value,
  onChange,
  onSubmit,
  onStop,
  streaming = false,
  placeholder,
  mentions = [],
  onRemoveMention,
  attachments = [],
  onAddAttachment,
  onRemoveAttachment,
  slashCommands = [],
  mentionCandidates = [],
  onSelectSlashCommand,
  onSelectMention,
  models,
  model,
  onModelChange,
  modelParams,
  onModelParamsChange,
  contextPercent = 34,
  stickyKeyboard = true,
  locale: localeProp,
  className = "",
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  streaming?: boolean;
  placeholder?: string;
  mentions?: ReadonlyArray<ToneMentionChip>;
  onRemoveMention?: (id: string) => void;
  attachments?: ReadonlyArray<TonePromptAttachment>;
  onAddAttachment?: () => void;
  onRemoveAttachment?: (id: string) => void;
  slashCommands?: ReadonlyArray<ToneSlashCommand>;
  mentionCandidates?: ReadonlyArray<ToneMentionChip>;
  onSelectSlashCommand?: (command: ToneSlashCommand) => void;
  onSelectMention?: (mention: ToneMentionChip) => void;
  models?: ReadonlyArray<ToneModelOption>;
  model?: string;
  onModelChange?: (m: string) => void;
  modelParams?: ToneModelParams;
  onModelParamsChange?: (next: ToneModelParams) => void;
  contextPercent?: number;
  stickyKeyboard?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const { keyboardInset } = useToneVisualViewport({ enabled: stickyKeyboard });
  const textareaRef = React.useRef<HTMLTextAreaElement | null>(null);
  const [caretPos, setCaretPos] = React.useState(value.length);
  const [menuDismissedAt, setMenuDismissedAt] = React.useState<string | null>(null);
  const [activeMenuIdx, setActiveMenuIdx] = React.useState(0);
  const clampedCtx = Math.min(100, Math.max(0, contextPercent));
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clampedCtx / 100);

  useIsomorphicLayoutEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 44), 200)}px`;
  }, [value]);

  const activeTrigger = React.useMemo(() => {
    const clampedCaret = Math.min(caretPos, value.length);
    const before = value.slice(0, clampedCaret);
    const match = before.match(/(?:^|\s)([/@])([^\s/@]*)$/);
    if (!match) return null;
    const triggerChar = match[1] as "/" | "@";
    const queryText = match[2] ?? "";
    const tokenStart = clampedCaret - queryText.length - 1;
    const key = `${tokenStart}:${triggerChar}${queryText}`;
    if (menuDismissedAt === key) return null;
    if (triggerChar === "/" && slashCommands.length > 0) {
      const q = queryText.toLowerCase();
      const items = slashCommands.filter(
        (cmd) =>
          cmd.command.toLowerCase().includes(q) ||
          cmd.label.toLowerCase().includes(q) ||
          (cmd.description ?? "").toLowerCase().includes(q)
      );
      if (items.length === 0) return null;
      return { kind: "slash" as const, tokenStart, tokenEnd: clampedCaret, key, items };
    }
    if (triggerChar === "@" && mentionCandidates.length > 0) {
      const q = queryText.toLowerCase();
      const items = mentionCandidates.filter(
        (m) => m.label.toLowerCase().includes(q) || m.kind.toLowerCase().includes(q)
      );
      if (items.length === 0) return null;
      return { kind: "mention" as const, tokenStart, tokenEnd: clampedCaret, key, items };
    }
    return null;
  }, [caretPos, value, menuDismissedAt, slashCommands, mentionCandidates]);

  React.useEffect(() => {
    setActiveMenuIdx(0);
  }, [activeTrigger?.key]);

  const commitTriggerSelection = (index: number) => {
    if (!activeTrigger) return;
    const before = value.slice(0, activeTrigger.tokenStart);
    const after = value.slice(activeTrigger.tokenEnd);
    if (activeTrigger.kind === "slash") {
      const cmd = activeTrigger.items[index];
      if (!cmd) return;
      const inserted = onSelectSlashCommand ? "" : `/${cmd.command} `;
      const nextVal = `${before}${inserted}${after}`;
      onChange(nextVal);
      setCaretPos(before.length + inserted.length);
      onSelectSlashCommand?.(cmd);
    } else {
      const mention = activeTrigger.items[index];
      if (!mention) return;
      const inserted = onSelectMention ? "" : `@${mention.label} `;
      const nextVal = `${before}${inserted}${after}`;
      onChange(nextVal);
      setCaretPos(before.length + inserted.length);
      onSelectMention?.(mention);
    }
    setMenuDismissedAt(null);
    window.requestAnimationFrame(() => textareaRef.current?.focus());
  };

  const chipDotColor = (kind: ToneMentionChip["kind"]) => {
    switch (kind) {
      case "file":
        return "var(--tone-info)";
      case "skill":
        return "var(--tone-ai)";
      case "plugin":
        return "var(--tone-warning)";
      default:
        return "var(--tone-ink-faint)";
    }
  };

  const canSend = streaming || value.trim().length > 0 || attachments.length > 0;

  return (
    <div
      data-tone-glass-host=""
      data-tone-glass-surface="true"
      style={
        keyboardInset > 0
          ? { transform: "translate3d(0, calc(var(--tone-keyboard-inset, 0px) * -1), 0)" }
          : undefined
      }
      className={toneCn(
        "tone-glass-vessel relative overflow-visible rounded-[var(--tone-radius-xl)] border p-3.5 transition-[border-color,transform] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-border-hover)]",
        className
      )}
    >
      <ToneGlassSurfaceContext.Provider value={true}>
        {/* Floating / Slash Command & @ Mention Completion Menu */}
        <AnimatePresence>
          {activeTrigger && (
            <motion.div
              key={`trigger-${activeTrigger.kind}`}
              role="listbox"
              aria-label={
                activeTrigger.kind === "slash"
                  ? isZh
                    ? "斜杠命令"
                    : "Slash commands"
                  : isZh
                    ? "引用候选项"
                    : "Mention suggestions"
              }
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
              transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
              className="absolute right-0 bottom-full left-0 z-[var(--tone-z-popover)] mb-2"
            >
              <div
                data-tone-glass-host=""
                data-tone-glass-overlay="true"
                className="tone-glass-floating relative overflow-visible rounded-[var(--tone-radius-lg)] border"
              >
                <div className="tone-scrollbar relative z-10 max-h-56 overflow-y-auto rounded-[inherit] p-1.5">
                  <div className="px-2 py-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-faint)]">
                    {activeTrigger.kind === "slash"
                      ? isZh
                        ? "命令 (/)"
                        : "Commands (/)"
                      : isZh
                        ? "引用 (@)"
                        : "Mentions (@)"}
                  </div>
                  {activeTrigger.kind === "slash"
                    ? activeTrigger.items.map((cmd, idx) => {
                        const active = idx === activeMenuIdx;
                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onMouseEnter={() => setActiveMenuIdx(idx)}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              commitTriggerSelection(idx);
                            }}
                            className={toneCn(
                              "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left transition-colors",
                              active
                                ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              {cmd.icon && (
                                <span className="shrink-0 text-[var(--tone-ink-muted)]">
                                  {cmd.icon}
                                </span>
                              )}
                              <span
                                style={{ fontFamily: "var(--tone-font-mono)" }}
                                className="shrink-0 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]"
                              >
                                /{cmd.command}
                              </span>
                              <span className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                {cmd.description ?? cmd.label}
                              </span>
                            </span>
                          </button>
                        );
                      })
                    : activeTrigger.items.map((m, idx) => {
                        const active = idx === activeMenuIdx;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onMouseEnter={() => setActiveMenuIdx(idx)}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              commitTriggerSelection(idx);
                            }}
                            className={toneCn(
                              "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left transition-colors",
                              active
                                ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
                            )}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: chipDotColor(m.kind) }}
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                              />
                              <span
                                style={{ fontFamily: "var(--tone-font-mono)" }}
                                className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                              >
                                {m.label}
                              </span>
                            </span>
                            <span className="shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                              {m.kind}
                            </span>
                          </button>
                        );
                      })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Multimodal Attachments Bar */}
        <ToneCollapse open={attachments.length > 0} unmountOnExit>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {attachments.map((att) => (
                <motion.div
                  key={att.id}
                  layout={reduced ? false : "position"}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                  className="group relative inline-flex max-w-[200px] items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1 pr-2 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
                >
                  {att.kind === "image" && att.previewUrl ? (
                    <img
                      src={att.previewUrl}
                      alt={att.name}
                      className="h-7 w-7 shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] object-cover"
                    />
                  ) : (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]">
                      {att.kind === "audio" ? (
                        <Volume2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      ) : (
                        <FileIcon
                          fileName={att.name}
                          autoAssign
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0"
                        />
                      )}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium text-[var(--tone-ink)]">{att.name}</div>
                    {att.size && (
                      <div className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                        {att.size}
                      </div>
                    )}
                  </div>
                  {onRemoveAttachment && (
                    <button
                      type="button"
                      aria-label={isZh ? `移除附件 ${att.name}` : `Remove attachment ${att.name}`}
                      onClick={() => onRemoveAttachment(att.id)}
                      className="tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </ToneCollapse>

        <ToneCollapse open={mentions.length > 0} unmountOnExit>
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <AnimatePresence mode="popLayout" initial={false}>
              {mentions.map((m) => (
                <motion.span
                  key={m.id}
                  layout={reduced ? false : "position"}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: chipDotColor(m.kind) }}
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                  />
                  <span>{m.label}</span>
                  {onRemoveMention && (
                    <button
                      type="button"
                      aria-label={isZh ? `移除 ${m.label}` : `Remove ${m.label}`}
                      onClick={() => onRemoveMention(m.id)}
                      className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded opacity-70 transition-opacity hover:opacity-100"
                    >
                      <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </ToneCollapse>

        <textarea
          ref={textareaRef}
          rows={2}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setCaretPos(e.target.selectionStart ?? e.target.value.length);
            setMenuDismissedAt(null);
          }}
          onSelect={(e) => {
            setCaretPos(e.currentTarget.selectionStart ?? e.currentTarget.value.length);
          }}
          onKeyDown={(e) => {
            if (isImeComposing(e)) return;
            if (activeTrigger) {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveMenuIdx((prev) => (prev + 1) % activeTrigger.items.length);
                return;
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveMenuIdx(
                  (prev) => (prev - 1 + activeTrigger.items.length) % activeTrigger.items.length
                );
                return;
              }
              if (e.key === "Enter" || e.key === "Tab") {
                e.preventDefault();
                commitTriggerSelection(activeMenuIdx);
                return;
              }
              if (e.key === "Escape") {
                e.preventDefault();
                setMenuDismissedAt(activeTrigger.key);
                return;
              }
            }
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (!streaming && (value.trim() || attachments.length > 0)) onSubmit();
            }
          }}
          placeholder={
            placeholder ??
            (isZh ? "输入任务、/ 命令或 @ 引用文件..." : "Ask, type / command, or @mention...")
          }
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className="tone-scrollbar tone-field-autosize max-h-[200px] min-h-[44px] w-full resize-none overflow-y-auto bg-transparent text-[16px] leading-relaxed text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-base)]"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            {onAddAttachment && (
              <button
                type="button"
                onClick={onAddAttachment}
                aria-label={isZh ? "添加附件" : "Add attachment"}
                title={isZh ? "添加附件" : "Add attachment"}
                className="tone-focus tone-pressable tone-press-icon inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Paperclip size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            )}
            {models && model && onModelChange && (
              <ToneModelSwitcher
                size="sm"
                side="top"
                models={models}
                value={model}
                onValueChange={onModelChange}
                params={modelParams}
                onParamsChange={onModelParamsChange}
                locale={locale}
                ariaLabel={isZh ? "选择模型" : "Select model"}
              />
            )}
            <span
              title={isZh ? `上下文 ${clampedCtx}%` : `Context ${clampedCtx}%`}
              className="tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]"
            >
              <svg viewBox="0 0 18 18" className="h-4 w-4 -rotate-90" aria-hidden="true">
                <circle
                  cx="9"
                  cy="9"
                  r={radius}
                  fill="none"
                  stroke="var(--tone-border-strong)"
                  strokeWidth="2"
                />
                <circle
                  cx="9"
                  cy="9"
                  r={radius}
                  fill="none"
                  stroke={clampedCtx > 80 ? "var(--tone-warning)" : "var(--tone-accent)"}
                  strokeWidth="2"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  className="transition-[stroke-dashoffset,stroke] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
                />
              </svg>
              <span>{clampedCtx}%</span>
            </span>
          </div>

          <button
            type="button"
            onClick={streaming ? onStop : onSubmit}
            disabled={!canSend}
            aria-label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
            className={[
              "tone-pressable tone-press-icon tone-focus relative inline-flex h-8 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]",
              !canSend
                ? "cursor-not-allowed opacity-35"
                : "cursor-pointer hover:bg-[var(--tone-primary-hover)]",
            ].join(" ")}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {streaming ? (
                <motion.span
                  key="stop"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.78 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.78 }}
                  transition={resolveToneTransition(
                    { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                    motionMode
                  )}
                  className="inline-flex items-center justify-center"
                >
                  <Square
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    fill="currentColor"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="send"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.78 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.78 }}
                  transition={resolveToneTransition(
                    { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                    motionMode
                  )}
                  className="inline-flex items-center justify-center"
                >
                  <ToneIconSend size={14} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </ToneGlassSurfaceContext.Provider>
    </div>
  );
}
