// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },
  // Performance optimizations
  compressHTML: true,
  build: {
    assets: 'assets',
    assetsPrefix: '/assets/',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover'
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  }
});