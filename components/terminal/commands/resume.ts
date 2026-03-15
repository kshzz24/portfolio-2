import type { TerminalLine, CommandHandler } from "../types";
import { meta } from "@/lib/data";

export const resume: CommandHandler = () => {
  if (typeof window !== "undefined") {
    const a = document.createElement("a");
    a.href = meta.resumeUrl;
    a.download = "";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  return [
    { text: "Downloading resume...", color: "#00d4ff" },
    { text: `  Source: ${meta.resumeUrl}` },
  ];
};
