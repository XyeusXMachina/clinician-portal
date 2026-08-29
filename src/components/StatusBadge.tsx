import type { CaseStatus, Phase2Result } from "@/lib/types";

/**
 * Color language kept consistent with the mobile app's own result tones
 * (mobile-app/lib/features/results/result_copy.dart): teal for peripheral/
 * calmer results, coral/red reserved as a small accent for the urgent
 * central-pattern case, never a dominant fill.
 */
export function ClassificationBadge({ result }: { result: Phase2Result }) {
  const isCentral = result === "possible_central";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
        isCentral
          ? "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-900"
          : "bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:ring-teal-900"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isCentral ? "bg-red-500" : "bg-teal-500"
        }`}
      />
      {isCentral ? "Possible Central" : "Likely Peripheral"}
    </span>
  );
}

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  const isPending = status === "pending";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
        isPending
          ? "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900"
          : "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700"
      }`}
    >
      {isPending ? "Pending Review" : "Reviewed"}
    </span>
  );
}
