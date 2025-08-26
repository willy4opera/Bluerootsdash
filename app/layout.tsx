import type React from "react";
import type { Metadata } from 'next';
import { Inter } from "next/font/google";
import { Geist } from "next/font/google";
import { Manrope } from "next/font/google";
import "@/styles/globals.css";
import "./globals.css";
import { headers } from 'next/headers';

import ClientLayout from "./client-layout";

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

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const host = headersList.get('host') || 'localhost:3006';
  const protocol = headersList.get('x-forwarded-proto') || 'http';
  const baseUrl = `${protocol}://${host}`;

  return {
    title: 'Donations Dashboard - Political Fundraising Analytics',
    description: 'Comprehensive political fundraising dashboard with real-time analytics, donor insights, and campaign performance metrics.',
    keywords: ['political fundraising', 'campaign analytics', 'donor management', 'political dashboard', 'fundraising metrics'],
    authors: [{ name: 'Donations Dashboard' }],
    metadataBase: new URL(baseUrl),
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      url: baseUrl,
      title: 'Donations Dashboard - Political Fundraising Analytics',
      description: 'Comprehensive political fundraising dashboard with real-time analytics, donor insights, and campaign performance metrics.',
      images: [
        {
          url: '/dashboard.webp',
          width: 1200,
          height: 630,
          alt: 'Donations Dashboard Preview',
        },
      ],
      siteName: 'Donations Dashboard',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Donations Dashboard - Political Fundraising Analytics',
      description: 'Comprehensive political fundraising dashboard with real-time analytics, donor insights, and campaign performance metrics.',
      images: ['/dashboard.webp'],
    },
    icons: {
      icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
      ],
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
      ],
      other: [
        { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#1f2937' }
      ]
    },
    other: {
      'msapplication-TileColor': '#1f2937',
      'theme-color': '#1f2937'
    }
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
     lang="en"
      className={`${geist.variable} ${manrope.variable} antialiased`}>
      <body className={inter.className}>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
