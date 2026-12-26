"use client";

import React from "react";
import { useAi } from "@/components/ai/AiContext";
import GeminiChatPanel from "@/components/ai/GeminiChatPanel";

export default function GeminiDrawer() {
  const { isDrawerOpen, closeDrawer } = useAi();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[1px]">
      <div className="flex-1" onClick={closeDrawer} aria-hidden="true" />
      <aside
        className="flex h-full w-full max-w-[420px] flex-col border-l-2 border-ink-border bg-light-surface-container-low shadow-2xl dark:border-dark-outline dark:bg-dark-surface-container-low"
        aria-label="Gemini Study Tutor Drawer"
      >
        <GeminiChatPanel showCloseButton onClose={closeDrawer} />
      </aside>
    </div>
  );
}
