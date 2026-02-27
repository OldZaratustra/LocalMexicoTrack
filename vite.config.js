import { sveltePreprocess } from 'svelte-preprocess';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [svelte({
    preprocess: sveltePreprocess(),
  })],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
  },
});