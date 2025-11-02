import { ParsedProject } from '@/lib/parser';

interface ProjectStatsProps {
  project: ParsedProject;
}

export default function ProjectStats({ project }: ProjectStatsProps) {
  return (
    <div className="bg-white border border-black">
      <div className="border-b border-black p-6">
        <h2 className="text-xs uppercase tracking-wider text-black/40">
          Project Data
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-black">
        <div className="bg-white p-6">
          <div className="text-3xl font-light text-black">
            {project.gallery_images.length}
          </div>
          <div className="text-xs uppercase tracking-wider text-black/40 mt-2">Images</div>
        </div>
        <div className="bg-white p-6">
          <div className="text-3xl font-light text-black">
            {project.metadata.Location || 'N/A'}
          </div>
          <div className="text-xs uppercase tracking-wider text-black/40 mt-2">Location</div>
        </div>
        <div className="bg-white p-6">
          <div className="text-3xl font-light text-black">
            {project.metadata.Category || 'N/A'}
          </div>
          <div className="text-xs uppercase tracking-wider text-black/40 mt-2">Category</div>
        </div>
        <div className="bg-white p-6">
          <div className="text-3xl font-light text-black">
            {project.content ? Math.ceil(project.content.split(' ').length / 200) : '1'}
          </div>
          <div className="text-xs uppercase tracking-wider text-black/40 mt-2">Min Read</div>
        </div>
      </div>

      {/* Metadata Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 border-t border-black">
        {Object.entries(project.metadata).map(([key, value]) => (
          <div key={key} className="flex items-start py-2 border-b border-black/10">
            <span className="text-xs uppercase tracking-wider text-black/40 w-32 flex-shrink-0">
              {key}
            </span>
            <span className="text-sm text-black flex-1">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
