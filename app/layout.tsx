import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "ArchDaily Viewer - Transform ArchDaily Projects",
  description: "Transform any ArchDaily project into a beautiful, shareable page with clean typography and high-resolution images. Parse, view, and share architectural projects easily.",
  keywords: ["ArchDaily", "Architecture", "Design", "Projects", "Viewer"],
  authors: [{ name: "ArchDaily Viewer" }],
  openGraph: {
    title: "ArchDaily Viewer",
    description: "Transform any ArchDaily project into a beautiful, shareable page",
    type: "website",
    siteName: "ArchDaily Viewer",
  },
  twitter: {
    card: "summary_large_image",
    title: "ArchDaily Viewer",
    description: "Transform any ArchDaily project into a beautiful, shareable page",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
