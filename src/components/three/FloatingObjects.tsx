import React, { memo, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { THEME_MAP } from '../../config/siteConfig';
import {
  getThemeSnapshot,
  subscribeThemeStore,
} from '../../utils/themeStore';
import { sceneScrollState } from '../../utils/webglCapabilities';

interface FloatingObjectsProps {
  isSoftwareGl: boolean;
  isLowEnd: boolean;
  reducedMotion: boolean;
}

// Module-scope reusable math objects for zero per-frame GC allocation
const _dummy = new THREE.Object3D();
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _color = new THREE.Color();

function createRadialHaloTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.22)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface NodeSeed {
  heroPos: THREE.Vector3;
  networkPos: THREE.Vector3;
  conduitPos: THREE.Vector3;
  scale: number;
  phase: number;
  speed: number;
  luminance: string;
}

const SATELLITE_COUNT = 16;

export const FloatingObjects: React.FC<FloatingObjectsProps> = memo(
  ({ reducedMotion }) => {
    const { size } = useThree();
    const isDesktop = size.width >= 1024;

    const mountDef = useRef(
      THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue
    ).current;

    const rootGroupRef = useRef<THREE.Group>(null);
    const coreGroupRef = useRef<THREE.Group>(null);
    const icoWireRef = useRef<THREE.Group>(null);
    const ringOuterRef = useRef<THREE.Mesh>(null);
    const ringMidRef = useRef<THREE.Mesh>(null);
    const ringInnerRef = useRef<THREE.Mesh>(null);
    const cubesInstancedRef = useRef<THREE.InstancedMesh>(null);
    const spheresInstancedRef = useRef<THREE.InstancedMesh>(null);
    const icoVerticesRef = useRef<THREE.InstancedMesh>(null);
    const networkLinesRef = useRef<THREE.LineSegments>(null);

    const haloMatRef = useRef<THREE.SpriteMaterial>(null);
    const nucleusMatRef = useRef<THREE.MeshStandardMaterial>(null);
    const glassSphereMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
    const icoLineMatRef = useRef<THREE.LineBasicMaterial>(null);
    const icoVertMatRef = useRef<THREE.MeshStandardMaterial>(null);
    const ringOuterMatRef = useRef<THREE.MeshStandardMaterial>(null);
    const ringMidMatRef = useRef<THREE.MeshStandardMaterial>(null);
    const ringInnerMatRef = useRef<THREE.MeshStandardMaterial>(null);
    const cubesMatRef = useRef<THREE.MeshStandardMaterial>(null);
    const spheresMatRef = useRef<THREE.MeshStandardMaterial>(null);

    const colorTargetsRef = useRef({
      accent: new THREE.Color(mountDef.three.accent),
      accent2: new THREE.Color(mountDef.three.accent2),
      accentSoft: new THREE.Color(mountDef.three.accentSoft),
      wireColor: new THREE.Color(
        mountDef.isDark ? mountDef.three.accent2 : mountDef.three.accent
      ),
      isDark: mountDef.isDark,
    });

    // Direct store subscription — zero React re-renders when theme switches
    useEffect(() => {
      const syncTheme = () => {
        const def = THEME_MAP[getThemeSnapshot()] ?? THEME_MAP.blue;
        colorTargetsRef.current.accent.set(def.three.accent);
        colorTargetsRef.current.accent2.set(def.three.accent2);
        colorTargetsRef.current.accentSoft.set(def.three.accentSoft);
        colorTargetsRef.current.wireColor.set(
          def.isDark ? def.three.accent2 : def.three.accent
        );
        colorTargetsRef.current.isDark = def.isDark;
      };

      syncTheme();
      return subscribeThemeStore(syncTheme);
    }, []);

    // Shared, low-poly, explicitly disposed geometries
    const sharedGeometries = useMemo(() => {
      const nucleusGeo = new THREE.OctahedronGeometry(0.58, 1);
      const centralGlassGeo = new THREE.SphereGeometry(1.05, 24, 24);
      const unitSphereGeo = new THREE.SphereGeometry(1, 10, 10);
      const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
      const ringOuterGeo = new THREE.TorusGeometry(2.18, 0.026, 10, 56);
      const ringMidGeo = new THREE.TorusGeometry(1.82, 0.02, 10, 48);
      const ringInnerGeo = new THREE.TorusGeometry(1.38, 0.016, 8, 40);

      const baseIco = new THREE.IcosahedronGeometry(1.55, 0);
      const icoEdgesGeo = new THREE.EdgesGeometry(baseIco);
      const posAttr = baseIco.getAttribute('position');
      const uniqueMap = new Map<string, THREE.Vector3>();
      for (let i = 0; i < posAttr.count; i++) {
        const vx = Number(posAttr.getX(i).toFixed(3));
        const vy = Number(posAttr.getY(i).toFixed(3));
        const vz = Number(posAttr.getZ(i).toFixed(3));
        const key = `${vx}_${vy}_${vz}`;
        if (!uniqueMap.has(key)) {
          uniqueMap.set(key, new THREE.Vector3(vx, vy, vz));
        }
      }
      baseIco.dispose();

      return {
        nucleusGeo,
        centralGlassGeo,
        unitSphereGeo,
        unitBoxGeo,
        ringOuterGeo,
        ringMidGeo,
        ringInnerGeo,
        icoEdgesGeo,
        icoVertexList: Array.from(uniqueMap.values()),
      };
    }, []);

    const haloTexture = useMemo(() => createRadialHaloTexture(), []);

    const {
      cubeSeeds,
      sphereSeeds,
      lineGeometry,
      neighborPairs,
      positionsBuffer,
    } = useMemo(() => {
      const cubes: NodeSeed[] = [];
      const spheres: NodeSeed[] = [];

      for (let i = 0; i < SATELLITE_COUNT; i++) {
        const t = i / SATELLITE_COUNT;
        const angle = t * Math.PI * 2;
        const elevation = ((i % 5) - 2) * 0.55;

        const heroR = 2.35 + (i % 3) * 0.48;
        const heroPos = new THREE.Vector3(
          Math.cos(angle) * heroR,
          elevation + Math.sin(angle * 2) * 0.35,
          Math.sin(angle) * heroR * 0.72
        );

        const phi = Math.acos(1 - 2 * ((i + 0.5) / SATELLITE_COUNT));
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const netR = 3.2 + (i % 2) * 0.65;
        const networkPos = new THREE.Vector3(
          netR * Math.sin(phi) * Math.cos(theta),
          netR * Math.cos(phi) * 0.78,
          netR * Math.sin(phi) * Math.sin(theta)
        );

        const stepGroup = i % 4;
        const conduitAngle = angle * 1.5;
        const conduitPos = new THREE.Vector3(
          (stepGroup - 1.5) * 1.65 + Math.cos(conduitAngle) * 0.45,
          Math.sin(conduitAngle) * 1.15,
          Math.cos(conduitAngle * 0.5) * 0.9
        );

        const seed: NodeSeed = {
          heroPos,
          networkPos,
          conduitPos,
          scale: 0.11 + (i % 4) * 0.032,
          phase: i * 0.65,
          speed: 0.45 + (i % 3) * 0.18,
          luminance:
            i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#CBD5E1' : '#E2E8F0',
        };

        if (i % 2 === 0) {
          cubes.push(seed);
        } else {
          spheres.push(seed);
        }
      }

      const allSeeds = [...cubes, ...spheres];
      const pairs: Array<[number, number]> = [];
      for (let i = 0; i < allSeeds.length; i++) {
        for (let j = i + 1; j < allSeeds.length; j++) {
          if (allSeeds[i].networkPos.distanceTo(allSeeds[j].networkPos) < 3.45) {
            pairs.push([i, j]);
          }
        }
      }

      const lineGeo = new THREE.BufferGeometry();
      const linePositions = new Float32Array(pairs.length * 6);
      lineGeo.setAttribute(
        'position',
        new THREE.BufferAttribute(linePositions, 3)
      );

      const scratchPositions = new Float32Array(allSeeds.length * 3);

      return {
        cubeSeeds: cubes,
        sphereSeeds: spheres,
        lineGeometry: lineGeo,
        neighborPairs: pairs,
        positionsBuffer: scratchPositions,
      };
    }, []);

    useEffect(() => {
      if (icoVerticesRef.current) {
        sharedGeometries.icoVertexList.forEach((v, idx) => {
          _dummy.position.copy(v);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.setScalar(0.065);
          _dummy.updateMatrix();
          icoVerticesRef.current!.setMatrixAt(idx, _dummy.matrix);
        });
        icoVerticesRef.current.instanceMatrix.needsUpdate = true;
        icoVerticesRef.current.computeBoundingSphere();
      }

      if (cubesInstancedRef.current) {
        cubeSeeds.forEach((seed, idx) => {
          _color.set(seed.luminance);
          cubesInstancedRef.current!.setColorAt(idx, _color);
        });
        if (cubesInstancedRef.current.instanceColor) {
          cubesInstancedRef.current.instanceColor.needsUpdate = true;
        }
      }

      if (spheresInstancedRef.current) {
        sphereSeeds.forEach((seed, idx) => {
          _color.set(seed.luminance);
          spheresInstancedRef.current!.setColorAt(idx, _color);
        });
        if (spheresInstancedRef.current.instanceColor) {
          spheresInstancedRef.current.instanceColor.needsUpdate = true;
        }
      }
    }, [sharedGeometries.icoVertexList, cubeSeeds, sphereSeeds]);

    useEffect(() => {
      return () => {
        sharedGeometries.nucleusGeo.dispose();
        sharedGeometries.centralGlassGeo.dispose();
        sharedGeometries.unitSphereGeo.dispose();
        sharedGeometries.unitBoxGeo.dispose();
        sharedGeometries.ringOuterGeo.dispose();
        sharedGeometries.ringMidGeo.dispose();
        sharedGeometries.ringInnerGeo.dispose();
        sharedGeometries.icoEdgesGeo.dispose();
        lineGeometry.dispose();
        haloTexture.dispose();
      };
    }, [sharedGeometries, lineGeometry, haloTexture]);

    useFrame((state, delta) => {
      const dt = Math.min(delta, 0.05);
      const colorStep = 1 - Math.exp(-7.0 * dt);
      const targets = colorTargetsRef.current;

      if (haloMatRef.current) {
        haloMatRef.current.color.lerp(targets.accent, colorStep);
        haloMatRef.current.opacity = THREE.MathUtils.damp(
          haloMatRef.current.opacity,
          targets.isDark ? 0.66 : 0.28,
          7.0,
          dt
        );
      }

      if (nucleusMatRef.current) {
        nucleusMatRef.current.color.lerp(targets.accent, colorStep);
        nucleusMatRef.current.emissive.lerp(targets.accent2, colorStep);
        nucleusMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          nucleusMatRef.current.emissiveIntensity,
          targets.isDark ? 1.35 : 0.8,
          7.0,
          dt
        );
      }

      if (glassSphereMatRef.current) {
        glassSphereMatRef.current.color.lerp(targets.accentSoft, colorStep);
        glassSphereMatRef.current.emissive.lerp(targets.accent, colorStep);
        glassSphereMatRef.current.opacity = THREE.MathUtils.damp(
          glassSphereMatRef.current.opacity,
          targets.isDark ? 0.24 : 0.3,
          7.0,
          dt
        );
      }

      if (icoLineMatRef.current) {
        icoLineMatRef.current.color.lerp(targets.wireColor, colorStep);
        icoLineMatRef.current.opacity = THREE.MathUtils.damp(
          icoLineMatRef.current.opacity,
          targets.isDark ? 0.62 : 0.45,
          7.0,
          dt
        );
      }

      if (icoVertMatRef.current) {
        icoVertMatRef.current.color.lerp(targets.accentSoft, colorStep);
        icoVertMatRef.current.emissive.lerp(targets.accent, colorStep);
      }

      if (ringOuterMatRef.current) {
        ringOuterMatRef.current.color.lerp(targets.wireColor, colorStep);
        ringOuterMatRef.current.emissive.lerp(targets.accent, colorStep);
        ringOuterMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          ringOuterMatRef.current.emissiveIntensity,
          targets.isDark ? 0.45 : 0.2,
          7.0,
          dt
        );
      }

      if (ringMidMatRef.current) {
        ringMidMatRef.current.color.lerp(targets.accent, colorStep);
        ringMidMatRef.current.emissive.lerp(targets.accent, colorStep);
        ringMidMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          ringMidMatRef.current.emissiveIntensity,
          targets.isDark ? 0.65 : 0.3,
          7.0,
          dt
        );
      }

      if (ringInnerMatRef.current) {
        ringInnerMatRef.current.color.lerp(targets.accentSoft, colorStep);
        ringInnerMatRef.current.emissive.lerp(targets.accent2, colorStep);
        ringInnerMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          ringInnerMatRef.current.emissiveIntensity,
          targets.isDark ? 0.85 : 0.4,
          7.0,
          dt
        );
      }

      if (cubesMatRef.current) {
        cubesMatRef.current.color.lerp(targets.accent2, colorStep);
        cubesMatRef.current.emissive.lerp(targets.accent, colorStep);
        cubesMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          cubesMatRef.current.emissiveIntensity,
          targets.isDark ? 0.35 : 0.14,
          7.0,
          dt
        );
      }

      if (spheresMatRef.current) {
        spheresMatRef.current.color.lerp(targets.accentSoft, colorStep);
        spheresMatRef.current.emissive.lerp(targets.accent, colorStep);
        spheresMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
          spheresMatRef.current.emissiveIntensity,
          targets.isDark ? 0.58 : 0.24,
          7.0,
          dt
        );
      }

      const elapsed = reducedMotion ? 0 : state.clock.elapsedTime;
      const sp = sceneScrollState.scrollProgress;

      const wNetwork =
        THREE.MathUtils.smoothstep(sp, 0.12, 0.34) *
        (1 - THREE.MathUtils.smoothstep(sp, 0.55, 0.72));
      const wConduit =
        THREE.MathUtils.smoothstep(sp, 0.55, 0.74) *
        (1 - THREE.MathUtils.smoothstep(sp, 0.84, 0.96));

      const heroOffsetX = isDesktop ? 2.25 : 0;
      const heroOffsetY = isDesktop ? 0.12 : 0.35;
      const targetGroupX = THREE.MathUtils.lerp(
        heroOffsetX,
        0,
        THREE.MathUtils.smoothstep(sp, 0.08, 0.32)
      );
      const targetGroupY =
        heroOffsetY + Math.sin(elapsed * 0.85) * (reducedMotion ? 0 : 0.12);

      if (rootGroupRef.current) {
        rootGroupRef.current.position.x = THREE.MathUtils.damp(
          rootGroupRef.current.position.x,
          targetGroupX + sceneScrollState.pointerX * 0.32,
          5.0,
          dt
        );
        rootGroupRef.current.position.y = THREE.MathUtils.damp(
          rootGroupRef.current.position.y,
          targetGroupY + sceneScrollState.pointerY * 0.24,
          5.0,
          dt
        );

        const targetRotX = -sceneScrollState.pointerY * 0.22 + sp * 0.45;
        const targetRotY =
          sceneScrollState.pointerX * 0.32 +
          elapsed * 0.11 +
          sp * Math.PI * 0.85;

        rootGroupRef.current.rotation.x = THREE.MathUtils.damp(
          rootGroupRef.current.rotation.x,
          targetRotX,
          4.6,
          dt
        );
        rootGroupRef.current.rotation.y = THREE.MathUtils.damp(
          rootGroupRef.current.rotation.y,
          targetRotY,
          4.6,
          dt
        );
      }

      if (coreGroupRef.current) {
        const targetCoreScale = 1 - wNetwork * 0.22 - wConduit * 0.18;
        const dampedScale = THREE.MathUtils.damp(
          coreGroupRef.current.scale.x,
          targetCoreScale,
          5.0,
          dt
        );
        coreGroupRef.current.scale.setScalar(dampedScale);
      }

      if (icoWireRef.current) {
        icoWireRef.current.rotation.y = -elapsed * 0.24;
        icoWireRef.current.rotation.z = elapsed * 0.15;
        const wireScale = 1 + wNetwork * 0.42;
        icoWireRef.current.scale.setScalar(
          THREE.MathUtils.damp(icoWireRef.current.scale.x, wireScale, 5.0, dt)
        );
      }

      if (ringOuterRef.current) {
        ringOuterRef.current.rotation.x =
          Math.PI * 0.32 + elapsed * 0.28 + wConduit * 0.6;
        ringOuterRef.current.rotation.y = elapsed * 0.18;
      }
      if (ringMidRef.current) {
        ringMidRef.current.rotation.x = -Math.PI * 0.26 + elapsed * 0.22;
        ringMidRef.current.rotation.z = elapsed * 0.34 + sp * 1.4;
      }
      if (ringInnerRef.current) {
        ringInnerRef.current.rotation.y = Math.PI * 0.4 + elapsed * 0.42;
        ringInnerRef.current.rotation.x = elapsed * 0.25;
      }

      const computeBlendedPos = (seed: NodeSeed, out: THREE.Vector3) => {
        out.copy(seed.heroPos);
        if (wNetwork > 0.001) {
          out.lerp(seed.networkPos, wNetwork);
        }
        if (wConduit > 0.001) {
          out.lerp(seed.conduitPos, wConduit);
        }
        if (!reducedMotion) {
          out.y += Math.sin(elapsed * seed.speed + seed.phase) * 0.14;
        }
      };

      if (cubesInstancedRef.current) {
        for (let i = 0; i < cubeSeeds.length; i++) {
          const seed = cubeSeeds[i];
          computeBlendedPos(seed, _vecA);
          const pIdx = i * 3;
          positionsBuffer[pIdx] = _vecA.x;
          positionsBuffer[pIdx + 1] = _vecA.y;
          positionsBuffer[pIdx + 2] = _vecA.z;

          _dummy.position.copy(_vecA);
          _dummy.rotation.set(
            elapsed * 0.6 + seed.phase,
            elapsed * 0.45 + seed.phase,
            0
          );
          _dummy.scale.setScalar(seed.scale * (1 + wNetwork * 0.18));
          _dummy.updateMatrix();
          cubesInstancedRef.current.setMatrixAt(i, _dummy.matrix);
        }
        cubesInstancedRef.current.instanceMatrix.needsUpdate = true;
      }

      if (spheresInstancedRef.current) {
        const offsetBase = cubeSeeds.length;
        for (let i = 0; i < sphereSeeds.length; i++) {
          const seed = sphereSeeds[i];
          computeBlendedPos(seed, _vecB);
          const pIdx = (offsetBase + i) * 3;
          positionsBuffer[pIdx] = _vecB.x;
          positionsBuffer[pIdx + 1] = _vecB.y;
          positionsBuffer[pIdx + 2] = _vecB.z;

          _dummy.position.copy(_vecB);
          _dummy.rotation.set(0, 0, 0);
          _dummy.scale.setScalar(seed.scale * 0.95 * (1 + wNetwork * 0.22));
          _dummy.updateMatrix();
          spheresInstancedRef.current.setMatrixAt(i, _dummy.matrix);
        }
        spheresInstancedRef.current.instanceMatrix.needsUpdate = true;
      }

      if (networkLinesRef.current) {
        const posAttr = lineGeometry.getAttribute(
          'position'
        ) as THREE.BufferAttribute;
        for (let p = 0; p < neighborPairs.length; p++) {
          const [idxA, idxB] = neighborPairs[p];
          const a3 = idxA * 3;
          const b3 = idxB * 3;
          posAttr.setXYZ(
            p * 2,
            positionsBuffer[a3],
            positionsBuffer[a3 + 1],
            positionsBuffer[a3 + 2]
          );
          posAttr.setXYZ(
            p * 2 + 1,
            positionsBuffer[b3],
            positionsBuffer[b3 + 1],
            positionsBuffer[b3 + 2]
          );
        }
        posAttr.needsUpdate = true;

        const mat = networkLinesRef.current.material as THREE.LineBasicMaterial;
        mat.color.lerp(targets.wireColor, colorStep);
        const baseOpacity = targets.isDark ? 0.14 : 0.12;
        const expandedOpacity = targets.isDark ? 0.46 : 0.32;
        mat.opacity = THREE.MathUtils.lerp(
          baseOpacity,
          expandedOpacity,
          Math.max(wNetwork, wConduit * 0.8)
        );
      }
    });

    return (
      <group ref={rootGroupRef}>
        <sprite scale={[6.8, 6.8, 1]} position={[0, 0, -0.8]}>
          <spriteMaterial
            ref={haloMatRef}
            map={haloTexture}
            color={mountDef.three.accent}
            transparent
            opacity={mountDef.isDark ? 0.66 : 0.28}
            depthWrite={false}
            blending={THREE.NormalBlending}
          />
        </sprite>

        <group ref={coreGroupRef}>
          <mesh geometry={sharedGeometries.nucleusGeo} renderOrder={1}>
            <meshStandardMaterial
              ref={nucleusMatRef}
              color={mountDef.three.accent}
              emissive={mountDef.three.accent2}
              emissiveIntensity={mountDef.isDark ? 1.35 : 0.8}
              roughness={0.22}
              metalness={0.75}
            />
          </mesh>

          <mesh geometry={sharedGeometries.centralGlassGeo} renderOrder={3}>
            <meshPhysicalMaterial
              ref={glassSphereMatRef}
              color={mountDef.three.accentSoft}
              emissive={mountDef.three.accent}
              emissiveIntensity={mountDef.isDark ? 0.14 : 0.06}
              roughness={0.07}
              metalness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.05}
              envMapIntensity={1.6}
              transparent
              opacity={mountDef.isDark ? 0.24 : 0.3}
              depthWrite={false}
            />
          </mesh>
        </group>

        <group ref={icoWireRef}>
          <lineSegments geometry={sharedGeometries.icoEdgesGeo}>
            <lineBasicMaterial
              ref={icoLineMatRef}
              color={
                mountDef.isDark
                  ? mountDef.three.accent2
                  : mountDef.three.accent
              }
              transparent
              opacity={mountDef.isDark ? 0.62 : 0.45}
            />
          </lineSegments>

          <instancedMesh
            ref={icoVerticesRef}
            args={[
              sharedGeometries.unitSphereGeo,
              undefined,
              sharedGeometries.icoVertexList.length,
            ]}
          >
            <meshStandardMaterial
              ref={icoVertMatRef}
              color={mountDef.three.accentSoft}
              emissive={mountDef.three.accent}
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.85}
            />
          </instancedMesh>
        </group>

        <mesh ref={ringOuterRef} geometry={sharedGeometries.ringOuterGeo}>
          <meshStandardMaterial
            ref={ringOuterMatRef}
            color={
              mountDef.isDark
                ? mountDef.three.accent2
                : mountDef.three.accent
            }
            emissive={mountDef.three.accent}
            emissiveIntensity={mountDef.isDark ? 0.45 : 0.2}
            roughness={0.16}
            metalness={0.92}
          />
        </mesh>

        <mesh ref={ringMidRef} geometry={sharedGeometries.ringMidGeo}>
          <meshStandardMaterial
            ref={ringMidMatRef}
            color={mountDef.three.accent}
            emissive={mountDef.three.accent}
            emissiveIntensity={mountDef.isDark ? 0.65 : 0.3}
            roughness={0.44}
            metalness={0.62}
          />
        </mesh>

        <mesh ref={ringInnerRef} geometry={sharedGeometries.ringInnerGeo}>
          <meshStandardMaterial
            ref={ringInnerMatRef}
            color={mountDef.three.accentSoft}
            emissive={mountDef.three.accent2}
            emissiveIntensity={mountDef.isDark ? 0.85 : 0.4}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>

        <instancedMesh
          ref={cubesInstancedRef}
          args={[sharedGeometries.unitBoxGeo, undefined, cubeSeeds.length]}
          frustumCulled={false}
        >
          <meshStandardMaterial
            ref={cubesMatRef}
            color={mountDef.three.accent2}
            roughness={0.24}
            metalness={0.82}
            emissive={mountDef.three.accent}
            emissiveIntensity={mountDef.isDark ? 0.35 : 0.14}
          />
        </instancedMesh>

        <instancedMesh
          ref={spheresInstancedRef}
          args={[sharedGeometries.unitSphereGeo, undefined, sphereSeeds.length]}
          frustumCulled={false}
        >
          <meshStandardMaterial
            ref={spheresMatRef}
            color={mountDef.three.accentSoft}
            roughness={0.14}
            metalness={0.35}
            emissive={mountDef.three.accent}
            emissiveIntensity={mountDef.isDark ? 0.58 : 0.24}
          />
        </instancedMesh>

        <lineSegments
          ref={networkLinesRef}
          geometry={lineGeometry}
          frustumCulled={false}
        >
          <lineBasicMaterial
            color={
              mountDef.isDark
                ? mountDef.three.accent2
                : mountDef.three.accent
            }
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </lineSegments>
      </group>
    );
  }
);

FloatingObjects.displayName = 'FloatingObjects';
