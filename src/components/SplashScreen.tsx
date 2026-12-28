"use client";

import React, { useEffect, useRef, useState } from "react";

const STAMP_HOLD_MS = 820;
const FLIGHT_MS = 620;

type Phase = "stamp" | "flying" | "done";

export default function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("done");
  const [mounted, setMounted] = useState(false);
  const [imgReady, setImgReady] = useState(false);
  const [flightStyle, setFlightStyle] = useState<React.CSSProperties>({});

  const logoSlotRef = useRef<HTMLDivElement | null>(null);
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const hasBootedRef = useRef(false);
  const hasFlownRef = useRef(false);

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }

  function finish() {
    clearTimers();
    document.documentElement.classList.remove("splash-active");
    setPhase("done");
  }

  // Boot once per full page load / reload (never replays on SPA navigation)
  useEffect(() => {
    setMounted(true);

    if (typeof window === "undefined" || hasBootedRef.current) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    hasBootedRef.current = true;
    hasFlownRef.current = false;
    document.documentElement.classList.add("splash-active");
    setPhase("stamp");

    // Pre-decode logo in case browser hasn't painted it yet
    const preload = new Image();
    preload.src = "/logo.jpg";
    if (preload.complete && preload.naturalWidth > 0) {
      setImgReady(true);
    } else {
      preload.onload = () => setImgReady(true);
      preload.onerror = () => setImgReady(true);
      // Safety net on slow mobile networks so the splash never stalls
      const fallbackReady = window.setTimeout(() => setImgReady(true), 1200);
      timersRef.current.push(fallbackReady);
    }

    return () => {
      clearTimers();
      document.documentElement.classList.remove("splash-active");
      hasBootedRef.current = false;
    };
  }, []);

  // Only start the stamp → flight countdown once the logo bitmap is actually ready
  useEffect(() => {
    if (phase !== "stamp" || !imgReady || hasFlownRef.current) return;

    const flyTimer = window.setTimeout(() => {
      hasFlownRef.current = true;

      const fromEl = logoImgRef.current;
      const toEl = document.querySelector<HTMLImageElement>(
        '[data-navbar-logo="true"]'
      );

      if (fromEl && toEl) {
        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        if (fromRect.width > 0 && toRect.width > 0) {
          const dx = toRect.left - fromRect.left;
          const dy = toRect.top - fromRect.top;
          const sx = toRect.width / fromRect.width;
          const sy = toRect.height / fromRect.height;

          // Lock starting coordinates on the exact SAME <img> node (zero re-decode / white flash!)
          setFlightStyle({
            position: "fixed",
            left: `${fromRect.left}px`,
            top: `${fromRect.top}px`,
            width: `${fromRect.width}px`,
            height: `${fromRect.height}px`,
            margin: 0,
            transformOrigin: "top left",
            transform: "translate3d(0px, 0px, 0) scale(1, 1)",
            willChange: "transform",
          });
          setPhase("flying");

          // Trigger GPU-composited flight on next animation frame
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              setFlightStyle({
                position: "fixed",
                left: `${fromRect.left}px`,
                top: `${fromRect.top}px`,
                width: `${fromRect.width}px`,
                height: `${fromRect.height}px`,
                margin: 0,
                transformOrigin: "top left",
                transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
                transition: `transform ${FLIGHT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
                willChange: "transform",
              });
            });
          });

          const doneTimer = window.setTimeout(finish, FLIGHT_MS + 20);
          timersRef.current.push(doneTimer);
          return;
        }
      }

      setPhase("flying");
      const doneTimer = window.setTimeout(finish, 360);
      timersRef.current.push(doneTimer);
    }, STAMP_HOLD_MS);

    timersRef.current.push(flyTimer);

    return () => {
      window.clearTimeout(flyTimer);
    };
  }, [phase, imgReady]);

  function skipNow() {
    if (phase === "done") return;
    finish();
  }

  if (!mounted || phase === "done") return null;

  const isFlying = phase === "flying";

  return (
    <div
      role="status"
      aria-label="Loading Kal Exam Hai"
      onClick={skipNow}
      className={`fixed inset-0 z-[100] cursor-pointer select-none ${
        isFlying ? "pointer-events-none" : ""
      }`}
    >
      {/* Paper backdrop that fades smoothly while logo flies */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-light-background transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)] dark:bg-dark-background ${
          isFlying ? "opacity-0" : "opacity-100"
        }`}
        style={{
          transitionDuration: isFlying
            ? `${Math.round(FLIGHT_MS * 0.78)}ms`
            : "0ms",
        }}
      />

      {/* Centered stamp layout */}
      <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
        {/* Stable slot keeps tagline locked vertically when the single <img> promotes to fixed */}
        <div ref={logoSlotRef} className="h-24 w-24 sm:h-28 sm:w-28">
          <img
            ref={logoImgRef}
            src="/logo.jpg"
            alt="Kal Exam Hai logo"
            width={112}
            height={112}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            onLoad={() => setImgReady(true)}
            style={isFlying ? flightStyle : undefined}
            className={`h-24 w-24 rounded-lg border-[3px] border-ink-border bg-light-surface-container-lowest object-cover object-top shadow-[3px_3px_0px_rgba(45,49,51,0.92)] sm:h-28 sm:w-28 sm:rounded-[10px] sm:border-[4px] sm:shadow-[4px_4px_0px_rgba(45,49,51,0.92)] dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:shadow-[3px_3px_0px_rgba(4,9,10,0.85)] sm:dark:shadow-[4px_4px_0px_rgba(4,9,10,0.85)] ${
              isFlying
                ? ""
                : imgReady
                ? "splash-stamp-in"
                : "opacity-0"
            }`}
          />
        </div>

        {/* Tagline uses mirrored rise-in / rise-out animation */}
        <div
          className={
            isFlying
              ? "splash-rise-out"
              : imgReady
              ? "splash-rise-in"
              : "opacity-0"
          }
        >
          <h2 className="mt-5 font-headline text-3xl font-bold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
            Kal Exam Hai?
          </h2>
          <p className="mt-1 font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
            Let&apos;s lock in.
          </p>
        </div>
      </div>
    </div>
  );
}
