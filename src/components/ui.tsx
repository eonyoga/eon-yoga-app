import type { ReactNode } from 'react'

/** 섹션 상단: 얇은 헤어라인 + 작은 영문 라벨 + 큼직한 한글 제목 */
export function SectionHeading({
  label,
  title,
  lead,
  className = '',
}: {
  label: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}) {
  return (
    <div className={`border-t border-sage/20 pt-6 ${className}`}>
      <p className="text-[11px] font-medium tracking-[0.3em] text-sage-soft">{label}</p>
      <h2 className="mt-4 font-serif text-[28px] leading-snug tracking-[-0.01em] text-sage-ink sm:text-[38px]">
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-2xl text-[15px] leading-7 text-sage-ink/70">{lead}</p>}
    </div>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium tracking-[0.3em] text-sage-soft ${className}`}>{children}</p>
  )
}

/** 각 탭 첫 화면 (고정 헤더 아래에서 시작) */
export function PageIntro({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
}) {
  return (
    <header className="mx-auto max-w-6xl px-5 pt-28 sm:px-8 sm:pt-36">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-4 font-serif text-[34px] leading-[1.3] tracking-[-0.015em] text-sage-ink sm:text-[48px]">
        {title}
      </h1>
      {lead && <p className="mt-6 max-w-2xl text-[15px] leading-7 text-sage-ink/70">{lead}</p>}
    </header>
  )
}

export function StepHeading({ no, question, en }: { no: string; question: string; en: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-serif text-sm tracking-[0.18em] text-sage-soft">{no}</span>
      <div>
        <h2 className="font-serif text-2xl leading-snug text-sage-ink sm:text-[30px]">{question}</h2>
        <p className="mt-1.5 text-[10.5px] tracking-[0.24em] text-sage-soft">{en}</p>
      </div>
    </div>
  )
}
