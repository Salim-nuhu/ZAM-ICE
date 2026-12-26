import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite is the dev server + build tool. This one line hands every .jsx file to
// the React plugin, which adds Fast Refresh (your edits appear without a full
// page reload) and the automatic JSX runtime.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
})
