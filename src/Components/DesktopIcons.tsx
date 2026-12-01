'use client';

import type { folders } from '../windows/types/Types';

type DesktopIconProps = Pick<folders, 'title' | 'icon'> & {
  isSelected?: boolean;
};

const DesktopIcons = ({ title, icon, isSelected = false }: DesktopIconProps) => {
  return (
    <div>
      <div
        className={`flex flex-col justify-items-start p-[3px] object-contain group rounded transition-colors select-none cursor-pointer ${
          isSelected ? 'bg-red-600/20 ring-1 ring-red-500/50' : ''
        }`}>
        <img
          src={icon}
          alt={title}
          draggable={false}
          className='h-10 w-10 hover:bg-white/30 rounded'
        />
        <p className='text-[11px] pl-[5px] text-start font-medium text-[#f5f5f5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] group-hover:underline group-hover:text-white/60'>
          {title}
        </p>
      </div>
    </div>
  );
};
export default DesktopIcons;
