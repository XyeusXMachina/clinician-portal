# Clinician Portal

Web-based dashboard for the healthcare professional side of the *Mobile
Edge AI Framework for Suspected Facial Palsy Screening and
Central-Peripheral Classification* capstone thesis (MIT, College of
Information Technology and Computing, University of Science and
Technology of Southern Philippines).

The mobile app screens patients on-device and, only for a suspected or
possible-central result with active patient consent, forwards the case
here for a linked clinician to review and validate — this is that review
interface (thesis Section 3.9, Table 1, Figures 3/7/9).

## Stack

Next.js 16 (App Router) + React + TypeScript + Tailwind CSS v4.

## Status

Phase 1 prototype, same posture as the mobile app: real UI, mock data.
There is no backend yet — `src/lib/mock-data.ts` stands in for the
referral-and-communication layer described in the thesis (Section 3.9,
Table 4), the same way the mobile app's `MockScreeningService` stands in
for the real Phase 1/2 classifiers. Sign-in collects the fields the
thesis specifies (work email, password, license number) but does not
verify them against anything real — automated credential/license
verification is explicitly out of scope for the thesis itself
(Section 3.3, System Constraints).

## Pages

- `/sign-in` — clinician sign-in (Figure 9)
- `/dashboard` — case review dashboard: pending cases (possible-central
  first, then by recency) and reviewed cases (Table 1), with search-by-
  patient-ID and classification filtering
- `/cases/[caseId]` — case detail: captured evidence viewer with a
  side-by-side/overlay-slider rest-vs-peak comparison, Phase 2
  attention-map viewer (Grad-CAM overlay + per-task region flags), system
  classification/confidence, patient history (this patient's prior
  screenings), the clinical notes & response module (Figure 3's clinician
  view) including a concordance question, and a print/export button
- `/analytics` — concordance analytics: implements the thesis's own
  Concordance Rate metric (Equation 5) as a live view — overall and
  per-classification agreement rate between the system and the
  clinician's validation responses, plus a table of reviewed cases

Captured frames and Grad-CAM overlays are rendered as labeled
placeholders — no real mesh-image rendering or Grad-CAM generation exists
in this codebase yet (see the capstone thesis scope memory / Sections
3.6-3.7 for what that would require).

### Beyond the thesis's basic sections

A few additions layered on top of what the thesis specifies for the
portal, built this session:

- **Concordance analytics** (`/analytics`) — operationalizes Equation 5
  as a real page, not just an evaluation-chapter formula.
- **Patient history panel** — surfaces a patient's prior assessments on
  the case page, using the one-patient-to-many-assessments relationship
  the ER diagram (Figure 8) already models but the thesis's per-case
  review flow doesn't otherwise show.
- **Rest/peak frame comparison viewer** — side-by-side or an interactive
  overlay slider, reinforcing the two-frame movement comparison that's
  the thesis's central technical contribution.
- **Printable/exportable case summary** — browser print-to-PDF against a
  dedicated print stylesheet (no extra PDF-library dependency).
- **Search and classification filtering** on the dashboard.
- **Dark mode** — a manual, localStorage-persisted toggle (not just
  `prefers-color-scheme`), with no flash of the wrong theme on load.

## Data model

`src/lib/types.ts` mirrors the thesis's entity-relationship diagram
(Figure 8) directly: `HealthcareProfessional`, `Patient`, `Assessment`,
`GuidedTaskCapture`, `ClassificationResult`, `ReferralCase`,
`ClinicianResponse`.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```
