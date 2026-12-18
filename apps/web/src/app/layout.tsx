import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  title: "Tanzania Yacht Cruising | Luxury Yacht Experiences",
  description: "Private yacht charters, sunset cruises, island trips, snorkelling, diving and fishing experiences in Tanzania and Zanzibar.",
  icons: { icon: "/brand/tanzania-yacht-cruising-logo.webp", shortcut: "/brand/tanzania-yacht-cruising-logo.webp" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
