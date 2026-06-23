import type { GoogleGenAI } from "@google/genai";
import type { Message } from "./message.types";
import type OpenAI from "openai";

export interface AgentInput {
  llmChoice: LocalLLM | GeminiLLM;
  messages: Message[];
}

export type LocalLLM = {
  type: "Local";
  client: OpenAI;
};

export type GeminiLLM = {
  type: "Gemini";
  client: GoogleGenAI;
};

export type LLMOutput = TextBlock | ToolCallBlock;

export type TextBlock = {
  type: "text";
  text: string;
};

export type ToolCallBlock = {
  type: "tool_call";
  toolCalls: Array<any>;
};
