"use client";
import type React from "react";
import { Inter } from "next/font/google";
import { Geist } from "next/font/google";
import { Manrope } from "next/font/google";
import "@/styles/globals.css";
import "./globals.css";

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/contexts/AuthContext";

const inter = Inter({ subsets: ["latin"] });

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
     lang="en"
      className={`${geist.variable} ${manrope.variable} antialiased`}>
      <head>
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <main className="min-h-screen">{children}</main>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#363636",
                color: "#fff",
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: "#4BB543",
                  secondary: "#fff",
                },
              },
              error: {
                iconTheme: {
                  primary: "#ff3333",
                  secondary: "#fff",
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
