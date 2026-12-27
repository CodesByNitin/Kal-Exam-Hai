"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  Clock,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useAi } from "@/components/ai/AiContext";
import { useTheme } from "@/components/ThemeProvider";
import LogoWithSound from "@/components/LogoWithSound";
import { playLockInAudioOnce } from "@/lib/lockInAudio";

const NAV_LINKS = [
  { href: "/#subjects", label: "Subjects", match: "/" },
  { href: "/subjects/software-engineering", label: "SE Vault", match: "/subjects" },
  { href: "/datesheet", label: "Datesheet", match: "/datesheet" },
  { href: "/#contact", label: "Contact", match: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { openDrawer } = useAi();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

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
          {NAV_LINKS.map((link) => {
            const active =
              link.match === "/"
                ? pathname === "/"
                : link.match.startsWith("/")
                ? pathname.startsWith(link.match)
                : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={link.href === "/subjects/software-engineering" ? playLockInAudioOnce : undefined}
                className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-all ${
                  active
                    ? "border border-ink-border bg-light-primary text-light-on-primary shadow-ink-sm dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary dark:shadow-ink-dark-sm"
                    : "border border-transparent text-light-on-surface-variant hover:border-subtle-border hover:bg-light-surface-container-low hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:border-dark-outline-variant dark:hover:bg-dark-surface-container-low dark:hover:text-dark-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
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
        <nav className="mt-2 flex flex-col gap-1 border-t border-subtle-border pt-2 md:hidden dark:border-dark-outline-variant">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                setMobileOpen(false);
                if (link.href === "/subjects/software-engineering") {
                  playLockInAudioOnce();
                }
              }}
              className="rounded px-3 py-2 text-sm font-semibold text-light-on-surface hover:bg-light-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low"
            >
              {link.label}
            </Link>
          ))}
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
            className="inline-flex items-center gap-1.5 rounded px-3 py-2 text-xs font-mono text-light-primary dark:text-dark-primary"
          >
            <CalendarDays className="h-3.5 w-3.5" />
            View Dec-2026 Exam Datesheet
          </Link>
        </nav>
      )}
    </header>
  );
}
