"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Clock,
  ExternalLink,
  MapPin,
  Printer,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import { useAi } from "@/components/ai/AiContext";
import { SUBJECTS } from "@/data/subjects";
import { playLockInAudioOnce } from "@/lib/lockInAudio";
import type { DatesheetData } from "@/types/study";

type ScopeFilter = "all" | "mine" | "cse";

function getGapDays(prevIso: string, currIso: string): number {
  const a = new Date(`${prevIso}T00:00:00`).getTime();
  const b = new Date(`${currIso}T00:00:00`).getTime();
  return Math.round((b - a) / (1000 * 60 * 60 * 24));
}

function getDaysUntil(isoDate: string, todayMs: number | null): number | null {
  if (todayMs === null) return null;
  const exam = new Date(`${isoDate}T00:00:00`).getTime();
  return Math.round((exam - todayMs) / (1000 * 60 * 60 * 24));
}

export default function DatesheetClient({ data }: { data: DatesheetData }) {
  const [scope, setScope] = useState<ScopeFilter>("all");
  const [selectedDate, setSelectedDate] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [todayMs, setTodayMs] = useState<number | null>(null);
  const { openDrawer } = useAi();

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    setTodayMs(today.getTime());
  }, []);

  const myExams = useMemo(
    () =>
      data.entries
        .filter((e) => e.isMySubject)
        .sort((a, b) => a.isoDate.localeCompare(b.isoDate)),
    [data.entries]
  );

  const uniqueDates = useMemo(() => {
    const map = new Map<string, string>();
    for (const entry of data.entries) {
      map.set(entry.date, entry.isoDate);
    }
    return Array.from(map.entries()).map(([date, isoDate]) => ({ date, isoDate }));
  }, [data.entries]);

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.entries.filter((entry) => {
      if (scope === "mine" && !entry.isMySubject) return false;
      if (scope === "cse" && !entry.isCseCommon && !entry.isMySubject) return false;
      if (selectedDate !== "all" && entry.date !== selectedDate) return false;
      if (q) {
        const hay = `${entry.date} ${entry.syllCode} ${entry.subject} ${entry.pCode} ${entry.branches} ${entry.shortTag ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data.entries, scope, selectedDate, search]);

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Official Header Card */}
      <section className="ink-card-md p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-ink-border bg-light-surface-variant px-2.5 py-0.5 font-mono text-xs font-medium text-light-primary dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-primary">
                <CalendarDays className="h-3.5 w-3.5" />
                Dated: {data.dated}
              </span>
              <span className="rounded-sm bg-light-tertiary-container px-2.5 py-0.5 font-mono text-xs font-medium text-light-on-tertiary-container">
                {data.entries.length} Total Papers Extracted
              </span>
            </div>

            <h1 className="font-headline text-2xl font-bold text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
              {data.university}
            </h1>
            <p className="text-sm leading-relaxed text-light-on-surface-variant sm:text-base dark:text-dark-on-surface-variant">
              {data.title}
            </p>

            <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs text-light-on-surface dark:text-dark-on-surface">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary" />
                Time: {data.examTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-light-tertiary dark:text-dark-tertiary" />
                Centre: {data.centre}
              </span>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <a
              href="https://erp.jbcollege.in/login/?next=/"
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn-primary px-3.5 py-2 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              My Admit Card
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="ink-btn-secondary px-3.5 py-2 text-xs font-semibold"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
          </div>
        </div>
      </section>

      {/* Compact 6-Subject Doomsday Schedule Strip */}
      <section aria-label="Doomsday Schedule" className="ink-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-subtle-border bg-light-surface-container-low px-4 py-2.5 dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-light-primary dark:text-dark-primary" />
            <span className="text-xs font-bold text-light-on-surface dark:text-dark-on-surface">
              Doomsday Schedule (09:30 AM – 12:30 PM)
            </span>
          </div>
          <a
            href="#full-datesheet-table"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-light-primary hover:underline dark:text-dark-primary"
          >
            Jump to full 110-paper table ↓
          </a>
        </div>
        <div className="grid grid-cols-2 divide-y divide-subtle-border sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-y-0 dark:divide-dark-outline-variant">
          {SUBJECTS.map((sub) => (
            <div
              key={sub.slug}
              className={`p-3 ${
                sub.status === "live"
                  ? "bg-light-surface-variant/35 dark:bg-dark-surface-variant/25"
                  : ""
              }`}
            >
              <div className="font-mono text-[11px] font-semibold text-light-primary dark:text-dark-primary">
                {sub.examDate}
              </div>
              <div className="mt-0.5 text-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                {sub.shortName}
              </div>
              <div className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {sub.courseCode} • {sub.paperCode}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* My 6 Subjects Timeline */}
      <section aria-labelledby="my-exams-heading" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="my-exams-heading"
              className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface"
            >
              My 6 Exam Subjects Schedule
            </h2>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Software Engineering, Microprocessor, FLA, Computer Networks, DAA &amp;
              Programming in Java — sorted chronologically with gap days.
            </p>
          </div>
          <span className="font-mono text-xs text-light-primary dark:text-dark-primary">
            01 Jan 2027 → 18 Jan 2027
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {myExams.map((exam, idx) => {
            const gap = idx > 0 ? getGapDays(myExams[idx - 1].isoDate, exam.isoDate) : null;
            const daysLeft = getDaysUntil(exam.isoDate, todayMs);
            const isSe = exam.subjectSlug === "software-engineering";

            return (
              <div
                key={exam.id}
                className={`ink-card flex flex-col justify-between p-4 ${
                  isSe
                    ? "bg-light-surface-variant/30 dark:bg-dark-surface-variant/20"
                    : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-sm border border-ink-border bg-light-primary px-2 py-0.5 font-mono text-xs font-semibold text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary">
                      {exam.date}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {gap !== null && (
                        <span className="rounded-sm bg-light-surface-container px-1.5 py-0.5 font-mono text-[10px] font-medium text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface">
                          +{gap}d to lock in
                        </span>
                      )}
                      {daysLeft !== null && daysLeft >= 0 && (
                        <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-mono text-[10px] font-medium text-light-on-tertiary-container">
                          {daysLeft === 0 ? "Today" : `In ${daysLeft}d`}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                    {exam.subject}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span className="font-semibold text-light-primary dark:text-dark-primary">
                      {exam.syllCode}
                    </span>
                    <span>•</span>
                    <span>P. Code: {exam.pCode}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {exam.time}
                  </p>
                </div>

                <div className="no-print mt-4 flex items-center gap-2 border-t border-subtle-border pt-3 dark:border-dark-outline-variant">
                  {exam.subjectSlug ? (
                    <>
                      <Link
                        href={`/subjects/${exam.subjectSlug}`}
                        onClick={playLockInAudioOnce}
                        className="ink-btn-primary flex-1 py-1.5 text-xs font-semibold"
                      >
                        Open {exam.shortTag ?? "Subject"} Vault{" "}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          openDrawer({
                            subjectContext: `${exam.syllCode} ${exam.subject}`,
                            prompt: `Create a high-yield ${
                              gap ?? 3
                            }-day cram plan for MDU ${exam.subject} (${exam.syllCode}) exam on ${exam.date}.`,
                          })
                        }
                        title="AI Study Plan"
                        className="ink-btn-secondary px-2.5 py-1.5 text-xs font-semibold"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-light-tertiary dark:text-dark-tertiary" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        openDrawer({
                          subjectContext: `${exam.syllCode} ${exam.subject}`,
                          prompt: `Create a high-yield ${
                            gap ?? 3
                          }-day cram plan for MDU ${exam.subject} (${exam.syllCode}) exam on ${exam.date}.`,
                        })
                      }
                      className="ink-btn-secondary flex-1 py-1.5 text-xs font-semibold"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-light-tertiary dark:text-dark-tertiary" />
                      AI Study Plan
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filter Toolbar for Full Table */}
      <section className="no-print ink-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: `All Exams (${data.entries.length})` },
            { id: "mine", label: `My 6 Subjects (${myExams.length})` },
            {
              id: "cse",
              label: `CSE / AI / IT (${
                data.entries.filter((e) => e.isCseCommon || e.isMySubject).length
              })`,
            },
          ].map((tab) => {
            const active = scope === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScope(tab.id as ScopeFilter)}
                className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border border-ink-border bg-light-primary text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-subtle-border bg-light-surface-container-lowest text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                }`}
              >
                {tab.label}
              </button>
            );
          })}

          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            aria-label="Filter by exam date"
            className="rounded border-2 border-ink-border bg-light-surface-container-lowest px-2.5 py-1.5 font-mono text-xs text-light-on-surface focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
          >
            <option value="all">All Dates (11)</option>
            {uniqueDates.map((d) => (
              <option key={d.date} value={d.date}>
                {d.date}
              </option>
            ))}
          </select>
        </div>

        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subject, Syll. Code, P. Code, branch..."
            className="w-full rounded border-2 border-ink-border bg-light-surface-container-lowest py-1.5 pl-9 pr-3 text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
          />
        </div>
      </section>

      {/* Full Datesheet Table */}
      <section id="full-datesheet-table" className="scroll-mt-20 space-y-2">
        <div className="flex items-center justify-between text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <span>
            Showing <strong className="font-mono">{filteredEntries.length}</strong> of{" "}
            <strong className="font-mono">{data.entries.length}</strong> scheduled papers
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm border border-ink-border bg-light-surface-variant dark:border-dark-primary dark:bg-dark-surface-variant" />
            Highlighted rows = Your 6 subjects
          </span>
        </div>

        <div className="ink-card-md print-reset overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b-2 border-ink-border bg-light-surface-container font-mono text-[11px] uppercase tracking-wide text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-container dark:text-dark-on-surface">
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Time</th>
                <th className="px-3 py-3">Syll. Code</th>
                <th className="px-3 py-3">Subject (Full Nomenclature)</th>
                <th className="px-3 py-3">P. Code</th>
                <th className="px-3 py-3">Branches</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-subtle-border dark:divide-dark-outline-variant">
              {filteredEntries.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    Nothing here bro — you&apos;re larping with that filter.
                  </td>
                </tr>
              ) : (
                filteredEntries.map((row) => (
                  <tr
                    key={row.id}
                    className={
                      row.isMySubject
                        ? "bg-light-surface-variant/45 font-medium dark:bg-dark-surface-variant/35"
                        : "hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                    }
                  >
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {row.date}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {row.time}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs font-semibold text-light-primary dark:text-dark-primary">
                      {row.syllCode}
                    </td>
                    <td className="px-3 py-2.5 text-light-on-surface dark:text-dark-on-surface">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={row.isMySubject ? "font-bold" : "font-medium"}>
                          {row.subject}
                        </span>
                        {row.isMySubject && (
                          <span className="inline-flex items-center gap-1 rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-mono text-[10px] font-semibold text-light-on-tertiary-container">
                            <Star className="h-2.5 w-2.5 fill-current" />
                            {row.shortTag}
                          </span>
                        )}
                        {row.note && (
                          <span className="rounded-sm bg-light-surface-container px-1.5 py-0.5 font-mono text-[10px] text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant">
                            {row.note}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 font-mono text-xs tabular-nums text-light-on-surface dark:text-dark-on-surface">
                      {row.pCode}
                    </td>
                    <td className="max-w-sm px-3 py-2.5 text-[11px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {row.branches}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Official MDU Notes */}
      <section className="ink-card bg-light-surface-container-low p-5 dark:bg-dark-surface-container-low">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-subtle-border pb-3 dark:border-dark-outline-variant">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-light-primary dark:text-dark-primary" />
            <h2 className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
              Official MDU Instructions &amp; Notes
            </h2>
          </div>
          <a
            href={data.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-light-primary hover:underline dark:text-dark-primary"
          >
            Check MDU Updates <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-light-on-surface-variant sm:text-sm dark:text-dark-on-surface-variant">
          {data.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-subtle-border pt-3 font-mono text-xs text-light-on-surface-variant dark:border-dark-outline-variant dark:text-dark-on-surface-variant">
          <span>Dated: {data.dated}</span>
          <span>Controller of Examinations, MDU Rohtak</span>
        </div>
      </section>
    </div>
  );
}
