"use client";

import React, { useEffect, useState } from "react";
import {
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Download,
  Flame,
  Info,
  Sparkles,
} from "lucide-react";
import { loadCompletedTopics, saveCompletedTopics } from "@/lib/storage";
import { getPyqsBySubject } from "@/data/pyqs";
import { useAi } from "@/components/ai/AiContext";
import type { SubjectSyllabus } from "@/types/study";

export default function SyllabusChecklist({
  syllabus,
  selectedUnit,
  survivalMode,
}: {
  syllabus: SubjectSyllabus;
  selectedUnit: 1 | 2 | 3 | 4 | "all";
  survivalMode: boolean;
}) {
  const [completed, setCompleted] = useState<string[]>([]);
  const { openDrawer } = useAi();

  useEffect(() => {
    setCompleted(loadCompletedTopics(syllabus.subjectSlug));
  }, [syllabus.subjectSlug]);

  function toggleTopic(topicId: string) {
    setCompleted((prev) => {
      const next = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId];
      saveCompletedTopics(syllabus.subjectSlug, next);
      return next;
    });
  }

  const allTopics = syllabus.units.flatMap((u) => u.topics);
  const completedCount = allTopics.filter((t) => completed.includes(t.id)).length;
  const pct = allTopics.length ? Math.round((completedCount / allTopics.length) * 100) : 0;
  const subjectPapers = getPyqsBySubject(syllabus.subjectSlug);
  const pyqCount = subjectPapers.length;
  const pyqYearsLabel = subjectPapers.length
    ? subjectPapers
        .map((p) => p.year)
        .sort((a, b) => a - b)
        .join(", ")
    : "2022–2025";
  const hasPyqAnalysis = allTopics.some((t) => (t.askCount ?? 0) > 0);
  const subjectContext = `${syllabus.courseCode} ${syllabus.subjectName}`;
  const syllabusPdfUrl = syllabus.syllabusPdfUrl || `/files/${syllabus.subjectSlug}/syllabus.pdf`;

  const visibleUnits =
    selectedUnit === "all"
      ? syllabus.units
      : syllabus.units.filter((u) => u.unit === selectedUnit);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="ink-card flex flex-col justify-between p-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Aura Check / Cooked Meter
              </span>
              <span className="font-mono text-sm font-bold text-light-primary dark:text-dark-primary">
                {pct}%
              </span>
            </div>
            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-sm border border-ink-border bg-light-surface-container-low dark:border-dark-outline dark:bg-dark-surface-container-low">
              <div
                className="h-full bg-light-tertiary transition-all duration-300 dark:bg-dark-tertiary"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {completedCount} of {allTopics.length} syllabus topics checked (saved in
              browser).
            </p>
          </div>

          <a
            href={syllabusPdfUrl}
            download
            className="ink-btn-secondary mt-3 w-full px-3 py-1.5 text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" />
            Official Syllabus PDF
          </a>
        </div>

        <div className="ink-card bg-light-surface-container-low p-4 lg:col-span-2 dark:bg-dark-surface-container-low">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 font-headline text-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                <BookOpenCheck className="h-4 w-4 text-light-primary dark:text-dark-primary" />
                MDU Exam Pattern ({syllabus.courseCode})
              </div>
              {(syllabus.category || syllabus.credits) && (
                <p className="mt-0.5 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {[syllabus.category, syllabus.credits].filter(Boolean).join(" • ")}
                </p>
              )}
            </div>
            <div className="flex gap-1.5 font-mono text-[11px] font-medium">
              <span className="rounded-sm border border-subtle-border bg-light-surface-container-lowest px-2 py-0.5 text-light-primary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-primary">
                {syllabus.examPattern.duration}
              </span>
              <span className="rounded-sm border border-subtle-border bg-light-surface-container-lowest px-2 py-0.5 text-light-tertiary dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-tertiary">
                {syllabus.examPattern.theoryMarks} + {syllabus.examPattern.internalMarks}
              </span>
            </div>
          </div>
          <ul className="mt-2.5 grid gap-1.5 text-xs text-light-on-surface-variant sm:grid-cols-2 dark:text-dark-on-surface-variant">
            {syllabus.examPattern.patternNotes.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-light-primary dark:bg-dark-primary" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {survivalMode && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border-2 border-ink-border bg-light-surface-variant/45 px-4 py-2.5 text-xs text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-variant/30 dark:text-dark-on-surface">
          <span>
            <strong>Pass-or-Cry Mode Active:</strong> Showing only{" "}
            <strong>Lowkey Guaranteed</strong>{" "}
            {hasPyqAnalysis
              ? `topics that repeatedly appeared in MDU papers (${pyqYearsLabel}).`
              : "high-weightage MDU exam topics across Units I–IV."}
          </span>
          <span className="font-mono text-[11px] font-semibold text-light-primary dark:text-dark-primary">
            {visibleUnits.reduce(
              (sum, u) => sum + u.topics.filter((t) => t.highYield).length,
              0
            )}{" "}
            must-do topics shown
          </span>
        </div>
      )}

      <div className="space-y-4">
        {visibleUnits.map((unit) => {
          const topics = survivalMode
            ? unit.topics.filter((t) => t.highYield)
            : unit.topics;
          const unitDone = unit.topics.filter((t) => completed.includes(t.id)).length;

          return (
            <section key={unit.unit} className="ink-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-subtle-border pb-3 dark:border-dark-outline-variant">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase text-light-primary dark:text-dark-primary">
                    Unit {unit.unit} • {unitDone}/{unit.topics.length} done
                  </span>
                  <h3 className="mt-0.5 font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                    {unit.title}
                  </h3>
                  <p className="mt-1 max-w-3xl text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {unit.focusSummary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openDrawer({
                      subjectContext,
                      unitContext: `Unit ${unit.unit} (${unit.shortTitle})`,
                      prompt: `Summarize all high-yield MDU exam topics in ${unit.title} with key diagrams/formulas so I can revise it in 30 minutes.`,
                    })
                  }
                  className="ink-btn-tertiary px-3 py-1.5 text-xs font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  30-Min AI Summary
                </button>
              </div>

              <div className="mt-3 divide-y divide-subtle-border dark:divide-dark-outline-variant">
                {topics.map((topic) => {
                  const isDone = completed.includes(topic.id);
                  return (
                    <div
                      key={topic.id}
                      className="flex items-start justify-between gap-3 py-3"
                    >
                      <button
                        type="button"
                        onClick={() => toggleTopic(topic.id)}
                        className="flex flex-1 items-start gap-2.5 text-left"
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-tertiary dark:text-dark-tertiary" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-light-outline dark:text-dark-outline" />
                        )}
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`text-sm font-medium ${
                                isDone
                                  ? "text-light-on-surface-variant line-through dark:text-dark-on-surface-variant"
                                  : "text-light-on-surface dark:text-dark-on-surface"
                              }`}
                            >
                              {topic.title}
                            </span>
                            {topic.highYield && (
                              <span className="inline-flex items-center gap-0.5 rounded-sm bg-light-surface-variant px-1.5 py-0.5 font-mono text-[10px] font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                                <Flame className="h-2.5 w-2.5" />
                                Lowkey Guaranteed
                              </span>
                            )}
                            {topic.askCount !== undefined && topic.askCount > 0 && (
                              <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-mono text-[10px] font-semibold text-light-on-tertiary-container">
                                {topic.askCount}/{pyqCount || 4} PYQs
                              </span>
                            )}
                          </div>

                          {topic.examTip && (
                            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {topic.examTip}
                            </p>
                          )}

                          {topic.askedIn && topic.askedIn.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-0.5">
                              {topic.askedIn.map((ref) => (
                                <span
                                  key={ref}
                                  className="rounded-sm border border-subtle-border bg-light-surface-container-low px-1.5 py-0.5 font-mono text-[10px] text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant"
                                >
                                  {ref}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openDrawer({
                            subjectContext,
                            unitContext: `Unit ${unit.unit} (${unit.shortTitle})`,
                            prompt: `Teach me "${topic.title}" in MDU ${syllabus.subjectName} exam style (headings, bullets, diagram/table, and a 2-line Q1 summary).`,
                          })
                        }
                        className="shrink-0 rounded border border-subtle-border bg-light-surface-container-low px-2.5 py-1 text-[11px] font-semibold text-light-on-surface transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
                      >
                        Explain
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded border border-subtle-border bg-light-surface-container-low px-3 py-2 dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
                <span className="font-mono text-[10px] font-semibold uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Must-Draw Diagrams:
                </span>
                {unit.keyDiagrams.map((d) => (
                  <span
                    key={d}
                    className="rounded-sm border border-subtle-border bg-light-surface-container-lowest px-2 py-0.5 text-[11px] font-medium text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Reference Books + Scheme Note */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-md border-2 border-subtle-border bg-light-surface-container-low p-4 text-xs text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
            <p>{syllabus.schemeNote}</p>
          </div>

          {(syllabus.objectives || syllabus.courseOutcomes) && (
            <details className="rounded-md border-2 border-subtle-border bg-light-surface-container-lowest p-4 text-xs dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
              <summary className="cursor-pointer font-mono text-[11px] font-semibold uppercase text-light-on-surface dark:text-dark-on-surface">
                Official Course Objectives &amp; Outcomes
              </summary>
              {syllabus.objectives && (
                <div className="mt-3">
                  <h5 className="font-semibold text-light-primary dark:text-dark-primary">
                    Objectives
                  </h5>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {syllabus.objectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}
              {syllabus.courseOutcomes && (
                <div className="mt-3">
                  <h5 className="font-semibold text-light-primary dark:text-dark-primary">
                    Course Outcomes
                  </h5>
                  <ol className="mt-1 list-decimal space-y-1 pl-4 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {syllabus.courseOutcomes.map((co) => (
                      <li key={co}>{co}</li>
                    ))}
                  </ol>
                </div>
              )}
            </details>
          )}
        </div>

        <div className="rounded-md border-2 border-subtle-border bg-light-surface-container-lowest p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
          <h4 className="mb-2 font-mono text-[11px] font-semibold uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Suggested Textbook &amp; Reference Books
          </h4>
          <ul className="space-y-1.5 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {syllabus.referenceBooks.map((book) => (
              <li key={`${book.title}-${book.author}`}>
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  {book.title}
                </strong>{" "}
                — {book.author} ({book.publisher})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
