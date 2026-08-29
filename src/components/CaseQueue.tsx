"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Phase2Result, ReferralCase } from "@/lib/types";
import { ClassificationBadge, CaseStatusBadge } from "./StatusBadge";

type ClassificationFilter = "all" | Phase2Result;

/**
 * Case list with search (by patient ID) and classification filter — a
 * portal addition beyond the thesis's basic "pending/reviewed case list"
 * (Table 1), useful once a clinician's caseload grows past a handful of
 * cases. Pending cases stay sorted possible-central-first within the
 * filtered set, matching the dashboard's original urgency-first ordering.
 */
export function CaseQueue({ cases }: { cases: ReferralCase[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ClassificationFilter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((c) => {
      const matchesQuery = q === "" || c.patient.anonymizedId.toLowerCase().includes(q);
      const matchesFilter =
        filter === "all" || c.assessment.classificationResult.phase2Result === filter;
      return matchesQuery && matchesFilter;
    });
  }, [cases, query, filter]);

  const pending = filtered
    .filter((c) => c.status === "pending")
    .sort((a, b) => {
      const aUrgent = a.assessment.classificationResult.phase2Result === "possible_central";
      const bUrgent = b.assessment.classificationResult.phase2Result === "possible_central";
      if (aUrgent !== bUrgent) return aUrgent ? -1 : 1;
      return new Date(b.forwardedAt).getTime() - new Date(a.forwardedAt).getTime();
    });
  const reviewed = filtered
    .filter((c) => c.status === "reviewed")
    .sort((a, b) => new Date(b.forwardedAt).getTime() - new Date(a.forwardedAt).getTime());

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by patient ID (e.g. PX-1042)"
          className="w-64 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />
        <div className="inline-flex rounded-lg border border-slate-200 p-0.5 text-xs dark:border-slate-700">
          <FilterButton
            label="All"
            active={filter === "all"}
            onClick={() => setFilter("all")}
          />
          <FilterButton
            label="Possible Central"
            active={filter === "possible_central"}
            onClick={() => setFilter("possible_central")}
          />
          <FilterButton
            label="Likely Peripheral"
            active={filter === "likely_peripheral"}
            onClick={() => setFilter("likely_peripheral")}
          />
        </div>
        {(query || filter !== "all") && (
          <span className="text-xs text-slate-400 dark:text-slate-500">
            {filtered.length} of {cases.length} cases
          </span>
        )}
      </div>

      <Section title="Pending Review">
        {pending.length === 0 ? (
          <EmptyState label="No pending cases match this filter." />
        ) : (
          <div className="flex flex-col gap-3">
            {pending.map((c) => (
              <CaseRow key={c.caseId} referralCase={c} />
            ))}
          </div>
        )}
      </Section>

      <Section title="Reviewed">
        {reviewed.length === 0 ? (
          <EmptyState label="No reviewed cases match this filter." />
        ) : (
          <div className="flex flex-col gap-3">
            {reviewed.map((c) => (
              <CaseRow key={c.caseId} referralCase={c} />
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md px-2.5 py-1 font-medium transition ${
        active
          ? "bg-teal-600 text-white"
          : "text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
      }`}
    >
      {label}
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
        {title}
      </h2>
      {children}
    </section>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <p className="rounded-xl border border-dashed border-slate-200 px-5 py-6 text-center text-sm text-slate-400 dark:border-slate-700 dark:text-slate-500">
      {label}
    </p>
  );
}

function CaseRow({ referralCase }: { referralCase: ReferralCase }) {
  const { caseId, patient, assessment, status, forwardedAt } = referralCase;

  return (
    <Link
      href={`/cases/${caseId}`}
      className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 transition hover:border-teal-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:hover:border-teal-700"
    >
      <div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Case #{caseId.replace("case-", "")}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500">
            Patient {patient.anonymizedId}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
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
  return new Date(iso).toLocaleString("en-PH", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
