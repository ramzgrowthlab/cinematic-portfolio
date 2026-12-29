import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/", siteName: site.name, type: "profile" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f9f7f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // data-scroll-behavior stops smooth scrolling from fighting the page transitions.
  // The welcome script marks <html> before React arrives, so React is told to expect it.
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
