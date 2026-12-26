"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  clearApiKey,
  DEFAULT_GEMINI_MODEL,
  loadApiKey,
  loadModel,
  saveApiKey,
  saveModel,
  type GeminiModelId,
} from "@/lib/storage";

export const AI_SUBJECT_OPTIONS = [
  { value: "PEC-CSE-311-G Software Engineering", label: "PEC-CSE-311-G • SE" },
  { value: "ESC-CSE-301-G Microprocessor", label: "ESC-CSE-301-G • MP" },
  { value: "PCC-CSE-305-G Formal Languages & Automata", label: "PCC-CSE-305-G • FLA" },
  { value: "PCC-CSE-303-G Computer Networks", label: "PCC-CSE-303-G • CN" },
  { value: "PCC-CSE-307-G Design & Analysis of Algorithms", label: "PCC-CSE-307-G • DAA" },
  { value: "PCC-CSE-309-G Programming in Java", label: "PCC-CSE-309-G • Java" },
] as const;

interface OpenDrawerOptions {
  prompt?: string;
  unitContext?: string;
  subjectContext?: string;
  openSidebar?: boolean;
}

interface AiContextValue {
  apiKey: string;
  remembered: boolean;
  model: GeminiModelId;
  isDrawerOpen: boolean;
  isKeyModalOpen: boolean;
  pendingPrompt: string;
  subjectContext: string;
  unitContext: string;
  setApiKeyValue: (key: string, remember: boolean) => void;
  removeApiKey: () => void;
  setModelValue: (model: GeminiModelId) => void;
  setSubjectContext: (value: string) => void;
  setUnitContext: (value: string) => void;
  openDrawer: (options?: OpenDrawerOptions) => void;
  closeDrawer: () => void;
  openKeyModal: () => void;
  closeKeyModal: () => void;
  clearPendingPrompt: () => void;
}

const AiContext = createContext<AiContextValue | null>(null);

export function AiProvider({ children }: { children: React.ReactNode }) {
  const [apiKey, setApiKey] = useState("");
  const [remembered, setRemembered] = useState(false);
  const [model, setModel] = useState<GeminiModelId>(DEFAULT_GEMINI_MODEL);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState("");
  const [subjectContext, setSubjectContext] = useState<string>(
    AI_SUBJECT_OPTIONS[0].value
  );
  const [unitContext, setUnitContext] = useState("");

  useEffect(() => {
    const stored = loadApiKey();
    setApiKey(stored.key);
    setRemembered(stored.remembered);
    setModel(loadModel());
  }, []);

  const setApiKeyValue = useCallback((key: string, remember: boolean) => {
    const clean = key.trim();
    saveApiKey(clean, remember);
    setApiKey(clean);
    setRemembered(remember);
  }, []);

  const removeApiKey = useCallback(() => {
    clearApiKey();
    setApiKey("");
    setRemembered(false);
  }, []);

  const setModelValue = useCallback((nextModel: GeminiModelId) => {
    saveModel(nextModel);
    setModel(nextModel);
  }, []);

  const openDrawer = useCallback((options?: OpenDrawerOptions) => {
    if (options?.subjectContext) {
      setSubjectContext(options.subjectContext);
    }
    if (options?.unitContext !== undefined) {
      setUnitContext(options.unitContext);
    }
    if (options?.prompt) {
      setPendingPrompt(options.prompt);
    }
    if (options?.openSidebar !== false) {
      setIsDrawerOpen(true);
    }
  }, []);

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const openKeyModal = useCallback(() => setIsKeyModalOpen(true), []);
  const closeKeyModal = useCallback(() => setIsKeyModalOpen(false), []);
  const clearPendingPrompt = useCallback(() => setPendingPrompt(""), []);

  return (
    <AiContext.Provider
      value={{
        apiKey,
        remembered,
        model,
        isDrawerOpen,
        isKeyModalOpen,
        pendingPrompt,
        subjectContext,
        unitContext,
        setApiKeyValue,
        removeApiKey,
        setModelValue,
        setSubjectContext,
        setUnitContext,
        openDrawer,
        closeDrawer,
        openKeyModal,
        closeKeyModal,
        clearPendingPrompt,
      }}
    >
      {children}
    </AiContext.Provider>
  );
}

export function useAi() {
  const ctx = useContext(AiContext);
  if (!ctx) throw new Error("useAi must be used inside AiProvider");
  return ctx;
}
