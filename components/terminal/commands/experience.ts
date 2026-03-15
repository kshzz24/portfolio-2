import type { TerminalLine, CommandHandler } from "../types";
import { experience } from "@/lib/data";

export const experienceCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [
    { text: "EXPERIENCE(1)          Portfolio Manual          EXPERIENCE(1)", color: "#00d4ff", bold: true },
    { text: "" },
  ];
  for (const job of experience) {
    lines.push({ text: `NAME`, color: "#00d4ff", bold: true });
    lines.push({ text: `    ${job.company} — ${job.role}` });
    lines.push({ text: "" });
    lines.push({ text: `PERIOD`, color: "#00d4ff", bold: true });
    lines.push({ text: `    ${job.period} | ${job.location} | ${job.type}` });
    lines.push({ text: "" });
    lines.push({ text: `DESCRIPTION`, color: "#00d4ff", bold: true });
    for (const h of job.highlights) {
      lines.push({ text: `    • ${h}` });
    }
    lines.push({ text: "" });
    lines.push({ text: "─".repeat(60), color: "#555555" });
    lines.push({ text: "" });
  }
  return lines;
};
