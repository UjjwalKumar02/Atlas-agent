import { GoogleGenAI } from "@google/genai";

export function createGeminiClient({ apiKey }: { apiKey: string }) {
  return new GoogleGenAI({ apiKey });
}
