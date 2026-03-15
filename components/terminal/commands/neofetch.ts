import type { TerminalLine, CommandHandler } from "../types";
import { neofetchData, meta } from "@/lib/data";

const ASCII_ART = [
  "        ╱╲        ",
  "       ╱  ╲       ",
  "      ╱ ╱╲ ╲      ",
  "     ╱ ╱╱╲╲ ╲     ",
  "    ╱ ╱╱  ╲╲ ╲    ",
  "   ╱ ╱╱ <╱> ╲╲ ╲  ",
  "  ╱ ╱╱      ╲╲ ╲  ",
  " ╱ ╱╱________╲╲ ╲ ",
  "╱╱______________╲╲",
];

export const neofetch: CommandHandler = () => {
  const info = [
    `visitor@${meta.githubUsername}`,
    "─────────────────",
    `OS:        ${neofetchData.os}`,
    `Editor:    ${neofetchData.editor}`,
    `Languages: ${neofetchData.languages}`,
    `Shell:     ${neofetchData.shell}`,
    `Terminal:  ${neofetchData.terminal}`,
    `Uptime:    ${neofetchData.uptime}`,
    `Repos:     ${neofetchData.repos}`,
    `CF Rating: ${neofetchData.cfRating}`,
    `LC Rating: ${neofetchData.lcRating}`,
  ];

  const lines: TerminalLine[] = [];
  const maxRows = Math.max(ASCII_ART.length, info.length);

  for (let i = 0; i < maxRows; i++) {
    const artPart = ASCII_ART[i] || " ".repeat(19);
    const infoPart = info[i] || "";
    const color = i === 0 ? "#00d4ff" : undefined;
    lines.push({ text: `${artPart}   ${infoPart}`, color });
  }

  lines.push({ text: "" });
  return lines;
};
