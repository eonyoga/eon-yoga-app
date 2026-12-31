/** 공개 홈페이지에 쓰이는 확정 콘텐츠 (비공개 정보는 넣지 않습니다) */

export type PhotoTone = 'green' | 'ivory'

export type SitePhoto = {
  src: string
  alt: string
  caption: string
  /** 사진 밝기에 따라 워터마크 색을 고릅니다. green = 밝은 사진 / ivory = 어두운 사진 */
  tone: PhotoTone
  /** 매칭되는 4대 프로그램 이름 */
  program?: string
  /** 우측 상단 직각 네모 키워드 태그 (지정 시 자동 추출 대신 표시) */
  keywords?: string[]
}

export const PROGRAM_HEADER = {
  title: '프로그램',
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
      '장시간 앉아 있는 업무와 반복되는 일상으로 쌓인 신체 피로를 완화하고, 참여자의 신체 상태와 활동 수준에 맞춰 건강한 움직임과 신체 균형을 돕습니다.',
    items: [
      '체어 요가 및 오피스 스트레칭',
      '매트 필라테스 및 코어 운동',
      '테라피 요가 및 회복 요가',
      '인요가 및 릴렉싱 요가',
      '시니어 요가 및 밸런스 운동',
    ],
    image: 'images/cases/blog-nowon-chair-stretch.jpg',
    imageAlt: '서울청년센터 노원 오피스 체어 스트레칭 현장',
    imageTone: 'green' as PhotoTone,
  },
  {
    no: '02',
    title: '스트레스 관리 및 명상 프로그램',
    en: 'MENTAL WELLNESS',
    description:
      '호흡과 명상을 통해 현재의 몸 상태와 마음을 살펴보고, 싱잉볼의 울림을 들으며 일상의 긴장과 스트레스를 내려놓는 시간을 제공합니다.',
    items: [
      '마음챙김 명상 및 호흡 명상',
      '싱잉볼 소리 명상 및 사운드 테라피',
      '싱잉볼 사운드 배스 (누워서 소리를 들으며 휴식)',
      '바디스캔 및 신체 감각 알아차리기',
      '워킹 명상 및 움직임 명상',
      '스트레스 관리 및 자기 돌봄',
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
      '향기 만들기부터 차 체험, 그림 그리기, 싱잉볼 체험까지 참여자가 직접 활동하며 즐길 수 있는 체험형 프로그램입니다.',
    items: [
      '천연 아로마 롤온 및 향기 제품 만들기',
      '티 블렌딩 및 차 체험',
      '만다라 그리기 및 컬러링',
      '감정 카드 활용 및 자기성찰 글쓰기',
      '싱잉볼 소리 체험 및 연주',
      '괄사 및 셀프 마사지 체험',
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
      '건강한 음식과 친환경 소재를 활용한 체험 활동을 통해 환경을 생각하는 생활방식과 지속가능한 자기 돌봄을 경험합니다.',
    items: [
      '비건 식생활 및 건강한 음식 체험',
      '천연 염색 및 에코 프린팅',
      '친환경 생활용품 만들기',
      '슬로우 라이프 및 건강한 생활습관',
      '디지털 디톡스 및 일상 속 자기 돌봄',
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
    body: '매트가 없어도 괜찮습니다. 의자에 앉아 회의실·강의실·복지관 등 기존 공간을 사용합니다.',
  },
  {
    en: 'DRESS',
    label: '복장',
    body: '평상복 그대로 참여합니다. 갈아입거나 따로 준비하실 것이 없습니다.',
  },
  {
    en: 'AUDIENCE',
    label: '대상',
    body: '기업·공공기관·복지관·브랜드 행사까지. 워크숍·리트릿과 협업 프로그램도 함께합니다.',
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
  { value: '8', unit: '년 차', label: '요가·명상·싱잉볼 안내' },
] as const

export const TRUSTED_BY_SUMMARY =
  '삼성생명 · 하나카드 · NHN · 우아한형제들 · 롯데백화점 · 더현대 · 해양수산부 · 경찰병원 등 다수의 기업·기관과 함께했습니다.'

export const EDUCATION = ['원광디지털대학교 요가명상학과 졸업'] as const

export const CERTIFICATES = [
  '사회복지사 2급 (발급 예정)',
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

export const CAREER_NARRATIVE = [
  '기업 임직원 복지 영역에서는 삼성생명, 하나카드, NHN, 우아한형제들, Bugs!(벅스) 등에서 테라피 요가, 명상, 싱잉볼 사운드 배스 등 조직과 참여자 특성에 맞춘 웰니스 수업을 진행해 왔습니다.',
  '유통·문화공간과 브랜드 협업에서는 롯데백화점 문화센터, 갤러리아 백화점 문화센터, 더현대, track03, OnREHEAL 등에서 일상에 쉼과 감각적인 경험을 더하는 클래스를 운영했습니다.',
  '공공기관과 지역사회에서는 해양수산부, 경찰병원, 한국어촌어항공단, 서울디자인재단, 서울광역청년센터, 서초청년센터, 영등포구가족센터, 대한노인회 등에서 야외 체어 요가, 사운드 배스, 세대별 맞춤 힐링 프로그램을 안내했습니다.',
  '아울러 현장 경험을 바탕으로 요가지도자 교육도 함께 진행해 왔습니다.',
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
    src: 'images/cases/case-nowon-strength-yoga.jpg',
    program: '신체 건강 프로그램',
    keywords: ['청년', '근력요가'],
    alt: '서울청년센터 노원 근력향상요가 워리어 포즈 현장',
    caption: '서울청년센터 노원 · 근력향상요가',
    tone: 'green',
  },
  {
    src: 'images/cases/samsung-tea-window.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '차명상', '싱잉볼'],
    alt: '삼성생명 임직원 창가 싱잉볼 차명상 현장',
    caption: '삼성생명 · 차명상 & 싱잉볼',
    tone: 'green',
  },
  {
    src: 'images/cases/case-dogyoga-birddog.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['브랜드 협업', '도그요가'],
    alt: '반려견과 함께 버드독 동작을 진행하는 도그요가 현장',
    caption: '아지트댕댕 문정점 · 도그요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-america-mandala-01.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['리추얼', '싱잉볼', '만다라 명상'],
    alt: '아메리카요가 리추얼 싱잉볼과 꽃 만다라 명상 전경',
    caption: '아메리카요가 · 싱잉볼 & 만다라 명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-oksan100-moon.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['브랜드 협업', '리추얼', '싱잉볼'],
    alt: '옥산백 브랜드 협업 달 조명 속 백옥명상 리추얼 현장',
    caption: '옥산백 · 백옥명상 리추얼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-hyundai-pangyo-assist.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '회복요가'],
    alt: '현대백화점 판교 회복요가 볼스터 어시스트 현장',
    caption: '현대백화점 판교 · 회복요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-savasana-overhead.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '사운드 배스', '싱잉볼'],
    alt: '삼성생명 임직원 싱잉볼 사운드 배스 사바사나 휴식',
    caption: '삼성생명 · 사운드 배스',
    tone: 'green',
  },
  {
    src: 'images/cases/case-america-mandala-02.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['리추얼', '싱잉볼', '만다라 명상'],
    alt: '아메리카요가 리추얼 촛불과 만다라 명상 휴식 현장',
    caption: '아메리카요가 · 싱잉볼 & 만다라 명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-hyundai-pangyo-solo.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '회복요가', '싱잉볼'],
    alt: '현대백화점 판교 회복요가 강사 싱잉볼 세팅',
    caption: '현대백화점 판교 · 회복요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-hyundai-pangyo-rest.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '회복요가', '싱잉볼'],
    alt: '현대백화점 판교 싱잉볼 회복요가 현장',
    caption: '현대백화점 판교 · 회복요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-nowon3w.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['청년', '사운드 배스', '싱잉볼'],
    alt: '서울청년센터 노원 안대 착용 사운드 배스 명상 현장',
    caption: '서울청년센터 노원 · 사운드 배스',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-kids.jpg',
    program: '신체 건강 프로그램',
    keywords: ['키즈', '요가'],
    alt: '지역아동센터 아이들과 함께 진행한 키즈 요가 현장',
    caption: '지역아동센터 · 키즈 요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-seocho.jpg',
    program: '신체 건강 프로그램',
    keywords: ['청년', '야외', '테라피 요가'],
    alt: '서울청년센터 서초 루프탑 아로마 테라피 요가 현장',
    caption: '서울청년센터 서초 · 아로마 테라피 요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-dodram.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '싱잉볼', '테라피 요가'],
    alt: '도드람 동호회 회원들이 싱잉볼과 함께 이완하는 현장',
    caption: '도드람 · 오감 요가 & 싱잉볼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-bowls-lineup.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['청년', '싱잉볼 체험'],
    alt: '강동 청년센터 싱잉볼 체험 현장',
    caption: '서울청년센터 강동 · 싱잉볼 체험',
    tone: 'green',
  },
  {
    src: 'images/cases/case-mof-outdoor.jpg',
    program: '신체 건강 프로그램',
    keywords: ['야외', '체어요가'],
    alt: '해양수산부 어촌올래 야외 단체 체어요가 현장',
    caption: '해양수산부 · 야외 체어요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-corp-savasana.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '회복요가', '싱잉볼'],
    alt: '임직원 싱잉볼 회복요가 사바사나 휴식 현장',
    caption: '임직원 · 회복요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-tea-meditation.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['임직원', '차명상'],
    alt: '참여자들이 다기와 함께하는 차명상 현장',
    caption: '임직원 · 차명상',
    tone: 'green',
  },
  {
    src: 'images/cases/case-oksan100-detail.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['브랜드 협업', '리추얼', '싱잉볼'],
    alt: '옥산백 브랜드 협업 촛불과 싱잉볼 리추얼 디테일',
    caption: '옥산백 · 백옥명상 리추얼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-gangdong-body-sense.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['청년', '싱잉볼'],
    alt: '서울청년센터 강동 웰니스 프로그램 세팅 현장',
    caption: '서울청년센터 강동 · 싱잉볼 웰니스',
    tone: 'green',
  },
  {
    src: 'images/cases/blog-gangdong-fest.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['청년', '카드리플렉션', '싱잉볼'],
    alt: '서울청년축제 싱잉볼 카드리플렉션 현장',
    caption: '서울청년축제 · 카드리플렉션',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-singingbowl-gift-kit-grass.jpg',
    program: '웰니스 선물 키트',
    keywords: ['선물 키트', '싱잉볼', '친환경'],
    alt: '잔디 위 크라프트 박스로 구성한 언요가 싱잉볼 선물 키트',
    caption: '언요가 · 싱잉볼 선물 키트',
    tone: 'green',
  },
  {
    src: 'images/cases/case-aroma-guasha-gift-kit.jpg',
    program: '웰니스 선물 키트',
    keywords: ['선물 키트', '아로마', '괄사'],
    alt: '리프레싱 오일과 하트 괄사로 구성한 언요가 아로마 괄사 선물 키트',
    caption: '언요가 · 아로마 괄사 선물 키트',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-inhaler-kit-01.jpg',
    program: '건강한 생활 및 친환경 체험 프로그램',
    keywords: ['키트', '아로마'],
    alt: '언요가 리프레시 아로마 인헬러 키트 단체 제작 구성',
    caption: '언요가 · 아로마 인헬러 키트',
    tone: 'green',
  },
  {
    src: 'images/cases/case-trad-tea-flower.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['전통', '차명상'],
    alt: '전통 한글 트레이와 백자 찻잔, 꽃떡으로 준비한 차명상 세팅',
    caption: '전통 차명상 · 다기 & 꽃떡',
    tone: 'green',
  },
  {
    src: 'images/cases/case-reflection-card.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['카드리플렉션', '싱잉볼'],
    alt: '싱잉볼 옆에서 참여자가 자기성찰 카드를 작성하는 현장',
    caption: '카드리플렉션 · 자기성찰',
    tone: 'green',
  },
  {
    src: 'images/cases/case-gift-kits.jpg',
    program: '건강한 생활 및 친환경 체험 프로그램',
    keywords: ['키트', '싱잉볼'],
    alt: '일상으로 연결되는 휴식 미니 싱잉볼 키트 패키지',
    caption: '언요가 · 미니 싱잉볼 키트',
    tone: 'green',
  },
  {
    src: 'images/cases/case-singingbowl-exp-white.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['싱잉볼 체험', '싱잉볼'],
    alt: '깔끔한 화이트 공간에서 진행한 싱잉볼 체험 현장',
    caption: '싱잉볼 체험',
    tone: 'green',
  },
  {
    src: 'images/cases/case-singingbowl-exp-brown.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['싱잉볼 체험', '싱잉볼'],
    alt: '따뜻한 브라운 매트 위에서 진행한 싱잉볼 체험 현장',
    caption: '싱잉볼 체험',
    tone: 'green',
  },
  {
    src: 'images/cases/case-bsi-rest.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '전통', '차명상'],
    alt: 'bsi Korea 임직원 전통 차명상 및 싱잉볼 세션',
    caption: 'bsi Korea · 전통 차명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-rose-waterbowl.jpg',
    program: '건강한 생활 및 친환경 체험 프로그램',
    keywords: ['리추얼', '플라워', '싱잉볼'],
    alt: '아메리카요가 리추얼 플라워 자기돌봄 세팅',
    caption: '아메리카요가 · 플라워 리추얼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/blog-hyundai.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '사운드 배스', '싱잉볼'],
    alt: '현대백화점 임직원 캔들·크리스탈 싱잉볼 사운드 배스 현장',
    caption: '현대백화점 · 사운드 배스 & 테라피 요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-oksan100.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['브랜드 협업', '전통', '싱잉볼'],
    alt: '옥산백과 함께한 백옥명상 리추얼 브랜드 협업 현장',
    caption: '옥산백 · 백옥명상 리추얼',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-hanacard-soundbath.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '사운드 배스', '싱잉볼'],
    alt: '우아한형제들 우아한 리프레시 타임 사운드 배스 현장',
    caption: '우아한형제들 · 사운드 배스',
    tone: 'ivory',
  },
  {
    src: 'images/field-01-soundbath.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['싱잉볼 체험', '사운드 배스'],
    alt: '군포문화재단에서 진행한 싱잉볼 사운드 배스 출강 현장',
    caption: '군포문화재단 · 싱잉볼 체험',
    tone: 'green',
  },
  {
    src: 'images/field-03-rooftop.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['청년', '야외', '테라피 요가'],
    alt: '서울청년센터 서초 루프탑 야외 테라피 요가 현장',
    caption: '서울청년센터 서초 · 루프탑 요가',
    tone: 'ivory',
  },
  {
    src: 'images/field-02-therapy.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['1:1', '싱잉볼 체험'],
    alt: '참여자에게 싱잉볼을 올려 진행하는 1:1 싱잉볼 체험 현장',
    caption: '1:1 · 싱잉볼 체험',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-alchemy-candles.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['리추얼', '사운드 배스', '싱잉볼'],
    alt: '요가집 리추얼 싱잉볼 사운드 배스 연주',
    caption: '요가집 · 리추얼 사운드 배스',
    tone: 'green',
  },
  {
    src: 'images/cases/case-woowa-soundbath.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['리추얼', '사운드 배스', '싱잉볼'],
    alt: '요가집 리추얼 싱잉볼 사운드 배스 깊은 휴식 현장',
    caption: '요가집 · 사운드 배스',
    tone: 'green',
  },
  {
    src: 'images/cases/blog-altisolution.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '워크숍', '사운드 배스'],
    alt: '알티솔루션 기업 워크숍 테라피 요가 및 사운드 배스 현장',
    caption: '알티솔루션 · 테라피 요가 & 사운드 배스',
    tone: 'ivory',
  },
  {
    src: 'images/cases/blog-seocho-guasha.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['청년', '아로마', '괄사'],
    alt: '서울청년센터 서초 아로마 롤온과 괄사 야외 테라스 현장',
    caption: '서울청년센터 서초 · 아로마 & 괄사',
    tone: 'ivory',
  },
  {
    src: 'images/cases/blog-agit-dog.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['브랜드 협업', '도그요가'],
    alt: '아지트댕댕 문정점 반려견과 함께한 도그요가 협업 현장',
    caption: '아지트댕댕 문정점 · 도그요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/blog-nowon-partner.jpg',
    program: '신체 건강 프로그램',
    keywords: ['청년', '파트너 요가'],
    alt: '서울청년센터 노원 파트너 요가 클래스 현장',
    caption: '서울청년센터 노원 · 파트너 요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-senior-chair.jpg',
    program: '신체 건강 프로그램',
    keywords: ['시니어', '체어요가'],
    alt: '대한노인회 단체 체어요가 및 스트레칭 현장',
    caption: '대한노인회 · 체어요가',
    tone: 'green',
  },
  {
    src: 'images/cases/case-handson-back.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['브랜드 협업', '사우나', '싱잉볼'],
    alt: '온블랙 사우나 X 언요가 협업 사운드 명상 현장',
    caption: '온블랙 사우나 · 사운드 명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/blog-seoul-design.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '사운드 배스', '싱잉볼'],
    alt: 'DDP 서울디자인재단 사운드 배스 싱잉볼 명상 현장',
    caption: 'DDP 서울디자인재단 · 싱잉볼 명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-overhead-stretch.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['리추얼', '사운드 배스', '싱잉볼'],
    alt: '유비원요가 리추얼 사운드 배스 연주 현장',
    caption: '유비원요가 · 사운드 배스',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-yeongdeungpo.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['청년', '싱잉볼', '명상'],
    alt: '영등포 1인가구지원센터 오감 테라피 명상 현장',
    caption: '영등포 1인가구지원센터 · 감각의 여정',
    tone: 'ivory',
  },
  {
    src: 'images/cases/case-reflection-card-candle.jpg',
    program: '힐링 체험 및 취미 프로그램',
    keywords: ['카드리플렉션', '아로마'],
    alt: '촛불과 아로마 롤온, 한지 위 자기성찰 카드 세팅',
    caption: '카드리플렉션 · 자기성찰',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-lotte.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['싱잉볼', '사운드 배스'],
    alt: '강남 롯데백화점 사운드 명상 깊은 휴식 현장',
    caption: '강남 롯데백화점 · 사운드 명상',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-hanacard.jpg',
    program: '스트레스 관리 및 명상 프로그램',
    keywords: ['임직원', '사운드 배스', '싱잉볼'],
    alt: '하나카드 임직원을 위한 크리스탈 볼 사운드 배스 현장',
    caption: '하나카드 · 사운드 배스',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-nhn.jpg',
    program: '건강한 생활 및 친환경 체험 프로그램',
    keywords: ['임직원', '아로마'],
    alt: 'NHN 임직원 아로마 감정 테라피 워크시트와 에센셜 오일',
    caption: 'NHN · 아로마 테라피',
    tone: 'ivory',
  },
  {
    src: 'images/cases/gs-police.jpg',
    program: '신체 건강 프로그램',
    keywords: ['임직원', '회복요가'],
    alt: '경찰병원 임직원 건강증진 회복요가 현장',
    caption: '경찰병원 · 건강증진 회복요가',
    tone: 'ivory',
  },
  {
    src: 'images/cases/program-01-chair.jpg',
    program: '신체 건강 프로그램',
    keywords: ['임직원', '체어요가'],
    alt: '기업 강의실 의자 스트레칭 출강 현장',
    caption: '오피스 · 체어 스트레칭',
    tone: 'green',
  },
]
