import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  title: "Tanzania Yacht Cruising | Luxury Yacht Experiences",
  description: "Private yacht charters, sunset cruises, island escapes, swimming, snorkelling and fishing in Tanzania and Zanzibar.",
  icons: { icon: "/brand/tanzania-yacht-cruising-logo.webp", shortcut: "/brand/tanzania-yacht-cruising-logo.webp" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Mbudya_Island_3.jpg/1600px-Mbudya_Island_3.jpg" fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
