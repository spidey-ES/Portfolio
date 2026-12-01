'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import chromeicon from '../assets/icons8-chrome-48.png';
import githubicon from '../assets/icons8-github-logo-50.png';
import linkedinicon from '../assets/icons8-linkedin-48.png';
import windowsicon from '../assets/icons8-windows-48.png';
import type { AppId } from '../data/portfolioData';
import { portfolioData } from '../data/portfolioData';
import type { WindowInstanceState } from '../windows/types/Types';

type BatteryManagerLike = {
  level: number;
  charging: boolean;
  addEventListener: (type: 'levelchange' | 'chargingchange', listener: () => void) => void;
  removeEventListener: (type: 'levelchange' | 'chargingchange', listener: () => void) => void;
};

type NavigatorWithBattery = Navigator & {
  getBattery?: () => Promise<BatteryManagerLike>;
};

type LanguageOption = {
  code: 'ENG' | 'ENG IN';
  label: string;
  region: string;
};

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ENG', label: 'English (United States)', region: 'US Keyboard' },
  { code: 'ENG IN', label: 'English (India)', region: 'India Keyboard' },
];

type SearchResult = {
  id: string;
  label: string;
  category: 'App' | 'Project' | 'Skill';
  detail: string;
  targetApp: AppId;
  projectId?: string;
};

type TaskbarProps = {
  openWindows: WindowInstanceState[];
  focusedWindowId: AppId | null;
  isStartOpen: boolean;
  onToggleStart: () => void;
  onSelectApp: (id: AppId, projectId?: string) => void;
  onTaskbarWindowClick: (id: AppId) => void;
};

const APP_SEARCH_ITEMS: SearchResult[] = [
  { id: 'app-about', label: 'About', category: 'App', detail: 'Bio, timeline & resume', targetApp: 'about' },
  { id: 'app-projects', label: 'Projects', category: 'App', detail: 'Featured repositories & demos', targetApp: 'projects' },
  { id: 'app-skills', label: 'Skills', category: 'App', detail: 'Tech stack matrix', targetApp: 'skills' },
  { id: 'app-contact', label: 'Contact', category: 'App', detail: 'Form, email & socials', targetApp: 'contact' },
  { id: 'app-resume', label: 'Resume', category: 'App', detail: 'PDF preview & download', targetApp: 'resume' },
  { id: 'app-chrome', label: 'Chrome', category: 'App', detail: 'In-OS bookmarks & live previews', targetApp: 'chrome' },
];

const Taskbar = ({
  openWindows,
  focusedWindowId,
  isStartOpen,
  onToggleStart,
  onSelectApp,
  onTaskbarWindowClick,
}: TaskbarProps) => {
  const [currentDate, setCurrentDate] = useState<Date | null>(null);
  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  // Bottom-right system tray state (client-guarded for zero SSR hydration mismatch)
  const [language, setLanguage] = useState<'ENG' | 'ENG IN'>('ENG');
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [batterySaver, setBatterySaver] = useState(false);
  const [volume, setVolume] = useState(72);
  const [isMuted, setIsMuted] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [isCharging, setIsCharging] = useState(false);

  const langFlyoutRef = useRef<HTMLDivElement>(null);
  const quickSettingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentDate(new Date());
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let mounted = true;
    let batteryRef: BatteryManagerLike | null = null;

    const updateBattery = () => {
      if (!mounted || !batteryRef) return;
      setBatteryLevel(Math.round(batteryRef.level * 100));
      setIsCharging(batteryRef.charging);
    };

    const nav = navigator as NavigatorWithBattery;
    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((battery) => {
          if (!mounted) return;
          batteryRef = battery;
          updateBattery();
          battery.addEventListener('levelchange', updateBattery);
          battery.addEventListener('chargingchange', updateBattery);
        })
        .catch(() => {
          // Keep default 100% fallback on restricted browsers
        });
    }

    return () => {
      mounted = false;
      if (batteryRef) {
        batteryRef.removeEventListener('levelchange', updateBattery);
        batteryRef.removeEventListener('chargingchange', updateBattery);
      }
    };
  }, []);

  useEffect(() => {
    if (!isLangOpen && !isQuickSettingsOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLangOpen(false);
        setIsQuickSettingsOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        isLangOpen &&
        !target.closest('[data-lang-trigger="true"]') &&
        langFlyoutRef.current &&
        !langFlyoutRef.current.contains(target)
      ) {
        setIsLangOpen(false);
      }
      if (
        isQuickSettingsOpen &&
        !target.closest('[data-quick-trigger="true"]') &&
        quickSettingsRef.current &&
        !quickSettingsRef.current.contains(target)
      ) {
        setIsQuickSettingsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isLangOpen, isQuickSettingsOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    return () => window.removeEventListener('pointerdown', handleOutside);
  }, [isSearchOpen]);

  const allSearchItems = useMemo<SearchResult[]>(() => {
    const projectItems: SearchResult[] = portfolioData.projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      category: 'Project',
      detail: p.techStack.join(', '),
      targetApp: 'chrome',
      projectId: p.id,
    }));

    const skillItems: SearchResult[] = portfolioData.skillCategories.flatMap((cat) =>
      cat.skills.map((s) => ({
        id: `skill-${cat.id}-${s.name}`,
        label: s.name,
        category: 'Skill' as const,
        detail: `${cat.title} • ${s.level}`,
        targetApp: 'skills' as const,
      }))
    );

    return [...APP_SEARCH_ITEMS, ...projectItems, ...skillItems];
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allSearchItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.detail.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [query, allSearchItems]);

  const handleChooseResult = (result: SearchResult) => {
    onSelectApp(result.targetApp, result.projectId);
    setQuery('');
    setIsSearchOpen(false);
  };

  const effectiveVolume = isMuted ? 0 : volume;

  const chromeWin = openWindows.find((w) => w.id === 'chrome' && w.isOpen);
  const nonChromeOpenWindows = openWindows.filter((w) => w.isOpen && w.id !== 'chrome');

  return (
    <>
      {/* Language Layout Flyout */}
      {isLangOpen ? (
        <div
          ref={langFlyoutRef}
          role='dialog'
          aria-label='Keyboard layout selector'
          className='fadeit fixed bottom-[42px] right-24 z-[9995] w-60 overflow-hidden rounded-xl border border-[#262626] bg-[rgba(14,14,14,0.88)] p-2 text-[#f5f5f5] shadow-[0_16px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(220,38,38,0.16)] backdrop-blur-md'>
          <p className='px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#a3a3a3]'>
            Keyboard Layout
          </p>
          <div className='mt-1 flex flex-col gap-1'>
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type='button'
                  onClick={() => {
                    setLanguage(opt.code);
                    setIsLangOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left transition ${
                    isSelected
                      ? 'border-[#dc2626]/70 bg-[#dc2626]/15 text-[#f5f5f5]'
                      : 'border-transparent bg-[#141414]/80 text-[#a3a3a3] hover:border-[#262626] hover:text-[#f5f5f5]'
                  }`}>
                  <div>
                    <p className='text-xs font-medium'>{opt.label}</p>
                    <p className='text-[10px] text-[#a3a3a3]'>{opt.region}</p>
                  </div>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      isSelected
                        ? 'bg-[#dc2626] text-white'
                        : 'bg-[#262626] text-[#a3a3a3]'
                    }`}>
                    {opt.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Quick Settings Flyout */}
      {isQuickSettingsOpen ? (
        <div
          ref={quickSettingsRef}
          role='dialog'
          aria-label='Quick Settings'
          className='fadeit fixed bottom-[42px] right-3 z-[9995] w-[300px] overflow-hidden rounded-xl border border-[#262626] bg-[rgba(14,14,14,0.88)] text-[#f5f5f5] shadow-[0_18px_44px_rgba(0,0,0,0.88),0_0_28px_rgba(220,38,38,0.18)] backdrop-blur-md'>
          <div className='p-3.5'>
            {/* Quick Toggle Tiles */}
            <div className='grid grid-cols-2 gap-2'>
              <button
                type='button'
                onClick={() => setWifiEnabled((prev) => !prev)}
                className={`flex flex-col items-start gap-2 rounded-lg border p-2.5 text-left transition ${
                  wifiEnabled
                    ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-[0_0_16px_rgba(220,38,38,0.28)]'
                    : 'border-[#262626] bg-[#141414] text-[#a3a3a3] hover:border-[#dc2626]/50 hover:text-[#f5f5f5]'
                }`}>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                  <path
                    d='M2.5 8.5C8 3.5 16 3.5 21.5 8.5M6 12C9.5 8.8 14.5 8.8 18 12M9.5 15.5C11 14.2 13 14.2 14.5 15.5'
                    stroke='currentColor'
                    strokeWidth='1.8'
                    strokeLinecap='round'
                  />
                  <circle cx='12' cy='18.5' r='1.3' fill='currentColor' />
                  {!wifiEnabled ? (
                    <path
                      d='M4 4L20 20'
                      stroke='currentColor'
                      strokeWidth='1.8'
                      strokeLinecap='round'
                    />
                  ) : null}
                </svg>
                <div>
                  <p className='text-xs font-semibold'>Wi-Fi</p>
                  <p className={`text-[10px] ${wifiEnabled ? 'text-white/85' : 'text-[#a3a3a3]'}`}>
                    {wifiEnabled ? 'Connected' : 'Disconnected'}
                  </p>
                </div>
              </button>

              <button
                type='button'
                onClick={() => setBatterySaver((prev) => !prev)}
                className={`flex flex-col items-start gap-2 rounded-lg border p-2.5 text-left transition ${
                  batterySaver
                    ? 'border-[#dc2626] bg-[#dc2626] text-white shadow-[0_0_16px_rgba(220,38,38,0.28)]'
                    : 'border-[#262626] bg-[#141414] text-[#a3a3a3] hover:border-[#dc2626]/50 hover:text-[#f5f5f5]'
                }`}>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                  <rect
                    x='2.5'
                    y='7'
                    width='17'
                    height='10'
                    rx='2'
                    stroke='currentColor'
                    strokeWidth='1.7'
                  />
                  <path d='M21.5 10.5V13.5' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
                  <path
                    d='M11.5 9.2L9.5 12H12.2L10.5 14.8'
                    stroke='currentColor'
                    strokeWidth='1.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
                <div>
                  <p className='text-xs font-semibold'>Battery Saver</p>
                  <p className={`text-[10px] ${batterySaver ? 'text-white/85' : 'text-[#a3a3a3]'}`}>
                    {batterySaver ? 'Active' : 'Off'}
                  </p>
                </div>
              </button>
            </div>

            {/* Volume Slider */}
            <div className='mt-3.5 rounded-lg border border-[#262626] bg-[#0c0c0c] p-2.5'>
              <div className='flex items-center gap-2.5'>
                <button
                  type='button'
                  aria-label={effectiveVolume === 0 ? 'Unmute volume' : 'Mute volume'}
                  onClick={() => setIsMuted((prev) => !prev)}
                  className='flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#f5f5f5] transition hover:bg-white/10 hover:text-[#ef4444]'>
                  {effectiveVolume === 0 ? (
                    <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                      <path
                        d='M11 5L6 9H3V15H6L11 19V5Z'
                        stroke='currentColor'
                        strokeWidth='1.7'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M16 9.5L21 14.5M21 9.5L16 14.5'
                        stroke='#ef4444'
                        strokeWidth='1.8'
                        strokeLinecap='round'
                      />
                    </svg>
                  ) : (
                    <svg width='16' height='16' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                      <path
                        d='M11 5L6 9H3V15H6L11 19V5Z'
                        stroke='currentColor'
                        strokeWidth='1.7'
                        strokeLinejoin='round'
                      />
                      <path
                        d='M15.5 9.5C16.8 10.8 16.8 13.2 15.5 14.5'
                        stroke='currentColor'
                        strokeWidth='1.7'
                        strokeLinecap='round'
                      />
                      {effectiveVolume > 45 ? (
                        <path
                          d='M18.5 7C21 9.8 21 14.2 18.5 17'
                          stroke='currentColor'
                          strokeWidth='1.7'
                          strokeLinecap='round'
                        />
                      ) : null}
                    </svg>
                  )}
                </button>

                <input
                  type='range'
                  min={0}
                  max={100}
                  value={effectiveVolume}
                  aria-label='Master volume'
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setVolume(next);
                    setIsMuted(next === 0);
                  }}
                  style={{
                    background: `linear-gradient(to right, #dc2626 ${effectiveVolume}%, #262626 ${effectiveVolume}%)`,
                  }}
                  className='h-1.5 flex-1 cursor-pointer rounded-full accent-[#dc2626]'
                />

                <span className='w-8 text-right text-[11px] font-medium tabular-nums text-[#a3a3a3]'>
                  {effectiveVolume}%
                </span>
              </div>
            </div>
          </div>

          {/* Battery Footer */}
          <div className='flex items-center justify-between border-t border-[#262626] bg-[#0c0c0c]/95 px-3.5 py-2 text-[11px]'>
            <div className='flex items-center gap-2 text-[#f5f5f5]'>
              <span className='h-2 w-2 rounded-full bg-[#ef4444]' />
              <span className='font-medium tabular-nums'>{batteryLevel}%</span>
              <span className='text-[#a3a3a3]'>
                {isCharging ? 'Charging' : batterySaver ? 'Battery Saver' : 'Battery'}
              </span>
            </div>
            <span className='text-[10px] text-[#a3a3a3]'>Quick Settings</span>
          </div>
        </div>
      ) : null}

      {/* Floating Search Results Popup */}
      {isSearchOpen && query.trim().length > 0 ? (
        <div
          ref={searchWrapperRef}
          className='fadeit fixed bottom-[42px] left-1/2 z-[9995] w-[min(92vw,340px)] -translate-x-1/2 overflow-hidden rounded-xl border border-[#262626] bg-[rgba(14,14,14,0.92)] text-[#f5f5f5] shadow-[0_16px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(220,38,38,0.16)] backdrop-blur-md'>
          <div className='border-b border-[#262626] bg-[#0c0c0c] px-3 py-2 text-[11px] font-medium text-[#a3a3a3]'>
            Search Results ({filteredResults.length})
          </div>
          {filteredResults.length > 0 ? (
            <ul className='os-scroll max-h-64 divide-y divide-[#262626]/70 overflow-y-auto'>
              {filteredResults.map((item) => (
                <li key={item.id}>
                  <button
                    type='button'
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleChooseResult(item);
                    }}
                    className='flex w-full items-center justify-between gap-2 px-3 py-2 text-left transition hover:bg-[#dc2626]/15'>
                    <div className='min-w-0'>
                      <p className='truncate text-xs font-medium text-[#f5f5f5]'>
                        {item.label}
                      </p>
                      <p className='truncate text-[10px] text-[#a3a3a3]'>{item.detail}</p>
                    </div>
                    <span className='shrink-0 rounded border border-[#dc2626]/40 bg-[#dc2626]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#ef4444]'>
                      {item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className='px-3 py-4 text-center text-xs text-[#a3a3a3]'>
              No matching apps, projects, or skills.
            </div>
          )}
        </div>
      ) : null}

      {/* Bottom Centered Windows 11 Taskbar */}
      <div className='fixed bottom-0 z-[9980] flex h-[35px] w-full flex-row items-center justify-center bg-gradient-to-r from-red-500 via-black via-60% to-red-400 shadow'>
        {/* Active / Minimized App Indicators (left side, preserves centered core icons) */}
        {nonChromeOpenWindows.length > 0 ? (
          <div className='fixed left-2 hidden h-[35px] items-center gap-1 md:flex'>
            {nonChromeOpenWindows.map((win) => {
              const isFocused = focusedWindowId === win.id && !win.isMinimized;
              return (
                <button
                  key={win.id}
                  type='button'
                  onClick={() => onTaskbarWindowClick(win.id)}
                  title={`${win.title}${win.isMinimized ? ' (Minimized)' : ''}`}
                  className={`relative flex h-[26px] items-center gap-1.5 rounded px-2 text-[11px] transition ${
                    isFocused
                      ? 'border border-[#dc2626]/50 bg-[#0c0c0c]/90 text-[#f5f5f5]'
                      : win.isMinimized
                        ? 'border border-[#262626] bg-black/50 text-[#a3a3a3] hover:text-white'
                        : 'border border-[#262626] bg-[#0c0c0c]/75 text-[#d4d4d4] hover:border-[#dc2626]/40'
                  }`}>
                  <img src={win.icon} alt='' className='h-3.5 w-3.5 object-contain' />
                  <span className='max-w-[72px] truncate'>{win.title}</span>
                  <span
                    className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full transition-all ${
                      isFocused
                        ? 'w-4 bg-[#ef4444]'
                        : 'w-1.5 bg-[#a3a3a3]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Core Centered Taskbar Icons & Search */}
        <div className='flex flex-row items-center justify-center gap-2'>
          <button
            type='button'
            data-start-trigger='true'
            aria-label='Toggle Start Menu'
            aria-expanded={isStartOpen}
            onClick={onToggleStart}
            className={`relative flex items-center justify-center rounded p-0.5 transition hover:bg-white/10 ${
              isStartOpen ? 'bg-white/15' : ''
            }`}>
            <img src={windowsicon.src} alt='Start' className='h-[30px]' />
          </button>

          <input
            type='search'
            value={query}
            onFocus={() => setIsSearchOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filteredResults.length > 0) {
                e.preventDefault();
                handleChooseResult(filteredResults[0]);
              } else if (e.key === 'Escape') {
                setIsSearchOpen(false);
              }
            }}
            placeholder='search'
            aria-label='Search apps, projects, and skills'
            className='outline:none h-[25px] w-[150px] rounded-lg border border-solid border-white p-2 text-center text-xs text-white placeholder-white placeholder:mb-[2px] placeholder:p-2 placeholder:text-xs'
          />

          <a
            href={portfolioData.socials.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Open LinkedIn Profile'
            className='flex items-center justify-center rounded p-0.5 transition hover:bg-white/10'>
            <img src={linkedinicon.src} alt='LinkedIn' className='h-[30px]' />
          </a>

          <a
            href={portfolioData.socials.github}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Open GitHub Profile'
            className='flex items-center justify-center rounded p-0.5 transition hover:bg-white/10'>
            <img src={githubicon.src} alt='GitHub' className='h-[30px]' />
          </a>

          <button
            type='button'
            aria-label='Open Chrome Browser Window'
            onClick={() => onTaskbarWindowClick('chrome')}
            className='relative flex items-center justify-center rounded p-0.5 transition hover:bg-white/10'>
            <img src={chromeicon.src} alt='Chrome' className='h-[30px]' />
            {chromeWin ? (
              <span
                className={`absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 rounded-full ${
                  focusedWindowId === 'chrome' && !chromeWin.isMinimized
                    ? 'w-3.5 bg-[#ef4444]'
                    : 'w-1.5 bg-[#a3a3a3]'
                }`}
              />
            ) : null}
          </button>
        </div>

        {/* Bottom-Right System Tray & Live Clock/Date */}
        <div className='fixed right-3 flex flex-row items-center justify-end gap-1'>
          {/* Language Indicator (ENG) */}
          <button
            type='button'
            data-lang-trigger='true'
            aria-label='Switch keyboard language'
            aria-expanded={isLangOpen}
            onClick={() => {
              setIsQuickSettingsOpen(false);
              setIsLangOpen((prev) => !prev);
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-md px-2 py-1 text-xs font-medium text-[#f5f5f5] transition hover:bg-white/10 ${
              isLangOpen ? 'bg-white/10 text-[#ef4444]' : ''
            }`}>
            {language}
          </button>

          {/* Grouped Quick Settings Tray Pill (Wi-Fi, Volume, Battery) */}
          <button
            type='button'
            data-quick-trigger='true'
            aria-label='Open Quick Settings'
            aria-expanded={isQuickSettingsOpen}
            onClick={() => {
              setIsLangOpen(false);
              setIsQuickSettingsOpen((prev) => !prev);
            }}
            className={`hidden sm:flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[#f5f5f5] transition hover:bg-white/10 ${
              isQuickSettingsOpen ? 'bg-white/10 ring-1 ring-[#dc2626]/50' : ''
            }`}>
            {/* Wi-Fi Icon */}
            <svg
              width='14'
              height='14'
              viewBox='0 0 24 24'
              fill='none'
              aria-hidden='true'
              className={wifiEnabled ? 'text-[#f5f5f5]' : 'text-[#a3a3a3]'}>
              <path
                d='M2.5 8.5C8 3.5 16 3.5 21.5 8.5M6 12C9.5 8.8 14.5 8.8 18 12M9.5 15.5C11 14.2 13 14.2 14.5 15.5'
                stroke='currentColor'
                strokeWidth='1.8'
                strokeLinecap='round'
              />
              <circle cx='12' cy='18.5' r='1.3' fill='currentColor' />
              {!wifiEnabled ? (
                <path
                  d='M4 4L20 20'
                  stroke='#ef4444'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                />
              ) : null}
            </svg>

            {/* Volume Icon */}
            {effectiveVolume === 0 ? (
              <svg
                width='14'
                height='14'
                viewBox='0 0 24 24'
                fill='none'
                aria-hidden='true'
                className='text-[#a3a3a3]'>
                <path
                  d='M11 5L6 9H3V15H6L11 19V5Z'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinejoin='round'
                />
                <path
                  d='M16 9.5L21 14.5M21 9.5L16 14.5'
                  stroke='#ef4444'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                />
              </svg>
            ) : (
              <svg
                width='14'
                height='14'
                viewBox='0 0 24 24'
                fill='none'
                aria-hidden='true'
                className='text-[#f5f5f5]'>
                <path
                  d='M11 5L6 9H3V15H6L11 19V5Z'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinejoin='round'
                />
                <path
                  d='M15.5 9.5C16.8 10.8 16.8 13.2 15.5 14.5'
                  stroke='currentColor'
                  strokeWidth='1.8'
                  strokeLinecap='round'
                />
                {effectiveVolume > 45 ? (
                  <path
                    d='M18.5 7C21 9.8 21 14.2 18.5 17'
                    stroke='currentColor'
                    strokeWidth='1.8'
                    strokeLinecap='round'
                  />
                ) : null}
              </svg>
            )}

            {/* Battery Icon */}
            <svg
              width='16'
              height='14'
              viewBox='0 0 24 24'
              fill='none'
              aria-hidden='true'
              className={batterySaver ? 'text-[#ef4444]' : 'text-[#f5f5f5]'}>
              <rect
                x='2'
                y='7'
                width='18'
                height='10'
                rx='2'
                stroke='currentColor'
                strokeWidth='1.8'
              />
              <path d='M22 10.5V13.5' stroke='currentColor' strokeWidth='2' strokeLinecap='round' />
              <rect
                x='4.2'
                y='9.2'
                width={Math.max(2, Math.round((Math.min(100, Math.max(0, batteryLevel)) / 100) * 13.6))}
                height='5.6'
                rx='0.8'
                fill='currentColor'
              />
              {isCharging ? (
                <path
                  d='M12 8.2L9.8 12H12.2L10.3 15.8'
                  stroke='#0c0c0c'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              ) : null}
            </svg>
          </button>

          {currentDate ? (
            <p className='pl-1 text-[11px] font-bold text-white'>
              {currentDate.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
              <br />
              {currentDate.toLocaleDateString()}
            </p>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default Taskbar;
