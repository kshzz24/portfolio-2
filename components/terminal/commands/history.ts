import type { TerminalLine, CommandHandler } from "../types";

export const historyCmd: CommandHandler = (_args, context) => {
  if (context.history.length === 0) {
    return [{ text: "No commands in history.", color: "#555555" }];
  }
  return context.history.map((cmd, i) => ({
    text: `  ${String(i + 1).padStart(4)}  ${cmd}`,
  }));
};
