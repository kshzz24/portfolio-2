import type { TerminalLine, CommandHandler } from "../types";
import { aboutBio, aboutQuote } from "@/lib/data";

export const about: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const paragraph of aboutBio) {
    lines.push({ text: paragraph });
    lines.push({ text: "" });
  }
  lines.push({ text: `"${aboutQuote}"`, color: "#00d4ff" });
  return lines;
};
