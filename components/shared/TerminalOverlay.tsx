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
