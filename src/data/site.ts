/** 공개 홈페이지에 쓰이는 확정 콘텐츠 (비공개 정보는 넣지 않습니다) */

export type PhotoTone = 'green' | 'ivory'

export type SitePhoto = {
  src: string
  alt: string
  caption: string
  /** 사진 밝기에 따라 워터마크 색을 고릅니다. green = 밝은 사진 / ivory = 어두운 사진 */
  tone: PhotoTone
}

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
    image: 'images/cases/case-nowon-yoga.jpg',
    imageAlt: '서울청년센터 노원 테라피 요가 스트레칭 현장',
    imageTone: 'green' as PhotoTone,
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
    image: 'images/cases/case-savasana-overhead.jpg',
    imageAlt: '많은 참여자가 싱잉볼 소리와 함께 사바사나 휴식을 취하는 현장',
    imageTone: 'green' as PhotoTone,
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
    image: 'images/cases/case-bowls-lineup.jpg',
    imageAlt: '참여자들이 모여 싱잉볼을 직접 두드리고 체험하는 현장',
    imageTone: 'green' as PhotoTone,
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
    image: 'images/cases/case-gift-kits.jpg',
    imageAlt: '고요한 호흡 친환경 크라프트 미니 싱잉볼 키트',
    imageTone: 'green' as PhotoTone,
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
    body: '전화·메일·카카오톡으로 일정과 인원, 원하는 방향을 알려 주세요.',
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
  { value: '다수', unit: '', label: '기업·기관 출강' },
  { value: '8', unit: '년 차', label: '요가·명상·싱잉볼 안내' },
] as const

export const TRUSTED_BY_SUMMARY =
  '삼성생명 · 하나카드 · NHN · 우아한형제들 · 롯데백화점 · 더현대 · 해양수산부 · 경찰병원 등 다수의 기업·기관과 함께했습니다.'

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
  { name: '문정노인복지관', period: '2025.12 ~' },
  { name: '현대백화점 판교', period: '2025.08 ~' },
  { name: '소요요가 위례', period: '2024.02 ~' },
] as const

export const CAREER_BEFORE = [
  '삼성생명',
  '하나카드',
  'NHN',
  '우아한형제들',
  'Bugs! (벅스)',
  '롯데백화점 문화센터',
  '갤러리아 백화점 문화센터',
  '더현대',
  '해양수산부',
  '경찰병원',
  '한국어촌어항공단',
  '서울디자인재단',
  '서울광역청년센터',
  '서초청년센터',
  '영등포구가족센터',
  '대한노인회',
  'track03',
  'OnREHEAL',
  'UB1 Yoga 석촌·송파·거여점',
  '아메리카요가 문정점',
  '(사)한국자연치유요가협회',
] as const

/** 대표 프로필 사진 (본인 단독 컷) */
export const PROFILE_PHOTO: SitePhoto = {
  src: 'images/profile.jpg',
  alt: '언요가 대표 박혜빈 프로필',
  caption: '',
  tone: 'ivory',
}

/** 출강 사례 페이지에 쓰는 현장 사진 — 참여자 얼굴이 블러 처리되었거나 보이지 않는 컷만 */
export const FIELD_PHOTOS: SitePhoto[] = [
  {
    src: 'images/field-01-soundbath.jpg',
    alt: '스튜디오에서 진행한 싱잉볼 사운드 배스 출강 현장',
    caption: '사운드 배스 · 스튜디오',
    tone: 'green',
  },
  {
    src: 'images/field-02-therapy.jpg',
    alt: '참여자에게 싱잉볼을 올려 진행하는 테라피 싱잉볼 출강 현장',
    caption: '테라피 싱잉볼 · 1:1',
    tone: 'ivory',
  },
  {
    src: 'images/field-03-rooftop.jpg',
    alt: '야외 공간에서 진행한 단체 명상 출강 현장',
    caption: '야외 단체 명상 · 루프탑',
    tone: 'ivory',
  },
  {
    src: 'images/cases/program-03-ritual.jpg',
    alt: 'bsi Korea 차 명상과 크리스탈 싱잉볼 사운드 리추얼',
    caption: 'bsi Korea · 차 명상 리추얼',
    tone: 'green',
  },
  {
    src: 'images/cases/program-04-tea.jpg',
    alt: 'bsi Korea 웰컴 티와 프로그램 카드 세팅',
    caption: 'bsi Korea · 오감 웰니스 리추얼',
    tone: 'green',
  },
  {
    src: 'images/cases/case-bsi-rest.jpg',
    alt: 'bsi Korea 임직원 깊은 이완 및 핸즈온 세션',
    caption: 'bsi Korea · 깊은 이완 세션',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-senior-chair.jpg',
    alt: '대한노인회 단체 체어요가 및 스트레칭 현장',
    caption: '대한노인회 · 체어요가 & 사운드 힐',
    tone: 'green',
  },
  {
    src: 'images/cases/case-nowon-yoga.jpg',
    alt: '서울청년센터 노원 테라피 요가 동작 안내',
    caption: '서울청년센터 노원 · 테라피 요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-nowon-intro.jpg',
    alt: '서울청년센터 노원 프로그램 오리엔테이션 현장',
    caption: '서울청년센터 노원 · 오리엔테이션',
    tone: 'green',
  },
  {
    src: 'images/cases/case-therapy-slide.jpg',
    alt: '테라피 요가 움직임 안내 수업 현장',
    caption: '테라피 요가 · 움직임 안내',
    tone: 'green',
  },
  {
    src: 'images/cases/program-02-sound.jpg',
    alt: '군포 평생학습원 싱잉볼 사운드 배스 현장',
    caption: '군포 평생학습원 · 회복 리추얼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/program-01-chair.jpg',
    alt: '기업 강의실 의자 스트레칭 출강 현장',
    caption: '오피스 · 체어 스트레칭',
    tone: 'green',
  },
  {
    src: 'images/cases/case-hanacard-soundbath.jpg',
    alt: '우아한형제들 우아한 리프레시 타임 사운드 배스 현장',
    caption: '우아한형제들 · 우아한 리프레시 타임',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-alchemy-candles.jpg',
    alt: '크리스탈 알케미 싱잉볼과 캔들 사운드 배스 연주',
    caption: '크리스탈 알케미 싱잉볼 · 사운드 배스',
    tone: 'green',
  },
  {
    src: 'images/cases/case-overhead-stretch.jpg',
    alt: '저녁 크리스탈 싱잉볼 사운드 배스 연주 현장',
    caption: '저녁 사운드 배스 · 크리스탈 싱잉볼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-handson-back.jpg',
    alt: '온블랙 사우나 X 언요가 협업 사운드 명상 현장',
    caption: '온블랙 사우나 X 언요가 · 사운드 명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-rooftop-setup.jpg',
    alt: '루프ON 청년ON 야외 마음테라피 싱잉볼 세팅',
    caption: '루프ON 청년ON · 야외 마음테라피',
    tone: 'green',
  },
  {
    src: 'images/cases/case-savasana-overhead.jpg',
    alt: '싱잉볼 세팅과 참여자들의 사바사나 깊은 휴식',
    caption: '사운드 배스 · 사바사나',
    tone: 'green',
  },
  {
    src: 'images/cases/case-gift-kits.jpg',
    alt: '고요한 호흡 미니 싱잉볼 키트 패키지',
    caption: '고요한 호흡 · 미니 싱잉볼 키트',
    tone: 'green',
  },
  {
    src: 'images/cases/case-woowa-soundbath.jpg',
    alt: '싱잉볼 사운드 배스 깊은 휴식 현장',
    caption: '싱잉볼 사운드 배스 · 깊은 휴식',
    tone: 'green',
  },
  {
    src: 'images/cases/case-moon-solo.jpg',
    alt: '달 조명 아래 프라이빗 캔들 사운드 배스',
    caption: '프라이빗 캔들 사운드 배스',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-bowls-lineup.jpg',
    alt: '청년 웰니스 싱잉볼 체험 현장',
    caption: '청년 웰니스 · 싱잉볼 체험',
    tone: 'green',
  },
  {
    src: 'images/cases/case-mof-outdoor.jpg',
    alt: '해양수산부 어촌올래 야외 단체 체어요가 현장',
    caption: '해양수산부 · 어촌올래! 야외 체어요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-rose-waterbowl.jpg',
    alt: '장미 꽃잎과 캔들로 꾸민 워터 싱잉볼 리추얼 세팅',
    caption: '캔들 & 워터 싱잉볼 리추얼',
    tone: 'ivory',
  },
]
