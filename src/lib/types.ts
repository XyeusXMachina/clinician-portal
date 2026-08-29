/**
 * Data model mirrors the entity-relationship diagram in the capstone
 * thesis (Figure 8, Section 3.9) — HEALTHCARE_PROFESSIONAL, PATIENT,
 * ASSESSMENT, GUIDED_TASK_CAPTURE, CLASSIFICATION_RESULT, REFERRAL_CASE,
 * CLINICIAN_RESPONSE. Field names follow the thesis's ER diagram directly
 * so this stays traceable back to the source spec.
 */

export type Phase1Result = "healthy" | "suspected";

/**
 * Phase 2 outcome. Thesis Section 2.9 specifies this exact patient-facing
 * wording; the portal mirrors the same two non-healthy states since a
 * healthy result is never forwarded to a clinician in the first place.
 */
export type Phase2Result = "likely_peripheral" | "possible_central";

export type FacialTaskType =
  | "eyebrow_raise"
  | "eye_closure"
  | "smile"
  | "mouth_movement";

export type CaseStatus = "pending" | "reviewed";

export type ClinicianRecommendation =
  | "confirm_and_notify"
  | "request_in_person_exam"
  | "flag_inconclusive";

export interface HealthcareProfessional {
  clinicianId: string;
  fullName: string;
  licenseNumber: string;
  specialty: string;
  email: string;
}

export interface Patient {
  patientId: string;
  /** Displayed in place of any identifying info — see Figure 3's "Patient ID: PX-1042". */
  anonymizedId: string;
  ageRange: string;
  linkedClinicianId: string;
}

export interface GuidedTaskCapture {
  captureId: string;
  taskType: FacialTaskType;
  restingFrameUrl: string;
  peakFrameUrl: string;
  videoClipUrl: string;
  /** Region most affected by this task, e.g. "Forehead", "Eyes", "Mouth". */
  regionFlag: string;
}

export interface ClassificationResult {
  resultId: string;
  phase2Result: Phase2Result;
  confidenceScore: number;
  /** Grad-CAM attention-map overlay for the stacked rest+peak input (Section 3.7). */
  gradcamUrl: string;
}

export interface Assessment {
  assessmentId: string;
  patientId: string;
  capturedAt: string;
  phase1Result: Phase1Result;
  phase1Confidence: number;
  guidedTaskCaptures: GuidedTaskCapture[];
  classificationResult: ClassificationResult;
}

export interface ClinicianResponse {
  responseId: string;
  caseId: string;
  notes: string;
  recommendation: ClinicianRecommendation;
  /**
   * Whether the clinician's own assessment matches the system's Phase 2
   * classification for this case. This is exactly what the thesis's
   * Equation 5 (Concordance Rate) compares — N(agree) / N(total forwarded
   * cases reviewed) — so it's tracked as its own field rather than
   * inferred from `recommendation`, which answers a different question
   * (what happens next, not whether the classification was correct).
   */
  concordantWithSystem: boolean;
  respondedAt: string;
}

/**
 * Lightweight past-assessment record for a patient's history view —
 * summarizes an assessment without the full evidence/capture payload,
 * since the history panel only needs to show the outcome trend. The
 * thesis's ER diagram (Figure 8) models one patient to many assessments;
 * this is that relationship read back out for display.
 */
export interface AssessmentSummary {
  assessmentId: string;
  capturedAt: string;
  phase1Result: Phase1Result;
  phase2Result?: Phase2Result;
}

export interface ReferralCase {
  caseId: string;
  assessmentId: string;
  patient: Patient;
  assessment: Assessment;
  status: CaseStatus;
  forwardedAt: string;
  response?: ClinicianResponse;
}
