import { validatePath } from "../utils/validatePath";
import fs from "fs";

export function readFile({ path }: { path: string }) {
  const safePath = validatePath(path);
  const content = fs.readFileSync(safePath, "utf-8");
  return {
    content: `
FILE CONTENT at path ${path}:

${content}
`,
  };
}
