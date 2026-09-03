import { defineConfig } from 'vite'
import { copyFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sites } from '@openai/sites-vite-plugin'
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sites(),
    { name: 'sites-worker-entry', closeBundle() { copyFileSync('public/worker.js', 'dist/index.js') } },
  ],
})
