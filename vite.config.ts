import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 프로젝트 사이트(https://eonyoga.github.io/eon-yoga-app/) 기준 경로
export default defineConfig({
  base: '/eon-yoga-app/',
  plugins: [react()],
})
