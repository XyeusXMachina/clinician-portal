import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { ClassificationBadge } from "@/components/StatusBadge";
import { referralCases } from "@/lib/mock-data";
import type { Phase2Result } from "@/lib/types";

/**
 * Concordance analytics — a portal addition beyond the thesis's basic
 * sections, but it directly implements the thesis's own evaluation
 * metric: Concordance Rate = N(agree) / N(total forwarded cases
 * reviewed) x 100% (Equation 5, Section 3.5). The thesis computes this as
 * part of Clinical Validation Testing (Section 3.13); this page is that
 * same computation surfaced as a live view for the reviewing clinician,
 * broken down by classification since a system that's well-calibrated on
 * one class but not the other is a different finding than an even split.
 */
export default function AnalyticsPage() {
  const reviewed = referralCases.filter((c) => c.response);
  const rate = (subset: typeof reviewed) =>
    subset.length === 0
      ? null
      : Math.round(
          (subset.filter((c) => c.response!.concordantWithSystem).length /
            subset.length) *
            100,
        );

  const overallRate = rate(reviewed);
  const byClassification = (result: Phase2Result) =>
    reviewed.filter((c) => c.assessment.classificationResult.phase2Result === result);

  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TopBar clinicianName="Dr. Reyes" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Concordance Analytics
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          How often the system&apos;s classification matched your validation
          response, across {reviewed.length} reviewed case
          {reviewed.length === 1 ? "" : "s"}.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <RateCard label="Overall Concordance Rate" rate={overallRate} n={reviewed.length} />
          <RateCard
            label="Possible Central"
            rate={rate(byClassification("possible_central"))}
            n={byClassification("possible_central").length}
          />
          <RateCard
            label="Likely Peripheral"
            rate={rate(byClassification("likely_peripheral"))}
            n={byClassification("likely_peripheral").length}
          />
        </div>

        <section className="mt-8">
          <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Reviewed Cases
          </h2>
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-2">Case</th>
                  <th className="px-4 py-2">Classification</th>
                  <th className="px-4 py-2">Concordant</th>
                  <th className="px-4 py-2">Responded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {reviewed.map((c) => (
                  <tr key={c.caseId} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3">
                      <Link
                        href={`/cases/${c.caseId}`}
                        className="font-medium text-teal-700 hover:underline dark:text-teal-400"
                      >
                        #{c.caseId.replace("case-", "")}
                      </Link>
                      <span className="ml-2 text-xs text-slate-400 dark:text-slate-500">
                        {c.patient.anonymizedId}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <ClassificationBadge result={c.assessment.classificationResult.phase2Result} />
                    </td>
                    <td className="px-4 py-3">
                      {c.response!.concordantWithSystem ? (
                        <span className="text-teal-600 dark:text-teal-400">Yes</span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                      {new Date(c.response!.respondedAt).toLocaleDateString("en-PH")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function RateCard({
  label,
  rate,
  n,
}: {
  label: string;
  rate: number | null;
  n: number;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-100">
        {rate === null ? "—" : `${rate}%`}
      </p>
      <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
        {n} reviewed case{n === 1 ? "" : "s"}
      </p>
    </div>
  );
}
