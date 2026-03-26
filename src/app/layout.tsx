import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ChatBot from "@/components/ChatBot";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Personal Portfolio - Desktop (Blue Edition)",
  description: "Engineering Sentience in Code",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} bg-background selection:bg-primary/30 font-sans antialiased`}
      >
        {children}
        <ChatBot />
      </body>
    </html>
  );
}

