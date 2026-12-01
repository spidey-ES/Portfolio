'use client';

import { portfolioData } from '../data/portfolioData';

const Skills = () => {
  const { skillCategories, socials } = portfolioData;

  return (
    <div className='mx-auto flex max-w-4xl flex-col gap-5 pb-4 text-[#f5f5f5]'>
      <div className='flex flex-wrap items-end justify-between gap-2 border-b border-[#262626] pb-3'>
        <div>
          <h1 className='text-xl sm:text-2xl font-semibold tracking-tight'>Skills Matrix</h1>
          <p className='mt-1 text-xs text-[#a3a3a3]'>
            Technologies, frameworks, and tools across my workflow.
          </p>
        </div>
        <span className='rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-3 py-1 text-[11px] font-medium text-[#ef4444]'>
          {skillCategories.length} Categories
        </span>
      </div>

      <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
        {skillCategories.map((category) => (
          <section
            key={category.id}
            className='rounded-xl border border-[#262626] bg-[#0c0c0c] p-4 transition duration-200 hover:border-[#dc2626]/60 hover:shadow-[0_0_24px_rgba(220,38,38,0.1)]'>
            <div className='mb-3 flex items-start justify-between gap-2 border-b border-[#262626] pb-2.5'>
              <div>
                <h2 className='text-sm font-semibold text-[#f5f5f5]'>{category.title}</h2>
                <p className='text-[11px] text-[#a3a3a3]'>{category.subtitle}</p>
              </div>
              {category.id === 'tools' ? (
                <a
                  href={socials.leetcodeUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='shrink-0 rounded-md border border-[#dc2626]/50 bg-[#dc2626]/15 px-2.5 py-1 text-[11px] font-medium text-[#ef4444] transition hover:bg-[#dc2626] hover:text-white'>
                  LeetCode ↗
                </a>
              ) : null}
            </div>

            <div className='space-y-2.5'>
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className='flex items-center justify-between gap-3 rounded-lg border border-[#262626] bg-[#121212] px-3 py-2 transition hover:border-[#dc2626]/50'>
                  <div className='min-w-0'>
                    <p className='truncate text-xs font-semibold text-[#f5f5f5]'>{skill.name}</p>
                    {skill.note ? (
                      <p className='truncate text-[11px] text-[#a3a3a3]'>{skill.note}</p>
                    ) : null}
                  </div>
                  <span className='shrink-0 rounded-md border border-[#dc2626]/35 bg-[#dc2626]/10 px-2 py-0.5 text-[10px] font-medium text-[#ef4444]'>
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Skills;
