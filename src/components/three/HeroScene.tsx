import React, { memo, useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { THEME_MAP } from '../../config/siteConfig';
import {
  getThemeSnapshot,
  subscribeThemeStore,
} from '../../utils/themeStore';
import { sceneScrollState } from '../../utils/webglCapabilities';
import { FloatingObjects } from './FloatingObjects';
import { ParticleField } from './ParticleField';

interface HeroSceneProps {
  isSoftwareGl: boolean;
  isMobile: boolean;
  isLowEnd: boolean;
  reducedMotion: boolean;
  onFirstFrame?: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = memo(
  ({ isSoftwareGl, isMobile, isLowEnd, reducedMotion, onFirstFrame }) => {
    const { gl, scene, camera } = useThree();
    const reportedReadyRef = useRef(false);

    const hemiLightRef = useRef<THREE.HemisphereLight>(null);
    const keyLightRef = useRef<THREE.DirectionalLight>(null);
    const pointARef = useRef<THREE.PointLight>(null);
    const pointBRef = useRef<THREE.PointLight>(null);

    const mountDef = useRef(
      THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue
    ).current;

    const targetsRef = useRef({
      bg: new THREE.Color(mountDef.three.bg),
      hemiSky: new THREE.Color(mountDef.three.hemiSky),
      hemiGround: new THREE.Color(mountDef.three.hemiGround),
      accent: new THREE.Color(mountDef.three.accent),
      accent2: new THREE.Color(mountDef.three.accent2),
      fogDensity: mountDef.three.fogDensity,
      isDark: mountDef.isDark,
    });

    useEffect(() => {
      const syncTargets = () => {
        const def = THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue;
        targetsRef.current.bg.set(def.three.bg);
        targetsRef.current.hemiSky.set(def.three.hemiSky);
        targetsRef.current.hemiGround.set(def.three.hemiGround);
        targetsRef.current.accent.set(def.three.accent);
        targetsRef.current.accent2.set(def.three.accent2);
        targetsRef.current.fogDensity = def.three.fogDensity;
        targetsRef.current.isDark = def.isDark;
      };
      syncTargets();
      return subscribeThemeStore(syncTargets);
    }, []);

    useEffect(() => {
      const pmremGenerator = new THREE.PMREMGenerator(gl);
      pmremGenerator.compileEquirectangularShader();
      const envScene = new RoomEnvironment();
      const envTarget = pmremGenerator.fromScene(envScene, 0.04);
      scene.environment = envTarget.texture;
      envScene.dispose();
      pmremGenerator.dispose();

      return () => {
        envTarget.dispose();
        scene.environment = null;
      };
    }, [gl, scene]);

    useFrame((_, delta) => {
      const dt = Math.min(delta, 0.05);
      const colorLerpFactor = 1 - Math.exp(-7.0 * dt);
      const targets = targetsRef.current;

      sceneScrollState.scrollProgress = THREE.MathUtils.damp(
        sceneScrollState.scrollProgress,
        sceneScrollState.rawScrollProgress,
        6.5,
        dt
      );

      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(targets.bg, colorLerpFactor);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(targets.bg, colorLerpFactor);
        scene.fog.density = THREE.MathUtils.damp(
          scene.fog.density,
          targets.fogDensity,
          7.0,
          dt
        );
      }

      if (hemiLightRef.current) {
        hemiLightRef.current.color.lerp(targets.hemiSky, colorLerpFactor);
        hemiLightRef.current.groundColor.lerp(
          targets.hemiGround,
          colorLerpFactor
        );
        hemiLightRef.current.intensity = THREE.MathUtils.damp(
          hemiLightRef.current.intensity,
          targets.isDark ? 0.78 : 1.12,
          7.0,
          dt
        );
      }

      if (keyLightRef.current) {
        keyLightRef.current.intensity = THREE.MathUtils.damp(
          keyLightRef.current.intensity,
          targets.isDark ? 1.8 : 1.5,
          7.0,
          dt
        );
      }

      if (pointARef.current) {
        pointARef.current.color.lerp(targets.accent, colorLerpFactor);
        pointARef.current.intensity = THREE.MathUtils.damp(
          pointARef.current.intensity,
          targets.isDark ? 2.5 : 1.25,
          7.0,
          dt
        );
      }

      if (pointBRef.current) {
        pointBRef.current.color.lerp(targets.accent2, colorLerpFactor);
        pointBRef.current.intensity = THREE.MathUtils.damp(
          pointBRef.current.intensity,
          targets.isDark ? 1.95 : 0.95,
          7.0,
          dt
        );
      }

      const sp = sceneScrollState.scrollProgress;
      const targetCamZ = 7.4 - Math.sin(sp * Math.PI) * 1.15;
      const targetCamY =
        (reducedMotion ? 0 : sceneScrollState.pointerY * 0.18) - sp * 0.55;
      const targetCamX = reducedMotion ? 0 : sceneScrollState.pointerX * 0.25;

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        targetCamX,
        5.0,
        dt
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        targetCamY,
        5.0,
        dt
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        targetCamZ,
        5.0,
        dt
      );
      camera.lookAt(0, -sp * 0.3, 0);

      if (!reportedReadyRef.current) {
        reportedReadyRef.current = true;
        onFirstFrame?.();
      }
    });

    return (
      <>
        <hemisphereLight
          ref={hemiLightRef}
          args={[
            mountDef.three.hemiSky,
            mountDef.three.hemiGround,
            mountDef.isDark ? 0.78 : 1.12,
          ]}
        />
        <directionalLight
          ref={keyLightRef}
          position={[5, 6, 5]}
          intensity={mountDef.isDark ? 1.8 : 1.5}
          color="#FFF7ED"
        />
        <pointLight
          ref={pointARef}
          position={[-4, 2.5, 3]}
          intensity={mountDef.isDark ? 2.5 : 1.25}
          color={mountDef.three.accent}
          distance={16}
        />
        <pointLight
          ref={pointBRef}
          position={[3.5, -2.5, 2.5]}
          intensity={mountDef.isDark ? 1.95 : 0.95}
          color={mountDef.three.accent2}
          distance={14}
        />

        <ParticleField
          count={isMobile || isLowEnd ? 280 : 720}
          reducedMotion={reducedMotion}
        />

        <FloatingObjects
          isSoftwareGl={isSoftwareGl}
          isLowEnd={isLowEnd}
          reducedMotion={reducedMotion}
        />
      </>
    );
  }
);

HeroScene.displayName = 'HeroScene';
