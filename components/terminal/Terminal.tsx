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
