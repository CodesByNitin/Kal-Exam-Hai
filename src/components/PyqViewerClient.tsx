"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Contrast,
  Download,
  ExternalLink,
  FileText,
  RotateCw,
  ScrollText,
  Sparkles,
} from "lucide-react";
import { useAi } from "@/components/ai/AiContext";
import { playLockInAudioOnce } from "@/lib/lockInAudio";

export interface PyqQuestion {
  number: string;
  text: string;
  marks: string;
}

export interface PyqSection {
  title: string;
  questions: PyqQuestion[];
}

export interface PyqPaper {
  slug: string;
  year: number;
  examSession: string;
  subjectSlug: string;
  subjectName: string;
  courseCode: string;
  paperCode: string;
  duration: string;
  maxMarks: number;
  pages: number;
  sizeLabel: string;
  pdfUrl: string;
  rotatedScan?: boolean;
  note: string;
  sections: PyqSection[];
}

export default function PyqViewerClient({
  paper,
  allPapers,
}: {
  paper: PyqPaper;
  allPapers: { slug: string; year: number; examSession: string }[];
}) {
  const [viewMode, setViewMode] = useState<"pdf" | "text">(
    paper.rotatedScan ? "text" : "pdf"
  );
  const [eyeSaver, setEyeSaver] = useState(false);
  const { openDrawer } = useAi();

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Toolbar Card */}
      <section className="ink-card-md p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <Link
                href={`/subjects/${paper.subjectSlug}`}
                onClick={playLockInAudioOnce}
                className="inline-flex items-center gap-1 font-semibold text-light-primary hover:underline dark:text-dark-primary"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to {paper.subjectName} Vault
              </Link>
              <span className="text-light-outline dark:text-dark-outline">•</span>
              <span className="rounded-sm bg-light-surface-variant px-2 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                {paper.courseCode} • P. Code {paper.paperCode}
              </span>
              <span className="rounded-sm bg-light-tertiary-container px-2 py-0.5 font-medium text-light-on-tertiary-container">
                {paper.examSession}
              </span>
              <span className="rounded-sm bg-light-surface-container px-2 py-0.5 text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface">
                {paper.maxMarks} Marks • {paper.duration} • {paper.pages} Pages
              </span>
            </div>

            <h1 className="font-headline text-xl font-bold text-light-on-surface sm:text-2xl dark:text-dark-on-surface">
              {paper.subjectName} — {paper.examSession} Question Paper
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === "pdf" && (
              <button
                type="button"
                onClick={() => setEyeSaver((v) => !v)}
                className={
                  eyeSaver
                    ? "ink-btn-tertiary px-3 py-1.5 text-xs font-semibold"
                    : "ink-btn-secondary px-3 py-1.5 text-xs font-semibold"
                }
              >
                <Contrast className="h-3.5 w-3.5" />
                {eyeSaver ? "2 AM Eye-Saver ON" : "2 AM Eye-Saver"}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                openDrawer({
                  subjectContext: `${paper.courseCode} ${paper.subjectName}`,
                  unitContext: `${paper.examSession} PYQ`,
                  prompt: `Solve the most important and repeated questions from MDU ${paper.subjectName} ${paper.examSession} paper (P. Code ${paper.paperCode}) in 15-mark exam format.`,
                })
              }
              className="ink-btn-tertiary px-3 py-1.5 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Solve with AI
            </button>

            <a
              href={paper.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn-secondary px-3 py-1.5 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Raw PDF
            </a>

            <a
              href={paper.pdfUrl}
              download
              className="ink-btn-primary px-3 py-1.5 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              Download ({paper.sizeLabel})
            </a>
          </div>
        </div>

        {/* View Switcher + Year Switcher */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-subtle-border pt-3 dark:border-dark-outline-variant">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "pdf"
                  ? "border border-ink-border bg-light-primary text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                  : "border border-subtle-border bg-light-surface-container-low text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              PDF Viewer
            </button>
            <button
              type="button"
              onClick={() => setViewMode("text")}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "text"
                  ? "border border-ink-border bg-light-primary text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                  : "border border-subtle-border bg-light-surface-container-low text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" />
              Readable Paper
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Switch Year:
            </span>
            {allPapers.map((item) => {
              const active = item.slug === paper.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/pyq/${item.slug}`}
                  className={`rounded-sm px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "bg-light-tertiary text-light-on-tertiary dark:bg-dark-tertiary dark:text-dark-on-tertiary"
                      : "border border-subtle-border bg-light-surface-container-lowest text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                  }`}
                >
                  {item.year}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {paper.rotatedScan && viewMode === "text" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border-2 border-ink-border/40 bg-light-surface-variant/50 px-4 py-2.5 text-xs text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-variant/35 dark:text-dark-on-surface">
          <span className="inline-flex items-center gap-2">
            <RotateCw className="h-4 w-4 text-light-primary dark:text-dark-primary" />
            <span>
              The original 2022 scan is rotated sideways — opened in{" "}
              <strong>Readable Paper</strong> mode so you can read it upright.
            </span>
          </span>
          <button
            type="button"
            onClick={() => setViewMode("pdf")}
            className="font-mono font-semibold text-light-primary underline dark:text-dark-primary"
          >
            View original PDF
          </button>
        </div>
      )}

      {/* Main Built-in Viewer Surface */}
      {viewMode === "pdf" ? (
        <section className="ink-card-md overflow-hidden bg-light-surface-container-low dark:bg-dark-surface-container-low">
          <iframe
            src={`${paper.pdfUrl}#view=FitH`}
            title={`${paper.subjectName} ${paper.examSession} PDF`}
            className={`h-[82vh] min-h-[600px] w-full bg-white ${
              eyeSaver ? "invert hue-rotate-180 contrast-90" : ""
            }`}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-subtle-border px-4 py-2.5 text-[11px] text-light-on-surface-variant dark:border-dark-outline-variant dark:text-dark-on-surface-variant">
            <span>
              On mobile and the PDF won&apos;t scroll? Switch to{" "}
              <button
                type="button"
                onClick={() => setViewMode("text")}
                className="font-semibold text-light-primary underline dark:text-dark-primary"
              >
                Readable Paper
              </button>{" "}
              or tap <strong>Download</strong>.
            </span>
            <span className="font-mono">
              {paper.paperCode} • {paper.pages} Pages • {paper.sizeLabel}
            </span>
          </div>
        </section>
      ) : (
        <article className="ink-card-md mx-auto w-full max-w-4xl p-6 sm:p-8">
          <header className="border-b-2 border-ink-border pb-4 text-center dark:border-dark-outline">
            <div className="flex justify-end font-mono text-sm font-bold text-light-on-surface dark:text-dark-on-surface">
              {paper.paperCode}
            </div>
            <p className="font-mono text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
              B.Tech. (CSE) 5th Semester (G-Scheme)
            </p>
            <h2 className="mt-1 font-headline text-xl font-bold text-light-on-surface sm:text-2xl dark:text-dark-on-surface">
              Examination, {paper.examSession} — {paper.subjectName.toUpperCase()}
            </h2>
            <p className="mt-1 font-mono text-xs font-semibold text-light-primary dark:text-dark-primary">
              Paper: {paper.courseCode}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-subtle-border pt-2 font-mono text-xs italic text-light-on-surface-variant dark:border-dark-outline-variant dark:text-dark-on-surface-variant">
              <span>Time allowed: {paper.duration}</span>
              <span>Maximum marks: {paper.maxMarks}</span>
            </div>
          </header>

          <p className="mt-4 rounded border border-subtle-border bg-light-surface-container-low px-3.5 py-2 text-xs italic text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface">
            <strong>Note:</strong> {paper.note}
          </p>

          <div className="mt-6 space-y-6">
            {paper.sections.map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h3 className="border-b border-ink-border/30 pb-1 font-headline text-base font-bold text-light-primary dark:border-dark-outline-variant dark:text-dark-primary">
                  {section.title}
                </h3>
                <div className="divide-y divide-subtle-border dark:divide-dark-outline-variant">
                  {section.questions.map((q) => (
                    <div
                      key={q.number}
                      className="flex flex-col justify-between gap-2 py-2.5 sm:flex-row sm:items-start"
                    >
                      <div className="flex gap-3 text-sm text-light-on-surface dark:text-dark-on-surface">
                        <span className="min-w-[38px] shrink-0 font-mono font-bold text-light-primary dark:text-dark-primary">
                          {q.number}
                        </span>
                        <span className="leading-relaxed">{q.text}</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-end sm:self-start">
                        <span className="rounded-sm bg-light-surface-container px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface">
                          {q.marks} M
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            openDrawer({
                              subjectContext: `${paper.courseCode} ${paper.subjectName}`,
                              unitContext: `${paper.examSession} — Q${q.number}`,
                              prompt: `Write a complete ${q.marks}-mark MDU exam answer for: "${q.text}" (from ${paper.examSession} ${paper.subjectName} paper). Include crisp headings, bullet points, diagram/table if helpful.`,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded border border-subtle-border bg-light-surface-container-low px-2 py-0.5 text-[11px] font-semibold text-light-on-surface transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
                        >
                          <Sparkles className="h-3 w-3 text-light-tertiary dark:text-dark-tertiary" />
                          Solve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      )}
    </div>
  );
}
