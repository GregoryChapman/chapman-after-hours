import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { en, site } from "@/content/en";
import "./globals.css";

// Archivo variable (weight + width axes), bundled locally. SIL Open Font License.
const archivo = localFont({
  src: "./fonts/archivo-var.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: en.meta.title,
  description: en.meta.description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: en.meta.title,
    description: en.meta.description,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: en.meta.title,
    description: en.meta.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1033",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
