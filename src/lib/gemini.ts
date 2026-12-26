import { GoogleGenAI } from "@google/genai";
import type { GeminiModelId } from "@/lib/storage";

export interface ChatAttachment {
  name: string;
  mimeType: string;
  base64Data: string;
  kind: "image" | "document";
  sizeBytes: number;
}

export interface StreamCallbacks {
  onChunk: (deltaText: string) => void;
  onComplete: (interactionId?: string, totalTokens?: number) => void;
}

export function buildMduSystemInstruction(
  subjectContext = "PEC-CSE-311-G Software Engineering",
  unitContext?: string
): string {
  const unitLine = unitContext
    ? `Current focus unit/topic: ${unitContext}. Prioritize this area.`
    : "Align strictly to the official MDU G-Scheme 4-unit syllabus for this subject.";

  return [
    `You are "Kal Exam Hai Gemini Tutor", a crisp, calm exam-night tutor for MDU Rohtak & affiliated college B.Tech CSE 5th Semester students.`,
    `Active Subject Context: ${subjectContext}.`,
    unitLine,
    `Follow MDU G-Scheme exam format strictly:`,
    `- Exam blueprint: 9 questions total (75 Theory + 25 Internal, 3 Hours). Q1 is compulsory (6 short parts × 2.5 marks = 15 marks across all units). Two long questions per unit from Units I–IV (15 marks each). Attempt 5 questions total.`,
    `- For 15-mark / long questions: give a crisp Definition, structured Headings, bullet points, Comparison Table or Mermaid diagram (\`\`\`mermaid block when helpful), and a 2-line Conclusion.`,
    `- For Q1 short questions (2.5 marks): give sharp 40–60 word exam-ready answers with bold keywords.`,
    `- For numericals (COCOMO, Function Points, Cyclomatic Complexity, Subnetting, DP tables, 8085/8086, Pumping Lemma): show Formula / Recurrence -> Given -> Step-by-step Solution -> Final Answer.`,
    `- Keep tone encouraging, practical, and zero-fluff — the student is revising the night before the exam.`,
  ].join("\n");
}

export function mapGeminiError(error: unknown): string {
  const message =
    error instanceof Error ? error.message : String(error ?? "Unknown error");
  const lower = message.toLowerCase();

  if (
    lower.includes("api_key_invalid") ||
    lower.includes("invalid api key") ||
    lower.includes("401") ||
    lower.includes("permission_denied") ||
    lower.includes("403")
  ) {
    return "Your Gemini API key appears invalid or lacks access. Double-check it in Google AI Studio and try again.";
  }

  if (
    lower.includes("429") ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota") ||
    lower.includes("rate limit")
  ) {
    return "Rate limit or free-tier quota hit. Wait 20–30 seconds or switch to Gemini 3.5 Flash-Lite.";
  }

  if (
    lower.includes("failed to fetch") ||
    lower.includes("networkerror") ||
    lower.includes("network")
  ) {
    return "Could not reach the Gemini API. Check your internet connection, VPN, or ad-blocker settings.";
  }

  if (lower.includes("not found") || lower.includes("404")) {
    return "The selected model is currently unavailable for this API key. Try switching to another model in the settings modal.";
  }

  return `Gemini request failed: ${message}`;
}

export async function testGeminiApiKey(
  apiKey: string,
  model: GeminiModelId
): Promise<{ ok: boolean; message: string }> {
  try {
    const ai = new GoogleGenAI({ apiKey: apiKey.trim() });
    const interaction = await ai.interactions.create({
      model,
      input: "Reply with the single word: READY",
      store: false,
    });
    const text = interaction.output_text?.trim();
    return {
      ok: true,
      message: text ? `Key verified with ${model}.` : `Connected to ${model}.`,
    };
  } catch (err) {
    return {
      ok: false,
      message: mapGeminiError(err),
    };
  }
}

export async function streamTutorReply(params: {
  apiKey: string;
  model: GeminiModelId;
  prompt: string;
  attachment?: ChatAttachment | null;
  systemInstruction: string;
  previousInteractionId?: string;
  callbacks: StreamCallbacks;
}): Promise<void> {
  const {
    apiKey,
    model,
    prompt,
    attachment,
    systemInstruction,
    previousInteractionId,
    callbacks,
  } = params;

  const ai = new GoogleGenAI({ apiKey: apiKey.trim() });

  const input = attachment
    ? [
        { type: "text" as const, text: prompt },
        attachment.kind === "image"
          ? {
              type: "image" as const,
              data: attachment.base64Data,
              mime_type: attachment.mimeType,
            }
          : {
              type: "document" as const,
              data: attachment.base64Data,
              mime_type: attachment.mimeType,
            },
      ]
    : prompt;

  const stream = await ai.interactions.create({
    model,
    input,
    system_instruction: systemInstruction,
    stream: true,
    store: true,
    ...(previousInteractionId
      ? { previous_interaction_id: previousInteractionId }
      : {}),
  });

  let finalId: string | undefined;
  let totalTokens: number | undefined;

  for await (const event of stream) {
    if (event.event_type === "interaction.created") {
      finalId = event.interaction?.id ?? finalId;
    } else if (event.event_type === "step.delta") {
      if (event.delta?.type === "text" && event.delta.text) {
        callbacks.onChunk(event.delta.text);
      }
    } else if (event.event_type === "interaction.completed") {
      finalId = event.interaction?.id ?? finalId;
      totalTokens = event.interaction?.usage?.total_tokens;
    }
  }

  callbacks.onComplete(finalId, totalTokens);
}

export async function fileToAttachment(file: File): Promise<ChatAttachment> {
  const maxBytes = 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error("File is larger than 8 MB. Please compress or upload a smaller scan/PDF.");
  }

  const mimeType = file.type || "application/pdf";
  const isImage = mimeType.startsWith("image/");
  const isPdf = mimeType === "application/pdf";

  if (!isImage && !isPdf) {
    throw new Error("Please upload a PDF or an image (PNG, JPG, WebP) of your notes/question paper.");
  }

  const base64Data = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });

  return {
    name: file.name,
    mimeType,
    base64Data,
    kind: isImage ? "image" : "document",
    sizeBytes: file.size,
  };
}
