// src/app/layout.tsx
import React from "react";
import "./globals.css";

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
        {children}
      </body>
    </html>
  );
}