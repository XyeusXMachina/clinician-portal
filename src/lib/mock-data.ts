import type {
  AssessmentSummary,
  FacialTaskType,
  ReferralCase,
} from "./types";

/**
 * Phase 1 mock data — mirrors the mobile app's own MockScreeningService
 * pattern (see mobile-app/lib/services/mock/mock_screening_service.dart):
 * deterministic, varied fixtures standing in for the real referral
 * pipeline (Section 3.9), which requires the trained Phase 1/2 models and
 * a live mobile app to actually produce cases.
 */

export const facialTaskLabels: Record<FacialTaskType, string> = {
  eyebrow_raise: "Eyebrow Raise",
  eye_closure: "Eye Closure",
  smile: "Smile",
  mouth_movement: "Mouth Movement",
};

const guidedTasks = (regionFlag: string) =>
  (Object.keys(facialTaskLabels) as FacialTaskType[]).map((taskType, i) => ({
    captureId: `capture-${taskType}`,
    taskType,
    restingFrameUrl: "",
    peakFrameUrl: "",
    videoClipUrl: "",
    regionFlag: i === 0 ? regionFlag : "Unaffected",
  }));

export const referralCases: ReferralCase[] = [
  {
    caseId: "case-1042",
    assessmentId: "assessment-1042",
    status: "pending",
    forwardedAt: "2026-08-29T09:12:00+08:00",
    patient: {
      patientId: "patient-1042",
      anonymizedId: "PX-1042",
      ageRange: "45-54",
      linkedClinicianId: "clinician-1",
    },
    assessment: {
      assessmentId: "assessment-1042",
      patientId: "patient-1042",
      capturedAt: "2026-08-29T09:10:00+08:00",
      phase1Result: "suspected",
      phase1Confidence: 0.87,
      guidedTaskCaptures: guidedTasks("Forehead"),
      classificationResult: {
        resultId: "result-1042",
        phase2Result: "possible_central",
        confidenceScore: 0.81,
        gradcamUrl: "",
      },
    },
  },
  {
    caseId: "case-1038",
    assessmentId: "assessment-1038",
    status: "pending",
    forwardedAt: "2026-08-29T07:45:00+08:00",
    patient: {
      patientId: "patient-1038",
      anonymizedId: "PX-1038",
      ageRange: "25-34",
      linkedClinicianId: "clinician-1",
    },
    assessment: {
      assessmentId: "assessment-1038",
      patientId: "patient-1038",
      capturedAt: "2026-08-29T07:42:00+08:00",
      phase1Result: "suspected",
      phase1Confidence: 0.79,
      guidedTaskCaptures: guidedTasks("Mouth"),
      classificationResult: {
        resultId: "result-1038",
        phase2Result: "likely_peripheral",
        confidenceScore: 0.88,
        gradcamUrl: "",
      },
    },
  },
  {
    caseId: "case-1021",
    assessmentId: "assessment-1021",
    status: "reviewed",
    forwardedAt: "2026-08-27T14:03:00+08:00",
    patient: {
      patientId: "patient-1021",
      anonymizedId: "PX-1021",
      ageRange: "65-74",
      linkedClinicianId: "clinician-1",
    },
    assessment: {
      assessmentId: "assessment-1021",
      patientId: "patient-1021",
      capturedAt: "2026-08-27T14:00:00+08:00",
      phase1Result: "suspected",
      phase1Confidence: 0.91,
      guidedTaskCaptures: guidedTasks("Eyes"),
      classificationResult: {
        resultId: "result-1021",
        phase2Result: "possible_central",
        confidenceScore: 0.74,
        gradcamUrl: "",
      },
    },
    response: {
      responseId: "response-1021",
      caseId: "case-1021",
      notes:
        "Consistent with the system's classification. Referred to neurology for urgent evaluation; patient advised to seek emergency care given accompanying reported symptoms.",
      recommendation: "confirm_and_notify",
      concordantWithSystem: true,
      respondedAt: "2026-08-27T15:20:00+08:00",
    },
  },
  {
    caseId: "case-1014",
    assessmentId: "assessment-1014",
    status: "reviewed",
    forwardedAt: "2026-08-25T10:30:00+08:00",
    patient: {
      patientId: "patient-1014",
      anonymizedId: "PX-1014",
      ageRange: "35-44",
      linkedClinicianId: "clinician-1",
    },
    assessment: {
      assessmentId: "assessment-1014",
      patientId: "patient-1014",
      capturedAt: "2026-08-25T10:28:00+08:00",
      phase1Result: "suspected",
      phase1Confidence: 0.68,
      guidedTaskCaptures: guidedTasks("Mouth"),
      classificationResult: {
        resultId: "result-1014",
        phase2Result: "likely_peripheral",
        confidenceScore: 0.6,
        gradcamUrl: "",
      },
    },
    response: {
      responseId: "response-1014",
      caseId: "case-1014",
      notes:
        "Capture quality was borderline for the mouth-movement task. Recommend an in-person exam before ruling on classification.",
      recommendation: "request_in_person_exam",
      concordantWithSystem: false,
      respondedAt: "2026-08-25T16:05:00+08:00",
    },
  },
  {
    caseId: "case-1005",
    assessmentId: "assessment-1005",
    status: "reviewed",
    forwardedAt: "2026-08-22T08:15:00+08:00",
    patient: {
      patientId: "patient-1042",
      anonymizedId: "PX-1042",
      ageRange: "45-54",
      linkedClinicianId: "clinician-1",
    },
    assessment: {
      assessmentId: "assessment-1005",
      patientId: "patient-1042",
      capturedAt: "2026-08-22T08:12:00+08:00",
      phase1Result: "suspected",
      phase1Confidence: 0.72,
      guidedTaskCaptures: guidedTasks("Forehead"),
      classificationResult: {
        resultId: "result-1005",
        phase2Result: "likely_peripheral",
        confidenceScore: 0.7,
        gradcamUrl: "",
      },
    },
    response: {
      responseId: "response-1005",
      caseId: "case-1005",
      notes:
        "Presentation consistent with early Bell's palsy. Started on oral corticosteroids, follow-up in two weeks.",
      recommendation: "confirm_and_notify",
      concordantWithSystem: true,
      respondedAt: "2026-08-22T11:40:00+08:00",
    },
  },
  {
    caseId: "case-0998",
    assessmentId: "assessment-0998",
    status: "reviewed",
    forwardedAt: "2026-08-19T13:50:00+08:00",
    patient: {
      patientId: "patient-0998",
      anonymizedId: "PX-0998",
      ageRange: "55-64",
      linkedClinicianId: "clinician-1",
    },
    assessment: {
      assessmentId: "assessment-0998",
      patientId: "patient-0998",
      capturedAt: "2026-08-19T13:48:00+08:00",
      phase1Result: "suspected",
      phase1Confidence: 0.83,
      guidedTaskCaptures: guidedTasks("Eyes"),
      classificationResult: {
        resultId: "result-0998",
        phase2Result: "possible_central",
        confidenceScore: 0.69,
        gradcamUrl: "",
      },
    },
    response: {
      responseId: "response-0998",
      caseId: "case-0998",
      notes:
        "On exam, forehead sparing was less clear-cut than the attention map suggested. Treated as peripheral pending follow-up; flagged for the model-development team as a reference case.",
      recommendation: "flag_inconclusive",
      concordantWithSystem: false,
      respondedAt: "2026-08-19T17:30:00+08:00",
    },
  },
];

/**
 * Past-assessment summaries per patient, excluding whatever assessment is
 * the subject of the current case (the case detail page already shows
 * that one in full). Only a couple of demo patients have history — most
 * mock patients are first-time screenings.
 */
export const patientHistory: Record<string, AssessmentSummary[]> = {
  "patient-1042": [
    {
      assessmentId: "assessment-0961",
      capturedAt: "2026-07-30T09:00:00+08:00",
      phase1Result: "healthy",
    },
    {
      assessmentId: "assessment-1005",
      capturedAt: "2026-08-22T08:12:00+08:00",
      phase1Result: "suspected",
      phase2Result: "likely_peripheral",
    },
  ],
  "patient-1038": [
    {
      assessmentId: "assessment-0930",
      capturedAt: "2026-07-15T18:20:00+08:00",
      phase1Result: "healthy",
    },
  ],
};

export function getCaseById(caseId: string): ReferralCase | undefined {
  return referralCases.find((c) => c.caseId === caseId);
}

export function getPatientHistory(
  patientId: string,
  excludeAssessmentId?: string,
): AssessmentSummary[] {
  return (patientHistory[patientId] ?? []).filter(
    (a) => a.assessmentId !== excludeAssessmentId,
  );
}
