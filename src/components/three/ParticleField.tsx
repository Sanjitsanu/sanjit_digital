import React, { memo, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME_MAP } from '../../config/siteConfig';
import {
  getThemeSnapshot,
  subscribeThemeStore,
} from '../../utils/themeStore';
import { sceneScrollState } from '../../utils/webglCapabilities';

interface ParticleFieldProps {
  count: number;
  reducedMotion: boolean;
}

function createGlowDotTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.22)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export const ParticleField: React.FC<ParticleFieldProps> = memo(
  ({ count, reducedMotion }) => {
    const pointsRef = useRef<THREE.Points>(null);
    const pointsMatRef = useRef<THREE.PointsMaterial>(null);
    const gridLinesRef = useRef<THREE.LineSegments>(null);
    const gridMatRef = useRef<THREE.LineBasicMaterial>(null);
    const drawReducedAppliedRef = useRef(false);

    const mountDef = useRef(
      THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue
    ).current;

    const targetsRef = useRef({
      particleColor: new THREE.Color(
        mountDef.isDark ? mountDef.three.accent2 : mountDef.three.accent
      ),
      gridColor: new THREE.Color(mountDef.three.gridPrimary),
      isDark: mountDef.isDark,
    });

    useEffect(() => {
      const syncTheme = () => {
        const def = THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue;
        targetsRef.current.particleColor.set(
          def.isDark ? def.three.accent2 : def.three.accent
        );
        targetsRef.current.gridColor.set(def.three.gridPrimary);
        targetsRef.current.isDark = def.isDark;
      };

      syncTheme();
      return subscribeThemeStore(syncTheme);
    }, []);

    const dotTexture = useMemo(() => createGlowDotTexture(), []);

    const { geometry, gridGeometry } = useMemo(() => {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      const shades = [1.0, 0.86, 0.72, 0.94];

      let seed = 42;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const radius = 4.5 + rand() * 18;
        const theta = rand() * Math.PI * 2;
        const ySpread = (rand() - 0.5) * 22;

        positions[i3] = Math.cos(theta) * radius;
        positions[i3 + 1] = ySpread;
        positions[i3 + 2] = Math.sin(theta) * radius - 4;

        const s = shades[i % shades.length];
        colors[i3] = s;
        colors[i3 + 1] = s;
        colors[i3 + 2] = s;
      }

      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.setDrawRange(0, count);
      geo.computeBoundingSphere();

      const gridSize = 44;
      const divisions = 24;
      const half = gridSize / 2;
      const step = gridSize / divisions;
      const gridVerts: number[] = [];

      for (let i = 0; i <= divisions; i++) {
        const k = -half + i * step;
        gridVerts.push(-half, 0, k, half, 0, k);
        gridVerts.push(k, 0, -half, k, 0, half);
      }

      const gGeo = new THREE.BufferGeometry();
      gGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(gridVerts, 3)
      );

      return { geometry: geo, gridGeometry: gGeo };
    }, [count]);

    useEffect(() => {
      return () => {
        geometry.dispose();
        gridGeometry.dispose();
        dotTexture.dispose();
      };
    }, [geometry, gridGeometry, dotTexture]);

    useFrame((_, delta) => {
      const dt = Math.min(delta, 0.05);
      const colorStep = 1 - Math.exp(-7.0 * dt);
      const targets = targetsRef.current;

      // Dynamically halve drawn particle count via GPU drawRange if FPS < 45 (zero reallocation)
      if (sceneScrollState.degradedQuality && !drawReducedAppliedRef.current) {
        drawReducedAppliedRef.current = true;
        geometry.setDrawRange(0, Math.max(200, Math.floor(count * 0.45)));
      }

      if (pointsMatRef.current) {
        pointsMatRef.current.color.lerp(targets.particleColor, colorStep);
        pointsMatRef.current.opacity = THREE.MathUtils.damp(
          pointsMatRef.current.opacity,
          targets.isDark ? 0.76 : 0.42,
          7.0,
          dt
        );
        pointsMatRef.current.size = THREE.MathUtils.damp(
          pointsMatRef.current.size,
          targets.isDark ? 0.15 : 0.13,
          7.0,
          dt
        );
      }

      if (gridMatRef.current) {
        gridMatRef.current.color.lerp(targets.gridColor, colorStep);
        gridMatRef.current.opacity = THREE.MathUtils.damp(
          gridMatRef.current.opacity,
          targets.isDark ? 0.24 : 0.28,
          7.0,
          dt
        );
      }

      if (reducedMotion) return;

      if (pointsRef.current) {
        pointsRef.current.rotation.y += dt * 0.026;
        const targetY = sceneScrollState.scrollProgress * 3.8;
        pointsRef.current.position.y = THREE.MathUtils.damp(
          pointsRef.current.position.y,
          targetY,
          4.5,
          dt
        );
      }

      if (gridLinesRef.current) {
        const gridTargetY = -4.2 + sceneScrollState.scrollProgress * 1.4;
        gridLinesRef.current.position.y = THREE.MathUtils.damp(
          gridLinesRef.current.position.y,
          gridTargetY,
          4.5,
          dt
        );
      }
    });

    return (
      <group>
        <points ref={pointsRef} geometry={geometry}>
          <pointsMaterial
            ref={pointsMatRef}
            map={dotTexture}
            color={
              mountDef.isDark
                ? mountDef.three.accent2
                : mountDef.three.accent
            }
            size={mountDef.isDark ? 0.15 : 0.13}
            vertexColors
            transparent
            opacity={mountDef.isDark ? 0.76 : 0.42}
            alphaTest={0.015}
            depthWrite={false}
            blending={THREE.NormalBlending}
            sizeAttenuation
          />
        </points>

        <lineSegments
          ref={gridLinesRef}
          geometry={gridGeometry}
          position={[0, -4.2, -6]}
        >
          <lineBasicMaterial
            ref={gridMatRef}
            color={mountDef.three.gridPrimary}
            transparent
            opacity={mountDef.isDark ? 0.24 : 0.28}
            depthWrite={false}
          />
        </lineSegments>
      </group>
    );
  }
);

ParticleField.displayName = 'ParticleField';
