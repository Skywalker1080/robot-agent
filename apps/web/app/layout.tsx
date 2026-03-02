import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robot Agent",
  description: "Next.js frontend for Robot Agent",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}