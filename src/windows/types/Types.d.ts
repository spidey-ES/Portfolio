import type { ReactNode } from 'react';
import type { AppId } from '../../data/portfolioData';

export interface folders {
  id: AppId;
  title: string;
  icon: string;
  component: ReactNode;
}

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowInstanceState {
  id: AppId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
}
