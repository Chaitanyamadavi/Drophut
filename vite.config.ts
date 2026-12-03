import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./how-it-works/index.html', import.meta.url)),
        fileURLToPath(new URL('./numbers/index.html', import.meta.url)),
      ],
    },
  },
})
