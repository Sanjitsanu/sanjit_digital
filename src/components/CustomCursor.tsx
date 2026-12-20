import React, { memo, useEffect, useRef, useState } from 'react';

interface CustomCursorProps {
  reducedMotion: boolean;
}

/**
 * Desktop-only glowing cursor ring & core dot with auto-sleeping rAF loop.
 * Sleeps at 0% CPU when pointer is stationary and wakes immediately on pointermove.
 */
export const CustomCursor: React.FC<CustomCursorProps> = memo(
  ({ reducedMotion }) => {
    const [enabled, setEnabled] = useState(false);
    const outerRef = useRef<HTMLDivElement>(null);
    const innerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (reducedMotion || typeof window === 'undefined') {
        setEnabled(false);
        return;
      }

      const finePointer = window.matchMedia('(pointer: fine)');
      const updateCapability = () => setEnabled(finePointer.matches);
      updateCapability();

      finePointer.addEventListener('change', updateCapability);
      return () => finePointer.removeEventListener('change', updateCapability);
    }, [reducedMotion]);

    useEffect(() => {
      if (!enabled) return;

      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;
      let isHoveringInteractive = false;
      let visible = false;
      let rafRunning = false;
      let rafId = 0;
      let lastTarget: EventTarget | null = null;

      const tick = () => {
        const dx = mouseX - ringX;
        const dy = mouseY - ringY;
        ringX += dx * 0.24;
        ringY += dy * 0.24;

        const innerEl = innerRef.current;
        if (innerEl) {
          innerEl.style.opacity = visible ? '1' : '0';
          innerEl.style.transform = `translate3d(${mouseX - 3}px, ${
            mouseY - 3
          }px, 0)`;
        }

        const outerEl = outerRef.current;
        if (outerEl) {
          const scale = isHoveringInteractive ? 1.4 : 1;
          outerEl.style.opacity = visible ? '1' : '0';
          outerEl.style.transform = `translate3d(${ringX - 18}px, ${
            ringY - 18
          }px, 0) scale(${scale})`;
        }

        // Auto-sleep rAF loop once ring settles within 0.15px of mouse
        if (visible && (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15)) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafRunning = false;
          if (outerEl && innerEl) {
            outerEl.style.willChange = 'auto';
            innerEl.style.willChange = 'auto';
          }
        }
      };

      const ensureLoop = () => {
        if (!rafRunning) {
          rafRunning = true;
          if (outerRef.current && innerRef.current) {
            outerRef.current.style.willChange = 'transform, opacity';
            innerRef.current.style.willChange = 'transform, opacity';
          }
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const handlePointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        if (!visible) {
          ringX = e.clientX;
          ringY = e.clientY;
        }
        mouseX = e.clientX;
        mouseY = e.clientY;
        visible = true;

        if (e.target !== lastTarget) {
          lastTarget = e.target;
          const targetEl = e.target as HTMLElement | null;
          isHoveringInteractive = Boolean(
            targetEl?.closest(
              'a, button, input, select, textarea, [role="button"]'
            )
          );
        }

        ensureLoop();
      };

      const handlePointerLeave = () => {
        visible = false;
        ensureLoop();
      };

      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      document.addEventListener('mouseleave', handlePointerLeave);

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
        window.cancelAnimationFrame(rafId);
      };
    }, [enabled]);

    if (!enabled) return null;

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[65]"
      >
        <div
          ref={outerRef}
          className="absolute top-0 left-0 w-9 h-9 rounded-full border border-[var(--accent)]/60 bg-[var(--accent-soft)] transition-[opacity,border-color,background-color] duration-200 opacity-0"
        />
        <div
          ref={innerRef}
          className="absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--accent-text)] transition-[opacity,background-color] duration-200 opacity-0"
        />
      </div>
    );
  }
);

CustomCursor.displayName = 'CustomCursor';
