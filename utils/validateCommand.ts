const BLOCKED_COMMANDS = [
  "rm",
  "sudo",
  "curl",
  "wget",
  "shutdown",
  "rebbot",
  "mkfs",
];

export function validateCommand({ command }: { command: string }) {
  const normalized = command.toLowerCase();

  for (const blocked of BLOCKED_COMMANDS) {
    if (normalized.includes(blocked)) {
      throw new Error(`Blocked commands: ${blocked}`);
    }
  }
}
