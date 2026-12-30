# 언요가(EON YOGA) 웹 서비스

언요가(EON YOGA)의 공식 홈페이지와 관리자 페이지를 담은 웹 서비스입니다.
싱잉볼 · 차 · 요가 · 감정 · 협업 — 기업·공공기관 웰니스 출강과 소규모 리트릿을 소개합니다.

## 바로 열어 보기

| 구분 | 주소 |
| --- | --- |
| Main | https://eonyoga.github.io/eon-yoga-app/ |
| 언요가 소개 | https://eonyoga.github.io/eon-yoga-app/#/about |
| 기업·기관 프로그램 | https://eonyoga.github.io/eon-yoga-app/#/programs |
| 출강 사례 | https://eonyoga.github.io/eon-yoga-app/#/cases |
| 자주 묻는 질문 | https://eonyoga.github.io/eon-yoga-app/#/faq |
| 강의 및 협업 문의 | https://eonyoga.github.io/eon-yoga-app/#/contact |
| 관리자 페이지 | https://eonyoga.github.io/eon-yoga-app/#/admin |
| B안(미니멀) 시안 | https://eonyoga.github.io/eon-yoga-app/#/v2 |

## 디자인 시안 A / B 비교

화면 아래 중앙의 반투명 스위처(`A안 · 에이전시` | `B안 · 미니멀`)로 두 시안을 바로 오가며 비교할 수 있습니다.

- **A안 (`#/`, 기본)** — 에이전시 무드: 풀블리드 히어로, 포인트 컬러 한 단어 강조, 우하단 원형 `CONTACT NOW` 배지, 6개 탭
- **B안 (`#/v2`)** — 미니멀 시네마틱 무드(Time To): 딥차콜 배경, 얇은 세로선(`|`) 내비게이션, 괄호 포인트 타이포(`IT'S TIME TO ( REST )`), 한 페이지 스크롤 구성

둘 중 하나가 정해지면 `src/components/DesignPreviewSwitcher.tsx` 사용과 반대 시안(라우트/페이지)을 지우면 됩니다.

## 탭별 내용 (A안 기준 · B안도 같은 콘텐츠를 모두 담고 있습니다)

- **Main** — 메인 카피("몸만 움직이는 요가가 아닙니다. 말도, 요가복도, 어색함도 필요 없습니다."), 함께한 기업·기관 20곳 로고 미리보기, 각 탭으로 가는 핵심 요약
- **언요가 소개** — 세 가지 질문 구조
  - 어디에서 강의했는가? — 20개 기업·공공기관 로고월 + 대표 기관 한 줄 요약
  - 누가 진행하는가? — 대표 박혜빈 프로필, 학력 · 전문 자격 · 강의 경력
  - 어떻게 운영하는가? — 맞춤형 기획 능력, 참여자 후기 자리(추가 예정)
- **기업·기관 프로그램** — 01 신체 건강 · 02 스트레스 관리 및 명상 · 03 힐링 체험 및 취미 · 04 건강한 생활 및 친환경 체험, 맞춤형 프로그램 기획 및 운영(운영 분야·운영 형태), 진행 방식·공간 안내, 출강 진행 절차 4단계, 마무리 카피
- **출강 사례** — 참여자 얼굴이 블러 처리되었거나 보이지 않는 현장 사진 3컷 + 사례 확장 자리
- **자주 묻는 질문** — 15문항 아코디언, 카테고리 필터(`전체` / `운영·공간` / `대상·참여` / `예약·비용·행정`)
- **강의 및 협업 문의** — 바로 통화(`tel:+821054140821`), 이메일(`hyebin@eonwellness.co.kr`), 카카오톡(링크 연결 예정), 인스타그램(`@yoga_eon`)
- **관리자 페이지(`#/admin`)** — Supabase 연결 상태 배지, 예시 요약 타일, 다음에 붙일 기능 안내

> FAQ와 공개 페이지에는 구체적인 강사료 금액, `간이과세자`, `우대가`, `할인`, 치료·진단·의료 효과 표현을 넣지 않았습니다.

## 문의 채널 바꾸기

`src/config/contact.ts` 한 파일에서 전화·메일·카카오톡·인스타그램 링크를 관리합니다.
카카오톡 채널·오픈채팅 링크가 준비되면 `kakao.url`에 주소를 넣기만 하면 문의 탭의 카카오톡 버튼이 바로 링크로 바뀝니다.

## 사진과 워터마크

- 사이트의 모든 사진은 `src/components/WatermarkedPhoto.tsx` 컴포넌트로 표시되며, 사진 오른쪽 아래에 투명 EON 심볼 워터마크가 자동으로 들어갑니다.
- 워터마크 색은 사진 밝기에 따라 고릅니다 — 밝은 사진은 `green`, 어두운 사진은 `ivory` (사진 목록: `src/data/site.ts` 의 `tone`).
- 워터마크 이미지: `public/images/eon-watermark-green.png`, `public/images/eon-watermark-ivory.png`
- 20개 기업·기관 로고월 이미지는 로고 모음이라 워터마크를 넣지 않습니다.
- 새 사진은 `public/images/`에 넣고 `WatermarkedPhoto`로 감싸면 워터마크가 자동으로 적용됩니다. (참여자 얼굴이 보이는 사진은 쓰지 않습니다.)

## 자동 배포는 이렇게 됩니다

`npm run build` 를 실행하면 `dist/` 에 빌드된 뒤 `docs/` 로 자동 복사됩니다(`scripts/sync-docs.mjs`).
`main` 브랜치에 push하면 GitHub Pages가 `main` / `/docs` 폴더에서 사이트를 자동으로 다시 배포합니다.

- Pages 설정: `Deploy from a branch` → `main` / `/docs`
- 자동 배포(워크플로) 설정 파일: `.github/workflows/deploy.yml` — Pages 소스를 `GitHub Actions`로 바꾸면 이 워크플로가 `dist/` 를 배포하도록 그대로 쓸 수 있습니다.

## 나중에 Supabase를 연결하려면

1. GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables** 에 아래 두 값을 추가합니다.
   - `VITE_SUPABASE_URL` — Supabase 프로젝트 주소
   - `VITE_SUPABASE_ANON_KEY` — Supabase 공개용(anon) 키
2. 다시 push하면 자동으로 연결된 버전이 배포됩니다.

> `service_role` 같은 비밀 키는 절대 넣지 않습니다.

## 폴더 구성 (참고)

```
eon-yoga-app/
├─ public/images/        사진 · 워터마크 (로고 벽, 프로필, 출강 사례, EON 워터마크)
├─ scripts/sync-docs.mjs 빌드 결과(dist)를 docs/ 로 복사
├─ docs/                 GitHub Pages가 배포하는 빌드 결과물
├─ src/
│  ├─ config/contact.ts  문의 채널 설정 (전화 · 메일 · 카카오톡 · 인스타그램)
│  ├─ pages/             Main · 소개 · 프로그램 · 출강 사례 · FAQ · 문의 · B안(v2) · 관리자
│  ├─ components/        상단 탭, 바닥글, 워터마크 사진 컴포넌트, A/B 스위처
│  ├─ data/              프로그램 · 소개 · FAQ 등 홈페이지 글
│  └─ lib/supabase.ts    Supabase 연결 준비 코드
├─ .github/workflows/    자동 배포 설정
└─ .env.example          Supabase 환경 변수 예시
```

---

사용 기술: React · TypeScript · Vite · Tailwind CSS · React Router(HashRouter) · Supabase
