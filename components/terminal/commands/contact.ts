import type { TerminalLine, CommandHandler } from "../types";
import { meta, links } from "@/lib/data";

export const contact: CommandHandler = () => {
  const lines: TerminalLine[] = [
    { text: "  Contact Information", color: "#00d4ff", bold: true },
    { text: "" },
    { text: `  Email:    ${meta.email}`, link: links.email },
    { text: `  GitHub:   ${links.github}`, link: links.github },
    { text: `  LinkedIn: ${links.linkedin}`, link: links.linkedin },
    { text: `  LeetCode: ${links.leetcode}`, link: links.leetcode },
    { text: "" },
  ];
  return lines;
};
