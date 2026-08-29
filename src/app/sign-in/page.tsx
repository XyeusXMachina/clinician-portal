"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * Mirrors Figure 9 of the thesis: work email + password + license number
 * (first-time verification only). Per Section 3.3/3.9, automated
 * credential/license verification is explicitly out of scope for this
 * study — "an open design decision requiring, at minimum, a simple
 * linked-registration model." This form is a faithful mock of that scope:
 * it collects the fields the thesis specifies but does not verify them
 * against anything real.
 */
export default function SignInPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 text-sm font-semibold text-white">
            FP
          </span>
          <h1 className="text-lg font-semibold text-slate-900">
            Clinician Sign In
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Web / tablet access for linked healthcare professionals
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Work Email" htmlFor="email">
            <input
              id="email"
              type="email"
              required
              placeholder="you@hospital.ph"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </Field>

          <Field label="Password" htmlFor="password">
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </Field>

          <Field label="License Number (first-time verification)" htmlFor="license">
            <input
              id="license"
              type="text"
              placeholder="PRC-1234567"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </Field>

          <div className="flex items-center justify-end text-xs">
            <a href="#" className="text-teal-600 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 rounded-lg bg-teal-600 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-relaxed text-slate-400">
          Access is restricted to verified healthcare professionals linked to
          a patient account. Contact your administrator if you need a portal
          invitation.
        </p>
      </div>
    </main>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </span>
      {children}
    </label>
  );
}
