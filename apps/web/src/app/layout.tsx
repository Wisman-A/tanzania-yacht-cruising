import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  title: "Tanzania Yacht Cruising | Luxury Yacht Experiences",
  description: "Safari za yacht binafsi, matembezi ya machweo, visiwa, kuogelea baharini, kupiga mbizi na uvuvi nchini Tanzania na Zanzibar.",
  icons: { icon: "/brand/tanzania-yacht-cruising-logo.webp", shortcut: "/brand/tanzania-yacht-cruising-logo.webp" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sw">
      <body>{children}</body>
    </html>
  );
}
