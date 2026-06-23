import { GoogleGenAI } from "@google/genai";

export function createGeminiClient({ apiKey }: { apiKey: string }) {
  return new GoogleGenAI({ apiKey });
}

export const GEMINI_MODEL = "gemini-2.5-flash";
