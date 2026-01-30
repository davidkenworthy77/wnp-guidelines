"use client";

import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Color } from "@/lib/constants";

interface ColorSwatchProps {
  color: Color;
  size?: "default" | "large";
}

export function ColorSwatch({ color, size = "default" }: ColorSwatchProps) {
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(color.hex);
      toast.success(`Copied ${color.hex}`, {
        duration: 2000,
      });
    } catch {
      toast.error("Failed to copy");
    }
  };

  const isLight = color.hex === "#F4F2E4" || color.variant === "light";

  return (
    <button
      onClick={copyToClipboard}
      className={cn(
        "group relative overflow-hidden rounded-card transition-all hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-spring-blue-dark focus:ring-offset-2",
        size === "large" ? "aspect-[4/3]" : "aspect-square"
      )}
      style={{ backgroundColor: color.hex }}
      title={`Click to copy ${color.hex}`}
    >
      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-end p-4 transition-opacity",
          isLight ? "text-midnight" : "text-sandstone"
        )}
      >
        <div className="flex items-center justify-between">
          <div className="text-left">
            <p className={cn("font-bold text-sm", size === "large" && "text-base")}>
              {color.name}
            </p>
            <p className={cn("text-xs opacity-80 uppercase tracking-wider", size === "large" && "text-sm")}>
              {color.hex}
            </p>
          </div>
          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>
      </div>
    </button>
  );
}
