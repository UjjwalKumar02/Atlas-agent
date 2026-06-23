import { toolDefinitions } from "./toolDefinitions";
import type { LLMInput, LLMOutput } from "../../types/llm.types";
import { GEMINI_MODEL } from "./client";

export async function generateResponse({
  client,
  messages,
}: LLMInput): Promise<LLMOutput> {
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
      tools: [
        {
          functionDeclarations: toolDefinitions,
        },
      ],
    },
  });

  if (response.functionCalls) {
    return {
      type: "tool_call",
      toolCalls: response.functionCalls,
    };
  } else if (!response.functionCalls) {
    return {
      type: "text",
      text: response.text ?? "Error in parsing llm response",
    };
  } else {
    return {
      type: "error",
      text: "Error generating llm response",
    };
  }
}
