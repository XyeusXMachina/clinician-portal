import type { AssessmentSummary } from "@/lib/types";

/**
 * Past-assessment history for the patient this case belongs to. The
 * thesis reviews a case in isolation (Table 1's "captured evidence
 * viewer" is scoped to one forwarded case); this panel is a portal
 * addition that surfaces the same patient's earlier screenings so a
 * clinician can tell a new pattern from a recurring one — the ER diagram
 * (Figure 8) already models the one-patient-to-many-assessments
 * relationship this reads from.
 */
export function PatientHistoryPanel({
  history,
}: {
  history: AssessmentSummary[];
}) {
  if (history.length === 0) {
    return (
      <p className="text-xs text-slate-400 dark:text-slate-500">
        No prior screenings on record for this patient.
      </p>
    );
  }

  const sorted = [...history].sort(
    (a, b) => new Date(b.capturedAt).getTime() - new Date(a.capturedAt).getTime(),
  );

  return (
    <ol className="flex flex-col gap-3">
      {sorted.map((entry) => (
        <li key={entry.assessmentId} className="flex items-start gap-3">
          <div
            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
              entry.phase1Result === "healthy"
                ? "bg-slate-300 dark:bg-slate-600"
                : entry.phase2Result === "possible_central"
                  ? "bg-red-500"
                  : "bg-teal-500"
            }`}
          />
          <div>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              {entry.phase1Result === "healthy"
                ? "No suspected facial palsy"
                : entry.phase2Result === "possible_central"
                  ? "Possible Central pattern"
                  : "Likely Peripheral pattern"}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              {new Date(entry.capturedAt).toLocaleDateString("en-PH", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
