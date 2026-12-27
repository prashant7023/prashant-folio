import type { Metadata, Viewport } from "next";
import { Kumbh_Sans, Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "./components/header-section/Header";
import { ViewProvider } from "@/contexts/ViewContext";
import { profile } from "@/data/portfolio";

const kumbh = Kumbh_Sans({ subsets: ["latin"], variable: "--font-kumbh" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: profile.description,
  keywords: [
    profile.name,
    "full stack developer",
    "backend developer",
    "software developer",
    "competitive programmer",
    "React",
    "Next.js",
    "developer portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.description,
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    creator: "@prashantsh7023",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = { themeColor: "#07111a" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${kumbh.variable} ${syne.variable} font-sans`}>
        <a
          href="#main"
          className="btn fixed left-4 top-4 z-50 -translate-y-24 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <ViewProvider>
          <Header />
          {children}
        </ViewProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
