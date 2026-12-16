import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanzania Yacht Cruising | Luxury Yacht Experiences",
  description: "Discover private yacht charters, island escapes and unforgettable ocean experiences along the coast of Tanzania."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sw">
      <body>{children}</body>
    </html>
  );
}
