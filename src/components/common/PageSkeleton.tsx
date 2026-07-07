// Route-level loading skeleton shown while server data is being fetched
// (visible when the app runs against a live API rather than static mock data).
export function PageSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      {/* Header banner */}
      <div className="bg-primary-900 py-16 md:py-20">
        <div className="container-page">
          <div className="bg-primary-800 h-4 w-24 rounded-full" />
          <div className="bg-primary-800 mt-4 h-10 w-2/3 rounded" />
          <div className="bg-primary-800 mt-4 h-4 w-1/2 rounded" />
        </div>
      </div>

      {/* Content grid */}
      <div className="section container-page">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border-primary-100 rounded-2xl border bg-white p-6">
              <div className="bg-primary-100 h-10 w-10 rounded-xl" />
              <div className="bg-primary-100 mt-4 h-5 w-1/2 rounded" />
              <div className="bg-primary-50 mt-3 h-3 w-full rounded" />
              <div className="bg-primary-50 mt-2 h-3 w-4/5 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
