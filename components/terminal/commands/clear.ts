import type { TerminalLine, CommandHandler } from "../types";

export const clear: CommandHandler = (_args, context) => {
  context.clearOutput();
  return [] as TerminalLine[];
};
