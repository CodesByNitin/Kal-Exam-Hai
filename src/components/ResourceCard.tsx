"use client";

import React from "react";
import {
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  FileCode2,
  FileText,
  Flame,
  PenTool,
  Presentation,
  Sparkles,
} from "lucide-react";
import type { StudyResource } from "@/types/study";

function getCategoryIcon(category: StudyResource["category"]) {
  switch (category) {
    case "pyq":
      return FileText;
    case "rg-solved":
      return BookOpen;
    case "digital-notes":
      return FileCode2;
    case "handwritten-notes":
      return PenTool;
    case "teacher-resource":
      return Presentation;
    default:
      return FileText;
  }
}

export default function ResourceCard({
  resource,
  onPreview,
  onOpenExternal,
  onAskAi,
}: {
  resource: StudyResource;
  onPreview: (resource: StudyResource) => void;
  onOpenExternal?: (resource: StudyResource) => void;
  onAskAi: (resource: StudyResource) => void;
}) {
  const Icon = getCategoryIcon(resource.category);
  const isExternal = resource.fileType === "external" && Boolean(resource.fileUrl);
  const hasViewerPage = Boolean(resource.viewerPath);
  const unitLabel = resource.units.includes("all")
    ? "All Units"
    : resource.units.map((u) => `Unit ${u}`).join(", ");

  return (
    <article className="ink-card flex flex-col justify-between p-5">
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-ink-border bg-light-surface-container-low text-light-primary dark:border-dark-outline dark:bg-dark-surface-container-low dark:text-dark-primary">
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex flex-wrap justify-end gap-1">
            {resource.highYield && (
              <span className="inline-flex items-center gap-1 rounded-sm bg-light-surface-variant px-1.5 py-0.5 font-mono text-[10px] font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                <Flame className="h-2.5 w-2.5" />
                Tuff Weightage
              </span>
            )}
            {resource.repeatCount && (
              <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-mono text-[10px] font-medium text-light-on-tertiary-container">
                Asked {resource.repeatCount}×
              </span>
            )}
            {resource.isPlaceholder && (
              <span className="rounded-sm bg-light-surface-container px-1.5 py-0.5 font-mono text-[10px] text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant">
                Upload Slot
              </span>
            )}
          </div>
        </div>

        <h3 className="font-headline text-base font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface">
          {resource.title}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span className="rounded-sm bg-light-surface-container px-1.5 py-0.5 text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface">
            {unitLabel}
          </span>
          {resource.year && <span>{resource.year}</span>}
          {resource.sourceTag && <span>• {resource.sourceTag}</span>}
          {resource.sizeLabel && <span>• {resource.sizeLabel}</span>}
        </div>

        {resource.description && (
          <p className="mt-2.5 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {resource.description}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-subtle-border pt-3 dark:border-dark-outline-variant">
        {hasViewerPage ? (
          <a
            href={resource.viewerPath}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-btn-primary flex-1 px-3 py-1.5 text-xs font-semibold"
          >
            <Eye className="h-3.5 w-3.5" />
            Open Paper
          </a>
        ) : isExternal && onOpenExternal ? (
          <>
            <button
              type="button"
              onClick={() => onOpenExternal(resource)}
              className="ink-btn-primary flex-1 px-3 py-1.5 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open Notes
            </button>
            {resource.previewMarkdown && (
              <button
                type="button"
                onClick={() => onPreview(resource)}
                className="ink-btn-secondary px-2.5 py-1.5 text-xs font-semibold"
                title="Quick summary sheet"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={() => onPreview(resource)}
            className="ink-btn-primary flex-1 px-3 py-1.5 text-xs font-semibold"
          >
            <Eye className="h-3.5 w-3.5" />
            {resource.fileUrl
              ? "Preview"
              : resource.previewMarkdown
              ? "Read Notes"
              : "Setup Slot"}
          </button>
        )}

        {resource.fileUrl && !isExternal && (
          <a
            href={resource.fileUrl}
            download
            className="ink-btn-secondary px-2.5 py-1.5 text-xs font-semibold"
            title="Download file"
          >
            <Download className="h-3.5 w-3.5" />
          </a>
        )}

        <button
          type="button"
          onClick={() => onAskAi(resource)}
          className="inline-flex items-center justify-center gap-1 rounded border border-subtle-border bg-light-surface-container-low px-2.5 py-1.5 text-xs font-semibold text-light-on-surface transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:hover:border-dark-outline"
          title="Ask Gemini AI about this resource"
        >
          <Sparkles className="h-3.5 w-3.5 text-light-tertiary dark:text-dark-tertiary" />
          AI
        </button>
      </div>
    </article>
  );
}
