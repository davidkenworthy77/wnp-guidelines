"use client";

import { cn } from "@/lib/utils";

export type AssetCategory = "all" | "logos" | "colors" | "typography" | "templates" | "photography";

interface CategoryFilterProps {
  activeCategory: AssetCategory;
  onCategoryChange: (category: AssetCategory) => void;
}

const categories: { id: AssetCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "logos", label: "Logos" },
  { id: "colors", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "templates", label: "Templates" },
  { id: "photography", label: "Photography" },
];

export function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={cn(
            "px-4 py-2 rounded-card text-sm font-bold transition-colors",
            activeCategory === category.id
              ? "bg-spring-blue-dark text-sandstone"
              : "bg-white border border-midnight/10 text-midnight hover:border-spring-blue-dark"
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
