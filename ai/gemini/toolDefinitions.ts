import { Type, type FunctionDeclaration } from "@google/genai";

export const toolDefinitions: FunctionDeclaration[] = [
  {
    name: "readFile",
    description: "Read a file.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        path: {
          type: Type.STRING,
        },
      },
      required: ["path"],
    },
  },
  {
    name: "writeFile",
    description:
      "Write content to a file, creating it if it does not exist and overwriting it if it does.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        filePath: {
          type: Type.STRING,
        },
        content: {
          type: Type.STRING,
        },
      },
      required: ["filePath", "content"],
    },
  },
  {
    name: "runBash",
    description: "Run a bash shell command.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        command: {
          type: Type.STRING,
        },
      },
      required: ["command"],
    },
  },
];
