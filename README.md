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

> 예전 비교용 `#/v2` 주소는 첫 화면(`#/`)으로 보냅니다. A/B 스위처와 B안 페이지는 정리했습니다.

## 디자인 — 최종 하이브리드 (B안 구조 + A안 크림·세이지 컬러)

- **베이스**: `#FCF9F4` 따뜻한 크림 배경 · `#1E2420` 딥 차콜 잉크 텍스트 · `#4D6654` 딥 세이지그린 포인트 (`tailwind.config.js`)
- **상단 내비게이션**: 얇은 세로선(`|`)으로 구획된 미니멀 헤더(`| EON YOGA` · `| 언요가 소개` · `| 기업·기관 프로그램` · `| 출강 사례` · `| 자주 묻는 질문` · `| 강의 및 협업 문의`). 히어로 위에서는 투명, 스크롤하면 크림 반투명 + 블러로 전환.
- **히어로**: 풀블리드 싱잉볼 현장 사진(참여자 얼굴 블러 처리본) + 은은한 올리브·차콜 그라데이션 스크림. 큰 타이포 `IT'S TIME TO ( REST )` — `( REST )`만 소프트 세이지 `#9BC0A4`. 그 아래 얇은 세로선 옆에 핵심 카피. (A안의 원형 `CONTACT NOW` 스티커는 뺐습니다.)
- **본문**: B안의 큰 번호(`01`–`05`) + `border-t` 헤어라인 + 넓은 여백 리듬을 크림 배경 위에 적용. Main은 `01 OUR CLIENTS → 02 EXPLORE → 딥 세이지 CONTACT 밴드`, 각 탭은 `01 — ABOUT` … `05 — CONTACT` 번호로 시작합니다.
- **로고월**: 20개 기업·기관 로고는 원본 모노크롬/투명 PNG를 `mix-blend-multiply`로 크림 위에 바로 얹습니다(흰 박스 없음).
- **사진·워터마크**: 모든 사진은 `WatermarkedPhoto` 컴포넌트로 표시되어 오른쪽 아래에 투명 EON 심볼 워터마크가 자동으로 들어갑니다(로고월만 제외). 참여자 얼굴이 보이는 사진은 쓰지 않습니다.

## 탭별 내용

- **Main** — 히어로 카피("몸만 움직이는 요가가 아닙니다." · "말도, 요가복도, 어색함도 필요 없습니다."), 함께한 기업·기관 20곳 로고월, 한눈에 보기(프로그램·소개·사례·FAQ), 문의 CTA
- **언요가 소개** — 세 가지 질문 구조
  - 어디에서 강의했는가? — 20개 기업·공공기관 로고월 + 대표 기관 한 줄 요약
  - 누가 진행하는가? — 대표 박혜빈 프로필, 학력 · 전문 자격 14종 · 강의 경력
  - 어떻게 운영하는가? — 맞춤형 기획 능력, 참여자 후기 자리(추가 예정)
- **기업·기관 프로그램** — 01 신체 건강 · 02 스트레스 관리 및 명상 · 03 힐링 체험 및 취미 · 04 건강한 생활 및 친환경 체험, 맞춤형 프로그램 기획 및 운영(운영 분야·운영 형태), 진행 방식·공간 안내, 출강 진행 절차 4단계, 마무리 카피
- **출강 사례** — 참여자 얼굴이 블러 처리되었거나 보이지 않는 현장 사진 3컷 + 사례 확장 자리
- **자주 묻는 질문** — 15문항 아코디언, 카테고리 필터(`전체` / `운영·공간` / `대상·참여` / `예약·비용·행정`)
- **강의 및 협업 문의** — 바로 통화(`tel:+821054140821`), 이메일(`hyebin@eonwellness.co.kr`), 카카오톡(링크 연결 예정), 인스타그램(`@yoga_eon`), 문의 전 준비사항
- **관리자 페이지(`#/admin`)** — Supabase 연결 상태 배지, 예시 요약 타일, 다음에 붙일 기능 안내

> FAQ와 공개 페이지에는 구체적인 강사료 금액, `간이과세자`, `우대가`, `할인`, 치료·진단·의료 효과 표현을 넣지 않았습니다.

## 문의 채널 바꾸기

`src/config/contact.ts` 한 파일에서 전화·메일·카카오톡·인스타그램 링크를 관리합니다.
카카오톡 채널·오픈채팅 링크가 준비되면 `kakao.url`에 주소를 넣기만 하면 문의 탭의 카카오톡 행이 바로 링크로 바뀝니다.

## 자동 배포는 이렇게 됩니다

`npm run build` 를 실행하면 `dist/` 에 빌드된 뒤 `docs/` 로 자동 복사됩니다(`scripts/sync-docs.mjs`, `.nojekyll` 포함).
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
│  ├─ pages/             Main · 소개 · 프로그램 · 출강 사례 · FAQ · 문의 · 관리자
│  ├─ components/        세로선 헤더, 바닥글, 워터마크 사진 컴포넌트, 공통 UI
│  ├─ data/              프로그램 · 소개 · FAQ 등 홈페이지 글
│  └─ lib/supabase.ts    Supabase 연결 준비 코드
├─ .github/workflows/    자동 배포 설정
└─ .env.example          Supabase 환경 변수 예시
```

---

사용 기술: React · TypeScript · Vite · Tailwind CSS · React Router(HashRouter) · Supabase
