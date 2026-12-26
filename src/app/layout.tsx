import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const siteUrl = "https://whychanged.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhyChanged — It worked yesterday. What changed?",
    template: "%s · WhyChanged",
  },
  description:
    "A local-first CLI that compares a failed command with its last successful run and shows what changed in your project and environment.",
  applicationName: "WhyChanged",
  keywords: [
    "CLI",
    "debugging",
    "developer tools",
    "local-first",
    "environment diagnostics",
    "Rust",
  ],
  openGraph: {
    type: "website",
    siteName: "WhyChanged",
    title: "WhyChanged — It worked yesterday. What changed?",
    description: "Useful context for the command that stopped working.",
    url: siteUrl,
    images: [
      {
        url: "/branding/social-preview.png",
        width: 1280,
        height: 640,
        alt: "WhyChanged Terminal + Diff logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhyChanged — It worked yesterday. What changed?",
    description:
      "A local-first CLI for comparing a failed command with its last successful run.",
    images: [{ url: "/branding/social-preview.png", alt: "WhyChanged Terminal + Diff logo" }],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: {
    google: "sWuS_qA7tVA-1tP-ccEya76Z-EW6W7Pmm8ac_5ecRSs",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0d0d" },
    { media: "(prefers-color-scheme: light)", color: "#f4f4ef" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      lang="en"
      data-theme="dark"
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
