import type { TerminalLine, CommandHandler } from "../types";
import { aboutBio, aboutQuote, skills, experience, projects, achievements, meta, links, readmeContent } from "@/lib/data";

const FILE_MAP: Record<string, () => TerminalLine[]> = {
  "README.md": () => {
    return readmeContent.split("\n").map((line) => {
      if (line.startsWith("#")) return { text: line, color: "#00d4ff", bold: true };
      if (line.startsWith("-")) return { text: line, color: "#00d4ff" };
      return { text: line };
    });
  },
  "about.txt": () => {
    const lines: TerminalLine[] = [];
    for (const p of aboutBio) {
      lines.push({ text: p });
      lines.push({ text: "" });
    }
    lines.push({ text: `"${aboutQuote}"`, color: "#00d4ff" });
    return lines;
  },
  "skills.txt": () => {
    const lines: TerminalLine[] = [];
    for (const g of skills) {
      lines.push({ text: `${g.domain}: ${g.items.join(", ")}` });
    }
    return lines;
  },
  "experience.txt": () => {
    const lines: TerminalLine[] = [];
    for (const j of experience) {
      lines.push({ text: `${j.company} — ${j.role} (${j.period})`, bold: true });
      for (const h of j.highlights) lines.push({ text: `  • ${h}` });
      lines.push({ text: "" });
    }
    return lines;
  },
  "projects.txt": () => {
    const lines: TerminalLine[] = [];
    for (const p of projects) {
      lines.push({ text: `${p.name} — ${p.subtitle}`, color: "#00d4ff", bold: true });
      lines.push({ text: `  ${p.tech.join(", ")}` });
      lines.push({ text: "" });
    }
    return lines;
  },
  "achievements.txt": () => {
    const lines: TerminalLine[] = [];
    for (const a of achievements) {
      lines.push({ text: `${a.platform}: ${a.badge} (${a.rating}) — ${a.detail}` });
    }
    return lines;
  },
  "contact.txt": () => [
    { text: `Email: ${meta.email}`, link: links.email },
    { text: `GitHub: ${links.github}`, link: links.github },
    { text: `LinkedIn: ${links.linkedin}`, link: links.linkedin },
  ],
  "github.txt": () => [
    { text: `GitHub: ${meta.githubUsername}`, color: "#00d4ff", bold: true },
    { text: `Profile: ${links.github}`, link: links.github },
  ],
};

export const cat: CommandHandler = (args) => {
  if (args.length === 0) {
    return [{ text: "Usage: cat <filename>", color: "#555555" }];
  }
  const filename = args[0];
  const handler = FILE_MAP[filename];
  if (!handler) {
    return [{ text: `cat: ${filename}: No such file or directory`, color: "#ff5555" }];
  }
  return handler();
};
