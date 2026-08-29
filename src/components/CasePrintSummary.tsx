import { facialTaskLabels } from "@/lib/mock-data";
import type { AssessmentSummary, ReferralCase } from "@/lib/types";

const recommendationLabels = {
  confirm_and_notify: "Confirm and Notify Patient",
  request_in_person_exam: "Request In-Person Exam",
  flag_inconclusive: "Flag as Inconclusive",
} as const;

/** Clean, image-free case record for the print-to-PDF export (see
 * PrintButton) — only rendered visibly under `@media print`. */
export function CasePrintSummary({
  referralCase,
  history,
}: {
  referralCase: ReferralCase;
  history: AssessmentSummary[];
}) {
  const { caseId, patient, assessment, forwardedAt, response } = referralCase;
  const { classificationResult, guidedTaskCaptures } = assessment;

  return (
    <div className="print-only px-2 py-6 text-black">
      <h1 className="text-lg font-bold">
        Facial Palsy Screening — Case Summary
      </h1>
      <p className="mt-1 text-sm">
        Case #{caseId.replace("case-", "")} · Patient {patient.anonymizedId} ·
        Age {patient.ageRange}
      </p>
      <p className="text-sm">
        Forwarded {new Date(forwardedAt).toLocaleString("en-PH")}
      </p>

      <hr className="my-4" />

      <h2 className="text-sm font-bold uppercase">System Classification</h2>
      <table className="mt-2 w-full text-sm">
        <tbody>
          <tr>
            <td className="py-0.5 pr-4">Phase 1</td>
            <td>
              {assessment.phase1Result === "suspected"
                ? "Suspected Facial Palsy"
                : "Healthy"}{" "}
              ({Math.round(assessment.phase1Confidence * 100)}% confidence)
            </td>
          </tr>
          <tr>
            <td className="py-0.5 pr-4">Phase 2</td>
            <td>
              {classificationResult.phase2Result === "possible_central"
                ? "Possible Central"
                : "Likely Peripheral"}{" "}
              ({Math.round(classificationResult.confidenceScore * 100)}%
              confidence)
            </td>
          </tr>
        </tbody>
      </table>

      <h2 className="mt-4 text-sm font-bold uppercase">Region Flags</h2>
      <ul className="mt-1 list-disc pl-5 text-sm">
        {guidedTaskCaptures.map((capture) => (
          <li key={capture.captureId}>
            {facialTaskLabels[capture.taskType]}: {capture.regionFlag}
          </li>
        ))}
      </ul>

      <h2 className="mt-4 text-sm font-bold uppercase">
        Clinician Response
      </h2>
      {response ? (
        <div className="mt-1 text-sm">
          <p>
            <strong>{recommendationLabels[response.recommendation]}</strong> —{" "}
            {response.concordantWithSystem
              ? "matches the system's classification"
              : "does not match the system's classification"}
          </p>
          <p className="mt-1 whitespace-pre-wrap">{response.notes}</p>
          <p className="mt-1 text-xs">
            Responded {new Date(response.respondedAt).toLocaleString("en-PH")}
          </p>
        </div>
      ) : (
        <p className="mt-1 text-sm">Pending review.</p>
      )}

      <h2 className="mt-4 text-sm font-bold uppercase">
        Prior Screenings for This Patient
      </h2>
      {history.length === 0 ? (
        <p className="mt-1 text-sm">None on record.</p>
      ) : (
        <ul className="mt-1 list-disc pl-5 text-sm">
          {history.map((h) => (
            <li key={h.assessmentId}>
              {new Date(h.capturedAt).toLocaleDateString("en-PH")} —{" "}
              {h.phase1Result === "healthy"
                ? "No suspected facial palsy"
                : h.phase2Result === "possible_central"
                  ? "Possible Central pattern"
                  : "Likely Peripheral pattern"}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-6 text-xs">
        This is a decision-support pre-assessment record, not a finalized
        diagnosis. Printed {new Date().toLocaleString("en-PH")}.
      </p>
    </div>
  );
}
