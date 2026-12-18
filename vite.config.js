import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Two build targets:
//   pnpm build         → dist/         a normal production app (hashed JS/CSS/font/image files, pages split into chunks)
//   pnpm build:single  → dist-single/  one self-contained index.html for client review (opens by double-click)
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    // Relative asset URLs, so the build works from any folder or sub-path (routing is hash-based).
    base: './',
    plugins: [react(), single && viteSingleFile({ removeViteModuleLoader: true })].filter(Boolean),
    server: { port: 5173 },
    preview: { port: 4173 },
    build: single
      ? {
          outDir: 'dist-single',
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          chunkSizeWarningLimit: 5000,
          target: 'es2020',
        }
      : {
          outDir: 'dist',
          target: 'es2020',
          chunkSizeWarningLimit: 900,
        },
  };
});
