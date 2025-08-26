import type React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Political Fundraising Dashboard",
  description: "Campaign management and fundraising analytics platform",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <section>{children}</section>;
}
