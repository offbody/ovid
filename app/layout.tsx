import type { Metadata } from "next";
import "./globals.css";
import SiteMotion from "./components/SiteMotion";

export const metadata: Metadata = {
  title: "Ovid Real Estate — Addis Ababa",
  description: "Contemporary residential communities by Ovid Real Estate in Addis Ababa, Ethiopia.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteMotion />
        {children}
      </body>
    </html>
  );
}
