"use client";

import { FileText } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIconTrash, ToneIconUpload } from "../icons";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useToneLocale } from "../portal";
import { ToneAnimatedItem, ToneAnimatedList } from "./animated-list";
import { ToneProgress } from "./progress";

/**
 * 5. ToneFileDropzone — Drag-over spring frame + popLayout upload queue with File[] delivery & dragCounter.
 */
export interface ToneUploadFile {
  id: string;
  name: string;
  size: string;
  progress: number;
}

function fileMatchesAccept(file: File, accept?: string): boolean {
  if (!accept || !accept.trim()) return true;
  const rules = accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  const lowerName = file.name.toLowerCase();
  const lowerType = (file.type || "").toLowerCase();
  return rules.some((rule) => {
    if (rule === "*" || rule === "*/*") return true;
    if (rule.startsWith(".")) return lowerName.endsWith(rule);
    if (rule.endsWith("/*")) return lowerType.startsWith(rule.slice(0, -1));
    return lowerType === rule;
  });
}

function formatMaxBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${Math.round((bytes / (1024 * 1024)) * 10) / 10} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

export function ToneFileDropzone({
  files,
  onAddFiles,
  onFiles,
  onFilesSelected,
  onRemoveFile,
  accept,
  maxSizeBytes,
  hint,
  locale: localeProp,
  className = "",
}: {
  files: ReadonlyArray<ToneUploadFile>;
  onAddFiles?: (names: string[]) => void;
  onFiles?: (names: string[]) => void;
  onFilesSelected?: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
  accept?: string;
  maxSizeBytes?: number;
  hint?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [dragging, setDragging] = React.useState(false);
  const dragCounterRef = React.useRef(0);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const dispatchFiles = (rawList: File[]) => {
    const valid = rawList.filter((file) => {
      if (!fileMatchesAccept(file, accept)) return false;
      if (maxSizeBytes !== undefined && file.size > maxSizeBytes) return false;
      return true;
    });
    if (valid.length === 0) return;
    onFilesSelected?.(valid);
    const names = valid.map((f) => f.name);
    onAddFiles?.(names);
    onFiles?.(names);
  };

  const resolvedHint =
    hint ??
    (accept || maxSizeBytes
      ? [
          accept ? accept.replace(/\./g, "").toUpperCase() : null,
          maxSizeBytes
            ? isZh
              ? `最大 ${formatMaxBytes(maxSizeBytes)}`
              : `max ${formatMaxBytes(maxSizeBytes)}`
            : null,
        ]
          .filter(Boolean)
          .join(" · ")
      : isZh
        ? "PNG, SVG, JSON, TSX · 最大 20 MB"
        : "PNG, SVG, JSON, TSX · max 20 MB");

  return (
    <div className={toneCn("space-y-2.5", className)}>
      <motion.div
        role="button"
        tabIndex={0}
        data-dragging={dragging ? "true" : "false"}
        animate={{ scale: dragging ? 1.01 : 1 }}
        transition={TONE_SPRING_SNAPPY}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          dragCounterRef.current += 1;
          setDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
          if (dragCounterRef.current === 0) setDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          dragCounterRef.current = 0;
          setDragging(false);
          dispatchFiles(Array.from(e.dataTransfer.files));
        }}
        className="tone-dropzone tone-focus flex cursor-pointer flex-col items-center justify-center gap-1.5 px-4 py-5 text-center"
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          className="hidden"
          onChange={(e) => {
            dispatchFiles(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
          <ToneIconUpload size={16} hovered={dragging} />
        </span>
        <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
          {dragging
            ? isZh
              ? "松开即可上传"
              : "Release to upload"
            : isZh
              ? "拖拽文件到此处，或点击选择"
              : "Drop files here or click to browse"}
        </div>
        <div className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
          {resolvedHint}
        </div>
      </motion.div>

      <ToneAnimatedList className="space-y-1.5">
        {files.map((file) => (
          <ToneAnimatedItem
            key={file.id}
            className="flex items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2"
          >
            <FileText size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-muted)]" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
                <span className="truncate font-medium text-[var(--tone-ink)]">{file.name}</span>
                <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {file.progress < 100 ? `${file.progress}%` : file.size}
                </span>
              </div>
              {file.progress < 100 && <ToneProgress value={file.progress} size="sm" />}
            </div>
            <button
              type="button"
              aria-label={isZh ? `移除 ${file.name}` : `Remove ${file.name}`}
              onClick={() => onRemoveFile(file.id)}
              className="tone-pressable tone-focus tone-touch-target cursor-pointer rounded p-1 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ToneIconTrash size={13} />
            </button>
          </ToneAnimatedItem>
        ))}
      </ToneAnimatedList>
    </div>
  );
}

export const FileDropzone = ToneFileDropzone;
export type UploadFile = ToneUploadFile;
