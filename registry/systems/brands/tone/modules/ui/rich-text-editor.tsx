"use client";

import { Placeholder } from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import {
  AlertCircle,
  Bold,
  Check,
  Code,
  FileCode2,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import {
  isToneZhLocale,
  resolveToneLocaleDirection,
  sanitizeToneSafeHref,
  type ToneLocale,
} from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useModalStack } from "../portal";
import { isImeComposing, useToneLocale } from "../runtime";
import { ToneButton } from "./button";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";

export interface ToneRichTextEditorProps {
  /** Controlled HTML content. */
  value?: string;
  /** Uncontrolled initial HTML content. */
  defaultValue?: string;
  /** Fired whenever editor content changes with `(html, plainText)`. */
  onChange?: (html: string, plainText: string) => void;
  placeholder?: string;
  /** Show formatting toolbar above the editor surface. Defaults to `true`. */
  showToolbar?: boolean;
  /** Show live character & word count in footer. Defaults to `false`. */
  showWordCount?: boolean;
  /** Minimum height of the editable well in CSS length or px number. Defaults to `140`. */
  minHeight?: number | string;
  /** Optional max height making the editable area scroll beneath a sticky toolbar. */
  maxHeight?: number | string;
  readOnly?: boolean;
  disabled?: boolean;
  error?: string | boolean | null;
  id?: string;
  name?: string;
  locale?: ToneLocale;
  ariaLabel?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

interface ToolbarAction {
  id: string;
  group: "marks" | "blocks" | "insert" | "history";
  labelEn: string;
  labelZh: string;
  shortcut?: string;
  icon: React.ReactNode;
  active: boolean;
  disabled?: boolean;
  onRun: () => void;
}

const TOOLBAR_SKELETON_KEYS = [
  "bold",
  "italic",
  "underline",
  "strike",
  "code",
  "h1",
  "h2",
  "h3",
  "bulletList",
  "orderedList",
  "blockquote",
  "codeBlock",
  "horizontalRule",
  "link",
  "undo",
  "redo",
] as const;

/**
 * Headless rich-text editor (`ToneRichTextEditor` / `RichTextEditor`) powered by Tiptap v3
 * (`StarterKit` including Link, CodeBlock, Headings H1–H3, Underline, HorizontalRule) with
 * zero-CLS toolbar skeleton during SSR mount, cursor-preserving controlled sync, inline URL bar,
 * memoized CJK-aware word counting, and form-field error integration.
 */
export const ToneRichTextEditor = React.forwardRef<HTMLDivElement, ToneRichTextEditorProps>(
  function ToneRichTextEditor(
    {
      value,
      defaultValue = "",
      onChange,
      placeholder,
      showToolbar = true,
      showWordCount = false,
      minHeight = 140,
      maxHeight,
      readOnly = false,
      disabled: disabledProp,
      error,
      id: idProp,
      name,
      locale: localeProp,
      ariaLabel,
      "aria-label": ariaLabelKebab,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-describedby": ariaDescribedbyProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
    const fieldCtx = useToneFieldContext();
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const editable = !effectiveDisabled && !readOnly;
    const effectiveId = idProp ?? fieldCtx?.controlId;
    const resolvedAriaLabel =
      ariaLabelKebab ??
      ariaLabel ??
      (ariaLabelledbyProp || fieldCtx?.hasLabel
        ? undefined
        : isZh
          ? "富文本编辑器"
          : "Rich text editor");

    const inheritedError = fieldCtx ? null : formError;
    const errorMessage =
      typeof error === "string" && error.length > 0
        ? error
        : error === false
          ? null
          : inheritedError;
    const showInlineError = Boolean(errorMessage && !fieldCtx?.errorMessage);
    const lastErrorRef = React.useRef<string | null>(errorMessage);
    if (errorMessage) lastErrorRef.current = errorMessage;
    const hasError = Boolean(error) || Boolean(fieldCtx?.invalid) || Boolean(errorMessage);
    const errorId = React.useId();
    const describedBy =
      [
        ariaDescribedbyProp,
        fieldCtx?.descriptionId,
        fieldCtx?.errorId,
        errorMessage ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const resolvedPlaceholder = placeholder ?? (isZh ? "输入正文…" : "Write something…");

    const onChangeRef = React.useRef(onChange);
    onChangeRef.current = onChange;
    const lastEmittedHtmlRef = React.useRef<string | null>(null);

    const [plainText, setPlainText] = React.useState("");
    const [htmlValue, setHtmlValue] = React.useState(value ?? defaultValue ?? "");
    const [linkOpen, setLinkOpen] = React.useState(false);
    const [linkDraft, setLinkDraft] = React.useState("");
    const [linkError, setLinkError] = React.useState<string | null>(null);
    const linkInputRef = React.useRef<HTMLInputElement | null>(null);

    const placeholderRef = React.useRef(resolvedPlaceholder);
    placeholderRef.current = resolvedPlaceholder;
    const resolvedLabelledBy = ariaLabelledbyProp ?? fieldCtx?.labelId;

    const editorAttributes = React.useMemo<Record<string, string>>(
      () => ({
        ...(effectiveId ? { id: effectiveId } : {}),
        role: "textbox",
        "aria-multiline": "true",
        ...(resolvedAriaLabel ? { "aria-label": resolvedAriaLabel } : {}),
        ...(resolvedLabelledBy ? { "aria-labelledby": resolvedLabelledBy } : {}),
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        ...(hasError ? { "aria-invalid": "true" } : {}),
        class: toneCn(
          "tone-prose max-w-none px-3.5 py-3 text-[length:var(--tone-text-base)] leading-[1.68] text-[var(--tone-ink)] outline-none",
          "[&_p.is-editor-empty:first-child::before]:pointer-events-none [&_p.is-editor-empty:first-child::before]:float-start [&_p.is-editor-empty:first-child::before]:h-0 [&_p.is-editor-empty:first-child::before]:text-[var(--tone-ink-faint)] [&_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]"
        ),
      }),
      [effectiveId, resolvedAriaLabel, resolvedLabelledBy, describedBy, hasError]
    );

    const editor = useEditor({
      extensions: [
        StarterKit.configure({
          heading: { levels: [1, 2, 3] },
          link: { openOnClick: false, autolink: true },
        }),
        Placeholder.configure({
          placeholder: () => placeholderRef.current,
        }),
      ],
      content: value ?? defaultValue,
      editable,
      immediatelyRender: false,
      editorProps: {
        attributes: editorAttributes,
      },
      onCreate: ({ editor: instance }) => {
        const html = instance.getHTML();
        lastEmittedHtmlRef.current = html;
        setPlainText(instance.getText());
        setHtmlValue(html);
      },
      onUpdate: ({ editor: instance }) => {
        const html = instance.getHTML();
        const text = instance.getText();
        lastEmittedHtmlRef.current = html;
        setPlainText(text);
        setHtmlValue(html);
        onChangeRef.current?.(html, text);
      },
    });

    React.useEffect(() => {
      if (!editor || editor.isDestroyed) return;
      editor.setEditable(editable);
    }, [editor, editable]);

    React.useEffect(() => {
      if (!editor || editor.isDestroyed) return;
      editor.setOptions({
        editorProps: {
          attributes: editorAttributes,
        },
      });
    }, [editor, editorAttributes]);

    React.useEffect(() => {
      if (!editor || editor.isDestroyed) return;
      editor.view.dispatch(editor.state.tr);
    }, [editor, resolvedPlaceholder]);

    // Skip `setContent` when value matches last emitted HTML so controlled echoes never reset selection
    React.useEffect(() => {
      if (!editor || editor.isDestroyed || value === undefined) return;
      if (value === lastEmittedHtmlRef.current) return;
      if (editor.getHTML() === value) {
        lastEmittedHtmlRef.current = value;
        return;
      }
      const { from, to } = editor.state.selection;
      editor.commands.setContent(value, { emitUpdate: false });
      const docSize = editor.state.doc.content.size;
      const safeFrom = Math.min(from, docSize);
      const safeTo = Math.min(to, docSize);
      try {
        editor.commands.setTextSelection({ from: safeFrom, to: safeTo });
      } catch {
        // Ignore if schema changed around previous selection offsets
      }
      lastEmittedHtmlRef.current = value;
      setPlainText(editor.getText());
      setHtmlValue(value);
    }, [editor, value]);

    React.useEffect(() => {
      if (linkOpen) {
        window.requestAnimationFrame(() => linkInputRef.current?.focus());
      }
    }, [linkOpen]);

    const openLinkBar = () => {
      if (!editor || !editable) return;
      const prevHref = (editor.getAttributes("link")?.href as string | undefined) ?? "";
      setLinkDraft(prevHref);
      setLinkError(null);
      setLinkOpen((v) => !v);
    };

    const applyLink = () => {
      if (!editor || !editable) return;
      const raw = linkDraft.trim();
      if (!raw) {
        editor.chain().focus().unsetLink().run();
        setLinkOpen(false);
        setLinkError(null);
        return;
      }
      const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) ? raw : `https://${raw}`;
      const safeHref = sanitizeToneSafeHref(candidate);
      if (!safeHref) {
        setLinkError(isZh ? "链接格式无效" : "Invalid URL");
        return;
      }
      editor.chain().focus().extendMarkRange("link").setLink({ href: safeHref }).run();
      setLinkOpen(false);
      setLinkError(null);
    };

    const actions: ToolbarAction[] = editor
      ? [
          {
            id: "bold",
            group: "marks",
            labelEn: "Bold",
            labelZh: "加粗",
            shortcut: "⌘B",
            icon: <Bold size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("bold"),
            onRun: () => editor.chain().focus().toggleBold().run(),
          },
          {
            id: "italic",
            group: "marks",
            labelEn: "Italic",
            labelZh: "斜体",
            shortcut: "⌘I",
            icon: <Italic size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("italic"),
            onRun: () => editor.chain().focus().toggleItalic().run(),
          },
          {
            id: "underline",
            group: "marks",
            labelEn: "Underline",
            labelZh: "下划线",
            shortcut: "⌘U",
            icon: <Underline size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("underline"),
            onRun: () => editor.chain().focus().toggleUnderline().run(),
          },
          {
            id: "strike",
            group: "marks",
            labelEn: "Strikethrough",
            labelZh: "删除线",
            icon: <Strikethrough size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("strike"),
            onRun: () => editor.chain().focus().toggleStrike().run(),
          },
          {
            id: "code",
            group: "marks",
            labelEn: "Inline code",
            labelZh: "行内代码",
            shortcut: "⌘E",
            icon: <Code size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("code"),
            onRun: () => editor.chain().focus().toggleCode().run(),
          },
          {
            id: "h1",
            group: "blocks",
            labelEn: "Heading 1",
            labelZh: "一级标题",
            icon: <Heading1 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("heading", { level: 1 }),
            onRun: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
          },
          {
            id: "h2",
            group: "blocks",
            labelEn: "Heading 2",
            labelZh: "二级标题",
            icon: <Heading2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("heading", { level: 2 }),
            onRun: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
          },
          {
            id: "h3",
            group: "blocks",
            labelEn: "Heading 3",
            labelZh: "三级标题",
            icon: <Heading3 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("heading", { level: 3 }),
            onRun: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
          },
          {
            id: "bulletList",
            group: "blocks",
            labelEn: "Bullet list",
            labelZh: "无序列表",
            icon: <List size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("bulletList"),
            onRun: () => editor.chain().focus().toggleBulletList().run(),
          },
          {
            id: "orderedList",
            group: "blocks",
            labelEn: "Ordered list",
            labelZh: "有序列表",
            icon: <ListOrdered size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("orderedList"),
            onRun: () => editor.chain().focus().toggleOrderedList().run(),
          },
          {
            id: "blockquote",
            group: "blocks",
            labelEn: "Quote",
            labelZh: "引用",
            icon: <Quote size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("blockquote"),
            onRun: () => editor.chain().focus().toggleBlockquote().run(),
          },
          {
            id: "codeBlock",
            group: "insert",
            labelEn: "Code block",
            labelZh: "代码块",
            icon: <FileCode2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("codeBlock"),
            onRun: () => editor.chain().focus().toggleCodeBlock().run(),
          },
          {
            id: "horizontalRule",
            group: "insert",
            labelEn: "Divider",
            labelZh: "分隔线",
            icon: <Minus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: false,
            onRun: () => editor.chain().focus().setHorizontalRule().run(),
          },
          {
            id: "link",
            group: "insert",
            labelEn: "Link",
            labelZh: "插入链接",
            shortcut: "⌘K",
            icon: <Link2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("link") || linkOpen,
            onRun: openLinkBar,
          },
          {
            id: "undo",
            group: "history",
            labelEn: "Undo",
            labelZh: "撤销",
            shortcut: "⌘Z",
            icon: <Undo2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: false,
            disabled: !editor.can().undo(),
            onRun: () => editor.chain().focus().undo().run(),
          },
          {
            id: "redo",
            group: "history",
            labelEn: "Redo",
            labelZh: "重做",
            shortcut: "⌘⇧Z",
            icon: <Redo2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: false,
            disabled: !editor.can().redo(),
            onRun: () => editor.chain().focus().redo().run(),
          },
        ]
      : [];

    const charCount = plainText.length;
    const wordCount = React.useMemo(() => {
      const trimmed = plainText.trim();
      if (!trimmed) return 0;
      if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
        const seg = new Intl.Segmenter(isZh ? "zh" : undefined, { granularity: "word" });
        let count = 0;
        for (const part of seg.segment(trimmed)) {
          if (part.isWordLike) count += 1;
        }
        return count;
      }
      const cjk = trimmed.match(
        /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/g
      );
      const nonCjk = trimmed
        .replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/g, " ")
        .trim();
      return (cjk?.length ?? 0) + (nonCjk ? nonCjk.split(/\s+/).length : 0);
    }, [plainText, isZh]);

    const resolvedMinHeight = typeof minHeight === "number" ? `${minHeight}px` : minHeight;
    const resolvedMaxHeight =
      maxHeight !== undefined
        ? typeof maxHeight === "number"
          ? `${maxHeight}px`
          : maxHeight
        : undefined;
    const toolbarBtnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const [toolbarFocusIdx, setToolbarFocusIdx] = React.useState(0);

    const enabledToolbarIndices = actions
      .map((action, idx) => (!editable || Boolean(action.disabled) ? -1 : idx))
      .filter((idx) => idx >= 0);
    const activeToolbarTabIdx = enabledToolbarIndices.includes(toolbarFocusIdx)
      ? toolbarFocusIdx
      : (enabledToolbarIndices[0] ?? 0);

    const closeLinkBar = React.useCallback(() => {
      setLinkOpen(false);
      editor?.commands.focus();
    }, [editor]);

    useModalStack(linkOpen && editable, closeLinkBar, "floating");

    const handleToolbarKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (isImeComposing(e) || enabledToolbarIndices.length === 0) return;
      const isRtl = resolveToneLocaleDirection(locale) === "rtl";
      const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
      const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
      const pos = enabledToolbarIndices.indexOf(activeToolbarTabIdx);
      let nextIdx: number | null = null;
      if (e.key === nextKey) {
        nextIdx = enabledToolbarIndices[(pos + 1) % enabledToolbarIndices.length]!;
      } else if (e.key === prevKey) {
        nextIdx =
          enabledToolbarIndices[
            (pos - 1 + enabledToolbarIndices.length) % enabledToolbarIndices.length
          ]!;
      } else if (e.key === "Home") {
        nextIdx = enabledToolbarIndices[0]!;
      } else if (e.key === "End") {
        nextIdx = enabledToolbarIndices[enabledToolbarIndices.length - 1]!;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        setToolbarFocusIdx(nextIdx);
        toolbarBtnRefs.current[nextIdx]?.focus();
      }
    };

    return (
      <div ref={ref} data-slot="rich-text-editor" className={toneCn("min-w-0", className)}>
        <div
          data-disabled={effectiveDisabled ? "true" : undefined}
          data-invalid={hasError ? "true" : undefined}
          className="tone-field-surface overflow-hidden rounded-[var(--tone-radius-md)]"
        >
          {showToolbar && (
            <div
              role="toolbar"
              aria-orientation="horizontal"
              aria-label={isZh ? "文本格式工具栏" : "Text formatting"}
              onKeyDown={handleToolbarKeyDown}
              className="flex flex-wrap items-center gap-1 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5 max-md:gap-2"
            >
              {editor
                ? actions.map((action, idx) => {
                    const prevGroup = idx > 0 ? actions[idx - 1]?.group : action.group;
                    const showDivider = idx > 0 && prevGroup !== action.group;
                    const label = isZh ? action.labelZh : action.labelEn;
                    const titleText = action.shortcut ? `${label} (${action.shortcut})` : label;
                    const isDisabled = !editable || Boolean(action.disabled);
                    const isTabStop = !isDisabled && idx === activeToolbarTabIdx;
                    return (
                      <React.Fragment key={action.id}>
                        {showDivider && (
                          <span
                            aria-hidden="true"
                            className="mx-0.5 h-4 w-px shrink-0 bg-[var(--tone-border)] max-md:hidden"
                          />
                        )}
                        <button
                          ref={(el) => {
                            toolbarBtnRefs.current[idx] = el;
                          }}
                          type="button"
                          tabIndex={isTabStop ? 0 : -1}
                          disabled={isDisabled}
                          aria-label={label}
                          aria-pressed={action.active}
                          title={titleText}
                          onFocus={() => setToolbarFocusIdx(idx)}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={action.onRun}
                          className={toneCn(
                            "tone-focus tone-pressable tone-press-icon relative inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] max-md:h-9 max-md:w-9",
                            action.active
                              ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border)] ring-inset"
                              : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                            isDisabled && "cursor-not-allowed opacity-40 hover:bg-transparent"
                          )}
                        >
                          <span className="inline-flex items-center justify-center">
                            {action.icon}
                          </span>
                        </button>
                      </React.Fragment>
                    );
                  })
                : TOOLBAR_SKELETON_KEYS.map((key) => (
                    <span
                      key={key}
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] max-md:h-9 max-md:w-9"
                    />
                  ))}
            </div>
          )}

          {showToolbar && (
            <ToneCollapse open={linkOpen && editable} unmountOnExit>
              <div className="flex flex-wrap items-center gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                <input
                  ref={linkInputRef}
                  type="url"
                  value={linkDraft}
                  onChange={(e) => {
                    setLinkDraft(e.target.value);
                    if (linkError) setLinkError(null);
                  }}
                  onKeyDown={(e) => {
                    if (isImeComposing(e)) return;
                    if (e.key === "Enter") {
                      e.preventDefault();
                      applyLink();
                    } else if (e.key === "Escape") {
                      e.preventDefault();
                      e.stopPropagation();
                      closeLinkBar();
                    }
                  }}
                  placeholder={isZh ? "https://example.com" : "https://example.com"}
                  aria-label={isZh ? "链接地址" : "Link URL"}
                  className="tone-focus h-7 min-w-[160px] flex-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] px-2 text-[16px] text-[var(--tone-ink)] transition-[border-color,box-shadow] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] sm:text-[length:var(--tone-text-sm)]"
                />
                <ToneButton variant="primary" size="xs" onClick={applyLink}>
                  <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "应用" : "Apply"}</span>
                </ToneButton>
                {editor?.isActive("link") && (
                  <ToneButton
                    variant="ghost"
                    size="xs"
                    onClick={() => {
                      editor.chain().focus().unsetLink().run();
                      setLinkOpen(false);
                    }}
                  >
                    <Unlink size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "移除" : "Unlink"}</span>
                  </ToneButton>
                )}
                {linkError && (
                  <span
                    role="alert"
                    className="w-full text-[length:var(--tone-text-xs)] text-[var(--tone-danger-ink)]"
                  >
                    {linkError}
                  </span>
                )}
              </div>
            </ToneCollapse>
          )}

          <div
            style={{
              minHeight: resolvedMinHeight,
              ...(resolvedMaxHeight ? { maxHeight: resolvedMaxHeight } : {}),
            }}
            onKeyDown={(e) => {
              if (isImeComposing(e)) e.stopPropagation();
            }}
            onClick={(e) => {
              if (e.target === e.currentTarget && editable) editor?.commands.focus("end");
            }}
            className={toneCn("cursor-text", resolvedMaxHeight && "tone-scrollbar overflow-y-auto")}
          >
            <EditorContent editor={editor} />
          </div>
          {resolvedName && (
            <input type="hidden" name={resolvedName} value={value ?? htmlValue} readOnly />
          )}

          {showWordCount && (
            <div className="tone-tabular flex items-center justify-end gap-3 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
              <span>{isZh ? `${wordCount} 词` : `${wordCount} words`}</span>
              <span>{isZh ? `${charCount} 字符` : `${charCount} chars`}</span>
            </div>
          )}
        </div>

        <ToneCollapse open={showInlineError} unmountOnExit>
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 pt-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            <AlertCircle
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0"
            />
            <span>{errorMessage ?? lastErrorRef.current}</span>
          </p>
        </ToneCollapse>
      </div>
    );
  }
);

ToneRichTextEditor.displayName = "ToneRichTextEditor";

export const RichTextEditor = ToneRichTextEditor;
