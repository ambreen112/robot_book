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
  title: "STEAM Robotics Academy",
  description: "Learn Science, Technology, Engineering, Art, and Math through robotics!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
        <header className="bg-indigo-600 text-white p-5 shadow-lg border-b border-indigo-500">
          <nav className="max-w-4xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-2xl font-black tracking-tight hover:scale-105 transition-transform flex items-center gap-2">
              <span>🤖</span> STEAM Robotics Academy
            </Link>
          </nav>
        </header>

        <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
          {children}
        </main>

        <RobotTutor />

        <footer className="bg-slate-900 text-slate-400 p-6 border-t border-slate-800 text-center text-xs">
          <p>© 2026 STEAM Robotics Academy - A Science, Tech, Engineering, Art, and Math Learning Adventure!</p>
        </footer>
      </body>
    </html>
  );
}
