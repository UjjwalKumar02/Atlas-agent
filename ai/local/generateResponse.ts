import type OpenAI from "openai";
import type { Message } from "../../types/message.types";
import type { LLMOutput } from "../../types/llm.types";
import type { ChatCompletionMessageParam } from "openai/resources";
import { toolDefinitions } from "./toolDefinitions";
import { SYSTEM_PROMPT } from "../../agent/systemPrompt";
import { LOCAL_MODEL } from "../../config/config.index";

export async function generateResponseFromLocal({
  client,
  messages,
}: {
  client: OpenAI;
  messages: Message[];
}): Promise<LLMOutput> {
  // Map messages to a better format for llm to understand
  const contents = messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  const response = await client.chat.completions.create({
    model: LOCAL_MODEL,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...(contents as unknown as ChatCompletionMessageParam[]),
    ],
    tools: toolDefinitions,
  });

  if (
    response.choices[0]?.message.tool_calls &&
    response.choices[0]?.message.tool_calls.length > 0
  ) {
    return {
      type: "tool_call",
      toolCalls: response.choices[0]?.message.tool_calls.map((t) => {
        if (t.type === "function") {
          let parsedArgs = {};

          try {
            parsedArgs = JSON.parse(t.function.arguments);
          } catch {
            parsedArgs = {};
            console.log(
              "Failed JSON parsing in Local llm response generation.",
            );
          }
          return {
            id: t.id,
            name: t.function.name,
            args: parsedArgs,
          };
        } else return {};
      }),
    };
  }

  return {
    type: "text",
    text: response.choices[0]?.message.content ?? "",
  };
}
