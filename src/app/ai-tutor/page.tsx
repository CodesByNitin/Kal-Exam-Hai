import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GeminiChatPanel from "@/components/ai/GeminiChatPanel";

export const metadata: Metadata = {
  title: "Gemini Study Tutor — Kal Exam Hai",
  description:
    "Full-screen Bring Your Own Key (BYOK) Gemini tutor aligned to MDU B.Tech CSE 5th Sem G-Scheme exam patterns.",
};

export default function AiTutorPage() {
  return (
    <div className="mx-auto flex h-[calc(100vh-58px)] max-w-4xl flex-col px-0 py-0 sm:px-6 sm:py-6">
      <div className="mb-2 hidden items-center justify-between sm:flex">
        <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Full-Screen BYOK Tutor • PDF &amp; Photo Uploads Supported
        </span>
        <Link
          href="/subjects/software-engineering"
          className="inline-flex items-center gap-1 text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to SE Vault
        </Link>
      </div>
      <div className="ink-card-md min-h-0 flex-1 overflow-hidden">
        <GeminiChatPanel />
      </div>
    </div>
  );
}
