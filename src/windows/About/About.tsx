'use client';

import CountUp from 'react-countup';
import profile from '../../assets/Profile-img.jpg';
import TextType from '../../ReactBits/typeWrite';
import { portfolioData } from '../../data/portfolioData';
import './About.css';

type AboutProps = {
  onOpenResume?: () => void;
};

const About = ({ onOpenResume }: AboutProps) => {
  const { profile: info, socials, achievements, aboutSkillBars, timeline } = portfolioData;

  return (
    <div id='about' className='mx-auto flex max-w-4xl flex-col gap-6 pb-4 text-[#f5f5f5]'>
      {/* Header */}
      <div className='flex flex-col gap-2 border-b border-[#262626] pb-4'>
        <span className='inline-flex w-fit items-center gap-2 rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-3 py-1 text-[11px] font-medium text-[#ef4444]'>
          <span className='h-1.5 w-1.5 rounded-full bg-[#ef4444]' />
          {info.availability}
        </span>
        <h1 className='text-3xl sm:text-4xl font-semibold tracking-tight'>
          <TextType
            text={'About me'}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter='|'
            textColors={['#f5f5f5']}
          />
        </h1>
        <p className='text-xs sm:text-sm text-[#a3a3a3]'>{info.tagline}</p>
        <div className='mt-1 flex flex-wrap items-center gap-2'>
          <a
            href={socials.github}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-md border border-[#262626] bg-[#0c0c0c] px-2.5 py-1 text-[11px] font-medium text-[#d4d4d4] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
            GitHub ↗
          </a>
          <a
            href={socials.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-md border border-[#262626] bg-[#0c0c0c] px-2.5 py-1 text-[11px] font-medium text-[#d4d4d4] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
            LinkedIn ↗
          </a>
          <a
            href={socials.leetcodeUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='rounded-md border border-[#dc2626]/50 bg-[#dc2626]/15 px-2.5 py-1 text-[11px] font-medium text-[#ef4444] transition hover:bg-[#dc2626] hover:text-white'>
            LeetCode ↗
          </a>
        </div>
      </div>

      {/* Bio Card + Resume Actions */}
      <div className='grid grid-cols-1 gap-6 rounded-xl border border-[#262626] bg-[#0c0c0c] p-5 md:grid-cols-[200px_1fr]'>
        <div className='flex flex-col items-center gap-3'>
          <div className='relative h-44 w-44 overflow-hidden rounded-full border-2 border-[#dc2626]/50 shadow-[0_0_24px_rgba(220,38,38,0.2)]'>
            <img
              src={profile.src}
              alt={info.name}
              className='h-full w-full object-cover'
            />
          </div>
          <div className='text-center'>
            <p className='text-sm font-semibold text-[#f5f5f5]'>{info.fullName}</p>
            <p className='text-xs text-[#a3a3a3]'>{info.role}</p>
            <p className='mt-0.5 text-[11px] text-[#737373]'>{info.location}</p>
          </div>
        </div>

        <div className='flex flex-col justify-between gap-5'>
          <div>
            <h2 className='mb-2 text-xs font-semibold uppercase tracking-wider text-[#ef4444]'>
              Developer Bio
            </h2>
            <p className='text-sm leading-relaxed text-[#d4d4d4]'>{info.bio}</p>
          </div>

          {/* Resume Preview & Download */}
          <div className='flex flex-wrap items-center gap-3 pt-1'>
            {onOpenResume ? (
              <button
                type='button'
                onClick={onOpenResume}
                className='inline-flex items-center gap-2 rounded-lg border border-[#dc2626] bg-[#dc2626] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ef4444]'>
                Preview Resume
              </button>
            ) : null}
            <a
              href={info.resumePath}
              download='Satabish_Resume.pdf'
              className='inline-flex items-center gap-2 rounded-lg border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-semibold text-[#f5f5f5] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
              Download Resume (PDF)
            </a>
          </div>
        </div>
      </div>

      {/* Animated Core Skill Bars */}
      <div className='rounded-xl border border-[#262626] bg-[#0c0c0c] p-5'>
        <h2 className='mb-4 text-xs font-semibold uppercase tracking-wider text-[#ef4444]'>
          Core Stack Proficiency
        </h2>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
          {aboutSkillBars.map((bar) => (
            <div key={bar.name}>
              <p className='mb-1.5 text-xs font-medium text-[#d4d4d4]'>{bar.name}</p>
              <div className='h-2 w-full overflow-hidden rounded-full bg-[#1a1a1a]'>
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-[#991b1b] via-[#dc2626] to-[#f87171] ${bar.className}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Experience Timeline */}
      <div className='rounded-xl border border-[#262626] bg-[#0c0c0c] p-5'>
        <h2 className='mb-4 text-xs font-semibold uppercase tracking-wider text-[#ef4444]'>
          Education & Experience Timeline
        </h2>
        <div className='relative space-y-5 border-l border-[#262626] pl-5'>
          {timeline.map((item) => (
            <div key={item.id} className='relative'>
              <span className='absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#0c0c0c] bg-[#ef4444]' />
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <h3 className='text-sm font-semibold text-[#f5f5f5]'>{item.role}</h3>
                <span className='rounded border border-[#262626] bg-[#141414] px-2 py-0.5 text-[11px] text-[#a3a3a3]'>
                  {item.period}
                </span>
              </div>
              <p className='mt-0.5 text-xs font-medium text-[#ef4444]'>{item.organization}</p>
              <p className='mt-1.5 text-xs leading-relaxed text-[#a3a3a3]'>{item.description}</p>
              <div className='mt-2.5 flex flex-wrap gap-1.5'>
                {item.highlights.map((tag) => (
                  <span
                    key={tag}
                    className='rounded-md border border-[#262626] bg-[#141414] px-2 py-0.5 text-[11px] text-[#d4d4d4]'>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
        {achievements.map((item) => (
          <div
            key={item.label}
            className='flex flex-col items-center justify-center rounded-xl border border-[#262626] bg-[#0c0c0c] p-4 text-center transition hover:border-[#dc2626]/60'>
            <div className='bg-gradient-to-r from-[#dc2626] to-[#f87171] bg-clip-text text-3xl font-bold text-transparent'>
              <CountUp start={0} end={item.count} duration={2.5} separator=',' />+
            </div>
            <p className='mt-1 text-xs text-[#a3a3a3]'>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
