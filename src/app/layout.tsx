// src/app/layout.tsx
import React from "react";
import "./globals.css";
import Navbar from "../../components/common/Navbar";
export const metadata = {
  title: "Girly Goodies | Soft Luxury Atelier",
  description: "Curated premium handbags and fine accessories.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* The Navbar will now sit permanently at the top of every page */}
        <Navbar />
        {children}
      </body>
    </html>
  );
}