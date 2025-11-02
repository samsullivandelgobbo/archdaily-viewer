'use client';

import { useState } from 'react';
import { ParsedProject, projectToMarkdown } from '@/lib/parser';

interface DownloadButtonsProps {
  project: ParsedProject;
  projectId: string;
}

export default function DownloadButtons({ project, projectId }: DownloadButtonsProps) {
  const [downloading, setDownloading] = useState<string | null>(null);

  const downloadMarkdown = () => {
    setDownloading('markdown');
    const markdown = projectToMarkdown(project);
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectId}-${project.title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloading(null), 1000);
  };

  const downloadJSON = () => {
    setDownloading('json');
    const json = JSON.stringify(project, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectId}-data.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloading(null), 1000);
  };

  const downloadImageUrls = () => {
    setDownloading('urls');
    const urls = project.gallery_images
      .map((img, idx) => `${idx + 1}. ${img.url_large}`)
      .join('\n');
    const blob = new Blob([urls], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${projectId}-image-urls.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloading(null), 1000);
  };

  return (
    <div className="flex flex-wrap gap-px">
      <button
        onClick={downloadMarkdown}
        disabled={downloading !== null}
        className="px-4 py-2 bg-black text-white hover:bg-black/80 disabled:opacity-50 transition text-xs uppercase tracking-wider"
      >
        {downloading === 'markdown' ? '✓ Downloaded' : '↓ Markdown'}
      </button>
      <button
        onClick={downloadJSON}
        disabled={downloading !== null}
        className="px-4 py-2 border border-black bg-white text-black hover:bg-black hover:text-white disabled:opacity-50 transition text-xs uppercase tracking-wider"
      >
        {downloading === 'json' ? '✓ Downloaded' : '↓ JSON Data'}
      </button>
      <button
        onClick={downloadImageUrls}
        disabled={downloading !== null}
        className="px-4 py-2 border border-black bg-white text-black hover:bg-black hover:text-white disabled:opacity-50 transition text-xs uppercase tracking-wider"
      >
        {downloading === 'urls' ? '✓ Downloaded' : '↓ Image URLs'}
      </button>
    </div>
  );
}
