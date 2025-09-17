import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sheeza Fatima | Portfolio",
  description: "Professional portfolio built with Next.js + TailwindCSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">{children}</body>
    </html>
  );
}
