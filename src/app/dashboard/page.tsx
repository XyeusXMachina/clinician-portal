import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { ClassificationBadge, CaseStatusBadge } from "@/components/StatusBadge";
import { referralCases } from "@/lib/mock-data";

/**
 * Case Review Dashboard (thesis Table 1: "presents forwarded case
 * evidence... pending/reviewed case list"). Possible-central cases are
 * surfaced first regardless of forwarded time — the thesis's own
 * evaluation plan treats a missed central case as the costliest error
 * (Section 3.5, Recall as primary metric), so the queue should reflect
 * that urgency rather than plain chronological order.
 */
export default function DashboardPage() {
  const pending = referralCases
    .filter((c) => c.status === "pending")
    .sort((a, b) => {
      const aUrgent = a.assessment.classificationResult.phase2Result === "possible_central";
      const bUrgent = b.assessment.classificationResult.phase2Result === "possible_central";
      if (aUrgent !== bUrgent) return aUrgent ? -1 : 1;
      return (
        new Date(b.forwardedAt).getTime() - new Date(a.forwardedAt).getTime()
      );
    });
  const reviewed = referralCases.filter((c) => c.status === "reviewed");
  const urgentCount = pending.filter(
    (c) => c.assessment.classificationResult.phase2Result === "possible_central",
  ).length;

  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TopBar clinicianName="Dr. Reyes" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Case Review Dashboard
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Cases forwarded from linked patients&apos; screening results.
            </p>
          </div>
          <div className="flex gap-3">
            <StatTile label="Pending" value={pending.length} />
            <StatTile label="Urgent" value={urgentCount} tone="urgent" />
            <StatTile label="Reviewed" value={reviewed.length} />
          </div>
        </div>

        <Section title="Pending Review">
          <div className="flex flex-col gap-3">
            {pending.map((c) => (
              <CaseRow key={c.caseId} caseId={c.caseId} />
            ))}
          </div>
        </Section>

        <Section title="Reviewed">
          <div className="flex flex-col gap-3">
            {reviewed.map((c) => (
              <CaseRow key={c.caseId} caseId={c.caseId} />
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-semibold text-slate-700">{title}</h2>
      {children}
    </section>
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
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
      <div
        className={`text-lg font-semibold ${
          tone === "urgent" && value > 0 ? "text-red-600" : "text-slate-900"
        }`}
      >
        {value}
      </div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function CaseRow({ caseId }: { caseId: string }) {
  const referralCase = referralCases.find((c) => c.caseId === caseId)!;
  const { patient, assessment, status, forwardedAt } = referralCase;

  return (
    <Link
      href={`/cases/${caseId}`}
      className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 transition hover:border-teal-300 hover:shadow-sm"
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-900">
            Case #{caseId.replace("case-", "")}
          </span>
          <span className="text-xs text-slate-400">
            Patient {patient.anonymizedId}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Forwarded {formatRelativeTime(forwardedAt)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <ClassificationBadge result={assessment.classificationResult.phase2Result} />
        <CaseStatusBadge status={status} />
      </div>
    </Link>
  );
}

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString("en-PH", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
