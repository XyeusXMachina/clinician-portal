import { TopBar } from "@/components/TopBar";
import { CaseQueue } from "@/components/CaseQueue";
import { referralCases } from "@/lib/mock-data";

/**
 * Case Review Dashboard (thesis Table 1: "presents forwarded case
 * evidence... pending/reviewed case list"). Search/filter and per-case
 * rendering live in CaseQueue; this page just supplies the full case list
 * and the summary stat tiles, computed from the unfiltered list so they
 * always reflect true totals.
 */
export default function DashboardPage() {
  const pendingCount = referralCases.filter((c) => c.status === "pending").length;
  const reviewedCount = referralCases.filter((c) => c.status === "reviewed").length;
  const urgentCount = referralCases.filter(
    (c) =>
      c.status === "pending" &&
      c.assessment.classificationResult.phase2Result === "possible_central",
  ).length;

  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TopBar clinicianName="Dr. Reyes" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
              Case Review Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Cases forwarded from linked patients&apos; screening results.
            </p>
          </div>
          <div className="flex gap-3">
            <StatTile label="Pending" value={pendingCount} />
            <StatTile label="Urgent" value={urgentCount} tone="urgent" />
            <StatTile label="Reviewed" value={reviewedCount} />
          </div>
        </div>

        <CaseQueue cases={referralCases} />
      </main>
    </div>
  );
}

function StatTile({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "urgent";
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center dark:border-slate-700 dark:bg-slate-900">
      <div
        className={`text-lg font-semibold ${
          tone === "urgent" && value > 0
            ? "text-red-600 dark:text-red-400"
            : "text-slate-900 dark:text-slate-100"
        }`}
      >
        {value}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}
