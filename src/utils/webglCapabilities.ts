export interface WebGLCapabilities {
  isWebGLAvailable: boolean;
  isSoftwareGl: boolean;
  isMobile: boolean;
  isLowEnd: boolean;
}

let cachedCapabilities: WebGLCapabilities | null = null;

/**
 * Inspects an active WebGL context's renderer string without creating or losing
 * a separate probe context (avoids browser console CONTEXT_LOST_WEBGL warnings).
 */
export function detectSoftwareRendererFromGl(
  gl: WebGLRenderingContext | WebGL2RenderingContext | null
): boolean {
  if (!gl) return true;
  try {
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const param = debugExt ? debugExt.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpuString = String(gl.getParameter(param) || '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      gpuString
    );
  } catch {
    return false;
  }
}

/**
 * Checks WebGL API availability, mobile viewport/pointer traits, and CPU core count
 * without allocating or destroying throwaway WebGL contexts.
 */
export function getWebGLCapabilities(): WebGLCapabilities {
  if (cachedCapabilities) return cachedCapabilities;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      isWebGLAvailable: false,
      isSoftwareGl: true,
      isMobile: true,
      isLowEnd: true,
    };
  }

  const hasWebGLApi = Boolean(
    window.WebGL2RenderingContext || window.WebGLRenderingContext
  );

  const coarsePointer =
    window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const isMobile = window.innerWidth < 768 || coarsePointer;

  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;

  cachedCapabilities = {
    isWebGLAvailable: hasWebGLApi,
    isSoftwareGl: false,
    isMobile,
    isLowEnd: isMobile || lowCores,
  };

  return cachedCapabilities;
}

/**
 * Shared zero-allocation mutable state read inside R3F useFrame loops.
 * Updated by passive scroll/pointer listeners without triggering any React re-renders.
 */
export const sceneScrollState = {
  rawScrollProgress: 0, // Target 0.0 -> 1.0 written by passive window scroll listener
  scrollProgress: 0, // Exponentially damped 0.0 -> 1.0 updated once per frame
  pointerX: 0, // Normalized -1 to +1
  pointerY: 0, // Normalized -1 to +1
  degradedQuality: false, // Flipped to true if adaptive FPS monitor detects < 45 FPS
};
