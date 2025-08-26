"use client";
import type React from "react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile on mount and resize
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // Enable scrolling for mobile devices and smaller screens
    document.body.style.overflow = 'auto';
    
    // Re-enable scrolling when component unmounts (cleanup)
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 to-white">
      {/* Brand bar - Responsive header */}
      <header className="sticky top-0 z-20 border-b border-blue-100/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-12 sm:h-14 md:h-16 max-w-6xl items-center justify-between px-3 sm:px-4 md:px-6">
          <div className="flex items-center">
            <Image
              src="/Bluerootsmain.webp"
              alt="BlueRoots"
              width={isMobile ? 35 : 45}
              height={isMobile ? 12 : 15}
              className="h-auto"
              priority
            />
            {/* Show text label on larger screens */}
            <span className="ml-2 sm:ml-3 text-sm sm:text-base font-semibold text-gray-700 hidden sm:inline">
              Fundraising Platform
            </span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Image
              src="/dashboardicon.png"
              alt="Dashboard"
              width={isMobile ? 20 : 24}
              height={isMobile ? 20 : 24}
              className="opacity-60 hover:opacity-100 transition-opacity"
            />
            <span className="text-xs sm:text-sm text-gray-500 hidden md:inline">
              Analytics
            </span>
          </div>
        </div>
      </header>

      {/* Main content - Enable scrolling and flexible height */}
      <main className="min-h-[calc(100vh-48px)] sm:min-h-[calc(100vh-56px)] md:min-h-[calc(100vh-64px)] flex items-center justify-center px-2 sm:px-4 md:px-6 py-4 sm:py-8">
        <div className="w-full flex items-center justify-center">
          {children}
        </div>
      </main>
    </div>
  );
}
