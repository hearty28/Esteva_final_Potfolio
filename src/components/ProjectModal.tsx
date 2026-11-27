import { ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { PortfolioProject } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.repoName}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-2 font-serif text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-[#E6F0EA] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectMockup type={project.mockupType} title={project.title} />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">Overview</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{project.summary}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-950">Architecture Notes</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                {project.architectureNote}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                Key Implementation Details
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-zinc-600">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-5 border-t border-zinc-200 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                Tech Stack
              </h3>
              <div className="mt-2 text-sm font-medium text-zinc-900">
                {project.techStack.join(' · ')}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500 uppercase">
                Repository Files
              </h3>
              <ul className="mt-2 space-y-1 font-mono text-xs text-zinc-600">
                {project.files.map((file) => (
                  <li key={file} className="truncate">
                    {file}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#11221B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <span>View GitHub Source</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
