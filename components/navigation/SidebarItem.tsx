"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavItem } from "@/lib/constants";

interface SidebarItemProps {
  item: NavItem;
  onNavigate?: () => void;
}

export function SidebarItem({ item, onNavigate }: SidebarItemProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(() => {
    if (item.children) {
      return item.children.some(child => pathname.startsWith(child.href));
    }
    return false;
  });

  const hasChildren = item.children && item.children.length > 0;
  const isActive = pathname === item.href || (hasChildren && item.children?.some(child => pathname === child.href));
  const isChildActive = (href: string) => pathname === href;

  const handleClick = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  if (hasChildren) {
    return (
      <div className="mb-1">
        <button
          onClick={handleClick}
          className={cn(
            "flex w-full items-center justify-between px-4 py-2 text-sm font-bold uppercase tracking-wider text-sandstone/70 hover:text-sandstone transition-colors",
            isActive && "text-sandstone"
          )}
        >
          <span>{item.label}</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </button>
        {isOpen && (
          <div className="mt-1 ml-4 space-y-1 border-l border-sandstone/20 pl-3">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                onClick={onNavigate}
                className={cn(
                  "block py-1.5 text-sm text-sandstone/60 hover:text-spring-blue-dark transition-colors",
                  isChildActive(child.href) && "text-spring-blue font-medium"
                )}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "block px-4 py-2 text-sm font-bold uppercase tracking-wider text-sandstone/70 hover:text-sandstone transition-colors mb-1",
        isActive && "text-sandstone"
      )}
    >
      {item.label}
    </Link>
  );
}
