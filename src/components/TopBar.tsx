import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar({ clinicianName }: { clinicianName?: string }) {
  return (
    <header className="no-print border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-sm font-semibold text-white">
              FP
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Clinician Portal
            </span>
          </Link>
          {clinicianName && (
            <nav className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <Link href="/dashboard" className="hover:text-slate-900 dark:hover:text-slate-100">
                Dashboard
              </Link>
              <Link href="/analytics" className="hover:text-slate-900 dark:hover:text-slate-100">
                Analytics
              </Link>
            </nav>
          )}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {clinicianName && (
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span>{clinicianName}</span>
              <span
                className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700"
                aria-hidden
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
