import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calance Redirect",
  description: "Internal portal for Calance products and applications",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
