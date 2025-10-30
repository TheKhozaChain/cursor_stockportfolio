import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stock Portfolio App",
  description: "Track your favorite stocks with real-time data and beautiful charts",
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

