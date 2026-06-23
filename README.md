# Atlas Agent

A coding agent built with Bun and TypeScript, capable of using tools such as file operations and shell commands to complete tasks autonomously.

![agent-image](./assets/agent.png)

### Tech Stack

- **Runtime:** Bun
- **Language:** TypeScript
- **LLMs**: Gemini API, Local LLM (Docker)

### Project Structure

```text
src/
├── index.ts
|
├── config
|   ├──config.index.ts
|
├── ai/
|   ├──gemini
|   ├──local
|
├── agent/
|   ├──loop.ts
|   ├──executeTool.ts
|   ├──prompt.ts
|
├── tools/
|   ├──index.ts
|   ├──readFile.ts
|   ├──writeFile.ts
|   ├──runBash.ts
|
├── types/
|   ├──llm.types.ts
|   ├──message.type.ts
|
├── utils/
|   ├──validatePath.ts
|   ├──validateCommand.ts
|   ├──toolIcons.ts
```

### Agent Flow:

1. User submits a task.
2. The LLM determines whether tools are required.
3. Tool calls are generated and executed.
4. Results are added to the conversation context.
5. The LLM produces the final response.

### Local Setup

#### Installation

```bash
git clone <repository-url>
cd <repository-name>
bun install
```

#### Running the Project

```bash
bun index.ts
```
