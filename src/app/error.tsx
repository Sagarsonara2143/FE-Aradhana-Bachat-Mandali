"use client";

import { useEffect } from "react";
import { RotateCcw, TriangleAlert } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error);
    }
  }, [error]);

  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-24 text-center">
      <span className="text-error inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <TriangleAlert className="h-7 w-7" aria-hidden="true" />
      </span>
      <h1 className="mt-4">Something went wrong</h1>
      <p className="mt-3 max-w-md text-slate-600">
        We hit an unexpected problem while loading this page. Please try again.
      </p>
      <button type="button" onClick={reset} className="btn-primary mt-8">
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    </main>
  );
}
