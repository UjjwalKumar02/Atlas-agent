import { validateCommand } from "../utils/validateCommand";

export async function runBash({ command }: { command: string }) {
  validateCommand({ command });

  const proc = Bun.spawn({
    cmd: ["sh", "-c", command],
    cwd: process.cwd(),
    stdout: "pipe",
    stderr: "pipe",
  });

  const [stdout, stderr, exitCode] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ]);

  const result: Record<string, unknown> = { exitCode };

  if (stdout.trim()) result.stdout = stdout;
  if (stderr.trim()) result.stderr = stderr;

  return {
    content: JSON.stringify(result, null, 2),
  };
}
