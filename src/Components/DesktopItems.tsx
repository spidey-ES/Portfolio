'use client';

import { useState } from 'react';
import type { AppId } from '../data/portfolioData';
import type { folders } from '../windows/types/Types';
import DesktopIcons from './DesktopIcons';
import './DesktopItems.css';

type DesktopItemsProps = {
  Folders: folders[];
  onOpen: (id: AppId) => void;
};

const DesktopItems = ({ Folders, onOpen }: DesktopItemsProps) => {
  const [selectedId, setSelectedId] = useState<AppId | null>(null);

  return (
    <div className='inline-flex flex-col items-start gap-1 p-1'>
      {Folders.map((each) => {
        return (
          <div
            key={each.id}
            role='button'
            tabIndex={0}
            aria-label={`Open ${each.title}`}
            onClick={() => setSelectedId(each.id)}
            onDoubleClick={() => onOpen(each.id)}
            onPointerUp={(e) => {
              if (e.pointerType === 'touch') {
                setSelectedId(each.id);
                onOpen(each.id);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen(each.id);
              }
            }}
            className='outline-none focus-visible:ring-1 focus-visible:ring-red-500 rounded'>
            <DesktopIcons
              title={each.title}
              icon={each.icon}
              isSelected={selectedId === each.id}
            />
          </div>
        );
      })}
    </div>
  );
};
export default DesktopItems;
