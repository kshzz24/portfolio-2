import type { TerminalLine, CommandHandler } from "../types";

const VALID_SECTIONS = ["about", "experience", "projects", "skills", "achievements", "contact", "github"];

export const cd: CommandHandler = (args, context) => {
  if (args.length === 0) {
    return [{ text: "Usage: cd <section>", color: "#555555" }];
  }
  const target = args[0].toLowerCase().replace(/\/$/, "");
  if (target === "~" || target === "..") {
    return [{ text: "Already at ~" }];
  }
  if (!VALID_SECTIONS.includes(target)) {
    return [{ text: `bash: cd: ${args[0]}: No such directory`, color: "#ff5555" }];
  }
  if (context.onNavigate) {
    context.onNavigate(target);
  }
  return [{ text: `Navigating to ${target}...`, color: "#00d4ff" }];
};
