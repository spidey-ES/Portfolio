'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { AppId } from '../data/portfolioData';
import type { WindowPosition, WindowSize } from '../windows/types/Types';
import './window.css';

type WindowsProps = {
  id: AppId;
  title: string;
  icon: string;
  content: ReactNode;
  isFocused: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  onFocus: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMove: (id: AppId, position: WindowPosition) => void;
};

const TASKBAR_HEIGHT = 35;
const TITLEBAR_HEIGHT = 38;

const Windows = ({
  id,
  title,
  icon,
  content,
  isFocused,
  isMinimized,
  isMaximized,
  zIndex,
  position,
  size,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  onMove,
}: WindowsProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxX = Math.max(0, vw - 160);
      const maxY = Math.max(0, vh - TASKBAR_HEIGHT - TITLEBAR_HEIGHT);

      const nextX = Math.min(Math.max(-size.width + 160, e.clientX - dragOffsetRef.current.dx), maxX);
      const nextY = Math.min(Math.max(0, e.clientY - dragOffsetRef.current.dy), maxY);

      onMove(id, { x: nextX, y: nextY });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, id, onMove, size.width]);

  if (isMinimized) {
    return null;
  }

  const effectiveMaximized = isMaximized || isMobile;

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(id);
    if (effectiveMaximized) return;

    dragOffsetRef.current = {
      dx: e.clientX - position.x,
      dy: e.clientY - position.y,
    };
    setIsDragging(true);
  };

  return (
    <section
      aria-label={`${title} window`}
      onPointerDown={() => onFocus(id)}
      style={
        effectiveMaximized
          ? {
              top: 0,
              left: 0,
              width: '100vw',
              height: `calc(100vh - ${TASKBAR_HEIGHT}px)`,
              zIndex,
            }
          : {
              top: position.y,
              left: position.x,
              width: size.width,
              height: size.height,
              maxWidth: 'calc(100vw - 16px)',
              maxHeight: `calc(100vh - ${TASKBAR_HEIGHT + 16}px)`,
              zIndex,
            }
      }
      className={`fadeit fixed flex flex-col overflow-hidden bg-[rgba(14,14,14,0.88)] backdrop-blur-md text-[#f5f5f5] transition-shadow ${
        effectiveMaximized ? 'rounded-none border-b' : 'rounded-xl border'
      } ${
        isFocused
          ? 'border-[#dc2626]/60 shadow-[0_18px_48px_rgba(0,0,0,0.85),0_0_24px_rgba(220,38,38,0.16)]'
          : 'border-[#262626] shadow-[0_14px_36px_rgba(0,0,0,0.7)]'
      }`}>
      {/* Windows 11 Dark Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize(id);
        }}
        className={`flex h-[38px] shrink-0 items-center justify-between border-b border-[#262626] bg-[#0c0c0c]/95 px-3 select-none ${
          effectiveMaximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        }`}>
        <div className='flex items-center gap-2.5 min-w-0'>
          <img src={icon} alt='' className='h-4 w-4 shrink-0 object-contain' />
          <span className='truncate text-xs font-medium tracking-wide text-[#f5f5f5]'>
            {title}
          </span>
          {isFocused ? (
            <span className='hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-[#ef4444]' />
          ) : null}
        </div>

        <div className='flex items-center'>
          <button
            type='button'
            aria-label={`Minimize ${title}`}
            onClick={() => onMinimize(id)}
            className='flex h-[30px] w-9 items-center justify-center rounded text-[#a3a3a3] transition-colors hover:bg-white/10 hover:text-[#f5f5f5]'>
            <svg width='10' height='10' viewBox='0 0 10 10' fill='none'>
              <path d='M1 5.5H9' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
            </svg>
          </button>

          {!isMobile ? (
            <button
              type='button'
              aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
              onClick={() => onToggleMaximize(id)}
              className='flex h-[30px] w-9 items-center justify-center rounded text-[#a3a3a3] transition-colors hover:bg-white/10 hover:text-[#f5f5f5]'>
              {isMaximized ? (
                <svg width='10' height='10' viewBox='0 0 10 10' fill='none'>
                  <rect
                    x='1.5'
                    y='3'
                    width='5.5'
                    height='5.5'
                    rx='0.8'
                    stroke='currentColor'
                    strokeWidth='1.1'
                  />
                  <path
                    d='M3.2 3V1.8C3.2 1.58 3.38 1.4 3.6 1.4H8.2C8.42 1.4 8.6 1.58 8.6 1.8V6.4C8.6 6.62 8.42 6.8 8.2 6.8H7'
                    stroke='currentColor'
                    strokeWidth='1.1'
                  />
                </svg>
              ) : (
                <svg width='10' height='10' viewBox='0 0 10 10' fill='none'>
                  <rect
                    x='1.5'
                    y='1.5'
                    width='7'
                    height='7'
                    rx='0.9'
                    stroke='currentColor'
                    strokeWidth='1.15'
                  />
                </svg>
              )}
            </button>
          ) : null}

          <button
            type='button'
            aria-label={`Close ${title}`}
            onClick={() => onClose(id)}
            className='flex h-[30px] w-9 items-center justify-center rounded text-[#a3a3a3] transition-colors hover:bg-[#dc2626] hover:text-white'>
            <svg width='10' height='10' viewBox='0 0 10 10' fill='none'>
              <path
                d='M2 2L8 8M8 2L2 8'
                stroke='currentColor'
                strokeWidth='1.25'
                strokeLinecap='round'
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className='os-scroll flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6'>
        {content}
      </div>
    </section>
  );
};

export default Windows;
