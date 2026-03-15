import type { TerminalLine, CommandHandler } from "../types";

const HELP_ENTRIES = [
  ["whoami", "Display identity"],
  ["about", "Show bio"],
  ["skills", "List skills by domain"],
  ["experience", "Work history"],
  ["projects", "Featured projects"],
  ["achievements", "Competitive programming stats"],
  ["contact", "Contact information"],
  ["resume", "Download resume"],
  ["neofetch", "System info card"],
  ["cat <file>", "Read a file"],
  ["ls", "List available files"],
  ["cd <section>", "Navigate to section"],
  ["git log", "Career story as commits"],
  ["git log --real", "Real GitHub commits"],
  ["help", "Show this help"],
  ["clear", "Clear terminal"],
  ["history", "Command history"],
  ["sudo hire-me", "???"],
  ["Ctrl+C", "Cancel current input"],
  ["Ctrl+L", "Clear screen"],
];

export const help: CommandHandler = () => {
  const lines: TerminalLine[] = [
    { text: "Available commands:", color: "#00d4ff", bold: true },
    { text: "" },
  ];
  for (const [cmd, desc] of HELP_ENTRIES) {
    const padded = cmd.padEnd(20);
    lines.push({ text: `  ${padded}${desc}` });
  }
  lines.push({ text: "" });
  return lines;
};
