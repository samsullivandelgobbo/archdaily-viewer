import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { parseArchdailyHtml, projectToMarkdown } from '@/lib/parser';
import { fetchArchdailyProject } from '@/lib/archdaily';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import ProjectHeader from '@/components/ProjectHeader';
import ProjectStats from '@/components/ProjectStats';
import ImageCarousel from '@/components/ImageCarousel';
import DownloadButtons from '@/components/DownloadButtons';

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

// Generate metadata for SEO and OpenGraph
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  try {
    const { id } = await params;
    const htmlContent = await fetchArchdailyProject(id);
    const project = parseArchdailyHtml(htmlContent);

    const firstImage = project.gallery_images[0]?.url_large || '';
    const description =
      project.content.slice(0, 160) + (project.content.length > 160 ? '...' : '');

    return {
      title: `${project.title} | ArchDaily Viewer`,
      description: description,
      openGraph: {
        title: project.title,
        description: description,
        images: firstImage ? [{ url: firstImage }] : [],
        type: 'article',
        siteName: 'ArchDaily Viewer',
      },
      twitter: {
        card: 'summary_large_image',
        title: project.title,
        description: description,
        images: firstImage ? [firstImage] : [],
      },
    };
  } catch (error) {
    return {
      title: 'Project Not Found | ArchDaily Viewer',
      description: 'The requested ArchDaily project could not be found.',
    };
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  try {
    const { id } = await params;
    const htmlContent = await fetchArchdailyProject(id);
    const project = parseArchdailyHtml(htmlContent);
    const markdown = projectToMarkdown(project);

    return (
      <div className="min-h-screen bg-white">
        {/* Project Header */}
        <ProjectHeader project={project} projectId={id} />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Download Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs uppercase tracking-wider text-black/40">
                Export Options
              </h2>
            </div>
            <DownloadButtons project={project} projectId={id} />
          </div>

          {/* Image Carousel */}
          {project.gallery_images.length > 0 && (
            <div className="mb-8">
              <ImageCarousel images={project.gallery_images} />
            </div>
          )}

          {/* Project Stats */}
          <ProjectStats project={project} />

          {/* Rendered Content */}
          <div className="bg-white border border-black p-8 mt-8">
            <MarkdownRenderer markdown={markdown} />
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-12 border-t border-black bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center">
              <p className="text-xs text-black/40">
                Parsed from{' '}
                <a
                  href={`https://www.archdaily.com/${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:text-black/60 underline transition"
                >
                  ArchDaily
                </a>
              </p>
              <a
                href="/"
                className="text-xs text-black/40 hover:text-black underline transition"
              >
                Parse another project →
              </a>
            </div>
          </div>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('Error loading project:', error);
    notFound();
  }
}

// Enable static generation for common projects
export const dynamic = 'force-static';
export const revalidate = 604800; // Revalidate once per week (7 days)
