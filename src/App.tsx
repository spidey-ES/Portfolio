'use client';

import { useCallback, useMemo, useState } from 'react';
import chromeicon from './assets/icons8-chrome-48.png';
import FolderIcon from './assets/Folder.png';
import batmanBg from './assets/batman-logo(1).jpg';
import DesktopItems from './Components/DesktopItems';
import Taskbar from './Components/Taskbar';
import Windows from './Components/window';
import type { AppId, ProjectItem } from './data/portfolioData';
import About from './windows/About/About';
import Chrome from './windows/chrome';
import Contact from './windows/Contact';
import Projects from './windows/Projects';
import Resume from './windows/Resume';
import Skills from './windows/Skilss';
import Startwindow from './windows/Startwindow';
import type { folders, WindowInstanceState, WindowPosition } from './windows/types/Types';

const createInitialWindows = (): Record<AppId, WindowInstanceState> => ({
  about: {
    id: 'about',
    title: 'About',
    icon: FolderIcon.src,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 96, y: 36 },
    size: { width: 860, height: 560 },
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    icon: FolderIcon.src,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 132, y: 56 },
    size: { width: 860, height: 560 },
  },
  skills: {
    id: 'skills',
    title: 'Skills',
    icon: FolderIcon.src,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 168, y: 76 },
    size: { width: 820, height: 540 },
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    icon: FolderIcon.src,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 204, y: 92 },
    size: { width: 780, height: 540 },
  },
  resume: {
    id: 'resume',
    title: 'Resume.pdf',
    icon: FolderIcon.src,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 150, y: 44 },
    size: { width: 820, height: 580 },
  },
  chrome: {
    id: 'chrome',
    title: 'Chrome — Portfolio Browser',
    icon: chromeicon.src,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 116, y: 48 },
    size: { width: 860, height: 560 },
  },
});

const App = () => {
  const [windows, setWindows] = useState<Record<AppId, WindowInstanceState>>(
    createInitialWindows
  );
  const [topZIndex, setTopZIndex] = useState(20);
  const [focusedWindowId, setFocusedWindowId] = useState<AppId | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [chromeProjectId, setChromeProjectId] = useState<string | null>(null);

  const openApp = useCallback(
    (id: AppId, projectId?: string) => {
      if (id === 'chrome' && projectId) {
        setChromeProjectId(projectId);
      }
      const nextZ = topZIndex + 1;
      setTopZIndex(nextZ);
      setFocusedWindowId(id);
      setIsStartOpen(false);
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
    },
    [topZIndex]
  );

  const focusWindow = useCallback(
    (id: AppId) => {
      if (focusedWindowId === id && !windows[id].isMinimized) return;
      const nextZ = topZIndex + 1;
      setTopZIndex(nextZ);
      setFocusedWindowId(id);
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
    },
    [focusedWindowId, topZIndex, windows]
  );

  const minimizeWindow = useCallback(
    (id: AppId) => {
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: true,
        },
      }));
      if (focusedWindowId === id) {
        setFocusedWindowId(null);
      }
    },
    [focusedWindowId]
  );

  const toggleMaximizeWindow = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMaximized: !prev[id].isMaximized,
      },
    }));
  }, []);

  const closeWindow = useCallback(
    (id: AppId) => {
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      }));
      if (focusedWindowId === id) {
        setFocusedWindowId(null);
      }
    },
    [focusedWindowId]
  );

  const moveWindow = useCallback((id: AppId, position: WindowPosition) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        position,
      },
    }));
  }, []);

  const handleTaskbarWindowClick = useCallback(
    (id: AppId) => {
      const target = windows[id];
      if (!target.isOpen) {
        openApp(id);
        return;
      }
      if (target.isMinimized) {
        focusWindow(id);
        return;
      }
      if (focusedWindowId === id) {
        minimizeWindow(id);
        return;
      }
      focusWindow(id);
    },
    [focusWindow, focusedWindowId, minimizeWindow, openApp, windows]
  );

  const handlePreviewProjectInChrome = useCallback(
    (project: ProjectItem) => {
      openApp('chrome', project.id);
    },
    [openApp]
  );

  const resetDesktop = useCallback(() => {
    setWindows(createInitialWindows());
    setFocusedWindowId(null);
    setIsStartOpen(false);
    setChromeProjectId(null);
  }, []);

  const desktopFolders: folders[] = useMemo(
    () => [
      {
        id: 'about',
        title: 'About',
        icon: FolderIcon.src,
        component: <About onOpenResume={() => openApp('resume')} />,
      },
      {
        id: 'contact',
        title: 'Contact',
        icon: FolderIcon.src,
        component: <Contact />,
      },
      {
        id: 'projects',
        title: 'Projects',
        icon: FolderIcon.src,
        component: <Projects onPreviewInChrome={handlePreviewProjectInChrome} />,
      },
      {
        id: 'skills',
        title: 'Skills',
        icon: FolderIcon.src,
        component: <Skills />,
      },
    ],
    [handlePreviewProjectInChrome, openApp]
  );

  const windowContentById: Record<AppId, React.ReactNode> = {
    about: <About onOpenResume={() => openApp('resume')} />,
    contact: <Contact />,
    projects: <Projects onPreviewInChrome={handlePreviewProjectInChrome} />,
    skills: <Skills />,
    resume: <Resume />,
    chrome: <Chrome selectedProjectId={chromeProjectId} />,
  };

  const pinnedApps = [
    { id: 'about' as const, label: 'About', subtitle: 'Bio & Timeline', icon: FolderIcon.src },
    { id: 'projects' as const, label: 'Projects', subtitle: 'Builds & Demos', icon: FolderIcon.src },
    { id: 'skills' as const, label: 'Skills', subtitle: 'Tech Matrix', icon: FolderIcon.src },
    { id: 'contact' as const, label: 'Contact', subtitle: 'Get in Touch', icon: FolderIcon.src },
    { id: 'resume' as const, label: 'Resume', subtitle: 'PDF Viewer', icon: FolderIcon.src },
    { id: 'chrome' as const, label: 'Chrome', subtitle: 'Web Bookmarks', icon: chromeicon.src },
  ];

  const openWindowList = Object.values(windows);

  return (
    <div className='h-screen'>
      <div
        className='h-screen bg-cover bg-center'
        style={{ backgroundImage: `url("${batmanBg.src}")` }}>
        <div className='folders'>
          <DesktopItems Folders={desktopFolders} onOpen={(id) => openApp(id)} />
        </div>

        {openWindowList
          .filter((win) => win.isOpen)
          .map((win) => (
            <Windows
              key={win.id}
              id={win.id}
              title={win.title}
              icon={win.icon}
              content={windowContentById[win.id]}
              isFocused={focusedWindowId === win.id}
              isMinimized={win.isMinimized}
              isMaximized={win.isMaximized}
              zIndex={win.zIndex}
              position={win.position}
              size={win.size}
              onFocus={focusWindow}
              onMinimize={minimizeWindow}
              onToggleMaximize={toggleMaximizeWindow}
              onClose={closeWindow}
              onMove={moveWindow}
            />
          ))}

        <Startwindow
          isOpen={isStartOpen}
          pinnedApps={pinnedApps}
          onLaunchApp={(id) => openApp(id)}
          onResetDesktop={resetDesktop}
          onClose={() => setIsStartOpen(false)}
        />

        <Taskbar
          openWindows={openWindowList}
          focusedWindowId={focusedWindowId}
          isStartOpen={isStartOpen}
          onToggleStart={() => setIsStartOpen((prev) => !prev)}
          onSelectApp={openApp}
          onTaskbarWindowClick={handleTaskbarWindowClick}
        />
      </div>
    </div>
  );
};

export default App;
