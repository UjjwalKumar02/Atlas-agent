import chalk from "chalk";
import { generateResponseFromGemini } from "../ai/gemini/generateResponse";
import { executeTool } from "./executeTool";
import type { AgentInput } from "../types/llm.types";
import { toolIcons } from "../utils/toolIcons";
import { LOOP_MAX_ITERATIONS } from "../config/config.index";
import { generateResponseFromLocal } from "../ai/local/generateResponse";

export async function runAgent({ llmChoice, messages }: AgentInput) {
  for (let iteration = 0; iteration < LOOP_MAX_ITERATIONS; iteration++) {
    // Iteration logs
    console.log(chalk.greenBright(`\nIteration: ${iteration}`));

    // Generate LLM response
    let response: any;

    if (llmChoice.type === "Gemini") {
      response = await generateResponseFromGemini({
        client: llmChoice.client,
        messages,
      });
    } else if (llmChoice.type === "Local") {
      response = await generateResponseFromLocal({
        client: llmChoice.client,
        messages,
      });
    }

    // Adding model response to the context
    if (response.type === "tool_call") {
      messages.push({
        role: "model",
        content: `Tool calls required ${response.toolCalls.map((t: any) => t.name).join(", ")}`,
        toolCalls: response.toolCalls,
      });
    } else {
      messages.push({
        role: "model",
        content: response.text,
      });
    }

    // If tool calls needed
    if (response.type === "tool_call" && response.toolCalls.length > 0) {
      for (let call of response.toolCalls) {
        // Logs
        console.log(
          chalk.blueBright(
            `\nTool call: ${toolIcons[call.name as keyof typeof toolIcons]} ${call.name}`,
          ),
        );
        console.log(`\nArguments: ${JSON.stringify(call.args)}`);

        // Execute each function call
        try {
          const toolResult = await executeTool(call);

          messages.push({
            role: "user",
            content: toolResult.content,
          });
        } catch (err) {
          messages.push({
            role: "user",
            content: `Tool Error: ${String(err)}`,
          });
        }

        // Context trimming
        if (messages.length > 20) {
          messages.splice(0, messages.length - 20);
        }
      }

      continue;
    }

    return response.type === "text" ? response.text : "Issue in Last response";
  }

  throw new Error("Max iterations reached");
}
