'use client';

import { useEffect, useState } from 'react';
import RingLoader from 'react-spinners/RingLoader';
import type { ProjectItem } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';

type ChromeProps = {
  selectedProjectId?: string | null;
};

const Chrome = ({ selectedProjectId = null }: ChromeProps) => {
  const { bookmarks, projects, profile, socials } = portfolioData;
  const [activeId, setActiveId] = useState<string>(
    selectedProjectId ?? projects[0]?.id ?? 'home'
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedProjectId) {
      setActiveId(selectedProjectId);
    }
  }, [selectedProjectId]);

  const activeProject: ProjectItem | undefined = projects.find((p) => p.id === activeId);
  const activeBookmark = bookmarks.find((b) => b.id === activeId);

  const currentUrl = activeProject
    ? activeProject.liveUrl
    : activeBookmark
      ? activeBookmark.url
      : 'https://portfolio.satabish.dev';

  const handleSelect = (id: string) => {
    setIsLoading(true);
    setActiveId(id);
    setTimeout(() => setIsLoading(false), 260);
  };

  return (
    <div className='mx-auto flex h-full max-w-4xl flex-col gap-3 text-[#f5f5f5]'>
      {/* Browser Toolbar */}
      <div className='flex flex-col gap-2 rounded-xl border border-[#262626] bg-[#0c0c0c] p-2.5'>
        <div className='flex items-center gap-2'>
          <button
            type='button'
            aria-label='Reload preview'
            onClick={() => handleSelect(activeId)}
            className='flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#262626] bg-[#141414] text-xs text-[#a3a3a3] transition hover:border-[#dc2626]/60 hover:text-white'>
            ↻
          </button>

          <div className='flex flex-1 items-center gap-2 overflow-hidden rounded-full border border-[#262626] bg-[#141414] px-3 py-1'>
            <span className='h-2 w-2 shrink-0 rounded-full bg-[#ef4444]' />
            <span className='truncate text-xs text-[#d4d4d4]'>{currentUrl}</span>
          </div>

          <a
            href={currentUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='shrink-0 rounded-lg bg-[#dc2626] px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#ef4444]'>
            Open ↗
          </a>
        </div>

        {/* Bookmarks Bar */}
        <div className='flex flex-wrap items-center gap-1.5 border-t border-[#262626] pt-2'>
          {projects.map((proj) => {
            const isActive = activeId === proj.id;
            return (
              <button
                key={proj.id}
                type='button'
                onClick={() => handleSelect(proj.id)}
                className={`rounded-md border px-2.5 py-1 text-[11px] transition ${
                  isActive
                    ? 'border-[#dc2626] bg-[#dc2626]/20 text-[#ef4444]'
                    : 'border-[#262626] bg-[#141414] text-[#a3a3a3] hover:border-[#dc2626]/50 hover:text-[#f5f5f5]'
                }`}>
                {proj.title}
              </button>
            );
          })}
          {bookmarks
            .filter((b) => b.category === 'Profile')
            .map((bm) => {
              const isActive = activeId === bm.id;
              const isLeetCode = bm.id === 'bm-leetcode';
              return (
                <button
                  key={bm.id}
                  type='button'
                  onClick={() => handleSelect(bm.id)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] transition ${
                    isActive
                      ? 'border-[#dc2626] bg-[#dc2626]/25 font-medium text-[#ef4444]'
                      : isLeetCode
                        ? 'border-[#dc2626]/50 bg-[#dc2626]/15 font-medium text-[#ef4444] hover:bg-[#dc2626] hover:text-white'
                        : 'border-[#262626] bg-[#141414] text-[#a3a3a3] hover:border-[#dc2626]/50 hover:text-[#f5f5f5]'
                  }`}>
                  {bm.title}
                </button>
              );
            })}
        </div>
      </div>

      {/* Browser Viewport */}
      <div className='flex flex-1 flex-col justify-between rounded-xl border border-[#262626] bg-[#0c0c0c] p-5'>
        {isLoading ? (
          <div className='flex min-h-[240px] flex-col items-center justify-center gap-3'>
            <RingLoader color='#ef4444' size={46} />
            <p className='text-xs text-[#a3a3a3]'>Loading bookmark preview...</p>
          </div>
        ) : activeProject ? (
          <div className='flex flex-col gap-4'>
            <div className='flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] pb-3'>
              <div>
                <span className='rounded border border-[#dc2626]/40 bg-[#dc2626]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#ef4444]'>
                  {activeProject.accentLabel}
                </span>
                <h2 className='mt-2 text-lg font-semibold text-[#f5f5f5]'>
                  {activeProject.title}
                </h2>
                <p className='text-xs text-[#a3a3a3]'>{activeProject.category}</p>
              </div>
              <div className='flex gap-2'>
                <a
                  href={activeProject.githubUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='rounded-lg border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#f5f5f5] transition hover:border-[#dc2626]/60'>
                  GitHub Repo ↗
                </a>
                <a
                  href={activeProject.liveUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='rounded-lg bg-[#dc2626] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#ef4444]'>
                  Launch Live Demo ↗
                </a>
              </div>
            </div>

            <div className='rounded-xl border border-[#262626] bg-gradient-to-br from-[#160a0a] via-[#101010] to-[#0a0a0a] p-5'>
              <p className='text-xs font-semibold uppercase tracking-wider text-[#ef4444]'>
                Project Preview Summary
              </p>
              <p className='mt-2 text-sm leading-relaxed text-[#d4d4d4]'>
                {activeProject.summary}
              </p>
              <div className='mt-4 flex flex-wrap gap-2'>
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className='rounded-md border border-[#262626] bg-[#141414] px-2.5 py-1 text-xs text-[#f5f5f5]'>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : activeBookmark ? (
          <div className='flex flex-col gap-4'>
            <h2 className='text-lg font-semibold text-[#f5f5f5]'>{activeBookmark.title}</h2>
            <p className='text-sm text-[#a3a3a3]'>{activeBookmark.description}</p>
            <div className='flex flex-wrap gap-2'>
              <a
                href={activeBookmark.url}
                target='_blank'
                rel='noopener noreferrer'
                className='rounded-lg bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ef4444]'>
                Visit {activeBookmark.title} ↗
              </a>
            </div>
          </div>
        ) : null}

        <div className='mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] pt-3 text-[11px] text-[#737373]'>
          <span>{profile.name} • In-OS Bookmarks & Project Showcase</span>
          <div className='flex gap-3'>
            <a
              href={socials.github}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-[#ef4444]'>
              GitHub
            </a>
            <a
              href={socials.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-[#ef4444]'>
              LinkedIn
            </a>
            <a
              href={socials.leetcodeUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='text-[#ef4444] hover:underline'>
              LeetCode ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chrome;
