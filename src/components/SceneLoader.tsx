import React, { memo, useEffect, useState } from 'react';

interface SceneLoaderProps {
  ready: boolean;
}

/**
 * Lightweight, non-blocking top 2px progress indicator while the 3D scene initializes.
 * Never covers the viewport, so there is zero full-screen splash flash on first load or refresh.
 */
export const SceneLoader: React.FC<SceneLoaderProps> = memo(({ ready }) => {
  const [mounted, setMounted] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 900);

    let unmountTimer = 0;
    if (ready) {
      window.clearTimeout(fallbackTimer);
      const fadeTimer = window.setTimeout(() => {
        setFadingOut(true);
      }, 120);
      unmountTimer = window.setTimeout(() => {
        setMounted(false);
      }, 420);
      return () => {
        window.clearTimeout(fallbackTimer);
        window.clearTimeout(fadeTimer);
        window.clearTimeout(unmountTimer);
      };
    }

    const fallbackUnmount = window.setTimeout(() => {
      setMounted(false);
    }, 1200);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(fallbackUnmount);
    };
  }, [ready]);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading 3D scene"
      className={`fixed top-0 inset-x-0 z-[80] pointer-events-none transition-opacity duration-300 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className={`h-full bg-[var(--accent)] transition-transform duration-300 ease-out origin-left ${
            ready ? 'scale-x-100' : 'scale-x-70'
          }`}
        />
      </div>
    </div>
  );
});

SceneLoader.displayName = 'SceneLoader';
