import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/navigation/Sidebar";
import { MobileNav } from "@/components/navigation/MobileNav";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "WNP Brand Guidelines | Western National Parks",
  description: "Brand guidelines for Western National Parks. Access logos, colors, typography, and brand assets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Sidebar />
        <MobileNav />
        <main className="min-h-screen bg-sandstone lg:pl-sidebar">
          <div className="mx-auto max-w-content-max px-6 py-12 lg:px-12 lg:py-16 pt-24 lg:pt-16">
            {children}
          </div>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
