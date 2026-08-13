import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Shorts Studio",
  description: "Automated faceless YouTube Shorts pipeline",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${robotoMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-mono">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
