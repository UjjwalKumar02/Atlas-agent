import { toolRegistry } from "../tools";

export async function executeTool({ name, args }: { name: string; args: any }) {
  const tool = toolRegistry[name as keyof typeof toolRegistry];
  if (!tool) {
    throw new Error(`Unknown tool: ${name}`);
  }

  return await tool(args);
}
