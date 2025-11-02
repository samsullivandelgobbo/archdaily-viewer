import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center border border-black p-12">
        <h1 className="text-6xl font-light text-black mb-4">404</h1>
        <h2 className="text-2xl font-light text-black mb-4">
          Project Not Found
        </h2>
        <p className="text-black/60 mb-8 max-w-md text-sm">
          The ArchDaily project you're looking for doesn't exist or couldn't be loaded.
          Please check the URL and try again.
        </p>
        <div className="flex gap-px justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-black text-white hover:bg-black/80 transition text-xs uppercase tracking-wider"
          >
            Go Home
          </Link>
          <a
            href="https://www.archdaily.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-black bg-white text-black hover:bg-black hover:text-white transition text-xs uppercase tracking-wider"
          >
            Visit ArchDaily
          </a>
        </div>
      </div>
    </div>
  );
}
