import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ghadfan Modern Trad. Projects Asstd. | Sohar, Oman",
    template: "%s | Ghadfan Modern"
  },
  description:
    "Ghadfan Modern Trad. Projects Asstd. supports industrial projects in Sohar, Oman with prefabricated steel structures, pipeline fabrication and refinery support works.",
  keywords: [
    "Ghadfan Modern",
    "industrial engineering Oman",
    "steel fabrication Sohar",
    "pipeline fabrication Oman",
    "refinery support works"
  ],
  openGraph: {
    title: "Ghadfan Modern Trad. Projects Asstd. | Sohar, Oman",
    description:
      "Prefabricated steel structures, pipeline fabrication and refinery support works for industrial projects in Sohar, Oman.",
    type: "website",
    locale: "en_OM"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
