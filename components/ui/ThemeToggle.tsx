"use client";

import React, { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = "" }) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Only render after hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent server/client mismatch

  return (
    <div
      className={`inline-flex items-center p-1 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-white/10 shadow-sm ${className}`}
    >
      <button
        onClick={() => setTheme("light")}
        className={`p-2 rounded-full transition-all duration-300 flex items-center justify-center ${
          theme === "light"
            ? "bg-white text-black shadow-sm ring-1 ring-black/5"
            : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
        }`}
        aria-label="Light Mode"
        title="Light Mode"
      >
        <Sun size={16} strokeWidth={2.5} />
      </button>

      <button
        onClick={() => setTheme("system")}
        className={`p-2 rounded-full transition-all duration-300 flex items-center justify-center ${
          theme === "system"
            ? "bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm ring-1 ring-black/5 dark:ring-white/10"
            : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
        }`}
        aria-label="System Mode"
        title="System Mode"
      >
        <Monitor size={16} strokeWidth={2.5} />
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={`p-2 rounded-full transition-all duration-300 flex items-center justify-center ${
          theme === "dark"
            ? "bg-zinc-800 text-white shadow-sm ring-1 ring-white/10"
            : "text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
        }`}
        aria-label="Dark Mode"
        title="Dark Mode"
      >
        <Moon size={16} strokeWidth={2.5} />
      </button>
    </div>
  );
};
