import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Avenra Senior Residence",
  description: "Avenra Senior Residence",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><SiteShell>{children}<SiteFooter /></SiteShell></body>
    </html>
  );
}
