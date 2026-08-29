import Link from "next/link";

export function TopBar({ clinicianName }: { clinicianName?: string }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600 text-sm font-semibold text-white">
            FP
          </span>
          <span className="text-sm font-semibold text-slate-900">
            Clinician Portal
          </span>
        </Link>
        {clinicianName && (
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span>{clinicianName}</span>
            <span className="h-8 w-8 rounded-full bg-slate-200" aria-hidden />
          </div>
        )}
      </div>
    </header>
  );
}
