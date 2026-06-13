import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import RobotTutor from "@/components/RobotTutor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Robotics for Kids",
  description: "Learn all about robots in a fun and interactive way!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-sky-50 font-sans text-slate-900">
        <header className="bg-orange-500 text-white p-4 shadow-md">
          <nav className="max-w-4xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold hover:scale-105 transition-transform">
              🤖 Robotics for Kids
            </Link>
          </nav>
        </header>

        <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
          {children}
        </main>

        <RobotTutor />

        <footer className="bg-slate-800 text-slate-200 p-6 text-center">
          <p>© 2026 Robotics for Kids - A Fun Learning Adventure!</p>
        </footer>
      </body>
    </html>
  );
}
