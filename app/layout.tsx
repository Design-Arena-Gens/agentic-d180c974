import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agentic CRM Dashboard",
  description: "Minimal CRM dashboard for pipeline tracking"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
