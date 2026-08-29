"use client";

import { useState } from "react";
import type { ClinicianRecommendation, ClinicianResponse } from "@/lib/types";

const recommendationLabels: Record<ClinicianRecommendation, string> = {
  confirm_and_notify: "Confirm and Notify Patient",
  request_in_person_exam: "Request In-Person Exam",
  flag_inconclusive: "Flag as Inconclusive",
};

/**
 * Clinical Notes & Response Module (thesis Table 1 / Figure 3). The three
 * actions mirror the "Confirm and Notify Patient" / "Request In-Person
 * Exam" / "Flag as inconclusive" buttons sketched in the Phase 2
 * explainability mockup. No backend exists yet, so submitting just shows
 * a local confirmation — the returned CLINICIAN_RESPONSE this would
 * create is exactly what Section 3.9's data model already defines.
 */
export function ResponseForm({ existing }: { existing?: ClinicianResponse }) {
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [submitted, setSubmitted] = useState<ClinicianRecommendation | null>(
    existing?.recommendation ?? null,
  );

  if (submitted) {
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-5">
        <p className="text-sm font-medium text-teal-800">
          {recommendationLabels[submitted]}
        </p>
        {notes && (
          <p className="mt-2 whitespace-pre-wrap text-sm text-teal-900">
            {notes}
          </p>
        )}
        {existing && (
          <p className="mt-3 text-xs text-teal-600">
            Responded {new Date(existing.respondedAt).toLocaleString("en-PH")}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <label htmlFor="notes" className="text-xs font-medium uppercase tracking-wide text-slate-500">
        Clinical Notes
      </label>
      <textarea
        id="notes"
        rows={4}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Add your assessment or recommendation…"
        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
      />
      <div className="mt-4 flex flex-col gap-2">
        <button
          onClick={() => setSubmitted("confirm_and_notify")}
          className="rounded-lg bg-teal-600 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
        >
          Confirm and Notify Patient
        </button>
        <button
          onClick={() => setSubmitted("request_in_person_exam")}
          className="rounded-lg border border-slate-300 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Request In-Person Exam
        </button>
        <button
          onClick={() => setSubmitted("flag_inconclusive")}
          className="text-center text-xs text-slate-400 hover:underline"
        >
          Flag as inconclusive
        </button>
      </div>
    </div>
  );
}
