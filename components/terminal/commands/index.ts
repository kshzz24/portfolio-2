import type { CommandDefinition } from "../types";
import { whoami } from "./whoami";
import { about } from "./about";
import { skillsCmd } from "./skills";
import { experienceCmd } from "./experience";
import { projectsCmd } from "./projects";
import { achievementsCmd } from "./achievements";
import { contact } from "./contact";
import { resume } from "./resume";
import { neofetch } from "./neofetch";
import { ls } from "./ls";
import { cd } from "./cd";
import { cat } from "./cat";
import { gitlog } from "./gitlog";
import { help } from "./help";
import { clear } from "./clear";
import { historyCmd } from "./history";
import { sudo } from "./sudo";

export const registry: Record<string, CommandDefinition> = {
  whoami: { handler: whoami, description: "Display identity" },
  about: { handler: about, description: "Show bio" },
  skills: { handler: skillsCmd, description: "List skills by domain" },
  experience: { handler: experienceCmd, description: "Work history" },
  projects: { handler: projectsCmd, description: "Featured projects" },
  achievements: { handler: achievementsCmd, description: "Competitive programming stats" },
  contact: { handler: contact, description: "Contact information" },
  resume: { handler: resume, description: "Download resume" },
  neofetch: { handler: neofetch, description: "System info card" },
  ls: { handler: ls, description: "List available files" },
  cd: { handler: cd, description: "Navigate to section" },
  cat: { handler: cat, description: "Read a file" },
  "git log": { handler: gitlog, description: "Career story as commits" },
  help: { handler: help, description: "Show this help" },
  clear: { handler: clear, description: "Clear terminal" },
  history: { handler: historyCmd, description: "Command history" },
  "sudo hire-me": { handler: sudo, description: "???" },
};
