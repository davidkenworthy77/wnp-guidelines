"use client";

import { Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/lib/constants";

interface LogoCardProps {
  logo: Logo;
  isDark: boolean;
}

export function LogoCard({ logo, isDark }: LogoCardProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = `/logos/${logo.filename}`;
    link.download = logo.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Determine which logos to show based on background
  const shouldShow = isDark
    ? logo.variant === "white"
    : logo.variant === "color";

  if (!shouldShow && logo.variant) {
    return null;
  }

  return (
    <div
      className={cn(
        "group relative rounded-card p-6 transition-all hover:shadow-lg",
        isDark ? "bg-midnight" : "bg-white border border-midnight/10"
      )}
    >
      <div className="aspect-[3/2] flex items-center justify-center mb-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/logos/${logo.filename}`}
          alt={logo.name}
          className="max-h-full max-w-full object-contain"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              const placeholder = document.createElement("div");
              placeholder.className = cn(
                "flex items-center justify-center text-sm",
                isDark ? "text-sandstone/50" : "text-midnight/50"
              );
              placeholder.textContent = "Asset unavailable";
              parent.appendChild(placeholder);
            }
          }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "text-sm font-medium",
            isDark ? "text-sandstone" : "text-midnight"
          )}
        >
          {logo.name}
        </span>
        <button
          onClick={handleDownload}
          className={cn(
            "p-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity",
            isDark
              ? "hover:bg-sandstone/10 text-sandstone"
              : "hover:bg-midnight/10 text-midnight"
          )}
          title={`Download ${logo.filename}`}
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
