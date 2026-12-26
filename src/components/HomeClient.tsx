"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  FileQuestion,
  FileText,
  FolderOpen,
  Github,
  GraduationCap,
  Instagram,
  Mail,
  PenTool,
  PlayCircle,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { SITE_CONTACT } from "@/data/site";
import { playLockInAudioOnce } from "@/lib/lockInAudio";
import { useAi } from "@/components/ai/AiContext";
import GeminiChatPanel from "@/components/ai/GeminiChatPanel";
import DoomsdayCountdown from "@/components/DoomsdayCountdown";
import type { SubjectMeta } from "@/types/study";

const RESOURCE_FILTERS = [
  { id: "all", label: "All Materials" },
  { id: "syllabus", label: "Syllabus" },
  { id: "pyq", label: "PYQ Papers" },
  { id: "rg", label: "RG Solved Books" },
  { id: "digital", label: "Digital Notes" },
  { id: "handwritten", label: "Handwritten Notes" },
  { id: "teacher", label: "Teacher Resources" },
  { id: "oneshot", label: "YouTube One-Shots" },
] as const;

const VAULT_PILLARS = [
  {
    icon: BookOpen,
    accent: "primary",
    title: "RG Solved PYQ Books",
    desc: "Unit-wise solved university answers formatted for 15-mark MDU paper length (use original/authorized guides).",
  },
  {
    icon: FileQuestion,
    accent: "primary",
    title: "PYQ Archive (2019–2024)",
    desc: "Actual May & Dec MDU question papers with repeated high-weightage topics tagged.",
  },
  {
    icon: PenTool,
    accent: "tertiary",
    title: "Handwritten & Digital Notes",
    desc: "Clean topper notebooks alongside crisp, searchable unit-wise digital PDFs & night-invert viewer.",
  },
  {
    icon: FileText,
    accent: "tertiary",
    title: "Official 4-Unit Syllabus",
    desc: "Exact MDU G-Scheme topic breakdown with local progress tracking so you skip out-of-syllabus chapters.",
  },
  {
    icon: FolderOpen,
    accent: "primary",
    title: "Teacher Resources",
    desc: "Faculty PPTs, sessional question banks, and practical lab manuals from affiliated colleges.",
  },
  {
    icon: PlayCircle,
    accent: "primary",
    title: "YouTube One-Shots",
    desc: "Curated 2–5 hour marathon lectures matched directly to MDU's 4-unit syllabus.",
  },
];

export default function HomeClient() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [soonSubject, setSoonSubject] = useState<SubjectMeta | null>(null);
  const { openDrawer, setSubjectContext } = useAi();

  const filteredSubjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return SUBJECTS.filter((s) => {
      if (activeFilter !== "all" && !s.resourceTypes.includes(activeFilter)) {
        return false;
      }
      if (!query) return true;
      const hay = `${s.name} ${s.shortName} ${s.courseCode} ${s.paperCode} ${s.description} ${s.keywords}`.toLowerCase();
      return hay.includes(query);
    });
  }, [search, activeFilter]);

  function handleReset() {
    setSearch("");
    setActiveFilter("all");
  }

  function handleAskSubject(subject: SubjectMeta) {
    const ctx = `${subject.courseCode} ${subject.name}`;
    setSubjectContext(ctx);
    openDrawer({
      subjectContext: ctx,
      unitContext: "",
      prompt: `Give me the most important exam-night topics and expected 15-mark MDU questions for ${subject.name} (${subject.courseCode}).`,
      openSidebar: typeof window !== "undefined" && window.innerWidth < 1024,
    });
  }

  return (
    <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-[1fr_380px]">
      {/* Left: Scrollable Editorial Study Desk */}
      <div className="flex flex-col gap-10 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Hero Section */}
        <section aria-labelledby="hero-heading" className="flex flex-col gap-6">
          <div className="flex max-w-3xl flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-ink-border bg-light-surface-variant px-2.5 py-1 font-mono text-xs font-medium text-light-on-surface-variant dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-on-surface-variant">
                <GraduationCap className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary" />
                MDU &amp; Affiliated Colleges • G-Scheme
              </span>
              <Link
                href="/datesheet"
                className="inline-flex items-center gap-1.5 rounded-sm border border-light-tertiary bg-light-tertiary-container px-2.5 py-1 font-mono text-xs font-medium text-light-on-tertiary-container transition-opacity hover:opacity-90"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                Dec-2026 Datesheet Live →
              </Link>
            </div>

            <h1
              id="hero-heading"
              className="font-headline text-3xl font-bold leading-tight tracking-tight text-light-on-surface sm:text-[44px] sm:leading-[50px] dark:text-dark-on-surface"
            >
              Kal exam hai. Let&apos;s lock in.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Syllabus, previous year papers, RG solved guides, handwritten and digital
              notes, teacher slides, official Dec-2026 datesheet, and YouTube
              one-shots — paired with a Gemini tutor when you need a 15-mark answer fast.
            </p>
          </div>

          {/* Avengers: Doomsday-style Upcoming Exam Countdown */}
          <DoomsdayCountdown />

          {/* Search + Filter Card */}
          <div className="ink-card-md flex flex-col gap-4 p-4">
            <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-end">
              <label className="flex flex-1 flex-col gap-1">
                <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Search 5th Sem subjects or topics
                </span>
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-3 h-4 w-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search COCOMO, 8086, Dijkstra, Pumping Lemma, or PEC-CSE-311-G..."
                    className="w-full rounded border-2 border-ink-border bg-light-surface-container-lowest py-2 pl-9 pr-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                  />
                </div>
              </label>
              <button
                type="button"
                onClick={handleReset}
                className="ink-btn-secondary px-4 py-2 text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>

            <div
              role="group"
              aria-label="Filter by study material type"
              className="flex flex-wrap items-center gap-2"
            >
              {RESOURCE_FILTERS.map((chip) => {
                const selected = activeFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setActiveFilter(chip.id)}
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
          </div>
        </section>

        {/* 6-Subject Bento Grid */}
        <section id="subjects" aria-labelledby="subjects-heading" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="subjects-heading"
                className="font-headline text-2xl font-semibold text-light-on-surface sm:text-[32px] sm:leading-[38px] dark:text-dark-on-surface"
              >
                5th Semester Core &amp; Elective Subjects
              </h2>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Software Engineering vault is live now. All 6 subjects work directly with
                the Gemini Study Tutor.
              </p>
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Showing {filteredSubjects.length} of {SUBJECTS.length} subjects
            </span>
          </div>

          {filteredSubjects.length === 0 ? (
            <div className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed border-ink-border/40 bg-light-surface-container-lowest px-6 py-12 text-center dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
              <p className="font-headline text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                Nothing here — stop larping with that typo.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="ink-btn-secondary px-4 py-1.5 text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
            {filteredSubjects.map((subject) => {
              const isLive = subject.status === "live";
              return (
                <article
                  key={subject.slug}
                  className="ink-card flex h-full flex-col justify-between gap-4 p-5"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                          {subject.courseCode} • {subject.categoryLabel}
                        </span>
                        <h3 className="mt-0.5 font-headline text-xl font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface">
                          {subject.name}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 rounded-sm px-2 py-1 font-mono text-[11px] font-medium whitespace-nowrap ${
                          isLive
                            ? "bg-light-tertiary-container text-light-on-tertiary-container"
                            : "bg-light-surface-container text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant"
                        }`}
                      >
                        {isLive ? "Live • 4 Units" : subject.examDate}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {subject.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="rounded-sm bg-light-surface-variant/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-light-primary dark:bg-dark-surface-variant/50 dark:text-dark-primary">
                        Exam: {subject.examDate}
                      </span>
                      {subject.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-sm bg-light-surface-container px-2 py-0.5 text-[11px] font-semibold text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-subtle-border pt-3 dark:border-dark-outline-variant">
                    {isLive ? (
                      <Link
                        href={`/subjects/${subject.slug}`}
                        onClick={playLockInAudioOnce}
                        className="ink-btn-primary px-4 py-1.5 text-sm font-semibold"
                      >
                        Open Subject Vault
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSoonSubject(subject)}
                        className="ink-btn-secondary px-4 py-1.5 text-sm font-semibold"
                      >
                        View Exam Info
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleAskSubject(subject)}
                      className="inline-flex items-center gap-1.5 rounded border border-subtle-border bg-light-surface-container-low px-2.5 py-1.5 text-xs font-semibold text-light-on-surface transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:hover:border-dark-outline"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-light-tertiary dark:text-dark-tertiary" />
                      Ask AI
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          )}
        </section>

        {/* Every Material Type in One Vault */}
        <section
          id="resource-pillars"
          aria-labelledby="pillars-heading"
          className="flex flex-col gap-4"
        >
          <div>
            <h2
              id="pillars-heading"
              className="font-headline text-2xl font-semibold text-light-on-surface sm:text-[32px] sm:leading-[38px] dark:text-dark-on-surface"
            >
              Every Material Type in One Vault
            </h2>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Curated specifically for MDU Rohtak &amp; affiliated college exam patterns.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VAULT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex h-full flex-col gap-2 rounded-md border-2 border-subtle-border bg-light-surface-container-lowest p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest"
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`h-5 w-5 shrink-0 ${
                        pillar.accent === "tertiary"
                          ? "text-light-tertiary dark:text-dark-tertiary"
                          : "text-light-primary dark:text-dark-primary"
                      }`}
                    />
                    <h3 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact & Disclaimer Section */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="ink-card flex flex-col gap-5 bg-light-surface-container-low p-6 dark:bg-dark-surface-container-low"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                Connect • Notes • Takedown Requests
              </span>
              <h2
                id="contact-heading"
                className="font-headline text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Hit Me Up
              </h2>
              <p className="max-w-xl text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Want to share notes, report a broken link, or request content removal?
                Reach out on any of these.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONTACT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn-secondary px-3.5 py-2 text-xs font-semibold"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-btn-secondary px-3.5 py-2 text-xs font-semibold"
              >
                <Instagram className="h-4 w-4 text-light-primary dark:text-dark-primary" />
                <span>Instagram</span>
              </a>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="ink-btn-primary px-3.5 py-2 text-xs font-semibold"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-md border border-ink-border/40 bg-light-surface-container-lowest p-4 text-xs leading-relaxed text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface-variant">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
            <div className="space-y-1">
              <p className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                Disclaimer
              </p>
              <p>
                We do not own any of the shared resources listed on Kal Exam Hai
                (syllabus PDFs, PYQs, notes, teacher slides, videos, or external
                links). This site simply organizes publicly available and
                student-contributed materials for educational and exam-revision purposes
                only. All rights, trademarks, and copyrights belong to their respective
                owners, publishers, faculty, and universities. We are not officially
                affiliated with Maharshi Dayanand University (MDU), Rohtak. If you are
                a rightful owner and want credit updated or any resource removed
                immediately, please contact us via Email, Instagram, or GitHub above.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Right: Docked Sticky Gemini AI Sidebar (Desktop) */}
      <aside
        aria-label="Gemini Study Tutor"
        className="hidden border-l-2 border-ink-border lg:sticky lg:top-[58px] lg:flex lg:h-[calc(100vh-58px)] lg:flex-col dark:border-dark-outline"
      >
        <GeminiChatPanel />
      </aside>

      {/* Modal for Coming-Soon Subjects */}
      {soonSubject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="ink-card-md w-full max-w-md p-5">
            <div className="flex items-start justify-between gap-3 border-b border-subtle-border pb-3 dark:border-dark-outline-variant">
              <div>
                <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                  {soonSubject.courseCode} • P. Code {soonSubject.paperCode}
                </span>
                <h3 className="font-headline text-xl font-bold text-light-on-surface dark:text-dark-on-surface">
                  {soonSubject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSoonSubject(null)}
                className="rounded border border-subtle-border p-1 text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:text-dark-on-surface"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded border border-ink-border bg-light-surface-variant/40 p-3 font-mono text-xs dark:border-dark-outline dark:bg-dark-surface-variant/30">
                <div className="font-bold text-light-primary dark:text-dark-primary">
                  Exam Date: {soonSubject.examDate}
                </div>
                <div className="mt-0.5 text-light-on-surface dark:text-dark-on-surface">
                  Time: {soonSubject.examTime}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                PDF notes, PYQs, and YouTube one-shots are starting with{" "}
                <strong>Software Engineering</strong> first. Meanwhile, you can use the{" "}
                <strong>Gemini Study Tutor</strong> right now for{" "}
                {soonSubject.name} answers, formulas, and numericals!
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const sub = soonSubject;
                    setSoonSubject(null);
                    handleAskSubject(sub);
                  }}
                  className="ink-btn-tertiary px-4 py-2 text-xs font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Study {soonSubject.shortName} with AI
                </button>
                <Link
                  href="/datesheet"
                  onClick={() => setSoonSubject(null)}
                  className="ink-btn-secondary px-4 py-2 text-xs font-semibold"
                >
                  View in Datesheet
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
