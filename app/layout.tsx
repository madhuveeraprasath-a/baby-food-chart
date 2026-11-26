import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baby's Weekly Food Chart · 18 Months",
  description: "A nutritious, balanced 7-day meal plan for your 18-month-old baby",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
