"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { useAi } from "@/components/ai/AiContext";
import { useTheme } from "@/components/ThemeProvider";
import LogoWithSound from "@/components/LogoWithSound";
import { playLockInAudioOnce } from "@/lib/lockInAudio";

export default function Navbar() {
  const pathname = usePathname();
  const { openDrawer } = useAi();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [mobileSubjectsOpen, setMobileSubjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isSubjectActive = pathname.startsWith("/subjects");

  useEffect(() => {
    setSubjectsOpen(false);
    setMobileOpen(false);
    setMobileSubjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!subjectsOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSubjectsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSubjectsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [subjectsOpen]);

  const pillClass = (active: boolean) =>
    `whitespace-nowrap rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all ${
      active
        ? "border border-ink-border bg-light-primary text-light-on-primary shadow-ink-sm dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary dark:shadow-ink-dark-sm"
        : "border border-transparent text-light-on-surface-variant hover:border-subtle-border hover:bg-light-surface-container-low hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:border-dark-outline-variant dark:hover:bg-dark-surface-container-low dark:hover:text-dark-primary"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b-2 border-dashed border-ink-border/60 bg-light-surface-container-lowest px-4 py-2.5 dark:border-dark-outline/70 dark:bg-dark-surface-container-lowest lg:px-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center md:justify-self-start">
          <LogoWithSound variant="navbar" />
        </div>

        <nav
          aria-label="Primary sections"
          className="hidden items-center justify-center gap-2 md:flex md:justify-self-center"
        >
          <Link href="/" className={pillClass(pathname === "/")}>
            Home
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setSubjectsOpen((v) => !v)}
              aria-expanded={subjectsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 ${pillClass(
                isSubjectActive || subjectsOpen
              )}`}
            >
              <span>Subjects</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  subjectsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {subjectsOpen && (
              <div
                role="menu"
                aria-label="All 5th Semester subjects"
                className="absolute left-1/2 top-full z-50 mt-3 w-[328px] -translate-x-1/2 overflow-hidden rounded-lg border-2 border-ink-border bg-light-surface-container-lowest shadow-ink-md dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:shadow-ink-dark-md"
              >
                <div className="flex items-center justify-between border-b-2 border-dashed border-ink-border/50 bg-light-surface-container-low px-3.5 py-2 dark:border-dark-outline/60 dark:bg-dark-surface-container-low">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    5th Sem Subject Vaults
                  </span>
                  <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-mono text-[10px] font-semibold text-light-on-tertiary-container">
                    {SUBJECTS.length} Live
                  </span>
                </div>

                <ul className="divide-y divide-dashed divide-subtle-border dark:divide-dark-outline-variant">
                  {SUBJECTS.map((subject) => {
                    const current = pathname === `/subjects/${subject.slug}`;
                    return (
                      <li key={subject.slug} role="none">
                        <Link
                          href={`/subjects/${subject.slug}`}
                          role="menuitem"
                          onClick={() => {
                            setSubjectsOpen(false);
                            playLockInAudioOnce();
                          }}
                          className={`group flex items-center justify-between gap-2.5 px-3.5 py-2.5 transition-colors ${
                            current
                              ? "bg-light-surface-variant/60 dark:bg-dark-surface-variant/40"
                              : "hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`inline-flex h-7 w-10 shrink-0 items-center justify-center rounded-sm border font-mono text-[10px] font-bold uppercase ${
                                current
                                  ? "border-ink-border bg-light-primary text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                                  : "border-subtle-border bg-light-surface-container text-light-primary group-hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-primary"
                              }`}
                            >
                              {subject.shortName}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-light-on-surface group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                                {subject.name}
                              </div>
                              <div className="font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {subject.courseCode} • {subject.examDate}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-light-on-surface-variant transition-transform group-hover:translate-x-0.5 group-hover:text-light-primary dark:text-dark-on-surface-variant dark:group-hover:text-dark-primary" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          <Link
            href="/datesheet"
            className={pillClass(pathname.startsWith("/datesheet"))}
          >
            Datesheet
          </Link>

          <Link href="/#contact" className={pillClass(false)}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:justify-self-end">
          <Link
            href="/datesheet"
            className="hidden items-center gap-1.5 rounded-sm border border-subtle-border bg-light-surface-container-low px-2.5 py-1 font-mono text-xs font-medium text-light-on-surface transition-colors hover:border-ink-border xl:inline-flex dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:hover:border-dark-outline"
          >
            <Clock className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary" />
            <span>6 Exams • We Are So Cooked</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-ink-border bg-light-surface-container-lowest text-light-on-surface transition-colors hover:bg-light-surface-container-low dark:border-dark-outline dark:bg-dark-surface-container-low dark:text-dark-on-surface"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => openDrawer()}
            aria-label="Open Gemini Study Tutor"
            title="Open Gemini Study Tutor"
            className="inline-flex h-9 shrink-0 items-center justify-center rounded border-2 border-ink-border bg-white px-2.5 shadow-ink-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 dark:border-dark-outline dark:bg-white dark:shadow-ink-dark-sm"
          >
            <img
              src="/gemini-logo.png"
              alt="Gemini"
              width={1024}
              height={261}
              className="h-4 w-auto object-contain sm:h-[18px]"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-ink-border bg-light-surface-container-lowest text-light-on-surface md:hidden dark:border-dark-outline dark:bg-dark-surface-container-low dark:text-dark-on-surface"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mt-2 flex flex-col gap-1 border-t border-dashed border-subtle-border pt-2 md:hidden dark:border-dark-outline-variant">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="rounded px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:bg-light-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low"
          >
            Home
          </Link>

          <button
            type="button"
            onClick={() => setMobileSubjectsOpen((v) => !v)}
            aria-expanded={mobileSubjectsOpen}
            className="flex items-center justify-between rounded px-3 py-2 text-left font-mono text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:bg-light-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low"
          >
            <span>Subjects ({SUBJECTS.length})</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                mobileSubjectsOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {mobileSubjectsOpen && (
            <div className="mx-2 mb-1 divide-y divide-dashed divide-subtle-border overflow-hidden rounded-md border border-ink-border/60 bg-light-surface-container-low dark:divide-dark-outline-variant dark:border-dark-outline/70 dark:bg-dark-surface-container-low">
              {SUBJECTS.map((subject) => (
                <Link
                  key={subject.slug}
                  href={`/subjects/${subject.slug}`}
                  onClick={() => {
                    setMobileOpen(false);
                    setMobileSubjectsOpen(false);
                    playLockInAudioOnce();
                  }}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="inline-flex w-9 shrink-0 justify-center rounded-sm bg-light-surface-variant px-1 py-0.5 font-mono text-[10px] font-bold text-light-primary dark:bg-dark-surface-variant dark:text-dark-primary">
                      {subject.shortName}
                    </span>
                    <span className="truncate font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {subject.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {subject.examDate.replace(" 2027", "")}
                  </span>
                </Link>
              ))}
            </div>
          )}

          <Link
            href="/datesheet"
            onClick={() => setMobileOpen(false)}
            className="rounded px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:bg-light-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low"
          >
            Datesheet
          </Link>

          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="rounded px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-light-on-surface hover:bg-light-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low"
          >
            Contact
          </Link>

          <Link
            href="/ai-tutor"
            onClick={() => setMobileOpen(false)}
            className="rounded px-3 py-2 text-sm font-semibold text-light-tertiary hover:bg-light-surface-container-low dark:text-dark-tertiary"
          >
            Full-Screen AI Tutor
          </Link>
          <Link
            href="/datesheet"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 rounded px-3 py-2 font-mono text-xs text-light-primary dark:text-dark-primary"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            View Dec-2026 Exam Datesheet
          </Link>
        </nav>
      )}
    </header>
  );
}
