# Linux Terminal Mode Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an interactive Linux terminal with CRT visual effects that can be used as an embedded scroll section (auto-plays neofetch) and a fullscreen overlay (toggled from Navbar).

**Architecture:** Single terminal engine (`useTerminal` hook + command registry) mounted in two places — an embedded `TerminalSection` and a fullscreen `TerminalOverlay`. Each mount gets its own hook instance (independent state). 18 commands pull all content from `lib/data.ts`.

**Tech Stack:** Next.js 15, TypeScript, Framer Motion 11, Tailwind CSS, IBM Plex Mono (already loaded), lucide-react

**Spec:** `docs/superpowers/specs/2026-03-15-linux-terminal-mode-design.md`

---

## Chunk 1: Foundation (Types, Data, CRT, Core Terminal)

### Task 1: Add terminal data to lib/data.ts

**Files:**
- Modify: `lib/data.ts`

- [ ] **Step 1: Add neofetchData, gitLogStory, and readmeContent to data.ts**

Add these exports at the bottom of `lib/data.ts`:

```ts
export const neofetchData = {
  os: "Arch Linux (btw)",
  editor: "VS Code / Neovim",
  languages: "C++, Python, TypeScript, Go",
  shell: "zsh + oh-my-zsh",
  terminal: "Alacritty",
  uptime: "2+ yrs in dev",
  repos: "15+",
  cfRating: "1400+",
  lcRating: "1800+",
};

export const gitLogStory = [
  { hash: "a1b2c3d", tag: "HEAD -> main", date: "2025", message: "feat: shipped Hermes — AI coding agent CLI" },
  { hash: "e4f5g6h", tag: null, date: "2024", message: "feat: shipped MyTube — full-stack video platform" },
  { hash: "i7j8k9l", tag: null, date: "2024", message: "feat: built NodeBase — workflow automation engine" },
  { hash: "m0n1o2p", tag: null, date: "2023", message: "achievement: crossed 1400+ on Codeforces" },
  { hash: "q3r4s5t", tag: null, date: "2023", message: "feat: solved 500+ problems on LeetCode" },
  { hash: "u6v7w8x", tag: null, date: "2022", message: "init: started B.Tech at Jaypee Institute" },
];

export const readmeContent = `# Kshitiz Bartaria

Software Engineer building intelligent systems at the intersection of AI, security, and infrastructure.

## Sections
- about       — Bio and background
- experience  — Work history
- projects    — Featured builds
- skills      — Tech stack
- achievements — Competitive programming
- github      — Contribution heatmap
- contact     — Get in touch
`;
```

- [ ] **Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit`
Expected: No errors related to data.ts

- [ ] **Step 3: Commit**

```bash
git add lib/data.ts
git commit -m "feat(terminal): add neofetchData, gitLogStory, readmeContent to data.ts"
```

---

### Task 2: Create terminal types

**Files:**
- Create: `components/terminal/types.ts`

- [ ] **Step 1: Create the types file**

```ts
export interface TerminalLine {
  text: string;
  color?: string;
  bold?: boolean;
  link?: string;
}

export interface CommandContext {
  history: string[];
  clearOutput: () => void;
  onNavigate?: (section: string) => void;
  requestPassword?: () => Promise<string>;
}

export type CommandHandler = (
  args: string[],
  context: CommandContext
) => TerminalLine[] | Promise<TerminalLine[]>;

export interface CommandDefinition {
  handler: CommandHandler;
  description: string;
}
```

- [ ] **Step 2: Verify no TypeScript errors**

Run: `npx tsc --noEmit`
Expected: Clean

- [ ] **Step 3: Commit**

```bash
git add components/terminal/types.ts
git commit -m "feat(terminal): add TerminalLine, CommandHandler, CommandContext types"
```

---

### Task 3: Create CRTEffect component

**Files:**
- Create: `components/terminal/CRTEffect.tsx`

- [ ] **Step 1: Create the CRT wrapper component**

```tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";

interface CRTEffectProps {
  children: ReactNode;
  className?: string;
}

export default function CRTEffect({ children, className = "" }: CRTEffectProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className={`crt-monitor ${className}`}>
      {/* Bezel frame */}
      <div className="crt-bezel">
        {/* Screen area */}
        <div className={`crt-screen ${reducedMotion ? "" : "crt-flicker"}`}>
          {children}
          {/* Scanlines overlay */}
          <div className="crt-scanlines" />
          {/* Vignette overlay */}
          <div className="crt-vignette" />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Add CRT CSS to globals.css**

Add at the bottom of `app/globals.css`:

```css
/* ── CRT Terminal Effects ── */
.crt-monitor {
  position: relative;
}

.crt-bezel {
  border: 3px solid #2a2a2a;
  border-radius: 12px;
  padding: 2px;
  background: #1a1a1a;
  box-shadow:
    inset 0 0 30px rgba(0, 0, 0, 0.5),
    0 0 20px rgba(0, 0, 0, 0.3);
}

.crt-screen {
  position: relative;
  background: #0a0a0a;
  border-radius: 8px;
  overflow: hidden;
  transform: perspective(800px) rotateX(0.5deg);
  /* Phosphor glow */
  box-shadow: inset 0 0 60px rgba(0, 255, 65, 0.03);
}

.crt-scanlines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 1px,
    rgba(0, 0, 0, 0.08) 1px,
    rgba(0, 0, 0, 0.08) 2px
  );
  z-index: 10;
}

.crt-vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 60%, rgba(0, 0, 0, 0.4) 100%);
  z-index: 10;
}

@keyframes crt-flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.97; }
}

.crt-flicker {
  animation: crt-flicker 0.06s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .crt-flicker {
    animation: none;
  }
}

/* Terminal text glow */
.crt-text {
  color: #00ff41;
  text-shadow: 0 0 5px rgba(0, 255, 65, 0.4);
  font-family: var(--font-ibm-plex-mono), monospace;
  font-size: 13px;
  line-height: 1.6;
}

/* Terminal cursor blink */
@keyframes cursor-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.terminal-cursor {
  animation: cursor-blink 1s step-end infinite;
}

/* CRT curvature reduced on mobile */
@media (max-width: 768px) {
  .crt-screen {
    transform: none;
  }
  .crt-bezel {
    border-radius: 8px;
  }
}
```

- [ ] **Step 3: Verify build**

Run: `npm run build`
Expected: Compiles successfully

- [ ] **Step 4: Commit**

```bash
git add components/terminal/CRTEffect.tsx app/globals.css
git commit -m "feat(terminal): add CRTEffect component with scanlines, glow, flicker, vignette"
```

---

### Task 4: Create useTerminal hook

**Files:**
- Create: `components/terminal/useTerminal.ts`

- [ ] **Step 1: Create the hook**

```ts
"use client";

import { useState, useCallback, useRef } from "react";
import type { TerminalLine, CommandContext } from "./types";
import { registry } from "./commands";

const MAX_OUTPUT_LINES = 500;

interface UseTerminalOptions {
  onNavigate?: (section: string) => void;
}

export function useTerminal(options: UseTerminalOptions = {}) {
  const [outputLines, setOutputLines] = useState<TerminalLine[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isPasswordMode, setIsPasswordMode] = useState(false);
  const [passwordBuffer, setPasswordBuffer] = useState("");
  const passwordResolveRef = useRef<((value: string) => void) | null>(null);

  const addOutput = useCallback((lines: TerminalLine[]) => {
    setOutputLines((prev) => {
      const next = [...prev, ...lines];
      if (next.length > MAX_OUTPUT_LINES) {
        return next.slice(next.length - MAX_OUTPUT_LINES);
      }
      return next;
    });
  }, []);

  const clearOutput = useCallback(() => {
    setOutputLines([]);
  }, []);

  const requestPassword = useCallback((): Promise<string> => {
    return new Promise((resolve) => {
      passwordResolveRef.current = resolve;
      setIsPasswordMode(true);
      setPasswordBuffer("");
    });
  }, []);

  const executeCommand = useCallback(
    async (input: string) => {
      const trimmed = input.trim();
      if (!trimmed) {
        addOutput([{ text: "" }]);
        return;
      }

      // Add prompt echo
      addOutput([{ text: `visitor@kshzz24:~$ ${trimmed}`, color: "#00ff41" }]);

      // Add to history
      setCommandHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);

      // Parse command using longest-prefix matching
      const tokens = trimmed.split(/\s+/);
      let handler = null;
      let args: string[] = [];

      // Try longest match first, then shorter
      for (let i = tokens.length; i > 0; i--) {
        const key = tokens.slice(0, i).join(" ");
        if (registry[key]) {
          handler = registry[key];
          args = tokens.slice(i);
          break;
        }
      }

      if (!handler) {
        addOutput([{ text: `bash: ${tokens[0]}: command not found`, color: "#ff5555" }]);
        return;
      }

      const context: CommandContext = {
        history: [...commandHistory, trimmed],
        clearOutput,
        onNavigate: options.onNavigate,
        requestPassword,
      };

      try {
        const result = await handler.handler(args, context);
        addOutput(result);
      } catch {
        addOutput([{ text: "Error executing command", color: "#ff5555" }]);
      }
    },
    [addOutput, clearOutput, commandHistory, options.onNavigate]
  );

  const handleSubmit = useCallback(() => {
    if (isPasswordMode) {
      const resolve = passwordResolveRef.current;
      setIsPasswordMode(false);
      passwordResolveRef.current = null;
      if (resolve) resolve(passwordBuffer);
      setPasswordBuffer("");
      return;
    }
    executeCommand(currentInput);
    setCurrentInput("");
  }, [currentInput, executeCommand, isPasswordMode, passwordBuffer]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      // Ctrl+C — cancel input
      if (e.ctrlKey && e.key === "c") {
        e.preventDefault();
        if (isPasswordMode) {
          setIsPasswordMode(false);
          passwordResolveRef.current = null;
          setPasswordBuffer("");
          addOutput([{ text: "^C" }]);
        } else {
          addOutput([{ text: `visitor@kshzz24:~$ ${currentInput}^C`, color: "#00ff41" }]);
          setCurrentInput("");
        }
        return;
      }

      // Ctrl+L — clear
      if (e.ctrlKey && e.key === "l") {
        e.preventDefault();
        clearOutput();
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length === 0) return;
        const newIndex = historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex === -1) return;
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentInput("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        if (isPasswordMode) return;
        const partial = currentInput.trim().toLowerCase();
        if (!partial) return;
        const matches = Object.keys(registry).filter((cmd) =>
          cmd.startsWith(partial)
        );
        if (matches.length === 1) {
          setCurrentInput(matches[0] + " ");
        } else if (matches.length > 1) {
          // Find common prefix
          let prefix = matches[0];
          for (const m of matches) {
            while (!m.startsWith(prefix)) {
              prefix = prefix.slice(0, -1);
            }
          }
          if (prefix.length > partial.length) {
            setCurrentInput(prefix);
          } else {
            // Show all matches
            addOutput([
              { text: `visitor@kshzz24:~$ ${currentInput}`, color: "#00ff41" },
              { text: matches.join("  "), color: "#00d4ff" },
            ]);
          }
        }
        return;
      }
    },
    [currentInput, commandHistory, historyIndex, clearOutput, addOutput, isPasswordMode]
  );

  const handleInputChange = useCallback(
    (value: string) => {
      if (isPasswordMode) {
        setPasswordBuffer(value);
      } else {
        setCurrentInput(value);
      }
    },
    [isPasswordMode]
  );

  return {
    outputLines,
    currentInput,
    isPasswordMode,
    passwordBuffer,
    handleKeyDown,
    handleSubmit,
    handleInputChange,
    setCurrentInput,
    addOutput,
    clearOutput,
    executeCommand,
    requestPassword,
  };
}
```

> **Note:** This file imports from `./commands` which doesn't exist yet. It will be created in Task 6. The build will fail until then — that's expected.

- [ ] **Step 2: Commit**

```bash
git add components/terminal/useTerminal.ts
git commit -m "feat(terminal): add useTerminal hook with command routing, history, tab-complete"
```

---

### Task 5: Create Terminal renderer component

**Files:**
- Create: `components/terminal/Terminal.tsx`

- [ ] **Step 1: Create the Terminal component**

```tsx
"use client";

import { useRef, useEffect } from "react";
import CRTEffect from "./CRTEffect";
import type { TerminalLine } from "./types";

interface TerminalProps {
  outputLines: TerminalLine[];
  currentInput: string;
  isPasswordMode: boolean;
  passwordBuffer: string;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onSubmit: () => void;
  onInputChange: (value: string) => void;
  maxHeight?: string;
  className?: string;
}

export default function Terminal({
  outputLines,
  currentInput,
  isPasswordMode,
  passwordBuffer,
  onKeyDown,
  onSubmit,
  onInputChange,
  maxHeight = "60vh",
  className = "",
}: TerminalProps) {
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new output
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [outputLines]);

  // Focus input on click anywhere in terminal
  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmit();
      return;
    }
    onKeyDown(e);
  };

  return (
    <CRTEffect className={className}>
      <div
        className="p-4 md:p-6 cursor-text"
        onClick={handleContainerClick}
        style={{ minHeight: "200px" }}
      >
        {/* Output area */}
        <div
          ref={outputRef}
          className="overflow-y-auto scrollbar-hide"
          style={{ maxHeight }}
          aria-live="polite"
        >
          {outputLines.map((line, i) => (
            <OutputLine key={i} line={line} />
          ))}
        </div>

        {/* Input line */}
        <div className="flex items-center gap-2 crt-text mt-1">
          <span className="shrink-0 select-none">
            {isPasswordMode ? "[sudo] password for visitor: " : "visitor@kshzz24:~$"}
          </span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type={isPasswordMode ? "password" : "text"}
              value={isPasswordMode ? passwordBuffer : currentInput}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-transparent border-none outline-none crt-text caret-transparent"
              aria-label="Terminal input"
              autoComplete="off"
              spellCheck={false}
            />
            {/* Block cursor */}
            <span
              className="terminal-cursor absolute top-0 pointer-events-none crt-text"
              style={{
                left: `${isPasswordMode ? passwordBuffer.length : currentInput.length}ch`,
              }}
            >
              █
            </span>
          </div>
        </div>
      </div>
    </CRTEffect>
  );
}

function OutputLine({ line }: { line: TerminalLine }) {
  const style: React.CSSProperties = {
    color: line.color || "#00ff41",
    fontWeight: line.bold ? 600 : 400,
  };

  if (line.link) {
    return (
      <div className="crt-text whitespace-pre-wrap" style={style}>
        <a
          href={line.link}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:brightness-125"
          style={{ color: line.color || "#00d4ff" }}
        >
          {line.text}
        </a>
      </div>
    );
  }

  if (!line.text) {
    return <div className="h-[1.6em]" />;
  }

  return (
    <div className="crt-text whitespace-pre-wrap" style={style}>
      {line.text}
    </div>
  );
}
```

- [ ] **Step 2: Add scrollbar-hide utility to globals.css**

Add inside the `@layer utilities` block in `app/globals.css`:

```css
  .scrollbar-hide {
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
```

- [ ] **Step 3: Commit**

```bash
git add components/terminal/Terminal.tsx app/globals.css
git commit -m "feat(terminal): add Terminal renderer with CRT wrapper, output, input, cursor"
```

---

### Task 6: Create command registry and all commands

**Files:**
- Create: `components/terminal/commands/index.ts`
- Create: `components/terminal/commands/whoami.ts`
- Create: `components/terminal/commands/about.ts`
- Create: `components/terminal/commands/skills.ts`
- Create: `components/terminal/commands/experience.ts`
- Create: `components/terminal/commands/projects.ts`
- Create: `components/terminal/commands/achievements.ts`
- Create: `components/terminal/commands/contact.ts`
- Create: `components/terminal/commands/resume.ts`
- Create: `components/terminal/commands/neofetch.ts`
- Create: `components/terminal/commands/ls.ts`
- Create: `components/terminal/commands/cd.ts`
- Create: `components/terminal/commands/cat.ts`
- Create: `components/terminal/commands/gitlog.ts`
- Create: `components/terminal/commands/help.ts`
- Create: `components/terminal/commands/clear.ts`
- Create: `components/terminal/commands/history.ts`
- Create: `components/terminal/commands/sudo.ts`

- [ ] **Step 1: Create whoami.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { meta } from "@/lib/data";

export const whoami: CommandHandler = () => {
  const lines: TerminalLine[] = [
    { text: `${meta.name} — ${meta.role}`, bold: true },
    { text: meta.tagline, color: "#555555" },
  ];
  return lines;
};
```

- [ ] **Step 2: Create about.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { aboutBio, aboutQuote } from "@/lib/data";

export const about: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const paragraph of aboutBio) {
    lines.push({ text: paragraph });
    lines.push({ text: "" });
  }
  lines.push({ text: `"${aboutQuote}"`, color: "#00d4ff" });
  return lines;
};
```

- [ ] **Step 3: Create skills.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { skills } from "@/lib/data";

export const skillsCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const group of skills) {
    lines.push({ text: `  ${group.domain}`, color: "#00d4ff", bold: true });
    lines.push({ text: `    ${group.items.join(", ")}` });
    lines.push({ text: "" });
  }
  return lines;
};
```

- [ ] **Step 4: Create experience.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { experience } from "@/lib/data";

export const experienceCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [
    { text: "EXPERIENCE(1)          Portfolio Manual          EXPERIENCE(1)", color: "#00d4ff", bold: true },
    { text: "" },
  ];
  for (const job of experience) {
    lines.push({ text: `NAME`, color: "#00d4ff", bold: true });
    lines.push({ text: `    ${job.company} — ${job.role}` });
    lines.push({ text: "" });
    lines.push({ text: `PERIOD`, color: "#00d4ff", bold: true });
    lines.push({ text: `    ${job.period} | ${job.location} | ${job.type}` });
    lines.push({ text: "" });
    lines.push({ text: `DESCRIPTION`, color: "#00d4ff", bold: true });
    for (const h of job.highlights) {
      lines.push({ text: `    • ${h}` });
    }
    lines.push({ text: "" });
    lines.push({ text: "─".repeat(60), color: "#555555" });
    lines.push({ text: "" });
  }
  return lines;
};
```

- [ ] **Step 5: Create projects.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { projects } from "@/lib/data";

export const projectsCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const p of projects) {
    lines.push({ text: `  ${p.name}`, color: "#00d4ff", bold: true });
    lines.push({ text: `  ${p.subtitle}`, color: "#555555" });
    lines.push({ text: `  Stack: ${p.tech.join(", ")}` });
    lines.push({ text: `  ${p.description}` });
    if (p.github) {
      lines.push({ text: `  GitHub: ${p.github}`, color: "#00d4ff", link: p.github });
    }
    if (p.live) {
      lines.push({ text: `  Live:   ${p.live}`, color: "#00d4ff", link: p.live });
    }
    lines.push({ text: "" });
  }
  return lines;
};
```

- [ ] **Step 6: Create achievements.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { achievements } from "@/lib/data";

export const achievementsCmd: CommandHandler = () => {
  const lines: TerminalLine[] = [];
  for (const a of achievements) {
    lines.push({
      text: `  ${a.platform} — ${a.badge} (${a.rating})`,
      color: "#00d4ff",
      bold: true,
    });
    lines.push({ text: `    ${a.detail}` });
    if (a.extra) {
      lines.push({ text: `    ${a.extra}`, color: "#555555" });
    }
    lines.push({ text: `    Profile: ${a.url}`, color: "#00d4ff", link: a.url });
    lines.push({ text: "" });
  }
  return lines;
};
```

- [ ] **Step 7: Create contact.ts**

```ts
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
```

- [ ] **Step 8: Create resume.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { meta } from "@/lib/data";

export const resume: CommandHandler = () => {
  // Trigger download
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
```

- [ ] **Step 9: Create neofetch.ts**

```ts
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
    const color = i === 0 ? "#00d4ff" : undefined; // Highlight username line
    lines.push({ text: `${artPart}   ${infoPart}`, color });
  }

  lines.push({ text: "" });
  return lines;
};
```

- [ ] **Step 10: Create ls.ts**

```ts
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
```

- [ ] **Step 11: Create cd.ts**

```ts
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

  // Navigate
  if (context.onNavigate) {
    context.onNavigate(target);
  }

  return [{ text: `Navigating to ${target}...`, color: "#00d4ff" }];
};
```

- [ ] **Step 12: Create cat.ts**

```ts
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
```

- [ ] **Step 13: Create gitlog.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";
import { gitLogStory, meta } from "@/lib/data";

export const gitlog: CommandHandler = async (args) => {
  // If --real flag, fetch from GitHub API
  if (args.includes("--real")) {
    return fetchRealCommits(meta.githubUsername);
  }

  // Stylized story commits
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
  const lines: TerminalLine[] = [
    { text: "Fetching commits from GitHub...", color: "#555555" },
  ];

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
```

- [ ] **Step 14: Create help.ts**

```ts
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
```

- [ ] **Step 15: Create clear.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";

export const clear: CommandHandler = (_args, context) => {
  context.clearOutput();
  return [] as TerminalLine[];
};
```

- [ ] **Step 16: Create history.ts**

```ts
import type { TerminalLine, CommandHandler } from "../types";

export const historyCmd: CommandHandler = (_args, context) => {
  if (context.history.length === 0) {
    return [{ text: "No commands in history.", color: "#555555" }];
  }

  return context.history.map((cmd, i) => ({
    text: `  ${String(i + 1).padStart(4)}  ${cmd}`,
  }));
};
```

- [ ] **Step 17: Create sudo.ts**

Note: The `sudo hire-me` easter egg requires a password prompt flow. Since the password mode is handled by `useTerminal`, this command will use a simpler approach — it outputs the password prompt line and the contact info with a simulated delay. The full interactive password mode with asterisks requires the hook to coordinate, so we handle it inline.

```ts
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

  // Brief delay for dramatic effect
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
```

- [ ] **Step 18: Create the command registry (index.ts)**

```ts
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
```

- [ ] **Step 19: Verify build**

Run: `npm run build`
Expected: Compiles successfully (Terminal components aren't mounted yet, but types should resolve)

- [ ] **Step 20: Commit**

```bash
git add components/terminal/commands/
git commit -m "feat(terminal): add all 18 commands and registry"
```

---

## Chunk 2: Mount Points & Integration

### Task 7: Create TerminalSection (embedded section)

**Files:**
- Create: `components/sections/TerminalSection.tsx`

- [ ] **Step 1: Create the embedded terminal section**

```tsx
"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Terminal from "@/components/terminal/Terminal";
import { useTerminal } from "@/components/terminal/useTerminal";

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function TerminalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [demoComplete, setDemoComplete] = useState(false);
  const [demoStarted, setDemoStarted] = useState(false);

  const handleNavigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const terminal = useTerminal({ onNavigate: handleNavigate });

  // Auto-demo: type neofetch when section comes into view
  useEffect(() => {
    if (!isInView || demoStarted) return;
    setDemoStarted(true);

    const command = "neofetch";
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex < command.length) {
        terminal.setCurrentInput(command.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        // Submit after a brief pause
        setTimeout(() => {
          terminal.executeCommand(command);
          terminal.setCurrentInput("");
          setDemoComplete(true);
        }, 200);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, [isInView, demoStarted, terminal]);

  return (
    <section id="terminal" className="py-24 md:py-32" ref={sectionRef}>
      <div className="section-container">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Header */}
          <motion.div variants={reveal} className="mb-12">
            <p className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-3">
              Terminal
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary">
              Interactive Shell
            </h2>
          </motion.div>

          {/* Terminal */}
          <motion.div variants={reveal}>
            <Terminal
              outputLines={terminal.outputLines}
              currentInput={terminal.currentInput}
              isPasswordMode={terminal.isPasswordMode}
              passwordBuffer={terminal.passwordBuffer}
              onKeyDown={terminal.handleKeyDown}
              onSubmit={terminal.handleSubmit}
              onInputChange={terminal.handleInputChange}
              maxHeight="45vh"
            />

            {/* Hint */}
            {demoComplete && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-mono text-xs text-text-muted mt-4 text-center"
              >
                Type &apos;help&apos; for available commands...
              </motion.p>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/sections/TerminalSection.tsx
git commit -m "feat(terminal): add TerminalSection with auto-demo neofetch on scroll"
```

---

### Task 8: Create TerminalOverlay (fullscreen)

**Files:**
- Create: `components/shared/TerminalOverlay.tsx`

- [ ] **Step 1: Create the fullscreen overlay**

```tsx
"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Terminal from "@/components/terminal/Terminal";
import { useTerminal } from "@/components/terminal/useTerminal";

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TerminalOverlay({ isOpen, onClose }: TerminalOverlayProps) {
  const handleNavigate = useCallback(
    (section: string) => {
      onClose();
      // Wait for overlay close animation, then scroll
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 400);
    },
    [onClose]
  );

  const terminal = useTerminal({ onNavigate: handleNavigate });

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* CRT power-on animation */}
          <motion.div
            className="w-full h-full max-w-5xl max-h-[90vh] m-4 relative"
            initial={{ scaleY: 0.005, scaleX: 0.5, opacity: 0.8 }}
            animate={{ scaleY: 1, scaleX: 1, opacity: 1 }}
            exit={{ scaleY: 0.005, scaleX: 0.5, opacity: 0 }}
            transition={{
              scaleY: { duration: 0.3, ease: "easeOut" },
              scaleX: { duration: 0.2, delay: 0.15, ease: "easeOut" },
              opacity: { duration: 0.2 },
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute -top-2 -right-2 z-10 p-2 rounded-full bg-surface border border-border text-text-muted hover:text-text-primary hover:border-border-hover transition-all"
              aria-label="Close terminal"
              data-hover
            >
              <X size={16} />
            </button>

            <Terminal
              outputLines={terminal.outputLines}
              currentInput={terminal.currentInput}
              isPasswordMode={terminal.isPasswordMode}
              passwordBuffer={terminal.passwordBuffer}
              onKeyDown={terminal.handleKeyDown}
              onSubmit={terminal.handleSubmit}
              onInputChange={terminal.handleInputChange}
              maxHeight="75vh"
              className="h-full"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/shared/TerminalOverlay.tsx
git commit -m "feat(terminal): add TerminalOverlay with CRT power-on animation and escape-to-close"
```

---

### Task 9: Integrate into page.tsx and Navbar

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/shared/Navbar.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Update page.tsx to add TerminalSection and TerminalOverlay**

Replace the entire `app/page.tsx` content with:

```tsx
"use client";

import { useState, useCallback, useEffect } from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import Contact from "@/components/sections/Contact";
import GitHubHeatmap from "@/components/sections/GitHubHeatmap";
import TerminalSection from "@/components/sections/TerminalSection";
import Footer from "@/components/shared/Footer";
import CinematicSection from "@/components/shared/CinematicSection";
import TerminalOverlay from "@/components/shared/TerminalOverlay";

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  const closeTerminal = useCallback(() => setTerminalOpen(false), []);

  // Listen for toggle-terminal events from Navbar
  useEffect(() => {
    const handler = () => setTerminalOpen((prev) => !prev);
    window.addEventListener("toggle-terminal", handler);
    return () => window.removeEventListener("toggle-terminal", handler);
  }, []);

  return (
    <main>
      <Hero />
      <CinematicSection id="about-wrapper">
        <About />
      </CinematicSection>
      <CinematicSection id="github-wrapper">
        <GitHubHeatmap />
      </CinematicSection>
      <CinematicSection id="experience-wrapper">
        <Experience />
      </CinematicSection>
      <CinematicSection id="projects-wrapper">
        <Projects />
      </CinematicSection>
      <CinematicSection id="skills-wrapper">
        <Skills />
      </CinematicSection>
      <CinematicSection id="achievements-wrapper">
        <Achievements />
      </CinematicSection>
      <CinematicSection id="terminal-wrapper">
        <TerminalSection />
      </CinematicSection>
      <CinematicSection id="contact-wrapper" disableFadeOut>
        <Contact />
      </CinematicSection>
      <Footer />

      <TerminalOverlay isOpen={terminalOpen} onClose={closeTerminal} />
    </main>
  );
}
```

- [ ] **Step 2: Update layout.tsx to pass terminalOpen to Navbar**

The Navbar needs a way to toggle the terminal overlay. Since Navbar is rendered in `layout.tsx` but state lives in `page.tsx`, we need to move Navbar into `page.tsx` or use an event-based approach. The simplest solution: use a custom event.

Update `app/layout.tsx` — no changes needed to Navbar rendering here (Navbar will listen for custom events internally).

- [ ] **Step 3: Update Navbar to add terminal toggle button**

Replace the entire `components/shared/Navbar.tsx` with:

```tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleTerminalToggle = () => {
    window.dispatchEvent(new CustomEvent("toggle-terminal"));
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full transition-all duration-300",
          scrolled
            ? "bg-surface/80 backdrop-blur-md border border-border shadow-warm"
            : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-8">
          <a
            href="#home"
            className="font-display text-lg font-bold text-text-primary hover:text-accent-primary transition-colors"
            data-hover
          >
            KB.
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-hover
                  className={cn(
                    "relative font-mono text-xs uppercase tracking-wider transition-colors",
                    isActive
                      ? "text-accent-primary"
                      : "text-text-muted hover:text-text-primary"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-primary rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Terminal toggle */}
          <button
            onClick={handleTerminalToggle}
            data-hover
            className="p-2 rounded-full text-text-muted hover:text-accent-primary hover:shadow-glow transition-all"
            aria-label="Toggle terminal"
          >
            <Terminal size={16} />
          </button>

          <a
            href="#contact"
            data-hover
            className="hidden md:block font-display text-sm px-4 py-1.5 rounded-full bg-accent-primary text-bg font-medium hover:shadow-glow transition-shadow"
          >
            Get in Touch
          </a>

          <button
            className="md:hidden text-text-primary"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            data-hover
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-bg/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-text-primary"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              data-hover
            >
              <X size={24} />
            </button>

            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="font-display text-3xl text-text-primary hover:text-accent-primary transition-colors"
                data-hover
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: Compiles successfully

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx components/shared/Navbar.tsx
git commit -m "feat(terminal): integrate TerminalSection and TerminalOverlay into page and navbar"
```

---

### Task 10: Visual polish and final verification

**Files:**
- Possibly modify: `app/globals.css`, `components/terminal/Terminal.tsx`

- [ ] **Step 1: Run dev server and verify visually**

Run: `npm run dev`
Check:
1. Scroll to the Terminal section — neofetch auto-types and renders
2. Type `help` — all commands listed
3. Type `whoami`, `skills`, `projects`, `neofetch` — outputs render correctly
4. Type `cd about` — scrolls to About section
5. Click the `>_` icon in Navbar — fullscreen overlay opens with CRT power-on
6. Type commands in overlay — works independently
7. Press Escape — overlay closes
8. Type `git log` — stylized commits appear
9. Type `clear` — output clears
10. Arrow up/down — history cycling works
11. Tab — autocomplete works
12. Mobile view — terminal renders properly, CRT curvature reduced

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: Compiles successfully with no errors

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "feat(terminal): complete Linux terminal mode with CRT effects, 18 commands, dual mount"
```
