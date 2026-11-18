import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mentors' Intelligence | IELTS AI Practice",
  description:
    "AI-powered IELTS practice for Listening, Reading, Writing, and Speaking—with instant band-style feedback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${fraunces.variable} antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <div className="flex-1">{children}</div>

        <footer className="border-t border-border bg-surface mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="font-[family-name:var(--font-fraunces)] text-xl text-foreground">
                  Mentors&apos; Intelligence
                </p>
                <p className="text-sm text-muted mt-1">
                  AI practice for all four IELTS modules
                </p>
              </div>
              <p className="text-sm text-muted">
                &copy; {new Date().getFullYear()} Mentors&apos; Learning Ltd. All
                rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
