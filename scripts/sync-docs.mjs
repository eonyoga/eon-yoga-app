// npm run build 후 dist/ 의 빌드 결과를 docs/ 로 복사합니다.
// (GitHub Pages가 main 브랜치의 /docs 폴더에서 바로 배포되기 때문입니다.)
import { cpSync, existsSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(process.cwd())
const dist = resolve(root, 'dist')
const docs = resolve(root, 'docs')

if (!existsSync(dist)) {
  console.error('dist/ 폴더가 없습니다. 먼저 vite build 를 실행하세요.')
  process.exit(1)
}

rmSync(docs, { recursive: true, force: true })
cpSync(dist, docs, { recursive: true })
console.log('dist/ → docs/ 복사 완료')
