import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base path ('./') by default so static builds work both on
// GitHub Pages project sites (https://<user>.github.io/<repo>/) and locally.
// Override with VITE_BASE_PATH in CI if an absolute repo path is preferred.
const base = process.env.VITE_BASE_PATH || './';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'postfx-vendor': ['@react-three/postprocessing', 'postprocessing'],
          'motion-vendor': ['gsap', 'lenis', 'framer-motion'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
