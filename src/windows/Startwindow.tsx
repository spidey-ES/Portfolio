'use client';

import { useEffect, useRef } from 'react';
import type { AppId } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';

type PinnedApp = {
  id: AppId;
  label: string;
  subtitle: string;
  icon: string;
};

type StartwindowProps = {
  isOpen: boolean;
  pinnedApps: PinnedApp[];
  onLaunchApp: (id: AppId) => void;
  onResetDesktop: () => void;
  onClose: () => void;
};

const Startwindow = ({
  isOpen,
  pinnedApps,
  onLaunchApp,
  onResetDesktop,
  onClose,
}: StartwindowProps) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-start-trigger="true"]')) return;
      if (menuRef.current && !menuRef.current.contains(target)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profile, socials } = portfolioData;

  return (
    <div
      ref={menuRef}
      role='dialog'
      aria-label='Start Menu'
      className='fadeit fixed bottom-[44px] left-1/2 z-[9990] w-[min(92vw,420px)] -translate-x-1/2 overflow-hidden rounded-xl border border-[#262626] bg-[rgba(14,14,14,0.92)] text-[#f5f5f5] shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(220,38,38,0.16)] backdrop-blur-md'>
      {/* Top Header */}
      <div className='flex items-center justify-between border-b border-[#262626] bg-[#0c0c0c]/90 px-4 py-3'>
        <div>
          <p className='text-xs font-semibold text-[#f5f5f5]'>{profile.name} OS</p>
          <p className='text-[11px] text-[#a3a3a3]'>{profile.role}</p>
        </div>
        <span className='rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#ef4444]'>
          Win11 Portfolio
        </span>
      </div>

      {/* Pinned Apps */}
      <div className='p-4'>
        <p className='mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#a3a3a3]'>
          Pinned Apps
        </p>
        <div className='grid grid-cols-3 gap-2'>
          {pinnedApps.map((app) => (
            <button
              key={app.id}
              type='button'
              onClick={() => {
                onLaunchApp(app.id);
                onClose();
              }}
              className='group flex flex-col items-center gap-1.5 rounded-lg border border-[#262626] bg-[#121212] p-2.5 text-center transition hover:border-[#dc2626]/60 hover:bg-[#1a0d0d]'>
              {app.id === 'chrome' ? (
                <img src={app.icon} alt='' className='h-7 w-7 object-contain' />
              ) : (
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  aria-hidden='true'
                  className='h-7 w-7 shrink-0 drop-shadow-[0_2px_6px_rgba(250,204,21,0.22)]'>
                  <path
                    d='M3 6.2C3 5.09543 3.89543 4.2 5 4.2H9.2C9.73043 4.2 10.2391 4.41071 10.6142 4.78579L11.8 6H19C20.1046 6 21 6.89543 21 8V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V6.2Z'
                    fill='#D97706'
                  />
                  <path
                    d='M3 8.5C3 7.67157 3.67157 7 4.5 7H19.5C20.3284 7 21 7.67157 21 8.5V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V8.5Z'
                    fill='#FACC15'
                  />
                  <path
                    d='M4.5 7.75H19.5'
                    stroke='#FEF08A'
                    strokeWidth='0.9'
                    strokeLinecap='round'
                  />
                </svg>
              )}
              <span className='text-xs font-medium text-[#f5f5f5] group-hover:text-[#ef4444]'>
                {app.label}
              </span>
              <span className='line-clamp-1 text-[10px] text-[#737373]'>{app.subtitle}</span>
            </button>
          ))}
        </div>

        {/* Quick Links */}
        <div className='mt-4 border-t border-[#262626] pt-3'>
          <p className='mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#a3a3a3]'>
            Quick Profile Links
          </p>
          <div className='flex flex-wrap gap-2'>
            <a
              href={socials.github}
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-md border border-[#262626] bg-[#121212] px-2.5 py-1 text-[11px] text-[#d4d4d4] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
              GitHub ↗
            </a>
            <a
              href={socials.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-md border border-[#262626] bg-[#121212] px-2.5 py-1 text-[11px] text-[#d4d4d4] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
              LinkedIn ↗
            </a>
            <a
              href={socials.leetcodeUrl}
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-md border border-[#dc2626]/50 bg-[#dc2626]/15 px-2.5 py-1 text-[11px] font-medium text-[#ef4444] transition hover:bg-[#dc2626] hover:text-white'>
              LeetCode ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className='rounded-md border border-[#262626] bg-[#121212] px-2.5 py-1 text-[11px] text-[#d4d4d4] transition hover:border-[#dc2626]/60 hover:text-[#ef4444]'>
              Email ↗
            </a>
          </div>
        </div>
      </div>

      {/* Footer / Power Reset */}
      <div className='flex items-center justify-between border-t border-[#262626] bg-[#0c0c0c]/95 px-4 py-2.5'>
        <div className='flex items-center gap-2'>
          <span className='flex h-6 w-6 items-center justify-center rounded-full border border-[#dc2626]/50 bg-[#dc2626]/20 text-[11px] font-bold text-[#ef4444]'>
            {profile.name.slice(0, 1).toUpperCase()}
          </span>
          <span className='text-xs font-medium text-[#d4d4d4]'>{profile.fullName}</span>
        </div>

        <button
          type='button'
          onClick={() => {
            onResetDesktop();
            onClose();
          }}
          className='inline-flex items-center gap-1.5 rounded-md border border-[#dc2626]/40 bg-[#dc2626]/10 px-2.5 py-1 text-[11px] font-medium text-[#ef4444] transition hover:bg-[#dc2626] hover:text-white'>
          <span>⏻</span>
          <span>Reset Desktop</span>
        </button>
      </div>
    </div>
  );
};

export default Startwindow;
