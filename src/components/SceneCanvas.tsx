import React, { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { CameraRig } from './CameraRig';
import { HeroModel } from './HeroModel';
import { isLowPowerDevice, isWebGLAvailable } from '../utils/webgl';

interface SceneCanvasProps {
  reducedMotion: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Pure CSS cinematic fallback rendered when WebGL is disabled, unsupported, or encounters context loss.
 */
const CssFallbackScene: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07080C]" aria-hidden="true">
    <div className="absolute right-[-10%] top-[12%] h-[520px] w-[520px] rounded-full bg-[#D4AF37]/12 blur-[130px]" />
    <div className="absolute bottom-[-8%] left-[-6%] h-[460px] w-[460px] rounded-full bg-[#38BDF8]/12 blur-[130px]" />
    <div className="grain-overlay absolute inset-0 opacity-70" />
    <div className="absolute right-[12%] top-[28%] hidden h-72 w-72 rounded-full border border-[#D4AF37]/20 lg:block" />
    <div className="absolute right-[14.5%] top-[30.5%] hidden h-56 w-56 rotate-45 rounded-3xl border border-[#38BDF8]/15 lg:block" />
  </div>
);

/**
 * Persistent full-screen Three.js cinematic backdrop.
 * Cap pixel ratio at 1.5, gracefully adapt on mobile/low-power hardware, and never intercept DOM clicks.
 */
export const SceneCanvas: React.FC<SceneCanvasProps> = ({ reducedMotion }) => {
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const canvasCleanupRef = React.useRef<(() => void) | null>(null);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());
    const updateDevice = () => setIsMobile(isLowPowerDevice());
    updateDevice();
    window.addEventListener('resize', updateDevice, { passive: true });
    return () => {
      window.removeEventListener('resize', updateDevice);
      canvasCleanupRef.current?.();
      canvasCleanupRef.current = null;
    };
  }, []);

  if (!webglReady || contextLost) {
    return <CssFallbackScene />;
  }

  return (
    <WebGLErrorBoundary fallback={<CssFallbackScene />}>
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.25, 7.6], fov: 44, near: 0.1, far: 60 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            canvas.addEventListener('webglcontextlost', handleLost, { once: true });
            canvasCleanupRef.current = () => {
              canvas.removeEventListener('webglcontextlost', handleLost);
            };
          }}
        >
          <color attach="background" args={['#07080C']} />
          <fog attach="fog" args={['#07080C', 9, 24]} />

          {/* Cinematic three-point gold & cyan lighting */}
          <ambientLight intensity={0.28} color="#C7D2FE" />
          <directionalLight position={[5.5, 4.5, 5]} intensity={2.15} color="#FDE68A" />
          <directionalLight position={[-6, -2.5, 3]} intensity={1.35} color="#38BDF8" />
          <pointLight position={[2.2, 1.2, 3.2]} intensity={16} distance={14} decay={2} color="#D4AF37" />
          <pointLight position={[-2.8, -0.5, -2.5]} intensity={14} distance={16} decay={2} color="#38BDF8" />
          <hemisphereLight args={['#38BDF8', '#1C1406', 0.35]} />

          <Suspense fallback={null}>
            <CameraRig reducedMotion={reducedMotion} />
            <HeroModel isMobile={isMobile} reducedMotion={reducedMotion} />

            {!isMobile && !reducedMotion && (
              <EffectComposer multisampling={0}>
                <Bloom
                  luminanceThreshold={0.85}
                  mipmapBlur
                  intensity={0.42}
                />
                <Vignette eskil={false} offset={0.22} darkness={0.62} />
              </EffectComposer>
            )}
          </Suspense>
        </Canvas>
        {/* Subtle readability vignette so foreground typography always maintains high contrast */}
        <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#07080C]/55 via-transparent to-[#07080C]/85" />
      </div>
    </WebGLErrorBoundary>
  );
};
