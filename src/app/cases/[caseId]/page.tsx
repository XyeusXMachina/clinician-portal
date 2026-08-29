import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { ClassificationBadge, CaseStatusBadge } from "@/components/StatusBadge";
import { EvidenceFrame } from "@/components/EvidenceFrame";
import { ResponseForm } from "@/components/ResponseForm";
import { facialTaskLabels, getCaseById } from "@/lib/mock-data";

/**
 * Case detail — combines the Captured Evidence Viewer, Phase 2 Attention
 * Map Viewer, and Clinical Notes & Response Module the thesis specifies
 * for the clinician portal (Table 1; Figure 3's right-hand clinician
 * view). System classification/confidence is shown as decision support,
 * never as a finalized diagnosis, per Section 3.3's User Requirements.
 */
export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ caseId: string }>;
}) {
  const { caseId } = await params;
  const referralCase = getCaseById(caseId);
  if (!referralCase) notFound();

  const { patient, assessment, status, forwardedAt, response } = referralCase;
  const { classificationResult, guidedTaskCaptures } = assessment;
  const primaryTask = guidedTaskCaptures[0];

  return (
    <div className="flex min-h-screen flex-1 flex-col">
      <TopBar clinicianName="Dr. Reyes" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        <Link
          href="/dashboard"
          className="mb-4 inline-block text-sm text-slate-500 hover:text-slate-700"
        >
          ← Back to dashboard
        </Link>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              Case #{caseId.replace("case-", "")}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Patient {patient.anonymizedId} · Age {patient.ageRange} ·
              Forwarded {new Date(forwardedAt).toLocaleString("en-PH")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ClassificationBadge result={classificationResult.phase2Result} />
            <CaseStatusBadge status={status} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <Panel title="Captured Evidence">
              <p className="mb-3 text-xs text-slate-500">
                {facialTaskLabels[primaryTask.taskType]} · region flagged:{" "}
                <span className="font-medium text-slate-700">
                  {primaryTask.regionFlag}
                </span>
              </p>
              <div className="grid grid-cols-2 gap-4">
                <EvidenceFrame label="Resting Frame" />
                <EvidenceFrame label="Peak Movement Frame" />
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-500 hover:bg-slate-50"
              >
                ▶ Guided Task Clip (0:12)
              </button>
            </Panel>

            <Panel title="Phase 2 Attention Map (Central vs. Peripheral)">
              <EvidenceFrame label="Grad-CAM overlay" variant="attention" />
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                Heatmap overlay shows the facial regions with the strongest
                influence on the central/peripheral classification.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {guidedTaskCaptures.map((capture) => (
                  <span
                    key={capture.captureId}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                  >
                    {facialTaskLabels[capture.taskType]}: {capture.regionFlag}
                  </span>
                ))}
              </div>
            </Panel>
          </div>

          <div className="flex flex-col gap-6">
            <Panel title="System Classification">
              <div className="flex flex-col gap-3 text-sm">
                <Row
                  label="Phase 1"
                  value={
                    assessment.phase1Result === "suspected"
                      ? "Suspected Facial Palsy"
                      : "Healthy"
                  }
                />
                <Row
                  label="Phase 2"
                  value={
                    classificationResult.phase2Result === "possible_central"
                      ? "Possible Central"
                      : "Likely Peripheral"
                  }
                />
                <Row
                  label="Confidence"
                  value={`${Math.round(classificationResult.confidenceScore * 100)}%`}
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Decision-support input only — not a finalized diagnosis. Your
                validation response is the authoritative clinical judgment
                for this case.
              </p>
            </Panel>

            <Panel title="Clinical Notes &amp; Response">
              <ResponseForm existing={response} />
            </Panel>
          </div>
        </div>
      </main>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <h2 className="mb-3 text-sm font-semibold text-slate-700">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-900">{value}</span>
    </div>
  );
}
