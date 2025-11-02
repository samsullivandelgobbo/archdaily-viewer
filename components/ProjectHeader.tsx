'use client';

import { ParsedProject } from '@/lib/parser';
import { useState } from 'react';

interface ProjectHeaderProps {
  project: ParsedProject;
  projectId: string;
}

export default function ProjectHeader({ project, projectId }: ProjectHeaderProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <header className="bg-white border-b border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <a
              href="/"
              className="inline-flex items-center text-xs uppercase tracking-wider text-black/40 hover:text-black mb-6 transition"
            >
              ← Home
            </a>
            <h1 className="text-4xl font-light text-black mb-3 tracking-tight">
              {project.title}
            </h1>
            {project.metadata.Architects && (
              <p className="text-base text-black/60">
                {project.metadata.Architects}
              </p>
            )}
          </div>

          {/* Share Actions */}
          <div className="flex gap-px ml-4">
            <button
              onClick={handleCopyLink}
              className="px-4 py-2 border border-black bg-white hover:bg-black hover:text-white transition text-xs uppercase tracking-wider"
            >
              {copied ? '✓ Copied' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
