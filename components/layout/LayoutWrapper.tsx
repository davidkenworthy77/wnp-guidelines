"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/navigation/Sidebar";
import { MobileNav } from "@/components/navigation/MobileNav";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  if (isHomePage) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Sidebar />
      <MobileNav />
      <main className="min-h-screen bg-sandstone lg:pl-sidebar">
        <div className="mx-auto max-w-content-max px-6 py-12 lg:px-12 lg:py-16 pt-24 lg:pt-16">
          {children}
        </div>
      </main>
    </>
  );
}
