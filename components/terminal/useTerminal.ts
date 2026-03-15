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
    [addOutput, clearOutput, commandHistory, options.onNavigate, requestPassword]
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
