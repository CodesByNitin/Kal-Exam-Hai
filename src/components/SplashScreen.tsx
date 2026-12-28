"use client";

import React, { useEffect, useRef, useState } from "react";

const STAMP_HOLD_MS = 860;
const FLIGHT_MS = 640;

type Phase = "stamp" | "flying" | "done";

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

export default function SplashScreen() {
  const [phase, setPhase] = useState<Phase>("done");
  const [mounted, setMounted] = useState(false);
  const [logoBox, setLogoBox] = useState<Box | null>(null);
  const [flightTransform, setFlightTransform] = useState<string>(
    "translate3d(0px, 0px, 0) scale(1, 1)"
  );
  const anchorLogoRef = useRef<HTMLImageElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const hasBootedRef = useRef(false);

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }

  useEffect(() => {
    setMounted(true);

    if (typeof window === "undefined" || hasBootedRef.current) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    hasBootedRef.current = true;
    document.documentElement.classList.add("splash-active");
    setPhase("stamp");

    const flyTimer = window.setTimeout(() => {
      const fromEl = anchorLogoRef.current;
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

          // Lock starting coordinates before promoting to fixed flight layer
          setLogoBox({
            left: fromRect.left,
            top: fromRect.top,
            width: fromRect.width,
            height: fromRect.height,
          });
          setFlightTransform("translate3d(0px, 0px, 0) scale(1, 1)");
          setPhase("flying");

          // Trigger GPU transform on next frame for guaranteed smooth transition
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              setFlightTransform(
                `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`
              );
            });
          });

          const doneTimer = window.setTimeout(() => {
            document.documentElement.classList.remove("splash-active");
            setPhase("done");
          }, FLIGHT_MS + 20);
          timersRef.current.push(doneTimer);
          return;
        }
      }

      // Fallback if navbar logo wasn't found
      setPhase("flying");
      const doneTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("splash-active");
        setPhase("done");
      }, 360);
      timersRef.current.push(doneTimer);
    }, STAMP_HOLD_MS);

    timersRef.current.push(flyTimer);

    return () => {
      clearTimers();
      document.documentElement.classList.remove("splash-active");
      hasBootedRef.current = false;
    };
  }, []);

  function skipNow() {
    if (phase === "done") return;
    clearTimers();
    document.documentElement.classList.remove("splash-active");
    setPhase("done");
  }

  if (!mounted || phase === "done") return null;

  const isFlying = phase === "flying";

  const LOGO_CLONE_CLASS =
    "rounded-lg border-[3px] border-ink-border bg-light-surface-container-lowest object-cover object-top shadow-[3px_3px_0px_rgba(45,49,51,0.92)] sm:rounded-[10px] sm:border-[4px] sm:shadow-[4px_4px_0px_rgba(45,49,51,0.92)] dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:shadow-[3px_3px_0px_rgba(4,9,10,0.85)] sm:dark:shadow-[4px_4px_0px_rgba(4,9,10,0.85)]";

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
        style={{ transitionDuration: isFlying ? `${Math.round(FLIGHT_MS * 0.78)}ms` : "0ms" }}
      />

      {/* Centered stamp layout (visible during stamp phase; anchor used to measure flight start) */}
      <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
        {/* Placeholder keeps text vertically stable once the logo lifts onto fixed flight layer */}
        <div
          className={`h-24 w-24 sm:h-28 sm:w-28 ${
            isFlying && logoBox ? "visible" : "contents"
          }`}
        >
          {!(isFlying && logoBox) && (
            <img
              ref={anchorLogoRef}
              src="/logo.jpg"
              alt="Kal Exam Hai logo"
              width={112}
              height={112}
              className={`splash-stamp-in h-24 w-24 sm:h-28 sm:w-28 ${LOGO_CLONE_CLASS}`}
            />
          )}
        </div>

        {/* Tagline uses mirrored rise-in / rise-out animation */}
        <div className={isFlying ? "splash-rise-out" : "splash-rise-in"}>
          <h2 className="mt-5 font-headline text-3xl font-bold tracking-tight text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
            Kal Exam Hai?
          </h2>
          <p className="mt-1 font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
            Let&apos;s lock in.
          </p>
        </div>
      </div>

      {/* Exact navbar-style logo flying straight into [data-navbar-logo] */}
      {isFlying && logoBox && (
        <img
          src="/logo.jpg"
          alt=""
          aria-hidden="true"
          width={Math.round(logoBox.width)}
          height={Math.round(logoBox.height)}
          style={{
            position: "fixed",
            left: `${logoBox.left}px`,
            top: `${logoBox.top}px`,
            width: `${logoBox.width}px`,
            height: `${logoBox.height}px`,
            transformOrigin: "top left",
            transform: flightTransform,
            transition: `transform ${FLIGHT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
            willChange: "transform",
          }}
          className={LOGO_CLONE_CLASS}
        />
      )}
    </div>
  );
}
