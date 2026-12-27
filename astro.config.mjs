// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  build: {
    // Single-page site: the one stylesheet is the only render-blocking
    // request, so inline it rather than paying a round trip for it.
    // Astro's default ('auto') only inlines sheets under 4kB.
    inlineStylesheets: 'always'
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
