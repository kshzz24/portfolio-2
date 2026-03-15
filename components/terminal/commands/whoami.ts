import type { TerminalLine, CommandHandler } from "../types";
import { meta } from "@/lib/data";

export const whoami: CommandHandler = () => {
  const lines: TerminalLine[] = [
    { text: `${meta.name} — ${meta.role}`, bold: true },
    { text: meta.tagline, color: "#555555" },
  ];
  return lines;
};
