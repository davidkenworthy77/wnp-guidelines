"use client";

import { cn } from "@/lib/utils";

interface BackgroundToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function BackgroundToggle({ isDark, onToggle }: BackgroundToggleProps) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="text-sm font-medium text-midnight/70">Preview background:</span>
      <button
        onClick={onToggle}
        className={cn(
          "relative inline-flex h-8 w-16 items-center rounded-full transition-colors",
          isDark ? "bg-midnight" : "bg-sandstone border border-midnight/20"
        )}
        aria-label={`Switch to ${isDark ? "light" : "dark"} background`}
      >
        <span
          className={cn(
            "inline-block h-6 w-6 transform rounded-full transition-transform",
            isDark
              ? "translate-x-9 bg-sandstone"
              : "translate-x-1 bg-midnight"
          )}
        />
      </button>
      <span className="text-sm text-midnight/50">{isDark ? "Dark" : "Light"}</span>
    </div>
  );
}
