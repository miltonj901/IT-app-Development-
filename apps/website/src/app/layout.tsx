import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Futurevision Technologies | Technology that moves you forward",
    template: "%s | Futurevision Technologies",
  },
  description: "Software, websites, business automation, and IT solutions for organizations ready to move forward.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
            <Link href="/" className="text-lg font-black">FUTUREVISION<span className="text-brand">.</span></Link>
            <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm font-semibold sm:gap-5">
              <Link href="/services">Services</Link>
              <Link href="/about">About</Link>
              <Link href="/login" className="hidden sm:inline">Staff</Link>
              <Link href="/contact" className="rounded-full bg-brand px-4 py-2 text-white">Get started</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="mt-20 bg-ink text-slate-300">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <b className="text-white">FUTUREVISION TECHNOLOGIES</b>
            <p className="mt-3 text-sm">One company. Every technology solution. · Memphis, Tennessee</p>
            <Link href="/login" className="mt-4 inline-block text-sm underline">Staff sign in</Link>
            <p className="mt-5 text-xs">© {new Date().getFullYear()} Futurevision Technologies</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
