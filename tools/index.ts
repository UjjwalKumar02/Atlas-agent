import { runBash } from "./runBash";
import { readFile } from "./readFile";
import { writeFile } from "./writeFile";

export const toolRegistry = {
  readFile,
  writeFile,
  runBash,
};
