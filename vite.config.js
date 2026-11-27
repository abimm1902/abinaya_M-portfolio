import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// INLINE=1 embeds every asset (photo, resume PDF) in the bundle for single-file previews.
export default defineConfig({
  plugins: [react()],
  build: { assetsInlineLimit: process.env.INLINE ? 1e9 : 4096 },
});
