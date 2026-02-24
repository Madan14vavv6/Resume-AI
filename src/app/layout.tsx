import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KodNest Premium Build System - AI Resume Builder",
  description: "Build your AI Resume Builder step by step with the KodNest Premium Build System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
