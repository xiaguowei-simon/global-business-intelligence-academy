import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
          'data-tech': ['./src/data/companies/tech.ts'],
          'data-consumer': ['./src/data/companies/consumer.ts'],
          'data-luxury': ['./src/data/companies/luxury.ts'],
          'data-auto': ['./src/data/companies/auto.ts'],
          'data-china': ['./src/data/companies/chinaInternet.ts'],
          'data-gaming': ['./src/data/companies/gamingMedia.ts'],
        },
      },
    },
  },
});
