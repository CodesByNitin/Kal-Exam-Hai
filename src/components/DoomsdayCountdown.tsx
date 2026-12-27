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

  useEffect(() => {
    const audio = new Audio("/doomsday-hover.mp3");
    audio.preload = "auto";
    audio.loop = true;
    hoverAudioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
      hoverAudioRef.current = null;
    };
  }, []);

  function handleMouseEnter() {
    const audio = hoverAudioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Browsers may block hover audio before first user interaction on the page.
    });
  }

  function handleMouseLeave() {
    const audio = hoverAudioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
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
      className="relative overflow-hidden rounded-md border-2 border-ink-border bg-[#0B0F11] p-5 text-[#E0E3E6] shadow-ink-md dark:border-dark-outline dark:shadow-ink-dark-md sm:p-6 lg:p-7"
    >
      {/* Subtle Doomsday green atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-48 w-[420px] -translate-x-1/2 rounded-full bg-[#006344]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#68DBA9]/50 to-transparent"
      />

      <div className="relative flex flex-col gap-5 lg:gap-6">
        {/* Left label & exam identity */}
        <div className="space-y-1.5 lg:space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#68DBA9] lg:text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#68DBA9] shadow-[0_0_10px_#68DBA9]" />
            <span>{allDone ? "All 6 Exams Cleared" : "Exam Doomsday Clock"}</span>
          </div>

          {allDone ? (
            <h2 className="font-headline text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-tight">
              GG — 5th Sem Over. Go Sleep.
            </h2>
          ) : (
            <>
              <h2 className="font-headline text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[34px] lg:leading-tight">
                {nextExam?.name ?? "Software Engineering"}
              </h2>
              <p className="font-mono text-xs text-[#9AA5AE] lg:text-[13px]">
                {nextExam?.courseCode} •{" "}
                {nextExam?.examDate} • 09:30 AM IST
              </p>
            </>
          )}
        </div>

        {/* Center/Right ticking monospace clock */}
        {!allDone && (
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:w-full lg:flex-col lg:items-stretch lg:gap-5">
            <div className="flex items-center gap-1.5 sm:gap-2 lg:w-full lg:justify-between">
              {[
                { label: "DAYS", value: parts?.days ?? "--" },
                { label: "HRS", value: parts?.hours ?? "--" },
                { label: "MIN", value: parts?.mins ?? "--" },
                { label: "SEC", value: parts?.secs ?? "--" },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div className="flex min-w-[54px] flex-col items-center rounded border border-[#2D3D36] bg-[#121917] px-2.5 py-2 sm:min-w-[66px] sm:px-3 lg:flex-1 lg:py-3.5">
                    <span className="font-mono text-2xl font-semibold leading-none tabular-nums tracking-wider text-[#6EE1AE] drop-shadow-[0_0_12px_rgba(110,225,174,0.35)] sm:text-3xl lg:text-4xl">
                      {unit.value}
                    </span>
                    <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#7D8C85] lg:mt-1.5 lg:text-[10px]">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span
                      aria-hidden="true"
                      className="pb-4 font-mono text-xl font-bold text-[#68DBA9]/60 sm:text-2xl lg:text-3xl"
                    >
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="flex items-center gap-2 lg:w-full">
              {nextExam?.status === "live" && (
                <Link
                  href={`/subjects/${nextExam.slug}`}
                  onClick={playLockInAudioOnce}
                  className="inline-flex items-center justify-center gap-1.5 rounded border border-[#68DBA9]/60 bg-[#006344] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#6EE1AE] transition-colors hover:bg-[#007A54] lg:flex-1 lg:py-2.5 lg:text-xs"
                >
                  Lock In <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              <Link
                href="/datesheet"
                className="inline-flex items-center justify-center gap-1.5 rounded border border-[#2D3133] bg-[#161A1D] px-2.5 py-2 font-mono text-[11px] font-medium text-[#C5CDD3] transition-colors hover:border-[#68DBA9]/50 hover:text-white lg:px-3.5 lg:py-2.5 lg:text-xs"
                title="View full datesheet"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">Datesheet</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
