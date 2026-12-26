import React from "react";
import type { Metadata } from "next";
import { FileUp, HeartHandshake, Mail, ShieldAlert } from "lucide-react";
import { SITE_CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "Contribute & Takedown — Kal Exam Hai",
  description:
    "Share handwritten notes, PYQs, or teacher PPTs for MDU B.Tech CSE 5th Sem — or request removal of any file.",
};

const gmailContributeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE_CONTACT.email
)}&su=${encodeURIComponent("Notes Submission - Kal Exam Hai")}&body=${encodeURIComponent(
  "Hi Nitin,\n\nSubject:\nUnit(s):\nResource Type (PYQ / Handwritten / Digital / Teacher PPT / YouTube):\nLink or Attachment:\n\nName / College (optional for credit):"
)}`;

const gmailTakedownUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SITE_CONTACT.email
)}&su=${encodeURIComponent("Takedown / Credit Request - Kal Exam Hai")}`;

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

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded border-2 border-ink-border bg-light-surface-container-low p-4 dark:border-dark-outline dark:bg-dark-surface-container-low">
            <div className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <div className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                Send resources via Gmail
              </div>
              <div className="mt-0.5 font-mono text-[11px]">{SITE_CONTACT.email}</div>
            </div>
            <a
              href={gmailContributeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn-primary px-4 py-2 text-xs font-semibold"
            >
              <Mail className="h-3.5 w-3.5" />
              Open in Gmail
            </a>
          </div>
        </div>

        <div className="ink-card bg-light-surface-variant/35 p-6 dark:bg-dark-surface-variant/25">
          <div className="flex items-center gap-2 font-headline text-lg font-bold text-light-primary dark:text-dark-primary">
            <ShieldAlert className="h-5 w-5" />
            Copyright &amp; Takedown Policy
          </div>
          <p className="mt-2 text-xs leading-relaxed text-light-on-surface-variant sm:text-sm dark:text-dark-on-surface-variant">
            Please do <strong>not</strong> upload copyrighted commercial textbooks or
            full scanned RG Publications books. If you are a rightful owner and want
            credit updated or any resource removed immediately,{" "}
            <a
              href={gmailTakedownUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-light-primary underline underline-offset-2 dark:text-dark-primary"
            >
              email {SITE_CONTACT.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
