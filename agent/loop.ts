import chalk from "chalk";
import { generateResponse } from "../ai/gemini/generateResponse";
import { executeTool } from "./executeTool";
import type { LLMInput } from "../types/llm.types";
import { toolIcons } from "../utils/toolIcons";
import { LOOP_MAX_ITERATIONS } from "../config/config.index";

export async function runAgent({ client, messages }: LLMInput) {
  for (let iteration = 0; iteration < LOOP_MAX_ITERATIONS; iteration++) {
    console.log(chalk.greenBright(`\nIteration: ${iteration}`));

    // Generate LLM response
    const response = await generateResponse({ client, messages });

    messages.push({
      role: "model",
      content: JSON.stringify(response),
    });

    // Make function calls if needed
    if (response.type === "tool_call" && response.toolCalls.length > 0) {
      for (let call of response.toolCalls) {
        // Execute each function call
        console.log(
          chalk.blueBright(
            `\nTool call: ${toolIcons[call.name as keyof typeof toolIcons]} ${call.name}`,
          ),
        );
        console.log(`\nArguments: ${JSON.stringify(call.args)}`);

        let toolResult = await executeTool(call);

        messages.push({
          role: "user",
          content: JSON.stringify(toolResult),
        });

        // Context trimming
        messages = messages.slice(-20);
      }

      continue;
    }

    return response.type !== "tool_call"
      ? response.text
      : "Issue: Tool call is remaining";
  }

  throw new Error("Max iterations reached");
}
