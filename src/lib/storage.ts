const KEYS = {
  apiKeySession: "keh_gemini_key_session",
  apiKeyLocal: "keh_gemini_key_local",
  model: "keh_gemini_model",
  completedPrefix: "keh_completed_topics_",
  chatHistory: "keh_ai_chat_history_v1",
} as const;

export type GeminiModelId =
  | "gemini-helium"
  | "gemini-3.5-flash-lite"
  | "gemini-3.1-flash-lite";

export const DEFAULT_GEMINI_MODEL: GeminiModelId = "gemini-helium";

export const GEMINI_MODELS: {
  id: GeminiModelId;
  label: string;
  badge: string;
  description: string;
}[] = [
  {
    id: "gemini-helium",
    label: "Gemini Helium",
    badge: "Recommended",
    description: "Balanced speed & strong MDU 15-mark explanations, diagrams, and numericals.",
  },
  {
    id: "gemini-3.5-flash-lite",
    label: "Gemini 3.5 Flash-Lite",
    badge: "Fast",
    description: "Snappy & light on free-tier quota — great for Q1 rapid-fire revisions.",
  },
  {
    id: "gemini-3.1-flash-lite",
    label: "Gemini 3.1 Flash-Lite",
    badge: "Ultra-Lite",
    description: "Fastest lightweight option for quick definitions and quizzes.",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export interface StoredApiKey {
  key: string;
  remembered: boolean;
}

export function loadApiKey(): StoredApiKey {
  if (!isBrowser()) return { key: "", remembered: false };
  try {
    const localKey = window.localStorage.getItem(KEYS.apiKeyLocal);
    if (localKey) return { key: localKey, remembered: true };
    const sessionKey = window.sessionStorage.getItem(KEYS.apiKeySession);
    if (sessionKey) return { key: sessionKey, remembered: false };
  } catch {
    // Ignore storage access errors in private browsing modes.
  }
  return { key: "", remembered: false };
}

export function saveApiKey(key: string, remember: boolean): void {
  if (!isBrowser()) return;
  const trimmed = key.trim();
  try {
    if (remember) {
      window.localStorage.setItem(KEYS.apiKeyLocal, trimmed);
      window.sessionStorage.removeItem(KEYS.apiKeySession);
    } else {
      window.sessionStorage.setItem(KEYS.apiKeySession, trimmed);
      window.localStorage.removeItem(KEYS.apiKeyLocal);
    }
  } catch {
    // Ignore storage quota / privacy mode errors.
  }
}

export function clearApiKey(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(KEYS.apiKeyLocal);
    window.sessionStorage.removeItem(KEYS.apiKeySession);
  } catch {
    // Ignore.
  }
}

export function loadModel(): GeminiModelId {
  if (!isBrowser()) return DEFAULT_GEMINI_MODEL;
  try {
    const saved = window.localStorage.getItem(KEYS.model) as GeminiModelId | null;
    if (saved && GEMINI_MODELS.some((m) => m.id === saved)) return saved;
  } catch {
    // Ignore.
  }
  return DEFAULT_GEMINI_MODEL;
}

export function saveModel(model: GeminiModelId): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(KEYS.model, model);
  } catch {
    // Ignore.
  }
}

export function loadCompletedTopics(subjectSlug: string): string[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(`${KEYS.completedPrefix}${subjectSlug}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveCompletedTopics(subjectSlug: string, topicIds: string[]): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(
      `${KEYS.completedPrefix}${subjectSlug}`,
      JSON.stringify(topicIds)
    );
  } catch {
    // Ignore.
  }
}
