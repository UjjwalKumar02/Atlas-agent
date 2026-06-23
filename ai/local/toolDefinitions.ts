import type { ChatCompletionTool } from "openai/resources";

export const toolDefinitions: ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "readFile",
      description: "Read a file.",
      parameters: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description: "File path to read",
          },
        },
        required: ["path"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "writeFile",
      description:
        "Write content to a file, creating it if it does not exist and overwriting it if it does.",
      parameters: {
        type: "object",
        properties: {
          filePath: {
            type: "string",
            description: "File path to write",
          },
          content: {
            type: "string",
            description: "content to write",
          },
        },
        required: ["filePath", "content"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "runBash",
      description: "Run a bash shell command.",
      parameters: {
        type: "object",
        properties: {
          command: {
            type: "string",
            description: "command to run",
          },
        },
        required: ["command"],
      },
    },
  },
];
