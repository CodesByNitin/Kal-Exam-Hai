"use client";

import React from "react";
import { useAi } from "@/components/ai/AiContext";
import GeminiChatPanel from "@/components/ai/GeminiChatPanel";

export default function GeminiDrawer() {
  const { isDrawerOpen, closeDrawer } = useAi();

  if (!isDrawerOpen) return null;

  return (
    <div className="ink-scrim fixed inset-0 z-50 flex justify-end backdrop-blur-[1px]">
      <div className="flex-1" onClick={closeDrawer} aria-hidden="true" />
      <aside
        className="flex h-full w-full max-w-[420px] flex-col border-l-2 border-ink-border bg-light-surface-container-low shadow-ink-lg dark:border-dark-outline dark:bg-dark-surface-container-low dark:shadow-ink-dark-md"
        aria-label="Gemini Study Tutor Drawer"
      >
        <GeminiChatPanel showCloseButton onClose={closeDrawer} />
      </aside>
    </div>
  );
}
