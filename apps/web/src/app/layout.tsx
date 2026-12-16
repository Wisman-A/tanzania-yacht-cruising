import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanzania Yacht Cruising | Find Your Escape",
  description: "Discover private yacht charters, ocean celebrations and island experiences across Tanzania."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sw">
      <body>{children}</body>
    </html>
  );
}
