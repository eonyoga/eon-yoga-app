import type { ReactNode } from 'react'

/** 페이지 첫 머리 — 번호 + 영문 라벨 + 큼직한 제목 (B안 타이포 리듬 · 크림 배경) */
export function PageIntro({
  no,
  en,
  title,
  lead,
  children,
}: {
  no: string
  en: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-28 sm:px-10 sm:pt-36">
      <p className="text-[11px] font-medium tracking-[0.32em] text-sage-soft">
        {no} — {en}
      </p>
      <h1 className="mt-5 text-[34px] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[56px]">
        {title}
      </h1>
      {lead && <p className="mt-5 max-w-xl text-[15px] leading-8 text-ink/60">{lead}</p>}
      {children}
    </header>
  )
}

/** 섹션 머리 — border-t 헤어라인 + (선택) 큰 번호 + 라벨 + 제목 + 리드 */
export function SectionHead({
  no,
  label,
  title,
  lead,
  className = '',
}: {
  no?: string
  label: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}) {
  return (
    <div className={`border-t border-ink/10 pt-8 ${className}`}>
      <div className="flex items-start gap-6 sm:gap-8">
        {no && (
          <span
            className="shrink-0 text-[44px] font-light leading-[0.85] tracking-[-0.04em] text-sage/30 sm:text-[64px]"
            aria-hidden
          >
            {no}
          </span>
        )}
        <div>
          <p className="text-[11px] font-medium tracking-[0.3em] text-sage-soft">{label}</p>
          <h2 className="mt-3 text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink sm:text-[38px]">
            {title}
          </h2>
        </div>
      </div>
      {lead && <p className="mt-4 max-w-2xl text-[14.5px] leading-7 text-ink/60">{lead}</p>}
    </div>
  )
}

/** 본문 속 작은 영문 라벨 (학력 · 전문 자격 · 운영 분야 등) */
export function SubHead({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={`text-[11.5px] font-medium tracking-[0.24em] text-sage-soft ${className}`}>
      {children}
    </h3>
  )
}
