import { toolDefinitions } from "./toolDefinitions";
import type { LLMOutput } from "../../types/llm.types";
import { SYSTEM_PROMPT } from "../../agent/systemPrompt";
import type { GoogleGenAI } from "@google/genai";
import type { Message } from "../../types/message.types";
import { GEMINI_MODEL } from "../../config/config.index";

export async function generateResponseFromGemini({
  client,
  messages,
}: {
  client: GoogleGenAI;
  messages: Message[];
}): Promise<LLMOutput> {
  // Map messages to a better format for llm to understand
  const contents = messages.map((msg) => ({
    role: msg.role,
    parts: [
      {
        text: msg.content,
      },
    ],
  }));

  const response = await client.models.generateContent({
    model: GEMINI_MODEL,
    contents,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      tools: [
        {
          functionDeclarations: toolDefinitions,
        },
      ],
    },
  });

  if (response.functionCalls && response.functionCalls.length > 0) {
    return {
      type: "tool_call",
      toolCalls: response.functionCalls,
    };
  }

  return {
    type: "text",
    text: response.text ?? "",
  };
}
