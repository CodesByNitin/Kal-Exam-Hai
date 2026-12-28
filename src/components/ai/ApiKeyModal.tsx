"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  ShieldAlert,
  Trash2,
  X,
} from "lucide-react";
import { useAi } from "@/components/ai/AiContext";
import { GEMINI_MODELS, type GeminiModelId } from "@/lib/storage";
import { testGeminiApiKey } from "@/lib/gemini";

export default function ApiKeyModal() {
  const {
    apiKey,
    remembered,
    model,
    isKeyModalOpen,
    closeKeyModal,
    setApiKeyValue,
    removeApiKey,
    setModelValue,
  } = useAi();

  const [draftKey, setDraftKey] = useState("");
  const [draftRemember, setDraftRemember] = useState(false);
  const [draftModel, setDraftModel] = useState<GeminiModelId>(model);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "error"; text: string } | null>(
    null
  );

  useEffect(() => {
    if (isKeyModalOpen) {
      setDraftKey(apiKey);
      setDraftRemember(remembered);
      setDraftModel(model);
      setStatus(null);
    }
  }, [isKeyModalOpen, apiKey, remembered, model]);

  if (!isKeyModalOpen) return null;

  async function handleTest() {
    if (!draftKey.trim()) {
      setStatus({ type: "error", text: "Paste your Gemini API key first." });
      return;
    }
    setTesting(true);
    setStatus(null);
    const result = await testGeminiApiKey(draftKey, draftModel);
    setTesting(false);
    setStatus({ type: result.ok ? "ok" : "error", text: result.message });
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!draftKey.trim()) {
      setStatus({ type: "error", text: "Please enter a valid Gemini API key." });
      return;
    }
    setApiKeyValue(draftKey, draftRemember);
    setModelValue(draftModel);
    closeKeyModal();
  }

  function handleDelete() {
    removeApiKey();
    setDraftKey("");
    setStatus({ type: "ok", text: "API key deleted from this browser." });
  }

  return (
    <div
      className="ink-scrim fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-key-modal-title"
    >
      <div className="ink-card-md w-full max-w-lg p-6">
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-subtle-border pb-3 dark:border-dark-outline-variant">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded border-2 border-ink-border bg-light-surface-variant text-light-primary dark:border-dark-outline dark:bg-dark-surface-variant dark:text-dark-primary">
              <KeyRound className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="api-key-modal-title"
                className="font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface"
              >
                Gemini API Settings
              </h2>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Bring Your Own Key (BYOK) — stored only in your browser.
              </p>
            </div>
          </div>
          <button
            onClick={closeKeyModal}
            className="rounded border border-subtle-border p-1.5 text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:text-dark-on-surface"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="modal-gemini-key"
                className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Gemini API Key
              </label>
              <Link
                href="/guide/api-key"
                onClick={closeKeyModal}
                className="text-xs font-semibold text-light-primary hover:underline dark:text-dark-primary"
              >
                60s free key guide →
              </Link>
            </div>
            <div className="relative">
              <input
                id="modal-gemini-key"
                type={showKey ? "text" : "password"}
                value={draftKey}
                onChange={(e) => setDraftKey(e.target.value)}
                placeholder="Paste AIzaSy... key from Google AI Studio"
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded border-2 border-ink-border bg-light-surface-container-lowest py-2 pl-3 pr-10 font-mono text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant"
                aria-label={showKey ? "Hide API key" : "Show API key"}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
              Default Model
            </span>
            {GEMINI_MODELS.map((item) => {
              const selected = draftModel === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDraftModel(item.id)}
                  className={`w-full rounded border-2 p-2.5 text-left transition-colors ${
                    selected
                      ? "border-ink-border bg-light-surface-variant/60 dark:border-dark-primary dark:bg-dark-surface-variant/40"
                      : "border-subtle-border bg-light-surface-container-low hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {item.label}
                    </span>
                    <span className="rounded-sm bg-light-tertiary-container px-1.5 py-0.5 font-mono text-[10px] font-medium text-light-on-tertiary-container">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          <label className="flex cursor-pointer items-start gap-2 rounded border border-subtle-border bg-light-surface-container-low p-2.5 dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
            <input
              type="checkbox"
              checked={draftRemember}
              onChange={(e) => setDraftRemember(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-light-primary"
            />
            <span className="text-[11px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <strong className="text-light-on-surface dark:text-dark-on-surface">
                Remember on this device
              </strong>{" "}
              (stores in <code>localStorage</code>). Leave unchecked on lab PCs so the
              key wipes when you close the tab.
            </span>
          </label>

          <div className="flex items-start gap-2 rounded border border-subtle-border bg-light-surface-variant/40 p-2.5 text-[11px] text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-variant/30 dark:text-dark-on-surface-variant">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-light-primary dark:text-dark-primary" />
            <p>
              No backend server — your key goes straight from your browser to Google&apos;s
              Gemini API.
            </p>
          </div>

          {status && (
            <div
              className={`flex items-start gap-2 rounded border p-2.5 text-xs ${
                status.type === "ok"
                  ? "border-light-tertiary/40 bg-light-tertiary-container/15 text-light-tertiary dark:text-dark-tertiary"
                  : "border-light-error/40 bg-light-error-container text-light-on-error-container"
              }`}
            >
              {status.type === "ok" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTest}
                disabled={testing}
                className="ink-btn-secondary px-3 py-1.5 text-xs font-semibold"
              >
                {testing && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Test Key
              </button>
              {apiKey && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1 rounded border border-light-error/50 bg-light-error-container px-2.5 py-1.5 text-xs font-semibold text-light-on-error-container"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeKeyModal}
                className="px-3 py-1.5 text-xs font-semibold text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant"
              >
                Cancel
              </button>
              <button type="submit" className="ink-btn-primary px-4 py-1.5 text-xs font-semibold">
                Save Key
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
