import path from "path";

export function validatePath(userPath: string): string {
  const workspaceRoot = process.cwd();
  const resolvedPath = path.resolve(workspaceRoot, userPath);

  if (!resolvedPath.startsWith(workspaceRoot)) {
    throw new Error("Access denied: path outside workspace.");
  }

  return resolvedPath;
}
