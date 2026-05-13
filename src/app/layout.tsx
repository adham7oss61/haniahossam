import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CONTACT, seoKeywords, settings } from "@/lib/fallback-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: settings.siteTitle,
  description: settings.seoDescription,
  keywords: seoKeywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: settings.siteTitle,
    description: settings.seoDescription,
    url: "/",
    siteName: settings.siteName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: settings.ogImageUrl,
        width: 1920,
        height: 1080,
        alt: "Hania Hossam portfolio cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: settings.siteTitle,
    description: settings.seoDescription,
    images: [settings.ogImageUrl],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/favicon.svg",
  },
  authors: [{ name: CONTACT.name }],
  creator: CONTACT.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--cream)] text-[var(--black)]">
        {children}
      </body>
    </html>
  );
}
