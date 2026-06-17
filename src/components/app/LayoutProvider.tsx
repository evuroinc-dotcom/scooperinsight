'use client';

import React, { useState, createContext, useContext, useEffect } from 'react';

type LayoutMode = 'compact' | 'full';

interface LayoutContextType {
  mode: LayoutMode;
  setMode: (mode: LayoutMode) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) throw new Error('useLayout must be used within a LayoutProvider');
  return context;
}

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<LayoutMode>('compact');
  
  useEffect(() => {
    const saved = localStorage.getItem('si_layout_mode') as LayoutMode;
    if (saved) setMode(saved);

    const handleContextMenu = (e: MouseEvent) => {
      if ((e.target as HTMLElement).tagName === 'IMG') {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  const handleSetMode = (newMode: LayoutMode) => {
    setMode(newMode);
    localStorage.setItem('si_layout_mode', newMode);
  };

  return (
    <LayoutContext.Provider value={{ mode, setMode: handleSetMode }}>
      {children}
    </LayoutContext.Provider>
  );
}