import type { TerminalLine, CommandHandler } from "../types";
import { skills } from "@/lib/data";

export const skillsCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const group of skills) {
    lines.push({ text: `  ${group.domain}`, color: "#00d4ff", bold: true });
    lines.push({ text: `    ${group.items.join(", ")}` });
    lines.push({ text: "" });
  }
  return lines;
};
