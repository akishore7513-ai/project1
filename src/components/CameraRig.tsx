import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  reducedMotion: boolean;
}

/**
 * Scroll- and pointer-driven cinematic camera controller.
 * Smoothly interpolates dolly, orbit offset, and lookAt target as the user moves through Acts I–V.
 */
export const CameraRig: React.FC<CameraRigProps> = ({ reducedMotion }) => {
  const { camera } = useThree();
  const scrollProgress = useRef(0);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const lookAtVec = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3(0, 0.25, 7.6));

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      pointerTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', updateScroll);
    };
  }, [reducedMotion]);

  useFrame((state, delta) => {
    const t = reducedMotion ? 0 : state.clock.elapsedTime;
    const p = scrollProgress.current;
    const dt = Math.min(delta, 0.05);

    // Choreographed camera path across portfolio sections
    const orbitAngle = p * Math.PI * 0.72 + (reducedMotion ? 0 : Math.sin(t * 0.16) * 0.08);
    const radius = 7.4 - Math.sin(p * Math.PI) * 1.45;
    const camY = 0.25 + Math.sin(p * Math.PI * 2) * 0.65 - p * 0.35;

    const parallaxX = reducedMotion ? 0 : pointerTarget.current.x * 0.55;
    const parallaxY = reducedMotion ? 0 : -pointerTarget.current.y * 0.32;

    targetPos.current.set(
      Math.sin(orbitAngle) * radius * 0.52 + parallaxX,
      camY + parallaxY,
      Math.cos(orbitAngle) * radius
    );

    const lerpFactor = reducedMotion ? 0.15 : 1 - Math.exp(-dt * 2.8);
    camera.position.lerp(targetPos.current, lerpFactor);

    // Subtle shifting focal point so centerpiece stays framed beside editorial text
    const desiredLookX = Math.sin(p * Math.PI * 2) * 0.45;
    const desiredLookY = 0.05 - p * 0.15;
    lookAtVec.current.x = THREE.MathUtils.lerp(lookAtVec.current.x, desiredLookX, lerpFactor);
    lookAtVec.current.y = THREE.MathUtils.lerp(lookAtVec.current.y, desiredLookY, lerpFactor);
    lookAtVec.current.z = 0;

    camera.lookAt(lookAtVec.current);
  });

  return null;
};
