import type { TerminalLine, CommandHandler } from "../types";
import { projects } from "@/lib/data";

export const projectsCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const p of projects) {
    lines.push({ text: `  ${p.name}`, color: "#00d4ff", bold: true });
    lines.push({ text: `  ${p.subtitle}`, color: "#555555" });
    lines.push({ text: `  Stack: ${p.tech.join(", ")}` });
    lines.push({ text: `  ${p.description}` });
    if (p.github) {
      lines.push({ text: `  GitHub: ${p.github}`, color: "#00d4ff", link: p.github });
    }
    if (p.live) {
      lines.push({ text: `  Live:   ${p.live}`, color: "#00d4ff", link: p.live });
    }
    lines.push({ text: "" });
  }
  return lines;
};
