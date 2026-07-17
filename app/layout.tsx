import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaslesVPN",
  description: "Fast and secure VPN service for all your needs.",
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
