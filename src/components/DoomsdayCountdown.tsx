"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { playLockInAudioOnce } from "@/lib/lockInAudio";
import type { SubjectMeta } from "@/types/study";

interface TimeParts {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function pad(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function getNextExam(nowMs: number): { exam: SubjectMeta; targetMs: number } | null {
  const sorted = [...SUBJECTS].sort((a, b) =>
    a.examIsoDate.localeCompare(b.examIsoDate)
  );
  for (const exam of sorted) {
    // Exam starts at 09:30 AM IST (+05:30)
    const targetMs = new Date(`${exam.examIsoDate}T09:30:00+05:30`).getTime();
    if (targetMs > nowMs) {
      return { exam, targetMs };
    }
  }
  return null;
}

function computeParts(diffMs: number): TimeParts {
  const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return {
    days: pad(days),
    hours: pad(hours),
    mins: pad(mins),
    secs: pad(secs),
  };
}

export default function DoomsdayCountdown() {
  const [nextExam, setNextExam] = useState<SubjectMeta | null>(SUBJECTS[0]);
  const [parts, setParts] = useState<TimeParts | null>(null);
  const [allDone, setAllDone] = useState(false);
  const hoverAudioRef = useRef<HTMLAudioElement | null>(null);
  const isHoveredRef = useRef(false);
  const unlockedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio("/doomsday-hover.mp3");
    audio.preload = "auto";
    audio.loop = true;
    hoverAudioRef.current = audio;

    function unlockAudio() {
      if (unlockedRef.current || !hoverAudioRef.current) return;
      const el = hoverAudioRef.current;
      el.muted = true;
      void el
        .play()
        .then(() => {
          unlockedRef.current = true;
          if (!isHoveredRef.current) {
            el.pause();
            try {
              el.currentTime = 0;
            } catch {
              // Ignore seek errors before metadata is loaded.
            }
          }
          el.muted = false;
        })
        .catch(() => {
          el.muted = false;
        });
    }

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seek errors on cleanup.
      }
      hoverAudioRef.current = null;
    };
  }, []);

  function handleMouseEnter() {
    isHoveredRef.current = true;
    const audio = hoverAudioRef.current;
    if (!audio) return;
    audio.muted = false;
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata is loaded.
    }
    void audio
      .play()
      .then(() => {
        unlockedRef.current = true;
      })
      .catch(() => {
        // Browser blocked hover autoplay until first click/keypress on the page.
      });
  }

  function handleMouseLeave() {
    isHoveredRef.current = false;
    const audio = hoverAudioRef.current;
    if (!audio) return;
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata is loaded.
    }
  }

  useEffect(() => {
    function tick() {
      const now = Date.now();
      const found = getNextExam(now);
      if (!found) {
        setAllDone(true);
        setNextExam(null);
        setParts(null);
        return;
      }
      setAllDone(false);
      setNextExam(found.exam);
      setParts(computeParts(found.targetMs - now));
    }

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Upcoming exam doomsday countdown"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden rounded-md border-2 border-ink-border bg-[var(--clock-surface)] p-5 text-dark-on-background shadow-ink-md dark:border-dark-outline dark:shadow-ink-dark-md sm:p-6 lg:p-7"
    >
      {/* Subtle Doomsday emerald atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-52 w-[440px] -translate-x-1/2 rounded-full bg-light-tertiary-container/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--clock-glow-soft)]/45 to-transparent"
      />

      <div className="relative flex flex-col gap-5 lg:gap-6">
        {/* Left label & exam identity */}
        <div className="space-y-1.5 lg:space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-dark-tertiary lg:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-dark-tertiary shadow-[0_0_10px_var(--clock-glow-soft)]" />
            <span>{allDone ? "All 6 Exams Cleared" : "Exam Doomsday Clock"}</span>
          </div>

          {allDone ? (
            <h2 className="font-headline text-2xl font-bold tracking-tight text-light-surface-bright sm:text-3xl lg:text-[34px] lg:leading-tight">
              GG — 5th Sem Over. Go Sleep.
            </h2>
          ) : (
            <>
              <h2 className="font-headline text-2xl font-bold tracking-tight text-light-surface-bright sm:text-3xl lg:text-[34px] lg:leading-tight">
                {nextExam?.name ?? "Software Engineering"}
              </h2>
              <p className="font-mono text-xs tracking-[0.04em] text-[var(--clock-muted)] lg:text-[13px]">
                {nextExam?.courseCode} •{" "}
                {nextExam?.examDate} • 09:30 AM IST
              </p>
            </>
          )}
        </div>

        {/* Center/Right ticking clock */}
        {!allDone && (
          <div className="flex w-full flex-col items-stretch gap-3.5 sm:gap-4 lg:gap-5">
            <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-2">
              {[
                { label: "DAYS", value: parts?.days ?? "--" },
                { label: "HRS", value: parts?.hours ?? "--" },
                { label: "MIN", value: parts?.mins ?? "--" },
                { label: "SEC", value: parts?.secs ?? "--" },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div className="flex w-full flex-col items-center rounded border border-[var(--clock-tile-border)] bg-gradient-to-b from-[var(--clock-tile-top)] to-[var(--clock-tile-bottom)] px-1.5 py-2.5 shadow-[inset_0_1px_0_rgba(110,225,174,0.14)] sm:px-3 lg:py-3.5">
                    <span className="inline-flex items-center justify-center font-clock-digits text-[28px] font-bold leading-none tabular-nums text-[var(--clock-glow)] drop-shadow-[0_0_14px_rgba(104,219,169,0.42)] sm:text-[34px] lg:text-[44px]">
                      {unit.value.split("").map((ch, charIdx) => (
                        <span
                          key={`${unit.label}-${charIdx}`}
                          className="inline-block w-[0.68em] text-center"
                        >
                          {ch}
                        </span>
                      ))}
                    </span>
                    <span className="mt-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--clock-label)] lg:mt-2">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span
                      aria-hidden="true"
                      className="animate-pulse pb-5 font-clock-digits text-2xl font-bold leading-none text-dark-tertiary/55 sm:text-3xl lg:text-[34px]"
                    >
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="flex w-full items-stretch gap-2.5">
              {nextExam?.status === "live" && (
                <Link
                  href={`/subjects/${nextExam.slug}`}
                  onClick={playLockInAudioOnce}
                  className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded border border-dark-tertiary/60 bg-[var(--clock-accent-bg)] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--clock-glow)] transition-colors hover:bg-[var(--clock-accent-hover)] sm:py-2.5"
                >
                  Lock In <ArrowRight className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                </Link>
              )}
              <Link
                href="/datesheet"
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-[var(--clock-btn-border)] bg-[var(--clock-btn-surface)] px-3.5 py-3 font-mono text-xs font-medium text-[var(--clock-btn-text)] transition-colors hover:border-dark-tertiary/50 hover:text-light-surface-bright sm:py-2.5"
                title="View full datesheet"
              >
                <CalendarDays className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                <span className="hidden sm:inline">Datesheet</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
