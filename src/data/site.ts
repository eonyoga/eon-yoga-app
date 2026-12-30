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
  { id: 'cases', label: '출강 사례' },
  { id: 'faq', label: 'FAQ' },
] as const

export const PROGRAM_HEADER = {
  title: '기업·기관 웰니스 프로그램',
  english: 'EON YOGA | Corporate & Institutional Wellness',
  intro: [
    '몸과 마음의 건강한 균형을 위한 웰니스 프로그램을 기획하고 운영합니다.',
    '언요가는 요가와 명상을 기반으로 기업 임직원, 공공기관 및 다양한 조직의 특성과 운영 목적에 맞춘 웰니스 프로그램을 제안합니다.',
    '신체 건강 증진부터 스트레스 관리, 감각 체험, 건강한 생활습관까지 일상에 건강한 쉼과 활력을 더합니다.',
  ],
} as const

export const PROGRAM_GROUPS = [
  {
    no: '01',
    title: '신체 건강 프로그램',
    en: 'BODY & MOVEMENT',
    description:
      '일상 속 신체 긴장을 완화하고 건강한 움직임과 균형 잡힌 신체 활동을 돕는 프로그램입니다.',
    items: [
      '체어 요가 및 오피스 스트레칭',
      '매트 필라테스 및 코어 운동',
      '테라피 요가 및 회복 요가',
      '인요가 및 릴렉싱 요가',
      '시니어 요가 및 밸런스 운동',
    ],
  },
  {
    no: '02',
    title: '스트레스 관리 및 명상 프로그램',
    en: 'MENTAL WELLNESS',
    description:
      '호흡과 명상을 통해 자신을 돌아보고, 바쁜 일상 속 몸과 마음의 휴식을 경험하는 프로그램입니다.',
    items: [
      '마음챙김 및 호흡 명상',
      '싱잉볼 사운드 테라피',
      '싱잉볼 사운드배스',
      '스트레스 관리 및 자기 돌봄',
      '바디스캔 및 워킹 명상',
    ],
  },
  {
    no: '03',
    title: '힐링 체험 및 취미 프로그램',
    en: 'SENSORY & CREATIVE EXPERIENCE',
    description:
      '향기, 소리, 차, 창작 활동 등 다양한 감각을 활용하여 새로운 경험과 즐거움을 제공하는 참여형 프로그램입니다.',
    items: [
      '아로마 롤온 및 향기 만들기',
      '티 블렌딩 및 차 명상',
      '만다라 그리기 및 컬러링',
      '감정 카드 및 자기성찰 글쓰기',
      '싱잉볼 사운드 체험',
    ],
  },
  {
    no: '04',
    title: '건강한 생활 및 친환경 체험 프로그램',
    en: 'HEALTHY & SUSTAINABLE LIFESTYLE',
    description:
      '건강한 식생활과 지속가능한 생활습관을 탐색하고 일상에서 실천할 수 있는 라이프스타일 프로그램입니다.',
    items: [
      '비건 식생활 및 건강한 음식 체험',
      '천연 염색 및 에코 프린팅',
      '친환경 생활용품 만들기',
      '슬로우 라이프 및 자기 돌봄',
      '디지털 디톡스 및 일상 리추얼',
    ],
  },
] as const

export const CUSTOM_PROGRAM = {
  title: '맞춤형 프로그램 기획 및 운영',
  description: '기업과 기관의 운영 목적, 참여 대상, 공간 및 인원에 따라 프로그램을 맞춤 구성합니다.',
  fields: {
    label: '운영 분야',
    items: [
      '기업 임직원 복지 및 건강 증진',
      '조직문화 활성화 및 팀빌딩',
      '기업 행사 및 브랜드 협업',
      '공공기관 및 지역사회 프로그램',
      '정기 출강 및 맞춤형 웰니스 워크숍',
    ],
  },
  formats: {
    label: '운영 형태',
    items: [
      '원데이 클래스',
      '정기 출강 프로그램',
      '다회차 교육 프로그램',
      '사내 웰니스 데이',
      '반일·종일 웰니스 프로그램',
    ],
  },
} as const

export const PROGRAM_OUTRO = [
  '건강한 쉼을 만드는 경험, 언요가와 함께하세요.',
  '기업과 기관의 목적에 맞는 웰니스 프로그램을 제안합니다.',
  '강의 및 협업 문의 | EON YOGA',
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

export const TRUSTED_BY_SUMMARY =
  '삼성생명 · 하나카드 · NHN · 우아한형제들 · 롯데백화점 · 더현대 · 해양수산부 · 경찰병원 등 20여 곳의 기업·공공기관과 함께했습니다.'

export const EDUCATION = ['원광디지털대학교 요가명상학과 졸업'] as const

export const CERTIFICATES = [
  'Yoga Alliance RYT 200',
  'LOTUS mindful Sound Healing Advanced (Nepal)',
  'Yoga Kula Practical Singing Bowl',
  'America Yoga Hatha & Healing TTC 200',
  'Truth Yoga Ashtanga RYS 200',
  'Truth Yoga Vinyasa',
  'Agast Yoga YIN Yoga',
  'Siddhi Yoga Restorative Yoga',
  'Siddhi Yoga Ayurveda',
  'America Yoga Mat-Pilates',
  '청담 Best Pilates 기구 필라테스',
  'America Yoga Balance',
  '원광디지털대학교 시니어요가',
  'KYF Emboring Yoga',
] as const

export const CAREER_NOW = [
  { name: '송파문화원', period: '2023.12 ~' },
  { name: '문정노인복지회관', period: '2025.12 ~' },
  { name: '현대백화점 판교', period: '2025.08 ~' },
  { name: '소요요가 위례', period: '2024.02 ~' },
] as const

export const CAREER_BEFORE = [
  'UB1 Yoga 석촌·송파·거여점',
  '아메리카요가 문정점',
  '(사)한국자연치유요가협회',
  '갤러리아 · 롯데백화점 문화센터',
  '우아한형제들 · 삼성생명 등 기업 출강',
] as const

export const FIELD_PHOTOS = [
  {
    src: 'images/field-01-soundbath.jpg',
    alt: '스튜디오에서 진행한 싱잉볼 사운드 배스 수업 현장',
  },
  {
    src: 'images/field-02-therapy.jpg',
    alt: '참여자에게 싱잉볼을 올려 진행하는 테라피 수업 현장',
  },
  {
    src: 'images/field-03-rooftop.jpg',
    alt: '야외 공간에서 진행한 단체 사운드 명상 수업 현장',
  },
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
