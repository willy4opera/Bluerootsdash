"use client";
import type React from "react";
import Image from "next/image";
import { useEffect } from "react";

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  useEffect(() => {
    // Prevent any scroll behavior and ensure we're at the top
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    
    // Re-enable scrolling when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="min-h-screen max-h-screen w-full bg-gradient-to-br from-blue-50 to-white overflow-hidden">
      {/* Brand bar */}
      <header className="sticky top-0 z-20 border-b border-blue-100/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center">
            <Image
              src="/Bluerootsmain.webp"
              alt="BlueRoots"
              width={45}
              height={15}
              className="h-auto"
              priority
            />
          </div>
          <div className="flex items-center">
            <Image
              src="/dashboardicon.png"
              alt="Dashboard"
              width={24}
              height={24}
              className="opacity-60 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex h-[calc(100vh-56px)] items-center justify-center px-4 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
