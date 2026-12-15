import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrawlBytes TaskFlow — Task Management System",
  description:
    "Role-based Task Management System with Turso, file sharing, approvals, and real-time notifications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}
