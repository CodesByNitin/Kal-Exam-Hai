import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, KeyRound, ShieldCheck, Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Get a Free Gemini API Key — Kal Exam Hai",
  description:
    "60-second setup guide to connect your own Gemini API key safely inside your browser.",
};

const STEPS = [
  {
    step: "1",
    title: "Open Google AI Studio",
    desc: "Visit aistudio.google.com and sign in with your Google account.",
    cta: { label: "Open Google AI Studio", href: "https://aistudio.google.com/apikey" },
  },
  {
    step: "2",
    title: "Click 'Create API key'",
    desc: "Generate a free-tier key and copy it (never share screenshots of your key in WhatsApp groups).",
  },
  {
    step: "3",
    title: "Paste it inside Gemini Study Tutor",
    desc: "Paste it right into the top box of the docked right-hand Gemini Study Tutor panel and hit Save Key.",
  },
  {
    step: "4",
    title: "Switch models anytime",
    desc: "Use Gemini Helium for full 15-mark answers & Mermaid diagrams, or Gemini 3.5 Flash-Lite for fast Q1 rapid-fire notes.",
  },
];

export default function ApiKeyGuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="inline-flex items-center gap-1.5 rounded-sm border border-ink-border bg-light-surface-variant px-2.5 py-1 font-mono text-xs font-medium text-light-primary dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-primary">
        <KeyRound className="h-3.5 w-3.5" />
        60-Second BYOK Guide
      </span>

      <h1 className="mt-4 font-headline text-3xl font-bold text-light-on-surface sm:text-4xl dark:text-dark-on-surface">
        How to add your free Gemini API key
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Kal Exam Hai has no login and no backend server. Your API key goes straight from
        your browser to Google&apos;s Gemini API using your own free-tier quota.
      </p>

      <div className="mt-6 space-y-3">
        {STEPS.map((item) => (
          <div key={item.step} className="ink-card flex gap-4 p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border-2 border-ink-border bg-light-primary font-mono text-sm font-bold text-light-on-primary dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary">
              {item.step}
            </span>
            <div>
              <h2 className="font-headline text-base font-bold text-light-on-surface dark:text-dark-on-surface">
                {item.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-light-on-surface-variant sm:text-sm dark:text-dark-on-surface-variant">
                {item.desc}
              </p>
              {item.cta && (
                <a
                  href={item.cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-btn-secondary mt-3 px-3 py-1.5 text-xs font-semibold"
                >
                  {item.cta.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="ink-card bg-light-surface-container-low p-4 dark:bg-dark-surface-container-low">
          <div className="flex items-center gap-2 text-sm font-bold text-light-tertiary dark:text-dark-tertiary">
            <ShieldCheck className="h-4 w-4" />
            Private by design
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Keys default to <code>sessionStorage</code> (cleared when the tab closes).
            Enable &ldquo;Remember on this device&rdquo; only on your personal device.
          </p>
        </div>

        <div className="ink-card bg-light-surface-variant/30 p-4 dark:bg-dark-surface-variant/20">
          <div className="flex items-center gap-2 text-sm font-bold text-light-primary dark:text-dark-primary">
            <Trash2 className="h-4 w-4" />
            Using a college lab PC?
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Leave &ldquo;Remember on this device&rdquo; unchecked and click{" "}
            <strong>Clear Key</strong> before leaving.
          </p>
        </div>
      </div>

      <div className="mt-6">
        <Link href="/ai-tutor" className="ink-btn-primary px-5 py-2.5 text-sm font-semibold">
          Open AI Tutor <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
