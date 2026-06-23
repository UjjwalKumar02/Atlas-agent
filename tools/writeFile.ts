import path from "path";
import { validatePath } from "../utils/validatePath";
import fs from "fs";

export function writeFile({
  filePath,
  content,
}: {
  filePath: string;
  content: string;
}) {
  const safePath = validatePath(filePath);

  fs.mkdirSync(path.dirname(safePath), { recursive: true });
  fs.writeFileSync(safePath, content, "utf-8");

  return {
    content: `File written successfully at ${filePath}`,
  };
}
