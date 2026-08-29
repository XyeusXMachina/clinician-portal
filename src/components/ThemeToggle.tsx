"use client";

import { useState } from "react";

const STORAGE_KEY = "clinician-portal-theme";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem(STORAGE_KEY, dark ? "dark" : "light");
}

/** Inline script injected before paint (see layout.tsx) so the correct
 * theme applies immediately — no flash of the wrong theme on load. */
export const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('${STORAGE_KEY}');
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`;

export function ThemeToggle() {
  // Lazy initializer (not an effect): by the time this client component's
  // first browser render runs, themeInitScript has already set the class
  // on <html>, so reading it here is correct rather than derived state
  // going stale. The one difference from server-rendered markup (which
  // has no access to localStorage) is a single-character text mismatch,
  // which suppressHydrationWarning is the standard way to accept for
  // exactly this kind of unavoidable server/client theme difference.
  const [dark, setDark] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"),
  );

  return (
    <button
      type="button"
      onClick={() =>
        setDark((prev) => {
          const next = !prev;
          applyTheme(next);
          return next;
        })
      }
      aria-label="Toggle color theme"
      suppressHydrationWarning
      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
    >
      {dark ? "☀" : "☾"}
    </button>
  );
}
