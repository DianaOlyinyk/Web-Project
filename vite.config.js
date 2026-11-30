import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keep the app and React Leaflet on the same React instance, even when
  // Vite is launched from the parent workspace that has its own node_modules.
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
})
