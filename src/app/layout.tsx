import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maree — Spin in Style",
  description:
    "Maree — premium skirts & frocks in soft, breathable fabrics. Cash on delivery nationwide. Spin in Style.",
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
