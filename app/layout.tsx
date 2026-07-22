import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
