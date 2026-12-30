import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 프로젝트 사이트(https://eonyoga.github.io/eon-yoga-app/) 기준 경로
// `npm run build` → dist/ 생성 후 docs/ 로 동기화됩니다.
export default defineConfig({
  base: '/eon-yoga-app/',
  plugins: [react()],
})
