import type { TerminalLine, CommandHandler } from "../types";
import { achievements } from "@/lib/data";

export const achievementsCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const a of achievements) {
    lines.push({
      text: `  ${a.platform} — ${a.badge} (${a.rating})`,
      color: "#00d4ff",
      bold: true,
    });
    lines.push({ text: `    ${a.detail}` });
    if (a.extra) {
      lines.push({ text: `    ${a.extra}`, color: "#555555" });
    }
    lines.push({ text: `    Profile: ${a.url}`, color: "#00d4ff", link: a.url });
    lines.push({ text: "" });
  }
  return lines;
};
