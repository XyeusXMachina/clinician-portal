/**
 * Placeholder for a captured frame / attention-map overlay. No real
 * imagery exists yet — Phase 2 mesh-image rendering and Grad-CAM
 * generation (thesis Sections 3.6-3.7) aren't implemented in either the
 * mobile app or here. This renders a labeled placeholder panel instead of
 * a broken <img>, clearly marked as such.
 */
export function EvidenceFrame({
  label,
  variant = "frame",
}: {
  label: string;
  variant?: "frame" | "attention";
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`flex aspect-square items-center justify-center rounded-xl border ${
          variant === "attention"
            ? "border-teal-200 bg-gradient-to-br from-teal-50 via-white to-red-50"
            : "border-slate-200 bg-slate-100"
        }`}
      >
        <span className="px-4 text-center text-xs text-slate-400">
          {variant === "attention"
            ? "Grad-CAM overlay placeholder"
            : "Captured frame placeholder"}
        </span>
      </div>
      <span className="text-xs font-medium text-slate-600">{label}</span>
    </div>
  );
}
