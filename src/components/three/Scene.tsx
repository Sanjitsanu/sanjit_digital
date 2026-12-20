import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME_MAP } from '../../config/siteConfig';
import {
  getThemeSnapshot,
  subscribeThemeStore,
} from '../../utils/themeStore';
import {
  detectSoftwareRendererFromGl,
  getWebGLCapabilities,
  sceneScrollState,
} from '../../utils/webglCapabilities';
import { HeroScene } from './HeroScene';

export interface SceneProps {
  reducedMotion: boolean;
  onSceneReady: () => void;
}

/**
 * Software WebGL fenceSync pacer: ensures headless / CPU rasterizers finish drawing
 * and yield 80ms between frames so UI interactions never stall.
 */
const SoftwareGlPacer: React.FC<{ active: boolean }> = ({ active }) => {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    if (!active) return;
    let timerId = 0;
    let cancelled = false;

    const scheduleNext = () => {
      if (cancelled) return;
      const ctx = gl.getContext() as WebGL2RenderingContext | null;
      if (ctx && typeof ctx.fenceSync === 'function') {
        const sync = ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        ctx.flush();
        const poll = () => {
          if (cancelled) {
            if (sync) ctx.deleteSync(sync);
            return;
          }
          const status = sync && ctx.getSyncParameter(sync, ctx.SYNC_STATUS);
          if (status === ctx.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) ctx.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!cancelled) {
                invalidate();
                scheduleNext();
              }
            }, 80);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) {
            invalidate();
            scheduleNext();
          }
        }, 100);
      }
    };

    invalidate();
    scheduleNext();

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [active, gl, invalidate]);

  return null;
};

/**
 * Exposes R3F's invalidate() to Scene's single scroll listener and drives 520ms
 * of color-lerp frames when reducedMotion (demand frameloop) is active.
 */
const DemandLoopBridge: React.FC<{
  active: boolean;
  invalidateRef: React.MutableRefObject<(() => void) | null>;
}> = ({ active, invalidateRef }) => {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidateRef.current = active ? invalidate : null;
    if (!active) return;

    let rafId = 0;
    const unsubTheme = subscribeThemeStore(() => {
      window.cancelAnimationFrame(rafId);
      const start = performance.now();
      const step = (now: number) => {
        invalidate();
        if (now - start < 520) {
          rafId = window.requestAnimationFrame(step);
        }
      };
      rafId = window.requestAnimationFrame(step);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      unsubTheme();
      invalidateRef.current = null;
    };
  }, [active, invalidate, invalidateRef]);

  return null;
};

/**
 * Rolling FPS check (~45 FPS threshold) complementing drei's <PerformanceMonitor>.
 * Lowers quality smoothly via mutable ref + DPR callback without remounting Canvas.
 */
const AdaptiveFpsGuard: React.FC<{
  enabled: boolean;
  onDegrade: () => void;
}> = ({ enabled, onDegrade }) => {
  const sampleRef = useRef({ frames: 0, elapsed: 0, triggered: false });

  useFrame((_, delta) => {
    if (!enabled || sampleRef.current.triggered) return;
    if (delta > 0.25) return;

    sampleRef.current.frames += 1;
    sampleRef.current.elapsed += delta;

    if (sampleRef.current.elapsed >= 1.5) {
      const avgFps = sampleRef.current.frames / sampleRef.current.elapsed;
      sampleRef.current.frames = 0;
      sampleRef.current.elapsed = 0;

      if (avgFps < 45) {
        sampleRef.current.triggered = true;
        sceneScrollState.degradedQuality = true;
        onDegrade();
      }
    }
  });

  return null;
};

export const Scene: React.FC<SceneProps> = memo(
  ({ reducedMotion, onSceneReady }) => {
    const capabilities = useMemo(() => getWebGLCapabilities(), []);
    const [isSoftwareGl, setIsSoftwareGl] = useState(capabilities.isSoftwareGl);
    const [contextLost, setContextLost] = useState(false);
    const [tabHidden, setTabHidden] = useState(
      typeof document !== 'undefined'
        ? document.visibilityState === 'hidden'
        : false
    );
    const [heroInViewport, setHeroInViewport] = useState(true);
    const [themeTransitioning, setThemeTransitioning] = useState(false);
    const [canvasVisible, setCanvasVisible] = useState(false);
    const [degradedDpr, setDegradedDpr] = useState(false);

    const cleanupListenersRef = useRef<(() => void) | null>(null);
    const demandInvalidateRef = useRef<(() => void) | null>(null);

    const handleFirstFrame = useCallback(() => {
      setCanvasVisible(true);
      onSceneReady();
    }, [onSceneReady]);

    const handleDegradeQuality = useCallback(() => {
      sceneScrollState.degradedQuality = true;
      setDegradedDpr(true);
    }, []);

    // Briefly wake the canvas for 550ms when switching themes while scrolled past the hero
    // so the fixed background smoothly transitions to the new theme color, then re-pauses.
    useEffect(() => {
      let timerId = 0;
      const unsub = subscribeThemeStore(() => {
        setThemeTransitioning(true);
        window.clearTimeout(timerId);
        timerId = window.setTimeout(() => {
          setThemeTransitioning(false);
        }, 550);
      });
      return () => {
        unsub();
        window.clearTimeout(timerId);
      };
    }, []);

    // Single passive scroll listener, visibility watcher, and #home Hero IntersectionObserver
    useEffect(() => {
      let maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );

      const updateScrollProgress = () => {
        const y = window.scrollY || window.pageYOffset || 0;
        const p = Math.max(0, Math.min(1, y / maxScroll));
        sceneScrollState.rawScrollProgress = p;
        demandInvalidateRef.current?.();
      };

      updateScrollProgress();
      sceneScrollState.scrollProgress = sceneScrollState.rawScrollProgress;

      let resizeRaf = 0;
      const recomputeBounds = () => {
        window.cancelAnimationFrame(resizeRaf);
        resizeRaf = window.requestAnimationFrame(() => {
          maxScroll = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          );
          updateScrollProgress();
        });
      };

      const resizeObserver =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(recomputeBounds)
          : null;
      resizeObserver?.observe(document.body);

      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      window.addEventListener('resize', recomputeBounds, { passive: true });

      // 1. Pause WebGL render loop when browser tab is hidden
      const onVisibilityChange = () => {
        setTabHidden(document.visibilityState === 'hidden');
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      // 2. Pause WebGL render loop when the #home Hero section scrolls off-screen
      let heroIo: IntersectionObserver | null = null;
      const heroEl = document.getElementById('home');
      if (typeof IntersectionObserver !== 'undefined' && heroEl) {
        heroIo = new IntersectionObserver(
          (entries) => {
            if (entries[0]) {
              setHeroInViewport(entries[0].isIntersecting);
            }
          },
          { rootMargin: '80px 0px', threshold: 0 }
        );
        heroIo.observe(heroEl);
      }

      // rAF-throttled pointer tracking for parallax (zero React state updates)
      let rafPending = false;
      let lastClientX = 0;
      let lastClientY = 0;

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(() => {
            sceneScrollState.pointerX =
              (lastClientX / Math.max(window.innerWidth, 1)) * 2 - 1;
            sceneScrollState.pointerY =
              -(lastClientY / Math.max(window.innerHeight, 1)) * 2 + 1;
            rafPending = false;
          });
        }
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });

      return () => {
        window.cancelAnimationFrame(resizeRaf);
        resizeObserver?.disconnect();
        heroIo?.disconnect();
        window.removeEventListener('scroll', updateScrollProgress);
        window.removeEventListener('resize', recomputeBounds);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('pointermove', onPointerMove);
        cleanupListenersRef.current?.();
      };
    }, []);

    useEffect(() => {
      if (!capabilities.isWebGLAvailable) {
        onSceneReady();
      }
    }, [capabilities.isWebGLAvailable, onSceneReady]);

    if (!capabilities.isWebGLAvailable) {
      return (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none bg-[var(--bg)] theme-smooth"
        />
      );
    }

    const effectiveLowEnd = capabilities.isLowEnd || isSoftwareGl;

    // Mobile DPR capped at [1, 1.5]; Desktop capped at [1, 2]; drops to 1 if software GL or FPS < 45
    const maxDeviceDpr = capabilities.isMobile ? 1.5 : 2;
    const dpr: number | [number, number] =
      isSoftwareGl || degradedDpr
        ? 1
        : [
            1,
            Math.min(
              typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
              maxDeviceDpr
            ),
          ];

    const useDemandLoop = isSoftwareGl || reducedMotion;
    const isPaused =
      contextLost || tabHidden || (!heroInViewport && !themeTransitioning);
    const activeFrameloop = isPaused
      ? 'never'
      : useDemandLoop
        ? 'demand'
        : 'always';

    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[var(--bg)] theme-smooth"
      >
        <div
          className={`w-full h-full transition-opacity duration-500 ease-out ${
            canvasVisible && !contextLost ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Canvas
            dpr={dpr}
            frameloop={activeFrameloop}
            camera={{ position: [0, 0, 7.4], fov: 46, near: 0.1, far: 80 }}
            gl={{
              antialias: !effectiveLowEnd && !degradedDpr,
              powerPreference: 'high-performance',
              alpha: false,
              stencil: false,
            }}
            onCreated={({ gl, scene, camera }) => {
              const ctx = gl.getContext();
              const softwareDetected = detectSoftwareRendererFromGl(ctx);
              if (softwareDetected) {
                setIsSoftwareGl(true);
              }

              gl.outputColorSpace = THREE.SRGBColorSpace;
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.08;

              // Set exact theme background BEFORE frame 1 so the canvas never flashes
              const initialDef =
                THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue;
              gl.setClearColor(initialDef.three.bg, 1);
              scene.background = new THREE.Color(initialDef.three.bg);
              scene.fog = new THREE.FogExp2(
                initialDef.three.bg,
                initialDef.three.fogDensity
              );

              if (!softwareDetected && !capabilities.isLowEnd) {
                try {
                  gl.compile(scene, camera);
                } catch {
                  // Ignore precompile fallback safely
                }
              }

              const canvasEl = gl.domElement;
              const handleLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
                onSceneReady();
              };
              const handleRestored = () => {
                setContextLost(false);
              };

              canvasEl.addEventListener('webglcontextlost', handleLost, false);
              canvasEl.addEventListener(
                'webglcontextrestored',
                handleRestored,
                false
              );
              cleanupListenersRef.current = () => {
                canvasEl.removeEventListener('webglcontextlost', handleLost);
                canvasEl.removeEventListener(
                  'webglcontextrestored',
                  handleRestored
                );
              };
            }}
          >
            <AdaptiveFpsGuard
              enabled={!isSoftwareGl && !reducedMotion && !isPaused}
              onDegrade={handleDegradeQuality}
            />
            <SoftwareGlPacer
              active={isSoftwareGl && !reducedMotion && !isPaused}
            />
            <DemandLoopBridge
              active={reducedMotion && !isSoftwareGl && !isPaused}
              invalidateRef={demandInvalidateRef}
            />
            <HeroScene
              isSoftwareGl={isSoftwareGl}
              isMobile={capabilities.isMobile}
              isLowEnd={effectiveLowEnd}
              reducedMotion={reducedMotion}
              onFirstFrame={handleFirstFrame}
            />
          </Canvas>
        </div>
      </div>
    );
  }
);

Scene.displayName = 'Scene';

export default Scene;
