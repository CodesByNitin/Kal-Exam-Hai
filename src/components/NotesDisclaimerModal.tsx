"use client";

import React from "react";
import { ExternalLink, ShieldAlert, X } from "lucide-react";

export const NOTES_DISCLAIMER_KEY = "keh_notes_disclaimer_accepted";

export function hasAcceptedNotesDisclaimer(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(NOTES_DISCLAIMER_KEY) === "1";
  } catch {
    return false;
  }
}

export function markNotesDisclaimerAccepted(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(NOTES_DISCLAIMER_KEY, "1");
  } catch {
    // Ignore storage errors in private browsing mode.
  }
}

export default function NotesDisclaimerModal({
  resourceTitle,
  onCancel,
  onContinue,
}: {
  resourceTitle: string | null;
  onCancel: () => void;
  onContinue: () => void;
}) {
  if (!resourceTitle) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notes-disclaimer-title"
    >
      <div className="ink-card-md w-full max-w-md p-5">
        <div className="flex items-start justify-between gap-3 border-b border-subtle-border pb-3 dark:border-dark-outline-variant">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border-2 border-ink-border bg-light-surface-variant text-light-primary dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-primary">
              <ShieldAlert className="h-5 w-5" />
            </span>
            <div>
              <h3
                id="notes-disclaimer-title"
                className="font-headline text-base font-bold text-light-on-surface dark:text-dark-on-surface"
              >
                Quick Disclaimer
              </h3>
              <p className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                One-time notice • Opening external notes
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close disclaimer"
            className="rounded border border-subtle-border p-1 text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:text-dark-on-surface"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <p>
            You&apos;re about to open{" "}
            <strong className="text-light-on-surface dark:text-dark-on-surface">
              {resourceTitle}
            </strong>
            .
          </p>
          <p>
            These notes are publicly available / shared strictly for educational and
            exam-revision use. <strong>Kal Exam Hai</strong> does not own them — all
            rights belong to their respective owners. Always double-check important
            definitions and formulas against your official MDU syllabus.
          </p>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2 border-t border-subtle-border pt-3.5 dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={onCancel}
            className="ink-btn-secondary px-3.5 py-2 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="ink-btn-primary px-4 py-2 text-xs font-semibold"
          >
            <span>Continue to Notes</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
