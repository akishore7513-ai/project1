import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroModelProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Builds crisp procedural Three.js extruded geometry for the metallic gold "AK" sculpture.
 * Zero external GLB dependencies required.
 */
function createAkGeometries() {
  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.24,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.032,
    bevelThickness: 0.035,
  };

  // Stylized geometric "A"
  const shapeA = new THREE.Shape();
  shapeA.moveTo(-1.38, -0.82);
  shapeA.lineTo(-0.74, 0.85);
  shapeA.lineTo(-0.46, 0.85);
  shapeA.lineTo(0.18, -0.82);
  shapeA.lineTo(-0.14, -0.82);
  shapeA.lineTo(-0.31, -0.35);
  shapeA.lineTo(-0.89, -0.35);
  shapeA.lineTo(-1.06, -0.82);
  shapeA.closePath();

  const holeA = new THREE.Path();
  holeA.moveTo(-0.78, -0.05);
  holeA.lineTo(-0.6, 0.44);
  holeA.lineTo(-0.42, -0.05);
  holeA.closePath();
  shapeA.holes.push(holeA);

  // Stylized geometric "K"
  const shapeK = new THREE.Shape();
  shapeK.moveTo(0.26, -0.82);
  shapeK.lineTo(0.26, 0.85);
  shapeK.lineTo(0.56, 0.85);
  shapeK.lineTo(0.56, 0.14);
  shapeK.lineTo(1.12, 0.85);
  shapeK.lineTo(1.48, 0.85);
  shapeK.lineTo(0.84, 0.04);
  shapeK.lineTo(1.52, -0.82);
  shapeK.lineTo(1.14, -0.82);
  shapeK.lineTo(0.56, -0.08);
  shapeK.lineTo(0.56, -0.82);
  shapeK.closePath();

  const geoA = new THREE.ExtrudeGeometry(shapeA, extrudeSettings);
  const geoK = new THREE.ExtrudeGeometry(shapeK, extrudeSettings);
  geoA.translate(0, 0, -0.12);
  geoK.translate(0, 0, -0.12);

  return { geoA, geoK };
}

/**
 * Persistent cinematic 3D sculpture:
 * - Obsidian monolith core
 * - Metallic gold AK monogram centerpiece
 * - Futuristic cyan/gold holographic rings
 * - Subtle orbital workspace node cluster + holographic avatar silhouette
 * - Floating dust particle field
 */
export const HeroModel: React.FC<HeroModelProps> = ({ isMobile, reducedMotion }) => {
  const rootRef = useRef<THREE.Group>(null);
  const akRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const avatarGroupRef = useRef<THREE.Group>(null);
  const workspaceRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const scrollRef = useRef(0);

  const { geoA, geoK } = useMemo(() => createAkGeometries(), []);

  const particleCount = isMobile ? 280 : 620;
  const particleGeometry = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const gold = new THREE.Color('#D4AF37');
    const cyan = new THREE.Color('#38BDF8');
    const softWhite = new THREE.Color('#F4F4F6');

    for (let i = 0; i < particleCount; i++) {
      const r = 3.1 + Math.random() * 11.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      const mixPick = Math.random();
      const c = mixPick < 0.48 ? gold : mixPick < 0.8 ? cyan : softWhite;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [particleCount]);

  // Dispose procedurally created geometries cleanly on unmount
  useEffect(() => {
    return () => {
      geoA.dispose();
      geoK.dispose();
      particleGeometry.dispose();
    };
  }, [geoA, geoK, particleGeometry]);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const p = scrollRef.current;
    const dt = Math.min(delta, 0.05);

    if (rootRef.current) {
      // Shift centerpiece gently so it frames editorial typography across sections
      const targetX = isMobile ? 0 : p < 0.2 ? 1.85 : Math.cos(p * Math.PI * 2.2) * 1.45;
      const targetY = Math.sin(t * 0.55) * 0.12 - p * 0.25;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, dt * 2.6);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, dt * 2.6);
    }

    if (akRef.current && !reducedMotion) {
      akRef.current.rotation.y = Math.sin(t * 0.42) * 0.34 + p * Math.PI * 0.9;
      akRef.current.rotation.x = Math.cos(t * 0.28) * 0.08;
    }

    if (ringsRef.current && !reducedMotion) {
      ringsRef.current.rotation.z = t * 0.12 + p * 1.4;
      ringsRef.current.rotation.y = -t * 0.09;
    }

    if (avatarGroupRef.current && !reducedMotion) {
      avatarGroupRef.current.position.y = -0.35 + Math.sin(t * 0.7 + 1.2) * 0.14;
      avatarGroupRef.current.rotation.y = -t * 0.32;
    }

    if (workspaceRef.current && !reducedMotion) {
      workspaceRef.current.position.y = 0.65 + Math.sin(t * 0.65 + 2.4) * 0.12;
      workspaceRef.current.rotation.y = t * 0.24;
    }

    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y = t * 0.025 + p * 0.45;
      particlesRef.current.rotation.x = Math.sin(t * 0.08) * 0.04;
    }
  });

  return (
    <>
      <group ref={rootRef} position={[isMobile ? 0 : 1.85, 0, 0]} scale={isMobile ? 0.72 : 0.95}>
        {/* Dark Obsidian Monolith backing */}
        <mesh position={[0, 0, -1.05]} rotation={[0.04, -0.18, 0.02]}>
          <octahedronGeometry args={[1.62, 0]} />
          <meshStandardMaterial
            color="#0B0D14"
            metalness={0.86}
            roughness={0.22}
            envMapIntensity={1.1}
          />
        </mesh>

        {/* Subtle inner cyan wireframe monolith aura */}
        <mesh position={[0, 0, -1.05]} rotation={[0.04, -0.18, 0.02]} scale={1.12}>
          <octahedronGeometry args={[1.62, 0]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.09} />
        </mesh>

        {/* Metallic Gold AK Sculpture */}
        <group ref={akRef} position={[0, 0, 0.28]}>
          <mesh geometry={geoA} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#D4AF37"
              metalness={0.94}
              roughness={0.18}
              clearcoat={0.75}
              clearcoatRoughness={0.18}
              emissive="#6E4E05"
              emissiveIntensity={0.22}
            />
          </mesh>
          <mesh geometry={geoK} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#E5C158"
              metalness={0.95}
              roughness={0.16}
              clearcoat={0.8}
              clearcoatRoughness={0.16}
              emissive="#6E4E05"
              emissiveIntensity={0.22}
            />
          </mesh>
          {/* Floating electric cyan spark dot accent */}
          <mesh position={[1.38, 1.05, 0.08]}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={2.1}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Holographic Orbital Rings */}
        <group ref={ringsRef}>
          <mesh rotation={[Math.PI * 0.42, 0.18, 0]}>
            <torusGeometry args={[2.35, 0.014, 16, 128]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={1.25}
              transparent
              opacity={0.62}
            />
          </mesh>
          <mesh rotation={[Math.PI * 0.62, -0.35, 0.2]}>
            <torusGeometry args={[2.82, 0.012, 16, 128]} />
            <meshStandardMaterial
              color="#D4AF37"
              emissive="#D4AF37"
              emissiveIntensity={0.85}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh rotation={[0.25, 0.55, 0.4]}>
            <torusGeometry args={[3.22, 0.008, 12, 96]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.22} />
          </mesh>
        </group>

        {/* Abstract Futuristic Holographic Avatar Element (orbiting satellite) */}
        <group ref={avatarGroupRef} position={[-2.25, -0.35, -0.6]} scale={0.48}>
          <mesh position={[0, 0.92, 0]}>
            <icosahedronGeometry args={[0.42, 1]} />
            <meshStandardMaterial
              color="#38BDF8"
              wireframe
              emissive="#38BDF8"
              emissiveIntensity={0.95}
              transparent
              opacity={0.75}
            />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.22, 0.58, 1.25, 6]} />
            <meshStandardMaterial
              color="#0F172A"
              metalness={0.8}
              roughness={0.28}
              emissive="#1E3A5F"
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.78, 0]}>
            <ringGeometry args={[0.55, 0.72, 32]} />
            <meshBasicMaterial color="#D4AF37" side={THREE.DoubleSide} transparent opacity={0.55} />
          </mesh>
        </group>

        {/* Abstract Floating Developer Workspace Node (orbiting satellite) */}
        <group ref={workspaceRef} position={[2.25, 0.65, -0.85]} scale={0.5}>
          {/* Holographic monitor slab */}
          <mesh rotation={[0, -0.35, 0]}>
            <boxGeometry args={[1.45, 0.88, 0.05]} />
            <meshStandardMaterial
              color="#0D111A"
              metalness={0.85}
              roughness={0.2}
              emissive="#38BDF8"
              emissiveIntensity={0.18}
            />
          </mesh>
          <mesh position={[0, 0, 0.032]} rotation={[0, -0.35, 0]}>
            <planeGeometry args={[1.28, 0.7]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.14} wireframe />
          </mesh>
          {/* Floating keyboard plane */}
          <mesh position={[0, -0.62, 0.35]} rotation={[-1.2, 0, -0.35]}>
            <boxGeometry args={[1.2, 0.42, 0.04]} />
            <meshStandardMaterial
              color="#1A1D28"
              metalness={0.85}
              roughness={0.25}
              emissive="#D4AF37"
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      </group>

      {/* Atmospheric floating dust particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={isMobile ? 0.038 : 0.032}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
};
