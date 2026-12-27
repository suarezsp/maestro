import { useEffect, type ReactNode } from 'react';

interface StoryFrameProps {
  theme: string;
  density: string;
  dir: string;
  motion: string;
  children: ReactNode;
}

export function StoryFrame({ theme, density, dir, motion, children }: StoryFrameProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-density', density);
    root.setAttribute('data-motion', motion);
    root.setAttribute('dir', dir);
  }, [theme, density, dir, motion]);

  return (
    <div
      data-theme={theme}
      data-density={density}
      data-motion={motion}
      dir={dir}
      style={{
        background: 'var(--bg-page)',
        color: 'var(--text-primary)',
        minHeight: '100%',
        padding: '24px',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      {children}
    </div>
  );
}
