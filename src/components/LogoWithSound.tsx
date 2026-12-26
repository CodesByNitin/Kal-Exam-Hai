"use client";

import React, { useState } from "react";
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
        <span className="font-headline text-base font-bold text-light-on-surface dark:text-dark-on-surface">
          Kal Exam Hai
        </span>
        <span className="mt-0.5 font-mono text-[11px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          MDU Rohtak • CSE 5th Sem
        </span>
      </div>
    </Link>
  );
}
