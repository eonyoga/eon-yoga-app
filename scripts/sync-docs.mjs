// npm run build 후 dist/ 의 빌드 결과를 docs/ 로 복사합니다.
// (GitHub Pages가 main 브랜치의 /docs 폴더에서 바로 배포되기 때문입니다.)
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'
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

// /cases 처럼 # 없는 직링크도 /#/cases 로 매끄럽게 보내기 위한 SPA 404 리다이렉트
const fallback404 = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <title>EON YOGA | 언요가</title>
  <script>
    (function () {
      var p = location.pathname.replace(/^\\/+/, '');
      if (p && !location.hash) {
        location.replace('/#/' + p + location.search);
      } else {
        location.replace('/');
      }
    })();
  </script>
</head>
<body style="background:#1D2D23;color:#F3EFE6;font-family:sans-serif;padding:40px;text-align:center;">
  이동 중입니다…
</body>
</html>
`
writeFileSync(resolve(docs, '404.html'), fallback404, 'utf-8')
console.log('dist/ → docs/ 복사 및 404.html 리다이렉트 생성 완료')
