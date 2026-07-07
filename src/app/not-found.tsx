import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-accent-500 text-6xl font-semibold">404</p>
      <h1 className="mt-4">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
        <Link href="/contact" className="btn-outline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Contact us
        </Link>
      </div>
    </main>
  );
}
