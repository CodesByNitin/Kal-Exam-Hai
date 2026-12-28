"use client";

import React, { useState } from "react";
import { Contrast, Download, ExternalLink, Sparkles, X } from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { useAi } from "@/components/ai/AiContext";
import type { StudyResource } from "@/types/study";

export default function PdfViewerModal({
  resource,
  subjectContext,
  onClose,
  onOpenExternal,
}: {
  resource: StudyResource | null;
  subjectContext?: string;
  onClose: () => void;
  onOpenExternal?: (resource: StudyResource) => void;
}) {
  const [invertNight, setInvertNight] = useState(false);
  const { openDrawer } = useAi();

  if (!resource) return null;

  const hasFile = Boolean(resource.fileUrl);
  const isExternal = resource.fileType === "external" && hasFile;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={resource.title}
    >
      <div className="ink-card-md flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink-border bg-light-surface-container-low px-4 py-3 dark:border-dark-outline dark:bg-dark-surface-container-low">
          <div className="min-w-0">
            <h3 className="truncate font-headline text-base font-bold text-light-on-surface dark:text-dark-on-surface">
              {resource.title}
            </h3>
            <p className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {resource.sourceTag || resource.category}
              {resource.sizeLabel ? ` • ${resource.sizeLabel}` : ""}
              {resource.isPlaceholder ? " • Ready-to-fill slot" : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasFile && resource.fileType === "pdf" && (
              <button
                type="button"
                onClick={() => setInvertNight((v) => !v)}
                className={`inline-flex items-center gap-1 rounded border px-2.5 py-1.5 text-xs font-semibold ${
                  invertNight
                    ? "border-ink-border bg-light-tertiary text-light-on-tertiary dark:border-dark-outline dark:bg-dark-tertiary dark:text-dark-on-tertiary"
                    : "border-subtle-border bg-light-surface-container-lowest text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                }`}
              >
                <Contrast className="h-3.5 w-3.5" />
                {invertNight ? "2 AM Eye-Saver ON" : "2 AM Eye-Saver"}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                openDrawer({
                  subjectContext: subjectContext || "MDU B.Tech CSE 5th Sem",
                  unitContext: resource.units.includes("all")
                    ? "Full Syllabus"
                    : `Unit ${resource.units.join(", ")}`,
                  prompt: `Explain the key MDU exam takeaways for "${resource.title}" with 15-mark structure and quick revision bullets.`,
                });
              }}
              className="ink-btn-tertiary px-2.5 py-1.5 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Summarize with AI
            </button>

            {hasFile && isExternal && onOpenExternal ? (
              <button
                type="button"
                onClick={() => onOpenExternal(resource)}
                className="ink-btn-primary px-2.5 py-1.5 text-xs font-semibold"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {resource.sourceTag?.toLowerCase().includes("drive")
                  ? "Open Google Drive"
                  : "Open Google Doc"}
              </button>
            ) : hasFile ? (
              <>
                <a
                  href={resource.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-btn-secondary px-2.5 py-1.5 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open
                </a>
                <a
                  href={resource.fileUrl}
                  download
                  className="ink-btn-primary px-2.5 py-1.5 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5" />
                  PDF
                </a>
              </>
            ) : null}

            <button
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-ink-border bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
              aria-label="Close viewer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto bg-light-background p-4 sm:p-6 dark:bg-dark-background">
          {hasFile && resource.fileType === "pdf" ? (
            <iframe
              src={resource.fileUrl}
              title={resource.title}
              className={`h-full min-h-[68vh] w-full rounded border-2 border-ink-border bg-white ${
                invertNight ? "invert hue-rotate-180 contrast-90" : ""
              }`}
            />
          ) : resource.previewMarkdown ? (
            <div className="ink-card mx-auto max-w-3xl p-5 sm:p-7">
              <MarkdownRenderer content={resource.previewMarkdown} />
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-md border-2 border-dashed border-ink-border bg-light-surface-container-lowest p-8 text-center dark:border-dark-outline dark:bg-dark-surface-container-lowest">
              <h4 className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                File slot ready to fill
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Drop your PDF into{" "}
                <code className="rounded bg-light-surface-container px-1.5 py-0.5 font-mono text-light-primary dark:bg-dark-surface-container dark:text-dark-primary">
                  public/files/se/
                </code>{" "}
                and update <code>fileUrl</code> in{" "}
                <code>src/data/software-engineering/resources.json</code>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
