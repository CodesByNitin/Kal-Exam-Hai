"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  FileText,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  Paperclip,
  RotateCcw,
  Send,
  Settings2,
  X,
} from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import QuickPrompts from "@/components/ai/QuickPrompts";
import { AI_SUBJECT_OPTIONS, useAi } from "@/components/ai/AiContext";
import {
  buildMduSystemInstruction,
  fileToAttachment,
  mapGeminiError,
  streamTutorReply,
  type ChatAttachment,
} from "@/lib/gemini";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  subjectCode?: string;
  attachmentName?: string;
  error?: boolean;
  tokens?: number;
}

export default function GeminiChatPanel({
  showCloseButton = false,
  onClose,
}: {
  showCloseButton?: boolean;
  onClose?: () => void;
}) {
  const {
    apiKey,
    remembered,
    model,
    subjectContext,
    unitContext,
    pendingPrompt,
    clearPendingPrompt,
    setApiKeyValue,
    removeApiKey,
    setSubjectContext,
    openKeyModal,
  } = useAi();

  const [draftKey, setDraftKey] = useState("");
  const [keyError, setKeyError] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [attachment, setAttachment] = useState<ChatAttachment | null>(null);
  const [fileError, setFileError] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastInteractionId, setLastInteractionId] = useState<string | undefined>(
    undefined
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (pendingPrompt) {
      setInput(pendingPrompt);
      clearPendingPrompt();
    }
  }, [pendingPrompt, clearPendingPrompt]);

  const activeCode = subjectContext.split(" ")[0] ?? "PEC-CSE-311-G";

  function handleSaveInlineKey(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = draftKey.trim();
    if (!cleaned) {
      setKeyError("Paste your Gemini API key from Google AI Studio before saving.");
      return;
    }
    setKeyError("");
    setApiKeyValue(cleaned, remembered);
    setDraftKey("");
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const prepared = await fileToAttachment(file);
      setAttachment(prepared);
    } catch (err) {
      setFileError(
        err instanceof Error
          ? err.message
          : "Could not read this file. Try a smaller PDF or image (PNG/JPG/WebP)."
      );
    } finally {
      e.target.value = "";
    }
  }

  function handleReset() {
    setMessages([]);
    setLastInteractionId(undefined);
    setAttachment(null);
    setFileError("");
  }

  async function sendMessage(overridePrompt?: string) {
    const promptText = (overridePrompt ?? input).trim();
    if (!promptText || loading) return;

    if (!apiKey) {
      openKeyModal();
      return;
    }

    const activeAttachment = attachment;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: promptText,
      attachmentName: activeAttachment?.name,
    };

    const assistantId = `a-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "", subjectCode: activeCode },
    ]);
    setInput("");
    setAttachment(null);
    setFileError("");
    setLoading(true);

    try {
      await streamTutorReply({
        apiKey,
        model,
        prompt: promptText,
        attachment: activeAttachment,
        systemInstruction: buildMduSystemInstruction(
          subjectContext,
          unitContext || undefined
        ),
        previousInteractionId: lastInteractionId,
        callbacks: {
          onChunk: (delta) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: m.content + delta } : m
              )
            );
          },
          onComplete: (interactionId, totalTokens) => {
            if (interactionId) setLastInteractionId(interactionId);
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, tokens: totalTokens } : m
              )
            );
          },
        },
      });
    } catch (err) {
      const friendly = mapGeminiError(err);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: friendly, error: true } : m
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-full flex-col bg-light-surface-container-low dark:bg-dark-surface-container-low">
      {/* Header matching Stitch sidebar */}
      <div className="flex items-center justify-between gap-2 border-b border-subtle-border bg-light-surface-container-lowest p-4 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
        <div className="flex items-center gap-2.5">
          <img
            src="/gemini-icon.jpg"
            alt="Gemini logo"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 rounded-lg border-2 border-ink-border bg-light-surface-container-lowest object-cover shadow-ink-sm dark:border-dark-outline dark:bg-light-surface-container-lowest"
          />
          <div>
            <h2 className="text-sm font-semibold leading-tight text-light-on-surface dark:text-dark-on-surface">
              Gemini Study Tutor
            </h2>
            <span
              className={`font-mono text-[11px] font-medium ${
                apiKey
                  ? "text-light-tertiary dark:text-dark-tertiary"
                  : "text-light-primary dark:text-dark-primary"
              }`}
            >
              {apiKey ? `Ready • ${model}` : "API Key Required"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openKeyModal}
            aria-label="Gemini settings"
            title="Model & privacy settings"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-subtle-border bg-light-surface-container-low text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
          >
            <Settings2 className="h-4 w-4" />
          </button>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset chat"
              title="New conversation"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-subtle-border bg-light-surface-container-low text-light-on-surface hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          {showCloseButton && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI panel"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-subtle-border bg-light-surface-container-lowest text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Inline API Key Bar matching Stitch */}
      <div className="border-b border-subtle-border bg-light-surface-container px-4 py-3 dark:border-dark-outline-variant dark:bg-dark-surface-container">
        <form onSubmit={handleSaveInlineKey} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="sidebar-api-key"
              className="flex items-center gap-1.5 text-xs font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              <KeyRound className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary" />
              <span>Gemini API Key</span>
            </label>
            {apiKey && (
              <button
                type="button"
                onClick={removeApiKey}
                className="text-[11px] font-semibold text-light-error hover:underline dark:text-dark-error"
              >
                Clear Key
              </button>
            )}
          </div>

          {!apiKey ? (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <input
                  id="sidebar-api-key"
                  type="password"
                  value={draftKey}
                  onChange={(e) => {
                    setDraftKey(e.target.value);
                    if (keyError) setKeyError("");
                  }}
                  placeholder="Paste AIzaSy... key"
                  autoComplete="off"
                  className="min-w-0 flex-1 rounded border border-ink-border bg-light-surface-container-lowest px-2.5 py-1.5 font-mono text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
                />
                <button
                  type="submit"
                  className="shrink-0 whitespace-nowrap rounded border border-ink-border bg-light-primary px-2.5 py-1.5 text-xs font-semibold text-light-on-primary transition-colors hover:bg-light-primary-container dark:border-dark-outline dark:bg-dark-primary dark:text-dark-on-primary"
                >
                  Save Key
                </button>
              </div>
              {keyError && (
                <p role="alert" className="text-[11px] font-medium text-light-error dark:text-dark-error">
                  {keyError}
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between rounded border border-light-tertiary/30 bg-light-surface-container-lowest px-2.5 py-1.5 dark:border-dark-tertiary/40 dark:bg-dark-surface-container-lowest">
              <span className="font-mono text-[11px] text-light-tertiary dark:text-dark-tertiary">
                Key connected ({remembered ? "this device" : "this tab"})
              </span>
              <button
                type="button"
                onClick={openKeyModal}
                className="text-[11px] font-semibold text-light-primary hover:underline dark:text-dark-primary"
              >
                Manage
              </button>
            </div>
          )}

          <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Stored only in your browser. Direct call to Gemini API.
          </span>
        </form>
      </div>

      {/* Subject Context Selector */}
      <div className="flex items-center gap-2 border-b border-subtle-border bg-light-surface-container-lowest px-4 py-2 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
        <span className="shrink-0 text-[11px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Context:
        </span>
        <select
          value={subjectContext}
          onChange={(e) => setSubjectContext(e.target.value)}
          aria-label="Select subject context for Gemini"
          className="w-full rounded border border-subtle-border bg-light-surface-container-low px-2 py-1 font-mono text-[11px] font-medium text-light-on-surface focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
        >
          {AI_SUBJECT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Chat Messages Area */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {messages.length === 0 && (
          <>
            <div className="max-w-[88%] self-end rounded-md border border-ink-border bg-light-surface-container-lowest px-3.5 py-2.5 dark:border-dark-outline dark:bg-dark-surface-container-lowest">
              <p className="text-xs leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                Write a 15-mark MDU answer for Waterfall vs Spiral model with diagram.
              </p>
            </div>

            <div className="max-w-[94%] self-start rounded-md border border-subtle-border bg-light-surface-container-lowest p-3.5 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
              <div className="mb-1 font-mono text-[11px] font-medium text-light-tertiary dark:text-dark-tertiary">
                Gemini • {activeCode} (Preview)
              </div>
              <p className="text-xs leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                <strong>1. Definition:</strong> Waterfall follows linear sequential
                phases, while Spiral adds iterative risk analysis across four quadrants
                per cycle.
              </p>
              <div className="my-2 rounded-sm bg-light-surface-container-low px-2.5 py-2 font-mono text-[11px] text-light-on-surface dark:bg-dark-surface-container-low dark:text-dark-on-surface">
                COCOMO: Effort = a × (KLOC)^b
              </div>
              <p className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Add your free API key above, pick a subject context, or attach a PYQ
                PDF/photo to generate real answers.
              </p>
            </div>
          </>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={
              msg.role === "user"
                ? "max-w-[88%] self-end rounded-md border border-ink-border bg-light-surface-container-lowest px-3.5 py-2.5 text-xs text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface"
                : msg.error
                ? "max-w-[94%] self-start rounded-md border border-light-error/40 bg-light-error-container p-3 text-xs text-light-on-error-container dark:border-dark-error/40 dark:bg-dark-error-container dark:text-dark-on-error-container"
                : "max-w-[94%] self-start rounded-md border border-subtle-border bg-light-surface-container-lowest p-3.5 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest"
            }
          >
            {msg.attachmentName && (
              <div className="mb-1.5 inline-flex items-center gap-1 rounded bg-light-surface-container-low px-2 py-0.5 font-mono text-[10px] text-light-on-surface-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant">
                <Paperclip className="h-3 w-3" />
                {msg.attachmentName}
              </div>
            )}

            {msg.role === "user" ? (
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
            ) : msg.error ? (
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{msg.content}</span>
              </div>
            ) : (
              <>
                <div className="mb-1.5 font-mono text-[11px] font-medium text-light-tertiary dark:text-dark-tertiary">
                  Gemini • {msg.subjectCode || activeCode}
                </div>
                {msg.content ? (
                  <MarkdownRenderer content={msg.content} />
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-light-tertiary dark:text-dark-tertiary" />
                    Writing MDU exam answer...
                  </span>
                )}
                {msg.tokens !== undefined && (
                  <p className="mt-2 border-t border-subtle-border pt-1 font-mono text-[10px] text-light-on-surface-variant dark:border-dark-outline-variant dark:text-dark-on-surface-variant">
                    {msg.tokens.toLocaleString()} tokens
                  </p>
                )}
              </>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick Prompts & Input */}
      <div className="flex flex-col gap-2 border-t border-subtle-border bg-light-surface-container-lowest p-3.5 dark:border-dark-outline-variant dark:bg-dark-surface-container-lowest">
        <QuickPrompts
          subjectContext={subjectContext}
          onSelect={(prompt) => sendMessage(prompt)}
        />

        {fileError && (
          <div className="flex items-center justify-between gap-2 rounded border border-light-error/40 bg-light-error-container px-2.5 py-1.5 text-[11px] text-light-on-error-container">
            <span>{fileError}</span>
            <button onClick={() => setFileError("")} aria-label="Dismiss error">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {attachment && (
          <div className="flex items-center justify-between gap-2 rounded border border-subtle-border bg-light-surface-container-low px-2.5 py-1.5 text-[11px] text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface">
            <div className="flex min-w-0 items-center gap-1.5">
              {attachment.kind === "image" ? (
                <ImageIcon className="h-3.5 w-3.5 shrink-0 text-light-tertiary dark:text-dark-tertiary" />
              ) : (
                <FileText className="h-3.5 w-3.5 shrink-0 text-light-tertiary dark:text-dark-tertiary" />
              )}
              <span className="truncate font-medium">{attachment.name}</span>
            </div>
            <button
              onClick={() => setAttachment(null)}
              aria-label="Remove attachment"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-1.5"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf,image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={handleFileSelect}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Attach PYQ PDF or photo (≤ 8 MB)"
            aria-label="Attach PDF or image"
            className="inline-flex h-10 w-9 shrink-0 items-center justify-center rounded border-2 border-ink-border bg-light-surface-container-low text-light-on-surface transition-colors hover:bg-light-surface-container dark:border-dark-outline dark:bg-dark-surface-container-low dark:text-dark-on-surface"
          >
            <Paperclip className="h-4 w-4" />
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask any 5th Sem doubt or 15-mark Q..."
            className="min-w-0 flex-1 rounded border-2 border-ink-border bg-light-surface-container-lowest px-3 py-2 text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/35 dark:border-dark-outline dark:bg-dark-surface-container-lowest dark:text-dark-on-surface dark:focus-visible:ring-dark-primary/35"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message to Gemini"
            className="ink-btn-tertiary h-10 w-10 shrink-0"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
