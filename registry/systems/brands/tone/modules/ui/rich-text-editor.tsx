"use client";

import { Placeholder } from "@tiptap/extension-placeholder";
import { EditorContent, useEditor } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import {
  AlertCircle,
  Bold,
  Code,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";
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
  labelEn: string;
  labelZh: string;
  icon: React.ReactNode;
  active: boolean;
  disabled?: boolean;
  onRun: () => void;
}

/**
 * Headless rich-text editor (`ToneRichTextEditor` / `RichTextEditor`) powered by Tiptap
 * (ProseMirror) with 100% Tone UI semantic `--tone-*` tokens, accessible formatting toolbar,
 * bilingual labels, and form-field error integration.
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
    const isZh = locale === "zh";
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

    const resolvedPlaceholder =
      placeholder ?? (isZh ? "输入正文内容，支持 Markdown 快捷语法…" : "Write something…");

    const onChangeRef = React.useRef(onChange);
    onChangeRef.current = onChange;

    const [plainText, setPlainText] = React.useState("");
    const [htmlValue, setHtmlValue] = React.useState(value ?? defaultValue ?? "");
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
          "[&_p.is-editor-empty:first-child::before]:pointer-events-none [&_p.is-editor-empty:first-child::before]:float-left [&_p.is-editor-empty:first-child::before]:h-0 [&_p.is-editor-empty:first-child::before]:text-[var(--tone-ink-faint)] [&_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]"
        ),
      }),
      [effectiveId, resolvedAriaLabel, resolvedLabelledBy, describedBy, hasError]
    );

    const editor = useEditor({
      extensions: [
        StarterKit,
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
        setPlainText(instance.getText());
        setHtmlValue(instance.getHTML());
      },
      onUpdate: ({ editor: instance }) => {
        const html = instance.getHTML();
        const text = instance.getText();
        setPlainText(text);
        setHtmlValue(html);
        onChangeRef.current?.(html, text);
      },
    });

    React.useEffect(() => {
      if (!editor) return;
      editor.setEditable(editable);
    }, [editor, editable]);

    React.useEffect(() => {
      if (!editor) return;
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

    React.useEffect(() => {
      if (!editor || value === undefined) return;
      if (editor.getHTML() !== value) {
        editor.commands.setContent(value, { emitUpdate: false });
        setPlainText(editor.getText());
        setHtmlValue(value);
      }
    }, [editor, value]);

    const actions: ToolbarAction[] = editor
      ? [
          {
            id: "bold",
            labelEn: "Bold",
            labelZh: "加粗",
            icon: <Bold size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("bold"),
            onRun: () => editor.chain().focus().toggleBold().run(),
          },
          {
            id: "italic",
            labelEn: "Italic",
            labelZh: "斜体",
            icon: <Italic size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("italic"),
            onRun: () => editor.chain().focus().toggleItalic().run(),
          },
          {
            id: "strike",
            labelEn: "Strikethrough",
            labelZh: "删除线",
            icon: <Strikethrough size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("strike"),
            onRun: () => editor.chain().focus().toggleStrike().run(),
          },
          {
            id: "code",
            labelEn: "Inline code",
            labelZh: "行内代码",
            icon: <Code size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("code"),
            onRun: () => editor.chain().focus().toggleCode().run(),
          },
          {
            id: "heading",
            labelEn: "Heading",
            labelZh: "标题",
            icon: <Heading2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("heading", { level: 2 }),
            onRun: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
          },
          {
            id: "bulletList",
            labelEn: "Bullet list",
            labelZh: "无序列表",
            icon: <List size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("bulletList"),
            onRun: () => editor.chain().focus().toggleBulletList().run(),
          },
          {
            id: "orderedList",
            labelEn: "Ordered list",
            labelZh: "有序列表",
            icon: <ListOrdered size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("orderedList"),
            onRun: () => editor.chain().focus().toggleOrderedList().run(),
          },
          {
            id: "blockquote",
            labelEn: "Quote",
            labelZh: "引用",
            icon: <Quote size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: editor.isActive("blockquote"),
            onRun: () => editor.chain().focus().toggleBlockquote().run(),
          },
          {
            id: "undo",
            labelEn: "Undo",
            labelZh: "撤销",
            icon: <Undo2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: false,
            disabled: !editor.can().undo(),
            onRun: () => editor.chain().focus().undo().run(),
          },
          {
            id: "redo",
            labelEn: "Redo",
            labelZh: "重做",
            icon: <Redo2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
            active: false,
            disabled: !editor.can().redo(),
            onRun: () => editor.chain().focus().redo().run(),
          },
        ]
      : [];

    const charCount = plainText.length;
    const wordCount = (() => {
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
    })();
    const resolvedMinHeight = typeof minHeight === "number" ? `${minHeight}px` : minHeight;
    const toolbarBtnRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const [toolbarFocusIdx, setToolbarFocusIdx] = React.useState(0);

    const enabledToolbarIndices = actions
      .map((action, idx) => (!editable || Boolean(action.disabled) ? -1 : idx))
      .filter((idx) => idx >= 0);
    const activeToolbarTabIdx = enabledToolbarIndices.includes(toolbarFocusIdx)
      ? toolbarFocusIdx
      : (enabledToolbarIndices[0] ?? 0);

    const handleToolbarKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (enabledToolbarIndices.length === 0) return;
      const pos = enabledToolbarIndices.indexOf(activeToolbarTabIdx);
      let nextIdx: number | null = null;
      if (e.key === "ArrowRight") {
        nextIdx = enabledToolbarIndices[(pos + 1) % enabledToolbarIndices.length]!;
      } else if (e.key === "ArrowLeft") {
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
      <div ref={ref} className={toneCn("min-w-0", className)}>
        <div
          data-disabled={effectiveDisabled ? "true" : undefined}
          data-invalid={hasError ? "true" : undefined}
          className="tone-field-surface overflow-hidden rounded-[var(--tone-radius-md)]"
        >
          {showToolbar && (
            <div
              role="toolbar"
              aria-label={isZh ? "文本格式工具栏" : "Text formatting"}
              onKeyDown={handleToolbarKeyDown}
              className="flex flex-wrap items-center gap-0.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1.5"
            >
              {actions.map((action, idx) => {
                const label = isZh ? action.labelZh : action.labelEn;
                const isDisabled = !editable || Boolean(action.disabled);
                const isTabStop = !isDisabled && idx === activeToolbarTabIdx;
                return (
                  <button
                    key={action.id}
                    ref={(el) => {
                      toolbarBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    tabIndex={isTabStop ? 0 : -1}
                    disabled={isDisabled}
                    aria-label={label}
                    aria-pressed={action.active}
                    title={label}
                    onFocus={() => setToolbarFocusIdx(idx)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={action.onRun}
                    className={toneCn(
                      "tone-focus tone-pressable tone-press-icon tone-touch-target relative inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)]",
                      action.active
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      isDisabled && "cursor-not-allowed opacity-40 hover:bg-transparent"
                    )}
                  >
                    {action.active && (
                      <span
                        aria-hidden="true"
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center justify-center">
                      {action.icon}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div
            style={{ minHeight: resolvedMinHeight }}
            onClick={(e) => {
              if (e.target === e.currentTarget && editable) editor?.commands.focus("end");
            }}
            className="cursor-text"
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

export const RichTextEditor = ToneRichTextEditor;
