import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// ⬇️ IMPORT NYA BENAR
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss()  // ⬅️ PASTIKAN ADA "()" NYA
  ],
})