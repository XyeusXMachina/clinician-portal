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
 * explainability mockup. The concordance question is a portal addition
 * beyond that mockup: the thesis's Concordance Rate (Equation 5) compares
 * the clinician's own assessment against the system's classification, and
 * that comparison isn't derivable from which of the three actions was
 * taken — a "confirm" doesn't always mean full agreement, and an
 * "in-person exam" request doesn't always mean disagreement. No backend
 * exists yet, so submitting just shows a local confirmation — the
 * returned CLINICIAN_RESPONSE this would create is exactly what
 * Section 3.9's data model already defines.
 */
export function ResponseForm({ existing }: { existing?: ClinicianResponse }) {
  const [notes, setNotes] = useState(existing?.notes ?? "");
  const [concordant, setConcordant] = useState<boolean | null>(
    existing?.concordantWithSystem ?? null,
  );
  const [submitted, setSubmitted] = useState<ClinicianRecommendation | null>(
    existing?.recommendation ?? null,
  );

  if (submitted) {
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-5 dark:border-teal-800 dark:bg-teal-950/40">
        <p className="text-sm font-medium text-teal-800 dark:text-teal-200">
          {recommendationLabels[submitted]}
        </p>
        {concordant !== null && (
          <p className="mt-1 text-xs text-teal-700 dark:text-teal-300">
            {concordant
              ? "Matches the system's classification"
              : "Does not match the system's classification"}
          </p>
        )}
        {notes && (
          <p className="mt-2 whitespace-pre-wrap text-sm text-teal-900 dark:text-teal-100">
            {notes}
          </p>
        )}
        {existing && (
          <p className="mt-3 text-xs text-teal-600 dark:text-teal-400">
            Responded {new Date(existing.respondedAt).toLocaleString("en-PH")}
          </p>
        )}
      </div>
    );
  }

  const canSubmit = concordant !== null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
      <fieldset>
        <legend className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Does this match your clinical assessment?
        </legend>
        <div className="mt-1.5 flex gap-2">
          <ToggleOption
            label="Matches"
            selected={concordant === true}
            onClick={() => setConcordant(true)}
          />
          <ToggleOption
            label="Does not match"
            selected={concordant === false}
            onClick={() => setConcordant(false)}
          />
        </div>
      </fieldset>

      <label
        htmlFor="notes"
        className="mt-4 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400"
      >
        Clinical Notes
      </label>
      <textarea
        id="notes"
        rows={4}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Add your assessment or recommendation…"
        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
      />

      <div className="mt-4 flex flex-col gap-2">
        <button
          disabled={!canSubmit}
          onClick={() => setSubmitted("confirm_and_notify")}
          className="rounded-lg bg-teal-600 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Confirm and Notify Patient
        </button>
        <button
          disabled={!canSubmit}
          onClick={() => setSubmitted("request_in_person_exam")}
          className="rounded-lg border border-slate-300 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Request In-Person Exam
        </button>
        <button
          disabled={!canSubmit}
          onClick={() => setSubmitted("flag_inconclusive")}
          className="text-center text-xs text-slate-400 hover:underline disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-500"
        >
          Flag as inconclusive
        </button>
      </div>
      {!canSubmit && (
        <p className="mt-2 text-center text-xs text-slate-400 dark:text-slate-500">
          Select whether this matches your assessment to continue.
        </p>
      )}
    </div>
  );
}

function ToggleOption({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${
        selected
          ? "border-teal-500 bg-teal-50 text-teal-700 dark:border-teal-500 dark:bg-teal-950/40 dark:text-teal-300"
          : "border-slate-300 text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
      }`}
    >
      {label}
    </button>
  );
}
