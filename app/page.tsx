"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { extractProjectId } from "@/lib/archdaily";

export default function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleParse = async () => {
    if (!url) return;

    setError(null);

    // Extract project ID from URL
    const projectId = extractProjectId(url);

    if (!projectId) {
      setError("Please enter a valid ArchDaily project URL");
      return;
    }

    // Redirect to project page
    router.push(`/project/${projectId}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleParse();
    }
  };

  const exampleProjects = [
    {
      id: "1034365",
      title: "The House of la Baie de l'Ours",
      architect: "ACDF Architecture",
    },
    {
      id: "1003119",
      title: "Muxarabi House",
      architect: "24 7 Arquitetura",
    },
    {
      id: "989870",
      title: "Joie de Vivre Residential Building",
      architect: "ACDF Architecture",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <main className="relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          {/* Logo/Title */}
          <div className="mb-12 border-b border-black pb-8">
            <h1 className="text-7xl font-light text-black mb-2 tracking-tight">
              ArchDaily Viewer
            </h1>
            <p className="text-base text-black/60 max-w-2xl">
              Transform any ArchDaily project into a clean, shareable page
            </p>
          </div>

          {/* Input Section */}
          <div className="max-w-2xl mb-16">
            <div className="border border-black p-6">
              <div className="flex flex-col sm:flex-row gap-0">
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="https://www.archdaily.com/..."
                  className="flex-1 px-4 py-3 border border-black border-r-0 sm:border-r-0 outline-none focus:bg-black/5 transition text-base"
                />
                <button
                  onClick={handleParse}
                  disabled={!url}
                  className="px-6 py-3 bg-black text-white hover:bg-black/80 disabled:opacity-30 disabled:cursor-not-allowed transition font-medium whitespace-nowrap"
                >
                  View →
                </button>
              </div>

              {/* Error Display */}
              {error && (
                <div className="mt-4 p-3 border border-black bg-black/5 text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Example Projects */}
          <div className="mb-16">
            <p className="text-xs uppercase tracking-wider text-black/40 mb-4">
              Examples
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black">
              {exampleProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => router.push(`/project/${project.id}`)}
                  className="bg-white p-6 hover:bg-black/5 transition text-left group"
                >
                  <h3 className="font-medium text-black group-hover:text-white mb-1 text-sm">
                    {project.title}
                  </h3>
                  <p className="text-xs text-black/40 group-hover:text-white">
                    {project.architect}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black max-w-4xl">
            <div className="bg-white p-6">
              <div className="w-8 h-8 border border-black flex items-center justify-center mb-4">
                <span className="text-xs">⚡</span>
              </div>
              <h3 className="font-medium text-black mb-2 text-sm">
                Instant Parsing
              </h3>
              <p className="text-xs text-black/60 leading-relaxed">
                Get a clean, shareable page in seconds
              </p>
            </div>

            <div className="bg-white p-6">
              <div className="w-8 h-8 border border-black flex items-center justify-center mb-4">
                <span className="text-xs">📐</span>
              </div>
              <h3 className="font-medium text-black mb-2 text-sm">
                High-Res Images
              </h3>
              <p className="text-xs text-black/60 leading-relaxed">
                Automatically upgraded to large format
              </p>
            </div>

            <div className="bg-white p-6">
              <div className="w-8 h-8 border border-black flex items-center justify-center mb-4">
                <span className="text-xs">🔗</span>
              </div>
              <h3 className="font-medium text-black mb-2 text-sm">
                Easy Sharing
              </h3>
              <p className="text-xs text-black/60 leading-relaxed">
                Shareable links with OpenGraph metadata
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-black mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-xs text-black/40">
            Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
