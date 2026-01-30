"use client";

import Link from "next/link";
import Image from "next/image";
import { navigation } from "@/lib/constants";
import { SidebarItem } from "./SidebarItem";

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-sidebar bg-midnight lg:block">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex items-center justify-center border-b border-sandstone/10 px-4 py-5">
          <Link href="/welcome/evolution" className="block hover:opacity-80 transition-opacity">
            <Image
              src="/logos/wnp-logo-primary.png"
              alt="Western National Parks - Home"
              width={192}
              height={62}
              priority
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto sidebar-scroll py-6">
          {navigation.map((item) => (
            <SidebarItem key={item.href} item={item} onNavigate={onNavigate} />
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sandstone/10 p-4">
          <p className="text-sandstone/40 text-xs text-center">
            Western National Parks
          </p>
        </div>
      </div>
    </aside>
  );
}
