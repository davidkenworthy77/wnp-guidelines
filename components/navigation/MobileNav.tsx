"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { navigation } from "@/lib/constants";
import { SidebarItem } from "./SidebarItem";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed left-0 right-0 top-0 z-50 flex h-16 items-center justify-between bg-midnight px-4 lg:hidden">
        <Link href="/welcome/evolution" className="block hover:opacity-80 transition-opacity">
          <Image
            src="/logos/wnp-logo-primary.png"
            alt="Western National Parks - Home"
            width={112}
            height={36}
            priority
          />
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-sandstone p-2 hover:bg-sandstone/10 rounded-lg transition-colors"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-midnight/80 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed left-0 top-16 z-50 h-[calc(100vh-4rem)] w-72 transform bg-midnight transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="h-full overflow-y-auto sidebar-scroll py-6">
          {navigation.map((item) => (
            <SidebarItem key={item.href} item={item} onNavigate={handleNavigate} />
          ))}
        </nav>
      </div>
    </>
  );
}
