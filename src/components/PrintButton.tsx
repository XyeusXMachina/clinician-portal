"use client";

/**
 * Exportable case-summary "PDF": browser print-to-PDF against a
 * print-only stylesheet (see globals.css's `@media print` block and the
 * `.print-only` summary rendered in the case detail page), rather than a
 * bundled PDF-generation library. This is the same mechanism most web
 * EHR/portal case records use for "export/print" — no extra runtime
 * dependency, and it reuses data already on the page instead of
 * duplicating it into a PDF-builder's own template.
 */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
    >
      Export / Print Summary
    </button>
  );
}
