import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/ops/Sidebar";
import { ThemeToggle } from "@/components/ops/ThemeToggle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpsCenter AI",
  description: "Multi-agent operations command center",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="min-w-0 flex-1 bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-950 dark:to-emerald-950">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 lg:hidden">
              <div>
                <p className="text-lg font-semibold text-slate-950 dark:text-white">OpsCenter AI</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Agent command layer</p>
              </div>
              <ThemeToggle />
            </div>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
