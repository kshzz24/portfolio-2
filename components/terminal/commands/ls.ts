import type { TerminalLine, CommandHandler } from "../types";

const FILES = [
  "about.txt",
  "achievements.txt",
  "contact.txt",
  "experience.txt",
  "github.txt",
  "projects.txt",
  "README.md",
  "skills.txt",
];

export const ls: CommandHandler = () => {
  return [{ text: FILES.join("  "), color: "#00d4ff" }];
};
