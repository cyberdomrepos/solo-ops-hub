import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Solo Freelancer Ops Hub",
  description: "Command Center for clients, projects, tasks and revenue",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          {/** Top Navbar*/}
          <header className="border-b border-slate-800">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <span className="text-sm font-semibold tracking-wide text-slate-200">
                Solo Freelancer{" "}
                <span className="text-emerald-400">Ops Hub</span>
              </span>

              <nav className="flex gap-4 text-xs font-medium text-slate-400">
                <span className="text-slate-100">Dashboard</span>
                <span className="hidden sm:inline">Clients</span>
                <span className="hidden sm:inline">Projects</span>
              </nav>
            </div>
          </header>

          {/** Main content container */}
          <main className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
          </main>

          {/* Footer */}
          <footer className="border-t border-slate-900">
            <div className="mx-auto max-w-6xl px-4 py-3 text-xs text-slate-500">
              © {new Date().getFullYear()} Solo Ops Hub - Personal Freelancer
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
