"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

let sharedAudio: HTMLAudioElement | null = null;

function playLogoAudio() {
  if (typeof window === "undefined") return;
  try {
    if (!sharedAudio) {
      sharedAudio = new Audio("/logo-audio.mp3");
      sharedAudio.preload = "auto";
    }
    sharedAudio.currentTime = 0;
    void sharedAudio.play().catch(() => {
      // Ignore browser autoplay rejection if audio cannot start.
    });
  } catch {
    // Ignore audio API errors on unsupported devices.
  }
}

const PHRASES: { text: string; holdMs: number }[] = [
  { text: "Kal Exam Hai", holdMs: 3500 },
  { text: "Click here!", holdMs: 2000 },
];

type Phase = "holding" | "deleting" | "pausing" | "typing";

function TypewriterBrand() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(PHRASES[0].text);
  const [phase, setPhase] = useState<Phase>("holding");

  useEffect(() => {
    const current = PHRASES[phraseIndex];
    let delay = 75;
    let timer: number;

    if (phase === "holding") {
      delay = current.holdMs;
      timer = window.setTimeout(() => setPhase("deleting"), delay);
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        delay = 50;
        timer = window.setTimeout(
          () => setDisplayText((prev) => prev.slice(0, -1)),
          delay
        );
      } else {
        setPhase("pausing");
        return;
      }
    } else if (phase === "pausing") {
      delay = 220;
      timer = window.setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
        setPhase("typing");
      }, delay);
    } else {
      // typing
      if (displayText.length < current.text.length) {
        delay = 70;
        timer = window.setTimeout(
          () => setDisplayText(current.text.slice(0, displayText.length + 1)),
          delay
        );
      } else {
        setPhase("holding");
        return;
      }
    }

    return () => window.clearTimeout(timer);
  }, [phraseIndex, displayText, phase]);

  const isBlinking = phase === "holding" || phase === "pausing";

  return (
    <span className="inline-flex h-6 min-w-[116px] items-center whitespace-nowrap font-headline text-base font-bold leading-6 text-light-on-surface dark:text-dark-on-surface">
      <span>{displayText || "\u200b"}</span>
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block h-[1.05em] w-[2px] shrink-0 rounded-full bg-light-primary dark:bg-dark-primary ${
          isBlinking ? "animate-caret-blink" : "opacity-100"
        }`}
      />
    </span>
  );
}

export default function LogoWithSound({
  variant = "navbar",
}: {
  variant?: "navbar" | "footer";
}) {
  const [pulse, setPulse] = useState(false);

  function handleClick() {
    playLogoAudio();
    setPulse(true);
    window.setTimeout(() => setPulse(false), 320);
  }

  if (variant === "footer") {
    return (
      <button
        type="button"
        onClick={handleClick}
        title="Click logo for exam motivation"
        className="inline-flex items-center gap-2 text-left transition-transform active:scale-95"
      >
        <img
          src="/logo.jpg"
          alt="Kal Exam Hai logo"
          className={`h-6 w-6 rounded-sm border border-ink-border object-cover object-top transition-transform dark:border-dark-outline ${
            pulse ? "scale-110" : ""
          }`}
        />
        <span>
          <strong className="font-headline text-light-on-surface dark:text-dark-on-surface">
            Kal Exam Hai
          </strong>{" "}
          • Built for MDU Rohtak &amp; Affiliated Colleges B.Tech CSE 5th Sem
        </span>
      </button>
    );
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label="Kal Exam Hai"
      title="Click for motivation"
      className="flex items-center gap-2.5 transition-transform active:scale-95"
    >
      <img
        src="/logo.jpg"
        alt="Kal Exam Hai logo"
        className={`h-9 w-9 shrink-0 rounded border-2 border-ink-border bg-light-surface-container-lowest object-cover object-top shadow-ink-sm transition-transform dark:border-dark-outline dark:shadow-ink-dark-sm ${
          pulse ? "scale-110 -rotate-3" : ""
        }`}
      />
      <div className="flex flex-col leading-none">
        <TypewriterBrand />
        <span className="mt-0.5 font-mono text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          MDU Rohtak • CSE 5th Sem
        </span>
      </div>
    </Link>
  );
}
