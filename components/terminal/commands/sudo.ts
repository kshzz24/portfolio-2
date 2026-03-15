import type { TerminalLine, CommandHandler } from "../types";
import { meta, links } from "@/lib/data";

export const sudo: CommandHandler = async (_args, context) => {
  if (!context.requestPassword) {
    return [{ text: "sudo: password prompt unavailable", color: "#ff5555" }];
  }
  const password = await context.requestPassword();
  if (!password) {
    return [{ text: "sudo: Authentication failure.", color: "#ff5555" }];
  }
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [
    { text: "✓ Permission granted.", color: "#00ff41", bold: true },
    { text: "Sending hire signal... 📡", color: "#00d4ff" },
    { text: "" },
    { text: `  Email:    ${meta.email}`, link: links.email },
    { text: `  GitHub:   ${links.github}`, link: links.github },
    { text: `  LinkedIn: ${links.linkedin}`, link: links.linkedin },
    { text: "" },
  ];
};
