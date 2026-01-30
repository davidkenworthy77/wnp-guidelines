"use client";

import Image from "next/image";
import { Download, ExternalLink, FileIcon, Folder } from "lucide-react";
import { cn } from "@/lib/utils";
import { AssetCategory } from "./CategoryFilter";

export interface Asset {
  id: string;
  name: string;
  description: string;
  category: AssetCategory;
  fileType: "zip" | "css" | "svg" | "png" | "jpg" | "link" | "coming-soon";
  filename?: string;
  url?: string;
  path?: string;
}

interface AssetCardProps {
  asset: Asset;
}

function getFileIcon(fileType: Asset["fileType"]) {
  switch (fileType) {
    case "zip":
      return <Folder className="w-8 h-8" />;
    case "link":
      return <ExternalLink className="w-8 h-8" />;
    default:
      return <FileIcon className="w-8 h-8" />;
  }
}

function getFileTypeBadge(fileType: Asset["fileType"]) {
  if (fileType === "coming-soon") {
    return (
      <span className="px-2 py-1 text-xs font-bold uppercase tracking-wider bg-midnight/10 text-midnight/50 rounded">
        Coming soon
      </span>
    );
  }

  const colors: Record<string, string> = {
    zip: "bg-amethyst-light text-amethyst-dark",
    css: "bg-spring-blue-light text-spring-blue-dark",
    svg: "bg-yucca-light text-yucca-dark",
    png: "bg-yucca-light text-yucca-dark",
    jpg: "bg-ochre-light text-ochre-dark",
    link: "bg-ochre-light text-ochre-dark",
  };

  return (
    <span className={cn("px-2 py-1 text-xs font-bold uppercase tracking-wider rounded", colors[fileType])}>
      {fileType}
    </span>
  );
}

function hasImagePreview(fileType: Asset["fileType"]) {
  return ["png", "jpg", "svg"].includes(fileType);
}

export function AssetCard({ asset }: AssetCardProps) {
  const isComingSoon = asset.fileType === "coming-soon";
  const isLink = asset.fileType === "link";
  const showPreview = hasImagePreview(asset.fileType) && asset.filename && asset.path;

  const handleAction = () => {
    if (isComingSoon) return;

    if (isLink && asset.url) {
      window.open(asset.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (asset.filename) {
      const link = document.createElement("a");
      const filePath = asset.path ? `${asset.path}/${asset.filename}` : `/downloads/${asset.filename}`;
      link.href = filePath;
      link.download = asset.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const imagePath = asset.path ? `${asset.path}/${asset.filename}` : `/downloads/${asset.filename}`;
  const isLogo = asset.category === "logos";

  return (
    <div
      className={cn(
        "group relative rounded-card bg-white border border-midnight/10 overflow-hidden transition-all",
        isComingSoon ? "opacity-60" : "hover:shadow-lg hover:border-spring-blue"
      )}
    >
      {/* Preview thumbnail */}
      {showPreview ? (
        <div
          className={cn(
            "relative w-full aspect-[4/3] flex items-center justify-center p-4",
            isLogo ? "bg-sandstone" : "bg-midnight/5"
          )}
        >
          <Image
            src={imagePath}
            alt={asset.name}
            fill
            className={cn(
              "transition-transform group-hover:scale-105",
              isLogo ? "object-contain p-6" : "object-cover"
            )}
          />
          <div className="absolute top-3 right-3">
            {getFileTypeBadge(asset.fileType)}
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between p-6 pb-0">
          <div className={cn("text-midnight/40", isComingSoon && "opacity-50")}>
            {getFileIcon(asset.fileType)}
          </div>
          {getFileTypeBadge(asset.fileType)}
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        <h3 className={cn("text-lg font-bold mb-2", isComingSoon && "text-midnight/50")}>
          {asset.name}
        </h3>
        <p className={cn("text-sm text-midnight/70 mb-4", isComingSoon && "text-midnight/40")}>
          {asset.description}
        </p>

        <button
          onClick={handleAction}
          disabled={isComingSoon}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-3 rounded-card text-button font-bold transition-colors",
            isComingSoon
              ? "bg-midnight/5 text-midnight/30 cursor-not-allowed"
              : "bg-spring-blue-dark text-sandstone hover:bg-spring-blue-dark/90"
          )}
        >
          {isLink ? (
            <>
              <ExternalLink className="w-4 h-4" />
              Open link
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download
            </>
          )}
        </button>
      </div>
    </div>
  );
}
