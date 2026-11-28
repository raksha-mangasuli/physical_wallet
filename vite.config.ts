import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build works from a GitHub Pages sub-path as well as from a root domain.
export default defineConfig({ base: './', plugins: [react()] });
