/** 공개 홈페이지에 쓰이는 확정 콘텐츠 (가격·개인 연락처·주소 등 비공개 정보는 넣지 않습니다) */

export const CONTACT_EMAIL = 'hyebin@eonwellness.co.kr'
export const INSTAGRAM_HANDLE = '@yoga_eon'
export const INSTAGRAM_URL = 'https://www.instagram.com/yoga_eon/'

/** GitHub Pages 하위 경로까지 포함한 에셋 경로 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const NAV = [
  { id: 'programs', label: '프로그램' },
  { id: 'format', label: '진행 방식' },
  { id: 'process', label: '절차' },
  { id: 'about', label: '소개' },
  { id: 'faq', label: 'FAQ' },
] as const

export const PROGRAMS = [
  {
    no: '01',
    title: '소리 휴가',
    subtitle: '싱잉볼 사운드 배스 & 명상',
    keyword: '싱잉볼',
    description:
      '말없이 누워 듣기만 하는 사운드 낮잠. 싱잉볼의 깊은 울림으로 복잡한 생각과 몸의 긴장을 가라앉히는, 가장 깊은 60분의 휴식입니다.',
  },
  {
    no: '02',
    title: '디지털 디톡스 · 다도 & 사운드 리셋',
    subtitle: '의자에 앉아 차 한 잔, 사무실에서 이어지는 쉼',
    keyword: '차',
    description:
      '의자에 앉아 차를 우려 마시며 호흡을 고르고, 싱잉볼의 소리로 하루를 리셋하는 다도 리추얼. 평상복 그대로, 기존 회의실에서 진행합니다.',
  },
  {
    no: '03',
    title: '체형·자세 리셋 테라피 요가',
    subtitle: '전·후 자세 체크 · 정렬 요가 · 싱잉볼 쿨다운',
    keyword: '요가',
    description:
      '전·후 자세 체크로 몸의 균형을 살피고, 정렬 요가와 싱잉볼 쿨다운으로 마무리합니다. 내일 이어 갈 3분 루틴까지 함께 남깁니다.',
  },
  {
    no: '04',
    title: '오늘, 내 마음의 온도',
    subtitle: '감정 이완 & 호흡 — 차명상 · 요가 · 감정 · 싱잉볼',
    keyword: '감정',
    description:
      '차명상과 요가, 감정 공부, 싱잉볼 테라피로 오늘의 마음을 알아차리고 가라앉히는 정서 회복 리추얼. 원데이 또는 4회차 시리즈로 진행합니다.',
  },
  {
    no: '05',
    title: '브랜드·스페셜 리추얼',
    subtitle: '소규모 리트릿 & 협업',
    keyword: '협업',
    description:
      '자연 속 1박 2일 소규모 리트릿부터 브랜드 행사·협업 리추얼까지. 그 공간과 이야기에 맞는 특별한 웰니스 경험을 함께 설계합니다.',
  },
] as const

export const FORMATS = [
  {
    en: 'TIME',
    label: '시간',
    body: '기본 60분, 필요에 따라 90분까지 확장할 수 있습니다. 대상과 목적에 맞춰 구성을 조정합니다.',
  },
  {
    en: 'SPACE',
    label: '공간',
    body: '매트가 없어도 괜찮습니다. 의자에 앉아 진행하는 구성이 가능해 회의실·강의실·복지관 등 기존 공간을 그대로 씁니다.',
  },
  {
    en: 'DRESS',
    label: '복장',
    body: '평상복 그대로 참여합니다. 갈아입거나 따로 준비하실 것이 없습니다.',
  },
  {
    en: 'AUDIENCE',
    label: '대상',
    body: '기업·공공기관·복지관·브랜드 행사까지. 소규모 리트릿과 협업 프로그램도 함께합니다.',
  },
] as const

export const STEPS = [
  {
    no: '01',
    title: '문의 · 일정 확인',
    body: '메일이나 인스타그램으로 일정과 인원, 원하는 방향을 알려 주세요.',
  },
  {
    no: '02',
    title: '맞춤 구성 제안',
    body: '대상과 목적에 맞춘 프로그램 구성과 계획을 제안드립니다.',
  },
  {
    no: '03',
    title: '현장 진행',
    body: '강사가 직접 현장을 세팅하고 진행합니다. 기존 공간 그대로 가능합니다.',
  },
  {
    no: '04',
    title: '후기 · 결과 정리',
    body: '수업 후기와 결과를 정리해 드리고, 일상에서 이어 갈 루틴을 남깁니다.',
  },
] as const

export const STATS = [
  { value: '1,000', unit: '시간+', label: '누적 출강' },
  { value: '20', unit: '여 곳', label: '기업·공공기관 출강' },
  { value: '7', unit: '년 차', label: '요가·명상·싱잉볼 안내' },
] as const

export const CREDENTIALS = [
  'Yoga Alliance RYT 200',
  'Sound Healing/Meditation Advanced (Nepal)',
  '원광디지털대학교 요가명상학과 졸업',
] as const

export const FAQS = [
  {
    q: '운동복이나 탈의실이 필요한가요?',
    a: '아니요. 평상복 그대로 참여하시면 됩니다. 매트 없이 의자에 앉아 진행하는 구성도 가능해, 갈아입거나 따로 준비하실 것이 없습니다.',
  },
  {
    q: '인원은 몇 명이 적당한가요?',
    a: '소규모(8~12명)부터 기업·기관 단체(20명 이상)까지 가능합니다. 인원과 공간에 맞춰 구성을 조정해 드립니다.',
  },
  {
    q: '서울·경기 외 지역도 출강하나요?',
    a: '서울·경기를 중심으로 진행하며, 지역과 일정에 따라 협의 후 방문할 수 있습니다. 먼저 편하게 문의해 주세요.',
  },
  {
    q: '맞춤 구성과 견적은 어떻게 문의하나요?',
    a: '희망 일정, 인원, 원하는 방향을 메일(hyebin@eonwellness.co.kr)이나 인스타그램 DM(@yoga_eon)으로 보내 주시면, 이에 맞춘 구성과 견적을 정리해 안내드립니다.',
  },
] as const
