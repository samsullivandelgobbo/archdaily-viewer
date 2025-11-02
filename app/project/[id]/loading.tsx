export default function Loading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Skeleton */}
      <header className="bg-white border-b border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-4 w-24 bg-black/10 mb-4"></div>
            <div className="h-10 w-3/4 bg-black/10 mb-2"></div>
            <div className="h-6 w-1/4 bg-black/10"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Skeleton */}
        <div className="bg-white border border-black p-6 mb-8 animate-pulse">
          <div className="h-6 w-48 bg-black/10 mb-4"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white p-4 h-24"></div>
            ))}
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="bg-white border border-black p-8 animate-pulse">
          <div className="space-y-4">
            <div className="h-8 bg-black/10 w-3/4"></div>
            <div className="h-4 bg-black/10 w-full"></div>
            <div className="h-4 bg-black/10 w-5/6"></div>
            <div className="h-4 bg-black/10 w-4/6"></div>
            <div className="h-64 bg-black/10 mt-8"></div>
          </div>
        </div>
      </main>
    </div>
  );
}
