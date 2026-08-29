"use client";

import { useState } from "react";

/**
 * Rest-vs-peak frame comparison for the Captured Evidence Viewer. The
 * thesis's whole Phase 2 design (Section 3.4) hinges on comparing a
 * resting-frame mesh-image against a peak-movement-frame mesh-image
 * within a single stacked input, rather than judging either frame in
 * isolation — this viewer makes that comparison something a clinician can
 * actually interact with, instead of two static side-by-side tiles.
 *
 * Frames are placeholders (no real captured imagery exists yet — see
 * EvidenceFrame's own note), so the two panels use distinguishable
 * placeholder fills purely so the overlay crossfade is visibly doing
 * something.
 */
export function FrameComparisonViewer() {
  const [mode, setMode] = useState<"side-by-side" | "overlay">("side-by-side");
  const [blend, setBlend] = useState(50);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="inline-flex rounded-lg border border-slate-200 p-0.5 text-xs dark:border-slate-700">
          <ModeButton
            label="Side by Side"
            active={mode === "side-by-side"}
            onClick={() => setMode("side-by-side")}
          />
          <ModeButton
            label="Overlay"
            active={mode === "overlay"}
            onClick={() => setMode("overlay")}
          />
        </div>
        {mode === "overlay" && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {blend}% peak
          </span>
        )}
      </div>

      {mode === "side-by-side" ? (
        <div className="grid grid-cols-2 gap-4">
          <FramePanel label="Resting Frame" tone="resting" />
          <FramePanel label="Peak Movement Frame" tone="peak" />
        </div>
      ) : (
        <div>
          <div className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="absolute inset-0">
              <FramePanel label="" tone="resting" bare />
            </div>
            <div
              className="absolute inset-0 transition-opacity"
              style={{ opacity: blend / 100 }}
            >
              <FramePanel label="" tone="peak" bare />
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={blend}
            onChange={(e) => setBlend(Number(e.target.value))}
            aria-label="Blend between resting and peak movement frame"
            className="mt-3 w-full accent-teal-600"
          />
          <div className="flex justify-between text-xs text-slate-400 dark:text-slate-500">
            <span>Resting</span>
            <span>Peak</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ModeButton({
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

function FramePanel({
  label,
  tone,
  bare = false,
}: {
  label: string;
  tone: "resting" | "peak";
  bare?: boolean;
}) {
  const fill =
    tone === "resting"
      ? "bg-slate-100 dark:bg-slate-800"
      : "bg-gradient-to-br from-teal-50 to-teal-100 dark:from-teal-950/40 dark:to-teal-900/30";

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`flex aspect-square items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 ${fill} ${bare ? "h-full rounded-none border-0" : ""}`}
      >
        <span className="px-4 text-center text-xs text-slate-400 dark:text-slate-500">
          {tone === "resting" ? "Resting frame placeholder" : "Peak frame placeholder"}
        </span>
      </div>
      {label && (
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {label}
        </span>
      )}
    </div>
  );
}
