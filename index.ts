import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { createGeminiClient } from "./ai/gemini/client";
import { runAgent } from "./agent/loop";
import chalk from "chalk";
import ora from "ora";
import { SYSTEM_PROMPT } from "./agent/systemPrompt";
import type { Message } from "./types/message.types";

async function main() {
  const rl = readline.createInterface({
    input: stdin,
    output: stdout,
  });

  // Context for a single loop
  const messages: Message[] = [];
  messages.push({
    role: "user",
    content: SYSTEM_PROMPT,
  });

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

  const llmChoice = await rl.question(`Select LLM:
1. Gemini
2. Local

Enter 1 or 2 : `);

  if (llmChoice !== "1" && llmChoice !== "2") {
    console.log("Invalid option, Please enter 1 or 2.");
    rl.close();
    return;
  }

  if (llmChoice === "2") {
    console.log("Local option is coming soon.");
    rl.close();
    return;
  }

  const apiKey = await rl.question("\nEnter Gemini API Key: ");
  const client = createGeminiClient({ apiKey });

  while (true) {
    console.log(chalk.blueBright("\nCurrent Workspace: ", process.cwd()));

    const prompt = await rl.question("\n-> ");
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

    // LLM response
    const response = await runAgent({
      client,
      messages: messages,
    });
    messages.push({
      role: "model",
      content: response,
    });

    spinner.succeed("Done");
    console.log(chalk.blueBright("\nAgent:"));
    console.log(response);

    console.log(chalk.blueBright("\nContext: "));
    console.log(messages);
  }

  rl.close();
}

main();
