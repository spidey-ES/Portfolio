'use client';

import type { ProjectItem } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';

type ProjectsProps = {
  onPreviewInChrome?: (project: ProjectItem) => void;
};

const Projects = ({ onPreviewInChrome }: ProjectsProps) => {
  const { projects } = portfolioData;

  return (
    <div className='mx-auto flex max-w-4xl flex-col gap-5 pb-4 text-[#f5f5f5]'>
      <div className='flex flex-wrap items-end justify-between gap-2 border-b border-[#262626] pb-3'>
        <div>
          <h1 className='text-xl sm:text-2xl font-semibold tracking-tight'>Projects</h1>
          <p className='mt-1 text-xs text-[#a3a3a3]'>
            Selected builds, experiments, and developer tools.
          </p>
        </div>
        <span className='rounded-full border border-[#262626] bg-[#0c0c0c] px-3 py-1 text-[11px] text-[#a3a3a3]'>
          {projects.length} Repositories
        </span>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {projects.map((project) => (
          <article
            key={project.id}
            className='group flex flex-col justify-between overflow-hidden rounded-xl border border-[#262626] bg-[#0c0c0c] transition duration-200 hover:border-[#dc2626]/60 hover:shadow-[0_0_24px_rgba(220,38,38,0.12)]'>
            <div>
              {/* Dark Crimson Project Banner */}
              <div className='relative flex h-28 flex-col justify-between overflow-hidden border-b border-[#262626] bg-gradient-to-br from-[#190808] via-[#0e0e0e] to-[#0a0a0a] p-4'>
                <div
                  aria-hidden='true'
                  className='pointer-events-none absolute inset-0 opacity-20'
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 85% 20%, rgba(239, 68, 68, 0.45), transparent 55%)',
                  }}
                />
                <div className='relative flex items-center justify-between gap-2'>
                  <span className='rounded border border-[#dc2626]/40 bg-[#dc2626]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#ef4444]'>
                    {project.accentLabel}
                  </span>
                  <span className='text-[11px] text-[#a3a3a3]'>{project.category}</span>
                </div>
                <h2 className='relative truncate text-base font-semibold text-[#f5f5f5] group-hover:text-[#ef4444] transition-colors'>
                  {project.title}
                </h2>
              </div>

              {/* Body */}
              <div className='p-4'>
                <p className='text-xs leading-relaxed text-[#a3a3a3]'>{project.summary}</p>
                <div className='mt-3 flex flex-wrap gap-1.5'>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className='rounded-md border border-[#262626] bg-[#141414] px-2 py-0.5 text-[11px] text-[#d4d4d4]'>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className='flex flex-wrap items-center gap-2 border-t border-[#262626] bg-[#0a0a0a] px-4 py-3'>
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#f5f5f5] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
                GitHub Repo
              </a>
              <a
                href={project.liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-1.5 rounded-lg bg-[#dc2626] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#ef4444]'>
                Live Demo
              </a>
              {onPreviewInChrome ? (
                <button
                  type='button'
                  onClick={() => onPreviewInChrome(project)}
                  className='ml-auto text-[11px] font-medium text-[#a3a3a3] underline-offset-2 transition hover:text-[#ef4444] hover:underline'>
                  Open in Chrome
                </button>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Projects;
