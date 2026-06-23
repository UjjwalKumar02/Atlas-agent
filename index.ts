import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { createGeminiClient } from "./ai/gemini/client";
import { runAgent } from "./agent/loop";
import chalk from "chalk";
import ora from "ora";
import type { Message } from "./types/message.types";
import { createLocalClient } from "./ai/local/client";

async function main() {
  const rl = readline.createInterface({
    input: stdin,
    output: stdout,
  });

  // Context for a single agent loop
  const messages: Message[] = [];

  // CLI startup
  console.log(
    chalk.redBright(`
╔══════════════════════════════════════════════╗
║                                              ║
║                 Atlas Agent                  ║
║                                              ║
╚══════════════════════════════════════════════╝
`),
  );

  // LLM choices
  const llmChoiceMap = new Map([
    ["1", "Gemini"],
    ["2", "Local"],
  ]);

  const userInputForLLMChoice = await rl.question(`Select LLM:
1. Gemini
2. Local
Enter 1 or 2 : `);

  const llmChoice = llmChoiceMap.get(userInputForLLMChoice);

  if (llmChoice !== "Gemini" && llmChoice !== "Local") {
    console.log("Invalid option, Please enter 1 or 2.");
    rl.close();
    return;
  }

  let apiKey: any;
  let client: any;

  if (llmChoice === "Gemini") {
    apiKey = await rl.question("\nEnter Gemini API Key: ");
    client = createGeminiClient({ apiKey });
  } else if (llmChoice === "Local") {
    apiKey = await rl.question("\nEnter Local API Key: ");
    client = createLocalClient({ apiKey });
  }

  while (true) {
    console.log(chalk.blueBright("\nCurrent Workspace: ", process.cwd()));

    const prompt = await rl.question("\n> ");
    if (prompt.toLowerCase() === "exit") {
      break;
    }
    messages.push({
      role: "user",
      content: prompt,
    });

    // Spinner
    const spinner = ora("\nThinking...").start();
    setTimeout(() => {
      spinner.color = "red";
    }, 1000);

    // Run agent
    try {
      const response = await runAgent({
        llmChoice: { type: llmChoice, client },
        messages: messages,
      });

      spinner.succeed("Done");

      // Final response
      console.log(chalk.blueBright("\nAgent:"));
      console.log(response);
    } catch (error) {
      spinner.fail("Failed");
      throw error;
    }

    console.log(chalk.blueBright("\nContext: "));
    console.log(messages);
  }

  rl.close();
}

main();
