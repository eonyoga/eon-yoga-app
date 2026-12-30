import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 프로젝트 사이트(https://eonyoga.github.io/eon-yoga-app/) 기준 경로
// 빌드 결과는 docs/ 에 만들어지며, main 브랜치의 docs/ 폴더에서 바로 배포됩니다.
export default defineConfig({
  base: '/eon-yoga-app/',
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
