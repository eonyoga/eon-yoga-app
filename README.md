# 언요가(EON YOGA) 웹 서비스

언요가(EON YOGA)의 공식 홈페이지와 관리자 페이지를 담은 웹 서비스입니다.
싱잉볼 · 차 · 요가 · 감정 · 협업 — 기업·공공기관 웰니스 출강과 소규모 리트릿을 소개합니다.

## 바로 열어 보기

| 구분 | 주소 |
| --- | --- |
| 사용자 홈페이지 | https://eonyoga.github.io/eon-yoga-app/ |
| 관리자 페이지 | https://eonyoga.github.io/eon-yoga-app/#/admin |

## 홈페이지에 담긴 내용

- **메인 문구** — "몸만 움직이는 요가가 아닙니다. 말도, 요가복도, 어색함도 필요 없습니다."
- **기업·기관 웰니스 프로그램** — 01 신체 건강 · 02 스트레스 관리 및 명상 · 03 힐링 체험 및 취미 · 04 건강한 생활 및 친환경 체험, 그리고 맞춤형 프로그램 기획 및 운영(운영 분야·운영 형태)
- **진행 방식 · 공간 안내** — 60분/90분 맞춤 구성, 매트 없이 의자 착석형, 평상복 참여
- **출강 진행 절차 4단계** — 문의·일정 확인 → 맞춤 구성 제안 → 현장 진행 → 후기·결과 정리
- **언요가 소개 (세 가지 질문)**
  - 어디에서 강의했는가? — 함께한 기업·기관 20곳 로고 벽
  - 누가 진행하는가? — 대표 박혜빈 프로필, 학력·전문 자격·강의 경력
  - 어떻게 운영하는가? — 출강 사례 · 현장 기록 사진, 맞춤형 기획, 참여자 후기(추가 예정)
- **자주 묻는 질문(FAQ)** 4가지
- **문의하기** — 이메일 `hyebin@eonwellness.co.kr`, 인스타그램 `@yoga_eon`
- **온라인 예약·신청** — 준비 중 안내 (추후 Supabase로 신청·문의 저장 기능을 붙일 수 있습니다)

> 공개 페이지에는 개인 전화번호·주소·강의료 금액 등 비공개 정보를 넣지 않았습니다. 현장 사진은 참여자 얼굴을 블러 처리하거나 얼굴이 보이지 않는 컷만 사용했습니다.

## 관리자 페이지

`#/admin` 주소에서 열립니다.

- Supabase 연결 상태 배지 (지금은 `미연결 · 로컬 예시 모드`)
- 수업 일정 · 예약 신청 · 리트릿 · 출강 문의 요약 타일 (모두 `예시 · 준비 중`)
- 다음에 붙일 기능 안내 — 수업·예약 관리, Supabase 로그인/DB 연동, 리트릿 신청 관리, 출강 견적·정산

실제 고객 정보를 저장하기 전에 Supabase 로그인(Auth)과 보안 정책(RLS)을 먼저 연결합니다.

## 자동 배포는 이렇게 됩니다

`main` 브랜치에 내용이 올라가면(push), GitHub가 자동으로 사이트를 새로 만들어 몇 분 안에 주소에 반영합니다.
따로 버튼을 누르거나 프로그램을 설치할 필요가 없습니다.

- 자동 배포 설정 파일: `.github/workflows/deploy.yml`
- 사이트를 만드는 명령: `npm run build`

## 나중에 Supabase를 연결하려면

1. GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables** 에 아래 두 값을 추가합니다.
   - `VITE_SUPABASE_URL` — Supabase 프로젝트 주소
   - `VITE_SUPABASE_ANON_KEY` — Supabase 공개용(anon) 키
2. 다시 push하면 자동으로 연결된 버전이 배포됩니다.

> `service_role` 같은 비밀 키는 절대 넣지 않습니다. 비밀 키가 필요한 작업은 서버(또는 Supabase 보안 정책) 안에서만 다룹니다.

## 폴더 구성 (참고)

```
eon-yoga-app/
├─ public/images/        홈페이지에 쓰는 이미지 (로고 벽, 프로필 사진)
├─ src/
│  ├─ pages/             사용자 홈페이지(HomePage) · 관리자 페이지(AdminPage)
│  ├─ components/        상단 메뉴, 바닥글
│  ├─ data/site.ts       프로그램·절차·FAQ 등 홈페이지 글
│  └─ lib/supabase.ts    Supabase 연결 준비 코드
├─ .github/workflows/    자동 배포 설정
└─ .env.example          Supabase 환경 변수 예시
```

---

사용 기술: React · TypeScript · Vite · Tailwind CSS · React Router(HashRouter) · Supabase
