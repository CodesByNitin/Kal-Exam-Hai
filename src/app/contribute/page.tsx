import React from "react";
import type { Metadata } from "next";
import { FileUp, HeartHandshake, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Contribute & Takedown — Kal Exam Hai",
  description:
    "Share handwritten notes, PYQs, or teacher PPTs for MDU B.Tech CSE 5th Sem — or request removal of any file.",
};

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="inline-flex items-center gap-1.5 rounded-sm border border-ink-border bg-light-surface-variant px-2.5 py-1 font-mono text-xs font-medium text-light-primary dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-primary">
        <HeartHandshake className="h-3.5 w-3.5" />
        Built by students, for students
      </span>

      <h1 className="mt-4 font-headline text-3xl font-bold text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
        Contribute Notes or Request a Takedown
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Share crisp handwritten notes, PYQs, faculty PPTs, or one-shot playlists for SE,
        MP, FLA, CN, DAA, or Java so the whole batch passes before sunrise.
      </p>

      <div className="mt-6 space-y-4">
        <div className="ink-card p-6">
          <div className="flex items-center gap-2 font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
            <FileUp className="h-5 w-5 text-light-primary dark:text-dark-primary" />
            What to Share (First Priority)
          </div>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-light-on-surface-variant sm:text-sm dark:text-dark-on-surface-variant">
            <li>• Clean PDF scans of handwritten notes (Units I–IV, &lt; 15 MB)</li>
            <li>• Recent MDU question papers (2021–2025 cycles)</li>
            <li>• Teacher-shared PPTs / important question lists (strip phone numbers first)</li>
            <li>• Self-written solved answers &amp; numericals</li>
            <li>• Verified YouTube one-shot links with timestamps</li>
          </ul>
          <div className="mt-4 rounded border-2 border-dashed border-subtle-border bg-light-surface-container-low p-4 text-xs text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant">
            <strong>Owner setup note:</strong> Replace this box with your Google Form /
            Tally link in <code>src/app/contribute/page.tsx</code> before sharing in
            WhatsApp groups.
          </div>
        </div>

        <div className="ink-card bg-light-surface-variant/35 p-6 dark:bg-dark-surface-variant/25">
          <div className="flex items-center gap-2 font-headline text-lg font-bold text-light-primary dark:text-dark-primary">
            <ShieldAlert className="h-5 w-5" />
            Copyright &amp; Takedown Policy
          </div>
          <p className="mt-2 text-xs leading-relaxed text-light-on-surface-variant sm:text-sm dark:text-dark-on-surface-variant">
            Please do <strong>not</strong> upload copyrighted commercial textbooks or
            full scanned RG Publications books. Add your contact email here so any
            credit or removal request is processed quickly.
          </p>
        </div>
      </div>
    </div>
  );
}
