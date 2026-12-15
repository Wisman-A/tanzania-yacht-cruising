import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanzania Yacht Cruising",
  description: "Discover and book exceptional yacht experiences in Tanzania."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
