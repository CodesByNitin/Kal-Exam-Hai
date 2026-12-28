"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileCode2,
  FileText,
  Flame,
  ListChecks,
  PenTool,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { getAllLiveBundles } from "@/data";
import { ALL_PYQS } from "@/data/pyqs";
import { getSubjectBySlug } from "@/data/subjects";
import datesheetJson from "@/data/datesheet.json";
import NotesDisclaimerModal, {
  hasAcceptedNotesDisclaimer,
  markNotesDisclaimerAccepted,
} from "@/components/NotesDisclaimerModal";
import { useAi } from "@/components/ai/AiContext";
import type {
  DatesheetData,
  StudyResource,
  VideoResource,
} from "@/types/study";

type FilterChip =
  | "all"
  | "syllabus"
  | "pyq"
  | "rg-solved"
  | "digital-notes"
  | "handwritten-notes"
  | "videos"
  | "datesheet";

const FILTER_CHIPS: { id: FilterChip; label: string }[] = [
  { id: "all", label: "All Materials" },
  { id: "syllabus", label: "Syllabus" },
  { id: "pyq", label: "PYQ Papers" },
  { id: "rg-solved", label: "RG Solved" },
  { id: "digital-notes", label: "Digital Notes" },
  { id: "handwritten-notes", label: "Handwritten" },
  { id: "videos", label: "One-Shots" },
  { id: "datesheet", label: "Datesheet" },
];

interface IndexedResource {
  res: StudyResource;
  subjectSlug: string;
  subjectShort: string;
  subjectName: string;
  courseCode: string;
}

interface IndexedVideo {
  vid: VideoResource;
  subjectSlug: string;
  subjectShort: string;
  subjectName: string;
  courseCode: string;
}

interface FlatTopic {
  id: string;
  unit: number;
  title: string;
  highYield?: boolean;
  askCount?: number;
  pyqCount: number;
  examTip?: string;
  subjectSlug: string;
  subjectShort: string;
  subjectName: string;
  courseCode: string;
}

interface FlatPyqQuestion {
  key: string;
  slug: string;
  subjectShort: string;
  subjectName: string;
  courseCode: string;
  examSession: string;
  year: number;
  section: string;
  number: string;
  text: string;
  marks: string;
}

const ALL_BUNDLES = getAllLiveBundles();

const LIVE_RESOURCES: IndexedResource[] = ALL_BUNDLES.flatMap(({ slug, bundle }) => {
  const meta = getSubjectBySlug(slug);
  const subjectShort = meta?.shortName ?? bundle.syllabus.subjectName;
  return bundle.resources
    .filter((r) => !r.isPlaceholder)
    .map((res) => ({
      res,
      subjectSlug: slug,
      subjectShort,
      subjectName: bundle.syllabus.subjectName,
      courseCode: bundle.syllabus.courseCode,
    }));
});

const LIVE_VIDEOS: IndexedVideo[] = ALL_BUNDLES.flatMap(({ slug, bundle }) => {
  const meta = getSubjectBySlug(slug);
  const subjectShort = meta?.shortName ?? bundle.syllabus.subjectName;
  return bundle.videos
    .filter((v) => !v.isPlaceholder)
    .map((vid) => ({
      vid,
      subjectSlug: slug,
      subjectShort,
      subjectName: bundle.syllabus.subjectName,
      courseCode: bundle.syllabus.courseCode,
    }));
});

const ALL_TOPICS: FlatTopic[] = ALL_BUNDLES.flatMap(({ slug, bundle }) => {
  const meta = getSubjectBySlug(slug);
  const subjectShort = meta?.shortName ?? bundle.syllabus.subjectName;
  const pyqCount = ALL_PYQS.filter((p) => p.subjectSlug === slug).length;
  return bundle.syllabus.units.flatMap((u) =>
    u.topics.map((t) => ({
      id: `${slug}-${t.id}`,
      unit: u.unit,
      title: t.title,
      highYield: t.highYield,
      askCount: t.askCount,
      pyqCount,
      examTip: t.examTip,
      subjectSlug: slug,
      subjectShort,
      subjectName: bundle.syllabus.subjectName,
      courseCode: bundle.syllabus.courseCode,
    }))
  );
});

const DATESHEET = datesheetJson as DatesheetData;

const ALL_PYQ_QUESTIONS: FlatPyqQuestion[] = ALL_PYQS.flatMap((paper) => {
  const meta = getSubjectBySlug(paper.subjectSlug);
  const subjectShort = meta?.shortName ?? paper.subjectName;
  return paper.sections.flatMap((sec) =>
    sec.questions.map((q) => ({
      key: `${paper.slug}-${q.number}`,
      slug: paper.slug,
      subjectShort,
      subjectName: paper.subjectName,
      courseCode: paper.courseCode,
      examSession: paper.examSession,
      year: paper.year,
      section: sec.title,
      number: q.number,
      text: q.text,
      marks: q.marks,
    }))
  );
});

function getResourceIcon(category: StudyResource["category"]) {
  switch (category) {
    case "pyq":
      return FileText;
    case "rg-solved":
      return BookOpen;
    case "digital-notes":
      return FileCode2;
    case "handwritten-notes":
      return PenTool;
    case "syllabus":
      return ListChecks;
    default:
      return FileText;
  }
}

export default function HomeSearchDesk({
  query,
  onQueryChange,
  hasMatchingSubjects,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  hasMatchingSubjects: boolean;
}) {
  const [activeChip, setActiveChip] = useState<FilterChip>("all");
  const [pendingExternal, setPendingExternal] = useState<StudyResource | null>(
    null
  );
  const { openDrawer } = useAi();

  const q = query.trim().toLowerCase();
  const isActive = q.length > 0 || activeChip !== "all";

  function handleReset() {
    onQueryChange("");
    setActiveChip("all");
  }

  function handleOpenExternal(res: StudyResource) {
    if (!res.fileUrl) return;
    if (hasAcceptedNotesDisclaimer()) {
      window.open(res.fileUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setPendingExternal(res);
  }

  function handleAcceptDisclaimer() {
    if (!pendingExternal?.fileUrl) {
      setPendingExternal(null);
      return;
    }
    markNotesDisclaimerAccepted();
    const target = pendingExternal.fileUrl;
    setPendingExternal(null);
    window.open(target, "_blank", "noopener,noreferrer");
  }

  const matchedResources = useMemo(() => {
    if (!isActive || activeChip === "videos" || activeChip === "datesheet") {
      return [];
    }
    return LIVE_RESOURCES.filter(({ res, subjectShort, subjectName, courseCode }) => {
      if (activeChip !== "all" && res.category !== activeChip) return false;
      if (!q) return true;
      const hay = `${subjectShort} ${subjectName} ${courseCode} ${res.title} ${res.description ?? ""} ${res.sourceTag ?? ""} ${res.category} ${res.year ?? ""}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 12);
  }, [isActive, activeChip, q]);

  const matchedVideos = useMemo(() => {
    if (!isActive || (activeChip !== "all" && activeChip !== "videos")) {
      return [];
    }
    return LIVE_VIDEOS.filter(({ vid, subjectShort, subjectName, courseCode }) => {
      if (!q) return true;
      const hay = `${subjectShort} ${subjectName} ${courseCode} ${vid.title} ${vid.channel} ${vid.description ?? ""} ${vid.language} youtube one shot playlist`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 10);
  }, [isActive, activeChip, q]);

  const matchedTopics = useMemo(() => {
    if (!isActive || (activeChip !== "all" && activeChip !== "syllabus")) {
      return [];
    }
    if (!q && activeChip === "syllabus") {
      return ALL_TOPICS.filter((t) => (t.askCount ?? 0) > 0 || t.highYield).slice(0, 6);
    }
    if (!q) return [];
    return ALL_TOPICS.filter((t) =>
      `${t.subjectShort} ${t.subjectName} ${t.courseCode} ${t.title} unit ${t.unit} ${t.examTip ?? ""}`
        .toLowerCase()
        .includes(q)
    ).slice(0, 8);
  }, [isActive, activeChip, q]);

  const matchedQuestions = useMemo(() => {
    if (!isActive || (activeChip !== "all" && activeChip !== "pyq")) {
      return [];
    }
    if (!q) return [];
    return ALL_PYQ_QUESTIONS.filter((item) =>
      `${item.subjectShort} ${item.subjectName} ${item.courseCode} ${item.text} ${item.examSession} ${item.year} ${item.section} ${item.number}`
        .toLowerCase()
        .includes(q)
    ).slice(0, 8);
  }, [isActive, activeChip, q]);

  const matchedDates = useMemo(() => {
    if (!isActive || (activeChip !== "all" && activeChip !== "datesheet")) {
      return [];
    }
    if (!q && activeChip === "datesheet") {
      return DATESHEET.entries.filter((e) => e.isMySubject);
    }
    if (!q) return [];
    return DATESHEET.entries.filter((e) =>
      `${e.date} ${e.syllCode} ${e.subject} ${e.pCode} ${e.branches} ${e.shortTag ?? ""}`
        .toLowerCase()
        .includes(q)
    ).slice(0, 6);
  }, [isActive, activeChip, q]);

  const totalResults =
    matchedResources.length +
    matchedVideos.length +
    matchedTopics.length +
    matchedQuestions.length +
    matchedDates.length;

  return (
    <>
      <div className="ink-card-md flex flex-col gap-4 p-4">
        {/* Input + Reset Row */}
        <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-end">
          <label className="flex flex-1 flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              Search notes, PYQ questions, syllabus, videos, or datesheet
            </span>
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") handleReset();
                }}
                placeholder="Try: Spiral, COCOMO, ISO 9001, DFD, Gate Smashers, 3231, Java..."
                className="w-full rounded border-2 border-ink-border bg-light-surface-container-lowest py-2 pl-9 pr-9 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 rounded p-0.5 text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </label>
          <button
            type="button"
            onClick={handleReset}
            className="ink-btn-secondary px-4 py-2 text-sm font-semibold"
          >
            Reset
          </button>
        </div>

        {/* Working Filter Chips */}
        <div
          role="group"
          aria-label="Filter study materials"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_CHIPS.map((chip) => {
            const selected = activeChip === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveChip(chip.id)}
                aria-pressed={selected}
                className={`rounded px-3 py-1 text-xs font-semibold transition-colors ${
                  selected
                    ? "border border-ink-border bg-light-primary text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                    : "border border-subtle-border bg-light-surface-container-lowest text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:hover:border-dark-outline"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Live Search / Chip Results Panel */}
        {isActive && (
          <div className="space-y-4 border-t-2 border-dashed border-subtle-border pt-4 dark:border-dark-outline-variant">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono font-semibold text-light-on-surface dark:text-dark-on-surface">
                {totalResults} result{totalResults === 1 ? "" : "s"}
                {q ? ` for "${query.trim()}"` : ""}
              </span>
              {activeChip !== "all" &&
                activeChip !== "datesheet" && (
                  <a
                    href="#subjects"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-light-primary hover:underline dark:text-dark-primary"
                  >
                    Browse all 6 vaults <ArrowRight className="h-3 w-3" />
                  </a>
                )}
            </div>

            {totalResults === 0 && !hasMatchingSubjects ? (
              <div className="flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-ink-border/40 bg-light-surface-container-low px-4 py-8 text-center dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
                <p className="font-headline text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Nothing here — stop larping with that typo.
                </p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Try searching <code>COCOMO</code>, <code>Spiral</code>,{" "}
                  <code>ISO 9001</code>, <code>handwritten</code>, or <code>Java</code>.
                </p>
              </div>
            ) : totalResults === 0 ? (
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No uploaded resources match that filter — see matching subject cards below.
              </p>
            ) : (
              <div className="space-y-4">
                {/* Resources */}
                {matchedResources.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Notes, PDFs &amp; Papers ({matchedResources.length})
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {matchedResources.map(({ res, subjectShort }) => {
                        const Icon = getResourceIcon(res.category);
                        const isExternal = res.fileType === "external";
                        const href = res.viewerPath || res.fileUrl;
                        return isExternal ? (
                          <button
                            key={res.id}
                            type="button"
                            onClick={() => handleOpenExternal(res)}
                            className="flex items-start gap-2.5 rounded border border-ink-border/40 bg-light-surface-container-low p-3 text-left transition-colors hover:border-ink-border hover:bg-light-surface-container dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-outline"
                          >
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
                            <div className="min-w-0 flex-1">
                              <div className="line-clamp-2 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                                {res.title}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                <span className="rounded-sm bg-light-surface-variant px-1 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                                  {subjectShort}
                                </span>
                                <span>{res.sourceTag || res.category}</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </div>
                            </div>
                          </button>
                        ) : (
                          <a
                            key={res.id}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2.5 rounded border border-ink-border/40 bg-light-surface-container-low p-3 text-left transition-colors hover:border-ink-border hover:bg-light-surface-container dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-outline"
                          >
                            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
                            <div className="min-w-0 flex-1">
                              <div className="line-clamp-2 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                                {res.title}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                <span className="rounded-sm bg-light-surface-variant px-1 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                                  {subjectShort}
                                </span>
                                <span>{res.sourceTag || res.category}</span>
                                {res.sizeLabel && <span>• {res.sizeLabel}</span>}
                              </div>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Videos */}
                {matchedVideos.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      YouTube One-Shots &amp; Playlists ({matchedVideos.length})
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {matchedVideos.map(({ vid, subjectShort }) => {
                        const url = vid.playlistId
                          ? `https://www.youtube.com/playlist?list=${vid.playlistId}`
                          : `https://www.youtube.com/watch?v=${vid.youtubeId}`;
                        return (
                          <a
                            key={vid.id}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-start gap-2.5 rounded border border-ink-border/40 bg-light-surface-container-low p-3 transition-colors hover:border-ink-border hover:bg-light-surface-container dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-outline"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              className="mt-0.5 h-5 w-5 shrink-0"
                            >
                              <path
                                fill="#FF0000"
                                d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814Z"
                              />
                              <path
                                fill="#FFFFFF"
                                d="M9.545 15.568V8.432L15.818 12l-6.273 3.568Z"
                              />
                            </svg>
                            <div className="min-w-0 flex-1">
                              <div className="line-clamp-2 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                                {vid.title}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                <span className="rounded-sm bg-light-surface-variant px-1 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                                  {subjectShort}
                                </span>
                                <span>
                                  {vid.channel} • {vid.duration}
                                </span>
                              </div>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Actual PYQ Questions */}
                {matchedQuestions.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Past Exam Questions (2022–2025)
                    </div>
                    <div className="divide-y divide-subtle-border rounded border border-ink-border/40 bg-light-surface-container-low dark:divide-dark-outline-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
                      {matchedQuestions.map((item) => (
                        <div
                          key={item.key}
                          className="flex flex-col justify-between gap-2 p-3 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                              <span className="rounded-sm bg-light-surface-variant px-1.5 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                                {item.subjectShort}
                              </span>
                              <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-semibold text-light-on-tertiary-container">
                                {item.examSession}
                              </span>
                              <span className="font-bold text-light-primary dark:text-dark-primary">
                                Q{item.number}
                              </span>
                              <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {item.marks} Marks
                              </span>
                            </div>
                            <p className="mt-1 text-light-on-surface dark:text-dark-on-surface">
                              {item.text}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <a
                              href={`/pyq/${item.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ink-btn-secondary px-2.5 py-1 text-[11px] font-semibold"
                            >
                              Paper
                            </a>
                            <button
                              type="button"
                              onClick={() =>
                                openDrawer({
                                  subjectContext: `${item.courseCode} ${item.subjectName}`,
                                  unitContext: `${item.examSession} Q${item.number}`,
                                  prompt: `Write a complete ${item.marks}-mark MDU exam answer for: "${item.text}"`,
                                  openSidebar: true,
                                })
                              }
                              className="ink-btn-tertiary px-2.5 py-1 text-[11px] font-semibold"
                            >
                              <Sparkles className="h-3 w-3" />
                              Solve
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Syllabus Topics */}
                {matchedTopics.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {q
                        ? `Matching Syllabus Topics (${matchedTopics.length})`
                        : "Top High-Yield Topics Across 5th Sem"}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {matchedTopics.map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() =>
                            openDrawer({
                              subjectContext: `${topic.courseCode} ${topic.subjectName}`,
                              unitContext: `Unit ${topic.unit}`,
                              prompt: `Teach me "${topic.title}" in MDU ${topic.subjectName} exam style (headings, bullets, diagram/table, and 2-line Q1 summary).`,
                              openSidebar: true,
                            })
                          }
                          className="flex flex-col items-start gap-1 rounded border border-ink-border/40 bg-light-surface-container-low p-3 text-left transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-outline"
                        >
                          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                            <span className="rounded-sm bg-light-surface-variant px-1 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                              {topic.subjectShort}
                            </span>
                            <span className="font-semibold text-light-primary dark:text-dark-primary">
                              Unit {topic.unit}
                            </span>
                            {topic.highYield && (
                              <span className="inline-flex items-center gap-0.5 rounded-sm bg-light-surface-variant px-1.5 py-0.5 font-semibold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                                <Flame className="h-2.5 w-2.5" />
                                Lowkey Guaranteed
                              </span>
                            )}
                            {topic.askCount !== undefined && topic.askCount > 0 && (
                              <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 text-light-on-tertiary-container">
                                {topic.askCount}/{topic.pyqCount || 4} PYQs
                              </span>
                            )}
                          </div>
                          <span className="line-clamp-2 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                            {topic.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Datesheet Matches */}
                {matchedDates.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {q ? `Datesheet Matches (${matchedDates.length})` : "Your 6 Exam Dates"}
                      </span>
                      <Link
                        href="/datesheet"
                        className="font-mono text-[11px] font-semibold text-light-primary hover:underline dark:text-dark-primary"
                      >
                        Full 110-Paper Table →
                      </Link>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {matchedDates.map((entry) => (
                        <Link
                          key={entry.id}
                          href="/datesheet"
                          className="flex items-start gap-2.5 rounded border border-ink-border/40 bg-light-surface-container-low p-3 transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:hover:border-dark-outline"
                        >
                          <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-light-tertiary dark:text-dark-tertiary" />
                          <div className="min-w-0">
                            <div className="font-mono text-[11px] font-bold text-light-primary dark:text-dark-primary">
                              {entry.date} • {entry.pCode}
                            </div>
                            <div className="truncate text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                              {entry.subject}
                            </div>
                            <div className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {entry.syllCode} • {entry.time}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <NotesDisclaimerModal
        resourceTitle={pendingExternal?.title ?? null}
        onCancel={() => setPendingExternal(null)}
        onContinue={handleAcceptDisclaimer}
      />
    </>
  );
}
