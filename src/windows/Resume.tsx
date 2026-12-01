'use client';

import { portfolioData } from '../data/portfolioData';

const Resume = () => {
  const { profile } = portfolioData;

  return (
    <div className='mx-auto flex h-full max-w-4xl flex-col gap-4 text-[#f5f5f5]'>
      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] pb-3'>
        <div>
          <h1 className='text-lg sm:text-xl font-semibold tracking-tight'>Resume</h1>
          <p className='text-xs text-[#a3a3a3]'>
            PDF preview ({profile.resumePath}) — replace with your final PDF in public/.
          </p>
        </div>

        <div className='flex items-center gap-2'>
          <a
            href={profile.resumePath}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-lg border border-[#262626] bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#f5f5f5] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
            Open Tab
          </a>
          <a
            href={profile.resumePath}
            download='Satabish_Resume.pdf'
            className='rounded-lg bg-[#dc2626] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#ef4444]'>
            Download PDF
          </a>
        </div>
      </div>

      <div className='min-h-[380px] flex-1 overflow-hidden rounded-xl border border-[#262626] bg-[#0c0c0c]'>
        <iframe
          src={profile.resumePath}
          title={`${profile.name} Resume PDF`}
          className='h-full min-h-[380px] w-full bg-[#111111]'
        />
      </div>
    </div>
  );
};

export default Resume;
