import type { GoogleGenAI } from "@google/genai";
import type { Message } from "./message.types";

export interface LLMInput {
  client: GoogleGenAI;
  messages: Message[];
}

export type LLMOutput = TextBlock | ToolCallBlock | ErrorBlock;

export type TextBlock = {
  type: "text";
  text: string;
};

export type ToolCallBlock = {
  type: "tool_call";
  toolCalls: Array<any>;
};

export type ErrorBlock = {
  type: "error";
  text: string;
};
