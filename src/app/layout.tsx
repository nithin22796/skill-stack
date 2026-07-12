import type { Metadata } from "next";
import Link from "next/link";
import { Layers } from "lucide-react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ProgressTransfer } from "@/components/progress-transfer";
import { SiteNav } from "@/components/site-nav";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-app-sans",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-app-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skill Stack",
  description: "Structured roadmaps, quizzes, and writing for learning tech, one topic at a time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -top-32 -left-24 size-96 rounded-full bg-primary/25 blur-3xl" />
            <div className="absolute top-1/3 -right-24 size-96 rounded-full bg-[oklch(0.75_0.15_200)]/20 blur-3xl" />
            <div className="absolute bottom-0 left-1/4 size-96 rounded-full bg-[oklch(0.75_0.15_320)]/15 blur-3xl" />
          </div>
          <header className="sticky top-0 z-10 bg-card/95 shadow-sm backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3.5">
              <Link href="/" className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                  <Layers className="size-4.5 text-primary" />
                </span>
                <span className="font-semibold tracking-tight">Skill Stack</span>
              </Link>
              <SiteNav />
              <div className="ml-auto flex items-center gap-2">
                <ProgressTransfer />
                <ThemeToggle />
              </div>
            </nav>
            <div className="h-0.5 w-full bg-gradient-to-r from-primary via-[oklch(0.7_0.15_200)] to-[oklch(0.7_0.15_320)]" />
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
