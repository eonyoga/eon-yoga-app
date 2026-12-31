import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 커스텀 도메인(https://eonwellness.co.kr/) 기준 경로
// `npm run build` → dist/ 생성 후 docs/ 로 동기화됩니다.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
