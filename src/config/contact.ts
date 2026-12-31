/**
 * 강의 및 협업 문의 채널 설정.
 * 값만 바꾸면 사이트 전체 문의 버튼에 바로 반영됩니다.
 */
export const CONTACT = {
  email: {
    label: 'hyebin@eonwellness.co.kr',
    href: 'mailto:hyebin@eonwellness.co.kr',
  },
  phone: {
    label: '010-5414-0821',
    href: 'tel:+821054140821',
  },
  /** 카카오톡 채널·오픈채팅 링크가 확정되면 url에 넣어 주세요. 비어 있으면 '연결 예정' 상태로 표시됩니다. */
  kakao: {
    label: '카카오톡 채널 문의',
    url: 'https://pf.kakao.com/_NHFxaX',
    pendingLabel: '카카오톡 채널 · 오픈채팅 링크 연결 예정',
  },
  instagram: {
    label: '@yoga_eon',
    url: 'https://www.instagram.com/yoga_eon/',
  },
} as const

/** 메일 앱을 제목과 선택 본문과 함께 열어 주는 mailto 링크 */
export const mailtoHref = (subject: string, body?: string) =>
  `${CONTACT.email.href}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`
