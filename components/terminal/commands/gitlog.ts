import type { TerminalLine, CommandHandler } from "../types";
import { gitLogStory, meta } from "@/lib/data";

export const gitlog: CommandHandler = async (args) => {
  if (args.includes("--real")) {
    return fetchRealCommits(meta.githubUsername);
  }
  const lines: TerminalLine[] = [];
  for (const entry of gitLogStory) {
    const tagStr = entry.tag ? ` (${entry.tag})` : "";
    lines.push({ text: `commit ${entry.hash}${tagStr}`, color: "#00d4ff" });
    lines.push({ text: `Author: ${meta.githubUsername} <${meta.githubUsername}@github>`, color: "#00ff41" });
    lines.push({ text: `Date:   ${entry.date}`, color: "#555555" });
    lines.push({ text: "" });
    lines.push({ text: `    ${entry.message}` });
    lines.push({ text: "" });
  }
  return lines;
};

async function fetchRealCommits(username: string): Promise<TerminalLine[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/events`);
    if (res.status === 403) {
      return [{ text: "error: GitHub API rate limit exceeded (60/hr). Try again later.", color: "#ff5555" }];
    }
    if (!res.ok) {
      return [{ text: `error: GitHub API returned ${res.status}`, color: "#ff5555" }];
    }
    const events = await res.json();
    const pushEvents = events
      .filter((e: { type: string }) => e.type === "PushEvent")
      .slice(0, 10);
    if (pushEvents.length === 0) {
      return [{ text: "No recent push events found.", color: "#555555" }];
    }
    const lines: TerminalLine[] = [];
    for (const event of pushEvents) {
      const repo = event.repo?.name || "unknown";
      const commits = event.payload?.commits || [];
      for (const commit of commits) {
        const sha = (commit.sha || "").slice(0, 7);
        const msg = commit.message?.split("\n")[0] || "no message";
        lines.push({ text: `commit ${sha} ${repo}: ${msg}`, color: "#00d4ff" });
      }
    }
    return lines;
  } catch {
    return [{ text: "error: could not reach api.github.com", color: "#ff5555" }];
  }
}
