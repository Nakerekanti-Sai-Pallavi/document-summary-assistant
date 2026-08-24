import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Document Summary Assistant - Smart PDF & OCR AI Summarizer",
  description:
    "An intelligent document analysis application that parses PDFs, extracts text from scanned images via OCR, and generates multi-length executive summaries with actionable improvement suggestions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="antialiased min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
